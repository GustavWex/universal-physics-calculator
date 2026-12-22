/* The multiple-choice parts of the course's weekly problem sets, as the raw PDF text. The text itself is not in the
   repository: make it with "node tools/build_course.js '' lab/course_rows.json" from the course folder.
   tests/course_keys.json holds the key, whether the text is enough, and for some figure questions one line that says
   what the figure shows, as a student would type it. Usage: node tests/course.js [-v] */
"use strict";
const fs = require("fs"), path = require("path"), file = path.join(__dirname, "..", "lab", "course_rows.json");
if(!fs.existsSync(file)){ console.log("Course problem sets: lab/course_rows.json is missing (see tests/course.js)."); process.exit(0); }
const { load } = require("./load"), app = load(), K = require("./course_keys.json"), V = process.argv.includes("-v");
const c = {}, add = (k, s) => { c[k] = c[k] || { R: 0, W: 0, "-": 0 }; c[k][s]++; };
const ask = t => { let a = {}; try { a = app.answerOf(app.cleanPaste(t)); } catch(e){ a = { why: e.message }; } return a; };
for(const r of JSON.parse(fs.readFileSync(file, "utf8"))){
  const k = K[r.id]; if(!k) continue;
  const run = (name, t) => { const a = ask(t), g = (a.pick || []).slice().sort().join(""), s = !g ? "-" : g === k.key ? "R" : "W"; add(name, s); if(V || s === "W") console.log(s, r.id.padEnd(17), name.padEnd(22), "key", k.key.padEnd(4), "got", (g || "-").padEnd(4), String(a.how || a.why || "").replace(/<[^>]+>/g, "").slice(0, 80)); };
  run(k.kind === "text" ? "text is enough" : "needs its figure", r.text);
  if(k.figure) run("with one figure line", k.figure + "\n" + r.text);
}
for(const k in c) console.log(`Course problem sets, ${k}: ${c[k].R} right, ${c[k].W} wrong, ${c[k]["-"]} not answered (of ${c[k].R + c[k].W + c[k]["-"]}).`);
