/* Real exam questions (not Dec 2025) re-made with new numbers: the givens scaled by 0.6–1.6 and the options rebuilt
   around the newly worked-out key (tests/realvar.json, 2026-12-20). Checks that an answer the app gets right on the
   real exam still comes out right when only the numbers change. node tests/realvar.js [-v] */
"use strict";
const { load } = require("./load"), { predict } = require("./predict");
const app = load(), V = require("./realvar.json"), verbose = process.argv.includes("-v");
const c = { right: 0, wrong: 0, none: 0 };
for(const v of V){
  let p = {}; try { p = predict(app, v.text, v.type || "single"); } catch(e){ p = { why: "error " + e.message }; }
  const pk = (p.pick || []).join(""), k = (v.key || []).join("");
  const r = !pk ? "none" : pk === k ? "right" : "wrong"; c[r]++;
  if(verbose || r === "wrong") console.log((r === "wrong" ? "WRONG " : r === "none" ? "  -   " : "  OK  ") + v.id + " picked " + (pk || "-") + " key " + k + " (" + (p.tool || p.why || "") + (p.rid ? " " + p.rid : "") + ")");
}
console.log("Real exam questions with new numbers: " + c.right + " right, " + c.wrong + " wrong, " + c.none + " not answered (of " + V.length + ").");
