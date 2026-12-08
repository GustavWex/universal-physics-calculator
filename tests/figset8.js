/* Set 8 for tests/figdescribe.js: written from outside the project, without access to the rules.
   [text with options, kind, panel data, key, reason for the key]. Keys checked by hand. */
module.exports = [
[`A block slides down a rough incline. Which of the arrows in the figure show forces that act on the block? Select all that apply.
A) Arrow A
B) Arrow B
C) Arrow C
D) Arrow D
E) Arrow E
F) Arrow F`, "arrows", {letters:"ABCDEF", rows:{A:"up along the incline", B:"down", C:"perpendicular to the incline (away from it)", D:"down along the incline", E:"into the incline", F:"up"}}, ["A","B","C"], "Gravity (down), normal force (perpendicular away), kinetic friction (up along incline, opposing the motion down)."],

[`A box is pulled up a smooth (frictionless) incline by a rope parallel to the incline. Which arrows together show all the forces acting on the box?
A) A, C and D only
B) A, B, C and D
C) A, B and D only
D) C, D and E only
E) A, C, D and E
F) A and C only`, "arrows", {letters:"ABCDE", rows:{A:"up along the incline", B:"down along the incline", C:"down", D:"perpendicular to the incline (away from it)", E:"into the incline"}}, ["A"], "Tension (up along incline), gravity (down), normal force (perpendicular away); no friction on a smooth incline."],

[`A sled is pulled to the right along a rough level floor at constant speed by a rope that makes an angle with the floor. Which of the arrows show forces acting on the sled? Select all that apply.
A) Arrow A
B) Arrow B
C) Arrow C
D) Arrow D
E) Arrow E
F) Arrow F
G) Arrow G`, "arrows", {letters:"ABCDEFG", rows:{A:"up", B:"down", C:"up-right", D:"left", E:"right", F:"down-left", G:"up-left"}}, ["A","B","C","D"], "Normal force up, gravity down, rope tension up-right, friction left (opposing the motion to the right)."],

[`A crate is given a push and then released, so that it slides up a rough incline. At the moment shown it is still moving up, and nobody is pushing it any more. Which arrows show the forces acting on the crate? Select all that apply.
A) Arrow A
B) Arrow B
C) Arrow C
D) Arrow D
E) Arrow E
F) Arrow F`, "arrows", {letters:"ABCDEF", rows:{A:"up along the incline", B:"down along the incline", C:"down", D:"perpendicular to the incline (away from it)", E:"into the incline", F:"up"}}, ["B","C","D"], "Friction opposes upward motion (down along incline), gravity (down), normal force (perpendicular away); there is no force up the incline once released."],

[`A block on a rough horizontal table is connected by a rope over a pulley at the right edge of the table to a hanging mass. The block is given a push to the left, moves away from the pulley, stops for an instant and then moves back toward the pulley. The pull from the rope is constant and is larger than the friction force. Take the positive direction to be to the right. Which graph shows the acceleration of the block as a function of time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) Graph E`, "steps", {letters:"ABCDE", q:"a", rows:{A:"4, 2", B:"-4, -2", C:"2, 4", D:"-2, -4", E:"4, -2"}}, ["A"], "Moving left: rope (right) and friction (right) add, a = +4; moving right: rope minus friction, a = +2; both positive."],

[`A block is given a push up a rough incline. It slides up, stops for an instant and then slides back down; the incline is steep enough for this. Take the positive direction to be down along the incline. Which graph shows the acceleration of the block as a function of time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) Graph E
F) Graph F`, "steps", {letters:"ABCDEF", q:"a", rows:{A:"-7, -3", B:"-3, -7", C:"7, 3", D:"-7, 3", E:"7, -3", F:"3, 7"}}, ["C"], "Going up: g sin(theta) + friction part, down the incline (+7); going down: g sin(theta) minus friction part (+3); both along +."],

[`A box on a rough floor is acted on by a constant horizontal force directed to the left, which is larger than the friction force. The box starts out moving to the right, stops for an instant and then moves to the left. Take the positive direction to be to the right. Which graph shows the acceleration of the box as a function of time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) Graph E`, "steps", {letters:"ABCDE", q:"a", rows:{A:"5, 2", B:"-5, -2", C:"-2, -5", D:"-5, 2", E:"2, -5"}}, ["B"], "Moving right: force and friction both point left (-5); moving left: friction opposes the force (-2); both negative, first larger."],

[`The figure shows the velocity v of a cart as a function of time t. Which graph shows the acceleration a of the cart as a function of time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) None of the above`, "deriv", {g:"v", tp:"max 0.5, min 2, max 3.5", letters:"ABCD", rows:{A:{s:"+", z:"0.5, 2, 3.5"}, B:{s:"-", z:"1, 2.5, 4"}, C:{s:"-", z:"0.5, 2, 3.5"}, D:{s:"+", z:"1, 2.5, 4"}}}, ["A"], "a = dv/dt is zero at the extrema of v (0.5, 2, 3.5) and positive at the start because v is rising toward the first maximum."],

[`The figure shows the position x of a skier along a straight track as a function of time t. Which graph shows the velocity v of the skier as a function of time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) None of the above`, "deriv", {g:"x", tp:"min 1, max 2.5, min 4", letters:"ABCD", rows:{A:{s:"+", z:"1, 2.5, 4"}, B:{s:"-", z:"1.5, 3, 4.5"}, C:{s:"+", z:"0.5, 2, 3.5"}, D:{s:"-", z:"0.5, 2, 3.5"}}}, ["E"], "v = dx/dt must be negative at the start and zero at t = 1, 2.5, 4; no graph has both."],

[`The figure shows the position x of a sled as a function of time t. Which graph shows the velocity v of the sled as a function of time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) None of the above`, "deriv", {g:"x", tp:"max 1.5, min 3", letters:"ABCD", rows:{A:{s:"+", z:"1.5, 3"}, B:{s:"-", z:"1.5, 3"}, C:{s:"+", z:"1, 2.5"}, D:{s:"-", z:"1, 2.5"}}}, ["A"], "x rises at the start so v > 0 initially, and v = 0 at the maximum (1.5) and minimum (3) of x."],

[`The figure shows the positions x of two carts as functions of time t. Both carts start at x = 0 at t = 0, and the curves cross at the time t0. Which statements are true? Select all that apply.
A) The carts are at the same position at t0.
B) The carts have the same velocity at t0.
C) The carts have the same average velocity from t = 0 to t0.
D) The carts have travelled the same distance from t = 0 to t0.
E) The carts have the same average speed from t = 0 to t0.
F) The carts have the same speed at t0.`, "twoxt", {start:true, cross:true, turn:"none", slope:"diff"}, ["A","C","D","E"], "Same start and same position at t0 gives equal displacement and average velocity; with no turning, distance and average speed are equal too; slopes differ so velocities and speeds differ."],

[`The figure shows the positions x of two boxes as functions of time t. Both start at x = 0 at t = 0 and the curves cross at the time t0. Which statements are true? Select all that apply.
A) The boxes are at the same position at t0.
B) The boxes have the same velocity at t0.
C) The boxes have the same average velocity from t = 0 to t0.
D) The boxes have travelled the same distance from t = 0 to t0.
E) The boxes have the same average speed from t = 0 to t0.`, "twoxt", {start:true, cross:true, turn:"one", slope:"diff"}, ["A","C"], "Equal displacement over the same time gives equal average velocity; one box turns back so it travels farther and has a larger average speed; slopes differ."],

[`The figure shows the positions x of two sleds as functions of time t. Both start at x = 0 at t = 0 and the curves cross at the time t0. Which statements are true? Select all that apply.
A) The sleds are at the same position at t0.
B) The sleds have the same velocity at t0.
C) The sleds have the same average velocity from t = 0 to t0.
D) The sleds have travelled the same distance from t = 0 to t0.
E) The sleds have the same average speed from t = 0 to t0.
F) The velocities of the sleds at t0 have opposite signs.`, "twoxt", {start:true, cross:true, turn:"one", slope:"opp"}, ["A","C","F"], "Same displacement in the same time gives equal average velocity; slopes at t0 are opposite; the sled that turned back travelled farther, so distance and average speed differ."],

[`Two blocks of masses M and m (M > m) hang from a light string over a frictionless pulley and are released from rest. Which pair of free-body diagrams correctly shows the forces on the two blocks just after release? (The arrow lengths are proportional to the magnitudes of the forces.)
A) Diagram A
B) Diagram B
C) Diagram C
D) Diagram D`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:3, hd:6, lu:3, ld:2}, B:{hu:6, hd:6, lu:2, ld:2}, C:{hu:3, hd:2, lu:3, ld:6}, D:{hu:3, hd:6, lu:2, ld:3}}}, ["A"], "Same tension on both; heavy block accelerates down so Mg > T, light block accelerates up so T > mg (6 > 3 > 2, with T = 2Mmg/(M+m) = 3)."],

[`In an Atwood machine, two blocks of different masses are connected by a light string over a frictionless, massless pulley and are released from rest. Which pair of free-body diagrams is correct? (The arrow lengths are proportional to the magnitudes of the forces.)
A) Diagram A
B) Diagram B
C) Diagram C
D) Diagram D`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:4, hd:6, lu:4, ld:4}, B:{hu:4, hd:6, lu:4, ld:3}, C:{hu:4, hd:3, lu:4, ld:6}, D:{hu:6, hd:6, lu:3, ld:3}}}, ["B"], "T equal on both; Mg > T > mg; with Mg = 6 and mg = 3, T = 4, giving heavy (4 up, 6 down), light (4 up, 3 down)."],

[`Two blocks of masses M and m (M > m) are connected by a light string over a frictionless pulley and are released from rest. Which pair of free-body diagrams is correct? (The arrow lengths are proportional to the magnitudes of the forces.)
A) Diagram A
B) Diagram B
C) Diagram C
D) Diagram D`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:12, hd:12, lu:4, ld:4}, B:{hu:4, hd:12, lu:4, ld:4}, C:{hu:6, hd:12, lu:6, ld:4}, D:{hu:6, hd:12, lu:12, ld:4}}}, ["C"], "Same tension T on both blocks, 12 > T > 4; with Mg = 12 and mg = 4, T = 6."],

[`The figure shows electric field lines and several marked points. The charged particle shown is released from rest and starts to move in the direction indicated in the figure. The equipotential surfaces are vertical in the figure. Which statements are true? Select all that apply.
A) E(A) > E(B)
B) E(A) < E(B)
C) E(C) = E(D)
D) V(C) > V(D)
E) V(C) < V(D)
F) The field at C points to the left.
G) The field at C points to the right.
H) V(A) = V(B)`, "field", {q:"positive", mv:"right", rel:[["A","denser","B"],["C","equal","D"],["D","right","C"]]}, ["A","C","D","G"], "Positive charge moves along E, so E points right; denser lines at A means E(A) > E(B); equal density gives E(C) = E(D); V falls along E, and D is to the right of C so V(C) > V(D)."],

[`The figure shows electric field lines and several marked points. The charged particle shown is released from rest and starts to move in the direction indicated in the figure. The equipotential surfaces are vertical in the figure. Which statements are true? Select all that apply.
A) E(B) > E(A)
B) E(B) < E(A)
C) V(C) > V(D)
D) V(C) < V(D)
E) The field at D points to the left.
F) The field at D points to the right.
G) V(D) > V(C)`, "field", {q:"negative", mv:"left", rel:[["B","sparser","A"],["C","left","D"],["A","above","B"]]}, ["B","C","F"], "Negative charge moves opposite to E, so E points right; sparser lines at B gives E(B) < E(A); V decreases along E, so the point C on the left has higher V than D."],

[`The figure shows electric field lines and several marked points. The charged particle shown is released from rest and starts to move in the direction indicated in the figure. The equipotential surfaces are vertical in the figure. Which statements are true? Select all that apply.
A) E(C) > E(D)
B) E(C) < E(D)
C) V(E) = V(F)
D) V(B) > V(A)
E) V(B) < V(A)
F) The field at A points to the right.
G) The field at A points to the left.`, "field", {q:"positive", mv:"left", rel:[["C","denser","D"],["E","samex","F"],["B","right","A"]]}, ["A","C","D","G"], "Positive charge moves left so E points left; denser lines at C gives E(C) > E(D); same horizontal position means equal V; V falls along E (to the left), so V(B) on the right is higher than V(A)."],

[`A planet moves on an elliptical orbit around its sun. Several points on the orbit are marked, and the velocity of the planet is drawn as an arrow at each point. The planet moves fastest at one of the marked points, where the arrow is longest. Where is the sun located?
A) At the centre of the ellipse
B) At the focus closest to the point where the velocity arrow is longest
C) At the focus farthest from the point where the velocity arrow is longest
D) At the point where the velocity arrow is longest
E) At the point where the velocity arrow is shortest`, "orbit", {p:"D"}, ["B"], "Speed is greatest at the point closest to the sun (perihelion), so the sun is at the focus nearest that point."],

[`A satellite orbits the Earth on an elliptical path. Points A to H are marked on the orbit, and the satellite's velocity is shown as an arrow at each point. Which of the following statements about the position of the Earth is correct?
A) The Earth is at the centre of the ellipse.
B) The Earth is at the focus nearer to the point where the satellite is fastest.
C) The Earth is at the focus farther from the point where the satellite is fastest.
D) The Earth is at the point where the satellite is fastest.
E) The Earth is at the point where the satellite is slowest.`, "orbit", {p:"F"}, ["B"], "By angular momentum conservation the satellite is fastest at closest approach, so the Earth is at the focus nearest that point."],

[`A comet moves around a star on an elliptical orbit with points A to H marked on it. The velocity of the comet is drawn as an arrow at each point. Which marked point is closest to the star?
A) Point A
B) Point B
C) Point C
D) Point D
E) Point E
F) Point F
G) Point G
H) Point H`, "orbit", {p:"H"}, ["H"], "The comet moves fastest at closest approach to the star, which is where the arrow is longest (point H)."],

[`A spring is held at both ends. End A (the left end) is moved by an amount ΔxA and end B (the right end) is moved by an amount ΔxB, in the directions shown in the figure. The spring has spring constant k and negligible mass. What is the magnitude of the force on end A?
A) kΔxA
B) kΔxB
C) k(ΔxA + ΔxB)
D) k(ΔxB − ΔxA)
E) k(ΔxA − ΔxB)
F) k(ΔxA + ΔxB)/2
G) Zero`, "spring", {a:"left", b:"right"}, ["C"], "End A moves left and end B right, so the spring is stretched by ΔxA + ΔxB; force = k times the change in length."],

[`A spring is held at both ends. End A (the left end) is moved by an amount ΔxA and end B (the right end) is moved by an amount ΔxB, in the directions shown in the figure, where ΔxB > ΔxA. The spring has spring constant k and negligible mass. What is the magnitude of the force on end B?
A) kΔxA
B) kΔxB
C) k(ΔxA + ΔxB)
D) k(ΔxB − ΔxA)
E) k(ΔxA − ΔxB)
F) k(ΔxA + ΔxB)/2
G) Zero`, "spring", {a:"right", b:"right"}, ["D"], "Both ends move right, B farther, so the spring is stretched by ΔxB − ΔxA; the force magnitude is the same at both ends."],

[`A spring is held at both ends. End A (the left end) is moved by an amount ΔxA and end B (the right end) is moved by an amount ΔxB, in the directions shown in the figure, where ΔxA > ΔxB. The spring has spring constant k and negligible mass. What is the magnitude of the force on end A?
A) kΔxA
B) kΔxB
C) k(ΔxA + ΔxB)
D) k(ΔxB − ΔxA)
E) k(ΔxA − ΔxB)
F) k(ΔxA + ΔxB)/2
G) Zero`, "spring", {a:"left", b:"left"}, ["E"], "Both ends move left, A farther, so the spring is stretched by ΔxA − ΔxB (positive since ΔxA > ΔxB)."]
];
