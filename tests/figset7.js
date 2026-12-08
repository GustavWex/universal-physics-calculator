/* Seventh set for tests/figdescribe.js (written from outside the project). [text with options, kind, panel data, key]
   Three orbit questions of the batch were left out: they ask for the left or the right focus, and the figure
   description does not say on which side the fast point is. */
module.exports = [
[`A crate is being pulled uphill by a light rope parallel to a rough incline. The crate is sliding uphill. Which labelled arrows represent forces acting on the crate? Select all that apply.
A) Arrow A
B) Arrow B
C) Arrow C
D) Arrow D
E) Arrow E
F) Arrow F
G) Arrow G`, "arrows", {letters:"ABCDEFG", rows:{A:"up", B:"down", C:"up along the incline", D:"perpendicular to the incline (away from it)", E:"down along the incline", F:"into the incline", G:"left"}}, ["B","C","D","E"]],
[`A sled slides down a smooth inclined plane. Neglect air resistance. Which labelled arrows represent the forces acting on the sled? Select all that apply.
A) Arrow A
B) Arrow B
C) Arrow C
D) Arrow D
E) Arrow E
F) Arrow F
G) Arrow G`, "arrows", {letters:"ABCDEFG", rows:{A:"down", B:"perpendicular to the incline (away from it)", C:"down along the incline", D:"up along the incline", E:"into the incline", F:"left", G:"up"}}, ["A","B"]],
[`A trolley moves left across a rough horizontal floor while a cable pulls it diagonally upwards and to the right. Which labelled arrows represent forces acting on the trolley? Select all that apply.
A) Arrow A
B) Arrow B
C) Arrow C
D) Arrow D
E) Arrow E
F) Arrow F
G) Arrow G`, "arrows", {letters:"ABCDEFG", rows:{A:"down", B:"up", C:"up-right", D:"left", E:"right", F:"down-right", G:"up-left"}}, ["A","B","C","E"]],
[`A sled slides uphill on a rough incline, momentarily stops, and then slides back downhill. The incline angle is 30°, and the coefficient of kinetic friction is 0.20. Static friction is insufficient to hold the sled at the turning point. Take the positive axis to point down the incline. Which option gives the acceleration before and after the reversal?
A) +6.60 m/s², +3.21 m/s²
B) +3.21 m/s², +6.60 m/s²
C) −6.60 m/s², −3.21 m/s²
D) +6.60 m/s², −3.21 m/s²
E) −3.21 m/s², −6.60 m/s²`, "steps", {letters:"ABCDE", q:"a", rows:{A:"6.60, 3.21", B:"3.21, 6.60", C:"-6.60, -3.21", D:"6.60, -3.21", E:"-3.21, -6.60"}}, ["A"]],
[`A snowboarder slides uphill on a rough slope, comes momentarily to rest, and then slides downhill. The slope is at 40° to the horizontal, and the coefficient of kinetic friction is 0.30. Assume static friction cannot hold the snowboarder at the turning point. The positive axis points downhill. Which graph represents the acceleration?
A) −8.56, −4.05 m/s²
B) +4.05, +8.56 m/s²
C) +8.56, +4.05 m/s²
D) +8.56, −4.05 m/s²
E) −4.05, −8.56 m/s²`, "steps", {letters:"ABCDE", q:"a", rows:{A:"-8.56, -4.05", B:"4.05, 8.56", C:"8.56, 4.05", D:"8.56, -4.05", E:"-4.05, -8.56"}}, ["C"]],
[`A crate is given an initial velocity up a rough ramp. It slows down, stops briefly, and then slides back down. The ramp is inclined at 20°, and the coefficient of kinetic friction is 0.12. Static friction is insufficient to prevent the crate from sliding downhill after it stops. Take downhill as positive. Which option shows the acceleration levels before and after the turning point?
A) +2.25, +4.46 m/s²
B) +4.46, +2.25 m/s²
C) −4.46, −2.25 m/s²
D) +4.46, −2.25 m/s²
E) −2.25, −4.46 m/s²`, "steps", {letters:"ABCDE", q:"a", rows:{A:"2.25, 4.46", B:"4.46, 2.25", C:"-4.46, -2.25", D:"4.46, -2.25", E:"-2.25, -4.46"}}, ["B"]],
[`The figure shows the position x as a function of time. Which option could represent the corresponding velocity v(t)?
A) Starts positive; crosses zero at 0.8, 2.4 and 4.1 s
B) Starts negative; crosses zero at 0.8, 2.4 and 4.1 s
C) Starts positive; crosses zero at 0.8 and 2.4 s
D) Starts positive; crosses zero at 1.0, 2.4 and 4.1 s`, "deriv", {g:"x", tp:"max 0.8, min 2.4, max 4.1", letters:"ABCD", rows:{A:{s:"+",z:"0.8, 2.4, 4.1"}, B:{s:"-",z:"0.8, 2.4, 4.1"}, C:{s:"+",z:"0.8, 2.4"}, D:{s:"+",z:"1.0, 2.4, 4.1"}}}, ["A"]],
[`The figure shows the velocity v as a function of time. Which option could represent the corresponding acceleration a(t)?
K) Starts negative; crosses zero at 1.2, 3.0 and 4.4 s
L) Starts positive; crosses zero at 1.2, 3.0 and 4.4 s
M) Starts negative; crosses zero at 1.2 and 3.0 s
N) Starts negative; crosses zero at 1.2, 2.8 and 4.4 s`, "deriv", {g:"v", tp:"min 1.2, max 3.0, min 4.4", letters:"KLMN", rows:{K:{s:"-",z:"1.2, 3.0, 4.4"}, L:{s:"+",z:"1.2, 3.0, 4.4"}, M:{s:"-",z:"1.2, 3.0"}, N:{s:"-",z:"1.2, 2.8, 4.4"}}}, ["K"]],
[`The plotted curve gives x(t). Which of the following could be its derivative?
P) Starts positive; zeros at 0.7, 2.0 and 3.6 s
Q) Starts negative; zeros at 0.7, 2.0 and 3.6 s
R) Starts negative; zeros at 0.7 and 2.0 s
S) Starts negative; zeros at 0.9, 2.0 and 3.6 s`, "deriv", {g:"x", tp:"min 0.7, max 2.0, min 3.6", letters:"PQRS", rows:{P:{s:"+",z:"0.7, 2.0, 3.6"}, Q:{s:"-",z:"0.7, 2.0, 3.6"}, R:{s:"-",z:"0.7, 2.0"}, S:{s:"-",z:"0.9, 2.0, 3.6"}}}, ["Q"]],
[`Two objects have position–time curves that intersect at time t₀. Which statements are necessarily true? Select all that apply.
A) They have the same position at t₀.
B) They have the same instantaneous velocity at t₀.
C) They have the same average velocity from 0 to t₀.
D) They travel the same total distance from 0 to t₀.
E) They have the same average speed from 0 to t₀.`, "twoxt", {start:true, cross:true, turn:"one", slope:"opp"}, ["A","C"]],
[`Two carts are represented by position–time curves that intersect at t₀. Which statements are true? Select all that apply.
A) The carts have the same position at t₀.
B) Their instantaneous velocities at t₀ are equal.
C) Their average velocities from 0 to t₀ are equal.
D) They have travelled the same distance from 0 to t₀.
E) Their average speeds from 0 to t₀ are equal.
F) Their speeds at t₀ are equal.`, "twoxt", {start:true, cross:true, turn:"none", slope:"same"}, ["A","B","C","D","E","F"]],
[`Two vehicles have position–time curves that meet at t₀. Which statements must be correct? Select all that apply.
A) They occupy the same position at t₀.
B) They have the same velocity at t₀.
C) Their average velocities over the interval from 0 to t₀ are equal.
D) They have travelled the same distance during that interval.
E) They have the same average speed during that interval.`, "twoxt", {start:true, cross:true, turn:"one", slope:"diff"}, ["A","C"]],
[`An ideal Atwood machine has a heavier mass M = 6 kg and a lighter mass m = 2 kg. The system is released from rest. The arrow lengths in each option are proportional to the force magnitudes, using one common scale. Which option gives both correct free-body diagrams?
A) Heavy: up 3, down 6; light: up 3, down 2
B) Heavy: up 2, down 6; light: up 2, down 2
C) Heavy: up 3, down 6; light: up 2, down 2
D) Heavy: up 6, down 6; light: up 3, down 2`, "fbd", {H:"M", L:"m", letters:"ABCD", rows:{A:{hu:3,hd:6,lu:3,ld:2}, B:{hu:2,hd:6,lu:2,ld:2}, C:{hu:3,hd:6,lu:2,ld:2}, D:{hu:6,hd:6,lu:3,ld:2}}}, ["A"]],
[`An ideal pulley connects two masses, M = 9 kg and m = 3 kg. The heavier mass is released from rest. Which pair of free-body diagrams is physically correct? All arrow lengths use the same force scale.
K) Heavy: up 4.5, down 9; light: up 3, down 3
L) Heavy: up 4.5, down 9; light: up 4.5, down 3
M) Heavy: up 4.5, down 3; light: up 4.5, down 3
N) Heavy: up 9, down 9; light: up 4.5, down 3`, "fbd", {H:"M", L:"m", letters:"KLMN", rows:{K:{hu:4.5,hd:9,lu:3,ld:3}, L:{hu:4.5,hd:9,lu:4.5,ld:3}, M:{hu:4.5,hd:3,lu:4.5,ld:3}, N:{hu:9,hd:9,lu:4.5,ld:3}}}, ["L"]],
[`A 12 kg mass and a 3 kg mass are connected by a light string over an ideal pulley. They are released from rest. Which option shows the correct free-body diagrams, with all arrow lengths drawn to a common scale?
P) Heavy: up 4.8, down 12; light: up 4.8, down 3
Q) Heavy: up 3, down 12; light: up 3, down 3
R) Heavy: up 4.8, down 12; light: up 12, down 3
S) Heavy: up 4.8, down 4.8; light: up 4.8, down 3`, "fbd", {H:"M", L:"m", letters:"PQRS", rows:{P:{hu:4.8,hd:12,lu:4.8,ld:3}, Q:{hu:3,hd:12,lu:3,ld:3}, R:{hu:4.8,hd:12,lu:12,ld:3}, S:{hu:4.8,hd:4.8,lu:4.8,ld:3}}}, ["P"]],
[`A charged particle is released from rest at point C in the electric field shown. Assume the field lines are horizontal and do not reverse direction anywhere in the displayed region. Which statements are correct? Select all that apply.
A) |E(A)| > |E(B)|
B) V(C) < V(D)
C) V(E) = V(F)
D) The electric field at C points to the right.
E) The electric field at C points to the left.`, "field", {q:"positive", mv:"right", rel:[["A","denser","B"],["C","right","D"],["E","samex","F"]]}, ["A","B","C","D"]],
[`For the electric field shown, a charged particle is released from rest at C. Assume the field lines are horizontal and do not reverse direction in the displayed region. Which statements are correct? Select all that apply.
A) |E(A)| > |E(B)|
B) |E(A)| < |E(B)|
C) V(C) < V(D)
D) V(E) = V(F)
E) The electric field at C points to the right.
F) The electric field at C points to the left.`, "field", {q:"negative", mv:"right", rel:[["A","sparser","B"],["C","left","D"],["E","samex","F"]]}, ["B","C","D","F"]],
[`A particle is released from rest at C in the electric field shown. The field lines are horizontal and have a consistent direction throughout the displayed region. Which statements are correct? Select all that apply.
A) |E(A)| > |E(B)|
B) V(C) < V(D)
C) V(C) > V(D)
D) V(E) = V(F)
E) The electric field at C points to the left.
F) The electric field at C points to the right.`, "field", {q:"negative", mv:"left", rel:[["A","denser","B"],["C","left","D"],["E","samex","F"]]}, ["A","C","D","F"]],
[`A spring is initially at its natural length. Its left end A and right end B are displaced from their initial positions. The positive displacement magnitudes are ΔxA and ΔxB. What is the magnitude of the spring force on either end?
A) k(ΔxA + ΔxB)
B) k|ΔxB − ΔxA|
C) kΔxA
D) kΔxB`, "spring", {a:"left", b:"right"}, ["A"]],
[`A spring initially at its natural length is held at both ends. The end displacements have positive magnitudes ΔxA and ΔxB. What is the magnitude of the force exerted by the spring on either end?
P) k|ΔxB − ΔxA|
Q) kΔxA
R) k(ΔxA + ΔxB)
S) kΔxB`, "spring", {a:"right", b:"left"}, ["R"]],
[`A spring starts at its natural length. Both ends are moved in the same direction, with ΔxA greater than ΔxB. The quantities ΔxA and ΔxB are positive displacement magnitudes. What is the magnitude of the spring force at either end?
A) k(ΔxA + ΔxB)
B) k(ΔxB − ΔxA)
C) k(ΔxA − ΔxB)
D) kΔxA`, "spring", {a:"left", b:"left"}, ["C"]],
[`A spring is initially unstretched. Both ends are moved to the right, and ΔxB is greater than ΔxA. The quantities are positive displacement magnitudes. What is the magnitude of the spring force on either end?
K) k(ΔxA + ΔxB)
L) k(ΔxA − ΔxB)
M) kΔxA
N) k(ΔxB − ΔxA)`, "spring", {a:"right", b:"right"}, ["N"]]
];
