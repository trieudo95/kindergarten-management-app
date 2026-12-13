import { randomBytes, timingSafeEqual, createHash } from 'node:crypto';
import { GateError } from './gate-store.mjs';

export function gateApi(store, codes) {
  const sessions = new Map();
  const attempts = new Map();
  const hash = value => createHash('sha256').update(value).digest();
  const credentials = Object.entries(codes).map(([actor, code]) => [actor, hash(code)]);
  if (new Set(Object.values(codes)).size !== credentials.length) throw new Error('Each gate account needs a different access code.');
  return async function handle(req, res, next) {
    const path = (req.url ?? '').split('?')[0];
    if (!path.startsWith('/api/gate/')) return next();
    const send = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
      res.end(JSON.stringify(body));
    };
    try {
      let input;
      if (req.method === 'POST') {
        if (req.headers['content-type']?.split(';')[0] !== 'application/json') throw new GateError(415,'invalid');
        let length = 0;
        const chunks = [];
        for await (const chunk of req) {
          length += chunk.length;
          if (length > 4096) throw new GateError(413, 'invalid');
          chunks.push(chunk);
        }
        try { input = JSON.parse(Buffer.concat(chunks).toString()); } catch { throw new GateError(400, 'invalid'); }
        if (!input || typeof input !== 'object' || Array.isArray(input)) throw new GateError(400,'invalid');
      }
      if (path === '/api/gate/session' && req.method === 'POST') {
        const ip = req.socket.remoteAddress;
        const now = Date.now();
        for (const [key, val] of attempts) if (val.until <= now) attempts.delete(key);
        for (const [key, val] of sessions) if (val.until <= now) sessions.delete(key);
        const attempt = attempts.get(ip) ?? { count: 0, until: now + 60000 };
        if (attempt.count >= 12) throw new GateError(429, 'rateLimit');
        const candidate = hash(typeof input.code === 'string' ? input.code : '');
        const match = credentials.find(([, digest]) => timingSafeEqual(candidate, digest));
        if (!match) {
          attempts.set(ip, { ...attempt, count: attempt.count + 1 });
          throw new GateError(401, 'badCode');
        }
        const [actor] = match;
        const roster = store.roster(actor);
        const token = randomBytes(32).toString('hex');
        sessions.set(token, { actor, until: now + 8 * 3600000 });
        return send(200, { token, roster });
      }
      const token = req.headers.authorization?.replace(/^Bearer /, '');
      const session = sessions.get(token);
      if (!session || session.until <= Date.now()) throw new GateError(401, 'sessionExpired');
      const { actor } = session;
      if (path === '/api/gate/logout' && req.method === 'POST') {
        sessions.delete(token);
        return send(200, {});
      }
      if (path === '/api/gate/roster' && req.method === 'GET') return send(200, store.roster(actor));
      let result;
      if (path === '/api/gate/commands' && req.method === 'POST') result = store.command(actor, input);
      else if (/^\/api\/gate\/requests\/[\w-]{16,80}$/.test(path) && req.method === 'GET') result = store.resultFor(actor, path.split('/').at(-1));
      else throw new GateError(404, 'invalid');
      return send(result.status, result.body);
    } catch (error) {
      if (!(error instanceof GateError)) console.error('Gate API failed', error);
      return send(error instanceof GateError ? error.status : 500, { code: error instanceof GateError ? error.message : 'unavailable' });
    }
  };
}
