"""Copy data/exams.json into the HTML (between the EXAMS markers) so the one file stays self-contained.
December 2025 has no official key: the hand-checked letters from tests/dec2025.js are added and marked."""
import json, os, re
ROOT = os.path.join(os.path.dirname(__file__), "..")
HTML = os.path.join(ROOT, "universal-physics-calculator.html")
ex = json.load(open(os.path.join(ROOT, "data", "exams.json")))
dec = dict((int(k), v.split(",")) for k, v in re.findall(r"(\d+):\s*\[([^\]]*)\]", open(os.path.join(ROOT, "tests", "dec2025.js")).read().replace('"', "").replace(" ", "")))
for e in ex:
    for q in e["questions"]:
        if e["id"] == "2025-12" and q["n"] in dec and not q.get("key"):
            q["key"] = dec[q["n"]]; q["unofficial"] = True
        for k in ("figure", "cont", "lang", "unofficial"):
            if not q.get(k): q.pop(k, None)
data = json.dumps(ex, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
s = open(HTML).read()
a, b = "<script type=\"application/json\" id=\"examData\">", "</script><!--/EXAMS-->"
if a in s:
    i = s.index(a) + len(a); j = s.index(b, i); s = s[:i] + data + s[j:]
else:
    s = s.replace("<script>\n\"use strict\";", a + data + b + "\n<script>\n\"use strict\";", 1)
open(HTML, "w").write(s)
print("embedded", sum(len(e["questions"]) for e in ex), "questions,", len(data) // 1024, "KB")
