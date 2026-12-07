import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { materialNameKey } from '@/lib/names';
import { loadOpeningStockOnce } from '@/server/tools/stock-startup';
import { loadStockUpdatesOnce, UPDATE_MARKER_PREFIX, type StockUpdateFile } from '@/server/tools/stock-update';
import { prisma, resetDb } from './helpers/db';
import { ok, owner, save, seedSettings } from './helpers/tools';

const root = mkdtempSync(join(tmpdir(), 'stock-updates-'));
let n = 0;
const mat = (name: string, counted: number | null) => ({ name, itemCode: null, category: 'CORE', uom: 'NOS', stockType: 'PER_JOB', rack: 'R-01', shelf: 'A', notes: null, counted });
function stockFile(materials: unknown[]) { const p = join(root, `stock-${++n}.json`); writeFileSync(p, JSON.stringify({ source: 't', madeOn: '2026-11-07', materials })); return p; }
function updatesDir(updates: StockUpdateFile['updates']) { const d = join(root, `u-${++n}`); mkdirSync(d); writeFileSync(join(d, 'recount.json'), JSON.stringify({ source: 'a recount', madeOn: '2026-12-07', updates })); return d; }
const counted = async () => { const c = await prisma.stockCount.findFirstOrThrow({ where: { isOpening: true }, include: { lines: { include: { material: true } } } }); return Object.fromEntries(c.lines.map((l) => [l.material.name, l.countedQty === null ? null : Number(l.countedQty)])); };

beforeEach(async () => { await resetDb(); await seedSettings(); });
afterAll(() => prisma.$disconnect());

describe('recounts laid on the opening count at start-up', () => {
  it('changes the quantities that are still what the file says, through the gateway with an audit row, once; the marker stops a second run', async () => {
    await owner();
    await loadOpeningStockOnce({ path: stockFile([mat('A core', 100), mat('B core', 50), mat('C core', null)]), env: {} });
    const dir = updatesDir([{ name: 'A core', previous: 100, qty: 40, why: 'x' }, { name: 'C core', previous: 7, qty: 9, why: 'nothing typed yet' }]);
    const r = await loadStockUpdatesOnce({ dir, env: {} });
    expect(r[0]).toMatchObject({ status: 'applied', changed: 2, left: [] });
    expect(await counted()).toEqual({ 'A core': 40, 'B core': 50, 'C core': 9 });
    expect(await prisma.auditEvent.count({ where: { toolName: 'save_count_sheet' } })).toBeGreaterThanOrEqual(2);
    expect(await prisma.setting.findUnique({ where: { key: `${UPDATE_MARKER_PREFIX}recount.json` } })).not.toBeNull();
    // somebody types a different number afterwards; a second start must not touch it
    const o = await owner();
    const line = await prisma.stockCountLine.findFirstOrThrow({ where: { material: { name: 'A core' } } });
    await ok(save(o, 'save_count_sheet', { stockCountId: line.stockCountId, lines: [{ stockCountLineId: line.id, countedQty: 41 }] }));
    expect((await loadStockUpdatesOnce({ dir, env: {} }))[0]).toMatchObject({ status: 'skipped', reason: 'applied already' });
    expect((await counted())['A core']).toBe(41);
  });

  it('never overwrites silently: a quantity somebody typed something else on is left, and said', async () => {
    await owner();
    await loadOpeningStockOnce({ path: stockFile([mat('A core', 100), mat('B core', 50)]), env: {} });
    const o = await owner();
    const line = await prisma.stockCountLine.findFirstOrThrow({ where: { material: { name: 'A core' } } });
    await ok(save(o, 'save_count_sheet', { stockCountId: line.stockCountId, lines: [{ stockCountLineId: line.id, countedQty: 77 }] }));
    const said: string[] = [];
    const r = await loadStockUpdatesOnce({ dir: updatesDir([{ name: 'A core', previous: 100, qty: 40, why: 'x' }, { name: 'B core', previous: 50, qty: 45, why: 'x' }, { name: 'No such', previous: 1, qty: 2, why: 'x' }]), env: {}, say: (l) => said.push(l) });
    expect(r[0]).toMatchObject({ status: 'applied', changed: 1 });
    expect(await counted()).toEqual({ 'A core': 77, 'B core': 45 });
    expect(r[0]!.left.join(' | ')).toMatch(/A core: the count says 77, not 100.*\|.*No such: not on the count sheet/);
    expect(said.join('\n')).toMatch(/2 left as they were/);
  });

  it('does nothing, and does not mark itself done, when the count is with the owner, approved, or not started; and when switched off', async () => {
    await owner();
    const dir = updatesDir([{ name: 'A core', previous: 100, qty: 40, why: 'x' }]);
    expect((await loadStockUpdatesOnce({ dir, env: {} }))[0]).toMatchObject({ status: 'skipped', reason: expect.stringMatching(/not been started/) });
    await loadOpeningStockOnce({ path: stockFile([mat('A core', 100)]), env: {} });
    const c = await prisma.stockCount.findFirstOrThrow({ where: { isOpening: true } });
    const o = await owner();
    await prisma.stockCountLine.updateMany({ where: { stockCountId: c.id }, data: { unitRate: 10 } });
    await ok(save(o, 'submit_stock_count', { stockCountId: c.id }));
    expect((await loadStockUpdatesOnce({ dir, env: {} }))[0]).toMatchObject({ status: 'skipped', reason: expect.stringMatching(/with the owner/) });
    await ok(save(o, 'reject_stock_count', { stockCountId: c.id, rejectionNote: 'send it back' }));
    expect(await loadStockUpdatesOnce({ dir, env: { STOCK_UPDATES_LOAD: 'off' } })).toEqual([]);
    expect(await loadStockUpdatesOnce({ dir, env: { DEMO_MODE: 'true' } })).toEqual([]);
    expect(await prisma.setting.count({ where: { key: { startsWith: UPDATE_MARKER_PREFIX } } })).toBe(0);
    // and once the count is open again it goes through
    expect((await loadStockUpdatesOnce({ dir, env: {} }))[0]).toMatchObject({ status: 'applied', changed: 1 });
    expect((await counted())['A core']).toBe(40);
  });
});

describe('the real recounts in the code', () => {
  it('every item is in the stock file with the new quantity, and the old one is what the file says it was', async () => {
    const stock = JSON.parse(readFileSync('prisma/data/opening-stock.json', 'utf8')) as { materials: { name: string; counted: number | null }[] };
    const file = JSON.parse(readFileSync('prisma/data/stock-updates/2026-12-recounts.json', 'utf8')) as StockUpdateFile;
    const by = new Map(stock.materials.map((m) => [materialNameKey(m.name), m]));
    expect(file.updates).toHaveLength(5);
    for (const u of file.updates) { expect(by.get(materialNameKey(u.name))?.counted, u.name).toBe(u.qty); expect(u.previous, u.name).not.toBe(u.qty); }
  });
});
