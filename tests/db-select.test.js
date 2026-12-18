import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createGameServer } from '../server.mjs';
import { createStoreManager } from '../lib/store.mjs';

test('storeManager defaults to local DB when DATABASE_URL is absent and exposes db modes', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'aetheria-db-'));
  const storeManager = await createStoreManager({ LOCAL_DB_PATH: dir });
  const app = createGameServer({ store: storeManager.current, storeManager, env: {} });
  app.server.listen(0, '127.0.0.1');
  await once(app.server, 'listening');
  const origin = `http://127.0.0.1:${app.server.address().port}`;
  try {
    const cfgRes = await fetch(origin + '/api/config');
    const cfg = await cfgRes.json();
    assert.equal(cfgRes.status, 200);
    assert.equal(cfg.persistent, true);
    assert.equal(cfg.db.mode, 'local');
    assert.equal(cfg.db.canSwitch, true);
    assert.equal(cfg.db.modes.local.available, true);
    assert.equal(cfg.db.modes.online.available, false);

    const regRes = await fetch(origin + '/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'localhero', password: 'password1234' })
    });
    assert.equal(regRes.status, 200);
    const cookie = regRes.headers.get('set-cookie')?.split(';')[0];

    const badOnline = await fetch(origin + '/api/db/select', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', cookie },
      body: JSON.stringify({ mode: 'online' })
    });
    assert.equal(badOnline.status, 400);

    const sameLocal = await fetch(origin + '/api/db/select', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', cookie },
      body: JSON.stringify({ mode: 'local' })
    });
    assert.equal(sameLocal.status, 200);
    const sameData = await sameLocal.json();
    assert.equal(sameData.db.mode, 'local');
  } finally {
    await app.close();
    await rm(dir, { recursive: true, force: true });
  }
});
