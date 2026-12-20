/* Tags a question by syllabus topic, from its words (English and Danish). Status:
     in    in the course's reading (spring: Vol. 1 ch. 3–11, units, uncertainty, experiments;
           fall: Vol. 2 ch. 1–4, Vol. 1 ch. 13, Vol. 2 ch. 5, 7, 9, 10.1, 11, 12.1–12.4, 12.6–12.7, 13.1–13.4 and generators)
     exam  not in the reading, but asked on a past exam (oscillations, fluids)
     off   neither (capacitors, resistor and bulb networks, RC, Gauss and conductors, inductance, transformers and AC,
           waves, optics)
     ?     no topic word found
   A question with any off topic is off; else with an exam topic, exam; else in.
   node tools/syllabus.js            scores of every test set split by status (reads the latest per-question results)
   node tools/syllabus.js --list off the questions with that status */
"use strict";
const T = [
  /* off syllabus */
  ["off", "capacitors", /capacitor|capacitance|kapacitans|kondensator|dielectric|dielektri|\d\s*[μµmn]F\b|\d\s*pF\b|plates(?:[^.]|\.\d){0,80}connected to an? (?:[^.]|\.\d){0,20}battery/i],
  ["off", "resistor and bulb networks", /(?=[\s\S]*(?:series|parallel|serie|parallelforb|parallelkobl))(?:[\s\S]*?(?:\d\s*Ω|\bR\s?_?[1-3₁₂₃]\b|\b2R\b)){2}|\b(?:two|three|four|to|tre|fire) (?:identical |ens )?(?:resistors|heating (?:elements|resistors)|modstande|varmelegemer)\b[^?]{0,120}\b(?:series|parallel|serie)|circuit (?:shown )?in the figure|kredsløbet på figuren|parallelforbindelse|parallelforbundne|resistors?\b[^.?]{0,60}\b(in series|in parallel|parallel combination|series combination|i serie|parallelt)|\b(in series|in parallel)\b[^.?]{0,60}\bresistors?|kirchhoff|junction rule|loop rule|\bbulbs\b|\bpærer\b|bulbs? [A-C]\b|equivalent resistance|ækvivalent modstand|wheatstone|voltmeter|ammeter|amperemeter/i],
  ["off", "RC circuits", /\bRC\b|time constant|tidskonstant/i],
  ["off", "Gauss and conductors", /gauss|gaussian surface|conducting (shell|sphere|spherical)|spherical conducting shell|hollow conduct|neutral conductor|isolated (solid )?conductor|inside the conductor|charged conductor|ledende kugleskal/i],
  ["off", "inductance and AC", /inductor|inductance|induktans|self.inductance|\bRL\b|\bLC\b|transformer|transformator|primary coil|secondary coil|primærspole|sekundærspole|alternating.current (supply|circuit|source)|\brms (voltage|current)\b|impedance|reactance/i],
  ["off", "waves and optics", /\bwaves?\b|bølgelængde|(?<!thermal radiation[^?]{0,200})wavelength|doppler|standing wave|sound (wave|intensity)|decibel|\bdB\b|refract|\blens\b|mirror|interference|diffraction|photon|polari[sz]/i],
  /* on past exams, not in the reading */
  ["exam", "oscillations", /simple harmonic|harmonic (motion|oscillat)|oscillat|svingning|svinger|pendulum|pendul|amplitude|angular frequency of the (spring|mass|oscillation)|period of (the )?(oscillation|pendulum|spring)/i],
  ["exam", "fluids", /buoyan|opdrift|\bfloats?\b|flyder|submerged|neddykket|hydrostatic|bernoulli|continuity equation|flow rate|volume flow|manometer|pressure at (a )?depth|below the (water )?surface|under (vand)?overfladen|\bpipe\b|\brør\b|viscos|archimedes/i],
  /* in the reading */
  ["in", "units and uncertainty", /uncertaint|usikkerhed|standard deviation|error propagation|significant figures|dimension(s|al analysis)|\bunits?\b of|enhed(en)? for|measur(ed|ements)|målinger|linear fit|slope of the (graph|line)|mean value|middelværdi/i],
  ["in", "kinematics", /velocity|speed|accelerat|hastighed|fart|projectile|thrown|kastes|kastet|launch|falls?\b|falder|displacement|position|trajector/i],
  ["in", "forces", /force|kraft|friction|gnidning|incline|skråplan|tension|snor|pulley|trisse|normal force|newton|spring constant|fjeder|weight|tyngde/i],
  ["in", "work and energy", /\bwork\b|arbejde|kinetic energy|kinetisk energi|potential energy|potentiel energi|power|effekt|energy|energi/i],
  ["in", "momentum", /momentum|impuls|collision|collide|stød|bullet|embedded|recoil|centre of mass|center of mass|massemidtpunkt/i],
  ["in", "rotation", /rotat|torque|kraftmoment|moment of inertia|inertimoment|angular|vinkel(hastighed|acceleration)|rolling|ruller|flywheel|svinghjul|disc|disk|cylinder|spool|yo-yo|merry.go.round/i],
  ["in", "heat", /temperature|temperatur|heat|varme|specific heat|latent|melt|smelt|boil|kog|freez|ice|\bis\b(?= ved)|calorim|conduct(ion|ivity)|thermal expansion|udvidelse|radiat|stefan/i],
  ["in", "gases", /ideal gas|idealgas|\bgas\b|\bmol\b|moles|pressure|tryk|isotherm|adiabat|isobar|isochor|first law|første hovedsætning|internal energy|indre energi|rms speed|vrms|degrees of freedom|monatomic|diatomic|en-atomig|to-atomig/i],
  ["in", "engines and entropy", /engine|motor|efficien|virkningsgrad|carnot|refrigerat|køleskab|heat pump|varmepumpe|\bCOP\b|entropy|entropi|reservoir/i],
  ["in", "gravitation", /gravit|orbit|satellite|satellit|planet|kepler|escape (speed|velocity)|undvigelses|\bG\s*=|the moon|månen|the earth's (mass|radius)/i],
  ["in", "charges and fields", /charge|ladning|coulomb|electric field|elektrisk felt|field lines|feltlinjer|potential|spænding|voltage|electron|proton|\bion\b|dipole/i],
  ["in", "current and resistance", /current|strøm|resist|modstand|ohm|\bemf\b|electromotive|battery|batteri|terminal voltage|internal resistance|drift|resistivity|resistivitet|light bulb|heating element|watt/i],
  ["in", "magnetic forces and sources", /magnetic|magnetfelt|magnet\b|\bB\s*=|tesla|\d\s*m?T\b(?![\w\/])|solenoid|biot|ampère|cyclotron|velocity selector|hall (effect|voltage)|right.hand|\bμ[0₀]|(?:straight|parallel|current.carrying|long) (?:wires?|conductors?)/i],
  ["in", "induction", /induc|induktion|faraday|lenz|flux|fluks|emf|generator|motional|rod (slides|moves)|rails|skinner/i]
];
function tag(text){
  const s = String(text || ""), topics = T.filter(t => t[2].test(s));
  const st = topics.some(t => t[0] === "off") ? "off" : topics.some(t => t[0] === "exam") ? "exam" : topics.length ? "in" : "?";
  return { status: st, topics: topics.filter(t => t[0] === st || st === "in").map(t => t[1]) };
}
module.exports = { tag, TOPICS: T };

if(require.main === module){
  const path = require("path"), fs = require("fs"), R = path.join(__dirname, "..");
  const arg = process.argv.slice(2), opt = k => arg.indexOf(k) > -1 ? arg[arg.indexOf(k) + 1] : null, list = opt("--list"), esqFile = opt("--esq");
  const rows = [];
  /* real exams (fall and spring), without the Danish copies */
  const L = require("./exam_map_labels.js");
  require(path.join(R, "data", "exams.json")).filter(e => !/-da$/.test(e.id) && !/danish/i.test(e.title)).forEach(e => e.questions.forEach(q => { if(L[e.id + " Q" + q.n]) rows.push({ src: "real exams", id: e.id + " Q" + q.n, text: q.text }); }));
  const ES = require(path.join(R, "tests", "exam_style.js"));
  for(const k in ES) ES[k].forEach((r, i) => { if(Array.isArray(r) && typeof r[2] === "string") rows.push({ src: "exam_style", id: k + ":" + i, text: r[2] }); });
  for(const [f, name] of [["benchmark.json", "benchmark"], ["benchmark2.json", "benchmark 2"]]){ const B = require(path.join(R, "tests", f)); (B.questions || B).forEach((q, i) => rows.push({ src: name, id: name + ":" + i, text: q.text || q.q || q[0] || (q.question ? q.question + "\n" + (q.options || []).join("\n") : "") })); }
  /* the latest per-question results of exam_style (node tests/esq.js > file) */
  const res = {};
  if(esqFile && fs.existsSync(esqFile)) fs.readFileSync(esqFile, "utf8").split("\n").forEach(l => { const m = /^(\S+) ([RW-])/.exec(l); if(m) res[m[1]] = m[2]; });
  rows.forEach(r => Object.assign(r, tag(r.text)));
  if(list){ rows.filter(r => r.status === list).forEach(r => console.log(r.id.padEnd(16), (r.topics.join(", ") || "-").padEnd(34), "|", r.text.replace(/\s+/g, " ").slice(0, 120))); process.exit(0); }
  const srcs = [...new Set(rows.map(r => r.src))];
  console.log("Questions by syllabus status (in = in the reading, exam = only on past exams, off = neither, ? = no topic word)\n");
  for(const s of srcs){ const g = rows.filter(r => r.src === s), c = st => g.filter(r => r.status === st).length;
    console.log(s.padEnd(12), String(g.length).padStart(5), "  in", String(c("in")).padStart(5), "  exam", String(c("exam")).padStart(4), "  off", String(c("off")).padStart(4), "  ?", String(c("?")).padStart(3)); }
  const off = {}; rows.filter(r => r.status === "off").forEach(r => r.topics.forEach(t => { off[t] = off[t] || {}; off[t][r.src] = (off[t][r.src] || 0) + 1; }));
  console.log("\nOff-syllabus topics:"); for(const t in off) console.log("  " + t.padEnd(28), Object.entries(off[t]).map(([a, b]) => a + " " + b).join(", "));
  if(Object.keys(res).length){
    console.log("\nexam_style results by status (right / wrong / not answered):");
    for(const st of ["in", "exam", "off", "?"]){ const g = rows.filter(r => r.src === "exam_style" && r.status === st), n = x => g.filter(r => res[r.id] === x).length;
      if(g.length) console.log("  " + st.padEnd(5), `${n("R")} / ${n("W")} / ${n("-")} of ${g.length}  (${Math.round(100 * n("R") / g.length)} % right)`); }
  }
}
