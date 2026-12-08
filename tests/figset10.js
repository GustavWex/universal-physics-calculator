/* Set 10 for tests/figdescribe.js: written from outside the project, without access to the rules.
   [text with options, kind, panel data, key, reason for the key]. Keys checked by hand. */
module.exports = [
[`A block lies on a rough level floor. It is pushed by a hand to the right and moves to the right at constant velocity. Which of the arrows in the figure show forces acting on the block? (Select all that apply.)
A) A
B) B
C) C
D) D
E) E
F) F
G) G`, "arrows", {letters:"ABCDEFG", rows:{A:"down", B:"up", C:"right", D:"left", E:"up-right", F:"down-left", G:"down-right"}}, ["A","B","C","D"], "Forces on the block: weight (down), normal force (up), the push (right) and kinetic friction (left); the other arrows are not forces here."],

[`Consider a block sliding down a rough incline, with no rope or other applied force. Which arrows represent forces acting on the block? (Select all that apply.)
A) A
B) B
C) C
D) D
E) E
F) F
G) G`, "arrows", {letters:"ABCDEFG", rows:{A:"down", B:"perpendicular to the incline (away from it)", C:"up along the incline", D:"down along the incline", E:"into the incline", F:"up", G:"right"}}, ["A","B","C"], "Weight (down), normal force (perpendicular away from the incline) and kinetic friction (up along the incline, opposing the downward slide); the along-incline weight component is not a separate force."],

[`A block is pulled up a rough incline by a rope parallel to the incline and moves up the incline at constant speed. Which combination of arrows shows all the forces acting on the block?
A) A, B and C only
B) A, B, C and D
C) B, C and D only
D) A, B, C, D and E
E) A, C and D only`, "arrows", {letters:"ABCDEFG", rows:{A:"down", B:"perpendicular to the incline (away from it)", C:"up along the incline", D:"down along the incline", E:"into the incline", F:"up", G:"up-right"}}, ["B"], "Weight (down), normal force (perpendicular away), rope tension (up along the incline) and kinetic friction (down along the incline, since it moves up)."],

[`The ramp in the figure rises toward the left. A smooth block is held at rest on it by a purely horizontal force pressing the block against the ramp, and the block does not move. Which arrows show forces acting on the block? (Select all that apply.)
A) A
B) B
C) C
D) D
E) E
F) F
G) G`, "arrows", {letters:"ABCDEFG", rows:{A:"down", B:"perpendicular to the incline (away from it)", C:"left", D:"right", E:"up along the incline", F:"down along the incline", G:"into the incline"}}, ["A","B","C"], "Weight (down), normal force (perpendicular away), and the horizontal push toward the ramp, which for a ramp rising to the left is to the left; the surface is smooth so there is no friction."],

[`A block moves on a rough horizontal table. A rope over a pulley at the right edge connects it to a hanging mass, so the pull on the block is constant and directed to the right. The block is first sent to the left, slows down, stops for an instant and then moves back to the right; the hanging mass is heavy enough that the block does move back. Take the positive direction to be to the right. Which graph shows the acceleration a of the block as a function of time t?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) Graph E`, "steps", {letters:"ABCDE", q:"a", rows:{A:"3, 1", B:"-3, -1", C:"1, 3", D:"3, 3", E:"1, -1"}}, ["A"], "Moving left, friction acts right (same as the pull): large positive a; after turning, friction acts left and opposes the pull: smaller but still positive a."],

[`A crate is given a shove along a rough horizontal floor and is then pulled by a constant force directed to the left. It is observed that the crate first slides to the right, stops momentarily, and then slides back to the left (the pull exceeds the friction force). Choose the positive direction to be to the right. Which graph represents the acceleration a of the crate against time t?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) Graph E`, "steps", {letters:"ABCDE", q:"a", rows:{A:"3, 1", B:"-3, -1", C:"-1, -3", D:"-3, 3", E:"3, -1"}}, ["B"], "Moving right: pull and friction both point left, so a is large and negative; moving left: friction points right, so a is smaller in size but still negative."],

[`A block is launched up a rough incline, comes to rest for an instant, and then slides back down (the incline is steep enough that this happens). Assume the positive direction is down the incline. Which graph shows the acceleration a of the block as a function of time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) Graph E`, "steps", {letters:"ABCDE", q:"a", rows:{A:"-8, -3", B:"3, 8", C:"8, 3", D:"8, -3", E:"-3, -8"}}, ["C"], "Going up: gravity component and friction both point down the incline, so a is large and positive; going down: friction opposes, so a is smaller but still positive."],

[`The position of a particle is shown as a function of time in the graph. Which graph shows its velocity as a function of time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) None of the above`, "deriv", {g:"x", tp:"max 1, min 3, max 5", letters:"ABCD", rows:{A:{s:"+", z:"1, 3, 5"}, B:{s:"-", z:"1, 3, 5"}, C:{s:"+", z:"2, 4"}, D:{s:"-", z:"2, 4"}}}, ["A"], "x rises first so v starts positive, and v = 0 at the extrema t = 1, 3, 5."],

[`The graph shows the velocity of a cart along a track against time. Which of the following graphs could show the acceleration of the cart?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) None of the above`, "deriv", {g:"v", tp:"min 1, max 2.5", letters:"ABCD", rows:{A:{s:"+", z:"1, 2.5"}, B:{s:"-", z:"1, 2.5"}, C:{s:"-", z:"1.75"}, D:{s:"+", z:"1.75"}}}, ["B"], "v decreases toward its minimum at t = 1, so a starts negative; a = 0 at the extrema t = 1 and t = 2.5."],

[`The figure shows the position x of an object against time. Consider the graphs of its velocity. Which graph is the velocity?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) None of the above`, "deriv", {g:"x", tp:"min 2, max 4", letters:"ABCD", rows:{A:{s:"+", z:"2, 4"}, B:{s:"-", z:"3"}, C:{s:"+", z:"3"}, D:{s:"-", z:"1, 3"}}}, ["E"], "v must start negative (x falls first) and be zero at t = 2 and t = 4; no option has both the right sign and the right zeros."],

[`Two objects move along the x axis; the figure shows their positions against time, and the curves meet at time t0. Which statements about the interval from t = 0 to t = t0 are correct? (Select all that apply.)
A) They are at the same position at t0.
B) They have the same velocity at t0.
C) They have the same average velocity.
D) They have travelled the same distance.
E) They have the same average speed.
F) They have the same speed at t0.`, "twoxt", {start:true, cross:true, turn:"none", slope:"diff"}, ["A","C","D","E"], "Same start and same position at t0 give equal displacement and average velocity; with no turning, distance and average speed also agree; the slopes differ so velocity and speed at t0 differ."],

[`Two cars are observed on a straight road. Their position-time curves are drawn in the figure; both curves pass through x = 0 at t = 0 and cross again at t0. Which of the following statements are true? (Select all that apply.)
A) The cars are at the same position at t0.
B) The cars have the same velocity at t0.
C) The cars have the same average velocity from 0 to t0.
D) The cars have travelled the same distance from 0 to t0.
E) The cars have the same average speed from 0 to t0.`, "twoxt", {start:true, cross:true, turn:"one", slope:"diff"}, ["A","C"], "Equal displacement gives equal position and average velocity, but one car reverses and so travels farther (and has larger average speed); the slopes at t0 differ."],

[`Assume two particles move along a line, as shown by their position curves. The curves start at different positions, cross at t0, and at the crossing they have the same slope; neither particle ever reverses. Which statements are correct? (Select all that apply.)
A) They have the same position at t0.
B) They have the same velocity at t0.
C) They have the same speed at t0.
D) They have the same average velocity from 0 to t0.
E) They have the same displacement from 0 to t0.`, "twoxt", {start:false, cross:true, turn:"none", slope:"same"}, ["A","B","C"], "Crossing means equal position, equal slopes mean equal velocity and speed; different starts and equal end positions give different displacements and average velocities."],

[`Two blocks of different mass hang from a string over a frictionless, massless pulley and are released from rest. The heavier block is M and the lighter block is m. The arrows in each option are drawn with lengths proportional to the forces. Which option shows the correct free-body diagrams of the two blocks just after release?
A) Option A
B) Option B
C) Option C
D) Option D`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:6, hd:12, lu:6, ld:4}, B:{hu:12, hd:12, lu:4, ld:4}, C:{hu:4, hd:12, lu:12, ld:4}, D:{hu:6, hd:12, lu:4, ld:6}}}, ["A"], "Same tension on both blocks, smaller than Mg (M accelerates down) and larger than mg (m accelerates up); only A does this with consistent weights."],

[`It is observed that when two masses connected by a light string over an ideal pulley are let go from rest, the larger mass M moves down. Which pair of free-body diagrams (arrow lengths proportional to force) is consistent with this motion?
A) Option A
B) Option B
C) Option C
D) Option D`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:2, hd:6, lu:2, ld:2}, B:{hu:3, hd:6, lu:3, ld:2}, C:{hu:6, hd:6, lu:6, ld:2}, D:{hu:3, hd:6, lu:3, ld:3}}}, ["B"], "Tension is the same on both; it is less than the weight of M (net force down) and more than the weight of m (net force up)."],

[`Two masses, M and m, are suspended on either side of a frictionless pulley and released from rest. Neglect the mass of the string. Which diagram pair correctly gives the forces on each mass at the moment of release? (Arrow length is proportional to force.)
A) Option A
B) Option B
C) Option C
D) Option D`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:6, hd:6, lu:3, ld:3}, B:{hu:4, hd:6, lu:6, ld:3}, C:{hu:4, hd:6, lu:4, ld:6}, D:{hu:4, hd:6, lu:4, ld:3}}}, ["D"], "Equal tension (4) between the two weights (6 on M, 3 on m): M accelerates down, m accelerates up."],

[`A negatively charged particle is released from rest in the electric field shown and starts to move to the right. Which statements are correct? (Select all that apply.)
A) E(A) > E(B)
B) E(C) = E(D)
C) The field at C points to the right.
D) V(C) < V(D)
E) V(D) < V(C)
F) E(B) > E(A)`, "field", {q:"negative", mv:"right", rel:[["A","denser","B"],["C","equal","D"],["D","right","C"]]}, ["A","B","D"], "Negative charge moves right so the field points left; V decreases to the left, so V(C) < V(D) (C is left of D); line density gives E(A) > E(B) and E(C) = E(D)."],

[`A positive test charge released at rest in the field of the figure accelerates to the left. Point Q lies to the right of point R, and the lines are more crowded near Q than near P. Which statements are correct? (Select all that apply.)
A) E(P) > E(Q)
B) E(P) < E(Q)
C) V(R) < V(Q)
D) The field at Q points to the right.
E) A positive charge placed at R would be pushed to the right.`, "field", {q:"positive", mv:"left", rel:[["P","sparser","Q"],["Q","right","R"]]}, ["B","C"], "Positive charge moves left so the field points left and V decreases to the left: V(R) < V(Q); P is in sparser lines than Q so E(P) < E(Q)."],

[`An electron is released from rest in the field shown and moves to the left. Consider the points U, W and T. Which statements are true? (Select all that apply.)
A) E(W) > E(U)
B) V(T) > V(U)
C) V(U) > V(T)
D) The field at W points to the left.
E) The field at U points to the right.
F) E(U) > E(W)`, "field", {q:"negative", mv:"left", rel:[["U","denser","W"],["T","right","U"]]}, ["C","E","F"], "The electron moves left so the field points right; V decreases to the right so V(U) > V(T) (T is right of U); denser lines at U give E(U) > E(W)."],

[`The figure shows a planet moving on an elliptical orbit around its star. Velocity arrows are drawn at the marked points. Which point on the orbit is closest to the star?
A) Point A
B) Point B
C) Point C
D) Point D
E) Point E`, "orbit", {p:"D"}, ["D"], "Speed is greatest at the point closest to the star (Kepler's second law), and the velocity arrow is longest at D."],

[`A comet moves around the sun on the elliptical orbit shown; the sun is located at one of the two foci. The velocity arrows are longest near point B. Where is the sun?
A) At the focus nearest to B
B) At the centre of the ellipse
C) At the focus farthest from B
D) At point B itself
E) The sun cannot be placed from the information given`, "orbit", {p:"B"}, ["A"], "The comet moves fastest when it is closest to the sun, so the sun is at the focus on the side of B."],

[`The velocity arrows in the figure show the motion of a comet on an elliptical orbit around the sun, drawn longest at point F. Which of the following statements are correct? (Select all that apply.)
A) The sun is at the focus nearest to F.
B) The comet-sun distance is smallest at F.
C) The comet's kinetic energy is largest at F.
D) The comet's gravitational potential energy is largest at F.
E) The comet's angular momentum about the sun is largest at F.
F) The comet's speed is smallest at F.`, "orbit", {p:"F"}, ["A","B","C"], "Longest velocity means closest to the sun, with the sun at the nearer focus and maximal kinetic energy; potential energy is lowest there and angular momentum is constant."],

[`A spring of spring constant k, initially relaxed and of negligible mass, is held at both ends. End A is moved a distance ΔxA and end B a distance ΔxB in the directions shown. Which statements about the magnitude of the force are correct? (Select all that apply.)
A) The force on end A is k(ΔxA + ΔxB).
B) The force on end B is k(ΔxA + ΔxB).
C) The force on end A is kΔxA.
D) The force on end B is kΔxB.
E) The force on end A is larger than the force on end B.`, "spring", {a:"left", b:"right"}, ["A","B"], "The ends move apart, so the extension is ΔxA + ΔxB and the same force magnitude acts on both ends."],

[`A light spring with spring constant k starts relaxed. Both of its ends are then moved in the directions shown, end A by ΔxA and end B by ΔxB, where ΔxB is greater than ΔxA. What is the magnitude of the force on either end?
A) k(ΔxA + ΔxB)
B) k(ΔxB − ΔxA)
C) k(ΔxA − ΔxB)
D) kΔxB`, "spring", {a:"right", b:"right"}, ["B"], "Both ends move right, so the extension is ΔxB − ΔxA > 0 and the force magnitude is k(ΔxB − ΔxA)."],

[`Assume a relaxed massless spring with constant k is moved at both ends in the directions shown, and that ΔxA is greater than ΔxB. Which statements are correct? (Select all that apply.)
A) The force on end B has magnitude k(ΔxA − ΔxB).
B) The force on end A has magnitude k(ΔxA − ΔxB).
C) The force on end A has magnitude k(ΔxA + ΔxB).
D) The force on end A has magnitude kΔxA.
E) The spring is stretched.
F) The spring is compressed.`, "spring", {a:"left", b:"left"}, ["A","B","E"], "Both ends move left; A moves farther, so the length grows by ΔxA − ΔxB (stretched) and both ends feel force k(ΔxA − ΔxB)."]
];
