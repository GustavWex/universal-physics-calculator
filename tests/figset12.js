/* Set 12 for tests/figdescribe.js: written from outside the project, without access to the rules.
   [text with options, kind, panel data, key, reason for the key]. Keys checked by hand. */
module.exports = [
[`A crate is pushed to the right across a rough level floor by a horizontal force and moves at constant speed. The figure shows six arrows K, L, M, N, P and Q. Which arrows represent forces acting on the crate?
A) K, L, M and N only
B) K, L and M only
C) K, L, M, N and P
D) L, M and N only`, "arrows", {"letters":"KLMNPQ","rows":{"K":"up","L":"down","M":"right","N":"left","P":"up-right","Q":"down-left"}}, ["A"], "Normal (up), weight (down), push (right), friction (left); nothing else acts."],
[`A sled slides down a smooth slope with no rope attached. Arrows A to F are drawn in the figure. Which arrows show forces acting on the sled?
A) A and C only
B) A, C and D
C) C and D only
D) A, C and E`, "arrows", {"letters":"ABCDEF","rows":{"A":"down","B":"up","C":"perpendicular to the incline (away from it)","D":"down along the incline","E":"up along the incline","F":"into the incline"}}, ["A"], "Smooth so no friction: only weight (down) and normal force (perpendicular away)."],
[`A block is driven up a rough incline by a horizontal push directed towards the slope, and it slides up the incline. Which arrows show forces acting on the block?
A) G, H, J and K only
B) G, H, J, K and L
C) G, H, K and L
D) G, H and K only`, "arrows", {"letters":"GHJKLM","rows":{"G":"down","H":"perpendicular to the incline (away from it)","J":"down along the incline","K":"right","L":"up along the incline","M":"left"}}, ["A"], "Weight G, normal H, kinetic friction J (opposes sliding up), push K; L is the direction of motion, not a force."],
[`A block on a rough horizontal table is connected by a rope over a pulley to a hanging mass. The block is given a shove and first slides away from the pulley, stops, and then slides back towards it. Take the direction of the block's first motion as positive. Which graph shows the acceleration of the block against time?
A) Graph K
B) Graph L
C) Graph M
D) Graph N
E) Graph P`, "steps", {"letters":"KLMNP","q":"a","rows":{"K":"-3, -1","L":"-1, -3","M":"3, 1","N":"-3, 1","P":"-1, -1"}}, ["A"], "Moving away: friction and rope both oppose it, a = -(T+f)/m; after turning friction flips so a = -(T-f)/m, smaller magnitude, still negative."],
[`A block is given a push up a rough incline and slides up, stops momentarily, then slides back down (the slope is steeper than friction can hold). Take up the incline as the positive direction. Which graph shows the block's acceleration against time?
A) Graph A
B) Graph B
C) Graph C
D) Graph D`, "steps", {"letters":"ABCD","q":"a","rows":{"A":"-4, -6","B":"-6, -4","C":"6, 4","D":"-6, 4"}}, ["B"], "Up: g sin + mu g cos down the slope (-6); down: g sin - mu g cos (-4); both negative, smaller second."],
[`A cart on a rough level track is tied by a rope over a pulley at the left end to a hanging weight. The cart is given a push to the right, slows, stops, and then is pulled back to the left. Take right as the positive direction. Which graph shows the acceleration of the cart?
A) −4 m/s² before the turn, then −2 m/s²
B) −2 m/s² before the turn, then −4 m/s²
C) 4 m/s² before the turn, then 2 m/s²
D) −4 m/s² before the turn, then 2 m/s²`, "steps", {"letters":"ABCD","q":"a","rows":{"A":"-4, -2","B":"-2, -4","C":"4, 2","D":"-4, 2"}}, ["A"], "Pull is leftwards (negative); friction adds to it going right and subtracts going left, so -(T+f)/m then -(T-f)/m."],
[`The figure shows the position x of a particle against time t. Which graph shows its velocity against time?
A) Graph A
B) Graph B
C) Graph C
D) None of the above`, "deriv", {"g":"x","tp":"max 1, min 3, max 4.5","letters":"ABC","rows":{"A":{"s":"+","z":"1, 3, 4.5"},"B":{"s":"-","z":"1, 3, 4.5"},"C":{"s":"+","z":"2, 4"}}}, ["A"], "x rises at the start so v > 0, and v = 0 at the extrema at 1, 3, 4.5."],
[`The figure shows the velocity v of a cart against time t. Which graph shows its acceleration?
A) Graph K
B) Graph L
C) Graph M
D) None of the above`, "deriv", {"g":"v","tp":"min 1, max 2.5","letters":"KLM","rows":{"K":{"s":"-","z":"1, 2.5"},"L":{"s":"+","z":"0.5, 2"},"M":{"s":"-","z":"1.5, 3"}}}, ["A"], "v falls initially so a < 0 at start; a = 0 at the min at 1 and the max at 2.5."],
[`A graph of the position x of a body against time t is shown. Which statement about the body's velocity is correct?
A) Graph P is its velocity against time
B) Graph Q is its velocity against time
C) Graph R is its velocity against time
D) None of the above`, "deriv", {"g":"x","tp":"min 1.5, max 3","letters":"PQR","rows":{"P":{"s":"+","z":"1.5, 3"},"Q":{"s":"-","z":"3, 4.5"},"R":{"s":"-","z":"1, 2.5"}}}, ["D"], "x falls first so v < 0 at start with zeros at 1.5 and 3: that graph is not offered."],
[`Two particles move along the x-axis. Their positions against time are shown, and the curves cross at time t0. Which of these statements are true? Select all that apply.
A) The particles are at the same position at t0.
B) The particles have the same velocity at t0.
C) The particles have the same average velocity from 0 to t0.
D) The particles have travelled the same distance from 0 to t0.`, "twoxt", {"start":true,"cross":true,"turn":"none","slope":"diff"}, ["A","C","D"], "Same start and same position at t0 gives same displacement and average velocity; no turning so same distance; slopes differ so velocities differ."],
[`The position of two sleds along a straight track is plotted against time. At t0 the curves cross. Which statements are correct? Select all that apply.
A) The sleds are at the same place at t0.
B) The sleds have the same average velocity from 0 to t0.
C) The sleds have travelled the same distance from 0 to t0.
D) The sleds have the same velocity at t0.
E) The sleds have the same average speed from 0 to t0.`, "twoxt", {"start":true,"cross":true,"turn":"one","slope":"diff"}, ["A","B"], "Same displacement so A, B; one turns back so distance and average speed differ; slopes differ."],
[`Two protons drift along a line; their x–t curves meet at time t0, as shown. Which statements must be true? Select all that apply.
A) They are at the same position at t0.
B) They have the same velocity at t0.
C) They have the same speed at t0.
D) They have travelled the same distance from 0 to t0.
E) They have the same acceleration at t0.`, "twoxt", {"start":true,"cross":true,"turn":"none","slope":"same"}, ["A","B","C","D"], "Same position, equal slopes so same velocity and speed, no turning so same distance; curvature (acceleration) is not determined."],
[`Two blocks of different mass hang from a light string over a frictionless pulley and are released from rest. The free-body diagrams of the two blocks (arrow lengths drawn to scale) are shown for four proposals. Which proposal is correct?
A) Diagram A
B) Diagram B
C) Diagram C
D) Diagram D`, "fbd", {"H":"M","L":"m","letters":"ABCD","rows":{"A":{"hu":6,"hd":6,"lu":3,"ld":3},"B":{"hu":4,"hd":6,"lu":6,"ld":3},"C":{"hu":4,"hd":6,"lu":4,"ld":3},"D":{"hu":3,"hd":6,"lu":4,"ld":3}}}, ["C"], "Equal tensions below the heavy weight and above the light weight (M=2m: T=4, weights 6 and 3)."],
[`An Atwood machine with a frictionless pulley and a light string is released from rest. The heavy block M is three times heavier than the light block m. Which pair of free-body diagrams is correct?
A) Diagram P
B) Diagram Q
C) Diagram R
D) Diagram S`, "fbd", {"H":"M","L":"m","letters":"PQRS","rows":{"P":{"hu":2,"hd":6,"lu":2,"ld":2},"Q":{"hu":3,"hd":3,"lu":3,"ld":2},"R":{"hu":3,"hd":6,"lu":3,"ld":2},"S":{"hu":3,"hd":6,"lu":3,"ld":4}}}, ["C"], "M=3m: T = 3 units with weights 6 and 2; heavy accelerates down by 3, light up by 1, same acceleration."],
[`Two masses are connected by a string over an ideal pulley and let go from rest. The heavy mass is three times the light one. Choose the correct free-body diagrams.
A) Diagram A
B) Diagram B
C) Diagram C
D) Diagram D`, "fbd", {"H":"M","L":"m","letters":"ABCD","rows":{"A":{"hu":12,"hd":12,"lu":4,"ld":4},"B":{"hu":6,"hd":12,"lu":6,"ld":4},"C":{"hu":4,"hd":12,"lu":4,"ld":4},"D":{"hu":8,"hd":12,"lu":8,"ld":4}}}, ["B"], "T=1.5 mg: (12-6)=3(6-4)... both give a=6/M-units; only equal tensions between 4 and 12 with consistent a is 6."],
[`A proton is released from rest in the electric field shown and starts moving to the right. Which of these statements is correct?
A) |E(A)| > |E(B)|
B) V(C) < V(D)
C) The field at C points to the left.
D) |E(C)| > |E(D)|`, "field", {"q":"positive","mv":"right","rel":[["A","denser","B"],["C","equal","D"],["D","right","C"]]}, ["A"], "More field lines per area at A than B so |E(A)|>|E(B)|; field points right so V decreases rightwards, V(C)>V(D); C,D equal density."],
[`An electron is released from rest in the field shown and accelerates to the left. Select all correct statements.
A) |E(K)| < |E(L)|
B) V(M) < V(L)
C) V(M) > V(L)
D) The field at L points to the left.
E) A proton at L would be pushed to the left.`, "field", {"q":"negative","mv":"left","rel":[["K","sparser","L"],["M","left","L"]]}, ["A","C"], "Electron moves opposite to E so field points right; V falls to the right, so V(M)>V(L); K sparser than L."],
[`A proton is released from rest at a point in the field shown and moves to the left. Which statement is correct?
A) |E(P)| < |E(R)|
B) |E(Q)| > |E(R)|
C) V(R) < V(P)
D) V(R) > V(P)
E) The field at R points to the right.`, "field", {"q":"positive","mv":"left","rel":[["P","denser","Q"],["Q","equal","R"],["R","right","P"]]}, ["D"], "Proton moves along E so E points left and V decreases to the left; R is right of P so V(R)>V(P)."],
[`A comet moves on an elliptical orbit around the Sun, which is located at one focus. Velocity arrows are drawn at the marked points. Which point is closest to the Sun?
A) Point K
B) Point L
C) Point M
D) Point N`, "orbit", {"p":"M"}, ["C"], "Speed is greatest at closest approach (perihelion)."],
[`A comet orbits a star on the ellipse shown, with the velocity arrows drawn to scale. At which point is the gravitational potential energy of the comet lowest?
A) Point P
B) Point Q
C) Point R
D) Point S`, "orbit", {"p":"Q"}, ["B"], "Potential energy is lowest where the comet is nearest the star, where speed is greatest."],
[`A satellite moves on the elliptical orbit shown with the Earth at one focus. Which marked point is the perigee, the point where the satellite is nearest to Earth?
A) Point A
B) Point B
C) Point C
D) Point D`, "orbit", {"p":"B"}, ["B"], "Perigee is where the orbital speed is greatest (longest arrows)."],
[`A light spring is held between two hands. End A and end B are moved by ΔxA and ΔxB as shown. What is the magnitude of the force the spring exerts on end A?
A) k(ΔxA + ΔxB)
B) k(ΔxB − ΔxA)
C) kΔxA
D) kΔxB`, "spring", {"a":"left","b":"right"}, ["A"], "The ends move apart, so the spring is stretched by ΔxA + ΔxB."],
[`A light spring with constant k is held at both ends. End A is moved by ΔxA and end B by ΔxB, with ΔxB larger than ΔxA, in the directions shown. What is the magnitude of the force on end B?
A) k(ΔxA + ΔxB)
B) k(ΔxB − ΔxA)
C) kΔxB
D) k(ΔxA − ΔxB)`, "spring", {"a":"right","b":"right"}, ["B"], "Both ends move the same way, the length changes by ΔxB − ΔxA; the magnitude is k(ΔxB − ΔxA)."],
[`A massless spring of constant k joins end A and end B. Both ends are moved by the displacements shown, where ΔxA is greater than ΔxB. What is the magnitude of the force on each end?
A) k(ΔxA + ΔxB)
B) k(ΔxB − ΔxA)
C) k(ΔxA − ΔxB)
D) kΔxA`, "spring", {"a":"left","b":"left"}, ["C"], "Same direction: length change is ΔxA − ΔxB (positive), force k(ΔxA − ΔxB); the option k(ΔxB − ΔxA) is negative."],
];
