/* One small figure per answer option: checks that each kind of option is drawn, and that the
   description under each drawing says the right thing (range of a launch, shape of a formula). */
"use strict";
const { load } = require("./load");
const app = load();
const CASES = [
  { name: "launches", text: "A ball is thrown from the ground and lands as shown in the figure. With what speed and angle was it thrown?\nA) 10 m/s at 30°\nB) 10 m/s at 60°\nC) 12 m/s at 45°\nD) 8 m/s at 45°",
    kind: "launch", check: { A: /lands at 8\.8 m/, C: /lands at 14\.7 m/ } },
  { name: "launches, angle first", text: "The trajectory of a stone is shown in the figure. Which launch fits?\nA) 30°, 15 m/s\nB) 45°, 15 m/s\nC) 60°, 15 m/s",
    kind: "launch", check: { B: /lands at 22\.9 m/ } },
  { name: "processes", text: "The figure shows a process in which an ideal gas expands from state 1 to state 2. Which process is it?\nA) Isothermal\nB) Adiabatic\nC) Isobaric\nD) Isochoric",
    kind: "process", check: { A: /1\/V/, B: /Q = 0/, C: /horizontal/, D: /W = 0/ } },
  { name: "graph shapes in words", text: "A car starts from rest with constant acceleration. Which graph shows the position as a function of time?\nA) A straight line through the origin\nB) A parabola\nC) A horizontal line\nD) A hyperbola",
    kind: "shape", check: {} },
  { name: "vectors", text: "Which vector is the total force on the charge in the figure?\nA) (3, 4) N\nB) (-3, 4) N\nC) (4, -3) N\nD) (0, 5) N",
    kind: "vector", check: { A: /size 5, 53/, B: /127/, C: /323/, D: /90°/ } },
  { name: "formulas in t", text: "An object starts from rest with constant acceleration a. Which expression gives its position as a function of time?\nA) x = at\nB) x = 1/2 at2\nC) x = a/t\nD) x = √(at)",
    kind: "formula", check: { A: /straight line through 0/, B: /∝ t\^2/, C: /∝ t\^−1/, D: /∝ t\^½/ } },
  { name: "formulas in r", text: "Which expression gives the electric field as a function of the distance r from a point charge q?\nA) E = kq/r\nB) E = kq/r2\nC) E = kqr\nD) E = kqr2",
    kind: "formula", check: { A: /∝ r\^−1/, B: /∝ r\^−2/, C: /through 0/, D: /∝ r\^2/ } },
  { name: "plain numbers: no plots", text: "A car accelerates from 0 to 20 m/s in 5 s. What is the acceleration?\nA) 2 m/s²\nB) 4 m/s²\nC) 5 m/s²", kind: null, check: {} },
  { name: "letter options: no plots", text: "The figure shows eight arrows. Which arrow is the acceleration?\nA) A\nB) B\nC) C\nD) D", kind: null, check: {} },
];
let ok = 0;
for(const c of CASES){
  const sp = app.splitOptions(app.cleanPaste(c.text));
  let op = null, err = "";
  try { op = app.optionPlots(sp.stem, sp.opts); } catch(e){ err = e.message; }
  const kind = op ? op.kind : null, bad = [];
  if(kind !== c.kind) bad.push("kind " + kind + ", wanted " + c.kind);
  if(op){
    for(const [lab, re] of Object.entries(c.check)){
      const it = op.items.find(i => i.o.label === lab);
      if(!it) bad.push(lab + " not drawn"); else if(!re.test(it.note)) bad.push(lab + ": \"" + it.note + "\"");
    }
    if(op.items.some(i => !/^<svg/.test(i.svg || ""))) bad.push("an item has no drawing");
  }
  if(err) bad.push("error " + err);
  if(!bad.length) ok++;
  console.log((bad.length ? "MISS" : " OK ") + "  " + c.name + (bad.length ? "  (" + bad.join("; ") + ")" : "") + (op && process.argv.includes("-v") ? "\n      " + op.items.map(i => i.o.label + ": " + i.note).join("\n      ") : ""));
}
/* the launch read off the figure picks the option: Training 2024 Q4 lands at 10.6 m, key F (11 m/s at 60°) */
{
  const t = "A ball is thrown and lands as shown in the figure.\nA) 10 m/s at 30°\nB) 10 m/s at 45°\nC) 11 m/s at 45°\nD) 11 m/s at 30°\nE) 10 m/s at 60°\nF) 11 m/s at 60°";
  const sp = app.splitOptions(t), op = app.optionPlots(sp.stem, sp.opts);
  app.optionPlotsHTML(op, null);
  const r = app.opFitLaunch(10.6, 4.6);
  if(r && r.best === "F") ok++;
  console.log((r && r.best === "F" ? " OK " : "MISS") + "  launch fitted to the figure (lands 10.6 m, top 4.6 m): " + (r ? r.best : "none"));
}
console.log("\nOption plots: " + ok + " of " + (CASES.length + 1) + " right.");
