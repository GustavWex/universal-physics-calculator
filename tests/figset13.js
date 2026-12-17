/* Set 13 for tests/figdescribe.js: hold-out, scored blind before any fix (8 of 10 right, 0 wrong).
   [text with options, kind, panel data, key, reason for the key]. Keys checked by hand. */
module.exports = [
[`A crate is pulled up a rough ramp at constant speed by a rope that is parallel to the ramp. Which combination of arrows shows all the forces acting on the crate?
A) A, B and C only
B) A, C and D only
C) A, B, C and D
D) A, B, C, D and E
E) A, B, C, D and F`, "arrows", {"letters":"ABCDEF","rows":{"A":"up along the incline","B":"down along the incline","C":"down","D":"perpendicular to the incline (away from it)","E":"into the incline","F":"up"}}, ["C"], "Tension up the slope (A), kinetic friction down the slope (B), weight (C), normal force (D); E and F are not forces on the crate"],
[`A suitcase slides to the right on a rough level floor and slows down. Nobody touches it. Which arrows show forces acting on the suitcase? Choose all that apply.
A) Arrow A
B) Arrow B
C) Arrow C
D) Arrow D
E) Arrow E`, "arrows", {"letters":"ABCDE","rows":{"A":"up","B":"down","C":"right","D":"left","E":"up-right"}}, ["A","B","D"], "Normal force up (A), weight down (B), friction opposite to motion = left (D); no force in the direction of motion"],
[`A block is given a push up a rough ramp. It slides up, stops for a moment and then slides back down, because the ramp is steep enough. The direction up the ramp is taken as positive. Which graph shows the acceleration of the block against time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) Graph E`, "steps", {"letters":"ABCDE","q":"a","rows":{"A":"-7, -3","B":"-3, -7","C":"-7, -7","D":"7, 3","E":"-7, 3"}}, ["A"], "Both ways acceleration is down the ramp (negative); going up friction adds to gravity (larger), going down friction opposes gravity (smaller)"],
[`The figure shows the velocity of a cart against time. Which graph shows the acceleration of the cart?
A) Graph A
B) Graph B
C) Graph C
D) None of the graphs above`, "deriv", {"g":"v","tp":"max 0.5, min 2, max 3.5","letters":"ABC","rows":{"A":{"s":"-","z":"0.5, 2, 3.5"},"B":{"s":"+","z":"0.5, 2, 3.5"},"C":{"s":"+","z":"1.25, 2.75"}}}, ["B"], "a = dv/dt is zero at the max/min of v (0.5, 2, 3.5) and positive at t = 0 because v is rising toward its first maximum"],
[`The figure shows the positions of two skaters against time. Which of the following statements are correct? Choose all that apply.
A) They are at the same position at t0.
B) They have the same velocity at t0.
C) They have the same average velocity between t = 0 and t0.
D) They have travelled the same distance between t = 0 and t0.
E) They have the same speed at t0.`, "twoxt", {"start":true,"cross":true,"turn":"none","slope":"diff"}, ["A","C","D"], "Same start and same position at t0 gives same displacement, hence same average velocity; no turning so same distance; slopes differ at t0 so velocity and speed differ"],
[`Two blocks of unequal mass hang on a light rope over a frictionless pulley and are released from rest. Which option shows correct free-body diagrams (arrow lengths show force sizes) for the two blocks just after release?
A) Diagram A
B) Diagram B
C) Diagram C
D) Diagram D`, "fbd", {"H":"M","L":"m","letters":"ABCD","rows":{"A":{"hu":4,"hd":6,"lu":4,"ld":3},"B":{"hu":6,"hd":6,"lu":3,"ld":3},"C":{"hu":3,"hd":6,"lu":3,"ld":3},"D":{"hu":4,"hd":3,"lu":4,"ld":6}}}, ["A"], "Tension equal on both (4), heavy mass has net force down (6 > 4), light mass net force up (4 > 3), and the heavy weight arrow is the longer; with M = 2m a = g/3 on both"],
[`The figure shows the electric field lines in a region and some marked points. A positive particle is released from rest and starts to move to the right. Which of the following statements is correct?
A) E(A) < E(B)
B) E(A) > E(B)
C) V(C) < V(D)
D) E(C) > E(D)
E) The field at C points to the left.`, "field", {"q":"positive","mv":"right","rel":[["A","denser","B"],["C","equal","D"],["D","right","C"]]}, ["B"], "Denser lines at A means E(A) > E(B); field points right, so V falls to the right and V(C) > V(D); E(C) = E(D)"],
[`The figure shows the electric field lines of some charges. A negative particle is released from rest at Q and starts to move to the left. Which of the following statements is correct?
A) The field at Q points to the left.
B) E(P) > E(Q)
C) E(P) < E(Q)
D) A negative charge at Q is pushed to the right.
E) A positive charge at Q is pushed to the left.`, "field", {"q":"negative","mv":"left","rel":[["P","sparser","Q"]]}, ["C"], "Negative charge moves opposite to the field so the field at Q points right; P has sparser lines so E(P) < E(Q); the negative charge goes left and a positive one right"],
[`The figure shows a comet on an elliptical orbit around a star, with its velocity arrows drawn at the marked points. Where is the star?
A) At the focus of the ellipse that is nearer to the point where the arrows are longest.
B) At the focus of the ellipse that is farther from the point where the arrows are longest.
C) At the centre of the ellipse.
D) At the point where the arrows are longest.
E) At the point of the orbit opposite to the longest arrows.`, "orbit", {"p":"D"}, ["A"], "Speed is highest at closest approach (periapsis); the star sits at the focus nearer to that point"],
[`A light spring is held by two hands, one at each end. The figure shows how the two ends are moved by the distances ΔxA (end A) and ΔxB (end B), starting from the relaxed spring, and the spring constant is k. What are the sizes of the forces on the ends of the spring?
A) kΔxA on end A and kΔxB on end B
B) k(ΔxA + ΔxB) on both ends
C) k(ΔxB − ΔxA) on both ends
D) k(ΔxA + ΔxB)/2 on each end
E) kΔxA on end A and k(ΔxA + ΔxB) on end B`, "spring", {"a":"left","b":"right"}, ["B"], "Ends move apart so the spring is stretched by ΔxA + ΔxB; a light spring pulls with the same force k(ΔxA + ΔxB) on both ends"],
];
