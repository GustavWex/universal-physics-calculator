/* A third set of exam-style questions written for testing, in the exam's own mix: numbers,
   options written with symbols, statement questions, several correct answers, Danish, and
   questions that cannot be answered without their figure. A figure question counts as handled
   when the calculator says it needs the figure and does not guess.
   node tests/exam_style.js [-v] */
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

module.exports = { X, Y, Z, W, V, U, T7, S8, S9, B10, E11, F12, G13, H14, I15, J16, K17, L18, M19, N20, O21, P22 };
if(require.main === module){
  const v = process.argv.includes("-v"), only = process.argv.find(a => a === "first" || a === "hold-out" || a === "third" || a === "fourth" || a === "fifth" || a === "sixth" || a === "seventh" || a === "eighth" || a === "ninth" || a === "tenth" || a === "eleventh" || a === "twelfth" || a === "thirteenth" || a === "fourteenth" || a === "fifteenth" || a === "sixteenth" || a === "seventeenth" || a === "eighteenth" || a === "nineteenth" || a === "twentieth" || a === "twenty-first" || a === "twenty-second");
  let wrong = 0, h = 0, n = 0;
  for(const [set, name, key] of [[X, "Exam-style set", "first"], [Y, "Hold-out set", "hold-out"], [Z, "Third set", "third"], [W, "Fourth set", "fourth"], [V, "Fifth set", "fifth"], [U, "Sixth set", "sixth"], [T7, "Seventh set", "seventh"], [S8, "Eighth set", "eighth"], [S9, "Ninth set", "ninth"], [B10, "Tenth set", "tenth"], [E11, "Eleventh set", "eleventh"], [F12, "Twelfth set", "twelfth"], [G13, "Thirteenth set", "thirteenth"], [H14, "Fourteenth set", "fourteenth"], [I15, "Fifteenth set", "fifteenth"], [J16, "Sixteenth set", "sixteenth"], [K17, "Seventeenth set", "seventeenth"], [L18, "Eighteenth set (hold-out)", "eighteenth"], [M19, "Nineteenth set", "nineteenth"], [N20, "Twentieth set", "twentieth"], [O21, "Twenty-first set", "twenty-first"], [P22, "Twenty-second set (hold-out)", "twenty-second"]]){
    if(only && only !== key) continue;
    const r = run(v, set, name); wrong += r.wrong; h += r.handled; n += r.n;
  }
  if(!only) console.log(`All batches: ${h} of ${n} handled (${Math.round(100 * h / n)} %).`);
  if(wrong > (+process.env.MAX_WRONG || Infinity)) process.exit(1);
}
