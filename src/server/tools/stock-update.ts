import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { materialNameKey } from '@/lib/names';
import { db } from '../db';
import { act } from './stock-load';

/**
 * Recounts the store has sent after the opening stock was loaded (a file in prisma/data/stock-updates/*.json: the material, what
 * its quantity was, what it is now) are laid onto the OPENING COUNT ONCE each at start-up, through the Tool Gateway as the owner
 * (save_count_sheet, one audit row). A marker row in `settings` per file is written when a file is done, so a restart never repeats it.
 *
 * It never overwrites silently: a quantity is changed only if it is still what the file says it was (or nothing is typed yet); one that
 * somebody typed something else on since is left, and said. It cannot change a count that is with the owner or approved (the log says
 * so, and the next start tries again). It does nothing when STOCK_UPDATES_LOAD is off or on a demo copy.
 */
export const UPDATE_MARKER_PREFIX = 'system.stock_update:';
export const UPDATES_DIR = 'prisma/data/stock-updates';

export interface StockUpdateFile { source: string; madeOn: string; updates: { name: string; previous: number; qty: number; why: string }[] }
export interface UpdateResult { file: string; status: 'applied' | 'skipped'; changed: number; left: string[]; reason?: string }

const same = (a: number, b: number) => Math.round(a * 1e4) === Math.round(b * 1e4);

export async function loadStockUpdatesOnce(opts: { env?: Record<string, string | undefined>; dir?: string; now?: Date; say?: (line: string) => void } = {}): Promise<UpdateResult[]> {
  const env = opts.env ?? process.env;
  const say = opts.say ?? (() => {});
  if (env.STOCK_UPDATES_LOAD === 'off') { say('Stock updates: not applied — STOCK_UPDATES_LOAD is off.'); return []; }
  if (env.DEMO_MODE === 'true') { say('Stock updates: not applied — this is a demo copy.'); return []; }
  const dir = opts.dir ?? join(process.cwd(), UPDATES_DIR);
  if (!existsSync(dir)) return [];
  const results: UpdateResult[] = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
    const key = `${UPDATE_MARKER_PREFIX}${file}`;
    if (await db.setting.findUnique({ where: { key } })) { results.push({ file, status: 'skipped', changed: 0, left: [], reason: 'applied already' }); continue; }
    const owner = await db.user.findFirst({ where: { role: 'OWNER', isActive: true }, orderBy: { createdAt: 'asc' }, select: { id: true, name: true } });
    const skip = (reason: string) => { say(`Stock update ${file}: not applied — ${reason}`); results.push({ file, status: 'skipped', changed: 0, left: [], reason }); };
    if (!owner) { skip('there is no owner login yet.'); continue; }
    const opening = await db.stockCount.findFirst({ where: { isOpening: true }, orderBy: { createdAt: 'desc' }, select: { id: true, status: true, number: true } });
    if (!opening) { skip('the opening count has not been started yet (the stock is loaded first).'); continue; }
    if (opening.status === 'APPROVED') { skip(`the opening count (${opening.number}) is already approved.`); continue; }
    if (opening.status === 'PENDING_APPROVAL') { skip(`the opening count (${opening.number}) is with the owner. Send it back, then restart.`); continue; }

    const data = JSON.parse(readFileSync(join(dir, file), 'utf8')) as StockUpdateFile;
    const who = { userId: owner.id, name: owner.name, role: 'OWNER' as const };
    const lines = await db.stockCountLine.findMany({ where: { stockCountId: opening.id }, select: { id: true, countedQty: true, material: { select: { name: true } } } });
    const lineOf = new Map(lines.map((l) => [materialNameKey(l.material.name), l]));
    const todo: { stockCountLineId: string; countedQty: number }[] = [];
    const left: string[] = [];
    for (const u of data.updates) {
      const line = lineOf.get(materialNameKey(u.name));
      if (!line) { left.push(`${u.name}: not on the count sheet`); continue; }
      const now = line.countedQty === null ? null : Number(line.countedQty);
      if (now !== null && same(now, u.qty)) continue; // already there
      if (now !== null && !same(now, u.previous)) { left.push(`${u.name}: the count says ${now}, not ${u.previous}, so the new ${u.qty} was not put in`); continue; }
      todo.push({ stockCountLineId: line.id, countedQty: u.qty });
    }
    let changed = 0;
    for (let i = 0; i < todo.length; i += 100) {
      const r = await act(who, 'save_count_sheet', { stockCountId: opening.id, lines: todo.slice(i, i + 100) });
      if (r.ok) changed += Math.min(100, todo.length - i); else left.push(r.message);
    }
    for (const l of left) say(`  left as it was: ${l}`);
    const stamp = (opts.now ?? new Date()).toISOString();
    await db.setting.upsert({ where: { key }, create: { key, value: stamp, valueType: 'string', description: 'Set when this stock update has been applied. Never shown in the settings list.' }, update: { value: stamp } });
    say(`Stock update ${file}: done. ${changed} quantities changed on ${opening.number}${left.length ? `, ${left.length} left as they were` : ''}.`);
    results.push({ file, status: 'applied', changed, left });
  }
  return results;
}
