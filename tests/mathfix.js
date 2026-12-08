/* Math broken by the PDF copy: the spots the question box flags, and what picking a reading does.
   1. On the real exams, every flagged question still gets the key after the first reading of each spot is picked.
   2. Questions written out cleanly (the outside sets) get no flags.
   3. Known spots read as expected.
   node tests/mathfix.js [-v] */
"use strict";
const fs = require("fs"), path = require("path");
const { load } = require("./load");
const { predict } = require("./predict");
const app = load();
const exams = require(path.join(__dirname, "..", "data", "exams.json"));
const verbose = process.argv.includes("-v");
let bad = 0, flaggedQ = 0, spots = 0, kept = 0, keyed = 0;
const ok = (p, key) => p.pick && p.pick.join("") === key.join("");
for(const e of exams) for(const q of e.questions){
  if(!q.text) continue;
  const c = app.cleanPaste(q.text), fl = app.mathFlags(c); if(!fl.length) continue;
  flaggedQ++; spots += fl.length;
  let d = c; fl.slice().reverse().forEach(f => { if(f.cands[0]) d = d.slice(0, f.start) + f.raw.match(/^\s*/)[0] + f.cands[0] + d.slice(f.end); });
  if(!q.key || !q.key.length) continue;
  const p0 = predict(app, c, q.type), p1 = predict(app, d, q.type);
  if(ok(p0, q.key)){ keyed++; if(ok(p1, q.key)) kept++; else { bad++; console.log("LOST " + e.id + " Q" + q.n); } }
  if(p1.pick && !ok(p1, q.key) && !ok(p0, q.key)){ bad++; console.log("WRONG after picking " + e.id + " Q" + q.n); }
  if(verbose) console.log(e.id + " Q" + q.n + ": " + fl.map(f => f.raw.trim() + " -> " + f.cands[0]).join(", "));
}
let clean = 0, cleanFlag = 0;
for(const f of fs.readdirSync(__dirname).filter(x => /^figset\d+\.js$/.test(x))){
  require("./" + f).forEach(row => { clean++; const fl = app.mathFlags(app.cleanPaste(row[0])); if(fl.length){ cleanFlag++; console.log("FLAG in " + f + ": " + fl.map(x => x.raw).join(", ")); } });
}
const CASES = [
  ["A) √gL2 2h", "√((gL²)/(2h))"], ["E) T = q 2 E", "T = (qE)/2"], ["H) v2 g", "v²/g"], ["A) √E√ = 2.4 V/m", "|E|"],
  ["A) I = 5 12 mL2", "I = (5mL²)/12"], ["A) 10 min.", null], ["A) 0.51 atm", null], ["A) A or E", null], ["A) mg tan θ", null], ["A) 2.0 kg m/s", null]
];
for(const [t, want] of CASES){ const fl = app.mathFlags(t), got = fl.length ? fl[0].cands[0] : null; if(got !== want){ bad++; console.log("CASE " + t + ": got " + got + ", want " + want); } }
console.log(`Broken math: ${spots} spots flagged in ${flaggedQ} exam questions; ${kept} of ${keyed} answered questions keep the key after picking; ${cleanFlag} of ${clean} clean questions flagged; ${CASES.length} cases checked.`);
if(bad || cleanFlag) process.exit(1);
