/* Follow-on questions (no set-up of their own) pasted together with the question before them,
   as the app asks you to. Each should be answered right, or flagged as needing the figure. */
"use strict";
const { load } = require("./load");
const { predict } = require("./predict");
const app = load(), exams = require("../data/exams.json");
let right = 0, flagged = 0, wrong = 0, none = 0;
for(const e of exams) for(const q of e.questions){
  if(!q.key || q.lang) continue;
  const alone = predict(app, q.text, q.type);
  if(alone.pick || !/needs the previous/.test(alone.why || "")) continue;
  /* walk back through a chain of follow-ons to the question with the set-up */
  let stem = "", n = q.n - 1, p;
  for(; n > 0 && n >= q.n - 4; n--){
    const prev = e.questions.find(x => x.n === n); if(!prev) break;
    stem = app.splitOptions(app.cleanPaste(prev.text)).stem + "\n" + stem;
    p = predict(app, stem + q.text, q.type);
    if(p.pick || !/needs the previous/.test(p.why || "")) break;
  }
  if(!p) continue;
  let res;
  if(p.pick && p.pick.join() === q.key.join()){ right++; res = "OK   answered"; }
  else if(p.pick){ wrong++; res = "WRONG picked " + p.pick.join(",") + " key " + q.key.join(","); }
  else if(/needs the (figure|table)/.test(p.why || "")){ flagged++; res = "OK   " + p.why.slice(0, 70); }
  else { none++; res = "-    " + p.why; }
  if(process.argv.includes("-v")) console.log(e.id.padEnd(22) + ("Q" + q.n).padEnd(4) + res);
}
console.log(`Follow-on questions with the previous one pasted: ${right} answered right, ${flagged} flagged as needing the figure, ${wrong} wrong, ${none} neither.`);
