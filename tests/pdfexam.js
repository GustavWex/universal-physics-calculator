/* The whole-exam PDF path: read each exam PDF with the app's own reader, split it into questions,
   answer them as the app does (follow-on questions with the set-ups before them) and grade against the key.
   The PDFs are not in the repository: node tests/pdfexam.js "<folder with the exam PDFs>" */
"use strict";
const fs = require("fs"), path = require("path");
const { load } = require("./load");
const app = load();
const DIR = process.argv[2];
if(!DIR){ console.log("usage: node tests/pdfexam.js <folder with the exam PDFs>"); process.exit(1); }
const html = fs.readFileSync(path.join(__dirname, "..", "universal-physics-calculator.html"), "utf8");
const EX = JSON.parse(/<script type="application\/json" id="examData">([\s\S]*?)<\/script>/.exec(html)[1]);
const FILES = { "2025-12":"10060 Fysik (PG) Physics (PF) 20251222.pdf", "2025-06":"202506 - Exam - Copy.pdf", "2024-12":"202412 - Exam.pdf", "2017-05":"201705 English - Exam.pdf", "2017-08":"201708 English - Exam.pdf",
  "2024-05":"Exam_Physics_(PF)_Summer_2024.pdf", "2024-12-training":"Exam_training_Physics_PF_10060_2025 - Copy.pdf" };
(async () => {
  let R = 0, W = 0, N = 0;
  for(const [id, f] of Object.entries(FILES)){
    const e = EX.find(x => x.id === id), file = path.join(DIR, f);
    if(!e || !fs.existsSync(file)){ console.log(id.padEnd(18) + " skipped (" + f + " not found)"); continue; }
    const t0 = Date.now(), qs = app.splitExam(await app.PDFR.text(new Uint8Array(fs.readFileSync(file)))), ms = Date.now() - t0;
    let r = 0, w = 0, n = 0;
    qs.forEach((q, i) => {
      const k = e.questions.find(x => x.n === q.n); if(!k || !k.key || k.lang) return; n++;
      const a = app.examAnswer(qs, i);
      if(!a.pick) return;
      if(a.pick.slice().sort().join() === k.key.slice().sort().join()) r++; else { w++; console.log("  wrong " + id + " Q" + q.n + ": " + a.pick.join("") + ", key " + k.key.join("")); }
    });
    console.log(id.padEnd(18) + ` ${qs.length} questions read in ${ms} ms: ${r} right, ${w} wrong (of ${n} with a key)`);
    R += r; W += w; N += n;
  }
  console.log(`\nWhole exam PDFs: ${R} right, ${W} wrong, ${N - R - W} left for the reader (mostly figures), of ${N}.`);
})();
