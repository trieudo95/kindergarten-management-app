import { defineConfig } from 'vite';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { randomBytes } from 'node:crypto';
import { openGateStore } from './server/gate-store.mjs';
import { gateApi } from './server/gate-api.mjs';

function attachGate(server) {
  const directory = resolve(process.env.GATE_DATA_DIR || '.gate-data');
  mkdirSync(directory, { recursive: true });
  const codes = {};
  for (const [id, variable] of [['gate-a','GATE_A_CODE'],['gate-b','GATE_B_CODE'],['office','GATE_OFFICE_CODE']]) {
    codes[id] = process.env[variable] || randomBytes(12).toString('base64url');
    if (!process.env[variable]) console.info(`[Sổ bàn giao · dữ liệu giả] ${id}: ${codes[id]}`);
  }
  const store = openGateStore(resolve(directory, 'gate.sqlite'));
  server.middlewares.use(gateApi(store, codes));
  server.httpServer?.once('close', () => store.db.close());
}

export default defineConfig({
  server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.gate-data/**', '**/*.sqlite*'] } },
  plugins: [{ name: 'school-gate', configureServer: attachGate, configurePreviewServer: attachGate }],
});
