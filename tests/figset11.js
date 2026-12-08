/* Set 11 for tests/figdescribe.js: written from outside the project, without access to the rules.
   [text with options, kind, panel data, key, reason for the key]. Keys checked by hand. */
module.exports = [
// ---------- arrows ----------
[`A block of mass 3.0 kg slides down a rough incline. Nothing else touches the block: there is no rope and no push. The figure shows several arrows A to F. Which arrows show forces that act on the block?
A) A, B and C only
B) A, B, C and D
C) A, B and D only
D) A, C and E only
E) B, C and F only`, "arrows", {letters:"ABCDEF", rows:{A:"down", B:"perpendicular to the incline (away from it)", C:"up along the incline", D:"down along the incline", E:"into the incline", F:"up"}}, ["A"], "Block sliding down a rough incline feels gravity (down), normal force (perpendicular away) and kinetic friction (up along incline); no force 'down the incline' exists by itself."],

[`A 4.0 kg box is pulled up a rough incline (angle 25 degrees, mu = 0.30) by a rope parallel to the incline. The pull is 30 N and the box moves up the incline. Which arrows show forces acting on the box? Select all that apply.
A) Arrow A
B) Arrow B
C) Arrow C
D) Arrow D
E) Arrow E
F) Arrow F`, "arrows", {letters:"ABCDEF", rows:{A:"up", B:"down along the incline", C:"down", D:"up along the incline", E:"perpendicular to the incline (away from it)", F:"into the incline"}}, ["B","C","D","E"], "Gravity = C (down), friction down along incline = B (box moves up), rope tension up along incline = D, normal force = E."],

[`A crate of 12 kg is dragged to the right over a rough floor. The rope makes an angle of 30 degrees above the horizontal and the crate moves to the right. Which arrows show all the forces on the crate?
A) A, B and C only
B) A, B, C and D only
C) A, B, C, D and E
D) B, C, D and E only
E) A, B, C, D and F`, "arrows", {letters:"ABCDEFG", rows:{A:"up", B:"down", C:"up-right", D:"left", E:"right", F:"down-left", G:"down-right"}}, ["B"], "Normal (up, A), weight (down, B), rope tension (up-right, C), friction opposing motion (left, D); no extra forward force."],

[`An ice puck of 0.50 kg slides to the right with speed 2.0 m/s on a smooth, level ice surface. There is no rope. Which arrows show the forces on the puck?
A) A only
B) A and B only
C) A, B and C only
D) A, B and D only
E) B and C only`, "arrows", {letters:"ABCDE", rows:{A:"up", B:"down", C:"right", D:"left", E:"up-right"}}, ["B"], "Smooth surface: only weight (down) and normal force (up); no friction and no force in the direction of motion."],

// ---------- steps ----------
[`A block of 2.0 kg lies on a rough horizontal table (mu_k = 0.20, g = 9.8 m/s^2). A constant horizontal force of 6.0 N pulls it to the right. At the start the block is moving to the left, it stops for a moment, and then it moves to the right. Take the positive direction to the right. Which graph shows the acceleration a of the block as a function of time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) Graph E`, "steps", {letters:"ABCDE", q:"a", rows:{A:"1.04, 4.96", B:"-4.96, -1.04", C:"4.96, 1.04", D:"4.96, -1.04", E:"4.96, 4.96"}}, ["C"], "Moving left: a = (6.0+3.92)/2.0 = +4.96 (friction also to the right); moving right: a = (6.0-3.92)/2.0 = +1.04."],

[`A block of 1.0 kg is pushed up a rough incline of 30 degrees. The friction coefficient is 0.20 (g = 9.8 m/s^2). The block slides up, stops, and then slides down again. The positive direction is up along the incline. Which graph shows the acceleration of the block against time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) Graph E`, "steps", {letters:"ABCDE", q:"a", rows:{A:"6.6, 3.2", B:"-3.2, -6.6", C:"-6.6, 3.2", D:"-6.6, -3.2", E:"3.2, -6.6"}}, ["D"], "Up: |a| = g sin30 + mu g cos30 = 4.9+1.70 = 6.6 down the slope (negative); down: |a| = 4.9-1.70 = 3.2, still down the slope (negative)."],

[`A block of 3.0 kg lies on a rough table (mu_k = 0.15). A rope goes over a pulley to a hanging mass of 2.0 kg (g = 9.8 m/s^2). The hanging mass is on the right side of the table. First the block moves to the left, it stops, and then it moves to the right. The positive direction is to the left. Which graph shows the acceleration of the block?
A) Graph A
B) Graph B
C) Graph C
D) Graph D
E) Graph E`, "steps", {letters:"ABCDE", q:"a", rows:{A:"4.8, 3.0", B:"-3.0, -4.8", C:"-4.8, 3.0", D:"4.8, -3.0", E:"-4.8, -3.0"}}, ["E"], "Moving left: a = (19.6+4.41)/5.0 = 4.8 to the right (negative); moving right: a = (19.6-4.41)/5.0 = 3.0 to the right (negative). Pull 19.6 N > friction 4.41 N so it turns back."],

// ---------- deriv ----------
[`The figure shows the velocity v of a body as a function of time t. Which graph shows the acceleration a(t)?
A) Graph A
B) Graph B
C) Graph C
D) None of the above`, "deriv", {g:"v", tp:"max 0.5, min 2, max 3.5", letters:"ABC", rows:{A:{s:"+", z:"0.5, 2, 3.5"}, B:{s:"-", z:"0.5, 2, 3.5"}, C:{s:"+", z:"1, 2.5, 4"}}}, ["A"], "a = dv/dt is zero at the extrema of v (0.5, 2, 3.5) and positive at t=0 because v rises to its first maximum."],

[`The graph shows the position x of a particle against time t. Which graph below shows the velocity of the particle?
A) Graph A
B) Graph B
C) Graph C
D) None of the above`, "deriv", {g:"x", tp:"min 1, max 2.5, min 4", letters:"ABC", rows:{A:{s:"+", z:"1, 2.5, 4"}, B:{s:"-", z:"1.5, 3, 4.5"}, C:{s:"+", z:"1.5, 3, 4.5"}}}, ["D"], "v = dx/dt is zero at 1, 2.5, 4 and negative at t=0 (x falls to its first minimum); no graph has both."],

[`This graph gives the velocity v of a cart against time t. The cart has a smallest velocity at one time and a largest velocity at a later time. Which graph shows the acceleration of the cart?
A) Graph A
B) Graph B
C) Graph C
D) None of the above`, "deriv", {g:"v", tp:"min 1, max 2.5", letters:"ABC", rows:{A:{s:"+", z:"1, 2.5"}, B:{s:"-", z:"1, 2.5"}, C:{s:"-", z:"1.5, 3"}}}, ["B"], "a is zero at t=1 and t=2.5 (extrema of v) and negative before t=1 since v is decreasing to its minimum."],

// ---------- twoxt ----------
[`Two cars, 1 and 2, drive along a straight road. The figure shows their positions x against time t. The curves cross at the time t0. Which statements are true? Select all that apply.
A) The cars are at the same position at t0.
B) The cars have the same velocity at t0.
C) The cars have the same average velocity from 0 to t0.
D) The cars have the same speed at t0.
E) The cars have travelled the same distance from 0 to t0.`, "twoxt", {start:true, cross:true, turn:"none", slope:"diff"}, ["A","C","E"], "Both start at x=0 and meet at t0 so same position, same displacement and average velocity; neither turns back so same distance; slopes differ at t0 so velocity and speed differ."],

[`Two runners start at the same time. The graph shows x(t) for both. At time t0 the two curves cross. Which statements are correct? Select all that apply.
A) They are at the same place at t0.
B) Their average velocity from 0 to t0 is the same.
C) They have travelled the same distance from 0 to t0.
D) Their average speed from 0 to t0 is the same.
E) They have the same velocity at t0.`, "twoxt", {start:true, cross:true, turn:"one", slope:"diff"}, ["A","B"], "Same start and same position at t0 gives equal displacement and average velocity; one curve turns back so its distance and average speed are larger; slopes differ at t0."],

[`The figure shows the positions of two objects against time. They have different starting positions. The curves meet at t0 and touch there with the same slope. Which statements are true? Select all that apply.
A) The objects are at the same position at t0.
B) The objects have the same velocity at t0.
C) The objects have the same speed at t0.
D) The objects have the same average velocity from 0 to t0.
E) The objects have travelled the same distance from 0 to t0.`, "twoxt", {start:false, cross:true, turn:"none", slope:"same"}, ["A","B","C"], "Curves meet so same position; equal slopes give equal velocity and speed; different starting positions mean displacement, average velocity and distance differ."],

// ---------- fbd ----------
[`Two masses, M = 3.0 kg and m = 1.0 kg, hang from a massless rope over a frictionless pulley (g = 9.8 m/s^2). They are released from rest. Each option shows free-body diagrams of the two masses with arrows drawn to scale. Which option is correct?
A) Option A
B) Option B
C) Option C
D) Option D`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:29.4, hd:29.4, lu:9.8, ld:9.8}, B:{hu:14.7, hd:29.4, lu:14.7, ld:9.8}, C:{hu:14.7, hd:29.4, lu:9.8, ld:9.8}, D:{hu:9.8, hd:29.4, lu:9.8, ld:9.8}}}, ["B"], "a = (3-1)g/4 = 4.9; T = 2Mm g/(M+m) = 14.7 N; heavy: 29.4 down, 14.7 up; light: 14.7 up, 9.8 down."],

[`An Atwood machine has a heavy mass M = 5.0 kg and a light mass m = 3.0 kg on a massless rope over a frictionless pulley. Use g = 9.8 m/s^2. The system is released from rest. Which pair of free-body diagrams (arrows to scale) is correct?
A) Option A
B) Option B
C) Option C
D) Option D`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:36.75, hd:49, lu:36.75, ld:29.4}, B:{hu:49, hd:49, lu:29.4, ld:29.4}, C:{hu:40, hd:49, lu:29.4, ld:29.4}, D:{hu:36.75, hd:49, lu:36.75, ld:36.75}}}, ["A"], "T = 2*5*3*9.8/8 = 36.75 N; Mg = 49 N down on heavy, mg = 29.4 N on light; T > mg so light accelerates up, T < Mg so heavy accelerates down."],

[`Two blocks of 2.0 kg (M) and 1.5 kg (m) are connected by a light rope over a frictionless pulley and are released from rest (g = 9.8 m/s^2). Which option shows the correct free-body diagrams? The arrow lengths are in proportion to the forces.
A) Option A
B) Option B
C) Option C
D) Option D`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:19.6, hd:19.6, lu:14.7, ld:14.7}, B:{hu:14.7, hd:19.6, lu:14.7, ld:14.7}, C:{hu:16.8, hd:19.6, lu:16.8, ld:14.7}, D:{hu:16.8, hd:19.6, lu:16.8, ld:16.8}}}, ["C"], "a = 0.5*9.8/3.5 = 1.4; T = 2*3.0*9.8/3.5 = 16.8 N; Mg-T = 2.8 = M a; T-mg = 2.1 = m a."],

// ---------- field ----------
[`The figure shows electric field lines. A positive particle is released from rest and starts to move to the right. Which statement is true?
A) E(A) < E(B)
B) V(C) < V(D)
C) V(C) > V(D)
D) The field at A points to the left.
E) E(C) > E(D)`, "field", {q:"positive", mv:"right", rel:[["A","denser","B"],["C","equal","D"],["D","right","C"]]}, ["C"], "Positive charge moves right so E points right and V falls to the right; D is right of C so V(C) > V(D). A has denser lines so E(A) > E(B); C and D have equal line density."],

[`A negative particle is released from rest in the field shown and moves to the left. Which statement is correct?
A) E(P) > E(Q)
B) The field at R points to the left.
C) V(R) > V(S)
D) V(R) < V(S)
E) E(P) = E(Q)`, "field", {q:"negative", mv:"left", rel:[["P","sparser","Q"],["R","left","S"],["S","samex","T"]]}, ["C"], "Negative charge moves left, so E points right and V decreases to the right; R is left of S so V(R) > V(S). P is sparser than Q so E(P) < E(Q)."],

[`A positive test charge is let go at rest in the electric field below, and it moves to the left. Which of these is right?
A) E(K) < E(L)
B) V(K) > V(L)
C) V(L) > V(K)
D) The field at K points to the right.
E) E(K) = E(L)`, "field", {q:"positive", mv:"left", rel:[["K","denser","L"],["L","right","K"]]}, ["C"], "Positive charge moves left so E points left and V decreases to the left; L is right of K so V(L) > V(K). K is denser so E(K) > E(L)."],

// ---------- orbit ----------
[`A planet moves around a star on an elliptical orbit. The arrows show the velocity of the planet at some points. Where is the star?
A) At the focus that is nearer to point D
B) At the focus that is farther from point D
C) At the center of the ellipse
D) At point D on the orbit
E) The figure does not give enough information`, "orbit", {p:"D"}, ["A"], "The planet is fastest at perihelion (point D), which is the point nearest the star, so the star is at the focus on D's side."],

[`A satellite goes around the Earth on an ellipse. The velocity arrows are drawn at the marked points. Which statement is true?
A) The Earth is at the focus close to point B.
B) The Earth is at the focus far from point B.
C) The Earth is at the center of the ellipse.
D) Point B is the point farthest from the Earth.
E) The Earth is at point B.`, "orbit", {p:"B"}, ["A"], "Speed is largest where the satellite is closest to Earth (point B), so Earth is at the focus near B."],

[`The arrows show the velocity of a comet at marked points on its orbit around the Sun. Which statement is correct?
A) Point C is the point of closest approach to the Sun.
B) Point C is the point farthest from the Sun.
C) The Sun is at the center of the ellipse.
D) The speed of the comet is the same at all points.
E) The Sun is at the focus far from point C.`, "orbit", {p:"C"}, ["A"], "Longest velocity arrows at C means highest speed, i.e. perihelion; the Sun is at the focus near C."],

// ---------- spring ----------
[`A spring with spring constant k is held at both ends. End A (left) is moved by a distance DeltaxA and end B (right) by a distance DeltaxB, in the directions shown in the figure. What is the magnitude of the force on end A?
A) k DeltaxA
B) k DeltaxB
C) k(DeltaxA + DeltaxB)
D) k(DeltaxB − DeltaxA)
E) 2k(DeltaxA + DeltaxB)`, "spring", {a:"left", b:"right"}, ["C"], "A moves left and B moves right so the length changes by DeltaxA+DeltaxB; the force magnitude is k times that at both ends."],

[`A spring (constant k) is held in both ends. Both ends are moved to the right: end A by DeltaxA and end B by DeltaxB. DeltaxB is larger than DeltaxA. What is the magnitude of the force on end B?
A) k(DeltaxA + DeltaxB)
B) k DeltaxB
C) k DeltaxA
D) k(DeltaxA − DeltaxB)
E) k(DeltaxB − DeltaxA)`, "spring", {a:"right", b:"right"}, ["E"], "Both move right; length increases by DeltaxB - DeltaxA > 0; force magnitude k(DeltaxB - DeltaxA) at both ends."],

[`The ends of a spring with constant k are moved to the left: end A (left end) by DeltaxA and end B (right end) by DeltaxB. DeltaxA is larger than DeltaxB. What is the magnitude of the force on end B?
A) k DeltaxB
B) k(DeltaxB − DeltaxA)
C) k(DeltaxA + DeltaxB)
D) k DeltaxA
E) k(DeltaxA − DeltaxB)`, "spring", {a:"left", b:"left"}, ["E"], "Both move left; A moves further left so the spring lengthens by DeltaxA - DeltaxB; force magnitude k(DeltaxA - DeltaxB) on both ends."],
];
