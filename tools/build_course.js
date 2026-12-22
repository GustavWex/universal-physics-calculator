/* Multiple-choice parts of the course's weekly problem sets as test rows (raw PDF text, as a copy-paste gives it).
   Reads "../Til lommeregner-sessionen/problem_sets/*.md", writes rows without keys: [{id, set, problem, text}].
   A part is the text since the problem started (without earlier parts' options) followed by one run of options A) … .
   Usage: node tools/build_course.js [set-name-prefix] [out.json] */
"use strict";
const fs = require("fs"), path = require("path");
const DIR = path.join(__dirname, "..", "..", "Til lommeregner-sessionen", "problem_sets"), pre = process.argv[2] || "";
const rows = [];
for(const f of fs.readdirSync(DIR).filter(f => f.startsWith(pre) && /\.md$/.test(f)).sort()){
  let s = fs.readFileSync(path.join(DIR, f), "utf8"); const a = s.search(/^## Problems/m); if(a < 0) continue; s = s.slice(a);
  const e = s.search(/^## Solutions/m); if(e > 0) s = s.slice(0, e);
  s = s.replace(/^## .*$/gm, "").replace(/^<!-- page \d+ -->\n(?:.*\n){0,4}?(?:Page|Side) \d+ (?:of|af) \d+\s*\n/gm, "\n").replace(/^<!-- page \d+ -->\s*$/gm, "").replace(/^Chapter \d+ - Problems\s*\nPhysics\s*\nPage \d+ of \d+\s*$/gm, "");
  const parts = s.split(/^(?=\s*(?:Problem|Exercise|Opgave|Exam question)\s*\d+)/im).map(x => x.trim()).filter(x => /^(?:Problem|Exercise|Opgave|Exam question)\s*\d+/i.test(x));
  parts.forEach(p => {
    const n = /\d+/.exec(p)[0], lines = p.replace(/^.*\n/, m => m.replace(/^(?:Problem|Exercise|Opgave)\s*\d+[.:]?\s*/i, "")).split("\n");
    let common = [], cur = [], opts = null, want = "A", k = 0;
    const flush = () => { if(opts && opts.length >= 3){ k++; rows.push({ id: f.replace(/\.md$/, "") + "-" + n + (k > 1 || 0 ? "." + k : ""), set: f.replace(/\.md$/, ""), problem: +n, part: k, text: (common.concat(cur).join("\n") + "\n" + opts.join("\n")).replace(/\n{3,}/g, "\n\n").trim() }); common = common.concat(cur); cur = []; } opts = null; want = "A"; };
    lines.forEach(l => {
      const m = /^\s*([A-L])([).:])\s*(.*)$/.exec(l);
      if(m && m[1] === want){ if(want === "A") opts = []; opts.push(m[1] + m[2] + " " + m[3]); want = String.fromCharCode(want.charCodeAt(0) + 1); return; }
      if(opts){ const last = opts[opts.length - 1];
        /* the list ends at an empty line after "Don't know", at a new part "b)", or at the next question */
        if(/know\.?\s*$/i.test(last.split("\n").pop()) && !/^\s*$/.test(l)){ flush(); cur.push(l); return; }
        if(/^\s*[a-h]\)\s/.test(l)){ flush(); cur.push(l); return; }
        if(/^\s*$/.test(l)){ opts.gap = true; return; }
        if(opts.gap && opts.length >= 4 && l.length > 40){ flush(); cur.push(l); return; }
        opts.push(l); return; }
      cur.push(l); });
    flush(); });
}
if(process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(rows, null, 1)); else console.log(JSON.stringify(rows.map(r => r.id)));
if(process.argv[3]) console.log(rows.length, "rows");
