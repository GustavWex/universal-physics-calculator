/* Statement lists assembled by tools/factgen.js from the app's physics situations and real exam set-ups
   (each statement true or false by the situation's facts). Checks the whole answer path on them.
   Usage: node tests/statements.js [-v]   (rebuild the questions with: node tools/factgen.js --save) */
"use strict";
const { load } = require("./load");
const app = load(), rows = require("./statements_gen.json"), V = process.argv.includes("-v");
let right = 0, wrong = 0, none = 0; const why = {};
rows.forEach(r => {
  const a = app.answerOf(r.text, r.key.length > 1 ? "multiple" : "auto");
  const got = a.pick ? a.pick.slice().sort().join("") : "", key = r.key.join("");
  if(!got){ none++; why[a.why] = (why[a.why] || 0) + 1; if(V) console.log("--    ", r.id, "key " + key, "[" + a.why + "]"); return; }
  if(got === key) right++; else { wrong++; console.log("WRONG ", r.id, "picked " + got + " key " + key + "\n" + r.text.split("\n").slice(-6).join("\n")); }
});
if(V) console.log(why);
console.log(`Generated statement lists: ${right} right, ${wrong} wrong, ${none} not answered (of ${rows.length}).`);
