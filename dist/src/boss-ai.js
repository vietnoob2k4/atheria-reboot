// Stub boss AI module (characters/bosses intentionally excluded for reboot).
export function bossPlan(_game, e) { return e ? { tx: e.homeX, ty: e.homeY } : { tx: 0, ty: 0 }; }
export function ogreImpact() {}
export function ogrePlan() { return null; }
export function samuraiPlan() { return null; }
export function frostPlan() { return null; }
export function frostImpact() {}
