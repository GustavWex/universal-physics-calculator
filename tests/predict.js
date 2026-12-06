/* What the calculator would pick for a pasted question: clean the text, split off the
   options, rank the tools, score each option. Shared by run.js and generated.js. */
"use strict";
function predict(app, text, type){
  const clean = app.cleanPaste ? app.cleanPaste(text) : text;
  const sp = app.splitOptions(clean);
  if(!sp.opts.length) return { why: "no options found" };
  const qty = app.extractQty(sp.stem), hits = app.rankText(sp.stem, qty).slice(0, 7);
  if(!hits.length) return { why: "no tool" };
  const sc = app.scoreOptions(sp.opts, hits, qty, sp.stem).filter(r => r.conf !== null);
  if(!sc.length) return { why: "options are not numbers", tool: hits[0].t.id };
  const mx = Math.max(...sc.map(r => r.conf));
  if(mx < 0.3) return { why: "no option matched (best " + Math.round(100 * mx) + " %)", tool: hits[0].t.id, tools: hits.slice(0, 3).map(h => h.t.id) };
  let pick = sc.filter(r => r.conf >= 0.3 && r.conf >= 0.6 * mx).map(r => r.o.label);
  if(type === "single"){
    const tops = sc.filter(r => Math.abs(r.conf - mx) < 1e-6);
    /* the same number in two options (only "up" or "down" differs): a coin flip, not an answer */
    if(tops.length > 1) return { why: "tie between " + tops.map(r => r.o.label).join(", ") + " (needs the figure or the text)", tool: hits[0].t.id };
    pick = tops.slice(0, 1).map(r => r.o.label);
  }
  return { pick, tool: hits[0].t.id, conf: mx };
}
module.exports = { predict };
