// Stub boss AI module (characters/bosses intentionally excluded for reboot).
export function bossPlan(_game, e) { return e ? { tx: e.homeX, ty: e.homeY } : { tx: 0, ty: 0 }; }
export function ogreImpact() {}
export function ogrePlan(_game, e, dt, p, distance) {
  const home = { tx: e.homeX, ty: e.homeY };
  const hold = { tx: e.x, ty: e.y };
  const playerFromHome = Math.hypot(p.x - e.homeX, p.y - e.homeY);
  const enemyFromHome = Math.hypot(e.x - e.homeX, e.y - e.homeY);
  e.ogreSwing = Math.max(0, (e.ogreSwing || 0) - dt);

  if (playerFromHome > (e.boss ? 440 : 330)) {
    e.returning = true;
    e.aggro = false;
    e.ogreWindup = 0;
    e.ogreSwing = 0;
  }
  if (e.returning && enemyFromHome > 20) return home;
  e.returning = false;

  if (distance <= (e.boss ? 240 : 190)) e.aggro = true;
  if (!e.aggro) return home;

  if (e.ogreWindup > 0) {
    e.ogreWindup = Math.max(0, e.ogreWindup - dt);
    if (e.ogreWindup > 0) return hold;
    e.attackTimer = e.attackCooldown;
    e.ogreSwing = 0.3;
    return { ...hold, strike: true };
  }
  if (e.ogreSwing > 0) return hold;
  if (p.x !== e.x) e.facing = p.x > e.x ? 1 : -1;
  if (distance >= e.reach) return { tx: p.x, ty: p.y };
  if (e.attackTimer <= 0) e.ogreWindup = e.boss ? 0.9 : 0.55;
  return hold;
}
export function samuraiPlan() { return null; }
export function frostPlan() { return null; }
export function frostImpact() {}
