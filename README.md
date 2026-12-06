# Universal Physics Calculator

**An offline calculator for DTU 10060 Fysik (Polyteknisk grundlag).**
Every calculation type from the exams in one HTML file, showing the working for each answer
rather than just the number. It runs in any browser with the network switched off.

**[Open it in your browser](https://gustavwex.github.io/universal-physics-calculator/)**, or
download [`universal-physics-calculator.html`](universal-physics-calculator.html) and
double-click it.

> A study aid. Not affiliated with or endorsed by DTU. Check every answer against your own working.

## What it does

- **Paste a question, get the tool.** Paste the question text (Danish or English, straight from the
  exam PDF). The app ranks the tools, pulls the numbers with units out of the text (`242 tons`,
  `280 km/h`, `0.13 mC`, `5.97 ⋅1024 kg`, `20.0 ℃`), places them in the right boxes using the words
  around each number, and solves. Phrases such as *from rest*, *slides down*, *boil*, *diatomic*,
  *2 engines, each …* and *halfway up* are understood.
- **Options written with symbols.** `I = 2mg Bl`, `1/3 aT2`, `T = 2π√m k`: each option is read as a
  formula (the PDF loses the fraction bars, so `mg Bl` is read as mg/(Bl)) and checked by putting test
  numbers in for the symbols and solving the same situation with the tools. Natural-scale questions are
  checked by the units of each option.
- **Worked situations and statement questions.** Two-step questions the single tools do not reach
  (ice melting in water, a ball thrown up and one dropped, the centre of mass of pushed blocks, energy
  shared after a split, a mass whirled on a fibre) are worked out directly. Statement questions are
  judged by physics rules: equal impulses in an interaction, entropy in reversible and free expansions,
  the signs of Q, W and ΔU in each gas process, a throw with air resistance, a charge moving along a wire,
  whether an engine or refrigerator can work within the Carnot limits, and whether a new measurement agrees
  with an earlier series.
- **Says when the figure is needed.** When the data are in a figure, a table or the previous question,
  the app says so instead of guessing, and points to the graph reader. A follow-on question with no set-up
  of its own ("What is the period of the pendulum?") is flagged so you paste the previous question too.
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
- **Practice on past exams.** The Practice tab holds the 2017, 2024, 2025 and 2026 sets with their
  answer keys; the December 2024 training exam and the 2017 exams are there in English and in Danish. Tick an answer, press Check, keep a running score, or send the question to the
  calculator to see what it would pick.
- **Questions with a graph.** The graph reader (Kinematics tab) takes a screenshot of the graph: paste
  it (also straight into the question box), click two ticks on each axis, click the corners of the curve.
  It gives slopes, areas and values the way the graph asks: distance from v–t, velocity from a–t,
  impulse from F–t, work and heat for every step of a pV cycle (and whether it is an engine or a
  refrigerator), launch speed and angle from a trajectory. Corner points can also be typed. Only the
  boxes the chosen kind of graph uses are shown, named in its own quantities (p₀ for F–t, x₀ for v–t, …).
- **Type the symbols you know.** Write `m = 70 kg, v1 = 45 km/h, v2 = 30 km/h, dh = 5 m` and the app
  finds the formulas that contain those symbols, solves for what is missing and shows the most likely
  answer. Add `W = ?` to say what you want.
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
209 exam-style practice questions.

## How to use

Download `universal-physics-calculator.html` and open it in any browser. Nothing is loaded from the
network and nothing is stored: reloading resets it. Press `/` to jump to the question box.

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

`node tests/exam_style.js` runs 91 more questions in the exam's own mix: numbers, options with
symbols, statements, several correct answers, Danish, and questions that need their figure (these
count as handled when the app says so and does not guess). The second batch of 30 was written after
the first was tuned, to see how the fixes carry over: it scored 53 % blind (16 of 30, 4 wrong) and
97 % after fixing the general causes. A third batch of 20, written after that, scored 80 % blind (16 of 20, 1 wrong) and 100 % after
fixing the causes. Today: all 91 handled, none wrong.

`python3 tools/build_exams.py <exam folder> ./pdftext` (after `swiftc -O tools/pdftext.swift -o pdftext`) rebuilds `data/exams.json` from the PDFs, and
`python3 tools/embed_exams.py` copies it into the HTML.

## Data and credits

Material constants (specific heats, latent heats, conductivities, resistivities, expansion
coefficients) and formulas follow OpenStax *University Physics* Volumes 1 and 2
(https://openstax.org/details/books/university-physics-volume-1), licensed CC BY 4.0.

## Licence

MIT, see `LICENSE`.
