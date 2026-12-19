/* Exam-style questions generated from the curriculum formulas, run through the app's own answer path.
   For every formula of tools/formulas.js it writes questions in several forms: with or without a line naming the
   situation, the values in different units and number formats (8.5e3, 8 500, 8,5 in Danish, °C, g, cm, km/h …),
   given as words ("the mass is 2.0 kg") or as symbols ("m = 2.0 kg"), in English and Danish, and with 6-8 options
   (the right value and typical mistakes: ×2, ½, √2, ×10, a power of ten in the unit, °C for K). Every question has a
   known answer, so a miss shows where reading or tool finding breaks, without any AI.
   Usage: node tools/qgen.js [-v] [--n 4] [--ch kin,force] [--only missing|wrong] [--save file.json] [--cov coverage.json] [--app=other.html] */
"use strict";
const fs = require("fs");
const args = process.argv.slice(2), V = args.includes("-v");
const arg = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const appArg = args.find(a => a.startsWith("--app=")); if(appArg) process.env.APP_FILE = appArg.slice(6);
const { load } = require("../tests/load");
const app = load(), K = app.K;
const FORMULAS = require("./formulas.js");
const NPER = +arg("--n", 4), CHS = arg("--ch", "") ? arg("--ch").split(",") : null;
const CONST = { K_g: K.g, K_G: K.G, K_k: 1 / (4 * Math.PI * K.eps0), K_eps0: K.eps0, K_mu0: K.mu0, K_R: K.R, K_kB: K.kB,
  K_NA: K.NA, K_sig: K.sigma, K_e: K.e, K_c: K.c, K_me: K.me, K_mp: K.mp };
const FN = "var sin=Math.sin,cos=Math.cos,tan=Math.tan,sqrt=Math.sqrt,ln=Math.log,exp=Math.exp,abs=Math.abs,pi=Math.PI,asin=Math.asin,acos=Math.acos,atan=Math.atan;";

/* ---- words for a symbol: "sym|kind" first, then the kind ---- */
const W = {
  /* kinds: [english, danish] */
  mass: ["mass", "masse"], speed: ["speed", "fart"], len: ["distance", "afstand"], time: ["time", "tid"], acc: ["acceleration", "acceleration"],
  force: ["force", "kraft"], energy: ["energy", "energi"], power: ["power", "effekt"], pres: ["pressure", "tryk"], vol: ["volume", "volumen"],
  area: ["area", "areal"], T: ["temperature", "temperatur"], dT: ["temperature change", "temperaturændring"], angle: ["angle", "vinkel"],
  angvel: ["angular velocity", "vinkelhastighed"], angacc: ["angular acceleration", "vinkelacceleration"], freq: ["frequency", "frekvens"],
  charge: ["charge", "ladning"], volt: ["voltage", "spænding"], efield: ["electric field", "elektrisk felt"], res: ["resistance", "modstand"],
  current: ["current", "strøm"], bfield: ["magnetic field", "magnetfelt"], flux: ["magnetic flux", "magnetisk flux"], dens: ["density", "densitet"],
  cspec: ["specific heat capacity", "specifik varmekapacitet"], latent: ["latent heat", "latent varme"], amount: ["amount of gas", "stofmængde"],
  molar: ["molar mass", "molar masse"], count: ["number", "antal"], ratio: ["efficiency", "virkningsgrad"], inertia: ["moment of inertia", "inertimoment"],
  torque: ["torque", "kraftmoment"], angmom: ["angular momentum", "impulsmoment"], mom: ["momentum", "impuls"], spring: ["spring constant", "fjederkonstant"],
  kcond: ["thermal conductivity", "varmeledningsevne"], rhoe: ["resistivity", "resistivitet"], cap: ["capacitance", "kapacitans"],
  dBdt: ["rate of change of the magnetic field", "ændringshastighed af magnetfeltet"], entropy: ["entropy change", "entropiændring"],
  expan: ["expansion coefficient", "udvidelseskoefficient"], emf: ["emf", "emk"], ind: ["inductance", "induktans"], pervol: ["carrier density", "ladningsbærertæthed"],
  perlen: ["number of turns per metre", "vindinger pr. meter"], lamq: ["linear charge density", "linjeladningstæthed"], sigq: ["surface charge density", "fladeladningstæthed"],
  dipole: ["magnetic moment", "magnetisk moment"], forcelen: ["force per metre", "kraft pr. meter"], stress: ["stress", "spænding i materialet"],
  flow: ["volume flow rate", "volumenstrøm"], tcoef: ["temperature coefficient", "temperaturkoefficient"],
  /* symbols */
  "v0|speed": ["initial speed", "starthastighed"], "v|speed": ["speed", "fart"], "v1|speed": ["speed of body 1", "hastighed af legeme 1"], "v2|speed": ["speed of body 2", "hastighed af legeme 2"],
  "va|speed": ["average speed", "gennemsnitsfart"], "vb|speed": ["boat's speed relative to the water", "bådens fart i forhold til vandet"], "vw|speed": ["speed of the current", "strømmens fart"],
  "vd|speed": ["drift speed", "driftfart"], "u|speed": ["exhaust speed", "udstødningsfart"],
  "x|len": ["distance", "afstand"], "dx|len": ["displacement", "forskydning"], "h|len": ["height", "højde"], "r|len": ["radius", "radius"], "R|len": ["radius", "radius"],
  "d|len": ["distance", "afstand"], "L|len": ["length", "længde"], "A|len": ["amplitude", "amplitude"], "l|len": ["length", "længde"],
  "x1|len": ["position of body 1", "position af legeme 1"], "x2|len": ["position of body 2", "position af legeme 2"], "d1|len": ["arm on side 1", "arm på side 1"], "d2|len": ["arm on side 2", "arm på side 2"],
  "r1|len": ["radius of orbit 1", "radius af bane 1"], "r2|len": ["radius of orbit 2", "radius af bane 2"], "R1|len": ["inner radius", "indre radius"], "R2|len": ["outer radius", "ydre radius"],
  "dL|len": ["change in length", "længdeændring"], "lam|len": ["mean free path", "middelfri vejlængde"],
  "m|mass": ["mass", "masse"], "m1|mass": ["mass of body 1", "masse af legeme 1"], "m2|mass": ["mass of body 2", "masse af legeme 2"], "M|mass": ["mass of the planet", "planetens masse"],
  "R|mass": ["fuel burn rate (mass per second)", "brændstofforbrug pr. sekund"], "mf|mass": ["mass flow (per second)", "massestrøm pr. sekund"],
  "a|acc": ["acceleration", "acceleration"], "at|acc": ["tangential acceleration", "tangentiel acceleration"], "g|acc": ["gravitational acceleration", "tyngdeacceleration"], "dg|acc": ["tidal difference in g", "tidevandsforskel i g"],
  "F|force": ["force", "kraft"], "Fn|force": ["net force", "resulterende kraft"], "W|force": ["weight", "tyngdekraft"], "N|force": ["normal force", "normalkraft"], "f|force": ["friction force", "gnidningskraft"],
  "T|force": ["tension in the string", "snorkraft"], "F1|force": ["force on side 1", "kraft på side 1"], "F2|force": ["force on side 2", "kraft på side 2"],
  "K|energy": ["kinetic energy", "kinetisk energi"], "U|energy": ["potential energy", "potentiel energi"], "W|energy": ["work", "arbejde"], "E|energy": ["total energy", "samlet energi"],
  "Q|energy": ["heat", "varme"], "Qh|energy": ["heat from the hot reservoir", "varme fra det varme reservoir"], "Qc|energy": ["heat to the cold reservoir", "varme til det kolde reservoir"],
  "dU|energy": ["change in internal energy", "ændring i indre energi"], "dK|energy": ["kinetic energy lost", "tabt kinetisk energi"],
  "P|power": ["power", "effekt"], "Pout|power": ["useful output power", "nyttig effekt"], "Pin|power": ["input power", "tilført effekt"], "Ph|power": ["heat input per second", "tilført varme pr. sekund"],
  "p|pres": ["pressure", "tryk"], "p0|pres": ["pressure at the surface", "trykket ved overfladen"], "p1|pres": ["pressure in state 1", "tryk i tilstand 1"], "p2|pres": ["pressure in state 2", "tryk i tilstand 2"], "u|pres": ["energy density", "energitæthed"],
  "V|vol": ["volume", "volumen"], "V1|vol": ["volume in state 1", "volumen i tilstand 1"], "V2|vol": ["volume in state 2", "volumen i tilstand 2"], "dV|vol": ["change in volume", "volumenændring"],
  "A|area": ["area", "areal"], "A1|area": ["area 1", "areal 1"], "A2|area": ["area 2", "areal 2"], "dA|area": ["change in area", "arealændring"],
  "T|T": ["temperature", "temperatur"], "T1|T": ["temperature in state 1", "temperatur i tilstand 1"], "T2|T": ["temperature in state 2", "temperatur i tilstand 2"], "Tf|T": ["final temperature", "sluttemperatur"],
  "Th|T": ["temperature of the hot reservoir", "temperatur af det varme reservoir"], "Tc|T": ["temperature of the cold reservoir", "temperatur af det kolde reservoir"], "Ts|T": ["temperature of the surroundings", "omgivelsernes temperatur"],
  "th|angle": ["angle", "vinkel"], "w|angvel": ["angular velocity", "vinkelhastighed"], "w0|angvel": ["initial angular velocity", "start-vinkelhastighed"], "w1|angvel": ["initial angular velocity", "start-vinkelhastighed"],
  "al|angacc": ["angular acceleration", "vinkelacceleration"], "f|freq": ["frequency", "frekvens"], "T|time": ["period", "periode"], "t|time": ["time", "tid"], "tau|time": ["time constant", "tidskonstant"],
  "I|inertia": ["moment of inertia", "inertimoment"], "Ic|inertia": ["moment of inertia about the centre of mass", "inertimoment om massemidtpunktet"], "I1|inertia": ["initial moment of inertia", "start-inertimoment"], "I2|inertia": ["final moment of inertia", "slut-inertimoment"],
  "q|charge": ["charge", "ladning"], "Q|charge": ["charge", "ladning"], "q1|charge": ["charge 1", "ladning 1"], "q2|charge": ["charge 2", "ladning 2"],
  "U|volt": ["voltage", "spænding"], "dV|volt": ["potential difference", "potentialforskel"], "Vp|volt": ["electric potential", "elektrisk potential"], "U0|volt": ["initial voltage", "startspænding"],
  "U1|volt": ["primary voltage", "primærspænding"], "U2|volt": ["secondary voltage", "sekundærspænding"], "VH|volt": ["Hall voltage", "hallspænding"],
  "E|efield": ["electric field", "elektrisk felt"], "R|res": ["resistance", "modstand"], "r|res": ["internal resistance", "indre modstand"], "R0|res": ["resistance at the start temperature", "modstand ved starttemperaturen"],
  "R1|res": ["resistance R1", "modstand R1"], "R2|res": ["resistance R2", "modstand R2"], "R3|res": ["resistance R3", "modstand R3"],
  "I|current": ["current", "strøm"], "I1|current": ["current 1", "strøm 1"], "I2|current": ["current 2", "strøm 2"], "B|bfield": ["magnetic field", "magnetfelt"],
  "rho|dens": ["density", "densitet"], "rho2|dens": ["density of the liquid", "væskens densitet"], "mu|count": ["coefficient of friction", "gnidningskoefficient"],
  "N|count": ["number of turns", "antal vindinger"], "N1|count": ["number of primary turns", "antal primærvindinger"], "N2|count": ["number of secondary turns", "antal sekundærvindinger"],
  "C|count": ["drag coefficient", "formfaktor (drag)"], "K|count": ["coefficient of performance", "effektfaktor (COP)"], "ga|count": ["adiabatic index γ", "adiabateksponent γ"], "kap|count": ["dielectric constant", "dielektricitetskonstant"],
  "e|ratio": ["efficiency", "virkningsgrad"], "eps|ratio": ["emissivity", "emissivitet"], "f|ratio": ["fraction submerged", "nedsænket andel"],
  "k|spring": ["spring constant", "fjederkonstant"], "k1|spring": ["spring constant of spring 1", "fjederkonstant for fjeder 1"], "k2|spring": ["spring constant of spring 2", "fjederkonstant for fjeder 2"],
  "c|cspec": ["specific heat capacity", "specifik varmekapacitet"], "c1|cspec": ["specific heat of body 1", "specifik varme for legeme 1"], "c2|cspec": ["specific heat of body 2", "specifik varme for legeme 2"],
  "n|amount": ["amount of gas", "stofmængde"], "Cv|cmol": ["molar heat capacity at constant volume", "molær varmekapacitet ved konstant volumen"], "M|molar": ["molar mass", "molar masse"],
  "dS|entropy": ["entropy change", "entropiændring"], "C|entropy": ["heat capacity", "varmekapacitet"], "C|cap": ["capacitance", "kapacitans"], "C1|cap": ["capacitance C1", "kapacitans C1"], "C2|cap": ["capacitance C2", "kapacitans C2"],
  "Lh|latent": ["latent heat", "latent varme"], "Lh|ind": ["inductance", "induktans"], "al|expan": ["linear expansion coefficient", "længdeudvidelseskoefficient"], "beta|expan": ["volume expansion coefficient", "volumenudvidelseskoefficient"],
  "al|tcoef": ["temperature coefficient of resistance", "modstandens temperaturkoefficient"], "kc|kcond": ["thermal conductivity", "varmeledningsevne"], "k1|kcond": ["thermal conductivity of layer 1", "varmeledningsevne for lag 1"], "k2|kcond": ["thermal conductivity of layer 2", "varmeledningsevne for lag 2"],
  "d1|len|heat": ["thickness of layer 1", "tykkelse af lag 1"], "lam|lamq": ["linear charge density", "linjeladningstæthed"], "sig|sigq": ["surface charge density", "fladeladningstæthed"], "J|sigq": ["current density", "strømtæthed"],
  "n|pervol": ["carrier density", "ladningsbærertæthed"], "n|perlen": ["number of turns per metre", "vindinger pr. meter"], "s|stress": ["thermal stress", "termisk spænding"], "Y|stress": ["Young's modulus", "elasticitetsmodul"],
  "Q|flow": ["volume flow rate", "volumenstrøm"], "emf|emf": ["emf", "emk"], "dB|dBdt": ["rate of change of the magnetic field", "magnetfeltets ændringshastighed"], "dPhi|flux": ["change in magnetic flux", "ændring i magnetisk flux"],
  "Phi|flux": ["magnetic flux", "magnetisk flux"], "mu|dipole": ["magnetic moment", "magnetisk moment"], "f|forcelen": ["force per metre of wire", "kraft pr. meter ledning"], "Lm|angmom": ["angular momentum", "impulsmoment"],
  "p|mom": ["momentum", "impuls"], "J|mom": ["impulse", "impuls (kraftstød)"], "tau|torque": ["torque", "kraftmoment"], "Y|stress2": ["Young's modulus", "elasticitetsmodul"]
};
const TEXT = require("./formulas_text.js");
/* Danish nouns in the definite form, as an exam writes them ("massen", "trykket") */
const DA_NEUT = /(tryk|volumen|areal|felt|moment|antal|arbejde|potential|forhold)$/;
function daDef(w){
  if(/\s/.test(w.trim())) return w;   /* "planetens masse", "indre radius": a phrase keeps its own form */
  if(/(en|et|n)$/.test(w.split(" ").pop()) && !/(volumen|koefficient|fjederkonstant|konstant)$/.test(w)) return w;
  return w.replace(/([a-zæøåγ]+)$/i, m => DA_NEUT.test(m) ? (m === "antal" ? "antallet" : /e$/.test(m) ? m + "t" : m + "et") : /e$/.test(m) ? m + "n" : m + "en");
}
function words(sym, kind, lang, f){
  const o = f && TEXT[f.eq] && TEXT[f.eq].w[sym];
  if(o) return o[lang === "da" ? 1 : 0];
  const w = W[sym + "|" + kind] || W[kind] || [sym, sym];
  return lang === "da" ? daDef(w[1]) : w[0];
}

/* ---- units: SI factor and the units to show (first = SI) ---- */
const UNITS = {
  mass: [["kg", 1], ["g", 1e-3]], len: [["m", 1], ["cm", 1e-2], ["mm", 1e-3], ["km", 1e3]], time: [["s", 1], ["ms", 1e-3], ["min", 60]],
  speed: [["m/s", 1], ["km/h", 1 / 3.6]], energy: [["J", 1], ["kJ", 1e3]], power: [["W", 1], ["kW", 1e3]], pres: [["Pa", 1], ["kPa", 1e3]],
  vol: [["m³", 1], ["L", 1e-3], ["cm³", 1e-6]], area: [["m²", 1], ["cm²", 1e-4], ["mm²", 1e-6]], charge: [["C", 1], ["µC", 1e-6], ["nC", 1e-9]],
  cap: [["F", 1], ["µF", 1e-6], ["nF", 1e-9], ["pF", 1e-12]], current: [["A", 1], ["mA", 1e-3]], bfield: [["T", 1], ["mT", 1e-3]], res: [["Ω", 1], ["kΩ", 1e3]],
  volt: [["V", 1], ["kV", 1e3], ["mV", 1e-3]], emf: [["V", 1]], force: [["N", 1], ["kN", 1e3]], acc: [["m/s²", 1]], angvel: [["rad/s", 1]], angacc: [["rad/s²", 1]],
  freq: [["Hz", 1]], efield: [["V/m", 1], ["N/C", 1], ["kV/m", 1e3]], flux: [["Wb", 1], ["mWb", 1e-3]], dens: [["kg/m³", 1], ["g/cm³", 1e3]],
  cspec: [["J/(kg·K)", 1], ["kJ/(kg·K)", 1e3]], latent: [["J/kg", 1], ["kJ/kg", 1e3]], molar: [["kg/mol", 1], ["g/mol", 1e-3]], amount: [["mol", 1]],
  inertia: [["kg·m²", 1]], torque: [["N·m", 1]], angmom: [["kg·m²/s", 1]], mom: [["kg·m/s", 1]], spring: [["N/m", 1], ["kN/m", 1e3]], kcond: [["W/(m·K)", 1]],
  rhoe: [["Ω·m", 1]], dBdt: [["T/s", 1]], entropy: [["J/K", 1]], expan: [["1/K", 1]], ind: [["H", 1], ["mH", 1e-3]], pervol: [["m⁻³", 1]], perlen: [["1/m", 1]],
  lamq: [["C/m", 1], ["nC/m", 1e-9]], sigq: [["C/m²", 1], ["nC/m²", 1e-9]], dipole: [["A·m²", 1]], forcelen: [["N/m", 1]], stress: [["Pa", 1], ["MPa", 1e6]],
  flow: [["m³/s", 1], ["L/s", 1e-3]], tcoef: [["1/K", 1]], cmol: [["J/(mol·K)", 1]], dT: [["K", 1]], count: [["", 1]], ratio: [["", 1]]
};
function rngOf(seed){ let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function sig(x, n){ if(x === 0 || !isFinite(x)) return x; const e = Math.floor(Math.log10(Math.abs(x))); const f = Math.pow(10, n - 1 - e); return Math.round(x * f) / f; }
/* a number as an exam would print it */
function fmt(x, n, lang, style){
  const v = sig(x, n), a = Math.abs(v);
  let s;
  if(a !== 0 && (a >= 1e5 || a < 1e-3)){
    const e = Math.floor(Math.log10(a)), m = sig(v / Math.pow(10, e), n);
    s = style === "e" ? m + "e" + e : m + "·10^" + e;
    if(style !== "e") s = String(m) + " × 10^" + e;
  } else {
    s = String(v);
    if(style === "space" && a >= 1000 && Number.isInteger(v)) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }
  return lang === "da" ? s.replace(".", ",") : s;
}
function draw(kind, rng, spec){
  if(spec && spec.length === 2) return spec[0] + (spec[1] - spec[0]) * rng();
  if(kind === "angle") return 0.2 + 1.0 * rng();
  if(kind === "ratio") return 0.1 + 0.8 * rng();
  if(kind === "T") return 250 + 300 * rng();
  return Math.pow(10, -0.3 + 1.0 * rng());
}
/* a value in a random unit of its kind (angles in degrees, temperatures in K or °C) */
function show(kind, si, rng, lang, nsig){
  const style = rng() < 0.15 ? "space" : rng() < 0.1 ? "e" : "";
  if(kind === "angle"){ const d = Math.round(si * 180 / Math.PI); return { txt: d + "°", si: d * Math.PI / 180 }; }
  if(kind === "T"){ if(rng() < 0.5){ const c = sig(si - 273.15, 3); const r = Math.round(c); return { txt: fmt(r, 3, lang) + " °C", si: r + 273.15 }; } const r = Math.round(si); return { txt: fmt(r, 3, lang, style) + " K", si: r }; }
  if(kind === "ratio" || kind === "count"){ const v = sig(si, 2); return { txt: fmt(v, 2, lang), si: v }; }
  const us = UNITS[kind] || [["", 1]];
  /* a unit that keeps the number readable */
  const ok = us.filter(u => { const v = si / u[1]; return v >= 0.01 && v < 1e5; });
  const u = (ok.length ? ok : us)[Math.floor(rng() * (ok.length ? ok.length : us.length))];
  const v = sig(si / u[1], nsig || 2);
  return { txt: fmt(v, nsig || 2, lang, style) + (u[0] ? " " + u[0] : ""), si: v * u[1], unit: u };
}

function compile(f){
  const [lhs, rhs] = f.eq.split("=").map(s => s.trim());
  const ins = Object.keys(f.v).filter(k => k !== lhs);
  const body = FN + "var " + Object.keys(CONST).map(k => k + "=" + CONST[k]).join(",") + ";return (" + rhs.replace(/\^/g, "**") + ");";
  return { y: lhs, ins, fn: new Function(...ins, body) };
}
const LET = "ABCDEFGH";
const ASK = { en: ["What is the {w}?", "Find the {w}.", "Determine the {w}.", "How large is the {w}?"], da: ["Hvad er {w}?", "Bestem {w}.", "Hvor stor er {w}?"] };

function makeQ(f, c, rng, opt){
  const lang = opt.lang, kinds = {}; for(const k in f.v) kinds[k] = f.v[k];
  const vals = {}, parts = [];
  for(const s of c.ins){
    const sh = show(kinds[s], draw(kinds[s], rng, f.r && f.r[s]), rng, lang);
    vals[s] = sh.si;
    const w = words(s, kinds[s], lang, f);
    parts.push(opt.sym ? (s.replace(/^th$/, "θ").replace(/^w(\d?)$/, "ω$1").replace(/^al$/, "α").replace(/^mu$/, "μ").replace(/^rho(\d?)$/, "ρ$1").replace(/^lam$/, "λ").replace(/^tau$/, "τ").replace(/^eps$/, "ε").replace(/^sig$/, "σ").replace(/^ga$/, "γ").replace(/^kap$/, "κ") + " = " + sh.txt + " (" + w + ")")
      : (lang === "da" ? w.charAt(0).toUpperCase() + w.slice(1) + " er " + sh.txt : "The " + w + " is " + sh.txt));
  }
  const y = c.fn(...c.ins.map(s => vals[s]));
  if(!isFinite(y) || y === 0) return null;
  const yk = kinds[c.y], yw = words(c.y, yk, lang, f);
  /* the options: the right value and typical mistakes, at least 6 % apart, in increasing order */
  const facs = [1, 2, 0.5, Math.SQRT2, 1 / Math.SQRT2, 4, 0.25, 10, 0.1, Math.PI, 1 / Math.PI, 3, 1 / 3, 1.5, 2 / 3];
  const cand = []; for(const k of facs){ const v = y * k; if(cand.every(x => Math.abs(x / v - 1) > 0.06)) cand.push(v); }
  const nopt = 6 + Math.floor(rng() * 3);
  const pick = [cand[0]].concat(cand.slice(1).sort(() => rng() - 0.5).slice(0, nopt - 1)).sort((a, b) => a - b);
  const us = (UNITS[yk] || [["", 1]]).filter(u => { const v = Math.abs(y) / u[1]; return v >= 0.01 && v < 1e5; });
  const u = yk === "angle" ? ["°", Math.PI / 180] : yk === "T" ? ["K", 1] : (us[0] || (UNITS[yk] || [["", 1]])[0]);
  const ysym = c.y.replace(/^th$/, "θ").replace(/^w$/, "ω").replace(/^tau$/, "τ").replace(/^lam$/, "λ").replace(/^rho$/, "ρ").replace(/^al$/, "α");
  const opts = pick.map((v, i) => LET[i] + ") " + ysym + " = " + fmt(v / u[1], 3, lang) + (u[0] ? " " + u[0] : ""));
  const key = LET[pick.findIndex(v => v === cand[0])];
  const ask = ASK[lang][Math.floor(rng() * ASK[lang].length)].replace("{w}", yw);
  const say = TEXT[f.eq] ? TEXT[f.eq].say[lang === "da" ? 1 : 0] + " " : "";
  const lead = (opt.ctx && !/=/.test(f.name) && !say && lang !== "da" ? "Situation: " + f.name + ". " : "") + say;
  const text = lead + parts.join(". ") + ".\n" + ask + "\n" + opts.join("\n");
  return { text, key, y };
}

/* which tool covers each formula (only for the report): from --cov file.json, written by tools/coverage.js --json;
   without it, coverage.js is run once into a temporary file */
const cov = (() => {
  let f = arg("--cov", null);
  if(!f){ f = require("path").join(require("os").tmpdir(), "qgen_cov.json");
    if(!fs.existsSync(f)) require("child_process").execFileSync(process.execPath, [__dirname + "/coverage.js", "--json", f].concat(appArg ? [appArg] : []), { stdio: "ignore" }); }
  try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch(e){ return null; }
})();
const covTool = {}; if(cov) cov.forEach(r => { covTool[r.eq] = r.tool; });
const FORMS = [
  { lang: "en", sym: false, ctx: true }, { lang: "en", sym: false, ctx: false },
  { lang: "en", sym: true, ctx: false }, { lang: "da", sym: false, ctx: false }
];
const rows = [], byCh = {}, byForm = {}, why = {};
FORMULAS.forEach((f, fi) => {
  if(CHS && !CHS.includes(f.ch)) return;
  const tool = covTool[f.eq] || null; if(cov && !tool) return;   /* only formulas some tool computes */
  let c; try { c = compile(f); } catch(e){ return; }
  for(let n = 0; n < NPER; n++){
    const form = FORMS[n % FORMS.length], rng = rngOf(7919 * fi + 104729 * n + 17);
    const q = makeQ(f, c, rng, form); if(!q) continue;
    let a = {}; try { a = app.answerOf(q.text, "single"); } catch(e){ a = { why: "error " + e.message }; }
    const st = a.pick ? (a.pick.join("") === q.key ? "right" : "wrong") : "none";
    /* where it broke: is the tool that computes the formula among the first five found? */
    let reason = st;
    if(st !== "right"){
      const sp = app.splitOptions(app.canonText(app.cleanPaste(q.text))), qty = app.extractQty(sp.stem);
      const hits = app.rankText(sp.stem, qty).slice(0, 5).map(h => h.t.id), rank = hits.indexOf(tool);
      reason = st + (rank < 0 ? ": tool not in top 5" : rank === 0 ? ": tool on top" : ": tool rank " + (rank + 1));
      q.hits = hits.join(" ");
    }
    why[reason] = (why[reason] || 0) + 1;
    const fk = form.lang + (form.sym ? " symbols" : " words") + (form.ctx ? " + situation" : "");
    byForm[fk] = byForm[fk] || [0, 0, 0]; byForm[fk][st === "right" ? 0 : st === "wrong" ? 1 : 2]++;
    byCh[f.ch] = byCh[f.ch] || [0, 0, 0]; byCh[f.ch][st === "right" ? 0 : st === "wrong" ? 1 : 2]++;
    rows.push({ ch: f.ch, name: f.name, eq: f.eq, tool, form: fk, text: q.text, key: q.key, got: a.pick ? a.pick.join("") : null, st, reason, hits: q.hits || "", why: a.why || "" });
  }
});
const only = arg("--only", "");
if(V) rows.forEach(r => { if(only === "missing" && r.st !== "none" || only === "wrong" && r.st !== "wrong" || !only && r.st === "right") return;
  console.log("\n" + r.st.toUpperCase() + " [" + r.ch + "] " + r.name + "  (" + r.eq + ", tool " + r.tool + ")  " + r.form + "  " + r.reason + "  top: " + r.hits + "  " + r.why + "\n" + r.text.replace(/\n/g, " | ")); });
console.log("\nBy chapter:"); Object.keys(byCh).forEach(k => console.log("  " + k.padEnd(8), "right " + byCh[k][0], "wrong " + byCh[k][1], "none " + byCh[k][2]));
console.log("By form:"); Object.keys(byForm).forEach(k => console.log("  " + k.padEnd(28), "right " + byForm[k][0], "wrong " + byForm[k][1], "none " + byForm[k][2]));
console.log("Misses by cause:"); Object.keys(why).filter(k => k !== "right").sort((a, b) => why[b] - why[a]).forEach(k => console.log("  " + k.padEnd(30), why[k]));
const R = rows.filter(r => r.st === "right").length, Wr = rows.filter(r => r.st === "wrong").length;
console.log(`Generated questions: ${R} right, ${Wr} wrong, ${rows.length - R - Wr} not answered (of ${rows.length}).`);
const sv = arg("--save", ""); if(sv) fs.writeFileSync(sv, JSON.stringify(rows, null, 1));
