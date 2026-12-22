# Universal Physics Calculator

**An offline calculator for DTU 10060 Fysik (Polyteknisk grundlag).**
Every calculation type from the exams in one HTML file, showing the working for each answer
rather than just the number. It runs in any browser with the network switched off.

**[Open it in your browser](https://gustavwex.github.io/universal-physics-calculator/)**, or
download [`universal-physics-calculator.html`](universal-physics-calculator.html) and
double-click it.

> A study aid. Not affiliated with or endorsed by DTU. Check every answer against your own working.

## What it does

- **A whole exam or one question.** The **Home** page starts with two ways in: upload the exam PDF (or drop it
  on the page), or paste one question. An uploaded exam is split into its questions (in an exam printed in both
  languages only the English text and options are kept; a Danish-only exam is read as it is), which go into the list on
  the left under the exam's name, each with the answer the app gives it or a yellow ⚠ when something is missing
  (the figure, a data table, the question before, or no option stands out). Click one to work on it; **Next
  question** goes on to the exam's next question. A question that continues the one before uses it from the
  same exam.
- **One question, top to bottom.** With one question in, the page shows only that question. Once a question is in,
  the page fills in below it in the order you work: (1) the question, with the past exam questions that look
  like it and how they were solved; (2) a folding **Values and answer options** step: the question with its
  math drawn as math, where math the PDF copy lost and the app filled in (a root whose bracket is gone, a plain
  2 after a bracket read as a square) is marked and can be confirmed or corrected; the values read from the
  text as rows whose numbers can be changed, rows for values you add and **+ Add value**; then the answer
  options as boxes you can correct, remove or add to, and the broken-math flags; (3) the **figure** step, with the banner
  that says whether the figure is needed and the graph reader, describe panel and drawing board under it; (4)
  the **answer** with its confidence, the options table and the formula tools, and a **Next question** button.
- **Your questions are kept.** Every question you work on is saved in the browser (IndexedDB, on this
  computer only) with its text, added values, corrections and figure input (graph screenshot and clicks,
  described figure, drawing and its image). They are listed on the left (a **☰ Questions** button on narrow
  screens) with the answer and its confidence; click one to go back to it, × twice to delete it, or **Clear all questions** (twice) under the list to
  delete them all.
- **Continued questions find the one before.** The question number is read from the heading line of the
  paste ("Question 2. [Continuation of previous question]", "Spørgsmål 2", "Opgave 2"; without one it is the
  next number after your last question, and it can be changed). A question that continues the previous one,
  or has no set-up of its own, uses the set-up of the saved question with the number before it.
- **Theory tab for questions without numbers.** A box to paste a statement question: each statement is marked
  ✓ true, ✗ false or ? with the reason (the situation's rules, a general fact, or the tool that checked its number),
  and every ? links to the theory. Under it one search over 16 topic cards of exam facts (kinematics to induction),
  32 situation tables (what happens to each quantity in an isothermal compression, a body rolling down a slope, a
  charge in a magnetic field …, the same tables the statement checker uses) and the 34 past exam questions whose
  options are words, with the right options marked. Every word typed must appear; "quotes" match a phrase.
- **Paste a question, get the tool.** The **Home** page holds the question box, with the graph reader at the
  bottom of the same page. Paste the question text (Danish or English, straight from the
  exam PDF). The app ranks the tools, pulls the numbers with units out of the text (`242 tons`,
  `280 km/h`, `0.13 mC`, `5.97 ⋅1024 kg`, `20.0 ℃`), places them in the right boxes using the words
  around each number, and solves. Phrases such as *from rest*, *slides down*, *boil*, *diatomic*,
  *2 engines, each …* and *halfway up* are understood.
- **The numbers pick the formula, not the nouns.** A skier, a bike rider or a parcel give the same answer:
  besides the words, each likely tool is tried with the numbers given, and the tools that can work out what
  is asked from all of them rank higher. Other words for the same motion or quantity are read as the usual
  ones ("tossed", "flung" as thrown; "glides", "coasts" as slides; "comes to a halt" as comes to rest; "pace"
  as speed).
- **Shows how it read the question, and lets you correct it in one click.** Under the question box the text is
  shown with every word the reader used marked: numbers with the box they went into, phrases that set a value
  ("from rest" sets v₁ = 0), words read as other words ("coasts" as slides) and words that point to the tool.
  Click a number to pick the box it belongs in (or ignore it); click a word to pick what it means here from a
  list ("starts from rest", "no friction", …), which tool the question is about, or that it is not important.
  Corrections hold for the current question and are cleared when a new one is pasted; tick "remember for later
  questions" to keep a word's meaning in this browser.
- **This question looks like.** Below the answer it lists up to three past exam questions solved the same way
  (the same worked situation or the same tool) or worded alike, each with its official answer and, when the app
  solves it, the short worked answer. `node tools/embed_similar.js` rebuilds that list after the solvers change.
- **Options written with symbols.** `I = 2mg Bl`, `1/3 aT2`, `T = 2π√m k`: each option is read as a
  formula (the PDF loses the fraction bars, so `mg Bl` is read as mg/(Bl)) and checked by putting test
  numbers in for the symbols and solving the same situation with the tools. Natural-scale questions are
  checked by the units of each option.
- **Physics rules that read new wording.** Statement questions with no numbers are also checked by a general
  rule base in three parts. The text is matched to a situation, and that situation gives facts about standard
  quantities. Each statement is read, in English or Danish, as one quantity and one claim (increases, is zero,
  points up the slope, is static, equals the weight, flows in, is induced, …), including "not" and statements
  joined by "and". It can also say which one is meant: inside a conductor, across the resistor, the first bulb,
  the maximum speed. The answer shows how each statement was read. Where the facts do not say, or a statement
  names a value or a formula (`W = 2 p1V1`), the statement is left to the calculation instead of guessed.
  Situations:
  - Mechanics: sliding without spinning, a spinning ball set down, rolling up or down a slope, sliding on a smooth
    or rough slope, at rest on a slope, circular motion at constant speed, the top of a throw, free fall, an
    oscillator at equilibrium or a turning point, a pendulum at its lowest point, a lift or crane, skidding,
    sliding to a stop, speeding up, constant velocity.
  - Gases and heat: isothermal, isobaric, isochoric (a sealed tank) and adiabatic processes, free expansion,
    melting, boiling, freezing and condensing.
  - Electricity: a charge set free in a uniform field, a conductor in equilibrium, a capacitor whose plates are
    moved or filled with a dielectric (connected or isolated), RC charging and discharging, a bulb added in
    series or parallel.
  - Magnetism: a charge moving along or across a magnetic field, a magnet moved toward, away from or held in a
    coil.
  - Fluids, oscillations, orbits and waves: floating and sinking, flow into a narrower part, a pendulum or spring
    with its length, mass, amplitude, spring constant or g changed, a satellite moved to a higher or lower orbit,
    light or sound passing into another medium.

  `node tests/figreader.js` answers the 15 real exam questions with a graph (v–t, a–t, heating curve, p–V, T–S, B–t)
  from what the graph reader writes after the points are clicked and named: all 15 right. `node tests/figpick.js` gives
  the "Which arrow is it" picker the clicks for the 7 real arrow and free-body questions: all 7 right. `node tests/figdescribe.js`
  runs 282 questions through the "Describe the figure" pickers: 9 real exam questions, 18 new ones of the same
  kinds (other directions, signs and letters) and eleven sets of 10–25 written from outside the project with other
  wording and option styles (`tests/figset3.js` … `figset13.js`); all 282 right. Sets 3–7: before the rules were
  widened they got 5 of 121 right and none wrong; the rules were then widened using sets 3 and 4 only, and sets 5–7
  scored 68 of 71 with none wrong before they were looked at. Sets 8–11 (harder distractors, statement lists,
  numbers, other option styles) then got 67 of 99 right with 1 wrong on their first run; after widening with sets
  8–10 only, set 11 scored 23 of 25 with none wrong before it was looked at. Set 12 (24 questions) got 18 right and none wrong on its first run; set 13 was kept back while the rules were widened with set 12 and scored 8 of 10, none wrong, before it was looked at (a horizontal push toward a slope, a block that turns back on a ramp, "Graph P is its velocity", a spring's two ends written "on both ends"). All are right now. `node tests/figdraw.js` redraws real exam figures in the
  "Redraw the figure" box (a box on an incline with force arrows, charges with arrows, four point charges,
  particles with velocity arrows, a block on a table pulled over a pulley) plus three new set-ups (a mirrored
  incline, a level floor, other particle positions); the drawing is read as geometry and all 9 are answered right. `node tests/routing.js` checks which figure tool the "needs its figure" banner opens for the 28 real exam
  figure questions that other tests answer (all 28 open the tool they are answered with, or first ask for the
  question they continue). `tests/workflow.browser.js` runs the whole workflow in the page, one representative
  question per kind of input (text only, broken math, values or a data table from the figure, a graph, a graph the
  wording does not mention, a follow-on question, option graphs, an orbit, charges, a box on an incline, particles
  with velocity arrows): it pastes the exam text, checks the banner, enters the figure with the real controls,
  presses Done and compares the answer with the key, then saves the question, loads it back from the list and
  checks that the answer is the same. One more case works question 1 of May 2024, moves on with **Next question**
  and pastes question 2 with its heading, which must use the saved question 1; all 13 pass. Run it in the page with
  `eval(await (await fetch("tests/workflow.browser.js")).text()); await runWorkflow()`. `tests/boxes.browser.js` checks that the
  boxes update: for every tool it fills boxes with random numbers until the rest are found, changes an input, types over a
  found box, empties an input and empties every box that holds a default (a second layer of thickness 0, an angle of
90°: what was found must still be found), and checks each time that every found box shows what the tool's own equations give (no box
  left with an old number). Hand-built tools must change their worked answer when an input changes. Run it with
  `eval(await (await fetch("tests/boxes.browser.js")).text()); (await runBoxes()).summary`: today all 132 tools and the 5
  hand-built tools it can check update correctly. The default-box step came from a real case: the conduction tool gave no
  heat flow for one layer once the second layer's boxes were emptied (the two magnetic-force tools had the same fault with
  the angle box); an emptied default is now put back when that finds more boxes. It found that the air-resistance tool's k box never showed its value,
  because the figure description panel used the same element names; the panel now has its own. `node tests/rules.js` checks 91 such questions in new words. 40 of them were written blind, before the
  rules were tuned to them.
- **Worked situations and statement questions.** Two-step questions the single tools do not reach
  (ice melting in water, a ball thrown up and one dropped, the centre of mass of pushed blocks, energy
  shared after a split, a mass whirled on a fibre) are worked out directly. Statement questions are
  judged by physics rules: equal impulses in an interaction, entropy in reversible and free expansions,
  the signs of Q, W and ΔU in each gas process, a throw with air resistance, a charge moving along a wire,
  whether an engine or refrigerator can work within the Carnot limits, whether a new measurement agrees
  with an earlier series, and standard situations (a projectile at its highest point, free fall, a circular
  orbit, heat flow and entropy, elastic and sticking collisions, series and parallel circuits, a conductor in
  equilibrium, a charge released in a field, a spring or pendulum at equilibrium, turning point or lowest point).
- **Says when the figure is needed.** When the data are in a figure, a table or the previous question,
  the app says so instead of guessing, and points to the graph reader. A follow-on question with no set-up
  of its own ("What is the period of the pendulum?") is flagged so you paste the previous question too.
- **Sketches the answer when the options are drawings.** For force diagrams on an incline, two loads over
  a pulley, a car's acceleration on a curve, whether a car turns, and the a(t) graph for F = k·t, the app
  draws what the right answer must look like from the text, to compare with the figure (`node tests/sketches.js`).
- **Draws each option.** When the options are launches (speed and angle), gas processes, graph shapes in
  words, vectors, or formulas in one variable whose shapes differ, each option gets its own small plot to
  hold against the figure. Launches are drawn on one scale with where each lands and how high it goes;
  type the landing point and top read off the figure and the best-fitting option is outlined
  (`node tests/optionplots.js`).
- **Danish or English.** Unit words such as `km/t`, `sekunder`, `grader`, `døgn` and `højdemeter` are
  read as units, and the Danish phrasing of the exam (til standsning, ned ad en bakke) is understood.
- **Paste the answer options too.** `A) 0.75 m  B) 1.00 m …` (one per line or inline) are split off
  the question, and each option gets a confidence score: how closely it matches a value the best
  tools compute, allowing for the option's rounding. Opposite-sign traps are flagged, and several
  high scores point to a multiple-answer question.
- **Copy-paste straight from the exam PDF.** Pasting cleans the text first: math letters (𝑣𝑣 → v),
  Word's Symbol-font characters (°, µ, Greek), square roots, vector arrows, units split over two lines
  (`m` / `s` → `m/s`, `kJ` / `kg⋅K` → `kJ/(kg⋅K)`), lost exponents (`5.97 ⋅1024` → `5.97×10^24`),
  stacked fractions in the options, page footers, and the Danish half of a bilingual question.
- **Math the copy broke is flagged.** A stacked fraction or a root that arrives as words in a row (`√gL2 2h`,
  `T = q 2 E`, `v2 g`) and `|E|` copied as `√E√` are marked in a box above the answer. Each spot shows its
  possible readings drawn as math (fraction bars, root signs), the PDF's top-line-over-bottom-line reading first;
  click the one the PDF shows and it replaces the text in the question box, or type your own (`sqrt(2h/g)`, `^2`,
  `/`), or keep it as written. Numbers with units (`10 min.`, `0.51 atm`) and words are not flagged.
  `node tests/mathfix.js` checks it: 57 spots in 16 real exam questions, every answered one keeps its key after the
  readings are picked, and none of 254 cleanly written questions is flagged. (Pasting `I₂ =` with a fraction after
  it no longer turns I₂ into I/2.)
- **Practice on past exams.** The Practice tab holds the 2017, 2024, 2025 and 2026 sets with their
  answer keys; the December 2024 training exam and the 2017 exams are there in English and in Danish. Tick an answer, press Check, keep a running score, or send the question to the
  calculator to see what it would pick.
- **Measured data in the question.** Lists can be pasted or typed with the question, or in the values box:
  `k = np.array([1.2, 1.5, 2.2])`, `T = [2.56, 2.29, 1.89]`, `l = 0.20, 0.40, 0.60 m`, `A: 1.1 1.2 1.1`, a row
  per quantity (`l (m) 0.20 0.40 0.60`) or a small table with a header row. The app shows each list's mean,
  standard deviation and standard error, a straight-line fit (also through the origin) and a power-law fit,
  and scores options from them: the mean ± its uncertainty, a slope or intercept, an exponent α, or g ± δg from
  pendulum lengths and periods (T against √l).
- **Questions with a graph.** When a question needs its figure, a banner says so at the top of the answer, with a
  button down to the graph reader (bottom of the Home page). The reader goes one step at a time: paste a
  screenshot (also straight into the question box); click two places on the horizontal axis where a number is
  written and type each number in the box that pops up (after the second number it moves on by itself); the same on the vertical axis; click along the line (where
  it starts, every bend, where it ends) and press Done. The last step shows what was read, the sentence added to
  the question, and the answer option it gave. The image says what the next click is, a magnifier follows the cursor, placed points can be dragged,
  and Undo (or Backspace) steps back. When the figure marks points with letters (the states a, b, c of a cycle, the
  corners A–F of a heating curve, the times A, B, C on a B(t) graph), press that letter right after clicking the point;
  it is named as in the figure, so the answer options can use it. The answer then shows as one line at the top, and its confidence goes into
  the usual answer-options table. When the question is a past exam question itself, a separate note names it and
  gives the exam key's answer, kept apart from the worked-out confidence. The kind of graph (v–t, a–t, F–x, p–V, T–S, B–t, heating curve, …) is picked from the question's wording.
  It gives slopes, areas and values the way the graph asks: distance from v–t, velocity from a–t,
  impulse from F–t, work and heat for every step of a pV cycle (and whether it is an engine or a
  refrigerator), launch speed and angle from a trajectory, which steps of a T–S cycle are adiabatic and which give off heat,
  and whether B rises, falls or peaks at each marked time (and so which way the induced current runs). Corner points can also be typed. Only the
  boxes the chosen kind of graph uses are shown, named in its own quantities (p₀ for F–t, x₀ for v–t, …).
  The points read there are added to the question above ("using the graph you read"), so the answer options
  are scored with them right away; a link turns that off again.
- **One figure tool at a time.** The three figure tools on the Home page start folded. When a pasted question
  needs its figure, the app guesses from the wording what the figure shows (a graph to read numbers from, lettered
  arrows or option graphs, or bodies, ropes and charges) and unfolds that tool; the banner asks "what does the
  figure show?" with one button per kind when the wording does not tell, or when the guess is wrong. Below the
  answer only the formula tools with a 100 % match are shown; the others, and the past exam questions that look
  alike, are folded under one line each.
- **Redraw the figure.** For figures of bodies, ropes, arrows and charges, the "Bodies, ropes or charges" choice
  in the "needs its figure" banner opens a drawing board. Paste or load the figure behind it, then place the parts on top: floors
  and inclines (snapped to 5°), blocks (they land on the nearest surface, tilted with an incline, or on top of
  another block), pulleys, ropes (click the parts they connect), lettered arrows (snapped to 15° and to along or
  across an incline), lettered points (an arrow from a point is its velocity, its length the speed) and charges
  (±q, proton, electron, neutron, unknown). The drawing is read as geometry, not as a picture: what rests on what,
  which side a pulley pulls toward, which way each arrow points, where each charge sits, and which blocks form a
  stack (top, middle, bottom). Dragging a part moves it whatever tool is picked; blocks on top move with the one below. It is shown as sentences
  the user can check and switch off, and added to the question. Angles and masses still come from the question
  text. No AI is used.
- **Figures that are not graphs to read: "Describe the figure".** Under the graph reader on the Home page (and
  as a second button in the "needs its figure" banner, opened at the kind of figure the question most likely
  has) is a panel of pickers. Pick what the figure shows and click in what you see; the app writes it as
  sentences, adds them to the question and scores the options with them. Nothing leaves the page and no AI is
  used: each picker writes sentences that a physics rule in the app reads.
  Pickers for lettered things (arrows, option graphs, pairs of diagrams) start with one row, lettered A;
  "+ Add another" adds the next letter and × removes a row (the rows after it move up a letter).
  Under each figure tool, "✓ Done: show the answer" works the question out again with the figure and scrolls back
  up to the answer. A figure read or drawn before the question is pasted into an empty box is kept.
  The orbit picker asks where the body moves fastest (longest velocity arrow, or dots farthest apart at equal time
  steps) and, optionally, slowest; either one is enough for statements about the near and far ends.
  - **pV legs** (a pV diagram without numbers on the axes): type the states in order ("abcd", ticked for a closed
    cycle) and pick for each leg which way it goes (straight up, to the right at constant p, a curve down to the
    right …) and, if known, isotherm or adiabat. The graph reader's p–V page links to it. The wording it writes is the
    one the cycle reader is built on.
  - **Option graph shapes** (opened for "which of the graphs best shows …" with no arrows): one menu per lettered
    graph (straight through the origin, constant, levelling off like a square root, growing like a parabola,
    S-shaped, exponential, ±sin, ±cos) with an optional note ("a = 0.2 at t = 0", "max at π/2"). Option graphs made
    of flat levels open the "step graphs" picker instead when the motion changes suddenly ("after some time it begins").
  - **Something else** has ready-made sentences (values in the figure, a table, positions and motion, currents and
    loops, rods, angles and contacts, pulleys): pick one, set its menus and boxes, "Add" puts it in the text box,
    which can still be edited. The sentences are the wording the app already reads.
  - **Which arrow is it** (first in the list, and opened by itself when the question asks for an arrow or the
    forces of a free-body diagram): the physics is worked out from a few clicks and the matching lettered arrow is
    the answer. The question text fills what it can (braking, rough or smooth, sliding down, pulled up the incline),
    and the arrows can be one of the usual 8-arrow layouts or given one by one (one row per option letter).
    It answers: the acceleration of a body that brakes, speeds up and/or turns (a part against or along v plus a part
    toward the centre); the average acceleration from v₁ to v₂ (along Δv); which accelerations make a body turn,
    speed up or slow down; the forces in a free-body diagram (gravity, normal force, friction against the motion,
    the pulls); and the velocity of a body after a collision (momentum). On the 7 real exam questions of these kinds
    it gives the key every time (`node tests/figpick.js`).
  - Arrows or vectors labelled A, B, C … (eight directions, or up/down along an incline and across it).
  - Option graphs made of flat levels: a block on a rough surface that turns back, with friction flipping
    (the acceleration keeps the pull's sign and is smaller after the turn).
  - Which graph is the derivative of the given one: the given graph's tops and bottoms against each option's
    sign at the start and zero crossings (x–t to v–t, v–t to a–t, "none of the above" when none fits).
  - Two x–t curves that meet at t₀: same position and average velocity; velocity, speed and distance from the
    slopes and from whether a curve turns back.
  - Pairs of free-body diagrams for two masses over a pulley (arrow lengths): one tension on both, the heavy
    mass's weight longest.
  - Electric field lines: the direction from how a released charge moves, |E| from how dense the lines are,
    V falling along the field.
  - An elliptical orbit: the central body is at the focus where the velocity arrows are longest.
  - A spring held at both ends with both ends moving: each end feels k times the total change in length.
  - Anything else, written by hand.
- **A whole exam PDF.** Choose the exam PDF, or drop it on the page. The app reads its text layer itself (no
  OCR and nothing uploaded: the PDF's compressed streams, fonts and text positions are read in the browser).
  It splits the text into questions and answers each one in a table, with a button that opens the question with
  its working. A follow-on question is answered together with the set-ups before it. Questions that need their
  figure are left for you. A scanned PDF without a text layer cannot be read this way.
- **Values you know and answer options, under the question.** Write `m = 70 kg, v1 = 45 km/h, v2 = 30 km/h, dh = 5 m` in the
  values box below the question, and the options in the options box if they were not pasted with it (one per line,
  or separated by `;`; letters are added when missing). With a question pasted, the values count as part of it (for numbers the text
  misses or the app misread), and the answer worked out from the values alone is matched to the options.
  Without a question, the app finds the formulas that contain those symbols, solves for what is missing
  and shows the most likely answer. Add `W = ?` to say what you want. A row of buttons types θ, ω, α, Δ,
  μ, ρ, ε, subscripts, powers, √ and ×10ⁿ into the box you used last.
- **Leave the unknown box empty.** Every tool is a set of equations. Any equation with one unknown is
  solved numerically, so quadratics give both roots, and the answer feeds the next equation. Coupled
  unknowns (normal force, friction and applied force on an incline) are solved together.
- **Shows its working**: the formula, the numbers substituted in SI units, and every root.
- **Every box has its own unit**, and every constant (g = 9.82 m/s², G, ε₀, μ₀, R, …) is editable.

## Coverage

| Tab | Tools |
|---|---|
| Basics | Uncertainty propagation for any formula, data series statistics, regression and curve fitting with parameter errors, natural scales and dimensional analysis, unit converter, vector sum |
| Kinematics | Constant acceleration (with F = ma), two phases, vertical throw, two bodies meeting, projectiles, circular motion, relative velocity (1D and 2D), average acceleration, area under v–t / a–t graphs |
| Forces | Newton's 2nd law, incline with friction and applied force, row of boxes, table pulley, Atwood, elevator, conical pendulum, vertical circle, banked curve, drag and power, stress, static equilibrium, stacked blocks |
| Energy | Kinetic/potential/spring energy, work–energy with friction or wind, work and power, efficiency, sliding to a stop, spring launch, bungee, friction heating, flywheel energy storage |
| Momentum | Impulse, 1D collisions, perfectly inelastic, elastic, explosions, 2D collisions, ballistic pendulum |
| Rotation | Angular kinematics, linear ↔ angular, moments of inertia with parallel axis, torque, rotational energy and angular momentum, rolling, coupling disks, skater, particle sticking to a pivoted body, pulley with mass, physical pendulum at any amplitude, point masses |
| Oscillations · Fluids | Spring–mass SHM, simple pendulum, x(t), Hooke's law, hydrostatic pressure, buoyancy, Bernoulli, Torricelli |
| Gravity | Newton's law, surface gravity, circular orbits, escape speed, orbit energy, elliptical orbits, Kepler's third law |
| Heat | Thermal expansion, specific heat, latent heat, heating/boiling/freezing with a power source or COP, calorimetry, ice in water, conduction through layers, radiation |
| Gases | Ideal gas, combined gas law, kinetic theory, heat capacities, isobaric, isochoric, isothermal, adiabatic and straight-line processes, cyclic-process analyser, sign table |
| Engines · Entropy | Heat engines and Carnot, refrigerators and heat pumps, engines in series, entropy of reservoirs, bodies, ideal gases and mixing, heat pump versus gas stove |
| Electric | Coulomb, point-charge superposition, field and potential, sheets and plates, line and sphere, uniform fields, charged body with gravity, acceleration through ΔV, velocity selector, capacitor |
| Circuits | Current and drift speed, resistance and resistivity, resistance ratios, Ohm's law and power, internal resistance, resistors in series and parallel, mixed networks |
| Magnetism | Charged particle in B, force on a wire, magnetic balance, torque on a loop, straight wire, parallel wires, superposition of wires, rectangular loop near a wire, circular loops, solenoid and toroid, right-hand rule |
| Induction | Faraday with changing B, flux change, motional emf, generator, induced electric field, transformer and DC motor, Lenz's law |

135 tools in all, tested against questions from the 2017, 2024, 2025 and 2026 exam sets and
404 exam-style practice questions.

## How to use

Download `universal-physics-calculator.html` and open it in any browser. Nothing is loaded from the
network. The questions you work on are kept in that browser only (clearing the site data removes them).
Press `/` to jump to the question box.

## Screenshot to text (macOS)

For a question whose text does not copy well (a data table that is an image, µ printed with the
Symbol font), read it from the screen instead. All of these run offline.

- **Built in:** press `⌘⇧4`, drag over the question, click the thumbnail, then select the text in
  the image (Live Text) and copy it.
- **One keystroke:** `tools/ocr-screenshot.swift` uses the same on-device recognition. Build it once
  with `swiftc -O tools/ocr-screenshot.swift -o ocr-screenshot`, run `./ocr-screenshot`, drag a box,
  and the text is on the clipboard. Bind it to a key with a Shortcuts "Run Shell Script" action.

Plain copy-paste plus the cleanup is still the better default: on the past exams it got 29 questions
right against 14 when the same pages were read by screenshot.

## Tests

`node tests/run.js` pastes every past exam question (exactly as macOS Preview copies it) into the
question search and grades the letters it picks against the key; `-v` lists every question, and an
exam id (`2026-06`) runs one set. `node tests/figures.js` checks the graph reader on five figure
questions, with the points read off each figure. Today, over 182 questions in eleven sets (the training
exam and the two 2017 exams counted once in English and once in Danish): 95 right, 1 partly right,
none wrong. Each of the 86 left unanswered is flagged as needing its figure, its data table or the
previous question (a follow-on question with no set-up of its own). `node tests/followon.js` pastes each
follow-on question together with the questions before it, as the app asks: 1 is then answered right
and the other 7 are flagged as needing the figure of the question they continue. Two options with the same number (only "up" or "down" differs) count as unanswered, not as
a lucky guess. Options written with an uncertainty (`20.4 ± 2.1 kN`) are also judged on the ±: the
uncertainties given in the question are propagated through the calculation.

`node tests/generated.js` runs 118 exam-style questions written for testing (not from a real
exam), covering every tab: a first set of 76 and a second set of 42 written afterwards to check
that fixes for the first set carry over. Each answer is computed in the file from the physics, and
the options are the answer plus five typical slips (×2, ×½, ×√2, ÷√2, ×3). Today: all 118 right.

The long scripts (`tests/exam_style.js`, `tests/esq.js`, `tools/qgen.js`, `tools/sgen.js`) run on 4 processes at once,
one per fast core of an M1 (`tools/par.js`: each process takes every fourth question, and the results are merged and printed
in the original order, the same output as one process). `-j 1` runs them in one process. exam_style now takes about 4 minutes
instead of 12, sgen about a third of the time. `node tests/esq.js` prints one line per exam-style question (right, wrong or
not answered, and the tool or rule used), to diff two versions question by question.

`node tests/exam_style.js` runs 2040 more questions in the exam's own mix, in eighty-six batches: numbers,
options with symbols, statements, several correct answers, Danish, uncertainties, and questions that
need their figure (these count as handled when the app says so and does not guess). Each batch after
the first was written after the earlier ones were tuned and run once blind, to see how the fixes carry
over. Blind scores: 53 % (16 of 30), 80 % (16 of 20), 76 % (19 of 25), 40 % (8 of 20, symbol options
only), 60 % (12 of 20, unusual wording and units) 75 % (15 of 20, mostly Danish, none wrong), 7 % (1 of 15, statement questions with several
correct answers) 60 % (6 of 10, statements worded differently, 1 wrong), 87 % (13 of 15, mixed, none wrong) 83 % (20 of 24, mixed, 1 wrong) and 55 % (11 of 20, everyday bodies no tool names: a kayak, a drone, a diver, a phone charger; 2 wrong) and 88 % (14 of 16, magnetism, induction, gases, rotation, none wrong) and 20 % (4 of 20, a set written from a neutral prompt that says nothing about how the app works; 7 wrong) and 35 % (7 of 20, a second such set, pasted from a chat with its markdown and LaTeX: 2 of 20 before the paste was read; 3 wrong); and three more sets written the same way from a neutral prompt: 36 % (9 of 25, plain exam wording, 3 wrong), 20 % (5 of 25, several answers, Danish and both languages pasted together, 5 wrong) and, kept back as a hold-out while the other two were fixed, 47 % (7 of 15, 1 wrong); and four text-only sets of 25 from the same kind of prompt: 56 % (14 of 25, plain wording, 2 wrong), 36 % (9 of 25, several-answer statements, symbols and Danish, 4 wrong), 24 % (6 of 25, everyday set-ups in awkward units such as degC, mAh, L/min and bar, 2 wrong) and, kept back until the other three were fixed, 36 % (9 of 25, 6 wrong; still 9 of 25 after those fixes); and a third round of four text-only sets of 25: 36 % (9 of 25, mechanics, 3 wrong), 32 % (8 of 25, heat, gases and fluids, some in Danish, 3 wrong), 32 % (8 of 25, electricity, magnetism and uncertainty, 3 wrong) and, kept back, 52 % (13 of 25 blind, 2 wrong; 14 of 25 after the fixes to the other three); each of these went to 100 % after fixing the general causes
(a function name such as `sin θ` taking the symbol after it, `ΔT` and `current I` read as symbols,
μ₀, ε₀ and R as constants, "each with charge Q", "a cart of mass 2m", numbers stated next to the
symbols, "from V to 2V", "resistances R and 2R", a bracket after a fraction bar; "degC", "mAh" and "12 000 cm³"; arctan in options; a component named after
its value, "a 6.0 μF capacitor C1"; a question that names the energy it asks for, "the total mechanical energy",
is no longer answered with another energy box; "10 cm by 20 cm" read as an area and "2.00 revolutions per second" as rev/s;
"(R = 8.314 J/(mol K))" no longer taken as data; sin²θ in options; ρo and ρf kept as two densities; test numbers that keep
pV = nRT, "T1 > T2" and "expands" true; a statement list with one statement left unread is no longer answered when several
answers are possible).

A fourth round of four text sets of 25 was written the way `lab/gemini.js` writes its sets: a neutral examiner prompt with
30 real past questions picked at random and the exam blueprints (`lab/exam_blueprints.md`), one style per set instead of one
topic, and a second solver that did not see the keys (it agreed on all 100). Blind: 24 % (6 of 25, style "hard", 3 wrong),
24 % (6 of 25, style "multi", about half several-answer, 12 wrong), 20 % (5 of 25, style "combined", two topics per question,
6 wrong) and, kept back, 44 % (11 of 25, style "mixed", 1 wrong; still 11 of 25 with 1 wrong after the fixes to the other three,
so those fixes did not carry over). After fixing: 15, 11, 15 and 24 of 25 right and none wrong; the 35 left are kept in
unanswered on purpose. Most wrong answers in the "multi" set came from option lists where each option names its own
quantity ("The ball is in the air for 2.36 s", "The maximum height is 6.82 m"): a number matched whatever value the tool
had computed. Such lists are now checked option by option against the box the sentence names, and left unanswered when an
option cannot be read that way. Other general changes: a "select all" question is not answered when a rule leaves some
options unread; formula test numbers obey the tool's own equations (r = mv/(qB) when q, m, v, B and r are all symbols);
Th, Tc, Qh and Qc are read as symbols and Th is kept above Tc; "20 K warmer" is a temperature difference; an option's
tolerance follows its own digits ("1.0 W", not "1"); a recipe can rule out the opposite direction ("2.46 m/s², upward"); a wrong
rule (T⁴ with the temperature in °C) was corrected. New: a tool for a block on an incline tied to a hanging block, and worked
set-ups for planets given as multiples of the Earth, gas taken through several steps, two charged capacitors joined, steam
led into a calorimeter, a crash at right angles, a kettle boiling water away, clay dropped on a turntable, a charged ball on a
thread in a field, a wall with a heat pump, a hot-air balloon, entropy made by conduction, brake heating, a drop between plates
when the voltage changes, speed at a height, a spring launch measured from the natural length, a rod on rails with friction,
arms pulled in on a stool, a launch from a planet's surface, a bounce back up a track, part of a fall, the energy lost when a
bullet embeds, and a block on a string round a disc.

A fifth round of four sets written the same way (sets 31 to 34, the first partly in Danish) is handled today at 18, 16, 11
and 21 of 25, none wrong.

A sixth round of four text sets of 25 was written the same way, with the situations of the last eight sets as an avoid-list,
and checked by a second solver that did not see the keys (it agreed on all 100). Blind: 16 % (4 of 25, style "hard",
2 wrong), 44 % (11 of 25, style "multi", none wrong), 16 % (4 of 25, style "combined", 3 wrong) and, kept back, 52 % (13 of 25,
style "mixed", 3 wrong; still 13 of 25 with 3 wrong after the fixes to the other three). After fixing: 18, 14, 20 and 21 of 25
right and none wrong. Wrong answers fixed at the cause: the energy in a discharging capacitor falls as V², so "the energy has
fallen to 25 %" is half the voltage; a question that names a particular speed ("the escape speed") is only answered by a box of
that name; friction named on an incline with a hanging block is used or the question left alone; a rod with a body at its
end, a hoop hung on a nail and a disc hung by its rim are physical pendulums; a charge on an incline held by a horizontal field;
the field-ramp emf uses the angle between field and coil; a wire hovering in a field at an angle; the share of the Carnot COP
uses the heating COP for a heat pump; an option such as "Q = 2nRT" is a formula, never the number 2; a symbol that only the
options name (θ defined in a figure) is part of the answer when most options use it; an incline tool that pushes along the
slope is not used for a horizontal push. Other general changes: "30° above the horizontal ... how far (horizontally)" keeps
the 30°; square brackets group in formula options; a sentence list is read with the first of the top three tools that can
read every option, "lands 36 m from" is the horizontal distance, "just before impact" is at landing, and "the horizontal speed"
is never the full speed; a magnet falling through a ring or tube does not drive the current one way all the time. New worked
set-ups: escape speed from an orbit's period, the normal force on a platform in vertical SHM, a rod falling at terminal speed
on vertical rails, two isotopes landing apart in a mass spectrometer, an ion accelerated and bent in a field, a bullet into a
block on a spring (amplitude), two bodies that stick and slide to a stop, a floating block bobbing, ice partly melted in a
calorimeter with its container, an engine's waste heat into cooling water, a wire heated by its own current, work by a gas
under a weighted piston, a wall heated by a heat pump at a share of the Carnot COP, rms speeds of two gases, a hot block
dropped in a lake (entropy), a pump with an efficiency; formula answers for the venturi pressure drop, a decay into two
fragments, the adiabatic work, the pitch of a helix, a spring launch off a table, a pendulum on a planet, a current-carrying
rod on an incline in a vertical field, the cold reservoir's entropy in a Carnot cycle, heat or work from T to kT, the largest
emf from B₀ sin ωt, the kinetic energy shared by a spring between two blocks, and the energy of a spring between carts M and
kM; and statement facts for a magnet in a copper tube, free expansion into vacuum, a rolling race and a puck sticking to a
rod.

A seventh round of four sets of 25 was written the same way (styles "hard", "multi", "bilingual" with Danish then English,
and "mixed" kept back), with a second solver agreeing on all 100 keys. Blind: 24 % (6 of 25, hard, 4 wrong; run after the first
small fixes), 28 % (7 of 25, multi, 3 wrong), 56 % (14 of 25, bilingual, 2 wrong) and, kept back, 52 % (13 of 25, mixed, 1 wrong;
14 of 25 with none wrong after the fixes to the other three, since the gas fix carried over). After fixing: 14, 14, 21 and 21 of
25 right and none wrong. Wrong answers fixed at the cause: a gas heated at constant pressure or volume now gives W, ΔU and Q
each by its own symbol instead of matching any heat box; "how much heat does it deliver to the house" is no longer read as
the electric power (the word "house" contains "use"); a heat pump at "40 % of the Carnot value"; a coil whose plane is at 30°
to the field (the normal is at 60°); a ball that lands on a roof (the later root); an Atwood machine whose pulley is a solid
disc; a tank with pressurised air above the water; two batteries that oppose each other; a gas heated in a rigid tank uses the
final temperature. New: a checker for options that list how several quantities change ("the pressure doubles and the rms speed
increases by a factor √2"), worked out from the scaling laws for a gas in a rigid container and for SHM with a changed
amplitude; a checker for which engine (Q_h, W, Q_c) is impossible between two temperatures; worked set-ups for a pendulum taken
to the Moon, the reservoirs' entropy in an engine cycle, a proton next to a current-carrying wire, a ball cooling by radiation,
and two blocks that stick on a spring; formula answers for a rough incline at constant speed, elastic head-on collisions, a
winch with an efficiency, a field falling to zero through a coil, a heat pump's Q_c from Q_h and K, a block pushed just under
water, a child jumping onto a turntable, a flywheel under a torque, a car over a hump with a given normal force, and a pendulum
in an accelerating carriage or lift.

An eighth round of four sets of 25 was written the same way (styles "combined", "danish", "hard" and, kept back, "mixed"), with a
second solver agreeing on all 100 keys. Blind: 24 % (6 of 25, combined, 5 wrong), 36 % (9 of 25, Danish, 1 wrong), 44 % (11 of
25, hard, 3 wrong; these were run after the first reading fixes) and, kept back, 52 % (13 of 25, mixed, 2 wrong; 14 of 25 with
2 wrong after the fixes to the other three). After fixing: 13, 19, 14 and 17 of 25 right and none wrong. Reading fixes found
this round: "three charges of +2.0 μC each on a triangle of side 0.30 m" multiplied the charge and the side by three (only the
value "each" introduces is multiplied now, never a length, temperature or charge); "midway between the plates" halved every
length in the sentence; "12 000 revolutions per minute" lost its unit ("rpmtet") and "12 000" was read as 12; "8500 g" in a
sentence about acceleration is 8500 times g, not grams; "N m²/kg²" with a space; "c(Cu) = 385" and "c(water) = 4186" were
not matched to their materials, so a calorimetry question used the table value for copper; the planet table filled in
Jupiter's mass when the question asked for it; an option such as "ω = √(2g/L)" was read as 2 grams per litre; "½mv²" in an
uncertainty formula. New worked set-ups: a throw from a height (energy at the ground), a rod on inclined rails in a vertical
field, ice melting on heat from a room (total entropy), a siphon, clay dropped on a turning disc (energy lost), work to take
one charge of a triangle to infinity, a lift with a counterweight, a trip of three parts, weighing in air and in water, equal
charges on a triangle or square, two portions of water mixed (entropy); Danish words for a parallel connection; formula
answers for the tension at the bottom of a vertical circle, the SHM speed at A/2 and a rod falling from horizontal.
A ninth round (styles "multi", "bilingual", "combined" and, kept back, "mixed"; all 100 keys agreed by a second solver).
Blind: 36 % (9 of 25, multi, 7 wrong), 52 % (13 of 25, bilingual, 3 wrong), 44 % (11 of 25, combined, 2 wrong; run after the
first small fixes) and, kept back, 64 % (16 of 25, mixed, 1 wrong; 17 of 25 with 1 wrong after the fixes to the other three).
After fixing: 20, 21, 20 and 21 of 25 right and none wrong; every number question in the four sets is now answered. Most wrong
answers in "multi" were two-part questions ("the radius and the period") where only the first result was picked: options that
name two quantities are now picked one per quantity. Other fixes: "in series with a 4.0 Ω resistor and two resistors of 6.0 Ω
and 3.0 Ω connected in parallel" was read as all three in parallel; boiling at a fixed temperature gave ΔS = 0 from mc ln(T₂/T₁);
"ΔU equals the work done by the gas" was judged by the first law; a car braking at "deceleration 2a" after accelerating for a
time T; circuit statements with numbers ("the charge on the 6.0 μF capacitor is 36 μC") are checked against the solved network.
New worked set-ups: a rod spinning about one end in a field, a crate on a braking truck, crossing a river, a pump through a
nozzle, power-plant cooling water, an oil drop with N charges, a flywheel driving a machine, a pendulum on the Moon, a glowing
filament, escape speed from size and density, a heater with two elements, a fast compression to 1/16 of the volume, the field
at the midpoint between two charges (with its direction); formula answers for a charged ball on a thread in a sideways field,
slide-then-friction (also after sticking to a second block), speed-up then cruise (then brake), a capacitor's gap changed
after the battery is removed, a pipe narrowing to r/n, two slabs in series, a Carnot refrigerator fed by conduction, a block
between two springs and slope-rough patch-spring.
A tenth round was written in the real exams' wording: no "select all" and no count of answers. Several answers show only
in the wording ("Which statements are correct?") or in two groups of options ("What are the current … and the power …?"),
often with a "Don't know" option. Four sets of 25: two with a figure in every question (mostly graphs, mostly set-ups), one
text set, and, kept back, a whole-exam mix (10 of 25 with a figure); 99 of 100 keys agreed by a second solver, and the one
that disagreed was set aside. The figures were typed out the way a student describes them. Blind: 5, 4 and 4 of 25 right with
6, 6 and 4 wrong, and, kept back, 6 of 24 with 5 wrong (6 with 3 wrong after the fixes to the other three). After fixing: 10, 9,
6 and 8 right and none wrong; the rest go unanswered. Without the figure, every figure question stops at "needs the figure"
(none wrong). Most wrong answers came from guessing a several-answer question without knowing that it was one: when the
options form two groups ("I = …", "P = …") the question is now taken as several-answer and needs one confident answer in each
group; a list with plain statements the tools cannot read is not answered from the numbers in the other options; an option
in kW among W options is a different value. Two-part questions are split at "and" and each half solved on its own. Also fixed:
p–V cycles given as "A = (2, 4)", "the net work in one cycle is 40 J", heat engine or refrigerator from the direction of the
cycle; the position at a given time from a v–t graph; a ball bouncing off a wall from an F–t graph; the height a load is lifted
from a P–t graph; a branch of two capacitors in series in parallel with a third; free-body diagrams with a horizontal pull and
friction up the slope. New worked set-ups: g from a table of pendulum lengths and periods, power up a road that "rises 6 m per
100 m", gauge pressure in a warmed tyre, and heat through layers (double glazing, a copper-steel rod). The figure questions
are kept in `tests/figure_text.json` and run by `node tests/figtext.js`, now 146 right of 262 after round twelve, none wrong, and none wrong
without the figure; the text questions are batches fifty-one and fifty-two. Every real exam question, with and without its figure,
gets the same answer as before this round (compared question by question with the previous version); one figure question
whose option A had the PDF's figure labels glued onto it is again read by its letter.
An eleventh round was written the same way (two all-figure sets, one text set and, kept back, a whole-exam mix; all 100 keys
agreed by a second solver). Blind: 7, 5 and 12 of 25 right with 0, 2 and 1 wrong, and, kept back, 14 of 25 with 1 wrong
(16 of 25 with 1 wrong after the fixes to the other three). After fixing: 8, 7, 16 and 16 right and none wrong; every real
exam question still gets the same answer as before, with and without its figure. Fixes: a throw from level ground whose
highest point is given ("5.0 m above the ground and 12.0 m horizontally from the launch point") was solved as a horizontal
throw; "C1 in series with a parallel pair: C2 in one branch and C3 in the other"; the direction of an induced current from a
B–t graph (Lenz's law) next to its size, and "the magnitude and the direction" questions taken as two answers; heat at
constant pressure used Cv; two-part questions with symbols defined first ("In the following, R is the horizontal range and H
is the maximum height. What are R and H?") answer each symbol from its own option group; the field (with direction) of
charges placed at given x on a line; a temperature option in °C is compared in °C (−2.8 °C is not 0 °C, though
270.4 K is within 1 % of 273.2 K); a two-part question gets exactly one answer per option group. New worked set-ups: an elastic collision with a body at rest, and the engine power at a
given speed while accelerating from rest. The text questions are batches fifty-three and fifty-four, the figure questions are
in `tests/figure_text.json`.
Round twelve went back to text only (no figures), still in real exam wording: four batches of 25 (hard, several answers,
two topics per question, and a whole-exam mix kept back as a hold-out), keys checked by an independent solver (100 of 100
agreed). Blind: 6, 12 and 5 of 25 right with 4, 2 and 8 wrong; hold-out 13 of 25 with 4 wrong, unchanged by the fixes to
the other three. Most wrong answers came from a tool solving one step of a two-step question, whose value was a planted
wrong option (only the sound's travel time, only mg, only the helium's mass), and from worked set-ups that fired on the wrong
situation (the crest of a road for a block leaving a dome, a throw with uncertainties when none were given, a pulley without
its mass). After fixing: 18, 20, 19 and 18 right and none wrong; every real exam question still gets the same answer as
before, with and without its figure. New worked set-ups: a fall followed by its sound, the normal force over a hill top after
a drop, a helium balloon's payload, a heater used at another voltage, a box sent up a rough incline and back, a kick from
level ground (range, top height, flight time, height at a wall), two velocities at right angles (a swimmer, a boat steered to
go straight across, a plane in a side wind), orbit and escape speeds at a height, a solid weighed under a liquid and cut
loose, a pump giving water height and speed, period and top speed from a spring's stretch at rest, entropy of an engine's two
reservoirs, a heat pump or engine at a share of the Carnot value, heating a gas mixture, a conical pendulum, a charge
crossing plates or a field from rest, a wire held up by a magnetic force (with the current's direction), a rod swung from a
point off its end, heating by a resistor, a bullet melting on impact, the pull between capacitor plates, an orbit with GM
given, the entropy of a gas step, and formula answers for a block leaving a dome, two bodies rolling down the same slope, the
zero-field point of two charges, a throw with constant drag, a spring pushing two blocks apart, SHM speed at x = A/2 and an
Atwood machine with or without a heavy pulley. Grading by kind now checks the unit (an entropy option is no longer read as an
energy). The batches are fifty-five to fifty-eight.
Round thirteen was text only in real exam wording again (hard, several answers, two topics per question, and a whole-exam mix
kept back as a hold-out; 99 of 100 keys agreed with an independent solver, one question set aside for an option format no real
exam uses). Blind: 12, 13 and 7 right with 4, 0 and 2 wrong; hold-out 16 of 25 with 1 wrong. The wrong answers came from a
river crossing steered "straight across" read as heading straight across, a pulley with mass, a pendulum released with the
string horizontal (the "from rest" went into the speed at the bottom), statement options with relations but no values
("T = 2T1", "a factor √2") number-matched, a net work per cycle taken from one step, and a heat pump's 6.00 kW read as the
electric power because the words after the next "and" were read with it. Most unanswered number questions were two-step
chains; the chain solver now takes more of them (see below). After fixing: 13, 13, 12 and 17 right, none wrong. Also new:
"35 % of the Carnot efficiency" is a fraction, "in one hour" is 1 h, "two 4.0 Ω resistors" are written out, an orbit "just
above the surface" has r = R, "the moon Io orbits Jupiter" no longer fills in the Moon's mass, "the plane of the coil makes
30° with the field" puts 60° in the normal's angle, the resistor tool gives the total power, and a box whose whole name is in
the question line ("the torque") is the one asked for. The batches are fifty-nine to sixty-two.
Today: 1248 of 1484 handled, none wrong. Run one batch with `first`, `hold-out`,
`third`, `fourth`, `fifth`, `sixth`, `seventh`, `eighth`, `ninth`, `tenth`, `eleventh`, `twelfth`, `thirteenth`, `fourteenth`, `fifteenth`, `sixteenth`, `seventeenth`, `eighteenth`, `nineteenth`, `twentieth`, `twenty-first`, `twenty-second`, `twenty-third`, `twenty-fourth`, `twenty-fifth`, `twenty-sixth`, `twenty-seventh`, `twenty-eighth`, `twenty-ninth`, `thirtieth`, `thirty-first`, `thirty-second`, `thirty-third`, `thirty-fourth`, `thirty-fifth`, `thirty-sixth`, `thirty-seventh`, `thirty-eighth`, `thirty-ninth`, `fortieth`, `forty-first`, `forty-second`, `forty-third`, `forty-fourth`, `forty-fifth`, `forty-sixth`, `forty-seventh`, `forty-eighth`, `forty-ninth`, `fiftieth`, `fifty-first`, `fifty-second`, `fifty-third`, `fifty-fourth`, `fifty-fifth`, `fifty-sixth`, `fifty-seventh` or `fifty-eighth`.

`node tests/benchmark.js` is the fixed benchmark: 100 text questions in real exam wording, written on 2026-12-19 from the
past exams and the blueprints, with every key confirmed by an independent solver. The app is never tuned on them, so they
measure how it does on questions it has not seen (the exam-style batches above have all been tuned on). Today: 58 right,
4 wrong, 38 not answered (numbers 51 of 69, formulas 6 of 16, statements 1 of 15); it was 54 right, 6 wrong before the
formula converter, the scaling judge and the stricter rules below. Most of the unanswered are statement lists and formula
options. A change counts as an improvement only if this number goes up and no answer turns wrong. The same script also
scores `tests/benchmark2.json`, 50 more questions written the same way later (two writers, keys confirmed by an independent
solver, never tuned on): 29 right, 3 wrong, 18 not answered (25 right, 3 wrong before the formula converter).

**Formula options through the numbers path.** When no tool takes the symbols directly, the question is turned into a
numbers question: every symbol gets a test number with a unit from the words around it ("mass m" kg, "spring constant k"
N/m, a planet's mass and radius at planet size), "masses m and 3m" becomes "masses 1.2 kg and 3.6 kg", and each formula
option becomes the number it gives. The ordinary numeric solving then picks, twice with different numbers, and only the
same pick both times counts. A plain tool match counts only when the number is that tool's value for the asked box, the
tool uses every given value, models the set-up's cues (rolling, springs, pulleys, inclines, elastic) and the question has
no second step ("then"). Options written without loose spaces ("m(g + a)") are products, never a lost fraction bar.
On all 248 exam-style formula questions it alone answers 43 right and 0 wrong.

**Scaling statements from the tools' equations.** "The temperature is doubled at constant volume", "the distance between
the plates is doubled while the battery stays connected", "if v is doubled", "doubling the mass", "heated from 200 K to
400 K", or a direction only ("is compressed", "a larger orbit"): the change goes into the tool, what the text holds fixed
stays fixed, and the rest of the set-up keeps its values (boxes alone on the left of an equation, such as r = mv/(qB) or
Q = CV, are worked out, not held). Every box a claim names ("the pressure doubles and the rms speed increases by a factor
√2") is then worked out before and after. A box counts only when two different sets of starting numbers give the same
factor (a clean power law), it is tied to the change through the equations, and amounts of one process (work, heat,
ΔS) are never read as states. On the exam-style questions it grades 87 options, all right.

**Stricter rules (found by counting which step gave the benchmark's wrong answers, without opening the questions).** The
Carnot-share rule tells heat taken in, work and heat given off apart and grades only the asked one; the orbit rule adds two
lengths only as radius plus height and leaves escape speeds and elliptical orbits alone; the gas-step rules leave a given
heat capacity, work done on the gas and multi-step processes (then, next, first …) alone; the dielectric rule leaves a slab
that fills only part of the gap alone.

**Formula used, and picking another.** An answer from the tools now shows the formula behind it under the answer
("Formula used: r = m·v·sin(θ)/(|q|·B)"), so a formula that does not fit the set-up is seen at once. When another tool
that matches the question about as well gives a different option, its formula is listed as a button; clicking it makes
that tool the only one that scores the options for this question (undo puts the app's choice back). When no option stands
out, the formulas that each give an option are listed the same way. Worked answers keep their own working. A test of the
other route, letting a tool's result count only when it is the box the question asks for, was dropped: of the wrong tool
answers on the two benchmarks only one used another box, and it cost two right answers on the real exams.

**Curriculum coverage.** `tools/formulas.js` lists 288 formulas of the syllabus: the key equations of the OpenStax
chapters the course uses (mechanics, oscillations, fluids, gravitation, heat, gases, engines and entropy, electricity,
circuits, magnetism, induction) and the key equations of the course notes. `node tools/coverage.js` checks each one
against the app: it draws random numbers, puts them into every tool box with the same unit (every placement, every
dropdown choice) and counts the formula as covered when one tool reproduces the result for three different draws
(`--missing` lists the rest). The first run found 233 of 288; thirteen new tools bring it to 260: springs in series and
parallel, simple harmonic motion at a position, pressure and the hydraulic press, lever and balance, speed after
rising in a gravity field (with tides and the Schwarzschild radius), kinetic theory (pressure from molecules, mean free
path, gas density), energy density and the capacitance of a sphere, RC circuits, current divider and maximum power,
the Hall effect, a rotating rod or disc, inductors and RL circuits, and area expansion. A narrow tool is offered only
when the question has its own words (a piston, a Hall probe, a time constant …), so it cannot take over a question about
something else; without that, two of them answered exam-style questions wrongly from a stray value. Most of the 28 left
are in the app in another form (a hand-built tool, a box that needs a 0 for "at rest", degrees of freedom instead of
C<sub>V</sub>); rocket thrust, mass flow and electric flux would need new units. The rolling-down-a-slope tool is no
longer used for a yo-yo or a spool, which unwinds from a thinner axle.

**Generated questions from the formulas.** `node tools/qgen.js` turns every covered formula into four multiple-choice
questions with a known answer and runs them through the app's own answer path (no AI): with a set-up sentence in exam
wording that states what the formula assumes ("A stone is dropped from rest and falls freely to the ground"), the values
as words or as symbols, in English and Danish, in mixed units and number formats (8 500, 8,5, 8.5e3, g, cm, km/h, °C),
and 6–8 options made of the right value and typical mistakes (×2, ½, √2, a power of ten). The set-up sentences and the
clearer words for ambiguous symbols ("the reading of the scale", "the density of the liquid") are in
`tools/formulas_text.js`. The report sorts the misses by cause (the right tool not in the top five, on top but no
answer, or ranked lower). The first run gave 696 right, 22 wrong and 322 unanswered of 1 040. Better set-up sentences
in the generator brought it to 872 right and 14 wrong, and the reading fixes it pointed to brought it to **911 right,
4 wrong, 125 unanswered** (English 711 of 780, Danish 200 of 260); after round thirteen 917 right, the same 4 wrong. The 4 still wrong are ambiguous in the generated
text itself ("the acceleration" when both the tangential and the total one fit). The fixes:
- an option's symbol ("v = …") no longer blocks a tool box with another name when the tool has no value in its own
  box v (the speed at the ground of a fall is v<sub>g</sub>);
- "the speed just before it hits the ground" asks for the speed at the ground, and "the time to reach the highest
  point" for the time to the top;
- "state 1", "spring 2", "layer 1" next to a value stay part of its words, so the temperature in state 2 goes in T₂;
- qualifiers that exclude each other: "potential energy" is never read from a kinetic or total energy box, "heat
  taken in" never goes into the heat rejected, "power output" never into the power in;
- a tie in the question line ("the spring constant of the combination") is settled by the set-up sentences without
  numbers ("connected in series");
- two parallel plates set the plate geometry, and a bead or particle is a point mass;
- Danish words next to a value are also read in English ("Gnidningskoefficienten er 0,47" fills the coefficient of
  friction).

**Real exam map.** `node tools/exam_map.js` labels every real exam question by topic and form (hand labels in
`tools/exam_map_labels.js`), weights each exam by recency (half-life 2 years, `--half`), and sets it next to the app's result
from text alone and with the figure typed in (`--md file` writes the tables). In the weighted exam, mechanics is about 45 %,
electricity and magnetism 22 % (only on the exams from 2024 on), thermodynamics about 20 % and measurement 9 %. The app answers
78 % of the weighted text-only questions from the text and 25 % of the figure questions (100 % and 97 % with the figure
typed in). The largest gaps are figure questions: picking an arrow or force (11 % of the weight, none from text), values in a
figure, and statement lists about a drawn set-up. The "Which arrow is it" picker in the describe panel now covers the arrow and force questions.

**Syllabus tags** (`node tools/syllabus.js [--esq results.txt] [--list in|exam|off|?]`). Every test question is tagged by
topic from its words and given a status: *in* the course's reading (spring: Vol. 1 ch. 3–11, units, uncertainty,
experiments; fall: Vol. 2 ch. 1–4, Vol. 1 ch. 13, Vol. 2 ch. 5, 7, 9, 10.1, 11, 12.1–12.4, 12.6–12.7, 13.1–13.4 and
generators, from the reading guide), *exam* (not in the reading but asked on a past exam: oscillations and pendulums,
fluids), or *off* (neither: capacitors, resistor and bulb networks, RC, Gauss and conductors, inductance and transformers,
waves). The real exams come out 140 in, 7 exam, 0 off. exam_style: 1200 in, 154 exam, 125 off (capacitors 63, networks 57);
benchmark 11 off of 100, benchmark 2 4 of 50. exam_style right answers: in 1000 of 1200 (83 %), exam 122 of 154, off 100 of
125, all with 0 wrong. The generated sets had no syllabus list, so the writers filled in with textbook topics the course
skips; from now on only in- and exam-status questions count when choosing what to build next.

**Ideal gas step chains** (`gasChain`, 2026-12-20). An ideal gas taken through named steps (constant volume, constant
pressure, isothermal, adiabatic), in a row or as a cycle that closes "back to A": the targets are read from each step
("to half its volume", "until the pressure has halved", "to C (300 K)", "until its temperature is again T₀"), every state
is worked out, and W, Q, ΔU and ΔS per step. The question line picks the whole chain ("net", "in one cycle", "in the two
steps"), one step ("during the cooling", "the adiabatic step", "the second step"), the efficiency W/Q_in, or the time a
heater of given power needs. Symbol questions (p₀, V₀, T₀ or p₁, V₁, T₁) are worked with n = R = 1 and the formula options
evaluated; statement lists about one step are judged claim by claim ("the work done by the gas is pV", "the rms speed
increases by a factor √2"). Also: a ramp-then-table-edge recipe (rolling or sliding, then a horizontal launch), the
incline tool reads a rope angle on a level floor, and the rule base reads sign lists ("Q = 0, ΔEint < 0, ΔSgas = 0"),
free expansion worded with a removed partition and a vacuum, a resistor heating a rigid container, reasons after
"because" and ", so". exam_style 1275 → 1301 right, 0 wrong; benchmark 60/4 → 63/3 (never tuned on).


**Sets sixty-five and sixty-six** (2026-12-20). 25 thermodynamics and 25 mechanics questions inside the syllabus, in real
exam wording, each checked by an independent solver. Blind: 10 right, 2 wrong and 13 right, 1 wrong. General fixes:
the COP share is worked out from stated powers when no COP is given; step chains grade two option groups by their own
symbol ("W = …", "ΔU = 0"), allow an unnamed gas when every step is isothermal, read "from 2.0 L to 6.0 L" and "until the
pressure is 2p₀", and judge statements naming "in step 1", "after step 2" or "over the two steps"; ratio symbols such as
"Kf/Ki = 3.0" are read; the rule base splits "does no work, its temperature …" at the comma, reads "the decrease of its
internal energy" as −ΔU, and compares an adiabatic process with an isothermal one to the same volume (pressure,
temperature, work). After: 14 right, 0 wrong in each set; exam_style 1330 of 1559 right, 0 wrong; real exams
unchanged question by question; benchmarks 63/3 and 31/3.
**Sets sixty-seven to seventy-four** (2026-12-20). Two rounds of four sets, each written by an independent writer and
checked by an independent solver (one question set aside): mechanics, electricity and magnetism, whole exams, a hold-out,
mechanics statement lists, heat and E&M statement lists, a Danish-only exam and a second hold-out. Blind on the code
before each round: 10/3 wrong, 13/2, 14/1, hold-out 8/2 (unchanged by the fixes to the other three); then 0/0, 2/2,
14/2, hold-out 12/3 (also unchanged). General fixes: a diameter put into a radius box is halved; an angle "with the
ground" is turned into one "from the vertical" when the box asks for that; "moving west/left" is a negative velocity in
the momentum tools; the drag tool steps aside when air resistance is neglected; tools without friction lose rank when a
friction coefficient is given; numbers written as powers of ten ("4.186·10³") are written out for the worked set-ups
(and the text as written is tried when that answers nothing); a data line after the question no longer hides the
question; heat flowing "from the gas to the reservoir" is a direction; the constant-pressure/volume gas recipe and the
ice-to-water recipe read Danish; lifting with an efficiency (useful and used power); kinetic energy lost when two bodies
stick; option labels in words ("Kinetic energy lost: 2.94 J") form a group; statement lists with a plain sentence or
with "if … would" sentences are not number-matched; friction sentences are not number-checked when both static and
kinetic coefficients are given; a "because" sentence whose claim is false is false; a body going round a curve is not in
equilibrium; the Bernoulli tool knows hoses and nozzles; the two-tool chain stops after 10 s. Found by two bug-hunting
runs (9,468 rewritten questions, no crashes): the chain search and the option root check could take 15–25 s.
After: exam_style 1416 of 1758 right, 0 wrong (the new sets 13, 15, 16, 10, 0, 3, 16, 14); real exams and figures
unchanged question by question; benchmarks 64/5 and 32/2 (two new benchmark wrongs come from chance tool matches: a
conical pendulum and the buoyancy tool matching a number by coincidence). The mechanics statement lists (set 71) are
still all unanswered: their sentences mix several quantities, conditions ("after 1.0 s", "at half the height") and
reasons.
**Bug-hunt round** (2026-12-20). Three more hunting runs on answers the app already gets right: rewrites of the newer
sets (`tests/rewrites.json`, 185 questions, `node tests/rewrites.js`), real exam questions with new numbers
(`tests/realvar.json`, 420 questions, `node tests/realvar.js`) and every judged statement made negative. Fixes: units
with negative powers ("m s⁻¹", "m·s⁻²", "kg m⁻³", "J kg⁻¹ K⁻¹", "N m⁻¹", "km h⁻¹") were read as metres or kilograms;
km/h speeds and dm³ volumes are written as m/s and litres for the worked set-ups; a line break between a number and its
unit; "the magnitude of the velocity" is the speed; two option groups without symbols ("3.93 kV/m", "78.6 V") are told
apart by their units; the incline-stop recipe read "from rest" as "stops"; a Carnot ratio above 1 is refused; "not"
is read in every statement rule (a rule that gives "X is not zero" the same verdict as "X is zero" is turned round, and
a number sentence with "not" is left unjudged): negated statements judged the same as the plain ones fell from 114 to 1;
"increases by"/"decreases by" with a number is checked with its sign; the narrow part of a pipe has the lower pressure.
New: a statement list whose sentences each give one number ("The stone hits the ground after 3.0 s") is checked by the
set-up's top tool, when that tool uses every given value. A guard that would let a tool answer only with its asked box
was tried a third time and dropped (it lost two real exam answers).
A fourth run (sentence order) led to: a question asked first ("What power …? A 24 V source …") is moved after the
set-up, since every reader expects the set-up first (47 of 49 such rewrites now right); "becomes"/"reaches" marks the later
state and "heated to" the final temperature wherever the sentence stands; the rolling-body recipe finds the shape in any
sentence; a room or lab temperature in a question with no heat in it is not a given.
Options written loosely are read as plain values: "r ≈ 0.64 m", "x = about 1.0 m", "12 cm approximately", "1.0 m (to
3 s.f.)", "1.50e1 m/s" (of 166 such rewrites that had broken, 32 wrong became 9, mostly hunter artefacts). Options with a
close wrong value (±4 %, ±8 %) never changed an answer in about 2,000 runs.

**Step 3: what it read, and the theory** (2026-12-21). The Home page has a new step between the values and the
figure (the figure is now step 4, the answer step 5). It says in one sentence what the app read the question as
("Read as: Find the pressure p at state c."), built from the box the best tool asks for and the question's own words,
with the point or state taken from the question sentence; for statement lists "Judge 8 statements"; when no formula
box matches, it quotes the question sentence and says so. Below that: the given values as the tool uses them, the
conditions it noticed (from rest, no friction, constant volume, monatomic …), whether the figure is needed, the key
formulas of that tool (left out while a needed figure is missing), and the closest lines of the Theory card for the
tool's tab. The "Read it by hand" boxes and "This question looks like" (similar past questions) moved into this step.
If the sentence or the formulas do not fit the question, the reading is off: check step 2 before trusting the answer.
Display only: no answer changes (real exams, exam_style, figure sets identical).
Reading check (`node tests/readas.js`, `-a` lists the unread ones): for every single-answer question whose key has a
unit, the quantity in "Read as" must have the key's kind of unit. First run: 129 misread of 996. The asked box now
comes from the tool whose asked box has the unit of the answer options (else a box of that unit whose name shares
words with the question sentence, else "none of the best formula tools has a box for it"); "Don't know" options are
left out of that unit (they can carry a figure's labels); units compared strictly ("mm" is a length). Now: real
exams 42 right, 1 misread (a formula key the check reads as a value), 9 without a box; exam_style 824 right,
0 misread, 37 without a box (30 of them answered by worked rules; 5 unanswered in syllabus: turntable walk to the
centre, orbit period from a drop time, spring balance under water, spring launch with friction, weight stopped by soft
ground).
Five worked situations for those gaps (each checks the conditions its formula needs): `turnWalk` (person walks to
the centre or the rim of a turntable: I₁ω₁ = I₂ω₂, work = ΔK), `dropOrbit` (g = 2h/t² from a drop, then orbit just
above the surface: T = 2π√(R/g), v = √(gR), escape √(2gR)), `balanceSub` (spring balance with the body fully under a
liquid: W(1 − ρ_liquid/ρ_body)), `springSlide` (block launched by a spring on a rough floor: ½kx² = μmg·d, from the
release point or from the natural length), `groundStop` (dropped body stopped by sand or soft ground: mg(h + d) = F·d).
exam_style 1450 → 1456 right, 0 wrong; 7 reworded checks (one Danish) right; real exams and figure sets identical.
When no formula tool has a box for what is asked, "Read as" quotes the question sentence and names the options' unit.

**Study-session feedback: gravity and thermodynamics** (2026-12-21). From the study session's suggestions (sections
19–31): a feedback set of 29 rewritten book problems and 8 real exam questions went from 3 + 7 + 4 right (5 wrong) to
11/11 gravity, 10/10 thermo, 8/8 real exam questions, 0 wrong (the 8 E&M exercises are still unanswered).
- `gravEnergy` worked situation: ½v² − GM/r constant between two distances (numbers or symbols), escape from a stated
  distance ("2R from the centre", "3R from the launch point on the opposite side" = 2R), escape from between two
  planets (√(2G(M₁/d₁ + M₂/d₂))), and a straight-line pass at distance kR that hits the surface tangentially
  (angular momentum kR·v₁ = R·v₂). Symbolic options read G from the test numbers.
- New tool "Energy conservation in gravity (two distances)" (gE) and a Theory card "Gravity: energy and angular
  momentum" with the worked examples. The orbit tool's altitude box sits under r, and a distance from the centre
  typed below the planet's radius warns "did you mean the altitude?". Tool box labels wrap instead of being cut off.
- TOOLDEF fields `setIf` (words set a box: "maximum possible work" → e/e_C = 1, "ideal Carnot heat pump" → K_HP =
  Carnot K_HP; not after "55 % of that of") and `askFix` (the asked box follows the device: "COP" of a heat pump is
  K_HP; "per second" asks for a power). The heat engine tool steps aside on a refrigerator or heat pump with no engine.
- "a coefficient of performance KP of 4.3" counts as a stated value, so the figure gate no longer blocks it.
- `answerOf` with no type uses the Home page's type (examType), so tests and Home agree (Jun 2025 Q19, Dec 2024 Q18).
- "ΔS = 0" among formula options is graded as the formula 0 and listed with the others.
- Answer table: "Computed for what is asked" above the list; each option also against that one value; an option that
  matches another box says so and gets a grey bar; when a worked answer decides, every row shows its verdict; only
  the tools that produced the compared values are named.
- "How it was worked out" under the answer: the tool's equations from the read values to the asked box with the
  numbers put in, or the worked rule's steps.
- Amounts in words ("One mole", "to mol") are marked as n = 1 mol in the text and listed in the values; editing the
  row rewrites the question, so rule answers follow it.
- Look-alike past questions need shared topic words (an entropy question no longer shows a spring question), and a
  new Theory card "Entropy of a gas: compressed, expanded, heated" is shown for entropy-of-a-gas questions.
Real exams, figure sets, benchmarks, statements and exam_style per question identical (exam_style 1456, 0 wrong);
one PDF-copied symbolic question unanswered (lost fraction bars), none wrong.

**Choosing the tool, and the figure step** (2026-12-21, study-session sections 25, 32, 34).
- Every formula tool card on Home has **Use for the answer**: only that tool scores the options (the usual matching),
  and the answer line says "override: tool chosen by you (…)" with an undo link. Every tool tab has **Use for the Home
  answer**: the values typed in its boxes answer the Home question the same way ("…, with your values").
- Step 2 ends with the formula tools for the question as one line each (match, asked box, Open and fill, Use for the
  answer), so the next tool is right under the values when the first is the wrong set-up.
- Each saved question keeps the values typed in the tool tabs; opening another question restores its own (a new
  question starts with empty tools).
- Step 4 asks first **what kind of figure it is** (pV diagram, T–S diagram, graph with numbers, option graphs,
  arrows, set-up with forces, charges, numbers in the figure, something else; guessed from the question), then shows
  only the input methods for that kind, the best first and open.
- The pV legs form asks isotherm/adiabat only for a curved leg.
- New **T–S legs form** (either axis up the side; each leg straight up/down/left/right or sloped). Its sentence
  ("T–S diagram: a→b S constant, T rises; …") is read by the worked set-up `tsLegs`: S constant = reversible adiabatic,
  T constant = isothermal, the other legs are the kind the text names; heat in when S rises; on an adiabat the volume
  falls when T rises. May 2017 Q15 (English and Danish) gives A, B, E, H from the form.

**Charges placed in words** (2026-12-21, study-session section 35). The worked set-up `chargeLayout` reads:
- four charges at the corners of a square ("+q in the top left corner", "q1 = 100 nC in the top right and bottom left
  corners", "+q in the two top corners") and points by where they are ("midway between the two top charges", "the
  middle of the left side", "the centre of the square"). It grades field direction (up/down/left/right/zero), field
  size and the order of the potentials ("VB > VA = VC > VD");
- points given by their distances to each charge ("a from both the −4 nC and the 0.5 nC charge, √3·a from the 2 nC");
- charges on a line at stated x: the charge that keeps a free electron or proton in equilibrium (sign included), and
  three symbolic charges in equilibrium (Q/q, the zeros of V on the axis, statements about them).
Those questions now pass the figure gate when every named point is placed in words. The sheet tool fills q = e for
an electron or proton (force on it), and the wire tool has a resistance-per-metre box (Ω/m). The study session's 8
E&M exercises: 0 → 8 right, 0 wrong; 5 new variants right.

**Checked by hand and nothing stale** (2026-12-22). About 550 short everyday questions, typed through the real page, showed two weak
spots: easy questions misread because of the wording, and old values that stayed on screen.

- **Every answer shows how it was worked out**, amber ones and tool answers included: the values used, the formula and each step.
- **Nothing stays behind.** Editing a tool box after "Use for the Home answer" updates Home. Pasting or typing a new question over an
  old one, or into an emptied box, starts a new question; the old one stays in the list with its figure and values. Practice →
  "Solve with the calculator" no longer replaces the open question. `tests/stale.browser.js` checks 24 such steps.
- **Tools no longer invent values.** With too few values given (kinematics with only v and Δx) the other boxes stay empty.
- **Reading:** "each" and "halfway" no longer multiply or halve values they do not belong to; a heading "Question 3" is not a value; the
  body, device or process named in the question sentence decides between two in the text; braking points against the motion; a
  slope can be given by its height, or by length and height; "J/(kg K)" with a space; "half a minute".
- **Figures:** graphs with vertical steps, the greatest speed, distance or kinetic energy along a graph, pV and T–S diagrams without
  numbers (signs of W, Q and ΔU, leg by leg), drawn charges with the sizes and grid given in the text. The arrow picker is right on
  inclines that rise to the left, and gives no answer when a force it needs is not filled in.
- A simple one-step formula is always shown in amber, since one extra condition in the question makes it wrong.
- A right-hand-rule card gives the direction of F, v or B step by step.
- `node tests/everyday.js` runs 544 of these questions: 492 right, 13 wrong, 39 not answered (the version before: 287 right, 154 wrong).
  They were used for the fixes, so this is not an unseen score. On 100 unseen questions of the same kind Home gives 42 right and 3 wrong
  in green and 24 right and 4 wrong in amber; an earlier version gave 64 right and 6 wrong without a warning.

**Wrong answers first** (2026-12-22). On 251 questions made from the course exercises the app went from 102 right and 28 wrong to
152 right and 0 wrong. On fresh exam-weighted questions that nobody had tuned on, about a third to half of the answers it gave
were wrong, so the round was about answers that look surer than they are.

- **Home shows how sure it is.** A single-tool answer below 65 % is framed in amber as "Possible answer … Not sure" (on the exercises:
  9 right and 10 wrong below 65 %, 34 right and 0 wrong above). A worked answer that does not change when one of the given
  numbers is changed says which number it did not use ("Not sure: the answer does not use 2.00 s"), and is shown at 60 % at most.
  The same goes for a single-tool answer, for two options shown when only one can be right, and for a statement list where some
  statements could not be judged. `tests/home.browser.js` scores what Home shows: on the 182 past exam questions 77 green answers
  equal the key and 1 does not (May 2017 Q14, whose key is doubtful); 20 are amber, 3 of them not the full key.
- Models from the course exercises: bodies in a row on ropes, work to a speed, lifting and winding, heat balance of several
  bodies, and figure models for charges, graphs, pV steps, wires, dipoles and tracks (with new ready-made sentences and arrow
  lengths in the forms); throws given by lengths only, clearing a wall, thrown from a height, picked up and thrown, a gas with a
  temperature change and no named process, an unknown charge with its sign, half a circle, a wire in a field, a string let go
  from level, a head start before catching up.
- Formula reader: minus signs in formula options were lost in some cases; μk and μs are symbols. A formula found by test numbers
  is dropped when it leaves out an angle most options use, or a second speed such as v/2.
- The two-tool solver (used by the tests, not by Home) counts equations instead of seconds, so it gives the same answer on every
  computer, and every given number must lie on the way to its answer.
- "Ignore heat loss …" or "Neglect …" alone on the last line (a line break from the PDF) is no longer read as the question.
- Four reading rules (`readStates`): of two points with a height and a speed each, the first is the start; a stated angle beats the
  word "horizontally" for a wire in a field; the smaller of two g values belongs to the height; "below the horizontal" is a
  negative launch angle.
- `tableFacts`: a set-up with two bodies (pushed apart, coupled, a collision, two particles in a field, two gases) fills a table of
  speed, momentum, energy, force and so on for each, and one reader checks the claims against it ("larger than", "2/3 of", "60 % of
  the total", a value, the totals). Elliptical orbits have near/far claims.
- Every single verdict on a statement is checked, because Home also shows them for a list it can't finish: `node tests/verdicts.js`
  gives 2165 right and 3 wrong. It first showed 16 wrong, most from "A is unchanged, B increases and C decreases" being judged on its
  first part.
- A formula tool that matches one number in a list of statements is shown in amber.
- A formula answer that stays the same when a fraction or a multiple in the text is changed ("L/4", "one quarter", "3V1") has not
  used it, so it is shown in amber (1 of about 270 right answers on the saved and past questions is flagged too).
- Options for two quantities ("a = …", "S = …") show one of each on Home.
- 150 new questions, split in two: three sets read while working, three only ever scored. On the unread half the app answered 6
  right and 9 wrong. Of its 42 number questions 27 need more than one tool. Home there: 5 of 9 green answers right, 1 of 13 amber
  ones. Reading rules made from the first half helped only that half, so they were left out.
- An option of exactly 0 no longer matches a zero that only comes from a start value.
- New Theory card with drawings: the right-hand rules and the usual mistakes.

Unseen scores of 25 questions each, before any fix for them: set 84 4 right 4 wrong, set 85 2 right 1 wrong, set 86 (written after
the fixes for the first two) 6 right 3 wrong. After fixing: 8, 3 and 6 right, 0 wrong. A fourth set, run after all of this, got 6
right and 4 wrong, the same as the version before the round: the new models do not carry over to new questions. The amber frame was
extended after reading that set; on it Home now shows no wrong answer in green, but that is no longer an unseen score. A last
unseen set of 25, run once at the end: 4 right and 4 wrong, the same as before the round, and on Home 3 of its 6 green answers
were wrong. Green means that nothing looked wrong, not that the answer is right.

**The course's weekly problem sets** (2026-12-22). The multiple-choice parts of the spring sets (OpenStax chapters 3–11) and the
fall electromagnetism sets, pasted as raw PDF text: 63 questions written by the course's own teachers, 31 of them solvable from the
text alone. `node tests/course.js` runs them; the text itself is not in the repository (`tools/build_course.js` makes it from the
course folder), only the keys and, for 13 figure questions, one line that says what the figure shows.

- First run of the pushed version: spring 1 of 24 text questions right; the fall sets (kept unread until then) 1 right and 1 wrong
  of 13. Fixes made on the spring sets changed nothing on the fall sets. After fixing both: 30 of 31 text questions and 13 of 13
  with one typed figure line, 0 wrong. These numbers are after tuning on the same questions, not a forecast.
- Reading math copied from Word PDFs (`wordMath`): the root sign ඥ/ට, stacked fractions of any size ("1295/72", "F/m", "√(R/(2μg))"),
  units as fractions, and lost letters ("𝑚𝑚𝑚𝑚" is mg). It also reads five real exam questions better (Dec 2024 Q16, Q20, Q24).
- "Mg + 2m(a + g)" was read as (Mg + 2m)(a + g); a bracket now belongs to its own term. "√(3gd)/√2" is read.
- 29 short set-ups in symbols or numbers, e.g. a late start with equal acceleration, a cart cannon, a load lifted on a floor, two
  hills with a rough stretch, a ramp jump, head-on collisions with masses in m, wings of a revolving door, which rolling shape
  fits a speed range, a wheel braked at its rim, braking to an obstacle, a charge moving in a field (statements), nuclei that
  meet, wires in a triangle, a magnetic moment turned round, stairs, a ball bouncing off a wall.
- When a size fits two options that differ only in direction and the direction is only in the figure, there is no answer.

**The course's Formula Booklet** (2026-12-22). Every formula of the booklet, and of the lecturer's course review of 2 December
2026, was compared with the app; 57 were not on the list in `tools/formulas.js` and were added there (chapters "bk-…",
`node tools/coverage.js --ch=bk`). `node tests/booklet.js` asks one exam-style question for each, with the booklet's symbols
(plus 8 older ones no single tool held): 63 of 63 right. Before the work, 22 of the first 51 were right and 1 wrong.

- New tools: electric dipole, Maxwell–Boltzmann f(v), charge densities λ, σ and ρ, current density with field and conductivity,
  work by gravity or a spring between two positions, angular momentum at an angle with τ = ΔL/Δt, work that changes a rotation,
  angular frequency in a magnetic field, capillary rise, and moments of inertia of a plate and a thick hollow cylinder.
- Extended: mean free path with radius and N/V, mean free time, Hall voltage from the cross-section, constant pressure with ΔT.
- New worked set-ups: highest point of a throw from a height, mechanical energy, work between two charges, resistance or
  resistivity at another temperature, field on a coil's axis, change of flux, momentum from the radius in a magnetic field.
- Units with a negative superscript above one (m⁻³, s⁻²) were dropped by the reader; now read. "7 degrees of freedom" is a count.
- The booklet has mistakes that the app does not share: a long wire's field is μ₀I/(2πr), not μ₀I/(2r); the angle is
  θ₀ + ω₀t + ½αt² (the ½ is missing); v² = ω²R², not ω²/R²; the collision that loses most energy is perfectly inelastic.

**Point charges from any route: words, coordinates, a Figure line or the drawing board** (2026-12-21, round 19).

- `scList` reads who sits where: "+q at (0, 0) and (0, a)", "sphere 1 at x = 2.0 cm", "A = (0, 0) holds +q", "the upper left
  corner has +2q", "P (x = 10 cm)". A "Figure: …" line typed after the question is read as the described figure. When a
  charge cannot be placed, or fewer charges are read than the text counts, there is no answer instead of a wrong one.
- `sceneSolve` works from that scene: field, force or potential with size and direction in one option ("E = 9.0·10⁴ N/C, to
  the right"), orders of V, the charge that keeps another in equilibrium, where the force is zero, work between two places
  (numbers or symbols), numbered statements ("1 and 3") and statement lists. The working lists each charge's part.
- `plateBody` and `chargedFall`: a small charged body over a charged plate or floor with gravity (the charge or density that
  holds it, acceleration, time, speed, K at the floor or ceiling).
- A worked answer that leaves out a given field or charge density is dropped, and an option of exactly 0 no longer matches
  a tiny force. Both had given wrong answers at high confidence (June 2025 Q20 in clean text; a proton over a sheet).
- The drawing board writes charges and points in one unit, with the origin in the middle of the charges (or at a point O).
- The Point charges tool takes several named points (V and E at each, order of V) and is filled from the question.
- Home: both tool lists show the same tools, options that were not judged are named, the figure step says what it needs from
  the figure, and orders such as "VP > VR = VS" are read as potentials at points and are not plotted.

Three fresh sets of 20 (keys checked separately, one ambiguous question left out), unseen score on the pushed version → the
new version: set 81 0 → 0, set 82 1 → 3 (1 wrong) after the fixes for set 81, set 83 1 → 8 (1 wrong) after the fixes for
both. After the last fixes 20/20, 18/19 and 18/20, 0 wrong. exam_style 1589 of 1965, 0 wrong; real exams, figures and both
benchmarks unchanged.

**Charge scenes, gravity states and heat devices** (2026-12-21, hold-out round 17–18). Three general models replace
set-up-by-set-up recipes:
- `chargeScene` builds any arrangement of point charges from the words: charges on the x-axis or at (x, y) (numbers
  or d, a), at the corners of a square, rectangle (AB = …, BC = …, or corners A (0, 0), B (…)) or equilateral
  triangle (by letter or by "top left"), "two charges … 0.80 m apart", one fixed charge with points "a distance 2R from
  the origin on the positive x-axis"; points named as the centre, centroid, midpoint of AB, halfway between them,
  directly above the midpoint, "at x = …" or "(0, 0.40 m)". By superposition it answers field size and direction
  (angle above/below ±x, towards a corner or side, (±1, ±1)), potential, force on a named charge, work moving a charge
  from P to Q, system energy (also in symbols), the point where E = 0 on the axis, the unknown charge for equilibrium,
  and statements: zero field/potential, orders and comparisons (VA > VB > VC, VA = −VC), ratios, work signs, stability
  along x or y, potential maxima, zeros of E and V on the axis. `chargeRelease`: a charge released near a fixed
  charge (speed at another distance) or floating above one (height).
- `gravStates` uses ½v² − GM/r between two states: launch from the surface (speed far away, speed at a height, greatest
  distance, in numbers or symbols), release from rest at kR, an orbit raised by its engine (ΔE, ΔK, ΔU), and a planet
  with N times the mass and radius of the Earth (escape and orbit speed, g). `orbitFacts` judges statements on escape
  and circular orbits (energy signs, K = |U|/2, larger radius, drag, equal density).
- `devFacts` reads one engine, refrigerator, heat pump, power station or cooler from whatever is given (Q_h, Q_c, W per
  cycle or per second, T_h, T_c, efficiency, COP, "60 % of the Carnot value", fuel energy per kg), works out the rest
  from Q_h = W + Q_c, and grades labelled options (Qh/t, Qc/t, e, K, m in kg/h), Carnot limits when the largest or
  smallest is asked, and statements (first/second law, can work as an engine, COP as refrigerator, heat delivered =
  heat taken + work). Also `engineSeries`, `fridgeLoad` (freezing mass per hour), `carnotSym` and `gasEntSym` (symbol
  formulas), and the rule base now knows the reservoir's entropy in an isothermal process.
- A formula option "4√2 kq/a" is read as 4·√2·kq/a (a root right before a number with a space after it).
Blind on fresh sets (scored before any fix, keys checked independently): round 17 gravity/thermo 10 right 1 wrong,
charges 3 right 1 wrong; round 18 (new set-ups, after the round-17 fixes) 6/1 and 1/1 — the round-17 work carried over
to almost none of the new set-ups. After fixing both rounds: 25/25, 21/24, 12/25 (0 wrong; an old wrong "speed increase to escape from an orbit" is now right),
13/24 (1 wrong, an old sheet answer); the charged-sheet questions (Gauss's law, off-syllabus) are left. Saved as
exam_style R77–U80. Also `threadSheet` (a charged ball on a thread beside a vertical sheet: T = √((qE)² + (mg)²)), which
replaced a wrong vertical-field tool match. exam_style 1532 of 1906 right, 0 wrong; real exams, figures, benchmarks
(65/3, 32/2), statements, real-exam variants and figure picker unchanged; boxes 133/133, workflow 13/13.

**Read a pV diagram by hand** (2026-12-21). Every pV or cycle question (with a diagram, a figure or named states;
not T–S diagrams) gets a folded "Read it by hand" box under the answer on the Home page, with the rules that fit
what is asked: T from p·V at the corners, W as the area under a leg, the loop area and direction for a whole cycle,
the sign of ΔU from the change in pV, quick heat signs per kind of leg, Carnot efficiency from the largest and smallest
pV, units and grid squares. Once corners are entered, the graph reader also writes one line per leg saying what the
figure shows (e.g. "A→B: to the right at constant p, so W = pΔV > 0; pV grows, so T rises and ΔU > 0; both ≥ 0, so
Q > 0") and the p·V of each corner with the hottest and coldest. The same rules are a Theory card. Display only:
no answer changes.
The same is done for the other figures (`FIG_HAND`, `figHandKinds`): v–t, a–t, x–t, F–t, F–x, P–t, I–t, heating curves,
T–S, B–t, trajectories, and set-ups with acceleration arrows, two velocity arrows, free-body diagrams, collisions,
field lines, induced currents, levers, rotating bodies, circular motion, throws, point charges, wires and solenoids,
charged particles in a magnetic field and heat-engine diagrams. At most two boxes per question; a motion graph is only
assumed when the question names a graph or a time. 45 of the 61 real figure questions get rules (checked by hand
against each set-up); the graph reader shows the box for the graph kind chosen. Two Theory cards collect them.

**More ready-made sentences; the gas heat tool marks the box that applies** (2026-12-21, night). Sentences for a rod
hit at its end while hanging from a hinge, a plate hanging from a pivot, a U-tube with oil on water, a U-tube
manometer between the wide and narrow part of a pipe, and a body hanging from a spring scale partly under water
(new menu group "Fluids"); each is checked in `tests/figdescribe.js`. The heat-capacity tool (Cv, Cp, γ) greys out
Q<sub>p</sub> when the question names constant volume (or a rigid container) and Q<sub>V</sub> when it names constant
pressure, with a note on its card on the Home page; nothing is greyed out when both are named. Tools can mark such
boxes with a new field `offIf`.
Fixed: a box you empty while typing in it was never filled again when you left it (the tool does not write
into the box you are in); leaving an empty box now lets the tool work it out. The box test found this only once
it was run with a tool tab open, because a background browser window sends no blur event; the test now sends it.

**Figure forms filled by an outside reader** (2026-12-21, night). The 262 written-out figure questions
(`tests/figure_text.json`) were given to four separate readers that saw only the figure description, the question and
a list of the input forms, never the key or the app. They filled in the forms (graph points, values, describe-panel
kinds, ready-made sentences) the way a student would, or said what the forms could not express. The app was then run
on what the forms produce. First result: 64 right and 20 wrong. The wrong answers came from bugs and missing guards:
- an incline angle typed with its degree sign ("30°") was not read in the arrow picker;
- a pV graph read in atm and L was mixed with the same corners in SI; the graph reader's own points and units now
  win over other number pairs in the text;
- a graph read in m/s next to a value given in km/h (252 km/h on the axis typed as 252 m/s) is no longer answered;
- a v–t graph with x₀ given twice (in the question and in the values box) took x₀ as 0;
- a plain "y against x" graph now takes its axes from the question ("they plot v² against h") and otherwise gives
  only a slope that is asked for;
- values typed into "Values you know" that the question already states (same number, same unit) are left out:
  written twice they turned a right answer into a wrong one;
- three or more numbered resistors or capacitors with no word on how they are joined now need the figure;
- two-part answers from a tool (a and T) need the tool to use the given angle, and not be a flat-table tool on an
  incline;
- with two or more charges given, a tool for one charge is not offered;
- the heat-engine claim rule reads each energy by its own symbol (Qh next to "W =" was read as the work).
New: wires perpendicular to the page (currents into or out of the page) give the field at the point between them
with its direction up or down, or where on the line the field is zero (`wiresPerp`). Charges placed by distance from
P ("Q1 is 0.30 m to the left of P") are read. Ready-made sentences added for an incline with a hanging block over a
pulley, stacked blocks, a hinged beam with a cable and a load, two wires through the page, the direction of a field,
a semicircle in a magnetic field and a distance from a point; they are tested in `tests/figdescribe.js` (18 checks).
After the fixes: 70 right and 2 wrong (both on questions that never mention their figure, so nothing tells the app
that the typed values are not the whole set-up); 34 set-ups the forms could not express, mostly circuits. Real exams, real figures, exam-style, benchmarks and the
other suites are unchanged question by question, except one exam-style question (C35:7, now unanswered) that was
right only by chance: a one-charge tool on three charges, equal to the total because the third charge sits where V = 0.
A question asking how long a charge spends in a magnetic field is not answered from a tool's full period unless the
text names the arc (a semicircle, a quarter circle).
When a worked set-up gives the answer, the formula card whose own result gives that option is listed first, so the
cards below the answer agree with it. The orbit tool is found from "space station", "ISS", "rumstation" and "kredser om jorden" as
well (wider words such as "around the Earth" pushed it ahead of the orbit-change tool and were dropped).

**Figure wording and pick-list forms** (2026-12-21). Test first: the 50 figure descriptions of the real exams were
retold in four ways with the same facts (quick notes, own full sentences, simple non-native English, one item per
line; `tests/figwords.json`, written by a separate writer that saw only the descriptions). Typed freely they were read
for only 14–32 of the 57 questions, and gave 1 wrong answer, where the original wording gave 57. So the
describe panel got pick-list forms that write the wording the readers know: pV legs, option graph shapes and ready-made
sentences for the rest (above). `node tests/figdescribe.js` now also rebuilds every real figure question that had only
typed wording from the forms (6 pV-leg questions, 3 shape questions, 20 one-off set-ups: all 29 right) and moves the
shapes to other letters to check the answer follows (12 of 12). Free typing must never be wrong: a graph against time
described in words that no worked set-up reads ("v-t: … 2.0 m/s at 5 s … 0 at 24.5 s") no longer lets the plain tool
match take one of its points (it picked μ from the first 5 s), and legs typed without "pV diagram" ("a→b: straight
down, constant volume") are read when the question names a diagram. `node tests/figwords.js`: 15, 26, 32, 17 of 57
right by style, 0 wrong (it fails on any wrong). The form opened for a pasted question changed for 3 real questions,
each to the right form (Jun 2026 Q7 and May 2024 Q12 shapes, Dec 2024 Q5 step graphs); pV questions still open the
graph reader.

**Fixes from the study session's list** (2026-12-21, `Eksamen/Study plans/calculator-suggestions.md`).
First law along paths: heat and work given on some paths, asked on another ("along AB it does 20 J of work and absorbs
30 J of heat …, along CDA?"), are worked out from ΔU being the same on every path (ΔU = Q − W, work done on the gas is
−W, heat released is −Q, an isochoric path has W = 0, an adiabatic one Q = 0, an isothermal one ΔU = 0); when one value
is missing (often W = 0 on a vertical leg, only in the figure) the app says which and no other tool answers (the
adiabatic tool used to pick 50 J there). A gas process named in the text (constant volume, isobaric, isothermal,
adiabatic, rigid container) puts its own tool first; the refrigerator tool is offered only when the text names a
refrigerator, heat pump or COP; krypton and xenon count as monatomic; "the volume is 10 % smaller" fills V₁ = 1 and
V₂ = 0.9. Cycle legs can be typed in any form ("a to b goes straight down", "b→c to the right", "c→d up-left", commas or
semicolons, no verb), the leg's words stop at the next leg or sentence, and a leg with no direction given ("b→c is
horizontal") gets it from the closed cycle (9 of 9 wordings from the list now right, was 2). A follow-on question uses
the figure described for the question before it when it names the same points. A question about the states of a
diagram whose text holds every value needed ("1.50 mol … 120 °C … 2.50 L, the pressure in state c") is answered by the
top tool when it uses all of them and exactly one option agrees (Aug 2017 Q13, English and Danish). The graph reader
shows all picked letters for a question with several answers and its button goes to the answer; cycle questions about
engine/refrigerator or the sign of the net work show the clockwise rule. A unit typed in a tool box ("2 cm", "45 °C")
sets its unit menu, and a temperature below 120 K warns that °C was probably meant. The cycle tool takes the path's own
names ("ADB" names the rows A, D, B and the legs A→D, D→B, and sets 3 states, open) and lists V before p. The Theory card
on gases draws each process in a pV diagram (isochoric, isobaric, isothermal, adiabat against isotherm, a clockwise
cycle) and states ΔU = nC_VΔT for every process. Under a tool, empty boxes get a line on where their value usually comes
from (f from the gas name, n = m/M, W as the area under the path, c and L of water). `node tests/run.js -v -a` also shows
the Home page answer where it differs; May 2017 Q14's "partly" is marked as a key doubt (H is physically right). Not
done: the pV drawing board, a grid for figures without axis numbers, the path tool read from a drawing.
Results: real exams and figures identical question by question; on the Home page path (`answerOf`) two more real exam
questions right (Aug 2017 Q13 en/da), none wrong; exam_style 1451, 0 wrong, only tool labels moved; benchmarks 64/4
(one wrong became unanswered) and 32/2; paraphrase, pdfstyle, statements, realvar, rewrites unchanged; boxes 132/132
twice; workflow 13/13.

**Tool-match guard and mechanics statement lists** (2026-12-21). With the right option taken out of every question the
app answers right, the app picked a wrong option 204 times; 160 of those had a worked set-up as their usual route. The
set-up was recognised and worked out, its answer was in no option, and the plain tool (a simpler model of the same
set-up, which is how the wrong options are made) matched a wrong one. Now, when a worked set-up recognised the question
but matches no option, neither the tool match nor the two-tool chain answers (164 of the 204 wrong picks are gone); the
Home page says which set-up gave which value and still shows the tools, and a formula picked by hand still answers. Two
set-ups that fired where they should not were fixed on the way (a horizontal throw read into a 30° launch, a
transformer voltage read from the wrong sentence). No answer changed on the real exams, exam_style or the benchmarks.
Mechanics statement lists get their own model (`mechFacts`): about 25 set-ups (free fall, throw up, horizontal launch,
push on a rough floor, crate that does not move, incline with friction, catch on ice, recoil, bounce off a wall, mass on
a spring, vertical circle, car on a curve, gravity at a height, elevator, carrying a load, spinning skater, projectile,
train phases, spring launch, Kepler and two moons, pulley with a disc, rolling race, car uphill, braking or speeding up
with constant acceleration) are worked out from the numbers given, and each sentence is checked against them: the value
is the sentence's last number, other numbers are conditions ("after 3.0 s", "when the displacement is 0.050 m"), and a
number agrees when it is within half a unit of its last digit. Plain sentences are checked against general facts that
hold for a kind of set-up whatever the bodies are (Newton's third law, constant velocity, uniform circular motion, only
gravity acting, no friction, damping, rolling without slipping, collisions, orbits, ropes pulling at an angle, static
friction), with "not" turned round; a claim about work is judged only by rules about work. It runs only on lists of
sentences, never on bare values. Set 71 (24 questions) went from 0 to 24 right. Two new mechanics statement sets were
written and key-checked independently (25/25 keys agreed each), avoiding set 71's set-ups: both scored 0 of 25 blind
with the old and the new code alike. On the first one, tuned afterwards, 9 of 25 are now right (83 sentences judged, all
right); on the second, kept as a hold-out, the general facts judged 9 sentences, 4 wrongly (banked curve, rotor wall,
"g = 9.82 m/s²" read as the deceleration); after fixing those it judges 7, all right, and answers none of its 25: most
of its set-ups (banked curve, wrench torque, seesaw, swing, ballistic pendulum, skydiver with drag) are not modelled.
Saved as exam_style sets 75 and 76: exam_style 1451 of 1808 right, 0 wrong; real exams and figures unchanged question by
question; benchmarks 64/5 and 32/2; statements, realvar and rewrites unchanged.

**Magnetism and induction statement models** (2026-12-20, in-syllabus topics only). Per claim, inside `clauseFacts`:
a rod on rails or a loop moving out of a field (emf, current, force, power, heat, opposes the motion, ∝ speed, external force
needed), a magnet falling through a copper tube, one long straight wire (field ∝ 1/r, circles, force on a moving charge,
numbers), the force on a wire at an angle, the torque on a current loop (NIAB sin θ, also without numbers), a coil in
B₀ sin ωt, a field changing at a steady rate, two ions accelerated through the same voltage (r ∝ √m); the Lenz, parallel
wire and circular-motion models were widened (zero-field point between two wires, current ratios, F/L formula options,
helix at an angle to the field, proton–electron pairs, formula options for r, T, K, f, ω checked with numbers). The claim
splitter keeps "both X and Y" and "if A is doubled and B is halved" together, splits "clockwise while entering and
counter-clockwise while leaving" into one claim per phase, and carries a leading "If …," condition into every claim.
Unanswered in-syllabus magnetism in exam_style went from 31 to 7. A blind hold-out of 25 new magnetism questions (one writer,
one independent key checker, 24 of 25 keys agreed, the last settled by hand) gave 10 right, 0 wrong blind; the version before
these models also gives 10, so the models built on the dev questions carried over nothing new. After fixing it gives 25 of
25 and is saved as exam_style set E64.

**Three electricity models for statement lists** (2026-12-20; the unanswered exam-style E&M statement lists were sorted by
set-up, and the three largest groups got a model each, built from the physics):
- *Capacitors* (`capFacts`): a plate capacitor changed with the battery still connected (V stays) or disconnected (Q stays):
  the gap made larger or smaller, a dielectric filling the gap, the plate area changed. Claims about C, Q, V, E, U and the
  work of the external force are checked as numbers ("stays 2.12 nC", "from 12.7 nJ to 38.2 nJ"), factors ("halves",
  "three times as large") or directions. Two capacitors in series or parallel on a battery: the charge, voltage and energy
  of each one (named by its capacitance), "each", the total and the equivalent capacitance, and which one stores more.
- *Bulb circuits* (`bulbFacts`): identical bulbs A, B, C (or bulbs marked "230 V, 60 W") in series and parallel across an
  ideal battery; a bulb unscrewed or short-circuited by a wire, in the set-up or in an option ("If bulb C is removed, …").
  Brightness is the power; claims about brighter, dimmer, goes out, unchanged, equally bright, currents and voltages,
  the total power and the battery current.
- *Point charges* (`pqFacts`): one charge, or two charges a distance d apart (numbers, or ±Q and d with k = Q = d = 1 for
  options like 4kQ/d): field size and direction and potential at the midpoint, the pair's potential energy, the work to
  bring a test charge in from infinity or take it away, whether a charge moved slightly off the midpoint is pushed back,
  and for one charge the field and potential when the distance doubles and the work as a test charge moves from r to 2r.
- In statement lists, a number is now matched within 6 % at most: "20 W" was read as one significant figure, so 24 W passed.

Results: exam_style 1225 → 1241 of 1459 right before the new set, none wrong; real exams and the figure set unchanged; the
hold-out benchmarks unchanged (58/4, 31/3; benchmark 2 went 30 → 31 with the capacitor model). A blind set of 25 new
E&M statement questions (keys checked independently, all agreed) gave 1 right and 1 wrong before any fix, and 5 right
and 0 wrong after the reading fixes it showed (cm, "bulbs, A and B,", "8.0 μF" in the capacitor test, work from
infinity, the 6 % limit). It is saved as exam_style set E63. Most of its questions are set-ups no model covers yet:
charges and wires in magnetic fields, induction, conductors, RC circuits.

**Two situation models for statement lists** (after round thirteen; the unanswered exam-style statement lists were sorted
by set-up, and the two largest groups that nothing read got a model of their own, built from the physics, not from the
questions):
- *Objects compared* (`compareFacts`): two or three objects in one set-up, such as helium and argon (or nitrogen) in equal
  rigid containers, or a solid cylinder, a hollow cylinder and a solid sphere rolling down the same incline. Each object is
  the same set-up with a few boxes changed (molar mass, degrees of freedom, shape factor I/(MR²)), so the scaling solver
  gives every quantity of one object as a factor of the other's, using the tools' own equations. It reads claims such as
  "greater for helium", "the two gases have the same pressure", "pA = pB", "Eint,A > Eint,B" (with "container A holds …"
  labels), "reaches the bottom first/last", "all three reach the bottom at the same time", and "the largest fraction of its
  kinetic energy is rotational". Claims joined by ", and" are all checked, "it" and "the hollow one" are resolved, and a
  qualifier in the claim must be in the box's name ("translational kinetic energy" is not the total). The best-ranked tool
  that can judge a claim decides it. Values given in the text count for every object, and two different values of one kind
  ("1.0 mol of helium and 2.0 mol of argon") turn the model off. The rolling tool got translational and rotational kinetic
  energy boxes.
- *Heat engine* (`engineFacts`): the heats, work and temperatures are read by their words (absorbs/takes from the hot,
  rejects/exhausts to the cold, delivers work) and completed with Q_h = W + Q_c. It judges "violates the first/second law",
  the efficiency (also "75 % of the Carnot efficiency", "greater than the Carnot efficiency"), work and heats, the entropy
  change of the universe, of each reservoir and of the working substance (zero per cycle), and what a reversible engine would
  deliver. Per-second powers are not compared with per-cycle energies, and a true claim with "because …" is left open.
On every exam-style question where they apply: 72 of 72 options judged right (objects) and 83 of 83 (engines). The exam-style
sets went from 1210 to 1225 right, none wrong; real exams and the figure set are unchanged, and the hold-out benchmarks give
58/4 and 30/3 (29/3 before).

**Generated scaling statements.** `node tools/sgen.js` writes "what happens to y when x is doubled" questions from the same
formulas (no AI): one input changes by 2, ½, 3 or 4 with the others kept the same, and the true factor comes from the formula
itself (only clean power laws are used). Two forms, in English and Danish: one change with 4–5 options built from typical
slips (the square forgotten, the root forgotten, the wrong direction, "unchanged"), and "In each statement only the quantity
named is changed" lists of "If the x is doubled, the y …" statements. The first run gave 132 right, 57 wrong and 730
unanswered of 919. The causes it found, all in the scaling check: constants such as g were used by name instead of value; a
box that only got a starting number was taken as "unchanged"; a lone box of the right kind was used for words that do not
name it (a period for "the time to the highest point"); the general rules judged "If … is halved" statements as if they
described the situation itself; "dropped from rest" was ignored; Danish wording was not read at all (now "Hvis A fordobles,
fordobles B", "vokser med en faktor", "ændres ikke" are put into English first); "unchanged" was accepted from a tool where the
changed box only reaches the claimed one through boxes with starting values (the radius of a circle and its period through
ω): now "unchanged" needs the two in one equation. Today **246 right, 19 wrong, 648 unanswered of 913**. The 19 still wrong
are mostly questions with no set-up sentence ("The length is halved. What happens to the period?") where the general physics
rules answer first, and set-ups no tool has (a car on a flat curve held by friction); a rule that dropped every tool without a
box for a quantity "kept the same" removed 7 of them but cost 46 right answers, so it was left out.

Each fix was kept only if the real exams, the figure set and every exam-style question gave the same answers as
before; the two benchmarks were scored, never looked at (58/4 and 29/3 wrong after, 58/4 and 28/3 before).

`node tools/factgen.js` is the statement generator. The app's physics situations (isothermal, adiabatic, rolling down
a slope, a charge in a magnetic field … 41 in all) are the ground truth: it takes real set-ups from the past exams and the
exam-style batches as seeds, writes every fact of the matching situation as sentences in many wordings (synonyms,
"goes up", lead-ins such as "During the process,", Danish), true and false, and reads each one back with the app's
statement reader. Today 48 438 of 48 438 sentences are read and judged right. The first run found 613 misjudged
("greater than zero" read as "zero") and 1 763 unread ("goes up", Danish "øges"); those were reader fixes.
`--save` assembles 331 statement lists from the sentences (`tests/statements_gen.json`); `node tests/statements.js`
runs them through the whole answer path: 309 right, 0 wrong, 22 not answered. The generator checks wordings, not physics:
a situation's facts are only as right as the table they come from.

Statement lists with numbers ("The work done per cycle is 180 J"): each sentence's words pick a box, and the tools for
the set-up check the value. A tool counts only when it uses every value the question gives, models the process the
question names (no constant-volume tool for "constant pressure"), reads at least two sentences and finds exactly one true
among sentences about the same box. On the exam-style statement lists this reads 37 number sentences, all right. A
list mixing number sentences and plain ones is answered when every statement gets a verdict.

Statements made of several claims ("the induced current is counter-clockwise and the ring repels the magnet") are split
into their claims; one false claim makes the statement false, and it is true only when every claim is. Three situation
models judge the claims: **Lenz's law** (from the set-up: the field's direction relative to the viewer, whether the flux
grows or shrinks, the phase the statement names such as entering, leaving or fully inside; then the current's
direction, its own field, constant or changing size, the force on the magnet or loop, a cut ring, energy), **two parallel
wires** (attract or repel, equal and opposite forces, "if one current is reversed") and **a charge circling in a
magnetic field** (how radius, period and kinetic energy change when the speed or the field changes; the force does no
work). On the exam-style questions these set-ups appear in, 98 of 106 are answered right and none wrong. A pipe that
narrows now reads "the narrow part" as section 2, and "30 kPa lower than" as the pressure difference.
`tools/factgen.js` also builds set-ups for these three models and works out the right answers itself, independently of
the app: 128 of 128 statements judged right.

`lab/formatcheck.js` checks that generated test questions look like real exam questions: each one is compared with all
198 real questions on its option format (value groups such as `v = 3.2 m/s`, bare formulas, sentences, relations, words),
its number of options, and how close its set-up is to the nearest real question. With `--rewrite` it writes a prompt that
recasts the questions that fit no real format, keeping their physics and key; the key is then checked again.

When no single tool matches an option, the app tries two tools in a row: a value one tool finds goes into an empty box of
the same kind in the next tool (a capacitor's energy, then the power of its discharge). Such an answer counts only when
the two tools together use every value the question gives, the second tool's result is the quantity asked for, exactly one
option matches, and the physics the question names (rolling, friction, a spring, drag, efficiency, a dielectric, internal
resistance, a collision) is modelled by one of the two tools. Since round thirteen the first step may come from any of the
top eight tools (Hooke's law gives k from "compressed 5.0 cm by a force of 20 N", then the spring launch gives the speed),
a step whose values contradict each other is tried once per value left out, and the second step is also tried without the
values the first one used up (a stone dropped 1.50 m in 0.90 s gives the planet's mass; the 0.90 s is then no orbit period).
Guards keep it honest: the value handed on must be positive and must change the answer, it must not be a given value read
again or a special value the question never names (an escape speed, a period), a box such as "power in the load" only takes
a value qualified the same way, the answer must not be a given value handed back or have two roots ("at which times …"),
and a net work over a cycle is never chained. Under the formula check (test numbers for symbols) only the old strict chain
runs.

`node tests/pdfstyle.js` turns every exam-style question answered right into what a copy from the exam PDF looks like
(symbols as doubled italic glyphs like 𝑣𝑣, "m/s2" and "⋅ 10-19" for lost superscripts, flattened subscripts, lines
wrapped mid-sentence, formula options without their fraction bars) and checks the answer stays the same: 948 of 966. The eighteen
left are mostly symbol options whose fraction bars are lost (`E = -G M m 2r`, `H = v02 sinθ 2g`) or uncertainties with a lost cube; they go unanswered, none wrong.
Text pasted from a chat or a markdown page (`3.20 m\` line breaks, `**bold**`, LaTeX such as `\frac{r^3}{GM}`) is
cleaned the same way.

`node tests/toolreport.js <set or file>` (an exam_style set such as `T26`, or a question file) says for each numeric
question the app does not answer whether the right tool was there and how far the student is from the answer:
the top tool shows the key with the values as read, a tool lower in the list does, a tool in the top five does after
moving or leaving out values (the moves are listed), or no tool in the top five can give it. Formula and statement
questions are listed as answered or not.

`node tests/paraphrase.js` checks that the answer does not hang on what the body is called. Every question
answered right is asked again five ways: twice with its people, vehicles and objects swapped (a skier becomes a
bike rider, a ball a parcel, a car a scooter), once with every body called "widget", and twice with other verbs
and quantity words ("tossed", "glides", "comes to a halt", "from a dead stop", "pace"): 1842 of 1850 stay right (the eight others go unanswered, none wrong). Ten more questions about bodies no tool names (a drone,
a dog, a trampoline jumper, a crane, two hockey players) went 6 of 10 blind and 10 of 10 after the fixes:
the tools that can work out what is asked from every number given now rank higher, whatever the words,
a tool that cannot work it out drops below one that can, and a tool whose boxes take every number given is
tried even when no word in the question names it.

New questions can also be written by the Gemini API (`lab/gemini.js`, kept out of the repository with its key).
Gemini writes a set from a prompt that says nothing about the app; by default it is shown 30 random past exam
questions and asked to follow the patterns that recur across the years, without copying any. A second call
solves every question again without the key, and only questions where both agree are kept. The app then
answers each as typed and as a PDF copy. Blind scores so far: 10 % (2 of 20, mixed, 5 wrong), 15 % (3 of 20, hard
multi-step, 1 wrong), 25 % (5 of 20, Danish only, 4 wrong) and 20 % (4 of 20, following past exam patterns, 4 wrong).
After fixing the general causes, the English sets stand at 90 %, 90 % and 70 %, none wrong. Those causes included
a full stop read as a unit ("0.120. At"), "μ_s" split in two, spaces in typed formulas, rolling bodies on
springs, Carnot engines given the rejected heat, internal resistance, and charges on a line or in a plane.

`node tests/pdfexam.js <folder with the exam PDFs>` runs the whole-exam PDF path on six past exams: each PDF is read with
the app's own reader (20–80 ms each), split into questions and answered. Today: 52 right, 1 partly right (four of five
options), none otherwise wrong; the other 61 are left for the reader, mostly because they need their figure. The app's
reader gives the same answers as the text macOS copies from the PDFs (85 of 170 for both through the question search).

`python3 tools/build_exams.py <exam folder> ./pdftext` (after `swiftc -O tools/pdftext.swift -o pdftext`) rebuilds `data/exams.json` from the PDFs, and
`python3 tools/embed_exams.py` copies it into the HTML, and `node tools/embed_similar.js` refreshes the past questions behind "This question looks like".

## Data and credits

Material constants (specific heats, latent heats, conductivities, resistivities, expansion
coefficients) and formulas follow OpenStax *University Physics* Volumes 1 and 2
(https://openstax.org/details/books/university-physics-volume-1), licensed CC BY 4.0.

## Licence

MIT, see `LICENSE`.
