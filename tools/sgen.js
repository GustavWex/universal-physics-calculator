/* Scaling statements generated from the curriculum formulas, run through the app's own answer path (no AI).
   For a formula y = f(x1, x2 …) it changes one input by a factor (doubled, halved, tripled, ×4) with the others kept
   the same, and works out the true factor of y from the formula itself with two sets of random numbers (only clean
   power laws are used: the factor must not depend on the starting values). Two question forms:
     single:   the set-up, "The x is doubled while the a and the b are kept the same. What happens to the y?",
               options "The y doubles." / "… is halved." / "… increases by a factor 4." … (one is right);
     multiple: "Which of the following statements are correct?", options "If the x is doubled, the y …" for several
               inputs and claims, some true and some false.
   Runs on 4 processes (tools/par.js); -j 1 for one.
   Usage: node tools/sgen.js [-j N] [-v] [--ch kin,force] [--form single|multiple] [--lang en|da] [--only missing|wrong]
          [--save file.json] [--app=other.html] */
"use strict";
const fs = require("fs");
const args = process.argv.slice(2), V = args.includes("-v");
const arg = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const appArg = args.find(a => a.startsWith("--app=")); if(appArg) process.env.APP_FILE = appArg.slice(6);
const { load } = require("../tests/load");
const app = load(), K = app.K;
const FORMULAS = require("./formulas.js");
const TEXT = require("./formulas_text.js");
const { words } = require("./qwords.js");
const CHS = arg("--ch", "") ? arg("--ch").split(",") : null, FORM = arg("--form", ""), LANG = arg("--lang", "");
const CONST = { K_g: K.g, K_G: K.G, K_k: 1 / (4 * Math.PI * K.eps0), K_eps0: K.eps0, K_mu0: K.mu0, K_R: K.R, K_kB: K.kB,
  K_NA: K.NA, K_sig: K.sigma, K_e: K.e, K_c: K.c, K_me: K.me, K_mp: K.mp };
const FN = "var sin=Math.sin,cos=Math.cos,tan=Math.tan,sqrt=Math.sqrt,ln=Math.log,exp=Math.exp,abs=Math.abs,pi=Math.PI,asin=Math.asin,acos=Math.acos,atan=Math.atan;";
function rngOf(seed){ let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function compile(f){
  const [lhs, rhs] = f.eq.split("=").map(s => s.trim());
  const ins = Object.keys(f.v).filter(k => k !== lhs);
  const body = FN + "var " + Object.keys(CONST).map(k => k + "=" + CONST[k]).join(",") + ";return (" + rhs.replace(/\^/g, "**") + ");";
  return { y: lhs, ins, fn: new Function(...ins, body) };
}
function draw(kind, rng, spec){
  if(spec && spec.length === 2) return spec[0] + (spec[1] - spec[0]) * rng();
  if(kind === "ratio") return 0.1 + 0.8 * rng();
  if(kind === "T") return 250 + 300 * rng();
  return Math.pow(10, -0.3 + 1.0 * rng());
}

/* ---- factors in words ---- */
const S2 = Math.SQRT2, S3 = Math.sqrt(3);
/* [factor, english claims, danish claims] */
const FWORDS = [
  [1, ["is unchanged", "does not change", "stays the same"], ["er uændret", "ændres ikke"]],
  [2, ["doubles", "is doubled", "becomes twice as large"], ["fordobles", "bliver dobbelt så stor"]],
  [0.5, ["is halved", "becomes half as large"], ["halveres", "bliver halvt så stor"]],
  [3, ["triples", "becomes three times as large"], ["tredobles"]],
  [1 / 3, ["decreases by a factor 3"], ["falder med en faktor 3"]],
  [4, ["becomes four times as large", "quadruples", "increases by a factor 4"], ["firedobles", "vokser med en faktor 4"]],
  [0.25, ["decreases by a factor 4", "becomes a quarter as large"], ["falder med en faktor 4"]],
  [8, ["increases by a factor 8"], ["vokser med en faktor 8"]], [1 / 8, ["decreases by a factor 8"], ["falder med en faktor 8"]],
  [9, ["increases by a factor 9"], ["vokser med en faktor 9"]], [1 / 9, ["decreases by a factor 9"], ["falder med en faktor 9"]],
  [16, ["increases by a factor 16"], ["vokser med en faktor 16"]], [1 / 16, ["decreases by a factor 16"], ["falder med en faktor 16"]],
  [S2, ["increases by a factor √2"], ["vokser med en faktor √2"]], [1 / S2, ["decreases by a factor √2"], ["falder med en faktor √2"]],
  [S3, ["increases by a factor √3"], ["vokser med en faktor √3"]], [1 / S3, ["decreases by a factor √3"], ["falder med en faktor √3"]]
];
const fwOf = f => FWORDS.find(w => Math.abs(w[0] - f) <= 1e-6 * f);
const CHANGE = { en: { 2: "is doubled", 0.5: "is halved", 3: "is tripled", 4: "is made four times as large" },
  da: { 2: "fordobles", 0.5: "halveres", 3: "tredobles", 4: "firedobles" } };
const pick = (a, rng) => a[Math.floor(rng() * a.length)];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* the true factor of y when input x changes by fx, the others kept: the same for two sets of numbers, else null */
function trueFactor(c, f, x, fx, rng){
  let out = null;
  for(let n = 0; n < 2; n++){
    const vals = c.ins.map(k => draw(f.v[k], rng, f.r && f.r[k]));
    const y0 = c.fn(...vals), i = c.ins.indexOf(x), v2 = vals.slice(); v2[i] *= fx;
    const y1 = c.fn(...v2); if(!isFinite(y0) || !isFinite(y1) || y0 === 0) return null;
    const r = y1 / y0; if(r <= 0) return null;
    if(out === null) out = r; else if(Math.abs(out - r) > 1e-7 * Math.abs(r)) return null;
  }
  return out;
}

const LET = "ABCDEFGH";
function the(w, lang){ return lang === "da" ? w : "the " + w; }
/* single: one change, what happens to y */
function makeSingle(f, c, x, fx, F, rng, lang){
  const W = k => words(k, f.v[k], lang, f), yw = W(c.y), xw = W(x);
  const others = c.ins.filter(k => k !== x && f.v[k] !== "angle");
  const say = TEXT[f.eq] ? TEXT[f.eq].say[lang === "da" ? 1 : 0] + " " : "";
  let held = "";
  /* without a set-up sentence the question is only defined when it says what stays the same */
  if(others.length && (!say || rng() < 0.7)){
    const ow = others.map(k => the(W(k), lang));
    const list = ow.length === 1 ? ow[0] : ow.slice(0, -1).join(", ") + (lang === "da" ? " og " : " and ") + ow[ow.length - 1];
    held = lang === "da" ? ", mens " + list + " holdes uændret" : " while " + list + (ow.length === 1 ? " is" : " are") + " kept the same";
  }
  const stem = lang === "da" ? say + cap(xw) + " " + CHANGE.da[fx] + held + ". Hvad sker der med " + yw + "?"
    : say + "The " + xw + " " + CHANGE.en[fx] + held + ". What happens to the " + yw + "?";
  /* options: the true factor and typical mistakes (the inverse, squared, square root, unchanged, the input's own factor) */
  const cand = [F, 1 / F, F * F, Math.sqrt(F), 1, fx, 1 / fx, fx * fx, 1 / (fx * fx), Math.sqrt(fx), 1 / Math.sqrt(fx)];
  const seen = [], opts = [];
  cand.forEach(v => { const w = fwOf(v); if(w && !seen.some(s => Math.abs(s - w[0]) < 1e-9)){ seen.push(w[0]); opts.push(w); } });
  if(opts.length < 4 || !fwOf(F)) return null;
  const use = opts.slice(0, Math.min(opts.length, 4 + Math.floor(rng() * 2)));
  for(let i = use.length - 1; i > 0; i--){ const j = Math.floor(rng() * (i + 1)); [use[i], use[j]] = [use[j], use[i]]; }
  const lines = use.map((w, i) => LET[i] + ") " + (lang === "da" ? cap(yw) : "The " + yw) + " " + pick(w[lang === "da" ? 2 : 1], rng) + ".");
  const key = [LET[use.findIndex(w => Math.abs(w[0] - F) <= 1e-6 * F)]];
  return { text: stem + "\n" + lines.join("\n"), key, type: "single" };
}
/* multiple: "If the x is doubled, the y …" for several inputs, some true and some false */
function makeMultiple(f, c, rng, lang){
  const W = k => words(k, f.v[k], lang, f), yw = W(c.y);
  const say = TEXT[f.eq] ? TEXT[f.eq].say[lang === "da" ? 1 : 0] + " " : "";
  const items = [];
  c.ins.filter(k => f.v[k] !== "angle").forEach(x => [2, 0.5, 3, 4].forEach(fx => { const F = trueFactor(c, f, x, fx, rng); if(F && fwOf(F)) items.push({ x, fx, F }); }));
  if(items.length < 2) return null;
  const n = Math.min(items.length, 3 + Math.floor(rng() * 2)), lines = [], key = [], usedX = {};
  for(let i = 0; i < 12 && lines.length < n; i++){
    const it = items[Math.floor(rng() * items.length)]; if(usedX[it.x + it.fx]) continue; usedX[it.x + it.fx] = 1;
    const truth = rng() < 0.5;
    let claim = it.F;
    if(!truth){ const wrong = [1 / it.F, it.F * it.F, Math.sqrt(it.F), 1, it.fx, 1 / it.fx].filter(v => fwOf(v) && Math.abs(v - it.F) > 1e-6 * it.F); if(!wrong.length) continue; claim = pick(wrong, rng); }
    const w = fwOf(claim);
    const L = LET[lines.length];
    /* Danish puts the verb first after an if-clause: "Hvis massen fordobles, fordobles perioden" */
    const daInv = c0 => { const m = /^(\S+)\s*(.*)$/.exec(c0); return m[1] + " " + yw + (m[2] ? " " + m[2] : ""); };
    lines.push(L + ") " + (lang === "da" ? "Hvis " + W(it.x) + " " + CHANGE.da[it.fx] + ", " + daInv(pick(w[2], rng)) + "."
      : "If the " + W(it.x) + " " + CHANGE.en[it.fx] + ", the " + yw + " " + pick(w[1], rng) + "."));
    if(Math.abs(claim - it.F) <= 1e-6 * it.F) key.push(L);
  }
  if(lines.length < 3 || !key.length) return null;
  const stem = say + (lang === "da" ? "I hvert udsagn ændres kun den nævnte størrelse. Hvilke af følgende udsagn er korrekte?"
    : "In each statement only the quantity named is changed. Which of the following statements are correct?");
  return { text: stem + "\n" + lines.join("\n"), key, type: "multiple" };
}

const rows = [], by = {}, P = require("./par")(__filename); let qi = 0;
const add = (k, st) => { by[k] = by[k] || { right: 0, wrong: 0, none: 0 }; by[k][st]++; };
FORMULAS.forEach((f, fi) => {
  if(CHS && !CHS.includes(f.ch)) return;
  let c; try { c = compile(f); } catch(e){ return; }
  const rng = rngOf(7919 * (fi + 1));
  const langs = LANG ? [LANG] : ["en", "da"];
  const qs = [];
  langs.forEach(lang => {
    if(!FORM || FORM === "single"){
      /* one single-answer question per formula and language: the first input with a clean factor */
      const xs = c.ins.filter(k => f.v[k] !== "angle"); for(let i = xs.length - 1; i > 0; i--){ const j = Math.floor(rng() * (i + 1)); [xs[i], xs[j]] = [xs[j], xs[i]]; }
      for(const x of xs){ const fx = pick([2, 0.5, 3, 4], rng), F = trueFactor(c, f, x, fx, rng); if(!F) continue; const q = makeSingle(f, c, x, fx, F, rng, lang); if(q){ qs.push(Object.assign(q, { lang })); break; } }
    }
    if(!FORM || FORM === "multiple"){ const q = makeMultiple(f, c, rng, lang); if(q) qs.push(Object.assign(q, { lang })); }
  });
  qs.forEach(q => {
    const i = qi++; if(!P.take(i)) return;
    let r = null; try { r = app.answerOf(q.text, q.type); } catch(e){ r = { why: "error " + e.message }; }
    const got = r && r.pick ? r.pick.slice().sort().join("") : "", key = q.key.slice().sort().join("");
    const st = !got ? "none" : got === key ? "right" : "wrong";
    rows.push({ i, ch: f.ch, name: f.name, eq: f.eq, type: q.type, lang: q.lang, text: q.text, key, got, st, how: r && (r.how || r.why || r.kind) || "" });
  });
});
function finish(rows){
  rows.forEach(r => { add(r.ch, r.st); add(r.type + " " + r.lang, r.st); });
  const only = arg("--only", "");
  if(V || only) rows.filter(r => !only || (only === "missing" ? r.st === "none" : r.st === "wrong")).forEach(r =>
    console.log("\n[" + r.ch + "] " + r.eq + " | " + r.type + " " + r.lang + " | " + r.st + " got " + (r.got || "-") + " key " + r.key + " | " + String(r.how).slice(0, 80) + "\n  " + r.text.replace(/\n/g, " | ")));
  console.log("\nBy chapter and form:");
  Object.keys(by).forEach(k => console.log("  " + k.padEnd(16) + " right " + by[k].right + " wrong " + by[k].wrong + " none " + by[k].none));
  const R = rows.filter(r => r.st === "right").length, Wr = rows.filter(r => r.st === "wrong").length;
  console.log("Generated scaling questions: " + R + " right, " + Wr + " wrong, " + (rows.length - R - Wr) + " not answered (of " + rows.length + ").");
  const sv = arg("--save", ""); if(sv) fs.writeFileSync(sv, JSON.stringify(rows, null, 1));
}
if(P.worker) P.send(rows); else P.gather(rows).then(finish);
