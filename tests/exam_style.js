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
module.exports = { X, Y, Z };
if(require.main === module){
  const v = process.argv.includes("-v"), only = process.argv.find(a => a === "first" || a === "hold-out" || a === "third");
  let wrong = 0, h = 0, n = 0;
  for(const [set, name, key] of [[X, "Exam-style set", "first"], [Y, "Hold-out set", "hold-out"], [Z, "Third set", "third"]]){
    if(only && only !== key) continue;
    const r = run(v, set, name); wrong += r.wrong; h += r.handled; n += r.n;
  }
  if(!only) console.log(`All three: ${h} of ${n} handled (${Math.round(100 * h / n)} %).`);
  if(wrong > (+process.env.MAX_WRONG || Infinity)) process.exit(1);
}
