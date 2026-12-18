/* Figure questions with the figure written out in words, the way a student types what a figure shows
   into the values box: graphs as corner points or in prose, circuits, set-ups. Written by Gemini in the
   pattern of the past exams' figure questions (lab/gemini.js --style figdesc), key checked by a second solve.
   Each must be answered right (or left alone) with the description, and flagged when the figure is missing.
   node tests/figtext.js [-v] */
"use strict";
const { load } = require("./load");
const { predict } = require("./predict");
const app = load(), rows = require("./figure_text.json"), verbose = process.argv.includes("-v");
let right = 0, wrong = 0, none = 0, bareWrong = 0; const by = {};
for(const r of rows){
  const type = r.key.length > 1 ? "multiple" : "single", same = p => p.pick && p.pick.slice().sort().join() === r.key.slice().sort().join();
  let p; try { p = predict(app, r.fig + "\n" + r.text, type); } catch(e){ p = { why: "error " + e.message }; }
  /* without the figure: what the app itself answers (it stops at "needs the figure") */
  let b; try { b = app.answerOf(r.text, type) || {}; } catch(e){ b = {}; }
  const res = same(p) ? "right" : p.pick ? "wrong" : "none";
  if(res === "right") right++; else if(res === "wrong") wrong++; else none++;
  if(b.pick && !same(b)){ bareWrong++; console.log("WITHOUT THE FIGURE, WRONG " + r.id + ": picked " + b.pick.join("") + " key " + r.key.join("")); }
  by[r.type] = by[r.type] || [0, 0]; by[r.type][1]++; if(res === "right") by[r.type][0]++;
  if(res === "wrong") console.log("WRONG " + r.id + " [" + r.type + "]: picked " + p.pick.join("") + " key " + r.key.join(""));
  else if(verbose && res === "none") console.log("  -- " + r.id + " [" + r.type + "]: " + (p.why || ""));
}
if(verbose) Object.entries(by).sort((a, b) => b[1][1] - a[1][1]).forEach(([k, v]) => console.log("  " + k.padEnd(36) + v[0] + "/" + v[1]));
console.log(`\nFigures written out: ${right} right, ${wrong} wrong, ${none} not answered (of ${rows.length}); without the figure ${bareWrong} wrong.`);
process.exit(wrong || bareWrong ? 1 : 0);
