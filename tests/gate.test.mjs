import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { openGateStore } from '../server/gate-store.mjs';
import { gateApi } from '../server/gate-api.mjs';

async function fixture(t) {
  let now = new Date('2026-12-13T08:30:00Z');
  const store = openGateStore(':memory:', () => now);
  const credentials = { 'gate-a': 'test-A', 'gate-b': 'test-B', office: 'test-office', outsider: 'test-other' };
  store.db.prepare("INSERT INTO staff VALUES ('outsider','Z','pilot','other','gate','2026-01-01',NULL)").run();
  const handler = gateApi(store, credentials);
  const server = createServer((req,res) => handler(req,res, () => res.writeHead(404).end()));
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  t.after(async () => { await new Promise(resolve => server.close(resolve)); store.db.close(); });
  const tokens = {};
  async function api(actor, path, body) {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/gate/${path}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { Authorization: 'Bearer ' + tokens[actor], 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { status: response.status, ...await response.json() };
  }
  for (const [id, code] of Object.entries(credentials)) tokens[id] = (await api(id,'session',{code})).token;
  const child = (await api('gate-a','roster')).children.find(c => c.id === 'an');
  const release = { action:'release', childId:child.id, recipientId:child.grants[0].id, visitId:child.visit, basis:'roster' };
  const command = (actor, fields) => api(actor,'commands',{requestId:randomUUID(), ...fields});
  return { store, api, command, release, child, setTime: value => { now = new Date(value); } };
}

test('T-ATT-02/09 two authenticated gates see one release, one COM event and the same evidence', async t => {
  const { api, command, release, store } = await fixture(t);
  const results = await Promise.all(['gate-a','gate-b'].map(actor => command(actor, release)));
  assert.deepEqual(results.map(r => r.code).sort(), ['alreadyReleased','released']);
  for (const gate of ['gate-a','gate-b']) {
    const roster = await api(gate,'roster');
    const child = roster.children.find(c => c.id === 'an');
    assert.equal(roster.children.filter(c => c.visit && !c.departed).length, 0);
    assert.equal(child.recipient, 'Nguyễn Thu Hà');
    assert.match(child.releasedBy, /Cổng [AB]/);
    assert.equal(child.departed, '2026-12-13T08:30:00.000Z');
    assert.equal(child.basis, 'roster');
  }
  assert.equal(store.db.prepare('SELECT COUNT(*) n FROM outbox').get().n,1);
});

test('T-ATT-03/09 revocation after opening the form rejects both gates and preserves care', async t => {
  const { api, command, release, store } = await fixture(t);
  assert.equal((await command('office',{...release, action:'revoke'})).code,'revoked');
  for (const gate of ['gate-a','gate-b']) assert.equal((await command(gate,release)).code,'invalidGrant');
  const child = (await api('gate-b','roster')).children.find(c => c.id==='an');
  assert.equal(child.grants.length,0);
  assert.equal(child.departed,null);
  assert.equal((await api('office','roster')).exceptions.length,2);
  assert.equal(store.db.prepare('SELECT COUNT(*) n FROM outbox').get().n,0);
});

test('T-ATT-01/03 verify attendance, actual verification, grant ownership and staff scope at write', async t => {
  const { api, command, release, store } = await fixture(t);
  assert.equal((await api('anonymous','roster')).status,401);
  assert.equal((await api('outsider','roster')).children.length,0);
  assert.equal((await command('outsider',{...release, actor:'office'})).code,'scope');
  assert.equal((await command('gate-a',{...release,action:'revoke'})).code,'scope');
  assert.equal((await command('gate-a',{...release,childId:'nam'})).code,'notPresent');
  assert.equal((await command('gate-a',{...release,basis:''})).code,'unverified');
  assert.equal((await command('gate-a',{...release,action:'refuse'})).code,'unverified');
  const otherGrant = store.db.prepare("SELECT id FROM grants WHERE child='linh'").get().id;
  assert.equal((await command('gate-a',{...release,recipientId:otherGrant})).code,'invalidGrant');
  store.db.prepare("UPDATE staff SET ends='2026-12-12' WHERE id='gate-b'").run();
  assert.equal((await command('gate-b',release)).status,403);
  assert.equal((await api('gate-a','roster')).children.find(c => c.id==='an').departed,null);
});

test('T-EVT-01/02 replay and lookup after a lost response return the original receipt only to its actor', async t => {
  const { api, command, release, store, setTime } = await fixture(t);
  const requestId = randomUUID();
  const first = await command('gate-a',{...release,requestId});
  setTime('2026-12-13T09:45:00Z');
  assert.deepEqual(await command('gate-a',{...release,requestId}),first);
  assert.deepEqual(await api('gate-a','requests/'+requestId),first);
  assert.equal((await api('gate-b','requests/'+requestId)).status,404);
  assert.equal((await command('gate-a',{...release,requestId,basis:'delegation'})).code,'requestConflict');
  assert.equal(store.db.prepare('SELECT COUNT(*) n FROM outbox').get().n,1);
});

test('Open visit survives withdrawal and midnight; yesterday’s grant expires in Vietnam time', async t => {
  const { api, command, release, store, setTime } = await fixture(t);
  store.db.prepare("UPDATE children SET ends='2026-12-13' WHERE id='an'").run();
  setTime('2026-12-13T17:01:00Z');
  const r = await api('gate-a','roster');
  assert.equal(r.day,'2026-12-14');
  const child = r.children.find(c => c.id==='an');
  assert.equal(child.visit,release.visitId);
  assert.equal(child.grants.length,0);
  assert.equal((await command('gate-a',release)).code,'invalidGrant');
  assert.equal((await command('office',{action:'grant', childId:'an', name:'Hà', starts:r.day, ends:r.day, basis:'verified'})).code,'granted');
  const grant = (await api('gate-b','roster')).children.find(c => c.id==='an').grants[0];
  assert.equal((await command('gate-b',{...release,recipientId:grant.id})).code,'released');
  assert.equal((await command('gate-a',{action:'arrive',childId:'an'})).code,'notEnrolled');
});

test('Durable register keeps arrival and release receipts across server restarts', t => {
  const directory = mkdtempSync(join(tmpdir(),'school-gate-'));
  const path = join(directory,'gate.sqlite');
  let store = openGateStore(path);
  t.after(() => { store.db.close(); rmSync(directory,{recursive:true,force:true}); });
  const arrival = {action:'arrive',childId:'nam',requestId:randomUUID()};
  const record = store.command('gate-a',arrival);
  assert.equal(record.body.code,'arrived');
  assert.deepEqual(store.command('gate-a',arrival),record);
  const child = store.roster('gate-b').children.find(c => c.id==='nam');
  const id = randomUUID();
  const release = store.command('gate-b',{action:'release',childId:'nam',visitId:child.visit,
    recipientId:child.grants[0].id,basis:'delegation',requestId:id});
  store.db.close();
  store = openGateStore(path);
  assert.deepEqual(store.resultFor('gate-b',id),release);
  assert.equal(store.roster('gate-a').children.find(c => c.id==='nam').departed,release.body.at);
});
