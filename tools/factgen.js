/* Statement generator: the app's physics situations (RB_SIT, the ground truth for "which statements are correct"
   questions) are turned into many sentences in different wordings, each true or false by the situation's own facts.
   Every sentence is then read back by the app's reader (rbRead/rbJudge) to find wordings it misses or misjudges,
   and statement-list questions are assembled from the sentences for a test suite.

   Seeds: real set-ups from the past exams and the exam-style batches that the app maps to a situation.

   Usage: node tools/factgen.js            report: per situation, sentences read right / wrong / not read
          node tools/factgen.js -v         also list the wordings not read and every wrong one
          node tools/factgen.js --save     also write tests/statements_gen.json (assembled questions) */
"use strict";
const fs = require("fs"), path = require("path");
const { load } = require("../tests/load");
const app = load();
const V = process.argv.includes("-v"), SAVE = process.argv.includes("--save");

/* ---- how each quantity is named (the subject of a sentence) ---- */
const NAME = {
  temp: ["the temperature of the gas", "the gas temperature", "the temperature"],
  U: ["the internal energy of the gas", "the internal energy", "the gas's internal energy"],
  ent: ["the entropy of the gas", "the gas's entropy"],
  entU: ["the total entropy of the gas and its surroundings", "the entropy of the universe"],
  pressure: ["the pressure of the gas", "the gas pressure", "the pressure"],
  volume: ["the volume of the gas", "the volume"],
  density: ["the density", "the density of the gas"],
  ke: ["the kinetic energy", "its kinetic energy"],
  pe: ["the potential energy", "its potential energy", "the gravitational potential energy"],
  mech: ["the mechanical energy", "the total mechanical energy"],
  speed: ["the speed", "its speed"],
  vel: ["the velocity", "its velocity"],
  acc: ["the acceleration", "its acceleration"],
  net: ["the net force", "the resultant force", "the net force on it"],
  fric: ["the friction force", "the frictional force", "friction"],
  normal: ["the normal force", "the normal force on it"],
  tension: ["the tension", "the tension in the string"],
  omega: ["the angular speed", "the angular velocity"],
  angacc: ["the angular acceleration"],
  mom: ["the momentum", "its momentum"],
  vvert: ["the vertical velocity", "the vertical component of the velocity"],
  vhor: ["the horizontal velocity", "the horizontal component of the velocity"],
  flux: ["the magnetic flux", "the flux through the loop"],
  mforce: ["the magnetic force", "the magnetic force on it"],
  gforce: ["the gravitational force", "the gravitational force on it"],
  buoy: ["the buoyant force", "the buoyancy"],
  flowrate: ["the volume flow rate", "the flow rate"],
  estored: ["the stored energy", "the energy stored in the capacitor"],
  cap: ["the capacitance"],
  Rtot: ["the total resistance", "the equivalent resistance"],
  resistance: ["the resistance"],
  efield: ["the electric field", "the field strength"],
  voltage: ["the voltage", "the potential difference"],
  epot: ["the electric potential", "the potential"],
  current: ["the current"],
  power: ["the power", "the power delivered"],
  charge: ["the charge", "the charge on the capacitor"],
  period: ["the period", "the period of oscillation"],
  freq: ["the frequency"],
  wavelength: ["the wavelength"],
  amp: ["the amplitude"]
};
/* ---- how each claim is said ---- */
const SAY = {
  inc: ["increases", "rises", "goes up", "becomes larger", "grows", "gets bigger", "is increased", "becomes greater", "becomes higher", "will increase"],
  dec: ["decreases", "falls", "drops", "becomes smaller", "is reduced", "goes down", "is decreased", "becomes lower", "gets smaller", "will decrease"],
  const: ["is constant", "stays the same", "does not change", "remains unchanged", "is unchanged", "remains constant", "is conserved", "stays constant", "will not change"],
  zero: ["is zero", "is equal to zero", "vanishes"],
  pos: ["is positive", "is greater than zero"],
  neg: ["is negative", "is less than zero"],
  fwd: ["points forward", "points in the direction of motion"],
  back: ["points backward", "points backwards"],
  opp: ["points opposite to the motion", "points against the direction of motion"],
  up: ["points upward", "points up"],
  down: ["points downward", "points down"],
  centre: ["points toward the centre", "points towards the center"],
  upslope: ["points up the slope", "points up the incline"],
  downslope: ["points down the slope", "points down the incline"],
  perp: ["is perpendicular to the velocity"],
  static: ["is static friction"],
  kinetic: ["is kinetic friction"],
  w_eq: ["equals the weight", "is equal to mg"],
  w_lt: ["is less than the weight", "is smaller than mg"],
  w_gt: ["is greater than the weight", "is larger than mg"],
  gsin_eq: ["equals g sin θ"], gsin_lt: ["is less than g sin θ"], gsin_gt: ["is greater than g sin θ"],
  max: ["is at its maximum", "has its largest value"],
  min: ["is at its minimum", "has its smallest value"]
};
/* Danish wordings for the most common quantities and claims */
const NAME_DA = { temp: ["temperaturen", "gassens temperatur"], U: ["den indre energi", "gassens indre energi"], pressure: ["trykket", "gassens tryk"], volume: ["volumenet", "rumfanget"],
  ent: ["gassens entropi"], speed: ["farten"], acc: ["accelerationen"], ke: ["den kinetiske energi"], pe: ["den potentielle energi"], mech: ["den mekaniske energi"], current: ["strømmen"], voltage: ["spændingen"], fric: ["gnidningskraften", "friktionskraften"], net: ["den resulterende kraft"], normal: ["normalkraften"] };
const SAY_DA = { inc: ["stiger", "øges", "vokser", "bliver større"], dec: ["falder", "aftager", "mindskes", "bliver mindre"], const: ["er konstant", "er uændret", "forbliver den samme"], zero: ["er nul"] };
/* lead-ins that real statements start with */
const LEAD = ["", "During the process, ", "As a result, ", "While it moves, ", "After the change, "];
const OPP = { inc: ["dec", "const"], dec: ["inc", "const"], const: ["inc", "dec"], changes: ["const"] };
const DIRS = ["fwd", "back", "up", "down", "centre", "upslope", "downslope"];

/* one fact → claims with their truth */
function claims(q, f){
  const out = [];
  if(f.trend){ if(SAY[f.trend]) out.push([f.trend, true]); (OPP[f.trend] || []).forEach(c => out.push([c, false])); }
  if(f.zero === true){ out.push(["zero", true]); if(!f.trend) out.push(["pos", false], ["neg", false]); }
  if(f.zero === false && !f.sign) out.push(["zero", false]);
  if(f.sign === 1) out.push(["pos", true], ["neg", false]);
  if(f.sign === -1) out.push(["neg", true], ["pos", false]);
  if(f.dir){ f.dir.forEach(d => SAY[d] && out.push([d, true])); DIRS.forEach(d => { if(f.dir.indexOf(d) < 0 && f.dir.some(x => DIRS.indexOf(x) > -1) && SAY[d]) out.push([d, false]); }); }
  if(f.kind === "static") out.push(["static", true], ["kinetic", false]);
  if(f.kind === "kinetic") out.push(["kinetic", true], ["static", false]);
  if(f.w) ["eq", "lt", "gt"].forEach(w => out.push(["w_" + w, w === f.w]));
  if(f.gsin) ["eq", "lt", "gt"].forEach(w => out.push(["gsin_" + w, w === f.gsin]));
  if(f.ext) out.push([f.ext, true]);
  return out;
}
/* work and heat have their own wordings */
function special(q, f){
  const out = [];
  if(q === "work"){
    const on = ["work is done on the gas", "the surroundings do work on the gas"], by = ["the gas does work", "work is done by the gas", "the gas does work on its surroundings"], zero = ["no work is done", "the work done is zero", "the gas does no work"];
    if(f.zero === true){ zero.forEach(s => out.push([s, true])); on.concat(by).forEach(s => out.push([s, false])); }
    else if(f.by === "on"){ on.forEach(s => out.push([s, true])); by.concat(zero).forEach(s => out.push([s, false])); }
    else if(f.by === "by"){ by.forEach(s => out.push([s, true])); on.concat(zero).forEach(s => out.push([s, false])); }
  }
  if(q === "heat"){
    const inn = ["heat flows into the gas", "the gas absorbs heat", "heat is added to the gas", "the gas takes in heat"], out_ = ["heat flows out of the gas", "the gas gives off heat", "the gas releases heat", "heat is removed from the gas"], zero = ["no heat is exchanged", "no heat flows into or out of the gas", "the heat exchanged is zero"];
    if(f.zero === true){ zero.forEach(s => out.push([s, true])); inn.concat(out_).forEach(s => out.push([s, false])); }
    else if(f.flow === "in"){ inn.forEach(s => out.push([s, true])); out_.concat(zero).forEach(s => out.push([s, false])); }
    else if(f.flow === "out"){ out_.forEach(s => out.push([s, true])); inn.concat(zero).forEach(s => out.push([s, false])); }
  }
  if(q === "ind" && typeof f.acts === "boolean"){
    ["a current is induced", "an emf is induced in the loop"].forEach(s => out.push([s, f.acts]));
    ["no current is induced", "no emf is induced"].forEach(s => out.push([s, !f.acts]));
  }
  if(q === "dU" && f.zero === true){ ["the change in internal energy is zero", "ΔU = 0 for the gas"].forEach(s => out.push([s, true])); }
  return out.map(([s, t]) => ({ text: s.charAt(0).toUpperCase() + s.slice(1) + ".", truth: t, family: q + ":special" }));
}
function sentences(F){
  const out = [];
  for(const key in F){
    const f = F[key], q = key.replace(/_.*$/, ""), qual = key.indexOf("_") > -1 ? key.slice(key.indexOf("_")) : "";
    if(qual) continue; /* inside / across the resistor / maximum: phrased separately later */
    out.push(...special(q, f));
    if(!NAME[q]) continue;
    claims(q, f).forEach(([c, truth]) => (SAY[c] || []).forEach((say, si) => NAME[q].forEach((nm, ni) => {
      if(si > 2 && ni > 0) return; /* enough wordings */
      out.push({ text: nm.charAt(0).toUpperCase() + nm.slice(1) + " " + say + ".", truth, family: q + ":" + c, say });
      if(ni === 0 && si < 2){ const ld = LEAD[1 + ((si + c.length + q.length) % (LEAD.length - 1))]; out.push({ text: ld + nm + " " + say + ".", truth, family: q + ":" + c + ":lead", say }); }
    })));
    if(NAME_DA[q]) claims(q, f).forEach(([c, truth]) => (SAY_DA[c] || []).forEach(say => NAME_DA[q].forEach(nm =>
      out.push({ text: nm.charAt(0).toUpperCase() + nm.slice(1) + " " + say + ".", truth, family: q + ":" + c + ":da", say }))));
  }
  return out;
}

/* ---- seeds: set-ups from the real exams and the exam-style batches, with the situation the app sees ---- */
function seeds(){
  const out = [], all = app.RB_SIT2.concat(app.RB_SIT), seen = {};
  const add = (stem, src) => { const s = app.sxNorm ? app.sxNorm(stem) : stem;
    for(const sit of all){ let F = null; if(!sit.test(s)) continue; try { F = sit.facts(s); } catch(e){ F = null; } if(!F) continue;
      if((seen[sit.id] = (seen[sit.id] || 0) + 1) > 4) return; out.push({ sit, stem, F, src }); return; } };
  const es = require("../tests/exam_style.js");
  for(const k in es){ if(!Array.isArray(es[k])) continue; es[k].forEach(q => { const sp = app.splitOptions(app.canonText(app.cleanPaste(q[2]))); add(sp.stem, "exam_style " + k); }); }
  try { JSON.parse(fs.readFileSync(path.join(__dirname, "../data/exams.json"), "utf8")).forEach(ex => (ex.questions || ex.q || []).forEach(q => q.text && add(app.splitOptions(app.canonText(app.cleanPaste(q.text))).stem, "exam " + (ex.id || "")))); } catch(e){}
  return out;
}

const S = seeds(), bySit = {}, unread = {}, wrong = [];
S.forEach(sd => {
  const b = bySit[sd.sit.id] = bySit[sd.sit.id] || { n: 0, ok: 0, wrong: 0, none: 0, seeds: 0 }; b.seeds++;
  sentences(sd.F).forEach(st => {
    b.n++;
    let r = null, v = null; try { r = app.rbRead(st.text); v = r ? app.rbJudge(r, sd.F) : null; } catch(e){ v = null; }
    if(v === null){ b.none++; (unread[st.family] = unread[st.family] || new Set()).add(st.text.replace(/^The /, "the ")); return; }
    if(v === st.truth) b.ok++; else { b.wrong++; wrong.push(sd.sit.id + ": \"" + st.text + "\" should be " + st.truth + " (read as " + JSON.stringify(r) + ")"); }
  });
});
let N = 0, OK = 0, W = 0, NONE = 0;
Object.keys(bySit).sort().forEach(id => { const b = bySit[id]; N += b.n; OK += b.ok; W += b.wrong; NONE += b.none;
  console.log((id + "                    ").slice(0, 22), (b.seeds + " seeds").padEnd(9), `${b.ok} right, ${b.wrong} wrong, ${b.none} not read (of ${b.n})`); });
console.log(`\nSituations with seeds: ${Object.keys(bySit).length} of ${app.RB_SIT2.length + app.RB_SIT.length}. Sentences: ${N}: ${OK} right, ${W} wrong, ${NONE} not read.`);
if(V){ console.log("\nNot read, by quantity:claim:"); Object.keys(unread).sort().forEach(f => console.log("  " + f + ": " + [...unread[f]].slice(0, 4).join(" | ")));
  console.log("\nWrong:"); wrong.slice(0, process.env.ALLW ? 1e9 : 60).forEach(w => console.log("  " + w)); }

/* ---- assembled questions: a seed set-up and 4–6 of its sentences (each quantity once), key = the true ones ---- */
/* ---- Lenz's law, parallel wires and a charge circling in a field: their own set-ups, with the right answer worked
   out here independently of the app (flux change → induced field → current as the viewer sees it), and the
   statements judged by the app's clause checker ---- */
const LENZ = [];
[["into", -1], ["out of", 1]].forEach(([dir, sB]) => [["increases", "in"], ["decreases", "out"]].forEach(([chg, ch]) =>
  LENZ.push({ stem: `A circular conducting loop lies in the plane of the page in a uniform magnetic field pointing ${dir} the page. The magnitude of the field ${chg} at a constant rate. Seen from the front, which statement is correct?`, cur: (ch === "in" ? -sB : sB) > 0 ? "ccw" : "cw", ind: (ch === "in" ? -sB : sB) > 0 ? "out of" : "into", page: true })));
[["upward", 1], ["downward", -1]].forEach(([dir, sB]) => [["increasing", "in"], ["decreasing", "out"]].forEach(([chg, ch]) =>
  LENZ.push({ stem: `A circular loop of wire lies flat on a table. A uniform magnetic field pointing vertically ${dir} passes through the loop, and the field strength is steadily ${chg}. Seen from above, which statement is correct?`, cur: (ch === "in" ? -sB : sB) > 0 ? "ccw" : "cw" })));
[["north", -1], ["south", 1]].forEach(([pole, sB]) => LENZ.push({ stem: `A bar magnet is held with its ${pole} pole pointing down above a horizontal copper ring and is dropped so that it falls towards the ring along its axis. Seen from above, which statements are correct while the magnet approaches the ring?`, cur: -sB > 0 ? "ccw" : "cw", magnet: true }));
const CUR = { cw: ["The induced current is clockwise", "A clockwise current is induced in the ring", "The induced current flows clockwise"], ccw: ["The induced current is counter-clockwise", "The induced current is counterclockwise", "The induced current is anticlockwise", "A counter-clockwise current is induced"] };
let lz = { n: 0, ok: 0, wrong: 0, none: 0 }; const lzBad = [];
const judgeOne = (stem, text) => { const opts = [{ label: "A", text }, { label: "B", text: "No current is induced." }];
  try { const r = app.clauseFacts(stem, opts, app.extractQty(stem), [], true); if(r) return r.grades[0].conf === null ? null : r.grades[0].conf > 0.5; } catch(e){}
  return null; };
LENZ.forEach(L => {
  const sents = [];
  ["cw", "ccw"].forEach(d => CUR[d].forEach(t => sents.push([t + ".", d === L.cur])));
  if(L.page) ["into", "out of"].forEach(d => sents.push([CUR[L.cur][0] + ", and its magnetic field points " + d + " the page.", d === L.ind]));
  if(L.magnet){ sents.push(["The ring exerts an upward force on the magnet.", true], ["The acceleration of the magnet is less than g.", true], ["The acceleration of the magnet is greater than g.", false],
    ["The magnet falls with acceleration g.", false], ["The mechanical energy of the magnet is conserved.", false], ["Energy is dissipated as heat in the ring.", true],
    [CUR[L.cur][0] + " and the ring repels the magnet.", true], [CUR[L.cur][0] + " and the ring attracts the magnet.", false], [CUR[L.cur === "cw" ? "ccw" : "cw"][0] + " and the ring repels the magnet.", false]); }
  sents.push(["No current is induced because the field is uniform.", false]);
  sents.forEach(([t, truth]) => { lz.n++; const v = judgeOne(L.stem, t); if(v === null){ lz.none++; lzBad.push("not read: " + t); } else if(v === truth) lz.ok++; else { lz.wrong++; lzBad.push("WRONG: " + t + " (should be " + truth + ") | " + L.stem.slice(0, 90)); } });
});
const WIRES = [["same direction", true], ["opposite directions", false]];
WIRES.forEach(([d, att]) => { const stem = `Two long straight parallel wires carry currents I and 3I in ${d}. Which statement is correct?`;
  [["The wires attract each other.", att], ["The wires repel each other.", !att], ["The forces on the two wires have equal magnitudes.", true], ["The force on the wire with 3I is three times larger.", false],
   ["There is no force, because the magnetic fields cancel.", false], ["If one current is reversed, the wires attract each other.", !att], ["The wires " + (att ? "attract" : "repel") + " each other, and the forces on the two wires are equal in magnitude.", true]]
  .forEach(([t, truth]) => { lz.n++; const v = judgeOne(stem, t); if(v === null){ lz.none++; lzBad.push("not read: " + t); } else if(v === truth) lz.ok++; else { lz.wrong++; lzBad.push("WRONG: " + t + " | " + stem); } }); });
[["with twice the speed", 2, 1], ["with the same speed, and the magnetic field is then doubled", 1, 2]].forEach(([how, fv, fB]) => {
  const stem = `A proton moves on a circle in a uniform magnetic field, with its velocity perpendicular to the field. A second proton enters the same field perpendicular to it ${how}. Which statement is correct?`;
  const r = fv / fB, T = 1 / fB, word = x => x === 1 ? "the same" : x === 2 ? "twice the" : "half the";
  [[`The second proton's circle has ${word(r)} radius.`, true], [`The second proton's circle has ${word(r * 2 === 4 ? 0.5 : r * 2)} radius.`, false], [`The second proton has ${word(T)} period.`, true], [`The second proton has ${word(T === 1 ? 2 : 1)} period.`, false]]
  .forEach(([t, truth]) => { lz.n++; const v = judgeOne(stem, t); if(v === null){ lz.none++; lzBad.push("not read: " + t + " | " + stem.slice(60, 140)); } else if(v === truth) lz.ok++; else { lz.wrong++; lzBad.push("WRONG: " + t + " | " + stem.slice(60, 140)); } }); });
console.log(`Lenz, parallel wires, charge in a field: ${lz.ok} right, ${lz.wrong} wrong, ${lz.none} not read (of ${lz.n}).`);
if(V) lzBad.forEach(b => console.log("  " + b));

if(SAVE){
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const L = "ABCDEFGH", qs = [];
  S.forEach(sd => { for(let rep = 0; rep < 3; rep++){
    const pool = sentences(sd.F).filter(st => !/:da$/.test(st.family)).filter(st => { try { const r = app.rbRead(st.text); return r && app.rbJudge(r, sd.F) === st.truth; } catch(e){ return false; } });
    const used = {}, pick = [];
    pool.sort(() => rnd() - 0.5).forEach(st => { const q = st.family.split(":")[0]; if(used[q] || pick.length >= 4 + Math.floor(rnd() * 3)) return; used[q] = 1; pick.push(st); });
    if(pick.length < 4 || !pick.some(p => p.truth)) continue;
    qs.push({ id: sd.sit.id + " #" + qs.length, sit: sd.sit.id, key: pick.map((p, i) => p.truth ? L[i] : null).filter(Boolean),
      text: sd.stem.replace(/\s*$/, "") + (/\?\s*$/.test(sd.stem) ? "" : " Which statements are correct?") + "\n" + pick.map((p, i) => L[i] + ") " + p.text).join("\n") });
  } });
  fs.writeFileSync(path.join(__dirname, "../tests/statements_gen.json"), JSON.stringify(qs, null, 1));
  console.log(`Wrote ${qs.length} assembled questions to tests/statements_gen.json.`);
}
