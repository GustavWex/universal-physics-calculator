/* The real exam figures described in other words: tests/figwords.json holds, for each description in tests/figreal.json,
   four retellings with the same facts (quick notes, own full sentences, simple non-native English, one item per line).
   Free typing is not expected to be read every time (the panel's pickers write the wording that is read), but it must
   never give a wrong answer: an unread description leaves the question unanswered.
   node tests/figwords.js [-v] */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const OUT = path.join(__dirname, "figwords.json");
const STYLES = ["quick notes", "own full sentences", "simple non-native English", "one item per line"];
const verbose = process.argv.includes("-v");
(async () => {
  const out = JSON.parse(fs.readFileSync(OUT, "utf8"));
  const { load } = require(path.join(ROOT, "tests", "load")), { predict } = require(path.join(ROOT, "tests", "predict"));
  const app = load(), exams = require(path.join(ROOT, "data", "exams.json")), dec25 = require(path.join(ROOT, "tests", "dec2025.js"));
  exams.filter(e => e.id === "2025-12").forEach(e => e.questions.forEach(q => { if(dec25[q.n]){ q.key = dec25[q.n]; q.type = q.type || "single"; } }));
  const byFig = {}; out.forEach(o => { if(o.fig) byFig[o.fig] = o; });
  const figs = require(path.join(ROOT, "tests", "figreal.json"));
  const tot = STYLES.map(() => ({ ok: 0, part: 0, wrong: 0, none: 0 })), orig = { ok: 0 }; const rows = [];
  for(const f of figs){
    const o = byFig[f.fig]; if(!o) continue;
    const ex = exams.find(e => e.id === f.exam), i = ex.questions.findIndex(q => q.n === f.n), q = ex.questions[i]; if(!q || !q.key) continue;
    let prev = ""; for(let j = i; j > 0 && ex.questions[j].cont; j--) prev = ex.questions[j - 1];
    const stem = prev && !prev.cont ? app.splitOptions(app.cleanPaste(prev.text)).stem + "\n" : "";
    const grade = fig => { let p; try { p = predict(app, fig + "\n" + stem + q.text, q.type); } catch(e){ p = {}; }
      if(!p.pick) return "none"; const k = new Set(q.key), hit = p.pick.filter(l => k.has(l)).length;
      return hit === k.size && p.pick.length === k.size ? "ok" : hit ? "part" : "wrong"; };
    const g0 = grade(f.fig); if(g0 !== "ok") continue; orig.ok++;
    const gs = o.rewrites.map((r, s) => { const g = grade(r); tot[s][g]++; return g; });
    rows.push((f.exam + " Q" + f.n).padEnd(22) + gs.map(g => g.padEnd(6)).join("") + (verbose ? "" : ""));
    if(verbose) gs.forEach((g, s) => { if(g !== "ok") rows.push("     [" + (s + 1) + " " + g + "] " + o.rewrites[s].replace(/\n/g, " / ").slice(0, 260)); });
  }
  if(verbose) console.log(rows.join("\n"));
  console.log(`\nOriginal descriptions right: ${orig.ok}. Retold (of ${orig.ok} each):`);
  tot.forEach((t, s) => console.log(`  ${STYLES[s]}: ${t.ok} right, ${t.part} partly, ${t.wrong} wrong, ${t.none} not answered`));
  if(tot.some(t => t.wrong)) process.exit(1);
})().catch(e => { console.error("Error: " + e.message); process.exit(1); });
