/* Which figure tool the "needs its figure" banner opens, against the tool each real exam figure question is
   answered with in the other tests (graph reader: figreader.js, describe panel: figdescribe.js, drawing board:
   figdraw.js). Some figures work in two tools; a follow-on question first asks for the question before it;
   a question whose wording never hints at its figure is asked about, which is right.
   node tests/routing.js [-v] */
"use strict";
const fs = require("fs"), path = require("path");
const { load } = require("./load");
const app = load();
const exams = require(path.join(__dirname, "..", "data", "exams.json"));
const verbose = process.argv.includes("-v");
const want = {};
const add = (k, t) => { (want[k] = want[k] || new Set()).add(t); };
for(const m of fs.readFileSync(path.join(__dirname, "figreader.js"), "utf8").matchAll(/\["(20[\w-]+)", (\d+), "(\w+)"/g)) add(m[1] + " " + m[2], "graph");
for(const m of fs.readFileSync(path.join(__dirname, "figdescribe.js"), "utf8").matchAll(/\["(20[\w-]+)", (\d+), "(arrows|steps|deriv|twoxt|fbd|field|orbit|spring)"/g)) add(m[1] + " " + m[2], "figdesc");
for(const m of fs.readFileSync(path.join(__dirname, "figdraw.js"), "utf8").matchAll(/\["(20[\w-]+)", (\d+), /g)) add(m[1] + " " + m[2], "figdraw");
add("2025-06 10", "values");
/* the curling stone: the text never says there is a graph, so the banner asks */
add("2025-06 9", "ask");
let ok = 0, n = 0, bad = [];
for(const k in want){
  const [id, qn] = k.split(" "), ex = exams.find(e => e.id === id), q = ex.questions.find(x => x.n === +qn);
  const sp = app.splitOptions(app.canonText(app.cleanPaste(q.text)));
  let fg = null; try { fg = app.needsFigure(sp.stem, sp.opts); } catch(e){}
  const got = !fg ? "none" : fg.kind === "previous" ? "previous" : fg.kind === "table" ? "table" : (app.figToolGuess(sp.stem, fg) || "ask");
  n++;
  /* a follow-on question first asks for the one before it, which is the right first step */
  if(want[k].has(got) || got === "previous"){ ok++; if(verbose) console.log(" OK   " + k + ": " + got); }
  else bad.push("MISS " + k + ": wanted " + [...want[k]].join(" or ") + ", banner " + got);
}
if(bad.length) console.log(bad.join("\n"));
console.log(`Figure banner: ${ok} of ${n} questions open the tool they are answered with.`);
if(bad.length) process.exit(1);
