/* Sixth set for tests/figdescribe.js (written from outside the project). [text with options, kind, panel data, key] */
module.exports = [
[`A block is sliding uphill along a rough incline while a rope pulls it parallel to the incline. Which arrows represent forces acting on the block? Select all that apply.
A) Arrow A represents a force on the block.
B) Arrow B represents a force on the block.
C) Arrow C represents a force on the block.
D) Arrow D represents a force on the block.
E) Arrow E represents a force on the block.
F) Arrow F represents a force on the block.
G) Arrow G represents a force on the block.
H) Arrow H represents a force on the block.`, "arrows", {letters:"ABCDEFGH", rows:{A:"down", B:"up", C:"up along the incline", D:"down along the incline", E:"perpendicular to the incline (away from it)", F:"into the incline", G:"left", H:"up-right"}}, ["A","C","D","E"]],
[`A cart rests on a smooth ramp that rises toward the right. A horizontal cable pulls the cart to the right. Which arrows represent forces acting on the cart? Select all that apply.
K) Arrow K represents a force on the cart.
L) Arrow L represents a force on the cart.
M) Arrow M represents a force on the cart.
N) Arrow N represents a force on the cart.
O) Arrow O represents a force on the cart.
P) Arrow P represents a force on the cart.`, "arrows", {letters:"KLMNOP", rows:{K:"down", L:"up-left", M:"right", N:"up", O:"up along the incline", P:"into the incline"}}, ["K","L","M"]],
[`A box slides to the left across a rough horizontal floor while a rope pulls it diagonally upward and to the right. Which arrows represent forces acting on the box? Select all that apply.
P) Arrow P represents a force on the box.
Q) Arrow Q represents a force on the box.
R) Arrow R represents a force on the box.
S) Arrow S represents a force on the box.
T) Arrow T represents a force on the box.
U) Arrow U represents a force on the box.
V) Arrow V represents a force on the box.`, "arrows", {letters:"PQRSTUV", rows:{P:"up", Q:"down", R:"up-right", S:"right", T:"left", U:"down-left", V:"up-left"}}, ["P","Q","R","S"]],
[`A block on a rough horizontal table is connected over a frictionless pulley to a hanging mass. Take rightward as positive. The hanging mass pulls the block toward the pulley, and its weight exceeds the kinetic friction force. The block initially moves left, momentarily stops, and then moves right. Which graph represents its acceleration? Assume constant kinetic friction in each phase.
A) +1 m/s² before the turn, then +2 m/s².
B) +2 m/s² before the turn, then +1 m/s².
C) −2 m/s² before the turn, then −1 m/s².
D) −1 m/s² before the turn, then +2 m/s².
E) 0 m/s² before the turn, then +1 m/s².`, "steps", {letters:"ABCDE", q:"a", rows:{A:"1, 2", B:"2, 1", C:"-2, -1", D:"-1, 2", E:"0, 1"}}, ["B"]],
[`A crate on a rough table is attached to a hanging load by a light rope over a frictionless pulley. Take rightward as positive. The hanging load pulls the crate to the left with a force greater than the kinetic friction force. The crate initially slides right, comes momentarily to rest, and then slides left. Which graph shows the crate's acceleration?
K) −1 m/s² before the turn, then −3 m/s².
L) −3 m/s² before the turn, then −1 m/s².
M) +3 m/s² before the turn, then +1 m/s².
N) −3 m/s² before the turn, then +1 m/s².`, "steps", {letters:"KLMN", q:"a", rows:{K:"-1, -3", L:"-3, -1", M:"3, 1", N:"-3, 1"}}, ["L"]],
[`A block is pulled to the right by a constant horizontal force while sliding on a rough floor. Take leftward as positive. The block initially moves left, comes momentarily to rest, and then moves right. The applied force is greater than the kinetic friction force. Which graph gives the acceleration before and after the reversal?
P) −1 m/s², then −2 m/s².
Q) +2 m/s², then +1 m/s².
R) −2 m/s², then −1 m/s².
S) +2 m/s², then −1 m/s².`, "steps", {letters:"PQRS", q:"a", rows:{P:"-1, -2", Q:"2, 1", R:"-2, -1", S:"2, -1"}}, ["R"]],
[`The figure shows the position of an object as a function of time. Which option correctly describes its velocity, the derivative of the position?
A) Initially positive; zero at t = 0.5, 2 and 3.5 s.
B) Initially negative; zero at t = 0.5, 2 and 3.5 s.
C) Initially positive; zero at t = 0.5, 1.5 and 3.5 s.
D) Initially positive; zero at t = 0.5, 2 and 4.0 s.`, "deriv", {g:"x", tp:"max 0.5, min 2, max 3.5", letters:"ABCD", rows:{A:{s:"+",z:"0.5, 2, 3.5"}, B:{s:"-",z:"0.5, 2, 3.5"}, C:{s:"+",z:"0.5, 1.5, 3.5"}, D:{s:"+",z:"0.5, 2, 4.0"}}}, ["A"]],
[`The figure shows an object's position as a function of time. Which option describes the object's velocity?
P) Initially positive; zero at t = 0.8, 2.2 and 4.0 s.
Q) Initially negative; zero at t = 0.8, 2.2 and 4.0 s.
R) Initially negative; zero at t = 0.8, 2.0 and 4.0 s.
S) Initially negative; zero at t = 1.0, 2.2 and 4.0 s.`, "deriv", {g:"x", tp:"min 0.8, max 2.2, min 4", letters:"PQRS", rows:{P:{s:"+",z:"0.8, 2.2, 4.0"}, Q:{s:"-",z:"0.8, 2.2, 4.0"}, R:{s:"-",z:"0.8, 2.0, 4.0"}, S:{s:"-",z:"1.0, 2.2, 4.0"}}}, ["Q"]],
[`The figure shows an object's velocity as a function of time. Which option correctly describes its acceleration?
K) Initially positive; zero at t = 0.7, 1.8 and 3.8 s.
L) Initially negative; zero at t = 0.7, 2.0 and 3.8 s.
M) Initially positive; zero at t = 0.7, 2.0 and 3.2 s.
N) None of the above.`, "deriv", {g:"v", tp:"max 0.7, min 2, max 3.8", letters:"KLM", rows:{K:{s:"+",z:"0.7, 1.8, 3.8"}, L:{s:"-",z:"0.7, 2.0, 3.8"}, M:{s:"+",z:"0.7, 2.0, 3.2"}}}, ["N"]],
[`Two objects have the position–time curves shown. Which statements are necessarily true? Select all that apply.
A) The objects have the same position at t₀.
B) The objects have the same velocity at t₀.
C) The objects have the same average velocity between t = 0 and t = t₀.
D) The objects travel the same total distance between t = 0 and t = t₀.
E) The objects have the same average speed between t = 0 and t = t₀.`, "twoxt", {start:true, cross:true, turn:"none", slope:"diff"}, ["A","C","D","E"]],
[`Two particles follow the position–time curves shown. Which statements are necessarily true at or before their intersection at t₀? Select all that apply.
A) The particles have the same position at t₀.
B) The particles have the same velocity at t₀.
C) They have the same average velocity between t = 0 and t = t₀.
D) They have travelled the same total distance between t = 0 and t = t₀.
E) They have the same average speed over that interval.
F) They have the same instantaneous speed at t₀.`, "twoxt", {start:true, cross:true, turn:"one", slope:"same"}, ["A","B","C","F"]],
[`Two vehicles follow the position–time curves shown. Which statements must be true at the intersection time t₀? Select all that apply.
A) The vehicles have the same position at t₀.
B) The vehicles have the same velocity at t₀.
C) Their instantaneous velocities point in opposite directions at t₀.
D) Both vehicles are at x = 0 at t = 0.
E) Neither vehicle changes direction between t = 0 and t = t₀.`, "twoxt", {start:false, cross:true, turn:"one", slope:"opp"}, ["A","C"]],
[`An Atwood machine consists of a heavier mass M and a lighter mass m, connected by a light rope over a frictionless, massless pulley. The system is released from rest, and M = 3m. All arrow lengths in the figure use the same force scale. Which pair of free-body diagrams is physically correct?
A) Diagram pair A.
B) Diagram pair B.
C) Diagram pair C.
D) Diagram pair D.`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:3,hd:6,lu:2,ld:2}, B:{hu:3,hd:6,lu:3,ld:4}, C:{hu:3,hd:6,lu:3,ld:2}, D:{hu:4,hd:6,lu:2,ld:2}}}, ["C"]],
[`An Atwood machine has a heavier mass M and a lighter mass m, connected by a light rope over a frictionless, massless pulley. The system is released from rest, with M = 5m. The diagrams use a common scale for all force arrows. Which option shows the correct free-body diagrams?
K) Diagram pair K.
L) Diagram pair L.
M) Diagram pair M.
N) Diagram pair N.`, "fbd", {H:"M", L:"m", letters:"KLMN", rows:{K:{hu:5,hd:15,lu:5,ld:4}, L:{hu:5,hd:15,lu:5,ld:3}, M:{hu:6,hd:15,lu:5,ld:3}, N:{hu:3,hd:15,lu:5,ld:3}}}, ["L"]],
[`A heavier mass M and a lighter mass m form an Atwood machine. The rope is massless, the pulley is frictionless and massless, and M = 2m. The system is released from rest. All arrows are drawn to a common force scale. Which pair of free-body diagrams is correct?
P) Diagram pair P.
Q) Diagram pair Q.
R) Diagram pair R.
S) Diagram pair S.`, "fbd", {H:"M", L:"m", letters:"PQRS", rows:{P:{hu:4,hd:6,lu:4,ld:2}, Q:{hu:3,hd:6,lu:3,ld:3}, R:{hu:4,hd:6,lu:3,ld:3}, S:{hu:4,hd:6,lu:4,ld:3}}}, ["S"]],
[`The figure shows a horizontal electric field-line pattern. The field points in the same horizontal direction throughout the region, although its magnitude may vary. A positive particle released from rest moves to the right. Which statements are correct? Select all that apply.
A) E(A) > E(B).
B) E(C) = E(D).
C) V(C) > V(D).
D) V(C) < V(D).
E) The electric field points to the left.`, "field", {q:"positive", mv:"right", rel:[["A","denser","B"],["C","equal","D"],["D","right","C"]]}, ["A","B","C"]],
[`The electric field lines are horizontal and point in the same direction throughout the region. A negatively charged particle is released from rest and moves to the left. Which statements are correct? Select all that apply.
P) E(A) < E(B).
Q) V(C) < V(D).
R) E(D) > E(E).
S) The electric field points to the left.
T) V(C) > V(D).`, "field", {q:"negative", mv:"left", rel:[["A","sparser","B"],["C","right","D"],["D","denser","E"]]}, ["P","Q","R"]],
[`A positive ion is released from rest in the horizontal electric field shown and accelerates to the left. The field has the same horizontal direction throughout the region. Which statements are correct? Select all that apply.
K) E(K) > E(L).
L) E(M) < E(N).
M) V(N) > V(M).
N) The electric field points to the right.
O) V(N) < V(M).`, "field", {q:"positive", mv:"left", rel:[["K","denser","L"],["M","sparser","N"],["N","right","M"]]}, ["K","L","M"]],
[`A planet moves in a bound elliptical orbit under the gravitational attraction of a star. At which focus is the star located?
A) At the focus nearest to point D.
B) At the focus farthest from point D.`, "orbit", {p:"D"}, ["A"]],
[`A spacecraft follows an elliptical orbit around a much more massive body. Which focus contains the central body?
P) The focus farther from point P.
Q) The focus nearer to point P.`, "orbit", {p:"P"}, ["Q"]],
[`A comet follows an elliptical orbit under the gravitational attraction of a star. Where should the star be located?
R) At the focus opposite point N.
S) At the focus nearest to point N.`, "orbit", {p:"N"}, ["S"]],
[`A spring is initially at its natural length. Its left end A and right end B are displaced in the directions shown. The quantities Δx_A and Δx_B are positive displacement magnitudes. What is the magnitude of the force exerted by the spring on either end?
A) k(Δx_A + Δx_B)
B) k|Δx_B − Δx_A|
C) kΔx_A
D) kΔx_B`, "spring", {a:"left", b:"right"}, ["A"]],
[`A spring initially at its natural length has both ends displaced horizontally in the directions shown. The right end moves farther than the left end, so Δx_B > Δx_A. What is the magnitude of the resulting spring force?
P) k(Δx_A + Δx_B)
Q) k(Δx_A − Δx_B)
R) k(Δx_B − Δx_A)
S) kΔx_B`, "spring", {a:"right", b:"right"}, ["R"]],
[`The two ends of an initially unstretched spring are moved in the directions shown. The left end moves a greater distance than the right end, so Δx_A > Δx_B. What is the magnitude of the spring force?
K) k(Δx_A + Δx_B)
L) k(Δx_B − Δx_A)
M) k(Δx_A − Δx_B)
N) kΔx_B`, "spring", {a:"left", b:"left"}, ["M"]],
[`A spring is initially at its natural length. Its two ends are displaced in the directions shown, and the displacement magnitudes are equal. What is the magnitude of the resulting spring force?
P) k(Δx_A + Δx_B)
Q) k|Δx_B − Δx_A|
R) kΔx_A
S) kΔx_B`, "spring", {a:"left", b:"left"}, ["Q"]]
];
