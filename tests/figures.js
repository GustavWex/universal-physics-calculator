/* Figure questions: the points a student reads off the figure, through the graph reader's maths. */
"use strict";
const { load } = require("./load");
const app = load();
const near = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
const cases = [
  ["Dec 2024 Q1 (a-t, v at t = 0), key H: 9 m/s", () => app.graphCalc("at", [[0,0],[2,0],[5,-3],[8,0],[10,0]], {}).vals.vStart, 9],
  ["Training 2024 Q3 (v-t, x at 10 s), key I: 68 m", () => app.graphCalc("vt", [[0,4],[4,4],[10,10]], {x0:10}).vals.xEnd, 68],
  ["May 2024 Q3 (same figure), key I: 68 m", () => app.graphCalc("vt", [[0,4],[4,4],[10,10]], {x0:10}).vals.xEnd, 68],
  ["June 2025 Q16 (pV cycle), key B,C,F,H,I", () => { const r = app.graphCalc("pV", [[10,30],[10,10],[20,10],[20,20]], {labels:"ABCD"}), s = r.segs;
      return [!r.vals.engine, s[1].W > 0, s[3].W < 0, s[0].Q < 0, s[2].Q > 0].every(Boolean) ? 1 : 0; }, 1],
  ["Training 2024 Q4 (landing at 10.6 m), key F: 11 m/s, 60°", () => app.graphCalc("traj", [[0,0],[10.6,0]], {cands:[[10,40],[10,50],[10,60],[11,40],[11,50],[11,60],[12,40],[12,50],[12,60]]}).vals.best.join(" "), "11 60"]
];
let bad = 0;
for(const [name, f, want] of cases){
  let got; try { got = f(); } catch(e){ got = "error: " + e.message; }
  const ok = typeof want === "number" ? near(got, want) : got === want;
  if(!ok) bad++;
  console.log((ok ? " OK  " : "FAIL ") + name + (ok ? "" : "  got " + got));
}
console.log(`\n${cases.length - bad} of ${cases.length} figure questions right.`);
process.exit(bad ? 1 : 0);
