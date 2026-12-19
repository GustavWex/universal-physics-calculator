/* The fixed benchmark: 100 text questions in real exam wording (written 2026-12-19 from the past exams and the
   blueprints, keys checked by an independent solver). NEVER tune the app on these questions: they measure how well
   the app does on questions it has not seen. A change counts as an improvement only if this number goes up and
   nothing turns wrong. Usage: node tests/benchmark.js [-v]   (APP_FILE=other.html to score another copy) */
"use strict";
const { load } = require("./load");
const app = load(), V = process.argv.includes("-v");
/* benchmark2.json: 50 more questions written the same way later (2026-12-19), also never tuned on */
for(const [file, label] of [["./benchmark.json", "Benchmark"], ["./benchmark2.json", "Benchmark 2"]]){
const rows = require(file);
let right = 0, wrong = 0, none = 0; const byKind = {};
rows.forEach(r => {
  const type = app.examType({ text: r.text }), a = app.answerOf(r.text, type);
  const got = a.pick ? a.pick.slice().sort().join("") : "", key = r.key.join("");
  const st = !got ? "--" : got === key ? "ok" : "WRONG";
  if(st === "ok") right++; else if(st === "WRONG") wrong++; else none++;
  const b = byKind[r.kind] = byKind[r.kind] || { n: 0, ok: 0, wrong: 0 }; b.n++; if(st === "ok") b.ok++; if(st === "WRONG") b.wrong++;
  if(V) console.log((st + "    ").slice(0, 6), r.id, (got ? "picked " + got + " " : "") + "key " + key, a.how ? "(" + String(a.how).slice(0, 70) + ")" : a.why ? "[" + a.why.slice(0, 60) + "]" : "");
});
console.log(Object.keys(byKind).map(k => k + " " + byKind[k].ok + "/" + byKind[k].n + (byKind[k].wrong ? " (" + byKind[k].wrong + " wrong)" : "")).join("  "));
console.log(`${label}: ${right} right, ${wrong} wrong, ${none} not answered (of ${rows.length}).`);
}
