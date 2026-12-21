/* What the calculator would pick for a pasted question: clean the text, split off the
   options, try the worked situations, formula options and statement rules first, then
   rank the tools and score each option. Shared by run.js and generated.js. */
"use strict";
function pickFrom(sc, type, app, all){
  const mx = Math.max(...sc.map(r => r.conf));
  if(mx < 0.3) return null;
  if(type === "single"){
    const tops = sc.filter(r => Math.abs(r.conf - mx) < 1e-6);
    if(tops.length > 1) return { tie: tops.map(r => r.o.label) };
    return { pick: [tops[0].o.label], conf: mx };
  }
  const gp = app && app.groupPick ? app.groupPick(sc, all) : undefined;
  if(gp !== undefined) return gp ? { pick: gp, conf: mx } : null;
  return { pick: sc.filter(r => r.conf >= 0.3 && r.conf >= 0.75 * mx).map(r => r.o.label), conf: mx };
}
function predict(app, text, type){
  const clean0 = app.cleanPaste ? app.cleanPaste(text) : text, clean = app.canonText ? app.canonText(clean0) : clean0;
  const sp = app.splitOptions(clean);
  const fig = app.needsFigure ? app.needsFigure(sp.stem, sp.opts) : null;
  const figWhy = fig ? "needs the " + fig.kind + ": " + fig.why : null;
  if(!sp.opts.length) return { why: figWhy || "no options found", figure: !!fig };
  const qty = app.extractQty(sp.stem), hits = app.rankText(sp.stem, qty).slice(0, 7);
  let miss = [];
  if(app.solveExtra){
    let ex = null; try { ex = app.solveExtra(sp.stem, sp.opts, qty, hits); } catch(e){ ex = null; }
    miss = (app.EX_MISS || []).slice();
    if(ex){
      const p = type !== "single" && app.unreadOpts && app.unreadOpts(ex.grades) ? null : pickFrom(ex.grades.filter(g => g.conf !== null), type, app, sp.opts);
      if(p && p.pick) return { pick: p.pick, tool: "extra:" + ex.method, conf: p.conf, rid: ex.id, how: ex.how, top: hits[0] ? hits[0].t.id : null };
    }
    if(type !== "single" && !fig && app.sentListGrades){
      let sl = null; try { sl = app.sentListGrades(sp.stem, sp.opts, ex); } catch(e){ sl = null; }
      const ps = sl ? pickFrom(sl.grades.filter(g => g.conf !== null), type, app, sp.opts) : null;
      if(ps && ps.pick) return { pick: ps.pick, tool: "extra:rule", conf: ps.conf, rid: "sentAsk", how: sl.how, top: hits[0] ? hits[0].t.id : null };
    }
  }
  if(!hits.length) return { why: figWhy || "no tool", figure: !!fig };
  if(type !== "single" && app.plainStatements && app.plainStatements(sp.opts)) return { why: figWhy || "statements without numbers", tool: hits[0].t.id, figure: !!fig };
  if(type !== "single" && app.claimStatements && app.claimStatements(sp.opts)) return { why: figWhy || "statements with relations but no values", tool: hits[0].t.id, figure: !!fig };
  if(type !== "single" && app.condStatements && app.condStatements(sp.opts)) return { why: figWhy || "statements about a changed set-up", tool: hits[0].t.id, figure: !!fig };
  /* a worked set-up recognised the question but matched no option: the plain tool match is not trusted */
  if(miss.length) return { why: figWhy || (app.exMissWhy ? app.exMissWhy(miss) : "worked set-up matched no option"), tool: hits[0].t.id, figure: !!fig, miss: true };
  /* a graph against time described in words that no worked set-up read: no plain tool match */
  const tblock = app.toolBlock ? app.toolBlock(sp.stem) : app.graphUnread && app.graphUnread(sp.stem) ? app.GRAPH_UNREAD : null;
  if(tblock) return { why: figWhy || tblock, tool: hits[0].t.id, figure: !!fig };
  const sc = app.scoreOptions(sp.opts, hits, qty, sp.stem).filter(r => r.conf !== null);
  /* the Home page: past the figure check only a set-up sketch (not hard, not a graph) lets a plain tool match answer;
     otherwise only the strict "every value is in the text" pass (figTextEnough) does */
  if(fig && process.env.FIG_STRICT && !(fig.kind === "figure" && !fig.hard && !fig.graph)){
    let fe = null; try { fe = app.figTextEnough ? app.figTextEnough(sp, qty, hits, miss) : null; } catch(e){ fe = null; }
    if(fe && fe.pick) return { pick: fe.pick, tool: hits[0].t.id, conf: fe.conf, top: hits[0].t.id };
    return { why: figWhy, tool: hits[0].t.id, figure: true };
  }
  if(!sc.length) return { why: figWhy || "options are not numbers", tool: hits[0].t.id, figure: !!fig };
  const p = pickFrom(sc, type, app, sp.opts);
  if(!p){
    /* two tools chained (the app's fallback when no single tool matches an option) */
    if(app.chainSolve && !fig){ let ch = null; try { ch = app.chainSolve(sp.stem, sp.opts, qty, hits); } catch(e){ ch = null; }
      const pc = ch ? pickFrom(ch.grades.filter(g => g.conf !== null), type, app, sp.opts) : null;
      if(pc && pc.pick) return { pick: pc.pick, tool: "chain", conf: pc.conf, how: ch.how, top: hits[0].t.id }; }
    return { why: figWhy || "no option matched (best " + Math.round(100 * Math.max(...sc.map(r => r.conf))) + " %)", tool: hits[0].t.id, figure: !!fig };
  }
  /* the same number in two options (only "up" or "down" differs): a coin flip, not an answer */
  if(p.tie) return { why: "tie between " + p.tie.join(", ") + " (needs the figure or the text)", tool: hits[0].t.id, figure: !!fig };
  const won = sc.filter(r => p.pick.indexOf(r.o.label) > -1)[0];
  return { pick: p.pick, tool: hits[0].t.id, conf: p.conf, top: hits[0].t.id, best: won && won.best ? won.best.c : null };
}
module.exports = { predict };
