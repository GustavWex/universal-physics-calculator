/* A map of every real exam question: topic, set-up and form, weighted by how recent the exam is, next to how the app does
   on it (from text alone, and with the figure typed in). No AI: keyword rules on the English text.
   Topics and forms come from hand labels in tools/exam_map_labels.js (keyword rules only for a question without one).
   Usage: node tools/exam_map.js [--half 2] [--run run.txt] [--fig figreal.txt] [--list] [--md out.md]
     --half   half-life of an exam's weight in years (default 2: an exam 2 years old counts half)
     --run    output of `node tests/run.js -v` (run here if not given), --fig output of `node tests/figreal.js -v`
     --list   one line per question with its labels, to check the rules */
"use strict";
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const args = process.argv.slice(2), arg = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const HALF = +arg("--half", 2), NOW = 2026.97;
const exams = require("../data/exams.json").filter(e => !/-da$/.test(e.id));   /* the Danish copies are the same questions */
const DATE = { "2026-06": 2026.45, "2025-12": 2025.95, "2025-06": 2025.45, "2024-12": 2024.95, "2024-12-training": 2024.95,
  "2024-05": 2024.38, "2017-05": 2017.38, "2017-08": 2017.62 };
const weight = id => Math.pow(0.5, (NOW - (DATE[id] || 2020)) / HALF);

/* English half of a bilingual question: lines that look English */
const DA = /\b(og|er|en|et|der|som|med|til|af|på|hvad|hvilke|størrelse|farten|kraften|udsagn|korrekte|figuren|massen|vinkel|tiden|ved|ikke|kan|bliver|hvor)\b/gi;
const EN = /\b(the|is|are|of|and|what|which|with|to|in|on|at|from|force|speed|mass|statements|correct|figure|angle|time|it|its|by|be)\b/gi;
function english(t){
  const lines = t.split("\n"), keep = lines.filter(l => { const d = (l.match(DA) || []).length, e = (l.match(EN) || []).length; return e >= d; });
  return (keep.length ? keep : lines).join("\n");
}

/* topic: first rule that matches (the order puts the specific before the general) */
const TOPICS = [
  ["measurement & uncertainty", /uncertaint|standard deviation|significant figures|relative error|measured (data|values)|propagat|± ?\d|dimension of|unit of|SI unit|dimensionally/i],
  ["induction", /induc|emf|faraday|lenz|flux|generator|transformer|eddy|magnet (is )?(dropped|moved|falls)|loop[^.]*(enters|leaves|pulled|moves)|rod[^.]*rails/i],
  ["magnetic force & fields", /magnetic field|magnetic force|lorentz|tesla|\bmT\b|solenoid|cyclotron|mass spectrometer|current-carrying|wires?[^.]*current|B-field|compass/i],
  ["circuits", /resistor|resistance|circuit|battery|ohm|\bemf\b|ammeter|voltmeter|light bulbs?|kirchhoff|\bRC\b|internal resistance|current through/i],
  ["capacitors", /capacit|dielectric|plates?[^.]*(charged|separation)/i],
  ["electrostatics", /charge[sd]?\b|coulomb|electric field|electric potential|potential energy of (the )?charge|point charge|electron|proton|\bμC\b|\bnC\b|equipotential|gauss/i],
  ["heat engines & entropy", /engine|carnot|efficiency|entropy|refrigerator|heat pump|\bCOP\b|reservoir/i],
  ["gas processes & first law", /isotherm|adiabat|isobar|isochor|pV[- ]diagram|p-V|cycle|first law|internal energy|work done (by|on) the gas|piston|compress|expan(d|sion) of (the|a) gas|monatomic|diatomic|\bγ\b|Cv|Cp/i],
  ["ideal gas & kinetic theory", /ideal gas|\bmol\b|moles|rms speed|kinetic theory|avogadro|boltzmann|molar mass|gas (in|at|is)|pressure of the gas|helium|argon|nitrogen|oxygen/i],
  ["heat & calorimetry", /specific heat|latent heat|melt|freez|boil|evaporat|calorimet|thermal (expansion|conductivity|equilibrium)|conduct(ion|ivity)|radiat|stefan|ice|steam|heat (flows?|transfer|current)|°C|degrees? celsius|thermometer|insulat/i],
  ["fluids", /fluid|density|buoyan|archimedes|float|submerged|pressure at (a )?depth|bernoulli|pipe|flow rate|hydrostatic|viscos|water (column|depth)|barometer/i],
  ["gravitation & orbits", /orbit|satellite|planet|gravitational (force|constant|potential|field)|kepler|escape (speed|velocity)|moon|\bsun\b|universal gravitation|\bG ?=/i],
  ["oscillations & waves", /oscillat|simple harmonic|\bSHM\b|pendulum|spring[^.]*(period|frequency|amplitude)|amplitude|frequency|period of|wave|resonan|damp/i],
  ["rotation & angular momentum", /rotat|angular|torque|moment of inertia|rolling|rolls|flywheel|disc|disk|pulley[^.]*(mass|radius)|spin|turntable|rad\/s|rpm|skater|wheel|yo-?yo|lever|equilibrium of (the|a) (rod|beam|ladder)|beam|ladder|seesaw/i],
  ["momentum & collisions", /collision|collide|momentum|impulse|recoil|explo|bullet|sticks? together|elastic|ballistic|rocket/i],
  ["work, energy & power", /\bwork\b|kinetic energy|potential energy|energy (is )?conserv|power|spring|loop[- ]the[- ]loop|joule|\bkW\b|\bW\b|height/i],
  ["forces & Newton's laws", /force|friction|newton|incline|tension|normal force|pulley|weight|free-body|accelerat|block|rope|string|elevator|lift/i],
  ["kinematics", /velocity|speed|position|displacement|distance|projectile|thrown|throw|falls?|dropped|launch|graph|km\/h|m\/s|time/i]
];
function topic(t){ for(const [name, rx] of TOPICS) if(rx.test(t)) return name; return "other"; }

/* form of the question, from the options and the question line */
function form(q, t){
  const opts = (t.match(/^[A-L]\)\s*.*$/gm) || []).map(l => l.replace(/^[A-L]\)\s*/, "").trim()).filter(o => !/don'?t know|ved ikke/i.test(o));
  const ask = t.split(/\n[A-L]\)/)[0];
  if(q.figure && /graph|plot|curve|diagram (best|correct)|which (of the )?(figures|diagrams|graphs)|sketch/i.test(ask)) return "graph or diagram choice";
  if(q.figure && opts.length >= 4 && opts.every(o => o.length <= 3)) return "pick from figure (arrow, label)";
  const unit = /\d\s*(?:[a-zA-ZμΩ°%]|$)/, sym = /[a-zA-Zθωαμ]\s*[\/·*^√()]|√|\bsin\b|\bcos\b|\btan\b|[a-zA-Z][₀-₉]?\s*=\s*[a-zA-Z√(]/;
  const nNum = opts.filter(o => unit.test(o) && /\d/.test(o)).length, nSym = opts.filter(o => !/\d\s*[a-zA-Z]/.test(o) && sym.test(o) && o.length < 40).length;
  const nSent = opts.filter(o => o.split(/\s+/).length >= 5 && !/=/.test(o)).length;
  const nRel = opts.filter(o => /^[^.]{1,25}\s*[<>=]\s*[^.]{1,25}$/.test(o) && !/\d\s*[a-zA-Z]/.test(o)).length;
  if(nSent >= opts.length / 2) return q.type === "multiple" ? "statement list (several true)" : "statement (one true)";
  if(nNum >= opts.length / 2) return q.type === "multiple" ? "number, several parts" : "number";
  if(nRel >= opts.length / 2) return "sign or relation";
  if(nSym >= opts.length / 2) return "formula";
  if(opts.length && opts.every(o => o.split(/\s+/).length <= 4)) return "short word choice";
  return "other";
}

/* app results */
function runOut(file, script){ if(file && fs.existsSync(file)) return fs.readFileSync(file, "utf8");
  return execFileSync(process.execPath, [path.join(__dirname, "..", "tests", script), "-v"], { encoding: "utf8", maxBuffer: 1e8 }); }
const TITLE = {}; require("../data/exams.json").forEach(e => { TITLE[e.title] = e.id; });
const text = {}, fig = {};
let cur = null;
runOut(arg("--run"), "run.js").split("\n").forEach(l => {
  const h = /^(\S.*?)\s{2,}\d+ right/.exec(l); if(h){ cur = TITLE[h[1].trim()] || null; return; }
  const m = /^\s+Q(\d+)\s+(OK|part|-|WRONG|wrong)\b/.exec(l); if(m && cur) text[cur + " Q" + m[1]] = m[2] === "OK" ? "right" : m[2] === "part" ? "partly" : m[2] === "-" ? "none" : "wrong";
});
runOut(arg("--fig"), "figreal.js").split("\n").forEach(l => {
  const m = /^\s+(\S+) Q(\d+)\s+(OK|part|-|WRONG)\b/.exec(l); if(m) fig[m[1] + " Q" + m[2]] = m[3] === "OK" ? "right" : m[3] === "part" ? "partly" : m[3] === "-" ? "none" : "wrong";
});

/* hand labels (tools/exam_map_labels.js) win over the keyword rules above, which are only a fallback for a new exam */
const LABELS = require("./exam_map_labels.js");
const TNAME = { U:"measurement & uncertainty", K:"kinematics", N:"forces, Newton, circular motion", E:"work, energy, power", P:"momentum & collisions",
  R:"rotation & angular momentum", O:"oscillations", G:"gravitation & orbits", F:"fluids", H:"heat & calorimetry", I:"ideal gas & kinetic theory",
  D:"gas processes & first law", S:"engines, refrigerators, entropy", Q:"electrostatics", C:"circuits", M:"magnetic fields & forces", L:"induction" };
const FNAME = { num:"number", num2:"two numbers", sym:"formula options", stat1:"statements, one true", statN:"statements, several true",
  rel:"sign or relation (IA > IB)", graph:"pick a graph", pick:"pick from the figure (arrow, force, label)", word:"short word options" };
const rows = [];
exams.forEach(e => e.questions.forEach(q => {
  if(q.lang) return;
  const t = english(q.text), id = e.id + " Q" + q.n;
  const r = text[id] || (q.key ? "none" : "no key"), f = fig[id];
  const L = LABELS[id] || {}; if(!LABELS[id]) console.error("no hand label for " + id);
  rows.push({ id, exam: e.id, w: weight(e.id), topic: TNAME[L.topic] || topic(t), form: FNAME[L.form] || form(q, t), figure: !!q.figure, cont: !!q.cont, key: !!q.key,
    text: r, withFig: r === "right" ? "right" : f || r, t: t.replace(/\s+/g, " ").slice(0, 110) });
}));
if(args.includes("--list")){ rows.forEach(r => console.log(r.id.padEnd(22), r.topic.padEnd(28), r.form.padEnd(30), (r.figure ? "fig " : "    ") + r.text.padEnd(7), r.withFig.padEnd(7), r.t)); process.exit(0); }

/* tables: share of the weighted exam, and how the app does on the questions with a key */
const W = rows.reduce((s, r) => s + r.w, 0), pct = x => (100 * x).toFixed(0).padStart(3) + " %";
function table(by, title){
  const g = {}; rows.forEach(r => { const k = by(r); (g[k] = g[k] || []).push(r); });
  const out = [`\n## ${title}\n`, "| | weight | questions (recent / 2017) | answered from text | with figure typed in | weighted share not answered |", "|---|---|---|---|---|---|"];
  Object.keys(g).map(k => ({ k, rs: g[k], w: g[k].reduce((s, r) => s + r.w, 0) })).sort((a, b) => b.w - a.w).forEach(({ k, rs, w }) => {
    const keyed = rs.filter(r => r.key), kw = keyed.reduce((s, r) => s + r.w, 0) || 1;
    const right = keyed.filter(r => r.text === "right").reduce((s, r) => s + r.w, 0), rightF = keyed.filter(r => r.withFig === "right").reduce((s, r) => s + r.w, 0);
    const recent = rs.filter(r => !/^2017/.test(r.exam)).length;
    out.push(`| ${k} | ${pct(w / W)} | ${recent} / ${rs.length - recent} | ${pct(right / kw)} | ${pct(rightF / kw)} | ${pct((w / W) * (1 - right / kw))} |`);
  });
  return out.join("\n");
}
let md = `# Real exam map (half-life ${HALF} years; ${rows.length} questions from ${exams.length} exams, Danish copies counted once)\n`;
md += "\nweight = share of all questions after weighting each exam by 0.5^(age/half-life). \"answered\" = right, weighted, among the questions with a key.";
md += table(r => r.topic, "By topic") + "\n" + table(r => r.form, "By form") + "\n" + table(r => r.figure ? "needs the figure" : "text only", "Figure or not");
const sv = arg("--md", ""); if(sv) fs.writeFileSync(sv, md + "\n");
console.log(md);
