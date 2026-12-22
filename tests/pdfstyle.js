/* Exam questions arrive copied from a PDF, not typed. Every exam-style question answered right as typed
   is turned into what a PDF copy of it looks like, and must still be answered right:
   - symbols set in math italic come out as doubled glyphs ("v = 6.00 m/s" -> "𝑣𝑣 = 6.00 m/s")
   - superscripts and subscripts drop to the line ("m/s²" -> "m/s2", "× 10⁻¹⁹" -> "⋅ 10-19", "C₁" -> "C1")
   - long lines wrap in the middle of a sentence
   - in formula options the fraction bar is lost ("μ₀I/(2πr)" -> "μ0I 2πr", the way the PDFs print it)
   node tests/pdfstyle.js [-v]   (runs on 4 processes, tools/par.js; -j N for more, -j 1 for one) */
"use strict";
const { load } = require("./load");
const { predict } = require("./predict");
const ES = require("./exam_style");

const SUP = { "⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-","⁺":"+" };
const SUB = { "₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","ᵢ":"i","ₛ":"s","ₖ":"k" };
function italic(ch){
  const c = ch.charCodeAt(0);
  if(ch === "h") return "ℎ";
  if(c >= 97 && c <= 122) return String.fromCodePoint(0x1D44E + c - 97);
  if(c >= 65 && c <= 90) return String.fromCodePoint(0x1D434 + c - 65);
  return ch;
}
/* a symbol in the running text: one letter (with an index) before "=", or named in the text ("current I") */
function mathSymbols(t){
  return t.replace(/(^|[\s(,])([A-Za-z])([₀-₉ᵢₛₖ]|_?\d)?(?=\s*=\s*[-−]?\d)/g, (m, pre, L, ix) => pre + italic(L) + italic(L) + (ix ? ix.replace(/^_/, "") : ""));
}
function flatten(t){
  return t.replace(/\s*×\s*10([⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, e) => " ⋅ 10" + e.replace(/./g, ch => SUP[ch]))
          .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g, ch => SUP[ch]).replace(/[₀-₉ᵢₛₖ]/g, ch => SUB[ch]);
}
function wrap(t, w){
  return t.split("\n").map(line => {
    if(line.length <= w || /^[A-L]\)/.test(line)) return line;
    const out = []; let cur = "";
    for(const word of line.split(" ")){ if((cur + " " + word).trim().length > w){ out.push(cur.trim()); cur = word; } else cur += " " + word; }
    if(cur.trim()) out.push(cur.trim());
    return out.join("\n");
  }).join("\n");
}
/* "A) μ₀I/(2πr)" -> "A) μ0I 2πr": the PDF keeps the numerator and denominator, not the bar */
function loseBars(line){
  const m = /^([A-L]\)\s*)(.*)$/.exec(line);
  if(!m || /[a-z]{4,}/.test(m[2].replace(/sqrt|sin|cos|tan|ln|exp|where/g, ""))) return line;
  let f = m[2];
  f = f.replace(/^(.+?)\s*\/\s*\(([^()]+)\)$/, "$1 $2").replace(/^([^/\s()]+)\s*\/\s*([^/\s()]+)$/, "$1 $2");
  return m[1] + f;
}
function pdfify(text, kind){
  let t = text.replace(/\\\s*$/gm, "");
  t = t.split("\n").map(l => kind === "sym" ? loseBars(l) : l).join("\n");
  t = mathSymbols(t);
  t = flatten(t).replace(/−/g, "−");
  return wrap(t, 92);
}

if(require.main === module){
const P = require("../tools/par")(__filename);
const app = P.worker || P.jobs === 1 ? load() : null;
const verbose = process.argv.includes("-v");
function same(p, key){ return p.pick && p.pick.slice().sort().join() === key.slice().sort().join(); }
const items = []; for(const [set, rows] of Object.entries(ES)) rows.forEach((r, i) => items.push([set, i, r]));
const rows = [];
items.forEach(([set, i, r], j) => {
  if(!P.take(j)) return;
  if(r[3][0] === "fig") return;
  let p0; try { p0 = predict(app, r[2], r[1]); } catch(e){ return; }
  if(!same(p0, r[3])) return;
  const t = pdfify(r[2], r[0]);
  if(t === r[2]) return;
  let p; try { p = predict(app, t, r[1]); } catch(e){ p = { why: "error " + e.message }; }
  rows.push({ i: j, kept: same(p, r[3]),
    lost: set + " Q" + (i + 1) + ": " + (p.pick ? "picked " + p.pick.join("") + " key " + r[3].join("") : p.why) + (verbose ? "\n" + t.split("\n").slice(0, 6).map(l => "      " + l).join("\n") : "") });
});
if(P.worker) P.send(rows);
else P.gather(rows).then(all => {
  const n = all.length, kept = all.filter(r => r.kept).length;
  all.filter(r => !r.kept).forEach(r => console.log("LOST " + r.lost));
  console.log("\nAs copied from a PDF: " + kept + " of " + n + " questions still answered right (" + Math.round(100 * kept / n) + " %).");
});
}
module.exports = { pdfify };
