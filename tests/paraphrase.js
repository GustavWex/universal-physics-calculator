/* Does the reader still find the right formula when the story changes? Every question answered
   right today is asked again with its people, vehicles and objects swapped (a ski jumper becomes a
   bike rider, a ball becomes a parcel, a car becomes a scooter). The physics and numbers are the same,
   so the answer must not change. node tests/paraphrase.js [-v]   (runs on 4 processes, tools/par.js; -j N for more, -j 1 for one) */
"use strict";
const { load } = require("./load");
const { predict } = require("./predict");
const P = require("../tools/par")(__filename);
const app = P.worker || P.jobs === 1 ? load() : null;
const { QS, HS } = require("./generated");
const ES = require("./exam_style");

/* two retellings: [pattern, replacement]; whole words only, singular and plural */
const SWAPS = [
  [
    [/\bski ?jumpers?\b/gi, "bike rider"], [/\bskiers?\b/gi, "bike rider"], [/\bskateboarders?\b/gi, "bike rider"], [/\bcars?\b/gi, "scooter"],
    [/\btrains?\b/gi, "bus"], [/\btrucks?\b/gi, "van"], [/(?<!solid |hollow |uniform )\bballs?\b/gi, "parcel"], [/\bstones?\b/gi, "parcel"], [/\brocks?\b/gi, "parcel"],
    [/\bbox(es)?\b/gi, "crate"], [/\bblocks?\b/gi, "crate"], [/\bpersons?\b/gi, "student"], [/\bastronauts?\b/gi, "student"],
    [/\bsatellites?\b/gi, "space station"], [/\bbullets?\b/gi, "pellet"], [/\bbicycle\b/gi, "scooter"], [/\bbil(en)?\b/gi, "knallert$1"], [/\bbold(en)?\b/gi, "pakke$1"],
  ],
  [
    [/\bski ?jumpers?\b/gi, "snowboarder"], [/\bskiers?\b/gi, "snowboarder"], [/\bcars?\b/gi, "motorcycle"], [/\btrains?\b/gi, "tram"],
    [/(?<!solid |hollow |uniform )\bballs?\b/gi, "apple"], [/\bstones?\b/gi, "brick"], [/\bbox(es)?\b/gi, "suitcase"], [/\bblocks?\b/gi, "puck"], [/\bpersons?\b/gi, "climber"],
    [/\bsatellites?\b/gi, "probe"], [/\bpendulum bob\b/gi, "weight"], [/\bbil(en)?\b/gi, "motorcykel$1"], [/\bbold(en)?\b/gi, "æble$1"],
  ],
  /* a made-up body: only the structure and the numbers are left to go on */
  [
    [/\b(ski ?jumper|skier|skateboarder|snowboarder|cyclist|runner|sprinter|person|man|woman|boy|girl|child|student|astronaut|athlete|diver|swimmer|car|train|truck|bus|bicycle|bike|cart|sled|sledge|(?<!solid |hollow |uniform )ball|stone|rock|box|block|crate|puck|bullet|arrow|satellite|parcel|package|object|body|particle)(e?s)?\b/gi, "widget"],
  ],
  /* other verbs for the same motion */
  [
    [/\bthrown\b/gi, "tossed"], [/\bthrows\b/gi, "tosses"], [/\bslides\b/gi, "glides"], [/\bsliding\b/gi, "gliding"], [/\bcomes to rest\b/gi, "comes to a stop"],
    [/\bfrom rest\b/gi, "from a standstill"], [/\bstarts at rest\b/gi, "starts from a standstill"], [/\bdropped\b/gi, "let go"], [/\bfalls\b/gi, "plummets"],
    [/\bhanging\b/gi, "dangling"], [/\bpushed\b/gi, "shoved"], [/\bpulled\b/gi, "hauled"], [/\blaunched\b/gi, "hurled"], [/\bspeed\b/gi, "pace"],
  ],
  [
    [/\bthrown\b/gi, "flung"], [/\bthrows\b/gi, "lobs"], [/\bslides\b/gi, "coasts"], [/\bsliding\b/gi, "skidding"], [/\bcomes to rest\b/gi, "comes to a halt"],
    [/\bfrom rest\b/gi, "from a dead stop"], [/\bdropped\b/gi, "is let go"], [/\bfalls\b/gi, "plunges"], [/\bhanging\b/gi, "suspended"],
    [/\bpushed\b/gi, "nudged"], [/\bpulled\b/gi, "dragged"], [/\bpulls\b/gi, "tows"], [/\bjumps\b/gi, "leaps"], [/\bspeed\b/gi, "swiftness"],
  ],
];
function retell(text, k){ let t = text; for(const [re, to] of SWAPS[k]) t = t.replace(re, to); return t; }
function same(p, key){ return p.pick && p.pick.slice().sort().join() === key.slice().sort().join(); }

const pool = [];
for(const q of QS.concat(HS)) pool.push({ name: "generated " + q.topic + " " + q.n, text: q.text, key: q.key, type: "single" });
for(const [set, rows] of Object.entries(ES)) rows.forEach((r, i) => { if(r[3][0] !== "fig") pool.push({ name: set + " Q" + (i + 1), text: r[2], key: r[3], type: r[1] }); });

const verbose = process.argv.includes("-v");
const rows = [];
pool.forEach((q, j) => {
  if(!P.take(j)) return;
  let p0; try { p0 = predict(app, q.text, q.type); } catch(e){ return; }
  if(!same(p0, q.key)) return;            /* only questions answered right as written */
  const row = { i: j, n: 0, kept: 0, lost: [] };
  for(let k = 0; k < SWAPS.length; k++){
    const t = retell(q.text, k);
    if(t === q.text) continue;
    row.n++;
    let p; try { p = predict(app, t, q.type); } catch(e){ p = { why: "error " + e.message }; }
    if(same(p, q.key)) row.kept++;
    else row.lost.push(q.name + " (retelling " + (k + 1) + "): " + (p.pick ? "picked " + p.pick.join("") + " key " + q.key.join("") : p.why) + (p.tool ? " [" + p.tool + " was " + p0.tool + "]" : " [was " + p0.tool + "]") + (verbose ? "\n      " + t.split("\n")[0].slice(0, 150) : ""));
  }
  rows.push(row);
});

/* new stories: bodies the tools never name, written blind */
const NEW = [
  [`An 80 kg bike rider rolls from rest down a hill and drops a vertical height of 12 m. Ignore friction. What is the speed at the bottom?
A) 7.7 m/s
B) 11 m/s
C) 15 m/s
D) 22 m/s
E) 31 m/s`, ["C"]],
  [`A bike rider rides off a horizontal ledge at 6.0 m/s. The ledge is 1.8 m above the ground. How far from the ledge does the rider land?
A) 1.8 m
B) 2.6 m
C) 3.6 m
D) 5.1 m
E) 7.3 m`, ["C"]],
  [`A drone with mass 1.5 kg rises vertically with an acceleration of 2.0 m/s². What is the upward thrust force on the drone?
A) 3.0 N
B) 14.7 N
C) 17.7 N
D) 35 N`, ["C"]],
  [`A dog of mass 25 kg runs at 8.0 m/s. What is its kinetic energy?
A) 100 J
B) 200 J
C) 400 J
D) 800 J
E) 1600 J`, ["D"]],
  [`A 0.40 kg puck slides on ice at 5.0 m/s and comes to rest after 25 m. What is the coefficient of kinetic friction?
A) 0.010
B) 0.025
C) 0.051
D) 0.10
E) 0.20`, ["C"]],
  [`A child sits on a playground swing with ropes 2.5 m long. What is the period of the swing for small oscillations?
A) 1.6 s
B) 2.2 s
C) 3.2 s
D) 6.3 s`, ["C"]],
  [`A cyclist rides around a circular track with radius 25 m at a constant speed of 10 m/s. What is the cyclist's acceleration?
A) 0.40 m/s²
B) 2.5 m/s²
C) 4.0 m/s²
D) 10 m/s²`, ["C"]],
  [`A crane lifts a 500 kg crate 12 m at constant speed in 20 s. What power does the crane deliver?
A) 0.29 kW
B) 1.5 kW
C) 2.9 kW
D) 5.9 kW`, ["C"]],
  [`A 90 kg hockey player moving at 3.0 m/s runs into a 70 kg player at rest, and they hold on to each other. What is their speed just afterwards?
A) 0.84 m/s
B) 1.3 m/s
C) 1.7 m/s
D) 2.3 m/s
E) 3.0 m/s`, ["C"]],
  [`A trampoline jumper leaves the trampoline going straight up at 9.0 m/s. How high above the trampoline does she rise?
A) 0.92 m
B) 2.1 m
C) 4.1 m
D) 8.2 m`, ["C"]],
];
NEW.forEach(([t, key], k) => {
  if(!P.take(pool.length + k)) return;
  let p; try { p = predict(app, t, "single"); } catch(e){ p = { why: "error " + e.message }; }
  rows.push({ i: pool.length + k, story: true, ok: same(p, key),
    line: "NEW  story " + (k + 1) + ": " + (p.pick ? "picked " + p.pick.join("") + " key " + key.join("") : p.why) + (p.tool ? " [" + p.tool + "]" : "") + "  " + t.split("\n")[0].slice(0, 70) });
});
if(P.worker) P.send(rows);
else P.gather(rows).then(all => {
  const ret = all.filter(r => !r.story), st = all.filter(r => r.story);
  let n = 0, kept = 0;
  ret.forEach(r => { n += r.n; kept += r.kept; r.lost.forEach(l => console.log("LOST " + l)); });
  console.log("\nRetold questions: " + kept + " of " + n + " still answered right (" + Math.round(100 * kept / n) + " %).");
  st.filter(r => !r.ok).forEach(r => console.log(r.line));
  console.log("New stories: " + st.filter(r => r.ok).length + " of " + NEW.length + " right.");
});
