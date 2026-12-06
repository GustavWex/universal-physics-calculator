/* Pastes every exam question (as macOS Preview copies it) into the calculator's
   question search and checks the letters it would pick against the answer key.
   node tests/run.js [exam-id] [-v] */
"use strict";
const path = require("path");
const { load } = require("./load");
const app = load();
const exams = require(path.join(__dirname, "..", "data", process.env.OCR_DATA ? "exams_ocr.json" : "exams.json"));
const only = process.argv.slice(2).filter(a => !a.startsWith("-"))[0];
const verbose = process.argv.includes("-v");
/* December 2025 came without a key; use the hand-checked letters for the questions that have them */
const dec25 = require("./dec2025.js");
exams.filter(e => e.id === "2025-12").forEach(e => e.questions.forEach(q => { if(dec25[q.n]){ q.key = dec25[q.n]; q.type = q.type || "single"; } }));

const predict = (text, type) => require("./predict").predict(app, text, type);

let tot = { n: 0, right: 0, part: 0, wrong: 0, none: 0 };
for(const ex of exams){
  if(only && ex.id !== only) continue;
  const rows = [];
  let s = { n: 0, right: 0, part: 0, wrong: 0, none: 0 };
  let prev = "";
  for(const q of ex.questions){
    const text = (q.cont && prev ? prev + "\n" : "") + q.text;
    if(!q.cont) prev = app.splitOptions(app.cleanPaste(q.text)).stem;
    if(q.lang || !q.key) continue;
    s.n++;
    let p; try { p = predict(text, q.type); } catch(e){ p = { why: "error: " + e.message }; }
    let res;
    if(!p.pick){ s.none++; res = "  -  " + p.why; }
    else {
      const k = new Set(q.key), hit = p.pick.filter(l => k.has(l)).length;
      if(hit === k.size && p.pick.length === k.size){ s.right++; res = " OK  "; }
      else if(hit > 0){ s.part++; res = "part "; }
      else { s.wrong++; res = "WRONG"; }
      res += " picked " + p.pick.join(",") + " key " + q.key.join(",") + " (" + p.tool + ", " + Math.round(100 * p.conf) + " %)";
    }
    rows.push("  Q" + String(q.n).padEnd(3) + res);
  }
  for(const k in tot) tot[k] += s[k];
  console.log(`${ex.title.padEnd(30)} ${s.right} right, ${s.part} partly, ${s.wrong} wrong, ${s.none} not answered  (of ${s.n})`);
  if(verbose) console.log(rows.join("\n"));
}
console.log(`\nAll exams: ${tot.right} right, ${tot.part} partly, ${tot.wrong} wrong, ${tot.none} not answered (of ${tot.n}).`);
if(tot.wrong > (+process.env.MAX_WRONG || Infinity)) process.exit(1);
