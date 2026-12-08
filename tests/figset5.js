/* Fifth set for tests/figdescribe.js (written from outside the project). [text with options, kind, panel data, key]
   One question of the batch was left out: its friction (19.6 N) is larger than the hanging weight (9.8 N),
   so the block could never slide back as the question says. */
module.exports = [
[`A crate is pulled uphill by a rope parallel to a rough incline. The crate is already sliding uphill. Which combination contains all the forces acting on the crate?
P) A, B and C
Q) A, B, C and D
R) A, B, C and E
S) B, C and D`, "arrows", {letters:"ABCDEFG", rows:{A:"down", B:"perpendicular to the incline (away from it)", C:"up along the incline", D:"down along the incline", E:"up", F:"into the incline", G:"right"}}, ["Q"]],
[`A small cart slides down a smooth incline while a cable parallel to the incline pulls it uphill. Which combination contains all the forces acting on the cart?
A) K and L
B) K, L and M
C) K, L, M and N
D) K, M and O`, "arrows", {letters:"KLMNOP", rows:{K:"down", L:"perpendicular to the incline (away from it)", M:"up along the incline", N:"down along the incline", O:"into the incline", P:"right"}}, ["B"]],
[`A suitcase is sliding to the right across a rough, level floor while a rope pulls it to the left. Which combination contains all the forces acting on the suitcase?
J) A, B and C
K) A, B, C and D
L) A, B, D and E
M) B, C, D and G`, "arrows", {letters:"ABCDEFG", rows:{A:"up", B:"down", C:"left", D:"left", E:"right", F:"up-right", G:"down-left"}}, ["K"]],
[`A 4.0 kg block is pulled horizontally to the right by a constant 12 N force across a rough floor. The kinetic friction force has magnitude 4.0 N. The block initially moves left, comes to rest momentarily, and then moves right. Take rightward as positive. Which graph represents the block's acceleration as a function of time? The two levels are listed before and after the reversal.
A) 2, 4
B) 4, 2
C) -4, -2
D) 4, -2
E) -2, 4`, "steps", {letters:"ABCDE", q:"a", rows:{A:"2, 4", B:"4, 2", C:"-4, -2", D:"4, -2", E:"-2, 4"}}, ["B"]],
[`A 5.0 kg crate is pushed to the left by a constant 30 N force across a rough horizontal surface. The kinetic friction force has magnitude 10 N. The crate initially moves right, stops momentarily, and then moves left. Take rightward as positive. Which graph represents the crate's acceleration before and after it reverses direction?
U) -8, -4
V) 8, 4
W) -8, 4
X) -4, -8
Y) -4, 8`, "steps", {letters:"UVWXY", q:"a", rows:{U:"-8, -4", V:"8, 4", W:"-8, 4", X:"-4, -8", Y:"-4, 8"}}, ["U"]],
[`The figure shows the position x as a function of time. Which candidate correctly describes the velocity as a function of time?
A) Initially positive; zero at 0.5 s, 2.0 s and 3.5 s
B) Initially negative; zero at 0.5 s, 2.0 s and 3.5 s
C) Initially positive; zero at 0.5 s, 1.5 s and 3.5 s
D) Initially positive; zero at 1.0 s, 2.0 s and 3.5 s
E) None of the above`, "deriv", {g:"x", tp:"max 0.5, min 2, max 3.5", letters:"ABCD", rows:{A:{s:"+", z:"0.5, 2, 3.5"}, B:{s:"-", z:"0.5, 2, 3.5"}, C:{s:"+", z:"0.5, 1.5, 3.5"}, D:{s:"+", z:"1, 2, 3.5"}}}, ["A"]],
[`The figure shows the velocity v as a function of time. Which candidate correctly describes the acceleration as a function of time?
K) Initially positive; zero at 0.8 s, 2.6 s and 4.1 s
L) Initially negative; zero at 0.8 s, 2.6 s and 4.1 s
M) Initially negative; zero at 0.8 s, 2.0 s and 4.1 s
N) Initially negative; zero at 1.0 s, 2.6 s and 4.1 s
P) None of the above`, "deriv", {g:"v", tp:"min 0.8, max 2.6, min 4.1", letters:"KLMN", rows:{K:{s:"+", z:"0.8, 2.6, 4.1"}, L:{s:"-", z:"0.8, 2.6, 4.1"}, M:{s:"-", z:"0.8, 2, 4.1"}, N:{s:"-", z:"1, 2.6, 4.1"}}}, ["L"]],
[`The figure shows the position x as a function of time. Which candidate correctly describes the velocity as a function of time?
P) Initially negative; zero at 0.75 s, 2.25 s and 3.75 s
Q) Initially positive; zero at 0.75 s, 2.25 s and 3.75 s
R) Initially negative; zero at 0.75 s, 2.75 s and 3.75 s
S) Initially negative; zero at 0.75 s, 2.25 s and 4.25 s
T) None of the above`, "deriv", {g:"x", tp:"min 0.75, max 2.25, min 3.75", letters:"PQRS", rows:{P:{s:"-", z:"0.75, 2.25, 3.75"}, Q:{s:"+", z:"0.75, 2.25, 3.75"}, R:{s:"-", z:"0.75, 2.75, 3.75"}, S:{s:"-", z:"0.75, 2.25, 4.25"}}}, ["P"]],
[`Two objects have position-versus-time curves that intersect at time t₀. Which statements must be true?
P) The objects have the same position at t₀.
Q) The objects have the same instantaneous velocity at t₀.
R) The objects have the same average velocity from 0 to t₀.
S) The objects travel the same total distance from 0 to t₀.
T) The objects have the same average speed from 0 to t₀.
U) The objects have the same speed at t₀.`, "twoxt", {start:true, cross:true, turn:"one", slope:"diff"}, ["P","R"]],
[`Two carts have position-versus-time curves that intersect at time t₀. Neither cart reverses direction during the interval. Which statements must be true?
A) The carts have the same position at t₀.
B) The carts have the same instantaneous velocity at t₀.
C) The carts have the same average velocity from 0 to t₀.
D) The carts travel the same total distance from 0 to t₀.
E) The carts have the same average speed from 0 to t₀.
F) The carts have the same speed at t₀.`, "twoxt", {start:true, cross:true, turn:"none", slope:"diff"}, ["A","C","D","E"]],
[`Two vehicles have position-versus-time curves that intersect at time t₀. Their initial positions are different. Which statements must be true?
K) The vehicles have the same position at t₀.
L) The vehicles have the same instantaneous velocity at t₀.
M) The vehicles have the same average velocity from 0 to t₀.
N) The vehicles have the same speed at t₀.
O) The vehicles have the same average speed from 0 to t₀.
P) The vehicles travel the same total distance from 0 to t₀.`, "twoxt", {start:false, cross:true, turn:"one", slope:"same"}, ["K","L","N"]],
[`Two masses, M = 4.0 kg and m = 2.0 kg, hang on opposite sides of an ideal pulley and are released from rest. The figure shows candidate pairs of free-body diagrams, with arrow lengths proportional to force magnitudes. Which pair correctly represents the forces on both masses?
A) Pair A
B) Pair B
C) Pair C
D) Pair D`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:2, hd:3, lu:1.5, ld:1.5}, B:{hu:2, hd:1.5, lu:2, ld:3}, C:{hu:2, hd:3, lu:2, ld:1.5}, D:{hu:2, hd:3, lu:2, ld:2.5}}}, ["C"]],
[`Two masses, M = 6.0 kg and m = 2.0 kg, hang on opposite sides of an ideal pulley and are released from rest. The figure shows candidate pairs of free-body diagrams, with arrow lengths proportional to force magnitudes. Which pair correctly represents the forces on both masses?
A) Pair K
B) Pair L
C) Pair M
D) Pair N`, "fbd", {H:"M", L:"m", letters:"KLMN", rows:{K:{hu:3, hd:6, lu:2, ld:2}, L:{hu:4, hd:6, lu:4, ld:2}, M:{hu:3, hd:6, lu:3, ld:4}, N:{hu:3, hd:6, lu:3, ld:2}}}, ["D"]],
[`Two masses, M = 3.0 kg and m = 1.0 kg, hang on opposite sides of an ideal pulley and are released from rest. The figure shows candidate pairs of free-body diagrams, with arrow lengths proportional to force magnitudes. Which pair correctly represents the forces on both masses?
K) Pair P
L) Pair Q
M) Pair R
N) Pair S`, "fbd", {H:"M", L:"m", letters:"PQRS", rows:{P:{hu:1.5, hd:3, lu:1, ld:1}, Q:{hu:1.5, hd:3, lu:1.5, ld:2}, R:{hu:1.5, hd:3, lu:1.5, ld:1}, S:{hu:2, hd:3, lu:2, ld:1}}}, ["M"]],
[`A positive ion is released from rest at point C in an electric field. It initially accelerates to the right. The density of field lines indicates the field magnitude. Which statements are correct?
P) |E(A)| > |E(B)|
Q) |E(C)| > |E(D)|
R) The electric field at C points to the right.
S) The electric field at C points to the left.
T) |E(A)| = |E(B)|`, "field", {q:"positive", mv:"right", rel:[["A","denser","B"],["C","equal","D"]]}, ["P","R"]],
[`A negative ion is released from rest at point Q in an electric field. It initially accelerates to the left. The density of field lines indicates the field magnitude. Which statements are correct?
A) |E(K)| < |E(L)|
B) |E(M)| > |E(N)|
C) The electric field at Q points to the left.
D) The electric field at Q points to the right.
E) |E(P)| = |E(Q)|
F) |E(K)| > |E(L)|`, "field", {q:"negative", mv:"left", rel:[["K","sparser","L"],["M","denser","N"],["P","equal","Q"]]}, ["A","B","D","E"]],
[`A positive test charge is released from rest at point D in an electric field. It initially accelerates to the left. The density of field lines indicates the field magnitude. Which statements are correct?
K) |E(A)| > |E(B)|
L) |E(C)| < |E(D)|
M) The electric field at D points to the right.
N) The electric field at D points to the left.
O) |E(E)| = |E(F)|
P) |E(E)| > |E(F)|`, "field", {q:"positive", mv:"left", rel:[["A","denser","B"],["C","sparser","D"],["E","equal","F"]]}, ["K","L","N","O"]],
[`A satellite follows an elliptical orbit around a much more massive planet. The orbital velocity arrows have different lengths at the marked points. Which marked point is closest to the planet?
A) A
B) B
C) C
D) D`, "orbit", {p:"D"}, ["D"]],
[`A comet follows an elliptical orbit around a star. The orbital velocity arrows have different lengths at the marked points. At which marked point is the comet closest to the star?
P) K
Q) L
R) M
S) N`, "orbit", {p:"K"}, ["P"]],
[`A spacecraft follows an elliptical orbit around a planet. The orbital velocity arrows have different lengths at the marked points. Which marked point is nearest to the planet?
K) P
L) Q
M) R
N) S`, "orbit", {p:"Q"}, ["L"]],
[`An ideal spring is initially at its natural length. Its left endpoint A is displaced to the left and its right endpoint B is displaced to the right. The displacement magnitudes are Δx_A and Δx_B. What is the magnitude of the spring force on either endpoint after the displacement?
A) k(Δx_A + Δx_B)
B) k|Δx_B − Δx_A|
C) kΔx_A
D) kΔx_B`, "spring", {a:"left", b:"right"}, ["A"]],
[`An ideal spring is initially at its natural length. Both endpoints A and B are displaced to the right. The displacement magnitudes are Δx_A and Δx_B. What is the magnitude of the spring force on either endpoint after the displacement?
W) k(Δx_A + Δx_B)
X) k|Δx_B − Δx_A|
Y) kΔx_A
Z) kΔx_B`, "spring", {a:"right", b:"right"}, ["X"]],
[`An ideal spring is initially at its natural length. Its left endpoint A is displaced to the right and its right endpoint B is displaced to the left. The displacement magnitudes are Δx_A and Δx_B. What is the magnitude of the spring force on either endpoint after the displacement?
P) k(Δx_A + Δx_B)
Q) k|Δx_B − Δx_A|
R) kΔx_A
S) kΔx_B`, "spring", {a:"right", b:"left"}, ["P"]],
[`An ideal spring is initially at its natural length. Both endpoints A and B are displaced to the left. The displacement magnitudes are Δx_A and Δx_B. What is the magnitude of the spring force on either endpoint after the displacement?
K) k(Δx_A + Δx_B)
L) k|Δx_A − Δx_B|
M) kΔx_A
N) kΔx_B`, "spring", {a:"left", b:"left"}, ["L"]]
];
