/* exam_style questions the app answered right, rewritten in ways that must not change the answer (units written
   as "m s−1", km/h, dm³, line breaks, "magnitude of the velocity", options without symbols; tests/rewrites.json,
   from the bug hunt of 2026-12-20). node tests/rewrites.js [-v] */
"use strict";
const { load } = require("./load"), { predict } = require("./predict");
const app = load(), V = require("./rewrites.json"), verbose = process.argv.includes("-v");
const c = { right: 0, wrong: 0, none: 0 };
for(const v of V){
  let p = {}; try { p = predict(app, v.text, v.type || "single"); } catch(e){ p = { why: "error " + e.message }; }
  const pk = (p.pick || []).join(""), k = (v.key || []).join("");
  const r = !pk ? "none" : pk === k ? "right" : "wrong"; c[r]++;
  if(verbose || r === "wrong") console.log((r === "wrong" ? "WRONG " : r === "none" ? "  -   " : "  OK  ") + v.id + " picked " + (pk || "-") + " key " + k + " (" + (p.tool || p.why || "") + (p.rid ? " " + p.rid : "") + ")");
}
console.log("Rewritten questions: " + c.right + " right, " + c.wrong + " wrong, " + c.none + " not answered (of " + V.length + ").");
