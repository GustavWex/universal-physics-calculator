/* Hand labels for every real exam question: topic letter and form, read from the question text (2026-12-20).
   Topics: U measurement, uncertainty, dimensions · K kinematics · N forces, Newton, circular motion · E work, energy, power
   · P momentum, collisions · R rotation, torque, angular momentum · O oscillations · G gravitation, orbits · F fluids
   · H heat, calorimetry, conduction · I ideal gas, kinetic theory · D gas processes, first law, pV cycles
   · S engines, refrigerators, entropy · Q electrostatics · C circuits, resistance · M magnetic fields and forces · L induction
   Forms: num (one number), num2 (two numbers asked), sym (formula options), stat1 (sentences, one true), statN (sentences,
   several true), rel (sign or relation options such as IA > IB), graph (pick a graph), pick (pick an arrow, force or label
   from the figure), word (short word options) */
module.exports = `
2026-06 Q2 K num|Q3 K num2|Q4 K sym|Q5 N pick|Q6 U num|Q7 N graph|Q8 K statN|Q9 E num|Q10 P num|Q11 R rel|Q12 R num|Q13 R word
2025-12 Q2 K num|Q3 K pick|Q4 U sym|Q5 U statN|Q6 N pick|Q7 N num|Q8 E num|Q9 R pick|Q10 H num|Q11 I num|Q12 I rel|Q13 D rel|Q14 S rel|Q15 D statN|Q16 Q num2|Q17 Q statN|Q18 Q num|Q19 Q statN|Q20 M num|Q21 M statN|Q22 M rel|Q23 L statN|Q24 L num
2025-06 Q2 U word|Q3 U num|Q4 K num|Q5 K sym|Q6 K graph|Q7 N num|Q8 N num|Q9 N num|Q10 E num|Q11 P num|Q12 P stat1|Q13 R statN|Q14 H num|Q15 H num|Q16 D statN|Q17 D num|Q18 D num|Q19 S stat1|Q20 Q stat1|Q21 Q pick|Q22 Q statN|Q23 M stat1|Q24 L statN|Q25 L statN
2024-12 Q1 K num|Q2 U num|Q3 U statN|Q4 O num|Q5 N graph|Q6 N sym|Q7 N statN|Q8 P stat1|Q9 G pick|Q10 R rel|Q11 H pick|Q12 I num|Q13 S num|Q14 D statN|Q15 D num|Q16 S sym|Q17 S num|Q18 S statN|Q19 C num|Q20 Q sym|Q21 M statN|Q22 M stat1|Q23 M num|Q24 M sym|Q25 M statN|Q26 L statN
2024-12-training Q1 U num|Q2 K num|Q3 K num|Q4 K pick|Q5 N pick|Q6 E num|Q7 E graph|Q8 N num|Q9 N num|Q10 G num|Q11 R num|Q12 R sym|Q13 H num|Q14 S num|Q15 D rel|Q16 D num|Q17 D num|Q18 Q statN|Q19 M num|Q20 M pick
2024-05 Q1 U num|Q2 U rel|Q3 K num|Q4 K pick|Q5 K pick|Q6 U sym|Q7 N pick|Q8 N stat1|Q9 N stat1|Q10 N stat1|Q11 P pick|Q12 R graph|Q13 R sym|Q14 N num
2017-05 Q1 K graph|Q2 K stat1|Q3 G num|Q4 N num|Q5 N num|Q6 P statN|Q7 P num|Q8 R sym|Q9 O sym|Q10 R num|Q11 R num|Q12 R sym|Q13 H num|Q14 D statN|Q15 S statN
2017-08 Q1 K sym|Q2 K statN|Q3 K sym|Q4 N pick|Q5 F num|Q6 N sym|Q7 P statN|Q8 P sym|Q9 R sym|Q10 N sym|Q11 R graph|Q12 D word|Q13 D num|Q14 D rel|Q15 S num
`.trim().split("\n").reduce((o, line) => { const exam = line.split(" ")[0];
  line.slice(exam.length + 1).split("|").forEach(x => { const [q, t, f] = x.trim().split(/\s+/); o[exam + " " + q] = { topic: t, form: f }; }); return o; }, {});
