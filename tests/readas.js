/* Reading check: does the quantity the Home page reads a question as asking for ("Read as: Find the …") have the
   same kind of unit as the key option? A different unit means the question was misread, whatever the answer was.
   Single-answer questions whose key option has a unit; real exams and exam_style.
     node tests/readas.js            summary per set and the mismatches
     node tests/readas.js -a         also the questions where no box was read as asked
   APP_FILE=other.html tests another copy of the page. */
"use strict";
const { load } = require("./load"), app = load();
const ES = require("./exam_style.js"), EX = require("../data/exams.json");
const ALL = process.argv.includes("-a");
const items = [];
EX.forEach(e => e.questions.forEach(q => { if(q.key && q.key.length === 1) items.push({ set: "real", id: e.id + " Q" + q.n, text: q.text, key: q.key }); }));
for(const k in ES) ES[k].forEach((r, i) => { if(Array.isArray(r) && typeof r[2] === "string" && [].concat(r[3]).length === 1) items.push({ set: "exam_style", id: k + ":" + i, text: r[2], key: [].concat(r[3]) }); });

function keyDims(opt){
  /* a plain value ("T = 80.4 N", "2.0 cm", "9.73 × 10² kg/m³"), not a formula ("I = 2mg/(Bl)") */
  const v = opt.text.replace(/^\s*[A-Za-zΑ-ωΔ][\w₀-₉ᵢ,ᴿ]*\s*[=≈]\s*/, "");
  if(!/^[≈~]?\s*[-−]?\d[\d.,]*\s*(?:[×x·*]\s*10\s*\^?\s*[-−]?\d+|[eE][-−]?\d+)?\s*[^\d\s=]{0,12}(?:\s*[\/·]?\s*[^\d\s=]{1,8}){0,2}\s*$/.test(v)) return null;
  let qs = []; try { qs = app.extractQty(opt.text).filter(q => q.u); } catch(e){}
  if(!qs.length) return null;
  const d = app.dimsOf(qs[0]); return d && d.some(x => Math.abs(x) > 1e-9) ? d : null;
}
const tally = {}, bad = [], none = [];
for(const it of items){
  let sp; try { sp = app.splitOptions(app.canonText(app.cleanPaste(it.text))); } catch(e){ continue; }
  const opt = sp.opts.find(o => o.label === it.key[0]); if(!opt) continue;
  const kd = keyDims(opt); if(!kd) continue;
  const t = tally[it.set] = tally[it.set] || { n: 0, ok: 0, mis: 0, none: 0 };
  t.n++;
  let ra; try {
    const qty = app.extractQty(sp.stem);
    const hits = app.wantFirst(app.rankText(sp.stem, qty).filter(h => !(h.t.tab === "home" && h.t.custom)), app.optWant(sp.opts)).slice(0, 7);
    ra = app.readAsAsk(sp.stem, qty, hits, sp.opts);
  } catch(e){ ra = { ask: null, err: e.message }; }
  if(!ra.ask){ t.none++; none.push(it.set + " " + it.id + " | key " + opt.text.slice(0, 40)); continue; }
  const bd = app.KDIM[ra.ask.kind];
  if(bd && app.dimEq(bd, kd)) t.ok++;
  else { t.mis++; bad.push(it.set + " " + it.id + " | read " + ra.ask.d + " (" + ra.ask.name + ", " + ra.t.id + ") | key " + opt.text.slice(0, 40) + " | " + sp.stem.replace(/\s+/g, " ").slice(-110)); }
}
for(const s in tally){ const t = tally[s]; console.log(s + ": " + t.ok + " read right, " + t.mis + " misread, " + t.none + " no quantity read (of " + t.n + " with a unit in the key)"); }
console.log("\nMisread:"); bad.forEach(l => console.log("  " + l));
if(ALL){ console.log("\nNo quantity read:"); none.forEach(l => console.log("  " + l)); }
