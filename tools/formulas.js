/* The formulas of the course: the "Key Equations" of the OpenStax University Physics chapters in the syllabus
   (vol. 1 ch. 2-15, vol. 2 ch. 1-13) and the key equations of the course notes (noter-01 to noter-12), written as
   "y = expression". Every symbol has a quantity kind from the app's KIND table (angles in radians); constants are
   K_g, K_G, K_k (Coulomb), K_eps0, K_mu0, K_R, K_kB, K_NA, K_sig, K_e, K_c, K_me, K_mp.
   r: value ranges for symbols that need them (defaults: 0.5-5 in SI, angles 0.2-1.2 rad, ratios 0.1-0.9).
   Used by tools/coverage.js. */
"use strict";
const L = [];
function F(ch, name, eq, kinds, r){
  const v = {}; kinds.trim().split(/\s+/).forEach(p => { const i = p.lastIndexOf(":"); v[p.slice(0, i)] = p.slice(i + 1); });
  L.push({ ch, name, eq, v, r: r || null });
}

/* ---------- kinematics (vol. 1 ch. 3-4) ---------- */
F("kin", "average velocity", "va = dx/t", "va:speed dx:len t:time");
F("kin", "v = v0 + at", "v = v0 + a*t", "v:speed v0:speed a:acc t:time");
F("kin", "x = v0 t + ½at²", "x = v0*t + 0.5*a*t^2", "x:len v0:speed a:acc t:time");
F("kin", "v² = v0² + 2ax", "v = sqrt(v0^2 + 2*a*x)", "v:speed v0:speed a:acc x:len");
F("kin", "x = ½(v0+v)t", "x = 0.5*(v0 + v)*t", "x:len v0:speed v:speed t:time");
F("kin", "free fall speed from height", "v = sqrt(2*K_g*h)", "v:speed h:len");
F("kin", "free fall time from height", "t = sqrt(2*h/K_g)", "t:time h:len");
F("kin", "time to top of a vertical throw", "t = v0/K_g", "t:time v0:speed");
F("kin", "max height of a vertical throw", "h = v0^2/(2*K_g)", "h:len v0:speed");
F("kin", "projectile range on level ground", "R = v0^2*sin(2*th)/K_g", "R:len v0:speed th:angle");
F("kin", "projectile max height", "h = (v0*sin(th))^2/(2*K_g)", "h:len v0:speed th:angle");
F("kin", "projectile time of flight", "t = 2*v0*sin(th)/K_g", "t:time v0:speed th:angle");
F("kin", "horizontal throw: distance from height", "x = v0*sqrt(2*h/K_g)", "x:len v0:speed h:len");
F("kin", "horizontal throw: impact speed", "v = sqrt(v0^2 + 2*K_g*h)", "v:speed v0:speed h:len");
F("kin", "centripetal acceleration", "a = v^2/r", "a:acc v:speed r:len");
F("kin", "centripetal acceleration from ω", "a = w^2*r", "a:acc w:angvel r:len");
F("kin", "period of uniform circular motion", "T = 2*pi*r/v", "T:time r:len v:speed");
F("kin", "speed from angular velocity", "v = w*r", "v:speed w:angvel r:len");
F("kin", "total acceleration (tangential + centripetal)", "a = sqrt(at^2 + (v^2/r)^2)", "a:acc at:acc v:speed r:len");
F("kin", "relative velocity, crossing at right angles", "v = sqrt(vb^2 + vw^2)", "v:speed vb:speed vw:speed");

/* ---------- forces (vol. 1 ch. 5-6) ---------- */
F("force", "Newton's second law", "a = Fn/m", "a:acc Fn:force m:mass");
F("force", "weight", "W = m*K_g", "W:force m:mass");
F("force", "kinetic friction", "f = mu*N", "f:force mu:count N:force", { mu: [0.1, 0.8] });
F("force", "friction on a level floor", "f = mu*m*K_g", "f:force mu:count m:mass", { mu: [0.1, 0.8] });
F("force", "Hooke's law", "F = k*x", "F:force k:spring x:len");
F("force", "incline: acceleration without friction", "a = K_g*sin(th)", "a:acc th:angle");
F("force", "incline: acceleration sliding down with friction", "a = K_g*(sin(th) - mu*cos(th))", "a:acc th:angle mu:count", { th: [0.6, 1.2], mu: [0.05, 0.4] });
F("force", "incline: normal force", "N = m*K_g*cos(th)", "N:force m:mass th:angle");
F("force", "angle where a block starts to slide", "th = atan(mu)", "th:angle mu:count", { mu: [0.1, 0.9] });
F("force", "centripetal force", "F = m*v^2/r", "F:force m:mass v:speed r:len");
F("force", "banked curve without friction", "v = sqrt(r*K_g*tan(th))", "v:speed r:len th:angle");
F("force", "flat curve: maximum speed from friction", "v = sqrt(mu*K_g*r)", "v:speed mu:count r:len", { mu: [0.1, 0.9] });
F("force", "conical pendulum / string at angle: speed", "v = sqrt(r*K_g*tan(th))", "v:speed r:len th:angle");
F("force", "elevator: apparent weight", "N = m*(K_g + a)", "N:force m:mass a:acc");
F("force", "Atwood machine acceleration", "a = (m1 - m2)*K_g/(m1 + m2)", "a:acc m1:mass m2:mass", { m1: [3, 6], m2: [0.5, 2.5] });
F("force", "block on table pulled by hanging mass", "a = m2*K_g/(m1 + m2)", "a:acc m1:mass m2:mass");
F("force", "block on table pulled by hanging mass, with friction", "a = (m2 - mu*m1)*K_g/(m1 + m2)", "a:acc m1:mass m2:mass mu:count", { m1: [0.5, 2], m2: [2.5, 5], mu: [0.1, 0.5] });
F("force", "drag force", "F = 0.5*C*rho*A*v^2", "F:force C:count rho:dens A:area v:speed");
F("force", "terminal speed", "v = sqrt(2*m*K_g/(C*rho*A))", "v:speed m:mass C:count rho:dens A:area");
F("force", "loop top: minimum speed", "v = sqrt(K_g*r)", "v:speed r:len");
F("force", "vertical circle: tension at the bottom", "T = m*K_g + m*v^2/r", "T:force m:mass v:speed r:len");
F("force", "vertical circle: tension at the top", "T = m*v^2/r - m*K_g", "T:force m:mass v:speed r:len", { v: [5, 9], r: [0.5, 1.5] });
F("force", "pushed at angle: friction-free acceleration", "a = F*cos(th)/m", "a:acc F:force th:angle m:mass");

/* ---------- work and energy (vol. 1 ch. 7-8) ---------- */
F("energy", "work by a constant force", "W = F*d*cos(th)", "W:energy F:force d:len th:angle");
F("energy", "kinetic energy", "K = 0.5*m*v^2", "K:energy m:mass v:speed");
F("energy", "speed from kinetic energy", "v = sqrt(2*K/m)", "v:speed K:energy m:mass");
F("energy", "gravitational potential energy", "U = m*K_g*h", "U:energy m:mass h:len");
F("energy", "spring potential energy", "U = 0.5*k*x^2", "U:energy k:spring x:len");
F("energy", "power as work per time", "P = W/t", "P:power W:energy t:time");
F("energy", "power as force times speed", "P = F*v", "P:power F:force v:speed");
F("energy", "work-energy theorem", "W = 0.5*m*v^2 - 0.5*m*v0^2", "W:energy m:mass v:speed v0:speed", { v: [3, 6], v0: [0.5, 2.5] });
F("energy", "speed after falling (energy)", "v = sqrt(v0^2 + 2*K_g*h)", "v:speed v0:speed h:len");
F("energy", "spring launch speed", "v = x*sqrt(k/m)", "v:speed x:len k:spring m:mass");
F("energy", "spring compression by falling mass at speed", "x = v*sqrt(m/k)", "x:len v:speed m:mass k:spring");
F("energy", "height reached by a spring launch", "h = k*x^2/(2*m*K_g)", "h:len k:spring x:len m:mass");
F("energy", "friction work over a distance", "W = mu*m*K_g*d", "W:energy mu:count m:mass d:len", { mu: [0.1, 0.8] });
F("energy", "stopping distance from friction", "d = v^2/(2*mu*K_g)", "d:len v:speed mu:count", { mu: [0.1, 0.8] });
F("energy", "efficiency", "e = Pout/Pin", "e:ratio Pout:power Pin:power", { Pout: [0.5, 1], Pin: [2, 5] });
F("energy", "pendulum speed at bottom", "v = sqrt(2*K_g*L*(1 - cos(th)))", "v:speed L:len th:angle");
F("energy", "energy lost to friction on a slope (speed at bottom)", "v = sqrt(2*K_g*h - 2*mu*K_g*cos(th)*h/sin(th))", "v:speed h:len mu:count th:angle", { mu: [0.05, 0.3], th: [0.6, 1.2] });
F("energy", "power to lift at constant speed", "P = m*K_g*v", "P:power m:mass v:speed");

/* ---------- momentum (vol. 1 ch. 9) ---------- */
F("mom", "momentum", "p = m*v", "p:mom m:mass v:speed");
F("mom", "impulse from force and time", "J = F*t", "J:mom F:force t:time");
F("mom", "average force from momentum change", "F = m*(v - v0)/t", "F:force m:mass v:speed v0:speed t:time", { v: [3, 6], v0: [0.5, 2.5] });
F("mom", "perfectly inelastic collision", "v = (m1*v1 + m2*v2)/(m1 + m2)", "v:speed m1:mass v1:speed m2:mass v2:speed");
F("mom", "elastic collision, target at rest: first body after", "v = (m1 - m2)*v1/(m1 + m2)", "v:speed m1:mass m2:mass v1:speed", { m1: [3, 5], m2: [0.5, 2] });
F("mom", "elastic collision, target at rest: second body after", "v = 2*m1*v1/(m1 + m2)", "v:speed m1:mass m2:mass v1:speed");
F("mom", "kinetic energy lost in a perfectly inelastic collision (target at rest)", "dK = 0.5*m1*v1^2*m2/(m1 + m2)", "dK:energy m1:mass v1:speed m2:mass");
F("mom", "centre of mass of two bodies", "x = (m1*x1 + m2*x2)/(m1 + m2)", "x:len m1:mass x1:len m2:mass x2:len");
F("mom", "ballistic pendulum: height", "h = (m1*v1/(m1 + m2))^2/(2*K_g)", "h:len m1:mass v1:speed m2:mass");
F("mom", "recoil speed", "v = m1*v1/m2", "v:speed m1:mass v1:speed m2:mass");
F("mom", "rocket thrust", "F = u*R", "F:force u:speed R:mass", { R: [0.5, 5] });

/* ---------- rotation (vol. 1 ch. 10-11) ---------- */
F("rot", "ω = ω0 + αt", "w = w0 + al*t", "w:angvel w0:angvel al:angacc t:time");
F("rot", "θ = ω0 t + ½αt²", "th = w0*t + 0.5*al*t^2", "th:angle w0:angvel al:angacc t:time");
F("rot", "ω² = ω0² + 2αθ", "w = sqrt(w0^2 + 2*al*th)", "w:angvel w0:angvel al:angacc th:angle");
F("rot", "tangential acceleration", "a = al*r", "a:acc al:angacc r:len");
F("rot", "rotational kinetic energy", "K = 0.5*I*w^2", "K:energy I:inertia w:angvel");
F("rot", "moment of inertia, point mass", "I = m*r^2", "I:inertia m:mass r:len");
F("rot", "moment of inertia, solid disc", "I = 0.5*m*r^2", "I:inertia m:mass r:len");
F("rot", "moment of inertia, rod about centre", "I = m*L^2/12", "I:inertia m:mass L:len");
F("rot", "moment of inertia, rod about end", "I = m*L^2/3", "I:inertia m:mass L:len");
F("rot", "moment of inertia, solid sphere", "I = 0.4*m*r^2", "I:inertia m:mass r:len");
F("rot", "moment of inertia, thin hoop", "I = m*r^2", "I:inertia m:mass r:len");
F("rot", "parallel axis theorem", "I = Ic + m*d^2", "I:inertia Ic:inertia m:mass d:len");
F("rot", "torque", "tau = r*F*sin(th)", "tau:torque r:len F:force th:angle");
F("rot", "Newton's second law for rotation", "al = tau/I", "al:angacc tau:torque I:inertia");
F("rot", "rotational power", "P = tau*w", "P:power tau:torque w:angvel");
F("rot", "rotational work", "W = tau*th", "W:energy tau:torque th:angle");
F("rot", "angular momentum of a rigid body", "Lm = I*w", "Lm:angmom I:inertia w:angvel");
F("rot", "angular momentum of a point mass", "Lm = m*v*r", "Lm:angmom m:mass v:speed r:len");
F("rot", "conservation of angular momentum", "w = I1*w1/I2", "w:angvel I1:inertia w1:angvel I2:inertia");
F("rot", "rolling without slipping: speed at bottom, solid cylinder", "v = sqrt(4*K_g*h/3)", "v:speed h:len");
F("rot", "rolling without slipping: speed at bottom, solid sphere", "v = sqrt(10*K_g*h/7)", "v:speed h:len");
F("rot", "rolling without slipping: speed at bottom, hoop", "v = sqrt(K_g*h)", "v:speed h:len");
F("rot", "rolling down an incline: acceleration, solid cylinder", "a = 2*K_g*sin(th)/3", "a:acc th:angle");
F("rot", "rolling down an incline: acceleration, solid sphere", "a = 5*K_g*sin(th)/7", "a:acc th:angle");
F("rot", "kinetic energy of a rolling disc", "K = 0.75*m*v^2", "K:energy m:mass v:speed");
F("rot", "string unwinding from a disc pulley: acceleration of hanging mass", "a = m*K_g/(m + 0.5*M)", "a:acc m:mass M:mass");
F("rot", "angular velocity from rpm-type frequency", "w = 2*pi*f", "w:angvel f:freq");
F("rot", "static equilibrium: lever", "F2 = F1*d1/d2", "F2:force F1:force d1:len d2:len");

/* ---------- oscillations and fluids (vol. 1 ch. 14-15) ---------- */
F("osc", "spring oscillator: angular frequency", "w = sqrt(k/m)", "w:angvel k:spring m:mass");
F("osc", "spring oscillator: period", "T = 2*pi*sqrt(m/k)", "T:time m:mass k:spring");
F("osc", "simple pendulum: period", "T = 2*pi*sqrt(L/K_g)", "T:time L:len");
F("osc", "physical pendulum: period", "T = 2*pi*sqrt(I/(m*K_g*d))", "T:time I:inertia m:mass d:len");
F("osc", "frequency from period", "f = 1/T", "f:freq T:time");
F("osc", "SHM: maximum speed", "v = A*w", "v:speed A:len w:angvel");
F("osc", "SHM: maximum acceleration", "a = A*w^2", "a:acc A:len w:angvel");
F("osc", "SHM: total energy", "E = 0.5*k*A^2", "E:energy k:spring A:len");
F("osc", "SHM: speed at position x", "v = sqrt(k/m)*sqrt(A^2 - x^2)", "v:speed k:spring m:mass A:len x:len", { A: [3, 5], x: [0.5, 2.5] });
F("osc", "springs in series", "k = k1*k2/(k1 + k2)", "k:spring k1:spring k2:spring");
F("osc", "springs in parallel", "k = k1 + k2", "k:spring k1:spring k2:spring");
F("osc", "spring stretch from hanging mass", "x = m*K_g/k", "x:len m:mass k:spring");
F("fluid", "density", "rho = m/V", "rho:dens m:mass V:vol");
F("fluid", "pressure", "p = F/A", "p:pres F:force A:area");
F("fluid", "pressure at depth", "p = p0 + rho*K_g*h", "p:pres p0:pres rho:dens h:len");
F("fluid", "gauge pressure at depth", "p = rho*K_g*h", "p:pres rho:dens h:len");
F("fluid", "buoyant force", "F = rho*V*K_g", "F:force rho:dens V:vol");
F("fluid", "floating fraction submerged", "f = rho/rho2", "f:ratio rho:dens rho2:dens", { rho: [0.5, 0.9], rho2: [1, 1.5] });
F("fluid", "apparent weight in a fluid", "W = (rho - rho2)*V*K_g", "W:force rho:dens rho2:dens V:vol", { rho: [3, 6], rho2: [0.5, 2] });
F("fluid", "hydraulic press", "F2 = F1*A2/A1", "F2:force F1:force A2:area A1:area");
F("fluid", "flow rate", "Q = A*v", "Q:flow A:area v:speed");
F("fluid", "continuity equation", "v2 = A1*v1/A2", "v2:speed A1:area v1:speed A2:area");
F("fluid", "Bernoulli: pressure change with speed (same height)", "p2 = p1 + 0.5*rho*(v1^2 - v2^2)", "p2:pres p1:pres rho:dens v1:speed v2:speed", { p1: [5000, 9000] });
F("fluid", "Torricelli: speed out of a hole", "v = sqrt(2*K_g*h)", "v:speed h:len");
F("fluid", "mass flow rate", "mf = rho*A*v", "mf:mass rho:dens A:area v:speed");

/* ---------- gravitation (vol. 1 ch. 13, noter-06) ---------- */
F("grav", "Newton's law of gravitation", "F = K_G*m1*m2/r^2", "F:force m1:mass m2:mass r:len", { m1: [1e10, 5e10], m2: [1e10, 5e10] });
F("grav", "g at distance r from a planet", "g = K_G*M/r^2", "g:acc M:mass r:len", { M: [1e24, 9e24], r: [6e6, 9e6] });
F("grav", "g at height h above surface", "g = K_G*M/(R + h)^2", "g:acc M:mass R:len h:len", { M: [1e24, 9e24], R: [5e6, 7e6], h: [1e5, 1e6] });
F("grav", "gravitational potential energy", "U = -K_G*M*m/r", "U:energy M:mass m:mass r:len", { M: [1e24, 9e24], r: [6e6, 9e6] });
F("grav", "escape speed", "v = sqrt(2*K_G*M/r)", "v:speed M:mass r:len", { M: [1e24, 9e24], r: [6e6, 9e6] });
F("grav", "circular orbit speed", "v = sqrt(K_G*M/r)", "v:speed M:mass r:len", { M: [1e24, 9e24], r: [6e6, 9e6] });
F("grav", "orbital period (Kepler III)", "T = 2*pi*sqrt(r^3/(K_G*M))", "T:time r:len M:mass", { M: [1e24, 9e24], r: [6e6, 9e6] });
F("grav", "mass of the central body from an orbit", "M = 4*pi^2*r^3/(K_G*T^2)", "M:mass r:len T:time", { r: [6e6, 9e6], T: [5000, 9000] });
F("grav", "orbit radius from period", "r = (K_G*M*T^2/(4*pi^2))^(1/3)", "r:len M:mass T:time", { M: [1e24, 9e24], T: [5000, 9000] });
F("grav", "total energy of a circular orbit", "E = -K_G*M*m/(2*r)", "E:energy M:mass m:mass r:len", { M: [1e24, 9e24], r: [6e6, 9e6] });
F("grav", "kinetic energy in a circular orbit", "K = K_G*M*m/(2*r)", "K:energy M:mass m:mass r:len", { M: [1e24, 9e24], r: [6e6, 9e6] });
F("grav", "energy needed to move to a higher circular orbit", "W = K_G*M*m/2*(1/r1 - 1/r2)", "W:energy M:mass m:mass r1:len r2:len", { M: [1e24, 9e24], r1: [6e6, 7e6], r2: [8e6, 9e6] });
F("grav", "speed at r from energy conservation (launched at v0 from R)", "v = sqrt(v0^2 - 2*K_G*M*(1/R - 1/r))", "v:speed v0:speed M:mass R:len r:len", { M: [1e24, 3e24], R: [6e6, 6.5e6], r: [7e6, 8e6], v0: [9000, 12000] });
F("grav", "vis-viva", "v = sqrt(K_G*M*(2/r - 1/a))", "v:speed M:mass r:len a:len", { M: [1e24, 9e24], r: [6e6, 7e6], a: [7.5e6, 9e6] });
F("grav", "surface gravity from density and radius", "g = 4*pi*K_G*rho*R/3", "g:acc rho:dens R:len", { rho: [3000, 6000], R: [5e6, 7e6] });
F("grav", "tidal difference in g", "dg = 2*K_G*M*l/r^3", "dg:acc M:mass l:len r:len", { M: [1e24, 9e24], r: [6e6, 9e6] });
F("grav", "Schwarzschild radius", "R = 2*K_G*M/K_c^2", "R:len M:mass", { M: [1e30, 9e30] });

/* ---------- temperature and heat (vol. 2 ch. 1, noter-01) ---------- */
F("heat", "linear thermal expansion", "dL = al*L*dT", "dL:len al:expan L:len dT:dT", { al: [1e-5, 3e-5], dT: [10, 100] });
F("heat", "volume thermal expansion", "dV = beta*V*dT", "dV:vol beta:expan V:vol dT:dT", { beta: [1e-5, 5e-4], dT: [10, 100] });
F("heat", "area thermal expansion", "dA = 2*al*A*dT", "dA:area al:expan A:area dT:dT", { al: [1e-5, 3e-5], dT: [10, 100] });
F("heat", "thermal stress", "s = Y*al*dT", "s:stress Y:stress al:expan dT:dT", { Y: [1e10, 2e11], al: [1e-5, 3e-5], dT: [10, 100] });
F("heat", "heat to warm a body", "Q = m*c*dT", "Q:energy m:mass c:cspec dT:dT", { c: [400, 4200], dT: [5, 80] });
F("heat", "latent heat", "Q = m*Lh", "Q:energy m:mass Lh:latent", { Lh: [1e5, 2.3e6] });
F("heat", "mixing: final temperature of two bodies", "Tf = (m1*c1*T1 + m2*c2*T2)/(m1*c1 + m2*c2)", "Tf:T m1:mass c1:cspec T1:T m2:mass c2:cspec T2:T", { c1: [400, 4200], c2: [400, 4200] });
F("heat", "heat conduction", "P = kc*A*dT/d", "P:power kc:kcond A:area dT:dT d:len", { kc: [0.02, 400], dT: [5, 50], d: [0.01, 0.2] });
F("heat", "conduction through two layers", "P = A*dT/(d1/k1 + d2/k2)", "P:power A:area dT:dT d1:len k1:kcond d2:len k2:kcond", { dT: [5, 50], d1: [0.01, 0.2], d2: [0.01, 0.2], k1: [0.02, 1], k2: [0.02, 1] });
F("heat", "Stefan-Boltzmann radiation", "P = K_sig*eps*A*T^4", "P:power eps:ratio A:area T:T");
F("heat", "net radiation", "P = K_sig*eps*A*(T^4 - Ts^4)", "P:power eps:ratio A:area T:T Ts:T", { T: [400, 600], Ts: [250, 350] });
F("heat", "time to heat with a power", "t = m*c*dT/P", "t:time m:mass c:cspec dT:dT P:power", { c: [400, 4200], dT: [5, 80], P: [500, 3000] });
F("heat", "heat capacity", "C = m*c", "C:entropy m:mass c:cspec", { c: [400, 4200] });

/* ---------- kinetic theory of gases (vol. 2 ch. 2, noter-02) ---------- */
F("gas", "ideal gas law with moles", "p = n*K_R*T/V", "p:pres n:amount T:T V:vol");
F("gas", "ideal gas law with molecules", "p = N*K_kB*T/V", "p:pres N:count T:T V:vol", { N: [1e22, 1e24] });
F("gas", "number of molecules from moles", "N = n*K_NA", "N:count n:amount");
F("gas", "moles from mass", "n = m/M", "n:amount m:mass M:molar", { M: [0.002, 0.044] });
F("gas", "combined gas law", "p2 = p1*V1*T2/(T1*V2)", "p2:pres p1:pres V1:vol T2:T T1:T V2:vol");
F("gas", "average kinetic energy per molecule", "K = 1.5*K_kB*T", "K:energy T:T");
F("gas", "rms speed", "v = sqrt(3*K_R*T/M)", "v:speed T:T M:molar", { M: [0.002, 0.044] });
F("gas", "rms speed from molecule mass", "v = sqrt(3*K_kB*T/m)", "v:speed T:T m:mass", { m: [3e-27, 7e-26] });
F("gas", "most probable speed", "v = sqrt(2*K_R*T/M)", "v:speed T:T M:molar", { M: [0.002, 0.044] });
F("gas", "average speed", "v = sqrt(8*K_R*T/(pi*M))", "v:speed T:T M:molar", { M: [0.002, 0.044] });
F("gas", "internal energy of a monatomic gas", "U = 1.5*n*K_R*T", "U:energy n:amount T:T");
F("gas", "internal energy of a diatomic gas", "U = 2.5*n*K_R*T", "U:energy n:amount T:T");
F("gas", "pressure from molecular speeds", "p = N*m*v^2/(3*V)", "p:pres N:count m:mass v:speed V:vol", { N: [1e22, 1e24], m: [3e-27, 7e-26], v: [300, 900] });
F("gas", "mean free path", "lam = K_kB*T/(sqrt(2)*pi*d^2*p)", "lam:len T:T d:len p:pres", { d: [1e-10, 4e-10], p: [1e4, 1e5] });
F("gas", "density of an ideal gas", "rho = p*M/(K_R*T)", "rho:dens p:pres M:molar T:T", { p: [5e4, 2e5], M: [0.002, 0.044] });
F("gas", "heat at constant volume", "Q = n*Cv*dT", "Q:energy n:amount Cv:cmol dT:dT", { Cv: [12, 30], dT: [5, 80] });
F("gas", "heat at constant pressure", "Q = n*(Cv + K_R)*dT", "Q:energy n:amount Cv:cmol dT:dT", { Cv: [12, 30], dT: [5, 80] });

/* ---------- first law (vol. 2 ch. 3, noter-03) ---------- */
F("gas", "first law", "dU = Q - W", "dU:energy Q:energy W:energy", { Q: [3, 6], W: [0.5, 2.5] });
F("gas", "work at constant pressure", "W = p*(V2 - V1)", "W:energy p:pres V2:vol V1:vol", { V2: [3, 6], V1: [0.5, 2.5] });
F("gas", "work in an isothermal process", "W = n*K_R*T*ln(V2/V1)", "W:energy n:amount T:T V2:vol V1:vol", { V2: [3, 6], V1: [0.5, 2.5] });
F("gas", "isothermal work from pressures", "W = n*K_R*T*ln(p1/p2)", "W:energy n:amount T:T p1:pres p2:pres", { p1: [3, 6], p2: [0.5, 2.5] });
F("gas", "change in internal energy", "dU = n*Cv*dT", "dU:energy n:amount Cv:cmol dT:dT", { Cv: [12, 30], dT: [5, 80] });
F("gas", "adiabatic: pressure after", "p2 = p1*(V1/V2)^ga", "p2:pres p1:pres V1:vol V2:vol ga:count", { ga: [1.3, 1.67] });
F("gas", "adiabatic: temperature after", "T2 = T1*(V1/V2)^(ga - 1)", "T2:T T1:T V1:vol V2:vol ga:count", { ga: [1.3, 1.67] });
F("gas", "adiabatic work", "W = (p1*V1 - p2*V2)/(ga - 1)", "W:energy p1:pres V1:vol p2:pres V2:vol ga:count", { p1: [3, 6], p2: [0.5, 1], V1: [0.5, 1], V2: [1.5, 3], ga: [1.3, 1.67] });
F("gas", "adiabatic work from temperatures", "W = n*Cv*(T1 - T2)", "W:energy n:amount Cv:cmol T1:T T2:T", { Cv: [12, 30], T1: [450, 550], T2: [250, 350] });
F("gas", "ratio of heat capacities", "ga = (Cv + K_R)/Cv", "ga:count Cv:cmol", { Cv: [12, 30] });

/* ---------- second law, engines, heat pumps (vol. 2 ch. 4, noter-04/05) ---------- */
F("engine", "efficiency of an engine", "e = W/Qh", "e:ratio W:energy Qh:energy", { W: [0.5, 1.5], Qh: [2, 5] });
F("engine", "efficiency from heats", "e = 1 - Qc/Qh", "e:ratio Qc:energy Qh:energy", { Qc: [0.5, 1.5], Qh: [2, 5] });
F("engine", "work of an engine", "W = Qh - Qc", "W:energy Qh:energy Qc:energy", { Qh: [3, 6], Qc: [0.5, 2.5] });
F("engine", "Carnot efficiency", "e = 1 - Tc/Th", "e:ratio Tc:T Th:T", { Th: [500, 900], Tc: [250, 400] });
F("engine", "refrigerator coefficient of performance", "K = Qc/W", "K:count Qc:energy W:energy");
F("engine", "heat pump coefficient of performance", "K = Qh/W", "K:count Qh:energy W:energy", { Qh: [3, 6], W: [0.5, 2] });
F("engine", "Carnot refrigerator COP", "K = Tc/(Th - Tc)", "K:count Tc:T Th:T", { Th: [300, 350], Tc: [250, 290] });
F("engine", "Carnot heat pump COP", "K = Th/(Th - Tc)", "K:count Tc:T Th:T", { Th: [300, 350], Tc: [250, 290] });
F("engine", "heat delivered by a heat pump", "Qh = Qc + W", "Qh:energy Qc:energy W:energy");
F("engine", "entropy change at constant temperature", "dS = Q/T", "dS:entropy Q:energy T:T");
F("engine", "entropy change when heating", "dS = m*c*ln(T2/T1)", "dS:entropy m:mass c:cspec T2:T T1:T", { c: [400, 4200], T1: [270, 300], T2: [320, 370] });
F("engine", "entropy of an isothermal gas expansion", "dS = n*K_R*ln(V2/V1)", "dS:entropy n:amount V2:vol V1:vol", { V2: [3, 6], V1: [0.5, 2.5] });
F("engine", "entropy of melting", "dS = m*Lh/T", "dS:entropy m:mass Lh:latent T:T", { Lh: [1e5, 4e5] });
F("engine", "entropy of a gas at constant volume", "dS = n*Cv*ln(T2/T1)", "dS:entropy n:amount Cv:cmol T2:T T1:T", { Cv: [12, 30], T1: [270, 300], T2: [320, 370] });
F("engine", "entropy of a gas at constant pressure", "dS = n*(Cv + K_R)*ln(T2/T1)", "dS:entropy n:amount Cv:cmol T2:T T1:T", { Cv: [12, 30], T1: [270, 300], T2: [320, 370] });
F("engine", "entropy produced by heat flow between reservoirs", "dS = Q/Tc - Q/Th", "dS:entropy Q:energy Tc:T Th:T", { Th: [500, 900], Tc: [250, 400] });
F("engine", "engine power", "P = e*Ph", "P:power e:ratio Ph:power");

/* ---------- electric charge and field (vol. 2 ch. 5-6, noter-07) ---------- */
F("elec", "Coulomb's law", "F = K_k*q1*q2/r^2", "F:force q1:charge q2:charge r:len", { q1: [1e-6, 9e-6], q2: [1e-6, 9e-6] });
F("elec", "field of a point charge", "E = K_k*q/r^2", "E:efield q:charge r:len", { q: [1e-9, 9e-9] });
F("elec", "force on a charge in a field", "F = q*E", "F:force q:charge E:efield", { q: [1e-6, 9e-6], E: [1e3, 1e5] });
F("elec", "acceleration of a charge in a field", "a = q*E/m", "a:acc q:charge E:efield m:mass", { q: [1e-19, 3e-19], E: [1e3, 1e5], m: [1e-30, 1e-26] });
F("elec", "field of a line charge", "E = lam/(2*pi*K_eps0*r)", "E:efield lam:lamq r:len", { lam: [1e-9, 9e-9] });
F("elec", "field of a charged plane", "E = sig/(2*K_eps0)", "E:efield sig:sigq", { sig: [1e-9, 9e-9] });
F("elec", "field between capacitor plates", "E = sig/K_eps0", "E:efield sig:sigq", { sig: [1e-9, 9e-9] });
F("elec", "field outside a charged sphere", "E = K_k*Q/r^2", "E:efield Q:charge r:len", { Q: [1e-9, 9e-9] });
F("elec", "electric flux through a flat surface", "Phi = E*A*cos(th)", "Phi:flux E:efield A:area th:angle");
F("elec", "Gauss: charge enclosed from flux", "Q = K_eps0*Phi", "Q:charge Phi:flux", { Phi: [1e2, 1e4] });
F("elec", "field from surface charge on a conductor", "E = sig/K_eps0", "E:efield sig:sigq", { sig: [1e-9, 9e-9] });

/* ---------- potential (vol. 2 ch. 7, noter-08) ---------- */
F("elec", "potential energy of two charges", "U = K_k*q1*q2/r", "U:energy q1:charge q2:charge r:len", { q1: [1e-6, 9e-6], q2: [1e-6, 9e-6] });
F("elec", "potential of a point charge", "Vp = K_k*q/r", "Vp:volt q:charge r:len", { q: [1e-9, 9e-9] });
F("elec", "work by a field moving a charge", "W = q*dV", "W:energy q:charge dV:volt", { q: [1e-6, 9e-6], dV: [10, 1000] });
F("elec", "speed of a charge after a potential difference", "v = sqrt(2*q*dV/m)", "v:speed q:charge dV:volt m:mass", { q: [1.6e-19, 3.2e-19], dV: [10, 1000], m: [9e-31, 7e-27] });
F("elec", "uniform field from potential difference", "E = dV/d", "E:efield dV:volt d:len", { dV: [10, 1000], d: [0.001, 0.05] });
F("elec", "electron-volt energy", "K = K_e*dV", "K:energy dV:volt", { dV: [10, 1000] });

/* ---------- capacitance (vol. 2 ch. 8) ---------- */
F("elec", "capacitance definition", "C = Q/dV", "C:cap Q:charge dV:volt", { Q: [1e-9, 9e-9], dV: [10, 100] });
F("elec", "parallel-plate capacitor", "C = K_eps0*A/d", "C:cap A:area d:len", { A: [0.01, 0.1], d: [0.001, 0.01] });
F("elec", "parallel-plate capacitor with dielectric", "C = kap*K_eps0*A/d", "C:cap kap:count A:area d:len", { kap: [2, 6], A: [0.01, 0.1], d: [0.001, 0.01] });
F("elec", "capacitors in series", "C = C1*C2/(C1 + C2)", "C:cap C1:cap C2:cap", { C1: [1e-6, 9e-6], C2: [1e-6, 9e-6] });
F("elec", "capacitors in parallel", "C = C1 + C2", "C:cap C1:cap C2:cap", { C1: [1e-6, 9e-6], C2: [1e-6, 9e-6] });
F("elec", "energy stored in a capacitor", "U = 0.5*C*dV^2", "U:energy C:cap dV:volt", { C: [1e-6, 9e-6], dV: [10, 100] });
F("elec", "energy stored from charge", "U = Q^2/(2*C)", "U:energy Q:charge C:cap", { C: [1e-6, 9e-6], Q: [1e-5, 9e-5] });
F("elec", "energy density of a field", "u = 0.5*K_eps0*E^2", "u:pres E:efield", { E: [1e4, 1e6] });
F("elec", "spherical capacitor", "C = 4*pi*K_eps0*R1*R2/(R2 - R1)", "C:cap R1:len R2:len", { R1: [0.01, 0.05], R2: [0.06, 0.1] });
F("elec", "isolated sphere capacitance", "C = 4*pi*K_eps0*R", "C:cap R:len");

/* ---------- current and resistance (vol. 2 ch. 9, noter-08) ---------- */
F("circ", "current from charge", "I = Q/t", "I:current Q:charge t:time");
F("circ", "drift speed", "vd = I/(n*K_e*A)", "vd:speed I:current n:pervol A:area", { n: [1e28, 9e28], A: [1e-7, 5e-6] });
F("circ", "Ohm's law", "I = U/R", "I:current U:volt R:res");
F("circ", "resistance of a wire", "R = rho*L/A", "R:res rho:rhoe L:len A:area", { rho: [1e-8, 1e-6], A: [1e-7, 5e-6] });
F("circ", "resistance of a wire from diameter", "R = 4*rho*L/(pi*d^2)", "R:res rho:rhoe L:len d:len", { rho: [1e-8, 1e-6], d: [3e-4, 3e-3] });
F("circ", "resistance change with temperature", "R = R0*(1 + al*dT)", "R:res R0:res al:tcoef dT:dT", { al: [1e-3, 6e-3], dT: [10, 200] });
F("circ", "electric power", "P = U*I", "P:power U:volt I:current");
F("circ", "power in a resistor from current", "P = I^2*R", "P:power I:current R:res");
F("circ", "power in a resistor from voltage", "P = U^2/R", "P:power U:volt R:res");
F("circ", "energy used", "E = P*t", "E:energy P:power t:time");
F("circ", "current density", "J = I/A", "J:jcur I:current A:area");

/* ---------- DC circuits (vol. 2 ch. 10) ---------- */
F("circ", "resistors in series", "R = R1 + R2", "R:res R1:res R2:res");
F("circ", "resistors in parallel", "R = R1*R2/(R1 + R2)", "R:res R1:res R2:res");
F("circ", "three resistors in parallel", "R = 1/(1/R1 + 1/R2 + 1/R3)", "R:res R1:res R2:res R3:res");
F("circ", "terminal voltage of a battery", "U = emf - I*r", "U:volt emf:emf I:current r:res", { emf: [9, 12], I: [0.5, 2], r: [0.1, 1] });
F("circ", "current from a battery with internal resistance", "I = emf/(R + r)", "I:current emf:emf R:res r:res");
F("circ", "voltage divider", "U2 = U*R2/(R1 + R2)", "U2:volt U:volt R1:res R2:res");
F("circ", "current divider", "I2 = I*R1/(R1 + R2)", "I2:current I:current R1:res R2:res");
F("circ", "RC time constant", "tau = R*C", "tau:time R:res C:cap", { R: [1e3, 1e5], C: [1e-6, 1e-4] });
F("circ", "charging capacitor voltage", "U = emf*(1 - exp(-t/(R*C)))", "U:volt emf:emf t:time R:res C:cap", { R: [1e3, 1e4], C: [1e-4, 5e-4], t: [0.1, 2] });
F("circ", "discharging capacitor voltage", "U = U0*exp(-t/(R*C))", "U:volt U0:volt t:time R:res C:cap", { R: [1e3, 1e4], C: [1e-4, 5e-4], t: [0.1, 2] });
F("circ", "discharge current at the start", "I = U0/R", "I:current U0:volt R:res");
F("circ", "maximum power transfer", "P = emf^2/(4*r)", "P:power emf:emf r:res");
F("circ", "battery capacity in energy", "E = U*Q", "E:energy U:volt Q:charge");

/* ---------- magnetic forces and fields (vol. 2 ch. 11-12, noter-09/10) ---------- */
F("mag", "magnetic force on a moving charge", "F = q*v*B*sin(th)", "F:force q:charge v:speed B:bfield th:angle", { q: [1.6e-19, 3.2e-19], v: [1e5, 1e6], B: [0.01, 1] });
F("mag", "radius of a charged particle's circle", "r = m*v/(q*B)", "r:len m:mass v:speed q:charge B:bfield", { m: [9e-31, 7e-27], v: [1e5, 1e6], q: [1.6e-19, 3.2e-19], B: [0.01, 1] });
F("mag", "cyclotron period", "T = 2*pi*m/(q*B)", "T:time m:mass q:charge B:bfield", { m: [9e-31, 7e-27], q: [1.6e-19, 3.2e-19], B: [0.01, 1] });
F("mag", "cyclotron frequency", "f = q*B/(2*pi*m)", "f:freq q:charge B:bfield m:mass", { m: [9e-31, 7e-27], q: [1.6e-19, 3.2e-19], B: [0.01, 1] });
F("mag", "velocity selector", "v = E/B", "v:speed E:efield B:bfield", { E: [1e3, 1e5], B: [0.01, 1] });
F("mag", "cyclotron maximum kinetic energy", "K = q^2*B^2*R^2/(2*m)", "K:energy q:charge B:bfield R:len m:mass", { m: [1.6e-27, 7e-27], q: [1.6e-19, 3.2e-19], B: [0.5, 2] });
F("mag", "momentum from radius", "p = q*B*r", "p:mom q:charge B:bfield r:len", { q: [1.6e-19, 3.2e-19], B: [0.01, 1] });
F("mag", "force on a current-carrying wire", "F = I*L*B*sin(th)", "F:force I:current L:len B:bfield th:angle");
F("mag", "magnetic dipole moment of a loop", "mu = N*I*A", "mu:dipole N:count I:current A:area", { N: [1, 100] });
F("mag", "torque on a current loop", "tau = N*I*A*B*sin(th)", "tau:torque N:count I:current A:area B:bfield th:angle", { N: [1, 100] });
F("mag", "dipole potential energy", "U = -mu*B*cos(th)", "U:energy mu:dipole B:bfield th:angle");
F("mag", "Hall voltage", "VH = I*B/(n*K_e*d)", "VH:volt I:current B:bfield n:pervol d:len", { n: [1e28, 9e28], d: [1e-4, 1e-3] });
F("mag", "field of a long straight wire", "B = K_mu0*I/(2*pi*r)", "B:bfield I:current r:len");
F("mag", "force per length between parallel wires", "f = K_mu0*I1*I2/(2*pi*d)", "f:forcelen I1:current I2:current d:len");
F("mag", "force between parallel wires over a length", "F = K_mu0*I1*I2*L/(2*pi*d)", "F:force I1:current I2:current L:len d:len");
F("mag", "field at the centre of a circular loop", "B = K_mu0*N*I/(2*R)", "B:bfield N:count I:current R:len", { N: [1, 100] });
F("mag", "field inside a solenoid", "B = K_mu0*N*I/L", "B:bfield N:count I:current L:len", { N: [100, 1000] });
F("mag", "field inside a solenoid from turns per length", "B = K_mu0*n*I", "B:bfield n:perlen I:current", { n: [100, 5000] });
F("mag", "field inside a toroid", "B = K_mu0*N*I/(2*pi*r)", "B:bfield N:count I:current r:len", { N: [100, 1000] });
F("mag", "field on the axis of a loop", "B = K_mu0*I*R^2/(2*(R^2 + x^2)^1.5)", "B:bfield I:current R:len x:len");
F("mag", "magnetic flux", "Phi = B*A*cos(th)", "Phi:flux B:bfield A:area th:angle");

/* ---------- induction (vol. 2 ch. 13, noter-12) ---------- */
F("ind", "Faraday's law (average emf)", "emf = N*dPhi/t", "emf:emf N:count dPhi:flux t:time", { N: [1, 100] });
F("ind", "emf from a changing field", "emf = N*A*dB", "emf:emf N:count A:area dB:dBdt", { N: [1, 100] });
F("ind", "motional emf", "emf = B*L*v", "emf:emf B:bfield L:len v:speed");
F("ind", "current in a sliding rod circuit", "I = B*L*v/R", "I:current B:bfield L:len v:speed R:res");
F("ind", "magnetic braking force on a sliding rod", "F = B^2*L^2*v/R", "F:force B:bfield L:len v:speed R:res");
F("ind", "power dissipated by a sliding rod", "P = (B*L*v)^2/R", "P:power B:bfield L:len v:speed R:res");
F("ind", "terminal speed of a falling rod on rails", "v = m*K_g*R/(B^2*L^2)", "v:speed m:mass R:res B:bfield L:len", { m: [0.01, 0.1] });
F("ind", "generator peak emf", "emf = N*B*A*w", "emf:emf N:count B:bfield A:area w:angvel", { N: [1, 100] });
F("ind", "induced electric field in a changing field (inside)", "E = r*dB/2", "E:efield r:len dB:dBdt");
F("ind", "emf of a rotating rod", "emf = 0.5*B*w*L^2", "emf:emf B:bfield w:angvel L:len");
F("ind", "charge through a loop when the flux changes", "Q = N*dPhi/R", "Q:charge N:count dPhi:flux R:res", { N: [1, 100] });
F("ind", "motor back emf", "U = emf + I*R", "U:volt emf:emf I:current R:res");
F("ind", "transformer voltage ratio", "U2 = U1*N2/N1", "U2:volt U1:volt N2:count N1:count", { N1: [100, 500], N2: [10, 90] });
F("ind", "transformer current ratio", "I2 = I1*N1/N2", "I2:current I1:current N1:count N2:count", { N1: [100, 500], N2: [10, 90] });
F("ind", "energy stored in an inductor", "U = 0.5*Lh*I^2", "U:energy Lh:ind I:current", { Lh: [0.01, 1] });
F("ind", "inductance of a solenoid", "Lh = K_mu0*N^2*A/l", "Lh:ind N:count A:area l:len", { N: [100, 1000], A: [1e-4, 1e-3] });
F("ind", "RL time constant", "tau = Lh/R", "tau:time Lh:ind R:res", { Lh: [0.01, 1] });

/* ---------- the course's Formula Booklet (10060): formulas it writes that are not among the ones above ---------- */
F("bk-kin", "time of flight from a height y0", "t = (v0*sin(th) + sqrt((v0*sin(th))^2 + 2*K_g*y0))/K_g", "t:time v0:speed th:angle y0:len");
F("bk-kin", "maximal height from y0", "h = y0 + (v0*sin(th))^2/(2*K_g)", "h:len y0:len v0:speed th:angle");
F("bk-kin", "vertical position in a throw", "y = y0 + v0*t - 0.5*K_g*t^2", "y:len y0:len v0:speed t:time", { y0: [30, 40], t: [0.5, 1.5] });
F("bk-kin", "period from angular velocity", "T = 2*pi/w", "T:time w:angvel");
F("bk-kin", "total acceleration from its two parts", "a = sqrt(ac^2 + at^2)", "a:acc ac:acc at:acc");
F("bk-force", "centripetal force from ω", "F = m*R*w^2", "F:force m:mass R:len w:angvel");
F("bk-force", "maximal static friction", "f = mu*N", "f:force mu:ratio N:force");
F("bk-energy", "kinetic energy from momentum", "K = p^2/(2*m)", "K:energy p:mom m:mass");
F("bk-energy", "work done by gravity", "W = m*K_g*(y1 - y2)", "W:energy m:mass y1:len y2:len", { y1: [5, 8], y2: [1, 3] });
F("bk-energy", "work done by a spring between two stretches", "W = 0.5*k*(x1^2 - x2^2)", "W:energy k:spring x1:len x2:len", { x1: [3, 5], x2: [1, 2] });
F("bk-energy", "power of a force at an angle to the velocity", "P = F*v*cos(th)", "P:power F:force v:speed th:angle");
F("bk-energy", "mechanical energy", "E = 0.5*m*v^2 + m*K_g*h", "E:energy m:mass v:speed h:len");
F("bk-mom", "impulse from mass and velocities", "J = m*(v2 - v1)", "J:mom m:mass v2:speed v1:speed", { v2: [4, 6], v1: [1, 3] });
F("bk-rot", "angle from the average angular velocity", "th = 0.5*(w0 + w)*t", "th:angle w0:angvel w:angvel t:time");
F("bk-rot", "kinetic energy of a rolling body", "K = 0.5*m*v^2 + 0.5*I*(v/R)^2", "K:energy m:mass v:speed I:inertia R:len");
F("bk-rot", "work changes the rotational energy", "W = 0.5*I*(w2^2 - w1^2)", "W:energy I:inertia w2:angvel w1:angvel", { w2: [4, 6], w1: [1, 3] });
F("bk-rot", "angular momentum of a point mass at an angle", "Lm = m*v*r*sin(th)", "Lm:angmom m:mass v:speed r:len th:angle");
F("bk-rot", "torque from the change of angular momentum", "tau = (L2 - L1)/t", "tau:torque L2:angmom L1:angmom t:time", { L2: [4, 6], L1: [1, 3] });
F("bk-gas", "constant volume: pressure and temperature", "p2 = p1*T2/T1", "p2:pres p1:pres T1:T T2:T");
F("bk-gas", "constant pressure: volume and temperature", "V2 = V1*T2/T1", "V2:vol V1:vol T1:T T2:T");
F("bk-gas", "constant temperature: pressure and volume", "p2 = p1*V1/V2", "p2:pres p1:pres V1:vol V2:vol");
F("bk-gas", "adiabatic: temperature from the pressures", "T2 = T1*(p2/p1)^((ga - 1)/ga)", "T2:T T1:T p2:pres p1:pres ga:ratio", { ga: [1.3, 1.67] });
F("bk-gas", "work at constant pressure from ΔT", "W = n*K_R*dT", "W:energy n:amount dT:dT");
F("bk-gas", "mean free path from the molecule's radius", "lam = K_kB*T/(4*sqrt(2)*pi*r^2*p)", "lam:len T:T r:len p:pres");
F("bk-gas", "mean free path from the number of molecules", "lam = V/(4*sqrt(2)*pi*r^2*N)", "lam:len V:vol r:len N:count");
F("bk-gas", "mean free time", "tau = K_kB*T/(4*sqrt(2)*pi*r^2*p*v)", "tau:time T:T r:len p:pres v:speed");
F("bk-gas", "internal energy with f degrees of freedom", "U = 0.5*f*n*K_R*T", "U:energy f:count n:amount T:T");
F("bk-gas", "internal energy from the number of molecules", "U = 0.5*f*N*K_kB*T", "U:energy f:count N:count T:T");
F("bk-gas", "molar heat capacity from f", "Cv = 0.5*f*K_R", "Cv:cmol f:count");
F("bk-gas", "average speed from the molecule's mass", "v = sqrt(8*K_kB*T/(pi*m))", "v:speed T:T m:mass");
F("bk-gas", "most probable speed from the molecule's mass", "v = sqrt(2*K_kB*T/m)", "v:speed T:T m:mass");
F("bk-gas", "Maxwell-Boltzmann distribution at a speed", "f = 4/sqrt(pi)*(M/(2*K_R*T))^1.5*v^2*exp(-M*v^2/(2*K_R*T))", "f:spm M:molar T:T v:speed", { M: [0.004, 0.04], v: [200, 900] });
F("bk-gas", "heat with Cp", "Q = n*Cp*dT", "Q:energy n:amount Cp:cmol dT:dT");
F("bk-engine", "Carnot: ratio of the heats", "Qc = Qh*Tc/Th", "Qc:energy Qh:energy Tc:T Th:T");
F("bk-engine", "refrigerator COP from the heats", "K = Qc/(Qh - Qc)", "K:ratio Qc:energy Qh:energy", { Qh: [4, 6], Qc: [1, 3] });
F("bk-engine", "heat pump COP from the heats", "K = Qh/(Qh - Qc)", "K:ratio Qc:energy Qh:energy", { Qh: [4, 6], Qc: [1, 3] });
F("bk-elec", "line charge density", "lam = Q/L", "lam:lamq Q:charge L:len");
F("bk-elec", "surface charge density", "sig = Q/A", "sig:sigq Q:charge A:area");
F("bk-elec", "volume charge density", "rho = Q/V", "rho:volq Q:charge V:vol");
F("bk-elec", "work by the electric force between two distances", "W = K_k*q1*q2*(1/r1 - 1/r2)", "W:energy q1:charge q2:charge r1:len r2:len", { r1: [1, 2], r2: [3, 5] });
F("bk-elec", "electric dipole moment", "p = q*d", "p:eldip q:charge d:len");
F("bk-elec", "potential of a dipole", "Vp = K_k*p*cos(th)/r^2", "Vp:volt p:eldip th:angle r:len");
F("bk-elec", "torque on an electric dipole", "tau = p*E*sin(th)", "tau:torque p:eldip E:efield th:angle");
F("bk-elec", "energy of an electric dipole in a field", "U = -p*E*cos(th)", "U:energy p:eldip E:efield th:angle");
F("bk-circ", "current density from the drift speed", "J = n*K_e*vd", "J:jcur n:pervol vd:speed");
F("bk-circ", "field in a conductor", "E = rho*J", "E:efield rho:rhoe J:jcur");
F("bk-circ", "conductivity", "s = 1/rho", "s:condel rho:rhoe");
F("bk-circ", "resistivity at another temperature", "rho = r0*(1 + al*dT)", "rho:rhoe r0:rhoe al:tcoef dT:dT");
F("bk-mag", "angular frequency in a magnetic field", "w = q*B/m", "w:angvel q:charge B:bfield m:mass");
F("bk-mag", "Hall voltage from the cross-section", "VH = I*B*l/(n*K_e*A)", "VH:volt I:current B:bfield l:len n:pervol A:area");
F("bk-mag", "Hall voltage from the drift speed", "VH = B*l*vd", "VH:volt B:bfield l:len vd:speed");
F("bk-mag", "field on the axis of a coil with N turns", "B = K_mu0*N*I*R^2/(2*(R^2 + x^2)^1.5)", "B:bfield N:count I:current R:len x:len");
F("bk-mag", "energy of a coil in a field", "U = -N*I*A*B*cos(th)", "U:energy N:count I:current A:area B:bfield th:angle");

/* ---------- course review, 2 December 2026 ---------- */
F("bk-review", "capillary rise", "h = 2*gam/(rho*K_g*r)", "h:len gam:spring rho:dens r:len");
F("bk-review", "moment of inertia, plate about its centre", "I = M*(a^2 + b^2)/12", "I:inertia M:mass a:len b:len");
F("bk-review", "moment of inertia, plate about an edge", "I = M*a^2/3", "I:inertia M:mass a:len");
F("bk-review", "moment of inertia, thick hollow cylinder", "I = 0.5*M*(R1^2 + R2^2)", "I:inertia M:mass R1:len R2:len");

module.exports = L;
