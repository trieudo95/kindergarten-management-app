import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';

const schoolDay = (now) => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(now);

export class GateError extends Error {
  constructor(status, code) { super(code); this.status = status; }
}

const denied = (status, code) => { throw new GateError(status, code); };

export function openGateStore(path, clock = () => new Date()) {
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS staff (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, tenant TEXT NOT NULL, campus TEXT NOT NULL,
      role TEXT NOT NULL, starts TEXT NOT NULL, ends TEXT
    );
    CREATE TABLE IF NOT EXISTS children (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, room TEXT NOT NULL, tenant TEXT NOT NULL,
      campus TEXT NOT NULL, starts TEXT NOT NULL, ends TEXT
    );
    CREATE TABLE IF NOT EXISTS grants (
      id TEXT PRIMARY KEY, child TEXT NOT NULL REFERENCES children, name TEXT NOT NULL,
      starts TEXT NOT NULL, ends TEXT NOT NULL, verifier TEXT NOT NULL REFERENCES staff,
      created TEXT NOT NULL, revoked TEXT, revokedBy TEXT REFERENCES staff
    );
    CREATE TABLE IF NOT EXISTS visits (
      id TEXT PRIMARY KEY, child TEXT NOT NULL REFERENCES children, day TEXT NOT NULL,
      arrived TEXT NOT NULL, receivedBy TEXT NOT NULL REFERENCES staff,
      departed TEXT, releasedBy TEXT REFERENCES staff, recipient TEXT REFERENCES grants, basis TEXT,
      UNIQUE(child, day)
    );
    CREATE UNIQUE INDEX IF NOT EXISTS open_visit ON visits(child) WHERE departed IS NULL;
    CREATE TABLE IF NOT EXISTS requests (
      actor TEXT NOT NULL, id TEXT NOT NULL, payload TEXT NOT NULL, status INTEGER NOT NULL,
      result TEXT NOT NULL, at TEXT NOT NULL, PRIMARY KEY(actor,id)
    );
    CREATE TABLE IF NOT EXISTS exceptions (
      id TEXT PRIMARY KEY, actor TEXT NOT NULL REFERENCES staff, child TEXT NOT NULL, at TEXT NOT NULL,
      reason TEXT NOT NULL, request TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS outbox (
      visit TEXT PRIMARY KEY REFERENCES visits, event TEXT NOT NULL, at TEXT NOT NULL, state TEXT NOT NULL
    );
  `);
  function transaction(fn) {
    db.exec('BEGIN IMMEDIATE');
    try {
      const result = fn();
      db.exec('COMMIT');
      return result;
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }
  // Fictional pilot campus. Pickup grants are explicitly verified separately from family contacts.
  transaction(() => {
    if (db.prepare('SELECT id FROM staff LIMIT 1').get()) return;
    const now = clock();
    const day = schoolDay(now);
    const at = now.toISOString();
    const staff = db.prepare("INSERT INTO staff VALUES (?,?,'pilot',?,?,?,NULL)");
    staff.run('gate-a', 'Nguyễn Minh · Cổng A', 'hoa-mai', 'gate', day);
    staff.run('gate-b', 'Trần Lan · Cổng B', 'hoa-mai', 'gate', day);
    staff.run('office', 'Lê Mai · Văn phòng', 'hoa-mai', 'office', day);
    for (const [id, name, recipient] of [
      ['an', 'Nguyễn Bình An', 'Nguyễn Thu Hà'], ['linh', 'Trần Khánh Linh', 'Trần Minh Đức'],
      ['nam', 'Lê Hoàng Nam', 'Lê Thanh Hương'],
    ]) {
      db.prepare("INSERT INTO children VALUES (?,?,'Mầm 1','pilot','hoa-mai',?,NULL)").run(id, name, day);
      db.prepare("INSERT INTO grants VALUES (?,?,?,?,?,'office',?,NULL,NULL)")
        .run(randomUUID(), id, recipient, day, day, at);
    }
    db.prepare("INSERT INTO grants VALUES (?, 'an', ?, ?, ?, 'office', ?, ?, 'office')")
      .run(randomUUID(), 'Nguyễn Văn Sơn', day, day, at, at);
    db.prepare("INSERT INTO visits(id,child,day,arrived,receivedBy) VALUES (?, 'an', ?, ?, 'gate-a')")
      .run(randomUUID(), day, at);
  });
  function actorFor(id, day) {
    return db.prepare("SELECT * FROM staff WHERE id=? AND role IN ('gate','office') AND starts<=? AND (ends IS NULL OR ends>=?)")
      .get(id, day, day) ?? denied(403, 'scope');
  }
  function roster(id) {
    const day = schoolDay(clock());
    const actor = actorFor(id, day);
    const children = db.prepare(`SELECT c.id,c.name,c.room,v.id AS visit,v.arrived,v.departed,
      staff.name AS releasedBy,g.name AS recipient,v.basis FROM children c
      LEFT JOIN visits v ON v.child=c.id AND (v.departed IS NULL OR v.day=? OR substr(datetime(v.departed,'+7 hours'),1,10)=?)
      LEFT JOIN staff ON staff.id=v.releasedBy LEFT JOIN grants g ON g.id=v.recipient
      WHERE c.tenant=? AND c.campus=? AND ((c.starts<=? AND (c.ends IS NULL OR c.ends>=?)) OR v.id IS NOT NULL)
      ORDER BY c.name, v.arrived DESC`).all(day, day, actor.tenant, actor.campus, day, day);
    const grants = db.prepare(`SELECT id,name,starts,ends,revoked FROM grants WHERE child=?
      AND (?='office' OR (starts<=? AND ends>=? AND revoked IS NULL)) ORDER BY name`);
    const exceptions = actor.role === 'office' ? db.prepare(`SELECT e.at,e.reason,s.name AS actor,c.name AS child
      FROM exceptions e JOIN staff s ON s.id=e.actor LEFT JOIN children c ON c.id=e.child AND c.campus=s.campus AND c.tenant=s.tenant
      WHERE s.tenant=? AND s.campus=? ORDER BY e.rowid DESC LIMIT 30`).all(actor.tenant, actor.campus) : [];
    return { day, actor: { id, name: actor.name, role: actor.role }, exceptions,
      children: children.map(c => ({ ...c, grants: grants.all(c.id, actor.role, day, day) })) };
  }
  function resultFor(actor, id) {
    actorFor(actor, schoolDay(clock()));
    const row = db.prepare('SELECT status,result FROM requests WHERE actor=? AND id=?').get(actor, id);
    return row ? { status: row.status, body: JSON.parse(row.result) } : denied(404, 'unknownRequest');
  }
  function command(actorId, input) {
    const { requestId, action, childId, visitId = '', recipientId = '', basis = '', name = '', starts = '', ends = '' } = input;
    const fields = [requestId, action, childId, visitId, recipientId, basis, name, starts, ends];
    if (fields.some(v => typeof v !== 'string' || v.length > 160) ||
      !/^[\w-]{16,80}$/.test(requestId) || !['arrive','release','refuse','grant','revoke'].includes(action)) denied(400, 'invalid');
    const payload = JSON.stringify(fields.slice(1));
    return transaction(() => {
      const now = clock();
      const at = now.toISOString();
      const day = schoolDay(now);
      const actor = actorFor(actorId, day);
      const existing = db.prepare('SELECT * FROM requests WHERE actor=? AND id=?').get(actorId, requestId);
      if (existing) {
        if (existing.payload !== payload) denied(409, 'requestConflict');
        return { status: existing.status, body: JSON.parse(existing.result) };
      }
      function finish(status, code, visit = null) {
        const body = { requestId, code, at, visit };
        db.prepare('INSERT INTO requests VALUES (?,?,?,?,?,?)').run(actorId, requestId, payload, status, JSON.stringify(body), at);
        if (status >= 400) db.prepare('INSERT INTO exceptions VALUES (?,?,?,?,?,?)')
          .run(randomUUID(), actorId, childId, at, code, requestId);
        return { status, body };
      }
      const child = db.prepare('SELECT * FROM children WHERE id=? AND tenant=? AND campus=?').get(childId, actor.tenant, actor.campus);
      if (!child || !['office','gate'].includes(actor.role)) return finish(403, 'scope');
      if (action === 'grant' || action === 'revoke') {
        if (actor.role !== 'office') return finish(403, 'scope');
        if (action === 'grant') {
          const validDate = s => /^\d{4}-\d\d-\d\d$/.test(s) && new Date(s+'T12:00:00Z').toJSON()?.slice(0,10) === s;
          if (!name.trim() || !validDate(starts) || !validDate(ends) || starts > ends || ends < day || basis !== 'verified') return finish(400, 'invalid');
          db.prepare('INSERT INTO grants VALUES (?,?,?,?,?,?,?,NULL,NULL)').run(randomUUID(), childId, name.trim(), starts, ends, actorId, at);
          return finish(200, 'granted');
        }
        const changed = db.prepare('UPDATE grants SET revoked=?,revokedBy=? WHERE id=? AND child=? AND revoked IS NULL')
          .run(at, actorId, recipientId, childId);
        return changed.changes ? finish(200,'revoked') : finish(409,'invalidGrant');
      }
      const visit = db.prepare('SELECT * FROM visits WHERE child=? AND departed IS NULL').get(childId);
      if (action === 'arrive') {
        if (child.starts > day || (child.ends && child.ends < day)) return finish(409,'notEnrolled');
        if (visit || db.prepare("SELECT id FROM visits WHERE child=? AND (day=? OR date(departed,'+7 hours')=?)").get(childId, day, day))
          return finish(409,'alreadyRecorded');
        const id = randomUUID();
        db.prepare('INSERT INTO visits(id,child,day,arrived,receivedBy) VALUES (?,?,?,?,?)').run(id,childId,day,at,actorId);
        return finish(200,'arrived',id);
      }
      if (!visit || visit.id !== visitId) {
        const closed = db.prepare('SELECT id FROM visits WHERE id=? AND child=? AND departed IS NOT NULL').get(visitId,childId);
        return finish(409,closed ? 'alreadyReleased' : 'notPresent');
      }
      if (action === 'refuse' || !['roster','delegation'].includes(basis)) return finish(409, 'unverified');
      const grant = db.prepare('SELECT id FROM grants WHERE id=? AND child=? AND revoked IS NULL AND starts<=? AND ends>=?')
        .get(recipientId,childId,day,day);
      if (!grant) return finish(409, 'invalidGrant');
      db.prepare('UPDATE visits SET departed=?,releasedBy=?,recipient=?,basis=? WHERE id=?')
        .run(at,actorId,recipientId,basis,visit.id);
      db.prepare("INSERT INTO outbox VALUES (?,'ChildCheckedOut',?,'queued')").run(visit.id,at);
      return finish(200,'released',visit.id);
    });
  }
  return { db, roster, command, resultFor };
}
