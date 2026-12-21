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
/* pV legs, option graph shapes and the ready-made sentences: every real exam figure that had only typed wording,
   rebuilt from the panel's picks; [exam, n, kind, data, text typed in the values box (optional)] */
const P = (id, ...v) => app.fdCap(app.fdPhrase(id, v));
const T = (...parts) => ({ t: parts.join(" ") });
const legs = (path, closed, ...dirs) => ({ path, closed, rows: Object.fromEntries(dirs.map((x, i) => [i, { dir: x }])) });
const EXAM2 = [
  ["2024-12-training", 15, "legs", legs("abcd", true, "down", "right", "lul", "lul")],
  ["2024-12-training", 16, "legs", legs("abc", false, "down", "right")],
  ["2024-12-training", 17, "legs", legs("abc", false, "down", "right"), "Va = 1.10 L, Ta = 77.0 °C, Tb = 17.0 °C, Tc = 62.0 °C"],
  ["2017-08", 12, "legs", legs("abcd", true, "right", "cdr", "down", "cul")],
  ["2017-08", 14, "legs", legs("abcd", true, "right", "cdr", "down", "cul")],
  ["2017-08", 15, "legs", legs("abcd", true, "right", "cdr", "down", "cul"), "Tb = 120 °C, Vc = 2.50 L"],
  ["2026-06", 7, "shapes", { y: "a", x: "t", letters: "ABCDEF", rows: { A: { s: "lin0" }, B: { s: "linoff", n: "a = 0.2 at t = 0" }, C: { s: "const" }, D: { s: "zerothen" }, E: { s: "flatten" }, F: { s: "steeper" } } }],
  ["2024-05", 12, "shapes", { y: "ω", x: "y", letters: "ABCDE", rows: { A: { s: "lin0" }, B: { s: "steeper" }, C: { s: "flatten" }, D: { s: "scurve" }, E: { s: "exp" } } }],
  ["2017-08", 11, "shapes", { y: "angular acceleration", x: "angle (0 to 2π)", letters: "ABCD", rows: { A: { s: "psin", n: "max at π/2" }, B: { s: "msin", n: "min at π/2" }, C: { s: "mcos", n: "min at π" }, D: { s: "pcos", n: "max at π" } } }, "The stick points up from A, tilted θ from the vertical."],
  ["2026-06", 6, "text", T(P("table", "l = 0.25, 0.50, 0.75, 1.0 m", "T = 1.04, 1.43, 1.74, 2.01 s"))],
  ["2026-06", 11, "text", T(P("masses", "A", "four", "on a cross", "r"), P("masses", "B", "three", "", "r"), "C has one mass m at distance 2r from the axis.", "D has two masses m, one at each end of a bar, each at distance 3/2 r from the axis in the middle.")],
  ["2026-06", 12, "text", T(P("vals", "m = 2.00 kg, h = 1.80 m, M = 12.0 kg, L = 4.00 m"), "The pivot is at the middle of the rod.")],
  ["2025-06", 10, "text", T(P("vals", "R = 1.00 m, m = 1.00 kg, v = 10.0 m/s at the bottom, where the string is vertical"))],
  ["2024-12", 20, "text", T(P("swing", "perpendicular", "90°", "parallel"))],
  ["2024-12", 21, "text", T(P("around", "electron", "to the right of", "C", "counterclockwise", "C"))],
  ["2024-12", 22, "text", T(P("currents", "I1", "I2", "opposite"))],
  ["2024-12", 24, "text", T(P("pulley1", "loop"), P("infield", "bottom", "top"), P("cur", "counterclockwise", "up"))],
  ["2024-12", 25, "text", T(P("spiral", "electron", "up", "right (clockwise)", "inward with smaller and smaller radius"))],
  ["2024-12-training", 4, "text", T(P("impact", "10.6 m"))],
  ["2024-05", 5, "text", T(P("impact", "10.6 m"))],
  ["2024-12-training", 9, "text", T(P("pulley2", "m", "M"))],
  ["2024-12-training", 19, "text", T(P("wire", "bottom", "same"))],
  ["2024-12-training", 20, "text", T(P("enters", "ion", "right", "left"), P("exits", "left", "D 1 cm above, E 2 cm above, F 4 cm above, C 1 cm below, B 2 cm below, A 4 cm below"), "G is on the top edge and H is straight across on the right edge.")],
  ["2017-05", 8, "text", T(P("attach", "horizontal rod", "middle", "lower", "vertical rod"), P("endis", "A", "upper", "vertical rod"))],
  ["2017-05", 9, "text", T(P("attach", "horizontal rod", "middle", "lower", "vertical rod"), P("endis", "A", "upper", "vertical rod"))],
  ["2017-05", 11, "text", T(P("hits", "bullet", "bottom", "cylinder", "lowest", "horizontally"), P("theta", "downward vertical"))],
  ["2017-05", 12, "text", T(P("hits", "bullet", "bottom", "cylinder", "lowest", "horizontally"), P("theta", "downward vertical"))],
  ["2017-08", 6, "text", T(P("lean", "side wall", "outward"))],
  ["2017-08", 9, "text", T(P("sits", "child", "L/3", "lower", "swing", "L - L/3", "L"))],
  ["2017-08", 10, "text", T(P("tilt", "stick", "A", "vertical"), P("push", "finger", "horizontally", "top"))]
];
for(const [ex, n, kind, d, extra] of EXAM2){
  const E = exams.find(e => e.id === ex), i = E.questions.findIndex(q => q.n === n), q = E.questions[i];
  let prev = ""; for(let j = i; j > 0 && E.questions[j].cont; j--) prev = E.questions[j - 1];
  const stem = prev && !prev.cont ? app.splitOptions(app.cleanPaste(prev.text)).stem + "\n" : "";
  check(ex + " Q" + n + " " + kind, (extra ? extra + "\n" : "") + app.figDescText(kind, d) + "\n" + stem + q.text, q.key, q.type);
}
/* written-out figure questions (tests/figure_text.json) whose set-up no form could say before: rebuilt from the
   ready-made sentences, each with its values as typed; [id, sentence text] */
const FT = require("./figure_text.json"), ftBy = Object.fromEntries(FT.map(r => [r.id, r]));
const GEN = [
  ["19-37 Q4", P("inclp", "m1 = 3.00 kg", "rough", "30°", "m2 = 5.00 kg")],
  ["20-02 Q6", P("inclp", "m1 = 4.0 kg", "frictionless", "30°", "m2 = 3.0 kg")],
  ["r10-B Q4", P("inclp", "A", "frictionless", "30°", "B")],
  ["r11-B Q2", P("inclp", "m1", "frictionless", "30°", "m2")],
  ["r11-M Q6", P("inclp", "m1 = 5.0 kg", "frictionless", "30°", "m2 = 2.0 kg")],
  ["19-33 Q11", T(P("beam", "L = 3.00 m, m = 20.0 kg"), P("cable1", "θ = 30°"), P("load", "M = 50.0 kg", "from the right end"))],
  ["20-02 Q20", T(P("beam", "L = 1.2 m, m = 2.0 kg"), P("cable2", "0.80 m from the hinge"), P("load", "M = 5.0 kg", "from the right end"))],
  ["r10-B Q7", T(P("beam", "L = 4.00 m, m = 20.0 kg"), P("cable2", "at the right end"), P("load", "M = 10.0 kg", "3.00 m from the hinge"))],
  ["19-33 Q19", T(P("stack", "A", "m = 2.00 kg", "B", "M = 4.00 kg", "frictionless", "bottom"), "μs = 0.300 between the blocks.")],
  ["18-57 Q13", P("wires2", "4.00 cm", "I1 = 3.00 A", "up", "I2 = 5.00 A", "down", "halfway between them")],
  ["r10-M Q20", P("wires2", "0.20 m", "I1 = 6.0 A", "out of the page", "I2 = 2.0 A", "out of the page", "halfway between them")],
  ["r11-M Q23", P("wires2", "0.20 m", "5.0 A", "out of the page", "5.0 A", "into the page", "halfway between them")],
  ["r11-A Q16", P("wires2", "10.0 cm", "5.0 A", "out of the page", "5.0 A", "into the page", "halfway between them")],
  ["r10-A Q10", P("wires2", "0.30 m", "I1 = 6.0 A", "out of the page", "I2 = 3.0 A", "out of the page", "")],
  ["20-02 Q14", T(P("semi", "electron", "D = 0.10 m"), "B = 2.0 mT.")],
  ["19-33 Q20", T(P("field", "electric", "down"), "h = 2.00 m, t = 0.850 s, m = 4.50 g, q = -1.20 μC.")],
  ["r11-M Q18", T("Q1 = 2.0 μC, Q2 = -4.0 μC.", P("dist", "Q1", "0.30 m", "to the left of", "P"), P("dist", "Q2", "0.60 m", "to the right of", "P"))],
  ["19-37 Q8", P("rodhit", "clay", "bottom end", "rod")],
  ["19-33 Q8", P("plate", "W = 0.600 m", "H = 0.800 m", "M = 4.00 kg", "top-left corner")],
  ["18-57 Q5", P("utube", "left", "oil", "15.0 cm", "right", "12.0 cm")],
  ["19-37 Q10", P("mano", "mercury", "mercury", "narrow", "h = 12.0 cm")],
  ["19-37 Q19", P("scale", "cylinder", "15.0 N", "half")]
];
for(const [id, d] of GEN){ const r = ftBy[id]; check("written-out " + id, (d.t || d) + "\n" + r.text, r.key, r.key.length > 1 ? "multiple" : "single"); }
/* the same wires with the currents turned round: the field must turn round too */
check("written-out r11-A Q16 reversed", P("wires2", "10.0 cm", "5.0 A", "into the page", "5.0 A", "out of the page", "halfway between them") + "\n" + ftBy["r11-A Q16"].text, ["C", "F"], "multiple");
/* the shapes moved to other letters: the answer must move with them (the panel is read, not matched) */
let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
for(const [ex, n, kind, d, extra] of EXAM2.filter(r => r[2] === "shapes")){
  const E = exams.find(e => e.id === ex), i = E.questions.findIndex(q => q.n === n), q = E.questions[i];
  let prev = ""; for(let j = i; j > 0 && E.questions[j].cont; j--) prev = E.questions[j - 1];
  const stem = prev && !prev.cont ? app.splitOptions(app.cleanPaste(prev.text)).stem + "\n" : "";
  const L = d.letters.split("");
  for(let t = 0; t < 4; t++){
    const Pm = L.slice().sort(() => rnd() - 0.5), rows = {}; L.forEach((k, j) => rows[Pm[j]] = d.rows[k]);
    check(ex + " Q" + n + " shapes moved " + Pm.join(""), (extra ? extra + "\n" : "") + app.figDescText(kind, { ...d, rows }) + "\n" + stem + q.text, q.key.map(k => Pm[L.indexOf(k)]), q.type);
  }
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
