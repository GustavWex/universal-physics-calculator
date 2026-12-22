/* A third set of exam-style questions written for testing, in the exam's own mix: numbers,
   options written with symbols, statement questions, several correct answers, Danish, and
   questions that cannot be answered without their figure. A figure question counts as handled
   when the calculator says it needs the figure and does not guess.
   node tests/exam_style.js [-j N] [-v]   (4 processes by default, tools/par.js; -j 1 for one) */
"use strict";
const { load } = require("./load");
const { predict } = require("./predict");

/* [kind, type, text with options, key] ; kind: num | sym | stat | fig */
const X = [
  // ---- numbers
  ["num", "single", `A 2.0 kg block is released from rest at the top of a frictionless ramp 1.5 m high. What is its speed at the bottom?
A) 2.7 m/s
B) 3.8 m/s
C) 5.4 m/s
D) 7.7 m/s
E) 29 m/s`, ["C"]],
  ["num", "single", `En bil kører med 72 km/t og bremser jævnt til stilstand på 40 m. Hvad er størrelsen af accelerationen?
A) 2.5 m/s²
B) 5.0 m/s²
C) 10 m/s²
D) 65 m/s²
E) 1.8 m/s²`, ["B"]],
  ["num", "single", `A satellite moves in a circular orbit 500 km above the Earth's surface. The Earth has mass 5.97×10^24 kg and radius 6.37×10^6 m. What is the orbital speed of the satellite?
A) 6.2 km/s
B) 7.6 km/s
C) 7.9 km/s
D) 10.8 km/s
E) 11.2 km/s`, ["B"]],
  ["num", "single", `How much heat is needed to raise the temperature of 2.0 kg of water from 15 °C to 80 °C? The specific heat capacity of water is 4186 J/(kg K).
A) 0.27 MJ
B) 0.54 MJ
C) 0.67 MJ
D) 1.1 MJ
E) 2.2 MJ`, ["B"]],
  ["num", "single", `A Carnot engine works between a hot reservoir at 500 °C and a cold reservoir at 20 °C. What is its efficiency?
A) 4 %
B) 38 %
C) 62 %
D) 96 %
E) 100 %`, ["C"]],
  ["num", "single", `An ideal gas of 0.50 mol is kept at a pressure of 2.0 atm and a temperature of 300 K. What is its volume?
A) 3.1 L
B) 6.2 L
C) 12 L
D) 25 L
E) 0.62 L`, ["B"]],
  ["num", "single", `Two point charges of +2.0 µC and −3.0 µC are 0.30 m apart. What is the magnitude of the force between them?
A) 0.20 N
B) 0.60 N
C) 1.8 N
D) 6.0 N
E) 0.060 N`, ["B"]],
  ["num", "single", `A proton moves at 2.0×10^6 m/s perpendicular to a uniform magnetic field of 0.40 T. What is the radius of its circular path?
A) 1.3 cm
B) 2.6 cm
C) 5.2 cm
D) 10 cm
E) 0.26 cm`, ["C"]],
  ["num", "single", `A 4.0 Ω and a 12 Ω resistor are connected in parallel to a 9.0 V battery with negligible internal resistance. What is the current from the battery?
A) 0.56 A
B) 0.75 A
C) 2.25 A
D) 3.0 A
E) 1.5 A`, ["D"]],
  ["num", "single", `A solid disk with mass 3.0 kg and radius 0.20 m spins at 120 rpm. What is its rotational kinetic energy?
A) 1.2 J
B) 2.4 J
C) 4.7 J
D) 9.5 J
E) 19 J`, ["C"]],
  ["num", "multiple", `A ball is thrown straight up with a speed of 12 m/s. At what times is the ball 5.0 m above the release point?
A) 0.25 s
B) 0.53 s
C) 0.92 s
D) 1.22 s
E) 1.91 s
F) 2.44 s`, ["B", "E"]],
  ["num", "single", `A 60 kg skater spins with angular velocity 2.0 rad/s with arms out, moment of inertia 4.0 kg m². She pulls in her arms so the moment of inertia becomes 1.6 kg m². What is her new angular velocity?
A) 0.8 rad/s
B) 2.0 rad/s
C) 3.2 rad/s
D) 5.0 rad/s
E) 12.5 rad/s`, ["D"]],
  ["num", "single", `Two blocks of mass 3.0 kg each lie side by side on a frictionless floor. A horizontal force of 12 N pushes the first block. What is the acceleration of the blocks' centre of mass?
A) 1.0 m/s²
B) 2.0 m/s²
C) 4.0 m/s²
D) 6.0 m/s²
E) 0.5 m/s²`, ["B"]],
  ["num", "single", `Air at 25 °C is compressed adiabatically so the volume becomes 20 % smaller. γ = 1.40. What is the temperature after the compression?
A) 31 °C
B) 45 °C
C) 53 °C
D) 85 °C
E) 103 °C`, ["C"]],
  // ---- options written with symbols
  ["sym", "single", `A stone is thrown vertically upward with speed v0. Air resistance is ignored. What is the maximum height h above the release point?
A) h = v0 g
B) h = v0 2g
C) h = v02 g
D) h = v02 2g
E) h = 2v02 g`, ["D"]],
  ["sym", "single", `A mass m hangs from a spring with spring constant k and oscillates vertically. What is the period T of the oscillation?
A) T = 2π√k m
B) T = 2π√m k
C) T = √m k
D) T = 2π m k
E) T = 1 2π √k m`, ["B"]],
  ["sym", "single", `A car drives over the top of a hill whose shape is a circular arc of radius R. What is the largest speed v the car can have at the top without leaving the road?
A) v = gR
B) v = √gR
C) v = √2gR
D) v = √g R
E) v = 2gR`, ["B"]],
  ["sym", "single", `A block of mass m slides from rest down a frictionless incline from the height h. What is its speed v at the bottom?
A) v = √gh
B) v = √2gh
C) v = 2gh
D) v = √2mgh
E) v = √h 2g`, ["B"]],
  ["sym", "single", `A body of mass m moving with speed v collides with an identical body at rest, and the two stick together. What is the speed u of the two bodies after the collision?
A) u = v
B) u = 1/2 v
C) u = 1/4 v
D) u = 2v
E) u = v √2`, ["B"]],
  ["sym", "single", `A planet has mass M and radius R. What is the escape speed v from its surface? G is the gravitational constant.
A) v = √GM R
B) v = √2GM R
C) v = 2GM R
D) v = √GM 2R
E) v = GM R2`, ["B"]],
  ["sym", "single", `A small ball of mass m moves in a horizontal circle of radius r with constant speed v on a frictionless table, held by a string. What is the tension F in the string?
A) F = mv r
B) F = mv2 r
C) F = mr v2
D) F = mv2 2r
E) F = mg`, ["B"]],
  ["sym", "single", `An object starts from rest and moves with constant acceleration a for a time t. What is the distance s covered?
A) s = at
B) s = at2
C) s = 1/2 at2
D) s = 1/2 at
E) s = 2at2`, ["C"]],
  ["sym", "multiple", `In a model, the drag on a falling sphere depends on the speed v, the radius r and the gravitational acceleration g. Which of the following are natural scales for time or length?
A) r g
B) √r g
C) v g
D) v2 g
E) g v2
F) vr`, ["B", "C", "D"]],
  ["sym", "single", `Two disks rotate on the same axle. Disk 1 has moment of inertia I1 and angular velocity ω1. Disk 2, which is not rotating, is dropped onto disk 1, and the two end with a common angular velocity ω2 = 1/4 ω1. What is the moment of inertia I2 of disk 2?
A) I2 = 1/4 I1
B) I2 = 1/3 I1
C) I2 = 3 I1
D) I2 = 4 I1
E) I2 = 3/4 I1`, ["C"]],
  ["sym", "single", `To klodser A og B bevæger sig mod hinanden på et glat bord med samme fart u. Klods A har massen m og bevæger sig mod højre, klods B har massen 2m og bevæger sig mod venstre. Klodserne støder sammen i et fuldstændig uelastisk stød og hænger sammen bagefter.
Hvor stor en brøkdel af den kinetiske energi er tilbage efter stødet?
A) 0
B) 1/9
C) 1/3
D) 1/2
E) 1`, ["B"]],
  // ---- statement questions
  ["stat", "multiple", `A heavy truck and a small car collide head on. Which of the following statements are correct about the collision?
A) The truck and the car receive the same magnitude of momentum (impulse) from their interaction.
B) The truck receives a greater amount of momentum than the car.
C) The car receives a greater amount of momentum than the truck.
D) The car and the truck receive equal amounts of kinetic energy from the interaction.`, ["A"]],
  ["stat", "multiple", `An ideal gas is expanded slowly and reversibly at constant temperature while in contact with a heat reservoir. How does the entropy change?
A) The entropy of the gas increases.
B) The entropy of the gas is constant.
C) The entropy of the gas decreases.
D) The entropy of the universe increases.
E) The entropy of the universe is constant.
F) The entropy of the universe decreases.`, ["A", "E"]],
  ["stat", "multiple", `A gas expands freely into a vacuum in an insulated container. Which statements are correct?
A) The entropy of the universe increases.
B) The entropy of the universe is constant.
C) The entropy of the universe decreases.`, ["A"]],
  ["stat", "multiple", `A ball is thrown vertically upward and falls back to the starting point. Air resistance is not negligible. Which statements are correct?
A) The time it takes to rise is the same as the time it takes to fall.
B) The time it takes to fall is longer than the time it takes to rise.
C) The magnitude of the acceleration on the way up is greater than on the way down.
D) The magnitude of the acceleration on the way up is the same as on the way down.`, ["B", "C"]],
  ["stat", "single", `A proton moves parallel to a long straight wire, in the same direction as the current in the wire. How does the magnetic field from the wire affect the proton?
A) The proton is deflected towards the wire
B) The proton is deflected away from the wire
C) The proton's speed increases
D) The proton's velocity is unchanged`, ["A"]],
  ["stat", "multiple", `Two blocks with masses M and 3M lie at rest on a smooth table with a compressed spring between them. The spring is released and pushes the blocks apart. Which statements are correct?
A) The two blocks receive the same amount of impulse from the spring.
B) The large block receives a greater impulse than the small block.
C) The small block receives more kinetic energy than the large block.
D) The large block receives more kinetic energy than the small block.
E) The two blocks receive the same kinetic energy.`, ["A", "C"]],
  ["stat", "multiple", `n mol of a monatomic ideal gas at pressure p1 and volume V1 first expands in an isobaric process where the volume is doubled, and then in an isochoric process where the pressure is doubled. Which statements are correct?
A) The work done by the gas in the two processes is W = p1V1.
B) The work done by the gas in the two processes is W = 2 p1V1.
C) The temperature in the final state is T = 4 p1V1 nR.
D) The temperature in the final state is T = 2 p1V1 nR.
E) During the isobaric process the gas receives the heat 5/2 p1V1.
F) During the isobaric process the gas receives the heat 3/2 p1V1.`, ["A", "C", "E"]],
  ["stat", "multiple", `A ball rolls off with no rotation on a rough horizontal floor: it is released sliding without rotation and moves to the right. Which statements are correct shortly after the release?
A) The frictional force is static friction.
B) The frictional force is kinetic friction.
C) The angular acceleration is positive.
D) The angular acceleration is negative.`, ["B", "C"]],
  // ---- needs the figure: handled when the calculator says so and does not guess
  ["fig", "single", `The figure shows the velocity of a car as a function of time. How far does the car travel in the first 8 s?
A) 20 m
B) 40 m
C) 60 m
D) 80 m`, ["B"]],
  ["fig", "multiple", `The pV-diagram below shows a cyclic process for an ideal gas. Select the correct statements.
A) During AB the gas does positive work
B) During BC heat is added
C) During CD the gas does negative work
D) During DA heat is removed`, ["A", "D"]],
  ["fig", "single", `Which of the forces shown (A–F) act on the block sliding down the incline?
A) A
B) B
C) C
D) D`, ["B"]],
  ["fig", "single", `Three charges are placed as shown in the figure. What is the direction of the total force on the charge at the origin?
A) Up
B) Down
C) Left
D) Right`, ["C"]],
  ["fig", "single", `Figuren viser kraften på en bold som funktion af tiden under et spark. Hvad er boldens fart efter sparket? Bolden har massen 0.45 kg og ligger stille før sparket.
A) 10 m/s
B) 20 m/s
C) 30 m/s
D) 40 m/s`, ["B"]],
  ["fig", "single", `A current loop is placed in the magnetic field sketched below. In which direction does the loop start to rotate?
A) Clockwise
B) Counterclockwise
C) It does not rotate`, ["A"]],
  ["fig", "single", `Use the values from the previous question. What is the temperature at point C?
A) 300 K
B) 450 K
C) 600 K
D) 900 K`, ["C"]],
  ["fig", "single", `The table below gives the measured period for five pendulum lengths. Find g with a regression.
A) 9.6 m/s²
B) 9.8 m/s²
C) 10.0 m/s²
D) 10.2 m/s²`, ["B"]]
];


/* written after the set above was tuned, to measure how well the fixes carry over */
const Y = [
  ["num", "single", `A 1.5 kg cart moving at 4.0 m/s collides with a 2.5 kg cart at rest. The carts stick together. What is their common speed after the collision?
A) 0.75 m/s
B) 1.5 m/s
C) 2.4 m/s
D) 3.0 m/s
E) 4.0 m/s`, ["B"]],
  ["num", "single", `A 5.0 kg box is pushed up an incline of 25° by a force parallel to the incline. The box moves at constant speed and the coefficient of kinetic friction is 0.30. How large is the force?
A) 12 N
B) 21 N
C) 34 N
D) 44 N
E) 49 N`, ["C"]],
  ["num", "single", `A 0.20 kg ice cube at 0 °C is put in 1.0 kg of water at 30 °C in an insulated cup. The latent heat of fusion of ice is 334 kJ/kg. What is the final temperature when all the ice has melted?
A) 7.0 °C
B) 12 °C
C) 14 °C
D) 19 °C
E) 25 °C`, ["B"]],
  ["num", "single", `Hvor lang tid tager det en sten at falde 20 m, når den slippes fra hvile? Se bort fra luftmodstand.
A) 1.0 s
B) 1.4 s
C) 2.0 s
D) 2.9 s
E) 4.1 s`, ["C"]],
  ["num", "single", `A pendulum has a length of 0.80 m. What is the period for small oscillations?
A) 0.90 s
B) 1.3 s
C) 1.8 s
D) 2.5 s
E) 5.6 s`, ["C"]],
  ["num", "single", `A copper wire is 10 m long and has a cross-sectional area of 1.0 mm². The resistivity of copper is 1.7×10^-8 Ω m. What is the resistance of the wire?
A) 0.017 Ω
B) 0.17 Ω
C) 1.7 Ω
D) 17 Ω
E) 0.0017 Ω`, ["B"]],
  ["num", "single", `A long straight wire carries a current of 15 A. What is the magnetic field 5.0 cm from the wire?
A) 6.0 µT
B) 30 µT
C) 60 µT
D) 190 µT
E) 0.60 µT`, ["C"]],
  ["num", "single", `A refrigerator has a coefficient of performance of 3.5 and uses 120 W of electric power. How much heat does it remove from the inside per second?
A) 34 W
B) 120 W
C) 300 W
D) 420 W
E) 540 W`, ["D"]],
  ["num", "single", `A wheel starts from rest and has a constant angular acceleration of 2.0 rad/s². How many revolutions does it make in the first 10 s?
A) 8.0
B) 16
C) 32
D) 100
E) 200`, ["B"]],
  ["num", "single", `A heat engine takes in 800 J of heat from a hot reservoir and gives 500 J of heat to a cold reservoir in each cycle. What is its efficiency?
A) 0.38
B) 0.63
C) 0.60
D) 1.6
E) 0.25`, ["A"]],
  ["num", "single", `A car of mass 1000 kg accelerates from 0 to 25 m/s in 10 s on a level road. What is the average power delivered to the car?
A) 2.5 kW
B) 12.5 kW
C) 31 kW
D) 62.5 kW
E) 125 kW`, ["C"]],
  ["sym", "single", `A ball is thrown horizontally with speed v from a height h above level ground. Air resistance is ignored. How long does it take to reach the ground?
A) t = h g
B) t = √h g
C) t = √2h g
D) t = 2h v
E) t = v g`, ["C"]],
  ["sym", "single", `A bullet of mass m and speed v gets stuck in a block of mass M that is at rest on a frictionless surface. What is the speed V of the block afterwards?
A) V = v
B) V = mv M
C) V = mv M + m
D) V = Mv m
E) V = (M + m)v m`, ["C"]],
  ["sym", "single", `A spring with spring constant k is compressed a distance x and launches a block of mass m on a frictionless surface. What is the block's speed v when it leaves the spring?
A) v = kx m
B) v = x√k m
C) v = x√m k
D) v = kx2 m
E) v = √kx m`, ["B"]],
  ["sym", "single", `A satellite moves in a circular orbit of radius r around a planet of mass M. G is the gravitational constant. What is the period T of the orbit?
A) T = 2π√r3 GM
B) T = 2π√GM r3
C) T = 2πr GM
D) T = √r3 GM
E) T = 2π r2 GM`, ["A"]],
  ["sym", "single", `An object falls from rest from the height h. Air resistance is ignored. What is its speed v just before it hits the ground?
A) v = gh
B) v = √gh
C) v = √2gh
D) v = 2gh
E) v = √h 2g`, ["C"]],
  ["sym", "single", `A charged particle with charge q and mass m moves with speed v perpendicular to a uniform magnetic field B. What is the radius r of its path?
A) r = qB mv
B) r = mv qB
C) r = mqv B
D) r = m qvB
E) r = v qB`, ["B"]],
  ["sym", "multiple", `A model for a pendulum contains the length L, the mass m and the gravitational acceleration g. Which of the following are natural scales for time?
A) √L g
B) L g
C) √g L
D) mL g
E) √mL g`, ["A"]],
  ["stat", "multiple", `An ideal gas is compressed adiabatically. Which statements are correct?
A) No heat is exchanged with the surroundings.
B) The temperature of the gas increases.
C) The internal energy of the gas decreases.
D) Work is done on the gas.`, ["A", "B", "D"]],
  ["stat", "multiple", `A rocket at rest in space ejects a small amount of gas. Which statements are correct about the interaction between the rocket and the gas?
A) The rocket and the gas receive the same magnitude of momentum.
B) The rocket receives a greater amount of momentum than the gas.
C) The gas receives more kinetic energy than the rocket.
D) The rocket receives more kinetic energy than the gas.`, ["A", "C"]],
  ["stat", "single", `An electron moves parallel to a long straight wire in the same direction as the current. What happens?
A) The electron is deflected towards the wire
B) The electron is deflected away from the wire
C) The electron's speed increases
D) The electron's velocity is unchanged`, ["B"]],
  ["stat", "multiple", `An ideal gas in a cylinder is compressed slowly at constant temperature, in contact with a large reservoir. How does the entropy change?
A) The entropy of the gas increases.
B) The entropy of the gas decreases.
C) The entropy of the universe increases.
D) The entropy of the universe is constant.`, ["B", "D"]],
  ["stat", "multiple", `An ideal gas undergoes an isothermal expansion. Which statements are correct?
A) The internal energy of the gas is unchanged.
B) Heat is added to the gas.
C) The gas does positive work.
D) The temperature of the gas decreases.`, ["A", "B", "C"]],
  ["fig", "single", `The graph shows the acceleration of a cart as a function of time. The cart starts from rest. What is its speed at t = 6 s?
A) 3 m/s
B) 6 m/s
C) 9 m/s
D) 12 m/s`, ["C"]],
  ["fig", "single", `Grafen viser positionen af en bil som funktion af tiden. Hvad er bilens fart til tiden t = 4 s?
A) 2 m/s
B) 4 m/s
C) 6 m/s
D) 8 m/s`, ["B"]],
  ["fig", "multiple", `The circuit shown in the figure has three identical resistors. Which statements are correct?
A) The current through R1 is the largest
B) The voltage across R2 equals the voltage across R3
C) R2 and R3 carry the same current`, ["A", "B", "C"]],
  ["fig", "single", `Two masses are connected by a string over a pulley as sketched. What is the acceleration?
A) 1.2 m/s²
B) 2.5 m/s²
C) 4.9 m/s²
D) 9.8 m/s²`, ["B"]],
  ["fig", "single", `The cycle ABCA in the diagram consists of an isochoric, an isobaric and an isothermal process. What is the net work in one cycle?
A) 120 J
B) 240 J
C) 360 J
D) 480 J`, ["B"]],
  ["fig", "single", `In which of the situations A–D is the magnetic force on the wire largest?
A) A
B) B
C) C
D) D`, ["C"]],
  ["fig", "single", `The figure shows the trajectory of a ball. Which launch speed and angle fit the trajectory?
A) 10 m/s and 40°
B) 10 m/s and 60°
C) 12 m/s and 40°
D) 12 m/s and 60°`, ["C"]]
];

/* a third batch, written after the second was tuned and run blind once */
const Z = [
  ["num", "single", `A ball is kicked horizontally off a table 1.8 m high and lands 2.4 m from the edge of the table. What was its launch speed?
A) 2.0 m/s
B) 2.8 m/s
C) 4.0 m/s
D) 5.6 m/s
E) 7.9 m/s`, ["C"]],
  ["num", "single", `A 2.0 kg mass on a 0.80 m long string moves in a vertical circle. At the lowest point its speed is 4.0 m/s. What is the tension in the string there?
A) 20 N
B) 40 N
C) 49 N
D) 60 N
E) 80 N`, ["D"]],
  ["num", "single", `A 70 kg skier starts from rest and slides 50 m down a 20° slope. The coefficient of kinetic friction is 0.10. What is the skier's speed after the 50 m?
A) 7.8 m/s
B) 11 m/s
C) 16 m/s
D) 18 m/s
E) 22 m/s`, ["C"]],
  ["num", "single", `A spring with spring constant 400 N/m is compressed 0.10 m and launches a 0.050 kg ball straight up. How high above the release point does the ball rise?
A) 1.0 m
B) 2.0 m
C) 4.1 m
D) 8.2 m
E) 16 m`, ["C"]],
  ["num", "single", `A satellite moves in a circular orbit 400 km above the surface of the Earth. The Earth has mass 5.97×10^24 kg and radius 6.37×10^6 m. What is the period of the orbit?
A) 46 min
B) 65 min
C) 84 min
D) 92 min
E) 130 min`, ["D"]],
  ["num", "single", `2.0 mol of an ideal gas expands isothermally at 300 K from 10 L to 30 L. How much work does the gas do?
A) 1.7 kJ
B) 2.7 kJ
C) 5.5 kJ
D) 11 kJ
E) 15 kJ`, ["C"]],
  ["num", "single", `A Carnot engine works between 600 K and 300 K and takes in 1200 J of heat per cycle. How much work does it do per cycle?
A) 300 J
B) 400 J
C) 600 J
D) 800 J
E) 1200 J`, ["C"]],
  ["num", "single", `Two point charges, +2.0 μC and -3.0 μC, are 0.30 m apart. What is the magnitude of the force between them?
A) 0.18 N
B) 0.30 N
C) 0.60 N
D) 1.2 N
E) 1.8 N`, ["C"]],
  ["num", "single", `A proton moves with speed 2.0×10^6 m/s perpendicular to a uniform magnetic field of 0.50 T. What is the radius of its circular path?
A) 0.8 cm
B) 2.1 cm
C) 4.2 cm
D) 8.4 cm
E) 17 cm`, ["C"]],
  ["num", "single", `A long solenoid has 2000 turns per metre and carries a current of 1.5 A. What is the magnetic field inside it?
A) 0.94 mT
B) 1.9 mT
C) 3.8 mT
D) 7.5 mT
E) 12 mT`, ["C"]],
  ["num", "single", `A 12 V battery with internal resistance 0.50 Ω delivers a current of 4.0 A. What is the voltage across its terminals?
A) 2.0 V
B) 8.0 V
C) 10 V
D) 12 V
E) 14 V`, ["C"]],
  ["num", "single", `En bil kører med 72 km/t og bremser jævnt til standsning over en strækning på 40 m. Hvor lang tid tager opbremsningen?
A) 1.1 s
B) 2.0 s
C) 2.8 s
D) 4.0 s
E) 5.6 s`, ["D"]],
  ["sym", "single", `A ball is thrown horizontally with speed v0 from a height h above flat ground. How far from the point below the launch does it land?
A) L = v0 h g
B) L = v0√2h g
C) L = v0√h 2g
D) L = 2v0 h g
E) L = v0√g h`, ["B"]],
  ["sym", "single", `A moon moves in a circular orbit of radius r around a planet of mass M. What is the moon's speed v?
A) v = GM r
B) v = √GM r
C) v = √2GM r
D) v = GM r2
E) v = √GM 2r`, ["B"]],
  ["sym", "single", `A block of mass m hangs from a spring with spring constant k and oscillates. What is the period T?
A) T = 2π√k m
B) T = 2π√m k
C) T = 2π m k
D) T = π√m k
E) T = 2π√2m k`, ["B"]],
  ["stat", "multiple", `An ideal gas is compressed adiabatically. Which statements are correct?
A) No heat is exchanged with the surroundings.
B) The internal energy of the gas increases.
C) The temperature of the gas decreases.
D) The gas does positive work on the surroundings.
E) The internal energy of the gas is unchanged.`, ["A", "B"]],
  ["stat", "single", `A student times a pendulum and gets 9.2 s. Earlier, a series of identical measurements gave 10.1 s, 10.3 s, 9.9 s, 10.2 s and 10.0 s. Can the new measurement be the same as the earlier ones?
A) Yes
B) Maybe
C) No`, ["C"]],
  ["stat", "multiple", `A device works between Th = 400 K and Tc = 300 K. It is given that Qh = 50 kJ and W = 10 kJ. Which statements are correct?
A) |Qc| = 40 kJ
B) |Qc| = 60 kJ
C) The device can function as a heat engine with theoretical maximum efficiency e = 0.25
D) The device can function as a heat engine with theoretical maximum efficiency e = 0.20
E) The device can function as a refrigerator with theoretical maximum efficiency KR = 3.0`, ["A", "C"]],
  ["fig", "single", `The graph below shows the velocity of a car as a function of time. How far does the car drive in the first 10 s?
A) 25 m
B) 50 m
C) 75 m
D) 100 m
E) 150 m`, ["C"]],
  ["fig", "single", `Three forces act on a beam that is hinged at one end, as shown in the figure. Which force gives the largest torque about the hinge?
A) Force A
B) Force B
C) Force C
D) They are equal`, ["B"]],
];
/* a fourth batch, on topics the first three covered less, written and run blind once */
const W = [
  ["num", "single", `A 2.0 kg block of wood with density 600 kg/m³ floats in water with density 1000 kg/m³. What volume of the block is below the water surface?
A) 1.2 L
B) 2.0 L
C) 3.3 L
D) 4.0 L
E) 6.0 L`, ["B"]],
  ["num", "single", `Water flows at 2.0 m/s in a pipe with diameter 4.0 cm. The pipe narrows to a diameter of 2.0 cm. What is the speed of the water in the narrow part?
A) 1.0 m/s
B) 2.8 m/s
C) 4.0 m/s
D) 8.0 m/s
E) 16 m/s`, ["D"]],
  ["num", "single", `A large open water tank has a small hole 1.8 m below the water surface. With what speed does the water leave the hole?
A) 3.0 m/s
B) 4.2 m/s
C) 5.9 m/s
D) 8.4 m/s
E) 18 m/s`, ["C"]],
  ["num", "single", `What is the absolute pressure at a depth of 25 m in sea water with density 1025 kg/m³? The air pressure at the surface is 101.3 kPa.
A) 101 kPa
B) 252 kPa
C) 353 kPa
D) 455 kPa
E) 2.5 MPa`, ["C"]],
  ["num", "single", `A solid sphere starts from rest and rolls without slipping down an incline. The height of the incline is 1.5 m. What is the speed of the sphere at the bottom?
A) 3.8 m/s
B) 4.6 m/s
C) 5.4 m/s
D) 6.5 m/s
E) 7.7 m/s`, ["B"]],
  ["num", "single", `A figure skater spins at 2.0 rev/s with moment of inertia 3.0 kg·m². She pulls in her arms so that the moment of inertia becomes 1.2 kg·m². What is her new rate of rotation?
A) 0.80 rev/s
B) 2.0 rev/s
C) 3.2 rev/s
D) 5.0 rev/s
E) 7.5 rev/s`, ["D"]],
  ["num", "single", `A 1.0 kg ball moving at 6.0 m/s collides elastically head-on with a 2.0 kg ball at rest. What is the speed of the 2.0 kg ball after the collision?
A) 2.0 m/s
B) 3.0 m/s
C) 4.0 m/s
D) 6.0 m/s
E) 8.0 m/s`, ["C"]],
  ["num", "single", `A planet moves in a circular orbit around the Sun with a radius 4 times the radius of the Earth's orbit. What is its orbital period?
A) 2 years
B) 4 years
C) 8 years
D) 16 years
E) 64 years`, ["C"]],
  ["num", "single", `A parallel-plate capacitor has plates of area 0.020 m² separated by 1.0 mm of air. It is connected to a 12 V battery. What is the charge on the plates?
A) 0.18 nC
B) 1.1 nC
C) 2.1 nC
D) 4.2 nC
E) 21 nC`, ["C"]],
  ["num", "single", `A coil with 200 turns and area 0.010 m² is in a magnetic field perpendicular to the coil. The field increases uniformly from 0 to 0.50 T in 0.10 s. What is the induced emf?
A) 0.050 V
B) 1.0 V
C) 5.0 V
D) 10 V
E) 50 V`, ["D"]],
  ["num", "single", `A 0.50 m long metal rod moves at 4.0 m/s perpendicular to a uniform magnetic field of 0.30 T. The velocity is perpendicular to the rod. What emf is induced between the ends of the rod?
A) 0.15 V
B) 0.38 V
C) 0.60 V
D) 1.2 V
E) 6.7 V`, ["C"]],
  ["num", "single", `A window pane has area 1.0 m² and thickness 4.0 mm. The thermal conductivity of glass is 0.80 W/(m·K). The inside surface is at 20 °C and the outside surface at 0 °C. What is the heat flow through the pane?
A) 64 W
B) 400 W
C) 1.6 kW
D) 4.0 kW
E) 16 kW`, ["D"]],
  ["num", "single", `A black sphere with radius 0.10 m has the temperature 500 K. How much power does it radiate? (emissivity 1)
A) 35 W
B) 111 W
C) 445 W
D) 890 W
E) 3.5 kW`, ["C"]],
  ["num", "single", `1.0 kg of ice at 0 °C melts to water at 0 °C. The latent heat of fusion is 334 kJ/kg. What is the change in entropy of the ice?
A) 0.82 kJ/K
B) 1.22 kJ/K
C) 3.34 kJ/K
D) 12.2 kJ/K
E) 334 kJ/K`, ["B"]],
  ["num", "single", `A 0.50 kg piece of iron (specific heat 450 J/(kg·K)) at 200 °C is dropped into 2.0 kg of water at 20 °C. What is the final temperature? Ignore heat loss to the surroundings.
A) 22 °C
B) 25 °C
C) 30 °C
D) 45 °C
E) 110 °C`, ["B"]],
  ["num", "single", `3.0 mol of an ideal gas has the pressure 2.0 atm and the temperature 300 K. What is its volume?
A) 12 L
B) 25 L
C) 37 L
D) 74 L
E) 110 L`, ["C"]],
  ["num", "single", `What is the rms speed of nitrogen molecules (N2, molar mass 28 g/mol) at 300 K?
A) 299 m/s
B) 422 m/s
C) 517 m/s
D) 731 m/s
E) 1034 m/s`, ["C"]],
  ["num", "single", `En bil med massen 1200 kg kører med 25 m/s gennem et sving med radius 50 m på en vandret vej. Hvor stor en friktionskraft skal vejen give bilen?
A) 3.8 kN
B) 7.5 kN
C) 12 kN
D) 15 kN
E) 30 kN`, ["D"]],
  ["num", "single", `A 70 kg person stands on a scale in an elevator that accelerates upward at 2.0 m/s². What does the scale read?
A) 547 N
B) 687 N
C) 700 N
D) 827 N
E) 967 N`, ["D"]],
  ["num", "single", `A 0.50 kg mass on a spring with spring constant 200 N/m oscillates with amplitude 0.10 m. What is its maximum speed?
A) 0.50 m/s
B) 1.0 m/s
C) 2.0 m/s
D) 4.0 m/s
E) 20 m/s`, ["C"]],
  ["sym", "single", `What is the escape speed v from the surface of a planet with mass M and radius R?
A) v = √GM R
B) v = √2GM R
C) v = 2GM R
D) v = √GM 2R
E) v = GM R2`, ["B"]],
  ["sym", "single", `A particle with charge q and mass m starts from rest and is accelerated through a potential difference V. What is its final speed v?
A) v = qV m
B) v = √qV m
C) v = √2qV m
D) v = 2qV m
E) v = √qV 2m`, ["C"]],
  ["stat", "multiple", `An ideal gas expands isothermally. Which statements are correct?
A) The internal energy of the gas is unchanged.
B) Heat is added to the gas.
C) The gas does positive work.
D) The temperature of the gas increases.
E) No heat is exchanged.`, ["A", "B", "C"]],
  ["fig", "single", `The pV-diagram below shows a cyclic process. How much work does the gas do during one cycle?
A) 100 J
B) 200 J
C) 300 J
D) 400 J`, ["B"]],
  ["fig", "single", `The figure shows the position of a particle as a function of time. At which of the marked times is the speed largest?
A) t1
B) t2
C) t3
D) t4`, ["C"]],
];
/* a fifth batch: options with symbols and statements only, written and run blind once */
const V = [
  ["sym", "single", `A simple pendulum has length L. What is its period T for small oscillations?
A) T = 2π√g L
B) T = 2π√L g
C) T = π√L g
D) T = 2πLg
E) T = 2π√2L g`, ["B"]],
  ["sym", "single", `A ball is thrown straight up with speed v0. How high does it rise?
A) h = v0 2g
B) h = v02 g
C) h = v02 2g
D) h = 2v02 g
E) h = v02 4g`, ["C"]],
  ["sym", "single", `A projectile is launched with speed v0 at 45° above the horizontal on level ground. What is its range R?
A) R = v02 2g
B) R = v02 g
C) R = 2v02 g
D) R = v0 g
E) R = √2v02 g`, ["B"]],
  ["sym", "single", `A mass m on a string of length L moves in a horizontal circle on a frictionless table with speed v. What is the tension T in the string?
A) T = mv L
B) T = mv2 L
C) T = mv2 2L
D) T = mL v2
E) T = 2mv2 L`, ["B"]],
  ["sym", "single", `A solid cylinder of mass m rolls without slipping with speed v. What is its total kinetic energy K?
A) K = 1/2 mv2
B) K = 3/4 mv2
C) K = mv2
D) K = 1/4 mv2
E) K = 7/10 mv2`, ["B"]],
  ["sym", "single", `A block of mass m slides with speed v on a frictionless surface into a spring with spring constant k. What is the maximum compression x of the spring?
A) x = v√k m
B) x = v√m k
C) x = mv k
D) x = v√m 2k
E) x = v2 m k`, ["B"]],
  ["sym", "single", `A long straight wire carries the current I. What is the magnitude of the magnetic field B at the distance r from the wire?
A) B = μ0I 4πr2
B) B = μ0I 2r
C) B = μ0I 2πr
D) B = μ0I πr
E) B = 2μ0I r`, ["C"]],
  ["sym", "single", `A particle with charge q and mass m moves with speed v perpendicular to a uniform magnetic field B. What is the radius r of its circular path?
A) r = qB mv
B) r = mv qB
C) r = mq vB
D) r = mv2 qB
E) r = 2mv qB`, ["B"]],
  ["sym", "single", `A satellite moves in a circular orbit with radius r around a planet with mass M. What is its orbital period T?
A) T = 2π√r3 GM
B) T = 2π√GM r3
C) T = 2πr GM
D) T = √r3 GM
E) T = 2π√r2 GM`, ["A"]],
  ["sym", "single", `A cart with mass m moving with speed v collides with a cart of mass 2m at rest. The carts stick together. What is their common speed u after the collision?
A) u = v
B) u = v/2
C) u = v/3
D) u = 2v/3
E) u = v/4`, ["C"]],
  ["sym", "single", `n moles of a monatomic ideal gas are heated at constant volume so that the temperature rises by ΔT. How much heat Q is added?
A) Q = nRΔT
B) Q = 3/2 nRΔT
C) Q = 5/2 nRΔT
D) Q = 1/2 nRΔT
E) Q = 3nRΔT`, ["B"]],
  ["sym", "single", `En kasse med massen m glider ned ad et skråplan med hældningsvinklen θ. Der er ingen friktion. Hvad er kassens acceleration a?
A) a = g cos θ
B) a = g sin θ
C) a = g tan θ
D) a = g
E) a = mg sin θ`, ["B"]],
  ["sym", "single", `A box slides down an incline with angle θ. The coefficient of kinetic friction is μ. What is the acceleration a of the box?
A) a = g(sin θ + μ cos θ)
B) a = g(sin θ − μ cos θ)
C) a = g(cos θ − μ sin θ)
D) a = g sin θ
E) a = μg cos θ`, ["B"]],
  ["sym", "single", `A capacitor with capacitance C is charged to the voltage V. How much energy U is stored in it?
A) U = CV
B) U = 1/2 CV
C) U = 1/2 CV2
D) U = CV2
E) U = 2CV2`, ["C"]],
  ["sym", "single", `A current I runs through a resistor with resistance R. What power P is dissipated?
A) P = IR
B) P = I2R
C) P = I R
D) P = IR2
E) P = 1/2 I2R`, ["B"]],
  ["sym", "single", `A stone falls from rest through the height h. What is its speed v just before it hits the ground? Ignore air resistance.
A) v = gh
B) v = √gh
C) v = √2gh
D) v = 2gh
E) v = √gh 2`, ["C"]],
  ["sym", "single", `Two point charges, each with charge Q, are at the distance d from each other. What is the magnitude of the force F between them?
A) F = Q2 4πε0d
B) F = Q2 4πε0d2
C) F = Q 4πε0d2
D) F = 2Q2 4πε0d2
E) F = Q2 2πε0d2`, ["B"]],
  ["sym", "single", `A body with mass m hangs from a vertical spring with spring constant k. How much is the spring stretched, x, in equilibrium?
A) x = k mg
B) x = mg k
C) x = mgk
D) x = m k
E) x = 2mg k`, ["B"]],
  ["stat", "multiple", `A car drives around a circular track with constant speed. Which statements are correct?
A) The speed of the car is constant.
B) The velocity of the car is constant.
C) The acceleration points toward the centre of the circle.
D) The net force on the car is zero.
E) The acceleration is zero.`, ["A", "C"]],
  ["stat", "multiple", `A proton moves parallel to a uniform magnetic field. Which statements are correct?
A) The magnetic force on the proton is zero.
B) The speed of the proton is unchanged.
C) The proton moves in a circle.
D) The magnetic force points along the field.`, ["A", "B"]],
];
/* a sixth batch: varied wording, Danish decimal commas, rpm, kWh, eV, uncertainties; run blind once */
const U = [
  ["num", "single", `A wheel with radius 15 cm turns at 1200 rpm. What is the speed of a point on the rim?
A) 3.0 m/s
B) 9.4 m/s
C) 19 m/s
D) 38 m/s
E) 180 m/s`, ["C"]],
  ["num", "single", `A 2.0 kW heater is on for 3.0 hours. How much energy does it use?
A) 0.67 kWh
B) 1.5 kWh
C) 5.0 kWh
D) 6.0 kWh
E) 22 kWh`, ["D"]],
  ["num", "single", `An electron starts from rest and is accelerated through a potential difference of 100 V. What is its final speed?
A) 4.2×10^5 m/s
B) 1.9×10^6 m/s
C) 5.9×10^6 m/s
D) 8.4×10^6 m/s
E) 3.5×10^13 m/s`, ["C"]],
  ["num", "single", `A car drives at 90 km/h and brakes with a constant deceleration of 6.0 m/s². How long is the braking distance?
A) 26 m
B) 38 m
C) 52 m
D) 104 m
E) 675 m`, ["C"]],
  ["num", "single", `A cyclist and bicycle with a total mass of 80 kg ride up a 5.0° hill at a constant 15 km/h. How much power goes to lifting the cyclist against gravity?
A) 100 W
B) 190 W
C) 285 W
D) 570 W
E) 3270 W`, ["C"]],
  ["num", "single", `Hvad er overtrykket 10 m under vandoverfladen i en sø?
A) 9.8 kPa
B) 49 kPa
C) 98 kPa
D) 199 kPa
E) 980 kPa`, ["C"]],
  ["num", "single", `Et pendul har længden 0,80 m. Hvad er svingningstiden for små udsving?
A) 0,90 s
B) 1,27 s
C) 1,79 s
D) 2,54 s
E) 5,6 s`, ["C"]],
  ["num", "single", `A copper wire with cross-sectional area 1.0 mm² carries a current of 3.0 A. Copper has 8.5×10^28 free electrons per m³. What is the drift speed of the electrons?
A) 0.022 mm/s
B) 0.11 mm/s
C) 0.22 mm/s
D) 2.2 mm/s
E) 22 mm/s`, ["C"]],
  ["num", "single", `A 6.0 Ω resistor and a 3.0 Ω resistor are connected in parallel. What is the equivalent resistance?
A) 0.50 Ω
B) 2.0 Ω
C) 4.5 Ω
D) 9.0 Ω
E) 18 Ω`, ["B"]],
  ["num", "single", `A heat pump has a coefficient of performance of 3.5 and uses 2.0 kW of electric power. How much heat does it deliver to the house per second?
A) 0.57 kW
B) 1.5 kW
C) 5.5 kW
D) 7.0 kW
E) 9.0 kW`, ["D"]],
  ["num", "single", `0.50 kg of water at 20 °C is heated until it has all boiled away at 100 °C. The latent heat of vaporization is 2.26 MJ/kg. How much heat is needed?
A) 0.17 MJ
B) 1.13 MJ
C) 1.30 MJ
D) 2.43 MJ
E) 2.60 MJ`, ["C"]],
  ["num", "single", `What is the average translational kinetic energy of a gas molecule at 300 K?
A) 4.1×10^-21 J
B) 6.2×10^-21 J
C) 1.2×10^-20 J
D) 3.7×10^3 J
E) 2.5×10^3 J`, ["B"]],
  ["num", "single", `A rectangle has the length l = 2.00 ± 0.02 m and the width w = 1.50 ± 0.03 m. The uncertainties are independent. What is the area with its uncertainty?
A) 3.00 ± 0.05 m²
B) 3.00 ± 0.07 m²
C) 3.00 ± 0.09 m²
D) 3.0 ± 0.3 m²
E) 3.50 ± 0.05 m²`, ["B"]],
  ["num", "single", `The gravitational acceleration is measured five times: 9.7, 9.9, 9.8, 10.0 and 9.6 m/s². What are the mean and the standard deviation of the measurements?
A) 9.80 ± 0.07 m/s²
B) 9.80 ± 0.16 m/s²
C) 9.80 ± 0.20 m/s²
D) 9.80 ± 0.40 m/s²
E) 9.70 ± 0.16 m/s²`, ["B"]],
  ["num", "single", `A force of 30 N acts perpendicular to a wrench at 0.40 m from the bolt. What is the torque?
A) 7.5 N·m
B) 12 N·m
C) 30 N·m
D) 75 N·m
E) 120 N·m`, ["B"]],
  ["num", "single", `An astronaut has a mass of 70 kg. The free-fall acceleration on the Moon is 1.62 m/s². What is the astronaut's weight on the Moon?
A) 43 N
B) 113 N
C) 270 N
D) 687 N
E) 1134 N`, ["B"]],
  ["num", "single", `A 0.15 kg ball arrives at 40 m/s and is hit straight back at 30 m/s. What is the magnitude of the impulse on the ball?
A) 1.5 N·s
B) 4.5 N·s
C) 6.0 N·s
D) 10.5 N·s
E) 14 N·s`, ["D"]],
  ["num", "single", `A 3.0 kg body at rest explodes into two pieces. A 1.0 kg piece moves off at 12 m/s. What is the speed of the 2.0 kg piece?
A) 3.0 m/s
B) 4.0 m/s
C) 6.0 m/s
D) 12 m/s
E) 24 m/s`, ["C"]],
  ["num", "single", `A box is pushed 10 m across a floor by a 50 N force directed 30° below the horizontal. How much work does the force do?
A) 250 J
B) 433 J
C) 500 J
D) 866 J
E) 1000 J`, ["B"]],
  ["num", "single", `An engine delivers 30 kW of mechanical power while it uses fuel at a rate of 100 kW. What is its efficiency?
A) 3.3 %
B) 30 %
C) 70 %
D) 77 %
E) 130 %`, ["B"]],
];
/* a seventh batch: mostly Danish, with symbols and statements; run blind once */
const T7 = [
  ["num", "single", `En sten kastes lodret op med farten 15 m/s. Hvor højt kommer den op?
A) 5,7 m
B) 7,6 m
C) 11 m
D) 15 m
E) 23 m`, ["C"]],
  ["num", "single", `En bil accelererer jævnt fra 0 til 100 km/t på 8,0 s. Hvad er bilens acceleration?
A) 1,7 m/s²
B) 3,5 m/s²
C) 6,9 m/s²
D) 12,5 m/s²
E) 28 m/s²`, ["B"]],
  ["num", "single", `En kasse på 25 kg trækkes hen ad et vandret gulv med en vandret kraft på 100 N. Den kinetiske friktionskoefficient er 0,30. Hvad er kassens acceleration?
A) 0,53 m/s²
B) 1,1 m/s²
C) 2,9 m/s²
D) 4,0 m/s²
E) 6,9 m/s²`, ["B"]],
  ["num", "single", `En satellit kredser i en cirkulær bane 2000 km over Jordens overflade. Jordens masse er 5,97·10^24 kg og radius 6,37·10^6 m. Hvad er satellittens fart?
A) 4,9 km/s
B) 6,9 km/s
C) 7,9 km/s
D) 9,8 km/s
E) 14 km/s`, ["B"]],
  ["num", "single", `En modstand på 47 Ω forbindes til en spænding på 12 V. Hvilken effekt afsættes i modstanden?
A) 0,26 W
B) 3,1 W
C) 3,9 W
D) 12 W
E) 564 W`, ["B"]],
  ["num", "single", `2,0 mol idealgas har temperaturen 27 °C og volumenet 40 L. Hvad er trykket?
A) 11 kPa
B) 62 kPa
C) 125 kPa
D) 250 kPa
E) 1,2 MPa`, ["C"]],
  ["num", "single", `En fjeder med fjederkonstanten 250 N/m strækkes 8,0 cm. Hvor meget energi er oplagret i fjederen?
A) 0,40 J
B) 0,80 J
C) 1,6 J
D) 10 J
E) 20 J`, ["B"]],
  ["num", "single", `En proton bevæger sig med farten 3,0·10^5 m/s vinkelret på et magnetfelt på 0,20 T. Hvor stor er den magnetiske kraft på protonen?
A) 4,8·10^-15 N
B) 9,6·10^-15 N
C) 1,9·10^-14 N
D) 3,2·10^-20 N
E) 6,0·10^4 N`, ["B"]],
  ["num", "single", `Et lod på 0,40 kg hænger i en fjeder og svinger med perioden 0,80 s. Hvad er fjederkonstanten?
A) 3,1 N/m
B) 12 N/m
C) 25 N/m
D) 49 N/m
E) 99 N/m`, ["C"]],
  ["num", "single", `En Carnotmaskine arbejder mellem temperaturerne 500 °C og 20 °C. Hvad er dens virkningsgrad?
A) 4 %
B) 38 %
C) 62 %
D) 96 %
E) 100 %`, ["C"]],
  ["num", "single", `Hvor meget varme skal der til for at opvarme 3,0 kg aluminium fra 20 °C til 80 °C? Den specifikke varmekapacitet for aluminium er 900 J/(kg·K).
A) 54 kJ
B) 162 kJ
C) 216 kJ
D) 324 kJ
E) 753 kJ`, ["B"]],
  ["num", "single", `En bold med massen 0,50 kg slippes og falder 12 m. Hvad er boldens kinetiske energi lige før den rammer jorden? Se bort fra luftmodstand.
A) 6,0 J
B) 29 J
C) 59 J
D) 118 J
E) 589 J`, ["C"]],
  ["num", "single", `A 1500 kg car rounds a flat curve with radius 40 m. The coefficient of static friction between tyres and road is 0.60. What is the largest speed the car can have without skidding?
A) 4.9 m/s
B) 9.4 m/s
C) 15 m/s
D) 24 m/s
E) 236 m/s`, ["C"]],
  ["num", "single", `A copper wire is 2.0 m long and has a diameter of 0.50 mm. The resistivity of copper is 1.7×10^-8 Ω·m. What is the resistance of the wire?
A) 0.043 Ω
B) 0.087 Ω
C) 0.17 Ω
D) 0.69 Ω
E) 68 Ω`, ["C"]],
  ["num", "single", `A 10 μF capacitor is charged to 50 V. How much energy is stored in it?
A) 0.25 mJ
B) 0.50 mJ
C) 6.3 mJ
D) 12.5 mJ
E) 25 mJ`, ["D"]],
  ["sym", "single", `En bil med massen m kører over toppen af en bakke med krumningsradius R. Farten er v. Hvor stor er normalkraften N fra vejen på bilen på toppen?
A) N = mg
B) N = m(g + v2/R)
C) N = m(g − v2/R)
D) N = mv2/R
E) N = m(v2/R − g)`, ["C"]],
  ["sym", "single", `n mol idealgas udvider sig isotermt ved temperaturen T fra volumenet V til 2V. Hvor meget arbejde W udfører gassen?
A) W = nRT
B) W = nRT ln 2
C) W = 2nRT
D) W = nRT/2
E) W = 3/2 nRT`, ["B"]],
  ["sym", "single", `En partikel med ladningen q accelereres fra hvile gennem spændingsforskellen U. Hvad er partiklens kinetiske energi K bagefter?
A) K = qU
B) K = qU/2
C) K = 2qU
D) K = q/U
E) K = qU2`, ["A"]],
  ["stat", "multiple", `En idealgas komprimeres isotermt. Hvilke udsagn er korrekte?
A) Gassens indre energi er uændret.
B) Gassen afgiver varme til omgivelserne.
C) Gassen udfører et positivt arbejde.
D) Gassens temperatur stiger.`, ["A", "B"]],
  ["stat", "multiple", `The north pole of a bar magnet is pushed toward a closed conducting loop. Which statements are correct?
A) A current is induced in the loop.
B) The induced current makes the loop repel the magnet.
C) The induced current makes the loop attract the magnet.
D) No current is induced, because the magnet does not touch the loop.`, ["A", "B"]],
];
/* an eighth batch: statement questions with several correct answers; run blind once */
const S8 = [
  ["stat", "multiple", `An ideal gas expands adiabatically. Which statements are correct?
A) No heat is exchanged with the surroundings.
B) The temperature of the gas decreases.
C) The internal energy of the gas increases.
D) The gas does positive work.`, ["A", "B", "D"]],
  ["stat", "multiple", `An ideal gas expands at constant pressure. Which statements are correct?
A) The temperature of the gas increases.
B) Heat is added to the gas.
C) The gas does positive work.
D) The internal energy of the gas is unchanged.`, ["A", "B", "C"]],
  ["stat", "multiple", `An ideal gas in a closed rigid container is heated. Which statements are correct?
A) The gas does no work.
B) The heat added equals the increase in internal energy.
C) The pressure decreases.
D) The pressure increases.`, ["A", "B", "D"]],
  ["stat", "multiple", `A ball is thrown at an angle above the horizontal. Ignore air resistance. Which statements are correct at the highest point of the path?
A) The vertical velocity is zero.
B) The acceleration is zero.
C) The speed is zero.
D) The acceleration is g, directed downward.`, ["A", "D"]],
  ["stat", "multiple", `Two balls of different mass are dropped from the same height at the same time. Ignore air resistance. Which statements are correct?
A) Both have the same constant acceleration.
B) Their speed increases as they fall.
C) The heavier ball reaches the ground first.
D) Both reach the ground at the same time.`, ["A", "B", "D"]],
  ["stat", "multiple", `A satellite moves in a circular orbit around the Earth. Which statements are correct?
A) The speed of the satellite is constant.
B) Gravity does no work on the satellite.
C) The net force on the satellite is zero.
D) The astronauts are weightless because there is no gravity in orbit.`, ["A", "B"]],
  ["stat", "multiple", `Heat flows from a hot body to a cold body in contact with it. Which statements are correct?
A) The total entropy increases.
B) The entropy of the hot body decreases.
C) The total entropy is unchanged.
D) The entropy of the cold body decreases.`, ["A", "B"]],
  ["stat", "multiple", `Two balls collide elastically. Which statements are correct?
A) The total momentum is conserved.
B) The total kinetic energy is conserved.
C) The balls stick together.
D) Some kinetic energy is converted to heat.`, ["A", "B"]],
  ["stat", "multiple", `Two carts collide and stick together (a perfectly inelastic collision). Which statements are correct?
A) The total momentum is conserved.
B) The total kinetic energy is conserved.
C) The carts move with the same velocity after the collision.
D) Some kinetic energy is converted to other forms.`, ["A", "C", "D"]],
  ["stat", "multiple", `Two different resistors are connected in series to a battery. Which statements are correct?
A) The current is the same in both resistors.
B) The voltage is the same across both resistors.
C) The equivalent resistance is larger than each of the resistances.
D) The equivalent resistance is smaller than the smallest resistance.`, ["A", "C"]],
  ["stat", "multiple", `Two different resistors are connected in parallel to a battery. Which statements are correct?
A) The voltage is the same across both resistors.
B) The equivalent resistance is smaller than the smallest resistance.
C) The current is the same in both resistors.
D) The equivalent resistance is larger than the largest resistance.`, ["A", "B"]],
  ["stat", "multiple", `A solid metal sphere carries a net charge and is in electrostatic equilibrium. Which statements are correct?
A) The electric field inside the metal is zero.
B) All the excess charge is on the surface.
C) The electric potential is the same everywhere in the sphere.
D) The electric field inside the metal points radially outward.`, ["A", "B", "C"]],
  ["stat", "multiple", `An electron is released from rest in a uniform electric field. Which statements are correct?
A) It accelerates in the direction opposite to the field.
B) It accelerates in the direction of the field.
C) Its electric potential energy decreases.
D) Its speed stays constant.`, ["A", "C"]],
  ["stat", "multiple", `A mass on a spring oscillates in simple harmonic motion. Which statements are correct when the mass passes the equilibrium position?
A) The speed is at its maximum.
B) The acceleration is zero.
C) The acceleration is at its maximum.
D) The spring force is at its maximum.`, ["A", "B"]],
  ["stat", "multiple", `A pendulum swings back and forth. Which statements are correct when the bob passes the lowest point?
A) The speed is at its maximum.
B) The tension in the string equals mg.
C) The tension in the string is larger than mg.
D) The acceleration is zero.`, ["A", "C"]],
];
/* a ninth batch: statement questions worded differently (Danish and English); run blind once */
const S9 = [
  ["stat", "multiple", `En idealgas opvarmes ved konstant tryk. Hvilke udsagn er korrekte?
A) Gassen udfører et positivt arbejde.
B) Gassens indre energi er uændret.
C) Der tilføres varme til gassen.
D) Gassens temperatur falder.`, ["A", "C"]],
  ["stat", "multiple", `A gas is compressed slowly while it is kept at constant temperature. Which statements are correct?
A) The internal energy of the gas is unchanged.
B) Heat is removed from the gas.
C) The pressure of the gas increases.
D) The gas does positive work.`, ["A", "B", "C"]],
  ["stat", "multiple", `En bold kastes skråt op. Se bort fra luftmodstand. Hvilke udsagn gælder i banens højeste punkt?
A) Den lodrette hastighed er nul.
B) Accelerationen er nul.
C) Farten er nul.
D) Den vandrette hastighed er den samme som ved udkastet.`, ["A", "D"]],
  ["stat", "multiple", `A hammer and a feather are dropped at the same time on the Moon, where there is no air. Which statements are correct?
A) They reach the ground at the same time.
B) The hammer reaches the ground first.
C) Both have the same acceleration.
D) The feather falls with constant speed.`, ["A", "C"]],
  ["stat", "multiple", `The International Space Station moves in a circular orbit around the Earth. Which statements are correct?
A) Its speed is constant.
B) The net force on it is zero.
C) Its acceleration points toward the centre of the Earth.
D) Gravity does no work on it.`, ["A", "C", "D"]],
  ["stat", "multiple", `A hot cup of coffee is placed on a table in a cold room and cools down. Which statements are correct?
A) The entropy of the coffee decreases.
B) The entropy of the room increases.
C) The total entropy of coffee and room decreases.
D) The total entropy of coffee and room increases.`, ["A", "B", "D"]],
  ["stat", "multiple", `To vogne støder sammen og hænger sammen bagefter. Hvilke udsagn er korrekte?
A) Den samlede impuls er bevaret.
B) Den samlede kinetiske energi er bevaret.
C) Vognene har samme hastighed efter stødet.
D) Noget af den kinetiske energi omdannes til varme.`, ["A", "C", "D"]],
  ["stat", "multiple", `Three identical light bulbs are connected in parallel to a battery. Which statements are correct?
A) The voltage across each bulb is the same.
B) The current through each bulb is the same.
C) The equivalent resistance is smaller than the resistance of one bulb.
D) The equivalent resistance is three times that of one bulb.`, ["A", "B", "C"]],
  ["stat", "multiple", `A proton is released from rest in a uniform electric field. Which statements are correct?
A) It accelerates in the direction of the field.
B) It accelerates opposite to the direction of the field.
C) Its kinetic energy increases.
D) Its electric potential energy increases.`, ["A", "C"]],
  ["stat", "multiple", `Et lod hænger i en fjeder og svinger op og ned. Hvilke udsagn gælder, når loddet passerer ligevægtsstillingen?
A) Farten er størst.
B) Accelerationen er nul.
C) Accelerationen er størst.
D) Farten er nul.`, ["A", "B"]],
];
/* a tenth batch: mixed, after all the fixes above; run blind once */
const B10 = [
  ["num", "single", `A pendulum bob is released from rest 45 cm above its lowest point. What is its speed at the lowest point?
A) 1.5 m/s
B) 2.1 m/s
C) 3.0 m/s
D) 4.2 m/s
E) 8.8 m/s`, ["C"]],
  ["num", "single", `A simple pendulum is 0.25 m long. What is its frequency for small oscillations?
A) 0.16 Hz
B) 0.50 Hz
C) 1.0 Hz
D) 2.0 Hz
E) 6.3 Hz`, ["C"]],
  ["num", "single", `The Moon has mass 7.35×10^22 kg and radius 1.737×10^6 m. What is the free-fall acceleration at its surface?
A) 0.81 m/s²
B) 1.6 m/s²
C) 3.3 m/s²
D) 9.8 m/s²
E) 2.8×10^-3 m/s²`, ["B"]],
  ["num", "single", `A stone with volume 2.0 L is completely submerged in water. What is the buoyant force on it?
A) 2.0 N
B) 9.8 N
C) 20 N
D) 39 N
E) 2.0 kN`, ["C"]],
  ["num", "single", `A flat circular coil has 200 turns and radius 5.0 cm. It carries a current of 2.0 A. What is the magnetic field at the centre of the coil?
A) 0.025 mT
B) 1.6 mT
C) 2.5 mT
D) 5.0 mT
E) 10 mT`, ["D"]],
  ["num", "single", `A uniform magnetic field of 1.2 T is perpendicular to a flat loop with area 0.040 m². What is the magnetic flux through the loop?
A) 0.024 Wb
B) 0.048 Wb
C) 0.096 Wb
D) 0.48 Wb
E) 30 Wb`, ["B"]],
  ["num", "single", `A battery with emf 12 V and internal resistance 2.0 Ω is connected to a 4.0 Ω resistor. What is the current?
A) 1.0 A
B) 2.0 A
C) 3.0 A
D) 6.0 A
E) 9.0 A`, ["B"]],
  ["num", "single", `A gas at the constant pressure 2.0×10^5 Pa expands from 2.0 L to 5.0 L. How much work does the gas do?
A) 60 J
B) 400 J
C) 600 J
D) 1000 J
E) 6.0×10^5 J`, ["C"]],
  ["num", "single", `A gas at 1.0 atm and 300 K is compressed to half its volume and heated to 600 K. What is its new pressure?
A) 0.5 atm
B) 1.0 atm
C) 2.0 atm
D) 4.0 atm
E) 8.0 atm`, ["D"]],
  ["sym", "single", `A ball of mass m on a string of length L is swung in a vertical circle. What is the smallest speed v the ball can have at the top of the circle with the string still taut?
A) v = gL
B) v = √gL
C) v = √2gL
D) v = √5gL
E) v = 2gL`, ["B"]],
  ["sym", "single", `A block of mass m is pushed against a spring with spring constant k so that the spring is compressed by x. It is released on a frictionless horizontal surface. What is the speed v of the block when it leaves the spring?
A) v = x√k m
B) v = x√m k
C) v = kx m
D) v = x√2k m
E) v = x k m`, ["A"]],
  ["sym", "single", `What is the moment of inertia I of a thin uniform rod of mass M and length L about an axis through one end, perpendicular to the rod?
A) I = 1/12 ML2
B) I = 1/3 ML2
C) I = 1/2 ML2
D) I = ML2
E) I = 2/3 ML2`, ["B"]],
  ["num", "single", `En elkedel på 2,0 kW opvarmer 1,5 kg vand fra 20 °C til 100 °C. Hvor lang tid tager det? Se bort fra varmetab.
A) 63 s
B) 126 s
C) 251 s
D) 502 s
E) 1,7 s`, ["C"]],
  ["stat", "multiple", `En satellit bevæger sig i en cirkulær bane om Jorden. Hvilke udsagn er korrekte?
A) Farten er konstant.
B) Den resulterende kraft på satellitten er nul.
C) Accelerationen peger mod Jordens centrum.
D) Hastigheden er konstant.`, ["A", "C"]],
  ["fig", "single", `In the circuit shown in the figure, what is the current through the resistor R2?
A) 0.5 A
B) 1.0 A
C) 1.5 A
D) 2.0 A`, ["B"]],
];
function run(verbose, set, name){
  const app = load();
  const tot = {}, rows = [];
  let handled = 0, right = 0, wrong = 0;
  set.forEach(([kind, type, text, key], i) => {
    let p; try { p = predict(app, text, type); } catch(e){ p = { why: "error: " + e.message }; }
    const t = tot[kind] || (tot[kind] = { n: 0, ok: 0, wrong: 0 });
    t.n++;
    let res;
    if(kind === "fig"){
      if(!p.pick && /needs the/.test(p.why || "")){ t.ok++; handled++; res = " OK   says it " + p.why.slice(0, 60); }
      else if(p.pick && p.pick.join() === key.join()){ t.ok++; handled++; right++; res = " OK   answered without the figure"; }
      else if(p.pick){ t.wrong++; wrong++; res = "WRONG guessed " + p.pick.join(","); }
      else res = "  -   did not say it needs the figure (" + p.why + ")";
    } else if(!p.pick) res = "  -   " + p.why;
    else if(p.pick.join() === key.join()){ t.ok++; handled++; right++; res = " OK   (" + p.tool + ")"; }
    else { t.wrong++; wrong++; res = "WRONG picked " + p.pick.join(",") + " key " + key.join(",") + " (" + p.tool + ")"; }
    rows.push("Q" + String(i + 1).padEnd(3) + kind.padEnd(5) + res + "  " + text.split("\n")[0].slice(0, 60));
  });
  if(verbose) console.log(rows.join("\n"));
  console.log(Object.entries(tot).map(([k, v]) => k + " " + v.ok + "/" + v.n + (v.wrong ? " (" + v.wrong + " wrong)" : "")).join("  "));
  console.log(`${name}: ${handled} of ${set.length} handled (${Math.round(100 * handled / set.length)} %): ${right} answered right, ${handled - right} figure questions flagged, ${wrong} wrong.`);
  return { handled, n: set.length, wrong };
}
/* an eleventh batch: mixed, written after the option plots; run blind once */
const E11 = [
  ["num", "single", `A 1200 kg car rounds a flat curve of radius 50 m at 15 m/s. What is the smallest coefficient of static friction that keeps it on the road?
A) 0.23
B) 0.31
C) 0.46
D) 0.61
E) 0.92`, ["C"]],
  ["num", "single", `A 2.0 kg box is pushed 3.0 m across a floor at constant speed. The coefficient of kinetic friction is 0.25. How much work does the pushing force do?
A) 4.9 J
B) 7.4 J
C) 15 J
D) 29 J
E) 59 J`, ["C"]],
  ["num", "single", `A 60 W light bulb is connected to 230 V. What is its resistance when lit?
A) 3.8 Ω
B) 0.26 kΩ
C) 0.88 kΩ
D) 1.8 kΩ
E) 14 kΩ`, ["C"]],
  ["num", "single", `Water flows at 2.0 m/s through a pipe with diameter 4.0 cm. The pipe narrows to a diameter of 2.0 cm. What is the speed of the water in the narrow part?
A) 1.0 m/s
B) 4.0 m/s
C) 8.0 m/s
D) 16 m/s`, ["C"]],
  ["num", "single", `An ideal gas at 300 K and 1.0 atm is in a closed 10 L container. It is heated to 450 K. What is the new pressure?
A) 0.67 atm
B) 1.0 atm
C) 1.5 atm
D) 2.3 atm`, ["C"]],
  ["num", "single", `How much heat is needed to warm 0.50 kg of water from 20 °C to 80 °C?
A) 42 kJ
B) 84 kJ
C) 126 kJ
D) 168 kJ
E) 251 kJ`, ["C"]],
  ["num", "single", `A satellite orbits the Earth in a circular orbit 400 km above the surface. The Earth's mass is 5.97×10^24 kg and its radius is 6.37×10^6 m. What is the period of the orbit?
A) 46 min
B) 92 min
C) 120 min
D) 1440 min`, ["B"]],
  ["num", "single", `Two point charges of +3.0 µC and −3.0 µC are 0.20 m apart. What is the magnitude of the force between them?
A) 0.40 N
B) 2.0 N
C) 4.0 N
D) 20 N`, ["B"]],
  ["num", "single", `A proton moves with speed 2.0×10^6 m/s perpendicular to a uniform magnetic field of 0.50 T. What is the radius of its circular path?
A) 0.42 cm
B) 2.1 cm
C) 4.2 cm
D) 8.4 cm`, ["C"]],
  ["num", "single", `A spring with spring constant 400 N/m is compressed 10 cm and then launches a 0.20 kg ball along a frictionless horizontal surface. What is the speed of the ball?
A) 2.2 m/s
B) 4.5 m/s
C) 6.3 m/s
D) 20 m/s`, ["B"]],
  ["num", "single", `A wheel starts from rest and reaches 120 rpm in 4.0 s with constant angular acceleration. What is the angular acceleration?
A) 0.50 rad/s²
B) 1.6 rad/s²
C) 3.1 rad/s²
D) 30 rad/s²`, ["C"]],
  ["num", "single", `A solid disk with mass 4.0 kg and radius 0.30 m rotates about its axis at 10 rad/s. What is its rotational kinetic energy?
A) 4.5 J
B) 9.0 J
C) 18 J
D) 36 J`, ["B"]],
  ["sym", "single", `A block of mass m slides from rest a distance d down a frictionless incline that makes the angle θ with the horizontal. What is its speed after the distance d?
A) √(2gd)
B) √(2gd sin θ)
C) √(2gd cos θ)
D) 2gd sin θ
E) √(gd sin θ)`, ["B"]],
  ["sym", "single", `A satellite of mass m moves in a circular orbit of radius r around a planet of mass M. What is the kinetic energy of the satellite?
A) GMm/r
B) GMm/(2r)
C) GMm/r²
D) 2GMm/r`, ["B"]],
  ["sym", "single", `Two resistors with resistances R and 2R are connected in parallel to a battery with voltage V. What is the total current from the battery?
A) V/(3R)
B) 2V/(3R)
C) 3V/(2R)
D) 3V/R`, ["C"]],
  ["stat", "multi", `An ideal gas is compressed slowly at constant temperature. Which statements are correct?
A) The internal energy of the gas is unchanged.
B) The gas gives off heat to the surroundings.
C) The work done by the gas is positive.
D) The pressure of the gas increases.
E) The temperature of the gas increases.`, ["A", "B", "D"]],
  ["stat", "single", `A ball is thrown straight up. Ignore air resistance. Which is correct at the highest point?
A) Both the velocity and the acceleration are zero.
B) The velocity is zero and the acceleration is g downward.
C) The velocity is zero and the acceleration is zero.
D) The velocity has its largest value.`, ["B"]],
  ["da", "single", `En bil med massen 900 kg kører med 72 km/t. Hvad er bilens kinetiske energi?
A) 18 kJ
B) 90 kJ
C) 180 kJ
D) 2.3 MJ`, ["C"]],
  ["unc", "single", `The length of a pendulum is measured to L = 1.20 ± 0.01 m and its period to T = 2.20 ± 0.02 s. The acceleration of gravity is found from g = 4π²L/T². What is g with its uncertainty?
A) g = 9.79 ± 0.20 m/s²
B) g = 9.79 ± 0.10 m/s²
C) g = 9.79 ± 0.28 m/s²
D) g = 9.79 ± 0.03 m/s²`, ["A"]],
  ["fig", "single", `The graph shows the force on a car during a collision as a function of time. What is the impulse on the car?
A) 1.2 kN·s
B) 2.4 kN·s
C) 4.8 kN·s
D) 9.6 kN·s`, ["fig"]],
  ["num", "single", `A 0.15 kg ball moving at 20 m/s is caught and brought to rest in 0.050 s. What is the average force on the ball?
A) 3.0 N
B) 30 N
C) 60 N
D) 150 N
E) 600 N`, ["C"]],
  ["num", "single", `A transformer has 500 turns on the primary coil and 50 turns on the secondary coil. The primary is connected to 230 V AC. What is the voltage across the secondary?
A) 2.3 V
B) 23 V
C) 46 V
D) 2300 V`, ["B"]],
  ["num", "single", `A copper wire is 2.0 m long and has a cross-sectional area of 1.0 mm². What is its resistance?
A) 3.4 mΩ
B) 34 mΩ
C) 0.34 Ω
D) 3.4 Ω`, ["B"]],
  ["num", "single", `A heat engine has an efficiency of 25 % and does 500 J of work per cycle. How much heat does it give off to the cold reservoir per cycle?
A) 375 J
B) 500 J
C) 1500 J
D) 2000 J`, ["C"]],
];
/* a twelfth batch: everyday bodies and wordings the tools do not name; run blind once */
const F12 = [
  ["num", "single", `A runner accelerates uniformly from rest to 9.0 m/s over a distance of 18 m. What is her acceleration?
A) 0.50 m/s²
B) 1.1 m/s²
C) 2.3 m/s²
D) 4.5 m/s²`, ["C"]],
  ["num", "single", `A kayak with its paddler has a total mass of 110 kg and glides at 3.0 m/s. The paddler throws a 5.0 kg bag straight forward, so that the bag moves at 8.0 m/s relative to the water. What is the speed of the kayak just afterwards?
A) 2.5 m/s
B) 2.8 m/s
C) 3.0 m/s
D) 3.2 m/s`, ["B"]],
  ["num", "single", `A 0.25 kg hockey puck at rest is hit by a stick with an average force of 50 N for 0.010 s. What is the speed of the puck afterwards?
A) 0.50 m/s
B) 1.0 m/s
C) 2.0 m/s
D) 4.0 m/s`, ["C"]],
  ["num", "single", `A 3.0 kg lamp hangs at rest from two cords. Each cord makes an angle of 30° with the horizontal. What is the tension in each cord?
A) 15 N
B) 17 N
C) 29 N
D) 59 N`, ["C"]],
  ["num", "single", `An electric kettle heats 1.5 kg of water from 15 °C to 100 °C in 4.0 min. What is the power of the kettle, if no heat is lost?
A) 0.56 kW
B) 1.1 kW
C) 2.2 kW
D) 4.4 kW`, ["C"]],
  ["num", "single", `An air bubble at the bottom of a 20 m deep lake has a volume of 1.0 cm³. The temperature is the same at the bottom and at the surface, where the pressure is 1.013×10^5 Pa. What is the volume of the bubble just below the surface?
A) 1.0 cm³
B) 2.0 cm³
C) 2.9 cm³
D) 3.9 cm³`, ["C"]],
  ["num", "single", `The blades of a wind turbine are 40 m long and turn at 15 rpm. What is the speed of a blade tip?
A) 6.3 m/s
B) 31 m/s
C) 63 m/s
D) 600 m/s`, ["C"]],
  ["num", "single", `A 60 kg diver steps off a 10 m high platform. With what speed does she hit the water? Ignore air resistance.
A) 7.0 m/s
B) 9.9 m/s
C) 14 m/s
D) 20 m/s`, ["C"]],
  ["num", "single", `A 0.50 kg toy car runs through a vertical loop with radius 0.30 m. What is the smallest speed it can have at the top of the loop without losing contact with the track?
A) 0.86 m/s
B) 1.2 m/s
C) 1.7 m/s
D) 2.9 m/s`, ["C"]],
  ["num", "single", `A phone charger delivers 5.0 V and 2.0 A for 1.5 h. How much energy does it deliver?
A) 15 kJ
B) 27 kJ
C) 54 kJ
D) 108 kJ`, ["C"]],
  ["num", "single", `A charged dust particle with mass 2.0×10^-9 kg floats at rest in an upward electric field of 5.0×10^4 N/C. What is its charge?
A) 3.9×10^-14 C
B) 3.9×10^-13 C
C) 2.5×10^-12 C
D) 1.0×10^-4 C`, ["B"]],
  ["sym", "single", `A bike rider of mass m coasts from rest down a hill of height h. Friction can be ignored. What is the speed at the bottom of the hill?
A) √(gh)
B) √(2gh)
C) 2gh
D) √(2mgh)
E) gh/2`, ["B"]],
  ["sym", "single", `A cyclist rides around a flat circular track with radius r. The coefficient of static friction between tyres and track is μ. What is the largest speed the cyclist can have without skidding?
A) μgr
B) √(μgr)
C) √(gr/μ)
D) √(μr/g)`, ["B"]],
  ["sym", "single", `A drone of mass m accelerates vertically upward with acceleration a. What is the upward thrust force on the drone?
A) ma
B) mg
C) m(g + a)
D) m(g − a)`, ["C"]],
  ["stat", "multi", `A cyclist rides at constant speed around a flat circular track. Which statements are correct?
A) The net force on the cyclist is zero.
B) The acceleration points toward the centre of the circle.
C) The velocity is constant.
D) The friction force from the road provides the centripetal force.`, ["B", "D"]],
  ["da", "single", `En cykelrytter med massen 75 kg kører med 36 km/t og bremser jævnt til stilstand på 5,0 s. Hvad er den gennemsnitlige bremsekraft?
A) 15 N
B) 75 N
C) 150 N
D) 540 N`, ["C"]],
  ["da", "single", `En drone med massen 2,0 kg stiger lodret med den konstante fart 3,0 m/s. Hvor stor effekt bruges på at løfte dronen?
A) 6,0 W
B) 20 W
C) 59 W
D) 118 W`, ["C"]],
  ["unc", "single", `A speed is found from v = d/t with d = 100.0 ± 0.5 m and t = 12.5 ± 0.2 s. What is v with its uncertainty?
A) v = 8.0 ± 0.04 m/s
B) v = 8.0 ± 0.13 m/s
C) v = 8.0 ± 0.17 m/s
D) v = 8.0 ± 0.70 m/s`, ["B"]],
  ["fig", "single", `A skateboarder rides along the track shown in the figure, starting from rest at point A. What is her speed at point C?
A) 4.4 m/s
B) 6.3 m/s
C) 7.7 m/s
D) 8.9 m/s`, ["fig"]],
  ["num", "single", `The engine of a 1500 kg car delivers 60 kW while the car drives at a constant 25 m/s on a level road. What is the total resistive force on the car?
A) 0.6 kN
B) 1.2 kN
C) 2.4 kN
D) 3.6 kN`, ["C"]],
];
/* a thirteenth batch: magnetism, induction, gases, rotation and heat transfer; run blind once */
const G13 = [
  ["num", "single", `A 0.30 m long straight wire carries a current of 4.0 A perpendicular to a uniform magnetic field of 0.25 T. What is the magnitude of the force on the wire?
A) 0.075 N
B) 0.30 N
C) 1.2 N
D) 3.0 N`, ["B"]],
  ["num", "single", `A coil with 150 turns and area 20 cm² lies perpendicular to a magnetic field that rises from 0 to 0.40 T in 0.10 s. What is the average induced emf?
A) 0.012 V
B) 0.12 V
C) 1.2 V
D) 12 V`, ["C"]],
  ["num", "single", `A long straight power line carries a current of 200 A. What is the magnetic field 5.0 m below the line?
A) 0.80 µT
B) 8.0 µT
C) 40 µT
D) 80 µT`, ["B"]],
  ["num", "single", `A solenoid is 0.40 m long, has 800 turns and carries a current of 1.5 A. What is the magnetic field inside it?
A) 0.38 mT
B) 1.9 mT
C) 3.8 mT
D) 7.5 mT`, ["C"]],
  ["num", "single", `A sealed syringe contains 50 mL of air at 1.0 atm. The plunger is pushed in slowly until the volume is 20 mL, and the temperature does not change. What is the pressure now?
A) 0.40 atm
B) 1.0 atm
C) 2.5 atm
D) 5.0 atm`, ["C"]],
  ["num", "single", `2.0 mol of a monatomic ideal gas is heated at constant volume from 300 K to 400 K. How much heat is added?
A) 1.7 kJ
B) 2.5 kJ
C) 4.2 kJ
D) 5.0 kJ`, ["B"]],
  ["num", "single", `A refrigerator with a coefficient of performance of 3.0 removes 600 J of heat from its inside in each cycle. How much work does the compressor do per cycle?
A) 150 J
B) 200 J
C) 600 J
D) 1800 J`, ["B"]],
  ["num", "single", `A figure skater spins at 2.0 rev/s with her arms out, where her moment of inertia is 4.0 kg·m². She pulls her arms in, so that her moment of inertia becomes 1.6 kg·m². How fast does she spin now?
A) 0.80 rev/s
B) 2.0 rev/s
C) 3.2 rev/s
D) 5.0 rev/s`, ["D"]],
  ["num", "single", `A 2.0 kg solid ball rolls without slipping at 3.0 m/s. What is its total kinetic energy?
A) 9.0 J
B) 12.6 J
C) 18 J
D) 25 J`, ["B"]],
  ["num", "single", `A force of 20 N is applied tangentially to the rim of a wheel with radius 0.40 m. What is the torque about the axle?
A) 0.020 N·m
B) 8.0 N·m
C) 50 N·m
D) 80 N·m`, ["B"]],
  ["num", "single", `A brass rod is 1.5 m long at 20 °C. It is heated to 220 °C. The linear expansion coefficient of brass is 19×10^-6 K^-1. How much longer does the rod become?
A) 0.57 mm
B) 2.9 mm
C) 5.7 mm
D) 11 mm`, ["C"]],
  ["num", "single", `Heat is conducted through a 0.20 m thick concrete wall with area 10 m². The thermal conductivity of concrete is 0.80 W/(m·K). The inside is at 20 °C and the outside at −5 °C. What is the rate of heat flow through the wall?
A) 0.25 kW
B) 0.50 kW
C) 1.0 kW
D) 4.0 kW`, ["C"]],
  ["sym", "single", `A particle with mass m and charge q moves with speed v perpendicular to a uniform magnetic field B. What is the radius of its circular path?
A) qB/(mv)
B) mv/(qB)
C) mvB/q
D) qvB/m`, ["B"]],
  ["sym", "single", `n moles of an ideal gas expand isothermally at the temperature T from the volume V to 2V. How much work does the gas do?
A) nRT
B) nRT ln 2
C) 2nRT
D) nRT/2`, ["B"]],
  ["stat", "multi", `A bar magnet is dropped so that it falls through a copper ring held horizontally. Which statements are correct?
A) A current is induced in the ring while the magnet approaches.
B) The magnet falls with acceleration g the whole time.
C) The ring repels the approaching magnet.
D) If the ring is cut open, no current flows in it.`, ["A", "C", "D"]],
  ["da", "single", `En gas i en cylinder har trykket 200 kPa og volumen 3,0 L. Den udvider sig ved konstant tryk til 5,0 L. Hvor stort arbejde udfører gassen?
A) 200 J
B) 400 J
C) 600 J
D) 1000 J`, ["B"]],
];
/* a fourteenth batch, written from a neutral prompt that says nothing about how this app works; run blind once (4 of 20) */
const H14 = [
  ["num", "single", `A ball is launched from level ground with an initial speed of 20.0 m/s at an angle of 30.0° above the horizontal. It lands at the same elevation from which it was launched. Neglect air resistance. What is the horizontal distance travelled by the ball? Take g = 9.82 m/s².
A) 17.6 m
B) 20.4 m
C) 35.3 m
D) 40.8 m
E) 70.6 m`, ["C"]],
  ["num", "single", `A 10.0 kg sled is pulled horizontally across a level surface by a constant horizontal force of 50.0 N. The coefficient of kinetic friction between the sled and the surface is 0.30. What is the sled's acceleration? Take g = 9.82 m/s².
A) 2.05 m/s²
B) 2.95 m/s²
C) 4.70 m/s²
D) 5.00 m/s²
E) 7.95 m/s²`, ["A"]],
  ["num", "single", `A motor raises a 15.0 kg crate vertically by 4.00 m, starting from rest and reaching a final speed of 3.00 m/s. Assuming no energy losses, how much work does the motor perform on the crate? Take g = 9.82 m/s².
A) 67.5 J
B) 589 J
C) 657 J
D) 724 J`, ["C"]],
  ["num", "single", `Two pucks collide on a frictionless horizontal surface and stick together. The first puck has a mass of 0.240 kg and moves at 5.00 m/s to the right. The second puck has a mass of 0.360 kg and moves at 2.00 m/s to the left. What is the velocity of the combined pucks immediately after the collision? Take right as the positive direction.
A) −0.80 m/s
B) +0.80 m/s
C) +1.33 m/s
D) +2.00 m/s
E) +3.20 m/s`, ["B"]],
  ["num", "single", `A uniform solid cylinder rolls without slipping from rest down a ramp, losing a vertical height of 1.50 m. Its moment of inertia about its central axis is I = ½mR². What is the speed of its centre of mass at the bottom of the ramp? Take g = 9.82 m/s².
A) 3.84 m/s
B) 4.43 m/s
C) 5.42 m/s
D) 7.67 m/s`, ["B"]],
  ["num", "single", `A 0.500 kg mass is attached to a horizontal spring with spring constant 200 N/m. The mass oscillates with an amplitude of 0.100 m. At a particular instant, its displacement from equilibrium is 0.0600 m. Assuming negligible damping, what is its speed at that instant?
A) 0.800 m/s
B) 1.20 m/s
C) 1.60 m/s
D) 2.00 m/s
E) 2.33 m/s`, ["C"]],
  ["num", "single", `A rectangular block is fully submerged in water. Its horizontal top and bottom faces each have an area of 0.0300 m² and are located at depths of 0.500 m and 0.600 m, respectively. The block has a mass of 2.00 kg. What is the net vertical force acting on the block, including its weight? Take the density of water to be 1.00 × 10³ kg/m³ and g = 9.82 m/s².
A) 9.82 N upwards
B) 19.6 N downwards
C) 29.5 N upwards
D) 39.3 N upwards`, ["A"]],
  ["num", "single", `A satellite moves in a circular orbit around Earth at an altitude equal to Earth's radius above the surface. The radius of Earth is 6.37 × 10⁶ m, and the gravitational acceleration at Earth's surface is 9.82 m/s². What is the orbital speed of the satellite?
A) 2.80 km/s
B) 5.59 km/s
C) 7.91 km/s
D) 11.2 km/s`, ["B"]],
  ["num", "single", `A 0.250 kg piece of aluminium at 180°C is placed in an insulated container containing 0.400 kg of water at 20.0°C. Assume no heat is exchanged with the surroundings. The specific heat capacities are 900 J/(kg·K) for aluminium and 4180 J/(kg·K) for water. What is the final equilibrium temperature?
A) 20.0°C
B) 39.0°C
C) 48.3°C
D) 61.6°C
E) 80.0°C`, ["B"]],
  ["num", "single", `An ideal gas consists of argon atoms at a temperature of 300 K. The molar mass of argon is 0.0400 kg/mol, and the universal gas constant is R = 8.314 J/(mol·K). What is the root-mean-square speed of the argon atoms?
A) 250 m/s
B) 353 m/s
C) 398 m/s
D) 433 m/s`, ["D"]],
  ["num", "single", `A monatomic ideal gas expands at constant pressure of 200 kPa from an initial volume of 0.0200 m³ to a final volume of 0.0500 m³. What is the heat supplied to the gas during this process?
A) 6.00 kJ
B) 9.00 kJ
C) 15.0 kJ
D) 21.0 kJ
E) 30.0 kJ`, ["C"]],
  ["num", "single", `A heat engine absorbs 3.00 kJ of energy from a hot reservoir during each cycle and rejects 1.20 kJ to a cold reservoir. What is the thermal efficiency of the engine?
A) 40.0%
B) 60.0%
C) 150%
D) 250%`, ["B"]],
  ["sym", "single", `A positive point charge +Q is fixed at the origin. The electric potential is defined to be zero at infinity, and k is Coulomb's constant. A positive test charge is moved from a distance r₁ to a distance r₂ from the source charge, where r₂ > r₁. Which expression gives the change in electric potential, ΔV = V(r₂) − V(r₁)?
A) kQ(1/r₁ − 1/r₂)
B) kQ(1/r₂ − 1/r₁)
C) kQ/(r₁ + r₂)
D) kQ(r₂ − r₁)
E) kQ(1/r₁ + 1/r₂)`, ["B"]],
  ["num", "single", `An initially uncharged 100 μF capacitor is connected in series with a 2.00 kΩ resistor to an ideal 12.0 V battery. How much charge is stored on the capacitor after 0.200 s?
A) 442 μC
B) 600 μC
C) 759 μC
D) 960 μC
E) 1.20 mC`, ["C"]],
  ["num", "single", `A straight wire segment of length 0.400 m carries a current of 3.00 A through a uniform magnetic field of magnitude 0.250 T. The angle between the current direction and the magnetic field is 60.0°. What is the magnitude of the magnetic force acting on the wire segment?
A) 0.150 N
B) 0.260 N
C) 0.300 N
D) 0.520 N`, ["B"]],
  ["sym", "single", `A stationary coil has N turns, each with an area A. A uniform magnetic field perpendicular to the plane of the coil changes linearly from an initial value Bᵢ to a final value Bf over a time interval Δt. Which expression gives the magnitude of the average induced electromotive force in the coil?
A) A|Bf − Bᵢ|/(NΔt)
B) NA|Bf − Bᵢ|/Δt
C) NA(Bf + Bᵢ)/Δt
D) N|Bf − Bᵢ|/(AΔt)
E) NAΔt/|Bf − Bᵢ|`, ["B"]],
  ["stat", "single", `A crate rests on a horizontal floor. A person pushes it horizontally with a force F, but the crate remains stationary. The applied force is smaller than the maximum possible static friction force. Which statement correctly describes the friction force acting on the crate?
A) Its magnitude must always equal μₛN, regardless of the applied force.
B) Its magnitude is zero because the crate has zero velocity.
C) Its magnitude adjusts to match the applied force, up to a maximum of μₛN, and it opposes the tendency for relative motion at the contact surface.
D) It always points in the direction opposite to the crate's velocity.
E) Its magnitude is independent of the normal force.`, ["C"]],
  ["stat", "single", `A heat engine operates in a complete cycle. Which statement about the working substance and entropy is correct for a reversible cycle?
A) The engine can convert all heat absorbed from a single reservoir into work, provided friction is eliminated.
B) The entropy of the working substance must increase after every cycle.
C) The working substance returns to its initial state, so its net entropy change over a complete cycle is zero.
D) The entropy of the universe decreases during every reversible cycle.
E) Heat spontaneously flows from a colder reservoir to a hotter reservoir without external work.`, ["C"]],
  ["stat", "single", `A conducting loop is held stationary in a magnetic field. Which statement correctly describes when an electromotive force can be induced in the loop?
A) An induced electromotive force must exist whenever the loop is inside a magnetic field.
B) An induced electromotive force can occur only when the loop physically moves through the magnetic field.
C) An induced electromotive force occurs when the magnetic flux through the loop changes, including when the magnetic field changes while the loop remains stationary.
D) The induced electromotive force is proportional to the electrical resistance of the loop and vanishes if the resistance is zero.
E) A changing magnetic flux cannot induce an electromotive force unless the loop itself is moving.`, ["C"]],
  ["sym", "single", `An ideal gas containing n moles expands reversibly and isothermally at an absolute temperature T, from an initial volume Vᵢ to a final volume Vf. The universal gas constant is R. Which expression gives the work done by the gas during the expansion?
A) nRT(Vf − Vᵢ)
B) nRT ln(Vf/Vᵢ)
C) nRT ln(Vᵢ/Vf)
D) nR(Tf − Tᵢ)
E) pᵢ(Vf − Vᵢ)`, ["B"]],
];

/* a fifteenth batch from the same neutral prompt, kept as pasted from a chat (line-break backslashes, LaTeX options); blind 2 of 20 as pasted, 7 of 20 once the paste was read */
const I15 = [
  ["num", "single", `An automated guided vehicle moves along a straight factory aisle at a constant speed of 8.00 m/s. When its stopping signal is activated, the control system takes 0.400 s before the brakes engage. The brakes then produce a constant deceleration of 2.50 m/s² until the vehicle stops. How far does the vehicle travel from the moment the signal is activated until it comes to rest?

A) 3.20 m\\
B) 12.8 m\\
C) 16.0 m\\
D) 28.8 m`, ["C"]],
  ["num", "single", `A technician stands on a weighing scale inside an elevator. The technician has a mass of 72.0 kg, and the elevator accelerates vertically downwards at 1.20 m/s². What force does the scale exert on the technician? Take g = 9.82 m/s².

A) 86.4 N\\
B) 621 N\\
C) 707 N\\
D) 793 N`, ["B"]],
  ["num", "single", `A roller-coaster car of mass 500 kg passes point A at a speed of 12.0 m/s. Point A is 18.0 m above the lowest point of the track. The car subsequently passes point B, which is 5.00 m above the lowest point. During the motion from A to B, friction and air resistance remove 20.0 kJ of mechanical energy. What is the car's speed at point B? Take g = 9.82 m/s².

A) 12.0 m/s\\
B) 16.1 m/s\\
C) 17.9 m/s\\
D) 20.0 m/s\\
E) 21.9 m/s`, ["C"]],
  ["num", "single", `A rubber ball of mass 0.150 kg travels horizontally towards a rigid wall at 18.0 m/s. It rebounds in the opposite direction at 14.0 m/s. The contact time between the ball and the wall is 0.0160 s. What is the magnitude of the average force exerted by the wall on the ball during the collision?

A) 37.5 N\\
B) 131 N\\
C) 169 N\\
D) 3.00 × 10² N`, ["D"]],
  ["num", "single", `A flywheel has a moment of inertia of 0.800 kg·m² and initially rotates at rest. A motor applies a constant torque of 3.00 N·m, while friction produces an opposing torque of 0.600 N·m. How many radians does the flywheel rotate through during the first 4.00 s?

A) 12.0 rad\\
B) 24.0 rad\\
C) 30.0 rad\\
D) 48.0 rad`, ["B"]],
  ["num", "single", `A simple pendulum makes 40 complete oscillations in 72.0 s. Assuming small oscillations, what is the length of the pendulum? Take g = 9.82 m/s².

A) 0.201 m\\
B) 0.403 m\\
C) 0.806 m\\
D) 1.61 m`, ["C"]],
  ["num", "single", `A hydraulic lift consists of two connected pistons containing an incompressible fluid. The small piston has a diameter of 2.00 cm, while the large piston has a diameter of 20.0 cm. A mechanic applies a downward force of 150 N to the small piston. Assuming an ideal hydraulic system, what is the upward force exerted by the large piston?

A) 0.150 kN\\
B) 1.50 kN\\
C) 15.0 kN\\
D) 150 kN`, ["C"]],
  ["num", "single", `A spherical asteroid has a mass of 8.00 × 10¹⁴ kg and a radius of 2.00 × 10⁴ m. A spacecraft is located at its surface. What minimum speed must the spacecraft have to escape the asteroid's gravitational field, assuming no further propulsion and negligible atmospheric resistance? Use G = 6.67 × 10⁻¹¹ N·m²/kg².

A) 1.63 m/s\\
B) 2.31 m/s\\
C) 3.27 m/s\\
D) 5.34 m/s`, ["B"]],
  ["num", "single", `A 0.200 kg piece of ice initially at −10.0°C is heated until it has completely melted and reached a final temperature of 20.0°C. How much energy must be supplied? Assume no energy losses. The specific heat capacity of ice is 2100 J/(kg·K), the specific heat capacity of water is 4180 J/(kg·K), and the latent heat of fusion of ice is 334 kJ/kg.

A) 4.20 kJ\\
B) 66.8 kJ\\
C) 71.0 kJ\\
D) 87.7 kJ`, ["D"]],
  ["num", "single", `A sealed chamber contains 2.00 × 10²⁵ molecules of an ideal gas in a volume of 0.500 m³. The gas is at a temperature of 300 K. Using the Boltzmann constant kB = 1.38 × 10⁻²³ J/K, what is the pressure inside the chamber?

A) 55.2 kPa\\
B) 82.8 kPa\\
C) 166 kPa\\
D) 331 kPa`, ["C"]],
  ["num", "single", `A fixed amount of an ideal gas undergoes a reversible adiabatic compression. Its initial pressure is 100. kPa and its initial volume is 0.0200 m³. The gas is compressed until its volume is 0.0100 m³. The ratio of its heat capacities is γ = 1.40. What is its final pressure?

A) 100. kPa\\
B) 164 kPa\\
C) 200. kPa\\
D) 264 kPa\\
E) 400. kPa`, ["D"]],
  ["num", "single", `A 0.500 kg copper component is heated from 20.0°C to 80.0°C. Its specific heat capacity is constant at 385 J/(kg·K). Assuming the heating is carried out reversibly, what is the entropy change of the copper component? Use absolute temperatures in the entropy calculation.

A) 18.0 J/K\\
B) 32.7 J/K\\
C) 35.9 J/K\\
D) 39.4 J/K\\
E) 77.0 J/K`, ["C"]],
  ["num", "single", `An electron initially at rest is accelerated through a potential difference of 150 V between two parallel conducting plates. Assume that all the electrical potential energy lost by the electron is converted into kinetic energy. What is its final speed? The magnitude of the electron charge is 1.60 × 10⁻¹⁹ C, and its mass is 9.11 × 10⁻³¹ kg.

A) 3.63 × 10⁶ m/s\\
B) 5.13 × 10⁶ m/s\\
C) 7.26 × 10⁶ m/s\\
D) 1.03 × 10⁷ m/s\\
E) 1.45 × 10⁷ m/s`, ["C"]],
  ["num", "single", `A capacitor network consists of two capacitors, C₁ = 6.00 μF and C₂ = 3.00 μF, connected in series. This series combination is connected in parallel with a third capacitor, C₃ = 4.00 μF. The complete network is connected across an ideal 12.0 V battery. How much total energy is stored in the capacitor network when fully charged?

A) 96.0 μJ\\
B) 199 μJ\\
C) 432 μJ\\
D) 936 μJ`, ["C"]],
  ["sym", "single", `A long, straight conductor carries a constant current I. A point is located at a perpendicular distance r from the conductor. The magnetic permeability of free space is μ₀. Which expression gives the magnitude of the magnetic field at that point?

A) μ₀I/(4πr)\\
B) μ₀I/(2πr)\\
C) μ₀I/(2πr²)\\
D) μ₀Ir/(2π)\\
E) 2πr/(μ₀I)`, ["B"]],
  ["sym", "single", `A straight conducting rod of length L moves with constant speed v along two conducting rails. The rod moves perpendicular to its length and to a uniform magnetic field of magnitude B, which is perpendicular to the plane containing the rod and its motion. Which expression gives the magnitude of the induced electromotive force across the rod?

A) BL/v\\
B) BLv\\
C) Bv/L\\
D) ½BLv\\
E) BLv²`, ["B"]],
  ["sym", "single", `A planet of negligible mass compared with its host star moves in a circular orbit of radius r around the star. The star has mass M, and G is the universal gravitational constant. Which expression gives the orbital period T of the planet?

A) \\(2\\pi\\sqrt{\\frac{GM}{r^3}}\\)

B) \\(\\sqrt{\\frac{r^3}{GM}}\\)

C) \\(2\\pi\\sqrt{\\frac{r^3}{GM}}\\)

D) \\(2\\pi\\sqrt{\\frac{r^3}{Gm}}\\), where m is the planet's mass

E) \\(\\sqrt{\\frac{4\\pi^2GM}{r^3}}\\)`, ["C"]],
  ["stat", "single", `A technician pushes horizontally against a rigid wall with a force of 150 N. The wall does not move. Which statement correctly describes the forces involved according to Newton's third law?

A) The wall exerts no force on the technician because the wall does not move.

B) The wall exerts a force smaller than 150 N on the technician because it remains stationary.

C) The wall exerts a force of 150 N in the opposite direction on the technician. The two forces act on different objects and therefore do not cancel each other on either object.

D) The wall exerts a force of 150 N in the same direction as the technician's push.

E) The two forces cancel because they have equal magnitudes and opposite directions, so neither object experiences any force.`, ["C"]],
  ["stat", "single", `Two different ideal gases, hydrogen and oxygen, are at the same absolute temperature. Which statement about their molecular motion is correct?

A) Oxygen molecules have a greater average translational kinetic energy because they have greater mass.

B) Both gases have the same average translational kinetic energy per molecule, but hydrogen molecules have a higher root-mean-square speed.

C) Both gases have the same root-mean-square speed because they have the same temperature.

D) Hydrogen molecules have a greater average translational kinetic energy because they move faster.

E) The average translational kinetic energy per molecule is proportional to the molar mass of the gas.`, ["B"]],
  ["stat", "single", `A thermally isolated system undergoes a spontaneous, irreversible process. Which statement correctly describes the change in the total entropy of the system?

A) The total entropy must decrease because no heat enters the system.

B) The total entropy must remain constant because the system is thermally isolated.

C) The total entropy can increase or decrease depending on the amount of work performed.

D) The total entropy must increase.

E) The total entropy must become zero when the process is complete.`, ["D"]],
];

// Sixteenth set: plain exam wording, written from outside the project without access to the rules. Keys checked by hand.
const J16 = [
  ["num", "single", `A stone is thrown vertically upward with speed 14.0 m/s from a bridge that is 30.0 m above the water. Air resistance is neglected. How long after the throw does the stone hit the water?
A) t = 1.43 s
B) t = 2.47 s
C) t = 3.07 s
D) t = 4.28 s
E) t = 5.70 s`, ["D"]],
  ["num", "single", `A ball is kicked from level ground with speed 25.0 m/s at an angle of 35° above the horizontal. Neglect air resistance. What is the horizontal range of the ball?
A) R = 21.8 m
B) R = 36.5 m
C) R = 59.8 m
D) R = 63.6 m
E) R = 120 m`, ["C"]],
  ["num", "single", `A block of mass 4.0 kg slides down a rough incline that makes an angle of 30° with the horizontal. The coefficient of kinetic friction is 0.20. What is the acceleration of the block?
A) a = 3.21 m/s²
B) a = 3.93 m/s²
C) a = 4.91 m/s²
D) a = 6.61 m/s²
E) a = 7.52 m/s²`, ["A"]],
  ["num", "single", `A particle of mass 2.0 kg moving at 6.0 m/s collides with a stationary particle of mass 3.0 kg. The two particles stick together. How much kinetic energy is lost in the collision?
A) ΔE = 7.2 J
B) ΔE = 14.4 J
C) ΔE = 21.6 J
D) ΔE = 36.0 J
E) ΔE = 43.2 J`, ["C"]],
  ["num", "single", `A solid disc starts from rest at the top of an incline of vertical height 1.5 m and rolls down without slipping. What is the speed of its centre of mass at the bottom?
A) v = 3.84 m/s
B) v = 4.43 m/s
C) v = 5.43 m/s
D) v = 19.6 m/s`, ["B"]],
  ["num", "single", `A block of mass 0.50 kg is attached to a horizontal spring with spring constant 200 N/m and oscillates on a frictionless surface with amplitude 0.080 m. What is the maximum speed of the block?
A) v = 0.255 m/s
B) v = 0.80 m/s
C) v = 1.60 m/s
D) v = 2.26 m/s
E) v = 6.4 m/s`, ["C"]],
  ["num", "single", `An object of mass 5.0 kg and volume 2.0·10⁻³ m³ is completely submerged in water (density 1000 kg/m³) and hangs from a spring balance. What does the balance read?
A) F = 19.6 N
B) F = 29.5 N
C) F = 49.1 N
D) F = 68.7 N`, ["B"]],
  ["num", "single", `A satellite moves in a circular orbit 400 km above the surface of the Earth. Use GM = 3.986·10¹⁴ m³/s² for the Earth and R = 6371 km for its radius. What is the orbital period?
A) T = 84.3 min
B) T = 92.4 min
C) T = 131 min
D) T = 185 min`, ["B"]],
  ["num", "single", `A copper block of mass 0.200 kg and temperature 150 °C is dropped into 0.500 kg of water at 20.0 °C in a perfectly insulated container. The specific heat capacities are 385 J/(kg·K) for copper and 4186 J/(kg·K) for water. What is the final temperature?
A) T = 21.9 °C
B) T = 24.6 °C
C) T = 31.3 °C
D) T = 85.0 °C`, ["B"]],
  ["num", "single", `Two moles of an ideal gas at 300 K expand isothermally from 5.0 L to 15.0 L. How much work does the gas do on its surroundings? (R = 8.314 J/(mol·K))
A) W = -5.48 kJ
B) W = 2.38 kJ
C) W = 4.99 kJ
D) W = 5.48 kJ
E) W = 11.0 kJ`, ["D"]],
  ["num", "single", `A block of ice of mass 0.50 kg at 0 °C melts completely at constant temperature. The latent heat of fusion of ice is 334 kJ/kg. What is the entropy change of the ice?
A) ΔS = 306 J/K
B) ΔS = 611 J/K
C) ΔS = 1223 J/K
D) ΔS = 167 kJ/K`, ["B"]],
  ["num", "single", `Two point charges, +3.0 μC and -3.0 μC, are placed 0.20 m apart in vacuum (k = 8.99·10⁹ N·m²/C²). What is the magnitude of the electric field at the midpoint between them?
A) E = 0
B) E = 1.35·10⁶ N/C
C) E = 2.70·10⁶ N/C
D) E = 5.39·10⁶ N/C
E) E = 1.08·10⁷ N/C`, ["D"]],
  ["num", "single", `A 12.0 V battery with negligible internal resistance is connected to a 4.0 Ω resistor in series with a parallel combination of a 6.0 Ω and a 3.0 Ω resistor. What is the power dissipated in the 6.0 Ω resistor?
A) P = 1.33 W
B) P = 2.67 W
C) P = 5.33 W
D) P = 16.0 W
E) P = 24.0 W`, ["B"]],
  ["num", "single", `A 4.0 μF capacitor and a 6.0 μF capacitor are connected in series across a 100 V source. How much energy is stored in the 4.0 μF capacitor?
A) U = 4.8 mJ
B) U = 7.2 mJ
C) U = 12 mJ
D) U = 20 mJ
E) U = 30 mJ`, ["B"]],
  ["num", "single", `A proton (m = 1.67·10⁻²⁷ kg, q = 1.60·10⁻¹⁹ C) moves with speed 2.0·10⁶ m/s perpendicular to a uniform magnetic field of 0.30 T. What is the radius of its circular path?
A) r = 1.74 cm
B) r = 3.48 cm
C) r = 6.96 cm
D) r = 13.9 cm
E) r = 69.6 cm`, ["C"]],
  ["num", "single", `A coil with 200 turns and cross-sectional area 5.0·10⁻³ m² is placed with its plane perpendicular to a uniform magnetic field. The field decreases uniformly from 0.80 T to zero in 0.20 s. What is the magnitude of the induced emf?
A) ε = 0.020 V
B) ε = 0.80 V
C) ε = 4.0 V
D) ε = 8.0 V`, ["C"]],
  ["num", "single", `The density of a solid cylinder is found from ρ = m/(πr²h) with m = (125.0 ± 0.5) g, r = (1.50 ± 0.02) cm and h = (10.00 ± 0.05) cm. Which result for the density, with its uncertainty, is correct?
A) ρ = (1.77 ± 0.03) g/cm³
B) ρ = (1.77 ± 0.04) g/cm³
C) ρ = (1.77 ± 0.05) g/cm³
D) ρ = (1.77 ± 0.06) g/cm³`, ["C"]],
  ["sym", "single", `A pendulum bob of mass m hangs from a string of length L. It is released from rest with the string making an angle θ₀ with the vertical. What is the tension in the string when the bob passes the lowest point?
A) T = mg
B) T = mg(1 + 2cosθ₀)
C) T = mg(2 - cosθ₀)
D) T = mg(3 - 2cosθ₀)
E) T = mg(3 - 2sinθ₀)
F) T = mg(3 + 2cosθ₀)`, ["D"]],
  ["sym", "single", `Two blocks of masses m₁ and m₂ (m₁ > m₂) hang from a light string over a frictionless, massless pulley and are released from rest. What is the tension T in the string?
A) T = (m₁ - m₂)g
B) T = (m₁ + m₂)g/2
C) T = 2m₁m₂g/(m₁ + m₂)
D) T = m₁m₂g/(m₁ + m₂)
E) T = (m₁ - m₂)g/(m₁ + m₂)`, ["C"]],
  ["sym", "single", `A diatomic ideal gas (rotation active, vibration not) expands at constant pressure p from volume V₁ to volume V₂. How much heat Q does the gas absorb?
A) Q = p(V₂ - V₁)
B) Q = (3/2)p(V₂ - V₁)
C) Q = (5/2)p(V₂ - V₁)
D) Q = (7/2)p(V₂ - V₁)
E) Q = (5/3)p(V₂ - V₁)`, ["D"]],
  ["sym", "single", `A satellite of mass m moves in a circular orbit of radius r around a planet of mass M. What is its total mechanical energy? (Potential energy is zero at infinite distance.)
A) E = -GMm/r
B) E = -GMm/(2r)
C) E = +GMm/(2r)
D) E = -GMm/r²
E) E = +GMm/r`, ["B"]],
  ["stat", "single", `A car drives around a flat circular curve at constant speed. Which of the following statements is correct?
A) The velocity of the car is constant.
B) The net force on the car is zero.
C) The friction force from the road on the tyres points towards the centre of the circle.
D) The friction force from the road points opposite to the velocity.
E) The acceleration of the car is zero because the speed is constant.`, ["C"]],
  ["stat", "multi", `Which of the following statements about an ideal gas are correct?
A) In an isothermal process the internal energy of the gas does not change.
B) In an adiabatic expansion the temperature of the gas increases.
C) In an isobaric expansion the gas absorbs heat.
D) The entropy of a system can never decrease.
E) In a cyclic process the net heat absorbed equals the net work done by the gas.`, ["A","C","E"]],
  ["stat", "multi", `Which of the following statements are correct?
A) Electric field lines point away from positive charges and towards negative charges.
B) The electric field inside a conductor in electrostatic equilibrium is zero.
C) The magnetic force on a moving charged particle can change its speed.
D) A charged particle moving parallel to a magnetic field experiences no magnetic force.
E) The electric potential is zero wherever the electric field is zero.`, ["A","B","D"]],
  ["stat", "multi", `Which of the following statements are correct?
A) A body in uniform circular motion has constant kinetic energy.
B) The total momentum of two colliding bodies is conserved if no external force acts on them.
C) Kinetic energy is conserved in every collision.
D) The static friction force always equals μₛN.
E) The work done by gravity on a body depends only on the vertical displacement of the body.`, ["A","B","E"]],
];

// Seventeenth set: hard, several-answer, Danish and two-language questions, written the same way. Keys checked by hand.
const K17 = [
  ["stat", "multi", `Which of the following statements about a projectile are correct? Air resistance is neglected, and the projectile is launched from level ground. You may choose several.
A) At the highest point of the path the acceleration is zero.
B) The horizontal component of the velocity is constant during the whole flight.
C) For a fixed launch speed, launch angles of 30° and 60° give the same range.
D) At a given height the speed on the way up equals the speed on the way down.
E) At the highest point the velocity is zero.
F) A projectile launched at 45° reaches a maximum height equal to its range.`, ["B","C","D"]],
  ["stat", "multi", `Which of the following statements are correct? You may choose several.
A) In an isothermal expansion of an ideal gas, the heat absorbed equals the work done by the gas.
B) In an adiabatic expansion of an ideal gas, the temperature stays constant.
C) In a spontaneous process in an isolated system, the entropy cannot decrease.
D) The efficiency of a reversible engine working between two reservoirs depends only on the temperatures of the reservoirs.
E) The internal energy of an ideal gas depends on both its pressure and its temperature independently.
F) Heat can flow spontaneously from a cold body to a hot body if no work is done.`, ["A","C","D"]],
  ["stat", "multi", `Consider electrostatics. Which of the following statements are correct? You may choose several.
A) The electric field inside a conductor in electrostatic equilibrium is zero.
B) The electric potential is zero at every point where the electric field is zero.
C) Electric field lines cross equipotential surfaces at right angles.
D) A positive charge released from rest will move toward a region of higher potential.
E) If the distance from a point charge is doubled, the magnitude of the field is halved.
F) No net work is done by the electric force when a charge is moved along an equipotential surface.
G) The potential of a point charge decreases as 1/r².`, ["A","C","F"]],
  ["stat", "multi", `It is stated that the following hold for magnetism and induction. Which statements are correct? You may choose several.
A) The magnetic force on a moving charged particle does no work on the particle.
B) A charged particle moving parallel to a uniform magnetic field experiences the largest magnetic force.
C) The induced emf in a loop is proportional to the rate of change of the magnetic flux through the loop.
D) According to Lenz's law, the induced current is directed so as to oppose the change in flux that causes it.
E) A constant magnetic flux through a coil induces a constant emf in it.
F) The field lines around a long straight current-carrying wire are straight lines parallel to the wire.
G) Two long parallel wires carrying current in the same direction repel each other.`, ["A","C","D"]],
  ["stat", "multi", `Which of the following statements about rotation and rolling are correct? You may choose several.
A) The moment of inertia of a rigid body depends on the choice of rotation axis.
B) A solid cylinder and a hollow thin-walled cylinder of equal mass and radius are released from rest at the top of the same incline and roll without slipping. The solid cylinder reaches the bottom first.
C) The angular momentum of a system is conserved whenever the net external force on it is zero.
D) The angular momentum of a system is conserved when the net external torque on it is zero.
E) A figure skater who pulls in her arms while spinning increases her angular momentum.
F) In rolling without slipping the contact point is momentarily at rest relative to the ground.
G) In rolling without slipping on a fixed surface, static friction dissipates mechanical energy.`, ["A","B","D","F"]],
  ["stat", "multi", `Which of the following statements concerning fluids are correct? You may choose several.
A) The pressure at a given depth in a static fluid depends on the shape of the container.
B) The buoyant force on a submerged object equals the weight of the fluid displaced by the object.
C) In steady flow of an incompressible fluid through a pipe, the flow speed is larger where the pipe is narrower.
D) For horizontal steady flow of an ideal fluid, the pressure is higher where the speed is higher.
E) An object floats in a fluid if its density is greater than that of the fluid.
F) In a connected static fluid, points at the same depth have the same pressure.
G) The absolute pressure at depth h in a lake open to the atmosphere is ρgh.`, ["B","C","F"]],
  ["stat", "multi", `Which of the following statements about a mass on an ideal spring performing simple harmonic motion are correct? You may choose several.
A) The period is independent of the amplitude.
B) The period of a small-angle simple pendulum depends on the mass of the bob.
C) If the mass is doubled, the period is doubled.
D) The total mechanical energy is proportional to the square of the amplitude.
E) The speed is greatest when the mass passes through the equilibrium position.
F) The magnitude of the acceleration is greatest at the equilibrium position.
G) A mass hanging on a vertical spring has a different period than the same mass on the same spring on a horizontal frictionless table.`, ["A","D","E"]],
  ["stat", "multi", `Which of the following statements about gravitation and orbits are correct? You may choose several.
A) A geostationary satellite orbits above the equator with the same period as Earth's rotation.
B) A satellite in a circular orbit is weightless because gravity is zero at that altitude.
C) For circular orbits around the same body, the square of the period is proportional to the cube of the orbital radius.
D) If the orbital radius is doubled, the circular orbital speed is doubled.
E) The escape speed from a planet's surface does not depend on the mass of the escaping object.
F) The circular orbital speed decreases when the orbital radius increases.
G) The gravitational potential energy of a satellite is positive and increases toward zero far from the planet.`, ["A","C","E","F"]],
  ["num", "single", `Et kobberstykke med massen 0.60 kg og temperaturen 250 ℃ lægges i 0.50 L vand ved 15 ℃ i et velisoleret kar. Karrets varmekapacitet ignoreres. Specifik varmekapacitet for kobber er 385 J/(kg·K) og for vand 4180 J/(kg·K); vands massefylde er 1.00 kg/L. Hvad er sluttemperaturen?

A copper piece of mass 0.60 kg and temperature 250 ℃ is placed in 0.50 L of water at 15 ℃ in a well-insulated vessel. The heat capacity of the vessel is ignored. The specific heat capacity of copper is 385 J/(kg·K) and of water 4180 J/(kg·K); the density of water is 1.00 kg/L. What is the final temperature?
A) T = 31.8 ℃
B) T = 38.4 ℃
C) T = 132 ℃
D) T = 142 ℃
E) T = 233 ℃`, ["B"]],
  ["num", "single", `En bil på 1.20 tons kører mod øst med 72 km/h og kolliderer frontalt med en lastbil på 3.5 tons, som kører mod vest med 36 km/h. Køretøjerne sidder fast i hinanden efter stødet. Hvor meget mekanisk energi går tabt i kollisionen?

A car of mass 1.20 tons travelling east at 72 km/h collides head-on with a truck of mass 3.5 tons travelling west at 36 km/h. The vehicles stick together after the impact. How much mechanical energy is lost in the collision?
A) 12.9 kJ
B) 44.7 kJ
C) 227 kJ
D) 402 kJ
E) 415 kJ
F) 804 kJ`, ["D"]],
  ["num", "single", `En kondensator på 2.5 µF bærer ladningen 0.12 mC. Den forbindes derefter parallelt med en uopladet kondensator på 7.5 µF (plus med plus). Hvor meget elektrisk energi går tabt?

A capacitor of 2.5 µF carries a charge of 0.12 mC. It is then connected in parallel (plus to plus) to an uncharged capacitor of 7.5 µF. How much electrical energy is lost?
A) 0.72 mJ
B) 1.44 mJ
C) 2.16 mJ
D) 2.88 mJ
E) 3.60 mJ`, ["C"]],
  ["num", "single", `En beholder på 1.2 L indeholder en ideal gas ved trykket 3.5 bar og temperaturen 20.0 ℃. Hvor mange molekyler er der i beholderen?

A container of 1.2 L holds an ideal gas at a pressure of 3.5 bar and a temperature of 20.0 ℃. How many molecules are in the container?
A) N = 5.19·10^22
B) N = 1.04·10^21
C) N = 1.04·10^23
D) N = 1.52·10^24
E) N = 1.04·10^26`, ["C"]],
  ["num", "single", `En sten kastes fra kanten af en klippe, der ligger 45 m over havoverfladen, med hastigheden 18 m/s i en vinkel på 35° over vandret. Luftmodstand ignoreres (g = 9.82 m/s²). Hvor langt fra klippens fod, målt vandret, rammer stenen vandet?
A) x = 31.0 m
B) x = 44.6 m
C) x = 50.4 m
D) x = 62.8 m
E) x = 76.7 m`, ["D"]],
  ["num", "single", `En træklods med massefylden 640 kg/m³ og volumenen 0.025 m³ flyder i vand (1000 kg/m³). Hvor stor en masse skal anbringes oven på klodsen, for at klodsen netop bliver helt neddykket, når klodsens overside er i vandspejlet?
A) m = 4.50 kg
B) m = 9.00 kg
C) m = 16.0 kg
D) m = 25.0 kg`, ["B"]],
  ["num", "single", `En proton accelereres fra hvile gennem en potentialforskel på 2.0 kV og kommer derefter ind vinkelret på et homogent magnetfelt på 0.15 T. Protonens masse er 1.673·10^-27 kg og ladningen er 1.602·10^-19 C. Hvad er radius af protonens cirkelbane?
A) r = 3.05 cm
B) r = 4.31 cm
C) r = 6.09 cm
D) r = 8.62 cm`, ["B"]],
  ["num", "single", `A train of mass 242 tons is travelling at 280 km/h. It brakes with constant deceleration and comes to rest after 3.5 km. What is the magnitude of the braking force?
A) F = 20.9 kN
B) F = 52.3 kN
C) F = 105 kN
D) F = 209 kN
E) F = 418 kN
F) F = 2.71 MN`, ["D"]],
  ["num", "single", `A solid homogeneous sphere is released from rest at the top of a ramp that is 3.00 m long and inclined at 20.0° to the horizontal. The sphere rolls without slipping. What is its speed at the bottom of the ramp? (g = 9.82 m/s²)
A) v = 3.17 m/s
B) v = 3.79 m/s
C) v = 4.49 m/s
D) v = 6.48 m/s`, ["B"]],
  ["num", "single", `It is observed that a satellite moves in a circular orbit 400 km above the surface of the Earth. The mass of the Earth is 5.97·10^24 kg, its radius is 6.37·10^6 m, and G = 6.674·10^-11 N·m²/kg². What is the orbital period?
A) T = 1.33 min
B) T = 84.3 min
C) T = 92.4 min
D) T = 131 min
E) T = 185 min`, ["C"]],
  ["num", "single", `A heat engine absorbs 850 kJ per cycle from a reservoir at 600 K and rejects heat to a reservoir at 300 K. Its efficiency is 60 % of the Carnot efficiency for these temperatures. What is the total entropy increase of the two reservoirs per cycle?
A) ΔS = 142 J/K
B) ΔS = 283 J/K
C) ΔS = 567 J/K
D) ΔS = 850 J/K
E) ΔS = 1.42 kJ/K
F) ΔS = 1.98 kJ/K`, ["C"]],
  ["num", "single", `Assume that 1.2 L of a diatomic ideal gas (γ = 1.40) at 3.5 bar is compressed reversibly and adiabatically to a volume of 0.40 L. How much work is done on the gas?
A) W = -579 J
B) W = -461 J
C) W = +461 J
D) W = +579 J
E) W = +1.16 kJ`, ["D"]],
  ["num", "single", `Consider a battery of emf 12.0 V and internal resistance 0.50 Ω connected to an external circuit consisting of a 4.0 Ω resistor in parallel with a 6.0 Ω resistor, and this combination is in series with a 2.1 Ω resistor. What power is dissipated in the 6.0 Ω resistor?
A) P = 2.88 W
B) P = 5.53 W
C) P = 8.29 W
D) P = 24.0 W
E) P = 34.6 W`, ["B"]],
  ["num", "single", `A circular coil with 150 turns and radius 4.0 cm is placed in a uniform magnetic field whose direction makes an angle of 60° with the normal to the plane of the coil. The magnitude of the field is increased uniformly from 0.10 T to 0.90 T in 0.20 s. What is the magnitude of the induced emf?
A) ε = 10.1 mV
B) ε = 0.377 V
C) ε = 1.51 V
D) ε = 2.61 V
E) ε = 3.02 V`, ["C"]],
  ["num", "single", `A cubic tank has side length (0.20 ± 0.01) m and is filled completely with a liquid of density (1.7 ± 0.1)×10^3 kg/m³. Assuming independent uncertainties combined in quadrature, what is the mass of the liquid with its uncertainty?
A) m = (13.6 ± 0.7) kg
B) m = (13.6 ± 0.8) kg
C) m = (13.6 ± 2.0) kg
D) m = (13.6 ± 2.2) kg
E) m = (13.6 ± 2.8) kg`, ["D"]],
  ["num", "single", `A block of mass 0.50 kg is hung from a vertical spring with spring constant 200 N/m. The block is held at the position where the spring is unstretched and is then released from rest. What is the maximum speed of the block? (g = 9.82 m/s²)
A) v = 0.245 m/s
B) v = 0.347 m/s
C) v = 0.491 m/s
D) v = 0.982 m/s
E) v = 1.39 m/s`, ["C"]],
  ["sym", "single", `A block of mass m rests on a horizontal table with kinetic friction coefficient μ. A light string runs from the block over a frictionless, massless pulley at the edge of the table to a hanging block of mass M. The system is released and the blocks move. What is the magnitude of the acceleration of the blocks?
A) a = (M - μm)g/(M + m)
B) a = (M - μM)g/(M + m)
C) a = Mg/(M + m)
D) a = (M - μm)g/M
E) a = (M + μm)g/(M + m)
F) a = (M - μm)g/m`, ["A"]],
];

// Eighteenth set: hold-out, scored blind before any fix (7 of 15 right, 1 wrong). Keys checked by hand.
const L18 = [
  ["num", "single", `A delivery drone flies horizontally at a constant speed of 12.0 m/s at a height of 45.0 m above flat ground. It lets go of a parcel. Air resistance is neglected. What horizontal distance does the parcel travel from the release point until it hits the ground?
A) 25.7 m
B) 36.3 m
C) 54.0 m
D) 72.6 m`, ["B"]],
  ["num", "single", `A suitcase of mass 18 kg is carried upward by a conveyor belt that makes an angle of 20° with the horizontal. The belt moves with constant speed and the suitcase does not slide on it. What is the size of the friction force from the belt on the suitcase?
A) 30.2 N
B) 60.5 N
C) 121 N
D) 166 N
E) 177 N`, ["B"]],
  ["num", "single", `An e-scooter with its rider has a total mass of 95 kg and moves at 6.0 m/s on a flat road. The rider brakes, and a constant friction force of 190 N acts against the motion until the scooter stops. How far does it travel while braking?
A) 4.50 m
B) 9.00 m
C) 13.5 m
D) 18.0 m`, ["B"]],
  ["num", "single", `A bobsled with mass 220 kg slides on level ice at 8.0 m/s. A crew member of mass 80 kg, who is standing still on the ice, jumps into the sled and stays in it. Friction is neglected. How much kinetic energy is lost in this process?
A) 0.94 kJ
B) 1.88 kJ
C) 3.76 kJ
D) 5.16 kJ
E) 7.04 kJ`, ["B"]],
  ["num", "single", `A uniform solid wheel (a disc) starts from rest at the top of a ramp and rolls without slipping down to a point that is 0.80 m lower. What is the speed of its centre when it reaches this point?
A) 1.98 m/s
B) 2.80 m/s
C) 3.24 m/s
D) 3.96 m/s`, ["C"]],
  ["sym", "single", `A phone of mass m hangs at rest from a light vertical spring, and the spring is stretched a distance d from its relaxed length. The phone is pulled a little further down and let go, and then it oscillates up and down. Which expression gives the period T of the oscillation? (g is the acceleration of gravity.)
A) T = 2π√(g/d)
B) T = 2π√(d/g)
C) T = (1/2π)√(d/g)
D) T = 2π√(mg/d)
E) T = 2π√(2d/g)`, ["B"]],
  ["stat", "multi", `A hydraulic lift has two pistons at the same height connected by an incompressible fluid. The large piston has an area 25 times larger than the small piston. A force is pushed slowly on the small piston, and friction and the weight of the pistons are neglected. Which of the following statements are correct? (One or several.)
A) The pressure in the fluid at the two pistons is the same.
B) The force on the large piston is 25 times the force on the small piston.
C) The small piston moves a distance 25 times longer than the large piston.
D) The work done on the small piston is 25 times the work done by the large piston.
E) The large piston moves a distance 5 times shorter than the small piston.`, ["A","B","C"]],
  ["num", "single", `A satellite moves on a circular orbit 1500 km above the surface of the Earth. The radius of the Earth is 6371 km and GM = 3.986·10^14 m³/s² for the Earth. What is the speed of the satellite?
A) 5.03 km/s
B) 7.12 km/s
C) 7.91 km/s
D) 10.1 km/s
E) 16.3 km/s`, ["B"]],
  ["num", "single", `The heater of a coffee machine has a power of 1500 W. All its heat goes into 0.50 kg of water, which is heated from 20 °C to 85 °C. The specific heat of water is 4.18 kJ/(kg·K). How long time does this take?
A) 45.3 s
B) 90.6 s
C) 118 s
D) 181 s`, ["B"]],
  ["stat", "single", `A heat engine works in cycles. In one cycle it takes the heat Qh from a hot reservoir, gives the heat Qc to a cold reservoir and does the work W. Which statement is correct?
A) The efficiency becomes 1 if the friction in the engine is removed.
B) In one cycle W = Qh − Qc.
C) In one cycle the internal energy of the working gas increases by Qh.
D) A fast engine can have an efficiency larger than the Carnot efficiency.
E) The heat Qc is always larger than Qh.`, ["B"]],
  ["stat", "multi", `An ideal gas in a cylinder with a movable piston is compressed slowly while the cylinder is in contact with a large water bath, so that the temperature of the gas stays constant. Which of the following statements are correct? (One or several.)
A) The internal energy of the gas does not change.
B) The gas gives heat to the surroundings.
C) The pressure of the gas decreases.
D) The mean kinetic energy of the gas molecules increases.
E) The work done by the gas is positive.`, ["A","B"]],
  ["num", "single", `A fixed point charge of +2.0 nC sits in vacuum. An external force slowly moves a small charge of +0.50 nC from a point 3.0 cm from the fixed charge to a point 1.0 cm from it, along a straight line toward it. How much work does the external force do? (k = 8.99·10^9 N·m²/C²)
A) 0.300 μJ
B) 0.599 μJ
C) 0.899 μJ
D) 1.20 μJ`, ["B"]],
  ["num", "single", `A phone charger test circuit has a battery of 12 V with negligible internal resistance. A resistor of 4.0 Ω is connected in series with two parallel resistors of 12 Ω and 6.0 Ω. What is the current through the 6.0 Ω resistor?
A) 0.50 A
B) 1.00 A
C) 1.50 A
D) 2.00 A`, ["B"]],
  ["sym", "single", `A small charged droplet with mass m and positive charge q moves with speed v in a plane perpendicular to a uniform magnetic field of strength B. Only the magnetic force acts on it. Which expression gives the radius r of its circular path?
A) r = mvB/q
B) r = mv/(qB)
C) r = qB/(mv)
D) r = mv²/(qB)
E) r = mv/(2qB)
F) r = qvB/m`, ["B"]],
  ["num", "single", `A flat coil has 200 turns and each turn has an area of 25 cm². The coil is placed so that a magnetic field is perpendicular to its plane. The field grows uniformly from 0.10 T to 0.60 T in 0.050 s. What is the size of the induced emf in the coil?
A) 0.025 V
B) 2.5 V
C) 5.0 V
D) 6.0 V
E) 10.0 V`, ["C"]],
];

// Nineteenth set: plain exam wording, text only. Keys checked by hand.
const M19 = [
  ["num", "single", `A solid cylinder of uniform density rolls without slipping from rest down an incline that makes an angle of 30° with the horizontal. It rolls a distance of 2.0 m along the incline. What is its speed at that point? Use g = 9.82 m/s².
A) v = 2.21 m/s
B) v = 3.13 m/s
C) v = 3.62 m/s
D) v = 4.43 m/s
E) v = 5.12 m/s`, ["C"]],
  ["num", "single", `A thin uniform rod of mass 0.60 kg and length 1.20 m can rotate about an axis perpendicular to the rod through one of its ends. A constant torque of 0.50 N m about this axis is applied. What is the angular acceleration of the rod?
A) α = 0.579 rad/s²
B) α = 1.16 rad/s²
C) α = 1.74 rad/s²
D) α = 3.47 rad/s²
E) α = 6.94 rad/s²`, ["C"]],
  ["num", "single", `A solid cube with side length 0.30 m floats in fresh water (density 1000 kg/m³) with its sides vertical. The top face is 0.12 m above the water surface. What is the density of the cube?
A) ρ = 300 kg/m³
B) ρ = 400 kg/m³
C) ρ = 500 kg/m³
D) ρ = 600 kg/m³
E) ρ = 1670 kg/m³`, ["D"]],
  ["num", "single", `A satellite moves in a circular orbit 500 km above the surface of the Earth. Earth's radius is 6.37·10⁶ m, Earth's mass is 5.97·10²⁴ kg and G = 6.674·10⁻¹¹ N m²/kg². What is the orbital period of the satellite?
A) T = 84.3 min
B) T = 94.5 min
C) T = 112 min
D) T = 189 min`, ["B"]],
  ["num", "single", `A circular coil with 200 turns and cross-sectional area 25 cm² is placed with its plane perpendicular to a uniform magnetic field. The field decreases uniformly from 0.80 T to 0.20 T in 0.15 s. What is the magnitude of the induced emf in the coil?
A) ε = 0.010 V
B) ε = 2.0 V
C) ε = 2.7 V
D) ε = 8.0 V
E) ε = 20 V`, ["B"]],
  ["num", "single", `A block of ice of mass 2.0 kg at 0 °C melts completely to water at 0 °C. The latent heat of fusion of ice is 334 kJ/kg. What is the change in entropy of the ice/water?
A) ΔS = 1.22 kJ/K
B) ΔS = 1.79 kJ/K
C) ΔS = 2.45 kJ/K
D) ΔS = 4.90 kJ/K`, ["C"]],
  ["num", "single", `Two capacitors, 6.0 μF and 3.0 μF, are connected in series, and the combination is connected to a 12 V battery. How much energy is stored in the two capacitors together?
A) U = 72 μJ
B) U = 144 μJ
C) U = 288 μJ
D) U = 648 μJ
E) U = 1.30 mJ`, ["B"]],
  ["num", "single", `0.50 mol of an ideal gas is kept at the constant temperature 300 K while it expands slowly from 2.0 L to 6.0 L. R = 8.314 J/(mol K). What is the work done on the gas?
A) W = -2.49 kJ
B) W = -1.37 kJ
C) W = -0.595 kJ
D) W = 0.595 kJ
E) W = 1.37 kJ`, ["B"]],
  ["num", "single", `A heat engine operates between a hot reservoir at 600 K and a cold reservoir at 300 K. Its efficiency is half of the efficiency of a Carnot engine working between the same temperatures. In one cycle it absorbs 2000 J from the hot reservoir. How much does the total entropy of the two reservoirs increase in one cycle?
A) ΔS = 0.42 J/K
B) ΔS = 0.83 J/K
C) ΔS = 1.67 J/K
D) ΔS = 3.33 J/K
E) ΔS = 5.00 J/K`, ["C"]],
  ["num", "single", `A ball is thrown from level ground with an initial speed of 25 m/s at an angle of 40° above the horizontal. Neglect air resistance and use g = 9.82 m/s². What is the maximum height reached by the ball?
A) h = 13.1 m
B) h = 18.7 m
C) h = 26.3 m
D) h = 31.8 m`, ["A"]],
  ["num", "single", `A block of mass 3.0 kg moves at 5.0 m/s along a frictionless horizontal surface towards a block of mass 2.0 kg that moves in the opposite direction at 4.0 m/s. The blocks collide and stick together. How much kinetic energy is lost in the collision?
A) ΔE = 4.9 J
B) ΔE = 28.6 J
C) ΔE = 48.6 J
D) ΔE = 53.5 J
E) ΔE = 102 J`, ["C"]],
  ["num", "single", `A block of mass 0.40 kg is attached to a horizontal spring with spring constant 250 N/m and oscillates without friction with amplitude 0.060 m. What is the speed of the block when it is 0.030 m from the equilibrium position?
A) v = 0.65 m/s
B) v = 0.75 m/s
C) v = 1.30 m/s
D) v = 1.50 m/s
E) v = 2.60 m/s`, ["C"]],
  ["num", "single", `A battery of emf 18 V and negligible internal resistance is connected to a 4.0 Ω resistor in series with a parallel combination of a 6.0 Ω resistor and a 3.0 Ω resistor. What power is dissipated in the 3.0 Ω resistor?
A) P = 3.0 W
B) P = 6.0 W
C) P = 12 W
D) P = 18 W
E) P = 36 W`, ["C"]],
  ["num", "single", `A proton (mass 1.67·10⁻²⁷ kg, charge 1.60·10⁻¹⁹ C) moves with speed 3.0·10⁶ m/s perpendicular to a uniform magnetic field of 0.25 T. What is the radius of its circular path?
A) r = 1.25 cm
B) r = 3.13 cm
C) r = 6.27 cm
D) r = 12.5 cm
E) r = 25.1 cm`, ["D"]],
  ["num", "single", `A copper block of mass 0.200 kg at 150 °C is dropped into 0.500 kg of water at 20.0 °C in a well-insulated container. The specific heat capacity of copper is 385 J/(kg K) and that of water is 4186 J/(kg K). What is the final temperature of the system?
A) T = 22.1 °C
B) T = 24.6 °C
C) T = 29.3 °C
D) T = 85.0 °C`, ["B"]],
  ["sym", "single", `A uniform solid cylinder of mass M and radius R rolls without slipping on a horizontal surface with the speed v of its centre. Which expression gives its total kinetic energy?
A) K = ¼ M v²
B) K = ½ M v²
C) K = ¾ M v²
D) K = M v²
E) K = (3/2) M v²`, ["C"]],
  ["sym", "single", `An object of volume V and density ρ hangs from a spring balance and is completely submerged in a liquid of density ρ_f. The acceleration of gravity is g. Which expression gives the reading of the spring balance (the force shown)?
A) F = ρ V g
B) F = ρ_f V g
C) F = (ρ + ρ_f) V g
D) F = (ρ_f - ρ) V g
E) F = (ρ - ρ_f) V g
F) F = (ρ/ρ_f) V g`, ["E"]],
  ["sym", "single", `A satellite of mass m moves in a circular orbit of radius r around a planet of mass M. G is the gravitational constant. Which expression gives the total mechanical energy of the satellite (potential energy zero at infinite distance)?
A) E = -G M m / r
B) E = -G M m / (2r)
C) E = +G M m / (2r)
D) E = -G M m / (2r²)
E) E = +G M m / r`, ["B"]],
  ["sym", "single", `A straight conducting rod of length L slides with constant speed v on two parallel horizontal conducting rails, perpendicular to a uniform vertical magnetic field B. The rails are connected at one end by a resistor R, and all other resistances are negligible. Which expression gives the magnitude of the external force needed to keep the rod moving at constant speed?
A) F = B L v / R
B) F = B² L v / R
C) F = B L² v / R
D) F = B² L² v / R
E) F = B² L² v² / R`, ["D"]],
  ["sym", "single", `A parallel-plate capacitor with plate area A and plate separation d is filled with a dielectric of relative permittivity κ. It carries the charge Q and is isolated from the surroundings. Which expression gives the energy stored in it? (ε₀ is the vacuum permittivity.)
A) U = Q² d / (2 ε₀ κ A)
B) U = Q² κ d / (2 ε₀ A)
C) U = Q² d / (ε₀ κ A)
D) U = Q² d κ / (ε₀ A)
E) U = Q² A / (2 ε₀ κ d)`, ["A"]],
  ["stat", "multi", `A homogeneous body (solid sphere, solid cylinder or hollow cylinder) rolls without slipping down a rough incline, starting from rest at a fixed height. (One or several answers.)
A) The friction force does negative work that converts mechanical energy into heat.
B) The static friction force on the body points up along the incline.
C) A solid sphere reaches the bottom before a hollow cylinder of the same radius and mass.
D) The linear acceleration of the body is larger for a body of larger mass.
E) A block of the same mass sliding down a frictionless incline from the same height reaches the bottom before the rolling body.`, ["B","C","E"]],
  ["stat", "multi", `Which of the following statements about entropy and heat engines are correct? (One or several answers.)
A) In a spontaneous process in an isolated system the total entropy never decreases.
B) The entropy of a system cannot decrease in any process.
C) The entropy of an ideal gas is constant in a reversible adiabatic process.
D) In a reversible isothermal expansion of an ideal gas the internal energy is unchanged, and the heat absorbed equals the work done by the gas.
E) A Carnot engine with the cold reservoir at 0 °C has an efficiency of 100 %.`, ["A","C","D"]],
  ["stat", "single", `A bar magnet with its north pole pointing towards a circular wire loop is moved towards the loop. Which statement is correct? (One answer.)
A) The induced current in the loop creates a magnetic field that points in the same direction as the field of the magnet, strengthening it.
B) The induced current in the loop creates a magnetic field that opposes the increase of flux, so the loop's face towards the magnet behaves as a north pole.
C) No emf is induced if the magnet moves with constant speed.
D) The induced emf is proportional to the magnetic flux through the loop, not to its rate of change.
E) A current is induced only if the loop is not closed.`, ["B"]],
  ["stat", "multi", `Which of the following statements about fluids are correct? (One or several answers.)
A) In a static incompressible fluid the pressure increases linearly with depth.
B) The pressure at a given depth in a static fluid depends on the shape of the container.
C) In the steady flow of an ideal fluid through a horizontal pipe, the pressure is lower where the flow speed is higher.
D) A floating body displaces a volume of fluid whose weight equals the weight of the body.
E) The buoyant force on a completely submerged body increases with its depth.`, ["A","C","D"]],
  ["stat", "multi", `Which of the following statements about satellites and gravitation are correct? (One or several answers.)
A) For circular orbits around the same planet, the orbital speed decreases when the orbital radius increases.
B) At a given orbital radius, a heavier satellite has a longer orbital period than a lighter one.
C) A satellite in an elliptical orbit has its highest speed at the point closest to the planet.
D) Astronauts in orbit are weightless because gravity is zero at that height.
E) If the radius of a circular orbit is doubled, the period increases by a factor 2^(3/2).`, ["A","C","E"]],
];

// Twentieth set: several-answer statements, symbols and Danish, text only. Keys checked by hand.
const N20 = [
  ["num", "single", `A ball is thrown from level ground with initial speed 20 m/s at an angle of 35° above the horizontal. Air resistance is negligible. What is the maximum height reached by the ball above the ground?
A) h = 3.35 m
B) h = 6.70 m
C) h = 13.7 m
D) h = 20.4 m
E) h = 40.7 m`, ["B"]],
  ["num", "single", `A block of mass 2.0 kg moves at 6.0 m/s along a frictionless surface and collides with a stationary block of mass 3.0 kg. The two blocks stick together. How much kinetic energy is converted to other forms in the collision?
A) 7.2 J
B) 14.4 J
C) 21.6 J
D) 28.8 J
E) 36.0 J`, ["C"]],
  ["num", "single", `A copper piece of mass 0.50 kg and specific heat capacity 385 J/(kg K) is heated to 200 °C and dropped into 1.0 kg of water at 20 °C (specific heat capacity 4186 J/(kg K)). Heat exchange with the surroundings is negligible. What is the final temperature of the system?
A) T = 27.9 °C
B) T = 48.0 °C
C) T = 110 °C
D) T = 200 °C`, ["A"]],
  ["num", "single", `A battery with emf 12 V and internal resistance 0.50 Ω is connected to a 4.0 Ω resistor and a 6.0 Ω resistor in parallel. What power is dissipated in the 6.0 Ω resistor?
A) P = 8.22 W
B) P = 16.4 W
C) P = 24.0 W
D) P = 32.9 W`, ["B"]],
  ["num", "single", `A 4.0 μF capacitor is charged to 90 V and then disconnected from the battery. It is connected in parallel with an uncharged 6.0 μF capacitor. How much electrical energy is lost in the process?
A) 6.48 mJ
B) 9.72 mJ
C) 16.2 mJ
D) 24.3 mJ`, ["B"]],
  ["num", "single", `A uniform block of wood has volume 0.020 m³ and density 600 kg/m³. It floats in fresh water (density 1000 kg/m³). What is the largest mass that can be placed on top of the block so that the block is just fully submerged?
A) m = 4.0 kg
B) m = 8.0 kg
C) m = 12.0 kg
D) m = 20.0 kg`, ["B"]],
  ["num", "single", `En bil bremser med konstant acceleration fra 90 km/h til den holder stille efter 45 m. Hvor stor er accelerationens størrelse?
A) a = 3,47 m/s²
B) a = 6,94 m/s²
C) a = 13,9 m/s²
D) a = 25,0 m/s²`, ["B"]],
  ["num", "single", `2,0 mol af en ideal monoatomisk gas ekspanderer isobart ved et tryk på 150 kPa fra 20 L til 50 L. Hvor stor en varmemængde tilføres gassen?
A) Q = 4,50 kJ
B) Q = 6,75 kJ
C) Q = 11,3 kJ
D) Q = 15,8 kJ`, ["C"]],
  ["num", "single", `En proton med hastigheden 2,0·10⁶ m/s bevæger sig vinkelret på et homogent magnetfelt på 0,50 T. Protonens masse er 1,673·10⁻²⁷ kg og ladningen er 1,602·10⁻¹⁹ C. Hvad er radius i protonens cirkelbane?
A) r = 2,09 cm
B) r = 4,18 cm
C) r = 8,35 cm
D) r = 41,8 cm`, ["B"]],
  ["num", "single", `En spole har 200 vindinger og et tværsnitsareal på 25 cm². Et magnetfelt, der står vinkelret på spolens plan, falder jævnt fra 0,80 T til 0 T i løbet af 0,10 s. Hvad er den inducerede spænding i spolen (middelværdi)?
A) U = 0,40 V
B) U = 2,0 V
C) U = 4,0 V
D) U = 8,0 V
E) U = 4,0·10⁴ V`, ["C"]],
  ["stat", "multi", `En ideal gas er i en cylinder i kontakt med et varmebad og komprimeres meget langsomt (isotermt) til halvdelen af sit oprindelige volumen. Hvilke af følgende udsagn er korrekte? (Et eller flere svar.)
A) Gassens indre energi er uændret.
B) Gassens tryk fordobles.
C) Gassen afgiver varme til omgivelserne.
D) Det arbejde, der udføres på gassen, er nul.
E) Gassens entropi stiger.
F) Den gennemsnitlige kinetiske energi pr. molekyle er uændret.
G) Den samlede entropi af gas og varmebad falder.
H) Gassens rms-hastighed fordobles.`, ["A","B","C","F"]],
  ["stat", "multi", `En kasse med massen m glider ned ad et skråplan med hældningsvinklen θ med konstant hastighed. Den kinetiske friktionskoefficient mellem kassen og planet er μ. Hvilke af følgende udsagn er korrekte? (Et eller flere svar.)
A) Den resulterende kraft på kassen er nul.
B) Friktionskraften er større end mg sin θ.
C) Friktionskoefficienten opfylder μ = tan θ.
D) Normalkraften er mg cos θ.
E) Kassens mekaniske energi er konstant.
F) Friktionskraften udfører negativt arbejde på kassen.
G) Kassens kinetiske energi vokser.`, ["A","C","D","F"]],
  ["stat", "multi", `A 12 V battery with negligible internal resistance is connected to a resistor R1 = 10 Ω in series with a parallel combination of R2 = 20 Ω and R3 = 20 Ω. Which of the following statements are correct? (One or several answers.)
A) The current through the battery is 0.60 A.
B) The current through R2 is 0.60 A.
C) The potential difference across R1 is 6.0 V.
D) The power dissipated in R1 equals the total power dissipated in R2 and R3.
E) If R3 is removed, the current through R2 increases.
F) If R3 is removed, the potential difference across R1 increases.
G) The battery delivers a power of 7.2 W.`, ["A","C","D","E","G"]],
  ["stat", "multi", `A satellite of mass m moves in a circular orbit of radius r around the Earth (mass M). Which of the following statements are correct? (One or several answers.)
A) The speed of the satellite is v = √(GM/r).
B) The total mechanical energy of the satellite is negative.
C) The total mechanical energy equals half the gravitational potential energy.
D) The kinetic energy equals the magnitude of the total mechanical energy.
E) Gravity does a nonzero amount of work on the satellite during one full revolution.
F) If the orbital radius is doubled, the orbital period is doubled.
G) The orbital period does not depend on the mass of the satellite.
H) The acceleration of the satellite is zero because it is in free fall.`, ["A","B","C","D","G"]],
  ["stat", "multi", `A Carnot engine operates between reservoirs at 500 K and 300 K and absorbs 1000 J of heat from the hot reservoir in each cycle. Which of the following statements are correct? (One or several answers.)
A) The efficiency of the engine is 40 %.
B) The engine does 400 J of work per cycle.
C) The engine rejects 600 J of heat to the cold reservoir per cycle.
D) The total entropy of the universe increases in each cycle.
E) The entropy of the working substance increases by 2.0 J/K in each cycle.
F) The entropy of the hot reservoir decreases by 2.0 J/K in each cycle.
G) Raising the cold reservoir to 350 K would increase the efficiency.
H) A real engine between the same reservoirs absorbing 1000 J would deliver less than 400 J of work.`, ["A","B","C","F","H"]],
  ["stat", "multi", `Two identical positive point charges +Q are fixed a distance d apart in vacuum. The point P is the midpoint of the line joining them. Which of the following statements are correct? (One or several answers.)
A) The electric field at P is zero.
B) The electric potential at P is zero.
C) A small positive test charge placed at P experiences no net force.
D) The equilibrium of a positive test charge at P is stable for small displacements along the line joining the charges.
E) The equilibrium of a positive test charge at P is stable for small displacements perpendicular to the line joining the charges.
F) The electric potential energy of the two fixed charges is positive.
G) The work needed to bring a charge q slowly from infinity to P is zero.
H) The work needed to bring a charge q slowly from infinity to P is 4kQq/d.`, ["A","C","D","F","H"]],
  ["stat", "multi", `A uniform solid cylinder rolls without slipping down an incline of angle θ, starting from rest. Which of the following statements are correct? (One or several answers.)
A) The static friction force does no work on the cylinder.
B) The mechanical energy of the cylinder is conserved.
C) The acceleration of the centre of mass is g sin θ.
D) The acceleration of the centre of mass is (2/3) g sin θ.
E) A hollow thin-walled cylinder of the same mass and radius would reach the bottom later.
F) At the bottom, the rotational kinetic energy equals the translational kinetic energy.
G) At the bottom, one third of the total kinetic energy is rotational.
H) The speed at the bottom depends on the mass of the cylinder.`, ["A","B","D","E","G"]],
  ["stat", "multi", `A block of mass m on a horizontal frictionless surface is attached to a spring with spring constant k. The block oscillates with amplitude A about the equilibrium position x = 0. Which of the following statements are correct? (One or several answers.)
A) The period of the oscillation is 2π√(m/k).
B) Doubling the amplitude doubles the period.
C) The maximum speed of the block is A√(k/m).
D) The speed is maximal when the block passes x = 0.
E) The magnitude of the acceleration is maximal at x = 0.
F) The total mechanical energy is kA²/2.
G) If the mass is increased by a factor four, the frequency is halved.
H) At x = A/2 the kinetic energy is half of the total energy.`, ["A","C","D","F","G"]],
  ["sym", "single", `A block of mass m rests on a frictionless incline with angle θ to the horizontal. It is connected by a light string over a frictionless pulley at the top of the incline to a hanging block of mass M. The hanging block moves downward and the block on the incline moves up. What is the magnitude of the acceleration of the blocks?
A) a = g (M − m sin θ)/(M + m)
B) a = g (M − m cos θ)/(M + m)
C) a = g (M + m sin θ)/(M + m)
D) a = g (M − m)/(M + m)
E) a = g M/(M + m)
F) a = g (M − m sin θ)/M`, ["A"]],
  ["sym", "single", `A block is launched with speed v up a rough incline of angle θ to the horizontal. The coefficient of kinetic friction is μ. How far along the incline does the block slide before it stops momentarily?
A) d = v²/(2g sin θ)
B) d = v²/(2g (sin θ + μ cos θ))
C) d = v²/(2g (sin θ − μ cos θ))
D) d = v²/(2g (cos θ + μ sin θ))
E) d = v²/(g (sin θ + μ cos θ))
F) d = v²/(2g μ cos θ)`, ["B"]],
  ["sym", "single", `A block of mass m is attached to two springs connected in series, one with spring constant k and the other with spring constant 3k. The block oscillates on a frictionless horizontal surface. What is the period of the oscillation?
A) T = 2π √(m/(4k))
B) T = 2π √(m/(3k))
C) T = 2π √(3m/(4k))
D) T = 2π √(4m/(3k))
E) T = 2π √(m/k)
F) T = 2π √(4m/k)`, ["D"]],
  ["sym", "single", `A parallel-plate capacitor with plate area A and plate separation d is charged to a voltage V and then disconnected from the battery. The plates are slowly pulled apart until the separation is 2d. How much work is done in pulling the plates apart? (The permittivity of vacuum is ε₀.)
A) W = ε₀ A V²/(4d)
B) W = ε₀ A V²/(2d)
C) W = ε₀ A V²/d
D) W = 2 ε₀ A V²/d
E) W = ε₀ A V²/(8d)
F) W = 0`, ["B"]],
  ["sym", "single", `A ball is thrown horizontally with speed v from a cliff of height h above level ground. Air resistance is negligible. At what angle θ below the horizontal does the ball hit the ground?
A) θ = arctan(v/√(2gh))
B) θ = arctan(√(2gh)/v)
C) θ = arctan(√(gh)/v)
D) θ = arctan(2gh/v²)
E) θ = arcsin(√(2gh)/v)
F) θ = arctan(gh/v²)`, ["B"]],
  ["sym", "single", `A projectile is launched vertically from the surface of a planet of mass M and radius R. Neglecting air resistance and rotation of the planet, what launch speed is needed for the projectile to reach a maximum height R above the surface? (G is the gravitational constant.)
A) v = √(GM/(2R))
B) v = √(GM/R)
C) v = √(2GM/R)
D) v = √(3GM/(2R))
E) v = √(GM/(4R))
F) v = √(4GM/R)`, ["B"]],
  ["sym", "single", `A conducting rod of length L and resistance negligible slides with constant speed v along two parallel horizontal rails connected at one end by a resistor R. The rails are in a uniform magnetic field B perpendicular to the plane of the rails, and friction is negligible. What external force is needed to keep the rod moving at constant speed?
A) F = B L v/R
B) F = B² L² v/R
C) F = B² L v/R
D) F = B² L² v²/R
E) F = B² L² v/(2R)
F) F = B L² v/R`, ["B"]],
];

// Twenty-first set: everyday contexts with awkward units (degC, mAh, L/min, bar). Keys checked by hand.
const O21 = [
  ["num", "single", `An e-scooter with its rider has a total mass of 95 kg and drives at 25 km/h on a flat road. The rider brakes with a constant force and the scooter stops after 4.0 m. The battery is rated 36 V. What is the magnitude of the braking force?
A) F = 286 N
B) F = 573 N
C) F = 1.15 kN
D) F = 2.29 kN
E) F = 7.42 kN`, ["B"]],
  ["num", "single", `An elevator cabin of mass 850 kg carries four persons with a total mass of 200 kg. It accelerates upwards at 1.2 m/s^2 until it reaches its top speed of 2.5 m/s. What is the tension in the cable during the acceleration?
A) T = 1.26 kN
B) T = 9.05 kN
C) T = 10.3 kN
D) T = 11.6 kN
E) T = 23.1 kN`, ["D"]],
  ["num", "single", `An electric kettle has a power of 2.2 kW and an efficiency of 85 %. It contains 1.7 L of water at 15 degC (c = 4186 J/(kg K), density 1.0 kg/L). How long does it take until the water reaches 100 degC?
A) t = 3.90 min
B) t = 4.58 min
C) t = 5.39 min
D) t = 6.34 min`, ["C"]],
  ["num", "single", `A phone battery is marked 4500 mAh at a nominal voltage of 3.85 V. It is charged from 20 % to 100 % with a charger delivering 20 W, of which 90 % ends up in the battery. How long does the charging take?
A) t = 37.4 min
B) t = 41.6 min
C) t = 46.2 min
D) t = 52.0 min
E) t = 57.8 min`, ["C"]],
  ["num", "single", `A wind turbine has blades of length 40 m. The wind speed is 12 m/s, the air density is 1.2 kg/m^3 and the turbine converts 40 % of the kinetic energy flow of the wind that passes through the rotor area into electric power. What is the electric power?
A) P = 0.174 MW
B) P = 0.521 MW
C) P = 2.08 MW
D) P = 4.17 MW
E) P = 5.21 MW`, ["C"]],
  ["num", "single", `A bike tyre has an inner volume of 2.4 L and is at gauge pressure 2.0 bar (atmospheric pressure 1.0 bar, temperature 20 degC). With each stroke the pump pushes 100 cm^3 of air from the atmosphere into the tyre. The temperature stays constant and the tyre volume does not change. How many strokes are needed to reach a gauge pressure of 4.0 bar?
A) N = 24
B) N = 48
C) N = 72
D) N = 96
E) N = 120`, ["B"]],
  ["num", "single", `A diving tank has a volume of 12 L and is filled to 200 bar. A diver at 20 m depth in fresh water (density 1000 kg/m^3, surface pressure 1.00 bar, constant temperature) breathes 20 L/min measured at the pressure at that depth. The diver must keep a reserve of 50 bar in the tank. For how long can the diver stay at 20 m depth before the reserve is reached?
A) t = 30.4 min
B) t = 40.5 min
C) t = 45.8 min
D) t = 90.0 min
E) t = 120 min`, ["A"]],
  ["num", "single", `A satellite moves on a circular orbit 600 km above the surface of the Earth. Earth radius 6371 km, mass of the Earth 5.97e24 kg, G = 6.674e-11 N m^2/kg^2. What is the orbital period?
A) T = 68.3 min
B) T = 84.4 min
C) T = 96.6 min
D) T = 137 min
E) T = 193 min`, ["C"]],
  ["num", "single", `A heat pump heat a house to 22 degC while the outside temperature is -3 degC. The heat pump reach 55 % of the COP of an ideal Carnot machine working between the same temperatures. The house need a heating power of 8.0 kW. What electric power must the heat pump use?
A) P = 0.68 kW
B) P = 1.23 kW
C) P = 1.36 kW
D) P = 4.40 kW
E) P = 6.77 kW`, ["B"]],
  ["num", "single", `A person of mass 70 kg jumps from a height of 150 cm above the unloaded surface of a trampoline. At the lowest point the surface is pressed 60 cm down. Treat the trampoline as one ideal spring and neglect energy losses. What is the spring constant?
A) k = 4.01 kN/m
B) k = 5.73 kN/m
C) k = 8.02 kN/m
D) k = 16.0 kN/m`, ["C"]],
  ["num", "single", `A car of mass 1200 kg drives with 54 km/h over the top of a hill. The top of the road follows a circle with radius 40 m. The car is 4.2 m long. What is the normal force from the road on the car at the top?
A) N = 5.03 kN
B) N = 6.75 kN
C) N = 11.8 kN
D) N = 18.5 kN`, ["A"]],
  ["num", "single", `An MRI coil is a long solenoid with 1200 turns evenly distributed over a length of 50 cm. What current is needed to make a magnetic field of 45 mT inside it? (mu0 = 4 pi * 10^-7 T m/A)
A) I = 1.49 A
B) I = 7.46 A
C) I = 14.9 A
D) I = 29.8 A
E) I = 14.9 kA`, ["C"]],
  ["num", "single", `A smoothing capacitor of 470 μF in a USB charger is charged to 5.0 V and then discharges through a 100 Ω resistor. The charger is rated for 2 A. How long does it take until the voltage across the capacitor has fallen to 1.0 V?
A) t = 47.0 ms
B) t = 65.2 ms
C) t = 75.7 ms
D) t = 94.0 ms
E) t = 235 ms`, ["C"]],
  ["num", "single", `A drone flies horizontally at 36 km/h at a constant height of 80 m above flat ground. It releases a package of mass 2.0 kg. Neglect air resistance. How far horizontally does the package travel from the release point to the ground?
A) x = 28.5 m
B) x = 40.4 m
C) x = 145 m
D) x = 163 m`, ["B"]],
  ["num", "single", `A puck of mass 160 g slides on ice with 12 m/s and hit a second puck of mass 240 g which is at rest. After the collision the two pucks are stuck together. How much kinetic energy is transformed to other forms of energy in the collision?
A) 3.46 J
B) 4.61 J
C) 6.91 J
D) 11.5 J`, ["C"]],
  ["num", "single", `A block of wood with density 0.65 g/cm^3 and volume 12 000 cm^3 floats in fresh water (1.00 g/cm^3). What is the smallest mass that must be put on top of the block so that it is just completely under the water surface?
A) m = 2.10 kg
B) m = 4.20 kg
C) m = 7.80 kg
D) m = 8.40 kg
E) m = 12.0 kg`, ["B"]],
  ["num", "single", `An aluminium block of mass 250 g at 180 degC is put into 0.80 L of water at 20 degC in an insulated container with negligible heat capacity. Specific heats: aluminium 900 J/(kg K), water 4186 J/(kg K). What is the final temperature?
A) 11.3 degC
B) 30.1 degC
C) 100 degC
D) 115 degC
E) 180 degC`, ["B"]],
  ["num", "single", `A heat engine absorbs 2.4 MJ of heat per cycle from a hot reservoir at 520 degC and gives off waste heat to a cold reservoir at 35 degC. Its efficiency is 60 % of the Carnot efficiency for these two temperatures. What is the total entropy produced in the two reservoirs per cycle?
A) 0 kJ/K
B) 1.91 kJ/K
C) 3.03 kJ/K
D) 4.93 kJ/K
E) 7.96 kJ/K`, ["B"]],
  ["num", "single", `Two small charged spheres, +5.0 nC and -5.0 nC, are fixed with a distance of 6.0 cm between their centres. What is the magnitude of the electric field exactly halfway between them? (k = 8.99e9 N m^2/C^2)
A) E = 0
B) E = 12.5 kV/m
C) E = 25.0 kV/m
D) E = 49.9 kV/m
E) E = 99.9 kV/m`, ["E"]],
  ["num", "single", `The density of a metal cylinder is found from m = (125.0 ± 0.5) g, diameter d = (20.0 ± 0.2) mm and length L = (50.0 ± 0.5) mm, using rho = m/(pi d^2 L/4). The measurements are independent. What is the standard uncertainty of rho?
A) 32 kg/m^3
B) 119 kg/m^3
C) 181 kg/m^3
D) 271 kg/m^3`, ["C"]],
  ["stat", "multi", `A bike pump has thermally insulated walls and is closed at the outlet. Its piston compresses the air inside reversibly. Treat the air as an ideal gas. Which statements are correct?
A) The work done on the gas is positive.
B) The internal energy of the gas increases.
C) The temperature of the gas stays constant, since no heat is added.
D) The entropy of the gas increases.
E) The heat transferred to the gas is zero.`, ["A","B","E"]],
  ["stat", "single", `A USB charging cable has two parallel conductors that carry the same current in opposite directions. Which statement is correct?
A) The conductors attract each other with a force per length that decreases with the distance.
B) The conductors repel each other with a force per length that decreases with the distance.
C) The conductors repel each other with a force per length that increases with the distance.
D) There is no force between them, because the net current is zero.
E) The conductors attract each other with a force per length that increases with the distance.`, ["B"]],
  ["stat", "multi", `The generator of a wind turbine is a flat coil with N turns and area A that rotates with angular frequency ω in a uniform magnetic field B. Which statements are correct?
A) The peak value of the induced emf is N B A ω.
B) If the rotation speed is doubled, the peak emf is doubled.
C) The emf has its maximum value when the magnetic flux through the coil is at its maximum.
D) The frequency of the emf equals the rotation frequency of the coil.
E) The peak emf does not depend on the number of turns.`, ["A","B","D"]],
  ["stat", "single", `A heat pump heats a building by taking heat from the cold outside air. Which statement is correct?
A) It can work with no work input if the temperature difference is small.
B) The heat delivered to the building equals the electric work plus the heat taken from the outside.
C) The heat delivered to the building is smaller than the electric work supplied.
D) The coefficient of performance of a real heat pump can be larger than that of a Carnot machine between the same temperatures.
E) The entropy of the outside air increases when heat is taken from it.`, ["B"]],
  ["stat", "multi", `A solid sphere and a thin-walled hollow sphere have the same mass and radius. Both are released from rest at the same height on an incline and roll without slipping to the bottom. Which statements are correct?
A) The solid sphere reaches the bottom first.
B) Both spheres have the same speed at the bottom.
C) The static friction force dissipates part of the mechanical energy as heat.
D) At the bottom the solid sphere has the larger translational kinetic energy.
E) At the bottom the hollow sphere has the larger rotational kinetic energy.`, ["A","D","E"]],
];

// Twenty-second set: hold-out, scored after the fixes for the three sets above but before any fix of its own (9 of 25 right, 6 wrong). Keys checked by hand.
const P22 = [
  ["num", "single", `A block of mass 4.0 kg lies on a frictionless incline of angle 30°. It is tied to a light string that runs over a frictionless pulley at the top of the incline, and the other end of the string holds a hanging block of mass 3.0 kg. The system is released from rest. What is the tension in the string? (g = 9.82 m/s²)
A) T = 4.21 N
B) T = 14.7 N
C) T = 19.6 N
D) T = 25.2 N
E) T = 29.5 N
F) T = 33.7 N`, ["D"]],
  ["num", "single", `A bullet of mass 12 g is fired horizontally into a wooden block of mass 2.0 kg hanging from long light strings. The bullet stays in the block and the block swings up to a maximum height of 0.15 m above its starting level. What was the speed of the bullet just before impact? (g = 9.82 m/s²)
A) v = 1.72 m/s
B) v = 17.2 m/s
C) v = 144 m/s
D) v = 288 m/s
E) v = 407 m/s
F) v = 576 m/s`, ["D"]],
  ["num", "single", `A solid sphere rolls without slipping along a horizontal floor with speed 4.0 m/s and then rolls up a smooth ramp, still without slipping. How high above the floor does its centre of mass rise before it stops momentarily? (g = 9.82 m/s²)
A) h = 0.815 m
B) h = 1.14 m
C) h = 1.36 m
D) h = 1.63 m
E) h = 2.28 m`, ["B"]],
  ["num", "single", `Two moles of a monatomic ideal gas start at 300 K. The gas is first expanded at constant pressure until its volume has doubled, and then cooled at constant volume until it is back at 300 K. What is the net heat absorbed by the gas during the two processes? (R = 8.314 J/(mol K))
A) Q = -4.99 kJ
B) Q = 2.49 kJ
C) Q = 4.99 kJ
D) Q = 7.48 kJ
E) Q = 12.5 kJ
F) Q = 19.9 kJ`, ["C"]],
  ["num", "single", `A 6.0 μF capacitor C1 is connected in series with a parallel combination of a 3.0 μF capacitor C2 and a 6.0 μF capacitor C3. The whole arrangement is charged by a 12 V battery. What is the charge on C2?
A) Q = 7.2 μC
B) Q = 14.4 μC
C) Q = 28.8 μC
D) Q = 36 μC
E) Q = 43.2 μC
F) Q = 72 μC`, ["B"]],
  ["num", "single", `A square wire loop with side 0.20 m and resistance 0.50 Ω is pulled with constant speed 3.0 m/s out of a region of uniform magnetic field of 0.80 T perpendicular to the loop, while one side is still inside the field. What force is needed to keep the speed constant?
A) F = 0.0768 N
B) F = 0.154 N
C) F = 0.307 N
D) F = 0.480 N
E) F = 0.960 N`, ["B"]],
  ["num", "single", `A satellite of mass 500 kg moves in a circular orbit of radius 7.0·10^6 m around the Earth. Its engines are used to bring it to a circular orbit of radius 1.4·10^7 m. How much does its total mechanical energy increase? (G·M_Earth = 3.984·10^14 m³/s²)
A) ΔE = -7.11 GJ
B) ΔE = 3.56 GJ
C) ΔE = 7.11 GJ
D) ΔE = 14.2 GJ
E) ΔE = 28.5 GJ`, ["C"]],
  ["num", "single", `The density of a solid cylinder is found from its mass m = (125.0 ± 0.5) g, its diameter d = (2.00 ± 0.02) cm and its height h = (10.0 ± 0.1) cm. The uncertainties are independent. What is the density with its uncertainty?
A) ρ = (3.98 ± 0.06) g/cm³
B) ρ = (3.98 ± 0.09) g/cm³
C) ρ = (3.98 ± 0.14) g/cm³
D) ρ = (3.98 ± 0.20) g/cm³`, ["B"]],
  ["num", "single", `A ball is thrown horizontally with speed 15 m/s from the edge of a cliff 40 m above level ground. What is the speed of the ball when it hits the ground? (g = 9.82 m/s², no air resistance)
A) v = 15.0 m/s
B) v = 28.0 m/s
C) v = 31.8 m/s
D) v = 43.0 m/s
E) v = 56.1 m/s`, ["C"]],
  ["num", "single", `A block of wood of volume 0.020 m³ and density 650 kg/m³ floats in water (density 1000 kg/m³). A piece of lead (density 11300 kg/m³) is hung from the bottom of the block by a thin wire so that the block is just fully submerged and the lead is also under water. What is the mass of the lead?
A) m = 3.50 kg
B) m = 7.00 kg
C) m = 7.68 kg
D) m = 13.0 kg
E) m = 20.0 kg`, ["C"]],
  ["num", "single", `50 g of ice at 0 °C is dropped into 250 g of water at 30 °C in a well insulated container of negligible heat capacity. What is the final temperature? (water: c = 4186 J/(kg K); latent heat of fusion 334 kJ/kg)
A) T = 5.85 °C
B) T = 11.7 °C
C) T = 14.0 °C
D) T = 25.0 °C`, ["B"]],
  ["num", "single", `A solid disk of mass 2.0 kg and radius 0.15 m can rotate freely about its fixed horizontal axis. A light string wound around its rim carries a hanging mass of 0.80 kg. What is the angular acceleration of the disk when the mass is released? (g = 9.82 m/s²)
A) α = 4.36 rad/s²
B) α = 18.7 rad/s²
C) α = 29.1 rad/s²
D) α = 65.5 rad/s²`, ["C"]],
  ["num", "single", `A block of mass 0.50 kg on a frictionless horizontal surface is attached to a spring with spring constant 200 N/m and oscillates with amplitude 0.080 m. What is the speed of the block when its displacement from equilibrium is 0.050 m?
A) v = 0.600 m/s
B) v = 1.00 m/s
C) v = 1.25 m/s
D) v = 1.60 m/s
E) v = 2.50 m/s`, ["C"]],
  ["num", "single", `A point charge of +3.0 nC is placed at x = 0 and a point charge of -5.0 nC at x = 0.40 m. What is the electric potential at the point x = 0.20 m, taking the potential to be zero infinitely far away? (k = 8.99·10^9 N m²/C²)
A) V = -360 V
B) V = -89.9 V
C) V = -44.9 V
D) V = 89.9 V
E) V = 360 V`, ["B"]],
  ["num", "single", `A battery with emf 12 V and internal resistance 0.50 Ω is connected to a 4.0 Ω resistor in series with a parallel pair consisting of a 6.0 Ω and a 3.0 Ω resistor. How much power is dissipated in the 3.0 Ω resistor?
A) P = 2.27 W
B) P = 4.54 W
C) P = 5.33 W
D) P = 13.6 W`, ["B"]],
  ["sym", "single", `A block starts from rest at the top of a rough incline with angle θ to the horizontal and slides a distance d down the incline. The coefficient of kinetic friction is μ. Which expression gives the speed of the block after the distance d?
A) v = √(2gd(sinθ + μcosθ))
B) v = √(2gd(sinθ − μcosθ))
C) v = √(2gd(cosθ − μsinθ))
D) v = √(2gdμcosθ)
E) v = √(gd(sinθ − μcosθ))
F) v = 2gd(sinθ − μcosθ)`, ["B"]],
  ["sym", "single", `A stone of mass m is thrown from a platform of height H above level ground with initial speed v0 at an angle θ above the horizontal. Neglect air resistance. Which expression gives the speed of the stone when it hits the ground?
A) v = √(v0² + 2gH)
B) v = √(v0²cos²θ + 2gH)
C) v = v0 + √(2gH)
D) v = √(v0²sin²θ + 2gH)
E) v = √(v0² − 2gH)
F) v = √(2gH)`, ["A"]],
  ["sym", "single", `n moles of an ideal gas expand reversibly and isothermally at temperature T from volume V to volume 3V. Which expression gives the entropy change of the gas?
A) ΔS = nR ln 3
B) ΔS = nRT ln 3
C) ΔS = 3nR
D) ΔS = nC_V ln 3
E) ΔS = 0
F) ΔS = −nR ln 3`, ["A"]],
  ["sym", "single", `A particle with charge q and mass m starts from rest and is accelerated through a potential difference V. It then enters a region with a uniform magnetic field B perpendicular to its velocity. Which expression gives the radius of its circular path?
A) r = (1/B)√(2mV/q)
B) r = (1/B)√(mV/q)
C) r = 2mV/(qB)
D) r = (1/B)√(2qV/m)
E) r = mV/(qB²)
F) r = (1/B)√(2mV/q)·2`, ["A"]],
  ["stat", "multi", `A satellite moves in a circular orbit around the Earth. Its orbit is changed to a circular orbit of larger radius. Which statements are correct?
A) The orbital speed decreases.
B) The orbital period increases.
C) The total mechanical energy increases.
D) The kinetic energy increases.
E) The magnitude of the angular momentum decreases.`, ["A","B","C"]],
  ["stat", "multi", `An ideal gas is compressed quickly in a well insulated cylinder, so that no heat is exchanged with the surroundings. Which statements are correct?
A) The heat added to the gas is zero.
B) The internal energy of the gas increases.
C) The temperature of the gas stays constant.
D) The entropy of the gas decreases.
E) Work is done on the gas.`, ["A","B","E"]],
  ["stat", "multi", `A conducting ring lies in a uniform magnetic field pointing out of the page, perpendicular to the plane of the ring. The ring is pulled at constant speed out of the field region. Which statements are correct while the ring is leaving the field?
A) The induced current is clockwise, seen from above the page.
B) The induced current is counterclockwise, seen from above the page.
C) No current is induced because the field is uniform.
D) An external force is needed to keep the speed constant.
E) The induced emf does not depend on the speed of the ring.`, ["B","D"]],
  ["stat", "single", `A quantity z is calculated as z = x/y from two independent measurements x ± Δx and y ± Δy. Which statement is correct?
A) Δz/z = Δx/x − Δy/y
B) Δz/z = √((Δx/x)² + (Δy/y)²)
C) Δz = Δx/Δy
D) Δz = Δx + Δy
E) Δz/z = Δx/x · Δy/y`, ["B"]],
  ["stat", "multi", `A solid object floats at rest in a liquid with part of it above the surface. Which statements are correct?
A) The buoyant force equals the weight of the object.
B) The fraction of the volume that is submerged equals the density of the object divided by the density of the liquid.
C) The density of the object is larger than the density of the liquid.
D) If the object is moved to a liquid with lower density, it floats lower in the liquid.
E) The buoyant force is larger than the weight of the object.`, ["A","B","D"]],
  ["stat", "multi", `Which statements about heat engines and entropy are correct?
A) A heat engine working between reservoirs at 300 K and 600 K can have an efficiency of 60 %.
B) The total entropy of an isolated system cannot decrease.
C) A refrigerator can move heat from a cold to a hot reservoir without any work input.
D) No engine working between two given reservoirs can be more efficient than a Carnot engine working between the same reservoirs.
E) The entropy of any system can never decrease.`, ["B","D"]],
];

// Twenty-third set: mechanics: 9 of 25 right, 3 wrong before the fixes. Keys checked by hand.
const Q23 = [
  ["num", "single", `A stone is thrown horizontally at 12.0 m/s from the edge of a cliff that is 45.0 m above level ground. Neglect air resistance. How far from the foot of the cliff does the stone land?
A) x = 18.2 m
B) x = 25.7 m
C) x = 36.3 m
D) x = 54.4 m
E) x = 72.6 m`, ["C"]],
  ["num", "single", `A 4.00 kg block is released from rest on a rough incline of angle 30.0° to the horizontal. The coefficient of kinetic friction is 0.200. What is the speed of the block after it has slid 3.00 m along the incline?
A) v = 3.10 m/s
B) v = 4.39 m/s
C) v = 5.43 m/s
D) v = 6.72 m/s`, ["B"]],
  ["num", "single", `Two blocks of mass 3.00 kg and 5.00 kg hang from the ends of a light string that passes over a frictionless pulley of negligible mass. The blocks are released from rest. What is the tension in the string while they move?
A) T = 29.5 N
B) T = 36.8 N
C) T = 39.3 N
D) T = 49.1 N
E) T = 73.7 N`, ["B"]],
  ["num", "single", `A 2.00 kg cart moving at 6.00 m/s to the right collides head-on with a 3.00 kg cart moving at 2.00 m/s to the left. The carts stick together. How much kinetic energy is lost in the collision?
A) ΔE = 3.60 J
B) ΔE = 6.00 J
C) ΔE = 32.4 J
D) ΔE = 38.4 J
E) ΔE = 42.0 J`, ["D"]],
  ["num", "single", `A 0.500 kg mass on a horizontal frictionless surface is attached to a spring with spring constant 200 N/m. It oscillates with amplitude 0.0800 m. What is the speed of the mass when it is 0.0400 m from the equilibrium position?
A) v = 0.800 m/s
B) v = 1.20 m/s
C) v = 1.39 m/s
D) v = 1.60 m/s`, ["C"]],
  ["num", "single", `A pendulum clock has a pendulum (a small heavy bob on a light rod) with a period of 3.00 s. What is the length of the pendulum?
A) L = 0.560 m
B) L = 1.12 m
C) L = 2.24 m
D) L = 4.48 m
E) L = 8.95 m`, ["C"]],
  ["num", "single", `A solid sphere starts from rest and rolls without slipping down a ramp. Its centre of mass drops a vertical height of 1.50 m. What is the speed of the centre of mass at the bottom?
A) v = 4.20 m/s
B) v = 4.59 m/s
C) v = 5.43 m/s
D) v = 7.68 m/s`, ["B"]],
  ["num", "single", `A 1200 kg car accelerates uniformly from rest to 25.0 m/s in 8.00 s on a level road. A constant resistive force of 400 N acts on the car during the acceleration. What average power must the engine deliver to the wheels?
A) P = 41.9 kW
B) P = 46.9 kW
C) P = 51.9 kW
D) P = 93.8 kW
E) P = 104 kW`, ["C"]],
  ["num", "single", `A car travels around a flat circular curve of radius 80.0 m. The coefficient of static friction between the tyres and the road is 0.600. What is the highest speed at which the car can take the curve without skidding?
A) v = 21.7 km/h
B) v = 39.1 km/h
C) v = 78.2 km/h
D) v = 110 km/h`, ["C"]],
  ["num", "single", `A skater spins with her arms pulled in, with moment of inertia 3.20 kg·m², at 2.00 revolutions per second. She then extends her arms so that her moment of inertia becomes 5.10 kg·m². What is her angular speed afterwards?
A) ω = 1.25 rad/s
B) ω = 7.88 rad/s
C) ω = 12.6 rad/s
D) ω = 20.0 rad/s`, ["B"]],
  ["num", "single", `A uniform solid disk flywheel of mass 8.00 kg and radius 0.250 m rotates at 300 rpm. A constant braking torque brings it to rest in 5.00 s. What is the magnitude of the braking torque?
A) τ = 0.393 N·m
B) τ = 1.57 N·m
C) τ = 3.14 N·m
D) τ = 6.28 N·m`, ["B"]],
  ["num", "single", `A 2.00 kg block is initially at rest on a horizontal floor. It is pushed by a constant horizontal force of 20.0 N over a distance of 5.00 m. The coefficient of kinetic friction between block and floor is 0.300. What is the speed of the block after the 5.00 m?
A) v = 5.43 m/s
B) v = 8.40 m/s
C) v = 10.0 m/s
D) v = 11.4 m/s`, ["B"]],
  ["num", "single", `A boat can move at 4.00 m/s relative to the water. It heads straight across a river, perpendicular to the banks, which are 120 m apart. The river flows at 1.50 m/s. What distance does the boat actually travel across the water surface relative to the ground, from start to arrival on the other bank?
A) s = 45.0 m
B) s = 120 m
C) s = 128 m
D) s = 165 m
E) s = 320 m`, ["C"]],
  ["num", "single", `A 0.400 kg ball on a light string of length 0.800 m is swung in a vertical circle. At the top of the circle its speed is 3.00 m/s. What is the tension in the string when the ball passes the lowest point?
A) T = 4.50 N
B) T = 16.3 N
C) T = 20.2 N
D) T = 24.1 N`, ["D"]],
  ["num", "single", `A baseball of mass 0.160 kg approaches a bat horizontally at 25.0 m/s. After a 2.00 ms contact with the bat it leaves in the opposite direction at 30.0 m/s. What is the magnitude of the average force of the bat on the ball?
A) F = 0.400 kN
B) F = 2.00 kN
C) F = 2.40 kN
D) F = 4.40 kN`, ["D"]],
  ["sym", "single", `A block of mass m is launched up a rough incline of angle θ with initial speed v0. The coefficient of kinetic friction is μ. Which expression gives the distance d the block travels up the incline before it stops momentarily?
A) d = v0²/(2g(sinθ − μ cosθ))
B) d = v0²/(2g(sinθ + μ cosθ))
C) d = v0²/(2g(cosθ + μ sinθ))
D) d = v0²/(g(sinθ + μ cosθ))
E) d = v0²/(2μ g cosθ)`, ["B"]],
  ["sym", "single", `A block of mass m1 lies on a horizontal table with coefficient of kinetic friction μ. It is connected by a light string over a frictionless pulley to a hanging block of mass m2. The system accelerates with m2 moving down. Which expression gives the tension T in the string?
A) T = m2 g
B) T = m1 m2 g (1 + μ)/(m1 + m2)
C) T = m1 m2 g (1 − μ)/(m1 + m2)
D) T = (m2 − μ m1) g
E) T = μ m1 g`, ["B"]],
  ["sym", "single", `A uniform solid cylinder of mass m rolls without slipping down an incline of angle θ. Which expression gives the magnitude of the friction force from the incline on the cylinder?
A) f = m g sinθ
B) f = (1/2) m g sinθ
C) f = (1/3) m g sinθ
D) f = (2/3) m g sinθ
E) f = μk m g cosθ
F) f = (1/3) m g cosθ`, ["C"]],
  ["sym", "single", `A mass m hangs on two light springs connected in series (one after the other), with spring constants k1 and k2. The mass oscillates vertically. Which expression gives the period T of the oscillation?
A) T = 2π sqrt(m/(k1 + k2))
B) T = 2π sqrt(m(k1 + k2)/(k1 k2))
C) T = 2π sqrt(m k1 k2/(k1 + k2))
D) T = 2π sqrt((k1 + k2)/m)
E) T = π sqrt(m(k1 + k2)/(k1 k2))`, ["B"]],
  ["sym", "single", `A thin uniform rod of mass m and length L is pivoted at one end and swings as a pendulum with small amplitude in a vertical plane. Which expression gives its period T?
A) T = 2π sqrt(L/g)
B) T = 2π sqrt(L/(2g))
C) T = 2π sqrt(2L/(3g))
D) T = 2π sqrt(3L/(2g))
E) T = 2π sqrt(L/(3g))
F) T = 2π sqrt(L/(12g))`, ["C"]],
  ["stat", "multi", `Two bodies collide in an isolated system (no external forces). Which statements are correct? (One or several answers.)
A) The total momentum of the two bodies is the same before and after the collision.
B) In a perfectly inelastic collision the total kinetic energy is conserved.
C) In a one-dimensional elastic collision the relative speed of the bodies is the same before and after the collision.
D) In an inelastic collision momentum is not conserved because kinetic energy is lost.
E) In a perfectly inelastic collision the bodies have the same velocity after the collision.`, ["A","C","E"]],
  ["stat", "multi", `A body moves in a circle at constant speed. Which statements are correct? (One or several answers.)
A) The acceleration of the body points toward the centre of the circle.
B) The net force on the body does no work.
C) The velocity of the body is constant because its speed is constant.
D) In an inertial frame an outward centrifugal force balances the force towards the centre.
E) If the speed is doubled on the same circle, the required net force becomes four times larger.`, ["A","B","E"]],
  ["stat", "multi", `A block of mass m is in contact with a rough surface. Which statements are correct? (One or several answers.)
A) The static friction force on a block at rest on an incline always equals μs m g cosθ.
B) In the usual model the kinetic friction force does not depend on the contact area.
C) A block at rest on a horizontal table is pushed horizontally with a force smaller than the maximum static friction; the friction force then equals the applied force.
D) The normal force on a block always equals m g.
E) A block that slides down an incline at constant velocity has zero net force.`, ["B","C","E"]],
  ["stat", "multi", `Which statements about work and energy are correct? (One or several answers.)
A) The work done by gravity on a body between two points depends only on the height difference between the points.
B) The work done by kinetic friction is independent of the path taken between two points.
C) The elastic potential energy of a spring stretched by a distance x equals that of the same spring compressed by x.
D) The net work done on a body equals its change in kinetic energy.
E) A machine that does twice the work in half the time needs half the power.`, ["A","C","D"]],
  ["stat", "multi", `Which statements about rotating bodies are correct? (One or several answers.)
A) The moment of inertia of a body depends on which axis is chosen.
B) If the net external torque on a body is zero, its angular momentum about the axis is constant.
C) Two cylinders of the same mass and radius, one solid and one hollow, roll without slipping down the same incline from rest; they arrive at the same time.
D) For a wheel rolling without slipping on the ground, the point in contact with the ground is momentarily at rest relative to the ground.
E) A force produces the largest torque about a pivot when it is parallel to the lever arm.`, ["A","B","D"]],
];

// Twenty-fourth set: heat, gases and fluids, some in Danish: 8 of 25 right, 3 wrong before the fixes. Keys checked by hand.
const R24 = [
  ["num", "single", `A diver descends to a depth of 18.0 m in sea water (density 1025 kg/m³). The atmospheric pressure at the surface is 101.3 kPa. What is the absolute pressure at the diver's depth?
A) p = 101 kPa
B) p = 181 kPa
C) p = 202 kPa
D) p = 282 kPa
E) p = 363 kPa`, ["D"]],
  ["num", "single", `A cube of wood with side 0.20 m and density 650 kg/m³ floats in fresh water (1000 kg/m³). A small mass is placed on top of the cube so that the cube becomes just completely submerged, with its top face level with the water surface. How large is the mass?
A) m = 1.40 kg
B) m = 2.80 kg
C) m = 5.20 kg
D) m = 5.60 kg
E) m = 8.00 kg`, ["B"]],
  ["num", "single", `Water (density 1000 kg/m³) flows horizontally through a pipe whose diameter narrows from 8.0 cm to 4.0 cm. The flow speed in the wide part is 1.5 m/s. How large is the pressure difference p1 − p2 between the wide and the narrow part?
A) Δp = 3.4 kPa
B) Δp = 10.1 kPa
C) Δp = 16.9 kPa
D) Δp = 18.0 kPa
E) Δp = 33.8 kPa`, ["C"]],
  ["num", "single", `En stålskinne er 25,0 m lang ved −10 °C. Længdeudvidelseskoefficienten for stål er 12·10⁻⁶ K⁻¹. Hvor meget forlænges skinnen, når temperaturen stiger til 40 °C?
A) ΔL = 7,5 mm
B) ΔL = 12,0 mm
C) ΔL = 15,0 mm
D) ΔL = 30,0 mm`, ["C"]],
  ["num", "single", `An insulated container holds 0.500 kg of water at 40 °C. A piece of ice of mass 0.200 kg and temperature −10 °C is dropped into the water. Specific heat of ice: 2.10 kJ/(kg·K), of water: 4.18 kJ/(kg·K), latent heat of fusion of ice: 334 kJ/kg. Heat exchange with the container and surroundings is neglected. What is the final temperature?
A) T = 0 °C
B) T = 4.3 °C
C) T = 5.7 °C
D) T = 26 °C`, ["B"]],
  ["num", "single", `A wall of area 12 m² consists of a layer of brick (thickness 0.20 m, thermal conductivity 0.60 W/(m·K)) and a layer of insulation (thickness 0.10 m, thermal conductivity 0.040 W/(m·K)). The inside temperature is 20 °C and the outside temperature is −5 °C. Assuming steady state, what is the heat flow through the wall?
A) P = 53 W
B) P = 106 W
C) P = 120 W
D) P = 900 W
E) P = 1020 W`, ["B"]],
  ["num", "single", `A black sphere (emissivity 1) of radius 0.10 m has surface temperature 600 K and is placed in surroundings at 300 K. The Stefan–Boltzmann constant is σ = 5.67·10⁻⁸ W/(m²·K⁴). What is the net power radiated by the sphere?
A) P = 57.7 W
B) P = 216 W
C) P = 866 W
D) P = 1.73 kW`, ["C"]],
  ["num", "single", `A weather balloon is filled with 2.0 m³ of helium at ground level, where the pressure is 100 kPa and the temperature is 15 °C. At altitude the pressure is 50 kPa and the temperature is −23 °C. Assume the gas is ideal, no gas escapes and 0 °C = 273 K. What is the volume of the balloon at altitude?
A) V = 1.73 m³
B) V = 3.47 m³
C) V = 4.00 m³
D) V = 4.61 m³
E) V = 6.94 m³`, ["B"]],
  ["num", "single", `Kvælstof (N₂, molmasse 28,0 g/mol) i en beholder har temperaturen 27 °C. Gassen opfører sig som en ideal gas, og R = 8,31 J/(mol·K). Hvor stor er molekylernes rod-middelkvadrat-hastighed?
A) v = 298 m/s
B) v = 422 m/s
C) v = 517 m/s
D) v = 731 m/s`, ["C"]],
  ["num", "single", `A cylinder contains 0.50 mol of an ideal gas at the constant temperature 300 K. The gas is compressed slowly from 10 L to 2.0 L. R = 8.31 J/(mol·K). How large is the work done on the gas?
A) W = −2.01 kJ
B) W = 0.87 kJ
C) W = 2.01 kJ
D) W = 6.23 kJ`, ["C"]],
  ["num", "single", `A diatomic ideal gas (ratio of heat capacities Cp/Cv = 1.40) at 300 K is compressed adiabatically and reversibly from 4.0 L to 0.50 L. What is the final temperature?
A) T = 300 K
B) T = 689 K
C) T = 1200 K
D) T = 1324 K
E) T = 2400 K`, ["B"]],
  ["num", "single", `A heat engine receives 800 J of heat from a hot reservoir at 500 K and rejects heat to a cold reservoir at 300 K. Its efficiency is 60 % of the efficiency of a Carnot engine working between the same temperatures. How large is the work done by the engine per cycle?
A) W = 77 J
B) W = 192 J
C) W = 320 J
D) W = 480 J
E) W = 608 J`, ["B"]],
  ["num", "single", `Et køleskab har en effektfaktor (COP) på 2,5. Der lækker konstant 60 W varme ind i køleskabets indre, og kompressoren holder temperaturen konstant. Hvor meget varme afgiver køleskabet til køkkenet i løbet af et døgn (24 timer)?
A) Q = 2,07 MJ
B) Q = 5,18 MJ
C) Q = 7,26 MJ
D) Q = 13,0 MJ`, ["C"]],
  ["num", "single", `2,00 kg vand opvarmes reversibelt fra 20 °C til 80 °C. Vands specifikke varmekapacitet er 4,18 kJ/(kg·K). Brug 0 °C = 273 K. Hvor stor er vandets entropiændring?
A) ΔS = 1,42 kJ/K
B) ΔS = 1,56 kJ/K
C) ΔS = 1,71 kJ/K
D) ΔS = 11,6 kJ/K`, ["B"]],
  ["num", "single", `A large open tank stands on the ground and contains water to a depth of 3.0 m. A small hole is made in the side wall 1.2 m above the ground, and the water leaves horizontally. Neglect viscosity. At what horizontal distance from the wall does the jet hit the ground?
A) x = 1.47 m
B) x = 2.94 m
C) x = 3.80 m
D) x = 5.88 m`, ["B"]],
  ["sym", "multi", `n mol of an ideal gas at temperature T expands isothermally and reversibly from volume V1 and pressure p1 to volume V2. R is the gas constant and Cv the molar heat capacity at constant volume. Which expressions give the heat Q absorbed by the gas? (One or several answers.)
A) Q = nRT (V2 − V1)
B) Q = nRT ln(V2/V1)
C) Q = n Cv T ln(V2/V1)
D) Q = p1 V1 ln(V2/V1)
E) Q = p1 (V2 − V1)
F) Q = nRT ln(V1/V2)`, ["B","D"]],
  ["sym", "single", `A homogeneous rod of length L and cross-sectional area A has thermal conductivity k. Its ends are held at temperatures T1 and T2 (T1 > T2), and the sides are insulated. Which expression gives the heat Q conducted through the rod in the time t in steady state?
A) Q = k A (T1 − T2) t / L
B) Q = k L (T1 − T2) t / A
C) Q = k A (T1 − T2) L / t
D) Q = A (T1 − T2) t / (k L)
E) Q = k (T1 − T2) t / (A L)`, ["A"]],
  ["sym", "multi", `An ideal gas with ratio of heat capacities γ expands adiabatically and reversibly from volume V1 and pressure p1 to volume V2. Which expressions give the final pressure p2? (One or several answers.)
A) p2 = p1 (V2/V1)^γ
B) p2 = p1 (V1/V2)^γ
C) p2 = p1 (V1/V2)
D) p2 = p1 (V1/V2)^(1/γ)
E) p2 = p1 (V1/V2)^(γ−1)
F) p2 = p1 (V2/V1)^(γ−1)
G) p2 = p1 V1^γ / V2^γ`, ["B","G"]],
  ["sym", "single", `A small object of volume V and density ρo is held completely submerged in a liquid of density ρf by a thin string attached to the bottom of the container, where ρo < ρf. g is the acceleration of gravity. Which expression gives the tension T in the string?
A) T = (ρo − ρf) V g
B) T = (ρf − ρo) V g
C) T = ρf V g
D) T = ρo V g
E) T = (ρf + ρo) V g
F) T = (ρf − ρo) g / V`, ["B"]],
  ["stat", "multi", `An ideal monatomic gas is in thermal equilibrium at the absolute temperature T. k is Boltzmann's constant. Which of the following statements are correct? (One or several answers.)
A) The average translational kinetic energy per molecule is (3/2)kT.
B) At a given temperature the average translational kinetic energy per molecule is the same for all kinds of gas.
C) The rms speed of the molecules doubles when the temperature is doubled.
D) The internal energy of n mol of the gas is (3/2)nRT.
E) At fixed volume and temperature the pressure does not depend on the number of molecules.
F) At a given temperature heavier molecules have a higher rms speed.`, ["A","B","D"]],
  ["stat", "multi", `Which of the following statements about processes in an ideal gas are correct? (One or several answers.)
A) In an isothermal expansion the gas absorbs heat equal to the work it does.
B) In an adiabatic expansion the temperature of the gas decreases.
C) In an isochoric heating the gas does positive work on its surroundings.
D) In an isobaric expansion the heat added equals the change in internal energy.
E) In a complete cycle the change in the gas's internal energy is zero.
F) In an adiabatic process the temperature of the gas is constant.`, ["A","B","E"]],
  ["stat", "multi", `Which of the following statements about heat engines and entropy are correct? (One or several answers.)
A) No heat engine working between two given reservoirs can have a higher efficiency than a Carnot engine working between the same reservoirs.
B) The entropy of an isolated system does not decrease in a spontaneous process.
C) A heat pump can deliver more heat to a house than the electrical energy it uses.
D) The efficiency of a Carnot engine becomes 100 % when the cold reservoir is at 0 °C.
E) The entropy of a system that is not isolated can decrease when it loses heat to its surroundings.
F) In a reversible process the entropy of the universe always increases.`, ["A","B","C","E"]],
  ["stat", "multi", `Which of the following statements about fluids are correct? (One or several answers.)
A) The buoyant force on a floating body equals the weight of the body.
B) The buoyant force on a body equals the weight of the fluid it displaces.
C) The pressure at a given depth in a static liquid depends on the width of the container.
D) When an incompressible fluid flows through a pipe that narrows, its speed increases.
E) In horizontal steady flow of an ideal fluid the pressure is higher where the speed is higher.
F) The absolute pressure at depth h in a liquid of density ρ is ρgh.`, ["A","B","D"]],
  ["stat", "multi", `Hvilke af følgende udsagn om varmetransport er korrekte? (Et eller flere svar.)
A) Varmestrømmen gennem en væg i stationær tilstand er proportional med temperaturforskellen over væggen.
B) Varmestrømmen gennem en plade bliver fordoblet, hvis pladens tykkelse fordobles.
C) Den effekt, et legeme udstråler, er proportional med den fjerde potens af den absolutte temperatur.
D) Hvis den absolutte temperatur af et sort legeme fordobles, bliver den udstrålede effekt 8 gange så stor.
E) Konvektion kan ikke finde sted i vakuum.
F) Varmestråling kan ikke bevæge sig gennem vakuum.`, ["A","C","E"]],
  ["stat", "multi", `Hvilke af følgende udsagn er korrekte? (Et eller flere svar.)
A) Når is smelter ved 0 °C, stiger isens entropi.
B) Under smeltning af is ved 0 °C tilføres der varme, mens temperaturen er konstant.
C) For en ideal gas er den specifikke varmekapacitet ved konstant tryk mindre end ved konstant volumen.
D) For en ideal gas gælder Cp − Cv = R pr. mol.
E) Den indre energi af en ideal gas stiger under en isoterm kompression.
F) Entropien i et isoleret system kan falde i en spontan proces.`, ["A","B","D"]],
];

// Twenty-fifth set: electricity, magnetism and uncertainty: 8 of 25 right, 3 wrong before the fixes. Keys checked by hand.
const S25 = [
  ["num", "single", `Along a straight line, a point charge of +4.0 µC sits at x = 0 and a point charge of -2.0 µC sits at x = 0.30 m. A small test charge of +1.0 µC is placed at x = 0.60 m. What is the magnitude of the net electrostatic force on the test charge?
A) F = 0.0250 N
B) F = 0.0500 N
C) F = 0.100 N
D) F = 0.200 N
E) F = 0.300 N
F) F = 0.400 N`, ["C"]],
  ["num", "single", `Two point charges lie on the x-axis: +9.0 nC at x = 0 and +1.0 nC at x = 0.40 m. At which position between them is the electric field equal to zero?
A) x = 0.100 m
B) x = 0.133 m
C) x = 0.200 m
D) x = 0.267 m
E) x = 0.300 m
F) x = 0.360 m`, ["E"]],
  ["num", "single", `A proton starts from rest and is accelerated through a potential difference of 2.5 kV in vacuum. What speed does it reach? (Proton mass 1.673e-27 kg.)
A) v = 346 km/s
B) v = 489 km/s
C) v = 692 km/s
D) v = 979 km/s
E) v = 1380 km/s
F) v = 21.9 Mm/s`, ["C"]],
  ["num", "single", `The two plates of a vacuum capacitor are rectangles of 10 cm by 20 cm, separated by 0.50 mm. The capacitor is connected to a 12 V battery and fully charged. How much energy is stored in it?
A) U = 2.55 nJ
B) U = 4.25 nJ
C) U = 12.7 nJ
D) U = 25.5 nJ
E) U = 51.0 nJ
F) U = 102 nJ`, ["D"]],
  ["num", "single", `A 6.0 µF capacitor and a 3.0 µF capacitor are connected in series. This combination is connected in parallel with a 4.0 µF capacitor, and the whole arrangement is connected to a 24 V battery. What is the charge on the 3.0 µF capacitor?
A) Q = 24 µC
B) Q = 48 µC
C) Q = 72 µC
D) Q = 96 µC
E) Q = 144 µC
F) Q = 216 µC`, ["B"]],
  ["num", "single", `A battery with emf 12.0 V and internal resistance 0.50 Ω is connected to two resistors, 4.0 Ω and 6.0 Ω, which are connected in parallel with each other. What is the voltage between the battery terminals while it delivers current?
A) V = 2.07 V
B) V = 6.00 V
C) V = 8.28 V
D) V = 9.93 V
E) V = 11.4 V
F) V = 12.0 V`, ["D"]],
  ["num", "single", `A capacitor of 10 µF, initially uncharged, is charged through a 47 kΩ resistor from a 9.0 V battery. How long after the connection has been made does the voltage across the capacitor reach 6.0 V?
A) t = 0.191 s
B) t = 0.326 s
C) t = 0.470 s
D) t = 0.516 s
E) t = 0.940 s
F) t = 1.41 s`, ["D"]],
  ["num", "single", `An electron moves at 3.0e6 m/s perpendicular to a uniform magnetic field of 0.020 T. What is the radius of its circular path? (Electron mass 9.109e-31 kg, charge 1.602e-19 C.)
A) r = 0.427 mm
B) r = 0.639 mm
C) r = 0.853 mm
D) r = 1.71 mm
E) r = 2.56 mm
F) r = 1.57 m`, ["C"]],
  ["num", "single", `Two long straight parallel wires are 0.10 m apart and carry 8.0 A each, in opposite directions. What is the magnitude of the magnetic field at the point midway between the wires?
A) B = 0 T
B) B = 16 µT
C) B = 32 µT
D) B = 64 µT
E) B = 128 µT
F) B = 201 µT`, ["D"]],
  ["num", "single", `A circular coil of 200 turns and radius 4.0 cm has its plane perpendicular to a uniform magnetic field. The field increases steadily from 0.10 T to 0.60 T in 0.25 s. What is the magnitude of the induced emf in the coil?
A) ε = 0.503 V
B) ε = 1.01 V
C) ε = 2.01 V
D) ε = 2.41 V
E) ε = 4.02 V
F) ε = 8.04 V`, ["C"]],
  ["num", "single", `A straight metal rod of length 0.60 m slides without friction at constant speed 4.0 m/s along two horizontal conducting rails, perpendicular to a vertical uniform magnetic field of 0.25 T. The complete circuit formed by the rod and rails has a total resistance of 0.30 Ω. What external force is needed to keep the rod moving at constant speed?
A) F = 0.075 N
B) F = 0.150 N
C) F = 0.300 N
D) F = 0.600 N
E) F = 1.20 N
F) F = 2.40 N`, ["C"]],
  ["num", "single", `An ideal transformer has 1200 turns on the primary coil, connected to a 230 V supply, and 60 turns on the secondary coil, which is connected to a 2.5 Ω resistor. What is the current in the primary coil?
A) I = 0.0115 A
B) I = 0.115 A
C) I = 0.230 A
D) I = 0.460 A
E) I = 4.60 A
F) I = 92.0 A`, ["C"]],
  ["num", "single", `A generator coil has 100 turns of area 0.025 m² and rotates at 50 Hz in a uniform magnetic field of 0.40 T. What is the peak value of the emf it produces?
A) ε = 50.0 V
B) ε = 157 V
C) ε = 222 V
D) ε = 314 V
E) ε = 444 V
F) ε = 628 V`, ["D"]],
  ["num", "single", `The power dissipated in a resistor is found from P = V²/R. The voltage is measured as V = 12.0 ± 0.1 V and the resistance as R = 8.0 ± 0.2 Ω, with independent uncertainties. What is the uncertainty ΔP of the power (standard propagation of independent uncertainties)?
A) ΔP = 0.18 W
B) ΔP = 0.30 W
C) ΔP = 0.47 W
D) ΔP = 0.54 W
E) ΔP = 0.75 W
F) ΔP = 1.5 W`, ["D"]],
  ["num", "single", `The acceleration of gravity is determined with a pendulum from g = 4π²L/T². The length is L = 1.000 ± 0.002 m and the period is T = 2.007 ± 0.004 s, with independent uncertainties. What is the uncertainty Δg (standard propagation of independent uncertainties)?
A) Δg = 0.020 m/s²
B) Δg = 0.039 m/s²
C) Δg = 0.044 m/s²
D) Δg = 0.059 m/s²
E) Δg = 0.078 m/s²`, ["C"]],
  ["sym", "single", `A parallel-plate capacitor has plates of area A separated by a distance d. A dielectric of relative permittivity κ fills exactly the left half of the area of the plates over the whole separation d; the other half is vacuum. The capacitor is connected to a battery of voltage V. What is the energy stored in the capacitor?
A) U = ε0 A (1+κ) V² / (4d)
B) U = ε0 A (1+κ) V² / (2d)
C) U = ε0 A κ V² / (2d)
D) U = κ ε0 A V² / ((1+κ) d)
E) U = ε0 A (1+κ) V² / (4d²)
F) U = ε0 A V² / (2d)`, ["A"]],
  ["sym", "single", `A particle of mass m and charge q is accelerated from rest through a potential difference V, and then enters a region with a uniform magnetic field B perpendicular to its velocity. What is the radius r of its circular path?
A) r = (1/B) √(2mV/q)
B) r = (1/B) √(mV/q)
C) r = (1/B) √(2qV/m)
D) r = 2mV/(qB)
E) r = (2/B)(mV/q)
F) r = B √(2mV/q)`, ["A"]],
  ["sym", "single", `A straight conducting rod of length L rotates with constant angular velocity ω about one of its ends in a plane perpendicular to a uniform magnetic field B. What is the emf between the ends of the rod?
A) ε = B ω L²
B) ε = ½ B ω L²
C) ε = ½ B ω L
D) ε = 2 B ω L²
E) ε = ¼ B ω L²
F) ε = B ω L`, ["B"]],
  ["sym", "single", `A power P is delivered through a transmission line of total resistance R, at a voltage V between the line and the consumer (so the current in the line is I = P/V). What fraction of the delivered power is lost as heat in the line?
A) P R / V²
B) P² R / V²
C) P R / V
D) V² / (P R)
E) P R² / V²
F) R / V`, ["A"]],
  ["sym", "single", `A capacitor of capacitance C is charged to voltage V0 and then discharged through a resistor R. After what time t has the energy stored in the capacitor dropped to one quarter of its initial value?
A) t = R C ln 2
B) t = R C ln 4
C) t = 2 R C
D) t = R C / 2
E) t = R C / ln 2
F) t = R C ln 8`, ["A"]],
  ["stat", "multi", `Which statements about electrostatics are correct? (One or several answers.)
A) The electric field inside the material of a conductor in electrostatic equilibrium is zero.
B) All points on the surface of a conductor in electrostatic equilibrium are at the same potential.
C) A positive point charge released from rest in an electric field starts to move towards lower electric potential.
D) The electric field of an infinite, uniformly charged plane decreases as 1/r with the distance r from the plane.
E) The work done by the electrostatic force on a charge moved around a closed path can be nonzero if the path is long enough.
F) The electric potential is zero at every point where the electric field is zero.`, ["A","B","C"]],
  ["stat", "multi", `Which statements about magnetic forces and fields are correct? (One or several answers.)
A) A static magnetic field does no work on a moving charged particle.
B) A charged particle moving parallel to a uniform magnetic field experiences no magnetic force.
C) The field lines around a long straight current-carrying wire are straight lines parallel to the wire.
D) Two long parallel wires carrying currents in the same direction attract each other.
E) The magnetic force on a moving charge is parallel to its velocity.
F) The magnitude of the magnetic force on a moving charge does not depend on the direction of its velocity relative to the field.`, ["A","B","D"]],
  ["stat", "multi", `Which statements about electromagnetic induction are correct? (One or several answers.)
A) The induced emf in a loop is proportional to the rate of change of the magnetic flux through the loop.
B) The induced current in a closed loop flows in the direction that produces a magnetic field opposing the change in flux.
C) A flat loop moving with constant velocity while remaining entirely inside a uniform magnetic field has an induced emf.
D) An emf can only be induced if the magnetic field itself changes with time.
E) A flat loop rotating in a constant uniform magnetic field about a diameter perpendicular to the field has an induced emf.
F) The induced emf in a loop does not depend on the number of turns.`, ["A","B","E"]],
  ["stat", "multi", `Which statements about direct-current circuits are correct? (One or several answers.)
A) Resistors connected in parallel have the same voltage across each of them.
B) The equivalent resistance of resistors in parallel is larger than the largest of the resistances.
C) The voltage between the terminals of a real battery that delivers current is smaller than its emf.
D) When an uncharged capacitor is connected in series with a resistor to a battery, the current is largest immediately after the connection.
E) The equivalent capacitance of capacitors connected in parallel is smaller than the smallest of the capacitances.
F) At a fixed current, the power dissipated in a resistor is inversely proportional to its resistance.`, ["A","C","D"]],
  ["stat", "multi", `Which statements about capacitors and measurement uncertainty are correct? (One or several answers.)
A) Doubling the plate separation of a vacuum parallel-plate capacitor halves its capacitance.
B) A charged capacitor is isolated from the battery; inserting a dielectric between the plates increases the voltage across it.
C) A capacitor stays connected to a battery; inserting a dielectric between the plates increases the charge stored on it.
D) The energy stored in a capacitor is proportional to the voltage across it.
E) When two independent measured quantities are multiplied, the relative uncertainty of the product is the quadratic sum of the relative uncertainties.
F) For a difference q = x - y of independent measurements, the absolute uncertainty is Δx - Δy.`, ["A","C","E"]],
];

// Twenty-sixth set: hold-out, scored after the fixes for the three sets above but before any fix of its own (14 of 25 right, 2 wrong; 13 of 25 blind). Keys checked by hand.
const T26 = [
  ["num", "single", `A block of mass 4.0 kg lies on a horizontal floor with kinetic friction coefficient μ = 0.40. It is pulled by a rope with force 25 N directed 30° over the horizontal. What is the acceleration of the block?
A) 1.36 m/s²
B) 1.49 m/s²
C) 2.32 m/s²
D) 2.73 m/s²
E) 5.41 m/s²
F) 6.25 m/s²`, ["D"]],
  ["num", "single", `A bullet of mass 100 g with speed 200 m/s hits a wooden block of mass 1.9 kg at rest on a rough table and stays inside it. The coefficient of kinetic friction between block and table is 0.20. How far does the block with bullet slide?
A) 2.55 m
B) 5.10 m
C) 12.7 m
D) 25.5 m
E) 28.2 m
F) 51.0 m`, ["D"]],
  ["num", "single", `A solid cylinder of mass 3.0 kg and radius 0.20 m rolls down a plane without slipping. The plane makes an angle 25° with the horizontal. Find the acceleration of the centre of the cylinder along the plane.
A) 2.08 m/s²
B) 2.77 m/s²
C) 2.96 m/s²
D) 4.15 m/s²
E) 5.93 m/s²
F) 8.30 m/s²`, ["B"]],
  ["num", "single", `A body with mass 0.50 kg hangs at rest on a vertical spring, which is then stretched 4.0 cm. The body is pulled a little further down and let go. What is the period of the oscillation?
A) 0.064 s
B) 0.20 s
C) 0.40 s
D) 0.57 s
E) 1.26 s
F) 4.01 s`, ["C"]],
  ["num", "single", `Water flows through a horizontal pipe of inner diameter 8.0 cm with speed 2.0 m/s. The pipe becomes narrower, and there the inner diameter is 4.0 cm. Find the pressure drop between the wide and the narrow part. Density of water is 1000 kg/m³.
A) 0.060 bar
B) 0.12 bar
C) 0.30 bar
D) 0.32 bar
E) 0.60 bar
F) 1.2 bar`, ["C"]],
  ["num", "single", `A satellite moves on a circular orbit 1200 km above the surface of the Earth. Take Earth radius 6.37·10⁶ m, Earth mass 5.97·10²⁴ kg and G = 6.67·10⁻¹¹ N m²/kg². What is the speed of the satellite?
A) 3.63 km/s
B) 7.25 km/s
C) 7.91 km/s
D) 10.3 km/s
E) 18.2 km/s`, ["B"]],
  ["num", "single", `0.250 kg of copper (specific heat 385 J/(kg K)) with temperature 200 °C is put into 0.50 kg of water at 20 °C inside a well insulated vessel. The specific heat of water is 4186 J/(kg K). The heat capacity of the vessel is neglected. What is the final temperature?
A) 20.9 °C
B) 27.9 °C
C) 48.0 °C
D) 80.0 °C
E) 110 °C
F) 120 °C`, ["B"]],
  ["num", "single", `0.50 mol of a monatomic ideal gas is heated at constant pressure from 300 K to 450 K. How much heat does the gas take up? (R = 8.314 J/(mol K))
A) 0.62 kJ
B) 0.94 kJ
C) 1.56 kJ
D) 2.18 kJ
E) 3.12 kJ`, ["C"]],
  ["num", "single", `A piece of ice of 100 g at 0 °C is melted completely and then the water is heated to 20 °C, reversibly. Latent heat of fusion for ice is 334 kJ/kg and specific heat of water is 4186 J/(kg K). What is the total change of entropy of the ice/water?
A) 29.6 J/K
B) 122 J/K
C) 144 J/K
D) 152 J/K
E) 183 J/K
F) 334 J/K`, ["D"]],
  ["num", "single", `Two point charges, +3.0 nC and −5.0 nC, are placed 20 cm from each other in vacuum. Find the electric potential in the point exactly in the middle between them (potential zero at infinity, k = 8.99·10⁹ N m²/C²).
A) −720 V
B) −180 V
C) −90 V
D) +90 V
E) +180 V
F) +720 V`, ["B"]],
  ["num", "single", `A battery has emf 12 V and internal resistance 0.50 Ω. It is connected to two resistors, 4.0 Ω and 6.0 Ω, which are connected in parallel with each other. What voltage is measured over the battery terminals?
A) 6.00 V
B) 9.93 V
C) 10.9 V
D) 11.4 V
E) 12.0 V`, ["B"]],
  ["num", "single", `A capacitor of 6.0 μF and a capacitor of 3.0 μF are connected in series, and the combination is connected to a 18 V source. How much energy is stored in the 3.0 μF capacitor?
A) 108 μJ
B) 216 μJ
C) 324 μJ
D) 486 μJ
E) 972 μJ
F) 1458 μJ`, ["B"]],
  ["num", "single", `An electron starts from rest and is accelerated through a potential difference of 400 V. It then enters a homogeneous magnetic field 2.0 mT perpendicular to its velocity. What is the radius of its circular path? (e = 1.602·10⁻¹⁹ C, m = 9.109·10⁻³¹ kg)
A) 1.69 cm
B) 2.38 cm
C) 3.37 cm
D) 4.77 cm
E) 6.74 cm
F) 9.54 cm`, ["C"]],
  ["num", "single", `A rectangular coil of 50 turns has sides 10 cm and 20 cm. It stands perpendicular to a homogeneous magnetic field which grows uniformly from 0.20 T to 0.80 T during 30 ms. What is the induced emf in the coil?
A) 0.40 V
B) 6.7 V
C) 13.3 V
D) 20 V
E) 26.7 V
F) 40 V`, ["D"]],
  ["num", "single", `The density of a solid cylinder is found from ρ = 4m/(π d² h). The measured values are m = 45.0 ± 0.5 g, d = 2.00 ± 0.02 cm and h = 5.00 ± 0.05 cm. The errors are independent. What is the density with its uncertainty?
A) (2.86 ± 0.05) g/cm³
B) (2.86 ± 0.07) g/cm³
C) (2.86 ± 0.14) g/cm³
D) (2.86 ± 0.18) g/cm³`, ["B"]],
  ["sym", "single", `A block with mass m slides from rest a distance L down a rough incline with angle θ to the horizontal. The coefficient of kinetic friction is μ. Which expression gives the speed v of the block after the distance L?
A) v = sqrt(2gL(sinθ + μ cosθ))
B) v = sqrt(2gL sinθ)
C) v = sqrt(2gL(sinθ − μ cosθ))
D) v = sqrt(gL(sinθ − μ cosθ))
E) v = sqrt(2gL(cosθ − μ sinθ))
F) v = 2gL(sinθ − μ cosθ)`, ["C"]],
  ["sym", "single", `A moon with mass m moves on a circular orbit with radius r around a planet of mass M. G is the gravitational constant. Which expression gives the orbital period T?
A) T = 2π sqrt(r³/(G M m))
B) T = 2π sqrt(r³/(G M))
C) T = 2π sqrt(r²/(G M))
D) T = 2π sqrt(r³ m/(G M))
E) T = 2π r sqrt(G M)
F) T = sqrt(r³/(G M))`, ["B"]],
  ["sym", "single", `A resistor R and a capacitor C are connected in series with a battery of emf V, and at time t = 0 the empty capacitor starts to charge. Which expression gives the voltage over the resistor at time t?
A) V_R = V (1 − e^(−t/(RC)))
B) V_R = V e^(−t/(RC))
C) V_R = V e^(−RC t)
D) V_R = V e^(−tR/C)
E) V_R = V e^(−t/(2RC))
F) V_R = V e^(t/(RC))`, ["B"]],
  ["sym", "single", `A ball is thrown from the ground with initial speed v₀ at an angle θ above the horizontal. Air resistance is neglected. Which expression gives the maximum height reached by the ball?
A) H = v₀² sinθ/(2g)
B) H = v₀² sin²θ/(2g)
C) H = v₀² cos²θ/(2g)
D) H = v₀² sin²θ/g
E) H = v₀² sin(2θ)/g
F) H = v₀² sin²θ/(4g)`, ["B"]],
  ["sym", "single", `n moles of an ideal gas with temperature T are expanded isothermally and reversibly from volume V₁ to V₂ > V₁. R is the gas constant. Which expression gives the work W done by the gas?
A) W = nRT (V₂ − V₁)
B) W = nRT ln(V₂/V₁)
C) W = nRT ln(V₁/V₂)
D) W = (3/2) nRT ln(V₂/V₁)
E) W = nR (V₂ − V₁)/T`, ["B"]],
  ["stat", "multi", `Consider a heat engine that works in cycles. Which statements are correct? (One or several answers.)
A) After one full cycle the internal energy of the working gas is unchanged.
B) The net work per cycle is equal to the heat taken from the hot reservoir.
C) The efficiency of a reversible engine between two given temperatures does not depend on the working substance.
D) The entropy of the working gas is larger after one cycle than before.
E) The net work per cycle is equal to the heat taken in minus the heat given out.
F) Without friction the efficiency can be made equal to 1.`, ["A","C","E"]],
  ["stat", "multi", `A solid metal sphere carries an excess charge and is in electrostatic equilibrium. Which statements are correct? (One or several answers.)
A) The electric field inside the metal is zero.
B) The potential inside the metal is zero.
C) The excess charge sits on the outer surface.
D) The field just outside the surface is parallel to the surface.
E) The whole sphere is at the same potential.
F) Outside the sphere the field falls off as 1/r.`, ["A","C","E"]],
  ["stat", "multi", `A particle with charge q moves with velocity v in a homogeneous magnetic field B. Which statements are correct? (One or several answers.)
A) The magnetic force does work on the particle.
B) If v is parallel to B, the magnetic force is zero.
C) The magnetic force is always parallel to B.
D) The magnetic force changes the speed of the particle.
E) If v is perpendicular to B, the period of the circular motion does not depend on the speed (non-relativistic).`, ["B","E"]],
  ["stat", "multi", `For an ideal gas, which statements are correct? (One or several answers.)
A) At equal temperature hydrogen and oxygen molecules have the same mean translational kinetic energy.
B) At equal temperature hydrogen and oxygen molecules have the same root-mean-square speed.
C) In an adiabatic compression the temperature of the gas rises.
D) In an isothermal expansion the internal energy of the gas decreases.
E) The molar heat capacity C_p is smaller than C_V.
F) In an isothermal expansion the heat taken in equals the work done by the gas.`, ["A","C","F"]],
  ["stat", "single", `A body of mass m on a spring with constant k performs simple harmonic oscillation with amplitude A (no damping). Which statement is correct?
A) The speed is largest at the turning points.
B) The total energy is proportional to A.
C) The period does not depend on the amplitude.
D) The acceleration is largest when the body passes the equilibrium position.
E) The frequency increases when the mass is increased.`, ["C"]],
];

// Twenty-seventh set: written by a neutral examiner prompt with 30 real past questions and the exam blueprints (as lab/gemini.js), style "hard": blind 6 of 25 right, 3 wrong.
// Keys checked by an independent solver that did not see them (all 25 agreed). Questions still unanswered are left in on purpose.
const U27 = [
  ["num", "single", `Electrons leave the cathode of a vacuum tube with negligible speed and are accelerated towards the anode by a potential difference of 1500 V. They pass through a hole in the anode into a region with a uniform magnetic field of 2.0 mT, perpendicular to their velocity. Use e = 1.602 × 10⁻¹⁹ C and mₑ = 9.109 × 10⁻³¹ kg. What is the radius of the circular path of the electrons?
A) r = 3.27 cm
B) r = 4.62 cm
C) r = 6.53 cm
D) r = 9.24 cm
E) r = 13.1 cm
F) r = 65.3 cm`, ["C"]],
  ["num", "single", `In a laboratory, two thin parallel conductors lie 8.0 cm apart and carry currents of 12 A and 20 A in opposite directions. On the straight line through both conductors, at what distance from the 12 A conductor, on the side away from the 20 A conductor, is the total magnetic field zero?
A) 3.0 cm
B) 4.0 cm
C) 8.0 cm
D) 12 cm
E) 20 cm
F) 32 cm`, ["D"]],
  ["num", "single", `A metal rod of mass 40 g and length 25 cm lies across two horizontal rails, perpendicular to them. A uniform vertical magnetic field of 0.35 T acts throughout. The coefficient of kinetic friction between the rod and the rails is 0.20. A current is sent through the rod. What current is needed to make the rod slide along the rails at constant speed? Use g = 9.82 m/s².
A) I = 0.090 A
B) I = 0.45 A
C) I = 0.90 A
D) I = 1.8 A
E) I = 4.5 A`, ["C"]],
  ["sym", "single", `A particle of mass m and charge q moves with constant speed on a circle of radius r in a plane perpendicular to a uniform magnetic field B. Only the magnetic force acts on it. What is the kinetic energy of the particle?
A) K = q²B²r²/m
B) K = qBr²/(2m)
C) K = q²B²r/(2m)
D) K = q²B²r²/(2m)
E) K = qB²r²/(2m)
F) K = qBr/(2m)`, ["D"]],
  ["num", "single", `A rectangular coil with 200 turns and an area of 150 cm² rotates uniformly at 1800 revolutions per minute about an axis perpendicular to a uniform magnetic field of 0.25 T. The coil is connected to a 25 Ω resistor. The resistance of the coil itself can be neglected. What is the average power dissipated in the resistor?
A) P = 200 W
B) P = 400 W
C) P = 800 W
D) P = 1.6 kW
E) P = 36 kW`, ["B"]],
  ["stat", "single", `A positive ion enters a region of uniform magnetic field with a velocity that makes an angle of 60° with the field direction. Only the magnetic force acts on the ion. Which of the following statements is correct?
A) The path is a circle in a plane perpendicular to the field, because only the perpendicular velocity component matters.
B) The path is a helix whose axis is parallel to the field, and the speed of the ion stays constant.
C) The path is a helix, and the ion speeds up because the magnetic force has a component along its velocity.
D) The path is a helix whose axis is parallel to the field, and the velocity component along the field decreases steadily.
E) The path is a straight line along the field direction, because the field only acts on the component along it.
F) The path is a parabola, since the force is constant in magnitude.`, ["B"]],
  ["num", "single", `When a 0.50 kg mass is hung on a light vertical spring, the spring stretches 9.82 cm from its natural length and the mass hangs at rest. The mass is then pulled a further 6.0 cm downwards and released from rest. What is the speed of the mass when it is 3.0 cm below its equilibrium position? Use g = 9.82 m/s².
A) v = 0.052 m/s
B) v = 0.30 m/s
C) v = 0.45 m/s
D) v = 0.52 m/s
E) v = 0.60 m/s`, ["D"]],
  ["sym", "single", `A uniform disc of mass M and radius R hangs from a pin through a point on its rim and oscillates with small amplitude in its own vertical plane. What is the period of the oscillations?
A) T = 2π√(R/g)
B) T = 2π√(2R/g)
C) T = 2π√(3R/(2g))
D) T = 2π√(R/(2g))
E) T = 2π√(2R/(3g))
F) T = 2π√(3R/g)
G) T = 2π√(5R/(2g))
H) T = 2π√(3R/(4g))`, ["C"]],
  ["num", "single", `A football is kicked from level ground with a speed of 20 m/s at an angle of 35° above the horizontal, towards a vertical wall 18 m away. Air resistance is neglected, and g = 9.82 m/s². At what height above the ground does the ball hit the wall?
A) h = 0.75 m
B) h = 6.68 m
C) h = 10.3 m
D) h = 12.6 m
E) h = 13.6 m`, ["B"]],
  ["num", "single", `A heat pump keeps a house at 21 °C while the outdoor temperature is −4 °C. It delivers 18 kW of heat to the house, and its coefficient of performance is 55 % of that of an ideal Carnot heat pump working between the same temperatures. What electrical power does the heat pump consume?
A) P = 0.84 kW
B) P = 1.53 kW
C) P = 2.78 kW
D) P = 3.04 kW
E) P = 39 kW`, ["C"]],
  ["num", "single", `In an insulated container, 2.0 kg of water at 80 °C is poured into 3.0 kg of water at 20 °C. No heat is lost to the surroundings. The specific heat capacity of water is 4186 J/(kg·K). What is the total change in entropy of the water?
A) ΔS = 0 J/K
B) ΔS = 44 J/K
C) ΔS = 88 J/K
D) ΔS = 175 J/K
E) ΔS = 1.03 kJ/K`, ["C"]],
  ["num", "single", `Two capacitors, C₁ = 6.0 μF charged to 90 V and C₂ = 4.0 μF charged to 60 V, are connected to each other with plates of opposite sign joined: the positive plate of each is connected to the negative plate of the other. How much electrical energy is dissipated when they are connected?
A) 1.1 mJ
B) 4.5 mJ
C) 27 mJ
D) 31.5 mJ
E) 54 mJ`, ["C"]],
  ["num", "single", `A probe is launched straight up from the surface of the Earth with a speed of 7.0 km/s. Neglect air resistance and the rotation of the Earth. Use G = 6.674 × 10⁻¹¹ N·m²/kg², Earth's mass 5.972 × 10²⁴ kg and Earth's radius 6.371 × 10⁶ m. How high above the surface does the probe rise?
A) h = 2.49 × 10³ km
B) h = 4.10 × 10³ km
C) h = 5.00 × 10³ km
D) h = 1.05 × 10⁴ km
E) h = 2.30 × 10⁴ km`, ["B"]],
  ["num", "single", `Block A and block B each have a mass of 3.0 kg. Block A lies on a rough incline of 30° with coefficient of kinetic friction 0.20. It is connected by a light cord over a frictionless, massless pulley at the top of the incline to block B, which hangs freely. The system is released and block B moves down. What is the tension in the cord? Use g = 9.82 m/s².
A) T = 14.7 N
B) T = 22.1 N
C) T = 24.6 N
D) T = 29.0 N
E) T = 29.5 N`, ["C"]],
  ["num", "single", `A solid uniform ball rolls without slipping along a horizontal floor at 4.0 m/s and then rolls up a 25° incline without slipping. How far along the incline does the ball travel before it momentarily stops? Use g = 9.82 m/s².
A) d = 1.26 m
B) d = 1.93 m
C) d = 2.70 m
D) d = 2.89 m
E) d = 3.21 m`, ["C"]],
  ["num", "single", `A delivery van of mass 1500 kg travelling east at 16 m/s collides at an intersection with a truck of mass 2500 kg travelling north at 8.0 m/s. The vehicles lock together and slide with all wheels locked on a road with coefficient of kinetic friction 0.60. How far do they slide? Use g = 9.82 m/s².
A) d = 2.59 m
B) d = 5.18 m
C) d = 10.4 m
D) d = 11.5 m
E) d = 20.7 m`, ["B"]],
  ["num", "single", `A calorimeter made of aluminium (mass 100 g, specific heat capacity 900 J/(kg·K)) contains 500 g of water at 15 °C. Then 20 g of steam at 100 °C is led into the water and condenses completely. The specific heat capacity of water is 4186 J/(kg·K) and the latent heat of vaporization is 2.26 MJ/kg. No heat is lost to the surroundings. What is the final temperature?
A) 18.1 °C
B) 20.1 °C
C) 21.1 °C
D) 35.7 °C
E) 38.1 °C`, ["E"]],
  ["num", "single", `A sample of 0.50 mol of an ideal diatomic gas at 350 K expands isothermally to twice its volume. The gas is then cooled at constant volume to 300 K. Use R = 8.314 J/(mol·K). What is the net heat added to the gas in the two steps?
A) Q = 281 J
B) Q = 489 J
C) Q = 697 J
D) Q = 1009 J
E) Q = 1528 J`, ["B"]],
  ["sym", "single", `Two small identical spheres, each of mass m and carrying charge q, hang from the same point on light insulating threads of length L. In equilibrium the threads make a small angle with the vertical and the spheres are a distance x apart, with x much smaller than L. Let k = 1/(4πε₀). Which expression gives x?
A) x = (kq²L/(mg))^(1/3)
B) x = (2kq²L/(mg))^(1/3)
C) x = (4kq²L/(mg))^(1/3)
D) x = (kq²L/(2mg))^(1/3)
E) x = (2kq²L/(mg))^(1/2)
F) x = (kq²L/(mg))^(1/2)`, ["B"]],
  ["sym", "single", `A small bob of mass m hangs from a light string of length L. The bob is pulled aside until the string makes an angle θ₀ with the vertical and is then released from rest. What is the tension in the string when the bob passes the lowest point?
A) T = mg(3 − 2cosθ₀)
B) T = 3mg cosθ₀
C) T = mg(1 + 2cosθ₀)
D) T = mg(2 + cosθ₀)
E) T = mg(3 − 2sinθ₀)
F) T = mg(1 + 2sinθ₀)
G) T = 3mg
H) T = mg(3 − cosθ₀)`, ["A"]],
  ["sym", "single", `A diatomic ideal gas of n moles at temperature T₀ and pressure p₀ is compressed at constant pressure to half its volume. It is then heated at constant volume until its temperature is again T₀. What is the net heat added to the gas in the two steps?
A) Q = −nRT₀/2
B) Q = +nRT₀/2
C) Q = −7nRT₀/4
D) Q = +5nRT₀/4
E) Q = −nRT₀/4
F) Q = −3nRT₀/2
G) Q = +7nRT₀/4
H) Q = 0`, ["A"]],
  ["num", "single", `A battery with emf 12 V and internal resistance 0.50 Ω is connected to a resistor R₁ = 4.0 Ω in series with a parallel combination of R₂ = 6.0 Ω and R₃ = 12.0 Ω. What power is dissipated in R₃?
A) P = 1.33 W
B) P = 2.66 W
C) P = 3.00 W
D) P = 5.31 W
E) P = 23.9 W`, ["B"]],
  ["stat", "single", `A household refrigerator runs in repeated cycles, removing heat from its cold compartment and releasing heat to the warmer kitchen. It is a real, irreversible machine. Which of the following statements is correct?
A) The heat released to the kitchen in each cycle equals the heat removed from the compartment.
B) The entropy of the working substance increases in each complete cycle.
C) The total entropy of the compartment, the kitchen and the working substance increases over each cycle.
D) The heat released to the kitchen in each cycle is smaller than the heat removed from the compartment.
E) With a good enough compressor, its coefficient of performance can exceed that of a Carnot refrigerator between the same temperatures.
F) The entropy of the compartment increases because heat flows out of it.`, ["C"]],
  ["stat", "single", `A strong bar magnet is dropped, north pole first, down the axis of a long vertical copper tube without touching it. Which of the following statements is correct?
A) The magnet falls with acceleration g, because copper is not magnetic.
B) The magnet reaches a constant terminal speed, and at that speed the thermal energy produced in the tube per second equals the rate at which the magnet loses gravitational potential energy.
C) The induced currents in the tube push the magnet downwards as it leaves the tube.
D) The terminal speed of the magnet does not depend on the electrical conductivity of the tube.
E) The kinetic energy of the magnet keeps increasing, while only part of the lost potential energy is dissipated in the tube.
F) The force from the induced currents is proportional to the acceleration of the magnet and not to its speed.`, ["B"]],
  ["stat", "single", `A fixed amount of monatomic ideal gas is enclosed in a rigid sealed container. The container is heated until the absolute temperature of the gas has doubled. Which of the following statements is correct?
A) The pressure doubles and the rms speed of the molecules doubles.
B) The pressure increases by a factor √2 and the rms speed increases by a factor √2.
C) The pressure doubles and the rms speed of the molecules increases by a factor √2.
D) The pressure doubles and the mean free path of the molecules doubles.
E) The pressure increases by a factor 4 and the rms speed doubles.
F) The pressure stays the same and the rms speed increases by a factor √2.
G) The pressure doubles and the average translational kinetic energy per molecule increases by a factor √2.`, ["C"]],
];

// Twenty-eighth set: written by a neutral examiner prompt with 30 real past questions and the exam blueprints (as lab/gemini.js), style "multi" (about half several-answer): blind 6 of 25 right, 12 wrong.
// Keys checked by an independent solver that did not see them (all 25 agreed). Questions still unanswered are left in on purpose.
const V28 = [
  ["num", "single", `A household refrigerator keeps its interior at 4 °C in a kitchen at 24 °C. The compressor draws an electric power of 150 W. The refrigerator works at 40 % of the coefficient of performance of an ideal Carnot refrigerator between the same temperatures. At what rate does it remove heat from its interior?
A) 12 W
B) 60 W
C) 831 W
D) 892 W
E) 981 W
F) 2080 W`, ["C"]],
  ["stat", "multi", `A power-station engine absorbs 1000 J of heat per cycle from a hot reservoir at 600 K and delivers 400 J of work per cycle. It rejects the remaining heat to a cold reservoir at 300 K. Select all correct answers.
A) The engine violates the first law of thermodynamics.
B) The engine violates the second law of thermodynamics.
C) The heat rejected to the cold reservoir per cycle is 600 J.
D) The efficiency of the engine is 40 %.
E) The total entropy of the two reservoirs increases by 0.33 J/K per cycle.
F) The entropy of the working substance increases by 0.33 J/K per cycle.
G) A Carnot engine absorbing 1000 J from the same hot reservoir would deliver 500 J per cycle.
H) The efficiency of the engine is 60 %.`, ["C","D","E","G"]],
  ["num", "single", `A heat pump delivers 6.0 kW of heat to a house kept at 22 °C. It takes heat from outdoor air at -3 °C. Its coefficient of performance is 55 % of that of an ideal Carnot heat pump working between the same temperatures. What electric power does the heat pump need?
A) 0.28 kW
B) 0.51 kW
C) 0.92 kW
D) 1.01 kW
E) 12.4 kW`, ["C"]],
  ["num", "single", `A pan holds 1.5 kg of water at 20 °C. It is heated slowly on a hot plate until the water reaches 70 °C. The specific heat capacity of water is 4186 J/(kg·K) and may be taken as constant. What is the change in entropy of the water?
A) 0 J/K
B) 915 J/K
C) 989 J/K
D) 1070 J/K
E) 7870 J/K`, ["C"]],
  ["num", "multi", `A ball is kicked from level ground with a speed of 18 m/s at an angle of 40° above the horizontal. Neglect air resistance and use g = 9.82 m/s². Select all correct answers.
A) The ball is in the air for 2.36 s.
B) The ball is in the air for 1.18 s.
C) The maximum height reached is 6.82 m.
D) The maximum height reached is 16.5 m.
E) The horizontal distance travelled before landing is 32.5 m.
F) The horizontal distance travelled before landing is 21.2 m.
G) The speed at the highest point is 13.8 m/s.
H) The speed at the highest point is 11.6 m/s.`, ["A","C","E","G"]],
  ["num", "multi", `A rigid-walled container holds 1.5 mol of nitrogen (N₂), which can be treated as an ideal diatomic gas with rotation but no vibration. The gas is heated at constant pressure from 280 K to 400 K. Use R = 8.314 J/(mol·K). Select all correct answers.
A) The heat added to the gas is 5.24 kJ.
B) The heat added to the gas is 3.74 kJ.
C) The work done by the gas is 1.50 kJ.
D) The work done by the gas is 3.74 kJ.
E) The change in internal energy of the gas is 3.74 kJ.
F) The change in internal energy of the gas is 5.24 kJ.
G) The work done on the gas is positive.
H) The change in internal energy of the gas is 1.50 kJ.`, ["A","C","E"]],
  ["num", "single", `A student on a rotating stool is described together with the stool by a moment of inertia 2.0 kg·m² about the vertical axis (not counting the two masses described next). She holds a 4.0 kg mass in each outstretched hand, 0.90 m from the axis, and rotates with angular velocity 1.5 rad/s. She then pulls both masses in to 0.45 m from the axis. Treat the masses as point masses and neglect friction. What is her new angular velocity?
A) 1.50 rad/s
B) 2.46 rad/s
C) 3.00 rad/s
D) 3.51 rad/s
E) 6.00 rad/s`, ["D"]],
  ["sym", "single", `A thin-walled hollow cylinder (a pipe) starts from rest at the top of a rough incline and rolls without slipping down to the bottom, a vertical distance h lower. The moment of inertia of the pipe about its axis is mr². What is the speed of its centre of mass at the bottom?
A) v = √(gh/2)
B) v = √(3gh/5)
C) v = √(gh)
D) v = √(4gh/3)
E) v = √(10gh/7)
F) v = √(2gh)`, ["C"]],
  ["num", "single", `A window pane of area 2.0 m² and thickness 6.0 mm is made of glass with thermal conductivity 0.80 W/(m·K). The temperature is 21 °C on the inside surface and -4 °C on the outside surface. The heat flow is steady. At what rate does heat flow through the pane?
A) 6.67 W
B) 667 W
C) 3.33 kW
D) 6.67 kW
E) 13.3 kW`, ["D"]],
  ["num", "single", `A car drives around a flat, unbanked curve of radius 85 m. On wet asphalt the coefficient of static friction between the tyres and the road is 0.40. Use g = 9.82 m/s². What is the highest speed at which the car can take the curve without skidding?
A) 18.3 km/h
B) 46.5 km/h
C) 65.8 km/h
D) 93.0 km/h
E) 104 km/h`, ["C"]],
  ["sym", "single", `Two blocks with masses m and 3m hang at the ends of a light string that passes over a frictionless, massless pulley. The blocks are released from rest. What is the tension in the string while the blocks move?
A) T = mg/2
B) T = mg
C) T = 3mg/4
D) T = 3mg/2
E) T = 2mg
F) T = 3mg
G) T = 4mg`, ["D"]],
  ["sym", "single", `A ball is thrown from level ground with speed v₀ at an angle θ above the horizontal. Air resistance is neglected. What is the horizontal distance the ball has travelled when it reaches the highest point of its path?
A) x = v₀² sin 2θ / g
B) x = v₀² sin 2θ / (2g)
C) x = v₀² sin²θ / (2g)
D) x = v₀² cos²θ / (2g)
E) x = v₀² sin θ / g
F) x = v₀² cos θ / g`, ["B"]],
  ["sym", "single", `A motor with efficiency η lifts a load of mass m at a constant speed v. What electric power does the motor draw?
A) P = ηmgv
B) P = mgv/η
C) P = mgv
D) P = mgv(1 − η)
E) P = mgv/(1 − η)
F) P = mg/(ηv)`, ["B"]],
  ["num", "single", `A 0.50 kg block hangs at rest from a vertical spring and stretches it by 12 cm. The block is then pulled a little further down and released, and it oscillates up and down. Use g = 9.82 m/s². What is the period of the oscillation?
A) 0.11 s
B) 0.35 s
C) 0.69 s
D) 1.44 s
E) 9.05 s`, ["C"]],
  ["stat", "multi", `A block on a spring oscillates horizontally on a frictionless surface with amplitude A. Select all correct answers.
A) If the amplitude is doubled, the period doubles.
B) If the amplitude is doubled, the total mechanical energy becomes four times as large.
C) If the mass of the block is increased by a factor four, the period doubles.
D) The speed of the block is greatest when it passes the equilibrium position.
E) The magnitude of the acceleration is greatest when the block passes the equilibrium position.
F) If the same block hangs on the same spring vertically, its period is the same on the Moon as on Earth.
G) The kinetic energy of the block is greatest when the displacement is greatest.`, ["B","C","D","F"]],
  ["num", "multi", `Water flows through a horizontal pipe that narrows from a diameter of 8.0 cm to a diameter of 4.0 cm. In the wide part the water speed is 1.5 m/s. Treat the water as ideal and incompressible with density 1000 kg/m³. Select all correct answers.
A) The water speed in the narrow part is 3.0 m/s.
B) The water speed in the narrow part is 6.0 m/s.
C) The pressure is higher in the narrow part than in the wide part.
D) The pressure is lower in the narrow part than in the wide part.
E) The pressure difference between the wide and narrow parts is about 17 kPa.
F) The pressure difference between the wide and narrow parts is about 34 kPa.
G) The volume flow rate is 7.5 L/s.
H) The volume flow rate in the narrow part is 30 L/s.`, ["B","D","E","G"]],
  ["num", "single", `A solid steel ball of radius 5.0 cm and density 7800 kg/m³ hangs from a spring scale and is completely submerged in water of density 1000 kg/m³. Use g = 9.82 m/s². What does the scale read?
A) 5.14 N
B) 35.0 N
C) 40.1 N
D) 45.3 N
E) 280 N`, ["B"]],
  ["num", "multi", `A metal rod of length 0.40 m and negligible mass slides without friction along two horizontal conducting rails in a uniform vertical magnetic field of 0.50 T. A resistor connects the rails so the total resistance of the circuit is 2.0 Ω. An external force pulls the rod at a constant speed of 3.0 m/s. Select all correct answers.
A) The induced emf is 0.60 V.
B) The induced emf is 0.20 V.
C) The current in the circuit is 0.30 A.
D) The magnetic force on the rod is 0.060 N.
E) The magnetic force on the rod is 0.60 N.
F) The power dissipated in the circuit is 0.18 W.
G) The power dissipated in the circuit is 0.36 W.
H) The magnetic force on the rod points in the direction of its motion.`, ["A","C","D","F"]],
  ["stat", "multi", `A bar magnet is dropped with its north pole pointing down so that it falls through a horizontal conducting ring, along the axis of the ring. Air resistance is neglected. Select all correct answers.
A) While the magnet approaches the ring from above, the induced current is counter-clockwise as seen from above.
B) While the magnet approaches the ring from above, the ring exerts an upward force on the magnet.
C) The magnet falls with acceleration g all the way down.
D) The magnet falls with an acceleration smaller than g while it is near the ring.
E) The mechanical energy of the magnet is conserved.
F) Part of the lost mechanical energy of the magnet is dissipated as heat in the ring.
G) No current is induced because the magnetic flux through the ring is constant.`, ["A","B","D","F"]],
  ["num", "multi", `Two capacitors of 4.0 μF and 12 μF are connected in series to a 24 V battery. Select all correct answers.
A) The charge on the 4.0 μF capacitor is 72 μC.
B) The charge on the 12 μF capacitor is 216 μC.
C) The voltage across the 4.0 μF capacitor is 18 V.
D) The voltage across the 12 μF capacitor is 18 V.
E) The total energy stored in the capacitors is 864 μJ.
F) The total energy stored in the capacitors is 4.6 mJ.
G) The equivalent capacitance is 16 μF.`, ["A","C","E"]],
  ["num", "multi", `A battery with emf 12.0 V and internal resistance 0.50 Ω is connected to a resistor of 5.5 Ω. Select all correct answers.
A) The current is 2.0 A.
B) The current is 2.2 A.
C) The voltage across the battery terminals is 11.0 V.
D) The voltage across the battery terminals is 12.0 V.
E) The power dissipated in the 5.5 Ω resistor is 22 W.
F) The power dissipated in the 5.5 Ω resistor is 24 W.
G) The power dissipated inside the battery is 2.0 W.
H) The power dissipated inside the battery is 1.0 W.`, ["A","C","E","G"]],
  ["num", "multi", `A point charge of +2.0 nC and a point charge of -2.0 nC are placed 0.40 m apart in vacuum. Take k = 8.99×10⁹ N·m²/C² and the potential to be zero at infinity. Select all correct answers.
A) At the midpoint between the charges the electric field is 899 N/C, directed towards the negative charge.
B) At the midpoint between the charges the electric field is zero.
C) At the midpoint between the charges the electric field is 450 N/C.
D) The electric potential at the midpoint is zero.
E) The work needed to move a small positive test charge from the midpoint to infinity is zero.
F) The electric potential energy of the pair of charges is positive.
G) The electric potential energy of the pair of charges is -90 nJ.`, ["A","D","E","G"]],
  ["stat", "multi", `A sealed rigid container holds an ideal gas. The absolute temperature of the gas is doubled. Select all correct answers.
A) The rms speed of the molecules doubles.
B) The rms speed of the molecules increases by a factor √2.
C) The average translational kinetic energy per molecule doubles.
D) The pressure of the gas doubles.
E) The pressure of the gas becomes four times as large.
F) The internal energy of the gas is unchanged.
G) The volume of the gas doubles.`, ["B","C","D"]],
  ["sym", "multi", `A particle with charge q and mass m moves with speed v in a circle of radius r in a uniform magnetic field of magnitude B perpendicular to its velocity. Select all expressions that give the period T of the circular motion.
A) T = 2πr/v
B) T = 2πm/(qB)
C) T = 2πmv/(qB)
D) T = 2πmr/(qB)
E) T = 2πqB/m
F) T = πr/v`, ["A","B"]],
  ["num", "single", `The planet Mars has a mass of 6.42×10²³ kg and a radius of 3.39×10⁶ m. Take G = 6.674×10⁻¹¹ N·m²/kg² and neglect the atmosphere. What is the minimum speed with which an object must be launched from the surface to escape from Mars' gravity?
A) 2.51 km/s
B) 3.56 km/s
C) 5.03 km/s
D) 7.11 km/s
E) 11.2 km/s`, ["C"]],
];

// Twenty-ninth set: written by a neutral examiner prompt with 30 real past questions and the exam blueprints (as lab/gemini.js), style "combined" (two topics per question): blind 5 of 25 right, 6 wrong.
// Keys checked by an independent solver that did not see them (all 25 agreed). Questions still unanswered are left in on purpose.
const W29 = [
  ["num", "single", `A ball of mass 0.40 kg on a light string of length 0.60 m is swung in a vertical circle. At the highest point of the circle its speed is 3.0 m/s. Use g = 9.82 m/s². What is the tension in the string at the lowest point of the circle?
A) T = 2.07 N
B) T = 9.93 N
C) T = 17.8 N
D) T = 21.7 N
E) T = 25.6 N
F) T = 51.3 N`, ["E"]],
  ["num", "single", `The flash unit of a camera stores its energy in a 150 μF capacitor charged to 300 V. In a test, all the stored energy is dissipated as heat in a 0.50 g piece of copper wire with specific heat 385 J/(kg·K). By how much does the temperature of the wire rise?
A) ΔT = 0.0351 K
B) ΔT = 0.234 K
C) ΔT = 17.5 K
D) ΔT = 35.1 K
E) ΔT = 70.1 K
F) ΔT = 140 K`, ["D"]],
  ["num", "single", `A metal rod of length 0.40 m slides with constant speed 3.0 m/s along two horizontal, frictionless, parallel rails. The rails are connected at one end by a resistor of 2.0 Ω; the resistance of the rod and the rails can be neglected. The whole set-up is in a uniform vertical magnetic field of 0.50 T. What mechanical power must be supplied to keep the rod moving at constant speed?
A) P = 0.060 W
B) P = 0.090 W
C) P = 0.18 W
D) P = 0.36 W
E) P = 0.54 W
F) P = 1.8 W`, ["C"]],
  ["num", "single", `A planetary probe of mass 250 kg stands on the surface of a planet with mass 6.40×10²³ kg and radius 3.40×10⁶ m. Use G = 6.67×10⁻¹¹ N·m²/kg². Neglect the atmosphere and the rotation of the planet. What is the minimum kinetic energy the probe must be given at the surface to escape from the planet completely?
A) K = 1.26×10⁷ J
B) K = 1.57×10⁹ J
C) K = 3.14×10⁹ J
D) K = 6.28×10⁹ J
E) K = 8.35×10⁹ J`, ["C"]],
  ["num", "single", `Two cars collide on a level road: a 1500 kg car travelling at 20 m/s runs into the back of a stationary 1000 kg car. The cars lock together and skid on the road until they stop. The coefficient of kinetic friction between the tyres and the road is 0.60, and g = 9.82 m/s². How far do the locked cars skid?
A) d = 7.33 m
B) d = 12.2 m
C) d = 24.4 m
D) d = 33.9 m
E) d = 76.4 m`, ["B"]],
  ["num", "single", `A brick wall has area 60 m² and thickness 0.30 m, and its thermal conductivity is 0.50 W/(m·K). The temperature is 21 °C inside and −5 °C outside, and the situation is steady. A heat pump with coefficient of performance 3.5 delivers exactly the heat that is lost through the wall. What electrical power does the heat pump use?
A) P = 578 W
B) P = 743 W
C) P = 1040 W
D) P = 2600 W
E) P = 9100 W`, ["B"]],
  ["num", "single", `A battery of emf 24 V and negligible internal resistance is connected to a 4.0 Ω resistor in series with a parallel combination of a 12 Ω resistor and a 6.0 Ω resistor. The 6.0 Ω resistor is immersed in 0.200 kg of water (specific heat 4186 J/(kg·K)), and all the heat it produces goes into the water. How long does it take to heat the water by 5.0 K?
A) t = 43.6 s
B) t = 58.1 s
C) t = 116 s
D) t = 174 s
E) t = 349 s`, ["D"]],
  ["num", "single", `A hot-air balloon has an envelope with volume 2800 m³. The outside air has temperature 15 °C and pressure 1.013×10⁵ Pa. The air inside the envelope is heated to 100 °C at the same pressure. Treat air as an ideal gas with molar mass 0.0290 kg/mol, and use R = 8.314 J/(mol·K). What is the maximum total mass of envelope, basket and passengers that the balloon can lift?
A) m = 391 kg
B) m = 782 kg
C) m = 1.01×10³ kg
D) m = 1.56×10³ kg
E) m = 2.65×10³ kg
F) m = 3.43×10³ kg`, ["B"]],
  ["num", "single", `A solid cylinder of mass 3.0 kg starts from rest at the top of a ramp and rolls without slipping down to a horizontal table. The centre of the cylinder drops 0.90 m along the ramp. The cylinder then rolls off the edge of the table, which is 1.25 m above the floor, and falls to the floor. Use g = 9.82 m/s². What is the horizontal distance from the table edge to the point where the centre of the cylinder reaches floor level?
A) x = 1.22 m
B) x = 1.50 m
C) x = 1.73 m
D) x = 2.12 m
E) x = 3.43 m`, ["C"]],
  ["num", "single", `A pump lifts water from a lake through a pipe and discharges it into the open air from a pipe end of radius 1.00 cm, at a height of 10.0 m above the lake surface. The volume flow rate is 4.0 L/s. Neglect friction and assume the water is at rest at the lake surface. Use ρ = 1000 kg/m³ and g = 9.82 m/s². What is the power the pump must supply to the water?
A) P = 324 W
B) P = 393 W
C) P = 717 W
D) P = 1430 W
E) P = 5580 W`, ["C"]],
  ["num", "single", `A toy launcher contains a vertical spring with spring constant 800 N/m. The spring is compressed 0.20 m below its natural length with a ball of mass 0.50 kg resting on top. When released, the ball leaves the spring at the natural length. Use g = 9.82 m/s². How high above the natural-length position does the ball rise?
A) h = 1.63 m
B) h = 3.06 m
C) h = 3.26 m
D) h = 6.32 m
E) h = 6.52 m`, ["B"]],
  ["num", "single", `A delivery van of mass 1400 kg brakes from 108 km/h to rest. 60 % of its kinetic energy ends up as heat in its four steel brake discs, which share it equally. Each disc has mass 4.0 kg and specific heat 490 J/(kg·K). By how much does the temperature of the discs rise?
A) ΔT = 48.2 K
B) ΔT = 80.4 K
C) ΔT = 96.4 K
D) ΔT = 193 K
E) ΔT = 625 K`, ["A"]],
  ["num", "single", `In a cyclotron the uniform magnetic field is 1.50 T, and protons are extracted at a radius of 0.50 m. Treat the motion as non-relativistic, with proton mass 1.673×10⁻²⁷ kg and e = 1.602×10⁻¹⁹ C. What is the kinetic energy of the extracted protons?
A) K = 6.73 MeV
B) K = 13.5 MeV
C) K = 26.9 MeV
D) K = 53.9 MeV
E) K = 108 MeV`, ["C"]],
  ["num", "single", `A tiny charged oil droplet of mass 3.0×10⁻¹⁵ kg hangs at rest between two horizontal metal plates 1.0 cm apart, with a voltage of 920 V across them. The voltage is suddenly increased by 25 %, while the charge of the droplet does not change. Use g = 9.82 m/s². What is the initial acceleration of the droplet?
A) a = 0
B) a = 1.96 m/s², upward
C) a = 2.46 m/s², downward
D) a = 2.46 m/s², upward
E) a = 7.37 m/s², upward
F) a = 9.82 m/s², upward
G) a = 12.3 m/s², upward`, ["D"]],
  ["num", "single", `A golf ball is struck from the ground with speed 35.0 m/s at an angle of 40° above the horizontal. Neglect air resistance and use g = 9.82 m/s². What is the speed of the ball when it is 10.0 m above the ground?
A) v = 17.6 m/s
B) v = 26.8 m/s
C) v = 32.1 m/s
D) v = 35.0 m/s
E) v = 37.7 m/s`, ["C"]],
  ["num", "single", `One end of a copper rod with cross-sectional area 1.0 cm² and length 0.50 m is kept at 450 K and the other end at 300 K. The thermal conductivity of copper is 385 W/(m·K). Heat flows steadily through the rod and the sides are insulated. At what rate is entropy produced in the rod and the two reservoirs together?
A) dS/dt = 0.0128 W/K
B) dS/dt = 0.0257 W/K
C) dS/dt = 0.0385 W/K
D) dS/dt = 0.0449 W/K
E) dS/dt = 0.0770 W/K`, ["A"]],
  ["sym", "single", `A light string is wound around a solid disc-shaped pulley of mass M and radius R that rotates without friction about its fixed horizontal axis. A block of mass m hangs from the free end of the string and is released from rest. The string does not slip on the pulley. What is the acceleration of the block?
A) a = g
B) a = mg/(m + M)
C) a = mg/(2m + M)
D) a = 2mg/(2m + M)
E) a = mg/(m + 2M)
F) a = 2mg/(m + 2M)
G) a = (2m + M)g/(2m)
H) a = (m + M)g/(2m)`, ["D"]],
  ["sym", "single", `A metal rod of mass m and length L slides without friction down two parallel conducting rails that are inclined at angle θ to the horizontal and connected at the bottom by a resistor R (the resistance of rod and rails is negligible). There is a uniform vertical magnetic field B. The rod stays perpendicular to the rails. What is the terminal speed of the rod?
A) v = mgR sinθ/(B²L²)
B) v = mgR sinθ/(B²L² cosθ)
C) v = mgR sinθ/(B²L² cos²θ)
D) v = mgR cosθ/(B²L² sin²θ)
E) v = mgR tanθ/(B²L²)
F) v = mgR cos²θ/(B²L² sinθ)
G) v = mgR sinθ cos²θ/(B²L²)
H) v = mgR/(B²L² cos²θ)`, ["C"]],
  ["sym", "single", `A satellite orbits just above the surface of a planet of uniform density ρ, so that its orbital radius is essentially the radius of the planet. G is the gravitational constant. What is the orbital period of the satellite?
A) T = √(3π/(Gρ))
B) T = √(3/(4πGρ))
C) T = √(4π/(3Gρ))
D) T = √(3π/(2Gρ))
E) T = √(π/(Gρ))
F) T = √(6π/(Gρ))
G) T = √(3π/(GρR))`, ["A"]],
  ["sym", "single", `A vertical cylinder closed by a frictionless piston of mass M and cross-sectional area A contains an ideal gas. The space above the piston is open to the atmosphere, with pressure p₀. In equilibrium the gas column has height h₀ and temperature T₀. The gas is now heated slowly until its temperature is T₁. How much work does the gas do on the piston?
A) W = (p₀A + Mg) h₀ (T₁ − T₀)/T₀
B) W = p₀A h₀ (T₁ − T₀)/T₀
C) W = Mg h₀ (T₁ − T₀)/T₀
D) W = (p₀A + Mg) h₀ T₁/T₀
E) W = (p₀A − Mg) h₀ (T₁ − T₀)/T₀
F) W = (p₀A + Mg) h₀ (T₁ − T₀)/T₁
G) W = (p₀A + Mg) h₀ ln(T₁/T₀)`, ["A"]],
  ["sym", "single", `A small block of mass m slides from rest down a frictionless curved track from height h and then moves along a horizontal frictionless surface, where it collides elastically head-on with a stationary block of mass 3m. After the collision the block of mass m moves back and slides up the same track. What maximum height does it reach?
A) h/16
B) h/9
C) h/8
D) h/4
E) h/3
F) h/2
G) 3h/4
H) h`, ["D"]],
  ["stat", "single", `A proton moves in a circle in a uniform magnetic field perpendicular to its velocity. Which statement is correct?
A) The magnetic force does positive work on the proton, so its kinetic energy increases.
B) The magnetic force does no work on the proton, so its kinetic energy stays constant.
C) The time for one full revolution increases when the speed of the proton increases.
D) The radius of the circle is the same for all speeds of the proton.
E) If the speed of the proton is doubled, the radius of the circle is halved.
F) The magnetic force on the proton is parallel to its velocity.
G) If the magnetic field strength is doubled, the time for one revolution is doubled.`, ["B"]],
  ["stat", "single", `An ideal gas in a thermally insulated cylinder is compressed slowly and reversibly by a piston. Which statement is correct?
A) The temperature of the gas stays constant.
B) The entropy of the gas increases.
C) The entropy of the gas is unchanged.
D) The entropy of the surroundings decreases.
E) The internal energy of the gas decreases.
F) The gas absorbs heat from its surroundings.
G) The entropy of the universe increases.`, ["C"]],
  ["stat", "single", `A battery with emf ε and internal resistance r is connected to an external resistor of variable resistance R. Which statement is correct?
A) The terminal voltage of the battery equals ε for every value of R.
B) The power dissipated in R is greatest when R = r.
C) The current in the circuit is greatest when R = r.
D) The power dissipated in R increases steadily as R increases.
E) When R = r, the terminal voltage of the battery is zero.
F) When R = r, all the power delivered by the battery is dissipated in R.
G) The power dissipated in R is greatest when R is much larger than r.`, ["B"]],
  ["stat", "single", `A small boat floats in a swimming pool with an iron anchor lying in the boat. The anchor is thrown overboard and sinks to the bottom of the pool. What happens to the water level of the pool?
A) The water level rises.
B) The water level is unchanged, because the total mass of boat, anchor and water is the same.
C) The water level falls.
D) The water level first rises and then falls back to its original level.
E) The change cannot be determined unless the area of the pool is known.`, ["C"]],
];

// Thirtieth set (hold-out): written by a neutral examiner prompt with 30 real past questions and the exam blueprints (as lab/gemini.js), style "mixed", hold-out: blind 11 of 25 right, 1 wrong, and still 11 right, 1 wrong after the fixes for the three sets above.
// Keys checked by an independent solver that did not see them (all 25 agreed). Questions still unanswered are left in on purpose.
const X30 = [
  ["num", "single", `An electric kettle with a 2.0 kW heating element (all the heat goes into the water) contains 1.5 kg of water at 20 °C. How long does it take to heat the water to its boiling point and then boil away 0.10 kg of it? Use c = 4186 J/(kg·K) and Lv = 2.26 MJ/kg for water.
A) 3.03 min
B) 4.19 min
C) 6.07 min
D) 7.12 min
E) 12.1 min`, ["C"]],
  ["num", "single", `A house wall of area 12 m² consists of a layer of brick, 0.20 m thick (k = 0.70 W/(m·K)), followed by a layer of insulation, 0.080 m thick (k = 0.040 W/(m·K)). The inside is 20 K warmer than the outside, and the heat flow is steady. What is the rate of heat loss through the wall?
A) 105 W
B) 120 W
C) 317 W
D) 840 W
E) 960 W`, ["A"]],
  ["num", "single", `A spherical black body of radius 5.0 cm has a surface temperature of 800 K. It hangs in a large room whose walls are at 500 K and also behave as a black body. What is the net power radiated by the sphere? Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴).
A) 14.4 W
B) 155 W
C) 618 W
D) 730 W
E) 2.47 kW`, ["C"]],
  ["num", "single", `A 1000 kg car travelling east at 20 m/s collides at a right angle with a 1500 kg van travelling north at 12 m/s, and the two vehicles stick together. What is their speed immediately after the collision?
A) 7.2 m/s
B) 8.0 m/s
C) 10.8 m/s
D) 15.2 m/s
E) 16.0 m/s
F) 23.3 m/s`, ["C"]],
  ["num", "single", `By conduction through a copper rod, 1500 J of heat flows from a large reservoir at 450 K to a large reservoir at 300 K. The rod itself is in a steady state and does not change. What is the total change in entropy of the two reservoirs?
A) −1.67 J/K
B) 1.67 J/K
C) 3.33 J/K
D) 5.00 J/K
E) 8.33 J/K`, ["B"]],
  ["num", "single", `An ideal (Carnot) heat pump keeps a house at 21 °C when the outdoor temperature is −4 °C. The house needs 15 kW of heating. What electrical power must the heat pump use?
A) 0.64 kW
B) 1.27 kW
C) 1.39 kW
D) 2.55 kW
E) 12.7 kW
F) 17.9 kW`, ["B"]],
  ["num", "single", `A metal rod of length 0.40 m rests across two horizontal rails that are joined by a resistor of 0.50 Ω. A uniform magnetic field of 0.25 T is perpendicular to the plane of the rails. The rod is pulled along the rails at a constant speed of 3.0 m/s. The resistance of the rod and rails and all friction can be neglected. What pulling force is needed?
A) 0.030 N
B) 0.060 N
C) 0.12 N
D) 0.15 N
E) 0.30 N`, ["B"]],
  ["num", "single", `A uniform disc-shaped turntable of mass 4.0 kg and radius 0.30 m spins freely about its vertical axis at 2.0 revolutions per second. A 1.0 kg lump of clay is dropped onto the rim of the turntable and sticks there. What is the angular speed afterwards?
A) 0.67 rev/s
B) 1.00 rev/s
C) 1.33 rev/s
D) 1.60 rev/s
E) 2.00 rev/s`, ["C"]],
  ["num", "single", `A planet has 6.0 times the mass and twice the radius of the Earth. An astronaut of mass 70 kg stands on its surface. What is the astronaut's weight there? On Earth g = 9.82 m/s².
A) 516 N
B) 687 N
C) 1.03 kN
D) 2.06 kN
E) 4.12 kN`, ["C"]],
  ["num", "single", `A small sphere of mass 2.0 g and charge +3.0 μC hangs from an insulating thread in a uniform horizontal electric field of 5.0 kN/C. In equilibrium, what angle does the thread make with the vertical? Use g = 9.82 m/s².
A) 20.9°
B) 37.4°
C) 40.2°
D) 49.8°
E) 52.6°`, ["B"]],
  ["num", "single", `An alpha particle (mass 6.64 × 10⁻²⁷ kg, charge +2e, e = 1.602 × 10⁻¹⁹ C) moves at 2.0 × 10⁶ m/s perpendicular to a uniform magnetic field of 0.50 T. What is the radius of its circular path?
A) 2.07 cm
B) 4.15 cm
C) 8.29 cm
D) 16.6 cm
E) 33.2 cm`, ["C"]],
  ["num", "single", `A 12 V battery with internal resistance 0.50 Ω is connected to a 1.5 Ω resistor in series with a parallel combination of a 3.0 Ω resistor and a 6.0 Ω resistor. What power is dissipated in the 3.0 Ω resistor?
A) 6.0 W
B) 12 W
C) 15.7 W
D) 27 W
E) 36 W`, ["B"]],
  ["num", "single", `Water flows through a horizontal pipe of diameter 6.0 cm with speed 2.0 m/s and pressure 150 kPa. The pipe then narrows to a diameter of 3.0 cm. What is the pressure in the narrow section? The density of water is 1000 kg/m³ and viscosity is negligible.
A) 30 kPa
B) 90 kPa
C) 120 kPa
D) 144 kPa
E) 180 kPa`, ["C"]],
  ["num", "single", `A block of mass 0.40 kg hangs at rest from a vertical spring and stretches it by 5.0 cm. The block is then pulled down a little and released, so that it oscillates vertically. What is the period of the oscillation? Use g = 9.82 m/s².
A) 0.0714 s
B) 0.317 s
C) 0.448 s
D) 0.634 s
E) 4.48 s`, ["C"]],
  ["num", "single", `Nitrogen gas (N₂, molar mass 28.0 g/mol) is at 27 °C. Treat it as an ideal gas. What is the root-mean-square speed of its molecules? Use R = 8.314 J/(mol·K).
A) 16.4 m/s
B) 155 m/s
C) 299 m/s
D) 476 m/s
E) 517 m/s`, ["E"]],
  ["num", "single", `A 1500 kg car drives up a straight road inclined at 6.0° to the horizontal at a constant speed of 20 m/s. The total of air resistance and rolling resistance is 400 N. What power must the engine deliver to the wheels? Use g = 9.82 m/s².
A) 11.1 kW
B) 30.8 kW
C) 38.8 kW
D) 77.6 kW
E) 301 kW`, ["C"]],
  ["sym", "single", `A stone is released from rest at a height h above the ground. Air resistance can be neglected. How long does the stone take to fall the last half of the height, from h/2 down to the ground?
A) √(h/(2g))
B) √(h/g)
C) (√2 − 1)√(h/g)
D) (√2 − 1)√(2h/g)
E) (√2 + 1)√(h/g)`, ["C"]],
  ["sym", "single", `A bullet of mass m moving at speed v hits a block of mass M that is at rest on a frictionless horizontal surface, and embeds itself in the block. What fraction of the bullet's initial kinetic energy is converted to other forms of energy in the collision?
A) m/(m + M)
B) 1/2
C) m/M
D) M/(m + M)
E) (M − m)/(M + m)`, ["D"]],
  ["sym", "single", `A Carnot engine operates between a hot reservoir at temperature Th and a cold reservoir at temperature Tc (absolute temperatures). In each cycle it delivers work W. How much heat is rejected to the cold reservoir per cycle?
A) W·Tc/Th
B) W·Th/(Th − Tc)
C) W·Tc/(Th − Tc)
D) W·(Th − Tc)/Tc
E) W·(Th − Tc)/Th`, ["C"]],
  ["sym", "single", `A metal rod of mass m and length L slides without friction down two long vertical parallel rails that are connected at the top by a resistor R. A uniform horizontal magnetic field B is perpendicular to the plane of the rails. The resistance of rod and rails can be neglected, and the rod stays horizontal. What is the terminal speed of the rod?
A) mgR/(BL)
B) mgR/(B²L²)
C) mg/(B²L²R)
D) mgBL/R
E) 2mgR/(B²L²)`, ["B"]],
  ["sym", "single", `A uniform solid disc of mass M and radius R can rotate freely about a fixed horizontal axle through its centre. A light string is wound around its rim and carries a block of mass m, which is released and falls. What is the acceleration of the block?
A) g
B) mg/(m + M)
C) mg/(m + 2M)
D) 2mg/(2m + M)
E) mg/(2m + M)`, ["D"]],
  ["stat", "single", `The north pole of a bar magnet is moved towards a closed circular conducting ring, along the axis of the ring. Looking at the ring from the side where the magnet is, which statement is correct?
A) The induced current is clockwise and the ring is attracted towards the magnet.
B) The induced current is clockwise and the ring is repelled by the magnet.
C) The induced current is counter-clockwise and the ring is repelled by the magnet.
D) The induced current is counter-clockwise and the ring is attracted towards the magnet.
E) There is no induced current, since the magnet does not touch the ring.
F) There is no induced current, since the magnet's field does not pass through the wire of the ring.`, ["C"]],
  ["stat", "single", `Which statement about thermal radiation from an object is correct?
A) An object at the same temperature as its surroundings emits no radiation.
B) Doubling the absolute temperature of a black body increases the power it radiates by a factor 4.
C) A good absorber of radiation at a given wavelength is a poor emitter at that wavelength.
D) Doubling the absolute temperature of a black body increases the power it radiates by a factor 16.
E) The radiated power is proportional to the fourth power of the temperature in °C.
F) Thermal radiation can only travel through a material medium.`, ["D"]],
  ["stat", "single", `A person stands on a bathroom scale in an elevator that is moving upwards and slowing down as it approaches the top floor. How does the reading of the scale (the normal force) compare with the person's weight mg?
A) It is greater than mg, because the elevator is moving upwards.
B) It is less than mg, because the acceleration is directed downwards.
C) It is equal to mg, because the velocity is directed upwards.
D) It is zero, because the person is weightless while slowing down.
E) It cannot be determined without knowing the person's mass.`, ["B"]],
  ["stat", "single", `An electron is released from rest in a region with a static electric field. Which statement is correct?
A) It moves in the direction of the field, towards lower electric potential.
B) It moves opposite to the field, towards lower electric potential, and its potential energy decreases.
C) It moves opposite to the field, towards higher electric potential, and its potential energy increases.
D) It remains at rest, because it starts with zero speed.
E) It moves opposite to the field, towards higher electric potential, and its potential energy decreases.
F) It moves in the direction of the field, towards higher electric potential.`, ["E"]],
];

// Thirty-first set: written by a neutral examiner prompt with 30 real past questions and the exam blueprints (as lab/gemini.js), style "danish" (written in Danish): blind 7 of 25 right, 5 wrong.
// Keys checked by an independent solver that did not see them (all 25 agreed). Questions still unanswered are left in on purpose.
const Y31 = [
  ["num", "single", `Jupiters måne Io bevæger sig i en cirkulær bane med radius 4.22×10⁸ m omkring Jupiter, hvis masse er 1.90×10²⁷ kg. Gravitationskonstanten er G = 6.674×10⁻¹¹ N m²/kg². Hvad er Ios omløbstid?
A) T = 6.76 timer
B) T = 13.5 timer
C) T = 21.2 timer
D) T = 42.5 timer
E) T = 85.0 timer
F) T = 170 timer`, ["D"]],
  ["num", "single", `På en fiktiv, atmosfærefri planet med massen 4.8×10²³ kg og radius 3.4×10⁶ m skydes en sonde lodret op fra overfladen. Hvilken mindste starthastighed skal sonden have for aldrig at vende tilbage? Brug G = 6.674×10⁻¹¹ N m²/kg².
A) v = 2.17 km/s
B) v = 3.07 km/s
C) v = 4.34 km/s
D) v = 6.14 km/s
E) v = 8.68 km/s`, ["C"]],
  ["sym", "single", `En kugle med massen m og hastigheden v rammer centralt og elastisk en stillestående kugle med massen 3m på en vandret, friktionsfri bane. Hvad er den første kugles hastighed u₁ efter stødet (positiv i retning af v)?
A) u₁ = −v
B) u₁ = −v/2
C) u₁ = −v/4
D) u₁ = 0
E) u₁ = v/4
F) u₁ = v/2
G) u₁ = v`, ["B"]],
  ["num", "single", `En tennisbold med massen 57 g rammer en væg vinkelret med hastigheden 30 m/s og preller tilbage med hastigheden 22 m/s. Kontakten varer 5.0 ms. Hvad er den gennemsnitlige kraft fra væggen på bolden?
A) F = 91 N
B) F = 251 N
C) F = 342 N
D) F = 593 N
E) F = 1.19 kN`, ["D"]],
  ["num", "single", `En massiv trækube med sidelængden 20 cm og massen 5.2 kg flyder i ferskvand (ρ = 1000 kg/m³). Hvor stor en ekstra masse skal man mindst lægge oven på kuben, for at den netop er helt under vandet?
A) 1.4 kg
B) 2.8 kg
C) 5.2 kg
D) 5.6 kg
E) 8.0 kg`, ["B"]],
  ["num", "single", `Et batteri med emk 9.0 V og indre modstand 0.50 Ω kobles til to modstande på 4.0 Ω og 6.0 Ω i parallel. Hvad er strømmen gennem 6.0 Ω-modstanden?
A) I = 1.24 A
B) I = 1.50 A
C) I = 1.86 A
D) I = 3.10 A
E) I = 3.75 A`, ["A"]],
  ["num", "single", `To glødepærer, mærket 60 W og 100 W ved 230 V, kobles i serie til en 230 V-forsyning. Antag, at pærernes modstande er konstante og lig værdierne ved mærkeeffekt. Hvilken effekt afsættes i 60 W-pæren?
A) P = 14.1 W
B) P = 23.4 W
C) P = 37.5 W
D) P = 60 W
E) P = 100 W
F) P = 160 W`, ["B"]],
  ["sym", "single", `En ledende stang med længden l glider med konstant hastighed v langs to parallelle skinner i et homogent magnetfelt B vinkelret på skinnernes plan. Skinnerne er forbundet i den ene ende med en modstand R. Stang og skinner har ingen modstand, og der er ingen friktion. Hvilken kraft skal trække i stangen for at holde hastigheden konstant?
A) F = Blv/R
B) F = B²lv/R
C) F = B²l²v/R
D) F = B²l²v²/R
E) F = Bl²v/R
F) F = 2B²l²v/R
G) F = B²l²/(vR)`, ["C"]],
  ["num", "single", `En rektangulær lederslynge med sider på 8.0 cm og 12 cm og modstanden 0.30 Ω ligger vinkelret på et homogent magnetfelt på 0.80 T. Feltet aftager jævnt til nul i løbet af 40 ms. Hvor stor er den inducerede strøm?
A) I = 0.064 A
B) I = 0.32 A
C) I = 0.64 A
D) I = 1.28 A
E) I = 6.4 A`, ["C"]],
  ["num", "single", `En massiv, homogen skive med massen 12 kg og radius 0.30 m kan rotere frit om sin akse. Et reb viklet om randen trækkes tangentielt med den konstante kraft 20 N i 3.0 s, startende fra hvile. Hvad er skivens vinkelhastighed efter 3.0 s?
A) ω = 16.7 rad/s
B) ω = 33.3 rad/s
C) ω = 66.7 rad/s
D) ω = 111 rad/s
E) ω = 222 rad/s`, ["B"]],
  ["num", "single", `En legepladskarrusel kan beskrives som en skive med inertimomentet 150 kg m² omkring aksen og roterer med vinkelhastigheden 1.2 rad/s. Et barn på 30 kg, der løber radialt ind mod karrusellen og dermed ikke har drejningsmoment om aksen, hopper op på kanten 2.0 m fra aksen. Hvad er karrusellens vinkelhastighed lige efter?
A) ω = 0.29 rad/s
B) ω = 0.67 rad/s
C) ω = 0.86 rad/s
D) ω = 1.0 rad/s
E) ω = 1.2 rad/s`, ["B"]],
  ["sym", "single", `En homogen stang med længden L og massen M kan dreje friktionsfrit om en vandret akse gennem et punkt L/4 fra den ene ende. Stangen slippes fra hvile i vandret stilling. Hvad er vinkelaccelerationen lige efter slippet?
A) α = g/L
B) α = 3g/(4L)
C) α = 6g/(7L)
D) α = 3g/(2L)
E) α = 12g/(7L)
F) α = 3g/L
G) α = 12g/(5L)`, ["E"]],
  ["num", "single", `Hvad er rod-mean-square-hastigheden for heliumatomer (molmasse 4.00 g/mol) ved 20 °C? Brug R = 8.314 J/(mol K).
A) v = 353 m/s
B) v = 781 m/s
C) v = 1.10 km/s
D) v = 1.35 km/s
E) v = 1.91 km/s`, ["D"]],
  ["sym", "single", `Et lod med massen m hænger i en lodret fjeder og forlænger den med d i ligevægt. Hvad er svingningstiden for små lodrette svingninger?
A) T = 2π√(g/d)
B) T = π√(d/g)
C) T = 2π√(mg/d)
D) T = 2π√(d/g)
E) T = 2π√(2d/g)`, ["D"]],
  ["num", "single", `Et legeme med massen 0.50 kg er fastgjort til en vandret fjeder med fjederkonstanten 200 N/m og svinger friktionsfrit med amplituden 6.0 cm. Hvad er legemets hastighed, når det er 3.0 cm fra ligevægtspunktet?
A) v = 0.52 m/s
B) v = 0.60 m/s
C) v = 1.04 m/s
D) v = 1.20 m/s
E) v = 2.08 m/s`, ["C"]],
  ["num", "single", `En kondensator på 2.0 μF oplades til 100 V, og batteriet frakobles derefter. Pladerummet fyldes herefter helt med et dielektrikum med relativ permittivitet 3.0. Hvad er den lagrede energi efter indsættelsen?
A) U = 1.11 mJ
B) U = 3.33 mJ
C) U = 5.00 mJ
D) U = 10.0 mJ
E) U = 30.0 mJ`, ["B"]],
  ["sym", "single", `En lille partikel med massen m og ladningen +q svæver i ro mellem to vandrette, parallelle plader med afstanden d. Hvilken spænding skal der være over pladerne?
A) V = mg/(qd)
B) V = mgq/d
C) V = qd/(mg)
D) V = mgd/q
E) V = mgd/(2q)
F) V = 2mgd/q`, ["D"]],
  ["num", "single", `En lige ledning med længden 0.60 m fører strømmen 8.0 A og danner vinklen 30° med et homogent magnetfelt på 0.35 T. Hvad er størrelsen af kraften på ledningen?
A) F = 0.42 N
B) F = 0.84 N
C) F = 1.45 N
D) F = 1.68 N
E) F = 3.36 N`, ["B"]],
  ["num", "single", `En α-partikel (masse 6.64×10⁻²⁷ kg, ladning +2e, hvor e = 1.602×10⁻¹⁹ C) bevæger sig med hastigheden 3.0×10⁶ m/s vinkelret på et homogent magnetfelt på 0.40 T. Hvad er radius i partiklens cirkelbane?
A) r = 3.89 cm
B) r = 7.77 cm
C) r = 15.5 cm
D) r = 31.1 cm
E) r = 62.2 cm`, ["C"]],
  ["num", "single", `En bil med massen 1200 kg kører med konstant hastighed 20 m/s op ad en vej med hældningen 5.0° i forhold til vandret. Den samlede modstandskraft (luft og rulning) er 400 N. Hvilken effekt skal motoren aflevere til hjulene?
A) P = 8.00 kW
B) P = 14.3 kW
C) P = 20.5 kW
D) P = 28.5 kW
E) P = 57.1 kW
F) P = 243 kW`, ["D"]],
  ["num", "single", `Et stykke kobber med massen 150 g og temperaturen 200 °C lægges i 0.40 kg vand ved 20 °C i et velisoleret kar, hvis varmekapacitet kan ignoreres. Specifik varmekapacitet er 385 J/(kg K) for kobber og 4186 J/(kg K) for vand. Hvad er sluttemperaturen?
A) 26.0 °C
B) 55.5 °C
C) 66.2 °C
D) 69.1 °C
E) 110 °C`, ["A"]],
  ["stat", "single", `En fast, tæt lukket beholder med en ideal gas opvarmes, så temperaturen stiger med 50 K. Beholderens volumen er konstant. Hvilket udsagn er korrekt?
A) Gassen udfører positivt arbejde på omgivelserne, og ΔU = 0.
B) Gassen udfører intet arbejde, og al den tilførte varme øger den indre energi.
C) Gassen udfører intet arbejde, og den indre energi er uændret.
D) Trykket er konstant, fordi volumenet er konstant.
E) Den tilførte varme er lig med det arbejde, gassen udfører.
F) Gassens indre energi falder, fordi trykket stiger.`, ["B"]],
  ["stat", "single", `En astronaut svæver vægtløst inde i en rumstation, der kredser i en cirkulær bane omkring Jorden. Hvilket udsagn forklarer det korrekt?
A) Tyngdekraften fra Jorden er nul i den højde.
B) Astronauten er uden for Jordens tyngdefelt.
C) Tyngdekraften opvejes af en lige stor kraft fra stationens motorer.
D) Astronaut og station er i frit fald med samme acceleration, så der er ingen normalkraft imellem dem.
E) Der er ingen luftmodstand i rummet, så astronauten falder ikke.
F) Tyngdeaccelerationen er mindre ved stationen end ved overfladen, så astronauten vejer intet.`, ["D"]],
  ["stat", "single", `Et glødende legeme udsender varmestråling. Dets absolutte temperatur fordobles, mens overfladeareal og emissivitet er uændrede. Hvilket udsagn er korrekt?
A) Den udstrålede effekt fordobles.
B) Den udstrålede effekt bliver 4 gange så stor.
C) Den udstrålede effekt bliver 8 gange så stor.
D) Den udstrålede effekt bliver 16 gange så stor.
E) Den udstrålede effekt er uændret.
F) Den udstrålede effekt bliver 32 gange så stor.`, ["D"]],
  ["stat", "single", `En pladekondensator med vakuum mellem pladerne er tilsluttet et batteri med konstant spænding. Uden at afbryde batteriet fordobles afstanden mellem pladerne. Hvilket udsagn er korrekt?
A) Kapaciteten fordobles.
B) Kapaciteten halveres, og ladningen er uændret.
C) Kapaciteten er uændret, og spændingen halveres.
D) Kapaciteten halveres, og ladningen fordobles.
E) Kapaciteten halveres, og ladningen på pladerne halveres.
F) Feltstyrken mellem pladerne er uændret.
G) Den lagrede energi fordobles.`, ["E"]],
];

// Thirty-second set: written by a neutral examiner prompt with 30 real past questions and the exam blueprints (as lab/gemini.js), style "hard": blind 6 of 25 right, 4 wrong.
// Keys checked by an independent solver that did not see them (all 25 agreed). Questions still unanswered are left in on purpose.
const Z32 = [
  ["num", "single", `Two moles of a monatomic ideal gas, initially at 300 K, are first heated at constant volume until the absolute temperature has doubled, and then expanded at constant pressure until the volume has doubled. Use R = 8.314 J/(mol·K).
How much heat does the gas absorb in total?
A) Q = 9.98 kJ
B) Q = 22.4 kJ
C) Q = 24.9 kJ
D) Q = 32.4 kJ
E) Q = 37.4 kJ
F) Q = 64.8 kJ`, ["D"]],
  ["num", "single", `A space agency wants to know at what temperature hydrogen molecules (H₂, molar mass 2.02 g/mol) would have an rms speed equal to the escape speed from the Moon, 2.38 km/s. Use R = 8.314 J/(mol·K).
What is that temperature?
A) T = 229 K
B) T = 459 K
C) T = 540 K
D) T = 917 K
E) T = 1.38 × 10³ K
F) T = 4.59 × 10⁵ K`, ["B"]],
  ["num", "single", `A horizontal metal rod of mass 50.0 g and length 0.300 m slides without friction down two vertical conducting rails, always staying horizontal and in contact with the rails. A uniform horizontal magnetic field of 0.800 T is perpendicular to the plane of the rails. The rod, rails and a resistor close the circuit, and the total resistance of the circuit is 0.0600 Ω (self-inductance is negligible). Use g = 9.82 m/s².
What is the terminal speed of the rod?
A) v = 0.123 m/s
B) v = 0.153 m/s
C) v = 0.511 m/s
D) v = 1.02 m/s
E) v = 8.53 m/s`, ["C"]],
  ["num", "single", `An isolated parallel-plate capacitor with an air gap of width d has been charged to 120 V and is then disconnected from the battery. A slab of dielectric with κ = 4.0 and thickness d/2, with the same area as the plates, is slid into the gap and fills one half of the gap thickness (the other half stays air).
What is the potential difference across the capacitor afterwards?
A) V = 30.0 V
B) V = 48.0 V
C) V = 60.0 V
D) V = 75.0 V
E) V = 120 V
F) V = 192 V`, ["D"]],
  ["num", "single", `A car of mass 1200 kg climbs a straight road inclined at 5.00° to the horizontal at constant speed. The engine delivers a useful power of 40.0 kW to the wheels, and air drag plus rolling resistance together amount to a constant force of 450 N. Use g = 9.82 m/s².
What is the speed of the car?
A) v = 3.28 m/s
B) v = 13.5 m/s
C) v = 27.1 m/s
D) v = 38.9 m/s
E) v = 69.3 m/s`, ["C"]],
  ["num", "single", `A battery with emf 18.0 V and internal resistance 1.00 Ω is connected to a resistor R₁ = 4.00 Ω in series with a parallel combination of R₂ = 6.00 Ω and R₃ = 12.0 Ω.
How much power is dissipated in R₃?
A) P = 2.67 W
B) P = 5.33 W
C) P = 6.75 W
D) P = 10.7 W
E) P = 16.0 W
F) P = 48.0 W`, ["B"]],
  ["num", "single", `A block of mass m₁ = 5.00 kg lies on a plane inclined at 30.0° to the horizontal. The coefficient of kinetic friction between block and plane is 0.200. A light string runs from the block parallel to the incline, over a frictionless massless pulley at the top edge, and down to a hanging block of mass m₂ = 4.00 kg. The system is released from rest. Use g = 9.82 m/s².
What is the tension in the string while the blocks move?
A) T = 24.6 N
B) T = 29.0 N
C) T = 32.7 N
D) T = 36.5 N
E) T = 39.3 N
F) T = 49.1 N`, ["D"]],
  ["num", "single", `A rectangular coil of 50 turns measures 4.00 cm by 6.00 cm and carries a current of 0.800 A. It is held in a uniform magnetic field of 0.300 T so that the plane of the coil makes an angle of 30.0° with the field direction. The moment of inertia of the coil about its axis of rotation (perpendicular to the field, through its centre) is 3.00 × 10⁻⁴ kg·m².
What is the magnitude of the angular acceleration of the coil at the instant it is released from rest?
A) α = 48.0 rad/s²
B) α = 83.1 rad/s²
C) α = 96.0 rad/s²
D) α = 166 rad/s²
E) α = 192 rad/s²`, ["B"]],
  ["num", "single", `A spherical heating element of radius 2.00 cm, emissivity 0.800 and surface temperature 1200 K is placed in a large furnace whose walls are at 700 K. Use σ = 5.670 × 10⁻⁸ W/(m²·K⁴).
What is the net power the element radiates?
A) P = 14.3 W
B) P = 104 W
C) P = 418 W
D) P = 473 W
E) P = 523 W
F) P = 1.67 kW`, ["C"]],
  ["num", "single", `A comet orbits the Sun with a period of 50.0 years and its closest distance to the Sun is 4.00 AU (1 AU is the mean Earth–Sun distance, and Earth's period is 1.00 year).
What is the comet's greatest distance from the Sun?
A) r = 9.57 AU
B) r = 13.6 AU
C) r = 17.6 AU
D) r = 23.1 AU
E) r = 27.1 AU
F) r = 50.0 AU`, ["D"]],
  ["num", "single", `A 2.00 kg block of copper at 400 K is brought into thermal contact with a 1.00 kg block of copper at 300 K. The two blocks are thermally isolated from the surroundings. The specific heat capacity of copper is 385 J/(kg·K) and may be taken as constant.
What is the total change in entropy of the two blocks when they have reached thermal equilibrium?
A) ΔS = −43.5 J/K
B) ΔS = 0
C) ΔS = 5.13 J/K
D) ΔS = 10.3 J/K
E) ΔS = 21.4 J/K
F) ΔS = 246 J/K`, ["D"]],
  ["num", "single", `A boat can move at 3.00 m/s relative to the water in a river that flows at 2.00 m/s and is 120 m wide. The fastest possible crossing is made by pointing the boat straight across. A second crossing is made by steering so that the boat arrives at the point on the opposite bank directly across from the starting point.
How much longer does the second crossing take than the fastest possible crossing?
A) Δt = 13.7 s
B) Δt = 20.0 s
C) Δt = 29.7 s
D) Δt = 40.0 s
E) Δt = 53.7 s
F) Δt = 80.0 s`, ["A"]],
  ["num", "single", `A U-shaped tube open at both ends contains mercury (density 13 600 kg/m³) at the bottom. The left arm contains a 30.0 cm high column of water (1000 kg/m³) above the mercury surface in that arm. The right arm contains oil (850 kg/m³) above the mercury surface in that arm, and the free surfaces of the water and of the oil are at the same height.
How much higher is the mercury surface in the right arm than in the left arm?
A) Δh = 1.76 mm
B) Δh = 3.31 mm
C) Δh = 3.53 mm
D) Δh = 7.06 mm
E) Δh = 22.1 mm
F) Δh = 35.3 mm`, ["C"]],
  ["num", "single", `An electron enters, midway between two long horizontal parallel plates, with a velocity of 3.00 × 10⁷ m/s parallel to the plates. The plates are 5.00 cm long and 2.00 cm apart, and the potential difference between them is 50.0 V. Ignore gravity and edge effects. Use e = 1.602 × 10⁻¹⁹ C and m = 9.109 × 10⁻³¹ kg.
By how much has the electron been deflected sideways when it leaves the plates?
A) y = 0.153 mm
B) y = 0.305 mm
C) y = 0.611 mm
D) y = 1.22 mm
E) y = 2.44 mm`, ["C"]],
  ["num", "single", `A uniform rod of mass 2.00 kg and length 1.20 m can rotate in a vertical plane about a fixed horizontal axis through a point a distance of one quarter of the rod's length from one end. The rod is released from rest in the horizontal position. Use g = 9.82 m/s².
What is the magnitude of the force from the axis on the rod at the instant the rod passes through the vertical position?
A) F = 19.6 N
B) F = 27.0 N
C) F = 36.5 N
D) F = 49.1 N
E) F = 58.9 N`, ["C"]],
  ["num", "single", `A monatomic ideal gas goes through a cycle consisting of four steps: first the pressure is doubled at constant volume, then the volume is doubled at constant pressure, then the pressure is halved at constant volume, and finally the volume is halved at constant pressure, which returns the gas to its initial state.
What is the thermal efficiency of this cycle (net work divided by heat absorbed)?
A) e = 13.3 %
B) e = 15.4 %
C) e = 20.0 %
D) e = 22.2 %
E) e = 25.0 %
F) e = 75.0 %`, ["B"]],
  ["sym", "single", `A block of mass m is dropped from rest from a height h above the free end of a light vertical spring with spring constant k that stands on the floor. The block sticks to the spring and compresses it. Let x be the maximum compression of the spring (g is the acceleration of gravity, and energy losses are negligible).
Which expression gives x?
A) x = √(2mgh/k)
B) x = mg/k
C) x = [mg + √(m²g² + 2kmgh)]/k
D) x = [mg + √(m²g² + kmgh)]/k
E) x = [−mg + √(m²g² + 2kmgh)]/k
F) x = [mg + √(m²g² − 2kmgh)]/k
G) x = 2mg/k`, ["C"]],
  ["sym", "single", `A block of mass m slides from rest from a height h down a frictionless curved track and onto a frictionless horizontal surface, where it collides elastically and head-on with a block of mass 2m that is at rest. The block of mass 2m then slides up a second frictionless ramp.
What maximum height does the block of mass 2m reach on the ramp?
A) h/9
B) 2h/9
C) h/3
D) 4h/9
E) 2h/3
F) 8h/9
G) h`, ["D"]],
  ["sym", "single", `A parallel-plate capacitor in vacuum has plate area A and plate separation d. The plates carry the charges +Q and −Q, and the capacitor is not connected to anything. The plates are slowly pulled apart until the separation is 2d.
How much work must be done in pulling the plates apart?
A) W = Q²d/(ε₀A)
B) W = Q²d/(4ε₀A)
C) W = Q²d/(2ε₀A)
D) W = Q²/(2ε₀Ad)
E) W = 3Q²d/(4ε₀A)
F) W = ε₀AQ²/(2d)
G) W = Q²d/(8ε₀A)`, ["C"]],
  ["sym", "single", `A uniform solid disc of mass M and radius R lies on a horizontal surface and rolls without slipping. A constant horizontal force F is applied to the disc at its highest point, in the plane of the disc and perpendicular to its axis.
What is the acceleration of the centre of the disc?
A) F/(3M)
B) F/(2M)
C) 2F/(3M)
D) F/M
E) 4F/(3M)
F) 3F/(2M)
G) 2F/M
H) 4F/M`, ["E"]],
  ["sym", "single", `A thin uniform rod of mass m and length L hangs from a horizontal axis through a point at a distance L/4 from one end. It performs small oscillations about this axis in a vertical plane.
What is the period of oscillation?
A) T = 2π√(L/g)
B) T = 2π√(7L/(12g))
C) T = 2π√(2L/(3g))
D) T = 2π√(L/(3g))
E) T = 2π√(L/(12g))
F) T = 2π√(7L/(6g))
G) T = 2π√(L/(4g))`, ["B"]],
  ["stat", "single", `An ideal gas is compressed quasi-statically and adiabatically to half of its original volume.
Which of the following statements is correct?
A) The temperature of the gas decreases, because no heat is exchanged with the surroundings.
B) The internal energy of the gas is unchanged, because the heat exchanged is zero.
C) The entropy of the gas increases, because the gas is compressed to a smaller volume.
D) The internal energy of the gas increases, and the entropy of the gas stays constant.
E) The pressure of the gas exactly doubles.
F) The gas absorbs heat from its surroundings.
G) The entropy of the gas decreases, because the volume decreases.
H) The work done by the gas is positive.`, ["D"]],
  ["stat", "single", `A rectangular loop of wire lies in the plane of the page. A long straight wire lies in the same plane, to the right of the loop and parallel to its nearest side. The current in the straight wire flows toward the top of the page and is increasing with time.
Which of the following statements is correct?
A) The induced current in the loop is counter-clockwise, and the loop is attracted toward the wire.
B) The induced current in the loop is counter-clockwise, and the loop is pushed away from the wire.
C) The induced current in the loop is clockwise, and the loop is attracted toward the wire.
D) The induced current in the loop is clockwise, and the loop is pushed away from the wire.
E) The induced current in the loop is clockwise, and the net force on the loop is zero.
F) No current is induced, because the loop does not move.
G) No current is induced, because the net flux through the loop is zero.`, ["D"]],
  ["stat", "single", `A block hangs at rest from a vertical spring and is then set into oscillation with a certain amplitude. The same experiment is repeated with the same block and spring on the Moon, where the acceleration of gravity is smaller, using the same amplitude.
Which of the following statements is correct?
A) The period is longer on the Moon, because the weight is smaller.
B) The period is shorter on the Moon, because the weight is smaller.
C) The period is the same, and the equilibrium position of the block is higher (the spring is less stretched).
D) The period is the same, and the equilibrium position of the block is lower (the spring is more stretched).
E) The period is the same, and the equilibrium position of the block is the same.
F) The period is longer on the Moon, and the equilibrium position of the block is higher.`, ["C"]],
  ["stat", "single", `A small boat floats in a pond and carries a heavy steel anchor on board. The anchor is then thrown overboard and sinks to the bottom of the pond (the boat still floats).
What happens to the water level of the pond?
A) It rises, because the anchor adds its volume to the water in the pond.
B) It falls.
C) It stays the same, because the total mass of water, boat and anchor is unchanged.
D) It rises, because the boat is lighter and floats higher.
E) It falls only if the anchor is less dense than water.
F) It first falls and then returns to its original level.`, ["B"]],
];

// Thirty-third set: written by a neutral examiner prompt with 30 real past questions and the exam blueprints (as lab/gemini.js), style "multi" (about half several-answer): blind 5 of 25 right, 4 wrong.
// Keys checked by an independent solver that did not see them (all 25 agreed). Questions still unanswered are left in on purpose.
const A33 = [
  ["num", "single", `A train starts from rest and accelerates uniformly at 0.80 m/s² for 25 s. It then travels at constant speed for 60 s and finally brakes uniformly to a stop in 10 s. What is the total distance travelled?
A) 1.30 km
B) 1.45 km
C) 1.55 km
D) 1.80 km
E) 1.90 km`, ["C"]],
  ["num", "single", `A moon moves on a circular orbit of radius 4.2 × 10⁸ m around a planet, with an orbital period of 1.77 days. Use G = 6.674 × 10⁻¹¹ N·m²/kg². What is the mass of the planet?
A) 4.75 × 10²⁵ kg
B) 2.98 × 10²⁶ kg
C) 9.37 × 10²⁶ kg
D) 1.87 × 10²⁷ kg
E) 3.75 × 10²⁷ kg`, ["D"]],
  ["num", "multi", `A parallel-plate capacitor with vacuum between the plates has plate area 0.040 m² and plate separation 2.0 mm. It is charged by a 12 V battery, the battery is then disconnected, and the plates are slowly pulled apart to a separation of 6.0 mm. Use ε₀ = 8.854 × 10⁻¹² F/m. Select all correct answers.
A) The charge on the plates stays 2.12 nC.
B) The voltage across the plates becomes 36 V.
C) The capacitance becomes three times larger.
D) The stored energy increases from 12.7 nJ to 38.2 nJ.
E) The external force does 25.5 nJ of work on the plates.
F) The stored energy decreases to 4.25 nJ.
G) The electric field between the plates is unchanged.
H) The electric field between the plates becomes three times as large.`, ["A","B","D","E","G"]],
  ["num", "single", `A bucket of water is swung in a vertical circle of radius 0.80 m. Use g = 9.82 m/s². What is the minimum speed at the top of the circle at which the water just stays in the bucket?
A) 1.98 m/s
B) 2.80 m/s
C) 3.96 m/s
D) 5.60 m/s
E) 7.86 m/s`, ["B"]],
  ["num", "multi", `A block of mass 4.0 kg rests on a horizontal table, with kinetic friction coefficient 0.25 between block and table. It is connected by a light string over a frictionless pulley at the edge of the table to a hanging block of mass 6.0 kg. The system is released from rest. Use g = 9.82 m/s². Select all correct answers.
A) The acceleration of the blocks is 4.91 m/s².
B) The acceleration of the blocks is 5.89 m/s².
C) The string tension is 29.5 N.
D) The string tension is 23.6 N.
E) The string tension is 58.9 N.
F) The string tension is smaller than the weight of the hanging block.
G) The friction force on the block on the table is 9.82 N.
H) The friction force on the block on the table is 14.7 N.`, ["A","C","F","G"]],
  ["num", "single", `A uniform solid disc of mass 2.0 kg and radius 0.30 m can rotate freely about its central axis. A light string wound around its rim is pulled with a constant tension of 5.0 N. What is the angular acceleration of the disc?
A) 2.5 rad/s²
B) 8.3 rad/s²
C) 16.7 rad/s²
D) 33.3 rad/s²
E) 55.6 rad/s²`, ["C"]],
  ["sym", "single", `Two small spheres with masses m and 3m are attached to the two ends of a light rod of length L. What is the moment of inertia of the system about an axis perpendicular to the rod through the centre of mass of the system?
A) I = 1/4 mL²
B) I = 1/2 mL²
C) I = 3/4 mL²
D) I = mL²
E) I = 3/2 mL²
F) I = 3mL²`, ["C"]],
  ["num", "single", `A rectangular coil of 50 turns measuring 4.0 cm by 6.0 cm carries a current of 0.80 A in a uniform magnetic field of 0.25 T. The plane of the coil makes an angle of 30° with the field direction. What is the magnitude of the torque on the coil?
A) 4.16 × 10⁻⁴ N·m
B) 1.20 × 10⁻² N·m
C) 2.08 × 10⁻² N·m
D) 2.40 × 10⁻² N·m
E) 4.16 × 10⁻² N·m`, ["C"]],
  ["stat", "multi", `A long straight wire carries a steady current I. Select all correct answers.
A) The magnitude of the magnetic field at distance r from the wire is proportional to 1/r.
B) The magnetic field lines are straight lines parallel to the wire.
C) If the distance from the wire is doubled, the magnetic field becomes one quarter as large.
D) A charge at rest near the wire experiences no magnetic force from the wire.
E) A proton moving parallel to the current, in the same direction as the current, is pushed towards the wire.
F) An electron moving parallel to the current, in the same direction as the current, is pushed towards the wire.
G) The magnitude of the magnetic field depends on the material of the wire.
H) The direction of the field around the wire follows the right-hand rule, in circles around the wire.`, ["A","D","E","H"]],
  ["num", "multi", `2.0 mol of a monatomic ideal gas is heated at constant pressure from 300 K to 450 K. Use R = 8.314 J/(mol·K). Select all correct answers.
A) The gas does 2.49 kJ of work.
B) The internal energy of the gas increases by 3.74 kJ.
C) The heat added to the gas is 3.74 kJ.
D) The heat added to the gas is 6.24 kJ.
E) The work done by the gas is 6.24 kJ.
F) The heat added to the gas is 8.73 kJ.
G) The gas is compressed.`, ["A","B","D"]],
  ["num", "single", `A weather balloon holds 2.0 m³ of gas at 1.00 atm and 20 °C at ground level. At its maximum altitude the pressure is 0.30 atm and the temperature is −40 °C. Assume the amount of gas is unchanged and the balloon expands freely. What is the volume of the balloon at that altitude?
A) 0.754 m³
B) 2.65 m³
C) 5.30 m³
D) 6.67 m³
E) 8.38 m³`, ["C"]],
  ["num", "multi", `A copper block of mass 2.0 kg at 400 K is placed in thermal contact with a large heat reservoir at 300 K, and the block cools down to 300 K. The specific heat capacity of copper is 385 J/(kg·K). Select all correct answers.
A) The entropy of the block decreases by 222 J/K.
B) The entropy of the reservoir increases by 257 J/K.
C) The total entropy change of block and reservoir is +35.2 J/K.
D) The total entropy change is zero because energy is conserved.
E) The total entropy change is negative.
F) The process is irreversible.
G) The entropy of the block increases.
H) The reservoir loses 77.0 kJ of heat.`, ["A","B","C","F"]],
  ["num", "multi", `An 18 V battery of negligible internal resistance is connected to a 5.0 Ω resistor in series with a parallel combination of a 6.0 Ω resistor and a 12 Ω resistor. Select all correct answers.
A) The current from the battery is 2.0 A.
B) The voltage across the 5.0 Ω resistor is 10 V.
C) The current through the 12 Ω resistor is 1.0 A.
D) The current through the 6.0 Ω resistor is 1.33 A.
E) The voltage across the parallel combination is 18 V.
F) The 6.0 Ω resistor dissipates 6.0 W.
G) The battery delivers 36 W.
H) The equivalent resistance of the circuit is 23 Ω.`, ["A","B","D","G"]],
  ["num", "multi", `Two wires A and B are made of the same material. Wire A has length 2.0 m and diameter 1.0 mm. Wire B has length 6.0 m and diameter 3.0 mm. Select all correct answers.
A) RB = RA/3
B) RB = 3RA
C) RB = RA
D) RB = RA/9
E) With the same voltage across each wire, the current in B is three times the current in A.
F) With the same current through each wire, the voltage across B is one third of the voltage across A.
G) With the same voltage across each wire, the power dissipated in B is three times that in A.
H) With the same voltage across each wire, the power dissipated in B is one third of that in A.`, ["A","E","F","G"]],
  ["num", "single", `A flat rectangular coil of 40 turns measuring 3.0 cm by 5.0 cm rotates at a frequency of 50 Hz about an axis in its plane that is perpendicular to a uniform magnetic field of 0.20 T. What is the peak emf induced in the coil?
A) 0.0942 V
B) 0.600 V
C) 1.88 V
D) 3.77 V
E) 7.54 V`, ["D"]],
  ["num", "single", `At a certain point near an isolated point charge the electric potential is 90 V and the magnitude of the electric field is 150 V/m (the potential is zero at infinity). Use k = 8.99 × 10⁹ N·m²/C². What is the charge?
A) q = 1.5 nC
B) q = 3.0 nC
C) q = 6.0 nC
D) q = 12 nC
E) q = 17 nC`, ["C"]],
  ["num", "single", `A tennis ball of mass 58 g travels horizontally at 25 m/s towards a wall. It rebounds horizontally at 18 m/s. The contact with the wall lasts 6.0 ms. What is the magnitude of the average force from the wall on the ball?
A) 67.7 N
B) 174 N
C) 242 N
D) 416 N
E) 831 N`, ["D"]],
  ["num", "multi", `A ball is thrown vertically upwards from the ground with a speed of 18 m/s. Use g = 9.82 m/s² and neglect air resistance. At which times after the throw is the speed of the ball 10 m/s? Select all correct answers.
A) 0.815 s
B) 1.02 s
C) 1.83 s
D) 2.85 s
E) 3.67 s`, ["A","D"]],
  ["stat", "multi", `A heat engine operates between reservoirs at 500 K and 300 K. In each cycle it absorbs 600 J from the hot reservoir and exhausts 420 J to the cold reservoir. It completes 8 cycles per second. Select all correct answers.
A) The work done per cycle is 180 J.
B) The efficiency of the engine is 30 %.
C) The efficiency of the engine is 70 %.
D) The power output is 1.44 kW.
E) The heat absorbed from the hot reservoir per second is 600 W.
F) The heat exhausted per second is 3.36 kW.
G) The engine violates the second law because its efficiency exceeds the Carnot limit.
H) The efficiency of the engine is 75 % of the Carnot efficiency.`, ["A","B","D","F","H"]],
  ["stat", "multi", `A solid ice cube floats in a glass of pure water. Select all correct answers.
A) The buoyant force on the ice equals the weight of the ice.
B) The buoyant force on the ice is larger than its weight.
C) The volume of water displaced equals the volume of the whole ice cube.
D) The mass of water displaced equals the mass of the ice cube.
E) When the ice has melted completely, the water level in the glass is unchanged.
F) When the ice has melted completely, the water level in the glass rises.
G) When the ice has melted completely, the water level in the glass falls.
H) The fraction of the ice cube's volume below the surface equals ρice/ρwater.`, ["A","D","E","H"]],
  ["stat", "multi", `Two fixed point charges, each of charge +Q, are a distance d apart. M is the midpoint of the line joining them, and the potential is zero at infinity. Select all correct answers.
A) The electric field at M is zero.
B) The electric potential at M is zero.
C) The electric potential at M is 4kQ/d.
D) The electric potential at M is 2kQ/d.
E) A small positive charge displaced slightly from M along the line joining the charges is pushed back towards M.
F) A small positive charge displaced slightly from M perpendicular to the line joining the charges is pushed back towards M.
G) A small negative charge displaced slightly from M perpendicular to the line joining the charges is pushed back towards M.
H) The electric field is zero at every point on the perpendicular bisector of the line joining the charges.`, ["A","C","E","G"]],
  ["sym", "single", `A block of mass m moving with speed v makes a head-on elastic collision with a stationary block of mass 3m on a frictionless surface. What fraction of the initial kinetic energy is transferred to the heavier block?
A) 1/4
B) 1/3
C) 1/2
D) 2/3
E) 3/4
F) 1`, ["E"]],
  ["sym", "multi", `A model describes a quantity as a function of m (a mass), k (a spring constant, in N/m), L (a length) and g (the gravitational acceleration). Which of the following are natural time scales that can be built from these quantities? Select all correct answers.
A) τ = √(m/k)
B) τ = √(k/m)
C) τ = m/k
D) τ = √(L/g)
E) τ = L/g
F) τ = √(g/L)
G) τ = √(mL/k)
H) τ = √(mg/(kL))`, ["A","D"]],
  ["sym", "single", `A car starts from rest and accelerates uniformly with acceleration a for a time t. It then moves at constant speed for a time 2t, and finally brakes uniformly to rest with a deceleration of magnitude 2a. What is the total distance travelled?
A) 9/4 at²
B) 5/2 at²
C) 11/4 at²
D) 3 at²
E) 7/2 at²`, ["C"]],
  ["sym", "multi", `A uniform rod of mass M and length L is hinged at one end and released from rest in a horizontal position. Its moment of inertia about the hinge is ML²/3. Select all correct answers.
A) The angular acceleration at the moment of release is 3g/(2L).
B) The angular acceleration at the moment of release is g/L.
C) The angular speed at the lowest point is √(3g/L).
D) The angular speed at the lowest point is √(g/L).
E) The speed of the free end at the lowest point is √(3gL).
F) The speed of the free end at the lowest point is √(2gL).
G) The speed of the centre of the rod at the lowest point is ½√(3gL).
H) The hinge exerts no force on the rod at the moment of release.`, ["A","C","E","G"]],
];

// Thirty-fourth set (hold-out): written by a neutral examiner prompt with 30 real past questions and the exam blueprints (as lab/gemini.js), style "mixed", hold-out: blind 13 of 25 right, 5 wrong; 14 right, 4 wrong after the fixes for the three sets above.
// Keys checked by an independent solver that did not see them (all 25 agreed). Questions still unanswered are left in on purpose.
const B34 = [
  ["num", "single", `A steam engine works between a boiler at 650 K and a condenser at 300 K. It delivers 120 kW of mechanical power while it rejects 180 kW of heat to the condenser. What fraction of the maximum (Carnot) efficiency does the engine reach?
A) 26 %
B) 40 %
C) 54 %
D) 60 %
E) 74 %
F) 92 %
G) 135 %`, ["E"]],
  ["num", "single", `A 1.0 kg block of ice at 0 °C is placed in a very large water bath at 20 °C and melts completely, while the bath stays at 20 °C. The latent heat of fusion of ice is 334 kJ/kg. What is the total entropy change of the ice and the bath together?
A) ΔS = −1.14 kJ/K
B) ΔS = −83 J/K
C) ΔS = 0
D) ΔS = 83 J/K
E) ΔS = 1.14 kJ/K
F) ΔS = 1.22 kJ/K
G) ΔS = 2.36 kJ/K`, ["D"]],
  ["num", "single", `On a frictionless air track, a cart of mass 0.40 kg moves to the right at 1.5 m/s and hits a cart of mass 0.60 kg moving to the left at 0.50 m/s. The carts stick together. How much kinetic energy is lost in the collision?
A) 0.045 J
B) 0.12 J
C) 0.24 J
D) 0.48 J
E) 0.525 J`, ["D"]],
  ["num", "single", `A tennis ball of mass 0.058 kg arrives at a racket with a speed of 25 m/s and leaves in the opposite direction with a speed of 30 m/s. The ball is in contact with the racket for 4.0 ms. What is the magnitude of the average force of the racket on the ball? Neglect gravity during the contact.
A) F = 72.5 N
B) F = 363 N
C) F = 435 N
D) F = 798 N
E) F = 1.60 kN
F) F = 7.98 kN`, ["D"]],
  ["num", "single", `A pendulum has a period of 2.00 s when it hangs at rest in a laboratory. It is then hung inside an elevator that accelerates upwards at 2.0 m/s². Use g = 9.82 m/s² and assume small oscillations. What is the period of the pendulum in the accelerating elevator?
A) T = 1.66 s
B) T = 1.82 s
C) T = 2.00 s
D) T = 2.24 s
E) T = 2.41 s`, ["B"]],
  ["num", "single", `An electric scooter and its rider have a total mass of 110 kg. They climb a straight road inclined 6.0° to the horizontal at a constant speed of 4.0 m/s. The rolling resistance is 25 N and air resistance can be neglected. Use g = 9.82 m/s². What power must the motor deliver to the wheels?
A) P = 100 W
B) P = 276 W
C) P = 452 W
D) P = 552 W
E) P = 1.10 kW
F) P = 4.40 kW`, ["D"]],
  ["num", "single", `A comet orbits the Sun with a period of 27 years. Earth orbits the Sun at a distance of 1.0 AU with a period of 1.0 year. What is the semi-major axis of the comet's orbit?
A) a = 3.0 AU
B) a = 5.2 AU
C) a = 9.0 AU
D) a = 13.5 AU
E) a = 18 AU
F) a = 27 AU
G) a = 81 AU`, ["C"]],
  ["num", "single", `A block of mass 3.0 kg rests on a frictionless incline of angle 30°. It is connected by a light string over a light frictionless pulley at the top of the incline to a block of mass 2.0 kg that hangs freely. The system is released from rest. Use g = 9.82 m/s². What is the tension in the string?
A) T = 8.84 N
B) T = 14.7 N
C) T = 17.7 N
D) T = 19.6 N
E) T = 29.5 N`, ["C"]],
  ["num", "single", `A river is 60 m wide and flows at 0.80 m/s. A swimmer who can swim at 1.2 m/s in still water always heads straight across the river, perpendicular to the banks. How far downstream from the starting point is the swimmer when reaching the other bank?
A) d = 33 m
B) d = 40 m
C) d = 60 m
D) d = 72 m
E) d = 90 m`, ["B"]],
  ["num", "single", `A wooden cube with side 0.20 m and density 650 kg/m³ floats in fresh water of density 1000 kg/m³. What mass must be placed on top of the cube so that it is just completely submerged, with its top face level with the water surface?
A) m = 1.4 kg
B) m = 2.8 kg
C) m = 5.2 kg
D) m = 8.0 kg
E) m = 13 kg`, ["B"]],
  ["num", "single", `A 0.20 kg piece of iron at 300 °C is dropped into 0.50 kg of water at 20 °C in a well insulated container. The heat capacity of the container can be ignored. The specific heat capacities are 450 J/(kg·K) for iron and 4186 J/(kg·K) for water. What is the final temperature?
A) T = 31.5 °C
B) T = 63.0 °C
C) T = 79.3 °C
D) T = 100 °C
E) T = 160 °C`, ["A"]],
  ["num", "single", `A spherical black body of radius 0.10 m has a surface temperature of 600 K and sits in surroundings at 300 K. The Stefan–Boltzmann constant is σ = 5.67 × 10⁻⁸ W/(m²·K⁴). What is the net power the sphere loses by radiation?
A) P = 57.7 W
B) P = 216 W
C) P = 866 W
D) P = 923 W
E) P = 3.46 kW`, ["C"]],
  ["num", "single", `A 24 V source with negligible internal resistance is connected to a 6.0 Ω resistor in series with a parallel combination of a 12 Ω resistor and a 4.0 Ω resistor. What power is dissipated in the 12 Ω resistor?
A) P = 2.7 W
B) P = 5.3 W
C) P = 16 W
D) P = 42.7 W
E) P = 64 W
F) P = 96 W`, ["B"]],
  ["num", "single", `A metal rod of length 0.40 m slides with constant speed 3.0 m/s along two horizontal conducting rails, in a uniform vertical magnetic field of 0.25 T. The total resistance of the closed circuit formed by the rod and rails is 0.50 Ω. Friction can be ignored. What horizontal force must be applied to the rod to keep it moving at constant speed?
A) F = 0.015 N
B) F = 0.030 N
C) F = 0.060 N
D) F = 0.12 N
E) F = 0.24 N`, ["C"]],
  ["num", "single", `A straight wire of length 0.50 m carries a current of 12 A in a uniform magnetic field of 0.80 T. The wire makes an angle of 35° with the field direction. What is the magnitude of the magnetic force on the wire?
A) F = 1.38 N
B) F = 2.40 N
C) F = 2.75 N
D) F = 3.93 N
E) F = 4.80 N`, ["C"]],
  ["num", "single", `Two small charged spheres, +4.0 μC and −6.0 μC, are held 0.30 m apart in vacuum (k = 8.99 × 10⁹ N·m²/C²). How much work must be done by an external agent to pull them infinitely far apart, slowly?
A) W = −0.719 J
B) W = 0.216 J
C) W = 0.719 J
D) W = 1.44 J
E) W = 2.40 J`, ["C"]],
  ["sym", "single", `Two blocks of masses m and 3m are connected by a light string that passes over a light, frictionless pulley. The blocks are released from rest and hang freely. What is the tension in the string while the blocks move?
A) T = mg/2
B) T = mg
C) T = 3mg/4
D) T = 3mg/2
E) T = 2mg
F) T = 9mg/4
G) T = 3mg`, ["D"]],
  ["sym", "single", `A thin hoop of mass M and radius R rolls without slipping down an incline that makes an angle θ with the horizontal. What is the magnitude of the acceleration of its centre?
A) a = g sinθ
B) a = g sinθ / 2
C) a = 2g sinθ / 3
D) a = 3g sinθ / 5
E) a = 5g sinθ / 7
F) a = g sinθ / 3
G) a = g cosθ / 2
H) a = g tanθ / 2`, ["B"]],
  ["sym", "single", `A satellite of mass m moves on a circular orbit of radius r around a planet of mass M. The gravitational potential energy is taken to be zero at infinite distance. What is the total mechanical energy of the satellite?
A) E = −GMm/r
B) E = −GMm/(2r)
C) E = −GMm/(4r)
D) E = 0
E) E = GMm/(2r)
F) E = GMm/r
G) E = −2GMm/r`, ["B"]],
  ["sym", "single", `A wire of length L, cross-sectional area A and resistivity ρ is drawn out uniformly until its length is 2L. Its volume and resistivity are unchanged. What is the new resistance of the wire?
A) R = ρL/(4A)
B) R = ρL/(2A)
C) R = ρL/A
D) R = 2ρL/A
E) R = 4ρL/A
F) R = 8ρL/A`, ["E"]],
  ["sym", "single", `A reversible (Carnot) engine operates between reservoirs at absolute temperatures Th and Tc, with Th > Tc, and delivers work W per cycle. How much heat does it reject to the cold reservoir per cycle?
A) |Qc| = W Tc/Th
B) |Qc| = W Th/(Th − Tc)
C) |Qc| = W Tc/(Th − Tc)
D) |Qc| = W (Th − Tc)/Tc
E) |Qc| = W (Th − Tc)/Th
F) |Qc| = W Th/Tc
G) |Qc| = W Tc/(Th + Tc)
H) |Qc| = W`, ["C"]],
  ["stat", "single", `An ideal gas is in one half of a thermally insulated rigid container. The other half is evacuated. A membrane between the halves breaks and the gas fills the whole container. Which statement is correct?
A) The gas does positive work against the vacuum, so its temperature falls.
B) The gas absorbs heat from the walls, so its temperature stays constant.
C) The internal energy and the temperature of the gas are unchanged, and the entropy of the gas increases.
D) The internal energy and the temperature of the gas are unchanged, and the entropy of the gas is unchanged.
E) The internal energy and the temperature of the gas are unchanged, and the entropy of the gas decreases.
F) The temperature of the gas rises because the molecules now collide with the walls more often.
G) The pressure of the gas is unchanged because its temperature is unchanged.`, ["C"]],
  ["stat", "single", `A heavy truck and a small car collide head-on and move together immediately after the collision. Which statement about the collision is correct?
A) The truck exerts a larger force on the car than the car exerts on the truck.
B) The car exerts a larger force on the truck, because it is the one that is crushed.
C) The two forces have equal magnitudes and act for the same time, so the changes of momentum have equal magnitudes, but the car has the larger change in speed.
D) The two forces have equal magnitudes, so both vehicles have the same change in speed.
E) The total kinetic energy of the two vehicles is conserved, because the total momentum is conserved.
F) The total momentum of the two vehicles decreases, because the collision is inelastic.`, ["C"]],
  ["stat", "single", `A parallel-plate capacitor with air between the plates is charged by a battery, and the battery is then disconnected. A dielectric slab is afterwards slid completely between the plates. How do the charge Q on the plates, the voltage V across them and the stored energy U change?
A) Q increases, V is unchanged, U increases
B) Q is unchanged, V decreases, U decreases
C) Q is unchanged, V is unchanged, U is unchanged
D) Q is unchanged, V increases, U increases
E) Q decreases, V decreases, U decreases
F) Q is unchanged, V decreases, U increases
G) Q is unchanged, V decreases, U is unchanged`, ["B"]],
  ["stat", "single", `An ice cube floats in a glass of fresh water that is filled exactly to the brim. The ice melts completely and the temperature of the surroundings stays constant. Which statement is correct?
A) Water spills over, because the water formed has a larger volume than the ice.
B) Water spills over, because the ice was partly lifted above the water surface.
C) The water level falls, because water is denser than ice.
D) The water level stays the same, because the melted ice has exactly the volume of the water that the floating ice displaced.
E) The water level falls, because the part of the ice above the surface melts into the water below.
F) The water level stays the same only because ice and water have the same density.`, ["D"]],
];

/* round 6 (hard style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const C35 = [
  ["num", "single", `An insulated aluminium container of mass 0.500 kg holds 0.400 kg of water, and the two are in thermal equilibrium at 20.0 °C. A 0.200 kg piece of ice at −10.0 °C is dropped in. The specific heat capacities are 4186 J/(kg·K) for water, 900 J/(kg·K) for aluminium and 2100 J/(kg·K) for ice, and the latent heat of fusion of ice is 3.34×10⁵ J/kg. No heat is exchanged with the surroundings.
How much ice is left when thermal equilibrium has been reached?
A) m = 0 g
B) m = 72.8 g
C) m = 85.4 g
D) m = 99.7 g
E) m = 112 g
F) m = 200 g`, ["C"]],
  ["num", "single", `A planet orbits a star of luminosity 3.85×10²⁶ W at a distance of 2.28×10¹¹ m. The planet reflects 25 % of the incident starlight (albedo 0.25) and absorbs the rest over its cross-sectional disc. It radiates as a black body from its whole spherical surface, and the temperature is the same everywhere. Use σ = 5.67×10⁻⁸ W/(m²·K⁴).
What is the equilibrium temperature of the planet?
A) T = 160 K
B) T = 210 K
C) T = 226 K
D) T = 250 K
E) T = 297 K`, ["B"]],
  ["num", "single", `A heat engine operates between two large reservoirs at 600 K and 300 K. Its efficiency is 40 % of the efficiency of a Carnot engine working between the same reservoirs, and its power output is 50.0 MW. The reservoirs stay at constant temperature and the engine returns to its initial state after every cycle.
At what rate is entropy produced in the universe (engine plus reservoirs)?
A) dS/dt = 0
B) dS/dt = 41.7 kW/K
C) dS/dt = 250 kW/K
D) dS/dt = 417 kW/K
E) dS/dt = 667 kW/K`, ["C"]],
  ["num", "single", `A diatomic ideal gas (Cv = 5/2 R, γ = 1.40) of 0.500 mol goes through a cycle. First it is heated at constant volume from 300 K to 600 K. Then it expands adiabatically until its temperature is 300 K again. Finally it is compressed isothermally at 300 K back to the initial state. Use R = 8.314 J/(mol·K).
What is the net work done by the gas during one cycle?
A) W = 0.957 kJ
B) W = 2.16 kJ
C) W = 2.20 kJ
D) W = 2.50 kJ
E) W = 3.12 kJ`, ["A"]],
  ["num", "single", `Water (ρ = 1000 kg/m³) flows steadily through a horizontal pipe whose diameter narrows from 8.0 cm to 4.0 cm. The speed in the wide part is 1.50 m/s. The water can be treated as ideal. The pressure difference between the wide and the narrow part is measured with a U-tube manometer containing mercury (ρ = 13600 kg/m³). The tubes connecting the manometer to the pipe are filled with water. g = 9.82 m/s².
What is the difference in height between the mercury levels in the two arms?
A) h = 2.73 cm
B) h = 12.6 cm
C) h = 13.6 cm
D) h = 27.3 cm
E) h = 172 cm`, ["C"]],
  ["num", "single", `A closed tall tank contains water (ρ = 1000 kg/m³) up to 2.00 m above the ground, with air above the water at a gauge pressure of 20.0 kPa (the outside air is at atmospheric pressure). A small hole is made in the side wall 0.50 m above the ground, and the water leaves horizontally. The water surface drops negligibly slowly and air resistance is ignored. g = 9.82 m/s².
How far from the base of the tank does the water hit the level ground?
A) x = 1.73 m
B) x = 1.88 m
C) x = 2.02 m
D) x = 2.66 m
E) x = 2.84 m
F) x = 5.32 m`, ["D"]],
  ["num", "single", `On a horizontal frictionless surface a block A of mass 2.0 kg moving at 6.0 m/s collides head-on and elastically with a block B of mass 3.0 kg at rest. After the collision B slides 2.0 m over a rough stretch with kinetic friction coefficient 0.20 and then runs into the free end of a horizontal spring with spring constant 400 N/m. The surface under the spring is frictionless. g = 9.82 m/s².
What is the maximum compression of the spring?
A) x = 0.239 m
B) x = 0.337 m
C) x = 0.391 m
D) x = 0.416 m
E) x = 0.574 m`, ["B"]],
  ["num", "single", `A charge q₁ = +4.0 μC is fixed at x = 0 and a charge q₂ = −6.0 μC is fixed at x = 0.50 m on the x-axis. A third charge q₃ = +2.0 μC is brought in from infinity to the point on the line segment between q₁ and q₂ where the electric potential due to q₁ and q₂ is zero. Use k = 8.99×10⁹ N·m²/C².
What is the total electric potential energy of the three-charge system (zero at infinite separation)?
A) U = −0.863 J
B) U = −0.611 J
C) U = −0.432 J
D) U = 0
E) U = +0.432 J`, ["C"]],
  ["num", "single", `Two batteries with negligible internal resistance are connected in parallel with a resistor. The first branch contains a 12 V battery in series with a 3.0 Ω resistor. The second branch contains a 4.0 V battery in series with a 2.0 Ω resistor. The third branch is a 6.0 Ω resistor. The positive terminals of both batteries are joined at one junction and the negative terminals at the other junction, and the three branches are connected between these two junctions.
At what rate is energy being stored chemically in the 4.0 V battery?
A) P = 1.0 W
B) P = 2.0 W
C) P = 4.0 W
D) P = 6.0 W
E) P = 8.0 W
F) P = 12 W`, ["C"]],
  ["num", "single", `Singly charged ions of ²³⁵U (mass 235 u) and ²³⁸U (mass 238 u) start from rest and are accelerated through a potential difference of 2000 V. They then enter a region with a uniform magnetic field of 0.500 T perpendicular to their velocity and travel along a semicircle to a detector plate. Use u = 1.661×10⁻²⁷ kg and e = 1.602×10⁻¹⁹ C.
What is the distance between the points where the two kinds of ions hit the plate?
A) d = 1.26 mm
B) d = 2.51 mm
C) d = 5.04 mm
D) d = 25.1 mm
E) d = 395 mm`, ["B"]],
  ["num", "single", `A conducting rod of mass 50.0 g and length 0.400 m slides without friction down two vertical conducting rails of negligible resistance, which are joined at the top by a 0.200 Ω resistor. A uniform horizontal magnetic field of 0.500 T is perpendicular to the plane of the rails. The rod stays horizontal and in contact with the rails. g = 9.82 m/s².
When the rod falls at its constant terminal speed, at what rate is energy dissipated in the resistor?
A) P = 0.241 W
B) P = 0.482 W
C) P = 0.603 W
D) P = 1.21 W
E) P = 2.41 W`, ["D"]],
  ["num", "single", `A block A of mass 4.0 kg lies on a rough incline that makes an angle of 30° with the horizontal; the kinetic friction coefficient is 0.25. A light rope runs from A up the slope, over a frictionless massless pulley at the top edge, and down to a hanging block B of mass 6.0 kg. The system is released from rest and B moves downwards while A moves up the slope. g = 9.82 m/s².
What is the tension in the rope?
A) T = 30.2 N
B) T = 35.4 N
C) T = 40.5 N
D) T = 46.9 N
E) T = 58.9 N`, ["C"]],
  ["num", "single", `A uniform thin rod of mass 0.60 kg and length 0.80 m is pivoted at one end so that it can swing in a vertical plane. A small compact body of mass 0.40 kg is attached to the free end of the rod. g = 9.82 m/s².
What is the period of small oscillations of this pendulum?
A) T = 1.39 s
B) T = 1.44 s
C) T = 1.66 s
D) T = 1.79 s
E) T = 1.96 s`, ["C"]],
  ["num", "single", `A block of mass 0.30 kg rests on a horizontal platform that moves vertically in simple harmonic motion with amplitude 8.0 cm and frequency 1.5 Hz. The block stays in contact with the platform. g = 9.82 m/s².
What is the normal force from the platform on the block when the platform is at its highest point?
A) N = 0.814 N
B) N = 2.13 N
C) N = 2.89 N
D) N = 2.95 N
E) N = 5.08 N`, ["A"]],
  ["num", "single", `A shell is fired from the edge of a cliff 80.0 m above a level plain. Its launch speed is 50.0 m/s at 30.0° above the horizontal. Air resistance is ignored and g = 9.82 m/s².
How far from the foot of the cliff (horizontally) does the shell land?
A) x = 96.4 m
B) x = 220 m
C) x = 260 m
D) x = 317 m
E) x = 366 m`, ["D"]],
  ["num", "single", `A communications satellite of mass 800 kg moves in a circular orbit of radius 7.00×10⁶ m around the Earth. It is moved to a circular orbit of radius 1.40×10⁷ m. Use GM = 3.99×10¹⁴ m³/s² for the Earth.
How much does the total mechanical energy of the satellite change (positive means energy must be supplied)?
A) ΔE = −11.4 GJ
B) ΔE = 5.70 GJ
C) ΔE = 11.4 GJ
D) ΔE = 22.8 GJ
E) ΔE = 34.2 GJ`, ["C"]],
  ["sym", "single", `Two blocks of masses m₁ and m₂ (m₁ > m₂) hang from the ends of a light string that passes over a pulley. The pulley is a uniform solid disc of mass M and radius R and rotates about its fixed axle without friction. The string does not slip on the pulley.
What is the magnitude of the acceleration of the blocks?
A) a = (m₁ − m₂)g/(m₁ + m₂)
B) a = (m₁ − m₂)g/(m₁ + m₂ + M/4)
C) a = (m₁ − m₂)g/(m₁ + m₂ + M/2)
D) a = (m₁ − m₂)g/(m₁ + m₂ + M)
E) a = (m₁ − m₂)g/(m₁ + m₂ + 2M)
F) a = (m₁ − m₂)g/(m₁ + m₂ − M/2)
G) a = (m₁ + m₂)g/(m₁ − m₂ + M/2)`, ["C"]],
  ["sym", "single", `An ideal incompressible fluid of density ρ flows steadily through a horizontal pipe. In the wide part the cross-sectional area is A₁ and the speed is v₁. The pipe narrows to the cross-sectional area A₂.
What is the pressure difference p₁ − p₂ between the wide and the narrow part?
A) p₁ − p₂ = ½ρv₁²
B) p₁ − p₂ = ½ρv₁²(A₁/A₂)
C) p₁ − p₂ = ½ρv₁²(A₁/A₂ − 1)
D) p₁ − p₂ = ½ρv₁²((A₁/A₂)² − 1)
E) p₁ − p₂ = ½ρv₁²(1 − (A₂/A₁)²)
F) p₁ − p₂ = ½ρv₁²((A₂/A₁)² − 1)`, ["D"]],
  ["sym", "single", `A nucleus of mass M is at rest and decays into two fragments, one of mass m and one of mass M − m. The decay releases the kinetic energy Q altogether. Relativistic effects are ignored.
What is the speed of the fragment of mass m?
A) v = √(2Q/m)
B) v = √(2Q(M − m)/(mM))
C) v = √(2Qm/(M(M − m)))
D) v = √(2QM/(m(M − m)))
E) v = √(Q(M − m)/(mM))
F) v = √(2Q/(M − m))`, ["B"]],
  ["sym", "single", `An ideal gas with adiabatic exponent γ is in the state (p₁, V₁). It expands reversibly and adiabatically to the volume V₂ > V₁.
What is the work done by the gas?
A) W = p₁V₁ ln(V₂/V₁)
B) W = p₁(V₂ − V₁)
C) W = p₁V₁/(γ − 1) · [(V₂/V₁)^(γ−1) − 1]
D) W = p₁V₁/(γ − 1) · [1 − (V₁/V₂)^(γ−1)]
E) W = p₁V₁/(γ − 1) · [1 − (V₁/V₂)^γ]
F) W = γp₁V₁/(γ − 1) · [1 − (V₁/V₂)^(γ−1)]
G) W = p₁V₁ · [1 − (V₁/V₂)^(γ−1)]`, ["D"]],
  ["sym", "single", `A particle of mass m and charge q enters a region with a uniform magnetic field of magnitude B. Its speed is v, and its velocity makes the angle θ with the direction of the field (0 < θ < 90°). The path is a helix.
What is the pitch of the helix, that is, the distance the particle advances along the field direction during one revolution?
A) p = 2πmv/(qB)
B) p = 2πmv sinθ/(qB)
C) p = 2πmv cosθ/(qB)
D) p = mv cosθ/(qB)
E) p = 2πmv tanθ/(qB)
F) p = πmv cosθ/(qB)`, ["C"]],
  ["stat", "single", `A strong bar magnet is released from rest with its axis vertical, at the top of a long vertical copper tube, and falls through the tube without touching the walls. Air resistance is negligible.
Which statement is correct?
A) The magnet falls freely with acceleration g, because copper is not magnetic.
B) The magnet speeds up at first but approaches a constant terminal speed because of the magnetic drag from induced currents.
C) The magnet's acceleration is larger than g because the tube attracts it.
D) The induced current in the tube always circulates in the same direction while the magnet passes.
E) At terminal speed, the kinetic energy of the magnet is being converted into thermal energy in the tube.
F) The magnet comes to rest after a short distance and stays at rest inside the tube.`, ["B"]],
  ["stat", "single", `An ideal gas is in one half of a rigid, thermally insulated container. The other half is evacuated. A partition is removed and the gas expands freely to fill the whole container, which then reaches equilibrium.
Which statement is correct?
A) The temperature of the gas drops, because the gas does work against the vacuum.
B) The entropy of the gas stays the same, because no heat is exchanged.
C) The entropy of the gas increases, although no heat is transferred to it.
D) The entropy of the gas increases because heat flows into it from the walls.
E) The internal energy of the gas decreases.`, ["C"]],
  ["stat", "single", `Three identical light bulbs A, B and C have constant resistance. Bulbs B and C are connected in parallel, and this pair is connected in series with bulb A across an ideal battery. Bulb C is now unscrewed, so no current can flow through it.
How do the brightnesses of bulbs A and B change?
A) A becomes dimmer and B becomes dimmer.
B) A becomes dimmer and B becomes brighter.
C) A becomes brighter and B becomes dimmer.
D) A and B both become brighter.
E) A is unchanged and B becomes brighter.
F) A and B are both unchanged.`, ["B"]],
  ["stat", "single", `A solid sphere, a solid cylinder and a thin-walled hollow cylinder all have the same mass and the same radius. They are released from rest at the same time at the top of the same incline and roll down without slipping.
Which statement is correct?
A) They all reach the bottom at the same time, since the acceleration of gravity does not depend on shape.
B) The hollow cylinder arrives first, because it has the largest moment of inertia.
C) The solid sphere arrives first, then the solid cylinder, and the hollow cylinder arrives last.
D) The solid cylinder arrives first, then the solid sphere, and the hollow cylinder arrives last.
E) The heavier objects arrive first, so the order depends on the common mass.
F) The hollow cylinder has the largest kinetic energy at the bottom.`, ["C"]],
];

/* round 6 (multi style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const D36 = [
  ["num", "single", `A solid sphere of mass 2.0 kg and radius 0.10 m rolls without slipping along a horizontal floor. The speed of its centre is 3.0 m/s. The moment of inertia of a solid sphere about a diameter is (2/5)mr².
What is the total kinetic energy of the sphere?
A) K = 3.6 J
B) K = 9.0 J
C) K = 12.6 J
D) K = 15.0 J
E) K = 18.0 J
F) K = 25.2 J`, ["C"]],
  ["stat", "multiple", `A solid cylinder and a thin-walled hollow cylinder have the same mass and the same radius. They are released from rest at the top of the same rough incline and both roll down without slipping.
Select all correct answers.
A) The solid cylinder reaches the bottom first.
B) The hollow cylinder reaches the bottom first.
C) The two cylinders reach the bottom at the same time.
D) At the bottom, the solid cylinder has the greater speed of its centre.
E) At the bottom, the hollow cylinder has the greater total kinetic energy.
F) At the bottom, the two cylinders have the same total kinetic energy.
G) Static friction does negative work on each cylinder and lowers its final kinetic energy.
H) A larger fraction of the kinetic energy of the hollow cylinder is rotational than for the solid cylinder.`, ["A","D","F","H"]],
  ["sym", "single", `A thin hoop of mass M and radius R hangs from a horizontal nail at one point on its rim, so that it can swing in its own plane. The moment of inertia of a hoop about an axis through its centre perpendicular to its plane is MR².
What is the period of small oscillations?
A) T = 2π√(R/(2g))
B) T = 2π√(R/g)
C) T = 2π√(3R/(2g))
D) T = 2π√(2R/g)
E) T = 2π√(4R/g)
F) T = 2π√(g/(2R))`, ["D"]],
  ["num", "single", `A baseball of mass 0.145 kg arrives horizontally at the bat with a speed of 38 m/s. It leaves the bat in the opposite direction with a speed of 52 m/s. The contact between ball and bat lasts 1.5 ms.
What is the magnitude of the average force from the bat on the ball?
A) F = 1.35 kN
B) F = 3.67 kN
C) F = 5.03 kN
D) F = 8.70 kN
E) F = 13.1 kN
F) F = 17.4 kN`, ["D"]],
  ["sym", "single", `Two carts with masses M and 2M stand at rest on a frictionless horizontal track with a light compressed spring between them. The spring is released and the cart of mass M leaves with speed v.
How much energy was stored in the spring? Neglect the mass of the spring.
A) E = ¼Mv²
B) E = ½Mv²
C) E = ¾Mv²
D) E = Mv²
E) E = (3/2)Mv²
F) E = 2Mv²`, ["C"]],
  ["num", "multiple", `A stone is thrown horizontally with speed 12.0 m/s from the edge of a cliff that is 45.0 m above level ground. Neglect air resistance and use g = 9.82 m/s².
Select all correct answers.
A) The stone is in the air for 3.03 s.
B) The stone is in the air for 2.14 s.
C) The stone lands 36.3 m from the foot of the cliff.
D) The stone lands 25.7 m from the foot of the cliff.
E) The speed of the stone just before impact is 32.1 m/s.
F) The speed of the stone just before impact is 12.0 m/s.
G) The speed of the stone just before impact is 29.7 m/s.
H) The horizontal velocity component just before impact is 12.0 m/s.`, ["A","C","E","H"]],
  ["num", "single", `A block of mass 0.50 kg is attached to a horizontal spring on a frictionless table and oscillates with amplitude 5.0 cm. Its maximum speed is 1.0 m/s.
What is the spring constant?
A) k = 10 N/m
B) k = 20 N/m
C) k = 100 N/m
D) k = 200 N/m
E) k = 400 N/m
F) k = 4000 N/m`, ["D"]],
  ["stat", "multiple", `A simple pendulum of length L and mass m swings with small amplitude on Earth.
Select all correct answers.
A) Doubling the mass doubles the period.
B) Making the string four times longer doubles the period.
C) On a planet where g is a quarter of the value on Earth, the period is twice as long.
D) Doubling the (small) amplitude doubles the period.
E) At the lowest point, the tension in the string is greater than mg.
F) For a given release angle, the speed at the lowest point does not depend on the mass.
G) The mechanical energy at the lowest point is smaller than at the turning points.`, ["B","C","E","F"]],
  ["num", "single", `The molar mass of nitrogen gas (N₂) is 28.0 g/mol and the gas constant is R = 8.314 J/(mol·K). Nitrogen is treated as an ideal gas at a temperature of 27 °C.
What is the root-mean-square speed of the molecules?
A) vrms = 16.4 m/s
B) vrms = 155 m/s
C) vrms = 299 m/s
D) vrms = 422 m/s
E) vrms = 517 m/s`, ["E"]],
  ["stat", "multiple", `Two identical rigid containers have the same volume and the same temperature of 300 K. The first contains 2.0 mol of helium (monatomic) and the second contains 1.0 mol of nitrogen (diatomic, rotation active but no vibration). Both gases are ideal.
Select all correct answers.
A) pHe > pN₂
B) pHe = pN₂
C) pHe < pN₂
D) vrms,He > vrms,N₂
E) vrms,He < vrms,N₂
F) UHe > UN₂
G) UHe < UN₂
H) The average translational kinetic energy per molecule is the same in the two containers.`, ["A","D","F","H"]],
  ["num", "multiple", `Two long straight parallel wires are 5.0 cm apart in vacuum. Wire 1 carries a current of 8.0 A and wire 2 carries a current of 12 A in the opposite direction. Use μ₀ = 4π × 10⁻⁷ T·m/A.
Select all correct answers.
A) The force per unit length on each wire has magnitude 3.8 × 10⁻⁴ N/m.
B) The force per unit length on each wire has magnitude 7.7 × 10⁻⁴ N/m.
C) The force per unit length on each wire has magnitude 1.9 × 10⁻⁴ N/m.
D) The wires attract each other.
E) The wires repel each other.
F) The force on wire 2 is larger than the force on wire 1.
G) The forces on the two wires have equal magnitudes.`, ["A","E","G"]],
  ["num", "single", `A piece of ice of mass 0.20 kg at 0 °C is dropped into 0.60 kg of water at 30 °C in a well-insulated container of negligible heat capacity. The specific heat of water is 4186 J/(kg·K) and the latent heat of fusion of ice is 334 kJ/kg.
What is the final temperature?
A) T = 0 °C
B) T = 2.55 °C
C) T = 3.40 °C
D) T = 7.50 °C
E) T = 22.5 °C`, ["B"]],
  ["num", "single", `A satellite moves in a circular orbit 400 km above the surface of the Earth. Use G = 6.674 × 10⁻¹¹ N·m²/kg², M = 5.97 × 10²⁴ kg for the mass of the Earth and 6.37 × 10⁶ m for its radius.
What is the orbital period?
A) T = 46.2 min
B) T = 84.3 min
C) T = 92.4 min
D) T = 131 min
E) T = 185 min`, ["C"]],
  ["sym", "multiple", `A satellite of mass m moves in a circular orbit of radius r around a planet of mass M. G is the gravitational constant, and the potential energy is zero at infinite distance.
Select all correct answers.
A) The orbital speed is v = √(GM/r).
B) The orbital period is T = 2π√(r³/(GM)).
C) The kinetic energy is K = GMm/(2r).
D) The total energy is E = −GMm/(2r).
E) The kinetic energy is K = GMm/r.
F) The potential energy is U = +GMm/r.
G) The angular momentum about the planet's centre is L = m√(GMr).
H) The orbital speed is v = GM/r.`, ["A","B","C","D","G"]],
  ["num", "single", `A 20 V battery with negligible internal resistance is connected to a 4.0 Ω resistor in series with a parallel combination of a 10 Ω resistor and a 15 Ω resistor.
How much power is dissipated in the 15 Ω resistor?
A) P = 4.27 W
B) P = 9.60 W
C) P = 14.4 W
D) P = 26.7 W
E) P = 40.0 W
F) P = 60.0 W`, ["B"]],
  ["stat", "multiple", `Three identical light bulbs A, B and C are connected to an ideal battery. Bulb A is in series with the parallel combination of bulbs B and C. Treat each bulb as a constant resistor R.
Select all correct answers.
A) Bulb A is brighter than bulb B.
B) Bulbs B and C are equally bright.
C) The current through A equals the sum of the currents through B and C.
D) The voltage across A equals the voltage across B.
E) If bulb C is removed (unscrewed), bulb B becomes brighter.
F) If bulb C is removed, bulb A becomes brighter.
G) If bulb C is removed, the total power delivered by the battery increases.`, ["A","B","C","E"]],
  ["num", "multiple", `A 6.0 μF capacitor and a 3.0 μF capacitor are connected in series across an 18 V battery, and the capacitors were initially uncharged.
Select all correct answers.
A) Each capacitor carries a charge of 36 μC.
B) The 6.0 μF capacitor carries a charge of 108 μC.
C) The voltage across the 3.0 μF capacitor is 12 V.
D) The voltage across the 6.0 μF capacitor is 12 V.
E) The energy stored in the 3.0 μF capacitor is 216 μJ.
F) The energy stored in the 6.0 μF capacitor is 216 μJ.
G) The total energy stored in the two capacitors is 324 μJ.`, ["A","C","E","G"]],
  ["sym", "single", `A capacitor of capacitance C, charged to a voltage V₀, is discharged through a resistor of resistance R.
At what time has the voltage across the capacitor fallen to one quarter of V₀?
A) t = RC/4
B) t = RC ln 2
C) t = RC ln(4/3)
D) t = 2RC
E) t = RC ln 4
F) t = 4RC`, ["E"]],
  ["num", "multiple", `A metal rod of length 0.60 m slides without friction at a constant speed of 4.0 m/s along two horizontal parallel rails that are connected at one end. The total resistance of the circuit is 0.50 Ω, and a uniform vertical magnetic field of 0.25 T fills the region.
Select all correct answers.
A) The induced emf is 0.60 V.
B) The induced emf is 2.4 V.
C) The induced current is 1.2 A.
D) The induced current is 0.30 A.
E) An external force of 0.18 N is needed to keep the rod moving at constant speed.
F) An external force of 0.72 N is needed to keep the rod moving at constant speed.
G) The external force delivers a power of 0.72 W.
H) The external force delivers a power of 0.18 W.`, ["A","C","E","G"]],
  ["num", "single", `A circular coil with 40 turns and radius 5.0 cm lies in a magnetic field that is perpendicular to the plane of the coil. The field increases uniformly from 0.20 T to 0.80 T in 0.30 s.
What is the magnitude of the average induced emf in the coil?
A) ε = 15.7 mV
B) ε = 0.188 V
C) ε = 0.628 V
D) ε = 0.838 V
E) ε = 2.51 V`, ["C"]],
  ["num", "multiple", `A charge of +6.0 nC and a charge of −6.0 nC are placed 0.20 m apart in vacuum. Use k = 8.99 × 10⁹ N·m²/C². Consider the point midway between the charges.
Select all correct answers.
A) The electric field at the midpoint is zero.
B) The electric field at the midpoint has magnitude 5.4 × 10³ N/C.
C) The electric field at the midpoint has magnitude 1.1 × 10⁴ N/C.
D) The electric field at the midpoint has magnitude 2.7 × 10³ N/C.
E) The electric field at the midpoint points towards the negative charge.
F) The electric field at the midpoint points towards the positive charge.
G) The electric potential at the midpoint is zero.
H) The electric potential at the midpoint is 1.1 × 10³ V.`, ["C","E","G"]],
  ["num", "multiple", `A diatomic ideal gas (2.0 mol, rotation active but no vibration) is heated at constant pressure from 300 K to 450 K. Use R = 8.314 J/(mol·K).
Select all correct answers.
A) The heat added is 8.73 kJ.
B) The heat added is 6.24 kJ.
C) The work done by the gas is 2.49 kJ.
D) The change in internal energy is 6.24 kJ.
E) The change in internal energy is 8.73 kJ.
F) The work done by the gas is −2.49 kJ.
G) The heat added equals the change in internal energy plus the work done by the gas.
H) The change in internal energy is 2.49 kJ.`, ["A","C","D","G"]],
  ["sym", "single", `A car of mass m drives at constant speed around a circular, frictionless banked curve of radius r. The road is banked at an angle θ to the horizontal, and no friction is needed to keep the car on the road.
What is the speed of the car?
A) v = √(rg)
B) v = √(rg sinθ)
C) v = √(rg tanθ)
D) v = √(rg cosθ)
E) v = √(rg/tanθ)
F) v = √(2rg tanθ)
G) v = rg tanθ`, ["C"]],
  ["num", "multiple", `A heat engine takes 800 J of heat per cycle from a hot reservoir at 600 K and rejects 560 J per cycle to a cold reservoir at 300 K.
Select all correct answers.
A) The engine does 240 J of work per cycle.
B) The efficiency of the engine is 0.30.
C) The efficiency of the engine is 0.70.
D) The Carnot efficiency between the two reservoirs is 0.50.
E) The engine violates the second law of thermodynamics.
F) The entropy of the two reservoirs together increases by 0.53 J/K per cycle.
G) The entropy of the two reservoirs together decreases by 0.53 J/K per cycle.`, ["A","B","D","F"]],
  ["num", "multiple", `Water (density 1000 kg/m³) flows steadily and horizontally through a pipe of diameter 4.0 cm with speed 2.0 m/s. The pipe then narrows to a diameter of 2.0 cm. Treat the water as ideal.
Select all correct answers.
A) The speed in the narrow section is 8.0 m/s.
B) The speed in the narrow section is 4.0 m/s.
C) The speed in the narrow section is 16 m/s.
D) The pressure in the narrow section is lower than in the wide section.
E) The pressure in the narrow section is 30 kPa lower than in the wide section.
F) The pressure in the narrow section is 32 kPa lower than in the wide section.
G) The volume flow rate is smaller in the narrow section than in the wide section.
H) The volume flow rate is the same in the two sections.`, ["A","D","E","H"]],
];

/* round 6 (combined style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const E37 = [
  ["num", "single", `A capacitor bank of capacitance 0.50 F is charged to 48 V and then discharged completely through a resistor that is in good thermal contact with a copper block of mass 0.200 kg. All of the energy stored in the capacitor ends up as thermal energy in the block. The specific heat capacity of copper is 385 J/(kg·K). What is the temperature rise of the block?
A) ΔT = 0.16 K
B) ΔT = 3.7 K
C) ΔT = 7.5 K
D) ΔT = 15 K
E) ΔT = 75 K`, ["C"]],
  ["num", "single", `Singly charged argon ions (mass 40 u, charge +e, with 1 u = 1.66 × 10⁻²⁷ kg and e = 1.60 × 10⁻¹⁹ C) are accelerated from rest through a potential difference of 1.5 kV. They then enter a region with a uniform magnetic field of 0.20 T perpendicular to their velocity. What is the radius of their circular path?
A) r = 8.82 cm
B) r = 12.5 cm
C) r = 17.6 cm
D) r = 24.9 cm
E) r = 35.3 cm`, ["C"]],
  ["sym", "single", `A small ball of mass m is pushed against a horizontal spring of spring constant k on a frictionless table and compresses it by a distance x. The ball is released, leaves the spring, slides to the edge of the table and leaves it horizontally. The table top is at height h above the floor. Air resistance is ignored. How far from the table edge, measured horizontally, does the ball land on the floor?
A) x√(kh/(2mg))
B) x√(kh/(mg))
C) x√(2kh/(mg))
D) 2x√(kh/(mg))
E) x√(2mg/(kh))
F) x√(2k/(mgh))`, ["C"]],
  ["num", "single", `A heat engine has a thermal efficiency of 0.30. In each cycle it absorbs 5.0 kJ of heat from the hot reservoir, and it runs 20 cycles per second. All the waste heat is carried away by cooling water flowing through a heat exchanger at a rate of 2.0 kg/s. The specific heat capacity of water is 4190 J/(kg·K). By how much does the temperature of the cooling water rise?
A) ΔT = 3.58 K
B) ΔT = 8.35 K
C) ΔT = 11.9 K
D) ΔT = 16.7 K
E) ΔT = 83.5 K`, ["B"]],
  ["num", "single", `A 10 g bullet moving horizontally at 400 m/s embeds itself in a block at rest on a frictionless horizontal table. The block has mass 1.99 kg and is attached to a horizontal spring of spring constant 800 N/m whose other end is fixed. What is the amplitude of the oscillation that follows?
A) A = 0.010 m
B) A = 0.050 m
C) A = 0.100 m
D) A = 0.141 m
E) A = 0.200 m
F) A = 1.41 m`, ["C"]],
  ["num", "single", `A hot-air balloon has an envelope of volume 2800 m³ that is open at the bottom, so the air inside is at the same pressure, 1.013 × 10⁵ Pa, as the surrounding air. The air inside is at 100 °C and the surrounding air is at 15 °C. Treat air as an ideal gas with molar mass 29.0 g/mol and use R = 8.314 J/(mol·K). What is the largest total mass of envelope, basket and passengers (not counting the hot air inside) that the balloon can just lift off the ground?
A) m = 391 kg
B) m = 782 kg
C) m = 2.65 × 10³ kg
D) m = 2.92 × 10³ kg
E) m = 3.43 × 10³ kg`, ["B"]],
  ["num", "single", `A 36 V supply with negligible internal resistance is connected in series with a 3.0 Ω resistor and then with two identical 12 Ω heating elements that are connected in parallel with each other. Both elements are immersed in 1.0 kg of water, and all heat produced in the elements goes into the water, which has specific heat capacity 4190 J/(kg·K). How long does it take to raise the temperature of the water by 20 K?
A) t = 6.47 min
B) t = 9.70 min
C) t = 14.5 min
D) t = 29.1 min
E) t = 32.7 min`, ["C"]],
  ["num", "single", `A horizontal metal rod of length 0.40 m slides at constant speed 3.0 m/s along two long parallel horizontal rails in a uniform vertical magnetic field of 0.50 T. The rails are connected at one end by a 2.0 Ω resistor. The rod and rails have negligible resistance and friction is negligible. How much thermal energy is dissipated in the resistor in 10 s?
A) E = 0.90 J
B) E = 1.8 J
C) E = 3.6 J
D) E = 6.0 J
E) E = 11 J`, ["B"]],
  ["num", "single", `A probe orbits just above the surface of a small airless planet of radius 3.40 × 10⁶ m, so that the orbital radius can be taken equal to the planet's radius. The orbital period is 100 min. Ignore rotation of the planet. What is the escape speed from the surface of the planet?
A) v = 2.52 km/s
B) v = 3.56 km/s
C) v = 5.04 km/s
D) v = 7.12 km/s
E) v = 10.1 km/s`, ["C"]],
  ["num", "single", `A 60 kg skater gliding at 4.0 m/s on a horizontal ice rink grabs hold of a stationary 40 kg skater, and the two continue together in a straight line. The coefficient of kinetic friction between the skates and the ice is 0.020. Use g = 9.82 m/s². How far do the two skaters slide before they stop?
A) d = 7.33 m
B) d = 14.7 m
C) d = 29.3 m
D) d = 40.7 m
E) d = 91.6 m`, ["B"]],
  ["num", "single", `A solid uniform ball starts from rest and rolls without slipping down a ramp that lowers it by 0.35 m. The ramp ends horizontally at the edge of a table, and the ball, still rolling smoothly, leaves the edge horizontally. The table top is 1.00 m above the floor. Use g = 9.82 m/s². How far from the table edge, measured horizontally, does the ball land?
A) x = 0.707 m
B) x = 0.917 m
C) x = 1.00 m
D) x = 1.18 m
E) x = 1.41 m`, ["C"]],
  ["num", "single", `A vertical cylinder with cross-sectional area 20 cm² is closed at the top by a frictionless, freely moving piston of mass 5.0 kg. The air pressure outside is 1.00 × 10⁵ Pa. The trapped ideal gas column is 30 cm tall at 20 °C. The gas is heated slowly to 100 °C and the piston rises. Use g = 9.82 m/s². How much work does the gas do on the piston and the atmosphere?
A) W = 4.02 J
B) W = 16.4 J
C) W = 20.4 J
D) W = 40.8 J
E) W = 299 J`, ["C"]],
  ["num", "single", `A uniform cylinder of mass 0.60 kg and cross-sectional area 40 cm² floats upright in water of density 1000 kg/m³ with part of its length submerged. It is pushed down slightly and released, and it bobs up and down with small amplitude. Drag is negligible. Use g = 9.82 m/s². What is the period of the motion?
A) T = 0.12 s
B) T = 0.55 s
C) T = 0.78 s
D) T = 1.1 s
E) T = 1.6 s`, ["C"]],
  ["num", "single", `A small pith ball of mass 1.5 g carrying a charge of +4.0 μC rests on a smooth plane inclined at 30° to the horizontal. A uniform horizontal electric field, lying in the vertical plane that contains the line of steepest descent and pointing towards the slope, holds the ball in equilibrium. Use g = 9.82 m/s². What is the magnitude of the electric field?
A) E = 1.84 kV/m
B) E = 2.13 kV/m
C) E = 3.19 kV/m
D) E = 3.68 kV/m
E) E = 6.38 kV/m`, ["B"]],
  ["num", "single", `A straight copper wire of length 2.0 m and diameter 1.0 mm carries a steady current of 15 A. The wire is thermally insulated, so no heat leaves it during the 60 s the current flows. For copper, the resistivity is 1.7 × 10⁻⁸ Ω·m, the density is 8960 kg/m³ and the specific heat capacity is 385 J/(kg·K). Ignore any change of resistivity with temperature. By how much does the temperature of the wire rise in 60 s?
A) ΔT = 6.7 K
B) ΔT = 54 K
C) ΔT = 108 K
D) ΔT = 216 K
E) ΔT = 432 K`, ["C"]],
  ["num", "single", `A 330 μF capacitor that is initially charged discharges through a 15 kΩ resistor. How long after the discharge starts has the energy stored in the capacitor fallen to 25 % of its initial value?
A) t = 1.72 s
B) t = 3.43 s
C) t = 4.95 s
D) t = 6.86 s
E) t = 9.90 s`, ["B"]],
  ["num", "single", `A house is kept at 21 °C while the outside temperature is −4 °C. Heat leaks out through walls of total area 120 m², thickness 0.10 m and thermal conductivity 0.040 W/(m·K); all other heat losses can be ignored. A heat pump supplies exactly this heat to the house. Its coefficient of performance is 40 % of the maximum (Carnot) value for these two temperatures. What electrical power does the heat pump use?
A) P = 102 W
B) P = 255 W
C) P = 279 W
D) P = 480 W
E) P = 3.57 kW`, ["B"]],
  ["sym", "single", `A simple pendulum of length L is set up on a planet of mass M and radius R. The pendulum swings with small amplitude. Let G be the gravitational constant. What is the period of oscillation?
A) T = 2π√(LR/(GM))
B) T = 2π√(LR²/(GM))
C) T = 2π√(LM/(GR²))
D) T = 2π√(GM/(LR²))
E) T = 4π√(LR²/(GM))
F) T = π√(LR²/(2GM))`, ["B"]],
  ["sym", "single", `A bullet of mass m moving horizontally at speed v embeds itself in a block of mass M that hangs at rest from a light string. The block with the bullet then swings up to a maximum height h above its starting position. Let g be the acceleration of gravity. What is h?
A) h = mv²/(2g(m + M))
B) h = m²v²/(2g(m + M)²)
C) h = m²v²/(2gM²)
D) h = v²/(2g)
E) h = mv²/(2gM)
F) h = m²v²/(g(m + M)²)`, ["B"]],
  ["sym", "single", `A straight horizontal metal rod of mass m and length L carries a current I and rests on a smooth plane inclined at angle θ to the horizontal. The rod is horizontal and perpendicular to the line of steepest descent. A uniform vertical magnetic field B acts everywhere, and the current direction is such that the magnetic force on the rod is horizontal and points towards the slope. Let g be the acceleration of gravity. What current I holds the rod in equilibrium?
A) I = mg sinθ/(BL)
B) I = mg cosθ/(BL)
C) I = mg tanθ/(BL)
D) I = mg/(BL tanθ)
E) I = mg/(BL)
F) I = mg sinθ cosθ/(BL)
G) I = mg/(BL sinθ)`, ["C"]],
  ["sym", "single", `A Carnot engine operates between a hot reservoir at temperature Th and a cold reservoir at temperature Tc (both in kelvin) and delivers the work W in each cycle. By how much does the entropy of the cold reservoir increase in each cycle?
A) ΔS = W/Th
B) ΔS = W/Tc
C) ΔS = W/(Th + Tc)
D) ΔS = W/(Th − Tc)
E) ΔS = W·Tc/(Th(Th − Tc))
F) ΔS = W(Th − Tc)/(Th·Tc)`, ["D"]],
  ["stat", "single", `A fixed amount of ideal gas in a cylinder is in thermal contact with a large heat reservoir at constant temperature. A piston is pushed in slowly and reversibly, so that the gas is compressed to a smaller volume while its temperature stays equal to that of the reservoir. Which of the following statements is correct?
A) The rms speed of the gas molecules increases.
B) The internal energy of the gas decreases.
C) The gas releases to the reservoir an amount of heat equal to the work done on the gas.
D) The entropy of the gas increases.
E) The total entropy of the gas and the reservoir decreases.
F) The gas does positive net work on its surroundings.
G) The pressure of the gas decreases.
H) The gas absorbs heat from the reservoir.`, ["C"]],
  ["stat", "single", `A rectangular conducting loop lies in the plane of the page and falls downward. Below a horizontal line across the page there is a uniform magnetic field pointing into the page; above the line there is no field. The lower edge of the loop has just crossed the line, while the upper edge is still in the field-free region, and the loop is still moving downward. Which of the following statements is correct?
A) The induced current is clockwise and the net magnetic force on the loop points upward.
B) The induced current is counter-clockwise and the net magnetic force on the loop points upward.
C) The induced current is counter-clockwise and the net magnetic force on the loop points downward.
D) The induced current is clockwise and the net magnetic force on the loop points downward.
E) There is no induced current because the field is uniform.
F) The loop accelerates downward with an acceleration greater than g.`, ["B"]],
  ["stat", "single", `A puck slides on frictionless horizontal ice and hits one end of a stationary uniform rod lying on the ice, moving perpendicular to the rod. The puck sticks to the rod, and the combined body moves across the ice while rotating. Which of the following statements is correct?
A) Only the linear momentum of the system is conserved.
B) The linear momentum and the angular momentum about a fixed point on the ice are conserved, but the kinetic energy is not.
C) The linear momentum and the kinetic energy are conserved, but the angular momentum is not.
D) The angular momentum is conserved, but the linear momentum is not.
E) The linear momentum, the angular momentum and the kinetic energy are all conserved.
F) The centre of mass of the system remains at rest after the collision.`, ["B"]],
  ["stat", "single", `A satellite moves in a circular orbit around the Earth. Its thrusters are fired briefly and it ends up in a new circular orbit of larger radius. Compare the new orbit with the original one. Which of the following statements is correct?
A) The orbital speed is larger.
B) The kinetic energy is larger.
C) The orbital period is shorter.
D) The total mechanical energy is larger.
E) The gravitational potential energy is lower.
F) The magnitude of the angular momentum is smaller.
G) The centripetal acceleration is larger.
H) The gravitational force on the satellite is larger.`, ["D"]],
];

/* round 6 (mixed style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const F38 = [
  ["num", "single", `A weather balloon holds a fixed amount of ideal gas. At the ground, where the pressure is 101 kPa and the temperature is 15 °C, its volume is 2.0 m³. The balloon rises to a height where the pressure is 25 kPa and the temperature is −40 °C. The pressure of the gas always equals the outside pressure.
What is the volume of the balloon at that height?
A) V = 0.401 m³
B) V = 0.612 m³
C) V = 6.54 m³
D) V = 8.08 m³
E) V = 9.99 m³`, ["C"]],
  ["num", "single", `Helium (molar mass 4.00 g/mol) at 400 K and argon (molar mass 39.9 g/mol) at 300 K are both treated as ideal gases.
What is the ratio v_rms(helium)/v_rms(argon)?
A) 1.15
B) 2.74
C) 3.16
D) 3.65
E) 9.98
F) 13.3`, ["D"]],
  ["num", "single", `An alpha particle (mass 6.64 × 10⁻²⁷ kg, charge +2e, e = 1.60 × 10⁻¹⁹ C) is accelerated from rest through a potential difference of 2.0 kV. It then enters a region with a uniform magnetic field of 0.050 T perpendicular to its velocity.
What is the radius of its circular path?
A) r = 9.11 cm
B) r = 12.9 cm
C) r = 18.2 cm
D) r = 25.8 cm
E) r = 36.4 cm`, ["C"]],
  ["num", "single", `A straight, horizontal copper wire of length 0.40 m and mass 25 g lies in a uniform horizontal magnetic field of 0.30 T. The wire makes an angle of 60° with the field direction. The wire carries a current such that the magnetic force on it points vertically upwards. Use g = 9.82 m/s².
What current makes the wire hover (the net force is zero)?
A) I = 1.02 A
B) I = 1.77 A
C) I = 2.05 A
D) I = 2.36 A
E) I = 4.09 A`, ["D"]],
  ["num", "single", `A flat circular coil of 50 turns and radius 4.0 cm is placed with its plane perpendicular to a uniform magnetic field. The field decreases uniformly from 0.80 T to 0.20 T in 0.30 s.
What is the magnitude of the induced emf in the coil?
A) 0.0101 V
B) 0.160 V
C) 0.503 V
D) 0.670 V
E) 2.01 V`, ["C"]],
  ["num", "single", `A block of mass 3.0 kg rests on a frictionless incline of angle 30°. A light string over a frictionless, massless pulley at the top of the incline connects it to a block of mass 2.0 kg hanging vertically. The system is released from rest. Use g = 9.82 m/s².
What is the tension in the string while the blocks move?
A) T = 9.82 N
B) T = 14.7 N
C) T = 17.7 N
D) T = 19.6 N
E) T = 29.5 N`, ["C"]],
  ["num", "single", `A car of mass 1200 kg drives around a flat circular curve of radius 80 m. The coefficient of static friction between the tyres and the road is 0.65. Use g = 9.82 m/s².
What is the highest speed at which the car can take the curve without skidding?
A) v = 22.6 km/h
B) v = 57.5 km/h
C) v = 81.4 km/h
D) v = 115 km/h
E) v = 163 km/h`, ["C"]],
  ["num", "single", `A satellite moves in a circular orbit 400 km above the surface of the Earth. Use G = 6.67 × 10⁻¹¹ N m²/kg², Earth's mass 5.97 × 10²⁴ kg and Earth's radius 6.37 × 10⁶ m.
What is the orbital period of the satellite?
A) T = 46.2 min
B) T = 84.4 min
C) T = 92.4 min
D) T = 131 min
E) T = 185 min`, ["C"]],
  ["num", "single", `A thin-walled hollow spherical shell (moment of inertia 2/3 mR² about a diameter) is released from rest at the top of a rough incline and rolls without slipping. The top is 0.90 m higher than the bottom. Use g = 9.82 m/s².
What is the speed of the shell at the bottom?
A) v = 2.10 m/s
B) v = 2.97 m/s
C) v = 3.26 m/s
D) v = 3.43 m/s
E) v = 3.55 m/s
F) v = 4.20 m/s`, ["C"]],
  ["num", "single", `A pump raises water from a well 12 m below ground level and discharges it at ground level with a speed of 4.0 m/s. It delivers 600 litres of water per minute (1 litre has a mass of 1.0 kg). The pump has an efficiency of 70 %. Use g = 9.82 m/s².
What electrical power must be supplied to the pump?
A) P = 0.881 kW
B) P = 1.18 kW
C) P = 1.26 kW
D) P = 1.68 kW
E) P = 1.80 kW`, ["E"]],
  ["num", "single", `A heat pump heats a house to 21 °C while the outdoor temperature is −5 °C. Its actual coefficient of performance (heating) is 3.0.
What percentage of the Carnot coefficient of performance does it reach?
A) 8.84 %
B) 26.5 %
C) 29.1 %
D) 91.6 %
E) 377 %`, ["B"]],
  ["num", "single", `A 2.5 kg copper block (specific heat capacity 385 J/(kg K)) at 400 K is dropped into a very large lake at 300 K and cools to the temperature of the lake.
What is the total change in entropy of the block and the lake?
A) ΔS = −277 J/K
B) ΔS = −43.9 J/K
C) ΔS = 0
D) ΔS = 43.9 J/K
E) ΔS = 277 J/K
F) ΔS = 321 J/K
G) ΔS = 598 J/K`, ["D"]],
  ["num", "single", `An aluminium block of mass 0.200 kg at 150 °C is dropped into 0.500 kg of water at 20 °C in a well-insulated container. The specific heat capacities are 900 J/(kg K) for aluminium and 4186 J/(kg K) for water. The container itself absorbs no heat.
What is the final temperature?
A) T = 30.3 °C
B) T = 43.0 °C
C) T = 57.1 °C
D) T = 85.0 °C
E) T = 105 °C`, ["A"]],
  ["num", "single", `Water (density 1000 kg/m³) flows steadily through a horizontal pipe whose diameter narrows from 8.0 cm to 4.0 cm. In the wide section the speed is 1.5 m/s. Treat the water as ideal.
By how much is the pressure in the wide section higher than in the narrow section?
A) Δp = 3.38 kPa
B) Δp = 10.1 kPa
C) Δp = 16.9 kPa
D) Δp = 18.0 kPa
E) Δp = 33.8 kPa`, ["C"]],
  ["num", "single", `An ideal 18.0 V source (no internal resistance) is connected to a resistor of 8.0 Ω in series with a parallel combination of a 20 Ω resistor and a 30 Ω resistor.
What power is dissipated in the 30 Ω resistor?
A) P = 3.89 W
B) P = 5.83 W
C) P = 6.48 W
D) P = 10.8 W
E) P = 16.2 W
F) P = 24.3 W`, ["A"]],
  ["num", "single", `A capacitor of 8.0 μF is charged to 60 V and then disconnected from the battery. It is then connected in parallel to an uncharged 4.0 μF capacitor (positive plate to positive plate).
How much electrical energy is lost in this process?
A) ΔU = 0
B) ΔU = 2.4 mJ
C) ΔU = 4.8 mJ
D) ΔU = 9.6 mJ
E) ΔU = 14.4 mJ`, ["C"]],
  ["sym", "single", `n moles of a monatomic ideal gas are heated at constant pressure from temperature T to temperature 3T.
How much heat is added to the gas?
A) Q = 3/2 nRT
B) Q = 2nRT
C) Q = 3nRT
D) Q = 9/2 nRT
E) Q = 5nRT
F) Q = 15/2 nRT
G) Q = 10nRT`, ["E"]],
  ["sym", "single", `A planet has a mass of 18 M and a radius of 2R, where M and R are the mass and radius of the Earth. The escape speed from the surface of the Earth is v_E.
What is the escape speed from the surface of the planet?
A) v_E
B) 3v_E/√2
C) 3v_E
D) 3√2 v_E
E) 6v_E
F) 9v_E
G) v_E/3`, ["C"]],
  ["sym", "single", `A circular loop of radius r lies in a uniform magnetic field that is perpendicular to the plane of the loop and varies in time as B(t) = B₀ sin(ωt).
What is the largest magnitude of the induced emf in the loop?
A) ε = πr²B₀ω
B) ε = 2πrB₀ω
C) ε = πr²B₀
D) ε = πr²B₀/ω
E) ε = πr²B₀ω²
F) ε = r²B₀ω
G) ε = πrB₀ω`, ["A"]],
  ["sym", "single", `Two blocks of masses m and M, with M > m, rest on a frictionless horizontal surface with a compressed light spring between them. The spring is released and pushes the blocks apart.
What fraction of the total kinetic energy ends up in the block of mass m?
A) m/(m + M)
B) M/(m + M)
C) 1/2
D) M/m
E) m/M
F) (M − m)/(M + m)
G) M²/(m + M)²`, ["B"]],
  ["sym", "single", `A block of mass m is attached to a horizontal spring with spring constant k on a frictionless table. It is pulled a distance A from equilibrium and released from rest.
What is the maximum speed of the block?
A) v = A√(k/m)
B) v = A√(m/k)
C) v = Ak/m
D) v = A²k/m
E) v = A√(km)
F) v = Akm
G) v = A/√(km)`, ["A"]],
  ["stat", "single", `An ideal gas in a cylinder with a movable piston is compressed slowly at constant pressure by an external force, and the cylinder walls conduct heat so that the gas stays at the same pressure.
Which row gives the correct signs for the change in internal energy ΔU, the work W done by the gas and the heat Q added to the gas?
A) ΔU > 0, W < 0, Q < 0
B) ΔU < 0, W < 0, Q < 0
C) ΔU < 0, W > 0, Q < 0
D) ΔU < 0, W < 0, Q > 0
E) ΔU = 0, W < 0, Q < 0
F) ΔU > 0, W < 0, Q > 0
G) ΔU < 0, W > 0, Q > 0`, ["B"]],
  ["stat", "single", `A bar magnet is dropped with its north pole pointing down and falls along the vertical axis of a horizontal copper ring. Consider the moment when the magnet is above the ring and approaching it.
Which statement is correct?
A) Seen from above the induced current is clockwise, and the magnet's acceleration is greater than g.
B) Seen from above the induced current is clockwise, and the magnet's acceleration is less than g.
C) Seen from above the induced current is counter-clockwise, and the magnet's acceleration is greater than g.
D) Seen from above the induced current is counter-clockwise, and the magnet's acceleration is less than g.
E) Seen from above the induced current is counter-clockwise, and the magnet's acceleration is exactly g.
F) No current is induced, and the magnet's acceleration is exactly g.
G) Seen from above the induced current is clockwise, and the magnet's acceleration is exactly g.`, ["D"]],
  ["stat", "single", `A satellite moves in a circular orbit around the Earth.
Which of the following statements is correct?
A) Astronauts in the satellite float because the gravitational force is zero at that height.
B) The speed of the satellite does not depend on its mass.
C) The speed of the satellite is higher the larger the radius of the orbit.
D) The gravitational force does positive work on the satellite during every quarter of an orbit.
E) The net force on the satellite is zero.
F) A heavier satellite in the same orbit has a longer period.
G) The kinetic energy of the satellite is twice the magnitude of its gravitational potential energy.`, ["B"]],
  ["stat", "single", `Two long, straight, parallel wires carry currents I and 3I in opposite directions.
Which statement is correct?
A) The wires attract each other, and the force on the wire with 3I is three times larger.
B) The wires repel each other, and the force on the wire with 3I is three times larger.
C) The wires attract each other, and the forces on the two wires are equal in magnitude.
D) The wires repel each other, and the forces on the two wires are equal in magnitude.
E) The wires repel each other, and the force on the wire with I is three times larger.
F) There is no force, because the magnetic fields cancel between the wires.
G) The wires attract each other, and the force on the wire with I is three times larger.`, ["D"]],
];

/* round 7 (hard style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const G39 = [
  ["num", "single", `Two capacitors, C₁ = 4.0 μF and C₂ = 12 μF, are connected in series across a 24 V battery that stays connected. A dielectric slab with κ = 3.0 is then pushed fully into C₁, filling the whole space between its plates. How much work is done by the battery during this process?
A) W = 0.22 mJ
B) W = 0.43 mJ
C) W = 0.86 mJ
D) W = 1.73 mJ
E) W = 3.46 mJ`, ["D"]],
  ["num", "single", `A pump with an overall efficiency of 65 % lifts water from a large reservoir (water initially at rest) through a vertical height of 18 m and discharges it into the air from a nozzle at 6.0 m/s. The mass flow is 4.0 kg/s. What electrical power must the pump motor draw? (g = 9.82 m/s²)
A) P = 0.51 kW
B) P = 0.78 kW
C) P = 1.09 kW
D) P = 1.20 kW
E) P = 1.31 kW`, ["D"]],
  ["num", "single", `A real heat engine operates between a hot reservoir at 650 K and a cold reservoir at 290 K. Its efficiency is 60 % of the Carnot efficiency for these temperatures, and it delivers a mechanical power of 45 kW. At what rate is entropy produced in the two reservoirs together?
A) 52 W/K
B) 103 W/K
C) 155 W/K
D) 208 W/K
E) 312 W/K`, ["B"]],
  ["num", "single", `A rectangular coil with 80 turns and area 0.025 m² rotates at 1200 rpm about an axis perpendicular to a uniform magnetic field of 0.30 T. The coil terminals are connected to a 15 Ω resistor; the resistance of the coil itself is negligible. What average mechanical power is needed to keep the coil rotating at constant speed?
A) P = 4.8 W
B) P = 9.6 W
C) P = 95 W
D) P = 190 W
E) P = 379 W`, ["D"]],
  ["num", "single", `A proton moves at 3.0×10⁵ m/s parallel to a long straight wire, in the same direction as the current of 50 A in the wire, at a perpendicular distance of 2.0 cm from it. What is the magnitude of the proton's acceleration? (μ₀ = 4π×10⁻⁷ T·m/A, e = 1.602×10⁻¹⁹ C, m_p = 1.673×10⁻²⁷ kg)
A) a = 1.4×10⁷ m/s²
B) a = 7.2×10⁹ m/s²
C) a = 1.4×10¹⁰ m/s²
D) a = 2.9×10¹⁰ m/s²
E) a = 4.5×10¹⁰ m/s²`, ["C"]],
  ["num", "single", `A flat rectangular coil of 150 turns, 4.0 cm by 6.0 cm, carries a current of 0.80 A in a uniform magnetic field of 0.25 T. The coil is held with its plane at 30° to the direction of the field. How much work must an external agent do to turn the coil slowly from its stable equilibrium orientation to this position?
A) W = 9.6 mJ
B) W = 36 mJ
C) W = 62 mJ
D) W = 72 mJ
E) W = 108 mJ`, ["B"]],
  ["num", "single", `A ball is kicked from level ground with a speed of 25 m/s at 40° above the horizontal towards a building with a long, flat roof 6.0 m above the ground. Neglect air resistance (g = 9.82 m/s²). At what horizontal distance from the kicking point does the ball land on the roof?
A) x = 8.2 m
B) x = 31 m
C) x = 54 m
D) x = 63 m
E) x = 69 m`, ["C"]],
  ["num", "single", `1.5 mol of a monatomic ideal gas starts at p₁ = 2.0×10⁵ Pa and T₁ = 400 K. It is cooled at constant volume until the pressure has halved, then heated at constant pressure until the temperature is 400 K again, and finally compressed isothermally back to the initial state. What is the net work done by the gas in one such cycle? (R = 8.314 J/(mol·K))
A) W = −3.46 kJ
B) W = −2.49 kJ
C) W = −0.96 kJ
D) W = +0.96 kJ
E) W = +2.49 kJ
F) W = +3.46 kJ`, ["C"]],
  ["num", "single", `0.50 mol of a diatomic ideal gas (C_V = 5R/2, γ = 1.40) at 300 K is compressed adiabatically and reversibly to one eighth of its volume, and then cooled at constant volume back to 300 K. What is the entropy change of the gas during the cooling? (R = 8.314 J/(mol·K))
A) ΔS = −12.1 J/K
B) ΔS = −8.6 J/K
C) ΔS = −3.5 J/K
D) ΔS = +3.5 J/K
E) ΔS = +8.6 J/K
F) ΔS = +12.1 J/K`, ["B"]],
  ["num", "single", `A battery with emf 12 V and internal resistance 0.50 Ω is connected to a 6.0 Ω resistor in series with a parallel combination of a 12 Ω resistor and a 4.0 Ω resistor. What power is dissipated in the 12 Ω resistor?
A) P = 0.60 W
B) P = 1.20 W
C) P = 1.33 W
D) P = 3.41 W
E) P = 9.6 W`, ["B"]],
  ["num", "single", `Two blocks of masses 3.0 kg and 5.0 kg hang on either side of a rope that runs over a pulley. The pulley is a solid uniform disc of mass 4.0 kg and radius 0.10 m, and the rope does not slip on it. The system is released from rest. What is the tension in the part of the rope attached to the 5.0 kg block? (g = 9.82 m/s²)
A) T = 29.5 N
B) T = 35.4 N
C) T = 36.8 N
D) T = 39.3 N
E) T = 49.1 N`, ["D"]],
  ["num", "single", `A road curve of radius 80 m is banked at 15° to the horizontal. The coefficient of static friction between tyres and road is 0.30. What is the largest speed at which a car can take the curve without sliding up the slope? (g = 9.82 m/s²)
A) v = 14.5 m/s
B) v = 15.4 m/s
C) v = 20.3 m/s
D) v = 22.0 m/s
E) v = 31.2 m/s`, ["D"]],
  ["num", "single", `A 2.0 kg block slides at 5.0 m/s on a frictionless horizontal surface and hits a 3.0 kg block that is at rest and attached to a horizontal spring with force constant 800 N/m (the other end of the spring is fixed). The blocks stick together. What is the maximum compression of the spring?
A) x = 11 cm
B) x = 12 cm
C) x = 16 cm
D) x = 20 cm
E) x = 25 cm`, ["C"]],
  ["num", "single", `A probe is launched straight up from the surface of Mars with an initial speed of 3.0 km/s. Mars has mass 6.42×10²³ kg and radius 3.39×10⁶ m (G = 6.674×10⁻¹¹ N·m²/kg²). Neglect the atmosphere and the rotation of Mars. What maximum height above the surface does the probe reach?
A) h = 4.6×10² km
B) h = 1.2×10³ km
C) h = 1.9×10³ km
D) h = 3.4×10³ km
E) h = 5.3×10³ km`, ["C"]],
  ["num", "single", `A hollow, thin-walled copper ball of mass 0.60 kg (specific heat 385 J/(kg·K)) and outer radius 5.0 cm is at a uniform temperature of 600 K in a large evacuated chamber whose walls are at 300 K. The ball has emissivity 0.80 (σ = 5.67×10⁻⁸ W/(m²K⁴)). At what rate is the temperature of the ball initially falling?
A) 0.071 K/s
B) 0.19 K/s
C) 0.75 K/s
D) 0.80 K/s
E) 0.94 K/s`, ["C"]],
  ["num", "single", `A closed tank contains water to a depth of 2.0 m above a small hole in its side wall. The air above the water is kept at a gauge pressure of 150 kPa (relative to the atmosphere outside). The hole is 1.5 m above level ground, and the water leaves horizontally. The water level may be considered constant (g = 9.82 m/s², ρ = 1000 kg/m³). At what horizontal distance from the tank does the jet hit the ground?
A) x = 3.5 m
B) x = 7.2 m
C) x = 10.2 m
D) x = 14.4 m
E) x = 20.4 m`, ["C"]],
  ["sym", "single", `A battery of emf ε and internal resistance r is connected to two resistors, R and 2R, in parallel. What is the voltage across the terminals of the battery?
A) V = εR/(R + r)
B) V = 2εR/(2R + 3r)
C) V = 3εR/(3R + 2r)
D) V = 3εR/(3R + r)
E) V = 2εR/(3R + 2r)`, ["B"]],
  ["sym", "single", `A yo-yo is a solid uniform disc of mass m and radius R. A light string is wound around a thin axle of radius R/3 (the axle's own mass and moment of inertia are negligible). The free end of the string is held fixed, and the yo-yo is released from rest and descends with the string unwinding without slipping. What is the speed of its centre after it has descended a height h?
A) v = √(2gh)
B) v = √(4gh/3)
C) v = √(8gh/11)
D) v = √(4gh/11)
E) v = √(2gh/11)`, ["D"]],
  ["sym", "single", `A uniform disc-shaped platform of mass M and radius R rotates freely about its vertical symmetry axis with angular speed ω₀. A person of mass m, treated as a point mass, stands at the edge of the platform and then walks inwards to a point a distance R/2 from the axis. What is the angular speed of the platform afterwards?
A) ω = ω₀(2M + m)/(2M + 4m)
B) ω = ω₀(M + 2m)/M
C) ω = ω₀(2M + 2m)/(2M + m)
D) ω = ω₀(2M + 4m)/(2M + m)
E) ω = ω₀(4M + 4m)/(4M + m)`, ["D"]],
  ["sym", "single", `A simple pendulum of length L hangs from the ceiling of a railway carriage that accelerates horizontally with constant acceleration a. What is the period of small oscillations of the pendulum about its new equilibrium position?
A) T = 2π√(L/g)
B) T = 2π√(L/(g + a))
C) T = 2π√(L/(g − a))
D) T = 2π√(L/√(g² + a²))
E) T = 2π√(L/√(g² − a²))`, ["D"]],
  ["sym", "single", `A projectile of mass m and speed v₀ collides head-on and elastically with a stationary target of mass M. What fraction of its initial kinetic energy does the projectile have immediately after the collision?
A) (m − M)/(m + M)
B) ((m − M)/(m + M))²
C) 4mM/(m + M)²
D) (m/(m + M))²
E) m/(m + M)
F) (2m/(m + M))²`, ["B"]],
  ["stat", "single", `A long solenoid stands vertically and carries a current that is counterclockwise as seen from above; the current is increased at a constant rate. A closed circular copper ring lies horizontally around the solenoid, coaxial with it and with a larger radius than the solenoid. The magnetic field outside the solenoid is negligible. Which statement is correct?
A) No current flows in the ring, because the magnetic field at the position of the ring is zero.
B) The induced current is counterclockwise seen from above and increases in magnitude with time.
C) The induced current is counterclockwise seen from above and constant in magnitude.
D) The induced current is clockwise seen from above and increases in magnitude with time.
E) The induced current is clockwise seen from above and constant in magnitude.
F) The induced current is clockwise seen from above and would be larger if the ring had a larger radius.`, ["E"]],
  ["stat", "single", `A neutral, hollow, spherical conducting shell has a point charge +Q placed off-centre inside its cavity (not touching the shell). Which statement is correct?
A) The inner surface carries −Q spread uniformly, so the field in the cavity is the same as for a charge at the centre of the cavity.
B) The outer surface carries +Q distributed uniformly, and the field outside is that of a point charge +Q at the centre of the shell.
C) The outer surface carries +Q concentrated on the side closest to the point charge.
D) The outer surface carries no charge, because the shell is neutral overall.
E) The electric field outside the shell is zero, because the conductor shields the charge.
F) The electric field inside the conducting material is non-zero and points towards the point charge.
G) The net force on the point charge is zero, because the shell as a whole is neutral.`, ["B"]],
  ["stat", "single", `A reversible heat engine takes heat Qh from a hot reservoir at temperature Th and rejects heat Qc to a cold reservoir at temperature Tc during one complete cycle, delivering work W. Which statement about entropy is correct?
A) The entropy of the working substance increases by Qh/Th − Qc/Tc in each cycle.
B) The entropy of the working substance is unchanged over a cycle, and the cold reservoir gains exactly as much entropy as the hot reservoir loses.
C) The entropy of the working substance is unchanged over a cycle, but the cold reservoir gains less entropy than the hot reservoir loses, because Qc < Qh.
D) The entropy of the working substance is unchanged over a cycle, but the cold reservoir gains more entropy than the hot reservoir loses, because Tc < Th.
E) The entropy of the universe increases by W/Th in each cycle.`, ["B"]],
  ["stat", "single", `A beaker of water stands on a digital scale. A solid iron ball of mass m and volume V hangs from a thread held in the hand and is lowered until it is completely submerged, without touching the beaker, and no water spills. How does the reading of the scale change? (ρ_w is the density of water.)
A) It is unchanged, because the ball is carried by the thread.
B) It increases by the weight of the ball, mg.
C) It increases by the weight of the displaced water, ρ_w·V·g.
D) It increases by the tension in the thread.
E) It increases by mg − ρ_w·V·g.
F) It increases by ρ_w·V·g only if the ball is less dense than water.`, ["C"]],
];

/* round 7 (multi style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const H40 = [
  ["num", "single", `A rigid steel cylinder of volume 12.0 L contains 1.50 mol of helium, treated as an ideal gas, at a temperature of 20.0 °C. Use R = 8.314 J/(mol·K). What is the pressure of the gas?
A) p = 305 Pa
B) p = 20.8 kPa
C) p = 152 kPa
D) p = 305 kPa
E) p = 610 kPa
F) p = 3.05 MPa`, ["D"]],
  ["stat", "multiple", `Two identical rigid containers A and B hold ideal gases at the same temperature of 300 K. Container A holds 1.0 mol of nitrogen (N₂) and container B holds 1.0 mol of helium (He). At 300 K the rotation of the N₂ molecules is fully active, while vibration can be ignored. Select all correct answers.
A) pA > pB
B) pA = pB
C) vrms,A > vrms,B
D) vrms,A < vrms,B
E) The average translational kinetic energy per molecule is larger in B
F) The average translational kinetic energy per molecule is the same in A and B
G) Eint,A = Eint,B
H) Eint,A > Eint,B`, ["B","D","F","H"]],
  ["num", "single", `A simple pendulum has a period of 1.50 s on Earth, where g = 9.82 m/s². The same pendulum is taken to the Moon, where g = 1.62 m/s², and made to swing with small amplitude. What is its period on the Moon?
A) T = 0.609 s
B) T = 1.50 s
C) T = 2.46 s
D) T = 3.69 s
E) T = 9.09 s`, ["D"]],
  ["num", "multiple", `A trolley of mass 0.50 kg is attached to a horizontal spring with spring constant k = 200 N/m and moves back and forth on a frictionless track with amplitude 0.10 m. Select all correct statements.
A) The period is 0.31 s
B) The maximum speed is 2.0 m/s
C) The maximum acceleration is 20 m/s²
D) The total mechanical energy is 1.0 J
E) At x = 0.050 m from equilibrium the speed is 1.7 m/s
F) At x = 0.050 m from equilibrium the kinetic energy is half of the total energy
G) If the amplitude were doubled, the period would double
H) The angular frequency is 400 rad/s`, ["A","B","D","E"]],
  ["num", "multiple", `A ball is kicked from level ground with a speed of 20.0 m/s at an angle of 35.0° above the horizontal. Ignore air resistance and use g = 9.82 m/s². Select the correct value of the horizontal range R and the correct value of the total time of flight T.
A) R = 23.4 m
B) R = 38.3 m
C) R = 40.7 m
D) R = 76.6 m
E) T = 1.17 s
F) T = 2.04 s
G) T = 2.34 s
H) T = 4.07 s`, ["B","G"]],
  ["num", "multiple", `A river is 60 m wide and flows at 0.80 m/s. A swimmer who can swim at 1.20 m/s in still water always points her body straight across the river, perpendicular to the banks. Select all correct statements.
A) She crosses the river in 50 s
B) She crosses the river in 75 s
C) She lands 40 m downstream of her starting point
D) She lands 90 m downstream of her starting point
E) Her speed relative to the ground is 1.44 m/s
F) Her speed relative to the ground is 2.00 m/s
G) The crossing time would be shorter if the river flowed faster
H) She lands 30 m downstream of her starting point`, ["A","C","E"]],
  ["num", "single", `A car drives around a flat circular bend of radius 80 m. The coefficient of static friction between the tyres and the road is 0.65. Use g = 9.82 m/s². What is the highest speed at which the car can take the bend without sliding?
A) v = 11.3 m/s
B) v = 16.0 m/s
C) v = 22.6 m/s
D) v = 32.0 m/s
E) v = 34.8 m/s
F) v = 81.4 m/s`, ["C"]],
  ["sym", "single", `A crate of mass m is pulled up a rough ramp that is inclined at an angle θ to the horizontal. The pulling force F is directed parallel to the ramp, and the coefficient of kinetic friction between crate and ramp is μ. The crate moves up the ramp at constant speed. What is the magnitude of F?
A) F = mg sinθ
B) F = μmg cosθ
C) F = mg(sinθ − μ cosθ)
D) F = mg(sinθ + μ cosθ)
E) F = mg(cosθ + μ sinθ)
F) F = mg(μ sinθ − cosθ)
G) F = mg(sinθ + μ)
H) F = μmg(sinθ + cosθ)`, ["D"]],
  ["sym", "single", `A winch with efficiency η (0 < η < 1) lifts a load of mass m at constant speed through a height h. Here g is the acceleration of gravity. How much electrical energy does the winch draw from the supply?
A) E = mgh
B) E = ηmgh
C) E = mgh/η
D) E = mgh(1 + η)
E) E = mgh/(1 − η)
F) E = mgh(1 − η)
G) E = mgh/(2η)
H) E = η²mgh`, ["C"]],
  ["stat", "multiple", `A sled slides straight down a snow-covered slope at constant speed. All the energy that is dissipated ends up as thermal energy in the sled and the snow. Select all correct statements.
A) The kinetic energy of the sled is constant
B) The total mechanical energy of the sled and the Earth is conserved
C) The net work done on the sled is zero
D) The work done by the normal force on the sled is positive
E) The work done by friction on the sled is negative
F) The thermal energy produced equals the decrease in gravitational potential energy
G) The work done by gravity on the sled is zero
H) The work done by friction is larger in magnitude than the work done by gravity`, ["A","C","E","F"]],
  ["num", "single", `An electron starts from rest and is accelerated through a potential difference of 250 V in vacuum. Use e = 1.602×10⁻¹⁹ C and me = 9.109×10⁻³¹ kg. What is the speed of the electron afterwards?
A) v = 2.19×10⁵ m/s
B) v = 6.63×10⁶ m/s
C) v = 9.38×10⁶ m/s
D) v = 1.33×10⁷ m/s
E) v = 8.79×10¹³ m/s`, ["C"]],
  ["stat", "multiple", `An isolated point charge +Q sits in vacuum, and the electric potential is zero infinitely far away. Test charges are moved in the field of Q. Select all correct statements.
A) Doubling the distance from Q halves the field strength
B) Doubling the distance from Q reduces the field strength to a quarter
C) Doubling the distance from Q halves the potential
D) When a positive test charge moves from distance r to 2r, the field does positive work on it
E) When a negative test charge moves from distance r to 2r, its potential energy decreases
F) When a test charge moves along a circle of radius r around Q, the field does no work on it
G) The potential is negative at all distances from Q
H) When a negative test charge moves from distance r to 2r, the field does negative work on it`, ["B","C","D","F","H"]],
  ["num", "single", `A small moon has mass 7.35×10²² kg and radius 1.74×10⁶ m, and has no atmosphere. Use G = 6.674×10⁻¹¹ N·m²/kg². What is the minimum launch speed from the surface for an object to escape the moon's gravity completely?
A) v = 1.19×10³ m/s
B) v = 1.68×10³ m/s
C) v = 2.37×10³ m/s
D) v = 3.36×10³ m/s
E) v = 5.64×10⁶ m/s`, ["C"]],
  ["stat", "multiple", `Two planets P₁ and P₂ move on circular orbits around the same star. The orbital radius of P₂ is 9 times that of P₁. Select all correct statements.
A) The orbital period of P₂ is 27 times that of P₁
B) The orbital period of P₂ is 9 times that of P₁
C) The orbital speed of P₂ is one third of that of P₁
D) The orbital speed of P₂ is one ninth of that of P₁
E) The centripetal acceleration of P₂ is 1/81 of that of P₁
F) The angular velocity of P₂ is one third of that of P₁
G) For equal planet masses, the gravitational force on P₂ is 1/9 of that on P₁
H) T²/r³ has the same value for both planets`, ["A","C","E","H"]],
  ["num", "single", `A heat pump keeps a house at 22 °C while the outdoor temperature is −3 °C. The pump draws an electric power of 2.0 kW, and its coefficient of performance is 40 % of the Carnot value for the same temperatures. How much heat per second does it deliver to the house?
A) 0.704 kW
B) 7.45 kW
C) 8.65 kW
D) 9.45 kW
E) 23.6 kW`, ["D"]],
  ["num", "multiple", `By heat conduction, 1500 J flows from a large reservoir at 400 K to a large reservoir at 300 K. The temperatures of the reservoirs stay practically constant and nothing else changes. Select all correct statements.
A) The entropy change of the hot reservoir is −5.00 J/K
B) The entropy change of the hot reservoir is −3.75 J/K
C) The entropy change of the cold reservoir is +3.75 J/K
D) The entropy change of the cold reservoir is +5.00 J/K
E) The total entropy change is 0
F) The total entropy change is +1.25 J/K
G) The total entropy change is −1.25 J/K
H) The total entropy change is +8.75 J/K`, ["B","D","F"]],
  ["num", "multiple", `A monatomic ideal gas of 2.0 mol is heated at constant pressure from 300 K to 450 K. Use R = 8.314 J/(mol·K). Select the correct value of the work W done by the gas and the correct value of the change ΔU in its internal energy.
A) W = −2.49 kJ
B) W = 2.49 kJ
C) W = 3.74 kJ
D) W = 6.24 kJ
E) ΔU = 2.49 kJ
F) ΔU = 3.74 kJ
G) ΔU = 6.24 kJ`, ["B","F"]],
  ["num", "single", `A glowing metal sphere of radius 0.10 m and temperature 500 K behaves as a black body. It hangs in a large room whose walls are at 300 K. Use σ = 5.67×10⁻⁸ W/(m²·K⁴). What is the net power the sphere loses by radiation?
A) P = 11.4 W
B) P = 96.9 W
C) P = 388 W
D) P = 445 W
E) P = 1.55 kW`, ["C"]],
  ["num", "single", `A mug contains 0.200 kg of hot tea at 80.0 °C. You add 0.050 kg of ice at 0 °C and stir until everything is at the same temperature, with no heat exchange with the surroundings. Treat the tea as water: c = 4186 J/(kg·K) and latent heat of fusion Lf = 334 kJ/kg. What is the final temperature?
A) T = 0.2 °C
B) T = 48.0 °C
C) T = 60.0 °C
D) T = 64.0 °C
E) T = 80.0 °C`, ["B"]],
  ["num", "multiple", `A gun of mass 4.0 kg, not counting the bullet, rests on a frictionless horizontal surface and is free to move. It fires a horizontal bullet of mass 20 g, which leaves with a speed of 400 m/s relative to the ground. Select all correct statements.
A) The gun recoils at 2.0 m/s
B) The gun recoils at 0.50 m/s
C) The magnitudes of the momenta of the bullet and the gun are equal
D) The kinetic energies of the bullet and the gun are equal
E) The bullet has 200 times the kinetic energy of the gun
F) The total kinetic energy after the shot is 1.61 kJ
G) The total momentum after the shot is 8.0 kg·m/s
H) The total kinetic energy is conserved in the shot`, ["A","C","E","F"]],
  ["sym", "single", `A solid cylindrical flywheel of mass M and radius R can rotate about a frictionless axle through its centre and is initially at rest. A constant torque τ is applied to it for a time t. What is the rotational kinetic energy of the flywheel at the end of this time?
A) K = τ²t²/(4MR²)
B) K = τ²t²/(2MR²)
C) K = τ²t²/(MR²)
D) K = 5τ²t²/(4MR²)
E) K = 2τ²t²/(MR²)`, ["C"]],
  ["num", "multiple", `Two long straight parallel wires in vacuum are 0.10 m apart. They carry currents of 5.0 A and 8.0 A in the same direction. Use μ₀ = 4π×10⁻⁷ T·m/A. Select all correct statements.
A) The wires attract each other
B) The wires repel each other
C) The force per unit length on each wire is 8.0×10⁻⁵ N/m
D) The force per unit length on each wire is 1.6×10⁻⁴ N/m
E) The force per unit length on the 8.0 A wire is larger than on the 5.0 A wire
F) If one current is reversed, the force per unit length keeps its size but the wires repel each other
G) If the separation is doubled, the force per unit length becomes 4.0×10⁻⁵ N/m
H) If the separation is doubled, the force per unit length becomes 2.0×10⁻⁵ N/m`, ["A","C","F","G"]],
  ["sym", "single", `A coil with N turns and cross-sectional area A has its axis parallel to a uniform magnetic field. The field decreases uniformly from B₀ to zero in a time t. What is the magnitude of the induced emf in the coil?
A) ε = AB₀/t
B) ε = NAB₀/(2t)
C) ε = NAB₀/t
D) ε = 2NAB₀/t
E) ε = NAB₀t
F) ε = NB₀/(At)`, ["C"]],
  ["num", "multiple", `An ideal transformer has 1200 turns on the primary coil and 120 turns on the secondary coil. The primary is connected to a 230 V alternating-current supply, and the secondary is connected to a resistor of 5.0 Ω. Select all correct statements.
A) The secondary voltage is 2.30 kV
B) The secondary voltage is 23.0 V
C) The secondary current is 4.6 A
D) The primary current is 46 A
E) The primary current is 0.46 A
F) The power delivered to the resistor is 106 W
G) The power drawn from the supply is smaller than the power delivered to the resistor
H) The secondary voltage would still be 23 V if the primary were connected to a 230 V direct-current supply`, ["B","C","E","F"]],
  ["sym", "single", `A solid cube with edge a and density ρ floats in a liquid of density ρf > ρ, with its top face horizontal. A small weight is placed on top of the cube until the cube is just completely submerged, with its top face level with the liquid surface. What is the mass m of the weight?
A) m = ρa³
B) m = ρf a³
C) m = (ρf − ρ)a³
D) m = (ρf + ρ)a³
E) m = (ρf − ρ)a³/2
F) m = ρ(ρf − ρ)a³/ρf`, ["C"]],
];

/* round 7 (bilingual style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const I41 = [
  ["num", "single", `Et batteri på 24 V uden indre modstand er koblet til en modstand på 12 Ω i serie med en parallelforbindelse af en modstand på 20 Ω og en modstand på 30 Ω. Hvor stor er strømmen gennem modstanden på 30 Ω?
A battery of 24 V with no internal resistance is connected to a 12 Ω resistor in series with a parallel combination of a 20 Ω resistor and a 30 Ω resistor. What is the current through the 30 Ω resistor?
A) I = 0.24 A
B) I = 0.40 A
C) I = 0.60 A
D) I = 0.80 A
E) I = 1.00 A
F) I = 1.20 A
G) I = 2.00 A`, ["B"]],
  ["num", "single", `To batterier med emk 12 V og 6 V og ubetydelig indre modstand er koblet i serie i en enkelt sløjfe med modsat polaritet (de modarbejder hinanden). I sløjfen sidder også en modstand på 4 Ω og en modstand på 2 Ω i serie. Hvor stor er effekten, der afsættes i modstanden på 4 Ω?
Two batteries with emf 12 V and 6 V and negligible internal resistance are connected in a single loop with opposite polarity (they oppose each other). The loop also contains a 4 Ω resistor and a 2 Ω resistor in series. What is the power dissipated in the 4 Ω resistor?
A) P = 1.0 W
B) P = 2.0 W
C) P = 4.0 W
D) P = 6.0 W
E) P = 9.0 W
F) P = 16 W
G) P = 36 W`, ["C"]],
  ["stat", "single", `Tre identiske glødepærer A, B og C er koblet til et batteri uden indre modstand. Pære A sidder i serie med parallelforbindelsen af B og C. Pære C skrues nu løs, så den ikke længere leder strøm. Pærernes modstand antages at være uændret. Hvad sker der med lysstyrken af A og B?
Three identical light bulbs A, B and C are connected to a battery with no internal resistance. Bulb A is in series with the parallel combination of B and C. Bulb C is now unscrewed so that it no longer conducts. The resistance of each bulb is assumed to stay the same. What happens to the brightness of A and B?
A) A becomes brighter and B becomes brighter
B) A becomes dimmer and B becomes brighter
C) A becomes brighter and B becomes dimmer
D) A becomes dimmer and B becomes dimmer
E) A is unchanged and B becomes brighter
F) A and B are both unchanged
G) A becomes dimmer and B is unchanged
H) A goes out and B becomes brighter`, ["B"]],
  ["num", "single", `Kuldioxidmolekyler (molmasse 44.0 g/mol) i en gasflaske kan behandles som en ideal gas ved 300 K. Brug R = 8.314 J/(mol·K). Hvad er rod-mean-square-hastigheden af molekylerne?
Carbon dioxide molecules (molar mass 44.0 g/mol) in a gas bottle can be treated as an ideal gas at 300 K. Use R = 8.314 J/(mol·K). What is the rms speed of the molecules?
A) v = 124 m/s
B) v = 337 m/s
C) v = 380 m/s
D) v = 412 m/s
E) v = 583 m/s
F) v = 1.70×10⁵ m/s`, ["D"]],
  ["num", "single", `En stiv ståltank med volumen 20.0 L indeholder 3.00 mol af en ideal gas ved 25 °C. Tanken opvarmes til 175 °C. Brug R = 8.314 J/(mol·K). Hvad er trykket i tanken efter opvarmningen?
A rigid steel tank of volume 20.0 L contains 3.00 mol of an ideal gas at 25 °C. The tank is heated to 175 °C. Use R = 8.314 J/(mol·K). What is the pressure in the tank after heating?
A) p = 559 Pa
B) p = 218 kPa
C) p = 372 kPa
D) p = 559 kPa
E) p = 2.60 MPa`, ["D"]],
  ["num", "single", `En sonde skal opsendes fra overfladen af en atmosfærefri planet med massen 6.40×10²³ kg og radius 3.39×10⁶ m. Brug G = 6.674×10⁻¹¹ N·m²/kg². Hvad er den mindste starthastighed, så sonden slipper helt væk fra planeten?
A probe is to be launched from the surface of an airless planet of mass 6.40×10²³ kg and radius 3.39×10⁶ m. Use G = 6.674×10⁻¹¹ N·m²/kg². What is the smallest launch speed that lets the probe escape the planet completely?
A) v = 3.55 km/s
B) v = 5.02 km/s
C) v = 7.10 km/s
D) v = 1.26×10⁴ km/s
E) v = 2.52×10⁴ km/s`, ["B"]],
  ["sym", "single", `En planet har massen M og radius R og ingen atmosfære. Et legeme slippes fra hvile i højden R over planetens overflade (afstand 2R fra centrum). Hvilken hastighed har legemet lige før det rammer overfladen?
A planet has mass M and radius R and no atmosphere. An object is released from rest at a height R above the surface of the planet (distance 2R from the centre). What is the speed of the object just before it hits the surface?
A) v = √(GM/(4R))
B) v = √(GM/(2R))
C) v = √(GM/R)
D) v = √(2GM/R)
E) v = √(4GM/R)
F) v = GM/R`, ["C"]],
  ["num", "single", `En pumpe løfter 3.00 kg vand hvert sekund fra en brønd op i en tank 12.0 m højere oppe. Vandet ankommer med ubetydelig hastighed. Elmotoren har en virkningsgrad på 60.0 %. Brug g = 9.82 m/s². Hvilken elektrisk effekt skal motoren tilføres?
A pump lifts 3.00 kg of water every second from a well up to a tank 12.0 m higher. The water arrives with negligible speed. The electric motor has an efficiency of 60.0 %. Use g = 9.82 m/s². What electric power must be supplied to the motor?
A) P = 60.0 W
B) P = 212 W
C) P = 354 W
D) P = 589 W
E) P = 983 W`, ["D"]],
  ["num", "single", `Et barn trækker en kælk med massen 12.0 kg med en kraft på 60.0 N, der peger 25.0° over vandret, over en afstand på 15.0 m. Kælken starter fra hvile, og den konstante friktionskraft fra sneen er 20.0 N. Hvad er kælkens fart efter de 15.0 m?
A child pulls a sled of mass 12.0 kg with a force of 60.0 N directed 25.0° above the horizontal, over a distance of 15.0 m. The sled starts from rest and the constant friction force from the snow is 20.0 N. What is the speed of the sled after the 15.0 m?
A) v = 3.66 m/s
B) v = 6.56 m/s
C) v = 9.27 m/s
D) v = 10.0 m/s
E) v = 11.7 m/s`, ["C"]],
  ["sym", "single", `En rutsjebanevogn passerer toppen af en cirkelformet bue med radius r. På toppen er normalkraften fra skinnerne på vognen præcis halvdelen af vognens tyngdekraft. Hvilken fart har vognen på toppen?
A roller-coaster car passes the top of a circular arch of radius r. At the top, the normal force from the track on the car is exactly half of the car's weight. What is the speed of the car at the top?
A) v = √(gr/4)
B) v = √(gr/2)
C) v = √(gr)
D) v = √(3gr/2)
E) v = √(2gr)
F) v = gr/2`, ["B"]],
  ["num", "single", `En fodboldspiller sparker en bold fra jorden med farten 20.0 m/s i en vinkel på 35.0° over vandret. Se bort fra luftmodstand og brug g = 9.82 m/s². Hvor langt fra afsparkspunktet lander bolden på det vandrette underlag?
A football player kicks a ball from the ground with a speed of 20.0 m/s at an angle of 35.0° above the horizontal. Ignore air resistance and use g = 9.82 m/s². How far from the kick does the ball land on the level ground?
A) L = 19.1 m
B) L = 23.4 m
C) L = 38.3 m
D) L = 40.7 m
E) L = 46.7 m`, ["C"]],
  ["num", "single", `En spildtromle (tyndvægget hul cylinder) på en spil har massen 8.00 kg og radius 0.250 m. Den roterer med 1200 omdrejninger i minuttet og bremses med et konstant bremsemoment til den står stille efter 6.00 s. Hvor stort er bremsemomentet?
A winch drum (thin-walled hollow cylinder) has mass 8.00 kg and radius 0.250 m. It rotates at 1200 revolutions per minute and is brought to rest by a constant braking torque in 6.00 s. What is the magnitude of the braking torque?
A) τ = 1.67 N·m
B) τ = 5.24 N·m
C) τ = 10.5 N·m
D) τ = 20.9 N·m
E) τ = 100 N·m`, ["C"]],
  ["sym", "single", `En barn med massen m løber tangentielt med farten v og hopper op på kanten af et stillestående karrusel, der kan behandles som en homogen skive med massen M og radius R, drejelig om en lodret akse gennem centrum uden gnidning. Hvilken vinkelhastighed har karrusellen og barnet lige efter hoppet?
A child of mass m runs tangentially with speed v and jumps onto the rim of a stationary merry-go-round, which can be treated as a uniform disc of mass M and radius R that can rotate freely about a vertical axis through its centre. What is the angular speed of the merry-go-round with the child just after the jump?
A) ω = mv/((M+m)R)
B) ω = mv/(MR)
C) ω = 2mv/(MR)
D) ω = 2mv/((M+2m)R)
E) ω = mv/((M+2m)R)
F) ω = 2mv/((M+m)R)`, ["D"]],
  ["num", "single", `En bil med massen 1500 kg kører ind i en fast mur med farten 12.0 m/s og preller tilbage med farten 2.00 m/s. Kontakten varer 0.150 s. Hvor stor er den gennemsnitlige kraft fra muren på bilen?
A car of mass 1500 kg drives into a solid wall at a speed of 12.0 m/s and bounces back at a speed of 2.00 m/s. The contact lasts 0.150 s. What is the magnitude of the average force from the wall on the car?
A) F = 14.0 kN
B) F = 100 kN
C) F = 120 kN
D) F = 140 kN
E) F = 210 kN`, ["D"]],
  ["sym", "single", `En varmepumpe leverer i et givet tidsrum varmen Qh til et hus og har ydelsesfaktoren (COP) K > 1. Hvor stor en varme Qc tages i samme tidsrum fra de kolde omgivelser?
In a given time interval a heat pump delivers heat Qh to a house and has a coefficient of performance (COP) K > 1. How much heat Qc is taken from the cold surroundings in the same time interval?
A) Qc = Qh/K
B) Qc = Qh·K
C) Qc = Qh(K−1)/K
D) Qc = Qh(K+1)/K
E) Qc = Qh/(K−1)
F) Qc = Qh(K−1)
G) Qc = Qh/(K+1)`, ["C"]],
  ["num", "single", `Et stykke is med massen 0.500 kg ved 0.0 °C smelter fuldstændigt til vand ved 0.0 °C. Smeltevarmen for is er 334 kJ/kg. Hvad er ændringen i isens (vandets) entropi?
A piece of ice of mass 0.500 kg at 0.0 °C melts completely to water at 0.0 °C. The latent heat of fusion of ice is 334 kJ/kg. What is the change in entropy of the ice (water)?
A) ΔS = −1.22×10³ J/K
B) ΔS = −611 J/K
C) ΔS = 0 J/K
D) ΔS = 611 J/K
E) ΔS = 1.22×10³ J/K`, ["D"]],
  ["num", "single", `En elektron i et gammelt tv-rør bevæger sig med farten 3.00×10⁶ m/s vinkelret på et homogent magnetfelt på 2.00 mT. Brug m = 9.109×10⁻³¹ kg og e = 1.602×10⁻¹⁹ C. Hvad er radius af elektronens cirkelbane?
An electron in an old television tube moves at a speed of 3.00×10⁶ m/s perpendicular to a uniform magnetic field of 2.00 mT. Use m = 9.109×10⁻³¹ kg and e = 1.602×10⁻¹⁹ C. What is the radius of the electron's circular path?
A) r = 8.53 μm
B) r = 4.26 mm
C) r = 8.53 mm
D) r = 17.1 mm
E) r = 85.3 mm`, ["C"]],
  ["num", "single", `En spole har 200 vindinger og et tværsnitsareal på 25.0 cm². Et magnetfelt vinkelret på spolens plan aftager jævnt fra 0.80 T til 0.20 T på 0.15 s. Hvor stor er den inducerede emk i spolen?
A coil has 200 turns and a cross-sectional area of 25.0 cm². A magnetic field perpendicular to the plane of the coil decreases uniformly from 0.80 T to 0.20 T in 0.15 s. What is the magnitude of the induced emf in the coil?
A) ε = 0.010 V
B) ε = 0.50 V
C) ε = 2.0 V
D) ε = 2.7 V
E) ε = 20 V`, ["C"]],
  ["sym", "single", `En træklods med densitet ρ og volumen V flyder i vand med densiteten ρw (ρ < ρw). Hvilken masse m skal lægges oven på klodsen, for at den netop er helt nedsænket (overside i niveau med vandoverfladen)?
A wooden block of density ρ and volume V floats in water of density ρw (ρ < ρw). What mass m must be placed on top of the block so that it is just completely submerged (its top face level with the water surface)?
A) m = ρV
B) m = ρwV
C) m = (ρw − ρ)V
D) m = (ρw + ρ)V
E) m = (ρw/ρ − 1)V
F) m = (ρw − ρ)Vg`, ["C"]],
  ["num", "single", `Et lang pendul i et tårnur har længden 2.50 m og svinger med små udsving. Brug g = 9.82 m/s². Hvad er svingningstiden?
A long pendulum in a tower clock has length 2.50 m and swings with small amplitude. Use g = 9.82 m/s². What is the period of oscillation?
A) T = 0.505 s
B) T = 1.59 s
C) T = 3.17 s
D) T = 4.96 s
E) T = 6.34 s
F) T = 31.1 s`, ["C"]],
  ["num", "single", `To kondensatorer på 6.0 μF og 3.0 μF er koblet i serie til et batteri på 12.0 V. Hvor stor en samlet energi er lagret i kondensatorerne?
Two capacitors of 6.0 μF and 3.0 μF are connected in series to a 12.0 V battery. How much total energy is stored in the capacitors?
A) U = 144 μJ
B) U = 216 μJ
C) U = 288 μJ
D) U = 432 μJ
E) U = 648 μJ`, ["A"]],
  ["num", "single", `En massiv cylinders masse er målt til m = (52.0 ± 0.5) g og dens volumen til V = (20.0 ± 0.4) cm³. Måleusikkerhederne er uafhængige. Hvad er densiteten ρ = m/V med usikkerhed?
The mass of a solid cylinder is measured as m = (52.0 ± 0.5) g and its volume as V = (20.0 ± 0.4) cm³. The measurement uncertainties are independent. What is the density ρ = m/V with its uncertainty?
A) ρ = 2.60 ± 0.02 g/cm³
B) ρ = 2.60 ± 0.06 g/cm³
C) ρ = 2.60 ± 0.08 g/cm³
D) ρ = 2.60 ± 0.5 g/cm³
E) ρ = 2.60 ± 0.9 g/cm³`, ["B"]],
  ["stat", "single", `En beholder indeholder en blanding af helium (molmasse 4.0 g/mol) og argon (molmasse 40 g/mol), der opfører sig som ideale gasser i termisk ligevægt ved temperaturen T. Hvilket udsagn er korrekt?
A container holds a mixture of helium (molar mass 4.0 g/mol) and argon (molar mass 40 g/mol) behaving as ideal gases in thermal equilibrium at temperature T. Which statement is correct?
A) Helium and argon atoms have the same average translational kinetic energy, and the helium atoms have the larger rms speed.
B) Argon atoms have the larger average kinetic energy, and helium atoms have the larger rms speed.
C) Helium atoms have the larger average kinetic energy and the larger rms speed.
D) Helium and argon atoms have the same average kinetic energy and the same rms speed.
E) Helium and argon atoms have the same rms speed, but argon atoms have the larger average kinetic energy.
F) Argon atoms have the larger average kinetic energy and the larger rms speed.`, ["A"]],
  ["stat", "single", `En varmemotor arbejder mellem et varmt reservoir ved 600 K og et koldt reservoir ved 300 K. Energi pr. cyklus: Qh er varmen optaget fra det varme reservoir, W er arbejdet udført og Qc er varmen afgivet til det kolde reservoir. Hvilken af følgende maskiner er umulig?
A heat engine works between a hot reservoir at 600 K and a cold reservoir at 300 K. Per cycle, Qh is the heat taken from the hot reservoir, W is the work done and Qc is the heat given to the cold reservoir. Which one of the following engines is impossible?
A) Qh = 1000 J, W = 200 J, Qc = 800 J
B) Qh = 1000 J, W = 100 J, Qc = 900 J
C) Qh = 1000 J, W = 450 J, Qc = 550 J
D) Qh = 1000 J, W = 600 J, Qc = 400 J
E) Qh = 500 J, W = 150 J, Qc = 350 J`, ["D"]],
  ["stat", "single", `En kasse hviler på ladet af en lastbil, og lastbilen accelererer fremad på en vandret vej. Kassen glider ikke i forhold til ladet. Hvilken kraft giver kassen dens fremadrettede acceleration (set fra jorden)?
A box rests on the flat bed of a truck, and the truck accelerates forward on a horizontal road. The box does not slide relative to the bed. Which force gives the box its forward acceleration (seen from the ground)?
A) Static friction from the truck bed, directed forward
B) Kinetic friction from the truck bed, directed forward
C) Static friction from the truck bed, directed backward
D) The normal force from the truck bed
E) A forward inertial force acting on the box
F) The air resistance on the box
G) No force; the box is at rest relative to the truck, so the net force on it is zero`, ["A"]],
];

/* round 7 (mixed style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const J42 = [
  ["num", "single", `A uniform wooden block of volume 0.020 m³ and density 600 kg/m³ floats in fresh water (density 1000 kg/m³). What is the smallest mass that must be placed on top of the block so that it is just completely submerged, with its top face level with the water surface?
A) 4.0 kg
B) 8.0 kg
C) 12 kg
D) 16 kg
E) 20 kg
F) 33 kg`, ["B"]],
  ["num", "single", `A large open tank is filled with water. A small hole in its side is 1.80 m below the water surface and 0.80 m above the level ground. Use g = 9.82 m/s² and neglect viscosity. At what horizontal distance from the tank wall does the water jet hit the ground?
A) 1.20 m
B) 1.70 m
C) 2.40 m
D) 2.88 m
E) 3.39 m
F) 4.80 m`, ["C"]],
  ["num", "single", `A pump lifts water 12 m up to a storage tank at a rate of 30 L/s (1.0 L of water has a mass of 1.0 kg). The water leaves with negligible speed. The pump is 60 % efficient. Use g = 9.82 m/s². What power must be supplied to the pump?
A) 1.77 kW
B) 2.12 kW
C) 3.54 kW
D) 5.89 kW
E) 7.07 kW`, ["D"]],
  ["num", "single", `A monatomic ideal gas (n = 2.0 mol, Cv = 3R/2, R = 8.314 J/(mol·K)) is heated at constant pressure from 300 K to 450 K. What is the heat Q absorbed by the gas?
A) Q = −6.24 kJ
B) Q = 2.49 kJ
C) Q = 3.74 kJ
D) Q = 6.24 kJ
E) Q = 8.73 kJ`, ["D"]],
  ["num", "single", `0.50 mol of an ideal gas at a constant temperature of 27 °C expands slowly from a volume of 2.0 L to a volume of 6.0 L. Use R = 8.314 J/(mol·K). How much heat flows into the gas?
A) Q = −1.37 kJ
B) Q = 0.595 kJ
C) Q = 1.25 kJ
D) Q = 1.37 kJ
E) Q = 2.74 kJ`, ["D"]],
  ["num", "single", `A block of mass 3.0 kg rests on a horizontal table. It is connected by a light string over a frictionless pulley at the table edge to a block of mass 2.0 kg that hangs freely. The coefficient of kinetic friction between the 3.0 kg block and the table is μk = 0.20. Use g = 9.82 m/s². The system is released and the blocks move. What is the tension in the string?
A) T = 5.89 N
B) T = 8.25 N
C) T = 11.8 N
D) T = 14.1 N
E) T = 19.6 N`, ["D"]],
  ["num", "single", `Two small point charges q₁ = +3.0 nC and q₂ = −5.0 nC are held 0.15 m apart in vacuum (k = 8.99×10⁹ N·m²/C²). What is the work an external agent must do to pull the charges infinitely far apart, slowly?
A) W = −5.99 μJ
B) W = −0.899 μJ
C) W = 0.450 μJ
D) W = 0.899 μJ
E) W = 1.80 μJ
F) W = 5.99 μJ`, ["D"]],
  ["num", "single", `A 6.0 μF capacitor and a 3.0 μF capacitor, both initially uncharged, are connected in series to an 18 V battery. How much energy is stored in the 6.0 μF capacitor?
A) 54 μJ
B) 108 μJ
C) 216 μJ
D) 324 μJ
E) 972 μJ
F) 1944 μJ`, ["B"]],
  ["num", "single", `Two long straight parallel wires are 0.10 m apart in vacuum. They carry currents of 8.0 A and 12.0 A in opposite directions. What is the magnitude of the magnetic field at the point midway between the wires? (μ₀ = 4π×10⁻⁷ T·m/A)
A) B = 16 μT
B) B = 32 μT
C) B = 40 μT
D) B = 48 μT
E) B = 80 μT
F) B = 160 μT`, ["E"]],
  ["num", "single", `A flat coil of 200 turns and area 25 cm² is perpendicular to a uniform magnetic field of 0.80 T. The field is reduced uniformly to zero in 0.050 s. The coil has a total resistance of 4.0 Ω and is closed. How much energy is dissipated as heat in the coil during this time?
A) 0.40 mJ
B) 0.20 J
C) 0.40 J
D) 0.80 J
E) 1.6 J
F) 3.2 J
G) 16 J`, ["D"]],
  ["num", "single", `A planet has mass 6.4×10²³ kg and radius 3.4×10⁶ m, with no atmosphere. (G = 6.674×10⁻¹¹ N·m²/kg²) What is the minimum speed needed to escape from its surface?
A) 1.77 km/s
B) 3.54 km/s
C) 5.01 km/s
D) 7.09 km/s
E) 10.0 km/s`, ["C"]],
  ["num", "single", `A block of mass 0.50 kg on a frictionless horizontal surface is attached to a spring with spring constant 200 N/m. It oscillates with an amplitude of 0.10 m. What is the speed of the block when it is 0.060 m from the equilibrium position?
A) v = 0.80 m/s
B) v = 1.20 m/s
C) v = 1.60 m/s
D) v = 2.00 m/s
E) v = 3.20 m/s`, ["C"]],
  ["num", "single", `A stone is thrown from the edge of a 10.0 m high cliff with a speed of 20.0 m/s at an angle of 30.0° above the horizontal. Neglect air resistance and use g = 9.82 m/s². At what horizontal distance from the foot of the cliff does the stone land on the level ground below?
A) 12.7 m
B) 24.7 m
C) 35.3 m
D) 48.0 m
E) 69.3 m`, ["D"]],
  ["num", "single", `In an insulated container, 50.0 g of ice at 0 °C is added to 300 g of water at 40.0 °C. Use cwater = 4190 J/(kg·K) and latent heat of fusion Lf = 334 kJ/kg. What is the final temperature of the mixture?
A) 0.0 °C
B) 22.9 °C
C) 26.7 °C
D) 34.3 °C
E) 40.0 °C`, ["B"]],
  ["num", "single", `In each cycle, a heat engine absorbs 800 J from a hot reservoir at 500 K and rejects 560 J to a cold reservoir at 300 K. What is the total entropy change of the two reservoirs plus the engine per cycle?
A) ΔS = −0.267 J/K
B) ΔS = 0 J/K
C) ΔS = 0.267 J/K
D) ΔS = 0.533 J/K
E) ΔS = 1.60 J/K
F) ΔS = 1.87 J/K
G) ΔS = 3.47 J/K`, ["C"]],
  ["num", "single", `A 12 V battery with negligible internal resistance is connected to a 4.0 Ω resistor in series with a parallel combination of a 6.0 Ω resistor and a 3.0 Ω resistor. What is the power dissipated in the 6.0 Ω resistor?
A) P = 1.33 W
B) P = 2.67 W
C) P = 5.33 W
D) P = 8.00 W
E) P = 16.0 W
F) P = 24.0 W`, ["B"]],
  ["sym", "single", `A block of mass m is pulled up a rough incline at constant speed by a rope parallel to the incline. The incline makes an angle θ with the horizontal and the coefficient of kinetic friction is μ. What is the tension T in the rope?
A) T = mg sinθ
B) T = mg(sinθ − μ cosθ)
C) T = mg(sinθ + μ cosθ)
D) T = mg(cosθ + μ sinθ)
E) T = μmg(sinθ + cosθ)
F) T = mg(sinθ + μ)
G) T = mg cosθ`, ["C"]],
  ["sym", "single", `A block of mass m hangs from a light string wound around a solid uniform disc of mass M and radius R. The disc can rotate freely about a fixed horizontal axle through its centre and the string does not slip. The block is released from rest. What is the magnitude of the acceleration of the block?
A) a = g
B) a = mg/(m + M)
C) a = 2mg/(2m + M)
D) a = mg/(2m + M)
E) a = 2mg/(m + 2M)
F) a = (2m + M)g/(2m)`, ["C"]],
  ["sym", "single", `A block of mass m moves with speed v along a frictionless horizontal surface and collides head-on and elastically with a stationary block of mass 3m. What is the velocity u of the heavier block after the collision, taken in the original direction of motion?
A) u = v/4
B) u = v/3
C) u = v/2
D) u = −v/2
E) u = 2v/3
F) u = v`, ["C"]],
  ["sym", "single", `A reversible heat pump delivers heat to a house at absolute temperature Th, taking heat from the outdoor air at absolute temperature Tc (Tc < Th). What is its coefficient of performance, defined as the heat delivered to the house divided by the work supplied?
A) K = Tc/(Th − Tc)
B) K = Th/(Th − Tc)
C) K = (Th − Tc)/Th
D) K = (Th − Tc)/Tc
E) K = Th/Tc
F) K = Tc/Th
G) K = Th/(Th + Tc)`, ["B"]],
  ["sym", "single", `A resistor R is connected in series with a parallel combination of a resistor R and a resistor 2R. What is the equivalent resistance of the whole combination?
A) 2R/5
B) 2R/3
C) 3R/2
D) 5R/3
E) 2R
F) 3R`, ["D"]],
  ["stat", "single", `A rigid, sealed container holds a fixed amount of ideal gas. The gas is heated from 200 K to 400 K. Which statement is correct?
A) The pressure doubles and the rms speed of the molecules doubles
B) The pressure doubles and the rms speed of the molecules increases by a factor √2
C) The pressure increases by a factor √2 and the rms speed doubles
D) The pressure and the rms speed both increase by a factor √2
E) The pressure doubles and the rms speed is unchanged
F) The pressure is unchanged and the rms speed doubles
G) The pressure increases by a factor 4 and the rms speed doubles`, ["B"]],
  ["stat", "single", `A block on a spring oscillates in simple harmonic motion on a frictionless surface. The amplitude of the oscillation is doubled while the block and the spring stay the same. Which statement is correct?
A) The period doubles, the maximum speed doubles and the total energy doubles
B) The period is unchanged, the maximum speed doubles and the total energy quadruples
C) The period is unchanged, the maximum speed doubles and the total energy doubles
D) The period is unchanged, the maximum speed quadruples and the total energy quadruples
E) The period doubles, the maximum speed doubles and the total energy quadruples
F) The period is unchanged, the maximum speed is unchanged and the total energy quadruples
G) The period increases by a factor √2, the maximum speed doubles and the total energy quadruples`, ["B"]],
  ["stat", "single", `A loaded cargo ship floats in the sea (density 1025 kg/m³) and then sails into a freshwater river (density 1000 kg/m³) without any change in its load. Which statement is correct?
A) It floats higher because the buoyant force increases
B) It floats lower because the buoyant force decreases
C) It floats lower; the buoyant force is unchanged but the submerged volume is larger
D) It floats at the same level because the buoyant force is unchanged
E) It floats higher; the buoyant force is unchanged and the submerged volume is smaller
F) It floats lower because the submerged volume is smaller`, ["C"]],
  ["stat", "single", `An ideal gas expands reversibly and adiabatically, doing work on its surroundings. Which of the following describes the gas correctly?
A) Q = 0, ΔEint < 0, ΔSgas = 0
B) Q = 0, ΔEint > 0, ΔSgas = 0
C) Q > 0, ΔEint = 0, ΔSgas > 0
D) Q = 0, ΔEint < 0, ΔSgas > 0
E) Q > 0, ΔEint < 0, ΔSgas = 0
F) Q < 0, ΔEint < 0, ΔSgas < 0
G) Q = 0, ΔEint = 0, ΔSgas = 0`, ["A"]],
];

/* round 8 (combined style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const K43 = [
  ["num", "single", `An electron starts from rest and is accelerated through a potential difference of 450 V. It then enters a region of uniform magnetic field B = 2.0 mT directed perpendicular to its velocity. Use m = 9.11 × 10⁻³¹ kg and e = 1.60 × 10⁻¹⁹ C. What is the radius of the circular path of the electron?
A) r = 1.79 cm
B) r = 2.53 cm
C) r = 3.58 cm
D) r = 5.06 cm
E) r = 7.16 cm
F) r = 35.8 cm`, ["C"]],
  ["num", "single", `An air bubble of volume 0.50 cm³ is released at a depth of 20 m in a lake and rises to the surface. The temperature of the bubble stays equal to that of the water, which is uniform. The water has density 1000 kg/m³, the air pressure at the surface is 1.00 × 10⁵ Pa and g = 9.82 m/s². What is the volume of the bubble just as it reaches the surface?
A) V = 0.169 cm³
B) V = 0.98 cm³
C) V = 1.48 cm³
D) V = 2.96 cm³
E) V = 14.8 cm³`, ["C"]],
  ["num", "single", `A supercapacitor of capacitance 2.0 F is charged to 5.0 V. It is then discharged completely through a resistor that is thermally attached to a copper block of mass 50 g. All the energy stored in the capacitor ends up as thermal energy in the copper, and no heat is lost to the surroundings. The specific heat capacity of copper is 385 J/(kg·K). By how much does the temperature of the copper block rise?
A) ΔT = 0.13 K
B) ΔT = 0.52 K
C) ΔT = 0.65 K
D) ΔT = 1.30 K
E) ΔT = 2.60 K
F) ΔT = 13.0 K`, ["D"]],
  ["num", "single", `A satellite of mass 500 kg moves in a circular orbit around the Earth at an altitude equal to the radius of the Earth. Use G = 6.67 × 10⁻¹¹ N·m²/kg², M = 5.97 × 10²⁴ kg and R = 6.37 × 10⁶ m for the Earth, and take the gravitational potential energy to be zero at infinite distance. What is the total mechanical energy of the satellite?
A) E = -15.6 GJ
B) E = -7.81 GJ
C) E = -3.91 GJ
D) E = 3.91 GJ
E) E = 7.81 GJ
F) E = 15.6 GJ`, ["B"]],
  ["num", "single", `A ball of mass 0.50 kg is thrown horizontally with a speed of 12 m/s from a balcony 1.8 m above level ground. Air resistance is negligible and g = 9.82 m/s². What is the kinetic energy of the ball just before it hits the ground?
A) K = 8.84 J
B) K = 17.7 J
C) K = 36.0 J
D) K = 44.8 J
E) K = 72.0 J
F) K = 80.8 J`, ["D"]],
  ["num", "single", `Two identical lead balls, each of mass 5.0 g, move towards each other along a line, each with a speed of 100 m/s relative to the ground. They collide head-on and stick together. Assume that all the kinetic energy lost in the collision becomes thermal energy shared by the two balls, with no melting and no heat lost. The specific heat capacity of lead is 128 J/(kg·K). By how much does the temperature of the lead rise?
A) ΔT = 9.77 K
B) ΔT = 19.5 K
C) ΔT = 39.1 K
D) ΔT = 78.1 K
E) ΔT = 156 K`, ["C"]],
  ["num", "single", `A square wire loop with side 0.20 m and resistance 0.50 Ω is pulled with constant velocity 2.0 m/s out of a region of uniform magnetic field B = 0.80 T perpendicular to the loop. The velocity is perpendicular to one pair of sides, and the leading side has already left the field region, so that only one side of the loop (the trailing side, length 0.20 m) is still inside the field. Friction and gravity can be ignored. What force is needed to pull the loop at constant velocity?
A) F = 0.0512 N
B) F = 0.102 N
C) F = 0.205 N
D) F = 0.320 N
E) F = 0.410 N`, ["B"]],
  ["num", "single", `A block of mass 0.80 kg lies on a frictionless horizontal table and is attached to a horizontal spring of spring constant 250 N/m, the other end of which is fixed. A lump of clay of mass 0.20 kg moving horizontally along the axis of the spring at 3.0 m/s hits the block and sticks to it. The block and clay then oscillate. What is the amplitude of the oscillation?
A) A = 1.90 cm
B) A = 3.39 cm
C) A = 3.79 cm
D) A = 4.74 cm
E) A = 7.59 cm
F) A = 19.0 cm`, ["C"]],
  ["num", "single", `A straight metal rod of mass 0.050 kg and length 0.40 m lies horizontally across two parallel frictionless conducting rails. The rails are inclined at 30° to the horizontal, and the rod is perpendicular to the rails. A uniform vertical magnetic field B = 0.30 T fills the region. A current through the rod keeps it at rest on the rails. Use g = 9.82 m/s². What is the magnitude of the current?
A) I = 1.18 A
B) I = 2.05 A
C) I = 2.36 A
D) I = 3.54 A
E) I = 4.09 A`, ["C"]],
  ["num", "single", `A block of ice of mass 0.50 kg at 0 °C (273 K) melts completely, because heat flows into it from a large room that stays at 293 K. The water formed stays at 0 °C. The latent heat of fusion of ice is 334 kJ/kg. What is the total change of entropy of the ice and the room together?
A) ΔS = -570 J/K
B) ΔS = -41.8 J/K
C) ΔS = 0
D) ΔS = 41.8 J/K
E) ΔS = 570 J/K
F) ΔS = 612 J/K
G) ΔS = 1180 J/K`, ["D"]],
  ["num", "single", `A garden hose has a circular nozzle of diameter 2.0 cm. Water of density 1000 kg/m³ leaves the nozzle horizontally at a speed of 8.0 m/s and hits a vertical wall perpendicularly, after which it runs down the wall without rebounding. What is the average horizontal force of the water on the wall?
A) F = 2.51 N
B) F = 10.1 N
C) F = 20.1 N
D) F = 40.2 N
E) F = 80.4 N
F) F = 201 N`, ["C"]],
  ["num", "single", `A copper rod has thermal conductivity 385 W/(m·K), cross-sectional area 1.0 cm² and length 0.77 m. One end is in contact with a large heat reservoir at 400 K and the other end with a large reservoir at 300 K. The rod is in steady state and its sides are insulated. At what rate is entropy produced in the universe (rod and the two reservoirs together)?
A) 0
B) 4.17 mW/K
C) 8.33 mW/K
D) 12.5 mW/K
E) 14.3 mW/K
F) 16.7 mW/K
G) 29.2 mW/K`, ["B"]],
  ["num", "single", `A uniform disc of mass 4.0 kg and radius 0.50 m rotates freely about a frictionless vertical axis through its centre at 30 rpm. A lump of clay of mass 1.0 kg is dropped onto the disc, lands at the rim and sticks there without slipping. How much thermal energy is produced in the process?
A) Q = 0.411 J
B) Q = 0.822 J
C) Q = 1.23 J
D) Q = 1.65 J
E) Q = 2.47 J`, ["B"]],
  ["num", "single", `A rigid container holds 0.40 mol of nitrogen, which can be treated as a diatomic ideal gas, under a piston that moves freely at constant pressure. An electric heater supplies 60 W, and all of its heat goes into the gas. Use R = 8.314 J/(mol·K). How long does it take to heat the gas from 300 K to 450 K?
A) t = 8.32 s
B) t = 12.5 s
C) t = 20.8 s
D) t = 29.1 s
E) t = 37.4 s`, ["D"]],
  ["num", "single", `The kinetic energy of a cart is calculated as K = ½mv² from the measurements m = (2.00 ± 0.04) kg and v = (3.0 ± 0.1) m/s. The uncertainties are independent. What is K with its uncertainty?
A) K = 9.00 ± 0.14 J
B) K = 9.00 ± 0.35 J
C) K = 9.00 ± 0.63 J
D) K = 9.00 ± 0.78 J
E) K = 9.00 ± 1.4 J`, ["C"]],
  ["num", "single", `An electron enters, midway between the plates, the space between two long parallel plates of length 5.0 cm that are 1.0 cm apart, with a potential difference of 100 V between them. It enters with a speed of 2.5 × 10⁷ m/s parallel to the plates and leaves the plates without touching them. Use m = 9.11 × 10⁻³¹ kg and e = 1.60 × 10⁻¹⁹ C, and ignore gravity. How far has the electron been deflected sideways when it leaves the plates?
A) y = 0.878 mm
B) y = 1.76 mm
C) y = 3.51 mm
D) y = 7.03 mm
E) y = 14.1 mm`, ["C"]],
  ["sym", "single", `A uniform thin rod of mass M and length L is hinged at one end so that it can rotate freely in a vertical plane. It is released from rest in the horizontal position. What is the speed of the free end of the rod when the rod passes through the vertical position?
A) v = √(gL)
B) v = √(2gL)
C) v = √(3gL/4)
D) v = √(3gL)
E) v = √(6gL)
F) v = √(gL/3)`, ["D"]],
  ["sym", "single", `A small ball of mass m hangs from a light inextensible string of length L. The ball is pulled aside until the string makes an angle θ₀ with the vertical, and it is then released from rest. What is the tension in the string when the ball passes through its lowest point?
A) T = mg cos θ₀
B) T = mg(1 + cos θ₀)
C) T = mg(2 − cos θ₀)
D) T = mg(3 − 2cos θ₀)
E) T = mg(3 − 2sin θ₀)
F) T = mg(3cos θ₀ − 2)
G) T = mg(1 + 2cos θ₀)`, ["D"]],
  ["sym", "single", `Two blocks of masses m and 3m rest on a frictionless horizontal table with a light spring of spring constant k compressed by a distance x between them. The blocks are not attached to the spring. When released, the blocks are pushed apart and leave the spring. What is the speed of the lighter block (mass m) after the release?
A) v = x√(k/m)
B) v = x√(k/(4m))
C) v = x√(3k/(4m))
D) v = x√(3k/m)
E) v = x√(k/(3m))
F) v = x√(k/(12m))
G) v = x√(4k/(3m))`, ["C"]],
  ["sym", "single", `A thermally insulating box has walls of total area A and thickness d, made of a material with thermal conductivity k. The box contains ice of mass m at 0 °C, and the temperature outside is ΔT above 0 °C. The latent heat of fusion of ice is L. Assume steady conduction through the walls and that all heat entering melts the ice. How long does it take to melt all the ice?
A) t = mLd/(kAΔT)
B) t = mL/(kAdΔT)
C) t = kAΔT/(mLd)
D) t = mLdΔT/(kA)
E) t = mLd/(2kAΔT)
F) t = mL/(kAΔT)`, ["A"]],
  ["sym", "single", `A car of mass m starts from rest on a level road. The engine delivers a constant power P to the wheels, and air resistance and rolling resistance can be ignored. What is the speed of the car after a time t?
A) v = Pt/m
B) v = √(Pt/m)
C) v = √(2Pt/m)
D) v = √(Pt/(2m))
E) v = 2Pt/m
F) v = √(2P/(mt))`, ["C"]],
  ["stat", "single", `A rigid, thermally insulated container holds an ideal gas and a small electric resistor. A current runs through the resistor for 10 s while the container stays closed. Which of the following statements about the gas is correct?
A) The gas does positive work on the container walls, so its internal energy increases by less than the heat it receives.
B) The temperature of the gas stays constant because the container is insulated.
C) The entropy of the gas stays constant because no work is done on it.
D) The internal energy of the gas increases and the work done by the gas is zero.
E) The pressure of the gas stays constant.
F) The internal energy of the gas is unchanged because no heat crosses the insulation.`, ["D"]],
  ["stat", "single", `An electron is released from rest in the uniform electric field between two large parallel plates P and N. Plate P is at a higher electric potential than plate N. Gravity can be ignored. Which statement is correct?
A) The electron moves toward N, and its electric potential energy increases.
B) The electron moves toward N, and the work done on it by the field is negative.
C) The electron moves toward P, its kinetic energy increases and its electric potential energy decreases.
D) The electron moves toward P with constant speed because the field is uniform.
E) The electron moves toward P, and both its kinetic energy and its electric potential energy increase.`, ["C"]],
  ["stat", "single", `A block hangs from a light vertical spring on the Earth and oscillates up and down with period T. The same spring and block are taken to the Moon, where the gravitational acceleration is one sixth of that on the Earth, and are set to oscillate vertically again. Which statement is correct?
A) The period becomes √6 T, and the extension of the spring at equilibrium is unchanged.
B) The period becomes T/√6, and the extension of the spring at equilibrium becomes one sixth.
C) The period is T, and the extension of the spring at equilibrium becomes one sixth.
D) The period is T, and the extension of the spring at equilibrium is unchanged.
E) The period becomes 6T, and the extension of the spring at equilibrium becomes one sixth.
F) The period is T, and the extension of the spring at equilibrium becomes six times larger.`, ["C"]],
  ["stat", "single", `A small boat floats in a swimming pool with a steel block lying in the boat. The block is then thrown overboard and sinks to the bottom of the pool, while the boat stays afloat. The steel is denser than water, and no water leaves the pool. What happens to the water level in the pool?
A) The water level rises because the block adds volume to the pool.
B) The water level falls.
C) The water level stays the same because the total mass in the pool is unchanged.
D) The water level first rises and then falls back to the original level.
E) It cannot be decided without knowing the mass of the block.`, ["B"]],
];

/* round 8 (danish style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const L44 = [
  ["num", "single", `En rektangulær plade måles med uafhængige målinger: længden er l = (2.50 ± 0.05) m og bredden er b = (1.20 ± 0.04) m. Hvad er pladens areal A = l·b med usikkerhed?
A) A = 3.00 ± 0.05 m²
B) A = 3.00 ± 0.09 m²
C) A = 3.00 ± 0.12 m²
D) A = 3.00 ± 0.16 m²
E) A = 3.00 ± 0.24 m²`, ["C"]],
  ["num", "single", `Et tog starter fra hvile og accelererer med 0.80 m/s² i 25 s. Derefter kører det med konstant fart i 60 s og bremser til sidst med konstant deceleration 1.6 m/s², til det holder stille. Hvor lang er den samlede strækning?
A) 375 m
B) 1200 m
C) 1450 m
D) 1575 m
E) 1950 m`, ["D"]],
  ["num", "single", `En kloss på 2.0 kg ligger oven på en kloss på 6.0 kg. Den statiske friktionskoefficient mellem klodserne er 0.40, og underlaget under den nederste kloss er friktionsfrit. Den nederste kloss trækkes vandret med kraften F. Hvad er den største værdi af F, så klodserne bevæger sig sammen uden at glide mod hinanden? Brug g = 9.82 m/s².
A) F = 7.9 N
B) F = 15.7 N
C) F = 23.6 N
D) F = 31.4 N
E) F = 39.3 N
F) F = 78.5 N`, ["D"]],
  ["num", "single", `En vogn A med massen 0.50 kg kører mod højre med 4.0 m/s på en friktionsfri bane og støder frontalt sammen med en vogn B med massen 1.5 kg, der kører mod venstre med 1.0 m/s. Efter stødet kører A mod venstre med 2.0 m/s. Hvad er B's hastighed efter stødet? Positiv retning er mod højre.
A) uB = −0.33 m/s
B) uB = 0.33 m/s
C) uB = 1.00 m/s
D) uB = 1.67 m/s
E) uB = 3.00 m/s
F) uB = 4.00 m/s`, ["C"]],
  ["num", "single", `En vandret rundkørsel i en legeplads er en massiv, homogen skive med massen 200 kg og radius 2.0 m. Den roterer friktionsfrit med vinkelhastigheden 0.60 rad/s. Et barn på 40 kg, der løber ved siden af og i første omgang ikke har nogen vinkelhastighed om aksen, hopper op på kanten og bliver siddende. Barnet regnes som en punktmasse. Hvad er vinkelhastigheden bagefter?
A) ω = 0.30 rad/s
B) ω = 0.43 rad/s
C) ω = 0.50 rad/s
D) ω = 0.60 rad/s
E) ω = 0.84 rad/s`, ["B"]],
  ["num", "single", `Jupiters måne Io bevæger sig i en cirkulær bane med radius 4.22 × 10⁸ m og omløbstiden 1.77 døgn. Brug G = 6.67 × 10⁻¹¹ N m²/kg². Hvad er Jupiters masse?
A) M = 4.82 × 10²⁵ kg
B) M = 3.03 × 10²⁶ kg
C) M = 9.5 × 10²⁶ kg
D) M = 1.90 × 10²⁷ kg
E) M = 7.6 × 10²⁷ kg`, ["D"]],
  ["num", "single", `Et metalstykke vejer 7.2 N i luft og 6.3 N, når det hænger helt neddykket i vand med massefylden 1000 kg/m³. Hvad er metallets massefylde?
A) ρ = 125 kg/m³
B) ρ = 875 kg/m³
C) ρ = 1140 kg/m³
D) ρ = 7000 kg/m³
E) ρ = 8000 kg/m³
F) ρ = 14400 kg/m³`, ["E"]],
  ["num", "single", `Tre punktladninger på hver +2.0 μC holdes fast i hjørnerne af en ligesidet trekant med sidelængden 0.30 m. Brug k = 8.99 × 10⁹ N m²/C². Hvor stor er systemets elektriske potentielle energi?
A) U = 0.120 J
B) U = 0.240 J
C) U = 0.360 J
D) U = 0.720 J
E) U = 1.08 J`, ["C"]],
  ["num", "single", `En elektron accelereres fra hvile gennem en spændingsforskel på 500 V og kommer derefter vinkelret ind i et homogent magnetfelt på 2.0 mT. Elektronens masse er 9.109 × 10⁻³¹ kg og dens ladning har størrelsen 1.602 × 10⁻¹⁹ C. Hvad er radius af elektronens cirkelbane?
A) r = 1.88 cm
B) r = 2.67 cm
C) r = 3.77 cm
D) r = 5.33 cm
E) r = 7.54 cm`, ["C"]],
  ["num", "single", `Et 1.2 m langt, lige ledningsstykke fører strømmen 8.0 A i et homogent magnetfelt på 0.45 T. Ledningen danner vinklen 30° med feltets retning. Hvor stor er kraften på ledningen?
A) F = 1.08 N
B) F = 2.16 N
C) F = 3.74 N
D) F = 4.32 N
E) F = 8.64 N`, ["B"]],
  ["num", "single", `En cirkulær ledersløjfe med radius 5.0 cm og elektrisk modstand 0.020 Ω står vinkelret på et homogent magnetfelt, der aftager jævnt fra 0.80 T til 0.20 T i løbet af 0.30 s. Hvor stor er den inducerede strøm?
A) I = 0.39 A
B) I = 0.785 A
C) I = 1.05 A
D) I = 3.14 A
E) I = 5.0 A`, ["B"]],
  ["num", "single", `Et aluminiumsstykke på 0.20 kg og temperaturen 150 °C lægges i 0.50 kg vand ved 20 °C i en velisoleret beholder. Den specifikke varmekapacitet er 900 J/(kg K) for aluminium og 4190 J/(kg K) for vand. Hvad bliver sluttemperaturen, når der er indstillet termisk ligevægt?
A) T = 30.3 °C
B) T = 43.0 °C
C) T = 57.1 °C
D) T = 85.0 °C
E) T = 139.7 °C`, ["A"]],
  ["num", "single", `Argon (atommasse 40 u, hvor 1 u = 1.66 × 10⁻²⁷ kg) ved temperaturen 127 °C kan betragtes som en idealgas. Boltzmanns konstant er 1.38 × 10⁻²³ J/K. Hvad er den kvadratiske middelhastighed (rms-farten) af atomerne?
A) v = 281 m/s
B) v = 288 m/s
C) v = 408 m/s
D) v = 460 m/s
E) v = 499 m/s`, ["E"]],
  ["num", "single", `To beholdere med hver 1.0 kg vand ved henholdsvis 20 °C og 80 °C blandes i en isoleret beholder, og blandingen når ligevægt uden varmetab. Vands specifikke varmekapacitet er 4190 J/(kg K). Hvad er ændringen i universets entropi?
A) ΔS = 0 J/K
B) ΔS = 18.1 J/K
C) ΔS = 36.3 J/K
D) ΔS = 72.6 J/K
E) ΔS = 1870 J/K`, ["C"]],
  ["num", "single", `En ideel spændingskilde på 18 V er koblet i serie med en modstand på 3.0 Ω og en parallelkobling af en modstand på 6.0 Ω og en modstand på 3.0 Ω. Hvor stor er den effekt, der afsættes i modstanden på 6.0 Ω?
A) P = 8.64 W
B) P = 17.3 W
C) P = 25.9 W
D) P = 38.9 W
E) P = 54.0 W
F) P = 64.8 W`, ["A"]],
  ["num", "single", `En laboratoriecentrifuge roterer med 12 000 omdrejninger i minuttet. Accelerationen i bunden af prøverørene er 8500 g, hvor g = 9.82 m/s². Hvor langt fra rotationsaksen er rørenes bund?
A) r = 0.58 mm
B) r = 5.4 mm
C) r = 5.29 cm
D) r = 10.6 cm
E) r = 2.09 m
F) r = 66.4 m`, ["C"]],
  ["sym", "single", `En elevator med massen M bærer en person med massen m og accelererer nedad med accelerationen a, hvor a < g. Hvad er spændingen T i elevatorens kabel?
A) T = (M + m)(g + a)
B) T = (M + m)(g − a)
C) T = (M + m)g
D) T = M(g − a)
E) T = m(g − a)
F) T = (M − m)(g − a)`, ["B"]],
  ["sym", "single", `Et lod med massen m svinger på en vandret, friktionsfri fjeder med fjederkonstanten k og amplituden A. Hvad er lodets fart, når udsvinget er A/2?
A) v = A√(k/m)
B) v = A√(3k/(4m))
C) v = A√(k/(2m))
D) v = (A/2)√(k/m)
E) v = A√(2k/m)
F) v = A√(k/(4m))`, ["B"]],
  ["sym", "single", `En båd sejler med konstant fart u i forhold til vandet. På en flod, hvor vandet strømmer med farten v0, bruger båden tiden T på at sejle en given strækning med strømmen og tiden 2T på at sejle den samme strækning tilbage mod strømmen. Hvad er u udtrykt ved v0?
A) u = v0/2
B) u = v0
C) u = 3v0/2
D) u = 2v0
E) u = 3v0
F) u = 4v0`, ["E"]],
  ["sym", "single", `En homogen stang med længden L og massen m kan dreje friktionsfrit om en vandret akse gennem den ene ende. Stangens inertimoment om aksen er mL²/3. Stangen slippes fra hvile i vandret stilling. Hvad er stangens vinkelhastighed, når den passerer den lodrette stilling?
A) ω = √(g/L)
B) ω = √(3g/(2L))
C) ω = √(2g/L)
D) ω = √(3g/L)
E) ω = √(6g/L)`, ["D"]],
  ["sym", "single", `En pladekondensator med pladeareal A har ladningen Q og pladeafstanden d og er afbrudt fra spændingskilden. Pladerne trækkes langsomt fra hinanden til afstanden 2d. Hvilket arbejde skal der udføres? (Mellem pladerne er vakuum.)
A) W = Q²d/(4ε₀A)
B) W = Q²d/(2ε₀A)
C) W = Q²d/(ε₀A)
D) W = 2Q²d/(ε₀A)
E) W = Q²/(2ε₀Ad)`, ["B"]],
  ["stat", "single", `Et varmt metalstykke A og et koldt metalstykke B bringes i termisk kontakt i en velisoleret beholder og forbliver sammen, til de har samme temperatur. Hvilket udsagn er korrekt?
A) Entropien af både A og B stiger.
B) Entropien af både A og B falder.
C) Entropien af A stiger, og entropien af B falder med samme størrelse, så den samlede entropi er konstant.
D) Entropien af A falder, og entropien af B stiger mere, så den samlede entropi stiger.
E) Entropien af A falder, og entropien af B stiger mindre, så den samlede entropi falder.
F) Entropien af A og B ændres ikke, fordi der ikke udveksles arbejde.`, ["D"]],
  ["stat", "single", `Et magnetfelt peger vinkelret ud af papirets plan (mod læseren) i et kvadratisk område og er nul uden for det. En kvadratisk, ledende ring i papirets plan bevæges med konstant fart ind i området, helt igennem og ud igen. Ringen er mindre end området. Set fra læseren, hvilket udsagn er korrekt?
A) Strømmen går mod uret under indtrængning og med uret under udtrængning, og er nul, når ringen er helt inde.
B) Strømmen går med uret under indtrængning og mod uret under udtrængning, og er nul, når ringen er helt inde.
C) Strømmen går med uret under hele forløbet, bortset fra når ringen er helt inde.
D) Strømmen går med uret under indtrængning og mod uret under udtrængning, og er størst, når ringen er helt inde.
E) Strømmen går mod uret under hele forløbet, bortset fra når ringen er helt inde.
F) Der induceres ingen strøm, fordi feltet er homogent.`, ["B"]],
  ["stat", "single", `En elevator hejses op med konstant fart af et kabel. Hvilket udsagn om arbejdet på elevatoren er korrekt?
A) Tyngdekraften udfører positivt arbejde, og kablet udfører negativt arbejde.
B) Kablets kraft udfører positivt arbejde, tyngdekraften udfører negativt arbejde af samme størrelse, og nettoarbejdet er nul.
C) Nettoarbejdet er positivt og lig med mgh, fordi elevatoren stiger.
D) Kablet udfører intet arbejde, fordi farten er konstant.
E) Både kablets kraft og tyngdekraften udfører positivt arbejde.
F) Kablets kraft udfører negativt arbejde, og tyngdekraften udfører ikke arbejde.`, ["B"]],
  ["stat", "single", `En idealgas i en isoleret cylinder skubber hurtigt et stempel udad og udvider sig dermed adiabatisk. Hvilket udsagn er korrekt?
A) Q = 0, gassen udfører arbejde, ΔU < 0, og temperaturen falder.
B) Q > 0, ΔU = 0, og temperaturen er konstant.
C) Q = 0, gassen udfører arbejde, ΔU > 0, og temperaturen stiger.
D) Q = 0, ΔU = 0, og temperaturen er konstant.
E) Q < 0, gassen udfører arbejde, og temperaturen er konstant.
F) Q = 0, der udføres arbejde på gassen, og temperaturen stiger.`, ["A"]],
];

/* round 8 (hard style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const M45 = [
  ["num", "single", `A hollow plastic sphere of outer radius 0.100 m and total mass 0.800 kg is held completely under sea water (density 1025 kg/m³) by a light string attached to the sea bed. Use g = 9.82 m/s². What is the tension in the string?
A) T = 7.86 N
B) T = 34.3 N
C) T = 42.2 N
D) T = 50.0 N
E) T = 329 N
F) T = 345 N`, ["B"]],
  ["num", "single", `A siphon made of a tube of uniform cross-section, completely filled with water (density 1000 kg/m³), drains a very large open tank. The highest point of the tube is 0.60 m above the water surface in the tank, and the open outlet of the tube is 1.50 m below the water surface. Viscosity is negligible, g = 9.82 m/s², and the atmospheric pressure is 101.3 kPa. What is the pressure in the water at the highest point of the tube?
A) p = 80.7 kPa
B) p = 86.6 kPa
C) p = 92.5 kPa
D) p = 95.4 kPa
E) p = 101 kPa
F) p = 122 kPa`, ["A"]],
  ["num", "single", `A 6.0 μF capacitor is connected in series with a parallel combination of a 3.0 μF capacitor and a 9.0 μF capacitor. The whole arrangement, initially uncharged, is connected across a 24 V battery. How much energy is stored in the 3.0 μF capacitor?
A) U = 48 μJ
B) U = 96 μJ
C) U = 192 μJ
D) U = 288 μJ
E) U = 384 μJ
F) U = 864 μJ
G) U = 1150 μJ`, ["B"]],
  ["sym", "single", `A parallel-plate capacitor with plate area A and separation d is charged to a voltage V₀ and then disconnected from the battery. Its stored energy is U₀. A dielectric slab of relative permittivity κ > 1, with area A and thickness d/2, is then slid into the gap so that it lies flat against one plate, leaving an air gap of thickness d/2 next to the other plate. What is the stored energy U afterwards?
A) U = U₀/κ
B) U = U₀(κ + 1)/(2κ)
C) U = 2U₀/(κ + 1)
D) U = U₀(κ + 1)/2
E) U = 2κU₀/(κ + 1)
F) U = κU₀`, ["B"]],
  ["num", "single", `A 0.150 kg ball hits a smooth vertical wall with a speed of 20.0 m/s, its velocity making an angle of 60° with the normal to the wall. Because the wall is smooth, the velocity component parallel to the wall is unchanged, while the component perpendicular to the wall is reversed and reduced to 80 % of its original magnitude. The contact lasts 5.00 ms. What is the magnitude of the average force exerted by the wall on the ball?
A) F = 60 N
B) F = 300 N
C) F = 540 N
D) F = 935 N
E) F = 1080 N`, ["C"]],
  ["num", "single", `A 500 kg satellite is moved from a circular orbit of radius 7.00×10⁶ m around the Earth to a circular orbit of radius 1.40×10⁷ m. The product GM of the Earth is 3.986×10¹⁴ m³/s². Ignore air drag and the mass of the fuel. What is the change in the total mechanical energy of the satellite, which the engines must supply?
A) ΔE = −14.2 GJ
B) ΔE = −7.12 GJ
C) ΔE = 3.56 GJ
D) ΔE = 7.12 GJ
E) ΔE = 14.2 GJ
F) ΔE = 34.4 GJ`, ["D"]],
  ["num", "single", `A uniform rod of mass 2.00 kg and length 1.40 m is pivoted at one end so that it can swing freely in a vertical plane. It is released from rest in the horizontal position. At the instant the rod passes through the vertical position, what is the magnitude of the force that the pivot exerts on the rod? Use g = 9.82 m/s².
A) F = 9.82 N
B) F = 19.6 N
C) F = 29.5 N
D) F = 39.3 N
E) F = 49.1 N
F) F = 68.7 N`, ["E"]],
  ["sym", "single", `A child of mass m runs with speed v along a line tangent to the rim of a playground merry-go-round, which is a uniform disc of mass M and radius R free to rotate about a frictionless vertical axle and initially at rest. The child jumps onto the rim and holds on. What is the angular speed of the merry-go-round with the child immediately afterwards?
A) ω = mv/(MR)
B) ω = 2mv/(MR)
C) ω = mv/((M + m)R)
D) ω = 2mv/((M + 2m)R)
E) ω = mv/((M + 2m)R)
F) ω = 2mv/((M + m)R)
G) ω = v/R`, ["D"]],
  ["num", "single", `Three point charges are fixed at the corners of an equilateral triangle of side 0.30 m: two of +2.0 μC and one of −2.0 μC. Use k = 8.99×10⁹ N·m²/C². How much work must an external agent do to move the −2.0 μC charge slowly to infinity while the other two charges stay fixed?
A) W = −0.240 J
B) W = −0.120 J
C) W = 0.120 J
D) W = 0.240 J
E) W = 0.360 J
F) W = 0.480 J`, ["D"]],
  ["num", "single", `A stone is thrown from a window 15.0 m above level ground with a speed of 12.0 m/s at an angle of 40° above the horizontal. Neglect air resistance and use g = 9.82 m/s². What horizontal distance does the stone travel before it hits the ground?
A) x = 10.4 m
B) x = 14.4 m
C) x = 21.0 m
D) x = 22.5 m
E) x = 24.8 m
F) x = 32.4 m`, ["E"]],
  ["num", "single", `A source of emf 20.0 V and internal resistance 2.00 Ω is connected to a 4.00 Ω resistor in series with a parallel pair of branches. One branch is a single 12.0 Ω resistor; the other branch consists of two 6.0 Ω resistors in series. How much power is dissipated in one of the 6.0 Ω resistors?
A) P = 4.17 W
B) P = 5.56 W
C) P = 6.00 W
D) P = 8.33 W
E) P = 11.1 W
F) P = 16.7 W
G) P = 33.3 W`, ["A"]],
  ["num", "single", `An immersion heater of resistance 26.0 Ω is connected to a 230 V supply. 90 % of the electrical energy is transferred to 1.50 kg of water, initially at 15.0 °C. The specific heat capacity of water is 4186 J/(kg·K). How long does it take to heat the water to 60.0 °C?
A) t = 125 s
B) t = 139 s
C) t = 154 s
D) t = 171 s
E) t = 262 s
F) t = 309 s`, ["C"]],
  ["sym", "single", `A small ball of mass m is whirled on a light string of length R in a vertical circle. At the highest point of the circle the string is taut and the speed of the ball is v. What is the tension in the string at the lowest point of the circle?
A) T = m(v²/R − g)
B) T = m(v²/R + g)
C) T = m(v²/R + 3g)
D) T = m(v²/R + 4g)
E) T = m(v²/R + 5g)
F) T = m(v²/R + 6g)`, ["E"]],
  ["num", "single", `A 0.500 kg block on a frictionless horizontal surface is attached to a spring of spring constant 200 N/m and oscillates with amplitude 0.100 m. Just as the block passes through the equilibrium position, a 0.500 kg lump of putty is dropped vertically onto it and sticks to it. What is the amplitude of the oscillation afterwards?
A) A = 3.5 cm
B) A = 5.0 cm
C) A = 7.1 cm
D) A = 10.0 cm
E) A = 14.1 cm`, ["C"]],
  ["sym", "single", `A thin uniform rod of mass m and length L hangs from a horizontal frictionless pivot passing through a point a distance L/4 from the centre of the rod. The rod performs small oscillations in a vertical plane. What is the period T? (Moment of inertia of a rod about its centre: mL²/12.)
A) T = 2π√(7L/(48g))
B) T = π√(L/g)
C) T = 2π√(7L/(24g))
D) T = 2π√(L/(3g))
E) T = 2π√(7L/(12g))
F) T = 2π√(2L/(3g))
G) T = 2π√(4L/(3g))`, ["E"]],
  ["num", "single", `0.200 kg of ice at −15.0 °C is added to 0.500 kg of water at 25.0 °C in a thermally insulated container of negligible heat capacity. The specific heat capacities are 2100 J/(kg·K) for ice and 4186 J/(kg·K) for water, and the latent heat of fusion of ice is 334 kJ/kg. How much ice remains when thermal equilibrium has been reached?
A) m = 0 g
B) m = 43.3 g
C) m = 62.2 g
D) m = 138 g
E) m = 157 g
F) m = 200 g`, ["C"]],
  ["num", "single", `A wall consists of a 20 cm layer of brick (thermal conductivity 0.60 W/(m·K)) next to a 10 cm layer of foam insulation (thermal conductivity 0.040 W/(m·K)). The wall area is 12 m². In steady state the inner surface of the brick is at 20.0 °C and the outer surface of the insulation is at −5.0 °C. What is the temperature at the boundary between the brick and the insulation?
A) T = −3.4 °C
B) T = −2.1 °C
C) T = 3.3 °C
D) T = 7.5 °C
E) T = 17.1 °C`, ["E"]],
  ["num", "single", `A cold store is kept at −20.0 °C in a hall at 30.0 °C. Heat leaks into the store at a steady rate of 1.80 kW, and a refrigerator removes this heat continuously. The refrigerator reaches 40 % of the coefficient of performance of a Carnot refrigerator working between the same two temperatures. What electrical power does the refrigerator draw?
A) P = 142 W
B) P = 297 W
C) P = 356 W
D) P = 742 W
E) P = 889 W`, ["E"]],
  ["num", "single", `1.00 kg of water at 90.0 °C is mixed with 1.00 kg of water at 10.0 °C in a thermally insulated container of negligible heat capacity. The specific heat capacity of water is 4186 J/(kg·K) and may be taken as constant. What is the total entropy change of the water?
A) ΔS = −488 J/K
B) ΔS = −64.6 J/K
C) ΔS = 0 J/K
D) ΔS = 64.6 J/K
E) ΔS = 130 J/K
F) ΔS = 553 J/K`, ["D"]],
  ["num", "single", `Helium atoms (molar mass 4.00 g/mol) in a gas are at a temperature of 27.0 °C. At what temperature in °C do nitrogen molecules N₂ (molar mass 28.0 g/mol) have the same root-mean-square speed as these helium atoms?
A) T = −230 °C
B) T = −160 °C
C) T = 521 °C
D) T = 1.83×10³ °C
E) T = 2.10×10³ °C
F) T = 1.44×10⁴ °C`, ["D"]],
  ["stat", "single", `A rectangular conducting loop lies in the plane of the page and is pulled at constant speed to the right. The loop is smaller than a region of uniform magnetic field pointing into the page, which extends far above, below and to the right of the loop. At first the loop is entirely outside the field, and its leading (right-hand) edge then enters the field region. Which of the following statements is correct?
A) While the loop is entering, the induced current is clockwise and the net magnetic force on the loop points to the right.
B) While the loop is entering, the induced current is counter-clockwise and the net magnetic force on the loop points to the right.
C) While the loop is entering, the induced current is clockwise and the net magnetic force on the loop points to the left.
D) While the loop is entering, the induced current is counter-clockwise and the net magnetic force on the loop points to the left.
E) When the loop is entirely inside the field region, a steady counter-clockwise current flows in it.
F) When the loop is entirely inside the field region, there is no current, but a net magnetic force to the left still acts on it.`, ["D"]],
  ["stat", "single", `A rigid, thermally insulated container is divided into two equal volumes by a partition. One side contains n moles of an ideal gas and the other side is evacuated. The partition is suddenly removed and the gas expands to fill the whole container. Which of the following statements is correct?
A) The gas does work while expanding, so its temperature drops.
B) The gas loses heat to the walls, so its temperature drops.
C) The temperature of the gas stays the same and the entropy of the gas increases.
D) The temperature of the gas stays the same and its entropy stays the same because no heat is exchanged.
E) The temperature of the gas rises because the gas is compressed against the walls.
F) The entropy of the gas stays the same, but the entropy of the surroundings increases.`, ["C"]],
  ["stat", "single", `A heavy truck and a small car collide head-on on a straight road, travelling at the same speed in opposite directions, and move together after the collision. Consider the short duration of the collision, during which external horizontal forces can be neglected. Which of the following statements is correct?
A) The truck exerts a larger force on the car than the car exerts on the truck, because the truck has the larger mass.
B) The two vehicles receive impulses of equal magnitude, but the car undergoes the larger change in velocity.
C) The two vehicles undergo the same change in velocity, but the truck receives the larger impulse.
D) The car receives the larger impulse because it ends up moving backwards.
E) Both vehicles experience the same acceleration, since the forces on them are equal.
F) The momentum of the system is not conserved because the car is crushed.`, ["B"]],
  ["stat", "single", `A proton enters a region of uniform magnetic field with its velocity perpendicular to the field and moves on a circle. A second, identical proton enters the same field, also perpendicular to it, with twice the speed. No other forces act. Which of the following statements is correct?
A) The faster proton moves on a circle of the same radius, and its period is half as long.
B) The faster proton's circle has twice the radius, and its period is twice as long.
C) The faster proton's circle has four times the radius, and its period is the same.
D) The magnetic force does positive work on each proton, so each speeds up on every revolution.
E) The faster proton's circle has twice the radius, and both protons have the same period.
F) The faster proton's circle has twice the radius, and its period is half as long.`, ["E"]],
  ["sym", "single", `A metal bar of mass m and length ℓ slides without friction down two long vertical conducting rails that are a distance ℓ apart. The rails are connected at the top by a resistor of resistance R, and the resistance of the bar and the rails is negligible. A uniform horizontal magnetic field of magnitude B, perpendicular to the plane of the rails, fills the whole region. The bar stays horizontal and in contact with the rails. What is the terminal speed of the bar?
A) v = mgR/(Bℓ)
B) v = mgR/(Bℓ²)
C) v = mgR/(B²ℓ)
D) v = mgR/(B²ℓ²)
E) v = mg/(B²ℓ²R)
F) v = 2mgR/(B²ℓ²)
G) v = mgR/(2B²ℓ²)`, ["D"]],
];

/* round 8 (mixed style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver) */
const N46 = [
  ["num", "single", `A small satellite moves on a circular orbit around the Earth with an orbital period of 3.00 h. Use GM = 3.986 × 10¹⁴ m³/s² for the Earth. What is the radius of the orbit, measured from the centre of the Earth?
A) r = 4.2 × 10⁶ m
B) r = 5.3 × 10⁶ m
C) r = 6.6 × 10⁶ m
D) r = 8.4 × 10⁶ m
E) r = 10.6 × 10⁶ m
F) r = 13.3 × 10⁶ m
G) r = 21.1 × 10⁶ m
H) r = 42.2 × 10⁶ m`, ["E"]],
  ["num", "single", `A lift cabin with its load has a mass of 1200 kg and is connected over a pulley to a counterweight of 800 kg. The cabin is raised 30 m at constant speed in 20 s (ignore the short acceleration phases and all friction in the pulley). The motor has an efficiency of 80 %. Use g = 9.82 m/s². What electrical power must the motor draw?
A) P = 4.71 kW
B) P = 5.89 kW
C) P = 7.37 kW
D) P = 11.8 kW
E) P = 14.7 kW
F) P = 17.7 kW
G) P = 22.1 kW`, ["C"]],
  ["num", "single", `A capacitor of 4.0 μF is charged to 100 V and another capacitor of 6.0 μF is charged to 50 V. The two capacitors are then disconnected from their sources and connected to each other, positive plate to positive plate, and charge flows until equilibrium is reached. How much electric energy is lost (turned into heat and radiation) in the process?
A) ΔE = 1.5 mJ
B) ΔE = 3.0 mJ
C) ΔE = 6.0 mJ
D) ΔE = 24.5 mJ
E) ΔE = 27.5 mJ
F) ΔE = 52.0 mJ`, ["B"]],
  ["num", "single", `A metal bar of length 0.40 m slides with constant speed 3.0 m/s along two horizontal conducting rails that are connected at one end. The rails lie in a uniform vertical magnetic field of 0.25 T. The total resistance of the closed circuit (bar, rails and connection) is 2.0 Ω, and friction can be ignored. What horizontal force must be applied to the bar to keep it moving at constant speed?
A) F = 3.8 mN
B) F = 7.5 mN
C) F = 15 mN
D) F = 30 mN
E) F = 60 mN
F) F = 150 mN`, ["C"]],
  ["num", "single", `An alpha particle (mass 6.64 × 10⁻²⁷ kg, charge +2e, with e = 1.602 × 10⁻¹⁹ C) enters a uniform magnetic field of 0.50 T at right angles to the field with a speed of 1.5 × 10⁶ m/s. What is the radius of its circular path?
A) r = 1.6 cm
B) r = 3.1 cm
C) r = 6.2 cm
D) r = 12 cm
E) r = 25 cm
F) r = 62 cm`, ["C"]],
  ["num", "single", `A 9.0 V supply with negligible internal resistance is connected to a 6.0 Ω resistor in series with a parallel combination of a 12 Ω resistor and a 4.0 Ω resistor. What power is dissipated in the 4.0 Ω resistor?
A) P = 0.75 W
B) P = 2.25 W
C) P = 3.00 W
D) P = 6.00 W
E) P = 9.00 W
F) P = 20.3 W`, ["B"]],
  ["num", "single", `A copper block of mass 0.200 kg at 150 °C is dropped into 0.300 kg of water at 20 °C in a well-insulated container of negligible heat capacity. The specific heats are c(Cu) = 385 J/(kg·K) and c(water) = 4186 J/(kg·K). What is the final equilibrium temperature?
A) T = 27.5 °C
B) T = 35.8 °C
C) T = 72.0 °C
D) T = 85.0 °C
E) T = 134 °C`, ["A"]],
  ["num", "single", `1.5 mol of nitrogen gas (N₂) is heated at constant pressure from 280 K to 360 K. Treat the gas as an ideal diatomic gas whose rotational but not vibrational degrees of freedom are active. Use R = 8.314 J/(mol·K). How much heat is added to the gas?
A) Q = 0.998 kJ
B) Q = 1.50 kJ
C) Q = 2.49 kJ
D) Q = 3.49 kJ
E) Q = 4.99 kJ
F) Q = 6.98 kJ`, ["D"]],
  ["num", "single", `A point charge of +3.0 nC and a point charge of −3.0 nC are placed 0.20 m apart in vacuum. Use k = 8.99 × 10⁹ N·m²/C². What is the magnitude of the electric field at the point midway between the charges?
A) E = 0
B) E = 0.67 kV/m
C) E = 1.35 kV/m
D) E = 2.70 kV/m
E) E = 5.39 kV/m
F) E = 10.8 kV/m`, ["E"]],
  ["num", "single", `A swimmer can swim at 1.2 m/s relative to the water. She swims across a river that is 60 m wide, always aiming her body perpendicular to the banks. The river flows at 0.80 m/s parallel to the banks. How far downstream from her starting point does she reach the opposite bank?
A) 27 m
B) 40 m
C) 48 m
D) 60 m
E) 72 m
F) 90 m`, ["B"]],
  ["num", "single", `A solid disc-shaped grindstone of mass 12 kg and radius 0.30 m rotates at 600 rpm. When the motor is switched off, a constant friction torque brings it to rest in 8.0 s. What is the magnitude of the friction torque?
A) τ = 0.675 N·m
B) τ = 2.12 N·m
C) τ = 4.24 N·m
D) τ = 8.48 N·m
E) τ = 26.7 N·m
F) τ = 40.5 N·m`, ["C"]],
  ["num", "single", `A block of mass 4.0 kg rests on a horizontal table with kinetic friction coefficient 0.30. It is connected by a light string over a frictionless, massless pulley at the table edge to a block of mass 2.0 kg that hangs freely. The system is released and the blocks accelerate. Use g = 9.82 m/s². What is the tension in the string?
A) T = 11.8 N
B) T = 13.1 N
C) T = 17.0 N
D) T = 19.6 N
E) T = 23.6 N`, ["C"]],
  ["num", "single", `A block of mass 0.50 kg is attached to a horizontal spring with spring constant 250 N/m and oscillates on a frictionless surface with amplitude 0.080 m. What is the speed of the block when it is 0.040 m from the equilibrium position?
A) v = 0.77 m/s
B) v = 0.89 m/s
C) v = 1.55 m/s
D) v = 1.79 m/s
E) v = 3.10 m/s`, ["C"]],
  ["num", "single", `0.50 kg of ice at 0 °C melts completely when it is in thermal contact with a large heat reservoir at 20 °C (the ice stays at 0 °C while it melts). The latent heat of fusion of ice is 334 kJ/kg. Take 0 °C = 273.15 K and 20 °C = 293.15 K. What is the total entropy change of the ice and the reservoir together?
A) ΔS = −570 J/K
B) ΔS = −41.7 J/K
C) ΔS = 0
D) ΔS = 41.7 J/K
E) ΔS = 570 J/K
F) ΔS = 611 J/K
G) ΔS = 1180 J/K`, ["D"]],
  ["num", "single", `A baseball of mass 0.145 kg arrives horizontally at 38 m/s at a bat and leaves in exactly the opposite direction at 52 m/s. The contact with the bat lasts 1.2 ms. What is the magnitude of the average force of the bat on the ball?
A) F = 1.69 kN
B) F = 4.59 kN
C) F = 6.28 kN
D) F = 10.9 kN
E) F = 21.8 kN
F) F = 109 kN`, ["D"]],
  ["num", "single", `A metal object weighs 12.0 N in air and 8.4 N when it is completely submerged in water (density 1000 kg/m³). What is the density of the metal?
A) ρ = 300 kg/m³
B) ρ = 1430 kg/m³
C) ρ = 2330 kg/m³
D) ρ = 3330 kg/m³
E) ρ = 6670 kg/m³`, ["D"]],
  ["sym", "single", `A car starts from rest and accelerates uniformly with acceleration a for a time T. It then brakes uniformly with deceleration 3a until it stops. What is the total distance travelled?
A) s = 1/6 aT²
B) s = 1/3 aT²
C) s = 1/2 aT²
D) s = 2/3 aT²
E) s = 3/4 aT²
F) s = 5/6 aT²
G) s = aT²
H) s = 2aT²`, ["D"]],
  ["sym", "single", `A horizontal frictionless turntable has moment of inertia I₀ and rotates with angular velocity ω₀. Two small beads, each of mass m, are fixed to it at distance r from the axis (treat them as point masses). They are then moved, slowly and symmetrically, to distance r/2 from the axis. What is the new angular velocity ω of the turntable?
A) ω = ω₀(I₀ + ½mr²)/(I₀ + 2mr²)
B) ω = ω₀(I₀ + 2mr²)/(I₀ + mr²)
C) ω = ω₀(I₀ + 2mr²)/(I₀ + ½mr²)
D) ω = ω₀(I₀ + 2mr²)/(I₀ + ¼mr²)
E) ω = 2ω₀
F) ω = ω₀(I₀ + 4mr²)/(I₀ + mr²)`, ["C"]],
  ["sym", "single", `A body of mass m is lifted from the surface of a planet of radius R to a height R above the surface (a distance 2R from the centre). Let g be the free-fall acceleration at the planet's surface. What is the minimum work needed?
A) W = mgR/4
B) W = mgR/3
C) W = mgR/2
D) W = 2mgR/3
E) W = mgR
F) W = 2mgR`, ["C"]],
  ["sym", "single", `A flat square coil with N turns and side length a lies in a uniform magnetic field B = B₀ sin(ωt) that is perpendicular to the plane of the coil. What is the maximum (peak) induced emf in the coil?
A) ε_max = N B₀ a²/ω
B) ε_max = N B₀ ω a
C) ε_max = N B₀ ω a²/2
D) ε_max = N B₀ ω a²
E) ε_max = 2N B₀ ω a²
F) ε_max = N B₀ ω² a²`, ["D"]],
  ["sym", "single", `A block of mass m rests against a spring of spring constant k, which is compressed a distance x along a frictionless incline of angle θ above the horizontal. The block is released from rest and the spring pushes it up the incline until the block momentarily stops. How far along the incline, measured from the point where it was released, has the block then travelled?
A) d = kx/(mg sinθ)
B) d = kx²/(2mg)
C) d = kx²/(2mg cosθ)
D) d = kx²/(2mg sinθ)
E) d = kx²/(mg sinθ)
F) d = 2kx²/(mg sinθ)`, ["D"]],
  ["stat", "single", `A circular conducting loop lies flat in the plane of this page. A uniform magnetic field points into the page, and its magnitude decreases at a constant rate. Which statement about the induced current in the loop, seen from the front (looking at the page), is correct?
A) There is no induced current because the field is uniform.
B) The current is clockwise and its magnitude decreases with time.
C) The current is clockwise and has constant magnitude.
D) The current is counter-clockwise and has constant magnitude.
E) The current is counter-clockwise and its magnitude decreases with time.
F) The current is clockwise and its magnitude increases with time.`, ["C"]],
  ["stat", "single", `An ideal gas in a cylinder with a piston, in thermal contact with a large heat reservoir, is compressed slowly to half its volume. The temperature stays equal to that of the reservoir. Which of the following statements is correct?
A) The internal energy of the gas increases.
B) The gas absorbs heat from the reservoir.
C) The gas releases heat to the reservoir, equal in size to the work done on the gas.
D) The entropy of the gas increases.
E) The pressure of the gas stays constant.
F) The temperature of the gas rises.
G) The gas does positive net work on its surroundings.`, ["C"]],
  ["stat", "single", `A satellite moves on a circular orbit around the Earth. Thin air drag slowly removes some of its energy, so that it ends up on a lower circular orbit. Compared with the original orbit, which statement is correct?
A) Its orbital speed has decreased.
B) Its orbital period has increased.
C) Its kinetic energy has increased.
D) Its total mechanical energy has increased.
E) Its angular momentum about the Earth's centre has increased.
F) Its gravitational potential energy has increased.
G) Its centripetal acceleration is unchanged.`, ["C"]],
  ["stat", "single", `A charged particle moves in a circle in a uniform magnetic field, with its velocity perpendicular to the field. The magnetic field strength is then doubled while the particle's speed stays the same. Which statement is correct?
A) The radius of the circle doubles.
B) The radius of the circle is halved.
C) The period of the motion doubles.
D) The period of the motion is unchanged.
E) The kinetic energy of the particle doubles.
F) The kinetic energy of the particle is halved.`, ["B"]],
];

/* round 9 (multi style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver; blind 9 of 25 right, 7 wrong) */
const O47 = [
  ["num", "single", `A planet has a small moon that moves in a circular orbit of radius 6.0 × 10⁵ km with an orbital period of 5.0 days. Use G = 6.674 × 10⁻¹¹ N m²/kg².
What is the mass of the planet?
A) M = 1.73 × 10²⁵ kg
B) M = 8.56 × 10²⁵ kg
C) M = 1.09 × 10²⁶ kg
D) M = 6.85 × 10²⁶ kg
E) M = 2.74 × 10²⁷ kg
F) M = 5.48 × 10²⁷ kg`, ["D"]],
  ["num", "single", `A spherical asteroid has a diameter of 30 km and a uniform density of 2500 kg/m³. Use G = 6.674 × 10⁻¹¹ N m²/kg².
What is the minimum speed with which a stone must be thrown from the surface to escape the asteroid's gravity?
A) v = 8.87 m/s
B) v = 12.5 m/s
C) v = 17.7 m/s
D) v = 25.1 m/s
E) v = 35.5 m/s
F) v = 70.9 m/s`, ["C"]],
  ["num", "multiple", `An electron (m = 9.109 × 10⁻³¹ kg, e = 1.602 × 10⁻¹⁹ C) moves with speed 3.0 × 10⁶ m/s perpendicular to a uniform magnetic field of 0.020 T.
What are the radius of its circular path and the time for one revolution? Select all correct answers.
A) r = 8.53 × 10⁻³ mm
B) r = 0.426 mm
C) r = 0.853 mm
D) r = 1.71 mm
E) T = 0.284 ns
F) T = 0.893 ns
G) T = 1.79 ns
H) T = 11.2 ns`, ["C","G"]],
  ["num", "multiple", `A 6.0 μF capacitor and a 3.0 μF capacitor are connected in series, and the combination is connected across an 18 V battery. Both capacitors were uncharged before the connection.
Which of the following statements are correct? Select all correct answers.
A) Ceq = 2.0 μF
B) Ceq = 9.0 μF
C) The charge on the 6.0 μF capacitor is 36 μC
D) The charge on the 3.0 μF capacitor is 54 μC
E) The voltage across the 6.0 μF capacitor is 12 V
F) The voltage across the 3.0 μF capacitor is 12 V
G) The total stored energy is 0.32 mJ
H) The total stored energy is 1.46 mJ`, ["A","C","F","G"]],
  ["num", "multiple", `A stone is thrown horizontally with a speed of 12 m/s from the edge of a 45 m high cliff. Neglect air resistance and use g = 9.82 m/s².
How long does the stone take to reach the ground, and how far from the foot of the cliff does it land? Select all correct answers.
A) t = 2.14 s
B) t = 3.03 s
C) t = 3.75 s
D) t = 9.16 s
E) x = 25.7 m
F) x = 36.3 m
G) x = 45.0 m
H) x = 110 m`, ["B","F"]],
  ["num", "multiple", `A swimmer can swim at 1.2 m/s relative to the water. She starts from one bank of a 80 m wide river and always points her body straight across (perpendicular to the banks). The river flows at 0.50 m/s parallel to the banks.
How long does the crossing take, and how far downstream from the starting point does she reach the other bank? Select all correct answers.
A) t = 47.1 s
B) t = 61.5 s
C) t = 66.7 s
D) t = 160 s
E) d = 23.5 m
F) d = 30.8 m
G) d = 33.3 m
H) d = 80.0 m`, ["C","G"]],
  ["num", "multiple", `A 5.0 Ω resistor is connected in series with a parallel combination of a 12 Ω resistor and a 6.0 Ω resistor. The whole circuit is connected to an ideal 18 V battery.
Which of the following statements are correct? Select all correct answers.
A) The total resistance is 23 Ω
B) The total resistance is 9.0 Ω
C) The voltage across the parallel combination is 10 V
D) The voltage across the parallel combination is 8.0 V
E) The current in the 12 Ω resistor is 1.33 A
F) The current in the 12 Ω resistor is 0.67 A
G) The power dissipated in the 5.0 Ω resistor is 65 W
H) The power dissipated in the 5.0 Ω resistor is 20 W`, ["B","D","F","H"]],
  ["num", "single", `A 0.250 kg piece of aluminium (c = 900 J/(kg K)) at 200 °C is dropped into 0.80 kg of water (c = 4186 J/(kg K)) at 20 °C in a well-insulated container of negligible heat capacity.
What is the final temperature?
A) T = 6.15 °C
B) T = 31.3 °C
C) T = 33.4 °C
D) T = 62.9 °C
E) T = 110 °C
F) T = 180 °C`, ["B"]],
  ["num", "single", `A spherical furnace element of radius 0.10 m behaves as a perfect black body at a surface temperature of 600 K. It is surrounded by walls at 300 K. Use σ = 5.67 × 10⁻⁸ W/(m² K⁴).
What is the net power the element radiates to its surroundings?
A) P = 57.7 W
B) P = 216 W
C) P = 433 W
D) P = 866 W
E) P = 923 W
F) P = 3460 W`, ["D"]],
  ["num", "single", `A stone of mass 0.40 kg is whirled on a light string in a vertical circle of radius 0.80 m. When the stone is at the top of the circle the tension in the string is 3.0 N. Use g = 9.82 m/s².
What is the tension when the stone passes the lowest point?
A) T = 10.9 N
B) T = 18.7 N
C) T = 22.6 N
D) T = 26.6 N
E) T = 30.5 N
F) T = 34.4 N`, ["D"]],
  ["num", "single", `Water (density 1000 kg/m³) flows steadily through a horizontal pipe that narrows from a diameter of 8.0 cm to a diameter of 4.0 cm. The speed in the wide part is 1.5 m/s.
What is the pressure difference between the wide and the narrow part?
A) Δp = 3.38 kPa
B) Δp = 10.1 kPa
C) Δp = 16.9 kPa
D) Δp = 18.0 kPa
E) Δp = 33.8 kPa`, ["C"]],
  ["num", "multiple", `A solid cube of side 0.10 m and density 800 kg/m³ floats at rest in fresh water (density 1000 kg/m³) with its top face horizontal. Use g = 9.82 m/s².
Which of the following statements are correct? Select all correct answers.
A) The mass of the cube is 0.80 kg
B) The buoyant force on the cube is 0.80 N
C) The buoyant force on the cube is 7.86 N
D) The buoyant force on the cube is 9.82 N
E) The cube sinks to a depth of 2.0 cm
F) The cube sinks to a depth of 8.0 cm
G) The mass that must be placed on top of the cube to just submerge it completely is 0.20 kg
H) The mass that must be placed on top of the cube to just submerge it completely is 0.80 kg`, ["A","C","F","G"]],
  ["num", "single", `A winch lifts a 250 kg load vertically at a constant speed of 0.40 m/s. The overall efficiency of the winch and its electric motor is 80 %. Use g = 9.82 m/s².
What electric power must be supplied to the motor?
A) P = 125 W
B) P = 786 W
C) P = 982 W
D) P = 1.23 kW
E) P = 1.53 kW
F) P = 2.46 kW`, ["D"]],
  ["num", "multiple", `In each cycle, a heat engine absorbs 900 J of heat from a reservoir at 600 K and rejects 600 J of heat to a reservoir at 300 K.
Which of the following statements are correct? Select all correct answers.
A) The engine violates the second law of thermodynamics
B) The work done per cycle is 300 J
C) The thermal efficiency is 0.67
D) The thermal efficiency is 0.33
E) The maximum possible efficiency between these reservoirs is 0.50
F) The maximum possible efficiency between these reservoirs is 0.33
G) In each cycle the total entropy of the two reservoirs increases by 0.50 J/K
H) In each cycle the total entropy of the two reservoirs decreases by 0.50 J/K`, ["B","D","E","G"]],
  ["num", "single", `A straight metal rod of length 0.60 m rotates at 120 revolutions per minute about an axis through one end. The axis is perpendicular to the rod and parallel to a uniform magnetic field of 0.30 T.
What is the emf induced between the two ends of the rod?
A) ε = 0.108 V
B) ε = 0.339 V
C) ε = 0.679 V
D) ε = 1.13 V
E) ε = 1.36 V
F) ε = 6.48 V`, ["C"]],
  ["num", "multiple", `A small particle of mass 2.0 mg carries a charge of +5.0 nC. It hangs motionless in the uniform electric field between two horizontal parallel plates that are 2.0 cm apart. Use g = 9.82 m/s².
What are the magnitude of the electric field and the potential difference between the plates? Select all correct answers.
A) E = 1.96 kV/m
B) E = 3.93 kV/m
C) E = 7.86 kV/m
D) E = 3930 kV/m
E) ΔV = 39.3 V
F) ΔV = 78.6 V
G) ΔV = 157 V
H) ΔV = 1.96 × 10⁵ V`, ["B","F"]],
  ["stat", "multiple", `Two satellites, A and B, move in circular orbits around the same planet. The orbital radius of A is twice that of B.
Which of the following statements are correct? Select all correct answers.
A) The orbital speed of A is smaller than that of B
B) The orbital period of A is larger than that of B
C) The orbital speed of A is vB/√2
D) The orbital period of A is 2TB
E) The centripetal acceleration of A is half that of B
F) The centripetal acceleration of A is one quarter of that of B
G) The angular speed of A is larger than that of B
H) The orbital speeds depend strongly on the masses of the satellites`, ["A","B","C","F"]],
  ["stat", "multiple", `A positively charged particle moves with speed v perpendicular to a uniform magnetic field and follows a circular path.
Which of the following statements are correct? Select all correct answers.
A) The kinetic energy of the particle is constant
B) The speed of the particle increases with time
C) The magnetic force does no work on the particle
D) The path is a circle in the plane perpendicular to the field
E) The magnetic force is parallel to the velocity
F) The period of revolution depends on the speed v
G) If v is doubled, the radius is doubled
H) If the magnetic field is doubled, the radius is doubled`, ["A","C","D","G"]],
  ["stat", "multiple", `An ideal gas in a thermally insulated cylinder expands slowly (quasi-statically) by pushing a piston outward.
Which of the following statements are correct? Select all correct answers.
A) No heat is exchanged with the surroundings
B) The gas does positive work on the surroundings
C) The internal energy of the gas increases
D) The temperature of the gas decreases
E) The temperature of the gas stays constant because the gas is ideal
F) The change in internal energy equals the work done by the gas
G) The entropy of the gas decreases
H) The entropy of the gas is unchanged`, ["A","B","D","H"]],
  ["stat", "multiple", `A block attached to a horizontal spring oscillates without friction with amplitude A and period T. The block is now released from rest at an amplitude of 2A (same block, same spring).
Which of the following statements are correct? Select all correct answers.
A) The period is still T
B) The period becomes 2T
C) The maximum speed is doubled
D) The maximum speed is four times as large
E) The total mechanical energy is doubled
F) The total mechanical energy is four times as large
G) The maximum acceleration is doubled
H) The speed at the equilibrium position is unchanged`, ["A","C","F","G"]],
  ["sym", "single", `A car starts from rest and accelerates uniformly with acceleration a for a time T. It then brakes with a constant deceleration 2a until it comes to rest.
What is the total distance travelled?
A) ¼aT²
B) ½aT²
C) ⅔aT²
D) ¾aT²
E) aT²
F) 3aT²/2
G) 2aT²
H) 3aT²`, ["D"]],
  ["sym", "single", `A bullet of mass m and speed v embeds itself in a wooden block of mass M that hangs at rest from two long light strings (ballistic pendulum). The block and bullet then swing up together to a maximum height h.
What is h?
A) v²/(2g)
B) mv²/(2g(m + M))
C) mv²/(2gM)
D) m²v²/(2gM²)
E) m²v²/(2g(m + M))
F) m²v²/(2g(m + M)²)
G) (m + M)v²/(2gm)
H) mv/(g(m + M))`, ["F"]],
  ["sym", "single", `A uniform thin rod of mass M and length L is pivoted without friction about a horizontal axis through one end. It is released from rest in a horizontal position.
What is its angular speed when it passes through the vertical position?
A) √(g/(3L))
B) √(g/L)
C) √(3g/(2L))
D) √(2g/L)
E) √(3g/L)
F) √(6g/L)
G) √(12g/L)
H) 3g/L`, ["E"]],
  ["sym", "multiple", `A model of a mass hanging on a vertical spring involves the mass m, the spring constant k and the gravitational acceleration g. To find the structure of the model one looks for natural scales of time or length.
Which of the following expressions are natural scales for time or length? Select all correct answers.
A) √(m/k)
B) √(k/m)
C) mg/k
D) k/(mg)
E) m/k
F) √(mg/k)
G) m/(kg)
H) g√(m/k)`, ["A","C"]],
  ["sym", "single", `A small ball of mass m and charge q hangs at rest from a light thread in a uniform horizontal electric field of magnitude E, so the thread is tilted away from the vertical. Let g be the gravitational acceleration.
What is the tension in the thread?
A) mg
B) qE
C) mg − qE
D) mg + qE
E) (mg + qE)/√2
F) √2 mg
G) √(m²g² + q²E²)
H) mg·qE/(mg + qE)`, ["G"]],
];
/* round 9 (bilingual style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver; blind 13 of 25 right, 3 wrong) */
const P48 = [
  ["num", "single", `Et stykke aluminium med massen 0,250 kg og temperaturen 95,0 °C lægges i 0,400 kg vand på 20,0 °C i en velisoleret beholder. Aluminiums specifikke varmekapacitet er 900 J/(kg K) og vands er 4190 J/(kg K). Beholderens varmekapacitet kan ignoreres. Hvad er sluttemperaturen?

A 0.250 kg piece of aluminium at 95.0 °C is placed in 0.400 kg of water at 20.0 °C in a well-insulated container. The specific heat capacity of aluminium is 900 J/(kg K) and that of water is 4190 J/(kg K). The heat capacity of the container can be ignored. What is the final temperature?
A) T = 22.6 °C
B) T = 28.9 °C
C) T = 33.3 °C
D) T = 48.8 °C
E) T = 57.5 °C
F) T = 76.0 °C`, ["B"]],
  ["num", "single", `En kugleformet ovnsdel med radius 0,100 m har overfladetemperaturen 600 K og emissivitet 0,85. Omgivelserne har temperaturen 300 K. Brug σ = 5,67×10⁻⁸ W/(m² K⁴). Hvad er den nettoeffekt, som kuglen udstråler?

A spherical furnace part of radius 0.100 m has a surface temperature of 600 K and an emissivity of 0.85. The surroundings are at 300 K. Use σ = 5.67×10⁻⁸ W/(m² K⁴). What is the net power radiated by the sphere?
A) P = 49.1 W
B) P = 184 W
C) P = 736 W
D) P = 785 W
E) P = 866 W
F) P = 2.94 kW`, ["C"]],
  ["num", "single", `En jernbanevogn på 12000 kg kører med 3,0 m/s ind i en stillestående vogn på 8000 kg. Vognene kobles sammen ved stødet. Hvor meget mekanisk energi går tabt ved stødet?

A railway wagon of mass 12000 kg moves at 3.0 m/s into a stationary wagon of mass 8000 kg. The wagons couple together on impact. How much mechanical energy is lost in the collision?
A) Eloss = 10.8 kJ
B) Eloss = 21.6 kJ
C) Eloss = 32.4 kJ
D) Eloss = 54.0 kJ
E) Eloss = 75.6 kJ`, ["B"]],
  ["num", "single", `En massiv, homogen skive med massen 40 kg og radius 0,30 m kan rotere om en lodret akse gennem centrum. Skiven er i hvile og påvirkes af et konstant kraftmoment på 12 N m i 5,0 s. Hvad er vinkelhastigheden efter de 5,0 s?

A solid, uniform disc of mass 40 kg and radius 0.30 m can rotate about a vertical axis through its centre. The disc is at rest and is acted on by a constant torque of 12 N m for 5.0 s. What is the angular velocity after the 5.0 s?
A) ω = 6.67 rad/s
B) ω = 10.0 rad/s
C) ω = 16.7 rad/s
D) ω = 33.3 rad/s
E) ω = 66.7 rad/s
F) ω = 100 rad/s`, ["D"]],
  ["num", "single", `En dykker slipper en luftboble med rumfanget 1,00 cm³ i 30,0 m dybde i ferskvand (ρ = 1000 kg/m³). Bobler stiger op til overfladen, hvor lufttrykket er 1,013×10⁵ Pa. Temperaturen er den samme overalt, og g = 9,82 m/s². Hvad er boblens rumfang ved overfladen?

A diver releases an air bubble of volume 1.00 cm³ at a depth of 30.0 m in fresh water (ρ = 1000 kg/m³). The bubble rises to the surface, where the air pressure is 1.013×10⁵ Pa. The temperature is the same everywhere and g = 9.82 m/s². What is the volume of the bubble at the surface?
A) V = 0.256 cm³
B) V = 2.91 cm³
C) V = 3.91 cm³
D) V = 7.82 cm³
E) V = 39.1 cm³`, ["C"]],
  ["num", "single", `Et ideelt batteri på 9,0 V er koblet i serie med en modstand på 4,0 Ω og to parallelforbundne modstande på 6,0 Ω og 3,0 Ω. Hvor stor er effekten i modstanden på 3,0 Ω?

An ideal 9.0 V battery is connected in series with a 4.0 Ω resistor and two resistors of 6.0 Ω and 3.0 Ω connected in parallel. How much power is dissipated in the 3.0 Ω resistor?
A) P = 1.44 W
B) P = 1.50 W
C) P = 3.00 W
D) P = 6.75 W
E) P = 9.00 W
F) P = 13.5 W
G) P = 27.0 W`, ["C"]],
  ["num", "single", `Et lod med massen 0,50 kg svinger harmonisk på en fjeder med fjederkonstanten 200 N/m. Amplituden er 0,080 m. Hvor stor er lodets fart, når udsvinget fra ligevægtsstillingen er 0,040 m?

A 0.50 kg mass oscillates harmonically on a spring with spring constant 200 N/m. The amplitude is 0.080 m. What is the speed of the mass when its displacement from the equilibrium position is 0.040 m?
A) v = 0.69 m/s
B) v = 0.80 m/s
C) v = 1.39 m/s
D) v = 1.60 m/s
E) v = 1.79 m/s
F) v = 2.77 m/s`, ["C"]],
  ["num", "single", `En kondensator på 4,0 μF og en på 6,0 μF er koblet i serie over en spændingskilde på 100 V. Hvor stor en samlet energi er lagret i de to kondensatorer?

A 4.0 μF capacitor and a 6.0 μF capacitor are connected in series across a 100 V source. What is the total energy stored in the two capacitors?
A) U = 6.0 mJ
B) U = 12 mJ
C) U = 20 mJ
D) U = 24 mJ
E) U = 30 mJ
F) U = 50 mJ`, ["B"]],
  ["num", "single", `En træklods med massefylden 600 kg/m³ og rumfanget 0,020 m³ flyder i vand (1000 kg/m³). Hvor stor en ekstra masse skal lægges oven på klodsen, for at klodsen netop er helt under vandet?

A wooden block with density 600 kg/m³ and volume 0.020 m³ floats in water (1000 kg/m³). How large an extra mass must be placed on top of the block so that the block is just fully submerged?
A) m = 4.0 kg
B) m = 8.0 kg
C) m = 12 kg
D) m = 16 kg
E) m = 20 kg
F) m = 32 kg`, ["B"]],
  ["num", "single", `En sten på 0,40 kg er bundet til en snor på 0,80 m og svinges rundt i en lodret cirkel. I det laveste punkt er stenens fart 4,0 m/s. Brug g = 9,82 m/s². Hvad er snorkraften i det laveste punkt?

A 0.40 kg stone is tied to a 0.80 m string and swung in a vertical circle. At the lowest point the speed of the stone is 4.0 m/s. Use g = 9.82 m/s². What is the tension in the string at the lowest point?
A) T = 3.93 N
B) T = 4.07 N
C) T = 8.00 N
D) T = 11.9 N
E) T = 19.9 N
F) T = 23.9 N`, ["D"]],
  ["num", "single", `En bold kastes vandret med farten 15,0 m/s fra kanten af en klint, der er 45,0 m høj. Der ses bort fra luftmodstand, og g = 9,82 m/s². Hvor langt fra klintens fod, målt vandret, rammer bolden jorden?

A ball is thrown horizontally at 15.0 m/s from the edge of a cliff that is 45.0 m high. Air resistance is neglected and g = 9.82 m/s². How far from the foot of the cliff, measured horizontally, does the ball hit the ground?
A) x = 15.0 m
B) x = 32.1 m
C) x = 45.4 m
D) x = 64.2 m
E) x = 90.8 m
F) x = 136 m`, ["C"]],
  ["num", "single", `2,0 kg vand ved 100 °C koges til damp ved 100 °C ved atmosfærisk tryk. Fordampningsvarmen er 2,26 MJ/kg. Hvad er vandets entropiændring?

2.0 kg of water at 100 °C is boiled to steam at 100 °C at atmospheric pressure. The latent heat of vaporization is 2.26 MJ/kg. What is the entropy change of the water?
A) ΔS = 0
B) ΔS = 6.06 kJ/K
C) ΔS = 12.1 kJ/K
D) ΔS = 24.2 kJ/K
E) ΔS = 45.2 kJ/K`, ["C"]],
  ["num", "single", `En lige metalstang med længden 0,60 m roterer med 30 rad/s om en akse gennem den ene ende. Aksen er vinkelret på stangen og parallel med et homogent magnetfelt på 0,20 T. Hvad er den inducerede spænding mellem stangens to ender?

A straight metal rod of length 0.60 m rotates at 30 rad/s about an axis through one end. The axis is perpendicular to the rod and parallel to a uniform magnetic field of 0.20 T. What is the induced emf between the two ends of the rod?
A) ε = 0.54 V
B) ε = 1.08 V
C) ε = 1.80 V
D) ε = 2.16 V
E) ε = 3.60 V`, ["B"]],
  ["num", "single", `En elevatormotor løfter en last på 800 kg 12,0 m op med konstant fart på 20,0 s. Brug g = 9,82 m/s². Hvad er motorens gennemsnitlige nyttige effekt?

An elevator motor lifts a load of 800 kg a height of 12.0 m at constant speed in 20.0 s. Use g = 9.82 m/s². What is the average useful power of the motor?
A) P = 480 W
B) P = 2.36 kW
C) P = 4.71 kW
D) P = 9.43 kW
E) P = 94.3 kW`, ["C"]],
  ["num", "single", `Månen har massen 7,35×10²² kg og radius 1,74×10⁶ m. Brug G = 6,674×10⁻¹¹ N m²/kg². Hvad er flugthastigheden fra månens overflade?

The Moon has a mass of 7.35×10²² kg and a radius of 1.74×10⁶ m. Use G = 6.674×10⁻¹¹ N m²/kg². What is the escape speed from the surface of the Moon?
A) v = 1.19 km/s
B) v = 1.68 km/s
C) v = 2.37 km/s
D) v = 3.35 km/s
E) v = 4.75 km/s`, ["C"]],
  ["num", "single", `En elektron accelereres fra hvile gennem en spændingsforskel på 500 V og går derefter vinkelret ind i et homogent magnetfelt på 2,0 mT. Elektronens ladning er 1,602×10⁻¹⁹ C og dens masse 9,109×10⁻³¹ kg. Hvad er radius af elektronens cirkelbane?

An electron is accelerated from rest through a potential difference of 500 V and then enters a uniform magnetic field of 2.0 mT perpendicular to its velocity. The charge of the electron is 1.602×10⁻¹⁹ C and its mass is 9.109×10⁻³¹ kg. What is the radius of the circular path of the electron?
A) r = 0.377 cm
B) r = 1.89 cm
C) r = 2.67 cm
D) r = 3.77 cm
E) r = 7.54 cm
F) r = 37.7 cm`, ["D"]],
  ["sym", "single", `En klods med massen m glider fra hvile ned ad et friktionsfrit skråplan fra højden h og fortsætter på et vandret underlag med kinetisk friktionskoefficient μ, indtil den standser. Hvor langt glider klodsen på det vandrette underlag?

A block of mass m slides from rest down a frictionless inclined plane from a height h and continues on a horizontal surface with coefficient of kinetic friction μ until it stops. How far does the block slide on the horizontal surface?
A) d = μh
B) d = h/μ
C) d = h/(2μ)
D) d = 2h/μ
E) d = h/(μg)
F) d = μgh
G) d = h/μ²
H) d = √(2h/(μg))`, ["B"]],
  ["sym", "single", `To plader med samme tværsnitsareal A er klistret sammen, så varmen går igennem dem efter hinanden. Den ene har tykkelsen L og varmeledningsevnen k, den anden har tykkelsen 2L og varmeledningsevnen 3k. Temperaturforskellen over begge plader tilsammen er ΔT, og forløbet er stationært. Hvad er varmestrømmen gennem pladerne?

Two plates with the same cross-sectional area A are stuck together so that the heat passes through them one after the other. One has thickness L and thermal conductivity k, the other has thickness 2L and thermal conductivity 3k. The temperature difference across both plates together is ΔT, and the flow is steady. What is the heat current through the plates?
A) H = kAΔT/L
B) H = kAΔT/(2L)
C) H = 3kAΔT/(2L)
D) H = 3kAΔT/(5L)
E) H = 5kAΔT/(3L)
F) H = 5kAΔT/(2L)
G) H = 2kAΔT/L
H) H = 3kAΔT/L`, ["D"]],
  ["sym", "single", `Et legeme starter fra hvile og accelererer med den konstante acceleration a i tiden t. Derefter bevæger det sig med konstant fart i yderligere tiden 2t. Hvor langt er legemet kommet i alt?

A body starts from rest and accelerates with constant acceleration a for a time t. It then moves at constant speed for a further time 2t. How far has the body travelled in total?
A) s = ½at²
B) s = at²
C) s = 3/2 at²
D) s = 2at²
E) s = 5/2 at²
F) s = 3at²
G) s = 9/2 at²`, ["E"]],
  ["sym", "single", `En parallelpladekondensator med kapacitansen C₀ i vakuum oplades til spændingen V af et batteri. Batteriet frakobles, og afstanden mellem pladerne fordobles. Hvad er kondensatorens lagrede energi bagefter?

A parallel-plate capacitor with capacitance C₀ in vacuum is charged to a voltage V by a battery. The battery is disconnected and the distance between the plates is doubled. What is the stored energy of the capacitor afterwards?
A) U = ¼C₀V²
B) U = ½C₀V²
C) U = C₀V²
D) U = 2C₀V²
E) U = 4C₀V²`, ["C"]],
  ["sym", "single", `Vand med massefylden ρ strømmer i et vandret rør. Røret har i det brede stykke radius r og vandets fart v₁. Derefter snævres røret ind til radius r/2. Vandet kan opfattes som ideelt. Hvad er trykforskellen p₁ − p₂ mellem det brede og det smalle stykke?

Water of density ρ flows in a horizontal pipe. In the wide section the pipe has radius r and the speed of the water is v₁. The pipe then narrows to radius r/2. The water can be regarded as ideal. What is the pressure difference p₁ − p₂ between the wide and the narrow section?
A) p₁ − p₂ = ½ρv₁²
B) p₁ − p₂ = 3/2 ρv₁²
C) p₁ − p₂ = 15/2 ρv₁²
D) p₁ − p₂ = 8ρv₁²
E) p₁ − p₂ = 15ρv₁²`, ["C"]],
  ["stat", "single", `En ideal gas er indesluttet i den ene halvdel af en stiv, varmeisoleret beholder. Den anden halvdel er lufttom, og de to halvdele er adskilt af en membran. Membranen brister, og gassen fylder hele beholderen. Hvilken række beskriver processen korrekt (Q er varme tilført gassen, W er arbejde udført af gassen)?

An ideal gas is enclosed in one half of a rigid, thermally insulated container. The other half is evacuated, and the two halves are separated by a membrane. The membrane ruptures and the gas fills the whole container. Which row describes the process correctly (Q is heat added to the gas, W is work done by the gas)?
A) Q = 0, W = 0, ΔEint = 0, ΔS > 0
B) Q = 0, W > 0, ΔEint < 0, ΔS = 0
C) Q > 0, W > 0, ΔEint = 0, ΔS > 0
D) Q = 0, W = 0, ΔEint = 0, ΔS = 0
E) Q = 0, W = 0, ΔEint = 0, ΔS < 0
F) Q < 0, W = 0, ΔEint < 0, ΔS < 0`, ["A"]],
  ["stat", "single", `En cirkulær trådsløjfe ligger i papirets plan i et homogent magnetfelt, der peger ind i papiret. Feltets størrelse aftager jævnt til nul. Hvilket udsagn er korrekt?

A circular wire loop lies in the plane of the paper in a uniform magnetic field pointing into the paper. The magnitude of the field decreases steadily to zero. Which statement is correct?
A) The induced current is clockwise, and its magnetic field points into the paper
B) The induced current is clockwise, and its magnetic field points out of the paper
C) The induced current is counter-clockwise, and its magnetic field points into the paper
D) The induced current is counter-clockwise, and its magnetic field points out of the paper
E) No current is induced, because the field is uniform
F) No current is induced, because the field does not change direction
G) The induced current is zero at first and then flows clockwise`, ["A"]],
  ["stat", "single", `To ens pærer A og B er koblet i serie til et ideelt batteri. En ledning uden modstand kobles derefter direkte over pære B. Hvad sker der?

Two identical bulbs A and B are connected in series to an ideal battery. A wire of negligible resistance is then connected directly across bulb B. What happens?
A) A gets brighter and B goes out
B) A gets dimmer and B goes out
C) Both bulbs go out
D) Both bulbs stay unchanged
E) A goes out and B gets brighter
F) Both bulbs get brighter
G) A is unchanged and B goes out`, ["A"]],
  ["stat", "single", `En skøjteløber roterer på is med udstrakte arme. Friktionen kan ignoreres. Løberen trækker armene ind til kroppen. Hvilket udsagn er korrekt?

A skater spins on ice with arms outstretched. Friction can be ignored. The skater pulls the arms in to the body. Which statement is correct?
A) Angular momentum is unchanged, the angular velocity increases and the rotational kinetic energy increases
B) Angular momentum is unchanged, the angular velocity increases and the rotational kinetic energy is unchanged
C) Angular momentum increases, the angular velocity increases and the rotational kinetic energy increases
D) Angular momentum is unchanged, the angular velocity increases and the rotational kinetic energy decreases
E) Angular momentum decreases, the angular velocity increases and the rotational kinetic energy is unchanged
F) Angular momentum is unchanged, the angular velocity decreases and the rotational kinetic energy decreases
G) Angular momentum increases, the angular velocity is unchanged and the rotational kinetic energy increases`, ["A"]],
];
/* round 9 (combined style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver; blind 11 of 25 right, 2 wrong (run after the first small fixes)) */
const Q49 = [
  ["num", "single", `A bob of mass 2.0 kg hangs from a light string of length 1.5 m. The string is pulled taut at an angle of 50° from the vertical and the bob is released from rest. Air resistance is negligible and g = 9.82 m/s².
What is the tension in the string when the bob passes through the lowest point?
A) T = 19.6 N
B) T = 26.7 N
C) T = 28.8 N
D) T = 33.7 N
E) T = 50.5 N
F) T = 58.9 N`, ["D"]],
  ["num", "single", `A steam power plant works between a boiler at 550 °C and a river at 30 °C. Its thermal efficiency is 60 % of the Carnot efficiency for these temperatures, and it delivers an electrical power of 120 MW. The waste heat is carried away by cooling water (c = 4186 J/(kg·K)) that is allowed to warm up by 8.0 K.
How much cooling water must flow through the plant per second?
A) ṁ = 2090 kg/s
B) ṁ = 2730 kg/s
C) ṁ = 3580 kg/s
D) ṁ = 5870 kg/s
E) ṁ = 9450 kg/s`, ["D"]],
  ["num", "single", `A hot-air balloon has an envelope volume of 2800 m³, open at the bottom, so the pressure inside equals the outside pressure of 1.013 × 10⁵ Pa. The outside air is at 15 °C and the air inside is heated to 100 °C. Treat air as an ideal gas with molar mass 0.0290 kg/mol (R = 8.314 J/(mol·K)).
What is the largest total mass of envelope, basket and load that the balloon can lift off the ground?
A) m = 782 kg
B) m = 1010 kg
C) m = 1560 kg
D) m = 2650 kg
E) m = 2920 kg
F) m = 3430 kg`, ["A"]],
  ["num", "single", `On a frictionless horizontal table, a 0.50 kg block slides at 3.0 m/s into a 1.5 kg block that is at rest and attached to a horizontal spring (k = 400 N/m) whose other end is fixed. The blocks stick together after the impact and then compress the spring.
What is the maximum compression of the spring?
A) xmax = 2.65 cm
B) xmax = 4.59 cm
C) xmax = 5.30 cm
D) xmax = 10.6 cm
E) xmax = 15.9 cm
F) xmax = 21.2 cm`, ["C"]],
  ["num", "single", `A deuteron (mass 3.344 × 10⁻²⁷ kg, charge +e = 1.602 × 10⁻¹⁹ C) is accelerated from rest through a potential difference of 1.20 kV and then enters a region with a uniform magnetic field of 0.250 T perpendicular to its velocity.
What is the radius of its circular path?
A) r = 1.42 cm
B) r = 2.00 cm
C) r = 2.83 cm
D) r = 4.00 cm
E) r = 5.66 cm
F) r = 11.3 cm`, ["C"]],
  ["num", "single", `A flatbed truck carries a crate that is not tied down. The coefficient of static friction between the crate and the flatbed is 0.40. The truck drives at 90 km/h on a level road and brakes with the largest constant deceleration for which the crate does not slide, g = 9.82 m/s².
What is the shortest distance in which the truck can stop?
A) 6.36 m
B) 31.8 m
C) 39.8 m
D) 79.6 m
E) 159 m
F) 1030 m`, ["D"]],
  ["num", "single", `An immersion heater has two heating elements of 46 Ω and 69 Ω connected in parallel to a 230 V supply. It heats 1.5 kg of water (c = 4186 J/(kg·K)) from 18 °C to 100 °C, and 85 % of the electrical energy ends up as heat in the water.
How long does this take?
A) 3.81 min
B) 4.48 min
C) 5.27 min
D) 8.78 min
E) 10.5 min
F) 21.9 min`, ["C"]],
  ["num", "single", `An oil droplet of mass 2.4 × 10⁻¹⁵ kg carries 5 excess elementary charges (e = 1.602 × 10⁻¹⁹ C, each negative). It floats at rest between two horizontal parallel plates that are 1.2 cm apart, g = 9.82 m/s².
What potential difference between the plates holds the droplet in equilibrium?
A) ΔV = 70.6 V
B) ΔV = 177 V
C) ΔV = 353 V
D) ΔV = 441 V
E) ΔV = 1770 V
F) ΔV = 3.53 × 10⁴ V`, ["C"]],
  ["num", "single", `A solid disc-shaped flywheel of mass 40 kg and radius 0.30 m rotates at 6000 rpm. All its rotational energy is used to supply a constant power of 5.0 kW to a machine.
How long can the flywheel supply this power?
A) 1.80 s
B) 71.1 s
C) 142 s
D) 284 s
E) 6480 s`, ["B"]],
  ["num", "single", `A pendulum clock is designed for the Moon (mass 7.35 × 10²² kg, radius 1.737 × 10⁶ m, G = 6.674 × 10⁻¹¹ N m²/kg²) so that one full swing, back and forth, takes 2.00 s. The bob is small compared with the length of the string and the oscillations are small.
What length must the pendulum have?
A) L = 0.0412 m
B) L = 0.165 m
C) L = 0.329 m
D) L = 0.518 m
E) L = 0.995 m
F) L = 39.3 m`, ["B"]],
  ["num", "single", `A pump lifts water at 12 L/s from a lake to the open end of a horizontal pipe 18 m above the lake surface. The water leaves the pipe through a nozzle of radius 2.0 cm into the air, g = 9.82 m/s², and the density of water is 1000 kg/m³. The pump and its motor together have an efficiency of 80 %.
What electrical power must the pump motor draw?
A) P = 0.684 kW
B) P = 2.13 kW
C) P = 2.65 kW
D) P = 2.67 kW
E) P = 3.34 kW`, ["E"]],
  ["num", "single", `A bicycle dynamo has a coil of 120 turns, each of area 6.0 cm², rotating at 1200 rpm in a uniform magnetic field of 0.150 T. The dynamo is connected to a lamp of resistance 4.0 Ω; the resistance of the coil itself can be ignored.
What is the average electrical power in the lamp?
A) P = 0.115 W
B) P = 0.230 W
C) P = 0.460 W
D) P = 0.921 W
E) P = 13.0 W
F) P = 21.0 W`, ["B"]],
  ["num", "single", `A vertical cylinder with a frictionless piston of mass 30 kg and area 0.020 m² contains an ideal gas. The air above the piston is at 1.013 × 10⁵ Pa. Initially the gas is at 300 K and the piston is 0.30 m above the bottom. The gas is heated slowly until it is at 450 K, with the piston free to move, g = 9.82 m/s².
How much work does the gas do on the piston?
A) W = 44.2 J
B) W = 174 J
C) W = 304 J
D) W = 348 J
E) W = 522 J
F) W = 696 J`, ["D"]],
  ["num", "single", `A 0.50 kg block of aluminium (c = 900 J/(kg·K)) at 90 °C is dropped into 2.0 kg of water (c = 4186 J/(kg·K)) at 20 °C in a well-insulated container. The container itself absorbs no heat. Heat capacities can be taken as constant.
What is the total change of entropy of the aluminium and the water together when thermal equilibrium has been reached?
A) ΔS = -90.9 J/K
B) ΔS = -31.3 J/K
C) ΔS = -10.4 J/K
D) ΔS = 10.4 J/K
E) ΔS = 101 J/K
F) ΔS = 772 J/K`, ["D"]],
  ["num", "single", `A lamp filament is connected to a 12.0 V supply and draws a current of 5.0 A. In steady state all the electrical power is lost as thermal radiation from the filament surface, which has area 1.0 cm² and emissivity 0.35 (σ = 5.670 × 10⁻⁸ W/(m²·K⁴)).
What is the temperature of the filament?
A) T = 234 K
B) T = 1800 K
C) T = 1970 K
D) T = 2340 K
E) T = 2790 K
F) T = 5.50 × 10⁶ K`, ["D"]],
  ["num", "single", `A mass of 0.40 kg is hung on a light vertical spring and stretches it by 9.0 cm when it hangs at rest. The mass is then pulled a further 5.0 cm downwards and released from rest, g = 9.82 m/s².
What is the maximum speed of the mass during the oscillation?
A) vmax = 0.261 m/s
B) vmax = 0.522 m/s
C) vmax = 0.701 m/s
D) vmax = 0.991 m/s
E) vmax = 1.04 m/s
F) vmax = 1.46 m/s`, ["B"]],
  ["num", "single", `The power dissipated in a resistor is found from P = V²/R. The voltage is measured as V = 12.0 ± 0.3 V and the resistance as R = 8.0 ± 0.2 Ω, with independent uncertainties.
What is the power, with its uncertainty?
A) P = 18.0 ± 0.3 W
B) P = 18.0 ± 0.6 W
C) P = 18.0 ± 0.9 W
D) P = 18.0 ± 1.0 W
E) P = 18.0 ± 1.4 W
F) P = 18.0 ± 2.0 W`, ["D"]],
  ["sym", "single", `A block is given the speed v₀ up a rough incline of angle θ. The coefficient of kinetic friction between the block and the incline is μ, and the acceleration of gravity is g.
How far along the incline does the block slide before it momentarily stops?
A) v₀²/(2g sinθ)
B) v₀²/(2g(sinθ − μ cosθ))
C) v₀²/(2g(sinθ + μ cosθ))
D) v₀²/(2g(cosθ + μ sinθ))
E) v₀²/(g(sinθ + μ cosθ))
F) v₀²/(2μg cosθ)
G) v₀²/(2g(1 + μ) sinθ)`, ["C"]],
  ["sym", "single", `A block of mass m is released from rest at the top of a smooth curved ramp of height h. At the bottom it collides with a block of mass 2m at rest on a horizontal floor and the two blocks stick together. The coefficient of kinetic friction between the floor and the blocks is μ.
How far do the blocks slide along the floor before they stop?
A) h/(9μ)
B) h/(4μ)
C) h/(3μ)
D) h/(2μ)
E) 4h/(9μ)
F) h/μ
G) 2h/(3μ)`, ["A"]],
  ["sym", "single", `A small laboratory chamber has walls of total area A and thickness d with thermal conductivity k. A Carnot refrigerator keeps the inside at the constant temperature Tc while the surrounding room is at Th. The only heat that the refrigerator removes is the heat that leaks in through the walls by conduction.
What electrical power does the refrigerator need?
A) kA(Th − Tc)/d
B) kA(Th − Tc)²/(d Th)
C) kA(Th − Tc)²/(d Tc)
D) kA(Th − Tc)Tc/(d Th)
E) kA(Th − Tc)Th/(d Tc)
F) kA(Th² − Tc²)/(d Tc)`, ["C"]],
  ["sym", "single", `A particle of mass m and charge q moves in a circle in a uniform magnetic field B that is perpendicular to its velocity. The kinetic energy of the particle is K.
What is the radius of the circle?
A) √(mK)/(qB)
B) √(2mK)/(qB)
C) 2√(mK)/(qB)
D) √(2mK)/(2qB)
E) 2K/(qB)
F) mK/(qB)
G) √(2m/K)/(qB)`, ["B"]],
  ["stat", "single", `A rigid, closed container holds an ideal gas. A resistor inside the container, which is not part of the gas, is connected to a battery for a short time, so that it heats the gas. The container does not exchange heat with its surroundings. Consider the gas as the system.
Which of the following statements is correct?
A) The work done by the gas is positive and the internal energy is unchanged.
B) The work done on the gas is positive and the internal energy increases.
C) The work done by the gas is zero and the internal energy increases.
D) The work done by the gas is zero and the internal energy is unchanged.
E) No heat is added to the gas, so its internal energy is unchanged.
F) The temperature rises while the pressure stays constant.
G) The entropy of the gas decreases.
H) The internal energy increases because the gas does positive work on the resistor.`, ["C"]],
  ["stat", "single", `A satellite moves in a circular orbit around the Earth. Because of very thin air at its altitude it slowly loses energy and spirals inwards, so that at each moment its orbit is still very nearly circular.
Which of the following statements about the change as it moves to a lower orbit is correct?
A) Its kinetic energy decreases, its gravitational potential energy decreases and its total energy decreases.
B) Its kinetic energy increases, its gravitational potential energy decreases and its total energy increases.
C) Its kinetic energy increases, its gravitational potential energy decreases and its total energy decreases.
D) Its kinetic energy decreases, its gravitational potential energy increases and its total energy decreases.
E) Its kinetic energy increases, its gravitational potential energy increases and its total energy increases.
F) Its orbital period increases while its speed increases.
G) Its angular momentum about the Earth's centre increases.`, ["C"]],
  ["stat", "single", `A glass is filled exactly to the brim with water at 0 °C, and an ice cube at 0 °C floats in it, with part of the cube above the rim. The glass and the room stay at 0 °C, so the cube melts slowly and completely.
What happens?
A) Water overflows, because ice expands when it melts.
B) Water overflows, because the melted ice weighs more than the cube did.
C) The water level sinks below the brim, because water is denser than ice.
D) Nothing overflows and the level stays at the brim, because the ice displaces exactly the volume that the same mass of water has.
E) The water level sinks, because the cube no longer pushes the water upwards.
F) Water overflows, because the latent heat of melting adds volume to the water.`, ["D"]],
  ["stat", "single", `A solid cylinder and a thin-walled hollow cylinder have the same mass and the same radius. They are released from rest at the same time from the same height on an incline and roll without slipping all the way down.
Which of the following statements is correct?
A) The hollow cylinder arrives first, because it has the larger moment of inertia.
B) The cylinders arrive at the same time, because the acceleration of gravity does not depend on the mass.
C) The solid cylinder arrives first, and at the bottom it has more translational kinetic energy than the hollow one.
D) The solid cylinder arrives first, because it has the larger total kinetic energy at the bottom.
E) The cylinders arrive at the same time, but the hollow one has more total kinetic energy at the bottom.
F) The hollow cylinder arrives first, because friction does more work on the solid one.
G) The solid cylinder arrives first, and at the bottom the hollow one has more translational kinetic energy.`, ["C"]],
];
/* round 9 (mixed style, written from the neutral examiner prompt with past questions and blueprints; keys checked by a second solver; hold-out: blind 16 of 25 right, 1 wrong; 17 with 1 wrong after the fixes to the other three) */
const R50 = [
  ["num", "single", `A well pump lifts water through a vertical height of 12 m at a rate of 25 litres per minute. The electric motor and pump together have an efficiency of 60 %. The density of water is 1000 kg/m³ and g = 9.82 m/s².
What electric power must be supplied to the pump?
A) P = 29.5 W
B) P = 49.1 W
C) P = 81.8 W
D) P = 136 W
E) P = 295 W`, ["C"]],
  ["num", "single", `A 0.400 kg block rests on a smooth horizontal table and is attached to a horizontal spring with spring constant k = 64.0 N/m. The block is pulled 5.00 cm from equilibrium and released.
What is the maximum speed of the block?
A) v = 0.316 m/s
B) v = 0.400 m/s
C) v = 0.632 m/s
D) v = 1.26 m/s
E) v = 8.00 m/s`, ["C"]],
  ["num", "single", `A ball of mass 0.300 kg is swung in a vertical circle on a light string of length 0.800 m. When the ball passes through the lowest point of the circle its speed is 4.00 m/s. Use g = 9.82 m/s².
What is the tension in the string at the lowest point?
A) T = 2.95 N
B) T = 3.05 N
C) T = 6.00 N
D) T = 8.95 N
E) T = 12.0 N`, ["D"]],
  ["num", "single", `A stone is thrown horizontally with a speed of 12.0 m/s from the edge of a vertical cliff that is 45.0 m high. Air resistance is negligible and g = 9.82 m/s².
How far from the foot of the cliff does the stone land?
A) x = 25.7 m
B) x = 36.3 m
C) x = 72.6 m
D) x = 109 m
E) x = 540 m`, ["B"]],
  ["num", "single", `Air in a cylinder, initially at 300 K, is compressed rapidly by a piston to 1/16 of its original volume. The compression is so fast that no heat is exchanged with the surroundings, and the air may be treated as an ideal diatomic gas with γ = 1.40.
What is the temperature of the air after the compression?
A) T = 300 K
B) T = 662 K
C) T = 909 K
D) T = 2180 K
E) T = 4800 K`, ["C"]],
  ["num", "single", `A power plant takes in heat from steam at 520 °C and rejects heat to a river at 20 °C. Its actual efficiency is 60 % of the Carnot efficiency for these two temperatures. The plant delivers 300 MW of electric power.
At what rate is heat rejected to the river?
A) 176 MW
B) 220 MW
C) 300 MW
D) 493 MW
E) 793 MW`, ["D"]],
  ["num", "single", `The resistance of a component is found from R = V/I. The voltage is measured as V = (12.0 ± 0.3) V and the current as I = (2.0 ± 0.2) A, with independent uncertainties.
What is R with its uncertainty?
A) R = 6.0 ± 0.2 Ω
B) R = 6.0 ± 0.3 Ω
C) R = 6.0 ± 0.6 Ω
D) R = 6.0 ± 0.8 Ω
E) R = 6.0 ± 1.2 Ω`, ["C"]],
  ["num", "single", `A merry-go-round with a moment of inertia of 300 kg·m² about its axis rotates freely at 0.800 rad/s. A child of mass 30.0 kg, standing at rest on the ground, jumps onto the rim at a distance of 2.00 m from the axis and stays there.
What is the angular speed of the merry-go-round afterwards?
A) ω = 0.571 rad/s
B) ω = 0.667 rad/s
C) ω = 0.727 rad/s
D) ω = 0.800 rad/s
E) ω = 1.14 rad/s`, ["A"]],
  ["num", "single", `An electron moves with a speed of 2.00 × 10⁶ m/s through a uniform magnetic field of 0.300 T. The velocity makes an angle of 40.0° with the field direction. The elementary charge is 1.602 × 10⁻¹⁹ C.
What is the magnitude of the magnetic force on the electron?
A) F = 3.09 × 10⁻¹⁴ N
B) F = 6.18 × 10⁻¹⁴ N
C) F = 7.36 × 10⁻¹⁴ N
D) F = 9.61 × 10⁻¹⁴ N
E) F = 1.92 × 10⁻¹³ N`, ["B"]],
  ["num", "single", `A 6.0 Ω resistor is connected in series with a parallel combination of a 12 Ω resistor and a 4.0 Ω resistor. The whole arrangement is connected across an ideal 9.0 V source.
What power is dissipated in the 12 Ω resistor?
A) P = 0.75 W
B) P = 2.25 W
C) P = 3.00 W
D) P = 6.00 W
E) P = 9.00 W`, ["A"]],
  ["num", "single", `A 0.200 kg aluminium block at 150 °C is dropped into 0.500 kg of water at 20.0 °C in a well-insulated container of negligible heat capacity. The specific heat capacities are 900 J/(kg·K) for aluminium and 4186 J/(kg·K) for water.
What is the final temperature of the system?
A) T = 10.3 °C
B) T = 30.3 °C
C) T = 43.0 °C
D) T = 85.0 °C
E) T = 130 °C`, ["B"]],
  ["num", "single", `Two point charges, +6.0 nC and +2.0 nC, are fixed 0.40 m apart in vacuum. Use k = 8.99 × 10⁹ N·m²/C².
What is the electric field at the midpoint between them?
A) E = 225 N/C, pointing towards the 2.0 nC charge
B) E = 899 N/C, pointing towards the 6.0 nC charge
C) E = 899 N/C, pointing towards the 2.0 nC charge
D) E = 1800 N/C, pointing towards the 6.0 nC charge
E) E = 1800 N/C, pointing towards the 2.0 nC charge`, ["C"]],
  ["num", "single", `A 6.0 μF capacitor and a 3.0 μF capacitor are connected in series across a 12 V battery.
How much energy is stored in the 3.0 μF capacitor?
A) U = 48 μJ
B) U = 96 μJ
C) U = 144 μJ
D) U = 216 μJ
E) U = 648 μJ`, ["B"]],
  ["num", "single", `A railway wagon of mass 12 000 kg rolls at 2.0 m/s into a stationary wagon of mass 8000 kg. The wagons couple together and move off as one body. Friction is negligible.
How much kinetic energy is lost in the collision?
A) ΔK = 4.8 kJ
B) ΔK = 9.6 kJ
C) ΔK = 14.4 kJ
D) ΔK = 19.2 kJ
E) ΔK = 24 kJ`, ["B"]],
  ["num", "single", `A small moon has a mass of 7.35 × 10²² kg and a radius of 1.74 × 10⁶ m. The gravitational constant is G = 6.674 × 10⁻¹¹ N·m²/kg².
What is the minimum speed at which a rocket must leave the surface to escape the moon's gravity?
A) v = 1.19 km/s
B) v = 1.68 km/s
C) v = 2.37 km/s
D) v = 3.36 km/s
E) v = 4.75 km/s`, ["C"]],
  ["num", "single", `A uniform block of wood with density 600 kg/m³ and volume 0.0150 m³ floats in fresh water of density 1000 kg/m³. A mass is slowly placed on top of the block until the block is just completely submerged with its top surface level with the water.
What is the mass that has been placed on the block?
A) m = 3.0 kg
B) m = 6.0 kg
C) m = 9.0 kg
D) m = 15 kg
E) m = 25 kg`, ["B"]],
  ["sym", "single", `A block of mass m lies on a smooth horizontal table between two identical horizontal springs, each with spring constant k. The left spring is attached to a wall on the left and the right spring to a wall on the right, and both are unstretched when the block is at rest in the middle. The block is displaced a small distance along the line of the springs and released.
What is the period of the oscillation?
A) T = 2π√(m/k)
B) T = 2π√(m/(2k))
C) T = 2π√(2m/k)
D) T = π√(m/k)
E) T = (1/2π)√(2k/m)
F) T = 2π√(mg/k)`, ["B"]],
  ["sym", "single", `A car starts from rest and accelerates uniformly with acceleration a for a time T. The driver then brakes with a constant deceleration of 3a until the car comes to rest.
What is the total distance travelled?
A) ½aT²
B) ⅔aT²
C) ¾aT²
D) aT²
E) 4⁄3 aT²`, ["B"]],
  ["sym", "single", `A block of mass m is released from rest at height h on a smooth curved slope. At the bottom it slides across a horizontal rough patch of length d with coefficient of kinetic friction μ, and then hits a horizontal spring with spring constant k on a smooth surface. Let x be the maximum compression of the spring.
What is x?
A) x = √(2mgh/k)
B) x = √(2mg(h − μd)/k)
C) x = √(2mg(h + μd)/k)
D) x = √(mg(h − μd)/k)
E) x = √(2mg(h − d)/k)
F) x = mg(h − μd)/k`, ["B"]],
  ["sym", "single", `A thin uniform rod of mass M and length L is pivoted at one end so that it can swing freely in a vertical plane. The rod is released from rest in a horizontal position. The moment of inertia of the rod about the pivot is ML²/3.
What is the angular speed of the rod when it passes through the vertical position?
A) ω = √(g/(2L))
B) ω = √(g/L)
C) ω = √(3g/(2L))
D) ω = √(2g/L)
E) ω = √(3g/L)
F) ω = √(6g/L)`, ["E"]],
  ["sym", "single", `A particle with charge q and mass m has kinetic energy K. It enters a region with a uniform magnetic field of magnitude B perpendicular to its velocity and moves in a circle.
What is the radius of the circle?
A) r = √(mK/2)/(qB)
B) r = √(mK)/(qB)
C) r = √(2mK)/(qB)
D) r = 2√(mK)/(qB)
E) r = 2mK/(qB)
F) r = √(2mK)/(qB²)`, ["C"]],
  ["stat", "single", `A solid sphere and a hollow thin-walled sphere have the same mass and the same radius. They are released from rest at the same time at the top of the same rough incline and roll down without slipping.
Which statement is correct?
A) They reach the bottom at the same time, because the acceleration due to gravity is the same for both.
B) The hollow sphere reaches the bottom first, because its moment of inertia is larger.
C) The solid sphere reaches the bottom first, because a smaller part of its energy goes into rotation.
D) The hollow sphere reaches the bottom first, because friction does more work on it.
E) Which sphere arrives first depends on the common mass of the spheres.
F) Which sphere arrives first depends on the common radius of the spheres.`, ["C"]],
  ["stat", "single", `A circular loop of wire lies flat on a table. A uniform magnetic field pointing vertically upwards passes through the loop, and the field strength is steadily decreasing with time.
Which statement is correct?
A) The induced current is clockwise seen from above.
B) The induced current is counter-clockwise seen from above.
C) No current is induced, because the field is uniform.
D) No current is induced, because the loop is at rest.
E) The induced emf does not depend on how fast the field changes.
F) If the resistance of the loop is doubled, the induced emf doubles.`, ["B"]],
  ["stat", "single", `An ideal gas in a thermally insulated cylinder expands slowly against a piston and does work on its surroundings.
Which statement is correct?
A) The temperature of the gas increases.
B) The gas absorbs heat from the surroundings.
C) The internal energy of the gas decreases, and no heat is exchanged.
D) The internal energy of the gas is unchanged, because no heat is exchanged.
E) The pressure of the gas stays constant.
F) The work done by the gas equals the heat added to it.`, ["C"]],
  ["stat", "single", `A rubber ball and a lump of putty have the same mass and hit a wall with the same speed, perpendicular to the wall. The ball rebounds elastically with the same speed. The putty sticks to the wall.
Which statement is correct?
A) Both receive the same impulse from the wall.
B) The putty receives the larger impulse, because it loses all of its kinetic energy.
C) The ball receives the larger impulse, because its change in momentum is larger.
D) The putty receives no impulse, because it ends at rest.
E) The wall exerts the larger force on the putty, whatever the contact times.
F) The impulses cannot be compared without knowing the contact times.`, ["C"]],
];
/* round 10, real exam wording (no "select all"; several answers shown only by the wording or by two option groups), 6-12 options with "Don't know"; blind 4 of 25 right, 4 wrong */
const S51 = [
  ["num", "multiple", `A block of mass 0.50 kg slides at 4.0 m/s along a frictionless track and collides head-on, elastically, with a block of mass 1.5 kg at rest. In the following, u1 and u2 are the velocities of the 0.50 kg and the 1.5 kg block after the collision, positive in the initial direction of motion.
What are u1 and u2?
A) u1 = -4.0 m/s
B) u1 = -2.0 m/s
C) u1 = -1.0 m/s
D) u1 = 1.0 m/s
E) u1 = 2.0 m/s
F) u2 = 1.0 m/s
G) u2 = 2.0 m/s
H) u2 = 4.0 m/s
I) u2 = 6.0 m/s
J) Don't know`, ["B","G"]],
  ["sym", "multiple", `A block of mass m moving with speed v collides with a stationary block of mass 3m. The two blocks stick together. In the following, v' is the speed of the combined blocks and Ki and Kf are the kinetic energy of the system before and after the collision.
What are v' and Kf/Ki?
A) v' = v/4
B) v' = v/3
C) v' = v/2
D) v' = 3v/4
E) Kf/Ki = 1/16
F) Kf/Ki = 1/4
G) Kf/Ki = 1/2
H) Kf/Ki = 3/4`, ["A","F"]],
  ["num", "single", `A baseball of mass 0.145 kg arrives at the bat horizontally with a speed of 38 m/s and leaves the bat in the opposite direction with a speed of 42 m/s. The contact between ball and bat lasts 1.2 ms.
What is the magnitude of the average force from the bat on the ball?
A) F = 9.67 N
B) F = 483 N
C) F = 4.59 kN
D) F = 5.08 kN
E) F = 9.67 kN
F) F = 19.3 kN
G) Don't know`, ["E"]],
  ["num", "multiple", `Water leaves the nozzle of a garden hose horizontally. The nozzle is 1.20 m above level ground and the water hits the ground 3.50 m away horizontally. Neglect air resistance. In the following, t is the time the water spends in the air and v is the speed with which it leaves the nozzle.
What are t and v?
A) t = 0.244 s
B) t = 0.350 s
C) t = 0.494 s
D) t = 0.989 s
E) v = 3.54 m/s
F) v = 4.86 m/s
G) v = 7.08 m/s
H) v = 10.0 m/s
I) v = 14.3 m/s
J) Don't know`, ["C","G"]],
  ["sym", "multiple", `Rain falls vertically with speed v relative to the ground. A train moves horizontally with speed u. In the following, θ is the angle between the path of the raindrops and the vertical as seen from the train, and w is the speed of the raindrops relative to the train.
What are θ and w?
A) θ = arccos(u/v)
B) θ = arcsin(u/v)
C) θ = arctan(v/u)
D) θ = arctan(u/v)
E) w = √(v² − u²)
F) w = √(u² + v²)
G) w = u + v
H) w = u² + v²`, ["D","F"]],
  ["num", "multiple", `Two long, straight, parallel wires are 5.0 cm apart in vacuum. They carry the currents 10 A and 20 A in the same direction.
Which statements are correct?
A) The wires repel each other.
B) The wires attract each other.
C) The force per unit length on each wire has magnitude 0.80 mN/m.
D) The force per unit length on each wire has magnitude 1.6 mN/m.
E) The 20 A wire experiences twice as large a force per unit length as the 10 A wire.
F) The two wires experience forces of equal magnitude per unit length.
G) Don't know`, ["B","C","F"]],
  ["num", "single", `A positive ion with charge e = 1.602 × 10⁻¹⁹ C and mass 6.5 × 10⁻²⁶ kg moves with the speed 2.4 × 10⁵ m/s perpendicular to a uniform magnetic field of magnitude 0.35 T.
What is the radius of its circular path?
A) r = 2.78 cm
B) r = 13.9 cm
C) r = 27.8 cm
D) r = 55.6 cm
E) r = 79.5 cm
F) r = 2.78 m
G) Don't know`, ["C"]],
  ["stat", "multiple", `A proton moves in a region with a uniform magnetic field B. No other forces act on the proton.
Which statements are correct?
A) The magnetic force does no work on the proton.
B) The speed of the proton is constant.
C) The kinetic energy of the proton increases while it moves along a circle.
D) If the velocity of the proton is parallel to B, the magnetic force on it is zero.
E) The path of the proton is always a circle.
F) The magnetic force on the proton is parallel to its velocity.
G) If the speed of the proton is doubled, the radius of a circular path (velocity perpendicular to B) is halved.
H) Don't know`, ["A","B","D"]],
  ["num", "single", `A copper block of mass 0.250 kg and temperature 200 °C is dropped into 0.800 kg of water at 18.0 °C in a well-insulated cup. The specific heat capacities are 385 J/(kg·K) for copper and 4186 J/(kg·K) for water. Neglect the heat capacity of the cup.
What is the final temperature of the system?
A) T = 5.1 °C
B) T = 23.1 °C
C) T = 58.6 °C
D) T = 59.4 °C
E) T = 61.3 °C
F) T = 109 °C
G) Don't know`, ["B"]],
  ["num", "single", `A hot plate delivers 800 W, all of it absorbed by 0.50 kg of ice at -10 °C in a pot. Use c = 2090 J/(kg·K) for ice, 4186 J/(kg·K) for water and the latent heat of fusion 3.34 × 10⁵ J/kg. Neglect the heat capacity of the pot and heat losses.
How long does it take until the water starts to boil at 100 °C?
A) t = 3.70 min
B) t = 4.58 min
C) t = 8.06 min
D) t = 10.0 min
E) t = 31.6 min
F) t = 483 min
G) Don't know`, ["C"]],
  ["num", "single", `A single-pane window is 1.20 m wide and 0.80 m high. The glass is 5.0 mm thick and has the thermal conductivity 0.80 W/(m·K). The air temperature is 21 °C inside and -4 °C outside. Assume steady state and that the glass surfaces have the same temperatures as the air on each side.
What is the rate of heat flow through the window?
A) P = 384 W
B) P = 2.61 kW
C) P = 3.84 kW
D) P = 8.00 kW
E) P = 16.0 kW
F) P = 38.4 kW`, ["C"]],
  ["stat", "multiple", `A mass on an ideal spring performs undamped simple harmonic motion with amplitude A.
Which statements are correct?
A) The speed is largest when the mass passes the equilibrium position.
B) The magnitude of the acceleration is largest at the turning points.
C) The period increases when the amplitude increases.
D) The total mechanical energy is doubled when the amplitude is doubled.
E) When the displacement is A/2, the kinetic energy is 3/4 of the total energy.
F) When the displacement is A/2, the kinetic energy is half of the total energy.
G) The potential energy is zero at the turning points.
H) Don't know`, ["A","B","E"]],
  ["sym", "multiple", `A crate of mass m is released from rest on a rough incline that makes the angle θ with the horizontal. The coefficient of kinetic friction is μ, and the crate slides down the incline. In the following, a is the acceleration of the crate and v is its speed after it has slid the distance d along the incline.
What are a and v?
A) a = g(sinθ − μ cosθ)
B) a = g(sinθ + μ cosθ)
C) a = g(cosθ − μ sinθ)
D) a = g sinθ
E) v = √(gd(sinθ − μ cosθ))
F) v = √(2gd(cosθ − μ sinθ))
G) v = 2gd(sinθ − μ cosθ)
H) v = √(2gd(sinθ − μ cosθ))`, ["A","H"]],
  ["num", "single", `A car of mass 1500 kg drives up a straight road at the constant speed 90 km/h. The road rises 6.0 m for every 100 m of road length. The total resistance from air and rolling is a constant 450 N.
What power must the engine deliver to the wheels?
A) P = 1.33 kW
B) P = 11.3 kW
C) P = 22.1 kW
D) P = 33.3 kW
E) P = 49.7 kW
F) P = 120 kW
G) Don't know`, ["D"]],
  ["stat", "multiple", `A solid sphere, a thin-walled hollow sphere and a solid cylinder, all with the same mass and the same outer radius, are released from rest at the same height on the same incline. They roll without slipping.
Which statements are correct?
A) The solid sphere reaches the bottom first.
B) The solid cylinder reaches the bottom first.
C) The hollow sphere reaches the bottom last.
D) All three reach the bottom at the same time.
E) All three have the same speed at the bottom.
F) All three have the same total kinetic energy at the bottom.
G) The solid sphere has a larger fraction of its kinetic energy in rotation than the hollow sphere.
H) The friction force removes mechanical energy, so the total kinetic energy at the bottom is smaller than mgh.
I) Don't know`, ["A","C","F"]],
  ["sym", "single", `A child of mass m runs with speed v along a tangent and jumps onto the rim of a merry-go-round, which is a solid disc of mass M and radius R, initially at rest and rotating without friction about its centre axis. Treat the child as a point mass at the rim. In the following, ω is the angular velocity of the system just after the child has jumped on.
What is ω?
A) ω = mv/(MR)
B) ω = mv/((M + m)R)
C) ω = mv/((M + 2m)R)
D) ω = 2mv/(MR)
E) ω = 2mv/((M + m)R)
F) ω = 2mv/((M + 2m)R)
G) Don't know`, ["F"]],
  ["num", "single", `The gauge pressure in a car tyre is 1.80 bar when the tyre temperature is 10 °C. After a long drive the temperature of the air in the tyre is 50 °C. Assume that the volume of the tyre and the amount of air are constant, and that the atmospheric pressure is 1.00 bar.
What is the gauge pressure in the tyre after the drive?
A) p = 1.58 bar
B) p = 2.05 bar
C) p = 2.20 bar
D) p = 3.20 bar
E) p = 9.00 bar
F) p = 14.0 bar
G) Don't know`, ["C"]],
  ["stat", "multiple", `An ideal gas expands from the same initial state to twice its initial volume in three different processes: one isobaric, one isothermal and one adiabatic.
Which statements are correct?
A) The work done by the gas is largest in the isobaric process.
B) The work done by the gas is smallest in the isothermal process.
C) The heat added to the gas is zero only in the adiabatic process.
D) The internal energy of the gas increases in the isobaric process.
E) The internal energy of the gas is unchanged in the adiabatic process.
F) The final temperature is lowest in the adiabatic process.
G) Heat is released by the gas in the isothermal process.
H) The gas receives more heat in the isobaric process than in the isothermal process.
I) Don't know`, ["A","C","D","F","H"]],
  ["sym", "single", `A solid cube with side a and density ρb floats in a liquid with density ρf > ρb, with its top face horizontal. A small object is placed on top of the cube until the cube is just completely submerged. In the following, m is the mass of the object.
What is m?
A) m = ρf a³
B) m = ρb a³
C) m = (ρb − ρf) a³
D) m = (ρf − ρb) a²
E) m = (ρf + ρb) a³
F) m = (ρf − ρb) a³
G) Don't know`, ["F"]],
  ["num", "multiple", `A small oil droplet with mass 1.57 × 10⁻¹⁵ kg hangs motionless between two horizontal metal plates 1.50 cm apart. The potential difference between the plates is 480 V, and the upper plate is at the higher potential. Use e = 1.602 × 10⁻¹⁹ C.
Which statements are correct?
A) The droplet is positively charged.
B) The droplet is negatively charged.
C) The electric force on the droplet is 1.54 × 10⁻¹⁴ N.
D) The electric force on the droplet is directed downward.
E) The charge on the droplet is 1.6 × 10⁻¹⁹ C.
F) The charge on the droplet is 4.8 × 10⁻¹⁹ C.
G) The charge on the droplet is 4.8 × 10⁻¹⁷ C.
H) Don't know`, ["B","C","F"]],
  ["num", "multiple", `A battery with emf 12.0 V and internal resistance 0.50 Ω is connected to a resistor of 5.5 Ω.
Which statements are correct?
A) The current in the circuit is 2.0 A.
B) The current in the circuit is 2.2 A.
C) The terminal voltage of the battery is 12.0 V.
D) The terminal voltage of the battery is 11.0 V.
E) The power dissipated in the 5.5 Ω resistor is 22 W.
F) The power dissipated in the 5.5 Ω resistor is 24 W.
G) The power dissipated inside the battery is 4.0 W.`, ["A","D","E"]],
  ["num", "single", `A capacitor of 470 μF is charged to 12 V and then discharged through a resistor of 2.2 kΩ.
How long does it take until the voltage across the capacitor has dropped to 3.0 V?
A) t = 0.72 s
B) t = 1.03 s
C) t = 1.43 ms
D) t = 1.43 s
E) t = 2.57 s
F) t = 4.14 s
G) Don't know`, ["D"]],
  ["num", "single", `A flat circular coil has 200 turns and radius 4.0 cm. It rotates at 50 revolutions per second about a diameter in a uniform magnetic field of 0.30 T that is perpendicular to the axis of rotation.
What is the maximum emf induced in the coil?
A) ε = 0.474 V
B) ε = 15.1 V
C) ε = 67.0 V
D) ε = 94.8 V
E) ε = 379 V
F) Don't know`, ["D"]],
  ["num", "single", `The moon Io moves in an almost circular orbit around Jupiter with orbital radius 4.22 × 10⁸ m and orbital period 1.77 days. G = 6.674 × 10⁻¹¹ N m²/kg².
What is the mass of Jupiter?
A) M = 4.50 × 10¹⁸ kg
B) M = 4.81 × 10²⁵ kg
C) M = 3.03 × 10²⁶ kg
D) M = 1.90 × 10²⁷ kg
E) M = 1.42 × 10³⁷ kg
F) Don't know`, ["D"]],
  ["num", "multiple", `A heat engine absorbs 2400 J per cycle from a reservoir at 600 K and releases 1500 J per cycle to a reservoir at 300 K.
Which statements are correct?
A) The thermal efficiency of the engine is 37.5 %.
B) The thermal efficiency of the engine is 62.5 %.
C) The engine does 900 J of work per cycle.
D) The engine is impossible because its efficiency exceeds the Carnot efficiency.
E) The Carnot efficiency between the two reservoirs is 50 %.
F) The entropy of the universe increases by 1.0 J/K per cycle.
G) The entropy of the universe is unchanged during each cycle.
H) Don't know`, ["A","C","E","F"]],
];
/* round 10 hold-out, a whole-exam mix (the 15 text questions here; its 10 figure questions are in figure_text.json); blind 6 of 24 right, 5 wrong (one key set aside) */
const T52 = [
  ["num", "single", `The power dissipated in a heating element is calculated from P = V²/R. Independent measurements give V = (10.0 ± 0.4) V and R = (5.0 ± 0.3) Ω.
What is the power dissipated?
A) P = 20 ± 1 W
B) P = 20 ± 2 W
C) P = 20 ± 3 W
D) P = 20.0 ± 2.8 W
E) P = 20 ± 4 W
F) P = 20 ± 2 kW
G) Don't know`, ["B"]],
  ["num", "multiple", `A cart A of mass 0.50 kg moves to the right at 3.0 m/s on a frictionless track and collides head-on with a cart B of mass 1.5 kg moving to the left at 1.0 m/s. After the collision cart A moves to the left at 1.0 m/s. Take right as the positive direction.
Which statements are correct?
A) B moves to the right after the collision with velocity 0.33 m/s
B) B moves to the left after the collision with velocity 0.33 m/s
C) B is at rest after the collision
D) The collision is elastic
E) The kinetic energy lost in the collision is 2.7 J
F) The total momentum of the two carts before the collision is zero
G) The collision is perfectly inelastic
H) The total kinetic energy is not conserved`, ["A","E","F","H"]],
  ["num", "multiple", `Two light bulbs are marked 230 V, 60 W and 230 V, 100 W. They are connected in series to a 230 V supply. Assume that the resistances of the bulbs are constant.
Which statements are correct?
A) The current is the same in both bulbs
B) The voltage across the 100 W bulb is larger than across the 60 W bulb
C) The 100 W bulb dissipates 100 W
D) The 60 W bulb dissipates more power than the 100 W bulb
E) The total power dissipated is 160 W
F) The total power dissipated is less than 40 W
G) The resistance of the 60 W bulb is about 880 Ω
H) The 100 W bulb is brighter than the 60 W bulb
I) Don't know`, ["A","D","F","G"]],
  ["num", "multiple", `A block of mass 0.250 kg lies on a frictionless horizontal table and is attached to a spring with spring constant 40.0 N/m. The block is pulled 8.00 cm from its equilibrium position and released from rest. In the following, T is the period of the oscillation and v is the maximum speed of the block.
What are T and v?
A) T = 0.079 s
B) T = 0.50 s
C) T = 79 s
D) v = 0.51 m/s
E) v = 1.0 m/s
F) v = 13 m/s`, ["B","E"]],
  ["num", "multiple", `A potter's wheel is a solid disc of mass 6.0 kg and radius 0.25 m rotating freely at 90 rpm about its vertical axis. A lump of clay of mass 1.5 kg is dropped onto the rim and sticks there. In the following, ω is the angular speed of the wheel after the clay has stuck, and ΔK is the kinetic energy lost.
What are ω and ΔK?
A) ω = 45 rpm
B) ω = 60 rpm
C) ω = 72 rpm
D) ω = 90 rpm
E) ΔK = 2.8 J
F) ΔK = 5.6 J
G) ΔK = 8.3 J`, ["B","E"]],
  ["num", "multiple", `0.200 kg of ice at -10.0 °C is put into 0.500 kg of water at 30.0 °C in a well-insulated container, and the mixture is allowed to reach equilibrium. The specific heat capacities are c(ice) = 2100 J/(kg·K) and c(water) = 4186 J/(kg·K), and the latent heat of fusion of ice is 334 kJ/kg. In the following, Tf is the final temperature and m is the mass of ice left at the end.
What are Tf and m?
A) Tf = -2.8 °C
B) Tf = 0.0 °C
C) Tf = 23 °C
D) m = 0 g
E) m = 25 g
F) m = 175 g
G) m = 200 g
H) Don't know`, ["B","E"]],
  ["num", "multiple", `Air in a bicycle pump has an initial pressure of 1.00 atm and a temperature of 20 °C. The air is compressed quickly, so no heat is exchanged with the surroundings, until its volume is one third of the original volume. Treat the air as an ideal gas with γ = 1.40. In the following, p is the final pressure and T is the final temperature.
What are p and T?
A) p = 3.0 atm
B) p = 4.7 atm
C) p = 6.0 atm
D) p = 9.0 atm
E) T = 20 °C
F) T = 60 °C
G) T = 182 °C
H) T = 455 °C`, ["B","G"]],
  ["stat", "multiple", `An inventor claims that an engine operating between reservoirs at 500 K and 300 K takes 800 J of heat from the hot reservoir in each cycle, delivers 400 J of work and rejects 400 J to the cold reservoir.
Which statements are correct?
A) The efficiency of the claimed engine is 0.50
B) The maximum possible efficiency of an engine between these reservoirs is 0.60
C) The claim violates the first law of thermodynamics
D) The claim violates the second law of thermodynamics
E) The entropy change of the reservoirs per cycle would be -0.27 J/K
F) The maximum work that can be obtained from 800 J of heat is 320 J
G) The device works as a refrigerator
H) Don't know`, ["A","D","E","F"]],
  ["num", "single", `A double-glazed window of area 1.5 m² consists of two glass panes, each 6.0 mm thick with thermal conductivity 0.80 W/(m·K), separated by a 5.0 mm layer of air with thermal conductivity 0.026 W/(m·K). The temperature is 21 °C inside and -4 °C outside. Neglect convection and radiation and the thermal resistance of the air next to the outer surfaces.
What is the rate of heat loss through the window?
A) P = 45 W
B) P = 90 W
C) P = 181 W
D) P = 195 W
E) P = 362 W
F) P = 5.0 kW
G) P = 10 kW`, ["C"]],
  ["num", "single", `The moon Io orbits Jupiter in an almost circular orbit with orbital radius 4.22 × 10⁸ m and orbital period 1.77 days. The gravitational constant is G = 6.674 × 10⁻¹¹ N m²/kg².
What is the mass of Jupiter?
A) M = 1.9 × 10¹⁸ kg
B) M = 4.8 × 10²⁶ kg
C) M = 9.5 × 10²⁶ kg
D) M = 1.9 × 10²⁷ kg
E) M = 3.8 × 10²⁷ kg
F) M = 7.6 × 10²⁷ kg
G) Don't know`, ["D"]],
  ["num", "multiple", `An alpha particle (mass 6.64 × 10⁻²⁷ kg, charge +2e) with kinetic energy 5.0 MeV moves perpendicular to a uniform magnetic field of 0.50 T. In the following, r is the radius of its circular path and T is the time for one revolution. e = 1.602 × 10⁻¹⁹ C.
What are r and T?
A) r = 0.32 m
B) r = 0.64 m
C) r = 1.3 m
D) T = 41 ns
E) T = 0.26 μs
F) T = 0.52 μs`, ["B","E"]],
  ["num", "single", `A metal rod of length 0.40 m slides with constant speed 3.0 m/s along two horizontal conducting rails connected at one end by a 2.0 Ω resistor. A uniform magnetic field of 0.25 T is perpendicular to the plane of the rails. The rod and rails have negligible resistance and there is no friction.
What power must be supplied to pull the rod?
A) P = 4.5 mW
B) P = 15 mW
C) P = 23 mW
D) P = 45 mW
E) P = 90 mW
F) P = 0.15 W
G) P = 0.30 W`, ["D"]],
  ["num", "multiple", `A ball rolls off the edge of a horizontal table 1.20 m above the floor with a speed of 2.50 m/s. In the following, x is the horizontal distance from the edge of the table to the point where the ball hits the floor, and v is the speed of the ball just before it hits the floor. g = 9.82 m/s².
What are x and v?
A) x = 0.62 m
B) x = 1.2 m
C) x = 2.5 m
D) v = 2.5 m/s
E) v = 4.9 m/s
F) v = 5.5 m/s
G) v = 7.4 m/s
H) Don't know`, ["B","F"]],
  ["num", "single", `A rectangular block of wood with density 650 kg/m³ has dimensions 0.20 m × 0.20 m × 0.10 m and floats in water (density 1000 kg/m³) with its large face horizontal. A mass is placed on top of the block.
What is the largest mass that can be placed on the block without it sinking below the surface?
A) m = 0.35 kg
B) m = 0.65 kg
C) m = 1.4 kg
D) m = 2.6 kg
E) m = 2.8 kg
F) m = 4.0 kg
G) Don't know`, ["C"]],
];
/* round 11, real exam wording again (several answers shown only by the wording or by two option groups), 6-12 options with "Don't know"; blind 12 of 25 right, 1 wrong */
const U53 = [
  ["num", "multiple", `A battery with emf 12.0 V and internal resistance 0.50 Ω is connected to two resistors, 4.0 Ω and 6.0 Ω, which are connected in parallel with each other. In the following, I is the current through the battery and P is the power dissipated in the 6.0 Ω resistor.
What are the current and the power?
A) I = 2.00 A
B) I = 3.00 A
C) I = 4.14 A
D) I = 5.00 A
E) P = 8.21 W
F) P = 16.4 W
G) P = 24.0 W
H) P = 36.0 W
I) Don't know`, ["C","F"]],
  ["num", "single", `What is the root-mean-square speed of nitrogen molecules (molar mass 28.0 g/mol) in air at 27 °C? Use R = 8.314 J/(mol·K).
A) 155 m/s
B) 298 m/s
C) 422 m/s
D) 517 m/s
E) 731 m/s
F) 2.67 × 10⁵ m/s
G) Don't know`, ["D"]],
  ["num", "multiple", `A block of mass 3.0 kg lies on a horizontal table. The coefficient of kinetic friction between block and table is 0.20. A light string runs from the block over a frictionless pulley at the edge of the table to a hanging block of mass 2.0 kg. The system is released from rest. In the following, a is the acceleration of the blocks and T is the tension in the string.
What are a and T?
A) a = 1.96 m/s²
B) a = 2.75 m/s²
C) a = 3.93 m/s²
D) a = 4.91 m/s²
E) T = 5.89 N
F) T = 11.8 N
G) T = 14.1 N
H) T = 19.6 N`, ["B","G"]],
  ["num", "single", `1.5 mol of a monatomic ideal gas is heated at constant pressure from 300 K to 400 K. Use R = 8.314 J/(mol·K).
How much heat is added to the gas?
A) 1.25 kJ
B) 1.87 kJ
C) 3.12 kJ
D) 4.36 kJ
E) 6.24 kJ
F) Don't know`, ["C"]],
  ["num", "single", `A cart of mass 0.80 kg moves at 3.0 m/s towards a second cart of mass 1.2 kg which is at rest on a horizontal track. The collision is perfectly elastic and takes place along a straight line. The positive direction is the initial direction of motion of the first cart.
What is the velocity of the first cart after the collision?
A) -2.40 m/s
B) -1.20 m/s
C) -0.60 m/s
D) 0.60 m/s
E) 1.20 m/s
F) 2.40 m/s
G) Don't know`, ["C"]],
  ["stat", "multiple", `A heat engine takes 800 J of heat from a reservoir at 500 K and rejects 500 J of heat to a reservoir at 300 K in each cycle.
Which of the following statements are correct?
A) The engine violates the first law of thermodynamics.
B) The engine violates the second law of thermodynamics.
C) The efficiency of the engine is 37.5 %.
D) The efficiency of the engine is 62.5 %.
E) The total entropy of the two reservoirs increases in each cycle.
F) The entropy of the hot reservoir increases in each cycle.
G) The engine does 300 J of work in each cycle.
H) The efficiency of the engine is greater than the Carnot efficiency for these temperatures.
I) Don't know`, ["C","E","G"]],
  ["num", "single", `A straight metal rod of length 0.40 m slides with constant speed 3.0 m/s along two horizontal conducting rails that are connected at one end by a resistor of 0.50 Ω. The rails are in a uniform vertical magnetic field of 0.25 T. The resistance of the rod and rails can be neglected, and friction is absent.
What force must be applied to the rod to keep it moving at constant speed?
A) 0.015 N
B) 0.030 N
C) 0.060 N
D) 0.15 N
E) 0.24 N
F) 0.60 N`, ["C"]],
  ["num", "multiple", `A ball is thrown from level ground with speed 20.0 m/s at an angle of 30.0° above the horizontal. Air resistance is neglected. In the following, R is the horizontal range and H is the maximum height above the ground.
What are R and H?
A) R = 17.6 m
B) R = 35.3 m
C) R = 40.7 m
D) R = 70.5 m
E) H = 2.55 m
F) H = 5.09 m
G) H = 15.3 m
H) H = 20.4 m`, ["B","F"]],
  ["num", "single", `A piece of ice of mass 0.150 kg and temperature −10 °C is dropped into 0.50 kg of water at 40 °C in a well-insulated container. The specific heat capacity of ice is 2100 J/(kg·K), of water 4190 J/(kg·K), and the latent heat of fusion of ice is 334 kJ/kg.
What is the final temperature?
A) 0.0 °C
B) 5.6 °C
C) 11.2 °C
D) 12.4 °C
E) 15.0 °C
F) 26.5 °C
G) Don't know`, ["C"]],
  ["num", "single", `A uniform solid sphere rolls without slipping down a plane inclined at 25° to the horizontal.
What is the acceleration of the centre of the sphere?
A) 2.08 m/s²
B) 2.49 m/s²
C) 2.77 m/s²
D) 2.96 m/s²
E) 4.15 m/s²
F) 9.82 m/s²`, ["D"]],
  ["num", "single", `A planet has a mass of 2.0 times the mass of the Earth and a radius of 1.25 times the radius of the Earth. For the Earth, G = 6.674×10⁻¹¹ N·m²/kg², M = 5.97×10²⁴ kg and R = 6.37×10⁶ m.
What is the escape speed from the surface of the planet?
A) 6.99 km/s
B) 8.84 km/s
C) 11.2 km/s
D) 14.1 km/s
E) 17.9 km/s
F) 22.4 km/s
G) Don't know`, ["D"]],
  ["num", "single", `A point charge of +4.0 nC is at x = 0 and a point charge of −2.0 nC is at x = 0.30 m. Use 1/(4πε₀) = 8.99×10⁹ N·m²/C² and take V = 0 at infinity.
What is the electric potential at x = 0.10 m?
A) 90 V
B) 135 V
C) 270 V
D) 360 V
E) 450 V
F) 540 V`, ["C"]],
  ["num", "single", `A 6.0 μF capacitor is charged to 12 V and then disconnected from the battery. It is then connected in parallel with an uncharged 3.0 μF capacitor.
How much electrical energy is lost in the process?
A) 36 μJ
B) 72 μJ
C) 144 μJ
D) 288 μJ
E) 432 μJ
F) 576 μJ`, ["C"]],
  ["sym", "multiple", `A block of mass m on a horizontal frictionless surface is attached to a spring with spring constant k and oscillates with amplitude A. In the following, v_max is the maximum speed of the block and T is the period of the oscillation.
Which of the following expressions are correct?
A) v_max = A√(m/k)
B) v_max = A√(k/m)
C) v_max = √(kA/m)
D) v_max = 2πA/T
E) v_max = AT/(2π)
F) T = 2π√(k/m)
G) T = 2π√(m/k)
H) T = 2π√(mk)
I) Don't know`, ["B","D","G"]],
  ["num", "single", `Water (density 1000 kg/m³) flows steadily in a horizontal pipe. In the wide part the radius is 3.0 cm and the speed is 1.2 m/s. The pipe narrows to a radius of 1.5 cm.
What is the pressure difference between the wide and the narrow part?
A) 1.15 kPa
B) 5.40 kPa
C) 10.8 kPa
D) 11.5 kPa
E) 21.6 kPa
F) 23.0 kPa`, ["C"]],
  ["num", "single", `A straight wire of length 0.40 m carries a current of 5.0 A. It is placed in a uniform magnetic field of 0.30 T that makes an angle of 30° with the wire.
What is the magnitude of the magnetic force on the wire?
A) 0.075 N
B) 0.15 N
C) 0.30 N
D) 0.52 N
E) 0.60 N
F) 1.2 N
G) Don't know`, ["C"]],
  ["stat", "multiple", `The north pole of a bar magnet is pushed towards a closed circular conducting ring, along the axis of the ring.
Which of the following statements are correct?
A) The induced current makes the side of the ring facing the magnet behave as a north pole.
B) The induced current makes the side of the ring facing the magnet behave as a south pole.
C) The magnetic flux through the ring decreases.
D) No emf is induced as long as the magnet moves at constant speed.
E) The induced emf is larger if the magnet is moved faster.
F) Thermal energy is dissipated in the ring.
G) The induced current does not depend on the resistance of the ring.
H) The magnet experiences a force that opposes its motion.`, ["A","E","F","H"]],
  ["stat", "single", `Two identical rigid containers have the same volume and the same temperature. One contains 2.0 mol of helium and the other 2.0 mol of argon, both behaving as ideal gases.
Which of the following statements is correct?
A) The pressure of the helium is greater than the pressure of the argon.
B) The pressure of the helium is equal to the pressure of the argon.
C) The average kinetic energy per atom is greater for helium.
D) The rms speed is the same for the two gases.
E) The rms speed is greater for argon.
F) The two gases have the same mass density.
G) The argon has the greater internal energy.
H) The helium has the greater internal energy.`, ["B"]],
  ["num", "single", `A car of mass 1200 kg accelerates from rest to 25 m/s in 8.0 s along a level road with constant acceleration. Resistive forces can be neglected.
What is the power delivered to the car by the engine at the moment when the speed is 25 m/s?
A) 3.75 kW
B) 23.4 kW
C) 46.9 kW
D) 93.8 kW
E) 188 kW
F) 375 kW
G) Don't know`, ["D"]],
  ["num", "single", `A block of mass 2.0 kg is given an initial speed of 6.0 m/s up a rough plane inclined at 30° to the horizontal. The coefficient of kinetic friction is 0.20.
How far up the plane does the block slide before it stops?
A) 1.90 m
B) 2.72 m
C) 3.05 m
D) 3.67 m
E) 5.44 m
F) 7.33 m
G) Don't know`, ["B"]],
  ["num", "single", `The side lengths of a rectangular plate are measured as a = (12.0 ± 0.2) cm and b = (8.0 ± 0.3) cm, with independent uncertainties.
What is the area of the plate?
A) 20 ± 4 cm²
B) 48 ± 2 cm²
C) 96 ± 0.5 cm²
D) 96 ± 4 cm²
E) 96 ± 4 cm
F) 96 ± 5 cm²
G) 96 ± 10 cm²`, ["D"]],
  ["sym", "multiple", `A model contains the mass m, the spring constant k, the speed v, the length L and the gravitational acceleration g.
Which of the following expressions have the dimension of time?
A) √(m/k)
B) √(k/m)
C) L/v
D) v²/g
E) √(L/g)
F) g/L
G) v/g
H) L/g
I) Don't know`, ["A","C","E","G"]],
  ["sym", "single", `A car starts from rest and accelerates with constant acceleration a for a time T. It then brakes with constant deceleration until it stops, which takes a time 2T.
What is the total distance travelled?
A) s = aT²/2
B) s = aT²
C) s = 3aT²/2
D) s = 2aT²
E) s = 5aT²/2
F) s = 3aT²
G) s = 9aT²/2`, ["C"]],
  ["sym", "single", `A uniform disc of mass M and radius R rotates freely about its axis with angular velocity ω₀. A small lump of clay of mass m falls onto the disc and sticks to its rim.
What is the angular velocity of the disc afterwards?
A) ω = ω₀ M/(M + m)
B) ω = ω₀ M/(M + 2m)
C) ω = ω₀ (M + 2m)/M
D) ω = ω₀ 2M/(2M + m)
E) ω = ω₀ (M + m)/M
F) ω = ω₀
G) Don't know`, ["B"]],
  ["sym", "single", `A block of mass m slides from rest down a frictionless slope from a height h and continues onto a horizontal surface with coefficient of kinetic friction μ.
How far along the horizontal surface does the block slide before it stops?
A) d = μh
B) d = h/(2μ)
C) d = h/μ
D) d = 2h/μ
E) d = h/μ²
F) d = √(2h/μ)`, ["C"]],
];
/* round 11 hold-out, a whole-exam mix (the 15 text questions here; its 10 figure questions are in figure_text.json); blind 14 of 25 right, 1 wrong */
const V54 = [
  ["num", "single", `A student calculates the kinetic energy of a cart from K = ½mv². The mass is m = (2.0 ± 0.2) kg and the speed is v = (3.0 ± 0.15) m/s. The uncertainties are independent.
What is the relative uncertainty of K?
A) 5.0 %
B) 10 %
C) 11 %
D) 14 %
E) 15 %
F) 20 %
G) Don't know`, ["D"]],
  ["num", "single", `A freight train travels at 72 km/h on a straight horizontal track. The driver applies the brakes and the train decelerates uniformly at 0.80 m/s² until it stops.
What is the braking distance?
A) 62 m
B) 125 m
C) 250 m
D) 500 m
E) 1.0 km
F) 3.2 km
G) Don't know`, ["C"]],
  ["num", "single", `A crate of mass 12.0 kg is pushed up a ramp that makes an angle of 25° with the horizontal. The push is directed parallel to the ramp and the crate moves at constant speed. The coefficient of kinetic friction between crate and ramp is 0.30.
What is the magnitude of the push?
A) 17.8 N
B) 35.4 N
C) 49.8 N
D) 81.8 N
E) 118 N
F) 122 N`, ["D"]],
  ["num", "single", `A moon orbits a distant planet in a circular orbit of radius 4.2 × 10⁸ m with a period of 4.0 days. Use G = 6.674 × 10⁻¹¹ N m²/kg².
What is the mass of the planet?
A) 9.3 × 10²⁴ kg
B) 5.8 × 10²⁵ kg
C) 1.8 × 10²⁶ kg
D) 3.7 × 10²⁶ kg
E) 7.3 × 10²⁶ kg
F) 1.5 × 10²⁷ kg`, ["D"]],
  ["num", "single", `A car of mass 1200 kg accelerates uniformly from 36 km/h to 72 km/h in 8.0 s on a horizontal road.
What is the average power delivered to the car by the net force?
A) 7.5 kW
B) 11.3 kW
C) 22.5 kW
D) 30 kW
E) 45 kW
F) 292 kW
G) Don't know`, ["C"]],
  ["num", "multiple", `On a horizontal air track a cart of mass 0.50 kg moving at 2.0 m/s collides with a stationary cart of mass 1.5 kg. The two carts stick together. In the following, v is the speed of the carts after the collision, and f is the fraction of the initial kinetic energy that is lost in the collision.
What are v and f?
A) v = 0.25 m/s
B) v = 0.50 m/s
C) v = 0.67 m/s
D) v = 1.0 m/s
E) f = 25 %
F) f = 33 %
G) f = 50 %
H) f = 75 %`, ["B","H"]],
  ["stat", "multiple", `A diver leaves the platform with her body stretched out, with moment of inertia 18 kg m² about a horizontal axis through her centre of mass, and rotates with angular speed 2.0 rad/s. She then pulls into a tuck, which reduces the moment of inertia to 6.0 kg m². Air resistance is neglected.
Which of the following statements are correct?
A) The angular speed in the tuck is 6.0 rad/s.
B) The angular speed in the tuck is 0.67 rad/s.
C) The angular momentum is conserved during the tuck.
D) The angular momentum increases by a factor 3 during the tuck.
E) The kinetic energy increases by 72 J.
F) The kinetic energy is conserved during the tuck.
G) The kinetic energy increases by 36 J.
H) Don't know`, ["A","C","E"]],
  ["num", "single", `A block of mass 0.25 kg hangs at rest from a vertical spring and stretches it by 4.0 cm. The block is then pulled down a little and released.
What is the period of the oscillation?
A) 0.064 s
B) 0.20 s
C) 0.40 s
D) 0.80 s
E) 4.0 s
F) Don't know`, ["C"]],
  ["num", "multiple", `Water (density 1000 kg/m³) flows through a horizontal pipe of diameter 6.0 cm with speed 1.5 m/s into a section where the diameter narrows to 3.0 cm. In the following, v₂ is the water speed in the narrow section and Δp is the pressure in the wide section minus the pressure in the narrow section.
What are v₂ and Δp?
A) v₂ = 3.0 m/s
B) v₂ = 6.0 m/s
C) v₂ = 12 m/s
D) Δp = 3.4 kPa
E) Δp = 16.9 kPa
F) Δp = 18.0 kPa
G) Δp = 71 kPa
H) Don't know`, ["B","E"]],
  ["num", "single", `A bicycle tyre is filled to a gauge pressure of 2.00 bar at 10.0 °C. The atmospheric pressure is 1.00 bar. After a ride in the sun the air in the tyre has a temperature of 50.0 °C. Assume that the volume of the tyre is constant.
What is the gauge pressure now?
A) 2.00 bar
B) 2.28 bar
C) 2.42 bar
D) 3.42 bar
E) 10.0 bar
F) 15.0 bar`, ["C"]],
  ["num", "single", `In a thermos, 0.300 kg of water at 40.0 °C is mixed with 0.0500 kg of ice at −10.0 °C. The specific heat of water is 4186 J/(kg K), of ice 2100 J/(kg K), and the latent heat of fusion of ice is 3.34 × 10⁵ J/kg. The thermos does not exchange heat with its surroundings.
What is the final temperature?
A) 0.0 °C
B) 22.2 °C
C) 25.9 °C
D) 33.6 °C
E) 40.0 °C
F) Don't know`, ["B"]],
  ["num", "single", `A heat pump keeps a house at 21 °C when the outside temperature is −3.0 °C. The heat pump delivers 9.0 kW of heat to the house. Its coefficient of performance is 60 % of the Carnot value.
What is the electrical power the heat pump uses?
A) 0.73 kW
B) 1.22 kW
C) 1.33 kW
D) 5.4 kW
E) 17.1 kW
F) Don't know`, ["B"]],
  ["num", "single", `A battery with emf 12.0 V and internal resistance 0.50 Ω is connected to an external resistor of 5.5 Ω.
What power is dissipated in the external resistor?
A) 2.0 W
B) 11.0 W
C) 22.0 W
D) 24.0 W
E) 26.2 W
F) Don't know`, ["C"]],
  ["num", "single", `An alpha particle (mass 6.64 × 10⁻²⁷ kg, charge +2e, where e = 1.602 × 10⁻¹⁹ C) moves with a speed of 1.5 × 10⁵ m/s perpendicular to a uniform magnetic field of 0.40 T.
What is the radius of its circular path?
A) 3.9 mm
B) 7.8 mm
C) 15.5 mm
D) 31 mm
E) 7.8 cm
F) Don't know`, ["B"]],
  ["num", "multiple", `A straight metal rod of length 0.40 m slides with constant speed 3.0 m/s along two horizontal conducting rails that are connected at one end by a resistor. The rod stays perpendicular to the rails. The whole set-up is in a uniform vertical magnetic field of 0.25 T, and the total resistance of the circuit is 0.50 Ω. In the following, I is the current in the circuit and F is the external force needed to keep the rod moving at constant speed.
What are I and F?
A) I = 0.15 A
B) I = 0.30 A
C) I = 0.60 A
D) I = 1.2 A
E) F = 0.030 N
F) F = 0.060 N
G) F = 0.12 N
H) F = 0.24 N`, ["C","F"]],
];
/* round 12, text only in real exam wording, style hard (several answers shown only by the wording or two option groups); blind 6 of 25 right, 4 wrong */
const W55 = [
  ["num", "single", `A heat engine takes 800 J of heat from a reservoir at 500 K in each cycle, does 220 J of work and rejects the rest of the heat to a reservoir at 300 K. What is the total change of entropy of the two reservoirs in one cycle?
A) ΔS = -0.33 J/K
B) ΔS = 0.33 J/K
C) ΔS = 0.73 J/K
D) ΔS = 1.16 J/K
E) ΔS = 1.60 J/K
F) ΔS = 1.93 J/K
G) ΔS = 3.53 J/K`, ["B"]],
  ["stat", "multiple", `A refrigerator keeps its interior at 4 °C in a kitchen at 24 °C. It removes heat from the interior at the rate of 300 W while its compressor uses 180 W of electrical power.
Which statements are correct?
A) The coefficient of performance is 1.7.
B) The coefficient of performance is 0.60.
C) Heat is released into the kitchen at the rate of 480 W.
D) Heat is released into the kitchen at the rate of 300 W.
E) A Carnot refrigerator working between the same temperatures would need less than 25 W to remove heat at the same rate.
F) The coefficient of performance is larger than that of a Carnot refrigerator between the same temperatures.
G) The refrigerator reaches about 24 % of the Carnot coefficient of performance.
H) Don't know`, ["A","C","E"]],
  ["num", "single", `A heat pump for floor heating takes heat from the ground at 5 °C and delivers heat to water at 35 °C. It uses 2.4 kW of electrical power and reaches 55 % of the Carnot coefficient of performance for heating. How much heat does it deliver to the water in one hour?
A) Qh = 8.64 MJ
B) Qh = 13.6 MJ
C) Qh = 24.4 MJ
D) Qh = 44.1 MJ
E) Qh = 48.8 MJ
F) Qh = 88.7 MJ
G) Don't know`, ["E"]],
  ["num", "single", `0.500 kg of water at 80 °C is poured into 1.50 kg of water at 20 °C in a well-insulated container. The specific heat of water is 4186 J/(kg·K) and no heat is exchanged with the surroundings. What is the total change of entropy of the water?
A) ΔS = -28.0 J/K
B) ΔS = 0 J/K
C) ΔS = 28.0 J/K
D) ΔS = 54.6 J/K
E) ΔS = 313 J/K
F) ΔS = 599 J/K`, ["C"]],
  ["num", "single", `A ball is kicked from level ground with speed 20 m/s at an angle of 40° above the horizontal towards a vertical wall 25 m away. Air resistance is neglected and g = 9.82 m/s². At what height above the ground does the ball hit the wall?
A) h = 3.17 m
B) h = 5.16 m
C) h = 7.90 m
D) h = 11.2 m
E) h = 13.1 m
F) h = 21.0 m
G) Don't know`, ["C"]],
  ["num", "multiple", `A boat can travel at 3.0 m/s relative to the water. It crosses a river that is 120 m wide with a current of 1.2 m/s, and the helmsman steers so that the boat moves along a straight line perpendicular to the banks.
What is the heading angle of the boat relative to the line perpendicular to the banks, and how long does the crossing take?
A) θ = 21.8°
B) θ = 23.6°
C) θ = 66.4°
D) t = 37.1 s
E) t = 40.0 s
F) t = 43.6 s
G) t = 66.7 s
H) Don't know`, ["B","F"]],
  ["num", "single", `A car of mass 1200 kg drives up a straight road at the constant speed 20 m/s. The road rises 6.0 m for every 100 m travelled along the road (sin θ = 0.060). Air drag and rolling resistance together amount to a constant force of 600 N. The drivetrain delivers 85 % of the engine power to the wheels and g = 9.82 m/s². What power must the engine produce?
A) P = 12.0 kW
B) P = 14.1 kW
C) P = 22.2 kW
D) P = 26.1 kW
E) P = 30.8 kW
F) P = 52.3 kW`, ["E"]],
  ["num", "multiple", `A straight conducting rod of length 0.40 m slides at the constant speed 3.0 m/s along two horizontal parallel rails, perpendicular to them. The rails are connected through a 2.0 Ω resistor; the rod and rails have negligible resistance and there is no friction. A uniform vertical magnetic field of 0.50 T acts on the set-up.
What is the current in the circuit, and what is the force needed to keep the rod moving at constant speed?
A) I = 0.15 A
B) I = 0.30 A
C) I = 0.60 A
D) I = 1.2 A
E) F = 0.030 N
F) F = 0.060 N
G) F = 0.12 N
H) F = 0.18 N
I) Don't know`, ["B","F"]],
  ["num", "single", `A rigid container holds 2.0 mol of nitrogen (N₂) and 3.0 mol of helium (He), both ideal gases. The rotational but not the vibrational motion of the N₂ molecules is excited. The mixture is heated at constant volume from 400 K to 450 K. R = 8.314 J/(mol·K). How much heat is needed?
A) Q = 3.12 kJ
B) Q = 3.95 kJ
C) Q = 4.78 kJ
D) Q = 5.20 kJ
E) Q = 6.03 kJ
F) Q = 31.6 kJ
G) Don't know`, ["B"]],
  ["num", "single", `A solid uniform sphere rolls without slipping along a horizontal floor at 4.0 m/s and then rolls up a 30° incline without slipping. Take g = 9.82 m/s². How far along the incline does the centre of the sphere move before the sphere stops momentarily?
A) s = 1.14 m
B) s = 1.63 m
C) s = 2.28 m
D) s = 2.44 m
E) s = 2.72 m
F) s = 3.26 m
G) Don't know`, ["C"]],
  ["num", "multiple", `A small ball of mass 0.50 kg hangs from a string of length 0.80 m and moves in a horizontal circle, with the string making the constant angle 30° with the vertical. Take g = 9.82 m/s².
What is the tension in the string and the speed of the ball?
A) T = 4.25 N
B) T = 4.91 N
C) T = 5.67 N
D) T = 9.82 N
E) v = 1.51 m/s
F) v = 1.98 m/s
G) v = 2.13 m/s
H) v = 2.61 m/s
I) Don't know`, ["C","E"]],
  ["num", "multiple", `A steel sphere of radius 5.0 cm (density 7800 kg/m³) hangs from a spring scale and is completely submerged in oil of density 850 kg/m³. Take g = 9.82 m/s².
What does the scale read when the sphere is at rest, and what is the initial acceleration of the sphere if the string is cut? Drag is neglected.
A) 4.37 N
B) 35.7 N
C) 40.1 N
D) 44.5 N
E) 1.07 m/s²
F) 8.75 m/s²
G) 9.82 m/s²
H) 10.9 m/s²
I) Don't know`, ["B","F"]],
  ["num", "single", `0.200 kg of ice at -10 °C is dropped into 0.500 kg of water at 30 °C in an insulated cup. Specific heat of ice 2100 J/(kg·K), of water 4186 J/(kg·K), latent heat of fusion 334 kJ/kg. How much ice is left when the system has reached equilibrium?
A) m = 0 g
B) m = 12.0 g
C) m = 24.6 g
D) m = 175 g
E) m = 188 g
F) m = 200 g
G) Don't know`, ["C"]],
  ["num", "single", `A solid sphere of radius 0.10 m, made of steel (mass 5.0 kg, specific heat 480 J/(kg·K)), has emissivity 0.80 and the surface temperature 600 K. It is placed in a large room with the wall temperature 300 K. Stefan-Boltzmann constant σ = 5.67×10⁻⁸ W/(m²·K⁴). Heat conduction and convection are neglected. What is the initial rate of temperature decrease of the sphere, assuming uniform temperature?
A) 0.0272 K/s
B) 0.145 K/s
C) 0.289 K/s
D) 0.361 K/s
E) 0.578 K/s
F) 1.16 K/s
G) Don't know`, ["C"]],
  ["num", "single", `A 12.0 V battery with internal resistance 0.50 Ω and a 5.0 V battery with internal resistance 0.50 Ω are connected in a single loop with their positive terminals facing each other (so the batteries oppose each other), together with a 3.0 Ω resistor and a 1.0 Ω resistor in series. What is the voltage across the terminals of the 5.0 V battery?
A) V = 4.3 V
B) V = 5.0 V
C) V = 5.7 V
D) V = 7.0 V
E) V = 11.3 V
F) V = 12.7 V
G) Don't know`, ["C"]],
  ["num", "single", `A 4.7 μF capacitor, initially uncharged, is connected through a 15 kΩ resistor to a 9.0 V battery. How long does it take before the voltage across the capacitor reaches 6.0 V?
A) t = 28.6 ms
B) t = 70.5 ms
C) t = 77.5 ms
D) t = 116 ms
E) t = 155 ms
F) t = 353 ms
G) Don't know`, ["C"]],
  ["num", "multiple", `An electron (m = 9.11×10⁻³¹ kg, e = 1.60×10⁻¹⁹ C) is released from rest at the negative plate of a parallel-plate capacitor with plate separation 2.0 cm and potential difference 400 V. The field between the plates is uniform.
What is the speed of the electron when it hits the positive plate, and how long does the trip take?
A) v = 8.39×10⁶ m/s
B) v = 1.19×10⁷ m/s
C) v = 1.68×10⁷ m/s
D) t = 1.69 ns
E) t = 2.38 ns
F) t = 3.37 ns
G) Don't know`, ["B","F"]],
  ["num", "multiple", `A horizontal straight wire of length 0.60 m and mass 15 g lies in an east–west direction (in the horizontal plane) and carries a current. A uniform horizontal magnetic field of 0.25 T points towards the north. The tension in the leads holding the wire is zero when the magnetic force just balances gravity (g = 9.82 m/s²).
What are the size and direction of the current?
A) I = 0.491 A
B) I = 0.982 A
C) I = 1.96 A
D) towards the east
E) towards the west
F) towards the north
G) towards the south
H) Don't know`, ["B","D"]],
  ["num", "single", `A uniform metre stick of length 1.00 m is hung from a horizontal pivot through a small hole 0.20 m from one end and swings as a physical pendulum with small amplitude. Take g = 9.82 m/s². What is the period of oscillation?
A) T = 1.06 s
B) T = 1.10 s
C) T = 1.52 s
D) T = 1.64 s
E) T = 1.68 s
F) T = 2.01 s
G) Don't know`, ["C"]],
  ["num", "multiple", `A probe is at rest at a height h = R above the surface of the Moon, where R = 1.74×10⁶ m is the lunar radius. The mass of the Moon is 7.35×10²² kg and G = 6.674×10⁻¹¹ N·m²/kg². Which speeds apply at this height: the speed of a circular orbit and the minimum speed needed to escape the Moon's gravity?
A) v = 0.59 km/s
B) v = 0.84 km/s
C) v = 1.19 km/s
D) v = 1.68 km/s
E) v = 2.37 km/s
F) v = 3.36 km/s
G) Don't know`, ["C","D"]],
  ["sym", "single", `Two blocks with masses m and 3m are connected by a light string that passes over a pulley, which is a uniform solid disc of mass M and radius R, rotating without friction. The string does not slip on the pulley. The system is released from rest. What is the magnitude of the acceleration of the blocks?
A) a = g/2
B) a = 2mg/(4m + M)
C) a = 4mg/(8m + M)
D) a = 8mg/(16m + M)
E) a = 4mg/(4m + M)
F) a = 2mg/(8m + M)
G) Don't know`, ["C"]],
  ["sym", "single", `A block of mass m is released from rest at height h on a smooth ramp. At the bottom it enters a horizontal rough strip of length d with kinetic friction coefficient μ (μd < h), and then slides on a smooth horizontal surface into a spring of spring constant k. What is the maximum compression x of the spring?
A) x = √(2mgh/k)
B) x = √(2mg(h − μd)/k)
C) x = √(mg(h − μd)/k)
D) x = √(2mg(h + μd)/k)
E) x = √(2μmgd/k)
F) x = √(2mg(h − d)/k)
G) Don't know`, ["B"]],
  ["num", "single", `A monatomic ideal gas is taken through a cycle. Starting in state A with pressure p₀, volume V₀ and temperature T₀, it expands isobarically to volume 3V₀ (state B), is then cooled at constant volume to temperature T₀ (state C), and finally compressed isothermally back to state A. What is the efficiency of this cycle?
A) e = 9.01 %
B) e = 18.0 %
C) e = 20.0 %
D) e = 30.0 %
E) e = 40.0 %
F) e = 66.7 %
G) Don't know`, ["B"]],
  ["stat", "multiple", `A strong bar magnet is dropped so that it falls along the axis of a long vertical copper tube without touching it.
Which statements are correct?
A) The magnet falls with the acceleration g.
B) The magnet approaches a constant terminal speed.
C) The currents induced in the tube are directed so that they oppose the motion of the magnet.
D) The tube is heated.
E) The mechanical energy of the magnet is conserved.
F) At terminal speed the rate of heating of the tube equals mgv, where m is the mass and v the speed of the magnet.
G) No emf is induced in the tube since the net flux through the tube cross-section is zero.
H) The same effect would be seen if the tube were made of plastic.
I) Don't know`, ["B","C","D","F"]],
  ["stat", "multiple", `A fixed amount of a monatomic ideal gas is compressed quickly and adiabatically to half its volume.
Which statements are correct?
A) The temperature of the gas increases.
B) The heat transferred to the gas is positive.
C) The internal energy of the gas is unchanged.
D) The pressure at the final volume is higher than it would have been after a slow isothermal compression from the same initial state to the same volume.
E) The entropy of the gas decreases if the process is reversible.
F) The rms speed of the molecules increases.
G) The work done by the gas is positive.
H) Don't know`, ["A","D","F"]],
];
/* round 12, text only, style multi in real exam wording; blind 12 of 25 right, 2 wrong */
const X56 = [
  ["num", "single", `An electron is released from rest in a uniform electric field of magnitude 1.20 × 10³ N/C. Gravity can be neglected. Use e = 1.602 × 10⁻¹⁹ C and mₑ = 9.109 × 10⁻³¹ kg.
How long does it take the electron to reach a speed of 1.0 × 10⁶ m/s?
A) t = 2.37 ns
B) t = 4.74 ns
C) t = 9.48 ns
D) t = 4.74 μs
E) t = 8.70 μs
F) t = 17.4 μs
G) Don't know`, ["B"]],
  ["num", "multiple", `A battery with emf 9.0 V and internal resistance 0.50 Ω is connected to a load resistor of 4.0 Ω. In the following, V is the voltage across the terminals of the battery and P is the power dissipated in the internal resistance of the battery.
What are V and P?
A) V = 4.5 V
B) V = 7.0 V
C) V = 8.0 V
D) V = 9.0 V
E) P = 1.0 W
F) P = 2.0 W
G) P = 4.5 W
H) P = 16 W
I) Don't know`, ["C","F"]],
  ["num", "single", `A metal rod of length 0.40 m slides at a constant speed of 5.0 m/s along two horizontal conducting rails that are connected at one end. The total resistance of the circuit is 2.0 Ω. A uniform magnetic field of 0.30 T points vertically, perpendicular to the plane of the rails. Friction can be neglected.
What force is needed to keep the rod moving at constant speed?
A) F = 18 mN
B) F = 36 mN
C) F = 72 mN
D) F = 90 mN
E) F = 0.30 N
F) F = 0.60 N
G) F = 1.2 N
H) Don't know`, ["B"]],
  ["stat", "multiple", `A proton moves in a circle in a uniform magnetic field, with its velocity perpendicular to the field.
Which statements are correct?
A) The speed of the proton stays constant.
B) The kinetic energy of the proton increases steadily.
C) The period of the circular motion does not depend on the speed of the proton.
D) Doubling the speed of the proton doubles the radius of the path.
E) The magnetic force does positive work on the proton.
F) Doubling the magnetic field doubles the radius of the path.
G) The magnetic force on the proton is parallel to its velocity.
H) An electron with the same speed would move on a path of larger radius than the proton.`, ["A","C","D"]],
  ["num", "multiple", `A football is kicked from level ground with a speed of 20 m/s at an angle of 30° above the horizontal. Air resistance can be neglected, and g = 9.82 m/s². In the following, R is the horizontal distance from the kick to the point where the ball lands, and H is the maximum height of the ball above the ground.
What are R and H?
A) R = 17.6 m
B) R = 35.3 m
C) R = 40.7 m
D) R = 70.6 m
E) H = 5.09 m
F) H = 10.2 m
G) H = 15.3 m
H) H = 20.4 m
I) Don't know`, ["B","E"]],
  ["num", "single", `A swimmer can swim at 1.5 m/s relative to the water. She swims straight across a river, always pointing her body perpendicular to the banks. The water flows at 0.80 m/s relative to the banks.
What is the magnitude of her velocity relative to the banks?
A) v = 0.70 m/s
B) v = 0.80 m/s
C) v = 1.27 m/s
D) v = 1.50 m/s
E) v = 1.70 m/s
F) v = 2.30 m/s
G) Don't know`, ["E"]],
  ["stat", "multiple", `Two rigid containers of equal volume hold 2.0 mol of helium and 2.0 mol of nitrogen (N₂, treated as a rigid diatomic ideal gas), respectively. Both gases are at the same temperature of 300 K.
Which statements are correct?
A) The pressures in the two containers are equal.
B) The average translational kinetic energy per molecule is the same in both containers.
C) The rms speed of the molecules is the same in both containers.
D) The rms speed of the helium atoms is larger than that of the nitrogen molecules.
E) The internal energies of the two gases are equal.
F) The internal energy of the nitrogen is larger than that of the helium.
G) The nitrogen gas has the smaller mass.`, ["A","B","D","F"]],
  ["num", "multiple", `A block of mass 2.0 kg moving at 6.0 m/s along a frictionless track collides head-on with a block of mass 3.0 kg moving in the opposite direction at 2.0 m/s. The blocks stick together. In the following, v is the common velocity after the collision (positive in the direction of the first block's initial motion) and ΔK is the kinetic energy lost in the collision.
What are v and ΔK?
A) v = -1.2 m/s
B) v = 1.2 m/s
C) v = 2.4 m/s
D) v = 3.6 m/s
E) ΔK = 3.6 J
F) ΔK = 19.2 J
G) ΔK = 38.4 J
H) ΔK = 42 J
I) Don't know`, ["B","G"]],
  ["num", "single", `A block of mass 5.0 kg slides down a rough incline that makes an angle of 30° with the horizontal. The coefficient of kinetic friction between block and incline is 0.20. Use g = 9.82 m/s².
What is the acceleration of the block down the incline?
A) a = 1.60 m/s²
B) a = 2.95 m/s²
C) a = 3.21 m/s²
D) a = 4.91 m/s²
E) a = 6.61 m/s²
F) a = 7.52 m/s²
G) Don't know`, ["C"]],
  ["num", "single", `A pump lifts 30 kg of water per second through a height of 12 m and discharges it from a nozzle at a speed of 4.0 m/s. The water starts at rest. Use g = 9.82 m/s².
What is the minimum power the pump must deliver?
A) P = 0.24 kW
B) P = 1.89 kW
C) P = 3.54 kW
D) P = 3.78 kW
E) P = 4.02 kW
F) P = 7.55 kW
G) Don't know`, ["D"]],
  ["num", "single", `A planet has a radius of 3.4 × 10⁶ m. The free-fall acceleration at its surface is 3.7 m/s². The planet has no atmosphere.
What is the minimum speed needed to escape from the surface of the planet?
A) v = 1.3 km/s
B) v = 2.5 km/s
C) v = 3.5 km/s
D) v = 5.0 km/s
E) v = 7.1 km/s
F) v = 14 km/s
G) Don't know`, ["D"]],
  ["num", "single", `A block of ice of mass 0.20 kg at −20 °C is heated until it has turned into water at 20 °C. The specific heat of ice is 2.10 kJ/(kg·K), the specific heat of water is 4.186 kJ/(kg·K) and the latent heat of fusion is 334 kJ/kg. No heat is lost to the surroundings.
How much heat must be supplied?
A) Q = 25.1 kJ
B) Q = 66.8 kJ
C) Q = 75.2 kJ
D) Q = 83.5 kJ
E) Q = 91.9 kJ
F) Q = 184 kJ
G) Don't know`, ["E"]],
  ["num", "single", `A window pane has an area of 1.5 m² and a thickness of 5.0 mm. The thermal conductivity of the glass is 0.80 W/(m·K). The temperature is 20 °C on the inside surface and −5 °C on the outside surface.
How large is the rate of heat flow through the pane?
A) P = 60 W
B) P = 0.60 kW
C) P = 3.0 kW
D) P = 4.8 kW
E) P = 6.0 kW
F) P = 12 kW
G) Don't know`, ["E"]],
  ["num", "single", `A black-ish metal sphere of radius 0.10 m has a uniform surface temperature of 600 K and an emissivity of 0.80. It radiates into surroundings that are so cold that their radiation can be ignored. The Stefan–Boltzmann constant is σ = 5.67 × 10⁻⁸ W/(m²·K⁴).
How much power does the sphere radiate?
A) P = 185 W
B) P = 231 W
C) P = 739 W
D) P = 923 W
E) P = 1.48 kW
F) P = 2.95 kW
G) Don't know`, ["C"]],
  ["stat", "multiple", `A parallel-plate capacitor of capacitance 2.0 μF is charged to 50 V and then disconnected from the battery. A dielectric with relative permittivity 4.0 is then slid in so that it completely fills the gap between the plates.
Which statements are correct?
A) The charge on the plates stays at 100 μC.
B) The voltage across the capacitor drops to 12.5 V.
C) The stored energy increases to 10 mJ.
D) The stored energy decreases to 0.625 mJ.
E) The capacitance becomes 0.50 μF.
F) The voltage across the capacitor rises to 200 V.
G) The capacitance becomes 8.0 μF.`, ["A","B","D","G"]],
  ["num", "single", `A solid cylinder (moment of inertia I = ½MR²) rolls without slipping from rest down an incline that makes an angle of 30° with the horizontal. It rolls a distance of 2.0 m along the incline. Use g = 9.82 m/s².
What is the speed of the centre of the cylinder after rolling this distance?
A) v = 1.81 m/s
B) v = 3.13 m/s
C) v = 3.62 m/s
D) v = 4.43 m/s
E) v = 6.26 m/s
F) v = 13.1 m/s
G) Don't know`, ["C"]],
  ["num", "single", `A mass hanging on a vertical spring stretches the spring by 5.0 cm at equilibrium. The mass is then pulled a further 2.0 cm downwards and released. Use g = 9.82 m/s².
What is the period of the oscillation?
A) T = 0.0714 s
B) T = 0.224 s
C) T = 0.448 s
D) T = 0.896 s
E) T = 2.23 s
F) T = 14.0 s
G) Don't know`, ["C"]],
  ["num", "single", `The density of sea water is 1030 kg/m³. The atmospheric pressure at the surface is 1.013 × 10⁵ Pa and g = 9.82 m/s².
What is the absolute pressure at a depth of 25 m below the surface?
A) p = 101 kPa
B) p = 253 kPa
C) p = 354 kPa
D) p = 506 kPa
E) p = 2.53 MPa
F) p = 3.54 MPa
G) Don't know`, ["C"]],
  ["stat", "multiple", `A heat engine takes in 800 J of heat from a reservoir at 500 K in each cycle and rejects 560 J of heat to a reservoir at 300 K.
Which of the following are true?
A) The engine does 240 J of work per cycle.
B) The thermal efficiency of the engine is 30 %.
C) The thermal efficiency of the engine is 70 %.
D) The engine violates the second law because it rejects heat to the cold reservoir.
E) A Carnot engine working between the same two reservoirs would have an efficiency of 40 %.
F) The entropy of the universe decreases in each cycle.
G) The entropy of the universe increases by about 0.27 J/K in each cycle.
H) The work done per cycle is 1360 J.`, ["A","B","E","G"]],
  ["sym", "single", `A car starts from rest and accelerates with constant acceleration a for a time T. It then brakes with constant deceleration 2a until it stops.
What is the total distance travelled?
A) s = 1/4 aT²
B) s = 1/2 aT²
C) s = 2/3 aT²
D) s = 3/4 aT²
E) s = aT²
F) s = 3/2 aT²
G) s = 2aT²
H) Don't know`, ["D"]],
  ["sym", "single", `A small ball of mass m hangs from a string of length L and moves in a horizontal circle with constant speed v, with the string making a constant angle θ with the vertical. The acceleration due to gravity is g.
What is the speed v?
A) v = √(gL sinθ)
B) v = √(gL cosθ)
C) v = √(gL tanθ)
D) v = √(gL sinθ cosθ)
E) v = √(gL sinθ tanθ)
F) v = √(2gL sinθ tanθ)
G) v = √(gL/sinθ)
H) Don't know`, ["E"]],
  ["sym", "single", `Two point charges, +q and +4q, are fixed a distance d apart. The point P lies on the straight line between them, at a distance x from the charge +q.
For which value of x is the electric field zero at P?
A) x = d/5
B) x = d/4
C) x = d/3
D) x = d/2
E) x = 2d/3
F) x = 3d/4
G) x = 4d/5
H) Don't know`, ["C"]],
  ["sym", "single", `A ball of mass m is thrown vertically upwards with initial speed v₀. During the whole motion the air exerts a constant drag force of magnitude F on the ball. The acceleration due to gravity is g.
What is the maximum height h reached by the ball?
A) h = v₀²/(2g)
B) h = mv₀²/(2(mg − F))
C) h = mv₀²/(2(mg + F))
D) h = mv₀²/(mg + F)
E) h = v₀²/(2(g + F))
F) h = mv₀²/(4(mg + F))
G) Don't know`, ["C"]],
  ["sym", "single", `Two blocks with masses M and 2M rest on a frictionless horizontal surface with a compressed massless spring between them. When the spring is released, the blocks fly apart and the spring's stored energy E is converted completely into kinetic energy of the blocks.
What is the speed v of the block with mass M?
A) v = √(E/(3M))
B) v = √(2E/(3M))
C) v = √(E/M)
D) v = √(4E/(3M))
E) v = √(3E/(4M))
F) v = √(2E/M)
G) v = √(4E/M)
H) Don't know`, ["D"]],
  ["num", "multiple", `Two moles of a monatomic ideal gas are heated at constant pressure from 300 K to 450 K. Use R = 8.314 J/(mol·K). In the following, W is the work done by the gas and ΔU is the change in internal energy of the gas.
What are W and ΔU?
A) W = -2.49 kJ
B) W = 2.49 kJ
C) W = 3.74 kJ
D) W = 6.24 kJ
E) ΔU = 2.49 kJ
F) ΔU = 3.74 kJ
G) ΔU = 6.24 kJ
H) ΔU = 9.35 kJ`, ["B","F"]],
];
/* round 12, text only, two topics per question; blind 5 of 25 right, 8 wrong (mostly a tool answering one step of a two-step question) */
const Y57 = [
  ["num", "single", `A water balloon is released from rest at a window 120 m above the ground. A person standing on the ground next to the building hears the balloon burst. The speed of sound in air is 343 m/s, and g = 9.82 m/s². Air resistance on the balloon is ignored and the sound is heard the moment it reaches the person.
How long after the release does the person hear the burst?
A) t = 0.35 s
B) t = 3.50 s
C) t = 4.94 s
D) t = 5.29 s
E) t = 5.64 s
F) t = 12.2 s
G) Don't know`, ["D"]],
  ["num", "single", `A car of mass 450 kg is released from rest on a frictionless track and rolls down and then over the top of a circular hill of radius 25.0 m. The starting point is 9.00 m higher than the top of the hill. Use g = 9.82 m/s².
What is the magnitude of the normal force from the track on the car when it passes the top of the hill?
A) N = 0.62 kN
B) N = 1.24 kN
C) N = 2.83 kN
D) N = 3.18 kN
E) N = 4.42 kN
F) N = 7.60 kN
G) Don't know`, ["B"]],
  ["num", "single", `A heat engine operates between a hot reservoir at 520 K and a cold reservoir at 290 K. Its efficiency is 60 % of the Carnot efficiency. The engine delivers a useful power of 80.0 kW.
What is the rate at which heat is rejected to the cold reservoir?
A) Qc = 58.8 kW
B) Qc = 101 kW
C) Qc = 181 kW
D) Qc = 221 kW
E) Qc = 301 kW
F) Qc = 381 kW
G) Don't know`, ["D"]],
  ["num", "single", `A resistor of 15.0 Ω is connected to an ideal 6.00 V battery. The resistor is immersed in 0.200 kg of oil with specific heat capacity 2000 J/(kg·K). All the heat produced goes into the oil.
How long does it take to raise the temperature of the oil by 10.0 K?
A) t = 0.12 min
B) t = 13.9 min
C) t = 27.8 min
D) t = 55.6 min
E) t = 167 min
F) Don't know`, ["C"]],
  ["sym", "single", `A block of mass m slides from rest down a frictionless curved ramp from a height h and then collides with a block of mass 2m that rests on a horizontal floor. The two blocks stick together. After the collision they slide on a rough part of the floor with kinetic friction coefficient μ. In the following g is the acceleration of gravity.
How far do the blocks slide on the rough floor before they stop?
A) d = h/μ
B) d = h/(3μ)
C) d = h/(4μ)
D) d = h/(9μ)
E) d = 2h/(9μ)
F) d = 3h/μ
G) d = h/(2μ)
H) Don't know`, ["D"]],
  ["stat", "multiple", `A crate rests on the flat bed of a truck. The truck speeds up gently in a straight line, and the crate does not slide relative to the bed. The static and kinetic friction coefficients between the crate and the bed are μs and μk.
Which of the following statements are correct?
A) The friction force on the crate points in the direction of the truck's acceleration
B) The friction force on the crate points opposite to the truck's acceleration
C) The friction force on the crate is kinetic friction
D) The friction force on the crate is static friction
E) The magnitude of the friction force on the crate is μk·m·g
F) The magnitude of the friction force on the crate is at most μs·m·g
G) The crate exerts a friction force on the bed that points opposite to the truck's acceleration
H) The net force on the crate is zero`, ["A","D","F","G"]],
  ["num", "multiple", `A proton starts from rest in a uniform electric field of magnitude 1.20×10³ N/C and moves 5.00 cm along the field. The charge of the proton is 1.602×10⁻¹⁹ C and its mass is 1.673×10⁻²⁷ kg. Gravity is ignored.
In the following t is the time it takes to move the 5.00 cm and v is its speed after that distance.
What are the time and the final speed?
A) t = 0.47 μs
B) t = 0.66 μs
C) t = 0.93 μs
D) t = 1.32 μs
E) v = 0.76×10⁵ m/s
F) v = 1.07×10⁵ m/s
G) v = 1.52×10⁵ m/s
H) v = 2.14×10⁵ m/s
I) Don't know`, ["C","F"]],
  ["num", "single", `A helium balloon with a volume of 2.50 m³ is filled with helium at 1.00 atm (101 325 Pa) and 20.0 °C. The molar mass of helium is 4.00 g/mol, the density of the surrounding air is 1.20 kg/m³ and R = 8.314 J/(mol·K). The mass of the balloon envelope is ignored.
What is the largest payload mass the balloon can lift?
A) m = 0.42 kg
B) m = 2.17 kg
C) m = 2.58 kg
D) m = 3.00 kg
E) m = 3.42 kg
F) Don't know`, ["C"]],
  ["sym", "single", `A solid disc and a hoop have the same mass and the same radius. They are released from rest at the top of the same incline of height h and roll without slipping down to the bottom. In the following vdisc and vhoop are their speeds at the bottom.
What is the ratio vdisc/vhoop?
A) vdisc/vhoop = 1
B) vdisc/vhoop = √(3/2)
C) vdisc/vhoop = 2/√3
D) vdisc/vhoop = √3/2
E) vdisc/vhoop = 4/3
F) vdisc/vhoop = 3/2
G) vdisc/vhoop = 2/3
H) vdisc/vhoop = √2
I) Don't know`, ["C"]],
  ["num", "single", `An alpha particle (charge +2e, mass 6.64×10⁻²⁷ kg) is accelerated from rest through a potential difference of 2.00 kV. It then enters a region with a uniform magnetic field of 0.150 T, perpendicular to its velocity. Use e = 1.602×10⁻¹⁹ C.
What is the radius of its circular path?
A) r = 3.05 cm
B) r = 4.29 cm
C) r = 6.07 cm
D) r = 8.58 cm
E) r = 12.1 cm
F) r = 17.2 cm
G) Don't know`, ["C"]],
  ["num", "single", `A lead bullet of mass 8.0 g and temperature 25 °C hits a steel plate at 320 m/s and stops. Assume that all its kinetic energy goes into the bullet. For lead, c = 128 J/(kg·K), the melting point is 327 °C and the latent heat of fusion is 23 kJ/kg.
How much lead melts?
A) m = 0 g
B) m = 2.2 g
C) m = 3.3 g
D) m = 4.4 g
E) m = 8.0 g
F) Don't know`, ["D"]],
  ["stat", "multiple", `An insulated, rigid container is divided by a partition into two equal halves. One half contains an ideal gas and the other half is a vacuum. The partition is suddenly removed and the gas fills the whole container.
Which of the following statements are correct?
A) The heat exchanged with the surroundings is zero
B) The work done by the gas is zero
C) The internal energy of the gas does not change
D) The temperature of the gas decreases
E) The temperature of the gas does not change
F) The entropy of the gas increases
G) The entropy of the gas does not change
H) The process is reversible
I) The entropy of the universe does not change
J) Don't know`, ["A","B","C","E","F"]],
  ["sym", "single", `A metal rod of length L and negligible resistance slides with constant speed v along two parallel, horizontal rails a distance L apart. The rails are connected at one end by a resistor R. A uniform magnetic field B is perpendicular to the plane of the rails. Friction is ignored.
What is the magnitude of the external force needed to keep the rod moving at constant speed?
A) F = BLv/R
B) F = B²L²v/R
C) F = B²Lv/R
D) F = BL²v/R
E) F = B²L²vR
F) F = BLvR
G) F = B²L²/(vR)
H) F = 2B²L²v/R`, ["B"]],
  ["num", "single", `Two parallel square plates of area 0.020 m² are separated by 1.0 mm of vacuum and connected to a 300 V battery. Use ε₀ = 8.854×10⁻¹² F/m.
What is the magnitude of the attractive force between the plates?
A) F = 0.80 mN
B) F = 3.98 mN
C) F = 7.97 mN
D) F = 15.9 mN
E) F = 31.9 mN
F) F = 63.7 mN`, ["C"]],
  ["stat", "multiple", `A metal block hangs from a spring scale and is lowered completely into a tank of water, where it hangs at rest without touching the bottom. It is then lowered a little deeper, still hanging at rest.
Which of the following statements are correct when the block is lowered deeper?
A) The reading on the spring scale decreases
B) The reading on the spring scale does not change
C) The buoyant force on the block does not change
D) The buoyant force equals the weight of the water displaced by the block
E) The pressure on the bottom face of the block increases
F) The difference between the water force on the bottom face and on the top face does not change
G) The buoyant force on the block increases
H) The buoyant force equals the weight of the block
I) Don't know`, ["B","C","D","E","F"]],
  ["num", "single", `A block hangs at rest from a vertical spring and stretches it 8.00 cm. The block is then pulled a further 3.00 cm down and released from rest. Use g = 9.82 m/s². Friction and the mass of the spring are ignored.
What is the maximum speed of the block?
A) v = 0.017 m/s
B) v = 0.17 m/s
C) v = 0.33 m/s
D) v = 0.54 m/s
E) v = 0.77 m/s
F) v = 0.89 m/s
G) Don't know`, ["C"]],
  ["sym", "single", `A small block starts from rest at the top of a fixed, smooth, spherical dome of radius R and slides down along the surface. At some point it leaves the surface. In the following g is the acceleration of gravity.
What is the speed of the block just as it leaves the surface?
A) v = √(gR)
B) v = √(2gR/3)
C) v = √(gR/2)
D) v = √(2gR)
E) v = √(gR/3)
F) v = √(4gR/3)
G) v = √(3gR/2)
H) Don't know`, ["B"]],
  ["sym", "single", `n moles of a monatomic ideal gas start at temperature T0. The gas is first heated at constant volume until its temperature has doubled. It is then heated at constant pressure until its volume has doubled. R is the gas constant.
What is the total heat added to the gas?
A) Q = 3/2 nRT0
B) Q = 5/2 nRT0
C) Q = 4 nRT0
D) Q = 9/2 nRT0
E) Q = 11/2 nRT0
F) Q = 13/2 nRT0
G) Q = 15/2 nRT0`, ["F"]],
  ["num", "multiple", `A small plane has an airspeed of 200 km/h and its nose points due north. The wind blows steadily toward the east at 50 km/h.
In the following v is the speed of the plane relative to the ground and θ is the angle between its direction of motion over the ground and north, measured toward east.
What are v and θ?
A) v = 150 km/h
B) v = 194 km/h
C) v = 206 km/h
D) v = 250 km/h
E) θ = 11.3°
F) θ = 14.0°
G) θ = 26.6°
H) θ = 76.0°
I) Don't know`, ["C","F"]],
  ["num", "single", `A cooler box has walls of total area 0.80 m² and thickness 3.0 cm, made of foam with thermal conductivity 0.033 W/(m·K). The box contains ice at 0 °C and the outside temperature is 25.0 °C. The latent heat of fusion of ice is 334 kJ/kg. Assume that all heat enters through the walls and that the ice stays at 0 °C.
How much ice melts in 6.0 hours?
A) m = 0.0142 kg
B) m = 0.71 kg
C) m = 1.42 kg
D) m = 2.85 kg
E) m = 5.70 kg
F) Don't know`, ["C"]],
  ["num", "single", `A satellite moves in a circular orbit 600 km above the surface of the Earth. Use GM = 3.986×10¹⁴ m³/s² for the Earth and 6371 km for the radius of the Earth.
What is the orbital period of the satellite?
A) T = 2.4 min
B) T = 48.3 min
C) T = 84.4 min
D) T = 96.5 min
E) T = 193 min
F) T = 1440 min`, ["D"]],
  ["stat", "multiple", `A cart moves along a frictionless track and collides with an identical cart at rest. The carts stick together after the collision.
Which of the following statements are correct?
A) The total momentum of the two carts is conserved
B) The total kinetic energy of the two carts is conserved
C) The kinetic energy after the collision is half of the kinetic energy before
D) The speed after the collision is half of the speed of the first cart before
E) The speed after the collision is v0/√2
F) The impulses on the two carts have equal magnitude and opposite directions
G) The momentum of the first cart is the same before and after
H) Part of the mechanical energy is converted to other forms such as thermal energy
I) Don't know`, ["A","C","D","F","H"]],
  ["num", "single", `0.50 mol of a monatomic ideal gas is heated at constant pressure from 300 K to 450 K. Use R = 8.314 J/(mol·K).
What is the change in entropy of the gas?
A) ΔS = 2.53 J/K
B) ΔS = 3.46 J/K
C) ΔS = 4.21 J/K
D) ΔS = 5.20 J/K
E) ΔS = 8.43 J/K
F) ΔS = 10.4 J/K`, ["C"]],
  ["num", "multiple", `A box is pushed up a rough incline at 30.0° to the horizontal with an initial speed of 6.00 m/s, and the kinetic friction coefficient is 0.20. The box stops after some distance and then slides back down. Use g = 9.82 m/s².
In the following d is the distance the box travels up the incline and v is its speed when it is back at its starting point.
What are d and v?
A) d = 1.83 m
B) d = 2.72 m
C) d = 3.67 m
D) d = 7.34 m
E) v = 3.00 m/s
F) v = 4.18 m/s
G) v = 5.17 m/s
H) v = 6.00 m/s
I) Don't know`, ["B","F"]],
  ["num", "single", `A heater is rated 1000 W at 230 V. It is connected to a 115 V supply and used to heat 1.00 kg of water, with specific heat capacity 4186 J/(kg·K), by 20.0 K. The resistance of the heater is assumed constant and all the heat goes into the water.
How long does the heating take?
A) t = 0.70 min
B) t = 1.40 min
C) t = 2.79 min
D) t = 5.58 min
E) t = 11.2 min
F) t = 22.3 min`, ["D"]],
];
/* round 12 hold-out, text only, a whole-exam mix; blind 13 of 25 right, 4 wrong (unchanged by the fixes to the other three) */
const Z58 = [
  ["num", "single", `A proton starts from rest and is accelerated through a potential difference of 500 V. It then enters a region with a uniform magnetic field of 0.20 T perpendicular to its velocity. Use m = 1.673×10⁻²⁷ kg and e = 1.602×10⁻¹⁹ C for the proton.
What is the radius of the proton's circular path?
A) r = 0.81 cm
B) r = 1.14 cm
C) r = 1.62 cm
D) r = 2.29 cm
E) r = 3.23 cm
F) r = 16.2 cm
G) Don't know`, ["C"]],
  ["num", "multiple", `Two long straight parallel wires are 8.0 cm apart and carry currents of 15 A and 25 A in the same direction. Use μ₀ = 4π×10⁻⁷ T·m/A.
In the following, F/L is the magnitude of the force per unit length on one of the wires. What is F/L, and how do the wires interact?
A) F/L = 9.4×10⁻⁶ N/m
B) F/L = 4.7×10⁻⁴ N/m
C) F/L = 9.4×10⁻⁴ N/m
D) F/L = 1.9×10⁻³ N/m
E) The wires attract each other
F) The wires repel each other
G) Don't know`, ["C","E"]],
  ["num", "single", `A block of mass 0.50 kg hangs at rest from a light vertical spring and stretches it by 4.9 cm. The block is pulled a little further down and released. Use g = 9.82 m/s².
What is the period of the oscillation?
A) T = 0.071 s
B) T = 0.22 s
C) T = 0.31 s
D) T = 0.44 s
E) T = 0.63 s
F) T = 0.89 s
G) T = 1.4 s`, ["D"]],
  ["sym", "single", `A block of mass m is attached to a horizontal spring with spring constant k and oscillates without friction with amplitude A.
What is the speed of the block when its displacement from equilibrium is A/2?
A) v = ½A√(k/m)
B) v = A√(k/(2m))
C) v = A√(3k/(4m))
D) v = A√(3k/(2m))
E) v = A√(k/m)
F) v = 2A√(k/m)
G) Don't know`, ["C"]],
  ["num", "single", `A solid uniform sphere of mass 0.80 kg is released from rest and rolls without slipping down an incline, descending a vertical height of 1.2 m. Use g = 9.82 m/s².
What is the speed of the centre of the sphere at the bottom?
A) v = 3.43 m/s
B) v = 3.76 m/s
C) v = 4.10 m/s
D) v = 4.85 m/s
E) v = 6.86 m/s
F) Don't know`, ["C"]],
  ["stat", "multiple", `A uniform disc of mass 2.0 kg and radius 0.30 m rotates freely about its vertical symmetry axis with angular velocity 12 rad/s. A small lump of clay of mass 0.50 kg, which can be treated as a point mass, is dropped onto the disc and sticks at its rim.
Which statements are correct?
A) The angular momentum of the disc and clay about the axis is conserved.
B) The kinetic energy of the disc and clay is conserved.
C) The kinetic energy of the disc and clay decreases.
D) The final angular velocity is 8.0 rad/s.
E) The final angular velocity is 9.6 rad/s.
F) The final angular velocity is 12 rad/s.
G) The final rotational kinetic energy is 2/3 of the initial.
H) Don't know`, ["A","C","D","G"]],
  ["num", "single", `Nitrogen gas (N₂, molar mass 28 g/mol) in a rigid container is at 27 °C. Treat it as an ideal gas and use R = 8.314 J/(mol·K).
What is the root-mean-square speed of the molecules?
A) vrms = 155 m/s
B) vrms = 299 m/s
C) vrms = 422 m/s
D) vrms = 517 m/s
E) vrms = 731 m/s
F) Don't know`, ["D"]],
  ["num", "multiple", `A conducting rod of length 0.40 m slides with constant speed 3.0 m/s along two parallel horizontal rails connected at one end by a resistor of 2.0 Ω. A uniform magnetic field of 0.50 T is perpendicular to the plane of the rails. The rod and rails have negligible resistance and there is no friction.
In the following, I is the current in the circuit and F is the external force needed to keep the rod moving at constant speed. What are I and F?
A) I = 0.15 A
B) I = 0.30 A
C) I = 0.60 A
D) I = 1.2 A
E) F = 0.030 N
F) F = 0.060 N
G) F = 0.12 N
H) F = 0.36 N
I) Don't know`, ["B","F"]],
  ["stat", "multiple", `A bar magnet is held with its north pole pointing down above a horizontal copper ring and is then dropped so that it falls towards the ring along the ring's axis.
Which statements are correct while the magnet approaches the ring?
A) Seen from above, the induced current in the ring is counter-clockwise.
B) Seen from above, the induced current in the ring is clockwise.
C) The ring exerts an upward force on the magnet.
D) The acceleration of the magnet is greater than g.
E) The acceleration of the magnet is less than g.
F) The mechanical energy of the magnet is conserved.
G) Energy is dissipated as heat in the ring.`, ["A","C","E","G"]],
  ["num", "single", `A point charge of +4.0 nC is at x = 0 and a point charge of +1.0 nC is at x = 0.30 m on the x-axis.
At what position between the charges is the electric field zero?
A) x = 10 cm
B) x = 12 cm
C) x = 15 cm
D) x = 20 cm
E) x = 24 cm
F) Don't know`, ["D"]],
  ["stat", "multiple", `A parallel-plate capacitor is connected to a 9.0 V battery and stays connected. The distance between the plates is then doubled.
Which statements are correct?
A) The capacitance is halved.
B) The charge on the plates is halved.
C) The voltage across the plates is halved.
D) The stored energy is doubled.
E) The stored energy is halved.
F) The electric field between the plates is unchanged.
G) Don't know`, ["A","B","E"]],
  ["num", "multiple", `A battery with emf 9.0 V and internal resistance 0.60 Ω is connected to an external resistor of 8.4 Ω.
In the following, I is the current and Vt is the voltage across the battery terminals. What are I and Vt?
A) I = 1.0 A
B) I = 1.07 A
C) I = 1.5 A
D) Vt = 0.60 V
E) Vt = 8.4 V
F) Vt = 9.0 V
G) Don't know`, ["A","E"]],
  ["sym", "single", `A straight horizontal wire of length L and mass m carries a current I perpendicular to a horizontal uniform magnetic field of magnitude B. The magnetic force exactly balances gravity, so the wire hangs in the air without support.
What is the current I?
A) I = mg/(BL)
B) I = mgL/B
C) I = BL/(mg)
D) I = mg/(2BL)
E) I = 2mg/(BL)
F) I = mgB/L`, ["A"]],
  ["num", "single", `A cube of wood with density 600 kg/m³ and volume 0.020 m³ floats in fresh water (density 1000 kg/m³).
What mass must be placed on top of the cube for its top face to be just level with the water surface?
A) m = 4.0 kg
B) m = 8.0 kg
C) m = 12 kg
D) m = 20 kg
E) m = 40 kg
F) Don't know`, ["B"]],
  ["num", "single", `Water (density 1000 kg/m³) flows steadily through a horizontal pipe whose diameter decreases from 8.0 cm to 4.0 cm. The speed in the wide part is 1.5 m/s.
What is the pressure difference p₁ − p₂ between the wide part and the narrow part?
A) p₁ − p₂ = 1.7 kPa
B) p₁ − p₂ = 3.4 kPa
C) p₁ − p₂ = 16.9 kPa
D) p₁ − p₂ = 18.0 kPa
E) p₁ − p₂ = 33.8 kPa
F) Don't know`, ["C"]],
  ["num", "single", `A solid cylinder has radius r = (2.50 ± 0.05) cm and height h = (10.0 ± 0.2) cm. The uncertainties are independent. Its volume is V = πr²h.
What is the volume of the cylinder with uncertainty?
A) V = 62.5 ± 2.8 cm³
B) V = 196 ± 4 cm³
C) V = 196 ± 6 cm³
D) V = 196 ± 9 cm³
E) V = 196 ± 12 cm³`, ["D"]],
  ["stat", "multiple", `A 2.0 kg cart moving at 3.0 m/s on a frictionless track collides with a stationary 1.0 kg cart. The carts stick together.
Which statements are correct?
A) The final speed is 2.0 m/s.
B) The final speed is 1.0 m/s.
C) The kinetic energy lost in the collision is 3.0 J.
D) The kinetic energy lost in the collision is 6.0 J.
E) The momentum of the 2.0 kg cart is unchanged by the collision.
F) The magnitudes of the impulses on the two carts are equal.
G) The 2.0 kg cart loses more kinetic energy than the 1.0 kg cart gains.
H) Don't know`, ["A","C","F","G"]],
  ["num", "single", `A pump lifts water 12 m up to a tank at a rate of 25 litres per minute (1.0 litre of water has a mass of 1.0 kg). The pump motor has an overall efficiency of 40 %. Use g = 9.82 m/s².
What electric power does the motor draw?
A) P = 19.6 W
B) P = 49.1 W
C) P = 123 W
D) P = 307 W
E) P = 2950 W`, ["C"]],
  ["num", "single", `In an amusement ride, a person stands against the inner wall of a vertical cylindrical drum of radius 2.5 m. The drum rotates about its vertical axis and the floor drops away. The coefficient of static friction between the person and the wall is 0.40. Use g = 9.82 m/s².
What is the smallest angular speed for which the person does not slide down?
A) ω = 1.25 rad/s
B) ω = 1.98 rad/s
C) ω = 3.13 rad/s
D) ω = 4.95 rad/s
E) ω = 9.82 rad/s
F) Don't know`, ["C"]],
  ["sym", "single", `Two blocks of masses m and 3m are connected by a light string over a light, frictionless pulley and are released from rest.
What is the tension in the string while the blocks move?
A) T = mg/2
B) T = 3mg/4
C) T = mg
D) T = 3mg/2
E) T = 2mg
F) T = 3mg`, ["D"]],
  ["num", "multiple", `A ball is kicked from level ground with speed 20 m/s at 40° above the horizontal. Neglect air resistance and use g = 9.82 m/s².
In the following, R is the horizontal range and H is the maximum height above the ground. What are R and H?
A) R = 20.1 m
B) R = 26.2 m
C) R = 40.1 m
D) H = 4.21 m
E) H = 8.42 m
F) H = 11.9 m
G) H = 20.4 m
H) Don't know`, ["C","E"]],
  ["sym", "single", `A swimmer can swim at speed u relative to still water. She wants to cross a river of width w with current speed v < u and land at the point directly opposite her starting point.
How long does the crossing take?
A) t = w/u
B) t = w/(u + v)
C) t = w/(u − v)
D) t = w/√(u² − v²)
E) t = w/√(u² + v²)
F) t = wu/(u² − v²)
G) Don't know`, ["D"]],
  ["stat", "multiple", `2.0 mol of a monatomic ideal gas is heated at constant pressure from 300 K to 450 K. Use R = 8.314 J/(mol·K).
Which statements are correct?
A) The change in internal energy is ΔU = 3.74 kJ.
B) The change in internal energy is ΔU = 6.24 kJ.
C) The work done by the gas is W = 2.49 kJ.
D) The work done by the gas is W = 3.74 kJ.
E) The heat added is Q = 6.24 kJ.
F) The heat added is Q = 3.74 kJ.
G) The heat added is Q = 8.73 kJ.
H) Don't know`, ["A","C","E"]],
  ["num", "multiple", `A heat engine takes 800 J of heat from a hot reservoir at 500 K and rejects heat to a cold reservoir at 300 K. Its efficiency is 70 % of the Carnot efficiency for these temperatures.
In the following, W is the net work per cycle and ΔS is the total entropy change of the two reservoirs per cycle. What are W and ΔS?
A) W = 224 J
B) W = 320 J
C) W = 560 J
D) ΔS = 0
E) ΔS = 0.32 J/K
F) ΔS = 1.60 J/K
G) ΔS = 1.92 J/K
H) Don't know`, ["A","E"]],
  ["num", "single", `A satellite moves in a circular orbit 400 km above the surface of the Earth. Use G = 6.674×10⁻¹¹ N·m²/kg², Earth's mass 5.97×10²⁴ kg and Earth's radius 6.37×10⁶ m.
What is the orbital period of the satellite?
A) T = 14.7 min
B) T = 84.4 min
C) T = 92.4 min
D) T = 131 min
E) T = 185 min`, ["C"]],
];
/* round 13, text only in real exam wording, style hard; blind 12 of 25 right, 4 wrong */
const A59 = [
  ["num", "single", `A ball is kicked from level ground with a speed of 25.0 m/s at 40.0° above the horizontal. It passes its highest point and then lands on the flat roof of a shed, 6.00 m above the ground. Ignore air resistance and use g = 9.82 m/s².
What is the horizontal distance from the kicking point to the landing point?
A) x = 8.23 m
B) x = 31.3 m
C) x = 54.4 m
D) x = 62.7 m
E) x = 69.1 m
F) Don't know`, ["C"]],
  ["num", "single", `A boat can move at 3.0 m/s relative to the water. It crosses a river that flows at 1.5 m/s and is 120 m wide. The pilot steers so that the boat travels straight across, perpendicular to the banks.
How long does the crossing take?
A) t = 26.7 s
B) t = 35.8 s
C) t = 40.0 s
D) t = 46.2 s
E) t = 80.0 s`, ["D"]],
  ["num", "multiple", `A 5.0 kg block lies on a rough incline of angle 30° (μk = 0.25). A light string runs from the block up the slope and over a massless, frictionless pulley at the top of the incline, to a hanging block of mass 4.0 kg. The system is released from rest and the hanging block moves down. Use g = 9.82 m/s².
What are the acceleration of the blocks and the tension in the string?
A) a = 0.456 m/s²
B) a = 0.954 m/s²
C) a = 1.03 m/s²
D) a = 1.64 m/s²
E) a = 3.18 m/s²
F) T = 24.6 N
G) T = 32.7 N
H) T = 37.5 N
I) T = 41.1 N
J) Don't know`, ["A","H"]],
  ["num", "single", `A car drives at a constant speed of 90 km/h round a flat-topped banked curve of radius 80 m. The banking angle is designed so that no friction is needed to keep the car on the road. Use g = 9.82 m/s².
What is the banking angle?
A) θ = 1.8°
B) θ = 21.7°
C) θ = 38.5°
D) θ = 51.5°
E) θ = 52.7°
F) θ = 57.9°
G) Don't know`, ["C"]],
  ["num", "single", `2.0 mol of a monatomic ideal gas goes through the following cycle. From A (300 K) it expands at constant pressure to B (450 K). From B it is cooled at constant volume to C (300 K). From C it is compressed isothermally back to A. R = 8.314 J/(mol K).
What is the net work done by the gas in one cycle?
A) W = -2.02 kJ
B) W = -472 J
C) W = 472 J
D) W = 2.02 kJ
E) W = 2.49 kJ
F) W = 4.52 kJ
G) W = 6.24 kJ`, ["C"]],
  ["num", "single", `A pump lifts water from a well to a tank 12.0 m higher, at a rate of 40.0 kg per minute. The water leaves the pipe at the top with a speed of 4.0 m/s. The pump and its motor together have an efficiency of 70 %. Use g = 9.82 m/s².
What electrical power must be supplied to the motor?
A) P = 5.33 W
B) P = 58.7 W
C) P = 78.6 W
D) P = 83.9 W
E) P = 112 W
F) P = 120 W
G) Don't know`, ["F"]],
  ["num", "single", `0.150 kg of ice at -10.0 °C is placed in 0.500 kg of water at 30.0 °C in a well-insulated container with negligible heat capacity. The specific heats are cice = 2090 J/(kg K) and cwater = 4186 J/(kg K), and the latent heat of fusion of ice is 334 kJ/kg.
What is the final temperature of the mixture?
A) T = 0.0 °C
B) T = 2.4 °C
C) T = 3.5 °C
D) T = 4.7 °C
E) T = 21.9 °C
F) T = 24.8 °C`, ["C"]],
  ["num", "multiple", `A copper rod of length 0.30 m and an aluminium rod of length 0.20 m, both with cross-sectional area 4.0 cm², are joined end to end. The free end of the copper rod is held at 100 °C and the free end of the aluminium rod at 0 °C. The thermal conductivities are 401 W/(m K) for copper and 237 W/(m K) for aluminium. The sides of the rods are insulated and the system is in steady state.
In the following, H is the heat current through the rods and Ti is the temperature at the junction. What are H and Ti?
A) H = 12.6 W
B) H = 25.1 W
C) H = 32.1 W
D) H = 50.2 W
E) H = 101 W
F) Ti = 47.0 °C
G) Ti = 50.0 °C
H) Ti = 53.0 °C
I) Ti = 60.0 °C
J) Don't know`, ["B","H"]],
  ["sym", "single", `A cart of mass m slides with speed v on frictionless ice and collides elastically head-on with a stationary sled of mass 2m. Immediately after the collision the sled slides onto rough ground, where the coefficient of kinetic friction is μ, and comes to rest. g is the acceleration of gravity.
How far does the sled slide on the rough ground?
A) d = v²/(18μg)
B) d = 2v²/(9μg)
C) d = 4v²/(9μg)
D) d = v²/(2μg)
E) d = 2v²/(3μg)
F) d = 8v²/(9μg)`, ["B"]],
  ["num", "multiple", `A capacitor of capacitance 6.0 μF is charged to 100 V and then disconnected from the battery. It is then connected, with plates of equal sign joined, in parallel with an uncharged capacitor of capacitance 3.0 μF.
What are the final voltage across the capacitors and the electrical energy lost in the process?
A) V = 33.3 V
B) V = 50.0 V
C) V = 66.7 V
D) V = 100 V
E) ΔE = 5.00 mJ
F) ΔE = 10.0 mJ
G) ΔE = 20.0 mJ
H) ΔE = 30.0 mJ
I) Don't know`, ["C","F"]],
  ["num", "single", `A probe is in a circular orbit around Mars with a period of 2.00 hours. The mass of Mars is 6.42×10²³ kg and its radius is 3.39×10⁶ m. G = 6.674×10⁻¹¹ N m²/kg².
What is the height of the probe above the surface of Mars?
A) h = 442 km
B) h = 3.68×10³ km
C) h = 3.83×10³ km
D) h = 9.65×10³ km
E) h = 1.30×10⁴ km
F) Don't know`, ["A"]],
  ["num", "multiple", `A thin-walled hollow cylinder (I = MR²) and a solid sphere (I = 2/5 MR²), both of radius R and mass M, are released from rest at the top of a slope with a vertical drop of 1.20 m. Both roll without slipping. Use g = 9.82 m/s².
In the following, vc is the speed of the cylinder and vs the speed of the sphere at the bottom. What are vc and vs?
A) vc = 3.43 m/s
B) vc = 3.96 m/s
C) vc = 4.10 m/s
D) vc = 4.85 m/s
E) vs = 3.43 m/s
F) vs = 4.10 m/s
G) vs = 4.85 m/s`, ["A","F"]],
  ["num", "single", `A turntable is a uniform disc of mass 120 kg and radius 2.0 m rotating freely about its vertical axis. A person of mass 60 kg stands at the rim and the turntable rotates at 0.50 rad/s. The person then walks slowly to the centre of the turntable. Treat the person as a point mass.
How much work does the person do while walking to the centre?
A) W = 0 J
B) W = 15.0 J
C) W = 30.0 J
D) W = 60.0 J
E) W = 90.0 J
F) W = 120 J
G) Don't know`, ["D"]],
  ["num", "single", `A large open tank is filled with water. A small hole in its side is 1.20 m below the water surface and 0.80 m above the level ground. The surface level is kept constant. Ignore viscosity and air resistance and use g = 9.82 m/s².
What is the horizontal distance from the tank to the point where the water jet hits the ground?
A) x = 0.98 m
B) x = 1.39 m
C) x = 1.96 m
D) x = 3.10 m
E) x = 3.92 m
F) x = 4.85 m`, ["C"]],
  ["num", "single", `A battery of emf 12.0 V and internal resistance 0.50 Ω is connected to a 2.5 Ω resistor in series with a parallel combination of a 6.0 Ω and a 3.0 Ω resistor.
What power is dissipated in the 6.0 Ω resistor?
A) P = 2.88 W
B) P = 3.84 W
C) P = 4.74 W
D) P = 7.68 W
E) P = 8.64 W
F) P = 14.4 W
G) Don't know`, ["B"]],
  ["num", "multiple", `A straight conducting rod of length 0.40 m slides with constant speed 3.0 m/s along two parallel horizontal rails in a uniform vertical magnetic field of 0.50 T. The rails are frictionless and the total resistance of the circuit (rod, rails and connection) is 2.0 Ω.
In the following, ε is the induced emf and F is the magnitude of the force that must be applied to the rod to keep its speed constant. What are ε and F?
A) ε = 0.30 V
B) ε = 0.60 V
C) ε = 1.20 V
D) ε = 3.75 V
E) F = 0.030 N
F) F = 0.060 N
G) F = 0.12 N
H) F = 0.18 N
I) F = 0.24 N`, ["B","F"]],
  ["num", "single", `A proton (m = 1.673×10⁻²⁷ kg, q = 1.602×10⁻¹⁹ C) is accelerated from rest through a potential difference of 2.0 kV. It then enters a region with a uniform magnetic field of 0.10 T perpendicular to its velocity.
What is the radius of its circular path?
A) r = 3.23 cm
B) r = 4.57 cm
C) r = 6.46 cm
D) r = 9.14 cm
E) r = 12.9 cm
F) r = 64.6 cm
G) Don't know`, ["C"]],
  ["num", "single", `A block of mass 0.50 kg on a frictionless horizontal surface is attached to a horizontal spring of spring constant 200 N/m and oscillates with amplitude 0.080 m. At the instant the block passes through the equilibrium position, a lump of putty of mass 0.25 kg is dropped vertically onto it and sticks.
What is the amplitude of the oscillation afterwards?
A) A = 5.33 cm
B) A = 5.66 cm
C) A = 6.53 cm
D) A = 8.00 cm
E) A = 9.80 cm
F) Don't know`, ["C"]],
  ["stat", "multiple", `Two rigid containers of equal volume hold 2.0 mol of helium and 2.0 mol of argon respectively, both at 300 K. Treat both gases as ideal monatomic gases.
Which of the following statements are correct?
A) The pressure of the helium is higher than the pressure of the argon.
B) The two gases have the same pressure.
C) The rms speed of the helium atoms is greater than the rms speed of the argon atoms.
D) The rms speeds of the helium and argon atoms are equal.
E) The average translational kinetic energy per atom is greater for argon than for helium.
F) The two gases have the same internal energy.
G) The internal energy of the argon is greater than the internal energy of the helium.
H) Don't know`, ["B","C","F"]],
  ["stat", "multiple", `A heat engine works between a hot reservoir at 500 K and a cold reservoir at 300 K. In one cycle it absorbs 1000 J from the hot reservoir, delivers 300 J of work and rejects 700 J to the cold reservoir.
Which of the following statements are correct?
A) The engine violates the first law of thermodynamics.
B) The engine violates the second law of thermodynamics.
C) The efficiency of the engine is 30 %.
D) The efficiency of the engine is higher than that of a Carnot engine between the same reservoirs.
E) The entropy of the universe increases in one cycle.
F) The entropy of the working substance increases in one cycle.
G) The entropy of the cold reservoir increases by more than the entropy of the hot reservoir decreases.`, ["C","E","G"]],
  ["stat", "multiple", `An elevator moves upward and its speed is decreasing. A person stands on a bathroom scale in the elevator.
Which of the following statements are correct?
A) The acceleration of the elevator points upward.
B) The acceleration of the elevator points downward.
C) The scale shows more than mg.
D) The scale shows less than mg.
E) The net force on the person points downward.
F) The normal force on the person from the scale equals mg.
G) The velocity of the elevator points downward.
H) Don't know`, ["B","D","E"]],
  ["sym", "single", `A block of mass m lies on a frictionless horizontal table and is connected by a light string over a pulley at the edge of the table to a hanging block of mass M. The pulley is a uniform solid disc of mass Mp. The string does not slip on the pulley. g is the acceleration of gravity.
What is the acceleration of the blocks?
A) a = Mg/(m + M)
B) a = Mg/(m + M + Mp)
C) a = Mg/(m + M + Mp/2)
D) a = (M + Mp/2)g/(m + M)
E) a = Mg/(m + M − Mp/2)
F) a = mg/(m + M + Mp/2)
G) a = Mg/(m + M + 2Mp)`, ["C"]],
  ["sym", "single", `A uniform thin rod of mass M and length L hangs from a frictionless pivot at one end. It is released from rest in a horizontal position and swings down.
What is the speed of the free end of the rod when the rod is vertical?
A) v = √(gL)
B) v = √(2gL)
C) v = √(3gL/2)
D) v = √(3gL)
E) v = √(6gL)
F) v = √(3g/L)
G) Don't know`, ["D"]],
  ["sym", "single", `A ball is launched from level ground with speed v at an angle θ above the horizontal. Ignore air resistance. H is the maximum height and R is the horizontal range on level ground.
What is the ratio H/R?
A) H/R = tanθ/4
B) H/R = tanθ/2
C) H/R = tanθ
D) H/R = 2 tanθ
E) H/R = 4 tanθ
F) H/R = sinθ/4
G) H/R = 1/(4 tanθ)`, ["A"]],
  ["num", "single", `The mass of a moving cart is measured as m = (2.50 ± 0.05) kg and its speed as v = (4.0 ± 0.2) m/s. The uncertainties are independent. The kinetic energy is calculated from K = ½mv².
What is the kinetic energy with its uncertainty?
A) K = 10.0 ± 1.0 J
B) K = 20.0 ± 0.4 J
C) K = 20.0 ± 1.1 J
D) K = 20.0 ± 2.0 J
E) K = 20.0 ± 2.4 J
F) K = 40.0 ± 4.1 J
G) Don't know`, ["D"]],
];
/* round 13, text only, style multi in real exam wording; blind 13 of 25 right, 0 wrong */
const B60 = [
  ["num", "single", `2.0 mol of a monatomic ideal gas is heated at constant pressure from 300 K to 450 K. Use R = 8.314 J/(mol K).
How much heat is added to the gas?
A) Q = -6.24 kJ
B) Q = 2.49 kJ
C) Q = 3.74 kJ
D) Q = 6.24 kJ
E) Q = 8.73 kJ
F) Q = 12.5 kJ
G) Don't know`, ["D"]],
  ["stat", "multiple", `A heat engine takes 800 J from a hot reservoir at 500 K in each cycle and rejects 560 J to a cold reservoir at 300 K.
Which of the following statements are correct?
A) The engine violates the first law of thermodynamics.
B) The engine violates the second law of thermodynamics.
C) The efficiency of the engine is 30 %.
D) The efficiency of the engine is 40 %.
E) The entropy of the universe increases during each cycle.
F) The entropy of the universe is unchanged during each cycle.
G) A reversible engine working between the same reservoirs and taking the same heat from the hot reservoir would deliver more work.
H) Don't know`, ["C","E","G"]],
  ["num", "single", `Water (ρ = 1000 kg/m³) flows through a horizontal fire hose with inner diameter 6.0 cm at the speed 1.2 m/s. The hose ends in a nozzle with diameter 2.0 cm.
What is the pressure difference between the hose and the nozzle?
A) Δp = 0.72 kPa
B) Δp = 5.76 kPa
C) Δp = 57.6 kPa
D) Δp = 115 kPa
E) Δp = 524 kPa
F) Don't know`, ["C"]],
  ["sym", "multiple", `An ideal gas with n moles is allowed to expand slowly at the constant temperature T until its volume has doubled. In the following, W is the work done by the gas, Q is the heat added to the gas, ΔU is the change of the internal energy of the gas and ΔS is the entropy change of the gas.
Which of the following statements are correct?
A) W = nRT ln 2
B) W = −nRT ln 2
C) Q = nRT ln 2
D) ΔU = 0
E) ΔU = nRT ln 2
F) ΔS = nR ln 2
G) ΔS = 0
H) Don't know`, ["A","C","D","F"]],
  ["stat", "multiple", `An object has the mass 0.60 kg and the volume 8.0×10⁻⁴ m³. It is placed in water with density 1000 kg/m³. Use g = 9.82 m/s².
Which of the following statements are correct?
A) The object sinks.
B) The object floats with 75 % of its volume below the water surface.
C) The object floats with 25 % of its volume below the water surface.
D) The buoyant force on the floating object is 5.89 N.
E) The buoyant force on the floating object is 7.86 N.
F) A downward force of 1.96 N is needed to hold the object completely under water.
G) Don't know`, ["B","D","F"]],
  ["sym", "single", `A bullet of mass m and speed v hits a block of mass 4m hanging at rest from two light strings and embeds itself in the block. The block with the bullet then swings up a maximum height h.
What is h?
A) h = v²/(2g)
B) h = v²/(5g)
C) h = v²/(10g)
D) h = v²/(25g)
E) h = v²/(50g)
F) h = v²/(100g)`, ["E"]],
  ["num", "multiple", `A hockey puck of mass 0.16 kg slides on ice at 12 m/s and hits a second, stationary puck of mass 0.24 kg head-on. The collision is elastic and friction can be ignored. In the following, u1 and u2 are the velocities of the first and the second puck right after the collision, positive in the direction of the original motion.
What are u1 and u2?
A) u1 = -2.4 m/s
B) u1 = 2.4 m/s
C) u1 = 4.8 m/s
D) u2 = 4.8 m/s
E) u2 = 8.0 m/s
F) u2 = 9.6 m/s
G) u2 = 14.4 m/s
H) Don't know`, ["A","F"]],
  ["num", "single", `0.50 kg of ice at -30 °C is heated until it has become water at 20 °C. The specific heat capacity of ice is 2100 J/(kg K), of water 4190 J/(kg K), and the latent heat of fusion of ice is 334 kJ/kg.
How much energy must be supplied?
A) 73.4 kJ
B) 167 kJ
C) 199 kJ
D) 209 kJ
E) 240 kJ
F) 408 kJ
G) Don't know`, ["E"]],
  ["num", "single", `A single glass window has an area of 1.5 m² and a thickness of 4.0 mm. The thermal conductivity of the glass is 0.80 W/(m K). The temperature is 21 °C on the inside and 6 °C on the outside.
How large is the heat flow through the window?
A) 0.45 kW
B) 2.3 kW
C) 4.5 kW
D) 9.0 kW
E) 18 kW
F) 45 kW`, ["C"]],
  ["num", "multiple", `A ball is thrown from level ground with the speed 20.0 m/s at an angle of 30° above the horizontal. Air resistance can be ignored and g = 9.82 m/s². In the following, H is the greatest height of the ball above the ground and R is the horizontal distance to the point where it lands.
What are H and R?
A) H = 2.55 m
B) H = 5.09 m
C) H = 10.2 m
D) H = 15.3 m
E) R = 17.6 m
F) R = 35.3 m
G) R = 40.7 m
H) R = 70.6 m
I) Don't know`, ["B","F"]],
  ["stat", "multiple", `Two identical rigid containers have the same volume. One contains 1.0 mol helium (atomic mass 4.0 u) and the other 1.0 mol argon (atomic mass 40 u). Both gases are at 300 K and can be treated as ideal gases.
Which of the following statements are correct?
A) The pressure is the same in the two containers.
B) The pressure is higher in the helium container.
C) The rms speed of the helium atoms is larger than that of the argon atoms.
D) The rms speed is the same for the two gases.
E) The average translational kinetic energy per atom is the same for the two gases.
F) The average translational kinetic energy per atom is larger for argon.
G) The internal energy of the helium is larger than that of the argon.
H) The internal energy of the helium is equal to that of the argon.
I) Don't know`, ["A","C","E","H"]],
  ["num", "multiple", `A metal rod of length 0.40 m slides with the constant speed 5.0 m/s along two horizontal conducting rails that are connected by a 2.0 Ω resistor. The rod is perpendicular to the rails and the whole set-up is in a homogeneous magnetic field of 0.30 T perpendicular to the plane of the rails. The resistance of the rod and the rails can be ignored.
What is the current in the circuit and which force is needed to keep the rod moving at constant speed?
A) I = 0.15 A
B) I = 0.30 A
C) I = 0.60 A
D) I = 1.2 A
E) F = 0.018 N
F) F = 0.036 N
G) F = 0.072 N
H) F = 0.090 N`, ["B","F"]],
  ["num", "single", `A battery with emf 12 V and internal resistance 0.50 Ω is connected across two 4.0 Ω resistors connected in parallel.
What is the voltage across the resistors?
A) 4.8 V
B) 6.0 V
C) 9.6 V
D) 11.3 V
E) 12 V
F) Don't know`, ["C"]],
  ["num", "single", `A 2.0 μF capacitor is charged to 50 V and disconnected from the charging source. It is then connected in parallel with an uncharged 3.0 μF capacitor.
How much electrical energy is converted to other forms of energy?
A) 0 mJ
B) 0.50 mJ
C) 1.0 mJ
D) 1.5 mJ
E) 2.5 mJ
F) Don't know`, ["D"]],
  ["num", "multiple", `A uniform solid cylinder of mass 6.0 kg and radius 0.20 m can rotate freely about its axis. A light cord is wound around it and pulled tangentially with the constant force 15 N, starting from rest. In the following, α is the angular acceleration and ω is the angular speed after 3.0 s.
What are α and ω?
A) α = 12.5 rad/s²
B) α = 25 rad/s²
C) α = 50 rad/s²
D) ω = 37.5 rad/s
E) ω = 75 rad/s
F) ω = 150 rad/s
G) Don't know`, ["B","E"]],
  ["sym", "single", `A solid cylinder of mass M and radius R is released from rest at the top of a slope of height h and rolls without slipping to the bottom.
What is the speed v of the centre of the cylinder at the bottom?
A) v = √(gh)
B) v = √(4gh/3)
C) v = √(3gh/4)
D) v = √(2gh)
E) v = √(gh/2)`, ["B"]],
  ["num", "multiple", `A moon orbits a planet of mass 6.4×10²³ kg in a circular orbit of radius 9.4×10⁶ m. The gravitational constant is G = 6.674×10⁻¹¹ N m²/kg². In the following, v is the orbital speed and T is the orbital period.
What are v and T?
A) v = 1.07 km/s
B) v = 2.13 km/s
C) v = 3.01 km/s
D) v = 4.26 km/s
E) T = 1.96×10⁴ s
F) T = 2.77×10⁴ s
G) T = 5.54×10⁴ s
H) Don't know`, ["B","F"]],
  ["num", "single", `A car drives around a flat, circular curve of radius 80 m. The coefficient of static friction between tyres and road is 0.60. Use g = 9.82 m/s².
What is the highest speed with which the car can take the curve without skidding?
A) 21.7 km/h
B) 55.3 km/h
C) 78.2 km/h
D) 101 km/h
E) 1.70×10³ km/h
F) Don't know`, ["C"]],
  ["sym", "multiple", `A particle with mass m and charge q moves with the speed v perpendicular to a homogeneous magnetic field B. Gravity can be ignored. In the following, r is the radius of the circular path and T is the time of one revolution.
What are r and T?
A) r = mv/(qB)
B) r = mv²/(qB)
C) r = qB/(mv)
D) T = πm/(qB)
E) T = 2πm/(qB)
F) T = 2πmv/(qB)
G) T = 2πqB/m
H) Don't know`, ["A","E"]],
  ["stat", "multiple", `A bar magnet is moved at constant speed along the axis towards a fixed, circular conducting ring. The north pole of the magnet is the end facing the ring. The ring is seen from the side of the magnet.
Which of the following statements are correct?
A) The induced current in the ring is counter-clockwise.
B) The induced current in the ring is clockwise.
C) The ring is repelled by the magnet.
D) The ring is attracted by the magnet.
E) The induced current is zero because the speed of the magnet is constant.
F) The induced current becomes larger if the magnet is moved faster.
G) The work done in moving the magnet is converted into thermal energy in the ring.
H) Don't know`, ["A","C","F","G"]],
  ["num", "multiple", `A refrigerator keeps its interior at 4 °C while the room is at 24 °C. It draws 150 W of electric power and its coefficient of performance is 60 % of that of a Carnot refrigerator working between the same temperatures. In the following, Qc is the rate at which heat is removed from the interior and Qh is the rate at which heat is released into the room.
What are Qc and Qh?
A) Qc = 18 W
B) Qc = 1.25 kW
C) Qc = 2.08 kW
D) Qh = 1.10 kW
E) Qh = 1.40 kW
F) Qh = 2.23 kW
G) Don't know`, ["B","E"]],
  ["num", "single", `A pump lifts 40 L of water per minute through a height of 15 m. The electric motor has an overall efficiency of 60 %. The density of water is 1.0 kg/L and g = 9.82 m/s².
What electric power does the pump need?
A) 58.9 W
B) 98.2 W
C) 164 W
D) 5.89 kW
E) 9.82 kW
F) Don't know`, ["C"]],
  ["num", "single", `A rigid, sealed container holds 2.0 L of air at 101 kPa and 20 °C. The air is heated to 120 °C. Treat the air as a diatomic ideal gas and use R = 8.314 J/(mol K).
How much heat is absorbed by the air?
A) Q = 0 J
B) Q = 103 J
C) Q = 172 J
D) Q = 241 J
E) Q = 345 J
F) Don't know`, ["C"]],
  ["num", "single", `The density of a metal cylinder is determined from its mass m = (52.0 ± 0.4) g, its diameter d = (2.00 ± 0.02) cm and its length L = (6.00 ± 0.05) cm. The uncertainties are independent.
What is the density of the cylinder?
A) ρ = (0.69 ± 0.02) g/cm³
B) ρ = (2.76 ± 0.06) g/cm³
C) ρ = (2.76 ± 0.07) g/cm³
D) ρ = (2.76 ± 0.10) g/cm³
E) ρ = (2.76 ± 0.63) g/cm³
F) ρ = (11.0 ± 0.3) g/cm³
G) Don't know`, ["B"]],
  ["sym", "single", `A ball is thrown vertically upwards with the speed v0 from the top of a tower of height H. The ball misses the tower on its way down and lands on the ground. Air resistance can be ignored.
How long is the ball in the air?
A) t = (v0 + √(v0² + 2gH))/g
B) t = (−v0 + √(v0² + 2gH))/g
C) t = √(2H/g)
D) t = (v0 + √(v0² − 2gH))/g
E) t = (v0 + √(v0² + gH))/g
F) t = 2v0/g + √(2H/g)`, ["A"]],
];
/* round 13, text only, two topics per question (24; one set aside for its option format); blind 7 of 24 right, 2 wrong */
const C61 = [
  ["num", "single", `A car of mass 1200 kg travelling at 90 km/h is brought to a stop by its brakes. Assume that 80 % of the kinetic energy ends up as heat in the brake discs, which together have a mass of 8.0 kg and a specific heat capacity of 450 J/(kg·K), and that no heat is lost to the surroundings during the stop.
By how much does the temperature of the brake discs rise?
A) ΔT = 20.8 K
B) ΔT = 41.7 K
C) ΔT = 83.3 K
D) ΔT = 104 K
E) ΔT = 167 K
F) ΔT = 1080 K
G) Don't know`, ["C"]],
  ["num", "single", `A 2.0 mF capacitor is charged to 60 V and then disconnected from the battery. It is then connected, with the polarities matching, across an uncharged 3.0 mF capacitor through a thin copper wire of mass 1.0 g and specific heat capacity 385 J/(kg·K). Assume that all the electrical energy lost in the process is turned into heat in the wire.
What is the temperature rise of the wire?
A) ΔT = 2.81 K
B) ΔT = 3.74 K
C) ΔT = 5.61 K
D) ΔT = 9.35 K
E) ΔT = 23.4 K`, ["C"]],
  ["num", "single", `An air bubble of volume 2.0 cm³ is released at a depth of 30 m in a lake where the water temperature is 4 °C. It rises to the surface where the water temperature is 20 °C. The air pressure at the surface is 1.01×10⁵ Pa, the density of water is 1000 kg/m³, and the bubble contains an ideal gas at the temperature of the surrounding water.
What is the volume of the bubble just below the surface?
A) V = 0.540 cm³
B) V = 6.17 cm³
C) V = 7.41 cm³
D) V = 8.29 cm³
E) V = 39.2 cm³
F) Don't know`, ["D"]],
  ["num", "single", `Two heating resistors of 6.0 Ω and 12.0 Ω are connected in parallel to a 24 V supply and placed in 0.50 kg of oil with specific heat capacity 2100 J/(kg·K). All the electrical energy goes into the oil.
How long does it take to raise the temperature of the oil by 20 K?
A) t = 146 s
B) t = 219 s
C) t = 292 s
D) t = 438 s
E) t = 656 s
F) t = 875 s`, ["A"]],
  ["num", "single", `A solid sphere rolls without slipping from rest down a ramp, dropping a vertical height of 1.50 m, and then rolls horizontally off the edge of a table whose top is 0.80 m above the floor. Air resistance is negligible.
How far from the foot of the table does the sphere land?
A) x = 0.926 m
B) x = 1.70 m
C) x = 1.85 m
D) x = 2.19 m
E) x = 3.70 m
F) x = 4.59 m
G) Don't know`, ["C"]],
  ["stat", "multiple", `Two identical rigid containers of volume V are filled with 1.0 mol of helium and 1.0 mol of argon respectively. Both gases are monatomic and can be treated as ideal, and both are at the same temperature T.
Which of the following statements are correct?
A) The pressure is the same in the two containers.
B) The rms speed of the helium atoms is greater than that of the argon atoms.
C) The average translational kinetic energy per atom is greater for argon than for helium.
D) The internal energy of the two gases is the same.
E) The rms speed of the argon atoms is greater than that of the helium atoms.
F) The pressure is greater in the container with helium.
G) The average translational kinetic energy per atom is the same for the two gases.
H) The internal energy is greater for argon.
I) Don't know`, ["A","B","D","G"]],
  ["sym", "single", `A block of mass m slides from rest down a frictionless ramp of height h onto a horizontal frictionless surface, where it hits a light horizontal spring with spring constant k fixed to a wall.
What is the maximum compression x of the spring?
A) x = mgh/k
B) x = √(mgh/k)
C) x = √(mgh/(2k))
D) x = 2mgh/k
E) x = √(2mgh)/k
F) x = √(2mgh/k)
G) x = √(4mgh/k)
H) x = mgh/(2k)`, ["F"]],
  ["sym", "single", `An ion of mass m and positive charge q is accelerated from rest through a potential difference V and then enters a region with a uniform magnetic field B perpendicular to its velocity.
What is the radius r of its circular path?
A) r = (1/B)√(mV/q)
B) r = (1/B)√(2mV/q)
C) r = mV/(qB)
D) r = (1/B)√(2qV/m)
E) r = (1/B)√(mV/(2q))
F) r = 2mV/(qB)
G) r = B√(2mV/q)
H) Don't know`, ["B"]],
  ["num", "single", `A bullet of mass 0.010 kg travelling at 600 m/s passes straight through a 2.0 kg wooden block lying at rest on a horizontal table and leaves the block at 200 m/s. The coefficient of kinetic friction between the block and the table is 0.30, and the mass loss of the block is negligible.
How far does the block slide before it stops?
A) s = 0.170 m
B) s = 0.339 m
C) s = 0.679 m
D) s = 1.36 m
E) s = 1.51 m`, ["C"]],
  ["num", "single", `On a small planet of radius 3.4×10⁶ m a stone is dropped from rest from a height of 1.50 m and takes 0.90 s to reach the ground. Atmospheric drag is negligible.
What is the period of a circular orbit just above the surface of the planet?
A) T = 16.0 min
B) T = 61.6 min
C) T = 70.9 min
D) T = 100 min
E) T = 142 min
F) T = 201 min
G) Don't know`, ["D"]],
  ["num", "single", `A tall open tank is filled with water. A small hole in the side wall is 1.50 m above the ground, and the water surface is 0.80 m above the hole. The water leaves the hole horizontally and the surface level stays constant. Neglect viscosity and air resistance.
How far from the wall does the water jet hit the ground?
A) x = 1.10 m
B) x = 1.55 m
C) x = 2.19 m
D) x = 2.71 m
E) x = 3.10 m
F) x = 4.38 m`, ["C"]],
  ["num", "single", `A copper rod of length 0.50 m and cross-sectional area 4.0 cm² connects a reservoir at 400 K to a reservoir at 300 K. The thermal conductivity of copper is 385 W/(m·K), and only the ends of the rod exchange heat with the reservoirs. The rod is in a steady state.
At what rate is entropy produced in the system (rod plus reservoirs)?
A) dS/dt = 25.7 mW/K
B) dS/dt = 51.3 mW/K
C) dS/dt = 77.0 mW/K
D) dS/dt = 88.0 mW/K
E) dS/dt = 103 mW/K
F) dS/dt = 308 mW/K
G) Don't know`, ["A"]],
  ["num", "single", `A heat engine works between 600 K and 300 K and has an efficiency equal to 35 % of the Carnot efficiency. It drives a generator that delivers a current of 4.0 A at 12 V to a battery. Assume the generator is ideal, so that all the work of the engine becomes electrical energy.
How much heat is taken from the hot reservoir in one hour?
A) Qh = 173 kJ
B) Qh = 346 kJ
C) Qh = 494 kJ
D) Qh = 815 kJ
E) Qh = 987 kJ`, ["E"]],
  ["stat", "multiple", `A square wire loop is pulled with constant speed out of a region with a uniform magnetic field directed into the page and into a field-free region. The loop lies in the plane of the page. While the loop is leaving the field region:
Which of the following statements are correct?
A) The induced current is clockwise.
B) The induced current is counter-clockwise.
C) The magnetic force on the loop is directed opposite to its velocity.
D) The magnetic force on the loop is directed along its velocity.
E) The induced emf is proportional to the speed of the loop.
F) The induced emf does not depend on the speed of the loop.
G) No external force is needed to keep the speed constant, since the speed is constant.
H) The work done by the external force is dissipated as heat in the loop.
I) Don't know`, ["A","C","E","H"]],
  ["num", "single", `In an experiment a steel ball is dropped from rest through a height h = (1.20 ± 0.01) m and the fall time is measured as t = (0.495 ± 0.005) s. The acceleration of gravity is determined from g = 2h/t², and the uncertainties of h and t are independent.
What is the result for g with its uncertainty?
A) g = 9.80 ± 0.08 m/s²
B) g = 9.80 ± 0.10 m/s²
C) g = 9.80 ± 0.21 m/s²
D) g = 9.80 ± 0.28 m/s²
E) g = 9.80 ± 0.41 m/s²
F) g = 9.80 ± 2.1 m/s²
G) g = 4.90 ± 0.11 m/s²
H) Don't know`, ["C"]],
  ["num", "multiple", `A ball of mass 0.40 kg is thrown vertically upwards with a speed of 15 m/s from a balcony 12 m above the ground. Air resistance is negligible and the ball reaches the ground only after a long time.
At which times after the throw is the kinetic energy of the ball equal to 20 J?
A) t = 0.509 s
B) t = 0.807 s
C) t = 1.53 s
D) t = 2.25 s
E) t = 2.55 s
F) t = 3.05 s`, ["A","E"]],
  ["stat", "multiple", `n moles of a monatomic ideal gas, with pressure p1, volume V1 and temperature T1, expand isobarically until the volume is 2V1.
Which of the following statements are correct?
A) The final temperature is T = 2T1.
B) The work done by the gas is W = p1V1.
C) The change in internal energy is ΔU = 3/2 p1V1.
D) The heat added to the gas is Q = 3/2 p1V1.
E) The heat added to the gas is Q = 5/2 p1V1.
F) The rms speed of the atoms doubles.
G) The rms speed of the atoms increases by a factor √2.
H) The change in internal energy is ΔU = 0.`, ["A","B","C","E","G"]],
  ["num", "single", `A spring is compressed by 5.0 cm by a force of 20 N. A block of mass 0.40 kg is placed against the compressed spring on a horizontal frictionless surface, and the spring is then released.
What is the speed of the block when it leaves the spring?
A) v = 0.354 m/s
B) v = 1.12 m/s
C) v = 1.58 m/s
D) v = 2.24 m/s
E) v = 7.07 m/s
F) Don't know`, ["C"]],
  ["num", "single", `A small ball of mass 0.30 kg hangs from a 0.80 m long light string. The ball is held with the string horizontal and then released from rest. The string stays taut.
What is the tension in the string when the ball passes the lowest point?
A) T = 2.95 N
B) T = 5.89 N
C) T = 8.84 N
D) T = 11.8 N
E) T = 14.7 N`, ["C"]],
  ["num", "single", `A straight metal rod of mass 0.20 kg and length 0.50 m lies horizontally across two frictionless rails that are inclined at 30° to the horizontal. A uniform vertical magnetic field of 0.40 T fills the region. A current in the rod keeps it at rest on the rails.
What is the current in the rod?
A) I = 4.91 A
B) I = 5.67 A
C) I = 8.50 A
D) I = 9.82 A
E) I = 11.3 A
F) I = 17.0 A
G) Don't know`, ["B"]],
  ["sym", "multiple", `A uniform disc of mass M and radius R has a light string wound around its rim. The free end of the string is attached to the ceiling and the disc is released from rest, unwinding as it falls with its plane vertical. In the following, a is the acceleration of the centre of the disc and T is the tension in the string.
What are a and T?
A) a = g/3
B) a = g/2
C) a = 2g/3
D) a = g
E) T = Mg/3
F) T = Mg/2
G) T = 2Mg/3
H) T = Mg
I) Don't know`, ["C","E"]],
  ["sym", "single", `Two wires A and B are made of the same material. Wire B is twice as long as wire A and has half the diameter. Each wire is connected across the same ideal voltage source.
What is the ratio PB/PA between the heating powers in the wires?
A) PB/PA = 1/16
B) PB/PA = 1/8
C) PB/PA = 1/4
D) PB/PA = 1/2
E) PB/PA = 2
F) PB/PA = 4
G) PB/PA = 8
H) PB/PA = 16
I) Don't know`, ["B"]],
  ["stat", "multiple", `Two identical copper blocks, one at 400 K and the other at 300 K, are brought into thermal contact inside a perfectly insulated box. The heat capacity C of each block can be regarded as constant, and no heat is exchanged with the box.
Which of the following statements are correct?
A) The entropy of the hotter block decreases.
B) The entropy of the colder block decreases.
C) The entropy increase of the colder block is larger than the entropy decrease of the hotter block.
D) The total entropy is unchanged.
E) The total entropy increases.
F) The final temperature is 350 K.
G) The final temperature is 346 K.
H) The total internal energy of the two blocks decreases.`, ["A","C","E","F"]],
  ["num", "single", `A small particle of mass 2.0 mg and charge +5.0 nC hovers at rest between two large horizontal parallel metal plates separated by 4.0 cm. Take g = 9.82 m/s².
What is the potential difference between the plates, and which plate is at the higher potential?
A) V = 78.6 V, the bottom plate is at the higher potential
B) V = 78.6 V, the top plate is at the higher potential
C) V = 157 V, the bottom plate is at the higher potential
D) V = 157 V, the top plate is at the higher potential
E) V = 314 V, the bottom plate is at the higher potential
F) V = 314 V, the top plate is at the higher potential
G) V = 1570 V, the bottom plate is at the higher potential
H) V = 1570 V, the top plate is at the higher potential
I) Don't know`, ["C"]],
];
/* round 13 hold-out, text only, a whole-exam mix; blind 16 of 25 right, 1 wrong */
const D62 = [
  ["num", "single", `The resistance of a component is determined as R = V/I from independent measurements of V = (12.0 ± 0.3) V and I = (2.50 ± 0.05) A.
What is the resistance with its uncertainty?
A) R = 4.80 ± 0.03 Ω
B) R = 4.80 ± 0.05 Ω
C) R = 4.80 ± 0.15 Ω
D) R = 4.80 ± 0.22 Ω
E) R = 4.80 ± 0.35 Ω
F) R = 4.80 ± 0.50 Ω
G) R = 4.80 ± 0.15 kΩ
H) Don't know`, ["C"]],
  ["num", "single", `A car starts from rest and accelerates at 1.80 m/s² for 6.00 s. It then drives at constant speed for 10.0 s and finally brakes uniformly at 3.00 m/s² until it stops.
What is the total distance travelled?
A) s = 32.4 m
B) s = 51.8 m
C) s = 108 m
D) s = 140 m
E) s = 160 m
F) s = 179 m
G) Don't know`, ["E"]],
  ["stat", "multiple", `A solid cylinder, a thin-walled hollow cylinder and a solid sphere all have the same mass and the same radius. They are released from rest at the same time at the top of the same rough incline and roll without slipping.
Which statements are correct?
A) The solid sphere reaches the bottom first.
B) The hollow cylinder reaches the bottom last.
C) The solid cylinder and the solid sphere reach the bottom at the same time.
D) All three reach the bottom at the same time, because g is the same for all.
E) All three have the same total kinetic energy at the bottom.
F) All three have the same translational speed at the bottom.
G) The hollow cylinder has the largest fraction of its kinetic energy as rotational energy.
H) Don't know`, ["A","B","E","G"]],
  ["sym", "single", `A thin uniform rod of length L and mass M is pivoted at one end and can rotate freely in a vertical plane. It is released from rest in the horizontal position.
What is the speed of the free end of the rod when the rod passes through the vertical position?
A) v = √(gL)
B) v = √(3gL/2)
C) v = √(2gL)
D) v = √(3gL)
E) v = √(6gL)
F) v = 3√(gL)
G) v = 2√(gL)`, ["D"]],
  ["num", "single", `A uniform horizontal beam of mass 20.0 kg and length 3.00 m is hinged to a wall at one end. The other end is held by a light cable that makes an angle of 40.0° with the beam and is attached to the wall above the hinge. g = 9.82 m/s².
What is the tension in the cable?
A) T = 98.2 N
B) T = 128 N
C) T = 153 N
D) T = 196 N
E) T = 235 N
F) T = 306 N
G) Don't know`, ["C"]],
  ["num", "single", `A car with a mass of 1200 kg drives through a flat circular curve with radius 85.0 m at a constant speed of 72.0 km/h. g = 9.82 m/s².
What is the smallest coefficient of static friction between tyres and road that keeps the car from skidding?
A) μs = 0.048
B) μs = 0.24
C) μs = 0.48
D) μs = 0.96
E) μs = 4.7
F) μs = 6.2`, ["C"]],
  ["num", "single", `Four point charges are placed at the corners of a square with side 0.300 m. The two charges at corners A and B, which are neighbours on the top side, are both +2.00 nC. The two charges at the bottom corners C and D are both −2.00 nC. Use k = 8.99×10⁹ N·m²/C².
What is the magnitude of the electric field at the centre of the square?
A) E = 0 V/m
B) E = 0.40 kV/m
C) E = 0.57 kV/m
D) E = 0.80 kV/m
E) E = 1.13 kV/m
F) E = 1.60 kV/m
G) E = 2.26 kV/m
H) Don't know`, ["E"]],
  ["num", "multiple", `A tennis ball with mass 0.0600 kg arrives at a racket with a horizontal speed of 25.0 m/s and leaves in the opposite direction with a speed of 20.0 m/s. The contact lasts 8.00 ms.
In the following, J is the magnitude of the impulse the racket gives the ball and F is the magnitude of the average force on the ball.
What are J and F?
A) J = 0.300 N·s
B) J = 1.50 N·s
C) J = 2.70 N·s
D) J = 5.40 N·s
E) F = 37.5 N
F) F = 169 N
G) F = 188 N
H) F = 338 N
I) Don't know`, ["C","H"]],
  ["num", "single", `A block of aluminium (density 2700 kg/m³) hangs from a spring balance. In air the balance shows 15.0 N. The block is then lowered completely into water (density 1000 kg/m³).
What does the balance show now?
A) 5.56 N
B) 9.44 N
C) 15.0 N
D) 20.6 N
E) 40.5 N
F) Don't know`, ["B"]],
  ["num", "single", `The root-mean-square speed of oxygen molecules (M = 32.0 g/mol) in a container is 600 m/s. Use R = 8.314 J/(mol·K).
What is the temperature of the gas?
A) T = −42 °C
B) T = 94 °C
C) T = 189 °C
D) T = 420 °C
E) T = 462 °C
F) T = 651 °C
G) Don't know`, ["C"]],
  ["num", "single", `A straight metal rod of length 0.500 m slides with constant speed 4.00 m/s on two horizontal frictionless rails in a homogeneous vertical magnetic field of 0.300 T. The rod stays perpendicular to the rails, and the circuit it closes has a total resistance of 0.600 Ω.
What force must be applied to the rod to keep the speed constant?
A) F = 0.075 N
B) F = 0.150 N
C) F = 0.300 N
D) F = 0.600 N
E) F = 1.00 N
F) F = 2.40 N`, ["B"]],
  ["num", "single", `A battery with emf 12.0 V and internal resistance 0.500 Ω is connected to two resistors in parallel, 4.00 Ω and 6.00 Ω.
What power is dissipated in the 6.00 Ω resistor?
A) P = 8.64 W
B) P = 16.4 W
C) P = 24.0 W
D) P = 24.7 W
E) P = 41.1 W
F) Don't know`, ["B"]],
  ["stat", "multiple", `A monatomic ideal gas at pressure p and volume V expands at constant pressure until its volume is 2V.
Which statements are correct?
A) The work done by the gas is pV.
B) The internal energy of the gas increases by (3/2)pV.
C) The heat added to the gas is (5/2)pV.
D) The heat added to the gas is equal to the work done by the gas.
E) The internal energy of the gas is unchanged.
F) The absolute temperature of the gas doubles.
G) The heat added to the gas is (3/2)pV.
H) The work done by the gas is 2pV.
I) Don't know`, ["A","B","C","F"]],
  ["num", "single", `0.500 kg of ice at −10.0 °C is put into 2.00 kg of water at 40.0 °C in a well-insulated container. For ice c = 2100 J/(kg·K), for water c = 4186 J/(kg·K), and the latent heat of fusion is 334 kJ/kg.
What is the final temperature when equilibrium has been reached?
A) T = 15.0 °C
B) T = 16.0 °C
C) T = 18.8 °C
D) T = 31.0 °C
E) T = 32.0 °C
F) Don't know`, ["A"]],
  ["num", "single", `A planet has mass 6.40×10²³ kg and radius 3.40×10⁶ m. G = 6.674×10⁻¹¹ N·m²/kg².
What is the escape speed from the surface of the planet?
A) v = 1.77 km/s
B) v = 2.50 km/s
C) v = 3.54 km/s
D) v = 5.01 km/s
E) v = 7.09 km/s
F) v = 10.0 km/s
G) Don't know`, ["D"]],
  ["num", "single", `A car of mass 1500 kg drives up a straight road with a constant slope of 6.0° at a constant speed of 15.0 m/s. Air resistance and rolling resistance together amount to a constant force of 400 N. g = 9.82 m/s².
What power must the engine deliver to the wheels?
A) P = 6.00 kW
B) P = 23.1 kW
C) P = 26.1 kW
D) P = 29.1 kW
E) P = 36.4 kW
F) P = 226 kW
G) Don't know`, ["D"]],
  ["num", "single", `A 6.00 μF capacitor is charged to 50.0 V and then disconnected from the source. It is then connected, with correct polarity, to an uncharged 3.00 μF capacitor.
How much electric energy is lost (turned into other forms) in the process?
A) 0 mJ
B) 1.25 mJ
C) 2.50 mJ
D) 3.75 mJ
E) 5.00 mJ
F) 7.50 mJ`, ["C"]],
  ["num", "single", `A block of mass 0.500 kg is attached to a horizontal spring with spring constant 200 N/m and oscillates on a frictionless surface with amplitude 8.00 cm.
What is the speed of the block when it is 4.00 cm from the equilibrium position?
A) v = 0.69 m/s
B) v = 0.80 m/s
C) v = 1.13 m/s
D) v = 1.39 m/s
E) v = 1.60 m/s
F) v = 1.79 m/s
G) Don't know`, ["D"]],
  ["stat", "multiple", `A heat engine takes 800 J of heat from a reservoir at 500 K in each cycle and gives off 560 J to a reservoir at 300 K.
Which statements are correct?
A) The efficiency of the engine is 30 %.
B) The efficiency of the engine is 70 %.
C) The Carnot efficiency for these two reservoirs is 40 %.
D) The engine violates the second law of thermodynamics.
E) The entropy of the two reservoirs together increases by about 0.27 J/K per cycle.
F) The engine does 240 J of work per cycle.
G) The engine could have an efficiency above 40 %.
H) The entropy of the cold reservoir decreases in each cycle.
I) Don't know`, ["A","C","E","F"]],
  ["num", "single", `A heat pump delivers heat to a house at the rate of 6.00 kW and uses an electric power of 1.50 kW.
At what rate is heat taken from the cold surroundings?
A) 1.50 kW
B) 3.00 kW
C) 4.50 kW
D) 6.00 kW
E) 7.50 kW
F) 9.00 kW`, ["C"]],
  ["num", "multiple", `An electron (m = 9.109×10⁻³¹ kg, e = 1.602×10⁻¹⁹ C) moves with speed 3.00×10⁶ m/s perpendicular to a homogeneous magnetic field of 0.0200 T.
In the following, r is the radius of its circular path and T is the time for one revolution.
What are r and T?
A) r = 0.427 mm
B) r = 0.853 mm
C) r = 1.71 mm
D) T = 0.893 ns
E) T = 1.79 ns
F) T = 3.57 ns
G) Don't know`, ["B","E"]],
  ["stat", "multiple", `Two carts of mass M and 2M rest on a frictionless horizontal track with a compressed light spring between them. The spring is released and the carts move apart.
Which statements are correct?
A) The two carts have momenta of equal magnitude.
B) The heavier cart has the larger speed.
C) The lighter cart has twice the speed of the heavier cart.
D) The lighter cart gets two thirds of the kinetic energy.
E) The two carts get the same kinetic energy.
F) The total momentum of the two carts is nonzero after the release.
G) The heavier cart gets two thirds of the kinetic energy.
H) The total kinetic energy after the release equals the energy that was stored in the spring.
I) Don't know`, ["A","C","D","H"]],
  ["sym", "single", `A car of mass m drives with constant speed v over the top of a circular hill with radius R. The road surface is the arc of the circle.
What is the magnitude of the normal force from the road on the car at the top of the hill?
A) N = mg + mv²/R
B) N = m(g − v²/R)
C) N = mv²/R
D) N = mg
E) N = m(v²/R − g)
F) N = 2mg
G) N = mgv²/R
H) Don't know`, ["B"]],
  ["num", "multiple", `A stone is thrown vertically upwards with speed 8.00 m/s from a balcony 12.0 m above the ground. Air resistance is neglected, and g = 9.82 m/s².
In the following, t is the time from the throw until the stone hits the ground, and v is the speed of the stone just before it hits the ground.
What are t and v?
A) t = 1.56 s
B) t = 1.63 s
C) t = 2.58 s
D) v = 15.4 m/s
E) v = 17.3 m/s
F) v = 23.4 m/s
G) Don't know`, ["C","E"]],
  ["sym", "multiple", `In a model, the quantities g (an acceleration), L (a length) and v (a speed) are used.
Which of the following combinations have the dimension of time?
A) L/v
B) v/g
C) √(L/g)
D) L/g
E) v²/g
F) √(g/L)
G) g/v
H) vL/g`, ["A","B","C"]],
];
/* Sixty-third set (hold-out, 2026-12-20): 25 electricity and magnetism statement questions in real exam wording, written blind after the capacitor, bulb and point charge models (keys checked independently, 25 of 25 agreed). Blind 1 right, 1 wrong; after the fixes 5 right, 0 wrong. */
const E63 = [
  ["num", "multiple", `Two point charges, +3.0 nC and −3.0 nC, are placed 20 cm apart in vacuum. The point M lies midway between them.
Which statements are correct?
A) The electric potential at M is zero.
B) The electric field at M is zero.
C) The electric field at M points toward the negative charge.
D) The electric field at M points toward the positive charge.
E) The magnitude of the electric field at M is 2.7×10³ N/C.
F) The magnitude of the electric field at M is 5.4×10³ N/C.
G) Bringing a positive test charge from infinity to M requires positive work.
H) Don't know`, ["A","C","F"]],
  ["stat", "multiple", `A parallel-plate capacitor with vacuum between the plates is charged by a battery, and the battery is then disconnected. Afterwards the plates are pulled apart until the separation is twice as large.
Which statements are correct?
A) The charge on the plates is unchanged.
B) The capacitance is doubled.
C) The voltage across the plates is doubled.
D) The electric field between the plates is halved.
E) The electric field between the plates is unchanged.
F) The stored energy is doubled.
G) The stored energy is halved.
H) The stored energy is unchanged.`, ["A","C","E","F"]],
  ["stat", "single", `Two identical light bulbs, A and B, are connected in series to an ideal battery. A thick wire is then connected directly across bulb B. Assume the resistance of each bulb is constant.
Which statement is correct?
A) Bulb A becomes dimmer and bulb B goes out.
B) Bulb A becomes brighter and bulb B goes out.
C) Both bulbs become brighter.
D) Both bulbs are unchanged.
E) Bulb A goes out and bulb B stays lit.
F) The current drawn from the battery is halved.
G) The current drawn from the battery is unchanged.
H) Both bulbs go out.
I) Don't know`, ["B"]],
  ["stat", "multiple", `A proton and an electron enter the same region with a uniform magnetic field with the same speed, perpendicular to the field. Neglect gravity and the interaction between the particles.
Which statements are correct?
A) Both particles move on circles with the same radius.
B) The proton moves on the circle with the larger radius.
C) The electron circulates with the larger angular frequency.
D) Both particles circulate in the same sense.
E) The particles circulate in opposite senses.
F) The magnetic force increases the speed of both particles.
G) The kinetic energy of each particle stays constant.
H) The proton has the shorter period of revolution.`, ["B","C","E","G"]],
  ["num", "multiple", `A straight wire of length 5.0 cm carries a current of 3.0 A in a uniform magnetic field of 0.40 T. The wire makes an angle of 30° with the field direction.
Which statements are correct?
A) The magnetic force on the wire has the magnitude 30 mN.
B) The magnetic force on the wire has the magnitude 60 mN.
C) The magnetic force on the wire has the magnitude 52 mN.
D) The magnetic force is zero if the wire is parallel to the field.
E) The magnetic force is directed along the wire.
F) The magnetic force is perpendicular to both the wire and the field.
G) The magnitude of the force doubles if the angle is changed to 60°.
H) The force is unchanged if the current is doubled and the length is halved.
I) Don't know`, ["A","D","F","H"]],
  ["stat", "multiple", `A strong cylindrical magnet is dropped from rest into a long vertical copper pipe. The magnet does not touch the pipe wall.
Which of the following are true?
A) Eddy currents in the pipe exert a force on the magnet that opposes its motion.
B) The magnet falls with the acceleration g all the way down.
C) The magnet eventually reaches a constant terminal speed.
D) At terminal speed the net force on the magnet is zero.
E) At terminal speed the loss of gravitational potential energy is converted into thermal energy in the pipe.
F) The magnet would fall in exactly the same way in a plastic pipe.
G) The pipe becomes permanently magnetized.`, ["A","C","D","E"]],
  ["num", "single", `A copper wire has the resistance 2.0 Ω. The wire is drawn out uniformly to three times its original length. The volume of the copper and its resistivity are unchanged.
Which statement is correct?
A) The resistance of the wire is now 0.22 Ω.
B) The resistance of the wire is now 0.67 Ω.
C) The resistance of the wire is now 2.0 Ω.
D) The resistance of the wire is now 6.0 Ω.
E) The resistance of the wire is now 18 Ω.
F) The resistance of the wire is now 54 Ω.
G) The resistivity of the copper has increased ninefold.
H) Don't know`, ["E"]],
  ["num", "multiple", `A battery with the emf 12 V and the internal resistance 1.0 Ω is connected to an external resistor of 5.0 Ω.
Which statements are correct?
A) The current in the circuit is 2.0 A.
B) The current in the circuit is 2.4 A.
C) The terminal voltage of the battery is 12 V.
D) The terminal voltage of the battery is 10 V.
E) The power dissipated in the external resistor is 20 W.
F) The power dissipated in the internal resistance is 4.0 W.
G) The power dissipated in the external resistor is 29 W.
H) The battery delivers a total of 20 W.`, ["A","D","E","F"]],
  ["stat", "multiple", `Two equal positive point charges are held at rest a distance d apart in vacuum and are then released at the same time. Nothing else acts on them.
Which statements are correct?
A) The total momentum of the two charges stays zero.
B) The electric potential energy of the system decreases as they move apart.
C) The acceleration of each charge is constant.
D) The total mechanical energy of the system increases as they move apart.
E) If the charges have different masses, the lighter one ends up with the greater speed.
F) If the charges have different masses, both end up with the same kinetic energy.
G) The force on one charge has the same magnitude as the force on the other.
H) The charges reach a maximum speed at a finite separation and then slow down.
I) Don't know`, ["A","B","E","G"]],
  ["num", "multiple", `A 2.0 μF capacitor and an 8.0 μF capacitor are connected in series to a 50 V source.
Which statements are correct?
A) The equivalent capacitance is 10 μF.
B) The equivalent capacitance is 1.6 μF.
C) Each capacitor carries the charge 80 μC.
D) The voltage across the 2.0 μF capacitor is 10 V.
E) The voltage across the 2.0 μF capacitor is 40 V.
F) The charge on the 8.0 μF capacitor is 320 μC.
G) The total energy stored is 2.0 mJ.
H) More energy is stored in the 8.0 μF capacitor than in the 2.0 μF capacitor.`, ["B","C","E","G"]],
  ["num", "multiple", `A horizontal metal rod of length 0.50 m slides with the constant speed 4.0 m/s along two horizontal conducting rails in a uniform vertical magnetic field of 0.30 T. The rails are connected at one end, and the total resistance of the closed circuit is 0.60 Ω. Friction can be ignored.
Which statements are correct?
A) The induced emf is 0.60 V.
B) The induced emf is 1.2 V.
C) The induced current is 1.0 A.
D) The magnetic force on the rod is 0.15 N and opposes the motion.
E) The magnetic force on the rod is 0.15 N and points in the direction of motion.
F) An external force doing work at the rate 0.60 W is needed to maintain the speed.
G) No external force is needed because the speed is constant.
H) The external force needed would double if the magnetic field were doubled.
I) Don't know`, ["A","C","D","F"]],
  ["num", "single", `A long solenoid has 800 turns per metre and carries a current of 2.5 A. Use μ₀ = 4π×10⁻⁷ T·m/A.
Which statement is correct?
A) The magnetic field inside the solenoid is 2.5 mT.
B) The magnetic field inside the solenoid is 5.0 mT.
C) The magnetic field inside the solenoid is strongest near the ends and weakest in the middle.
D) The magnetic field outside the solenoid is as strong as the field inside.
E) Halving the number of turns per metre while doubling the current doubles the field.
F) Stretching the solenoid to twice its length with the same number of turns doubles the field.`, ["A"]],
  ["stat", "multiple", `A point charge +Q is placed at the centre of a hollow, electrically neutral, conducting spherical shell with inner radius a and outer radius b.
Which statements are correct?
A) The inner surface of the shell carries the charge −Q.
B) The outer surface of the shell carries the charge +Q.
C) The electric field inside the conducting material of the shell is zero.
D) The inner surface of the shell carries the charge +Q.
E) The electric field outside the shell is zero.
F) The electric field between the point charge and the inner surface is zero.
G) The shell has the net charge +Q.
H) Don't know`, ["A","B","C"]],
  ["num", "single", `A long straight wire carries the current 12 A. Use μ₀ = 4π×10⁻⁷ T·m/A.
Which statement is correct about the magnetic field at the distance 3.0 cm from the wire?
A) The magnitude of the field is 8.0×10⁻⁵ T.
B) The magnitude of the field is 1.6×10⁻⁴ T.
C) The field lines are straight lines parallel to the wire.
D) The magnitude of the field at 6.0 cm from the wire is 2.0×10⁻⁵ T.
E) A second parallel wire with current in the same direction is repelled by the first wire.
F) A second parallel wire with current in the opposite direction is attracted to the first wire.
G) The field is directed along the wire.
H) Don't know`, ["A"]],
  ["num", "multiple", `A 2.0 μF capacitor, initially uncharged, is connected in series with a 500 kΩ resistor to an ideal 6.0 V battery at t = 0.
Which statements are correct?
A) The time constant of the circuit is 1.0 s.
B) The time constant of the circuit is 1.0 ms.
C) The current immediately after the connection is 12 μA.
D) The current immediately after the connection is zero.
E) The final charge on the capacitor is 12 μC.
F) After one time constant the voltage across the capacitor is 6.0 V.
G) After one time constant the voltage across the capacitor is 3.8 V.
H) The current increases with time while the capacitor charges.`, ["A","C","E","G"]],
  ["stat", "multiple", `The north pole of a bar magnet is pushed toward a circular conducting ring. The axis of the magnet is perpendicular to the plane of the ring and passes through its centre. The ring is looked at from the side where the magnet is.
Which statements are correct?
A) The ring is attracted by the magnet.
B) The ring is repelled by the magnet.
C) The induced current in the ring is counter-clockwise.
D) The induced current in the ring is clockwise.
E) No current is induced because the magnet does not touch the ring.
F) The induced current stops when the magnet stops moving.
G) The magnitude of the induced current is independent of the speed of the magnet.
H) The work done in pushing the magnet is converted into thermal energy in the ring.
I) Don't know`, ["B","C","F","H"]],
  ["num", "multiple", `Three resistors of 6.0 Ω, 12 Ω and 4.0 Ω are connected in parallel to an ideal 12 V battery.
Which statements are correct?
A) The equivalent resistance is 22 Ω.
B) The equivalent resistance is 2.0 Ω.
C) The current in the 4.0 Ω resistor is 3.0 A.
D) The same current flows through all three resistors.
E) The voltage across each resistor is 12 V.
F) The 6.0 Ω resistor dissipates the most power.
G) The total power dissipated is 72 W.
H) If the 12 Ω resistor is removed, the current in the other two resistors is unchanged.
I) Don't know`, ["B","C","E","G","H"]],
  ["num", "multiple", `An electron is released from rest at the negative plate of a parallel-plate arrangement. The plates are 2.0 cm apart in vacuum, and the voltage between them is 400 V. Use e = 1.602×10⁻¹⁹ C and me = 9.11×10⁻³¹ kg.
Which statements are correct?
A) The electric field between the plates is 2.0×10⁴ V/m.
B) The electric field between the plates is 200 V/m.
C) The electron gains the kinetic energy 400 eV when it reaches the positive plate.
D) The electron gains the kinetic energy 800 eV when it reaches the positive plate.
E) The electron reaches the positive plate with the speed 8.4×10⁶ m/s.
F) The electron reaches the positive plate with the speed 1.2×10⁷ m/s.
G) The electron moves toward lower electric potential.
H) The acceleration of the electron is constant while it crosses the gap.`, ["A","C","F","H"]],
  ["sym", "multiple", `A particle with mass m and charge q enters a region with a uniform magnetic field B with the speed v perpendicular to the field. Only the magnetic force acts on the particle.
Which statements are correct?
A) The radius of the circular path is r = mv/(qB).
B) The radius of the circular path is r = qB/(mv).
C) The radius of the path doubles if the speed is doubled.
D) The period of revolution is T = 2πm/(qB).
E) The period of revolution doubles if the speed is doubled.
F) The magnitude of the magnetic force is F = qvB².
G) The kinetic energy can be written K = q²B²r²/(2m).
H) Don't know`, ["A","C","D","G"]],
  ["sym", "multiple", `A parallel-plate capacitor has plate area A and plate separation d. It is connected to a battery with the voltage V and kept connected. A dielectric with relative permittivity κ is then inserted so that it fills the gap completely.
Which statements are correct?
A) The capacitance is C = κε₀A/d.
B) The capacitance is C = ε₀A/(κd).
C) The charge on the plates is Q = κε₀AV/d.
D) The electric field between the plates is E = V/(κd).
E) The electric field between the plates is E = V/d.
F) The stored energy is U = κε₀AV²/(2d).
G) The stored energy is U = κε₀AV²/d.
H) The stored energy is U = ε₀AV²/(2κd).`, ["A","C","E","F"]],
  ["sym", "multiple", `A flat circular coil with N turns and radius r lies perpendicular to a uniform magnetic field B(t) = B₀ sin(ωt). The magnitude of the induced emf is ε(t).
Which of the following are true?
A) The maximum value of the emf is Nπr²B₀ω.
B) The maximum value of the emf is 2πrNB₀ω.
C) The emf is largest at the times when B is zero.
D) The emf is zero at the times when B has its maximum value.
E) The emf is largest at the times when B has its maximum value.
F) Doubling the frequency doubles the maximum emf.
G) Doubling the radius doubles the maximum emf.
H) Doubling the number of turns leaves the maximum emf unchanged.
I) Don't know`, ["A","C","D","F"]],
  ["sym", "multiple", `Two positive point charges, each with the charge q, are placed on the x-axis at x = −a and x = +a in vacuum. The point P lies on the y-axis at (0, y) with y > 0. Let k = 1/(4πε₀).
Which statements are correct?
A) The electric potential at the origin is 2kq/a.
B) The electric potential at the origin is zero.
C) The electric field at the origin is zero.
D) The magnitude of the electric field at the origin is 2kq/a².
E) The magnitude of the electric field at P is 2kqy/(a² + y²)^(3/2).
F) The magnitude of the electric field at P is 2kq/(a² + y²).
G) The electric field at P has no x-component.`, ["A","C","E","G"]],
  ["stat", "multiple", `An isolated solid conductor of irregular shape carries the net charge Q and is in electrostatic equilibrium.
Which statements are correct?
A) All the excess charge lies on the surface of the conductor.
B) The electric field inside the conducting material is zero.
C) The whole conductor is at the same electric potential.
D) The electric field at the surface is parallel to the surface.
E) The surface charge density is the same everywhere on the surface.
F) The surface charge density is greatest where the surface is most sharply curved.
G) Charges inside the material keep moving to maintain the equilibrium.
H) Don't know`, ["A","B","C","F"]],
  ["num", "single", `A point charge of 3.0 μC is moved by the electric field from point A, where the potential is 200 V, to point B, where the potential is 50 V.
Which statement is correct?
A) The electric potential energy of the charge decreases by 450 μJ.
B) The electric potential energy of the charge increases by 450 μJ.
C) The electric potential energy of the charge decreases by 750 μJ.
D) The work done by the electric field is −450 μJ.
E) The charge gains the kinetic energy 750 μJ if only the electric force acts on it.
F) The charge has moved toward a region of higher potential.
G) The work done by the field depends on the path taken between A and B.`, ["A"]],
  ["num", "multiple", `A flat coil with N = 50 turns and the area 0.020 m² carries the current 0.40 A. It is placed in a uniform magnetic field of 0.25 T with the plane of the coil parallel to the field.
Which statements are correct?
A) The magnetic moment of the coil is 0.40 A·m².
B) The torque on the coil is 0.10 N·m.
C) The torque on the coil is zero.
D) The torque on the coil is 2.0×10⁻³ N·m.
E) The net force on the coil is zero.
F) The torque tends to rotate the coil so that its normal vector aligns with the field.
G) The torque would be zero if the plane of the coil were perpendicular to the field.
H) If the plane of the coil made an angle of 30° with the field, the torque would be 0.050 N·m.
I) Don't know`, ["A","B","E","F","G"]],
];
/* Sixty-fourth set (2026-12-20): 25 magnetism and induction questions inside the syllabus, real exam wording; blind 10 right, 0 wrong */
const E64 = [
  ["num", "single", `A proton starts from rest and is accelerated through a potential difference of 2000 V. It then enters a region with a uniform magnetic field of 0.050 T perpendicular to its velocity. The mass of the proton is 1.673×10⁻²⁷ kg and its charge is 1.602×10⁻¹⁹ C.
What is the radius of the circular path of the proton?
A) r = 3.2 cm
B) r = 6.5 cm
C) r = 9.1 cm
D) r = 12.9 cm
E) r = 18.3 cm
F) r = 25.9 cm
G) r = 36.6 cm
H) Don't know`, ["D"]],
  ["stat", "multiple", `A charged particle moves in a region with a uniform magnetic field. At one moment its velocity is perpendicular to the field.
Which of the following statements are correct?
A) The magnetic force does no work on the particle.
B) The kinetic energy of the particle increases as it moves around its circle.
C) The period of the circular motion does not depend on the speed of the particle (non-relativistic).
D) If the speed is doubled, the period of the circular motion is doubled.
E) If the speed is doubled, the radius of the circular path is doubled.
F) The magnetic force is parallel to the velocity of the particle.
G) If the velocity had been parallel to the field, the particle would have moved in a straight line.
H) If the field strength is doubled, the radius of the circular path is doubled.
I) Don't know`, ["A","C","E","G"]],
  ["num", "multiple", `In a velocity selector, ions pass through a region with a uniform electric field of 3.0×10⁴ V/m and a perpendicular uniform magnetic field of 0.15 T. The fields are also perpendicular to the velocity of the ions. Ions that are not deflected leave the selector and enter a second region where only the magnetic field of 0.15 T is present, perpendicular to their velocity. The ions have charge +e = 1.602×10⁻¹⁹ C and mass 40 u, where 1 u = 1.66×10⁻²⁷ kg.
What is the speed of the ions that pass undeflected through the selector, and what is the radius of their circular path in the second region?
A) v = 5.0×10⁻⁶ m/s
B) v = 4.5×10³ m/s
C) v = 1.0×10⁵ m/s
D) v = 2.0×10⁵ m/s
E) v = 4.0×10⁵ m/s
F) r = 0.28 m
G) r = 0.55 m
H) r = 1.1 m
I) Don't know`, ["D","G"]],
  ["num", "multiple", `A straight copper wire lies horizontally in the east–west direction. It has a mass per unit length of 0.012 kg/m. A uniform horizontal magnetic field of 0.060 T points towards the north. Use g = 9.82 m/s².
What current is needed to make the wire float freely in the air, and in which direction must the current flow?
A) I = 0.20 A
B) I = 0.98 A
C) I = 1.96 A
D) I = 3.93 A
E) I = 19.6 A
F) The current flows towards the east
G) The current flows towards the west
H) Don't know`, ["C","F"]],
  ["num", "single", `A rectangular coil has 50 turns and the sides 4.0 cm and 6.0 cm. It carries a current of 0.80 A and is placed in a uniform magnetic field of 0.30 T. The normal to the plane of the coil makes an angle of 30° with the field.
What is the magnitude of the torque on the coil?
A) τ = 0.29 mN·m
B) τ = 7.2 mN·m
C) τ = 14.4 mN·m
D) τ = 24.9 mN·m
E) τ = 28.8 mN·m
F) τ = 57.6 mN·m
G) Don't know`, ["C"]],
  ["stat", "multiple", `A rigid current-carrying loop is placed in a uniform magnetic field.
Which of the following statements are correct?
A) The net force on the loop is zero.
B) The torque on the loop is largest when the plane of the loop is parallel to the field.
C) The torque on the loop is zero when the normal to the loop is parallel or antiparallel to the field.
D) If the current is doubled, the torque at a fixed orientation is doubled.
E) The magnetic moment of the loop lies in the plane of the loop.
F) The torque tends to rotate the loop until its magnetic moment points opposite to the field.
G) The net force on the loop is non-zero because the forces on opposite sides are in different directions.
H) Don't know`, ["A","B","C","D"]],
  ["num", "single", `Two long straight parallel wires are 10.0 cm apart in vacuum. They carry currents of 5.0 A and 8.0 A in the same direction.
At what distance from the wire carrying 5.0 A, on the line between the wires, is the total magnetic field zero?
A) 1.9 cm
B) 3.8 cm
C) 5.0 cm
D) 6.2 cm
E) 7.7 cm
F) Don't know`, ["B"]],
  ["sym", "multiple", `Two long straight parallel wires are a distance d apart. One carries a current I and the other a current 2I in the opposite direction.
What is the magnitude of the force per unit length between the wires, and how do the wires interact?
A) F/L = μ₀I²/(2πd)
B) F/L = μ₀I²/(πd)
C) F/L = 2μ₀I²/(πd)
D) F/L = 3μ₀I²/(2πd)
E) The wires attract each other
F) The wires repel each other
G) Don't know`, ["B","F"]],
  ["num", "single", `A long solenoid has a length of 0.50 m and 400 turns. It carries a current of 3.0 A.
What is the magnitude of the magnetic field at the centre of the solenoid?
A) B = 0.30 mT
B) B = 1.5 mT
C) B = 3.0 mT
D) B = 6.0 mT
E) B = 9.5 mT
F) Don't know`, ["C"]],
  ["num", "single", `A circular coil of 20 turns has a radius of 5.0 cm and carries a current of 2.0 A.
What is the magnitude of the magnetic field at the centre of the coil?
A) B = 0.025 mT
B) B = 0.25 mT
C) B = 0.50 mT
D) B = 1.0 mT
E) B = 1.6 mT
F) B = 3.2 mT`, ["C"]],
  ["num", "multiple", `A circular loop of radius 8.0 cm and resistance 0.50 Ω lies in a uniform magnetic field perpendicular to the plane of the loop. The field increases uniformly from 0.20 T to 0.80 T in 0.30 s.
What are the induced emf and the induced current in the loop?
A) ε = 10 mV
B) ε = 20 mV
C) ε = 40 mV
D) ε = 80 mV
E) I = 20 mA
F) I = 80 mA
G) I = 0.16 A
H) Don't know`, ["C","F"]],
  ["num", "multiple", `A metal rod of length 0.30 m slides with the constant speed 4.0 m/s along two horizontal conducting rails. The rails are connected at one end by a resistor of 2.0 Ω, and the rod stays perpendicular to the rails. A uniform vertical magnetic field of 0.50 T is present. The resistance of the rod and the rails can be ignored.
What is the induced emf, and what is the magnitude of the force needed to keep the rod moving at constant speed?
A) ε = 0.15 V
B) ε = 0.60 V
C) ε = 1.2 V
D) F = 0.023 N
E) F = 0.045 N
F) F = 0.090 N
G) F = 0.15 N
H) Don't know`, ["B","E"]],
  ["stat", "multiple", `A bar magnet is pushed with its north pole first towards a fixed copper ring. The axis of the magnet coincides with the axis of the ring. The ring is observed from the side where the magnet comes from.
Which of the following statements are correct while the magnet approaches?
A) The induced current in the ring is counter-clockwise.
B) The ring is repelled by the magnet.
C) The induced current is zero because the magnet does not touch the ring.
D) The induced current is larger if the magnet is moved faster.
E) If the magnet is pulled away again, the induced current has the opposite direction.
F) The magnetic field of the induced current at the centre of the ring points in the same direction as the field of the magnet.
G) The ring is attracted by the magnet.
H) Don't know`, ["A","B","D","E"]],
  ["stat", "multiple", `A square conducting loop moves with constant speed v to the right in the plane of the paper. It enters a region where the uniform magnetic field points into the paper, moves completely inside this region and then leaves it on the other side. The region is wider than the loop. Clockwise and counter-clockwise refer to the view of the paper.
Which of the following statements are correct?
A) While the loop is entering the field region, the induced current is counter-clockwise.
B) While the loop is completely inside the field region, there is no induced current.
C) While the loop is leaving the field region, the induced current is clockwise.
D) While the loop is entering, the net magnetic force on the loop points in the direction of motion.
E) While the loop is entering, an external force is needed to keep the speed constant.
F) While the loop is completely inside the field region, the net magnetic force on it points against the motion.
G) The magnitude of the induced current while the loop enters does not depend on v.
H) Don't know`, ["A","B","C","E"]],
  ["sym", "single", `A particle of mass m and charge q enters a uniform magnetic field B with the speed v. The velocity makes an angle θ with the direction of the field. The particle then moves along a helix.
What is the pitch p of the helix, i.e. the distance travelled along the field direction during one revolution?
A) p = 2πmv sinθ/(qB)
B) p = 2πmv cosθ/(qB)
C) p = πmv cosθ/(qB)
D) p = mv cosθ/(qB)
E) p = 2πmv/(qB)
F) p = 2πqBv cosθ/m
G) Don't know`, ["B"]],
  ["num", "single", `A generator has a coil with 200 turns and area 0.020 m². The coil rotates at 1500 revolutions per minute about an axis perpendicular to a uniform magnetic field of 0.15 T.
What is the maximum emf induced in the coil?
A) ε = 0.60 V
B) ε = 15.0 V
C) ε = 47.1 V
D) ε = 94.2 V
E) ε = 188 V
F) ε = 900 V`, ["D"]],
  ["stat", "multiple", `Two singly charged ions, X with mass 16 u and Y with mass 25 u, start from rest and are accelerated through the same potential difference. They then enter the same uniform magnetic field perpendicular to their velocities and move along circular paths.
Which of the following statements are correct?
A) The two ions have the same kinetic energy when they enter the field.
B) The ion X has the higher speed.
C) The ion X moves along the circle with the larger radius.
D) The ratio of the radii is r_Y/r_X = 25/16.
E) The ratio of the radii is r_Y/r_X = 5/4.
F) The two ions have the same period of revolution.
G) The ion Y needs more time for half a circle.
H) Don't know`, ["A","B","E","G"]],
  ["num", "multiple", `A long straight wire carries a current of 25 A. An electron moves with the speed 3.0×10⁶ m/s parallel to the wire at a distance of 4.0 cm from it. The charge of the electron is 1.602×10⁻¹⁹ C.
What is the magnetic field from the wire at the position of the electron, and what is the magnitude of the magnetic force on the electron?
A) B = 63 μT
B) B = 125 μT
C) B = 393 μT
D) B = 786 μT
E) F = 3.0×10⁻¹⁷ N
F) F = 6.0×10⁻¹⁷ N
G) F = 1.9×10⁻¹⁶ N
H) F = 3.8×10⁻¹⁶ N
I) Don't know`, ["B","F"]],
  ["num", "multiple", `A circular loop of radius 5.0 cm and resistance 0.20 Ω lies in a uniform magnetic field that is perpendicular to the plane of the loop. The field points towards an observer who looks at the loop, and its magnitude decreases as B(t) = 0.50 T − (0.20 T/s)·t.
Which of the following statements are correct?
A) The magnitude of the induced emf is 1.6 mV.
B) The induced current is 7.9 mA.
C) The induced current is 31 mA.
D) The induced current is clockwise as seen by the observer.
E) The induced emf decreases linearly with time.
F) The induced emf would be four times larger if the radius were twice as large.
G) The induced emf is zero at the moment when B passes through zero.
H) Don't know`, ["A","B","F"]],
  ["num", "single", `A metal rod of length 0.80 m rotates with the frequency 5.0 Hz about one of its ends. The rod lies in a plane perpendicular to a uniform magnetic field of 0.30 T.
What is the emf between the two ends of the rod?
A) ε = 0.48 V
B) ε = 1.5 V
C) ε = 3.0 V
D) ε = 3.8 V
E) ε = 6.0 V
F) Don't know`, ["C"]],
  ["stat", "multiple", `Two long straight parallel wires, 1 and 2, carry currents in the same direction. The current in wire 1 is twice as large as the current in wire 2.
Which of the following statements are correct?
A) The wires attract each other.
B) The force from wire 1 on wire 2 is twice as large in magnitude as the force from wire 2 on wire 1.
C) The magnetic field from wire 1 at the position of wire 2 is twice as large as the field from wire 2 at the position of wire 1.
D) The magnetic forces on the two wires have equal magnitudes.
E) If the current in wire 2 is reversed, the wires repel each other.
F) At a point midway between the wires the net magnetic field is zero.
G) If the distance between the wires is halved, the force per unit length is quadrupled.
H) Don't know`, ["A","C","D","E"]],
  ["num", "single", `An electron moves in a circle in a uniform magnetic field of 0.020 T perpendicular to its velocity. The mass of the electron is 9.109×10⁻³¹ kg and its charge magnitude is 1.602×10⁻¹⁹ C.
What is the time for one revolution of the electron?
A) T = 0.28 ns
B) T = 0.89 ns
C) T = 1.79 ns
D) T = 3.57 ns
E) T = 11.2 ns
F) Don't know`, ["C"]],
  ["stat", "multiple", `Which of the following statements about magnetic fields from currents are correct?
A) Inside a long solenoid, far from its ends, the magnetic field is approximately uniform.
B) The field inside a long solenoid becomes larger if the radius of the solenoid is increased, with the same number of turns per metre and the same current.
C) Doubling the number of turns per metre of a long solenoid doubles the field inside it, at the same current.
D) A long solenoid with 1000 turns per metre carrying 2.0 A has a field of about 2.5 mT inside.
E) The magnetic field of a long straight wire is proportional to 1/r², where r is the distance from the wire.
F) The magnetic field lines around a long straight wire are circles centred on the wire.
G) The magnetic field lines around a long straight wire point radially outwards from the wire.
H) Don't know`, ["A","C","D","F"]],
  ["stat", "multiple", `A strong magnet is dropped through a long vertical copper tube. The tube is not magnetic.
Which of the following statements are correct?
A) The magnet reaches a terminal speed that is lower than the speed of free fall.
B) Eddy currents are induced in the wall of the tube.
C) Part of the mechanical energy of the magnet is converted to thermal energy in the tube.
D) The magnet falls with the acceleration g because copper is not magnetic.
E) The force on the magnet from the induced currents points upwards while the magnet moves down.
F) The force on the magnet from the induced currents does not depend on the speed of the magnet.
G) The induced currents pull the magnet downwards.
H) Don't know`, ["A","B","C","E"]],
  ["sym", "single", `A metal rod of mass m and length L slides without friction down two long vertical conducting rails. The rails are connected at the top by a resistor R, and the rod stays horizontal. A uniform horizontal magnetic field B is perpendicular to the plane of the rails. The resistance of the rod and the rails can be ignored, and g is the gravitational acceleration.
What is the terminal speed of the rod?
A) v = mgR/(BL)
B) v = mgR/(B²L²)
C) v = mgR/(2B²L²)
D) v = mgR/(B²L)
E) v = mg/(B²L²R)
F) v = B²L²/(mgR)
G) Don't know`, ["B"]],
];

/* Sixty-fifth set (2026-12-20): 25 thermodynamics questions inside the syllabus, real exam wording; blind 10 right, 2 wrong */
const F65 = [
  ["num", "single", `A 0.50 kg lump of ice at 0 °C is dropped into 2.0 kg of water at 40 °C in a thermally insulated container. Specific heat capacity of water 4190 J/(kg·K), latent heat of fusion of ice 334 kJ/kg. What is the final temperature of the mixture?
A) T = 0.0 °C
B) T = 8.1 °C
C) T = 16.1 °C
D) T = 20.1 °C
E) T = 32.0 °C
F) T = 40.0 °C
G) Don't know`, ["C"]],
  ["stat", "multiple", `Container A holds 2.0 mol of helium and container B holds 2.0 mol of nitrogen (N₂, rotation active, vibration negligible). The containers have the same volume and both gases are at 300 K. The molar masses are 4.0 g/mol and 28 g/mol. Which statements are correct?
A) The pressure is higher in A than in B.
B) The pressure is the same in A and B.
C) The rms speed of the helium atoms is about 2.6 times the rms speed of the nitrogen molecules.
D) The rms speed of the helium atoms is about 7.0 times the rms speed of the nitrogen molecules.
E) The mean translational kinetic energy per particle is greater in B because the molecules are heavier.
F) The internal energy of the gas in B is greater than the internal energy of the gas in A.
G) The internal energy is the same in A and B.
H) Don't know`, ["B","C","F"]],
  ["num", "multiple", `0.50 mol of an ideal gas expands isothermally at 300 K from 2.0 L to 6.0 L. R = 8.314 J/(mol·K). In the following, W is the work done by the gas and ΔU is the change in its internal energy. What are W and ΔU?
A) W = -1.37 kJ
B) W = 0.595 kJ
C) W = 1.37 kJ
D) W = 2.49 kJ
E) W = 3.74 kJ
F) ΔU = -1.37 kJ
G) ΔU = 0
H) ΔU = 1.37 kJ
I) Don't know`, ["C","G"]],
  ["stat", "multiple", `1200 J of heat flows directly from a large reservoir at 600 K to a large reservoir at 300 K. Nothing else is changed. Which of the following statements are correct?
A) The entropy of the hot reservoir decreases by 2.0 J/K.
B) The entropy of the cold reservoir increases by 4.0 J/K.
C) The total entropy change is zero because energy is conserved.
D) The total entropy change is +2.0 J/K.
E) The entropy of the cold reservoir increases by 2.0 J/K.
F) The entropy of the hot reservoir decreases by 4.0 J/K.
G) The process could run spontaneously in the opposite direction.
H) Don't know`, ["A","B","D"]],
  ["num", "multiple", `A wall of area 12 m² consists of a 0.20 m thick brick layer (k = 0.60 W/(m·K)) on the inside and a 0.10 m thick layer of insulation (k = 0.040 W/(m·K)) on the outside. The inside air is at 21 °C and the outside air is at -4 °C. The wall is in steady state and surface effects are ignored. In the following, P is the rate of heat flow through the wall and T is the temperature at the boundary between the brick and the insulation. What are P and T?
A) P = 53 W
B) P = 106 W
C) P = 120 W
D) P = 900 W
E) P = 1020 W
F) T = -1.1 °C
G) T = 8.5 °C
H) T = 18.1 °C
I) Don't know`, ["B","H"]],
  ["sym", "single", `An ideal (Carnot) heat pump keeps a house at the absolute temperature Th while the outside temperature is Tc. What is the ratio of the heat delivered to the house to the work supplied to the heat pump?
A) Tc/(Th − Tc)
B) Th/(Th − Tc)
C) (Th − Tc)/Th
D) (Th − Tc)/Tc
E) Th/Tc
F) Tc/Th
G) Th − Tc
H) Don't know`, ["B"]],
  ["num", "single", `A glowing steel ball of radius 0.15 m has the surface temperature 627 °C. It radiates as a black body (emissivity 1) and absorption from the surroundings is ignored. The Stefan–Boltzmann constant is 5.67×10⁻⁸ W/(m²·K⁴). What power does the ball radiate?
A) P = 2.48 kW
B) P = 2.63 kW
C) P = 5.26 kW
D) P = 10.5 kW
E) P = 21.0 kW
F) P = 42.1 kW
G) Don't know`, ["D"]],
  ["stat", "single", `A metal plate with a circular hole in the middle is heated uniformly. The material has the linear expansion coefficient α. Which statement is correct?
A) The hole gets smaller because the material expands inwards.
B) The diameter of the hole increases by the same fraction as any length on the plate.
C) The diameter of the hole is unchanged because there is no material in the hole.
D) The relative increase of the area of the hole is approximately αΔT.
E) The area of the hole is unchanged but the plate gets thicker.
F) The hole gets larger only if the plate is heated unevenly.
G) Don't know`, ["B"]],
  ["num", "multiple", `The molar mass of nitrogen (N₂) is 28.0 g/mol and R = 8.314 J/(mol·K). In the following, v is the rms speed of the molecules at 20 °C, and T is the temperature at which the rms speed is twice as large as at 20 °C. What are v and T?
A) v = 133 m/s
B) v = 295 m/s
C) v = 417 m/s
D) v = 511 m/s
E) v = 723 m/s
F) T = 40 °C
G) T = 586 K
H) T = 1.17×10³ K
I) T = 2.34×10³ K`, ["D","H"]],
  ["stat", "multiple", `A monatomic ideal gas expands slowly and adiabatically. Which of the following statements are correct?
A) No heat is exchanged between the gas and its surroundings.
B) The temperature of the gas decreases.
C) The internal energy of the gas is unchanged.
D) The work done by the gas equals the decrease of its internal energy.
E) The pressure falls less than it would in an isothermal expansion to the same volume.
F) The entropy of the gas increases.
G) The entropy of the gas is constant.
H) The product pV is constant.
I) Don't know`, ["A","B","D","G"]],
  ["num", "multiple", `A heat engine absorbs 2400 J per cycle from a reservoir at 500 K and rejects heat to a reservoir at 300 K. Its efficiency is 60 % of the Carnot efficiency for these temperatures. In the following, W is the work per cycle and Qc is the heat rejected per cycle. What are W and Qc?
A) W = 240 J
B) W = 576 J
C) W = 960 J
D) W = 1.44 kJ
E) Qc = 960 J
F) Qc = 1.44 kJ
G) Qc = 1.82 kJ
H) Qc = 2.16 kJ
I) Don't know`, ["B","G"]],
  ["stat", "multiple", `n moles of a monatomic ideal gas start in state 1 with pressure p0, volume V0 and temperature T0. In step 1 the gas is heated at constant volume until the pressure is 2p0. In step 2 the gas expands at constant pressure until the volume is 2V0. Which of the following statements are correct?
A) The temperature after step 2 is 4T0.
B) The temperature after step 2 is 3T0.
C) The gas does no work in step 1.
D) The gas does the work 2p0V0 in step 2.
E) The gas receives the heat 5/2 p0V0 in step 1.
F) The gas receives the heat 5 p0V0 in step 2.
G) The change of internal energy over the two steps is 3 p0V0.
H) Don't know`, ["A","C","D","F"]],
  ["num", "single", `A rigid 20.0 L container holds nitrogen at 2.00 atm and 20 °C. The container is heated to 150 °C. What is the pressure of the gas afterwards?
A) p = 1.39 atm
B) p = 2.00 atm
C) p = 2.89 atm
D) p = 5.77 atm
E) p = 7.50 atm
F) p = 15.0 atm
G) Don't know`, ["C"]],
  ["stat", "single", `1.0 mol of an ideal gas is initially in one half of a thermally insulated rigid container. The other half is evacuated. The partition is removed suddenly and the gas expands to fill the whole container. Which statement is correct?
A) The gas does work and its temperature decreases.
B) The gas does no work, its temperature is unchanged and its entropy increases.
C) The gas does no work, its temperature is unchanged and its entropy is unchanged.
D) The gas does no work, its temperature decreases and its entropy increases.
E) The gas does the work nRT ln 2 and its temperature is unchanged.
F) The gas does no work, its temperature is unchanged and its entropy decreases.
G) Don't know`, ["B"]],
  ["num", "single", `A 2.0 kW immersion heater is used to heat 1.5 kg of water from 20.0 °C to the boiling point 100 °C and then to boil away 0.20 kg of the water. No heat is lost to the surroundings. Specific heat capacity of water 4190 J/(kg·K), latent heat of vaporization 2.26 MJ/kg. How long does it take?
A) 3.77 min
B) 4.19 min
C) 7.96 min
D) 9.00 min
E) 15.9 min
F) Don't know`, ["C"]],
  ["stat", "multiple", `Several ideal gases are in thermal equilibrium at the same temperature T. Which of the following statements are correct? (Vibration is not excited.)
A) Monatomic and diatomic molecules have the same average translational kinetic energy.
B) The average total energy per molecule of a diatomic gas is 5/2 kT.
C) The average total energy per molecule of a monatomic gas is 5/2 kT.
D) Cp − Cv = R per mole for every ideal gas.
E) The molar heat capacity Cv of a diatomic gas is 7/2 R.
F) Heavier molecules have the same rms speed as lighter ones.
G) Don't know`, ["A","B","D"]],
  ["num", "single", `A refrigerator keeps its interior at 4.0 °C in a kitchen at 22.0 °C. It draws 85 W of electric power and removes 220 W of heat from the interior. What percentage of the Carnot coefficient of performance does it reach?
A) 6.5 %
B) 16.8 %
C) 21.9 %
D) 38.6 %
E) 259 %
F) Don't know`, ["B"]],
  ["sym", "single", `An object of mass m and constant specific heat capacity c is heated slowly from the absolute temperature T1 to T2 by contact with a series of reservoirs. What is the entropy change of the object?
A) ΔS = mc (T2 − T1)
B) ΔS = mc ln(T2/T1)
C) ΔS = mc (T2 − T1)/T1
D) ΔS = mc (T2 − T1)/T2
E) ΔS = mc (T2 − T1)/(T2 + T1)
F) ΔS = mc (T2² − T1²)/2
G) ΔS = mc (1/T1 − 1/T2)
H) Don't know`, ["B"]],
  ["stat", "multiple", `An inventor claims to have built a heat engine that works between reservoirs at 450 K and 270 K. In each cycle it absorbs 3.0 kJ, rejects 1.5 kJ and delivers 1.5 kJ of work. Which of the following statements are correct?
A) The engine violates the first law of thermodynamics.
B) The engine violates the second law of thermodynamics.
C) The maximum possible efficiency between these temperatures is 40 %.
D) The maximum possible efficiency between these temperatures is 60 %.
E) With 3.0 kJ absorbed per cycle, the maximum possible work is 1.2 kJ.
F) The claimed efficiency is 50 %.
G) The claim would be allowed if the engine absorbed 3.0 kJ, rejected 1.0 kJ and delivered 2.0 kJ.
H) Don't know`, ["B","C","E","F"]],
  ["num", "multiple", `2.0 mol of a diatomic ideal gas (rotation active, vibration negligible) is heated at constant pressure from 400 K to 700 K. R = 8.314 J/(mol·K). In the following, Q is the heat added to the gas and W is the work done by the gas. What are Q and W?
A) Q = 8.73 kJ
B) Q = 12.5 kJ
C) Q = 17.5 kJ
D) W = 2.49 kJ
E) W = 4.99 kJ
F) W = 12.5 kJ
G) Don't know`, ["C","E"]],
  ["stat", "single", `Which statement about why a vacuum flask keeps coffee hot for a long time is correct?
A) The vacuum between the walls prevents all heat transfer by radiation.
B) The silvered walls reflect most of the infrared radiation, and the vacuum prevents conduction and convection across the gap.
C) The vacuum has a very high thermal conductivity and spreads the heat evenly.
D) The silvering prevents conduction through the glass walls.
E) Convection in the vacuum is the main way heat escapes.
F) The coffee loses energy only by evaporation.
G) Don't know`, ["B"]],
  ["num", "single", `A steel bridge section is 50.0 m long at -15 °C. The linear expansion coefficient of steel is 12×10⁻⁶ K⁻¹. How much longer is the section at 35 °C?
A) 3.0 mm
B) 12 mm
C) 15 mm
D) 30. mm
E) 60. mm
F) 0.30 m
G) Don't know`, ["D"]],
  ["sym", "single", `n moles of a monatomic ideal gas at the absolute temperature T0 are heated at constant pressure until the volume has doubled. How much heat is added to the gas?
A) Q = 1/2 nRT0
B) Q = nRT0
C) Q = 3/2 nRT0
D) Q = 2 nRT0
E) Q = 5/2 nRT0
F) Q = 3 nRT0
G) Q = 7/2 nRT0
H) Q = 5 nRT0`, ["E"]],
  ["stat", "multiple", `A 0.20 kg piece of copper at 100 °C is dropped into 0.50 kg of water at 20 °C in an insulated container. Specific heat capacities: copper 385 J/(kg·K), water 4190 J/(kg·K). Which of the following statements are correct?
A) The heat lost by the copper equals the heat gained by the water.
B) The final temperature is 22.8 °C.
C) The final temperature is 60 °C.
D) The final temperature is closer to the initial temperature of the water than to that of the copper.
E) The temperature of the water rises by about 77 K.
F) The total entropy of the copper and the water decreases.
G) The total entropy of the copper and the water increases.
H) Don't know`, ["A","B","D","G"]],
  ["num", "single", `A person has a skin area of 1.6 m² and emissivity 0.95. The skin temperature is 33 °C and the walls of the room are at 20 °C. The Stefan–Boltzmann constant is 5.67×10⁻⁸ W/(m²·K⁴). What is the net power the person loses by radiation?
A) P = 2.46 W
B) P = 60.3 W
C) P = 121 W
D) P = 241 W
E) P = 757 W
F) Don't know`, ["C"]],
];

/* Sixty-sixth set (2026-12-20): 25 mechanics questions inside the syllabus, real exam wording; blind 13 right, 1 wrong */
const G66 = [
  ["num", "multiple", `A train travelling at 90 km/h brakes uniformly and comes to rest after 250 m. In the following, a is the magnitude of the deceleration and t is the braking time.
What are a and t?
A) a = 0.625 m/s²
B) a = 1.25 m/s²
C) a = 2.50 m/s²
D) a = 16.2 m/s²
E) t = 5.56 s
F) t = 10.0 s
G) t = 20.0 s
H) t = 40.0 s
I) Don't know`, ["B","G"]],
  ["num", "multiple", `A ball is kicked from level ground with a speed of 20 m/s at an angle of 30° above the horizontal. Air resistance is ignored and g = 9.82 m/s². In the following, R is the horizontal range and h is the maximum height above the ground.
What are R and h?
A) R = 17.6 m
B) R = 35.3 m
C) R = 40.7 m
D) R = 70.5 m
E) h = 5.09 m
F) h = 10.2 m
G) h = 15.3 m
H) Don't know`, ["B","E"]],
  ["num", "multiple", `A boat can move at 2.0 m/s relative to the water. It is steered so that it always points perpendicular to the banks of a river that is 60 m wide and flows at 1.5 m/s. In the following, t is the time to reach the opposite bank and d is the distance the boat has drifted downstream when it arrives.
What are t and d?
A) t = 24.0 s
B) t = 30.0 s
C) t = 40.0 s
D) d = 36.0 m
E) d = 45.0 m
F) d = 60.0 m
G) d = 80.0 m
H) Don't know`, ["B","E"]],
  ["stat", "multiple", `A passenger stands on a bathroom scale in an elevator that is moving upwards and slowing down before it stops at the top floor.
Which of the following statements are correct?
A) The scale reads less than the weight of the passenger.
B) The scale reads more than the weight of the passenger.
C) The scale reads exactly the weight of the passenger.
D) The net force on the passenger points downwards.
E) The acceleration of the passenger points upwards.
F) The velocity of the passenger points downwards.
G) The normal force from the scale and the weight of the passenger are an action-reaction pair.
H) Don't know`, ["A","D"]],
  ["num", "multiple", `A block starts from rest at the top of a rough incline that makes an angle of 30° with the horizontal. The coefficient of kinetic friction is 0.20 and g = 9.82 m/s². The block slides 4.0 m along the incline. In the following, a is the acceleration of the block and v is its speed after sliding 4.0 m.
What are a and v?
A) a = 3.21 m/s²
B) a = 4.91 m/s²
C) a = 6.61 m/s²
D) a = 8.50 m/s²
E) v = 5.07 m/s
F) v = 6.27 m/s
G) v = 7.27 m/s
H) Don't know`, ["A","E"]],
  ["num", "single", `A car drives at a constant speed of 20 m/s around a frictionless banked curve of radius 80 m. The car does not need any friction to stay on the road. g = 9.82 m/s².
What is the banking angle of the road relative to the horizontal?
A) θ = 14.4°
B) θ = 27.0°
C) θ = 30.6°
D) θ = 45.5°
E) θ = 63.0°
F) Don't know`, ["B"]],
  ["num", "single", `A block of mass 0.50 kg slides at 3.0 m/s along a horizontal surface and hits the end of a horizontal spring with spring constant 200 N/m. The coefficient of kinetic friction between the block and the surface is 0.60 everywhere, including under the spring. g = 9.82 m/s².
What is the maximum compression of the spring?
A) 0.0750 m
B) 0.136 m
C) 0.150 m
D) 0.212 m
E) 0.300 m`, ["B"]],
  ["num", "single", `A car of mass 1200 kg drives up a straight road inclined 4.0° to the horizontal at a constant speed of 72 km/h. The total resistance from air and rolling friction is 500 N. g = 9.82 m/s².
What power must the engine deliver to the wheels?
A) P = 1.32 kW
B) P = 10.0 kW
C) P = 16.4 kW
D) P = 26.4 kW
E) P = 245 kW
F) Don't know`, ["D"]],
  ["num", "multiple", `A block of mass 2.0 kg moves at 6.0 m/s along a frictionless track and collides head-on and elastically with a stationary block of mass 4.0 kg. In the following, u1 is the velocity of the 2.0 kg block after the collision and u2 is the velocity of the 4.0 kg block after the collision, both taken positive in the original direction of motion.
What are u1 and u2?
A) u1 = -4.0 m/s
B) u1 = -2.0 m/s
C) u1 = 2.0 m/s
D) u1 = 6.0 m/s
E) u2 = 2.0 m/s
F) u2 = 3.0 m/s
G) u2 = 4.0 m/s
H) u2 = 8.0 m/s
I) Don't know`, ["B","G"]],
  ["stat", "multiple", `Two carts with masses m and 3m stand at rest on a frictionless horizontal track with a compressed light spring between them. The spring is released and pushes the carts apart. The spring has negligible mass and all of its energy is transferred to the carts.
Which of the following statements are correct?
A) The two carts get momenta of equal magnitude.
B) The lighter cart gets three times the speed of the heavier cart.
C) The two carts get equal kinetic energy.
D) The lighter cart gets 3/4 of the total kinetic energy.
E) The heavier cart gets more kinetic energy than the lighter cart.
F) The centre of mass of the two carts moves in the direction of the lighter cart.
G) The total momentum of the two carts after the release is not zero.
H) Don't know`, ["A","B","D"]],
  ["num", "single", `A solid sphere is released from rest at the top of an incline that is 1.2 m high and rolls down without slipping. g = 9.82 m/s².
What is the speed of the centre of the sphere at the bottom of the incline?
A) v = 3.43 m/s
B) v = 3.76 m/s
C) v = 4.10 m/s
D) v = 4.85 m/s
E) v = 6.87 m/s
F) Don't know`, ["C"]],
  ["num", "multiple", `A figure skater spins with her arms stretched out at 2.0 revolutions per second. Her moment of inertia is then 3.6 kg m². She pulls her arms in so that her moment of inertia becomes 1.2 kg m². No external torque acts on her. In the following, f is her final rotation rate and Kf/Ki is the ratio of her final to her initial rotational kinetic energy.
What are f and Kf/Ki?
A) f = 0.67 rev/s
B) f = 6.0 rev/s
C) f = 18 rev/s
D) Kf/Ki = 0.33
E) Kf/Ki = 1.0
F) Kf/Ki = 3.0
G) Kf/Ki = 9.0
H) Don't know`, ["B","F"]],
  ["num", "multiple", `A uniform horizontal beam of length 2.0 m and mass 12 kg hangs from two vertical ropes, one at each end. A load of 30 kg rests on the beam 0.50 m from the left end. g = 9.82 m/s². In the following, TL and TR are the tensions in the left and right rope.
What are TL and TR?
A) TL = 133 N
B) TL = 206 N
C) TL = 280 N
D) TL = 412 N
E) TR = 133 N
F) TR = 206 N
G) TR = 280 N
H) Don't know`, ["C","E"]],
  ["num", "single", `The Martian moon Phobos moves in a circular orbit with radius 9.38×10⁶ m around Mars. The mass of Mars is 6.42×10²³ kg and G = 6.67×10⁻¹¹ N m²/kg².
What is the orbital period of Phobos?
A) T = 1.22 h
B) T = 3.83 h
C) T = 7.66 h
D) T = 15.3 h
E) T = 48.1 h
F) Don't know`, ["C"]],
  ["sym", "single", `A ball is thrown horizontally with speed v0 from the edge of a roof of height h above level ground. Air resistance is ignored.
What is the speed of the ball just before it hits the ground?
A) v = √(2gh)
B) v = v0 + √(2gh)
C) v = √(v0² + gh)
D) v = √(v0² + 2gh)
E) v = √(v0² + 4gh)
F) v = √(v0² − 2gh)
G) Don't know`, ["D"]],
  ["sym", "single", `A small ball of mass m hangs from a string of length L and moves in a horizontal circle so that the string makes a constant angle θ with the vertical (a conical pendulum). The mass of the string is negligible.
What is the time T for one revolution?
A) T = 2π√(L/g)
B) T = 2π√(L cosθ/g)
C) T = 2π√(L sinθ/g)
D) T = 2π√(L/(g cosθ))
E) T = 2π√(L tanθ/g)
F) T = 2π√(g/L)`, ["B"]],
  ["sym", "single", `A clay ball of mass m moves with speed v and hits a stationary block of mass M on a frictionless horizontal table. The ball sticks to the block. Let Ki be the kinetic energy before and ΔK the kinetic energy that is converted to thermal energy in the collision.
What is ΔK/Ki?
A) ΔK/Ki = m/(m + M)
B) ΔK/Ki = M/(m + M)
C) ΔK/Ki = m/M
D) ΔK/Ki = M/m
E) ΔK/Ki = (M − m)/(M + m)
F) ΔK/Ki = m²/(m + M)²
G) Don't know`, ["B"]],
  ["sym", "single", `A small block is released from rest at height h above the bottom of a frictionless track that ends in a vertical loop of radius R. The block must stay in contact with the track all the way through the loop.
What is the smallest release height h?
A) h = 3R/2
B) h = 2R
C) h = 5R/2
D) h = 3R
E) h = 4R
F) h = 5R
G) Don't know`, ["C"]],
  ["sym", "single", `A thin uniform rod of mass m and length L is pivoted without friction at one end and released from rest in a horizontal position. The moment of inertia about the pivot is mL²/3.
What is the angular speed of the rod when it passes through the vertical position?
A) ω = √(g/L)
B) ω = √(2g/L)
C) ω = √(3g/(2L))
D) ω = √(3g/L)
E) ω = √(6g/L)
F) ω = 3g/L
G) Don't know`, ["D"]],
  ["stat", "multiple", `A car drives at a constant speed around a flat circular curve on a horizontal road. The car does not skid.
Which of the following statements are correct?
A) The net force on the car points towards the centre of the circle.
B) The friction force from the road on the tyres points towards the centre of the circle.
C) A real outward centrifugal force from the road acts on the car.
D) If the speed is doubled, the smallest friction coefficient that prevents skidding becomes four times larger.
E) If the mass of the car is doubled, the smallest friction coefficient that prevents skidding becomes twice as large.
F) The acceleration of the car is zero because its speed is constant.
G) The work done by the friction force on the car during one full lap is zero.
H) Don't know`, ["A","B","D","G"]],
  ["stat", "multiple", `Planet X has the same mass as the Earth and twice the radius of the Earth. The gravitational acceleration at the surface of the Earth is 9.82 m/s².
Which of the following statements are correct?
A) The gravitational acceleration at the surface of planet X is 2.46 m/s².
B) The gravitational acceleration at the surface of planet X is 4.91 m/s².
C) The escape speed from planet X is smaller than from the Earth by a factor √2.
D) The escape speed from planet X is half of that from the Earth.
E) A 1.0 kg object weighs 9.82 N at the surface of planet X.
F) A satellite just above the surface of planet X has an orbital period 2√2 times longer than one just above the surface of the Earth.
G) Don't know`, ["A","C","F"]],
  ["num", "multiple", `A ball is thrown vertically upwards from the ground with a speed of 18 m/s. Air resistance is ignored and g = 9.82 m/s².
At what times t > 0 is the ball 10 m above the ground?
A) t = 0.556 s
B) t = 0.683 s
C) t = 1.43 s
D) t = 1.83 s
E) t = 2.98 s
F) t = 3.67 s
G) Don't know`, ["B","E"]],
  ["num", "multiple", `A car of mass 1500 kg travelling at 90 km/h brakes to a complete stop on a horizontal road with the wheels locked. The coefficient of kinetic friction between tyres and road is 0.80 and g = 9.82 m/s². In the following, Q is the thermal energy generated and d is the braking distance.
What are Q and d?
A) Q = 234 kJ
B) Q = 469 kJ
C) Q = 938 kJ
D) d = 19.9 m
E) d = 39.8 m
F) d = 79.6 m
G) Don't know`, ["B","E"]],
  ["num", "multiple", `A ball of mass 0.40 kg is swung in a vertical circle on a light string of length 0.80 m. At the lowest point of the circle the speed of the ball is 7.0 m/s, and the ball keeps moving along the circle. g = 9.82 m/s². In the following, Tb is the tension in the string at the lowest point and Tt is the tension at the highest point.
What are Tb and Tt?
A) Tb = 3.93 N
B) Tb = 24.5 N
C) Tb = 28.4 N
D) Tt = 4.86 N
E) Tt = 8.79 N
F) Tt = 12.7 N
G) Don't know`, ["C","D"]],
  ["num", "single", `A rubber ball of mass 0.060 kg hits a vertical wall perpendicularly at 20 m/s and bounces straight back at 15 m/s. The contact with the wall lasts 5.0 ms.
What is the magnitude of the average force from the wall on the ball?
A) F = 2.10 N
B) F = 60 N
C) F = 180 N
D) F = 240 N
E) F = 420 N
F) F = 840 N`, ["E"]],
];

/* Sixty-seventh set (2026-12-20): 25 mechanics questions, real exam wording; blind 10 right, 3 wrong */
const H67 = [
  ["num", "single", `A train starts from rest and accelerates at 0.80 m/s² for 25 s. It then travels at constant speed for 60 s and finally brakes uniformly with a deceleration of 1.0 m/s² until it stops.
How far does the train travel in total?
A) 1.20 km
B) 1.40 km
C) 1.45 km
D) 1.65 km
E) 1.90 km
F) 2.50 km
G) Don't know`, ["D"]],
  ["num", "single", `A ball is kicked from level ground with a speed of 18.0 m/s at an angle of 40° above the horizontal. Air resistance is neglected, and g = 9.82 m/s².
What is the horizontal distance from the kick to the point where the ball lands?
A) R = 16.2 m
B) R = 21.2 m
C) R = 27.3 m
D) R = 32.5 m
E) R = 64.9 m
F) Don't know`, ["D"]],
  ["stat", "multiple", `A swimmer who can swim at 2.5 m/s relative to the water heads straight across a river, perpendicular to the banks. The river is 80 m wide and flows at 1.5 m/s.
Which of the following statements are correct?
A) The swimmer reaches the other bank after 32 s.
B) The swimmer reaches the other bank 48 m downstream of the starting point.
C) The speed of the swimmer relative to the ground is 2.5 m/s.
D) The speed of the swimmer relative to the ground is 2.9 m/s.
E) By heading at a suitable angle upstream, the swimmer can reach the point directly opposite the starting point.
F) The crossing time would be shorter if the swimmer headed at an angle upstream.
G) The swimmer reaches the other bank 133 m downstream of the starting point.
H) Don't know`, ["A","B","D","E"]],
  ["num", "single", `A box of mass 12.0 kg slides down a rough plane inclined at 30° to the horizontal. The coefficient of kinetic friction is 0.25 and g = 9.82 m/s².
What is the acceleration of the box?
A) 2.46 m/s²
B) 2.78 m/s²
C) 4.91 m/s²
D) 7.04 m/s²
E) 8.50 m/s²
F) 9.82 m/s²
G) Don't know`, ["B"]],
  ["num", "single", `A block of mass 4.0 kg rests on a smooth horizontal table. It is connected by a light string over a frictionless pulley at the table edge to a hanging block of mass 1.0 kg. The blocks are released from rest. Use g = 9.82 m/s².
What is the tension in the string?
A) 1.96 N
B) 7.86 N
C) 9.82 N
D) 19.6 N
E) 39.3 N
F) 49.1 N`, ["B"]],
  ["num", "single", `A circular curve of diameter 240 m on a motorway is banked so that cars driving at 72 km/h need no friction to stay on the road. Use g = 9.82 m/s².
What is the banking angle of the road?
A) θ = 0.34°
B) θ = 9.6°
C) θ = 18.7°
D) θ = 19.8°
E) θ = 34.2°
F) θ = 77.2°
G) Don't know`, ["C"]],
  ["num", "multiple", `A small ball is swung on a light string of length 0.80 m in a vertical circle. The string is just taut at the highest point. Use g = 9.82 m/s².
What is the speed of the ball at the highest point and at the lowest point? (vtop and vbottom)
A) vtop = 1.98 m/s
B) vtop = 2.80 m/s
C) vtop = 3.96 m/s
D) vbottom = 4.85 m/s
E) vbottom = 5.61 m/s
F) vbottom = 6.27 m/s
G) vbottom = 6.87 m/s
H) Don't know`, ["B","F"]],
  ["num", "single", `A block of mass 0.50 kg is pressed against a spring of spring constant 400 N/m, compressing it by 0.15 m. The block is not attached to the spring. It is released on a horizontal surface where the coefficient of kinetic friction is 0.20. Use g = 9.82 m/s².
How far from the release point does the block stop?
A) 0.458 m
B) 2.29 m
C) 4.58 m
D) 9.16 m
E) 45.0 m
F) Don't know`, ["C"]],
  ["num", "single", `A 70 kg skater moving east at 4.0 m/s grabs hold of a 50 kg skater moving west at 2.0 m/s. They move on together on frictionless ice.
What is their common velocity?
A) 1.0 m/s east
B) 1.5 m/s west
C) 1.5 m/s east
D) 2.33 m/s east
E) 3.0 m/s east
F) 3.17 m/s east
G) Don't know`, ["C"]],
  ["stat", "multiple", `A shell at rest explodes into two fragments with masses m and 3m. The fragments move along the same straight line.
Which of the following statements are correct?
A) The two fragments have momenta of equal magnitude.
B) The lighter fragment has the greater speed.
C) The two fragments have the same kinetic energy.
D) The lighter fragment gets 3/4 of the total kinetic energy of the fragments.
E) The heavier fragment gets 3/4 of the total kinetic energy of the fragments.
F) The total momentum of the two fragments is zero.
G) The kinetic energy of the system is the same before and after the explosion.
H) The speed of the heavier fragment is one third of the speed of the lighter fragment.
I) Don't know`, ["A","B","D","F","H"]],
  ["stat", "multiple", `A ball of mass 0.16 kg hits a wall perpendicularly at 25 m/s and rebounds at 20 m/s. The contact lasts 5.0 ms.
Which of the following statements are correct?
A) The magnitude of the change in momentum of the ball is 7.2 kg m/s.
B) The magnitude of the impulse on the ball is 0.80 N s.
C) The average force on the ball during the contact is 1.44 kN.
D) The average force on the ball during the contact is 640 N.
E) The collision is elastic.
F) The ball loses 18 J of kinetic energy.
G) The impulse from the wall on the ball points in the direction of the ball's original velocity.
H) During the contact the ball exerts a force on the wall equal in magnitude to the force the wall exerts on the ball.
I) Don't know`, ["A","C","F","H"]],
  ["num", "single", `A wheel with moment of inertia 0.60 kg m² about its axle is initially at rest. A rope wound around the rim of radius 0.20 m is pulled with a constant tangential force of 15 N for 3.0 s.
What is the angular velocity of the wheel after 3.0 s?
A) ω = 0.60 rad/s
B) ω = 5.0 rad/s
C) ω = 15 rad/s
D) ω = 75 rad/s
E) ω = 375 rad/s
F) Don't know`, ["C"]],
  ["stat", "multiple", `A child of mass 30 kg, treated as a point mass, stands at the centre of a horizontal platform that rotates freely about its vertical axis. The moment of inertia of the platform is 120 kg m² and it rotates with the angular velocity 1.5 rad/s. The child now walks out to the rim, which has radius 2.0 m.
Which of the following statements are correct?
A) The angular momentum of the system about the axis is conserved.
B) The final angular velocity is 0.75 rad/s.
C) The kinetic energy of the system is conserved.
D) The kinetic energy of the system decreases by 67.5 J.
E) The final angular velocity is 1.0 rad/s.
F) The moment of inertia of the system is doubled.
G) The angular velocity of the platform increases while the child walks outwards.
H) Don't know`, ["A","B","D","F"]],
  ["stat", "multiple", `A uniform horizontal beam of mass 60 kg and length 4.0 m rests on two supports. One support is at the left end A, the other is at B, 1.0 m from the right end. A person of mass 70 kg stands on the right end. Use g = 9.82 m/s².
Which of the following statements are correct?
A) The force from the support at B on the beam is 1.31 kN upwards.
B) The force from the support at A on the beam is 32.7 N downwards.
C) The force from the support at A on the beam is 637 N upwards.
D) The sum of the forces from the two supports is 1.28 kN.
E) The torque of the weight of the beam about A is zero.
F) The support at B carries only the weight of the person.
G) The beam would tip over if the support at A were removed.
H) Don't know`, ["A","B","D","G"]],
  ["num", "single", `A spacecraft orbits Mars in a circular orbit 500 km above the surface. Mars has the mass 6.42×10²³ kg and the radius 3.39×10⁶ m, and G = 6.674×10⁻¹¹ N m²/kg².
What is the orbital speed of the spacecraft?
A) v = 1.66 km/s
B) v = 2.35 km/s
C) v = 3.32 km/s
D) v = 3.56 km/s
E) v = 4.69 km/s
F) v = 6.64 km/s
G) Don't know`, ["C"]],
  ["stat", "multiple", `A planet moves around a star in an elliptical orbit. Air resistance is not present, and the star is much heavier than the planet.
Which of the following statements are correct?
A) The speed of the planet is greatest at the point closest to the star.
B) The angular momentum of the planet about the star is constant.
C) The kinetic energy of the planet is constant.
D) The mechanical energy of the planet is constant.
E) The force on the planet from the star is always perpendicular to its velocity.
F) An astronaut in orbit is weightless because the gravitational pull there is zero.
G) For circular orbits, doubling the radius multiplies the orbital period by 2√2.
H) Don't know`, ["A","B","D","G"]],
  ["stat", "multiple", `A block of mass 0.40 kg is attached to a horizontal spring with the spring constant 250 N/m and oscillates without friction with the amplitude 0.060 m.
Which of the following statements are correct?
A) The period of the oscillation is 0.251 s.
B) The maximum speed of the block is 1.5 m/s.
C) The maximum acceleration of the block is 15 m/s².
D) The speed of the block is greatest at the turning points.
E) The total mechanical energy of the oscillation is 0.45 J.
F) The speed of the block at 0.030 m from the equilibrium position is 1.30 m/s.
G) Doubling the amplitude doubles the period.
H) The acceleration of the block is greatest at the equilibrium position.
I) Don't know`, ["A","B","E","F"]],
  ["stat", "multiple", `A pendulum consists of a small heavy bob on a light string of length L. It swings with a small amplitude on the Earth.
Which of the following statements are correct?
A) The period does not depend on the mass of the bob.
B) Doubling the length multiplies the period by √2.
C) The same pendulum has a longer period on the Moon.
D) The period depends strongly on the amplitude when the amplitude is small.
E) At the lowest point the tension in the string equals the weight of the bob.
F) At the lowest point the tension in the string is greater than the weight of the bob.
G) At the turning points the net force on the bob is zero.
H) If the length is reduced to a quarter, the period is halved.
I) Don't know`, ["A","B","C","F","H"]],
  ["num", "single", `A motor pulls a crate of mass 50 kg up a ramp inclined at 20° to the horizontal at the constant speed 1.5 m/s. The coefficient of kinetic friction between crate and ramp is 0.15 and g = 9.82 m/s².
What power must the motor deliver to the crate?
A) P = 148 W
B) P = 237 W
C) P = 252 W
D) P = 356 W
E) P = 491 W
F) P = 737 W`, ["D"]],
  ["stat", "multiple", `A block slides down a straight, rough incline.
Which of the following statements are correct?
A) The work done by gravity equals the decrease in the potential energy of the block.
B) The work done by friction equals the change in the kinetic energy of the block.
C) The total work done by all forces equals the change in the kinetic energy of the block.
D) The mechanical energy of the block is conserved.
E) The decrease in mechanical energy equals the thermal energy produced by friction.
F) The normal force does work on the block.
G) The work done by friction on the block is negative.
H) The kinetic energy gained is independent of the friction.
I) Don't know`, ["A","C","E","G"]],
  ["sym", "single", `A bullet of mass m and speed v embeds itself in a block of mass 9m hanging at rest from a long, light string. In the following, h is the height that the block with the bullet rises.
What is h?
A) h = v²/(2g)
B) h = v²/(20g)
C) h = v²/(100g)
D) h = v²/(162g)
E) h = v²/(200g)
F) h = 9v²/(20g)
G) Don't know`, ["E"]],
  ["sym", "single", `A solid sphere of mass m and radius r is released from rest at the top of an incline of height h and rolls down without slipping.
What is the speed v of the sphere at the bottom of the incline?
A) v = √(gh)
B) v = √(7gh/10)
C) v = √(6gh/5)
D) v = √(4gh/3)
E) v = √(10gh/7)
F) v = √(2gh)
G) Don't know`, ["E"]],
  ["sym", "single", `A small ball of mass m hangs from a string of length L and moves in a horizontal circle, with the string making the angle θ with the vertical.
What is the period T of the motion?
A) T = 2π√(L/g)
B) T = 2π√(L cosθ/g)
C) T = 2π√(L sinθ/g)
D) T = 2π√(L/(g cosθ))
E) T = 2π√(L tanθ/g)
F) T = 2π√(g/L)
G) Don't know`, ["B"]],
  ["stat", "multiple", `A solid cylinder rolls without slipping down a straight incline.
Which of the following statements are correct?
A) The friction force on the cylinder is static friction.
B) Friction does no net work on the rolling cylinder, so no mechanical energy is dissipated.
C) The speed of the cylinder at the bottom depends on the radius of the cylinder.
D) The speed of the cylinder at the bottom equals that of a block sliding down a frictionless incline of the same height.
E) The acceleration of the centre of the cylinder is smaller than that of a block sliding down a frictionless incline.
F) The point of contact moves with twice the speed of the centre relative to the incline.
G) The friction force on the cylinder points down the slope.
H) A hollow cylinder of the same mass and radius would reach the bottom first.
I) Don't know`, ["A","B","E"]],
  ["num", "single", `A car drives at 90 km/h on a horizontal road. The driver brakes as hard as possible without the wheels skidding, so the maximum static friction acts, with the coefficient of static friction 0.70. Use g = 9.82 m/s².
What is the stopping distance?
A) 4.55 m
B) 22.7 m
C) 45.5 m
D) 90.9 m
E) 589 m
F) Don't know`, ["C"]],
];

/* Sixty-eighth set (2026-12-20): 25 electricity and magnetism questions inside the syllabus; blind 13 right, 2 wrong */
const I68 = [
  ["num", "single", `A proton (m = 1.673×10⁻²⁷ kg, q = 1.602×10⁻¹⁹ C) is released from rest and accelerated through a potential difference of 450 V in vacuum.
What is its final speed?
A) v = 1.47×10⁵ m/s
B) v = 2.08×10⁵ m/s
C) v = 2.94×10⁵ m/s
D) v = 4.15×10⁵ m/s
E) v = 1.26×10⁷ m/s
F) Don't know`, ["C"]],
  ["stat", "multiple", `A point charge +4q is fixed at x = 0 and a point charge −q is fixed at x = 3.0 m on the x-axis. Far away from both charges the potential is zero.
Which of the following statements are correct?
A) The electric field is zero at x = 6.0 m.
B) The electric field is zero at x = 1.0 m.
C) The electric field is zero at some point between the two charges.
D) The electric field is zero at some point with x < 0.
E) The electric potential is zero at x = 6.0 m.
F) The electric potential is zero at x = 2.4 m.
G) The electric field at x = 1.0 m points in the positive x-direction.
H) Don't know`, ["A","F","G"]],
  ["num", "multiple", `Two small charged spheres, with charges +3.0 μC and −5.0 μC, are held 0.20 m apart. Use k = 8.99×10⁹ N·m²/C².
What is the magnitude of the electric force between them, and is the force attractive or repulsive?
A) F = 0.843 N
B) F = 1.69 N
C) F = 3.37 N
D) F = 6.74 N
E) F = 13.5 N
F) The force is attractive
G) The force is repulsive
H) Don't know`, ["C","F"]],
  ["num", "single", `A point charge of +2.5 nC is moved from point A, where the electric potential is +120 V, to point B, where the electric potential is −40 V.
What is the work done by the electric force on the charge?
A) W = −4.0×10⁻⁷ J
B) W = −2.0×10⁻⁷ J
C) W = 1.0×10⁻⁷ J
D) W = 2.0×10⁻⁷ J
E) W = 3.0×10⁻⁷ J
F) W = 4.0×10⁻⁷ J
G) Don't know`, ["F"]],
  ["num", "multiple", `A battery with emf 12.0 V and internal resistance 0.40 Ω is connected to a single external resistor of 5.6 Ω.
What is the current in the circuit and the terminal voltage of the battery?
A) I = 1.87 A
B) I = 2.00 A
C) I = 2.14 A
D) I = 30.0 A
E) V = 0.800 V
F) V = 10.4 V
G) V = 11.2 V
H) V = 12.0 V`, ["B","G"]],
  ["stat", "multiple", `A battery with emf ε and internal resistance r drives a current through an external resistor R in a single loop.
Which of the following statements are correct?
A) The terminal voltage equals ε whenever a current flows.
B) The power delivered to R is largest when R = r.
C) The terminal voltage is smaller than ε whenever a current flows.
D) The power dissipated inside the battery is I²r.
E) The current is I = ε/R.
F) The total power supplied by the emf is I²R + I²r.
G) If R is increased, the terminal voltage decreases.
H) Don't know`, ["B","C","D","F"]],
  ["num", "single", `A singly charged ion of mass 3.32×10⁻²⁶ kg (q = +1.602×10⁻¹⁹ C) is accelerated from rest through 2000 V and then enters a region with a uniform magnetic field of 0.50 T perpendicular to its velocity.
What is the radius of its circular path?
A) r = 2.88 cm
B) r = 4.07 cm
C) r = 5.76 cm
D) r = 8.14 cm
E) r = 11.5 cm
F) r = 57.6 cm
G) Don't know`, ["C"]],
  ["stat", "multiple", `A positive ion moves in the positive x-direction through a region with a uniform electric field E in the positive y-direction and a uniform magnetic field B in the positive z-direction. The ion has speed v and moves in a straight line.
Which of the following statements are correct?
A) The speed of the ion must be v = E/B.
B) Only positive ions can pass through in a straight line; negative ions are always deflected.
C) A proton and an electron with the same speed E/B both pass through undeflected.
D) An ion with a speed larger than E/B is deflected in the negative y-direction.
E) The speed that passes undeflected depends on the mass of the ion.
F) The magnetic force does work on the ion.
G) If E is doubled while B is unchanged, the speed that passes undeflected is halved.
H) Don't know`, ["A","C","D"]],
  ["num", "single", `A straight wire of length 0.45 m carries a current of 6.0 A in a uniform magnetic field of 0.80 T. The wire makes an angle of 30° with the direction of the field.
What is the magnitude of the magnetic force on the wire?
A) F = 0.108 N
B) F = 0.540 N
C) F = 1.08 N
D) F = 1.87 N
E) F = 2.16 N
F) F = 10.8 N
G) Don't know`, ["C"]],
  ["num", "multiple", `Two long straight parallel wires are 8.0 cm apart and carry currents of 12 A and 20 A in the same direction. Use μ₀ = 4π×10⁻⁷ T·m/A.
What is the magnitude of the force per metre of wire, and how do the wires act on each other?
A) F/L = 6.0×10⁻⁶ N/m
B) F/L = 3.0×10⁻⁴ N/m
C) F/L = 6.0×10⁻⁴ N/m
D) F/L = 1.2×10⁻³ N/m
E) The wires attract each other
F) The wires repel each other
G) Don't know`, ["C","E"]],
  ["sym", "single", `A long solenoid of length L has N turns of wire and carries a current I. The solenoid is then stretched uniformly to twice its length, while N and I stay the same.
What is the magnetic field strength inside the stretched solenoid?
A) B = μ₀NI/L
B) B = 2μ₀NI/L
C) B = μ₀NI/(2L)
D) B = μ₀NI/(4L)
E) B = μ₀NIL
F) B = 2μ₀NIL
G) Don't know`, ["C"]],
  ["sym", "multiple", `A particle of mass m and charge q moves with speed v perpendicular to a uniform magnetic field B.
What is the radius r of its path and the period T of its motion?
A) r = mv/(qB)
B) r = mv²/(qB)
C) r = qB/(mv)
D) r = 2mv/(qB)
E) T = 2πm/(qB)
F) T = 2πmv/(qB)
G) T = πm/(qB)
H) T = 2πqB/m`, ["A","E"]],
  ["num", "multiple", `A conducting rod of length 0.40 m slides with a constant speed of 3.0 m/s along two conducting rails in a uniform magnetic field of 0.25 T perpendicular to the plane of the rails. The rod and rails form a closed circuit with a total resistance of 0.50 Ω.
What is the induced emf and the induced current?
A) emf = 0.100 V
B) emf = 0.300 V
C) emf = 0.750 V
D) I = 0.200 A
E) I = 0.600 A
F) I = 1.50 A
G) Don't know`, ["B","E"]],
  ["stat", "multiple", `A metal rod slides to the right with constant speed on two horizontal conducting rails. A uniform magnetic field points vertically upwards, and the rod and the rails form a closed loop on the left side of the rod. The loop is seen from above.
Which of the following statements are correct?
A) The induced current in the loop is clockwise.
B) The induced current in the loop is counter-clockwise.
C) The magnetic force on the rod from the induced current points to the left.
D) There is no induced emf because the magnetic field is constant.
E) An external force pointing to the right is needed to keep the speed constant.
F) The magnetic field of the induced current points upwards inside the loop.
G) The induced emf doubles if the speed of the rod doubles.
H) Don't know`, ["A","C","E","G"]],
  ["num", "single", `The coil of a generator has 200 turns, each with an area of 0.015 m². It rotates at 1800 revolutions per minute in a uniform magnetic field of 0.30 T.
What is the maximum emf induced in the coil?
A) ε = 0.848 V
B) ε = 27.0 V
C) ε = 170. V
D) ε = 340. V
E) ε = 1.62 kV
F) Don't know`, ["C"]],
  ["num", "single", `A circular loop of radius 5.0 cm and resistance 0.20 Ω lies in a uniform magnetic field perpendicular to the plane of the loop. The field increases linearly from 0.20 T to 0.80 T in 0.30 s.
What is the magnitude of the induced current?
A) I = 19.6 mA
B) I = 39.3 mA
C) I = 78.5 mA
D) I = 105 mA
E) I = 157 mA
F) I = 314 mA
G) Don't know`, ["C"]],
  ["stat", "multiple", `A point charge Q is fixed at the origin, and the electric potential is zero infinitely far away.
Which of the following statements are correct?
A) The electric potential of the charge falls off as 1/r.
B) The electric field strength of the charge falls off as 1/r.
C) The electric force does no work on a test charge that moves along an equipotential surface.
D) The electric field is zero wherever the potential is zero.
E) Electric field lines point towards higher potential.
F) A positive charge released from rest moves towards lower potential.
G) The potential energy of two like charges decreases when they move farther apart.
H) Don't know`, ["A","C","F","G"]],
  ["sym", "single", `A battery with emf ε and internal resistance r is connected to an external resistor R.
What is the power dissipated in the resistor R?
A) P = ε²/R
B) P = ε²/(R + r)
C) P = ε²R/(R + r)
D) P = ε²R/(R + r)²
E) P = ε²r/(R + r)²
F) P = ε²/(R + r)²
G) Don't know`, ["D"]],
  ["num", "single", `In a region between two parallel plates the electric field is uniform with the magnitude 2.0×10⁴ V/m. A proton (q = 1.602×10⁻¹⁹ C) is released from rest at the positive plate. The plates are 3.0 cm apart.
What is the kinetic energy of the proton when it reaches the other plate?
A) K = 9.61×10⁻¹⁹ J
B) K = 4.81×10⁻¹⁷ J
C) K = 9.61×10⁻¹⁷ J
D) K = 1.92×10⁻¹⁶ J
E) K = 9.61×10⁻¹⁵ J
F) Don't know`, ["C"]],
  ["stat", "multiple", `A square wire loop is pulled with constant velocity to the right through a region of uniform magnetic field pointing into the page. The region is wider than the loop, and the loop starts outside it on the left.
Which of the following statements are correct?
A) While the loop enters the field, the induced current is counter-clockwise.
B) While the loop is completely inside the field, there is no induced current.
C) While the loop leaves the field, the induced current is counter-clockwise.
D) While the loop enters the field, the magnetic force on the loop points to the left.
E) While the loop is completely inside the field, the net magnetic force on it is zero.
F) While the loop leaves the field, the magnetic force on the loop points to the right.
G) The induced current is largest while the loop is completely inside the field.
H) Don't know`, ["A","B","D","E"]],
  ["num", "single", `Two long straight parallel wires are 10 cm apart and carry currents of 20 A and 30 A in opposite directions. Use μ₀ = 4π×10⁻⁷ T·m/A.
What is the magnitude of the magnetic field at the point midway between the wires?
A) B = 40.0 μT
B) B = 80.0 μT
C) B = 100. μT
D) B = 120. μT
E) B = 200. μT
F) B = 400. μT
G) Don't know`, ["E"]],
  ["stat", "multiple", `Two long straight parallel wires carry currents I₁ and I₂ = 2I₁ in the same direction.
Which of the following statements are correct?
A) The wires attract each other.
B) The force on wire 2 is twice as large as the force on wire 1.
C) The forces on the two wires have equal magnitude and opposite directions.
D) If the current in one wire is reversed, the wires repel each other.
E) The force per unit length doubles if the separation is doubled.
F) The force per unit length doubles if I₁ is doubled.
G) The magnetic field of wire 1 at the position of wire 2 is parallel to wire 2.
H) Don't know`, ["A","C","D","F"]],
  ["num", "multiple", `A point charge of +6.0 nC is at x = 0 and a point charge of −6.0 nC is at x = 0.40 m. Use k = 8.99×10⁹ N·m²/C².
What is the magnitude and direction of the electric field at the point midway between the charges?
A) E = 0
B) E = 1.35 kN/C
C) E = 2.70 kN/C
D) E = 5.39 kN/C
E) Towards the positive charge
F) Towards the negative charge
G) Perpendicular to the line between the charges
H) Don't know`, ["C","F"]],
  ["num", "single", `A fixed point charge of +5.0 μC is placed in vacuum. A small charge of +4.0 nC is brought slowly from very far away to a point 0.10 m from the fixed charge. Use k = 8.99×10⁹ N·m²/C².
How much work must an external agent do?
A) W = −1.80 mJ
B) W = 0.899 mJ
C) W = 1.80 mJ
D) W = 3.60 mJ
E) W = 18.0 mJ
F) W = 180 mJ
G) Don't know`, ["C"]],
  ["stat", "multiple", `A proton and an electron enter the same region of uniform magnetic field with the same speed, perpendicular to the field.
Which of the following statements are correct?
A) The magnetic force does no work on either particle.
B) The path of the proton has a larger radius than the path of the electron.
C) The two particles circle in the same direction.
D) The period of the electron is shorter than the period of the proton.
E) The speeds of both particles increase.
F) The magnitude of the magnetic force is the same on both particles.
G) The electron moves on a circle with a larger radius than the proton.
H) Don't know`, ["A","B","D","F"]],
];

/* Sixty-ninth set (2026-12-20): 25 questions in a whole-exam mix; blind 14 right, 1 wrong */
const J69 = [
  ["num", "single", `A student weighs a flask containing a liquid and finds the mass (152.4 ± 0.3) g. The empty, dry flask has the mass (48.1 ± 0.4) g. The two uncertainties are independent.
What is the mass of the liquid?
A) m = 104.3 ± 0.1 g
B) m = 104.3 ± 0.3 g
C) m = 104.3 ± 0.5 g
D) m = 104.3 ± 0.7 g
E) m = 200.5 ± 0.5 g
F) m = 200.5 ± 0.7 g`, ["C"]],
  ["sym", "multiple", `A mass m hangs on a spring with spring constant k and moves in a viscous fluid. The drag force is F = −bv, where b is a constant and v is the velocity. The gravitational acceleration is g.
Which of the following are natural scales for time (τ) in the model?
A) τ = √(m/k)
B) τ = √(k/m)
C) τ = m/b
D) τ = b/k
E) τ = k/b
F) τ = b/m
G) τ = mg/b
H) τ = √(b/k)
I) Don't know`, ["A","C","D"]],
  ["stat", "multiple", `The true voltage of a reference cell is known to be 5.00 V. Two voltmeters, P and Q, each measure it five times.
P: 5.31 V, 5.29 V, 5.30 V, 5.32 V, 5.28 V
Q: 4.7 V, 5.4 V, 5.1 V, 4.6 V, 5.2 V
Which of the following statements are correct?
A) P has a systematic error.
B) Q has a systematic error.
C) Q has a larger random uncertainty than P.
D) P has a larger random uncertainty than Q.
E) Taking the mean of many more readings from P would remove its systematic error.
F) Taking the mean of many more readings from Q would reduce the random uncertainty of the mean.
G) The mean of P is closer to the true value than the mean of Q.
H) Don't know`, ["A","C","F"]],
  ["num", "single", `The gravitational acceleration is determined from the period T of a simple pendulum of length L using g = 4π²L/T². The relative uncertainty of L is 1 % and the relative uncertainty of T is 2 %. The uncertainties are independent.
What is the relative uncertainty δg/g?
A) δg/g = 1.0 %
B) δg/g = 2.2 %
C) δg/g = 3.0 %
D) δg/g = 4.1 %
E) δg/g = 5.0 %
F) δg/g = 17 %`, ["D"]],
  ["num", "single", `A train starts from rest and accelerates at 0.80 m/s² for 25 s. It then travels at constant speed for 60 s and finally brakes with the constant deceleration 1.0 m/s² until it stops.
How far does the train travel in total?
A) 450 m
B) 1200 m
C) 1450 m
D) 1650 m
E) 1900 m
F) 2100 m`, ["D"]],
  ["num", "single", `A ball is thrown vertically upward with the speed 12.0 m/s from a balcony 15.0 m above the ground. Air resistance is neglected and g = 9.82 m/s².
How long does it take before the ball hits the ground?
A) t = 0.910 s
B) t = 1.75 s
C) t = 1.99 s
D) t = 2.44 s
E) t = 3.35 s
F) t = 6.70 s
G) Don't know`, ["E"]],
  ["num", "multiple", `A cart of mass 2.0 kg moves with the velocity +3.0 m/s on a straight, frictionless track. It collides with a cart of mass 4.0 kg moving with the velocity −1.0 m/s, and the two carts stick together. In the following, v is the velocity of the combined carts right after the collision and ΔK is the kinetic energy lost in the collision.
What are v and ΔK?
A) v = −0.33 m/s
B) v = 0.33 m/s
C) v = 1.00 m/s
D) v = 1.67 m/s
E) ΔK = 0.33 J
F) ΔK = 10.7 J
G) ΔK = 21.3 J
H) Don't know`, ["B","F"]],
  ["stat", "multiple", `A car drives at constant speed through a circular bend on a flat, horizontal road.
Which of the following statements are correct?
A) The acceleration of the car points toward the centre of the bend.
B) The acceleration of the car is zero because its speed is constant.
C) The static friction force from the road on the tyres points toward the centre of the bend.
D) The largest speed at which the car can take the bend without skidding is the same for an empty and a loaded car.
E) A force pointing outward, the centrifugal force, must be included when the forces on the car are drawn in an inertial frame.
F) The largest speed without skidding is proportional to the radius of the bend.
G) Doubling the speed doubles the friction force needed to stay on the curve.
H) Don't know`, ["A","C","D"]],
  ["num", "single", `A crate of mass 12.0 kg starts from rest at the top of a rough incline with the angle 30.0° to the horizontal. The coefficient of kinetic friction between the crate and the incline is 0.20. Use g = 9.82 m/s².
What is the speed of the crate after it has slid 4.00 m along the incline?
A) v = 2.54 m/s
B) v = 3.58 m/s
C) v = 5.07 m/s
D) v = 6.27 m/s
E) v = 7.76 m/s
F) v = 10.1 m/s`, ["C"]],
  ["num", "single", `A car of mass 1200 kg drives up a straight road that is inclined 5.0° to the horizontal. The speed is constant at 72 km/h, and the total resistive force from air and rolling is constant at 450 N. Use g = 9.82 m/s².
What power does the engine deliver to the wheels?
A) P = 9.00 kW
B) P = 20.5 kW
C) P = 29.5 kW
D) P = 106 kW
E) P = 244 kW`, ["C"]],
  ["sym", "single", `A solid, uniform cylinder rolls without slipping from rest down a ramp. Its centre of mass is lowered by the height h, and the gravitational acceleration is g.
What is the speed v of the centre of mass when the cylinder reaches the bottom?
A) v = √(gh/2)
B) v = √(gh)
C) v = √(4gh/3)
D) v = √(10gh/7)
E) v = √(2gh)
F) v = √(4gh)
G) Don't know`, ["C"]],
  ["sym", "single", `A small ball of mass m hangs from a light string of length L and moves in a vertical circle. The string must stay taut along the whole circle, and the gravitational acceleration is g.
What is the smallest speed the ball can have at the lowest point?
A) v = √(gL)
B) v = √(2gL)
C) v = √(3gL)
D) v = √(4gL)
E) v = √(5gL)
F) v = √(6gL)
G) v = 5√(gL)`, ["E"]],
  ["num", "single", `A small moon moves in a circular orbit around a planet. The orbital radius is 4.2×10⁷ m and the orbital period is 1.5 days. The gravitational constant is G = 6.67×10⁻¹¹ N m²/kg².
What is the mass of the planet?
A) M = 6.61×10²² kg
B) M = 6.53×10²³ kg
C) M = 1.31×10²⁴ kg
D) M = 2.61×10²⁴ kg
E) M = 1.04×10²⁵ kg
F) M = 1.95×10³⁴ kg`, ["D"]],
  ["num", "multiple", `A ball is kicked from level ground with the speed 20.0 m/s at an angle of 40.0° above the horizontal. Air resistance is neglected and g = 9.82 m/s². In the following, R is the horizontal distance from the kick to the landing point and H is the greatest height the ball reaches above the ground.
What are R and H?
A) R = 7.07 m
B) R = 26.2 m
C) R = 40.1 m
D) R = 80.2 m
E) H = 8.42 m
F) H = 12.0 m
G) H = 13.1 m
H) H = 20.4 m
I) Don't know`, ["C","E"]],
  ["stat", "multiple", `A box is pushed across a rough, horizontal floor with a constant horizontal force. The box moves with constant speed.
Which of the following statements are correct?
A) The work done by the pushing force on the box is positive.
B) The work done by the friction force on the box is positive.
C) The net work done on the box is zero.
D) The work done by the normal force on the box is zero.
E) The work done by gravity on the box is negative.
F) The kinetic energy of the box increases.
G) The work done by the pushing force equals minus the work done by friction.
H) Don't know`, ["A","C","D","G"]],
  ["stat", "multiple", `An ideal gas expands slowly and isothermally in a cylinder with a piston. The volume increases from 2.0 L to 6.0 L, and the temperature is constant.
Which of the following statements are correct?
A) The internal energy of the gas is unchanged.
B) The gas releases heat to the surroundings.
C) The gas absorbs heat from the surroundings.
D) The heat absorbed by the gas equals the work done by the gas.
E) The temperature of the gas decreases.
F) The pressure of the gas becomes three times larger.
G) The entropy of the gas increases.`, ["A","C","D","G"]],
  ["sym", "single", `A monatomic ideal gas at the pressure p0 and the volume V0 is heated at constant pressure until its volume is 3V0.
How much heat does the gas absorb?
A) Q = 2 p0V0
B) Q = 5/2 p0V0
C) Q = 3 p0V0
D) Q = 5 p0V0
E) Q = 7 p0V0
F) Q = 15/2 p0V0
G) Don't know`, ["D"]],
  ["num", "single", `A refrigerator keeps its interior at 4.0 °C in a kitchen at 24.0 °C. The compressor uses the electrical power 150 W while the heat extracted from the interior is 600 W.
What percentage of the Carnot coefficient of performance does the refrigerator achieve?
A) 6.7 %
B) 14 %
C) 29 %
D) 36 %
E) 58 %
F) 346 %
G) Don't know`, ["C"]],
  ["num", "single", `A block of ice of mass 0.250 kg and temperature 0 °C melts completely in a room at 20.0 °C. The room can be treated as a reservoir with constant temperature. The latent heat of fusion of ice is 334 kJ/kg.
What is the change in entropy of the universe (ice and room together)?
A) ΔS = −285 J/K
B) ΔS = −20.9 J/K
C) ΔS = 0 J/K
D) ΔS = 20.9 J/K
E) ΔS = 285 J/K
F) ΔS = 306 J/K
G) Don't know`, ["D"]],
  ["num", "single", `A copper pellet of mass 0.150 kg and temperature 200 °C is dropped into 0.300 kg of water at 20.0 °C in a well-insulated container. The specific heat capacity of copper is 385 J/(kg K) and of water 4190 J/(kg K). Heat capacity of the container is neglected.
What is the final temperature?
A) T = 27.9 °C
B) T = 35.2 °C
C) T = 47.9 °C
D) T = 80.0 °C
E) T = 110 °C`, ["A"]],
  ["num", "single", `A proton starts from rest and is accelerated through a potential difference of 1500 V. It then enters a region with a uniform magnetic field of 0.20 T perpendicular to its velocity. The proton mass is 1.673×10⁻²⁷ kg and the elementary charge is 1.602×10⁻¹⁹ C.
What is the radius of the proton's path in the magnetic field?
A) r = 1.40 cm
B) r = 1.98 cm
C) r = 2.80 cm
D) r = 3.96 cm
E) r = 5.60 cm
F) Don't know`, ["C"]],
  ["num", "multiple", `A horizontal wire of mass 25 g lies in the east–west direction. A length of 0.40 m of the wire is in a uniform, horizontal magnetic field of 0.30 T that points north. A current in the wire makes it hover at rest. Use g = 9.82 m/s². In the following, I is the size of the current.
What is I and in which direction does the current flow?
A) I = 0.208 A
B) I = 1.02 A
C) I = 2.05 A
D) I = 4.09 A
E) The current flows toward the east.
F) The current flows toward the west.
G) Don't know`, ["C","E"]],
  ["num", "single", `A metal rod is pulled with the constant speed 3.0 m/s along two long, horizontal, parallel conducting rails. The rails are 0.50 m apart, are connected at one end by a 2.0 Ω resistor, and have negligible resistance. A uniform vertical magnetic field of 0.40 T fills the region. Friction is neglected.
What force is needed to pull the rod at constant speed?
A) F = 0.020 N
B) F = 0.060 N
C) F = 0.12 N
D) F = 0.18 N
E) F = 1.2 N
F) Don't know`, ["B"]],
  ["stat", "multiple", `Two fixed point charges, each +Q, are placed a distance d apart. A point charge −q is held at the midpoint between them.
Which of the following statements are correct?
A) The electric field due to the two charges +Q is zero at the midpoint.
B) The electric potential due to the two charges +Q is zero at the midpoint.
C) The net force on −q is zero when it is at the midpoint.
D) If −q is displaced slightly along the line toward one of the charges +Q, it is pulled back toward the midpoint.
E) If −q is displaced slightly perpendicular to the line between the charges, it is pulled back toward the midpoint.
F) The electric potential energy of the two charges +Q alone is negative.
G) The electric potential due to the two charges +Q is positive at the midpoint.`, ["A","C","E","G"]],
  ["stat", "multiple", `A strong bar magnet is dropped with its north pole down into a long, vertical copper tube. The magnet does not touch the tube. Air resistance is neglected.
Which of the following statements are correct?
A) The magnet falls with the acceleration g, since copper is not magnetic.
B) The induced currents in the tube exert an upward force on the magnet.
C) Part of the mechanical energy of the magnet is converted into thermal energy in the tube.
D) If the tube is long enough, the magnet reaches a constant speed.
E) Induced currents only flow if the magnet touches the tube.
F) The induced current in the tube just below the magnet flows in the same direction as the induced current just above it.
G) The acceleration of the magnet is larger than g.`, ["B","C","D"]],
];

/* Seventieth set (2026-12-20, hold-out): 25 questions in a whole-exam mix; blind 8 right, 2 wrong, unchanged after the fixes to H67-J69 */
const K70 = [
  ["num", "single", `The density of a solid cylinder is found from ρ = 4m/(πd²L). The measured values are m = (152.0 ± 0.5) g, d = (2.50 ± 0.02) cm and L = (8.00 ± 0.05) cm, all with independent uncertainties. What is the density with its uncertainty?
A) ρ = (3.87 ± 0.04) g/cm³
B) ρ = (3.87 ± 0.07) g/cm³
C) ρ = (3.87 ± 0.10) g/cm³
D) ρ = (3.87 ± 0.4) g/cm³
E) ρ = (3.87 ± 0.07) kg/m³
F) Don't know`, ["B"]],
  ["num", "multiple", `The acceleration of free fall is found by dropping a steel ball from rest and timing the fall, using g = 2h/t². The measured values are h = (1.20 ± 0.02) m and t = (0.495 ± 0.005) s, with independent uncertainties. Which of the following statements are correct?
A) The contribution of the time measurement to the relative uncertainty of g is larger than the contribution of the height measurement.
B) The contribution of the height measurement to the relative uncertainty of g is larger than the contribution of the time measurement.
C) The relative uncertainty of g is about 2.6 %.
D) The relative uncertainty of g is about 3.7 %.
E) The result can be written g = (9.8 ± 0.3) m/s².
F) The result can be written g = (9.80 ± 0.03) m/s².
G) The two contributions to the relative uncertainty of g are equal.
H) Don't know`, ["A","C","E"]],
  ["sym", "multiple", `In a model of small oscillations of a liquid drop, the oscillation time depends on the surface tension σ (unit N/m), the density ρ and the radius r of the drop. Which of the following expressions have the dimension of time?
A) √(ρr³/σ)
B) r√(ρr/σ)
C) √(σr³/ρ)
D) √(σ/(ρr))
E) ρr³/σ
F) √(ρr/σ)
G) σ/(ρr²)
H) Don't know`, ["A","B"]],
  ["stat", "multiple", `A student measures the period of a pendulum five times and gets 2.04 s, 2.08 s, 2.01 s, 2.06 s and 2.11 s. A sixth measurement gives 2.19 s. Which of the following statements are correct?
A) The mean of the first five measurements is 2.06 s.
B) The sample standard deviation of the first five measurements is 0.038 s.
C) The sample standard deviation of the first five measurements is 0.019 s.
D) The sixth measurement deviates from the mean of the first five by more than three standard deviations.
E) The sixth measurement is consistent with the first five.
F) The uncertainty of the mean of the first five measurements is about 0.017 s.
G) The sixth measurement lies within one standard deviation of the mean of the first five.
H) Don't know`, ["A","B","D","F"]],
  ["num", "single", `A drone climbs vertically at a constant speed of 3.0 m/s. When it is 24 m above the ground, a loose bolt falls off the drone. Ignore air resistance. How long does it take the bolt to reach the ground?
A) t = 0.31 s
B) t = 1.93 s
C) t = 2.21 s
D) t = 2.54 s
E) t = 2.85 s
F) t = 8.00 s
G) Don't know`, ["D"]],
  ["num", "multiple", `A skateboarder starts from rest and rolls 6.0 m down a straight ramp inclined 15° to the horizontal. Ignore friction and air resistance. What is the acceleration along the ramp and the speed after the 6.0 m?
A) a = 2.54 m/s²
B) a = 4.91 m/s²
C) a = 9.49 m/s²
D) v = 5.52 m/s
E) v = 7.68 m/s
F) v = 10.7 m/s
G) v = 30.5 m/s
H) Don't know`, ["A","D"]],
  ["stat", "multiple", `A heavy truck and a small car collide head-on on a straight road. During the collision the forces from the road and air are negligible compared with the force between the vehicles. Which of the following statements are correct?
A) The force the car exerts on the truck is equal in magnitude to the force the truck exerts on the car.
B) The force the truck exerts on the car is larger in magnitude than the force the car exerts on the truck.
C) The force the car exerts on the truck is larger in magnitude than the force the truck exerts on the car.
D) The changes in momentum of the two vehicles have equal magnitudes.
E) The car has a larger magnitude of acceleration than the truck.
F) The truck has a larger magnitude of acceleration than the car.
G) The magnitude of the change in velocity of the car is smaller than that of the truck.
H) Don't know`, ["A","D","E"]],
  ["sym", "single", `A small ball of mass m moves with speed v in a horizontal circle of radius r on a frictionless table. It is held by a string that passes through a small hole in the table, and a person below the table slowly pulls the string until the radius is r/2. How much work does the person do on the ball?
A) W = 1/2 mv²
B) W = mv²
C) W = 3/2 mv²
D) W = 2mv²
E) W = 3mv²
F) W = 4mv²
G) Don't know`, ["C"]],
  ["num", "single", `A solid disc flywheel of mass 12 kg and radius 0.25 m rotates at 600 rpm. A brake pad presses on the rim and gives a constant tangential friction force of 30 N. How long does it take the flywheel to stop?
A) t = 0.50 s
B) t = 1.57 s
C) t = 3.14 s
D) t = 6.28 s
E) t = 12.6 s
F) t = 30.0 s
G) Don't know`, ["C"]],
  ["num", "single", `A block of mass 2.00 kg rests against the free end of a horizontal spring (not attached) with spring constant 500 N/m, compressed 0.20 m. The spring is released and the block slides along the floor, where the coefficient of kinetic friction is 0.25 both while the spring pushes and afterwards. How far from the point where the spring reaches its natural length does the block slide before it stops?
A) d = 1.02 m
B) d = 1.84 m
C) d = 2.04 m
D) d = 2.24 m
E) d = 3.87 m
F) d = 4.07 m
G) Don't know`, ["B"]],
  ["num", "single", `Hailstones of mass 5.0 g fall vertically at 20 m/s onto a flat roof at a rate of 400 stones per second, and each bounces straight up with a speed of 12 m/s. What is the average force from the hail on the roof? Ignore the weight of the stones during the contact.
A) F = 0.16 N
B) F = 16 N
C) F = 24 N
D) F = 40 N
E) F = 64 N
F) F = 128 N
G) Don't know`, ["E"]],
  ["num", "single", `A coin lies on a horizontal turntable at a distance of 0.20 m from the axis. The coefficient of static friction between the coin and the turntable is 0.50. The angular speed of the turntable is increased slowly from zero. At which angular speed does the coin start to slip?
A) ω = 0.79 rad/s
B) ω = 3.50 rad/s
C) ω = 4.96 rad/s
D) ω = 7.01 rad/s
E) ω = 24.6 rad/s
F) ω = 47.3 rad/s`, ["C"]],
  ["num", "single", `The gravitational acceleration on the surface of the Earth is g. The radius of the Earth is 6.37×10⁶ m. At what height above the surface is the gravitational acceleration g/9?
A) h = 7.08×10² km
B) h = 3.19×10³ km
C) h = 6.37×10³ km
D) h = 1.27×10⁴ km
E) h = 1.91×10⁴ km
F) h = 5.73×10⁴ km
G) Don't know`, ["D"]],
  ["num", "single", `A uniform ladder of mass 12.0 kg leans against a smooth vertical wall and stands on rough horizontal ground. The ladder makes an angle of 60° with the ground and is in equilibrium. What is the friction force from the ground on the ladder?
A) f = 34.0 N
B) f = 58.9 N
C) f = 68.0 N
D) f = 102. N
E) f = 118. N
F) f = 204. N
G) Don't know`, ["A"]],
  ["sym", "single", `A solid sphere of mass m and radius R, with moment of inertia 2/5 mR², starts from rest and rolls without slipping down a slope until it has descended a vertical height h. What is its speed v at that point?
A) v = √(gh)
B) v = √(4gh/3)
C) v = √(10gh/7)
D) v = √(3gh/2)
E) v = √(2gh)
F) v = √(7gh/5)
G) Don't know`, ["C"]],
  ["stat", "multiple", `An ideal gas in an insulated cylinder with a piston is expanded slowly (reversibly) and adiabatically. Which of the following statements are correct?
A) No heat is exchanged between the gas and the surroundings.
B) The internal energy of the gas decreases.
C) The gas does positive work on the surroundings.
D) The temperature of the gas stays constant.
E) The entropy of the gas stays constant.
F) The entropy of the universe increases.
G) At the final volume the pressure is lower than it would be after an isothermal expansion from the same initial state to the same volume.
H) Don't know`, ["A","B","C","E","G"]],
  ["num", "single", `A 0.060 kg ice cube at −10.0 °C is dropped into 0.30 kg of water at 25.0 °C in a well-insulated container. The specific heat of ice is 2100 J/(kg K), that of water is 4190 J/(kg K) and the latent heat of fusion of ice is 334 kJ/kg. What is the final temperature?
A) T = 0.0 °C
B) T = 5.9 °C
C) T = 6.7 °C
D) T = 7.5 °C
E) T = 13.4 °C
F) T = 20.0 °C
G) Don't know`, ["C"]],
  ["stat", "multiple", `A device takes 800 J of heat from a reservoir at 450 K, delivers 300 J of work, and rejects 500 J of heat to a reservoir at 300 K during each cycle. Which of the following statements are correct?
A) The device violates the first law of thermodynamics.
B) The device violates the second law of thermodynamics.
C) The efficiency of the device is 0.375.
D) The maximum possible efficiency of an engine working between these two reservoirs is 0.33.
E) The device would be possible if it worked reversibly.
F) The total entropy of the two reservoirs decreases in each cycle.
G) The device works as a refrigerator.
H) Don't know`, ["B","C","D","F"]],
  ["num", "single", `A container with rigid insulated walls is divided in two equal halves by a partition. One half contains 0.50 mol of an ideal gas and the other half is evacuated. The partition is removed and the gas expands freely to fill the whole container. What is the entropy change of the gas?
A) ΔS = −2.88 J/K
B) ΔS = 0
C) ΔS = 1.25 J/K
D) ΔS = 2.88 J/K
E) ΔS = 4.16 J/K
F) ΔS = 5.76 J/K
G) Don't know`, ["D"]],
  ["num", "multiple", `2.0 mol of a monatomic ideal gas is heated at constant pressure from 300 K to 450 K. What is the work done by the gas and the heat added to the gas?
A) W = 2.49 kJ
B) W = 3.74 kJ
C) W = 6.24 kJ
D) Q = 3.74 kJ
E) Q = 6.24 kJ
F) Q = 8.73 kJ
G) Don't know`, ["A","E"]],
  ["num", "multiple", `A singly charged positive ion (charge +1.60×10⁻¹⁹ C) moves in the +x direction with speed 5.0×10⁵ m/s through a uniform magnetic field of 0.20 T pointing in the +z direction. What is the magnetic force on the ion at this moment? Use a right-handed coordinate system.
A) F = 8.0×10⁻¹⁵ N
B) F = 1.6×10⁻¹⁴ N
C) F = 3.2×10⁻¹⁴ N
D) The force points in the +y direction
E) The force points in the −y direction
F) The force points in the +x direction
G) The force points in the −z direction
H) Don't know`, ["B","E"]],
  ["stat", "multiple", `Two point charges, +2q at x = 0 and −q at x = d, are fixed on the x-axis. The potential is zero at infinity. Which of the following statements are correct?
A) The electric field is zero at some point between the charges.
B) The electric field is zero at some point on the x-axis to the right of the charge −q.
C) The electric field is zero at some point on the x-axis to the left of the charge +2q.
D) The potential is zero at some point between the charges.
E) The potential energy of the pair of charges is negative.
F) The potential is positive at every point between the charges.
G) The force on −q from +2q is larger in magnitude than the force on +2q from −q.
H) Don't know`, ["B","D","E"]],
  ["num", "single", `A passenger jet with a wingspan of 36 m flies horizontally at 900 km/h at a place where the vertical component of the Earth's magnetic field is 4.5×10⁻⁵ T. What is the potential difference between the wingtips?
A) 4.05×10⁻³ V
B) 0.203 V
C) 0.405 V
D) 0.810 V
E) 1.46 V
F) Don't know`, ["C"]],
  ["sym", "single", `A square loop of side a and resistance R is pulled with constant speed v out of a region with a uniform magnetic field B perpendicular to the plane of the loop. One side of the loop is still inside the field region. What is the magnitude of the external force needed to keep the speed constant? Ignore gravity and friction.
A) F = Bav/R
B) F = B²a²v/R
C) F = B²av/R
D) F = Ba²v/R
E) F = B²a²v²/R
F) F = 2B²a²v/R
G) Don't know`, ["B"]],
  ["num", "single", `A horizontal copper wire of length 25 cm and mass 5.0 g lies perpendicular to a uniform horizontal magnetic field of 0.040 T. What current in the wire makes the magnetic force on the wire exactly balance its weight?
A) I = 0.50 A
B) I = 2.46 A
C) I = 4.91 A
D) I = 9.82 A
E) I = 19.6 A
F) Don't know`, ["C"]],
];

const L71 = [
  ["num", "multiple", `A stone is dropped from rest from a bridge that is 20.0 m above the water. Air resistance is neglected and g = 9.82 m/s².
Which statements are correct?
A) The stone hits the water after 2.02 s.
B) The stone hits the water after 4.07 s.
C) The speed of the stone just before it hits the water is 19.8 m/s.
D) The speed of the stone just before it hits the water is 39.6 m/s.
E) The average speed of the stone during the fall is 19.8 m/s.
F) The stone has fallen 9.82 m after 1.0 s.
G) The speed of the stone when it is 10.0 m below the bridge is 14.0 m/s.
H) Don't know`, ["A","C","G"]],
  ["stat", "multiple", `A ball is thrown vertically upwards from the ground. Air resistance can be neglected.
Which of the following statements are correct?
A) At the highest point the velocity of the ball is zero.
B) At the highest point the acceleration of the ball is zero.
C) At the highest point the acceleration of the ball is g directed downwards.
D) The time the ball takes to rise to its highest point equals the time it takes to fall back to the launch height.
E) When the ball returns to the launch point its speed equals its launch speed.
F) At the highest point the net force on the ball is zero.
G) At half of the maximum height the speed is half of the launch speed.
H) Don't know`, ["A","C","D","E"]],
  ["num", "multiple", `A block of mass 5.0 kg is at rest on a horizontal floor. It is pushed with a constant horizontal force of 30 N. The coefficient of kinetic friction between the block and the floor is 0.40 and g = 9.82 m/s². Consider the first 3.0 s of the motion.
Which statements are correct?
A) The friction force on the block is 19.6 N.
B) The friction force on the block is 30 N.
C) The acceleration of the block is 2.07 m/s².
D) The acceleration of the block is 6.0 m/s².
E) The speed of the block after 3.0 s is 6.2 m/s.
F) The block moves 18.6 m in the 3.0 s.
G) The work done by friction in the 3.0 s is −183 J.
H) The kinetic energy of the block after 3.0 s is 280 J.`, ["A","C","E","G"]],
  ["stat", "multiple", `A car drives with constant speed around a flat, circular curve. The friction between the tyres and the road keeps the car on the curve.
Which of the following statements are correct?
A) The net force on the car points towards the centre of the curve.
B) The friction force between the tyres and the road provides the centripetal force.
C) The car is in equilibrium because its speed is constant.
D) If the speed is doubled on the same curve, the friction force needed becomes four times as large.
E) The centripetal force must be drawn as an extra force in addition to friction in a free-body diagram of the car.
F) The acceleration of the car is zero.
G) The work done by the net force on the car during one revolution is zero.
H) The maximum speed without skidding does not depend on the mass of the car.
I) Don't know`, ["A","B","D","G","H"]],
  ["num", "multiple", `A skater of mass 60 kg glides on ice with speed 4.0 m/s. She catches a stationary child of mass 20 kg and holds on to the child. The friction between the skates and the ice is negligible.
Which of the following statements are correct?
A) The final speed of the skater and the child is 3.0 m/s.
B) The final speed of the skater and the child is 3.4 m/s.
C) The total momentum of skater and child is the same before and after the catch.
D) The total kinetic energy of skater and child is the same before and after the catch.
E) 120 J of kinetic energy is converted to other forms of energy.
F) The child gains 120 J of kinetic energy.
G) The impulse on the child is 60 N·s.
H) The impulse on the skater is 60 N·s in the direction of her original motion.`, ["A","C","E","G"]],
  ["stat", "multiple", `A solid cylinder and a thin-walled hollow cylinder have the same mass and the same outer radius. They are released from rest at the top of the same slope and roll without slipping down to the bottom.
Which statements are correct?
A) The solid cylinder reaches the bottom first.
B) The two cylinders reach the bottom at the same time.
C) At the bottom the solid cylinder has the larger speed.
D) At the bottom the two cylinders have the same total kinetic energy.
E) The static friction force does work that turns mechanical energy into heat.
F) A larger fraction of the kinetic energy of the hollow cylinder is rotational energy.
G) The acceleration of the hollow cylinder is g sinθ.
H) The friction force on each cylinder is zero.`, ["A","C","D","F"]],
  ["num", "multiple", `Use g = 9.82 m/s² at the surface of the Earth, whose radius is R = 6.37×10⁶ m. The gravitational acceleration is proportional to 1/r², where r is the distance from the centre of the Earth. An astronaut of mass 80 kg is at a height 6.37×10⁶ m above the surface.
Which statements are correct?
A) The gravitational acceleration at the astronaut's position is 2.46 m/s².
B) The gravitational acceleration at the astronaut's position is 4.91 m/s².
C) The gravitational force on the astronaut is 196 N.
D) The mass of the astronaut is 20 kg at that height.
E) The escape speed from the surface of the Earth is 11.2 km/s.
F) The escape speed from the surface of the Earth is 7.9 km/s.
G) The escape speed does not depend on the mass of the object that leaves.
H) Don't know`, ["A","C","E","G"]],
  ["stat", "multiple", `A block is attached to a horizontal spring and moves back and forth on a frictionless surface with amplitude A.
Which of the following statements are correct?
A) The speed of the block is greatest at the equilibrium position.
B) The magnitude of the acceleration is greatest at the turning points.
C) The total mechanical energy of the block and spring is constant.
D) The period of the oscillation increases when the amplitude increases.
E) When the displacement is A/2, the kinetic energy is half of the total energy.
F) If the mass is doubled, the period is multiplied by √2.
G) If the amplitude is doubled, the maximum speed is doubled.
H) The acceleration is greatest at the equilibrium position.`, ["A","B","C","F","G"]],
  ["num", "multiple", `A block of mass 0.50 kg is attached to a horizontal spring with spring constant 80 N/m and oscillates on a frictionless surface with amplitude 0.10 m.
Which statements are correct?
A) The period is 0.50 s.
B) The period is 0.25 s.
C) The maximum speed is 1.27 m/s.
D) The maximum speed is 2.5 m/s.
E) The total mechanical energy is 0.40 J.
F) The total mechanical energy is 0.80 J.
G) The maximum acceleration is 16 m/s².
H) The speed when the displacement is 0.050 m is 0.63 m/s.`, ["A","C","E","G"]],
  ["stat", "multiple", `A person stands on a bathroom scale in an elevator. The elevator is moving upwards and slows down as it approaches the top floor.
Which of the following statements are correct?
A) The acceleration of the elevator is directed downwards.
B) The reading of the scale is smaller than the weight of the person.
C) The reading of the scale is zero.
D) The gravitational force on the person is smaller than when the elevator is at rest.
E) The tension in the cable is smaller than the total weight of the elevator and the person.
F) The reading of the scale is larger than the weight of the person.
G) The velocity of the elevator is directed downwards.
H) The normal force on the person and the gravitational force on the person are an action-reaction pair.
I) Don't know`, ["A","B","E"]],
  ["num", "multiple", `A sled of mass 12 kg slides from rest down a straight slope that makes an angle of 20° with the horizontal. The coefficient of kinetic friction is 0.10, the slope is 15 m long and g = 9.82 m/s².
Which statements are correct?
A) The normal force on the sled is 111 N.
B) The normal force on the sled is 118 N.
C) The friction force on the sled is 11.1 N.
D) The acceleration of the sled is 2.44 m/s².
E) The acceleration of the sled is 3.36 m/s².
F) The speed of the sled at the bottom is 8.55 m/s.
G) The sled takes 3.51 s to reach the bottom.
H) The thermal energy produced by friction is 1.66 kJ.`, ["A","C","D","F","G"]],
  ["stat", "multiple", `A person carries a suitcase horizontally at constant speed along a straight corridor.
Which of the following statements are correct?
A) The work done by gravity on the suitcase is zero.
B) The work done by the hand on the suitcase is zero.
C) The force of the hand on the suitcase is equal in magnitude to the weight of the suitcase.
D) The hand does positive work because it holds the suitcase up.
E) The net work done on the suitcase is zero.
F) The power delivered by the hand to the suitcase is mgv.
G) The work done by gravity on the suitcase depends on the path taken between two points.
H) Don't know`, ["A","B","C","E"]],
  ["num", "multiple", `A ball of mass 0.50 kg is swung on a light string of length 0.80 m in a vertical circle. At the top of the circle the speed of the ball is 4.0 m/s. Use g = 9.82 m/s².
Which statements are correct?
A) The tension in the string at the top is 5.09 N.
B) The tension in the string at the top is 10.0 N.
C) The smallest speed at the top for which the string stays taut is 2.80 m/s.
D) The speed of the ball at the bottom is 6.89 m/s.
E) The tension in the string at the bottom is 34.6 N.
F) The tension in the string at the bottom is 24.7 N.
G) The speed of the ball is constant during the motion.`, ["A","C","D","E"]],
  ["stat", "multiple", `A figure skater spins about a vertical axis with her arms stretched out. She then pulls her arms close to her body. The friction between the skates and the ice can be neglected.
Which of the following statements are correct?
A) The angular momentum of the skater is constant.
B) The angular velocity of the skater increases.
C) The rotational kinetic energy of the skater is constant.
D) The rotational kinetic energy of the skater increases.
E) The moment of inertia of the skater increases.
F) The net external torque about the vertical axis is zero.
G) The angular momentum increases because the angular velocity increases.`, ["A","B","D","F"]],
  ["num", "multiple", `A rifle of mass 4.0 kg fires a bullet of mass 10 g with a speed of 600 m/s. The rifle can move freely. The bullet spends 2.0 ms in the barrel.
Which statements are correct?
A) The recoil speed of the rifle is 1.5 m/s.
B) The recoil speed of the rifle is 15 m/s.
C) The magnitudes of the momenta of the bullet and the rifle are equal.
D) The kinetic energy of the bullet is 1.80 kJ.
E) The rifle gets the same kinetic energy as the bullet.
F) The average force on the bullet in the barrel is 1.5 kN.
G) The impulse on the bullet is 6.0 N·s.
H) Don't know`, ["A","C","D","G"]],
  ["stat", "multiple", `An arrow is shot with a speed v from level ground at an angle of 40° above the horizontal. Air resistance is neglected and the arrow lands on the ground again.
Which of the following statements are correct?
A) The horizontal component of the velocity is constant during the flight.
B) The acceleration of the arrow is zero at the highest point.
C) The speed of the arrow is smallest at the highest point.
D) The speed of the arrow just before landing equals its launch speed.
E) The time the arrow takes to rise is longer than the time it takes to fall.
F) The range is largest for a launch angle of 60°.
G) The kinetic energy of the arrow is constant during the flight.
H) Don't know`, ["A","C","D"]],
  ["num", "multiple", `A metro train starts from rest and accelerates uniformly at 1.2 m/s² for 10 s. It then travels at constant speed for 30 s and finally brakes uniformly to a stop in 6.0 s.
Which statements are correct?
A) The maximum speed of the train is 12 m/s.
B) The distance travelled during the acceleration is 120 m.
C) The magnitude of the acceleration during braking is 2.0 m/s².
D) The total distance travelled is 456 m.
E) The total distance travelled is 420 m.
F) The average speed over the whole journey is 12 m/s.
G) The average speed over the whole journey is 9.9 m/s.
H) The distance travelled during braking is 72 m.`, ["A","C","D","G"]],
  ["stat", "multiple", `A person pushes horizontally on a heavy crate resting on a rough floor, but the crate does not move.
Which of the following statements are correct?
A) The static friction force on the crate has the same magnitude as the push.
B) The static friction force on the crate has its maximum possible value.
C) The crate does not move because the push and the reaction force cancel each other.
D) The net force on the crate is zero.
E) The force of the person on the crate and the force of the crate on the person are equal in magnitude.
F) The friction force on the crate equals the kinetic friction coefficient times the normal force.
G) The floor exerts a forward friction force on the shoes of the person.
H) The work done by the person on the crate is zero.
I) Don't know`, ["A","D","E","G","H"]],
  ["num", "multiple", `A spring with spring constant 400 N/m is compressed 0.15 m and used to launch a ball of mass 0.20 kg along a smooth horizontal surface. The ball then rolls up a smooth, frictionless ramp. Rotation of the ball can be neglected and g = 9.82 m/s².
Which statements are correct?
A) The energy stored in the compressed spring is 4.5 J.
B) The energy stored in the compressed spring is 9.0 J.
C) The speed of the ball when it leaves the spring is 6.7 m/s.
D) The speed of the ball when it leaves the spring is 3.4 m/s.
E) The ball reaches a maximum height of 2.29 m on the ramp.
F) The ball reaches a maximum height of 1.15 m on the ramp.
G) The speed of the ball at a height of 1.00 m on the ramp is 5.04 m/s.
H) The speed of the ball at a height of 1.00 m on the ramp is 4.5 m/s.`, ["A","C","E","G"]],
  ["stat", "multiple", `A planet moves around the Sun in an elliptical orbit.
Which of the following statements are correct?
A) The speed of the planet is greatest when it is closest to the Sun.
B) The angular momentum of the planet about the Sun is constant.
C) The kinetic energy of the planet is constant.
D) The gravitational force of the Sun does no work on the planet at any point of the orbit.
E) The line from the Sun to the planet sweeps out equal areas in equal times.
F) The net force on the planet always points towards the Sun.
G) The period of the planet is proportional to the semi-major axis of the orbit.
H) Don't know`, ["A","B","E","F"]],
  ["num", "multiple", `The moon Io orbits Jupiter in an almost circular orbit of radius 4.22×10⁸ m with a period of 1.77 days (1 day = 86400 s). Use G = 6.674×10⁻¹¹ N m²/kg². Another moon, Europa, orbits at a radius of 6.71×10⁸ m.
Which statements are correct?
A) The mass of Jupiter is 1.90×10²⁷ kg.
B) The mass of Jupiter is 3.8×10²⁷ kg.
C) The orbital speed of Io is 17.3 km/s.
D) The orbital speed of Io is 1.73 km/s.
E) The centripetal acceleration of Io is 0.71 m/s².
F) The orbital period of Europa is 3.55 days.
G) The orbital period of Europa is 2.81 days.
H) The orbital speed of Europa is larger than that of Io.`, ["A","C","E","F"]],
  ["stat", "multiple", `Two objects collide in one dimension on a frictionless surface. No external forces act on the system of the two objects.
Which of the following statements are correct?
A) In a perfectly inelastic collision the objects move with a common velocity afterwards.
B) In a perfectly inelastic collision all the kinetic energy of the system is lost.
C) The total momentum of the system is conserved in any collision.
D) In an elastic collision the total kinetic energy is conserved.
E) In an elastic collision between two objects of equal mass where one is initially at rest, the objects exchange velocities.
F) The total momentum is conserved only if the kinetic energy is conserved.
G) In an elastic collision the relative speed of approach equals the relative speed of separation.
H) Don't know`, ["A","C","D","E","G"]],
  ["num", "multiple", `A rope is wound around a solid cylindrical pulley of mass 4.0 kg and radius 0.20 m that can rotate freely about its horizontal axis. A mass of 2.0 kg hangs from the free end of the rope and is released from rest. The rope does not slip. Use g = 9.82 m/s².
Which statements are correct?
A) The moment of inertia of the pulley is 0.080 kg m².
B) The acceleration of the hanging mass is 4.91 m/s².
C) The acceleration of the hanging mass is 9.82 m/s².
D) The tension in the rope is 19.6 N.
E) The tension in the rope is 9.82 N.
F) The angular acceleration of the pulley is 24.6 rad/s².
G) The angular acceleration of the pulley is 49.1 rad/s².
H) The speed of the hanging mass after it has fallen 1.5 m is 5.4 m/s.
I) Don't know`, ["A","B","E","F"]],
  ["num", "multiple", `A car of mass 1200 kg drives with constant speed 20 m/s up a straight road that makes an angle of 6.0° with the horizontal. The total resistive force (air and rolling resistance) is 400 N. Use g = 9.82 m/s².
Which statements are correct?
A) The driving force of the engine on the car is 1.63 kN.
B) The driving force of the engine on the car is 400 N.
C) The power delivered to the car by the engine is 32.6 kW.
D) The power delivered to the car by the engine is 8.0 kW.
E) The potential energy of the car increases at a rate of 24.6 kW.
F) The net force on the car is zero.
G) The kinetic energy of the car increases at a rate of 8.0 kW.
H) Don't know`, ["A","C","E","F"]],
];

const M72 = [
  ["num", "multiple", `2.0 mol of a monatomic ideal gas is heated at constant pressure from 300 K to 450 K. Use R = 8.314 J/(mol·K).
Which statements are correct?
A) The gas does 2.49 kJ of work on its surroundings.
B) The internal energy of the gas increases by 3.74 kJ.
C) The heat added to the gas is 3.74 kJ.
D) The heat added to the gas is 6.24 kJ.
E) The work done by the gas is 6.24 kJ.
F) The final volume is 1.5 times the initial volume.
G) The pressure of the gas increases by 50 %.
H) Don't know`, ["A","B","D","F"]],
  ["stat", "multiple", `An ideal gas in a cylinder with a movable piston expands slowly while it is in thermal contact with a large heat reservoir, so its temperature stays constant.
Which statements are correct?
A) The internal energy of the gas does not change.
B) The heat absorbed by the gas equals the work done by the gas.
C) The entropy of the gas increases.
D) The temperature of the gas decreases.
E) The pressure of the gas decreases.
F) Heat flows from the gas to the reservoir.
G) The surroundings do positive work on the gas.
H) Don't know`, ["A","B","C","E"]],
  ["num", "multiple", `A Carnot engine works between a hot reservoir at 500 K and a cold reservoir at 300 K. In each cycle it absorbs 2000 J of heat from the hot reservoir.
Which statements are correct?
A) The efficiency of the engine is 0.40.
B) The work done per cycle is 800 J.
C) The heat rejected to the cold reservoir per cycle is 1200 J.
D) The heat rejected to the cold reservoir per cycle is 800 J.
E) The total entropy change of the two reservoirs per cycle is zero.
F) The entropy of the hot reservoir decreases by 6.7 J/K per cycle.
G) An engine with efficiency 0.50 between the same reservoirs is possible.
H) Don't know`, ["A","B","C","E"]],
  ["stat", "multiple", `A household refrigerator runs steadily, taking in electrical work and keeping its interior colder than the kitchen.
Which statements are correct?
A) The heat given off to the kitchen is larger than the heat removed from the interior.
B) The coefficient of performance of a refrigerator can be larger than 1.
C) The refrigerator can move heat from the cold interior to the warm kitchen without any work input.
D) The entropy of the universe cannot decrease while the refrigerator runs.
E) The entropy of the cold interior decreases as heat is removed from it.
F) The work input equals the heat removed from the interior.
G) The heat given off to the kitchen is smaller than the work input.
H) Don't know`, ["A","B","D","E"]],
  ["num", "multiple", `A freezer keeps its inside at −18 °C in a room at 22 °C. It uses an electrical power of 60 W and removes heat from the inside at a rate of 150 W.
Which statements are correct?
A) The coefficient of performance of the freezer is 2.5.
B) Heat is released to the room at a rate of 210 W.
C) Heat is released to the room at a rate of 90 W.
D) The coefficient of performance of a Carnot refrigerator between these temperatures is 6.4.
E) The freezer reaches about 39 % of the Carnot coefficient of performance.
F) The coefficient of performance of the freezer is larger than the Carnot value.
G) The freezer violates the second law of thermodynamics.
H) Don't know`, ["A","B","D","E"]],
  ["num", "multiple", `A 0.200 kg block of copper at 100 °C is dropped into 0.500 kg of water at 20 °C in a well-insulated container. The specific heat capacities are c(Cu) = 385 J/(kg·K) and c(water) = 4190 J/(kg·K). Heat exchange with the container can be ignored.
Which statements are correct?
A) The final temperature is 22.8 °C.
B) The heat lost by the copper equals the heat gained by the water.
C) The water gains about 6 kJ of heat.
D) The final temperature is 60 °C, the average of the two start temperatures.
E) The temperature of the copper falls by much more than the temperature of the water rises.
F) The temperature of the copper falls by the same amount as the temperature of the water rises.
G) The final temperature would be 22.8 °C even if the amount of water were doubled.
H) Don't know`, ["A","B","C","E"]],
  ["stat", "multiple", `Heat can be transferred by conduction, convection and radiation.
Which statements are correct?
A) For steady conduction through a slab, the heat flow is proportional to the temperature difference across it.
B) Doubling the thickness of a slab halves the conductive heat flow, other things equal.
C) Doubling the area of a slab halves the conductive heat flow, other things equal.
D) A black body at 600 K radiates 16 times as much power as the same body at 300 K.
E) Convection can transfer heat through a perfect vacuum.
F) The power radiated by a body is proportional to the fourth power of its temperature in °C.
G) Doubling the temperature in kelvin doubles the radiated power.
H) Don't know`, ["A","B","D"]],
  ["num", "multiple", `A window pane of area 1.5 m² and thickness 4.0 mm has thermal conductivity k = 0.80 W/(m·K). The inside temperature is 20 °C and the outside temperature is −5 °C. Assume steady conditions and that the surfaces of the glass have the room and outdoor temperatures.
Which statements are correct?
A) The heat flow through the pane is 7.5 kW.
B) The heat flow through the pane is 7.5 W.
C) If the pane were twice as thick, the heat flow would be 3.75 kW.
D) If the outside temperature were −15 °C, the heat flow would be 10.5 kW.
E) Doubling both the area and the thickness of the pane leaves the heat flow unchanged.
F) Converting the temperatures to kelvin (293 K and 268 K) gives a larger heat flow.
G) Don't know`, ["A","C","D","E"]],
  ["num", "multiple", `0.50 kg of ice at 0 °C is put into 2.0 kg of water at 40 °C in an insulated container. The latent heat of fusion of ice is 334 kJ/kg and the specific heat capacity of water is 4190 J/(kg·K).
Which statements are correct?
A) All the ice melts.
B) The final temperature is 16 °C.
C) The final temperature is 32 °C.
D) Melting the ice requires 167 kJ.
E) The container ends as a mixture of ice and water at 0 °C.
F) The warm water gives off about 200 kJ of heat while cooling to the final temperature.
G) The final temperature is 20 °C, the average of 0 °C and 40 °C.
H) Don't know`, ["A","B","D","F"]],
  ["stat", "multiple", `An ideal gas in a thermally insulated cylinder is compressed reversibly by a piston.
Which statements are correct?
A) No heat is exchanged with the surroundings.
B) The work done on the gas increases its internal energy.
C) The temperature of the gas rises.
D) The pressure after compression is higher than it would be after an isothermal compression to the same volume.
E) The internal energy of the gas is unchanged.
F) The gas gives off heat to the surroundings.
G) The entropy of the gas decreases.
H) The entropy of the gas is unchanged.`, ["A","B","C","D","H"]],
  ["num", "multiple", `An inventor claims that an engine absorbs 900 J of heat from a reservoir at 600 K, rejects 500 J of heat to a reservoir at 300 K, and does 400 J of work in each cycle.
Which statements are correct?
A) The claim is consistent with the first law of thermodynamics.
B) The efficiency of the engine is 0.44.
C) The efficiency of the engine is 0.56.
D) The engine violates the second law of thermodynamics.
E) The Carnot efficiency between the two reservoirs is 0.50.
F) The entropy of the two reservoirs together increases by about 0.17 J/K per cycle.
G) The entropy of the two reservoirs together decreases per cycle.
H) Don't know`, ["A","B","E","F"]],
  ["num", "multiple", `1.0 kg of ice at 0 °C melts completely to water at 0 °C by absorbing heat from a large room at 20 °C. The latent heat of fusion of ice is 334 kJ/kg.
Which statements are correct?
A) The entropy of the ice-water system increases by 1.22 kJ/K.
B) The entropy of the room decreases by 1.14 kJ/K.
C) The entropy of the universe increases.
D) The entropy of the universe is unchanged.
E) The entropy of the ice-water system decreases because the water is more ordered than the ice.
F) The process is reversible.
G) If the ice melted in contact with a reservoir at 0 °C, the total entropy change would be zero.
H) Don't know`, ["A","B","C","G"]],
  ["num", "multiple", `A proton (m = 1.673×10⁻²⁷ kg, q = 1.602×10⁻¹⁹ C) is released from rest in a uniform electric field of magnitude 2.0×10³ N/C. It moves 5.0 mm along the field direction. Ignore gravity.
Which statements are correct?
A) The acceleration of the proton is about 1.9×10¹¹ m/s².
B) The speed of the proton after 5.0 mm is about 4.4×10⁴ m/s.
C) The proton gains 10 eV of kinetic energy.
D) An electron released in the same field would have a smaller acceleration.
E) The proton moves toward higher electric potential.
F) The potential difference between start and end positions is 10 V.
G) The proton gains 1.6×10⁻²¹ J of kinetic energy.
H) Don't know`, ["A","B","C","F"]],
  ["stat", "multiple", `Which statements about electric fields and electric potential are correct?
A) Electric field lines start on positive charges and end on negative charges.
B) Electric field lines can cross each other.
C) The electric field is zero wherever the potential is zero.
D) Equipotential surfaces are perpendicular to the electric field lines.
E) No net work is done on a charge that is moved along an equipotential surface.
F) A positive charge released from rest starts moving toward lower potential.
G) The electric field points toward higher potential.
H) Don't know`, ["A","D","E","F"]],
  ["num", "multiple", `Two small spheres carrying charges +3.0 μC and −3.0 μC are held fixed 0.20 m apart in vacuum. Use k = 8.99×10⁹ N·m²/C². Consider the point midway between the spheres.
Which statements are correct?
A) The electric field at the midpoint points toward the negative sphere.
B) The magnitude of the electric field at the midpoint is 5.4×10⁶ N/C.
C) The electric field at the midpoint is zero.
D) The electric potential at the midpoint is zero.
E) The electric potential energy of the pair of spheres is −0.40 J.
F) The electric force on each sphere is 4.0 N and repulsive.
G) The electric potential energy of the pair of spheres is +0.40 J.
H) Don't know`, ["A","B","D","E"]],
  ["stat", "multiple", `A charged particle moves in a region with a uniform magnetic field.
Which statements are correct?
A) The magnetic force does no work on the particle.
B) If the velocity is perpendicular to the field, the speed of the particle stays constant.
C) A particle at rest in the field feels no magnetic force.
D) A particle moving parallel to the field feels no magnetic force.
E) For a given field and a given particle, the radius of the circular path is proportional to the speed.
F) The period of the circular motion depends on the speed of the particle.
G) The magnetic force is parallel to the magnetic field.
H) The magnetic force changes the kinetic energy of the particle.`, ["A","B","C","D","E"]],
  ["num", "multiple", `A proton (m = 1.673×10⁻²⁷ kg, q = 1.602×10⁻¹⁹ C) moves at 3.0×10⁶ m/s perpendicular to a uniform magnetic field of 0.20 T.
Which statements are correct?
A) The radius of its circular path is about 0.16 m.
B) The magnetic force on the proton is 9.6×10⁻¹⁴ N.
C) The period of the circular motion is about 3.3×10⁻⁷ s.
D) A deuteron (twice the mass, same charge) at the same speed has a path radius of about 0.31 m.
E) Doubling the speed of the proton doubles the period.
F) The radius of the path is about 1.6 m.
G) The magnetic force changes the kinetic energy of the proton.
H) Don't know`, ["A","B","C","D"]],
  ["num", "multiple", `A straight horizontal wire of length 0.30 m carries a current of 8.0 A in a uniform magnetic field of 0.15 T. The wire is perpendicular to the field. The wire has mass 20 g and g = 9.82 m/s².
Which statements are correct?
A) The magnetic force on the wire is 0.36 N.
B) If the wire is turned to make an angle of 30° with the field, the force is 0.18 N.
C) If the wire is turned to be parallel to the field, the force is 0.36 N.
D) A current of about 4.4 A is needed for the magnetic force to balance the weight of the wire.
E) Reversing the current reverses the direction of the magnetic force.
F) The magnetic force on the wire is parallel to the magnetic field.
G) Doubling the current and halving the length of the wire leaves the force unchanged.
H) Don't know`, ["A","B","D","E","G"]],
  ["stat", "multiple", `The north pole of a bar magnet is moved toward a closed coil of wire along the axis of the coil.
Which statements are correct?
A) The induced current in the coil produces a magnetic field that opposes the increase of flux.
B) The coil is repelled by the magnet.
C) The induced emf is larger if the magnet is moved faster.
D) If the magnet is held at rest inside the coil, the induced emf is zero.
E) The induced current flows in the direction that attracts the magnet.
F) The induced emf depends on the flux itself and not on its rate of change.
G) The face of the coil nearest the magnet acts like a south pole.
H) Don't know`, ["A","B","C","D"]],
  ["num", "multiple", `A metal rod of length 0.40 m and negligible resistance slides with constant speed 3.0 m/s along two horizontal rails in a uniform vertical magnetic field of 0.50 T. The rails are connected through a resistor of 2.0 Ω.
Which statements are correct?
A) The induced emf is 0.60 V.
B) The current in the circuit is 0.30 A.
C) The magnetic force on the rod that opposes its motion is 0.060 N.
D) The power dissipated in the resistor is 0.18 W.
E) Doubling the speed doubles the emf and quadruples the dissipated power.
F) The power dissipated in the resistor is 0.060 W.
G) No external force is needed to keep the rod moving at constant speed.
H) The magnetic force on the rod points in the direction of its motion.`, ["A","B","C","D","E"]],
  ["stat", "multiple", `Which statements about solenoids and long straight wires are correct?
A) The magnetic field inside a long solenoid is approximately uniform.
B) The magnetic field inside a long solenoid is proportional to the current.
C) The magnetic field inside a long solenoid is proportional to the number of turns per unit length.
D) The magnetic field inside a long solenoid depends on the radius of the solenoid.
E) The magnetic field just outside a long solenoid is as large as inside it.
F) Doubling the number of turns while keeping the length and current fixed doubles the field inside.
G) The magnetic field around a long straight wire decreases as 1/r with the distance r from the wire.
H) The magnetic field lines of a long straight wire are straight lines parallel to the wire.`, ["A","B","C","F","G"]],
  ["num", "multiple", `A long solenoid has 800 turns over a length of 0.40 m and carries a current of 2.5 A. A separate long straight wire carries 5.0 A. Use μ₀ = 4π×10⁻⁷ T·m/A.
Which statements are correct?
A) The magnetic field inside the solenoid is about 6.3 mT.
B) Replacing it by a solenoid with 400 turns over 0.20 m and the same current leaves the field unchanged.
C) Halving the length of the solenoid while keeping the number of turns and the current doubles the field.
D) The magnetic field inside the solenoid is 2.5 mT.
E) The magnetic field 2.0 cm from the straight wire is 5.0×10⁻⁵ T.
F) The magnetic field 4.0 cm from the straight wire is 1.0×10⁻⁴ T.
G) The field of the solenoid at its ends is the same as in the middle.
H) Don't know`, ["A","B","C","E"]],
  ["stat", "multiple", `A positive test charge is moved in the electric field of a fixed positive point charge.
Which statements are correct?
A) Moving the test charge closer to the fixed charge increases the potential energy of the system.
B) The electric field does positive work on the test charge when it is moved away from the fixed charge.
C) The potential energy is usually chosen to be zero when the charges are infinitely far apart.
D) The electric potential of the fixed charge decreases as 1/r with the distance r.
E) The electric field of the fixed charge decreases as 1/r with the distance r.
F) The work done by the electric field depends on the path taken between two points.
G) If the test charge were negative, its potential energy would decrease as it moves closer to the fixed charge.
H) Don't know`, ["A","B","C","D","G"]],
  ["num", "multiple", `A coil of 50 turns and radius 4.0 cm is placed with its plane perpendicular to a uniform magnetic field. The field increases uniformly from 0 to 0.80 T in 0.20 s.
Which statements are correct?
A) The magnitude of the induced emf in the coil is 1.0 V.
B) A single turn of this coil would have an induced emf of 20 mV.
C) If the field increased in 0.10 s instead, the induced emf would be 2.0 V.
D) The induced emf is constant during the 0.20 s.
E) The induced current produces a magnetic field in the same direction as the increasing external field.
F) The induced emf is 4.0 V.
G) The induced emf is proportional to the number of turns.
H) Don't know`, ["A","B","C","D","G"]],
  ["stat", "multiple", `A charged particle moves through a region where a uniform electric field and a uniform magnetic field are perpendicular to each other and to the velocity of the particle. The particle passes through undeflected.
Which statements are correct?
A) The speed of the particle is v = E/B.
B) The speed required does not depend on the charge of the particle.
C) The speed required does not depend on the mass of the particle.
D) A particle with a speed larger than E/B is deflected in the direction of the magnetic force.
E) If the sign of the charge were reversed, the particle would still pass undeflected.
F) The speed of the particle is v = B/E.
G) The particle can only pass undeflected if its charge is positive.`, ["A","B","C","D","E"]],
];

const N73 = [
  ["num", "single", `En massefylde bestemmes ud fra målingerne m = (125 ± 2) g og V = (50.0 ± 1.0) cm³, hvor usikkerhederne er uafhængige. Massefylden beregnes som ρ = m/V.
Hvad er massefylden med usikkerhed?
A) ρ = (2.50 ± 0.02) g/cm³
B) ρ = (2.50 ± 0.04) g/cm³
C) ρ = (2.50 ± 0.06) g/cm³
D) ρ = (2.50 ± 0.09) g/cm³
E) ρ = (2.50 ± 0.16) g/cm³
F) ρ = (2.50 ± 0.06) kg/m³
G) Ved ikke`, ["C"]],
  ["stat", "multiple", `Svingningstiden for en simpel pendul er T = 2π√(L/g). Længden er målt til L = (0.800 ± 0.004) m, og tyngdeaccelerationen er opgivet som g = (9.82 ± 0.20) m/s². Usikkerhederne er uafhængige.
Hvilke udsagn er korrekte?
A) Bidraget fra L til den relative usikkerhed på T er større end bidraget fra g.
B) Usikkerheden på g giver det største bidrag til usikkerheden på T.
C) Den relative usikkerhed på T er 1.05 %.
D) Den relative usikkerhed på T er 2.1 %.
E) Hvis usikkerheden på L halveres, ændres den relative usikkerhed på T kun ubetydeligt.
F) Den relative usikkerhed på T er 1.3 %.
G) Ved ikke`, ["B","C","E"]],
  ["sym", "multiple", `En dæmpet svingning af en masse m på en fjeder beskrives af fjederkonstanten k (enhed N/m) og en dæmpningskonstant b (enhed kg/s).
Hvilke af størrelserne har dimension tid?
A) √(m/k)
B) m/b
C) b/k
D) k/m
E) √(k/m)
F) b/m
G) mb/k
H) √(mk)
I) Ved ikke`, ["A","B","C"]],
  ["num", "single", `Et tog starter fra hvile og accelererer med 0.80 m/s² i 25 s. Derefter kører det med konstant fart i 40 s, og til sidst bremser det med en konstant acceleration af størrelsen 1.0 m/s², indtil det holder stille.
Hvor langt kører toget i alt?
A) 250 m
B) 450 m
C) 800 m
D) 1.05 km
E) 1.25 km
F) 1.70 km
G) Ved ikke`, ["E"]],
  ["num", "multiple", `En bold kastes lodret op fra jorden med startfarten 15.0 m/s. Tyngdeaccelerationen er g = 9.82 m/s². Luftmodstand ignoreres.
Hvad er flyvetiden (tiden til bolden er tilbage på jorden) og den største højde?
A) t = 1.53 s
B) t = 3.06 s
C) t = 6.11 s
D) h = 5.73 m
E) h = 11.5 m
F) h = 22.9 m
G) Ved ikke`, ["B","E"]],
  ["num", "single", `En kasse på 12.0 kg glider fra hvile ned ad et skråplan, der danner vinklen 30° med vandret. Den kinetiske friktionskoefficient mellem kassen og planet er 0.20. Tyngdeaccelerationen er g = 9.82 m/s².
Hvad er kassens acceleration?
A) 1.96 m/s²
B) 2.95 m/s²
C) 3.21 m/s²
D) 4.91 m/s²
E) 6.61 m/s²
F) 7.52 m/s²
G) 8.50 m/s²
H) Ved ikke`, ["C"]],
  ["num", "single", `En bil kører rundt i en vandret cirkulær kurve med radius 50 m. Den statiske friktionskoefficient mellem dæk og vej er 0.70. Tyngdeaccelerationen er g = 9.82 m/s².
Hvad er den største fart i km/h, bilen kan have uden at skride?
A) v = 18.5 km/h
B) v = 47.2 km/h
C) v = 66.7 km/h
D) v = 94.4 km/h
E) v = 133 km/h`, ["C"]],
  ["num", "multiple", `To pucke glider på et friktionsfrit bord, støder sammen og hænger sammen efter stødet. Puck 1 har massen 2.0 kg og farten 6.0 m/s mod højre. Puck 2 har massen 3.0 kg og farten 2.0 m/s mod venstre.
Hvad er farten efter stødet, og hvad er ændringen i den samlede kinetiske energi?
A) v = 0.60 m/s
B) v = 1.2 m/s
C) v = 2.4 m/s
D) v = 3.6 m/s
E) ΔK = −42 J
F) ΔK = −38 J
G) ΔK = −3.6 J
H) ΔK = +38 J
I) Ved ikke`, ["B","F"]],
  ["stat", "multiple", `To skøjteløbere med masserne 50 kg og 80 kg står stille på en vandret, friktionsfri is-flade. De skubber fra hinanden og glider i modsatte retninger.
Hvilke udsagn er korrekte?
A) De to løbere får lige store bevægelsesmængder (størrelse).
B) Den lette løber får den største fart.
C) Den tunge løber får den største kinetiske energi.
D) Den lette løber får den største kinetiske energi.
E) De to løbere får lige store kinetiske energier.
F) Systemets samlede bevægelsesmængde er nul efter afskydningen.
G) Systemets samlede kinetiske energi er nul efter afskydningen.
H) Ved ikke`, ["A","B","D","F"]],
  ["num", "single", `Et lod på 200 kg falder frit 3.0 m og rammer blød jord, hvor det trænger 0.30 m ned, før det stopper. Tyngdeaccelerationen er g = 9.82 m/s². Antag, at jordens bremsekraft er konstant.
Hvad er jordens bremsekraft på loddet?
A) 1.96 kN
B) 19.6 kN
C) 21.6 kN
D) 43.2 kN
E) 216 kN
F) Ved ikke`, ["C"]],
  ["num", "multiple", `En person står på en friktionsfri drejeskive og holder to vægte i udstrakte arme. Det samlede inertimoment er 4.0 kg m², og vinkelhastigheden er 2.0 rad/s. Personen trækker vægtene ind mod kroppen, så inertimomentet bliver 2.5 kg m².
Hvad er den nye vinkelhastighed, og hvad er ændringen i den kinetiske energi?
A) ω = 1.3 rad/s
B) ω = 3.2 rad/s
C) ω = 5.1 rad/s
D) ΔK = −4.8 J
E) ΔK = 0 J
F) ΔK = +4.8 J
G) ΔK = +13 J
H) Ved ikke`, ["B","F"]],
  ["num", "single", `Jupiters måne Io går i en tilnærmelsesvis cirkulær bane med radius 4.22×10⁸ m og omløbstiden 1.77 døgn. Gravitationskonstanten er G = 6.674×10⁻¹¹ N m²/kg².
Hvad er Jupiters masse?
A) M = 4.81×10²⁵ kg
B) M = 3.03×10²⁶ kg
C) M = 9.50×10²⁶ kg
D) M = 1.90×10²⁷ kg
E) M = 3.80×10²⁷ kg
F) M = 1.52×10²⁸ kg`, ["D"]],
  ["sym", "single", `En bold med massen m kastes lodret op med farten v0 fra en højde h over jorden. Luftmodstand ignoreres, og tyngdeaccelerationen er g.
Hvad er boldens fart, når den rammer jorden?
A) v = v0 + √(2gh)
B) v = √(2gh)
C) v = √(v0² + gh)
D) v = √(v0² + 2gh)
E) v = √(v0² − 2gh)
F) v = v0² + 2gh
G) Ved ikke`, ["D"]],
  ["sym", "single", `En klods med massen m er fastgjort til en vandret fjeder med fjederkonstanten k og svinger friktionsfrit med amplituden A.
Hvad er klodsens største fart?
A) v = A m/k
B) v = A√(m/k)
C) v = A k/m
D) v = A√(k/m)
E) v = √(kA/m)
F) v = 2πA√(k/m)
G) v = ½A√(k/m)
H) Ved ikke`, ["D"]],
  ["num", "single", `0.50 kg is ved −10 °C opvarmes til smeltepunktet, smeltes, og vandet opvarmes til 20 °C. Den specifikke varmekapacitet er 2100 J/(kg K) for is og 4186 J/(kg K) for vand, og smeltevarmen er 334 kJ/kg.
Hvor meget energi skal tilføres?
A) 52.4 kJ
B) 167 kJ
C) 178 kJ
D) 219 kJ
E) 439 kJ
F) Ved ikke`, ["D"]],
  ["num", "multiple", `2.0 mol af en ideal toatomig gas opvarmes ved konstant tryk fra 300 K til 450 K. Gasskonstanten er R = 8.314 J/(mol K). W er det arbejde, gassen udfører, Q er den varme, gassen modtager, og ΔU er ændringen i den indre energi.
Hvilke udsagn er korrekte?
A) Q = 8.73 kJ
B) W = 2.49 kJ
C) ΔU = 6.24 kJ
D) ΔU = 8.73 kJ
E) W = 6.24 kJ
F) Q = 6.24 kJ
G) W = −2.49 kJ
H) Ved ikke`, ["A","B","C"]],
  ["num", "single", `En varmepumpe leverer 6.0 kW varme til et hus, hvor temperaturen er 21 °C, mens udetemperaturen er −3 °C. Varmepumpen bruger 1.2 kW elektrisk effekt.
Hvor mange procent udgør varmepumpens effektfaktor af den maksimalt mulige (Carnots)?
A) 20 %
B) 36 %
C) 41 %
D) 82 %
E) 571 %
F) Ved ikke`, ["C"]],
  ["stat", "multiple", `En ideal gas er indesluttet i den ene halvdel af en varmeisoleret beholder med stive vægge; den anden halvdel er vakuum. Skillevæggen fjernes, og gassen udvider sig til hele beholderen.
Hvilke udsagn er korrekte?
A) Gassens temperatur er uændret.
B) Gassens indre energi falder.
C) Gassens entropi stiger.
D) Gassen udfører arbejde på omgivelserne.
E) Processen er reversibel.
F) Universets entropi stiger.
G) Der tilføres varme til gassen.
H) Ved ikke`, ["A","C","F"]],
  ["sym", "single", `n mol af en ideal gas komprimeres langsomt og isotermt ved temperaturen T fra volumenet V1 til V1/3. R er gasskonstanten.
Hvad er det arbejde, der udføres på gassen?
A) W = −3nRT
B) W = −nRT ln 3
C) W = nRT/3
D) W = nRT ln 3
E) W = 3nRT
F) W = 3nRT ln 3
G) Ved ikke`, ["D"]],
  ["num", "single", `En oliedråbe med massen 1.6×10⁻¹⁵ kg svæver i ro i et homogent elektrisk felt, der peger lodret opad, med størrelsen E = 5.0×10⁴ N/C. Tyngdeaccelerationen er g = 9.82 m/s².
Hvad er dråbens ladning?
A) q = +3.20×10⁻²⁰ C
B) q = +1.57×10⁻¹⁹ C
C) q = −3.14×10⁻¹⁹ C
D) q = +3.14×10⁻¹⁹ C
E) q = +6.28×10⁻¹⁹ C
F) Ved ikke`, ["D"]],
  ["num", "single", `En vandret metalstang med massen 25 g og længden 0.40 m svæver i et vandret, homogent magnetfelt B = 0.30 T, der står vinkelret på stangen, idet der løber en strøm gennem den. Tyngdeaccelerationen er g = 9.82 m/s².
Hvilken strøm skal der løbe gennem stangen?
A) 0.61 A
B) 0.82 A
C) 1.02 A
D) 2.05 A
E) 4.09 A`, ["D"]],
  ["num", "multiple", `En deuteron (m = 3.344×10⁻²⁷ kg, ladning +e = 1.602×10⁻¹⁹ C) bevæger sig med farten 2.0×10⁵ m/s vinkelret ind i et homogent magnetfelt B = 0.50 T.
Hvad er banens radius og omløbstiden?
A) r = 4.18 mm
B) r = 8.35 mm
C) r = 16.7 mm
D) T = 4.17×10⁻⁸ s
E) T = 1.31×10⁻⁷ s
F) T = 2.62×10⁻⁷ s
G) T = 5.25×10⁻⁷ s
H) Ved ikke`, ["B","F"]],
  ["num", "multiple", `En metalstang med længden 0.50 m glider med den konstante fart 4.0 m/s langs to parallelle skinner i et homogent magnetfelt B = 0.80 T, der står vinkelret på skinnernes plan. Kredsløbets samlede modstand er 2.0 Ω.
Hvad er den inducerede spænding, og hvilken kraft skal der til for at holde farten konstant?
A) 0.40 V
B) 1.6 V
C) 3.2 V
D) 0.16 N
E) 0.32 N
F) 0.64 N
G) Ved ikke`, ["B","E"]],
  ["stat", "multiple", `En kraftig stavmagnet slippes og falder lodret gennem et langt lodret kobberrør, så den ikke rører røret.
Hvilke udsagn er korrekte?
A) Magneten falder med accelerationen g.
B) Der induceres hvirvelstrømme i røret.
C) Magnetens acceleration er mindre end g.
D) Magnetens mekaniske energi er bevaret.
E) En del af magnetens mekaniske energi omdannes til varme i røret.
F) Hvis røret var af plast, ville magneten falde med accelerationen g (luftmodstand ses der bort fra).
G) Den inducerede strøm virker i samme retning som magnetens bevægelse.
H) Ved ikke`, ["B","C","E","F"]],
  ["num", "multiple", `Et batteri har EMF 12 V og indre modstand 0.50 Ω og er koblet til en enkelt ydre modstand på 5.5 Ω.
Hvad er strømmen, og hvilken effekt afsættes i den ydre modstand?
A) I = 1.0 A
B) I = 2.0 A
C) I = 2.2 A
D) P = 22 W
E) P = 24 W
F) P = 26 W
G) Ved ikke`, ["B","D"]],
];

const O74 = [
  ["num", "single", `The electric power delivered to a heating element is determined as P = VI. The voltage is measured as V = (12.0 ± 0.3) V and the current as I = (2.50 ± 0.10) A, with independent uncertainties.
What is the power with its uncertainty?
A) P = (30.0 ± 0.4) W
B) P = (30.0 ± 0.7) W
C) P = (30.0 ± 1.4) W
D) P = (30.0 ± 2.0) W
E) P = (30.0 ± 2.8) W
F) P = (30.0 ± 4.7) W`, ["C"]],
  ["sym", "multiple", `In a model of a bead of mass m hanging on a spring with spring constant k in the gravitational field g, a length L is also relevant.
Which of the following expressions have the dimension of time?
A) √(m/k)
B) m/k
C) √(k/m)
D) √(L/g)
E) L/g
F) √(g/L)
G) mg/k
H) Don't know`, ["A","D"]],
  ["stat", "multiple", `A student determines a speed as v = d/t from d = (2.00 ± 0.02) m and t = (0.80 ± 0.04) s. The uncertainties are independent.
Which of the following statements are correct?
A) The relative uncertainty of d is larger than that of t.
B) The relative uncertainty of t is larger than that of d.
C) The relative uncertainty of v is about 5.1 %.
D) The relative uncertainty of v is about 6 %.
E) The uncertainty of v is about 0.13 m/s.
F) The uncertainty of v is about 0.15 m/s.
G) The uncertainty of v is dominated by the uncertainty of d.
H) Don't know`, ["B","C","E"]],
  ["num", "single", `Five readings of the gravitational acceleration with a pendulum are 9.78, 9.84, 9.81, 9.79 and 9.83 m/s².
What is the best value of g with the standard uncertainty of the mean?
A) g = (9.81 ± 0.005) m/s²
B) g = (9.81 ± 0.010) m/s²
C) g = (9.81 ± 0.011) m/s²
D) g = (9.81 ± 0.026) m/s²
E) g = (9.81 ± 0.06) m/s²
F) Don't know`, ["C"]],
  ["num", "multiple", `A swimmer can swim at 1.50 m/s relative to the water. A river is 60 m wide and flows at 0.90 m/s. The swimmer always points the body straight across the river, perpendicular to the banks.
What is the time to cross and how far downstream, measured from the point directly opposite the start, does the swimmer land?
A) t = 25 s
B) t = 34 s
C) t = 40 s
D) t = 67 s
E) d = 31 m
F) d = 36 m
G) d = 54 m
H) d = 60 m
I) Don't know`, ["C","F"]],
  ["num", "single", `A train starts from rest and accelerates at 0.60 m/s² for 25 s. It then moves at constant speed for 90 s and finally brakes at constant deceleration to a stop in 15 s.
How far does the train travel in total?
A) 1.35 km
B) 1.46 km
C) 1.54 km
D) 1.65 km
E) 1.95 km
F) Don't know`, ["D"]],
  ["num", "single", `A climber of mass 70 kg ascends 450 m in vertical height in 2.0 hours at a steady pace. The body converts chemical energy into mechanical work with an efficiency of 25 %. Use g = 9.82 m/s².
What is the average metabolic power used by the climber?
A) P = 10.7 W
B) P = 17.5 W
C) P = 43.0 W
D) P = 172 W
E) P = 1.03×10⁴ W
F) Don't know`, ["D"]],
  ["stat", "multiple", `A rifle of mass 4.0 kg is held loosely so that it can recoil freely. It fires a bullet of mass 8.0 g with a speed of 600 m/s. Ignore the gas from the powder and all external forces during the shot.
Which of the following statements are correct?
A) The rifle and the bullet receive momenta of the same magnitude.
B) The bullet receives a greater amount of momentum than the rifle.
C) The rifle recoils with a speed of 1.2 m/s.
D) The rifle recoils with a speed of 2.4 m/s.
E) The bullet receives more kinetic energy than the rifle.
F) The rifle receives more kinetic energy than the bullet.
G) The rifle and the bullet receive equal amounts of kinetic energy.
H) The rifle receives about 0.2 % of the total kinetic energy.
I) Don't know`, ["A","C","E","H"]],
  ["num", "multiple", `A ball of mass 0.20 kg moving at 5.0 m/s collides head-on with a ball of mass 0.30 kg moving at 2.0 m/s in the opposite direction. The balls stick together. In the following, the positive direction is the direction of the initial velocity of the 0.20 kg ball.
What is the velocity of the combined balls and how much kinetic energy is lost in the collision?
A) v = −0.80 m/s
B) v = 0.80 m/s
C) v = 3.2 m/s
D) Kinetic energy lost: 0.16 J
E) Kinetic energy lost: 2.94 J
F) Kinetic energy lost: 3.10 J
G) Don't know`, ["B","E"]],
  ["stat", "multiple", `A solid sphere and a thin-walled hollow spherical shell have the same mass and the same radius. They are released from rest at the same height at the top of an incline and roll without slipping down it.
Which of the following statements are correct?
A) The solid sphere reaches the bottom first.
B) The hollow shell reaches the bottom first.
C) They reach the bottom at the same time.
D) They have the same total kinetic energy at the bottom.
E) A larger share of the kinetic energy of the shell is rotational energy.
F) The shell has the larger translational kinetic energy at the bottom.
G) The solid sphere has the speed √(10gh/7) at the bottom, where h is the height of the incline.
H) The shell has the speed √(5gh/3) at the bottom, where h is the height of the incline.
I) Don't know`, ["A","D","E","G"]],
  ["num", "single", `The planet Mars has a mass of 6.42×10²³ kg and a radius of 3.39×10⁶ m. Use G = 6.67×10⁻¹¹ N m²/kg².
What is the speed needed to escape from the surface of Mars, ignoring the atmosphere and the rotation of the planet?
A) v = 2.51 km/s
B) v = 3.55 km/s
C) v = 5.03 km/s
D) v = 7.11 km/s
E) v = 10.1 km/s
F) Don't know`, ["C"]],
  ["sym", "single", `A block of mass m moves in a horizontal circle of radius r at constant speed v on a frictionless horizontal table. It is held by a light string that passes through a small hole in the table and carries a block of mass M hanging at rest below the table.
What is the speed v of the block on the table?
A) v = √(Mgr/m)
B) v = √(mgr/M)
C) v = Mgr/m
D) v = √(Mgr/(M + m))
E) v = √(2Mgr/m)
F) v = √(Mg/(mr))
G) v = (M/m)√(gr)
H) Don't know`, ["A"]],
  ["num", "multiple", `A uniform thin rod of length 1.20 m and mass 0.80 kg is pivoted without friction at one end. It is released from rest in a horizontal position. Use g = 9.82 m/s². The moment of inertia of a thin rod about its end is mL²/3.
What is the angular acceleration just after release and the speed of the free end of the rod when the rod is vertical?
A) α = 8.18 rad/s²
B) α = 12.3 rad/s²
C) α = 24.6 rad/s²
D) α = 49.1 rad/s²
E) v = 3.43 m/s
F) v = 4.85 m/s
G) v = 5.95 m/s
H) v = 8.41 m/s
I) Don't know`, ["B","G"]],
  ["stat", "multiple", `A box of mass 20.0 kg rests on a horizontal floor. The coefficient of static friction is 0.45 and the coefficient of kinetic friction is 0.30. A person pushes the box horizontally with a force of 80 N. Use g = 9.82 m/s².
Which of the following statements are correct?
A) The box does not move.
B) The kinetic friction force on the box is 59 N.
C) The friction force on the box is 80 N.
D) The maximum static friction force is 88 N.
E) The box accelerates at 1.1 m/s².
F) The normal force on the box is 196 N.
G) The net force on the box is 21 N.
H) Don't know`, ["A","C","D","F"]],
  ["num", "multiple", `An ideal monatomic gas of 2.0 mol is heated at constant pressure from 300 K to 450 K. Use R = 8.314 J/(mol K).
How much heat does the gas absorb and how much work does the gas do?
A) Q = 3.74 kJ
B) Q = 6.24 kJ
C) Q = 8.73 kJ
D) W = 1.25 kJ
E) W = 2.49 kJ
F) W = 3.74 kJ
G) W = 4.99 kJ
H) Don't know`, ["B","E"]],
  ["num", "single", `Air at 27.0 °C is compressed quickly and reversibly in a cylinder from a volume of 1.0 L to a volume of 0.25 L, so no heat is exchanged with the surroundings. Treat the air as an ideal gas with γ = 1.40.
What is the temperature of the air after the compression?
A) 27 °C
B) 47 °C
C) 249 °C
D) 522 °C
E) 927 °C
F) Don't know`, ["C"]],
  ["stat", "multiple", `A heat engine takes 800 J from a hot reservoir at 500 K and gives 560 J to a cold reservoir at 300 K in each cycle.
Which of the following statements are correct?
A) The engine does 240 J of work per cycle.
B) The efficiency of the engine is 30 %.
C) The efficiency of the engine is 70 %.
D) The engine violates the first law of thermodynamics.
E) The engine violates the second law of thermodynamics.
F) The maximum possible efficiency between these temperatures is 40 %.
G) The entropy of the universe increases in each cycle.
H) The entropy of the engine itself increases by 0.27 J/K in each cycle.
I) Don't know`, ["A","B","F","G"]],
  ["num", "single", `A piece of ice of mass 0.050 kg at −10.0 °C is dropped into 0.300 kg of water at 20.0 °C in a well-insulated container. Specific heat of ice: 2100 J/(kg K); of water: 4190 J/(kg K); latent heat of fusion: 3.34×10⁵ J/kg. Neglect the heat capacity of the container.
What is the final temperature?
A) 0.0 °C
B) 5.0 °C
C) 5.8 °C
D) 15.7 °C
E) 16.4 °C
F) Don't know`, ["B"]],
  ["sym", "multiple", `n moles of an ideal gas at temperature T expand slowly and isothermally from a volume V to a volume 3V.
Which of the following statements are correct?
A) The work done by the gas is W = nRT ln 3.
B) The work done by the gas is W = 3nRT.
C) The internal energy of the gas does not change.
D) The gas absorbs the heat Q = nRT ln 3.
E) The entropy change of the gas is ΔS = nR ln 3.
F) The entropy of the gas is constant.
G) The entropy change of the gas is ΔS = nR ln 3 / T.
H) The temperature of the gas decreases.
I) Don't know`, ["A","C","D","E"]],
  ["num", "multiple", `A proton starts from rest between two parallel plates with a uniform electric field of 2.0×10⁴ V/m and moves 3.0 cm along the field. Ignore gravity. The mass of the proton is 1.67×10⁻²⁷ kg and its charge is 1.60×10⁻¹⁹ C.
What are the speed and the kinetic energy of the proton after this distance?
A) v = 2.40×10⁵ m/s
B) v = 3.39×10⁵ m/s
C) v = 4.80×10⁵ m/s
D) v = 1.45×10⁷ m/s
E) K = 4.8×10⁻¹⁷ J
F) K = 9.6×10⁻¹⁷ J
G) K = 1.92×10⁻¹⁶ J
H) Don't know`, ["B","F"]],
  ["stat", "multiple", `Four point charges are placed at the corners of a square with the side a. Two charges +q sit at the two upper corners and two charges −q sit at the two lower corners.
Which of the following statements about the centre of the square are correct?
A) The electric field is zero.
B) The electric potential is zero.
C) The electric field points towards the side of the negative charges.
D) The electric field points towards the side of the positive charges.
E) The electric potential is positive.
F) The work needed to bring a small positive test charge from very far away to the centre is zero.
G) The force on a positive test charge at the centre is horizontal.
H) Don't know`, ["B","C","F"]],
  ["num", "multiple", `A singly charged positive ion of mass 1.17×10⁻²⁶ kg and charge 1.60×10⁻¹⁹ C moves with a speed of 4.0×10⁵ m/s perpendicular to a uniform magnetic field of 0.25 T. Only the magnetic force acts on the ion.
What are the radius of its path and the time for one revolution?
A) r = 5.85 cm
B) r = 11.7 cm
C) r = 23.4 cm
D) T = 0.29 µs
E) T = 1.84 µs
F) T = 3.68 µs
G) Don't know`, ["B","E"]],
  ["num", "multiple", `A straight conducting rod of length 0.40 m slides with the constant speed 3.0 m/s along two horizontal conducting rails that are connected by a resistor of 0.50 Ω. A uniform magnetic field of 0.25 T is perpendicular to the plane of the rails. The resistance of the rod and rails is negligible.
What are the emf induced in the rod and the force needed to keep the rod moving at constant speed?
A) emf = 0.10 V
B) emf = 0.30 V
C) emf = 0.75 V
D) emf = 1.2 V
E) F = 0.030 N
F) F = 0.060 N
G) F = 0.12 N
H) F = 0.60 N
I) Don't know`, ["B","F"]],
  ["num", "single", `Two long straight parallel wires are 30 cm apart. They carry currents of 2.0 A and 6.0 A in the same direction. Consider the points on the line between the wires.
How far from the wire carrying 2.0 A is the magnetic field zero?
A) 5.0 cm
B) 7.5 cm
C) 10 cm
D) 15 cm
E) 22.5 cm
F) Don't know`, ["B"]],
  ["stat", "multiple", `A strong bar magnet is dropped, north pole first, down the axis of a long vertical copper tube. The tube is not magnetic itself and air resistance is negligible.
Which of the following statements are correct?
A) The magnet falls with the acceleration g.
B) The acceleration of the magnet is smaller than g while it moves in the tube.
C) The currents induced in the tube exert an upward force on the magnet.
D) The mechanical energy of the magnet is conserved.
E) Part of the lost potential energy of the magnet heats the tube.
F) The magnet approaches a constant speed.
G) No current is induced in the tube since copper is not magnetic.
H) Don't know`, ["B","C","E","F"]],
];

const P75 = [
  ["num", "multiple", `A cyclist brakes with constant deceleration from 18 m/s to rest in 6.0 s on a straight road. Which statements are correct?
A) The average speed during braking is 9.0 m/s.
B) The deceleration is 3.0 m/s².
C) The deceleration is 6.0 m/s².
D) After 3.0 s the cyclist has covered half of the braking distance.
E) After 3.0 s the speed is 12 m/s.
F) The cyclist travels 108 m while braking.
G) The cyclist travels 54 m while braking.
H) Don't know`, ["A","B","G"]],
  ["num", "multiple", `A small ball rolls with constant speed 2.0 m/s off the edge of a table that is 0.80 m high and falls freely. Use g = 9.82 m/s². Air resistance is neglected. Which statements are correct?
A) The ball lands 1.6 m from the foot of the table.
B) The horizontal velocity component just before landing is 2.0 m/s.
C) The speed just before landing is 4.4 m/s.
D) The ball lands 0.81 m from the foot of the table.
E) The fall time would be shorter if the ball rolled faster off the table.
F) The ball is in the air for 0.40 s.
G) The horizontal velocity component just before landing is zero.`, ["B","C","D","F"]],
  ["num", "multiple", `Two blocks lie in contact on a frictionless horizontal table. The block of mass 3.0 kg is pushed with a horizontal force of 10.0 N and pushes the block of mass 2.0 kg in front of it. Use g = 9.82 m/s². Which statements are correct?
A) The 3.0 kg block exerts a force of 4.0 N on the 2.0 kg block.
B) The normal force from the table on the 2.0 kg block is 19.6 N.
C) The net force on the 3.0 kg block is 10.0 N.
D) The net force on the 3.0 kg block is 6.0 N.
E) The 3.0 kg block exerts a larger force on the 2.0 kg block than the 2.0 kg block exerts on the 3.0 kg block.
F) The 2.0 kg block exerts a force of 6.0 N on the 3.0 kg block.
G) The acceleration of the blocks is 2.0 m/s².
H) Don't know`, ["A","B","D","G"]],
  ["num", "multiple", `A 20 kg box lies on the flat bed of a truck. The coefficient of static friction between the box and the bed is 0.40. The truck accelerates forwards along a straight road with the constant acceleration 3.0 m/s². Use g = 9.82 m/s². Which statements are correct?
A) The largest acceleration for which the box does not slide depends on the mass of the box.
B) The friction force on the box is 60 N and points forwards.
C) The friction force on the box points backwards.
D) The box does not slide relative to the truck bed.
E) The friction force on the box is 79 N.
F) If the truck accelerated at 5.0 m/s², the box would slide backwards relative to the truck bed.
G) The largest acceleration of the truck for which the box does not slide is 3.9 m/s².
H) Don't know`, ["B","D","F","G"]],
  ["num", "multiple", `A Ferris wheel of radius 12 m makes one revolution in 30 s at constant speed. A person of mass 60 kg sits on a seat. Use g = 9.82 m/s². Which statements are correct?
A) At the bottom the normal force on the person is equal to the weight of the person.
B) At the top the seat exerts a normal force of 558 N on the person.
C) The angular speed of the wheel is 0.42 rad/s.
D) At the bottom the normal force on the person is larger than the weight of the person.
E) At the top the normal force on the person is larger than the weight of the person.
F) The centripetal acceleration of the person is 0.53 m/s².
G) The speed of the person is 2.5 m/s.`, ["B","D","F","G"]],
  ["num", "multiple", `A 2.0 kg block slides from rest down a frictionless curved track from a height of 1.5 m and continues onto a horizontal rough surface with the coefficient of kinetic friction 0.30, where it comes to rest. Use g = 9.82 m/s². Which statements are correct?
A) The speed at the bottom of the track is 5.4 m/s.
B) The mechanical energy of the block is conserved on the rough surface.
C) The work done by friction on the rough surface is −29.5 J.
D) The speed at the bottom of the track depends on the mass of the block.
E) The block stops after 5.0 m on the rough surface.
F) The friction force on the rough surface is 5.9 N.
G) The stopping distance would be 10 m if the mass of the block were doubled.
H) Don't know`, ["A","C","E","F"]],
  ["num", "multiple", `A 0.16 kg ball hits a wall at right angles with the speed 25 m/s and bounces straight back with the speed 20 m/s. The contact with the wall lasts 5.0 ms. Which statements are correct?
A) The ball loses 18 J of kinetic energy in the collision.
B) The momentum of the ball is conserved in the collision.
C) The magnitude of the impulse on the ball is 0.80 N s.
D) The impulse on the wall has the same magnitude as the impulse on the ball.
E) The magnitude of the impulse on the ball is 7.2 N s.
F) The wall exerts a larger force on the ball than the ball exerts on the wall.
G) The average force of the wall on the ball is 1.4×10³ N.
H) Don't know`, ["A","D","E","G"]],
  ["num", "multiple", `A solid disc flywheel with mass 12 kg and radius 0.40 m rotates at 300 revolutions per minute. A brake presses on its rim with a constant tangential friction force of 15 N until the flywheel stops. Which statements are correct?
A) The kinetic energy of the flywheel decreases linearly with time.
B) The moment of inertia of the flywheel is 0.96 kg m².
C) The initial angular speed is 300 rad/s.
D) The flywheel stops after 5.0 s.
E) The angular deceleration is 6.25 rad/s².
F) The flywheel makes about 13 revolutions before it stops.
G) The torque from the brake is 15 N m.`, ["B","D","E","F"]],
  ["num", "multiple", `A planet has a mass 4.0 times the mass of the Earth and a radius 2.0 times the radius of the Earth. For the Earth use g = 9.82 m/s² at the surface and radius 6.37×10⁶ m. Which statements are correct?
A) The escape speed from the planet is 15.8 km/s.
B) The acceleration of gravity at the surface of the planet is 19.6 m/s².
C) The escape speed from the planet is larger than from the Earth.
D) The period of a circular orbit just above the surface is the same as for the Earth.
E) The speed of a circular orbit just above the surface of the planet is 11.2 km/s.
F) The acceleration of gravity at the surface of the planet is 9.82 m/s².
G) A person weighs four times as much on the planet as on the Earth.
H) Don't know`, ["A","C","E","F"]],
  ["num", "multiple", `A block of mass 0.40 kg hangs at rest from a vertical spring, which is then stretched 0.100 m. The block is pulled a further 0.050 m downwards and released, and oscillates vertically. Air resistance is neglected. Use g = 9.82 m/s². Which statements are correct?
A) The spring constant is 39 N/m.
B) The maximum speed of the block is 0.99 m/s.
C) The acceleration of the block is zero when it passes the equilibrium position.
D) The maximum acceleration of the block is 4.9 m/s².
E) The period would be longer on the Moon.
F) The period doubles if the amplitude is doubled.
G) The period of the oscillation is 0.63 s.`, ["A","C","D","G"]],
  ["num", "multiple", `A car of mass 1000 kg starts from rest and accelerates with constant acceleration to 20 m/s in 8.0 s along a straight horizontal road. Air resistance and rolling resistance are neglected. Which statements are correct?
A) The power of the engine at t = 8.0 s is 25 kW.
B) The engine does 200 kJ of work during the 8.0 s.
C) The power of the engine is constant during the acceleration.
D) The power of the engine at t = 4.0 s is 25 kW.
E) The average power of the engine is 25 kW.
F) The car travels 160 m during the 8.0 s.
G) The acceleration is 2.5 m/s².
H) Don't know`, ["B","D","E","G"]],
  ["num", "multiple", `A motorboat can move at 4.0 m/s relative to the water. It is steered with its bow pointing straight across a river that is 80 m wide. The river flows at 3.0 m/s relative to the bank. Which statements are correct?
A) The boat is carried 60 m downstream while crossing.
B) The crossing time would be longer if the river flowed faster.
C) The speed of the boat relative to the bank is 7.0 m/s.
D) To reach the point directly opposite its starting point, the boat must be aimed partly upstream.
E) With a speed of 2.0 m/s through the water the boat could still reach the point directly opposite its starting point.
F) The speed of the boat relative to the bank is 5.0 m/s.
G) The boat reaches the other bank after 20 s.`, ["A","D","F","G"]],
  ["stat", "multiple", `A horse pulls a cart that accelerates forwards along a level road. Which statements are correct?
A) The normal force on the cart from the road is the reaction force to the weight of the cart.
B) The net force on the cart points forwards.
C) The cart accelerates because the horse pulls harder on the cart than the cart pulls on the horse.
D) The horse exerts a larger force on the cart than the cart exerts on the horse.
E) The force of the horse on the cart is equal in magnitude to the force of the cart on the horse.
F) The force of the horse on the cart and the force of the cart on the horse act on the same object.
G) The force that accelerates the horse forwards is friction from the ground on its hooves.
H) Don't know`, ["B","E","G"]],
  ["stat", "multiple", `A coin lies on a horizontal turntable that rotates at constant angular speed. The coin does not slip. Which statements are correct?
A) The friction force on the coin points in the direction of its velocity.
B) The friction force on the coin is kinetic friction.
C) Whether the coin slips depends on its mass.
D) A coin placed farther from the axis is more likely to slip.
E) The friction force on the coin points towards the axis of rotation.
F) The net force on the coin is zero.
G) The speed of the coin is constant.`, ["D","E","G"]],
  ["stat", "multiple", `A bungee jumper jumps from a bridge. The elastic cord becomes taut after some free fall, and the jumper reaches the lowest point before moving up again. Air resistance and the mass of the cord are neglected. Which statements are correct?
A) The speed of the jumper is largest at the moment the cord becomes taut.
B) The speed of the jumper is largest when the force from the cord equals the weight of the jumper.
C) The acceleration of the jumper is zero at the lowest point.
D) At the lowest point the net force on the jumper points upwards.
E) The elastic energy of the cord at the lowest point equals the decrease of the gravitational potential energy of the jumper.
F) The kinetic energy of the jumper is zero at the lowest point.
G) The mechanical energy of the jumper alone (kinetic plus gravitational) is conserved during the whole jump.
H) Don't know`, ["B","D","E","F"]],
  ["stat", "multiple", `A small car and a large truck collide head-on. The collision is short, and friction with the road can be ignored during it. Which statements are correct?
A) The force on the car is larger because the car has the smaller mass.
B) The magnitude of the acceleration of the car is larger than that of the truck.
C) The impulse on the truck is larger than the impulse on the car.
D) The changes of momentum of the car and the truck have equal magnitudes.
E) The total momentum of the car and the truck is conserved during the collision.
F) The change of velocity of the truck is larger than that of the car.
G) The magnitude of the force on the car is equal to the magnitude of the force on the truck.`, ["B","D","E","G"]],
  ["stat", "multiple", `A wheel of radius R rolls without slipping along a horizontal road. The centre of the wheel moves with constant speed v. Which statements are correct?
A) The top of the wheel moves forwards with the speed 2v relative to the road.
B) The kinetic energy of the wheel is ½mv² + ½Iω².
C) The bottom point of the wheel moves backwards relative to the road with the speed v.
D) The angular speed of the wheel is v/R.
E) The point of the wheel in contact with the road is momentarily at rest relative to the road.
F) The kinetic energy of the wheel is only translational.
G) The friction force from the road on the wheel is equal to μk times the normal force.
H) Don't know`, ["A","B","D","E"]],
  ["stat", "multiple", `An astronaut orbits the Earth in a space station on a circular orbit 400 km above the surface. The astronaut floats freely inside the station. Which statements are correct?
A) The astronaut is in free fall.
B) A heavier station would have to orbit faster at the same altitude.
C) The gravitational force on the astronaut is nearly as large as on the ground.
D) The astronaut and the station have the same acceleration towards the Earth.
E) The gravitational force on the astronaut is zero.
F) The astronaut floats because there is no net force on the astronaut.
G) The speed of the station does not depend on the mass of the station.`, ["A","C","D","G"]],
  ["sym", "multiple", `A car passes a motorcycle that is at rest and drives on with the constant speed v. At the moment the car passes, the motorcycle starts and accelerates with the constant acceleration a in the same direction. Which statements are correct?
A) The distance between them is largest when their speeds are equal.
B) The speed of the motorcycle when it catches up with the car is 2v.
C) The average speed of the motorcycle until it catches up is v/2.
D) The largest distance between the car and the motorcycle is v²/(2a).
E) The motorcycle catches up with the car after the time v/a.
F) The car and the motorcycle have the same speed after the time v/a.
G) The motorcycle and the car have travelled the same distance when the motorcycle catches up.
H) Don't know`, ["A","B","D","F","G"]],
  ["stat", "multiple", `A block is dropped from rest onto a vertical spring that stands on the floor. It compresses the spring to a maximum and is then pushed up again. There is no friction and the mass of the spring is neglected. Which statements are correct?
A) The sum of the kinetic and gravitational potential energy of the block is constant during the motion.
B) The speed of the block is largest where the spring force equals the weight of the block.
C) The net force on the block is zero at maximum compression.
D) The elastic energy at maximum compression equals the decrease of the gravitational potential energy of the block since it was released.
E) At maximum compression the acceleration of the block points upwards.
F) The speed of the block is largest when the spring is compressed the most.
G) The block returns to the height from which it was dropped.`, ["B","D","E","G"]],
  ["stat", "multiple", `A stone is whirled at constant speed in a horizontal circle on a string. The string suddenly breaks. Air resistance is neglected. Which statements are correct?
A) The horizontal speed of the stone is unchanged after the string breaks.
B) Just before the string breaks, the net force on the stone points towards the centre of the circle.
C) Seen from above, the stone afterwards moves along a straight line tangent to the circle.
D) The tension in the string is directed along the tangent of the circle.
E) The velocity of the stone is constant during the circular motion.
F) The acceleration of the stone is zero before the string breaks.
G) After the string breaks, the stone moves radially outwards.
H) Don't know`, ["A","B","C"]],
  ["stat", "multiple", `A crate is pulled with constant velocity along a rough horizontal floor by a rope that makes an angle above the horizontal. Which statements are correct?
A) The rope does no work on the crate.
B) The vertical component of the tension does not affect the friction force.
C) The friction force equals the magnitude of the tension in the rope.
D) The net force on the crate is zero.
E) The friction force equals the horizontal component of the tension in the rope.
F) The normal force does positive work on the crate.
G) The work done by friction is negative.
H) The normal force on the crate is smaller than its weight.`, ["D","E","G","H"]],
  ["sym", "multiple", `A uniform rod of mass m and length L is pivoted at one end and held horizontal. It is released from rest and swings down. Which statements are correct?
A) The initial acceleration of the free end is larger than g.
B) The angular speed when the rod is vertical is √(3g/L).
C) The force from the pivot on the rod is zero at the start.
D) The initial angular acceleration is g/L.
E) The initial angular acceleration is 3g/(2L).
F) The initial acceleration of the centre of mass is g downwards.
G) The initial upward force from the pivot on the rod is mg/4.
H) Don't know`, ["A","B","E","G"]],
  ["stat", "multiple", `A block hangs from a spring and oscillates vertically. There is a small air resistance (light damping). Which statements are correct?
A) The restoring force is largest when the block passes the equilibrium position.
B) The speed is largest when the block passes the equilibrium position.
C) The mechanical energy of the oscillator decreases with time.
D) The oscillation continues forever with constant amplitude.
E) The period gets noticeably shorter for each cycle.
F) The amplitude decreases with time.
G) If a periodic driving force with a frequency equal to the natural frequency of the system is applied, the amplitude becomes larger than for other frequencies.`, ["B","C","F","G"]],
  ["stat", "multiple", `A box is pulled slowly at constant speed up a smooth ramp by a rope parallel to the ramp. The ramp makes the angle θ with the horizontal and the box is lifted the height h. Which statements are correct?
A) The work done by the rope equals the increase of the gravitational potential energy of the box.
B) The kinetic energy of the box increases as it moves up.
C) The net work done on the box is zero.
D) The tension in the rope is equal to mg sinθ.
E) The work done by the rope is larger if the ramp is steeper but the height h is the same.
F) The tension in the rope is equal to mg.
G) The normal force does no work on the box.
H) Don't know`, ["A","C","D","G"]],
];

const Q76 = [
  ["stat", "multiple", `A car drives around a frictionless banked curve of radius 80 m. The road is banked at an angle of 20° to the horizontal, and g = 9.82 m/s². The car moves at the speed for which no friction force from the road is needed.
Which statements are correct?
A) The normal force from the road is equal to the weight of the car.
B) The speed of the car is 16.9 m/s.
C) The speed of the car is 60.9 km/h.
D) At a speed lower than this, the friction force on the tyres is directed down the slope.
E) The horizontal component of the normal force provides the centripetal force.
F) The normal force from the road is larger than the weight of the car.
G) The speed of the car would be larger if the car had a larger mass.
H) Don't know`, ["B","C","E","F"]],
  ["num", "multiple", `A block of mass 2.0 kg lies on a rough plane that makes an angle of 30° with the horizontal. The coefficient of static friction is 0.70, and g = 9.82 m/s².
Which statements are correct?
A) The friction force on the block is 9.82 N.
B) The normal force on the block is 19.6 N.
C) The friction force on the block points up the slope.
D) The friction force on the block is 11.9 N.
E) The friction force is larger than the component of the weight along the slope.
F) The block stays at rest.
G) The normal force on the block is 17.0 N.
H) Don't know`, ["A","C","F","G"]],
  ["stat", "multiple", `A book lies at rest on a horizontal table.
Which of the following statements are true?
A) The reaction to the normal force on the book is the force from the book on the table.
B) The table exerts a larger force on the book than the book exerts on the table.
C) The normal force on the book has the same magnitude as the weight of the book.
D) The net force on the book is zero.
E) The reaction to the weight of the book is the gravitational force from the book on the Earth.
F) The normal force on the book and the weight of the book are an action–reaction pair.
G) Don't know`, ["A","C","D","E"]],
  ["num", "multiple", `A person of mass 70 kg swings on a rope of length 8.0 m. She starts from rest with the rope making an angle of 40° with the vertical. Air resistance is neglected, and g = 9.82 m/s².
Which statements are correct?
A) The kinetic energy at the lowest point equals the decrease of gravitational potential energy.
B) The tension in the rope at the lowest point is 1.01 kN.
C) The net force on the person at the lowest point is directed upwards.
D) The speed at the lowest point is 6.06 m/s.
E) The tension in the rope at the lowest point is 687 N.
F) The acceleration of the person at the lowest point is zero.
G) The speed at the lowest point is 7.9 m/s.`, ["A","B","C","D"]],
  ["num", "multiple", `A helicopter flies horizontally at the constant speed 20 m/s at a height of 80 m above level ground. A package is released from the helicopter. Air resistance is neglected, and g = 9.82 m/s².
Which statements are correct?
A) The horizontal velocity of the package increases during the fall.
B) The package stays directly below the helicopter during the fall if the helicopter keeps its velocity.
C) The speed of the package just before impact is 39.6 m/s.
D) The time of the fall depends on the horizontal speed of the helicopter.
E) The speed of the package just before impact is 44.4 m/s.
F) The package lands 80.7 m horizontally from the point of release.
G) The package reaches the ground after 4.04 s.
H) Don't know`, ["B","E","F","G"]],
  ["num", "multiple", `An astronaut of mass 60 kg floats at rest in space. She throws a 2.0 kg tool away with the speed 5.0 m/s, measured in the frame in which she was initially at rest.
Which statements are correct?
A) The astronaut moves in the direction opposite to that of the tool.
B) The total kinetic energy after the throw is zero.
C) The tool and the astronaut get equal kinetic energies.
D) The speed of the astronaut after the throw is 0.17 m/s.
E) The total momentum of the astronaut and the tool after the throw is zero.
F) The speed of the astronaut after the throw is 0.60 m/s.
G) The kinetic energy of the tool is 25 J.`, ["A","D","E","G"]],
  ["num", "multiple", `A force of 80 N is applied to the end of a wrench of length 0.30 m. The force makes an angle of 30° with the wrench, and the wrench is attached to a bolt at its other end.
Which statements are correct?
A) The torque would be larger if the force were perpendicular to the wrench.
B) The torque does not depend on the length of the wrench.
C) The component of the force perpendicular to the wrench is 40 N.
D) Applying the same force at the same angle 0.60 m from the bolt gives a torque of 24 N m.
E) The torque about the bolt is 12 N m.
F) The torque about the bolt is 2.4 N m.
G) The torque about the bolt is 20.8 N m.
H) Don't know`, ["A","C","D","E"]],
  ["num", "multiple", `A potter's wheel is a uniform disc of mass 2.0 kg and radius 0.30 m. It rotates at 20 rad/s about its axis. A brake gives a constant braking torque, and the wheel stops after 4.0 s.
Which statements are correct?
A) The initial angular momentum of the wheel is 3.6 kg m²/s.
B) The magnitude of the angular acceleration is 5.0 rad/s².
C) The initial kinetic energy of the wheel is 18 J.
D) The wheel turns through 40 rad before it stops.
E) The braking torque is 0.45 N m.
F) The braking torque is 0.90 N m.
G) The wheel makes 40 revolutions before it stops.`, ["B","C","D","E"]],
  ["stat", "multiple", `Two moons, M1 and M2, orbit the same planet in circular orbits. The orbital radius of M2 is 4 times that of M1, and the mass of M2 is twice the mass of M1.
Which of the following statements are correct?
A) The centripetal acceleration of M2 is 1/16 of that of M1.
B) The orbital speed of M2 is half that of M1.
C) The orbital period of M2 is 4 times that of M1.
D) The orbital period depends on the mass of the moon.
E) The orbital speed of M2 is 1/4 of that of M1.
F) The orbital period of M2 is 8 times that of M1.
G) The gravitational force from the planet on M2 is 1/8 of that on M1.
H) Don't know`, ["A","B","F","G"]],
  ["num", "multiple", `An astronaut with a total mass of 90 kg (including the suit) jumps straight up on the Moon with the initial speed 3.0 m/s. On the Moon g = 1.62 m/s², and on the Earth g = 9.82 m/s².
Which statements are correct?
A) The mass of the astronaut on the Moon is 90 kg.
B) The time in the air is 7.41 s.
C) The mass of the astronaut on the Moon is 15 kg.
D) The weight of the astronaut on the Moon is 884 N.
E) With the same initial speed on the Earth, the maximum height would be 0.46 m.
F) The maximum height of the jump is 2.78 m.
G) The weight of the astronaut on the Moon is 146 N.`, ["A","E","F","G"]],
  ["num", "multiple", `A child sits on a playground swing with chains of length 3.0 m. The swing can be treated as a simple pendulum that swings with a small amplitude. Use g = 9.82 m/s².
Which statements are correct?
A) The frequency of the swing is 0.288 Hz.
B) If the chains were 4 times as long, the period would be twice as long.
C) The period is 3.47 s only if the amplitude is large.
D) The period would be longer on the Moon.
E) If the chains were twice as long, the period would be 6.95 s.
F) The period does not change if the child is replaced by a heavier child.
G) The period of the swing is 3.47 s.
H) Don't know`, ["A","B","D","F","G"]],
  ["num", "multiple", `A particle moves along the x-axis with the position x(t) = (0.12 m)·cos(5.0 s⁻¹·t), where t is time.
Which of the following statements are correct?
A) The frequency of the motion is 5.0 Hz.
B) The maximum acceleration of the particle is 0.60 m/s².
C) The period of the motion is 1.26 s.
D) The acceleration of the particle is zero when it passes x = 0.
E) The speed of the particle at t = 0 is 0.60 m/s.
F) The maximum speed of the particle is 0.60 m/s.
G) The amplitude of the motion is 0.12 m.`, ["C","D","F","G"]],
  ["num", "multiple", `A car of mass 1400 kg skids to a stop on a horizontal road with locked wheels. The coefficient of kinetic friction is 0.80, the initial speed is 24 m/s, and g = 9.82 m/s².
Which statements are correct?
A) The stopping distance depends on the mass of the car.
B) The car stops after 18.3 m.
C) The work done by the friction force on the car is −403 kJ.
D) The car stops after 36.7 m.
E) The friction force on the car is 11.0 kN.
F) The car stops after 3.05 s.
G) The stopping distance would be four times as long if the initial speed were doubled.
H) Don't know`, ["C","D","E","F","G"]],
  ["num", "multiple", `A person of mass 70 kg climbs a staircase with a vertical height of 12 m in 20 s at constant speed. Use g = 9.82 m/s².
Which of the following statements are correct?
A) The gravitational potential energy of the person increases by 8.25 kJ.
B) The average power of the person is 412 W.
C) The average power of the person is 4.12 kW.
D) If the climb took 40 s, the person would do 16.5 kJ of work.
E) The person does 8.25 kJ of work against gravity.
F) The net work done on the person is 8.25 kJ.
G) The change in kinetic energy of the person is zero.`, ["A","B","E","G"]],
  ["num", "multiple", `A bullet of mass 20 g moving horizontally at 300 m/s hits a block of mass 1.98 kg that hangs at rest from a long light string. The bullet stays in the block, and the block with the bullet swings up. Use g = 9.82 m/s².
Which statements are correct?
A) The block rises 4.6 m.
B) The momentum of the bullet and the block is conserved during the impact.
C) The momentum of the system just after the impact is 3.0 kg m/s.
D) The speed of the block and bullet just after the impact is 3.0 m/s.
E) About 99 % of the initial kinetic energy is converted into other forms of energy.
F) The mechanical energy of the bullet and the block is conserved during the impact.
G) The block rises 0.46 m.
H) Don't know`, ["B","D","E","G"]],
  ["num", "multiple", `A uniform seesaw plank of mass 20 kg and length 4.0 m is pivoted at its centre. A child of mass 30 kg sits at one end. Another child of mass 45 kg sits on the other half of the plank so that the plank is balanced and horizontal. Use g = 9.82 m/s².
Which statements are correct?
A) The force from the pivot on the plank is 933 N.
B) The weight of the plank gives a torque about the pivot.
C) The 45 kg child sits 1.50 m from the pivot.
D) If the 45 kg child moves farther from the pivot, the end with the 30 kg child moves up.
E) The torque of the 30 kg child about the pivot is 589 N m.
F) The force from the pivot on the plank is 735 N.
G) The 45 kg child sits 1.33 m from the pivot.`, ["A","D","E","G"]],
  ["num", "multiple", `A rotor ride is a vertical cylinder of radius 3.0 m that rotates about its vertical axis. A person stands against the inner wall, and the floor drops away. The coefficient of static friction between the person and the wall is 0.40, and g = 9.82 m/s². The person does not slide down.
Which statements are correct?
A) The normal force from the wall is the centripetal force on the person.
B) The cylinder must rotate at least 8.18 rad/s.
C) The cylinder must rotate at least 2.86 rad/s.
D) The required angular speed is smaller for a person with a larger mass.
E) The friction force on the person equals the weight of the person.
F) The friction force on the person is directed towards the axis.
G) The speed of the person must be at least 8.58 m/s.
H) Don't know`, ["A","C","E","G"]],
  ["num", "multiple", `A train of length 150 m moves east at 30 m/s on a straight track. A train of length 100 m moves west at 20 m/s on the parallel track. The fronts of the trains are level with each other at t = 0, and the trains then pass each other.
Which statements are correct?
A) The relative speed of the trains depends on their lengths.
B) A passenger on the first train sees the other train move at 10 m/s.
C) The speed of one train relative to the other is 50 m/s.
D) The trains need 2.0 s to pass each other completely.
E) The trains have passed each other completely after 5.0 s.
F) If the second train instead moved east at 20 m/s, the speed of one train relative to the other would be 10 m/s.
G) Don't know`, ["C","E","F"]],
  ["stat", "multiple", `A skydiver falls through the air. The drag force is proportional to the square of the speed. After some time the skydiver reaches terminal velocity. Then she opens her parachute, which increases the drag coefficient to a much larger value.
Which statements are correct?
A) Just after the parachute opens, the speed of the skydiver starts to decrease.
B) Just after the parachute opens, the net force on the skydiver is directed upwards.
C) After a long time, the speed of the skydiver is lower than before the parachute opened.
D) The weight of the skydiver changes when the parachute opens.
E) Just before the parachute opens, the acceleration of the skydiver is g downwards.
F) Just before the parachute opens, the drag force equals the weight of the skydiver.
G) After a long time, the speed of the skydiver is the same as before the parachute opened.`, ["A","B","C","F"]],
  ["num", "multiple", `A child of mass 25 kg slides down a playground slide from rest at a height of 2.5 m. At the bottom of the slide her speed is 4.0 m/s. Use g = 9.82 m/s².
Which statements are correct?
A) The work done by gravity on the child is 614 J.
B) Without friction, the speed at the bottom would be 7.01 m/s.
C) The normal force from the slide does work on the child.
D) The work done by the friction force on the child is +414 J.
E) The thermal energy generated by friction is 414 J.
F) The kinetic energy at the bottom is 200 J.
G) The mechanical energy of the child is conserved.
H) Don't know`, ["A","B","E","F"]],
  ["num", "multiple", `A hockey puck slides on a horizontal ice surface with the initial speed 12 m/s. It slides 60 m before it stops, with constant deceleration. Use g = 9.82 m/s².
Which statements are correct?
A) The puck stops after 10 s.
B) The magnitude of the deceleration is 1.2 m/s².
C) The coefficient of kinetic friction is 0.12.
D) If the mass of the puck were halved, the puck would slide 30 m.
E) If the initial speed were 24 m/s, the puck would slide 120 m.
F) The friction force on the puck is constant during the slide.
G) The coefficient of kinetic friction is 1.2.`, ["A","B","C","F"]],
  ["stat", "multiple", `A locomotive pulls two wagons along a level straight track. Wagon 1, of mass 20 t, is coupled directly to the locomotive, and wagon 2, of mass 10 t, is coupled to wagon 1. The train accelerates forwards, and friction is neglected.
Which statements are correct?
A) The net force on wagon 2 equals the force from the coupling to wagon 1.
B) The coupling between the wagons exerts a larger force on wagon 2 than wagon 2 exerts on it.
C) The net force on wagon 1 is larger than the net force on wagon 2.
D) The coupling forces on wagon 1 and wagon 2 from each other are equal in magnitude.
E) The force in the coupling between the locomotive and wagon 1 is larger than the force in the coupling between the wagons.
F) The force in the coupling between the locomotive and wagon 1 equals the net force on wagon 1.
G) The two wagons have the same acceleration.
H) Don't know`, ["A","C","D","E","G"]],
  ["num", "multiple", `A golf club hits a stationary golf ball of mass 46 g. The contact lasts 1.0 ms, and the ball leaves the club with the speed 60 m/s.
Which statements are correct?
A) The average force on the ball during the contact is 2.76 N.
B) The average acceleration of the ball during the contact is 6.0×10⁴ m/s².
C) The force on the ball is constant during the contact.
D) The average force on the ball during the contact is 2.76 kN.
E) The impulse on the ball is 2.76 N s.
F) The kinetic energy of the ball just after the contact is 82.8 J.
G) The club exerts a larger force on the ball than the ball exerts on the club.`, ["B","D","E","F"]],
  ["num", "multiple", `A uniform solid sphere rolls without slipping from rest down a ramp. The sphere starts at a height of 0.90 m above the bottom of the ramp. Use g = 9.82 m/s².
Which statements are correct?
A) 2/7 of the kinetic energy of the sphere at the bottom is rotational kinetic energy.
B) The speed of the sphere at the bottom depends on the mass of the sphere.
C) A block that slides without friction from the same height reaches the bottom with the speed 4.20 m/s.
D) The speed of the sphere at the bottom does not depend on the radius of the sphere.
E) The speed of the sphere at the bottom is 4.20 m/s.
F) The speed of the sphere at the bottom is 3.55 m/s.
G) The static friction force converts mechanical energy into thermal energy.
H) Don't know`, ["A","C","D","F"]],
  ["num", "multiple", `A model rocket is launched vertically. The motor burns for 2.0 s and gives the rocket a constant upward acceleration of 14 m/s² during this time. After burnout the rocket moves freely. Air resistance is neglected, and g = 9.82 m/s².
Which statements are correct?
A) The maximum altitude of the rocket is 67.9 m.
B) The rocket reaches its maximum altitude 4.85 s after launch.
C) The speed of the rocket at burnout is 28 m/s.
D) The acceleration of the rocket after burnout is 9.82 m/s² downwards.
E) The maximum altitude of the rocket is 39.9 m.
F) The acceleration of the rocket after burnout is zero.
G) The altitude of the rocket at burnout is 28 m.`, ["A","B","C","D","G"]],
];

const R77 = [
  ["num", "single", `A probe is to leave the Earth's gravitational field starting from a point 800 km above the surface. Use G = 6.67×10⁻¹¹ N m²/kg², Earth's mass 5.97×10²⁴ kg and Earth's radius 6.37×10⁶ m. Ignore the atmosphere and the Earth's rotation.
What is the minimum speed the probe must have at this point, relative to the Earth's centre, to escape?
A) v = 7.45 km/s
B) v = 7.91 km/s
C) v = 10.5 km/s
D) v = 11.2 km/s
E) v = 14.9 km/s
F) v = 31.6 km/s
G) Don't know`, ["C"]],
  ["num", "single", `A research rocket is fired straight up from the Earth's surface with a speed of 8.0 km/s and then coasts with the engine off. Use G = 6.67×10⁻¹¹ N m²/kg², Earth's mass 5.97×10²⁴ kg and Earth's radius 6.37×10⁶ m. At the surface g = 9.82 m/s². Neglect air resistance and the Earth's rotation.
How high above the surface does the rocket get?
A) h = 1.63×10³ km
B) h = 3.26×10³ km
C) h = 6.68×10³ km
D) h = 1.31×10⁴ km
E) h = 2.61×10⁴ km`, ["C"]],
  ["num", "single", `A small asteroid starts at rest very far from Mars and falls towards the planet. Mars has the mass 6.42×10²³ kg and the radius 3.39×10⁶ m, and G = 6.67×10⁻¹¹ N m²/kg². Ignore the thin atmosphere.
What is its speed when it reaches the surface?
A) v = 2.51 km/s
B) v = 3.55 km/s
C) v = 5.03 km/s
D) v = 7.11 km/s
E) v = 10.1 km/s
F) Don't know`, ["C"]],
  ["sym", "single", `A probe of mass m is launched straight away from the surface of a planet of mass M and radius R with the speed v0. G is the gravitational constant and the planet's rotation and atmosphere are ignored. The probe has not yet turned back.
What is its speed when it is at the distance 2R from the planet's centre?
A) v = √(v0² − GM/(2R))
B) v = √(v0² − GM/R)
C) v = √(v0² − 2GM/R)
D) v = √(v0² − 4GM/R)
E) v = v0 − √(GM/R)
F) v = √(v0² + GM/R)
G) v = v0/√2`, ["B"]],
  ["stat", "multiple", `Consider the escape speed from the surface of a spherical planet. Atmosphere and rotation of the planet and the gravity of other bodies are ignored.
Which of the following statements are correct?
A) The escape speed does not depend on the mass of the projectile.
B) A projectile launched at the escape speed has total mechanical energy equal to zero.
C) A projectile launched at the escape speed slows down towards zero speed as its distance from the planet grows without limit.
D) The escape speed is the speed of a circular orbit just above the surface.
E) Planet B has the same density as planet A but twice the radius. The escape speed from B is twice the escape speed from A.
F) The escape speed depends on the direction in which the projectile is launched.
G) A projectile launched straight up at half the escape speed reaches the distance 2R from the planet's centre, where R is the planet's radius.
H) Don't know`, ["A","B","C","E"]],
  ["num", "multiple", `The escape speed from the surface of the Earth is 11.2 km/s. Planet X has 5.0 times the mass and 2.0 times the radius of the Earth.
What are the escape speed from the surface of planet X and the speed of a circular orbit just above its surface?
A) vesc = 7.08 km/s
B) vesc = 17.7 km/s
C) vesc = 28.0 km/s
D) vesc = 35.4 km/s
E) vorb = 6.26 km/s
F) vorb = 8.85 km/s
G) vorb = 12.5 km/s
H) vorb = 25.0 km/s`, ["B","G"]],
  ["num", "single", `A communications satellite of mass 1200 kg moves in a circular orbit 600 km above the Earth's surface. Its orbit is raised, using the engine, to a circular orbit 1400 km above the surface. Use G = 6.67×10⁻¹¹ N m²/kg², Earth's mass 5.97×10²⁴ kg and Earth's radius 6.37×10⁶ m.
What is the change of the satellite's total mechanical energy?
A) ΔE = -7.06 GJ
B) ΔE = -3.53 GJ
C) ΔE = 1.76 GJ
D) ΔE = 3.53 GJ
E) ΔE = 7.06 GJ
F) ΔE = 14.1 GJ`, ["D"]],
  ["num", "single", `A space probe is launched from the surface of the Earth with the speed 14.0 km/s. Use G = 6.67×10⁻¹¹ N m²/kg², Earth's mass 5.97×10²⁴ kg and Earth's radius 6.37×10⁶ m. The atmosphere is ignored, and the probe has no further propulsion.
What is its speed when it is very far from the Earth?
A) v = 2.82 km/s
B) v = 4.21 km/s
C) v = 8.42 km/s
D) v = 9.90 km/s
E) v = 11.6 km/s
F) v = 17.9 km/s
G) Don't know`, ["C"]],
  ["stat", "multiple", `A weather satellite of mass m circles a planet of mass M in a circular orbit of radius r.
Which of the following statements are correct?
A) The kinetic energy of the satellite is half the magnitude of its gravitational potential energy.
B) The total mechanical energy of the satellite is negative.
C) The total mechanical energy of the satellite is equal to its kinetic energy.
D) In a circular orbit of larger radius the satellite would have a smaller speed.
E) In a circular orbit of larger radius the satellite would have a larger kinetic energy.
F) If friction with the thin upper atmosphere lowers the orbit slowly, the speed of the satellite increases.
G) The gravitational potential energy of the satellite is positive if it is zero at infinite distance.
H) The total mechanical energy of the satellite is -GMm/r.`, ["A","B","D","F"]],
  ["sym", "single", `A meteoroid is released from rest at the distance 3R from the centre of a planet of mass M and radius R. G is the gravitational constant. The planet has no atmosphere.
What is the speed of the meteoroid when it hits the surface?
A) v = √(2GM/(3R))
B) v = √(4GM/(3R))
C) v = √(2GM/R)
D) v = √(4GM/R)
E) v = √(8GM/(3R))
F) v = √(GM/(3R))
G) v = √(6GM/R)
H) Don't know`, ["B"]],
  ["num", "multiple", `A geothermal power plant uses water at 180 °C as the hot reservoir and a river at 25 °C as the cold reservoir. The real efficiency of the plant is 60 % of the efficiency of a Carnot engine working between the same temperatures. The plant takes in heat at the rate 50 MW.
What are the efficiency of the plant and its electrical power output?
A) e = 0.205
B) e = 0.342
C) e = 0.517
D) e = 0.861
E) P = 10.3 MW
F) P = 17.1 MW
G) P = 25.8 MW
H) P = 43.1 MW
I) Don't know`, ["A","E"]],
  ["num", "single", `In each cycle a heat engine takes 850 J of heat from a hot reservoir and gives off 610 J of heat to a cold reservoir.
What is the efficiency of the engine?
A) e = 0.141
B) e = 0.282
C) e = 0.393
D) e = 0.565
E) e = 0.718
F) e = 1.39
G) e = 3.54`, ["B"]],
  ["num", "single", `A kitchen refrigerator has the coefficient of performance 3.2 and uses the electrical power 150 W.
At what rate does the refrigerator give off heat to the kitchen?
A) 47 W
B) 150 W
C) 330 W
D) 480 W
E) 630 W
F) 780 W
G) Don't know`, ["E"]],
  ["stat", "multiple", `A device takes 2000 J of heat from a reservoir at 400 K in each cycle, delivers 400 J of work, and gives off the remaining heat to a reservoir at 300 K.
Which of the following statements are correct?
A) The device can work as a heat engine.
B) The efficiency of the device is 0.20.
C) The highest efficiency a heat engine can have between these reservoirs is 0.25.
D) The heat given off to the cold reservoir in each cycle is 1600 J.
E) The device violates the first law of thermodynamics.
F) The device violates the second law of thermodynamics.
G) The heat given off to the cold reservoir in each cycle is 2400 J.
H) The efficiency of the device is higher than that of a Carnot engine between the same reservoirs.`, ["A","B","C","D"]],
  ["sym", "single", `An amount of heat Q flows directly by conduction from a hot reservoir at the temperature Th to a cold reservoir at the temperature Tc. The temperatures stay constant.
What is the total entropy change of the two reservoirs?
A) ΔS = Q(Th − Tc)/(Th Tc)
B) ΔS = Q(Tc − Th)/(Th Tc)
C) ΔS = Q/(Th − Tc)
D) ΔS = Q(Th + Tc)/(Th Tc)
E) ΔS = 0
F) ΔS = Q(Th − Tc)/(Th + Tc)
G) ΔS = Q/Tc
H) ΔS = Q/Th
I) Don't know`, ["A"]],
  ["num", "single", `An ideal gas of 0.50 mol is compressed slowly from 10 L to 4.0 L while it is kept at the constant temperature 300 K. The gas constant is R = 8.314 J/(mol K).
What is the entropy change of the gas?
A) ΔS = -7.62 J/K
B) ΔS = -3.81 J/K
C) ΔS = -1.65 J/K
D) ΔS = 0
E) ΔS = 3.81 J/K
F) ΔS = 7.62 J/K`, ["B"]],
  ["num", "single", `2.0 mol of a diatomic ideal gas is heated at constant volume from 300 K to 600 K. The gas constant is R = 8.314 J/(mol K), and the vibrations of the molecules are not excited.
What is the entropy change of the gas?
A) ΔS = 11.5 J/K
B) ΔS = 17.3 J/K
C) ΔS = 28.8 J/K
D) ΔS = 40.3 J/K
E) ΔS = 57.6 J/K
F) Don't know`, ["C"]],
  ["stat", "multiple", `An ideal gas in a cylinder with a piston is in thermal contact with a very large reservoir. The gas expands slowly and isothermally at the temperature of the reservoir.
Which of the following statements are correct?
A) The entropy of the gas increases.
B) The entropy of the reservoir decreases.
C) The entropy of the universe is unchanged.
D) The internal energy of the gas is unchanged.
E) The gas gives off heat to the reservoir.
F) The work done by the gas equals the heat the gas takes in.
G) The entropy of the universe increases.
H) The temperature of the gas decreases.`, ["A","B","C","D","F"]],
  ["sym", "single", `A Carnot engine takes the heat Qh from a reservoir at the temperature Th and gives off heat to a reservoir at the temperature Tc. The temperatures are in kelvin.
What is the work W done by the engine in each cycle?
A) W = Qh(1 − Tc/Th)
B) W = Qh(1 − Th/Tc)
C) W = Qh Tc/Th
D) W = Qh(Th − Tc)
E) W = Qh Th/(Th − Tc)
F) W = Qh(Th − Tc)/Tc
G) W = Qh(1 + Tc/Th)
H) W = Qh Tc/(Th − Tc)
I) Don't know`, ["A"]],
  ["sym", "single", `n moles of a monatomic ideal gas are heated at constant pressure until the absolute temperature has doubled. R is the gas constant.
What is the entropy change of the gas?
A) ΔS = (5/2) nR ln 2
B) ΔS = (3/2) nR ln 2
C) ΔS = nR ln 2
D) ΔS = (7/2) nR ln 2
E) ΔS = 5 nR ln 2
F) ΔS = (5/2) nR
G) ΔS = (5/2) nR ln 4`, ["A"]],
  ["num", "single", `Engine 1 takes 1000 J from a hot reservoir in each cycle and has the efficiency 0.40. The heat it gives off is taken in completely by engine 2, which has the efficiency 0.30. The heat given off by engine 2 goes to a cold reservoir.
What is the efficiency of the two engines taken together, measured relative to the 1000 J taken from the hot reservoir?
A) e = 0.12
B) e = 0.35
C) e = 0.42
D) e = 0.58
E) e = 0.70
F) e = 0.88
G) Don't know`, ["D"]],
  ["num", "multiple", `A Carnot engine works between reservoirs at 650 K and 290 K and delivers the power 15 kW.
At what rate does it take heat from the hot reservoir and at what rate does it give off heat to the cold reservoir?
A) Qh/t = 8.31 kW
B) Qh/t = 27.1 kW
C) Qh/t = 33.6 kW
D) Qc/t = 6.69 kW
E) Qc/t = 12.1 kW
F) Qc/t = 15.0 kW
G) Qc/t = 18.6 kW`, ["B","E"]],
  ["num", "single", `A freezer has the coefficient of performance 2.5. Every hour it freezes 0.80 kg of liquid water, which is already at 0 °C, into ice at 0 °C. The latent heat of fusion of water is 334 kJ/kg.
What is the average electrical power used by the freezer?
A) P = 11.9 W
B) P = 29.7 W
C) P = 74.2 W
D) P = 104 W
E) P = 186 W
F) P = 297 W
G) Don't know`, ["B"]],
  ["stat", "multiple", `A heat pump with the coefficient of performance 3.5 for heating works between the cold outside air and a house.
Which of the following statements are correct?
A) The heat delivered to the house is 3.5 times the electrical energy used.
B) The heat taken from the outside air is 2.5 times the electrical energy used.
C) The heat delivered to the house is smaller than the electrical energy used.
D) The heat pump violates the first law of thermodynamics, since it delivers more heat than the energy it uses.
E) The heat pump violates the second law of thermodynamics, since heat flows from the cold air to the warm house.
F) Run as a refrigerator with the same heat flows, the coefficient of performance would be 2.5.
G) The heat delivered to the house equals the heat taken from the outside air plus the electrical energy used.`, ["A","B","F","G"]],
  ["num", "single", `A heat pump keeps a house at 21 °C when the outside temperature is -4 °C. The house needs a heating power of 8.0 kW. Assume that the heat pump works as an ideal (Carnot) heat pump.
What electrical power does it use?
A) P = 0.0680 kW
B) P = 0.680 kW
C) P = 0.743 kW
D) P = 8.00 kW
E) P = 9.52 kW
F) P = 94.1 kW
G) Don't know`, ["B"]],
];
const S78 = [
  ["num", "single", `Three point charges, each of +3.0 nC, are placed at three corners of a square of side 0.20 m. The fourth corner is empty. Use k = 8.99×10⁹ N m²/C². What is the magnitude of the electric field at the centre of the square?
A) E = 0 N/C
B) E = 337 N/C
C) E = 674 N/C
D) E = 1.35 kN/C
E) E = 2.02 kN/C
F) E = 2.70 kN/C
G) E = 4.04 kN/C
H) Don't know`, ["D"]],
  ["stat", "multiple", `Four point charges sit at the corners of a square ABCD. A is the top-left corner, B the top-right, C the bottom-right and D the bottom-left. The charges at A and B are +q and the charges at C and D are −q. O is the centre of the square.
Which statements are correct?
A) The electric field at O is zero.
B) The electric field at O points from the midpoint of AB towards the midpoint of CD.
C) The electric potential at O is zero.
D) The electric potential at O is positive.
E) The electric potential at O is negative.
F) A positive charge placed at O experiences a force towards the midpoint of AB.
G) The electric field at O points towards corner A.
H) Don't know`, ["B","C"]],
  ["num", "single", `A point charge of +9.0 nC is fixed at x = 0 and a point charge of −4.0 nC is fixed at x = 0.50 m, both on the x-axis. At which point on the x-axis is the electric field zero?
A) x = −1.0 m
B) x = 0.30 m
C) x = 0.90 m
D) x = 1.0 m
E) x = 1.5 m
F) x = 2.0 m
G) x = 2.5 m
H) Don't know`, ["E"]],
  ["num", "multiple", `A point charge of +6.0 nC is placed at x = 0 and a point charge of −2.0 nC at x = 0.40 m on the x-axis. P is the point on the axis halfway between them. Use k = 8.99×10⁹ N m²/C² and V = 0 infinitely far away.
What are the electric potential V and the electric field strength E at P?
A) V = 90 V
B) V = 180 V
C) V = 270 V
D) V = 360 V
E) E = 0.45 kN/C
F) E = 0.90 kN/C
G) E = 1.35 kN/C
H) E = 1.80 kN/C
I) E = 3.60 kN/C
J) Don't know`, ["B","H"]],
  ["sym", "multiple", `Two point charges +q are placed at two corners A and B of an equilateral triangle of side d. C is the third corner. What are the magnitude of the electric field E and the electric potential V at C? (V = 0 infinitely far away.)
A) E = kq/d²
B) E = (√3/2) kq/d²
C) E = √3 kq/d²
D) E = 2kq/d²
E) V = kq/d
F) V = 2kq/d
G) V = √3 kq/d
H) V = 0
I) Don't know`, ["C","F"]],
  ["num", "single", `A large flat horizontal sheet carries a uniform surface charge density σ = −3.0 μC/m². A small particle of mass 1.0 g floats at rest 5.0 cm above the sheet. Use ε₀ = 8.85×10⁻¹² C²/(N m²) and g = 9.82 m/s². What is the charge of the particle?
A) q = −116 nC
B) q = −58 nC
C) q = −29 nC
D) q = +29 nC
E) q = +58 nC
F) q = +116 nC`, ["B"]],
  ["num", "single", `A point charge of +4.0 nC is fixed at x = 0 and a point charge of −4.0 nC is fixed at x = 0.40 m. A test charge of +2.0 nC is moved from the point P at x = 0.20 m to the point Q at x = 0.10 m, both on the x-axis. Use k = 8.99×10⁹ N m²/C².
What is the work done by the electric force on the test charge?
A) W = −719 nJ
B) W = −479 nJ
C) W = −240 nJ
D) W = 0 J
E) W = 240 nJ
F) W = 479 nJ
G) W = 719 nJ
H) Don't know`, ["B"]],
  ["num", "multiple", `Point charges are placed in a plane: +8.0 nC at the origin and −8.0 nC at the point (0.30 m, 0). P is the point (0, 0.40 m). Use k = 8.99×10⁹ N m²/C².
What are the magnitude and the direction of the electric field at P?
A) E = 162 N/C
B) E = 219 N/C
C) E = 279 N/C
D) E = 449 N/C
E) E = 737 N/C
F) 38° above the positive x-axis
G) 52° above the positive x-axis
H) 52° above the negative x-axis
I) along the positive y-axis`, ["C","G"]],
  ["stat", "multiple", `Four point charges of magnitude q sit at the corners of a square ABCD in this order around the square: +q at A, −q at B, +q at C and −q at D. O is the centre of the square and M is the midpoint of side AB.
Which statements are correct?
A) The electric field at O is zero.
B) The electric potential at O is zero.
C) The electric field at M points from A towards B.
D) The electric field at M is zero.
E) The electric potential at M is positive.
F) The electric potential energy of the four-charge system is zero.
G) The electric potential energy of the four-charge system is negative.
H) A positive charge placed at O experiences a force towards corner A.
I) Don't know`, ["A","B","C","G"]],
  ["sym", "single", `A point charge +q is fixed at x = 0 and a point charge +4q is fixed at x = 0.30 m on the x-axis. A third point charge Q is placed on the axis at x = 0.10 m so that all three charges are in equilibrium. What is Q?
A) Q = −9q/4
B) Q = −4q/3
C) Q = −q
D) Q = −2q/3
E) Q = −4q/9
F) Q = −q/4
G) Q = −q/9
H) Q = +4q/9`, ["E"]],
  ["num", "multiple", `An equilateral triangle ABC has side 0.10 m. A point charge of −2.0 nC is fixed at A, a point charge of +2.0 nC is fixed at B, and a point charge of +1.0 nC is placed at C. Use k = 8.99×10⁹ N m²/C².
What are the magnitude and the direction of the net electric force on the charge at C?
A) F = 0.90 μN
B) F = 1.56 μN
C) F = 1.80 μN
D) F = 3.11 μN
E) F = 3.60 μN
F) parallel to AB, pointing towards A
G) parallel to AB, pointing towards B
H) perpendicular to AB, towards the line AB
I) perpendicular to AB, away from the line AB
J) Don't know`, ["C","F"]],
  ["stat", "multiple", `A point charge +Q is fixed at x = 0 and a point charge −Q is fixed at x = 4.0 m on the x-axis. The points A, B and C lie on the axis at x = 1.0 m, 2.0 m and 3.0 m. VA, VB and VC are the potentials and EA, EB and EC the field strengths at these points.
Which of the following relations are correct?
A) VA > VB
B) VC > VB
C) VA = VC
D) VA = −VC
E) EA > EB
F) EB > EC
G) EA = EC
H) EB = 0
I) Don't know`, ["A","D","E","G"]],
  ["num", "single", `A small sphere of mass 1.0 g carries a charge of +2.0 μC. It is released from rest at a distance of 0.20 m from a fixed point charge of +4.0 μC. Use k = 8.99×10⁹ N m²/C². What is the speed of the sphere when it is 0.60 m from the fixed charge? Ignore gravity.
A) v = 11.0 m/s
B) v = 15.5 m/s
C) v = 21.9 m/s
D) v = 26.8 m/s
E) v = 31.0 m/s
F) v = 43.8 m/s
G) Don't know`, ["C"]],
  ["stat", "multiple", `An infinite flat plate carries a uniform positive surface charge. The points A and B lie on one side of the plate at distances 0.10 m and 0.30 m from it. The point C lies on the other side of the plate, 0.10 m from it, directly opposite A.
Which statements are correct?
A) The field strength at A is equal to the field strength at B.
B) The field at A is opposite in direction to the field at C.
C) The field strength at B is one third of that at A.
D) The electric potential at A is higher than at B.
E) The electric potential at A is equal to the electric potential at C.
F) The field at B points towards the plate.
G) The electric force does negative work on a positive charge moved from B to A.
H) The field strength at C is half that at A.
I) Don't know`, ["A","B","D","E","G"]],
  ["num", "multiple", `A large flat sheet carries a uniform surface charge density σ = −4.0 μC/m². An electron is released from rest very close to the sheet. Use ε₀ = 8.85×10⁻¹² C²/(N m²), e = 1.60×10⁻¹⁹ C and mₑ = 9.11×10⁻³¹ kg and neglect gravity.
In which direction does the electron accelerate, and what is its speed after moving 1.0 mm?
A) towards the sheet
B) away from the sheet
C) v = 4.5×10⁶ m/s
D) v = 6.3×10⁶ m/s
E) v = 8.9×10⁶ m/s
F) v = 1.3×10⁷ m/s
G) v = 1.8×10⁷ m/s
H) Don't know`, ["B","E"]],
  ["stat", "single", `A point charge of +2Q is fixed on the x-axis at x = 0 and a point charge of −Q is fixed at x = 6.0 m. The points A, B, C and D also lie on the x-axis at x = 3.0 m (A), x = −3.0 m (B), x = 9.0 m (C) and x = 1.0 m (D). The potential is zero infinitely far away.
Which of the following gives the points in order of decreasing electric potential?
A) VD > VB > VA > VC
B) VD > VA > VB > VC
C) VB > VD > VA > VC
D) VD > VB > VC > VA
E) VA > VB > VD > VC
F) VC > VA > VB > VD
G) VD > VA > VC > VB
H) VB > VA > VD > VC
I) Don't know`, ["A"]],
  ["num", "single", `Three identical point charges of +2.0 μC are brought one at a time from very far away to the corners of an equilateral triangle of side 0.30 m. Use k = 8.99×10⁹ N m²/C². How much work must be done by an external agent in total?
A) W = −0.360 J
B) W = 0.120 J
C) W = 0.240 J
D) W = 0.360 J
E) W = 0.719 J
F) W = 1.08 J
G) Don't know`, ["D"]],
  ["num", "multiple", `A rectangle has width 0.60 m and height 0.80 m. A point charge of +4.0 nC is fixed at the top-left corner and a point charge of −4.0 nC at the bottom-right corner. The other two corners are empty. Use k = 8.99×10⁹ N m²/C² and V = 0 infinitely far away.
What are the electric field strength E and the potential V at the centre of the rectangle?
A) E = 0 N/C
B) E = 144 N/C
C) E = 288 N/C
D) E = 575 N/C
E) V = 0 V
F) V = 72 V
G) V = 144 V
H) V = 288 V
I) Don't know`, ["C","E"]],
  ["sym", "single", `Three point charges are fixed at three corners of a square of side a: −q at corner A, +q at corner B and +q at corner D, where B and D are the two corners adjacent to the corner C. A fourth point charge +q is placed at the corner C, diagonally opposite to A. What is the magnitude of the net electric force on the charge at C?
A) kq²/(2a²)
B) kq²/a²
C) √2 kq²/a²
D) (√2 − ½) kq²/a²
E) (√2 + ½) kq²/a²
F) (3/2) kq²/a²
G) (5/2) kq²/a²
H) Don't know`, ["D"]],
  ["stat", "multiple", `Two fixed point charges +Q are placed on the x-axis at x = −d and x = +d. The origin O lies midway between them. A small test charge is placed at O and given a small displacement.
Which of the following statements are correct?
A) A positive test charge at O is in equilibrium.
B) A positive test charge at O is in stable equilibrium for small displacements along the x-axis.
C) A positive test charge at O is in stable equilibrium for small displacements along the y-axis.
D) A negative test charge at O is in stable equilibrium for small displacements along the x-axis.
E) A negative test charge at O is in stable equilibrium for small displacements along the y-axis.
F) Along the x-axis the potential has a maximum at O.
G) Along the y-axis the potential has a maximum at O.
H) Don't know`, ["A","B","E","G"]],
  ["num", "multiple", `Two point charges of +5.0 nC are fixed on a horizontal line 0.80 m apart. P is the point 0.30 m directly above the midpoint between the charges. Use k = 8.99×10⁹ N m²/C² and V = 0 infinitely far away.
What are the electric field strength E and the electric potential V at P?
A) E = 108 N/C
B) E = 180 N/C
C) E = 216 N/C
D) E = 288 N/C
E) E = 360 N/C
F) V = 0 V
G) V = 90 V
H) V = 180 V
I) V = 360 V
J) Don't know`, ["C","H"]],
  ["num", "multiple", `A point charge of −3.0 nC is fixed at x = 0 and a point charge of +12 nC is fixed at x = 0.30 m on the x-axis. Use k = 8.99×10⁹ N m²/C².
What are the direction and the magnitude of the electric field at the point x = 0.60 m on the axis?
A) in the positive x-direction
B) in the negative x-direction
C) E = 0.56 kN/C
D) E = 1.12 kN/C
E) E = 1.20 kN/C
F) E = 1.27 kN/C
G) Don't know`, ["A","D"]],
  ["sym", "multiple", `Four point charges +q are placed at the corners of a square of side a. What are the electric field strength E and the potential V at the centre of the square? (V = 0 infinitely far away.)
A) E = 0
B) E = 2kq/a²
C) E = 4kq/a²
D) V = 0
E) V = 4kq/a
F) V = 2√2 kq/a
G) V = 4√2 kq/a
H) Don't know`, ["A","G"]],
  ["num", "single", `A small sphere of mass 2.0 g carries a charge of +50 nC. It floats at rest directly above a fixed point charge of +2.0 μC. Use k = 8.99×10⁹ N m²/C² and g = 9.82 m/s². At what height above the fixed charge does the sphere float?
A) h = 0.046 m
B) h = 0.107 m
C) h = 0.151 m
D) h = 0.214 m
E) h = 0.303 m
F) h = 0.428 m`, ["D"]],
];
const T79 = [
  ["num", "single", `Ganymede, the largest moon of Jupiter, has the mass 1.48 × 10²³ kg and the radius 2.63 × 10⁶ m. Use G = 6.674 × 10⁻¹¹ N m²/kg² and ignore Jupiter's gravity and any atmosphere. What is the escape speed from the surface of Ganymede?
A) v = 0.97 km/s
B) v = 1.37 km/s
C) v = 1.94 km/s
D) v = 2.74 km/s
E) v = 3.88 km/s
F) v = 5.48 km/s
G) Don't know`, ["D"]],
  ["num", "single", `A lander on Mars fires a sample capsule straight up from the surface with the speed 4.0 km/s. Mars has the mass 6.42 × 10²³ kg and the radius 3.39 × 10⁶ m, and G = 6.674 × 10⁻¹¹ N m²/kg². Ignore the atmosphere and the rotation of the planet. How far above the surface does the capsule rise?
A) h = 2.14 × 10⁶ m
B) h = 4.29 × 10⁶ m
C) h = 5.85 × 10⁶ m
D) h = 9.24 × 10⁶ m
E) h = 1.17 × 10⁷ m
F) h = 1.85 × 10⁷ m`, ["C"]],
  ["num", "multiple", `A comet passes the distance 3.0 × 10¹¹ m from the Sun with the speed 15.0 km/s. The mass of the Sun is 1.99 × 10³⁰ kg and G = 6.674 × 10⁻¹¹ N m²/kg². What is the speed of the comet when it is at the distance 1.5 × 10¹¹ m from the Sun, and what kind of orbit does it follow?
A) v = 15.0 km/s
B) v = 25.8 km/s
C) v = 29.8 km/s
D) v = 33.3 km/s
E) v = 44.7 km/s
F) The orbit is bound to the Sun
G) The orbit is unbound
H) Don't know`, ["D","F"]],
  ["sym", "single", `In the following, vE is the escape speed from the surface of the Earth. A planet has the same average density as the Earth, but its radius is three times the radius of the Earth. What is the escape speed from the surface of the planet?
A) v = vE/3
B) v = vE/√3
C) v = √3 vE
D) v = 3 vE
E) v = 3√3 vE
F) v = 9 vE
G) Don't know`, ["D"]],
  ["num", "single", `A satellite of mass 500 kg moves in a circular orbit of radius 7.0 × 10⁶ m around the Earth. Rockets move it to a new circular orbit of radius 1.4 × 10⁷ m. The mass of the Earth is 5.97 × 10²⁴ kg and G = 6.674 × 10⁻¹¹ N m²/kg². How much does the total mechanical energy of the satellite change?
A) ΔE = −14.2 GJ
B) ΔE = −7.11 GJ
C) ΔE = 3.56 GJ
D) ΔE = 7.11 GJ
E) ΔE = 14.2 GJ
F) ΔE = 28.5 GJ
G) Don't know`, ["D"]],
  ["num", "single", `A spacecraft moves in a circular orbit around the Sun at the same distance as the Earth, 1.496 × 10¹¹ m, with the same speed as the Earth. The mass of the Sun is 1.99 × 10³⁰ kg and G = 6.674 × 10⁻¹¹ N m²/kg². Ignore the gravity of the Earth and the other planets. What is the smallest speed increase, in the direction of the motion, with which it can escape from the solar system?
A) Δv = 11.2 km/s
B) Δv = 12.3 km/s
C) Δv = 29.8 km/s
D) Δv = 42.1 km/s
E) Δv = 71.9 km/s
F) Don't know`, ["B"]],
  ["stat", "multiple", `A comet moves in an elliptical orbit around the Sun. Which of the following statements are correct?
A) The speed of the comet is greatest when it is closest to the Sun.
B) The total mechanical energy of the comet is constant along the orbit.
C) The angular momentum of the comet about the Sun is constant along the orbit.
D) The total mechanical energy of the comet is positive.
E) The gravitational potential energy of the comet is lowest when it is farthest from the Sun.
F) At every point of the orbit the speed of the comet is smaller than the escape speed at that distance from the Sun.
G) The kinetic energy of the comet is constant along the orbit.
H) The speed of the comet is greatest when it is farthest from the Sun.
I) Don't know`, ["A","B","C","F"]],
  ["sym", "single", `Two planets, each of mass M, are held fixed with a distance 2d between their centres. A small probe of mass m is at the point halfway between them. Gravity from the two planets is the only force that matters. What is the smallest speed the probe must have at this point to escape to infinity?
A) v = √(GM/(2d))
B) v = √(GM/d)
C) v = √(2GM/d)
D) v = 2√(GM/d)
E) v = 2√(2GM/d)
F) v = 4√(GM/d)`, ["D"]],
  ["sym", "multiple", `Two identical stars, each of mass M, move in circles around their common centre of mass under their mutual gravity. The distance between the stars is d. Their total mechanical energy is calculated with the potential energy zero at infinite separation. What is the speed v of each star and what is the total mechanical energy E of the pair?
A) v = √(GM/(4d))
B) v = √(GM/(2d))
C) v = √(GM/d)
D) v = √(2GM/d)
E) E = −GM²/d
F) E = −GM²/(2d)
G) E = −GM²/(4d)
H) E = +GM²/(2d)
I) Don't know`, ["B","F"]],
  ["num", "multiple", `An Earth-observation satellite of mass 800 kg moves in a circular orbit. Its total mechanical energy is −1.00 × 10¹⁰ J, with the potential energy zero at infinite distance from the Earth. Use GM = 3.986 × 10¹⁴ m³/s² for the Earth. What are the radius of the orbit and the speed of the satellite?
A) r = 7.97 × 10⁶ m
B) r = 1.59 × 10⁷ m
C) r = 3.19 × 10⁷ m
D) v = 3.54 km/s
E) v = 5.00 km/s
F) v = 7.07 km/s`, ["B","E"]],
  ["num", "multiple", `A gas-turbine power station burns fuel that supplies heat at the rate 120 MW. It delivers 46 MW of electric power, and the rest of the heat is given off to the surroundings. What are the efficiency of the station and the rate at which heat is given off?
A) e = 0.277
B) e = 0.383
C) e = 0.617
D) e = 2.61
E) Qc/t = 46 MW
F) Qc/t = 74 MW
G) Qc/t = 120 MW
H) Qc/t = 166 MW`, ["B","F"]],
  ["num", "single", `An ocean thermal energy conversion plant uses warm surface water at 26 °C as the hot reservoir and cold deep water at 5.0 °C as the cold reservoir. What is the largest efficiency any heat engine between these reservoirs can have?
A) e = 0.70 %
B) e = 3.5 %
C) e = 7.0 %
D) e = 14 %
E) e = 81 %
F) e = 93 %
G) Don't know`, ["C"]],
  ["num", "single", `A block of 1.00 kg of ice at 0 °C lies in a large room at 20.0 °C and melts completely. The room is so large that its temperature stays constant. The latent heat of fusion of ice is 334 kJ/kg. What is the entropy change of the ice, the room and the surroundings together?
A) ΔS = −1.14 kJ/K
B) ΔS = −83.4 J/K
C) ΔS = 0
D) ΔS = 83.4 J/K
E) ΔS = 1.14 kJ/K
F) ΔS = 1.22 kJ/K
G) ΔS = 2.36 kJ/K`, ["D"]],
  ["num", "multiple", `In a thermally insulated container, 0.40 mol of an ideal gas fills the volume V0. A valve is opened and the gas expands freely into a vacuum, so that it finally fills the volume 3V0. The temperature of the gas does not change. What are the entropy change of the gas and the entropy change of the surroundings?
A) ΔS(gas) = −3.65 J/K
B) ΔS(gas) = 0
C) ΔS(gas) = 1.59 J/K
D) ΔS(gas) = 3.65 J/K
E) ΔS(gas) = 10.0 J/K
F) ΔS(surroundings) = −3.65 J/K
G) ΔS(surroundings) = 0
H) ΔS(surroundings) = +3.65 J/K
I) Don't know`, ["D","G"]],
  ["num", "single", `A wine cooler removes heat from its interior at 8.0 °C at the rate 150 W. The room is at 25 °C. What is the smallest electric power it can use?
A) P = 4.53 W
B) P = 9.07 W
C) P = 18.1 W
D) P = 141 W
E) P = 150 W
F) P = 319 W
G) Don't know`, ["B"]],
  ["stat", "multiple", `An inventor claims a refrigerator that in each cycle removes 600 J of heat from a cold space at 260 K and gives off 700 J of heat to a kitchen at 300 K. Which of the following statements are correct?
A) The refrigerator uses 100 J of work in each cycle.
B) The coefficient of performance of the refrigerator is 6.0.
C) The device violates the first law of thermodynamics.
D) The device violates the second law of thermodynamics.
E) The largest possible coefficient of performance between these temperatures is 6.5.
F) The largest possible coefficient of performance between these temperatures is 7.5.
G) If the same 100 J of work removed 700 J from the cold space, the second law would be violated.
H) Don't know`, ["A","B","E","G"]],
  ["num", "multiple", `A car engine has the efficiency 25 % and delivers the mechanical power 60 kW. Burning gasoline releases 44 MJ per kg. What is the rate at which heat is given off to the surroundings, and how much gasoline does the engine use per hour?
A) Qc/t = 60 kW
B) Qc/t = 180 kW
C) Qc/t = 240 kW
D) Qc/t = 300 kW
E) m = 4.9 kg/h
F) m = 14.7 kg/h
G) m = 19.6 kg/h`, ["B","G"]],
  ["num", "single", `2.0 kg of water at 80 °C is poured into 2.0 kg of water at 20 °C in a thermally insulated container. The specific heat capacity of water is 4186 J/(kg K). What is the entropy change of the water in the container from the start to the final equilibrium state?
A) ΔS = −743 J/K
B) ΔS = −72.5 J/K
C) ΔS = 0
D) ΔS = 36.2 J/K
E) ΔS = 72.5 J/K
F) ΔS = 816 J/K
G) ΔS = 3.74 kJ/K`, ["E"]],
  ["stat", "multiple", `A Carnot engine works between a hot reservoir at the temperature Th and a cold reservoir at the temperature Tc. In each cycle it takes the heat Qh from the hot reservoir and gives off the heat Qc to the cold one. Which of the following statements are correct?
A) The entropy of the working gas is the same at the end of a cycle as at the start.
B) The entropy of the hot reservoir decreases by Qh/Th in each cycle.
C) The entropy of the cold reservoir increases by Qc/Tc in each cycle, and this equals the entropy decrease of the hot reservoir.
D) The total entropy of the engine and the two reservoirs increases in each cycle.
E) The entropy of the working gas changes during the two adiabatic steps.
F) Lowering Tc by 10 K increases the efficiency more than raising Th by 10 K.
G) The efficiency does not depend on which gas is used as the working substance.
H) The efficiency is 1 − Th/Tc.
I) Don't know`, ["A","B","C","F","G"]],
  ["stat", "multiple", `Which of the following processes of an ideal gas leave the entropy of the gas unchanged?
A) A reversible adiabatic expansion.
B) A reversible isothermal expansion.
C) A free expansion into a vacuum.
D) A complete cycle that brings the gas back to its initial state.
E) Heating at constant volume.
F) A reversible isothermal compression.
G) A slow adiabatic compression by a frictionless piston.
H) Any adiabatic process.
I) Don't know`, ["A","D","G"]],
  ["sym", "single", `A Carnot refrigerator works between a cold space at the temperature Tc and a room at the temperature Th. It uses the electric power P. At what rate does it remove heat from the cold space?
A) Qc/t = P(Th − Tc)/Tc
B) Qc/t = P Tc/Th
C) Qc/t = P Tc/(Th − Tc)
D) Qc/t = P Th/(Th − Tc)
E) Qc/t = P(Th − Tc)/Th
F) Qc/t = P Th/Tc
G) Qc/t = P(1 − Tc/Th)`, ["C"]],
  ["num", "multiple", `A heat engine works between reservoirs at 900 K and 300 K. In each cycle it takes 5.0 kJ of heat from the hot reservoir and delivers 1.5 kJ of work. What fraction of the Carnot efficiency does the engine reach, and how much entropy is generated in the reservoirs per cycle?
A) 30 %
B) 45 %
C) 67 %
D) 150 %
E) ΔS = 0
F) ΔS = 5.56 J/K
G) ΔS = 6.11 J/K
H) ΔS = 11.7 J/K
I) Don't know`, ["B","G"]],
  ["num", "single", `An air conditioner removes heat from a room at 22 °C at the rate 6.0 kW and gives it off to the outside air at 35 °C. Its coefficient of performance is 60 % of that of an ideal refrigerator working between the same temperatures. What electric power does it use?
A) P = 159 W
B) P = 264 W
C) P = 440 W
D) P = 734 W
E) P = 5.91 kW
F) Don't know`, ["C"]],
  ["sym", "single", `n moles of a monatomic ideal gas go through the cycle 1→2→3→4→1. In 1→2 the pressure rises from p0 to 2p0 at the constant volume V0. In 2→3 the gas expands at constant pressure to the volume 2V0. In 3→4 the pressure falls to p0 at constant volume, and in 4→1 the gas is compressed at constant pressure to V0. What is the efficiency of the cycle used as a heat engine?
A) e = 2/13
B) e = 1/5
C) e = 2/9
D) e = 1/3
E) e = 1/2
F) e = 3/4
G) Don't know`, ["A"]],
  ["num", "single", `A heat pump water heater warms 150 kg of water from 15 °C to 55 °C and uses 2.00 kWh of electric energy. The specific heat capacity of water is 4186 J/(kg K). What is the coefficient of performance of the heat pump in this operation?
A) COP = 0.287
B) COP = 1.74
C) COP = 2.49
D) COP = 3.49
E) COP = 4.49
F) COP = 6.98
G) COP = 12.6
H) Don't know`, ["D"]],
];
const U80 = [
  ["num", "multiple", `A point charge of +2.0 nC is fixed at the origin of an xy-plane and a point charge of −6.0 nC is fixed at the point (0, 0.40 m). Point P is at (0.30 m, 0). Use k = 8.99×10⁹ N·m²/C².
What are the magnitude and the direction of the electric field at P?
A) E = 173 N/C
B) E = 186 N/C
C) E = 216 N/C
D) E = 372 N/C
E) E = 416 N/C
F) θ = 67.8° below the +x axis
G) θ = 22.2° below the +x axis
H) θ = 22.2° above the +x axis
I) θ = 67.8° above the +x axis
J) Don't know`, ["B","I"]],
  ["num", "multiple", `Six point charges are fixed at the corners of a regular hexagon of side 0.10 m. Five of them are +3.0 nC and one is −3.0 nC. O is the centre of the hexagon. Use k = 8.99×10⁹ N·m²/C².
What are the electric potential (zero at infinity) and the electric field at O?
A) V = 0
B) V = 539 V
C) V = 1.08×10³ V
D) V = 1.35×10³ V
E) V = 1.62×10³ V
F) E = 0
G) E = 2.70×10³ N/C, toward the −3.0 nC charge
H) E = 5.39×10³ N/C, toward the −3.0 nC charge
I) E = 5.39×10³ N/C, away from the −3.0 nC charge
J) E = 1.08×10⁴ N/C, toward the −3.0 nC charge`, ["C","H"]],
  ["num", "single", `A rectangle has corners A (0, 0), B (0.30 m, 0), C (0.30 m, 0.40 m) and D (0, 0.40 m). A point charge of +5.0 nC is fixed at A and a point charge of −5.0 nC is fixed at C. Use k = 8.99×10⁹ N·m²/C².
How much work does the electric force do on a point charge of +2.0 nC that is moved slowly from B to D?
A) W = −300 nJ
B) W = −150 nJ
C) W = −75 nJ
D) W = 0
E) W = 75 nJ
F) W = 150 nJ
G) W = 300 nJ
H) Don't know`, ["F"]],
  ["num", "single", `Two point charges lie on the x-axis: +2.0 μC at x = 0 and an unknown charge Q at x = 0.30 m. A small test charge q placed at x = 0.10 m feels zero net force.
What is Q?
A) Q = −8.0 μC
B) Q = 0.50 μC
C) Q = 1.0 μC
D) Q = 2.0 μC
E) Q = 4.0 μC
F) Q = 6.0 μC
G) Q = 8.0 μC
H) Q = 18.0 μC
I) Don't know`, ["G"]],
  ["num", "single", `A proton is released from rest very close to a large flat sheet carrying a uniform positive surface charge density σ = +2.0 μC/m². The proton moves 2.0 cm away from the sheet. Use ε₀ = 8.85×10⁻¹² C²/(N·m²), e = 1.602×10⁻¹⁹ C and a proton mass of 1.673×10⁻²⁷ kg.
What is the speed of the proton after it has moved 2.0 cm?
A) v = 4.65×10⁵ m/s
B) v = 6.58×10⁵ m/s
C) v = 9.30×10⁵ m/s
D) v = 1.32×10⁶ m/s
E) v = 2.82×10⁷ m/s`, ["B"]],
  ["num", "single", `A small ball of mass 0.20 g carries a charge of +5.0 nC and hangs at rest on a light thread in front of a large vertical flat sheet carrying a uniform surface charge density σ = +3.0 μC/m². The ball is far from the edges of the sheet. Use ε₀ = 8.85×10⁻¹² C²/(N·m²) and g = 9.82 m/s².
What is the tension in the thread?
A) T = 0.847 mN
B) T = 1.12 mN
C) T = 1.96 mN
D) T = 2.14 mN
E) T = 2.59 mN
F) T = 2.81 mN
G) Don't know`, ["D"]],
  ["num", "multiple", `A point charge of +1.5 nC is fixed at (0, 0.020 m) and a point charge of −1.5 nC is fixed at (0, −0.020 m). Point P is at (0.30 m, 0). Use k = 8.99×10⁹ N·m²/C².
What are the magnitude and the direction of the electric field at P?
A) E = 0
B) E = 9.92 N/C
C) E = 19.8 N/C
D) E = 39.7 N/C
E) E = 149 N/C
F) E = 298 N/C
G) in the +y direction
H) in the −y direction
I) in the +x direction
J) in the −x direction`, ["C","H"]],
  ["num", "multiple", `A square has corners at (0, 0), (0.40 m, 0), (0.40 m, 0.40 m) and (0, 0.40 m). A point charge of +6.0 nC is fixed at (0, 0.40 m) and a point charge of −6.0 nC is fixed at (0.40 m, 0.40 m). Point P is at (0.20 m, 0). Use k = 8.99×10⁹ N·m²/C².
What are the magnitude and the direction of the electric field at P?
A) E = 0
B) E = 121 N/C
C) E = 241 N/C
D) E = 270 N/C
E) E = 482 N/C
F) E = 539 N/C
G) in the +x direction
H) in the −x direction
I) in the +y direction
J) in the −y direction
K) Don't know`, ["C","G"]],
  ["num", "single", `A point charge of −4.0 nC is fixed at the origin and a point charge of +9.0 nC is fixed at (0.60 m, 0). Point P is at (0.30 m, 0.40 m). Use k = 8.99×10⁹ N·m²/C².
What is the electric potential at P (zero at infinity)?
A) V = −89.9 V
B) V = 0 V
C) V = 89.9 V
D) V = 112 V
E) V = 150 V
F) V = 180 V
G) V = 234 V`, ["C"]],
  ["num", "single", `A point charge of +2.0 μC is fixed at the origin and a second point charge of +2.0 μC is fixed at (0.40 m, 0). A third point charge of −1.0 μC is placed at (0, 0.30 m). Use k = 8.99×10⁹ N·m²/C².
What is the magnitude of the net electric force on the −1.0 μC charge?
A) F = 5.75×10⁻² N
B) F = 7.19×10⁻² N
C) F = 0.128 N
D) F = 0.200 N
E) F = 0.212 N
F) F = 0.250 N
G) F = 0.272 N
H) Don't know`, ["F"]],
  ["num", "single", `A large flat sheet in the plane x = 0 carries a uniform surface charge density σ = +4.0 μC/m². A point charge of +8.0 μC is fixed on the x-axis at x = 0.60 m. Use k = 8.99×10⁹ N·m²/C² and ε₀ = 8.85×10⁻¹² C²/(N·m²).
What is the x-component of the electric field at x = 0.30 m?
A) Ex = −1.02×10⁶ N/C
B) Ex = −7.99×10⁵ N/C
C) Ex = −5.73×10⁵ N/C
D) Ex = −3.47×10⁵ N/C
E) Ex = 3.47×10⁵ N/C
F) Ex = 7.99×10⁵ N/C
G) Ex = 1.02×10⁶ N/C`, ["C"]],
  ["num", "single", `Two identical conducting spheres carry charges of +6.0 μC and −2.0 μC. They are brought into contact and then placed with their centres 0.30 m apart. Treat the spheres as point charges. Use k = 8.99×10⁹ N·m²/C².
What is the force between the spheres?
A) F = 0
B) F = 0.400 N, attractive
C) F = 0.400 N, repulsive
D) F = 0.800 N, repulsive
E) F = 1.20 N, attractive
F) F = 1.20 N, repulsive
G) F = 1.60 N, repulsive
H) Don't know`, ["C"]],
  ["num", "single", `A large flat sheet carries a uniform positive surface charge density σ = +1.5 μC/m². An electron is moved from a point 0.20 m from the sheet to a point 0.50 m from the sheet, farther away along the normal to the sheet. Use ε₀ = 8.85×10⁻¹² C²/(N·m²) and e = 1.602×10⁻¹⁹ C.
How much work does the electric force do on the electron?
A) W = −1.36×10⁻¹⁴ J
B) W = −8.15×10⁻¹⁵ J
C) W = −4.07×10⁻¹⁵ J
D) W = 4.07×10⁻¹⁵ J
E) W = 8.15×10⁻¹⁵ J
F) W = 1.36×10⁻¹⁴ J`, ["C"]],
  ["num", "single", `Three point charges are fixed at the corners of an equilateral triangle of side 0.30 m: +2.0 nC at A, −5.0 nC at B and +4.0 nC at C. G is the centroid (the centre) of the triangle. Use k = 8.99×10⁹ N·m²/C².
What is the electric potential at G (zero at infinity)?
A) V = −51.9 V
B) V = 0 V
C) V = 30.0 V
D) V = 51.9 V
E) V = 156 V
F) V = 363 V
G) V = 571 V
H) Don't know`, ["D"]],
  ["num", "single", `Two identical small spheres, each of mass 2.0 g and carrying the same charge q, hang from the same point on two light threads, each 0.50 m long. In equilibrium the spheres are 0.60 m apart. Use k = 8.99×10⁹ N·m²/C² and g = 9.82 m/s².
What is q?
A) q = 384 nC
B) q = 640 nC
C) q = 687 nC
D) q = 768 nC
E) q = 1.09×10³ nC`, ["D"]],
  ["sym", "single", `Three point charges lie on the x-axis: +q at x = 0, −2q at x = d and +q at x = 2d. U is the electric potential energy of this system of charges (zero when the charges are infinitely far apart).
What is U?
A) U = −9kq²/(2d)
B) U = −4kq²/d
C) U = −7kq²/(2d)
D) U = −7kq²/(4d)
E) U = 0
F) U = 7kq²/(2d)
G) U = 4kq²/d
H) Don't know`, ["C"]],
  ["sym", "multiple", `A point charge +q is fixed at the origin, a point charge −q at (d, 0) and a point charge +q at (0, d).
What are the magnitude and the direction of the net electric force on the charge at the origin?
A) F = 0
B) F = √2 kq²/(2d²)
C) F = kq²/d²
D) F = √2 kq²/d²
E) F = 2kq²/d²
F) F = 2√2 kq²/d²
G) in the direction of (+1, +1)
H) in the direction of (+1, −1)
I) in the direction of (−1, +1)
J) in the direction of (−1, −1)`, ["D","H"]],
  ["sym", "single", `A large flat sheet carries a uniform positive surface charge density σ. Point P1 is a distance d from the sheet and point P2 is a distance 3d from the sheet, on the same side. V(P) is the electric potential at P.
What is V(P1) − V(P2)?
A) V(P1) − V(P2) = σd/(6ε₀)
B) V(P1) − V(P2) = σd/(4ε₀)
C) V(P1) − V(P2) = σd/(2ε₀)
D) V(P1) − V(P2) = σd/ε₀
E) V(P1) − V(P2) = 3σd/(2ε₀)
F) V(P1) − V(P2) = 2σd/ε₀
G) V(P1) − V(P2) = 3σd/ε₀
H) Don't know`, ["D"]],
  ["sym", "single", `A fixed point charge +Q sits at the origin. A particle of mass m and charge +q is released from rest at a distance d from the origin and moves directly away from it. Ignore gravity.
What is the speed of the particle when it is at a distance 2d from the origin?
A) v = √(kQq/(2md))
B) v = √(kQq/(md))
C) v = √(3kQq/(2md))
D) v = √(2kQq/(md))
E) v = kQq/(md)
F) v = 2√(kQq/(md))`, ["B"]],
  ["sym", "single", `A point charge −q is fixed at the origin and a point charge +2q is fixed at (3d, 0). Point P is at (0, 4d).
What is the electric potential at P (zero at infinity)?
A) V = −13kq/(20d)
B) V = −3kq/(20d)
C) V = 0
D) V = 3kq/(20d)
E) V = kq/(4d)
F) V = 2kq/(5d)
G) V = 13kq/(20d)
H) Don't know`, ["D"]],
  ["stat", "multiple", `A rectangle ABCD has AB = 0.60 m and BC = 0.80 m. A is the top-left corner, B the top-right corner, C the bottom-right corner and D the bottom-left corner. A point charge of +5.0 nC is fixed at each of A and B, and a point charge of −5.0 nC is fixed at each of C and D. M is the midpoint of AB, N is the midpoint of CD and O is the centre of the rectangle.
Which statements are correct?
A) The electric potential at O is zero.
B) The electric potential at M is higher than at O.
C) The electric potential at N is higher than at O.
D) The electric field at O is zero.
E) The electric field at O points from side AB towards side CD.
F) The electric potential at M is equal to the electric potential at N.
G) The electric force does positive work on a positive test charge that moves from M to N.
H) A positive test charge released at O accelerates towards side AB.
I) Don't know`, ["A","B","E","G"]],
  ["stat", "multiple", `A point charge −2q is fixed at x = 0 and a point charge +q is fixed at x = d on the x-axis. Only points on the x-axis are considered.
Which statements are correct?
A) The electric field is zero at a point between the two charges.
B) The electric field is zero at a point to the right of the +q charge.
C) The electric field is zero at a point to the left of the −2q charge.
D) The electric potential is zero at exactly one point.
E) The electric potential is zero at x = 2d/3.
F) The electric potential is zero at x = 2d.
G) The electric potential is negative at every point to the left of the −2q charge.
H) The electric potential energy of the two charges is positive.`, ["B","E","F","G"]],
  ["stat", "multiple", `Two identical particles, each with mass m and charge +q, are held at rest at a distance d apart in empty space and are then released.
Which statements are correct?
A) The total momentum of the two particles is zero at all times.
B) The two particles always have equal speeds.
C) The acceleration of each particle is constant.
D) The sum of the kinetic energy and the electric potential energy of the system is constant.
E) The kinetic energy of each particle increases without limit.
F) The speed of each particle approaches a constant value when they are far apart.
G) The electric force on one particle is greater than the force on the other.
H) The electric potential energy of the system increases as the particles move apart.
I) Don't know`, ["A","B","D","F"]],
  ["stat", "multiple", `A fixed point charge +Q is at the origin. Point A is a distance R from the origin on the positive x-axis, point B is a distance 2R from the origin on the positive x-axis and point C is a distance R from the origin on the positive y-axis. A positive test charge q₀ is moved between these points.
Which statements are correct?
A) The magnitude of the electric field at A is four times that at B.
B) The electric potential at A is equal to the electric potential at C.
C) The electric potential at A is four times that at B.
D) The electric field at A is equal to the electric field at C.
E) The electric force does zero work on q₀ when it is moved from A to C.
F) The electric force does positive work on q₀ when it is moved from A to B.
G) The electric force does positive work on q₀ when it is moved from B to A.
H) The electric force on q₀ at B is directed towards the origin.`, ["A","B","E","F"]],
];
const V81 = [
  ["num", "single", `Two small spheres are held fixed in vacuum: sphere 1 carries +2.0 nC and sits at the origin, sphere 2 carries −2.0 nC and sits at (4.0 cm, 0). Use k = 8.99·10⁹ N·m²/C². What are the size and direction of the electric field at the point P = (2.0 cm, 0)?
A) E = 0
B) E = 2.2·10⁴ N/C, to the right
C) E = 4.5·10⁴ N/C, to the right
D) E = 9.0·10⁴ N/C, to the left
E) E = 9.0·10⁴ N/C, to the right
F) E = 1.8·10⁵ N/C, to the right
G) Don't know`, ["E"]],
  ["num", "single", `Four point charges sit at the corners of a square of side a (see the figure). Which statement gives the electric field at the centre of the square?
Figure: Square with corners (0,0), (a,0), (0,a), (a,a); charge +q at (0,0) and (a,0), charge −q at (0,a) and (a,a). The point is the centre (a/2, a/2). y points up.
A) E = 0
B) E = 2.8 kq/a², straight up
C) E = 4.0 kq/a², straight up
D) E = 5.7 kq/a², straight up
E) E = 5.7 kq/a², straight down
F) E = 5.7 kq/a², to the right
G) E = 8.0 kq/a², straight up`, ["D"]],
  ["num", "single", `Two particles with charge +4.0 nC are held fixed (see the figure). Use k = 8.99·10⁹ N·m²/C². What is the electric field at the point P?
Figure: +4.0 nC at (−3.0 cm, 0) and at (3.0 cm, 0); P at (0, 4.0 cm); y points up.
A) E = 0
B) E = 1.4·10⁴ N/C, straight up
C) E = 1.7·10⁴ N/C, straight up
D) E = 2.3·10⁴ N/C, straight up
E) E = 2.3·10⁴ N/C, straight down
F) E = 2.9·10⁴ N/C, straight up
G) Don't know`, ["D"]],
  ["num", "single", `Three point charges are placed as in the figure. What is the electric field at the point P?
Figure: +q at (0, 0), +q at (2a, 0) and −2q at (a, 0); P at (a, a); y points up.
A) E = 0
B) E = 0.71 kq/a², straight up
C) E = 1.3 kq/a², straight down
D) E = 1.3 kq/a², straight up
E) E = 2.0 kq/a², straight down
F) E = 2.7 kq/a², straight down`, ["C"]],
  ["num", "single", `A charge +Q is fixed at (0, 0) and a charge −Q at (6.0 cm, 0). Four points are marked: A = (3.0 cm, 0), B = (0, 3.0 cm), C = (6.0 cm, 3.0 cm) and D = (0, −3.0 cm). The potential is zero at infinity. How do the potentials compare?
A) VA > VB = VD > VC
B) VB = VD > VA > VC
C) VB = VD > VC > VA
D) VC > VA > VB = VD
E) VA = VB = VD > VC
F) VB = VD > VA = VC
G) VA = VC > VB = VD
H) Don't know`, ["B"]],
  ["num", "single", `Two charges +Q are fixed on the x-axis (see the figure). The potential is zero at infinity. Which ordering of the potentials at S, P, R and T is correct?
Figure: +Q at (0, 0) and +Q at (4a, 0); S = (a, 0), P = (2a, 0), R = (2a, 2a), T = (2a, −2a).
A) VS > VP > VR > VT
B) VP > VS > VR = VT
C) VS > VP = VR = VT
D) VS > VP > VR = VT
E) VR = VT > VP > VS
F) VS > VR = VT > VP
G) VP = VS > VR = VT`, ["D"]],
  ["num", "single", `A charge +3q is fixed at the origin and a charge −q at (4d, 0). The points A = (2d, 0), B = (d, 0), C = (3d, 0) and D = (0, 3d) are marked (see the figure). Which ordering of the potentials is correct (V = 0 at infinity)?
Figure: +3q at (0, 0), −q at (4d, 0); A = (2d, 0), B = (d, 0), C = (3d, 0), D = (0, 3d).
A) VA > VB > VC > VD
B) VB > VA > VC > VD
C) VB > VA > VD > VC
D) VB > VD > VA > VC
E) VA > VB > VD > VC
F) VC > VD > VA > VB
G) VB > VA = VD > VC
H) Don't know`, ["C"]],
  ["num", "single", `A small bead with charge q0 is held at rest between two fixed spheres on a line (see the figure). The net electric force on the bead must be zero. Which charge must sphere 2 carry?
Figure: Sphere 1 (+2.0 nC) at x = 0, the bead at x = 3.0 cm, sphere 2 at x = 9.0 cm.
A) q2 = −8.0 nC
B) q2 = +0.50 nC
C) q2 = +4.0 nC
D) q2 = +8.0 nC
E) q2 = +16 nC
F) q2 = +18 nC
G) Don't know`, ["D"]],
  ["num", "single", `Charge 1 = +18 nC is fixed at x = 0 and charge 2 is fixed at x = 2.0 cm. A proton at x = 6.0 cm feels no net force. What is charge 2?
A) q2 = −41 nC
B) q2 = −18 nC
C) q2 = −12 nC
D) q2 = −8.0 nC
E) q2 = −2.0 nC
F) q2 = +8.0 nC`, ["D"]],
  ["num", "single", `Two spheres are fixed on a line: sphere 1 (+8.0 nC) at x = 0 and sphere 2 (+2.0 nC) at x = 15 cm. At what position x between them is the net force on a small charged bead zero (see the figure)?
Figure: Sphere 1 (+8.0 nC) at x = 0 and sphere 2 (+2.0 nC) at x = 15 cm; the bead can be placed anywhere between them.
A) x = 3.0 cm
B) x = 5.0 cm
C) x = 7.5 cm
D) x = 10 cm
E) x = 12 cm
F) Don't know`, ["D"]],
  ["num", "single", `Three point charges lie on a line (see the figure): +Q at x = 0, a charge q at x = d and +4Q at x = 3d. All three are in equilibrium. Which of the following statements are correct?
1. q = −4Q/9.
2. The field due to Q and 4Q alone is zero at the position of q.
3. Q and q have the same sign.
4. The total electric potential energy of the three charges is zero.
5. The potential due to Q and 4Q alone is zero at some point between them.
Figure: +Q at x = 0, q at x = d, +4Q at x = 3d.
A) 1 and 2
B) 1, 2 and 4
C) 1, 2 and 3
D) 2 and 5
E) 3 and 5
F) 1, 4 and 5
G) 1, 2, 4 and 5
H) Don't know`, ["B"]],
  ["num", "single", `Three point charges lie on a line: +Q at x = −d, a charge q at x = 0 and +Q at x = +d. The system is in equilibrium. Which statements are correct?
1. Q/q = −4.
2. q must have the same sign as Q.
3. The net force on q is zero whatever the value of q.
4. The total electric potential energy of the three charges is negative.
5. The potential is zero at some point on the line through q that is perpendicular to the row of charges.
A) 1 and 3
B) 1, 3 and 5
C) 1, 2 and 3
D) 1, 3 and 4
E) 3 and 5
F) 2 and 4
G) 1, 3, 4 and 5`, ["B"]],
  ["num", "single", `Three particles are held at the corners of a square of side 5.0 cm (see the figure): +3.0 nC at A, +3.0 nC at B and −3.0 nC at C. Use k = 8.99·10⁹ N·m²/C². What is the size of the electric force on the particle at A?
Figure: A = (0, 0), B = (5.0 cm, 0), C = (5.0 cm, 5.0 cm); the fourth corner (0, 5.0 cm) is empty.
A) F = 1.6·10⁻⁵ N
B) F = 2.4·10⁻⁵ N
C) F = 3.2·10⁻⁵ N
D) F = 3.6·10⁻⁵ N
E) F = 4.9·10⁻⁵ N`, ["B"]],
  ["num", "single", `Three charges are placed at corners of a square of side a (see the figure). What is the electric force on a test charge +q at the corner C? Give size and direction.
Figure: A = (0, 0) holds +q, B = (a, 0) holds −q, D = (0, a) holds +q, the test charge +q sits at C = (a, a); x to the right, y up.
A) F = 1.41 kq²/a², 45° below the +x direction
B) F = 1.50 kq²/a², 25.5° below the +x direction
C) F = 1.50 kq²/a², 25.5° above the +x direction
D) F = 1.50 kq²/a², 64.5° below the +x direction
E) F = 1.73 kq²/a², 9.7° below the +x direction
F) F = 2.50 kq²/a², 25.5° below the +x direction
G) Don't know`, ["B"]],
  ["num", "single", `Charge 1 (+2.0 μC) is at (0, 0), charge 2 (−2.0 μC) is at (4.0 cm, 0) and charge 3 (+1.0 μC) is at (2.0 cm, 2.0 cm) (see the figure). In which direction does the net electric force on charge 3 point?
Figure: Charge 1 at (0, 0), charge 2 at (4.0 cm, 0), charge 3 at (2.0 cm, 2.0 cm); x to the right, y up.
A) to the left
B) to the right
C) straight up
D) straight down
E) 45° above the +x axis, away from charge 1
F) the net force is zero
G) Don't know`, ["B"]],
  ["num", "single", `A charge +6.0 nC is fixed at x = 0 and a charge −6.0 nC at x = 30 cm. A test charge +1.0 nC is moved along the line from P (x = 10 cm) to R (x = 20 cm). Use k = 8.99·10⁹ N·m²/C². What work does the electric field do on the test charge?
A) W = −5.4·10⁻⁷ J
B) W = −2.7·10⁻⁷ J
C) W = 0
D) W = 2.7·10⁻⁷ J
E) W = 5.4·10⁻⁷ J
F) W = 1.1·10⁻⁶ J`, ["E"]],
  ["num", "single", `Two fixed spheres with charge +3.0 nC each are 6.0 cm apart. A proton is brought from far away to the midpoint between them. Use k = 8.99·10⁹ N·m²/C² and e = 1.602·10⁻¹⁹ C. How much work does an external agent do on the proton?
A) W = −2.9·10⁻¹⁶ J
B) W = 0
C) W = 1.4·10⁻¹⁶ J
D) W = 2.9·10⁻¹⁶ J
E) W = 5.8·10⁻¹⁶ J
F) Don't know`, ["D"]],
  ["num", "single", `A very large horizontal plate carries a uniform surface charge density σ = +3.0 μC/m² (use ε₀ = 8.85·10⁻¹² C²/(N·m²) and g = 9.82 m/s²). A small droplet of mass 0.20 g hangs motionless in the air above the plate. What is the charge of the droplet?
A) q = −11.6 nC
B) q = +2.9 nC
C) q = +5.8 nC
D) q = +11.6 nC
E) q = +23.2 nC
F) Don't know`, ["D"]],
  ["num", "single", `A droplet of mass 0.50 g and charge +4.0 nC is released from rest above a very large horizontal plate with uniform surface charge density σ = +2.0 μC/m². Use ε₀ = 8.85·10⁻¹² C²/(N·m²) and g = 9.82 m/s². What is its acceleration just after release?
A) a = 0 (it hangs)
B) a = 0.90 m/s², downward
C) a = 8.01 m/s², downward
D) a = 8.92 m/s², downward
E) a = 8.92 m/s², upward
F) a = 9.82 m/s², downward
G) a = 10.7 m/s², downward
H) Don't know`, ["D"]],
  ["num", "single", `A small body of mass 0.10 g and charge +5.0 nC lies on a very large horizontal plate with uniform surface charge density σ = +8.0 μC/m² (use ε₀ = 8.85·10⁻¹² C²/(N·m²) and g = 9.82 m/s²). It is released and moves up. How long does it take to reach a height of 0.50 m above the plate?
A) t = 0.17 s
B) t = 0.21 s
C) t = 0.28 s
D) t = 0.56 s
E) It does not rise: it stays on the plate`, ["C"]],
];

const W82 = [
  ["num", "single", `Two small spheres carry the same charge +3.0 nC. It is asked the size of the electric field in the point P (see the figure). Use k = 8.99·10⁹ N·m²/C².
Figure: sphere 1 at (0, 0) and sphere 2 at (10 cm, 0), both +3.0 nC; point P at (5.0 cm, 5.0 cm).
A) E = 0
B) E = 3.8 kN/C
C) E = 5.4 kN/C
D) E = 7.6 kN/C
E) E = 10.8 kN/C
F) E = 15.3 kN/C
G) Don't know`, ["D"]],
  ["num", "single", `Charges +Q and −Q are fixed (see the figure). Which statement gives the correct order of the electric potentials in the points A, B, C and D? (V = 0 at infinity.)
Figure: +Q at (−a, 0), −Q at (a, 0); A at the origin, B at (0, a), C at (2a, 0), D at (−2a, 0).
A) VD > VA = VB > VC
B) VC > VA = VB > VD
C) VD > VB > VA > VC
D) VD = VC > VA = VB
E) VD > VA > VB > VC
F) VA = VB = VC = VD
G) Don't know`, ["A"]],
  ["num", "single", `A small bead with charge q0 > 0 can move freely along a line. Sphere 1 has charge +2.0 µC. How must be the charge of sphere 2 so that the bead stay at rest at its place (see the figure)?
Figure: the bead is at x = 0, sphere 1 at x = 3.0 cm and sphere 2 at x = 9.0 cm.
A) Q2 = −54 µC
B) Q2 = −18 µC
C) Q2 = −6.0 µC
D) Q2 = −0.22 µC
E) Q2 = +6.0 µC
F) Q2 = +18 µC
G) Don't know`, ["B"]],
  ["num", "multiple", `Three point charges lie on a straight line and each of them is in equilibrium (see the figure). Which of the statements are correct?
Figure: charge 1 (Q) at x = 0, charge 2 (q) at x = d, charge 3 (4Q) at x = 3d, with Q > 0.
A) q = −4Q/9
B) q = +4Q/9
C) The electric field is zero at the place of charge 2.
D) The potential is zero in some point to the left of charge 1.
E) The potential is zero in some point between charge 1 and charge 2.
F) If q is removed, charge 1 stays in equilibrium.
G) Don't know`, ["A","C","E"]],
  ["num", "single", `Three equal charges q = +2.0 µC are fixed in the corners of an equilateral triangle with side 0.30 m (see the figure). What is the force on charge 3? Use k = 8.99·10⁹ N·m²/C².
Figure: charge 1 at (−0.15 m, 0), charge 2 at (0.15 m, 0), charge 3 at (0, 0.26 m).
A) F = 0.40 N, straight up
B) F = 0.69 N, straight down
C) F = 0.69 N, straight up
D) F = 0.69 N, to the left
E) F = 0.80 N, straight up
F) F = 1.4 N, straight up
G) Don't know`, ["C"]],
  ["num", "single", `A test charge +2.0 nC is moved from the start point S to the end point T (see the figure). How much work does the electric field do on the test charge? k = 8.99·10⁹ N·m²/C².
Figure: +5.0 nC at (0, 0) and −5.0 nC at (0.40 m, 0); S at (0.20 m, 0), T at (0.40 m, 0.30 m) (0.30 m above the −5.0 nC charge).
A) W = −1.2·10⁻⁷ J
B) W = 0
C) W = 6.0·10⁻⁸ J
D) W = 1.2·10⁻⁷ J
E) W = 1.8·10⁻⁷ J
F) W = 3.0·10⁻⁷ J
G) Don't know`, ["D"]],
  ["num", "single", `A droplet of mass 0.50 g and charge +100 nC is released from rest close above a large horizontal plate. The plate is uniformly charged with surface density σ = +6.0·10⁻⁷ C/m², and the droplet is so near that the plate looks infinite. Use ε₀ = 8.85·10⁻¹² C²/(N·m²) and g = 9.82 m/s². What is the acceleration of the droplet?
A) a = 3.0 m/s² downwards
B) a = 3.0 m/s² upwards
C) a = 3.7 m/s² upwards
D) a = 6.8 m/s² upwards
E) a = 6.8 m/s² downwards
F) a = 9.8 m/s² downwards`, ["A"]],
  ["num", "single", `Charges are put in three corners of a square with side a (see the figure). Find the electric field in the fourth corner P.
Figure: +q at (0, 0), −q at (a, 0), +q at (a, a); P at (0, a).
A) E = 0.35 kq/a², down and to the right
B) E = 0.65 kq/a², up and to the left
C) E = 0.91 kq/a², up and to the right
D) E = 0.91 kq/a², up and to the left
E) E = 1.41 kq/a², up and to the left
F) E = 1.77 kq/a², up and to the left
G) Don't know`, ["D"]],
  ["num", "single", `Three point charges are placed in the xy-plane: 2.0 nC at the origin, −3.0 nC at (6.0 cm, 0) and +4.0 nC at (0, 8.0 cm). How big is the electric potential in the point (6.0 cm, 8.0 cm)? The potential is zero far away. k = 8.99·10⁹ N·m²/C².
A) V = −0.34 kV
B) V = 0.18 kV
C) V = 0.44 kV
D) V = 0.60 kV
E) V = 0.78 kV
F) V = 1.12 kV`, ["C"]],
  ["num", "single", `A proton stays at rest while it is placed between two fixed spheres (see the figure). What is the charge of sphere 2?
Figure: the proton is at x = 0, sphere 1 (+3.0 nC) at x = −4.0 cm and sphere 2 at x = +6.0 cm.
A) Q2 = −6.8 nC
B) Q2 = 1.3 nC
C) Q2 = 3.0 nC
D) Q2 = 4.5 nC
E) Q2 = 6.8 nC
F) Q2 = 10 nC
G) Don't know`, ["E"]],
  ["num", "multiple", `Four point charges are fixed in the corners of a square with side a (see the figure). The potential is zero at infinity. Which statements are correct?
Figure: charge 1 (+q) at (0, 0), charge 2 (+q) at (a, 0), charge 3 (−q) at (a, a), charge 4 (−q) at (0, a).
A) V = 0 at the centre of the square.
B) E = 0 at the centre of the square.
C) E at the centre points in the positive y-direction.
D) The force on charge 1 points along the diagonal towards charge 3.
E) The force on charge 1 has a negative x-component.
F) The y-component of the force on charge 1 is larger than the size of its x-component.
G) Don't know`, ["A","C","E","F"]],
  ["num", "single", `Two point charges are fixed on the x-axis (see the figure). Which of the following gives the correct order of the potentials in the points P, Q, R and S? The potential is zero far away.
Figure: +3.0 nC at (0, 0) and −1.0 nC at (6.0 cm, 0); P at (2.0 cm, 0), Q at (−2.0 cm, 0), R at (0, 3.0 cm), S at (9.0 cm, 0).
A) VQ > VP > VR > VS
B) VP > VQ > VR > VS
C) VQ > VP > VS > VR
D) VQ > VR > VP > VS
E) VP = VQ > VR > VS
F) VS > VR > VP > VQ
G) Don't know`, ["A"]],
  ["num", "single", `Find the size of the force on the +2.0 nC charge in the corner A of the rectangle (see the figure). k = 8.99·10⁹ N·m²/C².
Figure: rectangle ABDC with A at (0, 0) carrying +2.0 nC, B at (4.0 cm, 0) carrying +3.0 nC, C at (0, 3.0 cm) carrying −4.0 nC and D at (4.0 cm, 3.0 cm) carrying +5.0 nC.
A) F = 5.8·10⁻⁵ N
B) F = 6.2·10⁻⁵ N
C) F = 8.5·10⁻⁵ N
D) F = 1.2·10⁻⁴ N
E) F = 1.7·10⁻⁴ N
F) Don't know`, ["C"]],
  ["num", "single", `A small sphere with charge +50 nC and mass 0.20 g hangs motionless in the air some centimetres over a big horizontal plate. The plate carry a uniform charge, so that its surface density is σ. Find σ. Use ε₀ = 8.85·10⁻¹² C²/(N·m²) and g = 9.82 m/s².
A) σ = 7.1·10⁻⁸ C/m²
B) σ = 3.5·10⁻⁷ C/m²
C) σ = 7.0·10⁻⁷ C/m²
D) σ = 1.4·10⁻⁶ C/m²
E) σ = 2.8·10⁻⁶ C/m²
F) Don't know`, ["C"]],
  ["num", "single", `Three ions are fixed as in the figure. How large and in which direction is the electric field at the origin O? k = 8.99·10⁹ N·m²/C².
Figure: ion 1 (+3.0 nC) at (3.0 cm, 0), ion 2 (−4.0 nC) at (0, 4.0 cm), ion 3 (+3.0 nC) at (−3.0 cm, 0); O at (0, 0).
A) E = 0
B) E = 1.1·10⁴ N/C, in +y direction
C) E = 2.25·10⁴ N/C, in +y direction
D) E = 3.0·10⁴ N/C, in −x direction
E) E = 4.5·10⁴ N/C, in +y direction
F) E = 8.2·10⁴ N/C, in +y direction
G) Don't know`, ["C"]],
  ["num", "multiple", `Charge 1 has +2Q and charge 2 has −Q; they lie on the x-axis at x = 0 and x = d. The potential is zero at infinity. Which statements are correct?
A) The potential is zero at x = 2d/3.
B) The potential is zero at x = d/2.
C) The potential is zero at x = 2d.
D) The potential is zero at some point with x < 0.
E) The electric field is zero at some point with x > d.
F) The electric field is zero at some point between the charges.
G) Don't know`, ["A","C","E"]],
  ["num", "multiple", `A little ball with positive charge q and mass m hangs still in the air over a very large horizontal plate which is uniformly charged (see the figure). Which of the statements are correct?
Figure: a horizontal plate at y = 0; the ball at rest at height y = h above the middle of the plate.
A) The plate has positive charge.
B) The electric force on the ball becomes smaller if the ball is placed higher (still close compared to the size of the plate).
C) If the surface charge density of the plate is doubled, the ball accelerates upwards with a = g.
D) If the charge of the ball is halved, it falls with the acceleration g/2.
E) The electric field above the plate is proportional to 1/h².
F) If the ball is lifted to height 2h and released from rest, it falls back to height h.
G) Don't know`, ["A","C","D"]],
  ["num", "single", `An electron is carried from the point M to the point N (see the figure). How much work is done on it by the electric field? k = 8.99·10⁹ N·m²/C², e = 1.602·10⁻¹⁹ C.
Figure: two fixed charges, each +6.0 nC, at (0, 0) and (20 cm, 0); M at (10 cm, 0), N at (10 cm, 10 cm).
A) W = −1.7·10⁻¹⁶ J
B) W = −1.2·10⁻¹⁶ J
C) W = −5.1·10⁻¹⁷ J
D) W = 0
E) W = 5.1·10⁻¹⁷ J
F) W = 1.2·10⁻¹⁶ J
G) Don't know`, ["C"]],
  ["num", "single", `Three small spheres sit on a line (see the figure). What is the net force on sphere 2? k = 8.99·10⁹ N·m²/C².
Figure: sphere 1 (+3.0 µC) at x = 0, sphere 2 (−2.0 µC) at x = 15 cm, sphere 3 (+4.0 µC) at x = 40 cm.
A) F = 1.15 N, towards sphere 3
B) F = 1.25 N, towards sphere 3
C) F = 1.25 N, towards sphere 1
D) F = 2.40 N, towards sphere 1
E) F = 3.55 N, towards sphere 1
F) Don't know`, ["C"]],
];

const X83 = [
  ["num", "single", `Two small charged spheres are fixed at two corners of a rectangle ABCD (see the figure). Determine the size of the electric field at corner C. Use k = 8.99·10⁹ N·m²/C².
Figure: the rectangle has A at (0, 0), B at (4.0 cm, 0), C at (4.0 cm, 3.0 cm) and D at (0, 3.0 cm); a sphere with charge +3.2 nC sits at B and a sphere with charge −1.8 nC sits at D.
A) E = 10 kV/m
B) E = 22 kV/m
C) E = 25 kV/m
D) E = 34 kV/m
E) E = 42 kV/m
F) E = 67 kV/m
G) Don't know`, ["D"]],
  ["num", "single", `Four point charges sit at the corners of a square (see the figure). In which direction does the electric field point at the centre of the square?
Figure: the upper left corner has charge +2q, the upper right corner +q, the lower right corner −q and the lower left corner −2q.
A) straight up
B) straight down
C) to the left
D) to the right
E) down and to the right
F) down and to the left
G) the field is zero there
H) Don't know`, ["B"]],
  ["num", "single", `Charge 1 (+4.0 nC) is placed at x = 0, charge 2 (−5.0 nC) at x = 6.0 cm and charge 3 (+2.0 nC) at x = 12.0 cm. What is the x component of the electric field at x = 9.0 cm? (k = 8.99·10⁹ N·m²/C²)
A) Ex = −74 kV/m
B) Ex = −65 kV/m
C) Ex = −26 kV/m
D) Ex = 34 kV/m
E) Ex = 65 kV/m
F) Ex = 74 kV/m`, ["B"]],
  ["num", "single", `A positive and a negative point charge of equal size are held fixed (see the figure). Rank the electric potentials at the points P, R and S, taking V = 0 infinitely far away.
Figure: +q at (0, 0), −q at (2a, 0); P at (a, a), R at (a/2, 0), S at (3a/2, 0).
A) VP > VR > VS
B) VR > VP > VS
C) VR = VS > VP
D) VS > VP > VR
E) VP > VR = VS
F) VR > VP = VS
G) VP = VR = VS`, ["B"]],
  ["num", "single", `Two identical ions, each with charge +q, are fixed at x = −a and x = +a on the x-axis. Compare the potential at the three points M = (0, 0), N = (0, a) and T = (2a, 0).
A) VM > VN > VT
B) VM > VT > VN
C) VN > VM > VT
D) VT > VM > VN
E) VM > VN = VT
F) VT > VN > VM
G) Don't know`, ["A"]],
  ["num", "single", `See the figure: two point charges and three points that all lie the same distance from the larger charge. Which ordering of the potentials is right?
Figure: charge +2q at the origin, charge −q at (3a, 0); point A at (a, 0), point B at (0, a), point C at (−a, 0).
A) VA = VB = VC
B) VA > VB > VC
C) VC > VB > VA
D) VB > VC > VA
E) VA > VC > VB
F) VC > VA = VB
G) VA = VC > VB`, ["C"]],
  ["num", "single", `A proton is placed on the x-axis at x = 8.0 cm and is found to stay at rest. One fixed charge, Q1 = +8.0 nC, is at x = 0, and a second fixed charge Q2 is at x = 12.0 cm. No other forces act. Find Q2.
A) Q2 = −32 nC
B) Q2 = −4.0 nC
C) Q2 = −2.0 nC
D) Q2 = +2.0 nC
E) Q2 = +4.0 nC
F) Q2 = +32 nC
G) Don't know`, ["D"]],
  ["num", "single", `A small charged bead can slide without friction along a straight insulating rod. It remains at rest in the position shown (see the figure). Sphere 1 carries +9.0 nC. What is the charge of sphere 2?
Figure: sphere 1 is at x = 0, sphere 2 at x = 5.0 cm and the bead at x = 15.0 cm.
A) q2 = −20 nC
B) q2 = −6.0 nC
C) q2 = −4.0 nC
D) q2 = −1.0 nC
E) q2 = +4.0 nC
F) q2 = +6.0 nC`, ["C"]],
  ["num", "single", `Two particles are fixed on a line: one with charge +16 nC at x = 0 and one with charge −4.0 nC at x = 3.0 cm. At which finite position on the line can an electron be left without experiencing any net electric force?
A) x = −3.0 cm
B) x = 1.0 cm
C) x = 2.0 cm
D) x = 2.4 cm
E) x = 4.0 cm
F) x = 6.0 cm
G) Don't know`, ["F"]],
  ["num", "multiple", `A charge +4Q is located at x = 0 and a charge +Q at x = 3d (Q > 0). A third charge q is placed at x = a on the line between them, such that all three charges are in electrostatic equilibrium. Which of the statements are correct?
A) q is negative
B) a = 2d
C) a = d
D) |q| = 4Q/9
E) |q| = Q/4
F) The force on the charge +4Q from q has the same size as the force on +4Q from +Q
G) If the sign of q were reversed, q would still be in equilibrium but the other two charges would not`, ["A","B","D","F","G"]],
  ["num", "multiple", `Three small spheres lie on the x-axis: two with the same positive charge Q at x = −d and x = +d, and one with charge q at x = 0. Every sphere is in equilibrium under the electric forces. Which statements are true? (V = 0 at infinity.)
A) q = −Q/4
B) q = −Q/2
C) The electric field from all three charges is zero nowhere on the x-axis
D) The potential is zero at exactly two points on the x-axis
E) The potential is zero at x = 0
F) The net force on each of the two outer spheres is zero
G) q = +Q/4`, ["A","C","D","F"]],
  ["num", "multiple", `Particle 1 has charge −Q and sits at the origin. Particle 3 has charge −4Q and sits at x = 3d. Particle 2, with charge q, sits at x = d, and none of the three particles feels a net electric force (Q > 0). Mark the correct statements.
A) q = +4Q/9
B) q = −4Q/9
C) q = +2Q/3
D) The force on particle 3 is zero only because particle 2 attracts it as strongly as particle 1 repels it
E) V = 0 (zero at infinity) at two points between particle 1 and particle 3
F) The electric field is zero midway between particle 1 and particle 3
G) V = 0 at x = −d`, ["A","D","E"]],
  ["num", "single", `Three point charges are placed at the corners of a right-angled triangle (see the figure). How large is the net electric force on the +2.0 μC charge? (k = 8.99·10⁹ N·m²/C²)
Figure: +2.0 μC at (0, 0), −3.0 μC at (0.30 m, 0), −4.0 μC at (0, 0.40 m).
A) F = 0.15 N
B) F = 0.25 N
C) F = 0.45 N
D) F = 0.60 N
E) F = 0.75 N
F) F = 1.05 N
G) Don't know`, ["E"]],
  ["num", "single", `Charges are placed on three corners of a square (see the figure). What is the direction of the electric force on the charge in the lower left corner?
Figure: the lower left corner has +Q, the lower right corner +q, the upper left corner −q; the upper right corner is empty. Q and q are positive.
A) straight up
B) to the left
C) up and to the right
D) up and to the left
E) down and to the right
F) down and to the left
G) the force is zero
H) Don't know`, ["D"]],
  ["num", "single", `Three charged particles are lined up as in the figure. Find the net force on the middle particle.
Figure: particle 1 with charge +q at x = 0, particle 2 with charge −2q at x = d, particle 3 with charge +3q at x = 3d.
A) F = 0.50 kq²/d² to the left
B) F = 0.50 kq²/d² to the right
C) F = 1.3 kq²/d² to the left
D) F = 3.5 kq²/d² to the left
E) F = 3.5 kq²/d² to the right
F) F = 4.0 kq²/d² to the right
G) F = 8.0 kq²/d² to the left`, ["A"]],
  ["num", "single", `Q1 = +5.0 nC is fixed at (0, 0) and Q2 = −3.0 nC at (8.0 cm, 0). How much work must an external force do to move a test charge of +2.0 nC slowly from the point (2.0 cm, 0) to the point (0, 6.0 cm)? Use k = 8.99·10⁹ N·m²/C².
A) W = −4.6 μJ
B) W = −2.6 μJ
C) W = 0.96 μJ
D) W = 2.6 μJ
E) W = 3.6 μJ
F) W = 4.6 μJ
G) Don't know`, ["B"]],
  ["num", "single", `Two equal charges +Q are fixed at two neighbouring corners of a square with side length a (see the figure). A charge q0 > 0 is moved from point P to point R. What work is done on q0 by the external force, when the kinetic energy is unchanged?
Figure: +Q at (0, 0) and +Q at (a, 0); P at (a/2, 0), R at (a, a).
A) W = −3.29 k·q0·Q/a
B) W = −2.29 k·q0·Q/a
C) W = −1.71 k·q0·Q/a
D) W = −0.293 k·q0·Q/a
E) W = 1.71 k·q0·Q/a
F) W = 2.29 k·q0·Q/a`, ["B"]],
  ["num", "single", `Two positive point charges, 2.0 nC at x = 0 and 6.0 nC at x = 10.0 cm, are held fixed. An electron is moved from x = 5.0 cm to x = 2.0 cm, starting and ending at rest. Determine the work done by the external force. (e = 1.602·10⁻¹⁹ C, k = 8.99·10⁹ N·m²/C²)
A) W = −25·10⁻¹⁷ J
B) W = −23·10⁻¹⁷ J
C) W = −2.2·10⁻¹⁷ J
D) W = 2.2·10⁻¹⁷ J
E) W = 23·10⁻¹⁷ J
F) W = 25·10⁻¹⁷ J
G) Don't know`, ["C"]],
  ["num", "single", `A tiny charged ball is released from rest above a very large horizontal plate (see the figure). Find the size and direction of its acceleration just after release. Neglect air resistance; g = 9.82 m/s², ε₀ = 8.85·10⁻¹² C²/(N·m²).
Figure: the plate has uniform surface charge density +4.0·10⁻⁸ C/m²; the ball, above the plate, has charge +3.0 nC and mass 1.0 mg.
A) a = 3.0 m/s² upwards
B) a = 3.0 m/s² downwards
C) a = 3.7 m/s² upwards
D) a = 6.8 m/s² upwards
E) a = 9.8 m/s² downwards
F) a = 17 m/s² downwards
G) Don't know`, ["B"]],
  ["num", "single", `A droplet of mass 4.0 mg hovers motionless above a large horizontal plate which has the uniform surface charge density −5.0·10⁻⁷ C/m². What is the charge of the droplet? (g = 9.82 m/s², ε₀ = 8.85·10⁻¹² C²/(N·m²))
A) q = −2.8 nC
B) q = −1.4 nC
C) q = −0.7 nC
D) q = +0.7 nC
E) q = +1.4 nC
F) q = +2.8 nC`, ["B"]],
];

const A84 = [
  ["num", "single", `A delivery van has the mass m = (1250 ± 25) kg, and its speed is measured to be v = (18.0 ± 0.5) m/s. The two uncertainties are independent.
What is the kinetic energy of the van, K, with its uncertainty?
A) K = (203 ± 4) kJ
B) K = (203 ± 7) kJ
C) K = (203 ± 12) kJ
D) K = (203 ± 15) kJ
E) K = (203 ± 12) J
F) K = (405 ± 24) kJ
G) Don't know`, ["C"]],
  ["num", "single", `Steel balls with different diameters, d, are taken out of an oven, and the time, t, it takes each of them to cool to a certain temperature is measured. The measurements have yielded the following data:
d = np.array([2.0,3.0,4.5,6.0]) in cm
t = np.array([34.9,56.8,92.4,130.5]) in minutes
The cooling time is proportional to d^α.
What is the value of α?
A) α = 0.30
B) α = 0.60
C) α = 0.90
D) α = 1.2
E) α = 1.5
F) α = 1.8
G) α = 2.1
H) α = 2.4`, ["D"]],
  ["stat", "multiple", `A student measures the fall time of a ball ten times with a stopwatch. The mean of the ten measurements is 0.642 s, and the standard deviation of the single measurements is 0.020 s. The random errors are normally distributed.
Which of the following statements are correct?
A) The uncertainty of the mean is about 0.006 s.
B) The uncertainty of the mean is about 0.020 s.
C) If 40 measurements are made instead of ten, the uncertainty of the mean is about halved.
D) If 40 measurements are made instead of ten, the standard deviation of the single measurements is about halved.
E) About two thirds of the single measurements are expected to lie between 0.622 s and 0.662 s.
F) If the student always starts the stopwatch too late, the error can be removed by making more measurements.
G) If the student always starts the stopwatch too late by the same amount, the error cannot be seen in the spread of the measurements.`, ["A","C","E","G"]],
  ["num", "single", `A metro train starts from rest at a station and accelerates with 1.20 m/s² for 15.0 s. It then drives with constant speed for 40.0 s and finally brakes with a constant acceleration of magnitude 1.50 m/s² until it stops at the next station.
What is the distance between the two stations?
A) 603 m
B) 720 m
C) 828 m
D) 855 m
E) 963 m
F) 1.21 km
G) 1.55 km
H) Don't know`, ["E"]],
  ["num", "single", `A girl stands on a balcony and throws a ball with a speed of 12.0 m/s in a direction 35.0° above the horizontal. The ball leaves her hand 6.00 m above the ground, which is horizontal. The acceleration of gravity is g = 9.82 m/s², and air resistance can be ignored.
How far does the ball travel horizontally before it hits the ground?
A) 5.98 m
B) 10.9 m
C) 13.8 m
D) 17.2 m
E) 19.8 m
F) 24.1 m
G) 39.5 m
H) Don't know`, ["E"]],
  ["sym", "single", `A lamp of mass m hangs in a light string from the ceiling of an elevator. The elevator moves downwards with the speed v and then brakes with constant acceleration, so that it stops after the distance d. The acceleration of gravity is g.
What is the tension, T, in the string while the elevator brakes?
A) T = mg
B) T = mv²/(2d)
C) T = m(g − v²/(2d))
D) T = m(g + v²/(2d))
E) T = m(g − v²/d)
F) T = m(g + v²/d)
G) T = 2m(g + v²/(2d))
H) T = m(v²/(2d) − g)`, ["D"]],
  ["num", "single", `A car with a mass of 1400 kg drives through a roundabout, where it follows a horizontal circle with a radius of 28.0 m. The road is not banked. The coefficient of static friction between the tyres and the road is 0.650, and g = 9.82 m/s².
What is the highest speed the car can have without skidding?
A) 13.4 km/h
B) 24.1 km/h
C) 34.0 km/h
D) 48.1 km/h
E) 59.7 km/h
F) 68.1 km/h
G) 96.3 km/h
H) Don't know`, ["D"]],
  ["num", "single", `A roller coaster car with passengers has a total mass of 480 kg. It passes a point 22.0 m above the ground with a speed of 6.00 m/s. A little later it passes another point 8.00 m above the ground with a speed of 15.0 m/s. The car has no motor. The acceleration of gravity is g = 9.82 m/s².
What is the work, W, that friction and air resistance have done on the car between the two points?
A) W = -111 kJ
B) W = -66.0 kJ
C) W = -45.4 kJ
D) W = -20.6 kJ
E) W = 20.6 kJ
F) W = 45.4 kJ
G) W = 66.0 kJ
H) W = 111 kJ`, ["D"]],
  ["sym", "single", `A railway wagon of mass 2m rolls with the speed v along a straight horizontal track. It catches up with another wagon of mass m, which rolls in the same direction with the speed v/2. The wagons couple together and continue as one. Friction can be ignored.
How much kinetic energy, ΔE, is lost in the collision?
A) ΔE = 0
B) ΔE = 1/12 mv²
C) ΔE = 1/6 mv²
D) ΔE = 1/3 mv²
E) ΔE = 3/4 mv²
F) ΔE = 25/24 mv²
G) ΔE = 9/8 mv²
H) Don't know`, ["B"]],
  ["stat", "multiple", `Two ice skaters stand still facing each other on smooth, horizontal ice. Skater A has a mass of 50 kg and skater B has a mass of 75 kg. They push each other away with their hands and then glide apart. Friction can be ignored.
Which of the following statements are correct?
A) During the push, A is affected by a larger force from B than B is from A.
B) During the push, the acceleration of A is larger than the acceleration of B.
C) A and B receive momenta of the same magnitude.
D) B receives a larger momentum than A, because B has the larger mass.
E) The total momentum of the two skaters is zero after the push.
F) A and B receive the same kinetic energy.
G) A receives 60 % of the total kinetic energy, and B receives 40 %.
H) The total kinetic energy of the two skaters is the same before and after the push.
I) After the push, the speed of B is 2/3 of the speed of A.`, ["B","C","E","G","I"]],
  ["num", "single", `A thin, uniform rod with a length of 1.20 m and a mass of 0.800 kg hangs vertically at rest from a frictionless horizontal axis through its upper end. A dart with a mass of 50.0 g flies horizontally with a speed of 14.0 m/s, hits the lower end of the rod at a right angle and gets stuck there. The moment of inertia of a rod about its end is 1/3 ML².
What is the angular velocity, ω, of the rod just after the dart has hit it?
A) ω = 0.686 rad/s
B) ω = 1.84 rad/s
C) ω = 2.19 rad/s
D) ω = 4.64 rad/s
E) ω = 5.00 rad/s
F) ω = 11.7 rad/s
G) Don't know`, ["B"]],
  ["sym", "single", `A bucket of mass m hangs in a light rope, which is wound around a solid, uniform cylinder of mass 2m and radius R. The cylinder can rotate without friction about its fixed, horizontal axis. The bucket is released from rest, and the rope unwinds without slipping. The moment of inertia of the cylinder is I = 1/2 MR², where M is the mass of the cylinder.
What is the speed, v, of the bucket when it has fallen the distance h?
A) v = √(gh/2)
B) v = √(2gh/3)
C) v = √(gh)
D) v = √(4gh/3)
E) v = √(2gh)
F) v = 2√(gh)
G) Don't know`, ["C"]],
  ["stat", "multiple", `A solid ball rolls without slipping up an inclined plane, stops for an instant and rolls back down, still without slipping. Air resistance and rolling resistance can be ignored.
Which of the following statements are correct?
A) The friction force on the ball is directed up the incline while the ball rolls up.
B) The friction force on the ball is directed down the incline while the ball rolls up.
C) The friction between the ball and the incline is static friction.
D) The friction force reduces the mechanical energy of the ball.
E) The acceleration of the centre of mass is directed down the incline both on the way up and on the way down.
F) The acceleration of the centre of mass is zero at the highest point.
G) The ball reaches a greater height than a block that starts with the same speed and slides up a frictionless incline.`, ["A","C","E","G"]],
  ["num", "single", `A space probe moves in a circular orbit around Mars and completes one revolution in 7.00 hours. Mars has a mass of 6.42×10²³ kg and a radius of 3.39×10⁶ m. The gravitational constant is G = 6.67×10⁻¹¹ N·m²/kg².
How high above the surface of Mars is the probe?
A) h = 1.02×10⁶ m
B) h = 3.39×10⁶ m
C) h = 5.44×10⁶ m
D) h = 8.83×10⁶ m
E) h = 12.2×10⁶ m
F) h = 26.7×10⁶ m`, ["C"]],
  ["num", "multiple", `Two small charged beads are glued to a long, thin plastic ruler. The bead at the 20 cm mark has the charge +6.0 nC, and the bead at the 50 cm mark has the charge −3.0 nC. The electric potential is set to zero infinitely far away.
At which marks on the ruler is the electric potential zero?
A) 10 cm
B) 30 cm
C) 35 cm
D) 40 cm
E) 60 cm
F) 80 cm
G) 122 cm`, ["D","F"]],
  ["num", "single", `An extension cord is 25.0 m long and contains two copper conductors, so that the current runs out through one of them and back through the other. Each conductor has a circular cross-section with a diameter of 1.38 mm. The resistivity of copper is 1.72×10⁻⁸ Ω·m. A heater connected to the cord draws a current of 10.0 A.
How much power, P, is converted to heat in the cord?
A) P = 5.75 W
B) P = 14.4 W
C) P = 28.7 W
D) P = 57.5 W
E) P = 115 W
F) P = 230 W
G) Don't know`, ["D"]],
  ["sym", "single", `Two parallel, frictionless metal rails form the angle θ with the horizontal, and the distance between them is L. A metal rod of mass m lies across the rails, horizontally and perpendicular to them. There is a uniform, vertical magnetic field of magnitude B. A current, I, runs through the rod, so that the rod lies still on the rails.
What is I?
A) I = mg/(BL)
B) I = mg sinθ/(BL)
C) I = mg cosθ/(BL)
D) I = mg tanθ/(BL)
E) I = mg/(BL tanθ)
F) I = 2mg tanθ/(BL)
G) I = mg sinθ cosθ/(BL)
H) Don't know`, ["D"]],
  ["stat", "multiple", `A proton and a deuteron are both accelerated from rest through the same potential difference. A deuteron has the same charge as a proton and twice the mass. The two particles then enter the same uniform magnetic field, perpendicular to the field lines, and move along circular arcs.
Which of the following statements are correct?
A) The two particles have the same kinetic energy when they enter the field.
B) The two particles have the same speed when they enter the field.
C) The radius of the deuteron's path is √2 times the radius of the proton's path.
D) The radius of the deuteron's path is twice the radius of the proton's path.
E) The time for one full revolution is twice as long for the deuteron as for the proton.
F) The magnetic force on the proton is larger than the magnetic force on the deuteron.
G) The magnetic force does positive work on both particles.
H) The two particles are deflected to opposite sides.
I) Don't know`, ["A","C","E","F"]],
  ["num", "multiple", `A flat, rectangular coil with 50 turns has the side lengths 8.00 cm and 12.0 cm and a total resistance of 2.40 Ω. It lies in the plane of the paper in a uniform magnetic field of 0.350 T directed into the paper. The coil is pulled completely out of the field in 0.150 s. In the following, I is the average induced current in the coil while it is pulled out.
What is the size and the direction of I, seen from above the paper?
A) I = 9.33 mA
B) I = 0.233 A
C) I = 0.467 A
D) I = 1.12 A
E) I = 2.69 A
F) The current runs clockwise
G) The current runs counter-clockwise`, ["C","F"]],
  ["num", "multiple", `A small plastic ball with a mass of 1.50 g and a charge of −4.00 μC is released from rest in a uniform, vertical electric field. It falls 1.20 m in 0.620 s. The acceleration of gravity is g = 9.82 m/s², and air resistance can be ignored.
What is the magnitude and the direction of the electric field, E?
A) E = 1.34 kV/m
B) E = 2.34 kV/m
C) E = 3.68 kV/m
D) E = 6.02 kV/m
E) The field is directed upwards
F) The field is directed downwards
G) Don't know`, ["A","F"]],
  ["num", "single", `A pot contains 0.600 kg of ice at −12.0 °C. It is placed on a hot plate with a power of 800 W, but only 70.0 % of the energy is transferred to the contents of the pot. The specific heat capacity is 2100 J/(kg·K) for ice and 4190 J/(kg·K) for water, and the latent heat of fusion of ice is 334 kJ/kg.
How long does it take before the pot contains water at 40.0 °C?
A) 3.44 min
B) 4.61 min
C) 6.41 min
D) 6.59 min
E) 9.41 min
F) 13.4 min
G) 18.8 min`, ["E"]],
  ["num", "single", `A heat pump delivers 5.50 kW of heat to the water in a floor heating system at 35.0 °C and uses 1.60 kW of electrical power. It takes the heat from the outdoor air at 2.0 °C.
How large is the coefficient of performance of the heat pump as a percentage of the highest theoretically possible value for a heat pump between these two temperatures?
A) 10.7 %
B) 26.1 %
C) 29.1 %
D) 36.8 %
E) 41.2 %
F) 63.2 %
G) 70.9 %
H) Don't know`, ["D"]],
  ["sym", "single", `A monatomic ideal gas has the pressure p1 and the volume V1. First the gas is heated at constant volume until the pressure is 3p1. Then it expands at constant pressure until the volume is 2V1.
How much heat, Q, does the gas receive in total during the two processes?
A) Q = 3 p1V1
B) Q = 9/2 p1V1
C) Q = 6 p1V1
D) Q = 15/2 p1V1
E) Q = 21/2 p1V1
F) Q = 27/2 p1V1
G) Q = 31/2 p1V1
H) Don't know`, ["E"]],
  ["stat", "multiple", `Two containers have the same volume and the same temperature, 20 °C. One of them contains 2.0 mol of helium (He, 4.0 g/mol), and the other contains 1.0 mol of nitrogen (N₂, 28 g/mol). Both gases can be considered ideal.
Which of the following statements are correct?
A) The pressure is the same in the two containers.
B) The pressure in the helium container is twice the pressure in the nitrogen container.
C) The helium atoms and the nitrogen molecules have the same root-mean-square speed.
D) The helium atoms have a larger root-mean-square speed than the nitrogen molecules.
E) The helium atoms and the nitrogen molecules have the same average translational kinetic energy.
F) The internal energy of the nitrogen is larger than the internal energy of the helium.
G) It takes more heat to raise the temperature of the helium by 10 °C than to raise the temperature of the nitrogen by 10 °C at constant volume.
H) Don't know`, ["B","D","E","G"]],
  ["stat", "multiple", `In each cycle, an engine receives 1000 J of heat from a hot reservoir at 500 K, performs 350 J of work and gives off the rest of the energy as heat to a cold reservoir at 300 K.
Which of the following statements are correct?
A) The engine gives off 650 J of heat to the cold reservoir in each cycle.
B) The efficiency of the engine is 54 %.
C) The engine cannot exist, because its efficiency is higher than that of a Carnot engine.
D) An engine between these two reservoirs can at most perform 400 J of work for every 1000 J of heat it receives.
E) The entropy of the hot reservoir decreases by 2.0 J/K in each cycle.
F) The entropy of the engine itself increases in each cycle.
G) The total entropy of the engine and the two reservoirs is unchanged after each cycle.
H) The total entropy of the engine and the two reservoirs increases by about 0.17 J/K in each cycle.`, ["A","D","E","H"]],
];

const B85 = [
  ["stat", "single", `To determine the density ρ of a solid metal cylinder, a student measures its mass m, its diameter d and its height h and uses ρ = 4m/(πd²h). The relative uncertainties are 1 % on m, 2 % on d and 3 % on h, and they are independent. In the following, δρ(m), δρ(d) and δρ(h) are the contributions to the uncertainty of ρ from m, d and h, respectively.
Which relation between the contributions is correct?
A) δρ(m) > δρ(d) > δρ(h)
B) δρ(m) = δρ(d) = δρ(h)
C) δρ(h) > δρ(d) > δρ(m)
D) δρ(d) > δρ(h) > δρ(m)
E) δρ(d) = δρ(h) > δρ(m)
F) δρ(h) > δρ(d) = δρ(m)
G) δρ(d) > δρ(m) > δρ(h)
H) Don't know`, ["D"]],
  ["stat", "multiple", `A hot-air balloon rises vertically with the constant speed 6.0 m/s. When the balloon is 40 m above the ground, a sandbag is released from the basket. The balloon continues with the same velocity. Air resistance on the sandbag can be ignored, and g = 9.82 m/s².
Which of the following statements are correct?
A) Immediately after the release the velocity of the sandbag is zero.
B) The greatest height of the sandbag above the ground is 41.8 m.
C) At its highest point the acceleration of the sandbag is zero.
D) The sandbag hits the ground 2.85 s after the release.
E) The sandbag hits the ground 3.53 s after the release.
F) The sandbag hits the ground with the speed 34.0 m/s.
G) The balloon is 61.2 m above the ground when the sandbag hits the ground.`, ["B","E","G"]],
  ["stat", "multiple", `A crate with a mass of 50 kg stands on the flat bed of a truck. The coefficients of static and kinetic friction between the crate and the bed are 0.40 and 0.30. The truck drives forward on a horizontal road and speeds up with the acceleration 3.0 m/s². The acceleration of gravity is g = 9.82 m/s².
Which of the following statements are correct?
A) The friction force on the crate points forward, in the direction of travel.
B) The friction force on the crate points backward, because friction always opposes the motion.
C) The friction force on the crate is 196 N.
D) The friction force on the crate is 150 N.
E) The crate slides backward on the bed while the truck speeds up with 3.0 m/s².
F) If the truck instead accelerates with 5.0 m/s², the acceleration of the crate becomes 2.95 m/s².
G) If the mass of the crate is doubled, the crate starts to slide on the bed.
H) Seen from the road, the friction force does positive work on the crate.
I) Don't know`, ["A","D","F","H"]],
  ["stat", "multiple", `A railway wagon A with a mass of 12 tonnes rolls with the speed 3.0 m/s towards wagon B, which has a mass of 6.0 tonnes and is at rest. The wagons couple together in the collision and roll on as one unit. Friction can be ignored.
Which of the following statements are correct?
A) The common speed after the collision is 2.0 m/s.
B) The common speed after the collision is 1.5 m/s.
C) The total kinetic energy is conserved, because no external horizontal forces act on the wagons.
D) The total kinetic energy decreases by 18 kJ.
E) The total kinetic energy decreases by 36 kJ.
F) During the collision wagon B receives an impulse of magnitude 12 kN·s.
G) The impulse on wagon B is larger in magnitude than the impulse on wagon A, because wagon A is heavier.
H) The velocity of wagon B changes by a larger amount than the velocity of wagon A.`, ["A","D","F","H"]],
  ["stat", "multiple", `A bucket with a mass of 4.0 kg hangs in a light rope that is wound around a drum. The drum is a solid, uniform cylinder with a mass of 12 kg and a radius of 0.10 m, and it can rotate without friction about its fixed, horizontal axis. The bucket is released from rest, and the rope unwinds without slipping. The acceleration of gravity is g = 9.82 m/s².
Which of the following statements are correct?
A) While the bucket falls, the tension in the rope is 39.3 N.
B) While the bucket falls, the tension in the rope is 23.6 N.
C) The acceleration of the bucket is 2.46 m/s².
D) The angular acceleration of the drum is 39.3 rad/s².
E) After a fall of 2.0 m the speed of the bucket is 6.27 m/s.
F) After a fall of 2.0 m the speed of the bucket is 3.96 m/s.
G) At every moment the kinetic energy of the drum is larger than the kinetic energy of the bucket.
H) If the radius of the drum is doubled while its mass is unchanged, the acceleration of the bucket is halved.
I) Don't know`, ["B","D","F","G"]],
  ["stat", "single", `Two moons, P and Q, move in circular orbits around the same planet. The orbit of Q has a radius that is 4 times as large as the orbit of P, and the mass of Q is 2 times the mass of P. In the following, T is the orbital period and F is the magnitude of the gravitational force from the planet on the moon.
Which relations are correct?
A) TQ = 4 TP and FQ = 1/8 FP
B) TQ = 8 TP and FQ = 1/16 FP
C) TQ = 8 TP and FQ = 1/8 FP
D) TQ = 8 TP and FQ = 1/2 FP
E) TQ = 16 TP and FQ = 1/8 FP
F) TQ = 2 TP and FQ = 1/2 FP
G) TQ = 1/8 TP and FQ = 8 FP
H) Don't know`, ["C"]],
  ["stat", "single", `A passenger car A with mass m and a van B with mass 4m drive on a horizontal road and have the same kinetic energy. Both drivers brake at the same time, and the two vehicles are stopped by braking forces of the same constant magnitude. In the following, s is the braking distance and t is the braking time.
Which relations are correct?
A) sA = sB and tA = tB
B) sA = sB and tB = 2 tA
C) sA = sB and tB = 4 tA
D) sB = 2 sA and tB = 2 tA
E) sB = 4 sA and tB = 4 tA
F) sA = 2 sB and tA = 2 tB
G) sB = 4 sA and tB = 2 tA`, ["B"]],
  ["sym", "single", `A sledge with mass m starts from rest and slides down a frictionless, icy hill of height h. At the foot of the hill it hits another sledge with mass 2m, which is at rest on horizontal ground, and the two sledges stick together. The coefficient of kinetic friction between the sledges and the horizontal ground is μ.
How far, s, do the two sledges slide together before they stop?
A) s = h/μ
B) s = h/(3μ)
C) s = h/(6μ)
D) s = h/(9μ)
E) s = 2h/(9μ)
F) s = 4h/(9μ)
G) s = μh/9
H) s = h/(27μ)
I) Don't know`, ["D"]],
  ["sym", "single", `A small ball with mass m is attached to the end of a light string, and the other end of the string is fixed. The ball is held so that the string is taut and horizontal, and it is then released from rest. Air resistance can be ignored.
What is the tension S in the string at the moment when the string forms the angle θ with the vertical?
A) S = mg cosθ
B) S = 2mg cosθ
C) S = mg(1 + 2cosθ)
D) S = mg(3 − 2cosθ)
E) S = 3mg
F) S = 3mg sinθ
G) S = 3mg cosθ
H) S = mg/cosθ`, ["G"]],
  ["sym", "single", `A thin, uniform rod with length L and mass 3m hangs at rest and can rotate without friction about a horizontal axis through its upper end. A small lump of clay with mass m and horizontal velocity v hits the lower end of the rod and sticks to it. The moment of inertia of the rod about the axis is 1/3 (3m)L². The rod does not reach the horizontal position.
How high, H, does the lower end of the rod rise above its lowest position?
A) H = v²/(2g)
B) H = v²/(4g)
C) H = v²/(5g)
D) H = v²/(10g)
E) H = v²/(16g)
F) H = v²/(20g)
G) H = v²/(32g)
H) Don't know`, ["D"]],
  ["sym", "single", `A toy gun is fixed at the edge of a table and points horizontally. Its spring has the spring constant k and is compressed the distance x. When the spring is released, it shoots a ball with mass m out horizontally from the height h above the floor. Friction, air resistance and the mass of the spring can be ignored.
At what horizontal distance D from the edge of the table does the ball hit the floor?
A) D = x√(kh/(2mg))
B) D = x√(kh/(mg))
C) D = x√(2kh/(mg))
D) D = 2x√(kh/(mg))
E) D = x√(2mg/(kh))
F) D = kx²/(mg)
G) D = x√(2mh/(kg))
H) Don't know`, ["C"]],
  ["stat", "multiple", `Two flat, horizontal metal plates are placed above each other in vacuum. The electric field between them is uniform, has the magnitude 2000 V/m and points vertically downward. An electron enters the field with a horizontal velocity of 5.0×10⁶ m/s and leaves it again after having travelled 4.0 cm horizontally without touching the plates. The electron has the mass 9.11×10⁻³¹ kg and the charge −1.60×10⁻¹⁹ C.
Which of the following statements are correct?
A) The electron is deflected downward.
B) The electron is deflected upward.
C) The horizontal component of the velocity is constant while the electron is in the field.
D) The magnitude of the acceleration of the electron is 3.5×10¹⁴ m/s².
E) The electron has been deflected 2.3 cm when it leaves the field.
F) The electron has been deflected 1.1 cm when it leaves the field.
G) The kinetic energy of the electron is unchanged, because the force is perpendicular to its initial velocity.
H) A proton with the same initial velocity would be deflected by the same distance, but in the opposite direction.
I) Don't know`, ["B","C","D","F"]],
  ["stat", "multiple", `Two parallel, horizontal metal rails lie 0.40 m apart and are connected at their left end by a resistor of 0.20 Ω. A metal rod lies across the rails and is pulled to the right with the constant speed 3.0 m/s. There is a uniform magnetic field of 0.50 T pointing vertically downward. The rails and the rod have no resistance, and friction can be ignored.
Which of the following statements are correct?
A) Seen from above, the induced current runs clockwise.
B) Seen from above, the induced current runs counter-clockwise.
C) The magnetic force on the rod points to the left.
D) The magnetic force on the rod points to the right.
E) The induced current is 0.12 A.
F) The power dissipated in the resistor is 1.8 W.
G) If the speed is doubled, the pulling force must be doubled.
H) If the speed is doubled, the power in the resistor is doubled.
I) If the pulling force is removed, the rod continues with constant speed.`, ["B","C","F","G"]],
  ["stat", "multiple", `Two long, straight and parallel cables are 10 cm apart. Cable 1 carries the current 3.0 A and cable 2 carries the current 6.0 A in the same direction. The vacuum permeability is μ₀ = 4π×10⁻⁷ T·m/A.
Which of the following statements are correct?
A) The cables attract each other.
B) The magnetic force on cable 1 is twice as large as the magnetic force on cable 2.
C) The magnetic force on each cable is 3.6×10⁻⁵ N per metre.
D) The magnetic field midway between the cables has the magnitude 1.2×10⁻⁵ T.
E) The magnetic field midway between the cables has the magnitude 3.6×10⁻⁵ T.
F) The magnetic field is zero at a point between the cables, 3.3 cm from cable 1.
G) The magnetic field is zero at a point between the cables, 6.7 cm from cable 1.
H) If both currents are reversed, the cables repel each other.`, ["A","C","D","F"]],
  ["stat", "multiple", `In a mass spectrometer two ions with the same charge are accelerated from rest through the same voltage. Ion 1 has the mass m and ion 2 has the mass 4m. The ions then enter the same uniform magnetic field, perpendicular to their velocities, and move in circular arcs. In the following, r is the radius of the circular path and T is the time a full revolution would take.
Which relations apply to the radii and the times of revolution?
A) r2 = 1/2 r1
B) r2 = r1
C) r2 = 2 r1
D) r2 = 4 r1
E) T2 = 1/2 T1
F) T2 = T1
G) T2 = 2 T1
H) T2 = 4 T1
I) Don't know`, ["C","H"]],
  ["stat", "single", `Two wires are made of the same material and have the same temperature. Wire 2 is twice as long as wire 1 and has twice the diameter. Each wire is connected on its own to the terminals of an identical ideal battery. In the following, P1 and P2 are the powers dissipated in wire 1 and wire 2.
Which relation is correct?
A) P2 = 1/4 P1
B) P2 = 1/2 P1
C) P2 = P1
D) P2 = 2 P1
E) P2 = 4 P1
F) P2 = 8 P1`, ["D"]],
  ["sym", "single", `A square wire loop with side length a and resistance R lies at rest in a uniform magnetic field that is perpendicular to the plane of the loop. The magnitude of the field grows with time as B(t) = B₀(1 + ct²), where B₀ and c are positive constants.
What is the electric power P dissipated in the loop at the time t?
A) P = 2a²B₀ct/R
B) P = a⁴B₀²c²t²/R
C) P = 2a⁴B₀²c²t²/R
D) P = 4a⁴B₀²c²t²/R
E) P = 4a²B₀²c²t²/R
F) P = 4a⁴B₀²c²t²R
G) P = a⁴B₀²(1 + ct²)²/R
H) Don't know`, ["D"]],
  ["sym", "single", `Two small spheres, each with the positive charge Q, are fixed at two of the corners of an equilateral triangle with side length a. A particle with mass m and positive charge q is released from rest at the third corner. Gravity can be ignored, and k = 1/(4πε₀).
What is the speed v of the particle when it is very far away from the two spheres?
A) v = √(kQq/(ma))
B) v = √(2kQq/(ma))
C) v = 2√(kQq/(ma))
D) v = 2√(2kQq/(ma))
E) v = 2kQq/(ma)
F) v = √(2√3 kQq/(ma))
G) v = (2/a)√(kQq/m)`, ["C"]],
  ["stat", "multiple", `A heat pump delivers heat to a floor heating system at 35 °C, while the outdoor air is 2 °C. The heat pump uses 2.5 kW of electric power and delivers 9.0 kW of heat to the floor heating system. The floor heating system and the outdoor air can be considered reservoirs.
Which of the following statements are correct?
A) The heat pump violates the first law of thermodynamics, because it delivers more heat than it uses in electric energy.
B) The heat pump absorbs 6.5 kW from the outdoor air.
C) The heat pump absorbs 11.5 kW from the outdoor air.
D) The coefficient of performance of the heat pump is 3.6.
E) The largest possible coefficient of performance between the two temperatures is 1.06.
F) The largest possible coefficient of performance between the two temperatures is 9.3.
G) The entropy of the outdoor air decreases.
H) The total entropy of the outdoor air and the floor heating system is constant.
I) If it gets colder outside, the largest possible coefficient of performance increases.`, ["B","D","F","G"]],
  ["stat", "multiple", `A monatomic ideal gas goes through a cycle consisting of three reversible processes. In state A the pressure is 1.0×10⁵ Pa and the volume is 2.0 L. From A to B the gas is heated at constant volume until the pressure is doubled. From B to C the gas expands isothermally until the pressure is again 1.0×10⁵ Pa. From C to A the gas is compressed at constant pressure. In the following, Q is the heat added to the gas and W is the work done by the gas.
Which of the following statements are correct?
A) QAB = 300 J
B) QAB = 500 J
C) WBC = 400 J
D) QBC = 277 J
E) QCA = −300 J
F) QCA = −500 J
G) The work done by the gas in one full cycle is 77 J.
H) The entropy of the gas has increased after one full cycle.
I) The efficiency of the cycle is 0.50.
J) Don't know`, ["A","D","F","G"]],
  ["stat", "single", `Three identical samples of an ideal gas start in the same state. The volume of each sample is doubled in a reversible process: sample A expands isobarically, sample B expands isothermally, and sample C expands adiabatically. In the following, QA, QB and QC are the amounts of heat added to the samples.
Which relation is correct?
A) QA = QB = QC
B) QA = QB > QC
C) QB > QA > QC
D) QC > QB > QA
E) QA > QB > QC
F) QA > QC > QB
G) QB > QA = QC
H) Don't know`, ["E"]],
  ["stat", "single", `Three containers hold the same number of moles of an ideal gas at the same initial temperature. Container 1 holds helium at constant volume. Container 2 holds nitrogen (N₂) at constant volume. Container 3 holds helium and is closed by a movable piston, so that the pressure is constant. The same amount of heat is added to the gas in each container. Nitrogen can be treated as a diatomic gas whose molecules do not vibrate.
Which relation applies to the final temperatures T1, T2 and T3?
A) T1 = T2 = T3
B) T1 = T3 > T2
C) T1 = T2 > T3
D) T1 > T3 > T2
E) T3 > T1 > T2
F) T1 > T2 = T3
G) T2 = T3 > T1
H) T2 > T1 > T3`, ["F"]],
  ["sym", "single", `A piece of ice with mass m and temperature 0 °C is put into a thermally insulated container with water. The water has the mass M and the temperature T₁, measured in °C. All the ice melts. The specific heat capacity of water is c, and the latent heat of fusion of ice is L.
What is the final temperature T of the water, measured in °C?
A) T = MT₁/(M + m)
B) T = (McT₁ + mL)/((M + m)c)
C) T = (McT₁ − mL)/((M + m)c)
D) T = (McT₁ − mL)/(Mc)
E) T = (McT₁ − mL)/((M − m)c)
F) T = T₁ − mL/((M + m)c)
G) Don't know`, ["C"]],
  ["sym", "single", `A heat engine works between a hot reservoir with the absolute temperature Th and a cold reservoir with the absolute temperature Tc. The efficiency of the engine is half of the largest efficiency that is possible between the two temperatures. In one cycle the engine does the work W.
How much heat, |Qc|, does the engine reject to the cold reservoir in one cycle?
A) |Qc| = W Tc/(Th − Tc)
B) |Qc| = W Th/(Th − Tc)
C) |Qc| = 2W Tc/(Th − Tc)
D) |Qc| = 2W Th/(Th − Tc)
E) |Qc| = W (Th + Tc)/(Th − Tc)
F) |Qc| = W (Th − Tc)/(Th + Tc)
G) |Qc| = W (Th + Tc)/(2(Th − Tc))
H) Don't know`, ["E"]],
  ["sym", "single", `n mole of a monatomic ideal gas has the temperature T₁. First the gas expands at constant pressure until the volume is tripled. Next the gas is cooled at constant volume until the temperature is again T₁.
What is the total heat Q added to the gas in the two processes together?
A) Q = 0
B) Q = nRT₁ ln3
C) Q = 2nRT₁
D) Q = 3nRT₁
E) Q = 5nRT₁
F) Q = 8nRT₁
G) Q = −2nRT₁`, ["C"]],
];

const C86 = [
  ["num", "single", `A small heating element is connected to a power supply. The voltage across the element is measured to be U = (6.00 ± 0.12) V, and the current through it is measured to be I = (0.250 ± 0.010) A. The two uncertainties are independent.
What is the power, P, delivered to the element?
A) P = 1.500 ± 0.001 W
B) P = 1.50 ± 0.03 W
C) P = 1.50 ± 0.07 W
D) P = 1.50 ± 0.09 W
E) P = 1.50 ± 0.13 W
F) P = 24.0 ± 1.1 W
G) Don't know`, ["C"]],
  ["num", "single", `A steel ruler is clamped to the edge of a table, and the same small load is hung from its free end each time. The length, L, of the part of the ruler that sticks out is varied, and the deflection, d, of the free end is measured:
L = np.array([0.20, 0.30, 0.45, 0.60]) (in m)
d = np.array([0.82, 2.65, 9.2, 21.4]) (in mm)
The deflection is proportional to L^α.
What is the value of α?
A) α = 0.33
B) α = 0.50
C) α = 1.0
D) α = 1.5
E) α = 2.0
F) α = 2.5
G) α = 3.0
H) α = 4.0`, ["G"]],
  ["stat", "multiple", `The stiffness, k, of a metal wire that is stretched is given by k = πEd²/(4L), where d is the diameter of the wire, L is its length and E is a constant for the material. k is measured in N/m, and d and L are measured in m. In an experiment d and L are each measured with a relative uncertainty of 1.0 %. The uncertainties are independent, and the uncertainty of E can be ignored.
Which of the following statements are correct?
A) The unit of E is N/m.
B) The unit of E is N/m².
C) If d is doubled and L is unchanged, k becomes 2 times as large.
D) If d is doubled and L is unchanged, k becomes 4 times as large.
E) The measurement of d contributes more to the uncertainty of k than the measurement of L.
F) The measurements of d and L contribute equally to the uncertainty of k.
G) The relative uncertainty of k is 2.2 %.
H) The relative uncertainty of k is 3.0 %.`, ["B","D","E","G"]],
  ["num", "single", `A cyclist rides with a constant speed of 7.50 m/s along a straight road and passes an electric scooter that is standing still. 2.00 s after the cyclist has passed, the scooter starts from rest in the same direction with a constant acceleration of 2.50 m/s².
How long after the scooter has started does it catch up with the cyclist?
A) t = 1.58 s
B) t = 3.00 s
C) t = 4.37 s
D) t = 6.00 s
E) t = 7.58 s
F) t = 9.58 s
G) Don't know`, ["E"]],
  ["num", "single", `A loose roof tile slides down a roof that slopes 30.0° below the horizontal. When the tile leaves the edge of the roof, its speed is 6.00 m/s in the direction of the slope. The edge is 5.00 m above the horizontal ground. Ignore air resistance and use g = 9.82 m/s².
How far from the point directly below the edge does the tile hit the ground?
A) x = 1.83 m
B) x = 3.89 m
C) x = 4.49 m
D) x = 5.24 m
E) x = 6.05 m
F) x = 7.07 m`, ["B"]],
  ["sym", "single", `A box of mass m is held at rest against a vertical wall by a person who pushes on it with a force of size F. The force points in towards the wall and obliquely upwards, so that it forms the angle θ with the horizontal. The coefficient of static friction between the box and the wall is μ, and the acceleration of gravity is g.
What is the smallest value of F for which the box does not slide down?
A) F = mg/μ
B) F = mg/(μ cosθ)
C) F = mg/(cosθ + μ sinθ)
D) F = mg/(sinθ + μ cosθ)
E) F = mg/(sinθ − μ cosθ)
F) F = μmg/(sinθ + μ cosθ)
G) F = mg(sinθ + μ cosθ)
H) F = mg/sinθ
I) Don't know`, ["D"]],
  ["num", "single", `A person rides an electric bicycle up a long hill with a slope of 3.00° at the constant speed 5.00 m/s. The bicycle and the rider have a total mass of 95.0 kg. Air resistance and rolling resistance together give a force of 14.0 N against the motion. The rider's own pedalling delivers a power of 120 W. Use g = 9.82 m/s².
What power, P, must the motor deliver to the bicycle?
A) P = 70.0 W
B) P = 124 W
C) P = 194 W
D) P = 244 W
E) P = 314 W
F) P = 434 W
G) P = 4.61 kW
H) Don't know`, ["C"]],
  ["num", "multiple", `A tennis ball with a mass of 58.0 g hits a racket horizontally with a speed of 30.0 m/s and leaves it in the exact opposite direction with a speed of 40.0 m/s. The ball is in contact with the racket for 5.00 ms.
In the following, J is the magnitude of the impulse that the ball receives from the racket, and F is the magnitude of the average force on the ball during the contact.
What are the impulse and the average force?
A) J = 0.580 N·s
B) J = 1.74 N·s
C) J = 2.32 N·s
D) J = 4.06 N·s
E) F = 116 N
F) F = 348 N
G) F = 464 N
H) F = 812 N`, ["D","H"]],
  ["sym", "single", `An astronaut floats at rest in space, far from all other bodies, and holds a tool of mass m. The mass of the astronaut without the tool is M. The astronaut throws the tool away and does the total work W in the throw, so that W is the total kinetic energy of the tool and the astronaut afterwards.
What is the speed, V, of the astronaut after the throw?
A) V = √(2W/M)
B) V = √(2W/(M + m))
C) V = √(2Wm/(M(M + m)))
D) V = √(2WM/(m(M + m)))
E) V = (m/M)√(2W/m)
F) V = √(Wm/(M(M + m)))
G) V = 0
H) Don't know`, ["C"]],
  ["stat", "multiple", `A Ferris wheel rotates about a horizontal axis with constant angular speed. A passenger of mass m sits still on a seat in one of the gondolas, so that the passenger moves in a vertical circle with constant speed. The acceleration of gravity is g.
Which of the following statements are correct?
A) The net force on the passenger is zero, because the speed is constant.
B) The net force on the passenger points towards the centre of the circle at every point of the motion.
C) At the highest point, the force from the seat on the passenger is smaller than mg.
D) At the lowest point, the force from the seat on the passenger is equal to mg.
E) At the highest point, the acceleration of the passenger points vertically upwards.
F) The mechanical energy of the passenger is the same at the highest and the lowest point.
G) The work done by gravity on the passenger during one complete revolution is zero.
H) Don't know`, ["B","C","G"]],
  ["sym", "single", `A drawbridge is a uniform beam of length L and mass M. It is hinged without friction at one end and is held horizontal and at rest by a light cable attached to the other end. The cable forms the angle θ with the beam. A car of mass m has stopped on the bridge with its centre of mass at the distance 3L/4 from the hinge. The acceleration of gravity is g.
What is the tension, T, in the cable?
A) T = (M + m)g/sinθ
B) T = (2M + 3m)g/(4 cosθ)
C) T = (2M + m)g/(4 sinθ)
D) T = (4M + 3m)g/(4 sinθ)
E) T = (2M + 3m)g/(4 sinθ)
F) T = (2M + 3m)g sinθ/4
G) T = (2M + 3m)g/4
H) T = (M + m)g/(2 sinθ)`, ["E"]],
  ["num", "single", `A student sits on a stool that can rotate without friction about a vertical axis. The student holds a dumbbell of 3.00 kg in each hand, each at a distance of 0.800 m from the axis, and rotates with 0.500 revolutions per second. The student and the stool have a total moment of inertia of 2.40 kg·m² without the dumbbells, and this can be assumed to be constant. The dumbbells can be treated as point masses. The student now pulls both dumbbells in, so that they are 0.200 m from the axis.
How many revolutions per second, f, does the student make now?
A) f = 0.212 s⁻¹
B) f = 0.500 s⁻¹
C) f = 0.769 s⁻¹
D) f = 0.857 s⁻¹
E) f = 1.00 s⁻¹
F) f = 1.18 s⁻¹
G) f = 2.00 s⁻¹
H) f = 8.00 s⁻¹`, ["F"]],
  ["num", "single", `The acceleration of gravity at the surface of the Earth is 9.82 m/s², and the radius of the Earth is 6.37 × 10⁶ m.
At what height, h, above the surface of the Earth is the acceleration of gravity 4.00 m/s²?
A) h = 2.59 × 10⁶ m
B) h = 3.61 × 10⁶ m
C) h = 4.07 × 10⁶ m
D) h = 9.27 × 10⁶ m
E) h = 9.98 × 10⁶ m
F) h = 1.56 × 10⁷ m
G) Don't know`, ["B"]],
  ["stat", "multiple", `A comet moves in an elongated elliptical orbit around the Sun. Only the gravitational force between the comet and the Sun is taken into account, and the Sun can be regarded as being at rest.
Which of the following statements are correct?
A) The speed of the comet is greatest when it is closest to the Sun.
B) The kinetic energy of the comet is the same everywhere in the orbit.
C) The total mechanical energy of the comet is the same everywhere in the orbit.
D) The angular momentum of the comet about the Sun is greatest when the comet is closest to the Sun.
E) The angular momentum of the comet about the Sun is the same everywhere in the orbit.
F) The potential energy of the comet is greatest when it is farthest from the Sun.
G) The acceleration of the comet is zero when it is farthest from the Sun.
H) The force from the Sun on the comet is greater than the force from the comet on the Sun.`, ["A","C","E","F"]],
  ["num", "single", `A small sphere with the charge 40.0 nC is held fixed. A dust particle with a mass of 2.00 mg and a charge of 3.00 nC is released from rest at a distance of 5.00 cm from the centre of the sphere. Gravity and air resistance can be ignored, and the constant in Coulomb's law is k = 8.99 × 10⁹ N·m²/C².
What is the speed, v, of the dust particle when it is 15.0 cm from the centre of the sphere?
A) v = 0.120 m/s
B) v = 2.68 m/s
C) v = 3.28 m/s
D) v = 3.79 m/s
E) v = 4.64 m/s
F) v = 19.6 m/s
G) Don't know`, ["D"]],
  ["stat", "multiple", `Two point charges are fixed on the x-axis: +Q at x = 0 and −Q at x = d, where Q > 0. The electric potential is set to zero infinitely far away. The point M is the midpoint between the charges.
Which of the following statements are correct?
A) The electric field at M is zero.
B) The electric field at M points towards the charge −Q.
C) The electric potential at M is zero.
D) The electric potential at M is positive.
E) An electron placed at M is affected by a force towards the charge −Q.
F) The potential energy of the two charges is negative.
G) There is a point on the x-axis between the charges where the electric field is zero.
H) Don't know`, ["B","C","F"]],
  ["num", "single", `The heating wire in a toaster is made of an alloy with the resistivity 1.10 × 10⁻⁶ Ω·m. The wire has a circular cross section with a diameter of 0.400 mm. The toaster must use a power of 900 W when the voltage across the wire is 230 V.
What length, L, must the wire have?
A) L = 0.447 m
B) L = 2.14 m
C) L = 6.71 m
D) L = 8.55 m
E) L = 13.4 m
F) L = 26.9 m`, ["C"]],
  ["num", "single", `A straight cable for a tram carries a direct current of 450 A. A 60.0 m long piece of the cable hangs horizontally in the magnetic field of the Earth, which has the magnitude 50.0 μT at this place. The angle between the cable and the direction of the magnetic field is 25.0°.
What is the magnitude, F, of the magnetic force from the field of the Earth on this piece of the cable?
A) F = 0 N
B) F = 9.51 mN
C) F = 0.571 N
D) F = 0.630 N
E) F = 1.22 N
F) F = 1.35 N
G) F = 571 N
H) Don't know`, ["C"]],
  ["stat", "multiple", `A proton moves to the right in the plane of the paper with the speed v. It enters a large region with a uniform magnetic field that points perpendicularly into the paper. Only the magnetic force is taken into account.
Which of the following statements are correct?
A) The proton is deflected towards the bottom of the paper.
B) The proton is deflected towards the top of the paper.
C) The speed of the proton increases while it is in the field.
D) The magnetic force does no work on the proton.
E) If the proton had entered with the speed 2v, the radius of its circular path would have been twice as large.
F) If the proton had entered with the speed 2v, the time for a full revolution would have been twice as long.
G) If an electron had entered with the same velocity, it would have been deflected to the same side as the proton.
H) If the magnetic field had been parallel to the velocity of the proton, the proton would have continued in a straight line.`, ["B","D","E","H"]],
  ["sym", "single", `A flat, circular coil with N turns and radius a has the total resistance R, and its ends are connected to each other. The coil is at rest with its plane perpendicular to a uniform magnetic field. The magnitude of the field decreases linearly from B₀ to zero in the time T.
What is the total charge, q, that flows through a cross section of the wire during the time T?
A) q = πa²B₀/(NR)
B) q = Nπa²B₀/R
C) q = Nπa²B₀/(RT)
D) q = Nπa²B₀T/R
E) q = 2πaNB₀/R
F) q = Nπa²B₀/(2R)
G) q = Nπa²B₀R
H) q = 0`, ["B"]],
  ["num", "single", `A closed cool box contains 2.50 kg of ice at 0 °C. The walls of the box have a total area of 0.900 m² and a thickness of 4.00 cm, and they are made of a foam material with the thermal conductivity 0.0330 W/(m·K). The outside of the box has the temperature 28.0 °C, and the inside is at 0 °C as long as there is ice left. The latent heat of fusion of ice is 3.34 × 10⁵ J/kg.
How long does it take before all the ice has melted?
A) t = 1.04 h
B) t = 4.46 h
C) t = 10.0 h
D) t = 11.2 h
E) t = 15.1 h
F) t = 40.2 h
G) Don't know`, ["D"]],
  ["num", "multiple", `In a cylinder of a diesel engine, air with the temperature 25.0 °C and the pressure 1.00 atm is compressed from the volume 500 cm³ to the volume 30.0 cm³. The compression is so fast that it can be regarded as adiabatic, and it can be assumed to be reversible. Air can be treated as an ideal gas with γ = 1.40.
In the following, T is the temperature and p is the pressure of the air right after the compression.
What are the temperature and the pressure?
A) T = 25.0 °C
B) T = 77.0 °C
C) T = 646 °C
D) T = 919 °C
E) p = 3.08 atm
F) p = 16.7 atm
G) p = 51.4 atm
H) p = 278 atm`, ["C","G"]],
  ["num", "single", `On a winter day, heat flows out through the walls of a house at a constant rate of 1.50 kW. The temperature inside the house is kept at 21.0 °C, and the temperature outdoors is −4.0 °C. The air in the house and the outdoor air can be regarded as two heat reservoirs.
What is the total change in entropy, ΔS, of the two reservoirs in one hour due to this heat flow?
A) ΔS = -1.71 kJ/K
B) ΔS = 0 kJ/K
C) ΔS = 1.71 kJ/K
D) ΔS = 18.4 kJ/K
E) ΔS = 20.1 kJ/K
F) ΔS = 38.4 kJ/K
G) ΔS = 216 kJ/K
H) Don't know`, ["C"]],
  ["sym", "single", `A gas engine with the efficiency e receives the heat Q from burning fuel. All the work from the engine is used to drive a heat pump with the coefficient of performance K, which takes heat from the outdoor air and delivers heat to a house. All the waste heat from the engine is also delivered to the house.
How much heat, Qhouse, does the house receive in total?
A) Qhouse = eKQ
B) Qhouse = (1 − e)KQ
C) Qhouse = (e + K)Q
D) Qhouse = (1 − e + eK)Q
E) Qhouse = (1 + eK)Q
F) Qhouse = (1 − e + K)Q
G) Qhouse = (1 − e + e(K − 1))Q
H) Qhouse = Q`, ["D"]],
  ["stat", "multiple", `A thermally insulated, rigid container is divided into two equally large parts by a thin wall. One part contains an ideal gas, and the other part is completely empty. A hole is made in the wall, and the gas spreads through the whole container until it is in equilibrium again.
Which of the following statements are correct?
A) The gas performs positive work during the process.
B) The temperature of the gas is the same before and after the process.
C) The internal energy of the gas decreases.
D) The pressure of the gas is halved.
E) The entropy of the gas is unchanged, because no heat is added.
F) The entropy of the gas increases.
G) The process is reversible.
H) Don't know`, ["B","D","F"]],
];

module.exports = { X, Y, Z, W, V, U, T7, S8, S9, B10, E11, F12, G13, H14, I15, J16, K17, L18, M19, N20, O21, P22, Q23, R24, S25, T26, U27, V28, W29, X30, Y31, Z32, A33, B34, C35, D36, E37, F38, G39, H40, I41, J42, K43, L44, M45, N46, O47, P48, Q49, R50, S51, T52, U53, V54, W55, X56, Y57, Z58, A59, B60, C61, D62, E63, E64, F65, G66, H67, I68, J69, K70, L71, M72, N73, O74, P75, Q76, R77, S78, T79, U80, V81, W82, X83, A84, B85, C86 };
if(require.main === module){
  const v = process.argv.includes("-v"), only = process.argv.find(a => a === "first" || a === "hold-out" || a === "third" || a === "fourth" || a === "fifth" || a === "sixth" || a === "seventh" || a === "eighth" || a === "ninth" || a === "tenth" || a === "eleventh" || a === "twelfth" || a === "thirteenth" || a === "fourteenth" || a === "fifteenth" || a === "sixteenth" || a === "seventeenth" || a === "eighteenth" || a === "nineteenth" || a === "twentieth" || a === "twenty-first" || a === "twenty-second" || a === "twenty-third" || a === "twenty-fourth" || a === "twenty-fifth" || a === "twenty-sixth" || a === "twenty-seventh" || a === "twenty-eighth" || a === "twenty-ninth" || a === "thirtieth" || a === "thirty-first" || a === "thirty-second" || a === "thirty-third" || a === "thirty-fourth" || a === "thirty-fifth" || a === "thirty-sixth" || a === "thirty-seventh" || a === "thirty-eighth" || a === "thirty-ninth" || a === "fortieth" || a === "forty-first" || a === "forty-second" || a === "forty-third" || a === "forty-fourth" || a === "forty-fifth" || a === "forty-sixth" || a === "forty-seventh" || a === "forty-eighth" || a === "forty-ninth" || a === "fiftieth" || a === "fifty-first" || a === "fifty-second" || a === "fifty-third" || a === "fifty-fourth" || a === "fifty-fifth" || a === "fifty-sixth" || a === "fifty-seventh" || a === "fifty-eighth" || a === "fifty-ninth" || a === "sixtieth" || a === "sixty-first" || a === "sixty-second" || a === "sixty-third");
  let wrong = 0, h = 0, n = 0, sj = 0; const parts = [], P = require("../tools/par")(__filename);
  for(const [set, name, key] of [[X, "Exam-style set", "first"], [Y, "Hold-out set", "hold-out"], [Z, "Third set", "third"], [W, "Fourth set", "fourth"], [V, "Fifth set", "fifth"], [U, "Sixth set", "sixth"], [T7, "Seventh set", "seventh"], [S8, "Eighth set", "eighth"], [S9, "Ninth set", "ninth"], [B10, "Tenth set", "tenth"], [E11, "Eleventh set", "eleventh"], [F12, "Twelfth set", "twelfth"], [G13, "Thirteenth set", "thirteenth"], [H14, "Fourteenth set", "fourteenth"], [I15, "Fifteenth set", "fifteenth"], [J16, "Sixteenth set", "sixteenth"], [K17, "Seventeenth set", "seventeenth"], [L18, "Eighteenth set (hold-out)", "eighteenth"], [M19, "Nineteenth set", "nineteenth"], [N20, "Twentieth set", "twentieth"], [O21, "Twenty-first set", "twenty-first"], [P22, "Twenty-second set (hold-out)", "twenty-second"], [Q23, "Twenty-third set", "twenty-third"], [R24, "Twenty-fourth set", "twenty-fourth"], [S25, "Twenty-fifth set", "twenty-fifth"], [T26, "Twenty-sixth set (hold-out)", "twenty-sixth"], [U27, "Twenty-seventh set", "twenty-seventh"], [V28, "Twenty-eighth set", "twenty-eighth"], [W29, "Twenty-ninth set", "twenty-ninth"], [X30, "Thirtieth set (hold-out)", "thirtieth"], [Y31, "Thirty-first set", "thirty-first"], [Z32, "Thirty-second set", "thirty-second"], [A33, "Thirty-third set", "thirty-third"], [B34, "Thirty-fourth set (hold-out)", "thirty-fourth"], [C35, "Thirty-fifth set", "thirty-fifth"], [D36, "Thirty-sixth set", "thirty-sixth"], [E37, "Thirty-seventh set", "thirty-seventh"], [F38, "Thirty-eighth set (hold-out)", "thirty-eighth"], [G39, "Thirty-ninth set", "thirty-ninth"], [H40, "Fortieth set", "fortieth"], [I41, "Forty-first set", "forty-first"], [J42, "Forty-second set (hold-out)", "forty-second"], [K43, "Forty-third set", "forty-third"], [L44, "Forty-fourth set", "forty-fourth"], [M45, "Forty-fifth set", "forty-fifth"], [N46, "Forty-sixth set (hold-out)", "forty-sixth"], [O47, "Forty-seventh set", "forty-seventh"], [P48, "Forty-eighth set", "forty-eighth"], [Q49, "Forty-ninth set", "forty-ninth"], [R50, "Fiftieth set (hold-out)", "fiftieth"], [S51, "Fifty-first set", "fifty-first"], [T52, "Fifty-second set (hold-out)", "fifty-second"], [U53, "Fifty-third set", "fifty-third"], [V54, "Fifty-fourth set (hold-out)", "fifty-fourth"], [W55, "Fifty-fifth set", "fifty-fifth"], [X56, "Fifty-sixth set", "fifty-sixth"], [Y57, "Fifty-seventh set", "fifty-seventh"], [Z58, "Fifty-eighth set (hold-out)", "fifty-eighth"], [A59, "Fifty-ninth set", "fifty-ninth"], [B60, "Sixtieth set", "sixtieth"], [C61, "Sixty-first set", "sixty-first"], [D62, "Sixty-second set (hold-out)", "sixty-second"], [E63, "Sixty-third set (hold-out)", "sixty-third"], [E64, "Sixty-fourth set (hold-out)", "sixty-fourth"], [F65, "Sixty-fifth set (hold-out)", "sixty-fifth"], [G66, "Sixty-sixth set (hold-out)", "sixty-sixth"], [H67, "Sixty-seventh set", "sixty-seventh"], [I68, "Sixty-eighth set", "sixty-eighth"], [J69, "Sixty-ninth set", "sixty-ninth"], [K70, "Seventieth set (hold-out)", "seventieth"], [L71, "Seventy-first set", "seventy-first"], [M72, "Seventy-second set", "seventy-second"], [N73, "Seventy-third set (Danish)", "seventy-third"], [O74, "Seventy-fourth set (hold-out)", "seventy-fourth"], [P75, "Seventy-fifth set (mechanics statements)", "seventy-fifth"], [Q76, "Seventy-sixth set (hold-out, mechanics statements)", "seventy-sixth"], [R77, "Seventy-seventh set (hold-out, gravity and heat devices)", "seventy-seventh"], [S78, "Seventy-eighth set (hold-out, charges in words)", "seventy-eighth"], [T79, "Seventy-ninth set (hold-out, gravity and heat devices)", "seventy-ninth"], [U80, "Eightieth set (hold-out, charges in words)", "eightieth"], [V81, "Eighty-first set (point charges with a Figure line)", "V81"], [W82, "Eighty-second set (point charges with a Figure line)", "W82"], [X83, "Eighty-third set (hold-out, point charges with a Figure line)", "X83"], [A84, "Eighty-fourth set (exam mix)", "A84"], [B85, "Eighty-fifth set (statements, comparisons, symbols)", "B85"], [C86, "Eighty-sixth set (hold-out, exam mix)", "C86"]]){
    const j = sj++;
    if(only && only !== key) continue;
    if(!P.take(j)) continue;
    /* each set's printed lines are kept, so the sets can run on several processes and still print in order */
    const log = console.log, out = []; console.log = (...a) => out.push(a.join(" "));
    let r; try { r = run(v, set, name); } finally { console.log = log; }
    parts.push({ i: j, out, wrong: r.wrong, handled: r.handled, n: r.n });
  }
  const finish = parts => {
    for(const p of parts){ p.out.forEach(l => console.log(l)); wrong += p.wrong; h += p.handled; n += p.n; }
    if(!only) console.log(`All batches: ${h} of ${n} handled (${Math.round(100 * h / n)} %).`);
    if(wrong > (+process.env.MAX_WRONG || Infinity)) process.exit(1);
  };
  if(P.worker) P.send(parts); else P.gather(parts).then(finish);
}
