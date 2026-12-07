/**
 * First-run users. `--if-empty` (used on every Railway start) seeds only when there are no users at all,
 * so a restart never touches real accounts.
 *
 * Names and emails come from SEED_* variables (see .env.example). Passwords too, when set; otherwise strong
 * ones are generated and printed ONCE below — copy them from the log, then they are gone.
 */
import { randomInt } from 'node:crypto';
import { PrismaClient, type UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SETTINGS } from '../src/lib/settings';
import { importDecisions } from '../src/server/tools/decisions-import';
import { loadMaterialListsOnce } from '../src/server/tools/material-lists-startup';
import { loadStockUpdatesOnce } from '../src/server/tools/stock-update';
import { loadOpeningStockOnce } from '../src/server/tools/stock-startup';

const prisma = new PrismaClient();
const ifEmpty = process.argv.includes('--if-empty');

// No look-alike characters (0/o, 1/l/i), so a password read off a screen can be typed.
const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
function generatePassword(): string {
  const group = () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');
  return [group(), group(), group(), group()].join('-');
}

interface Seed { role: UserRole; name: string; email: string; password: string; generated: boolean }

function seedUser(role: UserRole, prefix: 'OWNER' | 'STOREKEEPER', defaults: { name: string; email: string }): Seed {
  const supplied = process.env[`SEED_${prefix}_PASSWORD`]?.trim();
  return {
    role,
    name: process.env[`SEED_${prefix}_NAME`]?.trim() || defaults.name,
    email: (process.env[`SEED_${prefix}_EMAIL`]?.trim() || defaults.email).toLowerCase(),
    password: supplied || generatePassword(),
    generated: !supplied,
  };
}

/** The settings the system needs from day one. Written once; a value the owner changed is never overwritten. */
async function ensureSettings() {
  for (const def of SETTINGS) {
    await prisma.setting.upsert({
      where: { key: def.key },
      create: { key: def.key, value: def.initial, valueType: def.type, description: def.help },
      update: {},
    });
  }
}

/** The owner's questions (docs/CLIENT_CONFIRMATIONS.md) go into the Decisions list on every start: new ones are added, the wording of known ones is kept current, an answer is never touched. */
async function ensureDecisions() {
  try {
    const md = readFileSync(join(process.cwd(), 'docs', 'CLIENT_CONFIRMATIONS.md'), 'utf8');
    const r = await importDecisions(prisma, md);
    console.log(`[seed] Decisions: ${r.added} added, ${r.updated} kept up to date.`);
  } catch (e) { console.log('[seed] Decisions were not imported:', e instanceof Error ? e.message : e); }
}

/**
 * DEMO_MODE=true: a realistic finished month, built through the tools. Only when there is no stock at all (so a restart never
 * adds a second demo on top of a first, and a real copy, where DEMO_MODE is off, is never touched).
 */
async function maybeSeedDemo() {
  if (process.env.DEMO_MODE !== 'true') return;
  if ((await prisma.material.count()) > 0) { console.log('[seed] Demo data is already there.'); return; }
  const owner = await prisma.user.findFirst({ where: { role: 'OWNER', isActive: true }, orderBy: { createdAt: 'asc' } });
  const sk = await prisma.user.findFirst({ where: { role: 'STOREKEEPER', isActive: true }, orderBy: { createdAt: 'asc' } });
  if (!owner) { console.log('[seed] No owner to build the demo with.'); return; }
  const { seedDemo } = await import('../src/server/demo/seed');
  const who = (u: typeof owner, role: 'OWNER' | 'STOREKEEPER') => ({ userId: u.id, name: u.name, role });
  await seedDemo({ owner: who(owner, 'OWNER'), storekeeper: sk ? who(sk, 'STOREKEEPER') : who(owner, 'OWNER') });
  console.log('[seed] Demo month built.');
}

/** The store's opening stock and its lists of materials, once each (prisma/data). Never stops the app from starting. */
async function openingStock() {
  try { await loadOpeningStockOnce({ say: (l) => console.log(`[seed] ${l}`) }); } catch (e) { console.log('[seed] Opening stock was not loaded:', e instanceof Error ? e.message : e); }
  // then the lists of materials the store asked to be added (prisma/data/materials), each once
  try { await loadMaterialListsOnce({ say: (l) => console.log(`[seed] ${l}`) }); } catch (e) { console.log('[seed] A material list was not added:', e instanceof Error ? e.message : e); }
  try { await loadStockUpdatesOnce({ say: (l) => console.log(`[seed] ${l}`) }); } catch (e) { console.log('[seed] A stock update was not applied:', e instanceof Error ? e.message : e); }
}

async function main() {
  await ensureSettings();
  await ensureDecisions();
  if (ifEmpty && (await prisma.user.count()) > 0) {
    console.log('[seed] Users already exist. Nothing to do.');
    await maybeSeedDemo();
    await openingStock();
    return;
  }

  const seeds = [
    seedUser('OWNER', 'OWNER', { name: 'Owner', email: 'owner@vijaya.local' }),
    seedUser('STOREKEEPER', 'STOREKEEPER', { name: 'Storekeeper', email: 'storekeeper@vijaya.local' }),
  ];
  if (seeds[0]?.email === seeds[1]?.email) throw new Error('The owner and the storekeeper need different emails.');

  for (const s of seeds) {
    if (s.password.length < 10) throw new Error(`SEED password for ${s.email} must be at least 10 characters.`);
    const passwordHash = await bcrypt.hash(s.password, 12);
    await prisma.user.upsert({
      where: { email: s.email },
      create: { name: s.name, email: s.email, role: s.role, passwordHash },
      update: { name: s.name, role: s.role, passwordHash, isActive: true },
    });
  }

  console.log('[seed] Created users:');
  for (const s of seeds) console.log(`[seed]   ${s.role.padEnd(11)} ${s.name} <${s.email}>`);
  const generated = seeds.filter((s) => s.generated);
  if (generated.length > 0) {
    console.log('[seed] ──────────────────────────────────────────────────────────────');
    console.log('[seed] FIRST PASSWORDS (shown once — copy them now):');
    for (const s of generated) console.log(`[seed]   ${s.email}  →  ${s.password}`);
    console.log('[seed] ──────────────────────────────────────────────────────────────');
  }
  await maybeSeedDemo();
  await openingStock();
}

main().catch((e) => { console.error('[seed] Failed:', e instanceof Error ? e.message : e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
