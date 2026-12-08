/* "Redraw the figure": a drawing made of parts (surfaces, blocks, ropes, arrows, points, charges) is read
   as geometry by drawText, put in front of the question, and the letters picked are checked against the key.
   The drawings below are the real exam figures redrawn as a student would place the parts.
   node tests/figdraw.js [-v] */
"use strict";
const path = require("path");
const { load } = require("./load");
const { predict } = require("./predict");
const app = load();
const exams = require(path.join(__dirname, "..", "data", "exams.json"));
const verbose = process.argv.includes("-v");

/* grid position (x, y up) to board position, as the editor stores it */
const X = gx => 320 + 40 * gx, Y = gy => 200 - 40 * gy;
let id = 1;
const surf = (x1, y1, x2, y2, rough) => ({ t: "surf", id: id++, x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), rough: rough || "" });
const block = (gx, gy, name, more) => Object.assign({ t: "block", id: id++, x: X(gx), y: Y(gy), w: 56, h: 36, name: name, move: "" }, more || {});
const point = (gx, gy, name) => ({ t: "point", id: id++, x: X(gx), y: Y(gy), name });
const charge = (gx, gy, kind, name) => ({ t: "charge", id: id++, x: X(gx), y: Y(gy), kind, name: name || "" });
/* an arrow from (gx, gy) at angle a (degrees, y up) and length L grid steps */
const arrow = (gx, gy, a, L, name) => ({ t: "arrow", id: id++, x1: X(gx), y1: Y(gy), x2: X(gx) + 40 * L * Math.cos(a * Math.PI / 180), y2: Y(gy) - 40 * L * Math.sin(a * Math.PI / 180), name: name || "" });
const placed = (b, items) => app.drSnapBlock(b, items);

function incline(){
  const s = surf(-6, -3, 3, 2.2); const items = [s]; const b = placed(block(-1, 0, "1"), items); items.push(b);
  const up = Math.atan2(5.2, 9) * 180 / Math.PI, cx = (b.x - 320) / 40, cy = (200 - b.y) / 40;
  [["A", 90], ["B", up], ["C", 0], ["D", 270], ["E", up + 180], ["F", 180], ["G", up + 90]].forEach(([n, a]) => items.push(arrow(cx, cy, a, 2, n)));
  return items;
}
function chargesQ21(){
  const items = [charge(0, 0, "proton"), charge(0, 2, "unknown"), charge(1, 1, "electron")];
  "ABCDEFGH".split("").forEach((n, i) => items.push(arrow(1, 1, [90, 45, 0, 315, 270, 225, 180, 135][i], 1.5, n)));
  return items;
}
const SCENES = [
  ["2024-05", 7, incline()],
  ["2024-12-training", 5, incline()],
  ["2025-06", 21, chargesQ21()],
  /* the same figure drawn at other positions (as a student placed it): only the geometry matters */
  ["2025-06", 21, [charge(0.5, 0, "electron"), charge(-3.5, -3.5, "proton"), charge(-3.5, 4, "unknown")].concat("ABCDEFGH".split("").map((n, i) => arrow(0.5, 0, [90, 45, 0, 315, 270, 225, 180, 135][i], 1.5, n)))],
  ["2024-12-training", 18, [charge(-1, 0, "+q", "1"), charge(0, 1, "-q", "2"), charge(1, 0, "+q", "3"), charge(0, -1, "-q", "4")]],
  ["2024-12", 10, [point(-1, 1, "A"), arrow(-1, 1, 90, 1), point(1, 1, "B"), arrow(1, 1, 0, 2), point(-1, -1, "C"), arrow(-1, -1, 225, 2), point(1, -1, "D"), arrow(1, -1, 45, 2)]]
];

/* 2024-12 Q5: block on a rough table, rope over a pulley at the left end to a hanging mass; the option graphs come from the describe panel */
function tableQ5(){
  const t = surf(-5, 0, 2, 0, "rough"), items = [t], b = placed(block(0, 0.5, "1"), items); items.push(b);
  const p = { t: "pulley", id: id++, x: X(-5.3), y: Y(0.3), name: "P1" }, h = block(-5.7, -2, "2"); items.push(p, h, { t: "rope", id: id++, path: [b.id, p.id, h.id] });
  return items;
}
const STEPS5 = app.figDescText("steps", {letters:"ABCDEF", q:"a", rows:{A:"1, -1", B:"2, 1", C:"1, 2", D:"-2, -1", E:"-1, -2", F:"-1, 1"}});
SCENES.push(["2024-12", 5, tableQ5(), STEPS5]);

/* new questions, not from the exams, with other set-ups (mirrored incline, level floor, other positions); keys worked out by hand */
function slideDown(){
  const sf = surf(4, -3, -4, 1.6, "rough"), items = [sf], b = placed(block(0, 0, "1", { move: "downslope" }), items); items.push(b);
  const up = 180 - Math.atan2(4.6, 8) * 180 / Math.PI, cx = (b.x - 320) / 40, cy = (200 - b.y) / 40;
  [["A", 90], ["B", up], ["C", up + 180], ["D", 270], ["E", up - 90], ["F", up + 90]].forEach(([n, a]) => items.push(arrow(cx, cy, a, 1.8, n)));
  return items;
}
function floorPull(){
  const f = surf(-6, -2, 6, -2, "rough"), items = [f], b = placed(block(0, -1.5, "1", { move: "right" }), items); items.push(b);
  const cx = (b.x - 320) / 40, cy = (200 - b.y) / 40;
  [["A", 90], ["B", 0], ["C", 270], ["D", 180], ["E", 45]].forEach(([n, a]) => items.push(arrow(cx, cy, a, 1.5, n)));
  return items;
}
const NEW = [
  [slideDown(), `A box slides down a rough inclined plane. No other force than gravity and the forces from the incline acts on it. Which of the forces shown (A-F) must be included in a force diagram for the box?
A) A
B) B
C) C
D) D
E) E
F) F`, ["B", "D", "E"], "multi"],
  [floorPull(), `A crate is pulled to the right across a rough horizontal floor by a horizontal rope. Which of the forces shown (A-E) act on the crate?
A) A
B) B
C) C
D) D
E) E`, ["A", "B", "C", "D"], "multi"],
  [[point(2, 0, "A"), arrow(2, 0, 90, 1), point(0, 1, "B"), arrow(0, 1, 90, 3), point(-1, 0, "C"), arrow(-1, 0, 270, 3)], `Three particles of equal mass move in the plane as shown in the figure. Which particle has the largest magnitude of angular momentum about the origin?
A) A
B) B
C) C
D) They are all equal`, ["C"], "single"]
];

const s = { n: 0, right: 0, part: 0, wrong: 0, none: 0 }, rows = [];
function check(name, text, key, type, drawn){
  s.n++;
  let p; try { p = predict(app, text, type); } catch(e){ p = { why: "error: " + e.message }; }
  let res;
  if(!p.pick){ s.none++; res = "  -  "; }
  else { const k = new Set(key), hit = p.pick.filter(l => k.has(l)).length;
    if(hit === k.size && p.pick.length === k.size){ s.right++; res = " OK  "; } else if(hit > 0){ s.part++; res = "part "; } else { s.wrong++; res = "WRONG"; } }
  rows.push(res + " " + name + "  picked " + (p.pick ? p.pick.join("") : "-") + ", key " + key.join("") + (res === " OK  " ? "" : "\n      drawn as: " + drawn + "\n      " + (p.why || "")));
}
for(const [ex, n, items, more] of SCENES){
  const q = exams.find(e => e.id === ex).questions.find(q => q.n === n), txt = app.drawText(items) + (more ? " " + more : "");
  check(ex + " Q" + n, txt + "\n" + q.text, q.key, q.type, txt);
}
NEW.forEach(([items, text, key, type], i) => { const txt = app.drawText(items); check("new " + (i + 1), txt + "\n" + text, key, type, txt); });
if(verbose || s.wrong || s.none || s.part) console.log(rows.join("\n"));
console.log(`Figures redrawn with the drawing box: ${s.right} right, ${s.part} partly, ${s.wrong} wrong, ${s.none} not answered (of ${s.n}).`);
if(s.wrong) process.exit(1);
