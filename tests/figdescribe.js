/* The "Describe the figure" panel: what a student clicks in is turned into sentences by figDescText,
   pasted in front of the question, and the letters picked are checked against the key.
   The first part is real exam questions; the second is new questions of the same kinds in other words
   and with other set-ups (other directions, signs and letters), to check the rules are not fitted to the exams.
   node tests/figdescribe.js [-v] */
"use strict";
const path = require("path");
const { load } = require("./load");
const { predict } = require("./predict");
const app = load();
const exams = require(path.join(__dirname, "..", "data", "exams.json"));
const verbose = process.argv.includes("-v");

const EXAM = [
  ["2024-05", 7, "arrows", {letters:"ABCDEFG", rows:{A:"up", B:"up along the incline", C:"right", D:"down", E:"down along the incline", F:"left", G:"perpendicular to the incline (away from it)"}}],
  ["2024-12-training", 5, "arrows", {letters:"ABCDEFG", rows:{A:"up", B:"up along the incline", C:"right", D:"down", E:"down along the incline", F:"left", G:"perpendicular to the incline (away from it)"}}],
  ["2024-12", 5, "steps", {letters:"ABCDEF", q:"a", rows:{A:"1, -1", B:"2, 1", C:"1, 2", D:"-2, -1", E:"-1, -2", F:"-1, 1"}}],
  ["2017-05", 1, "deriv", {g:"v", tp:"max 0.2, min 1.5, max 3, min 4.7", letters:"ABCD", rows:{A:{s:"+", z:"1.3, 2.6, 4, 5.6"}, B:{s:"+", z:"0.3, 1.5, 3, 4.6"}, C:{s:"-", z:"1, 2.6, 4, 5.6"}, D:{s:"-", z:"0.3, 1.5, 3, 4.6"}}}],
  ["2017-08", 2, "twoxt", {start:true, cross:true, turn:"one", slope:"diff"}],
  ["2017-08", 4, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:1, hd:3, lu:3, ld:1}, B:{hu:3, hd:4, lu:1, ld:2}, C:{hu:2, hd:4, lu:2, ld:1}, D:{hd:3, lu:2}}}],
  ["2025-06", 22, "field", {q:"positive", mv:"right", rel:[["A", "equal", "B"], ["D", "denser", "C"], ["D", "right", "C"]]}],
  ["2024-12", 9, "orbit", {p:"D"}],
  ["2024-12", 7, "spring", {a:"left", b:"right"}]
];

/* new questions: [text with options, kind, panel data, key] */
const NEW = [
  [`A planet moves in an elliptical orbit around a star. The figure shows the planet at points A, B, C and D with its velocity arrows. Which statements are true?
A) The planet is farthest from the star at point B.
B) The planet is closest to the star at point B.
C) The planet's kinetic energy is smallest at point B.
D) The angular momentum of the planet about the star is the same at all points.`, "orbit", {s:"B"}, ["A", "C", "D"]],
  [`A crate on a rough floor is tied to a rope that runs over a pulley at the right edge of the floor to a hanging weight. The crate is first pushed so it slides to the left; it stops and then slides to the right. Take positive to the left. The graphs below show acceleration against time. Which graph describes the crate's acceleration?
A) A
B) B
C) C
D) D
E) E`, "steps", {letters:"ABCDE", rows:{A:"-3, -1", B:"-1, -3", C:"3, 1", D:"1, 3", E:"3, -1"}}, ["A"]],
  [`A block on a rough horizontal surface is connected by a string over a pulley to a hanging mass. Initially the block moves to the left, and after a while it begins to move to the right. The acceleration is positive to the right. Which of the graphs shows the acceleration?
A) A
B) B
C) C
D) D`, "steps", {letters:"ABCD", rows:{A:"2, 1", B:"1, 2", C:"-2, -1", D:"-1, 1"}}, ["A"]],
  [`The upper graph shows the position of a car as a function of time. The other graphs show velocity against time. Which graph is the car's velocity?
A) Graph A
B) Graph B
C) Graph C
D) None of the above`, "deriv", {g:"x", tp:"min 1, max 3, min 5", letters:"ABC", rows:{A:{s:"+", z:"1, 3, 5"}, B:{s:"-", z:"1, 3, 5"}, C:{s:"-", z:"2, 4, 6"}}}, ["B"]],
  [`The top figure shows the velocity of a cart as a function of time. The remaining figures show acceleration as a function of time. Which figure shows the acceleration?
A) Figure A
B) Figure B
C) Figure C
D) None of the above`, "deriv", {g:"v", tp:"max 2, min 4, max 6", letters:"ABC", rows:{A:{s:"-", z:"2, 4, 6"}, B:{s:"+", z:"1, 3, 5"}, C:{s:"+", z:"3, 5, 7"}}}, ["D"]],
  [`Two runners start at the same place at the same time and run along a straight track. The figure shows their positions as functions of time. Which statements are true at the time t0?
A) The runners are at the same position.
B) The runners have the same velocity.
C) The runners have the same average velocity from 0 to t0.
D) The runners have covered the same distance from 0 to t0.`, "twoxt", {start:true, cross:true, turn:"none", slope:"diff"}, ["A", "C", "D"]],
  [`Two cars start from the same point at t = 0 and drive along a straight road. The figure shows their position against time. At time t0:
A) Both cars have the same speed.
B) Both cars have the same position.
C) Both cars have driven the same distance since t = 0.
D) Both cars have the same average velocity since t = 0.`, "twoxt", {start:true, cross:true, turn:"one", slope:"same"}, ["A", "B", "D"]],
  [`Two boxes with masses m1 > m2 hang from a rope over a massless, frictionless pulley and are released. Which pair of free-body diagrams fits?
A) A
B) B
C) C`, "fbd", {H:"m1", L:"m2", letters:"ABC", rows:{A:{hu:3, hd:5, lu:3, ld:2}, B:{hu:3, hd:5, lu:4, ld:2}, C:{hu:2, hd:5, lu:2, ld:3}}}, ["A"]],
  [`The figure shows electric field lines. The points P, Q, R and S are marked. An electron is released from rest and moves along the dashed line. Which statements are correct?
A) The field lines point to the right.
B) The field lines point to the left.
C) E(P) > E(Q).
D) E(P) < E(Q).
E) E(R) = E(S).
F) V(R) > V(S).
G) V(R) < V(S).`, "field", {q:"negative", mv:"right", rel:[["Q", "denser", "P"], ["R", "equal", "S"], ["S", "left", "R"]]}, ["B", "D", "E", "F"]],
  [`A comet moves in an elliptical orbit around the Sun. The figure shows its position and velocity at several times. Points P, Q, R and S lie inside the ellipse. Where is the Sun located?
A) P
B) Q
C) R
D) S`, "orbit", {p:"Q"}, ["B"]],
  [`Two children, A and B, hold the two ends of a horizontal spring with spring constant k. At first the spring is relaxed. A moves a distance ΔxA and B moves a distance ΔxB, both to the right, with ΔxB > ΔxA. Then they stand still. In the final situation:
A) A feels a force with a magnitude of k(ΔxB − ΔxA).
B) A feels a force with a magnitude of k(ΔxA + ΔxB).
C) B feels a force with a magnitude of kΔxB.
D) B feels a force with a magnitude of k(ΔxB − ΔxA).`, "spring", {a:"right", b:"right"}, ["A", "D"]]
,
  /* a second batch, written later; 5 of its 8 were right the first time it ran */
[`A sled on a rough slope is attached by a cord over a pulley at the top of the slope to a hanging bucket. The sled is given a push so that it first slides down the slope; after some time it starts to move up the slope. Positive is up the slope. Which graph shows the sled's acceleration as a function of time?
A) A
B) B
C) C
D) D`,"steps",{letters:"ABCD",rows:{A:"-2, 1",B:"1, 3",C:"3, 1",D:"-3, -1"}},["C"]],
[`Figure: the top graph is the position x of a particle as a function of time; graphs A–D show its velocity. Which graph shows the velocity?
A) A
B) B
C) C
D) D
E) None of the above`,"deriv",{g:"x",tp:"max 1.5, min 4",letters:"ABCD",rows:{A:{s:"+",z:"1.5, 4"},B:{s:"-",z:"1.5, 4"},C:{s:"+",z:"0.5, 2.5"},D:{s:"+",z:"1.5, 4, 6"}}},["A"]],
[`Two balls are released at the same place at time t = 0 and move along a line. The graph shows x against t for both. Which are correct at t0?
A) The balls have the same speed.
B) The balls are at the same place.
C) The balls have the same average velocity between 0 and t0.
D) The balls have moved the same distance between 0 and t0.`,"twoxt",{start:true,cross:true,turn:"one",slope:"opp"},["B","C"]],
[`An Atwood machine: masses mA > mB hang on either side of an ideal pulley. Which set of free-body diagrams is right after release?
A) A
B) B
C) C
D) D`,"fbd",{H:"mA",L:"mB",letters:"ABCD",rows:{A:{hu:4,hd:4,lu:4,ld:2},B:{hu:3,hd:4,lu:3,ld:2},C:{hu:3,hd:4,lu:2,ld:2},D:{hu:2,hd:4,lu:3,ld:2}}},["B"]],
[`The figure shows electric field lines; the points K, L, M and N are marked. A proton released at rest moves upward. Which statements are correct?
A) The field lines point up.
B) The field lines point down.
C) E(K) > E(L).
D) E(K) < E(L).
E) V(M) > V(N).
F) V(M) < V(N).`,"field",{q:"positive",mv:"up",rel:[["K","denser","L"],["M","above","N"]]},["A","C","F"]],
[`A planet moves around a star in an elliptical orbit. The arrows show its velocity at different places. Which of the marked points A–E is the star at?
A) A
B) B
C) C
D) D
E) E`,"orbit",{p:"B"},["B"]],
[`Two students hold the ends of a relaxed spring (constant k). The left student A steps a distance ΔxA to the left and the right student B steps a distance ΔxB to the left, with ΔxA > ΔxB. Then both stand still. Which is true?
A) A is pulled with a force of magnitude k(ΔxA − ΔxB).
B) B is pulled with a force of magnitude k(ΔxA + ΔxB).
C) B is pulled with a force of magnitude k(ΔxA − ΔxB).
D) A is pulled with a force of magnitude kΔxA.`,"spring",{a:"left",b:"left"},["A","C"]],
[`A box is pushed down a rough inclined plane by a constant force F parallel to the plane. Which of the forces A–G belong in the force diagram of the box?
A) A
B) B
C) C
D) D
E) E
F) F
G) G`,"arrows",{letters:"ABCDEFG",rows:{A:"up",B:"up along the incline",C:"right",D:"down",E:"down along the incline",F:"left",G:"perpendicular to the incline (away from it)"}},["B","D","E","G"]]
];

const s = { n: 0, right: 0, part: 0, wrong: 0, none: 0 }, rows = [];
function check(label, text, key, type){
  s.n++; let p; try { p = predict(app, text, type || (key.length > 1 ? "multi" : "single")); } catch(e){ p = { why: "error: " + e.message }; }
  let res;
  if(!p.pick){ s.none++; res = "  -  " + p.why; }
  else { const k = new Set(key), hit = p.pick.filter(l => k.has(l)).length;
    if(hit === k.size && p.pick.length === k.size){ s.right++; res = " OK  "; } else if(hit > 0){ s.part++; res = "part "; } else { s.wrong++; res = "WRONG"; }
    res += " picked " + p.pick.join(",") + " key " + key.join(",") + " (" + p.tool + ")"; }
  rows.push(("  " + label).padEnd(30) + res);
}
for(const [ex, n, kind, d] of EXAM){
  const q = exams.find(e => e.id === ex).questions.find(q => q.n === n);
  check(ex + " Q" + n + " " + kind, app.figDescText(kind, d) + "\n" + q.text, q.key, q.type);
}
NEW.forEach(([text, kind, d, key], i) => check("new " + (i + 1) + " " + kind, app.figDescText(kind, d) + "\n" + text, key));
const sets = {};
for(const n of [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]){
  const before = { ...s };
  require("./figset" + n).forEach(([text, kind, d, key], i) => check("set" + n + " " + (i + 1) + " " + kind, app.figDescText(kind, d) + "\n" + text, key));
  sets[n] = ["right", "part", "wrong", "none"].map(k => s[k] - before[k]);
}
if(verbose) console.log(rows.join("\n"));
console.log(`Figures described with the panel: ${s.right} right, ${s.part} partly, ${s.wrong} wrong, ${s.none} not answered (of ${s.n}).`);
for(const n in sets) console.log(`  set ${n}: ${sets[n][0]} right, ${sets[n][1]} partly, ${sets[n][2]} wrong, ${sets[n][3]} not answered`);
if(s.wrong) process.exit(1);
