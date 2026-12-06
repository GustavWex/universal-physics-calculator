"""Build data/exams.json from the exam PDFs.

Text is taken with macOS PDFKit (the same text Preview puts on the clipboard), so the
tests see exactly what a student pastes. Usage:
    python3 tools/build_exams.py <folder with the exam PDFs> ./pdftext   (swiftc -O tools/pdftext.swift -o pdftext)
"""
import json, os, re, subprocess, sys

SRC, PDFKIT = sys.argv[1], sys.argv[2]
OUT = os.path.join(os.path.dirname(__file__), "..", "data", "exams.json")

OCR = os.environ.get("OCR")       # path to the ocr-screenshot binary: read rendered pages instead of the text layer
if OCR: OUT = OUT.replace("exams.json", "exams_ocr.json")

def text(rel):
    if OCR and "Answers" not in rel and "answers" not in rel:
        import pymupdf, tempfile
        out = []
        for page in pymupdf.open(os.path.join(SRC, rel)):
            f = os.path.join(tempfile.gettempdir(), "ocr_page.png"); page.get_pixmap(dpi=200).save(f)
            out.append(subprocess.run([OCR, f], capture_output=True, text=True).stdout)
        return "\n".join(out)
    return subprocess.run([PDFKIT, os.path.join(SRC, rel)], capture_output=True, text=True).stdout

def clean(s):
    s = re.sub(r"(Side \d+ af \d+ / )?Page \d+ of \d+", "", s)
    s = s.replace("￼", "")
    return re.sub(r"\n{3,}", "\n\n", s).strip()

HEAD = re.compile(r"^(?:Spørgsmål/Question|Spørgsmål|Questions?) (\d+)\.(.*)$", re.M)

def questions(t):
    t = t.split("Answers to")[0]
    hs = list(HEAD.finditer(t)); out = {}
    for i, h in enumerate(hs):
        n = int(h.group(1)); body = t[h.end(): hs[i + 1].start() if i + 1 < len(hs) else len(t)]
        typ = "multiple" if "MULTIPLE" in h.group(2) else "single" if "SINGLE" in h.group(2) else ""
        cont = bool(re.search(r"Continuation|Fortsættelse", h.group(2)))
        if n in out:          # a second header for the same number: page break inside the question
            out[n]["text"] += "\n" + clean(body); continue
        out[n] = {"n": n, "type": typ, "cont": cont, "text": clean(body)}
    return [out[k] for k in sorted(out)]

def key_lines(t, rx):
    k = {}
    for m in re.finditer(rx, t, re.M):
        letters = re.findall(r"[A-L]", m.group(2))
        if letters: k[int(m.group(1))] = letters
    return k

def key_section(t, start, end=None):
    i = t.index(start); j = t.index(end, i + 1) if end and end in t[i + 1:] else len(t)
    return t[i:j]

EX = []
def add(id_, title, exam_pdf, key):
    qs = questions(text(exam_pdf))
    for q in qs:
        q["key"] = key.get(q["n"]) if key is not None else None
        if q["key"] and not q["type"]: q["type"] = "multiple" if len(q["key"]) > 1 else "single"
        q["lang"] = bool(re.search(r"Danish or (the )?English|danske eller engelske", q["text"]))
        q["figure"] = bool(re.search(r"figur|figure|graph|graf|drawing|tegning|sketch|skitse|shown below|vist nedenfor|table|tabel", q["text"], re.I))
    EX.append({"id": id_, "title": title, "questions": qs})
    nk = sum(1 for q in qs if q["key"])
    print(f"{id_}: {len(qs)} questions, {nk} with key")

add("2026-06", "June 2026", "10060 Fysik (PG) Physics (PF) 20260603.pdf",
    key_lines(text("10060 Physics PG F26 Answers.pdf"), r"^(\d+)\)[ \t]*(.*)$"))
add("2025-12", "December 2025", "202512 - Exam+Answers.pdf", None)
add("2025-06", "June 2025", "202506 - Exam.pdf",
    key_lines(text("202506 - Answers.pdf"), r"^Question (\d+):[ \t]*(.*)$"))
add("2024-12", "December 2024", "202412 - Exam.pdf",
    key_lines(text("202412 - Answers.pdf"), r"^Question (\d+)\.[ \t]*(.*)$"))
tr = text("202412 English - Training answers.pdf")
trk = {}
for m in re.finditer(r"^Question (\d+)\.([\s\S]*?)(?=^Question \d+\.|\Z)", tr, re.M):
    opts = re.split(r"^(?=[A-L]\) )", m.group(2), flags=re.M)
    good = [o[0] for o in opts if re.match(r"[A-L]\) ", o) and re.search(r"\(correct\)", o.split("\n\n")[0][:400], re.I)]
    if good: trk[int(m.group(1))] = sorted(set(good))
add("2024-12-training", "December 2024 training exam", "202412 English - Training exam.pdf", trk)
# the same training exam in Danish (DTU Learn, "Eksamenstræning 2025"): same questions, same key
add("2024-12-training-da", "December 2024 training exam (Danish)", "Eksamenstræning/Eksamenstræning_Fysik_PG_10060_2025.pdf", trk)
add("2024-05", "May 2024", "202405 English - Exam.pdf",
    key_lines(key_section(text("202405 English - Answers extra.pdf"), "Answers to Summer Exam", "Answers to Summer Test"), r"^Question (\d+):[ \t]*(.*)$"))
for ym, ttl in (("201705", "May 2017"), ("201708", "August 2017")):
    t = text(f"Gamle eksamenssæt/{ym} English - Answers extra.pdf")
    t = t.split("SHORT SOLUTIONS", 2)
    head = t[0] + (t[1].split("\n1. ")[0] if len(t) > 1 else "")
    k17 = key_lines(text(f"Gamle eksamenssæt/{ym} English - Answers extra.pdf").split("Solutions on the next page")[0].split("\n1. The")[0], r"^(\d+)\.[ \t]*([A-L](?:\s*\+\s*[A-L])*)\s*$")
    add(ym[:4] + "-" + ym[4:], ttl, f"Gamle eksamenssæt/{ym} English - Exam.pdf", k17)
    # the same exam in Danish: same questions, same key
    add(ym[:4] + "-" + ym[4:] + "-da", ttl + " (Danish)", f"Gamle eksamenssæt/{ym} Dansk - Eksamen.pdf", k17)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(EX, open(OUT, "w"), ensure_ascii=False, indent=1)
