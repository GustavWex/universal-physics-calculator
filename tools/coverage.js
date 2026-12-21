/* Which curriculum formulas can the app's tools compute?
   tools/formulas.js lists the formulas of the course (the OpenStax "Key Equations" of the chapters in the syllabus
   and the key equations of the course notes), each as "y = expression" with the kind of every symbol.
   For each formula this draws random values for the inputs, puts them into every tool box of the same kind
   (every way of doing so), lets the tool's equations run, and checks whether some box of y's kind then holds y.
   A formula counts as covered when one tool and one placement reproduce y for three different draws.
   Usage: node tools/coverage.js [-v] [--missing] [--json out.json] [--ch=bk] [--app=other.html] */
"use strict";
const path = require("path"), fs = require("fs");
const args = process.argv.slice(2), V = args.includes("-v"), MISSING = args.includes("--missing");
const appArg = args.find(a => a.startsWith("--app="));
if(appArg) process.env.APP_FILE = appArg.slice(6);
const { load } = require("../tests/load");
const app = load();
const onlyArg = args.find(a => a.startsWith("--ch="));   /* --ch=bk: only the chapters whose name starts with "bk" */
const FORMULAS = require("./formulas.js").filter(f => !onlyArg || f.ch.startsWith(onlyArg.slice(5)));
const K = app.K;
const CONST = { K_g: K.g, K_G: K.G, K_k: 1 / (4 * Math.PI * K.eps0), K_eps0: K.eps0, K_mu0: K.mu0, K_R: K.R, K_kB: K.kB,
  K_NA: K.NA, K_sig: K.sigma, K_e: K.e, K_c: K.c, K_me: K.me, K_mp: K.mp };
const FN = "var sin=Math.sin,cos=Math.cos,tan=Math.tan,sqrt=Math.sqrt,ln=Math.log,exp=Math.exp,abs=Math.abs,pi=Math.PI,asin=Math.asin,acos=Math.acos,atan=Math.atan;";

/* random value for a kind: SI numbers of order 1 (angles in radians, ratios below 1) */
function draw(kind, rng, spec){
  if(spec && spec.length === 2) return spec[0] + (spec[1] - spec[0]) * rng();
  if(kind === "angle") return 0.2 + 1.0 * rng();
  if(kind === "ratio") return 0.1 + 0.8 * rng();
  if(kind === "T") return 250 + 300 * rng();
  return Math.pow(10, -0.3 + 1.0 * rng());
}
function rngOf(seed){ let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function compile(f){
  const [lhs, rhs] = f.eq.split("=").map(s => s.trim());
  const ins = Object.keys(f.v).filter(k => k !== lhs);
  const body = FN + "var " + Object.keys(CONST).map(k => k + "=" + CONST[k]).join(",") + ";return (" + rhs.replace(/\^/g, "**") + ");";
  return { y: lhs, ins, fn: new Function(...ins, body) };
}

/* every injective placement of the inputs into tool boxes of the same kind (at most `cap`) */
/* same units: a ratio and a count, an emf and a voltage, a temperature and a difference all fit the same boxes */
function sameDim(a, b){ if(a === b) return true; const A = app.KDIM[a], B = app.KDIM[b]; if(!A || !B) return false; return A.every((x, i) => Math.abs(x - B[i]) < 1e-9) && !((a === "angle") !== (b === "angle")); }
function placements(ins, kinds, t, cap){
  const free = t.vars.filter(v => v.c === undefined);
  const out = [], cur = {}, used = {};
  (function rec(i){
    if(out.length >= cap) return;
    if(i === ins.length){ out.push(Object.assign({}, cur)); return; }
    for(const v of free){
      if(used[v.k] || !sameDim(v.kind, kinds[ins[i]])) continue;
      used[v.k] = 1; cur[ins[i]] = v.k; rec(i + 1); delete cur[ins[i]]; used[v.k] = 0;
    }
  })(0);
  return out;
}
/* every combination of the tool's dropdowns (shape of the body, process …), at most 64 */
function pickCombos(t){
  let out = [[]];
  t.picks.forEach(p => { const n = []; out.forEach(c => p.opts.forEach((o, j) => n.push(c.concat([j])))); out = n.slice(0, 64); });
  return out;
}
function baseKnown(t, combo){
  const known = {};
  t.vars.forEach(v => { const c = typeof v.c === "string" ? K[v.c] : (v.c !== undefined ? v.c : v.def); if(c !== undefined) known[v.k] = c; });
  t.picks.forEach((p, i) => { const o = p.opts[combo[i] || 0], set = (o && o[1]) || {}; for(const k in set){ if(set[k] === null) delete known[k]; else known[k] = set[k]; } });
  return known;
}
function runTool(t, place, vals, combo){
  const known = baseKnown(t, combo);
  for(const s in place) known[place[s]] = vals[s];
  let res; try { res = app.propagate(t, known); } catch(e){ return null; }
  const all = Object.assign({}, known); res.steps.forEach(st => { all[st.n] = st.pick; st.roots.forEach((r, i) => { all[st.n + "#" + i] = r; }); });
  return all;
}
function near(a, b){ return isFinite(a) && isFinite(b) && Math.abs(Math.abs(a) - Math.abs(b)) <= 1e-6 * Math.max(Math.abs(b), 1e-300); }

function covers(f, c){
  const kinds = {}; for(const k in f.v) kinds[k] = String(f.v[k]).split(":")[0];
  const yk = kinds[c.y];
  const draws = [];
  for(let d = 0; d < 6 && draws.length < 3; d++){
    const rng = rngOf(1234 + 977 * d + f.eq.length), vals = {};
    c.ins.forEach(s => { vals[s] = draw(kinds[s], rng, f.r && f.r[s]); });
    const y = c.fn(...c.ins.map(s => vals[s]));
    if(isFinite(y) && y !== 0) draws.push({ vals, y });
  }
  if(draws.length < 3) return { bad: "no finite value" };
  for(const t of app.TOOLS){
    if(t.custom || !t.vars.some(v => sameDim(v.kind, yk))) continue;
    for(const combo of pickCombos(t)) for(const place of placements(c.ins, kinds, t, 400)){
      let ok = true, box = null;
      for(const d of draws){
        const all = runTool(t, place, d.vals, combo); if(!all){ ok = false; break; }
        const hits = Object.keys(all).filter(k => { const n = k.split("#")[0]; return t.vmap[n] && sameDim(t.vmap[n].kind, yk) && !Object.values(place).includes(n) && near(all[k], d.y); });
        if(!hits.length){ ok = false; break; }
        box = box || hits[0].split("#")[0];
      }
      if(ok) return { tool: t.id, box, place, pick: combo.join(",") };
    }
  }
  return null;
}

const rows = [];
for(const f of FORMULAS){
  let c; try { c = compile(f); } catch(e){ rows.push({ f, err: String(e.message) }); continue; }
  rows.push({ f, r: covers(f, c) });
}
const byCh = {};
rows.forEach(x => { const ch = x.f.ch; byCh[ch] = byCh[ch] || [0, 0]; byCh[ch][x.r && x.r.tool ? 0 : 1]++; });
if(V || MISSING) rows.forEach(x => {
  if(MISSING && x.r && x.r.tool) return;
  console.log((x.r && x.r.tool ? "  ok  " : x.err ? "  ERR " : "  --  ") + (x.f.ch + "").padEnd(14) + x.f.eq.padEnd(44) + (x.r && x.r.tool ? x.r.tool + "." + x.r.box : x.err || (x.r && x.r.bad) || "") + "  " + (x.f.name || ""));
});
Object.keys(byCh).forEach(ch => console.log(ch.padEnd(16), "covered", byCh[ch][0], "missing", byCh[ch][1]));
const tot = rows.filter(x => x.r && x.r.tool).length;
console.log(`Curriculum formulas: ${tot} of ${rows.length} computed by some tool.`);
const jo = args.indexOf("--json"); if(jo > -1) fs.writeFileSync(args[jo + 1], JSON.stringify(rows.map(x => ({ eq: x.f.eq, ch: x.f.ch, name: x.f.name, tool: x.r && x.r.tool || null })), null, 1));
