import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { createSign, generateKeyPairSync } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const source = await readFile(new URL('../cloudflare-worker.js', import.meta.url), 'utf8');
const modulePath = `/tmp/dz-crm-${process.pid}.mjs`;
await writeFile(modulePath, `${source.replace('export default {', 'const worker = {')}\nexport default worker;`);
const { default: worker } = await import(pathToFileURL(modulePath));

const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const jwk = publicKey.export({ format: 'jwk' });
Object.assign(jwk, { kid: 'test-key', alg: 'RS256' });
const base64Url = (value) => Buffer.from(typeof value === 'string' ? value : JSON.stringify(value)).toString('base64url');
const token = (email) => {
  const header = base64Url({ alg: 'RS256', kid: 'test-key' });
  const payload = base64Url({ email, aud: ['aud-test'], iss: 'https://team.cloudflareaccess.com', exp: Math.floor(Date.now() / 1000) + 600 });
  const signature = createSign('RSA-SHA256').update(`${header}.${payload}`).sign(privateKey).toString('base64url');
  return `${header}.${payload}.${signature}`;
};

const saved = new Map();
const metadata = new Map();
const kv = {
  async get(key, type) {
    const value = saved.get(key);
    return type === 'json' && value ? JSON.parse(value) : value || null;
  },
  async getWithMetadata(key) { return { value: saved.get(key) || null, metadata: metadata.get(key) || null }; },
  async put(key, value, options) { saved.set(key, value); if (options?.metadata) metadata.set(key, options.metadata); },
  async delete(key) { saved.delete(key); metadata.delete(key); },
  async list({ prefix = '' } = {}) { return { keys: [...saved.keys()].filter((key) => key.startsWith(prefix)).map((name) => ({ name, metadata: metadata.get(name) })), list_complete: true }; },
};
const env = {
  PRODUCTS_KV: kv,
  ADMIN_EMAIL: 'boss@dz.si',
  CF_ACCESS_TEAM_DOMAIN: 'team.cloudflareaccess.com',
  CF_ACCESS_AUD: 'aud-test',
};
const originalFetch = globalThis.fetch;
globalThis.fetch = async (url) => String(url).endsWith('/cdn-cgi/access/certs')
  ? Response.json({ keys: [jwk] })
  : originalFetch(url);
const db = new DatabaseSync(':memory:');
const migration = await readFile(new URL('../crm-migrations/0001_parts_crm.sql', import.meta.url), 'utf8');
db.exec(migration);
db.exec(migration);
const prepare = (sql, args=[]) => ({
  bind: (...values) => prepare(sql,values),
  all: async () => ({results:db.prepare(sql).all(...args)}),
  first: async () => db.prepare(sql).get(...args) || null,
  run: async () => ({meta:db.prepare(sql).run(...args)}),
});
const d1 = {prepare, batch: async statements => Promise.all(statements.map(s=>s.all()))};
const call = (path, body, email='boss@dz.si', origin='https://dzautotrade.si', bindings={...env,CRM_DB:d1}) => worker.fetch(new Request('https://dzautotrade.si/api/'+path, {
  method:'POST', headers:{'Content-Type':'application/json',Origin:origin,...(email?{'Cf-Access-Jwt-Assertion':token(email)}:{})},body:JSON.stringify(body),
}),bindings);
const search = 'admin/crm/search', collection='admin/crm/cases';
const query = {q:'',status:'all',offset:0};
const value = {customer:'Test',email:'case@example.si',phone:'',vehicle:'Golf',vin:'VIN123',part:'Filter',supplier:'Supplier',source:'email',notes:'Internal',status:'new',purchase_cents:5000,other_cents:1000,sale_cents:8000};
try {
  assert.equal((await call(search,query,null)).status,401);
  assert.equal((await call('team/admin/contractors',{name:'Ana',email:'ana@example.si'})).status,200);
  assert.equal((await call(search,query,'ana@example.si')).status,403);
  assert.equal((await call(search,query,'boss@dz.si','https://evil.example')).status,403);
  assert.equal((await call(search,query,'boss@dz.si','https://dzautotrade.si',env)).status,503);
  assert.equal((await call(collection,{...value,customer:''})).status,400);
  assert.equal((await call(collection,{...value,sale_cents:-1})).status,400);
  assert.equal((await call(collection,{...value,status:'completed',purchase_cents:null})).status,400);
  const added=await call(collection,value);
  assert.equal(added.status,201);
  const {id}=await added.json();
  let response=await call(search,query);
  assert.equal(response.status,200);
  assert.match(response.headers.get('cache-control'),/no-store/);
  let data=await response.json();
  assert.equal(data.total,1);
  assert.equal(data.summary.open,1);
  assert.equal(data.cases[0].profit_cents,2000);
  assert.equal(data.cases[0].history.length,1);
  assert.equal((await call(collection+'/'+id,{...value,status:'quoted',version:1})).status,200);
  assert.equal((await call(collection+'/'+id,{...value,status:'ordered',version:1})).status,409);
  assert.equal((await call(collection+'/'+id,{...value,status:'completed',version:2})).status,200);
  data=await (await call(search,{...query,q:'case@example.si',status:'completed'})).json();
  assert.equal(data.cases[0].history.length,3);
  assert.equal(data.summary.completed,1);
  assert.equal(data.summary.profit_cents,2000);
  assert.equal(data.summary.revenue_cents,8000);
  assert.equal(data.summary.open,0);
  assert.equal((await (await call(search,{...query,q:"%' OR 1=1 --"})).json()).total,0);
  assert.equal((await (await call(search,{...query,offset:50})).json()).cases.length,0);
  assert.equal((await call(collection+'/'+id,{...value,status:'sourcing',version:3})).status,200);
  data=await (await call(search,query)).json();
  assert.equal(data.summary.completed,0);
  assert.equal(data.cases[0].completed_at,null);
  console.log('CRM admin authentication, validation, migration, search, margins, history and concurrency checks passed.');
} finally { globalThis.fetch=originalFetch; db.close(); }
