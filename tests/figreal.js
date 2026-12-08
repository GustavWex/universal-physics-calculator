/* The real exam questions that need their figure: each one is pasted together with the short
   description of the figure a student would type into the values box (tests/figreal.json),
   and the letters picked are checked against the answer key.
   node tests/figreal.js [-v] */
"use strict";
const path = require("path");
const { load } = require("./load");
const { predict } = require("./predict");
const app = load();
const exams = require(path.join(__dirname, "..", "data", "exams.json"));
const figs = require("./figreal.json");
const dec25 = require("./dec2025.js");
exams.filter(e => e.id === "2025-12").forEach(e => e.questions.forEach(q => { if(dec25[q.n]){ q.key = dec25[q.n]; q.type = q.type || "single"; } }));
const verbose = process.argv.includes("-v");

const s = { n: 0, right: 0, part: 0, wrong: 0, none: 0 }, rows = [];
for(const f of figs){
  const ex = exams.find(e => e.id === f.exam), i = ex.questions.findIndex(q => q.n === f.n), q = ex.questions[i];
  if(!q || !q.key) continue;
  let prev = "";
  for(let j = i; j > 0 && ex.questions[j].cont; j--) prev = ex.questions[j - 1];
  const stem = prev && !prev.cont ? app.splitOptions(app.cleanPaste(prev.text)).stem + "\n" : "";
  s.n++;
  let p; try { p = predict(app, f.fig + "\n" + stem + q.text, q.type); } catch(e){ p = { why: "error: " + e.message }; }
  let res;
  if(!p.pick){ s.none++; res = "  -  " + p.why; }
  else {
    const k = new Set(q.key), hit = p.pick.filter(l => k.has(l)).length;
    if(hit === k.size && p.pick.length === k.size){ s.right++; res = " OK  "; }
    else if(hit > 0){ s.part++; res = "part "; }
    else { s.wrong++; res = "WRONG"; }
    res += " picked " + p.pick.join(",") + " key " + q.key.join(",") + " (" + p.tool + ")";
  }
  rows.push(("  " + f.exam + " Q" + f.n).padEnd(26) + res);
}
if(verbose) console.log(rows.join("\n"));
console.log(`Real exam figures typed out: ${s.right} right, ${s.part} partly, ${s.wrong} wrong, ${s.none} not answered (of ${s.n}).`);
if(s.wrong) process.exit(1);
