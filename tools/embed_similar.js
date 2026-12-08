/* Solve every past exam question with the calculator. The ones it gets right keep the method it used
   (worked situation or tool) and the short worked answer; the rest keep the official answer only. They are copied into the
   HTML (between the SIMILAR markers), so a pasted question can show "This question looks like:"
   with past exam questions solved the same way. Run again after changing the solvers:
   node tools/embed_similar.js */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const HTML = path.join(ROOT, "universal-physics-calculator.html");
const { load } = require(path.join(ROOT, "tests", "load"));
const { predict } = require(path.join(ROOT, "tests", "predict"));
const app = load();
const exams = require(path.join(ROOT, "data", "exams.json"));
const dec25 = require(path.join(ROOT, "tests", "dec2025.js"));
exams.filter(e => e.id === "2025-12").forEach(e => e.questions.forEach(q => { if(dec25[q.n] && !q.key){ q.key = dec25[q.n]; q.type = q.type || "single"; } }));

const out = [];
for(const ex of exams){
  if(/-da$/.test(ex.id)) continue; /* the Danish copies repeat the English exams */
  let prev = "";
  for(const q of ex.questions){
    const text = (q.cont && prev ? prev + "\n" : "") + q.text;
    if(!q.cont) prev = app.splitOptions(app.cleanPaste(q.text)).stem;
    if(q.lang || !q.key) continue;
    let p; try { p = predict(app, text, q.type); } catch(e){ continue; }
    const sp = app.splitOptions(app.canonText(app.cleanPaste(text)));
    const right = p.pick && p.pick.length === q.key.length && p.pick.every(l => q.key.includes(l));
    if(!right){
      /* not solved by the app: kept with the official answer and the tool it points to, but no worked answer */
      if(!sp.opts.length) continue;
      const hits = app.rankText(sp.stem, app.extractQty(sp.stem));
      out.push({ e: ex.id, x: ex.title, n: q.n, k: q.key, via: null, top: hits[0] ? hits[0].t.id : null, w: 0, f: q.figure ? 1 : 0,
        s: sp.stem.slice(0, 600), o: sp.opts.filter(o => q.key.includes(o.label)).map(o => o.label + ") " + o.text).join("; ").slice(0, 200), h: "" });
      continue;
    }
    let how = p.how || "", via = p.rid ? "r:" + p.rid : "t:" + p.tool;
    if(!p.rid && p.best && p.best.t){
      const t = app.TOOL[p.best.t.id] || p.best.t, v = t.vmap && t.vmap[p.best.k];
      how = t.name.replace(/\s*\(.*$/, "") + (v ? ": " + v.d + " = " + app.fmtSI(t, p.best.k, p.best.v) : "") + (t.hint ? " · " + t.hint : "");
    }
    out.push({ e: ex.id, x: ex.title, n: q.n, k: q.key, via: via, top: p.top || null, w: 1,
      s: sp.stem.slice(0, 600), o: sp.opts.filter(o => q.key.includes(o.label)).map(o => o.label + ") " + o.text).join("; ").slice(0, 200), h: how });
  }
}
const data = JSON.stringify(out).replace(/<\//g, "<\\/");
let s = fs.readFileSync(HTML, "utf8");
const a = "<script type=\"application/json\" id=\"similarData\">", b = "</script><!--/SIMILAR-->";
if(s.includes(a)){ const i = s.indexOf(a) + a.length, j = s.indexOf(b, i); s = s.slice(0, i) + data + s.slice(j); }
else { const m = "</script><!--/EXAMS-->"; if(!s.includes(m)) throw new Error("EXAMS marker not found"); s = s.replace(m, m + "\n" + a + data + b); }
fs.writeFileSync(HTML, s);
console.log("embedded", out.length, "exam questions (" + out.filter(x => x.w).length + " solved by the app),", Math.round(data.length / 1024), "KB");
