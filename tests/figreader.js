/* The real exam questions with a graph, answered from what the graph reader writes into the question
   (graphFeedText) after clicking the points and naming the marked ones with the figure's letters.
   The points are read off each figure by hand; the letters are the figure's own.
   node tests/figreader.js [-v] */
"use strict";
const path = require("path");
const { load } = require("./load");
const { predict } = require("./predict");
const app = load();
const exams = require(path.join(__dirname, "..", "data", "exams.json"));
const verbose = process.argv.includes("-v");
/* [exam, question, graph kind, points (horizontal, vertical) in click order, names ("." = no name), units] */
const G = [
  ["2025-06", 9, "vt", [[0, 0], [1, 1.2], [2.5, 1.8], [5, 2], [24.5, 0]]],
  ["2024-12", 1, "at", [[0, 0], [2, 0], [5, -3], [8, 0], [10, 0]]],
  ["2024-12-training", 3, "vt", [[0, 4], [4, 4], [10, 10]]],
  ["2024-12", 11, "Tt", [[0, 0], [2, 2], [5, 2], [7, 4], [10, 4], [12, 6]], "ABCDEF"],
  ["2024-12", 14, "pV", [[2, 4], [6, 5], [6, 3], [2, 2]], "ABCD"],
  ["2025-06", 16, "pV", [[10, 30], [10, 10], [20, 10], [20, 20]], "ABCD"],
  ["2017-08", 12, "pV", [[1.0, 300], [1.5, 300], [2.52, 178.6], [2.52, 64.3]], "abcd", {pu:"kPa", vu:"L"}],
  ["2017-08", 14, "pV", [[1.0, 300], [1.5, 300], [2.52, 178.6], [2.52, 64.3]], "abcd", {pu:"kPa", vu:"L"}],
  ["2017-08", 15, "pV", [[1.0, 300], [1.5, 300], [2.52, 178.6], [2.52, 64.3]], "abcd", {pu:"kPa", vu:"L"}],
  ["2025-06", 17, "pV", [[10, 30], [10, 10], [20, 10], [20, 20]], "ABCD"],
  ["2024-12-training", 15, "pV", [[1.1, 3439], [1.1, 2849], [1.27, 2849], [1.189, 3181]], "abcd", {pu:"kPa", vu:"L"}],
  ["2024-12-training", 16, "pV", [[1.1, 3439], [1.1, 2849], [1.27, 2849], [1.189, 3181]], "abcd", {pu:"kPa", vu:"L"}],
  ["2024-12-training", 17, "pV", [[1.1, 3439], [1.1, 2849], [1.27, 2849], [1.189, 3181]], "abcd", {pu:"kPa", vu:"L"}],
  ["2017-05", 15, "TS", [[1, 1], [1, 2], [3, 4], [3, 2]], "abcd"],
  ["2024-12", 26, "Bt", [[0, 0], [1, 0.7], [2, 1], [3, 0.7], [4, 0], [5, -0.7], [6, -1], [6.5, -0.9], [7, -0.7], [8, 0]], "..A.B..C.."]
];
const s = { n: 0, right: 0, part: 0, wrong: 0, none: 0 }, rows = [];
for(const [id, n, kind, pts, names, u] of G){
  const ex = exams.find(e => e.id === id), i = ex.questions.findIndex(x => x.n === n), q = ex.questions[i];
  /* a follow-on question is pasted with the question it continues, as the app asks */
  let before = ""; for(let j = i; j > 0 && ex.questions[j].cont; j--) before = app.splitOptions(app.cleanPaste(ex.questions[j - 1].text)).stem + "\n" + before;
  const feed = app.graphFeedText(kind, pts, Object.assign({labels:names || ""}, u || {}));
  s.n++;
  let p; try { p = predict(app, feed + "\n" + before + q.text, q.type || (q.key.length > 1 ? "multi" : "single")); } catch(e){ p = { why: "error: " + e.message }; }
  let res;
  if(!p.pick){ s.none++; res = "  -  " + (p.why || ""); }
  else {
    const k = new Set(q.key), hit = p.pick.filter(l => k.has(l)).length;
    if(hit === k.size && p.pick.length === k.size){ s.right++; res = " OK  "; }
    else if(hit > 0){ s.part++; res = "part "; }
    else { s.wrong++; res = "WRONG"; }
    res += " picked " + p.pick.join(",") + " key " + q.key.join(",");
  }
  rows.push(("  " + id + " Q" + n + " " + kind).padEnd(30) + res + (verbose ? "\n      " + feed.slice(0, 200) : ""));
}
console.log(rows.join("\n"));
console.log(`Exam graphs through the graph reader: ${s.right} right, ${s.part} partly, ${s.wrong} wrong, ${s.none} not answered (of ${s.n}).`);
