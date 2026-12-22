/* Every single verdict on a statement, right or wrong against the key, over all exam_style sets. Home shows the judged
   statements also when it could not judge the whole list, so a wrong verdict matters even without an answer.
   Usage: node tests/verdicts.js [-j 1] [set names]     (4 processes by default) */
"use strict";
const path = require("path"), { fork } = require("child_process");
const E = require("./exam_style"), args = process.argv.slice(2), ji = args.indexOf("-j"), jobs = ji >= 0 ? +args.splice(ji, 2)[1] || 1 : 4;
const sets = args.length ? args : Object.keys(E).filter(k => Array.isArray(E[k]) && Array.isArray(E[k][0]));
function work(list){
  const app = require("./load").load(); let right = 0, wrong = 0; const bad = [];
  list.forEach(s => E[s].forEach((q, i) => {
    let ex = null;
    try {
      const sp = app.splitOptions(app.canonText(app.cleanPaste(q[2])));
      if(sp.opts.filter(o => /[a-zæøå]{3,}\s+[a-zæøå]{2,}\s+[a-zæøå]{2,}/i.test(o.text)).length < 0.6 * sp.opts.length) return;
      const qty = app.extractQty(sp.stem); ex = app.solveExtra(sp.stem, sp.opts, qty, app.rankText(sp.stem, qty).slice(0, 7));
    } catch(e){ bad.push(s + ":" + i + " ERR " + e.message); return; }
    ((ex && ex.grades) || []).forEach(g => { if(g.conf === null) return; if((g.conf > 0.5) === q[3].includes(g.o.label)) right++; else { wrong++; bad.push(s + ":" + i + " " + ex.id + " " + g.o.label + " said " + (g.conf > 0.5) + ": " + g.o.text.slice(0, 140)); } });
  }));
  return { right, wrong, bad };
}
if(process.send) process.on("message", l => { process.send(work(l)); process.disconnect(); });
else if(jobs === 1) report([work(sets)]);
else { const parts = Array.from({ length:Math.min(jobs, sets.length) }, () => []); sets.forEach((s, i) => parts[i % parts.length].push(s)); Promise.all(parts.map(l => new Promise(ok => { const c = fork(path.resolve(__filename)); c.on("message", ok); c.send(l); }))).then(report); }
function report(rs){ rs.forEach(r => r.bad.forEach(b => console.log("WRONG " + b))); const s = k => rs.reduce((a, r) => a + r[k], 0); console.log("Statement verdicts: " + s("right") + " right, " + s("wrong") + " wrong."); }
