/* Does the search find the right tool, and do the values it reads solve the question?
   For every numerical question it checks, in the order a student would meet them:
     answered    the app picks the key by itself;
     read        the top tool, with the values the app filled in, already shows the key in one of its boxes;
     ranked      a lower tool in the list (rank 2-5) does that;
     move        a tool in the top 5 gives the key once some values are put in other boxes, or a stray
                 number is left out (the moves are listed);
     none        no tool in the top 5 gives the key from the numbers in the text.
   Formula and statement questions are reported as answered or not only.
   Usage: node tests/toolreport.js [-v] [--app=other.html] <question file.js | exam_style set name> ...
   A question file exports rows [kind, type, text, keyLetters, why]; a set name is one of exam_style.js's (e.g. M19). */
"use strict";
const path = require("path");
const { load } = require("./load");
const { predict } = require("./predict");
const appArg = process.argv.find(a => /^--app=/.test(a));
const app = load(appArg ? path.resolve(appArg.slice(6)) : undefined);

function sameKey(p, key){ return p.pick && p.pick.slice().sort().join() === key.slice().sort().join(); }
function keyValue(sp, key){
  if(key.length !== 1) return null;
  const o = sp.opts.filter(x => x.label === key[0])[0];
  if(!o || !o.q || !isFinite(o.q.v)) return null;
  const p = o.q.p || o.q.p2;
  return { v:o.q.v, si:p ? o.q.v * p.f + (p.off || 0) : null, d:p ? p.d : null, u:o.q.u };
}
/* the boxes (if any) whose value equals the key */
function boxesWith(t, vals, kv, given){
  const out = [];
  t.vars.forEach(v => {
    if(given[v.k]) return;
    const x = vals[v.k]; if(x === undefined || !isFinite(x)) return;
    let want;
    if(kv.d){ if(!app.dimEq(kv.d, app.KDIM[v.kind] || [])) return; want = kv.si; }
    else want = kv.v * (app.toSI(1, v.u, v.kind) || 1);
    if(Math.abs(Math.abs(x) - Math.abs(want)) <= 0.015 * Math.abs(want) + 1e-30) out.push(v);
  });
  return out;
}
function solveWith(t, af){
  let res; try { res = app.propagate(t, app.knownFromFill(t, af)); } catch(e){ return null; }
  return res;
}
/* every way to put the text's numbers in this tool's boxes (a number may also be left out) */
function tryMoves(t, af, qty, kv){
  const free = t.vars.filter(v => v.c === undefined);
  const cands = qty.map(q => free.filter(v => q.u && app.qtyFits(q, v)));
  const orig = {}; for(const k in af.fills){ const f = af.fills[k]; if(f && f.q) orig[k] = f.q; }
  let best = null, evals = 0;
  const assign = {}, used = {};
  (function dfs(i){
    if(evals > 6000) return;
    if(i === qty.length){
      evals++;
      const fills = {};
      for(const k in af.fills){ const f = af.fills[k]; if(f && !f.q) fills[k] = f; }   /* phrase fills ("from rest") stay */
      for(const k in assign) fills[k] = { q:assign[k], si:app.siOf(assign[k], t.vmap[k]) };
      const res = solveWith(t, { fills:fills, picks:af.picks, ask:af.ask });
      if(!res) return;
      const hit = boxesWith(t, res.vals, kv, res.given);
      if(!hit.length) return;
      let changes = 0; const moves = [];
      for(const k in assign) if(orig[k] !== assign[k]){ changes++; moves.push(assign[k].v + " " + assign[k].u + " → " + (t.vmap[k].name || k)); }
      for(const k in orig) if(assign[k] !== orig[k] && !Object.keys(assign).some(j => assign[j] === orig[k])){ changes++; moves.push("leave out " + orig[k].v + " " + orig[k].u); }
      if(!best || changes < best.changes) best = { changes, moves, box:hit[0] };
      return;
    }
    dfs(i + 1);
    for(const v of cands[i]){ if(used[v.k]) continue; used[v.k] = 1; assign[v.k] = qty[i]; dfs(i + 1); delete assign[v.k]; delete used[v.k]; }
  })(0);
  return best;
}

function report(rows, name, verbose){
  const n = { all:0, answered:0, read:0, ranked:0, move:0, none:0, other:0, wrong:0 }, lines = [];
  rows.forEach((r, i) => {
    const kind = r[0], type = r[1], text = r[2], key = r[3];
    if(key[0] === "fig") return;
    n.all++;
    const p = predict(app, text, type);
    const right = sameKey(p, key);
    if(p.pick && !right) n.wrong++;
    const sp = app.splitOptions(app.canonText(app.cleanPaste(text)));
    const kv = kind === "num" ? keyValue(sp, key) : null;
    let cat, note = "";
    if(!kv){ cat = right ? "answered" : "other"; note = right ? "" : (p.pick ? "WRONG " + p.pick.join("") : (p.why || "")); }
    else {
      const qty = app.extractQty(sp.stem), hits = app.rankText(sp.stem, qty).slice(0, 5);
      let found = null;
      hits.forEach((h, k) => {
        if(found && found.cat !== "move") return;
        const t = h.t; if(t.custom || !t.vars) return;
        const af = app.autoFill(t, qty, sp.stem), res = solveWith(t, af);
        const hit = res ? boxesWith(t, res.vals, kv, res.given) : [];
        if(hit.length){ found = { cat:k === 0 ? "read" : "ranked", t, k, box:hit[0] }; return; }
        if(!found){ const mv = tryMoves(t, af, qty, kv); if(mv) found = { cat:"move", t, k, box:mv.box, moves:mv.moves }; }
      });
      if(right) cat = "answered";
      else if(found) cat = found.cat;
      else cat = "none";
      if(found) note = "tool " + found.t.id + " (" + found.t.name + ", rank " + (found.k + 1) + "), box \"" + found.box.name + "\"" + (found.moves ? "; " + found.moves.join(", ") : "");
      else if(!right) note = "top tools " + hits.map(h => h.t.id).join(", ") + " cannot give it";
      if(!right && p.pick) note = "WRONG " + p.pick.join("") + "; " + note;
    }
    n[cat]++;
    if(verbose || cat !== "answered") lines.push("  Q" + String(i + 1).padEnd(3) + kind.padEnd(5) + cat.padEnd(9) + note);
  });
  console.log(name + ": " + n.all + " questions. Answered right " + n.answered + " (wrong " + n.wrong + "). Not answered, numerical: right tool on top with the values read " + n.read +
    ", right tool lower in the list " + n.ranked + ", right tool after moving values " + n.move + ", no tool in the top 5 " + n.none + ". Formula/statement not answered: " + n.other + ".");
  lines.forEach(l => console.log(l));
  return n;
}

if(require.main === module){
  const v = process.argv.includes("-v"), args = process.argv.slice(2).filter(a => a !== "-v" && !/^--app=/.test(a));
  const ES = require("./exam_style");
  for(const a of args){
    const rows = ES[a] || require(path.resolve(a));
    report(rows, ES[a] ? a : path.basename(a), v);
  }
}
module.exports = { report };
