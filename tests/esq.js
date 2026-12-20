/* One line per exam-style question: id, R (right) / W (wrong) / - (not answered), the tool or rule used. Used to check that
   a change gives the same answer on every question as the last pushed version:
     node tests/esq.js > new.txt;  APP_FILE=old.html node tests/esq.js > old.txt;  diff old.txt new.txt
   Runs on 4 processes (tools/par.js); -j 1 for one. */
"use strict";
const { load } = require("./load"), { predict } = require("./predict"), ES = require("./exam_style.js");
const P = require("../tools/par")(__filename);
const items = []; for(const k in ES) ES[k].forEach((r, i) => { if(Array.isArray(r) && typeof r[2] === "string") items.push([k, i, r]); });
const app = P.worker || P.jobs === 1 ? load() : null, rows = [];
items.forEach(([k, i, r], j) => {
  if(!P.take(j)) return;
  let p; try { p = predict(app, r[2], r[1] || "auto"); } catch(e){ p = {}; }
  const ok = p.pick ? (p.pick.slice().sort().join("") === [].concat(r[3]).slice().sort().join("") ? "R" : "W") : "-";
  rows.push({ i: j, line: k + ":" + i + " " + ok + " " + (p.tool || "") + " " + (p.rid || "") });
});
if(P.worker) P.send(rows); else P.gather(rows).then(all => all.forEach(r => console.log(r.line)));
