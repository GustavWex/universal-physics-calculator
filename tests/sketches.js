/* Figure questions whose options are drawings: the sketch of what the right answer looks like,
   worked out from the text. Checks which exam questions get one and what it says. */
"use strict";
const { load } = require("./load");
const app = load(), exams = require("../data/exams.json");
const expect = {
  "2026-06 5": /inward and backward/, "2026-06 7": /jump/, "2024-12-training 5": /exactly 3 forces/,
  "2024-12-training-da 5": /exactly 3 forces/, "2024-05 4": /perpendicular/, "2024-05 7": /exactly 3 forces/,
  "2017-08 4": /gravity and the same string tension/, "2017-08-da 4": /gravity and the same string tension/
};
let ok = 0, bad = 0;
for(const e of exams) for(const q of e.questions){
  if(!q.key) continue;
  const id = e.id + " " + q.n, sk = app.answerSketch(app.splitOptions(app.cleanPaste(q.text)).stem);
  const want = expect[id];
  if(want && sk && want.test(sk.title)) ok++;
  else if(want || sk){ bad++; console.log((want ? "missing or wrong " : "unexpected ") + id + ": " + (sk ? sk.title : "no sketch")); }
}
const gen = [
  ["A crate is pushed up a rough ramp with a force F parallel to the ramp. Which forces belong in the free-body diagram?", /exactly 4 forces/],
  ["A cyclist rides around a circular track and speeds up. Which arrow shows the cyclist's acceleration?", /inward and forward/],
  ["A car drives around a roundabout at constant speed. In which direction does the acceleration point?", /straight to the centre/],
  ["A block lies on a smooth horizontal table. A force F = k·t acts on it. Which graph shows its acceleration?", /straight line from the origin/]
];
for(const [t, rx] of gen){ const sk = app.answerSketch(t); if(sk && rx.test(sk.title)) ok++; else { bad++; console.log("generated: " + t.slice(0, 50) + " -> " + (sk ? sk.title : "no sketch")); } }
console.log(`Answer sketches: ${ok} right, ${bad} missing or wrong.`);
