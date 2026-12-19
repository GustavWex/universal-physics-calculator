/* Words for the symbols of tools/formulas.js, in English and Danish, shared by the question generators
   (tools/qgen.js, tools/sgen.js). */
"use strict";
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

module.exports = { W, words, daDef };
