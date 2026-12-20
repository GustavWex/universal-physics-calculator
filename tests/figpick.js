/* The "Which arrow is it" picker in the describe panel, on the real exam questions that ask for an arrow:
   the clicks a student makes (as panel data) → the picker's sentence → the app's answer, checked against the key.
   Dec 2025 has no key for Q3 and Q6: their expected letters were worked out by hand.
   node tests/figpick.js */
"use strict";
const path = require("path");
const { load } = require("./load");
const { predict } = require("./predict");
const app = load();
const exams = require(path.join(__dirname, "..", "data", "exams.json"));
const incl = { A: "up", B: "up along the incline", C: "right", D: "down", E: "down along the incline", F: "left", G: "perpendicular to the incline (away from it)" };
const cases = [
  ["2026-06", 5, null, { mode: "acc", v: "up-left", sp: "down", turn: "left", lay: "ucw" }],
  ["2025-12", 3, "F", { mode: "dv", v1: "right", v2: "down", lay: "rccw" }],
  ["2025-12", 6, "BEGH", { mode: "fbd", surf: "incline", rough: true, mv: "down", p1: "left", letters: "ABCDEFGH",
    rows: { A: "up", B: "up along the incline", C: "right", D: "into the incline", E: "down", F: "down along the incline", G: "left", H: "perpendicular to the incline (away from it)" } }],
  ["2024-05", 7, null, { mode: "fbd", surf: "incline", th: 30, mv: "up", p1: "up along the incline", letters: "ABCDEFG", rows: incl }],
  ["2024-12-training", 5, null, { mode: "fbd", surf: "incline", th: 30, mv: "up", p1: "up along the incline", letters: "ABCDEFG", rows: incl }],
  ["2024-05", 4, null, { mode: "does", v: "up", ask: "turns", letters: "ABCDEF", rows: { A: "up", B: "down", C: "left", D: "right", E: "up-left", F: "down-left" } }],
  ["2024-05", 11, null, { mode: "coll", va: "down-right", vb: "up-right", va2: "up-right", letters: "ABCD", rows: { A: "up-right", B: "down-right", C: "down-left", D: "up-left" } }]
];
let ok = 0;
for(const [id, n, hand, d] of cases){
  if(d.lay){ d.rows = app.pkLayout(d.lay); d.letters = "ABCDEFGH"; }
  const q = exams.find(e => e.id === id).questions.find(x => x.n === n), key = (q.key || hand.split("")).join("");
  const guess = app.pkGuess(q.text), p = predict(app, app.pkText(d) + "\n" + q.text, q.type || "single"), got = (p.pick || []).join("");
  const good = got === key && guess.mode === d.mode; if(good) ok++;
  console.log((good ? " OK  " : " BAD ") + id + " Q" + n + "  key " + key + "  got " + got + "  mode read from the text: " + (guess.mode || "none"));
}
console.log(`Figure picker: ${ok} of ${cases.length} real questions right.`);
