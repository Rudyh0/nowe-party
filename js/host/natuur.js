/* global __OIMO__ */
// Echte natuurkunde voor losse voorwerpen: vallen, rollen, stapelen en elkaar omstoten. Een dun laagje om OimoPhysics (lib/oimo.js).
// De motor is groot en wordt pas opgehaald als een spel hem nodig heeft: zet `static nodig = laadNatuur` in de klasse van dat spel.
let O = null, bezig = null;
const PAD = typeof __OIMO__ === 'string' ? __OIMO__ : '../../lib/oimo.js';   // op de site heet het bestand anders, zie gereedschap/bundel.mjs
const haal = (n = 0) => import(PAD + (n ? `?${n}` : '')).catch((e) => { if (n > 3) throw e; return new Promise((ok) => setTimeout(ok, 700)).then(() => haal(n + 1)); });   // een hapering in het netwerk mag
export const laadNatuur = () => (bezig ??= haal().then(({ oimo }) => { const D = oimo.dynamics, R = D.rigidbody; O = { Vec3: oimo.common.Vec3, Quat: oimo.common.Quat, World: D.World, Body: R.RigidBody, BodyC: R.RigidBodyConfig, Type: R.RigidBodyType, Shape: R.Shape, ShapeC: R.ShapeConfig, G: oimo.collision.geometry, BP: oimo.collision.broadphase.BroadPhaseType, Zet: oimo.common.Setting, Massa: R.MassData, Mat3: oimo.common.Mat3 }; O.Zet.defaultCollisionMask = 0xffff; O.Zet.defaultGJKMargin = 0.012; O.a = new O.Vec3(); O.b = new O.Vec3(); O.q = new O.Quat(); }).catch((e) => { bezig = null; throw e; }));

// Een vorm is { bol: r }, { doos: [hx, hy, hz] }, { cil: [r, hh] }, { cap: [r, hh] } (halve maten, as langs y) of { hul: [[x, y, z], ...] },
// met eventueel p: [x, y, z], q: [x, y, z, w], wrijving, veer, dicht (dichtheid), groep en raakt (bitmaskers).
// Het nulpunt van een los lichaam is zijn zwaartepunt. Met massa en traag: [x, y, z] geef je het gewicht en de traagheid zelf op.
const meetkunde = (v) => { const { G, Vec3 } = O; if (v.bol) return new G.SphereGeometry(v.bol); if (v.doos) return new G.BoxGeometry(new Vec3(...v.doos)); if (v.cil) return new G.CylinderGeometry(...v.cil); if (v.cap) return new G.CapsuleGeometry(...v.cap); return new G.ConvexHullGeometry(v.hul.map((p) => new Vec3(...p))); };
export class Lichaam {
  constructor(W, o) {
    const c = new O.BodyC(); this.W = W; this.soort = o.soort || 'los'; c.type = this.soort === 'vast' ? O.Type.STATIC : this.soort === 'stuur' ? O.Type.KINEMATIC : O.Type.DYNAMIC; c.position = new O.Vec3(...(o.p || [0, 0, 0])); c.linearDamping = o.demp ?? 0; c.angularDamping = o.draaidemp ?? 0.05; c.autoSleep = o.slaap !== false;
    if (o.q) { O.q.init(...o.q); c.rotation.fromQuat(O.q); } const b = this.b = new O.Body(c); b.userData = this; for (const v of o.vormen) { const s = new O.ShapeC(); s.geometry = meetkunde(v); s.friction = v.wrijving ?? o.wrijving ?? 0.4; s.restitution = v.veer ?? o.veer ?? 0.1; s.density = v.dicht ?? o.dicht ?? 1; if (v.p) s.position = new O.Vec3(...v.p); if (v.q) { O.q.init(...v.q); s.rotation.fromQuat(O.q); } if (v.groep ?? o.groep) { s.collisionGroup = v.groep ?? o.groep; } if (v.raakt ?? o.raakt) s.collisionMask = v.raakt ?? o.raakt; b.addShape(new O.Shape(s)); }
    if (o.massa) { const m = this.gewicht = new O.Massa(), [x, y, z] = o.traag; m.mass = o.massa; m.localInertia = new O.Mat3(x, 0, 0, 0, y, 0, 0, 0, z); b.setMassData(m); } W.w.addRigidBody(b); W.lijf.add(this); this.er = true;
  }
  plek(uit) { this.b.getPositionTo(O.a); uit.x = O.a.x; uit.y = O.a.y; uit.z = O.a.z; return uit; }
  stand(uit) { this.b.getOrientationTo(O.q); const q = O.q; if (uit.set) uit.set(q.x, q.y, q.z, q.w); else { uit.x = q.x; uit.y = q.y; uit.z = q.z; uit.w = q.w; } return uit; }
  // Een slapend lichaam houdt in de motor nog een restje valsnelheid over; voor ons ligt het stil.
  snel(uit) { const b = this.b, z = b.isSleeping(); uit.x = z ? 0 : b._velX; uit.y = z ? 0 : b._velY; uit.z = z ? 0 : b._velZ; return uit; }
  draai(uit) { const b = this.b, z = b.isSleeping(); uit.x = z ? 0 : b._angVelX; uit.y = z ? 0 : b._angVelY; uit.z = z ? 0 : b._angVelZ; return uit; }   // getAngularVelocityTo van de motor geeft per abuis de gewone snelheid
  zetPlek(x, y, z) { O.a.init(x, y, z); this.b.setPosition(O.a); return this; }
  zetStand(x, y, z, w) { O.q.init(x, y, z, w); this.b.setOrientation(O.q); return this; }
  zetSnel(x, y, z) { O.a.init(x, y, z); this.b.setLinearVelocity(O.a); return this; }
  zetDraai(x, y, z) { O.a.init(x, y, z); this.b.setAngularVelocity(O.a); return this; }
  duw(x, y, z) { O.a.init(x, y, z); this.b.applyForceToCenter(O.a); }
  stoot(x, y, z) { O.a.init(x, y, z); this.b.applyLinearImpulse(O.a); }
  maak(soort) { this.soort = soort; this.b.setType(soort === 'vast' ? O.Type.STATIC : soort === 'stuur' ? O.Type.KINEMATIC : O.Type.DYNAMIC); if (this.gewicht) this.b.setMassData(this.gewicht); }   // van soort wisselen rekent het gewicht opnieuw uit
  wakker() { this.b.wakeUp(); }
  get slaapt() { return this.b.isSleeping(); }
  get massa() { return this.b.getMass(); }
  weg() { if (!this.er) return; this.er = false; this.W.w.removeRigidBody(this.b); this.W.lijf.delete(this); }
}
export class Natuur {
  constructor(o = {}) { this.w = new O.World(O.BP.BVH, new O.Vec3(0, -(o.g ?? 9.8), 0)); this.w.setNumVelocityIterations(o.rondes ?? 10); this.w.setNumPositionIterations(o.plekrondes ?? 5); this.h = o.stap ?? 1 / 120; this.max = o.max ?? 8; this.rest = 0; this.lijf = new Set(); }
  voeg(o) { return new Lichaam(this, o); }
  // elk(h) draait voor iedere kleine stap, bijvoorbeeld om een schuif te sturen
  loop(dt, elk) { this.rest += dt; let n = 0; while (this.rest >= this.h) { if (n++ >= this.max) { this.rest = 0; break; } this.rest -= this.h; elk?.(this.h); this.w.step(this.h); } return n; }
}
