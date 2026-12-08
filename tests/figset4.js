/* Fourth set for tests/figdescribe.js (written from outside the project). [text with options, kind, panel data, key] */
module.exports = [
[`A crate moves up a rough ramp while a rope pulls it parallel to the surface. Which arrows represent all the forces acting on the crate?
A) A
B) B
C) C
D) D
E) E
F) F
G) G`, "arrows", {letters:"ABCDEFG", rows:{A:"down", B:"perpendicular to the incline (away from it)", C:"up along the incline", D:"down along the incline", E:"up", F:"into the incline", G:"left"}}, ["A","B","C","D"]],
[`A sled slides down a frictionless incline. Which arrows represent the forces exerted on the sled?
P) P
Q) Q
R) R
S) S
T) T
U) U`, "arrows", {letters:"PQRSTU", rows:{P:"up along the incline", Q:"down", R:"perpendicular to the incline (away from it)", S:"into the incline", T:"down along the incline", U:"up-right"}}, ["Q","R"]],
[`A cart is moving down a rough incline while a rope parallel to the incline pulls it toward the top. Select the arrows that represent forces acting on the cart.
K) K
L) L
M) M
N) N
O) O
P) P
Q) Q`, "arrows", {letters:"KLMNOPQ", rows:{K:"down", L:"perpendicular to the incline (away from it)", M:"up along the incline", N:"up along the incline", O:"down along the incline", P:"into the incline", Q:"right"}}, ["K","L","M","N"]],
[`A cart on a rough horizontal track is connected over a pulley at the left end to a hanging mass. The hanging mass pulls the cart toward the left. The cart initially slides right, comes to rest, and then moves left. Take right as the positive direction. Which pair of constant acceleration levels applies before and after the reversal?
A) -1, -3
B) -3, -1
C) 3, 1
D) -3, 1
E) 1, 3`, "steps", {letters:"ABCDE", q:"a", rows:{A:"-1, -3", B:"-3, -1", C:"3, 1", D:"-3, 1", E:"1, 3"}}, ["B"]],
[`A crate on a rough horizontal track is attached by a string over a pulley at the right end to a hanging mass. The hanging mass pulls the crate right. The crate initially slides left, stops, and then moves right. Take right as positive. Which acceleration graph describes the crate before and after the reversal?
A) 2, 4
B) -4, -2
C) 4, 2
D) 4, -2
E) 2, -4`, "steps", {letters:"ABCDE", q:"a", rows:{A:"2, 4", B:"-4, -2", C:"4, 2", D:"4, -2", E:"2, -4"}}, ["C"]],
[`A puck on a rough level floor is pulled right by a constant horizontal force. It initially slides left, slows to rest, and then moves right. The applied force is larger than the kinetic-friction force. Taking right as positive, which acceleration graph describes the puck before and after the reversal?
K) 2, 5
L) 5, 2
M) -5, -2
N) 5, -2
O) -2, 5`, "steps", {letters:"KLMNO", q:"a", rows:{K:"2, 5", L:"5, 2", M:"-5, -2", N:"5, -2", O:"-2, 5"}}, ["L"]],
[`The figure shows a position-versus-time graph. Which option gives the sign of the velocity at t = 0 and all the times at which the velocity is zero?
A) Initially negative; zero at 0.5, 2.0, and 3.5
B) Initially positive; zero at 0.5, 1.5, and 3.5
C) Initially positive; zero at 0.5, 2.0, and 3.5`, "deriv", {g:"x", tp:"max 0.5, min 2.0, max 3.5", letters:"ABC", rows:{A:{s:"-", z:"0.5, 2.0, 3.5"}, B:{s:"+", z:"0.5, 1.5, 3.5"}, C:{s:"+", z:"0.5, 2.0, 3.5"}}}, ["C"]],
[`The figure shows a velocity-versus-time graph. Which option describes the acceleration as a function of time?
P) Initially positive; zero at 1.0, 2.5, and 4.0
Q) Initially negative; zero at 1.0, 2.5, and 4.0
R) Initially negative; zero at 1.0, 3.0, and 4.0`, "deriv", {g:"v", tp:"min 1.0, max 2.5, min 4.0", letters:"PQR", rows:{P:{s:"+", z:"1.0, 2.5, 4.0"}, Q:{s:"-", z:"1.0, 2.5, 4.0"}, R:{s:"-", z:"1.0, 3.0, 4.0"}}}, ["Q"]],
[`The figure shows a position-versus-time graph. Which option correctly describes the velocity?
K) Initially positive; zero at 0.75, 2.25, 4.25, and 5.75
L) Initially negative; zero at 0.75, 2.25, 4.75, and 5.75
M) Initially negative; zero at 0.75, 2.25, 4.25, and 5.75
N) Initially negative; zero at 0.75, 3.25, 4.25, and 5.75`, "deriv", {g:"x", tp:"min 0.75, max 2.25, min 4.25, max 5.75", letters:"KLMN", rows:{K:{s:"+", z:"0.75, 2.25, 4.25, 5.75"}, L:{s:"-", z:"0.75, 2.25, 4.75, 5.75"}, M:{s:"-", z:"0.75, 2.25, 4.25, 5.75"}, N:{s:"-", z:"0.75, 3.25, 4.25, 5.75"}}}, ["M"]],
[`Select all statements that are necessarily true from the two position-versus-time curves.
A) The objects have the same position at t0.
B) The objects have the same instantaneous velocity at t0.
C) Their average velocities from t = 0 to t0 are equal.
D) They have travelled the same total distance from t = 0 to t0.
E) Their average speeds from t = 0 to t0 are equal.`, "twoxt", {start:true, cross:true, turn:"none", slope:"diff"}, ["A","C","D","E"]],
[`Select all statements that are necessarily true from the two position-versus-time curves.
P) The objects have the same position at t0.
Q) Their instantaneous velocities at t0 are equal.
R) Their average velocities from t = 0 to t0 are equal.
S) They have travelled the same total distance from t = 0 to t0.
T) Their average speeds from t = 0 to t0 are equal.`, "twoxt", {start:true, cross:true, turn:"one", slope:"same"}, ["P","Q","R"]],
[`Which statements follow from the two position-versus-time curves?
K) The objects occupy the same position at t0.
L) Their instantaneous velocities at t0 are equal.
M) Their instantaneous velocities have opposite signs at t0.
N) Both objects are momentarily at rest at t0.
O) The curves have equal slopes at t0.`, "twoxt", {start:false, cross:true, turn:"none", slope:"opp"}, ["K","M"]],
[`An Atwood machine has two unequal masses suspended by an ideal string over a frictionless pulley. The arrow lengths in each pair of free-body diagrams are proportional to the force magnitudes. Which pair is physically consistent?
A) The pair labelled A.
B) The pair labelled B.
C) The pair labelled C.
D) The pair labelled D.`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:3, hd:5, lu:3, ld:2}, B:{hu:3, hd:5, lu:4, ld:2}, C:{hu:4, hd:3, lu:4, ld:2}, D:{hu:2, hd:5, lu:2, ld:3}}}, ["A"]],
[`For the Atwood machine shown, assume the pulley and string are ideal. The arrow lengths represent force magnitudes. Which option gives a physically correct pair of free-body diagrams?
P) The pair labelled P.
Q) The pair labelled Q.
R) The pair labelled R.
S) The pair labelled S.`, "fbd", {H:"M", L:"m", letters:"PQRS", rows:{P:{hu:4, hd:8, lu:4, ld:3}, Q:{hu:4, hd:8, lu:5, ld:3}, R:{hu:5, hd:4, lu:5, ld:3}, S:{hu:3, hd:7, lu:3, ld:4}}}, ["P"]],
[`Two masses are released from rest in an ideal Atwood machine. Exactly one pair of diagrams correctly represents the forces on both masses. Which pair is it?
K) The pair labelled K.
L) The pair labelled L.
M) The pair labelled M.
N) The pair labelled N.`, "fbd", {H:"M", L:"m", letters:"KLMN", rows:{K:{hu:2, hd:6, lu:2, ld:1}, L:{hu:2, hd:6, lu:3, ld:1}, M:{hu:4, hd:3, lu:4, ld:2}, N:{hu:3, hd:5, lu:3, ld:4}}}, ["K"]],
[`For the horizontal electrostatic field shown, select all statements that are correct.
A) E(A) > E(B).
B) V(B) < V(A).
C) The electric field at C points to the right.
D) V(C) = V(D).
E) E(A) = E(B).`, "field", {q:"positive", mv:"right", rel:[["A","denser","B"],["B","right","A"],["C","samex","D"]]}, ["A","B","C","D"]],
[`For the horizontal electrostatic field shown, which statements are correct?
P) E(K) < E(L).
Q) V(L) > V(K).
R) The electric field at M points to the left.
S) V(M) = V(N).
T) E(K) > E(L).`, "field", {q:"negative", mv:"right", rel:[["K","sparser","L"],["L","right","K"],["M","samex","N"]]}, ["P","Q","R","S"]],
[`Consider the horizontal electrostatic field in the figure. Select all correct statements.
A) E(P) > E(Q).
B) V(Q) < V(P).
C) The electric field at R points to the left.
D) V(R) = V(S).
E) V(Q) > V(P).
F) E(P) < E(Q).`, "field", {q:"positive", mv:"left", rel:[["P","denser","Q"],["Q","left","P"],["R","samex","S"]]}, ["A","B","C","D"]],
[`For the horizontal electrostatic field shown, identify all true statements.
K) E(G) < E(H).
L) V(J) < V(K).
M) The electric field at L points to the right.
N) V(L) = V(M).
O) V(J) > V(K).
P) E(G) > E(H).`, "field", {q:"negative", mv:"left", rel:[["G","sparser","H"],["J","right","K"],["L","samex","M"]]}, ["K","L","M","N"]],
[`A satellite follows an elliptical orbit around a planet. Where is the planet located?
A) At the geometric centre of the ellipse.
B) At the focus on the side opposite point D.
C) At the focus on the same side as point D.
D) At both foci of the ellipse.`, "orbit", {p:"D"}, ["C"]],
[`A comet moves in an elliptical orbit around a star. Which focus contains the star?
P) The focus on the same side of the ellipse as point B.
Q) The focus on the opposite side of the ellipse from point B.
R) The geometric centre of the ellipse.
S) The endpoint of the minor axis.`, "orbit", {p:"B"}, ["P"]],
[`A moon orbits a planet along an elliptical path. Where must the planet be situated?
K) At the centre of the ellipse.
L) At the focus opposite point N.
M) At the focus on the same side as point N.
N) At point N on the orbital path.`, "orbit", {p:"N"}, ["M"]],
[`A spring is initially at its natural length. Its two ends are displaced as indicated. What is the magnitude of the force exerted by the spring on either endpoint?
A) k(Δx_A + Δx_B)
B) k|Δx_B − Δx_A|
C) kΔx_A
D) kΔx_B`, "spring", {a:"left", b:"right"}, ["A"]],
[`A spring is initially unstretched. The two endpoints are displaced as shown, with Δx_B > Δx_A. What is the resulting force magnitude on either endpoint?
P) k(Δx_A + Δx_B)
Q) k(Δx_A − Δx_B)
R) k(Δx_B − Δx_A)
S) kΔx_A`, "spring", {a:"right", b:"right"}, ["R"]],
[`An initially unstretched spring has both ends displaced to the left. Given that Δx_A > Δx_B, what is the magnitude of the spring force on either end?
K) k(Δx_A + Δx_B)
L) k(Δx_B − Δx_A)
M) k(Δx_A − Δx_B)
N) kΔx_B`, "spring", {a:"left", b:"left"}, ["M"]]
];
