/* Exam-style questions written for testing (not from a real exam). Each answer is computed
   here from the physics; the options are the answer plus typical wrong factors, sorted like
   the exam prints them. node tests/generated.js [first|second] [-v] [topic] */
"use strict";
const { load } = require("./load");
const { predict } = require("./predict");

const g = 9.82, G = 6.674e-11, ke = 8.988e9, e0 = 8.854e-12, mu0 = 4e-7 * Math.PI,
      R = 8.314, qe = 1.602e-19, me = 9.109e-31, mp = 1.673e-27, sSB = 5.67e-8, PI = Math.PI;

/* [topic, question, answer in the printed unit, printed unit] */
const Q = [
  // Kinematics
  ["kin", "A car accelerates uniformly from rest to 100 km/h in 8.0 s. How far does the car travel in this time?", 100 / 3.6 / 2 * 8, "m"],
  ["kin", "A stone is thrown straight up with a speed of 15 m/s. How high above the release point does it rise?", 225 / (2 * g), "m"],
  ["kin", "A ball is kicked horizontally off a 20 m high cliff with a speed of 12 m/s. How far from the foot of the cliff does the ball land?", 12 * Math.sqrt(40 / g), "m"],
  ["kin", "A projectile is launched with a speed of 25 m/s at an angle of 35° above the horizontal from level ground. What is the horizontal range?", 625 * Math.sin(70 * PI / 180) / g, "m"],
  ["kin", "A car drives around a circular track with radius 50 m at a constant speed of 72 km/h. What is the magnitude of the car's acceleration?", 400 / 50, "m/s^2"],
  ["kin", "A train brakes uniformly from 90 km/h to rest over a distance of 500 m. What is the magnitude of the deceleration?", 625 / 1000, "m/s^2"],
  ["kin", "A ball is dropped from rest from a height of 45 m. How long does it take to reach the ground?", Math.sqrt(90 / g), "s"],
  // Forces
  ["for", "A 12 kg box is pulled across a horizontal floor by a horizontal force of 50 N. The coefficient of kinetic friction between box and floor is 0.30. What is the acceleration of the box?", (50 - 0.3 * 12 * g) / 12, "m/s^2"],
  ["for", "A block slides down an incline that makes an angle of 30° with the horizontal. The coefficient of kinetic friction is 0.20. What is the acceleration of the block?", g * (0.5 - 0.2 * Math.cos(PI / 6)), "m/s^2"],
  ["for", "A 70 kg person stands on a bathroom scale in an elevator that accelerates upward at 1.5 m/s^2. What does the scale read?", 70 * (g + 1.5), "N"],
  ["for", "Two masses of 3.0 kg and 5.0 kg hang on either side of a massless, frictionless pulley (Atwood machine). What is the acceleration of the masses?", 2 / 8 * g, "m/s^2"],
  ["for", "A 1200 kg car drives around an unbanked curve with radius 40 m. The coefficient of static friction between tyres and road is 0.80. What is the maximum speed the car can have without skidding?", Math.sqrt(0.8 * g * 40), "m/s"],
  ["for", "A 2.0 kg mass hangs at rest from a vertical spring and stretches it 5.0 cm. What is the spring constant?", 2 * g / 0.05, "N/m"],
  // Energy
  ["en", "A 0.50 kg ball is dropped from a height of 10 m and hits the ground with a speed of 12 m/s. How much mechanical energy was lost to air resistance?", 0.5 * g * 10 - 0.25 * 144, "J"],
  ["en", "A spring with spring constant 800 N/m is compressed 0.15 m and launches a 0.20 kg ball straight up. How high does the ball rise above the release point?", 0.5 * 800 * 0.0225 / (0.2 * g), "m"],
  ["en", "An electric motor lifts a 500 kg elevator 20 m at constant speed in 25 s. What is the power delivered by the motor?", 500 * g * 20 / 25, "W"],
  ["en", "A sled slides on horizontal snow with an initial speed of 6.0 m/s. The coefficient of kinetic friction is 0.10. How far does the sled slide before it stops?", 36 / (2 * 0.1 * g), "m"],
  ["en", "A roller coaster car starts from rest at a height of 30 m. Ignoring friction, what is its speed when it is at a height of 12 m?", Math.sqrt(2 * g * 18), "m/s"],
  // Momentum
  ["mom", "A 1500 kg car moving at 20 m/s collides with a stationary 1000 kg car. The cars stick together. What is their speed just after the collision?", 30000 / 2500, "m/s"],
  ["mom", "A 1500 kg car moving at 20 m/s collides with a stationary 1000 kg car, and the cars stick together. How much kinetic energy is lost in the collision?", (0.5 * 1500 * 400 - 0.5 * 2500 * 144) / 1000, "kJ"],
  ["mom", "A 0.15 kg baseball arrives at 40 m/s and is hit straight back at 50 m/s. What is the magnitude of the impulse on the ball?", 0.15 * 90, "N s"],
  ["mom", "A 10 g bullet is fired into a 2.0 kg block hanging as a ballistic pendulum. The block with the bullet rises 12 cm. What was the speed of the bullet?", 2.01 / 0.01 * Math.sqrt(2 * g * 0.12), "m/s"],
  ["mom", "A 2.0 kg ball moving at 3.0 m/s makes a perfectly elastic head-on collision with a stationary 1.0 kg ball. What is the speed of the 1.0 kg ball after the collision?", 2 * 2 / 3 * 3, "m/s"],
  // Rotation
  ["rot", "A solid disk with mass 4.0 kg and radius 0.25 m spins at 300 rpm about its axis. What is its rotational kinetic energy?", 0.5 * 0.5 * 4 * 0.0625 * (300 * 2 * PI / 60) ** 2, "J"],
  ["rot", "A solid sphere rolls without slipping from rest down a ramp, dropping a height of 2.0 m. What is its speed at the bottom?", Math.sqrt(10 / 7 * g * 2), "m/s"],
  ["rot", "A force of 40 N is applied perpendicular to the rim of a wheel at 0.30 m from the axis. The moment of inertia of the wheel is 0.60 kg m^2. What is the angular acceleration?", 12 / 0.6, "rad/s^2"],
  ["rot", "A figure skater spins at 2.0 rev/s with moment of inertia 4.0 kg m^2. She pulls in her arms so the moment of inertia becomes 1.6 kg m^2. What is her new rate of rotation?", 2 * 4 / 1.6, "rev/s"],
  ["rot", "A thin uniform rod with length 1.2 m and mass 2.0 kg is pivoted about one end. What is its moment of inertia about the pivot?", 2 * 1.44 / 3, "kg m^2"],
  ["rot", "A wheel spinning at 1200 rpm slows down uniformly and stops in 15 s. What is the magnitude of its angular acceleration?", 1200 * 2 * PI / 60 / 15, "rad/s^2"],
  // Oscillations and fluids
  ["osc", "A 0.40 kg mass oscillates on a spring with spring constant 160 N/m. What is the period of the oscillation?", 2 * PI * Math.sqrt(0.4 / 160), "s"],
  ["osc", "What is the period of a simple pendulum with length 0.80 m?", 2 * PI * Math.sqrt(0.8 / g), "s"],
  ["osc", "A 0.50 kg mass on a spring with spring constant 200 N/m oscillates with amplitude 5.0 cm. What is the maximum speed of the mass?", 0.05 * 20, "m/s"],
  ["flu", "What is the gauge pressure at a depth of 25 m in sea water with density 1025 kg/m^3?", 1025 * g * 25 / 1000, "kPa"],
  ["flu", "Water flows at 2.0 m/s through a pipe with diameter 4.0 cm, which narrows to a diameter of 2.0 cm. What is the speed of the water in the narrow part?", 8, "m/s"],
  ["flu", "Water flows out of a small hole in the side of a large open tank, 3.0 m below the water surface. What is the speed of the water leaving the hole?", Math.sqrt(2 * g * 3), "m/s"],
  ["flu", "A 0.30 kg piece of metal with density 7800 kg/m^3 is completely submerged in water (density 1000 kg/m^3). What is the buoyant force on it?", 0.3 / 7800 * 1000 * g, "N"],
  // Gravity
  ["grav", "A satellite moves in a circular orbit 500 km above the Earth's surface. What is its orbital period? (Earth: mass 5.97×10^24 kg, radius 6.37×10^6 m)", 2 * PI * Math.sqrt(6.87e6 ** 3 / (G * 5.97e24)) / 60, "min"],
  ["grav", "What is the escape speed from the surface of the Moon? The Moon has mass 7.35×10^22 kg and radius 1.74×10^6 m.", Math.sqrt(2 * G * 7.35e22 / 1.74e6) / 1000, "km/s"],
  ["grav", "A planet has mass 1.2×10^25 kg and radius 9.6×10^6 m. What is the gravitational acceleration at its surface?", G * 1.2e25 / 9.6e6 ** 2, "m/s^2"],
  ["grav", "What is the gravitational force between two 1000 kg spheres whose centres are 2.0 m apart?", G * 1e6 / 4 * 1e6, "µN"],
  // Heat
  ["heat", "How much energy is needed to heat 2.0 kg of water from 20 °C to 80 °C?", 4186 * 2 * 60 / 1000, "kJ"],
  ["heat", "How much energy is needed to melt 0.50 kg of ice at 0 °C?", 334 * 0.5, "kJ"],
  ["heat", "A 1.5 kW electric kettle heats 1.2 kg of water from 15 °C to 100 °C. How long does it take, assuming all the electric energy goes into the water?", 4186 * 1.2 * 85 / 1500 / 60, "min"],
  ["heat", "A 200 g piece of aluminium at 90 °C is dropped into 500 g of water at 20 °C. What is the final temperature? Ignore heat loss to the surroundings.", (0.2 * 900 * 90 + 0.5 * 4186 * 20) / (0.2 * 900 + 0.5 * 4186), "°C"],
  ["heat", "A 25 m long steel rail (linear expansion coefficient 12×10^-6 K^-1) is heated by 40 K. How much longer does it become?", 25 * 12e-6 * 40 * 1000, "mm"],
  ["heat", "A glass window has area 1.2 m^2 and thickness 4.0 mm. The thermal conductivity of glass is 0.84 W/(m K). The temperature difference across the glass is 15 K. What is the rate of heat conduction through the window?", 0.84 * 1.2 * 15 / 0.004, "W"],
  ["heat", "A surface with area 0.50 m^2 and emissivity 0.90 has a temperature of 400 K. What power does it radiate?", 0.9 * sSB * 0.5 * 400 ** 4, "W"],
  // Gases
  ["gas", "2.0 mol of an ideal gas at 300 K occupies a volume of 0.010 m^3. What is the pressure of the gas?", 2 * R * 300 / 0.01 / 1000, "kPa"],
  ["gas", "0.50 mol of an ideal gas is compressed isothermally at 300 K from 3.0 L to 1.0 L. How much work is done on the gas?", 0.5 * R * 300 * Math.log(3), "J"],
  ["gas", "1.0 mol of a monatomic ideal gas is heated at constant volume from 300 K to 400 K. How much heat is added to the gas?", 1.5 * R * 100, "J"],
  ["gas", "2.0 mol of a diatomic ideal gas is heated at constant pressure, raising its temperature by 50 K. How much heat is added?", 3.5 * R * 2 * 50, "J"],
  ["gas", "Air (diatomic ideal gas, γ = 1.4) at 20 °C is compressed adiabatically to half its volume. What is the final temperature?", 293.15 * 2 ** 0.4 - 273.15, "°C"],
  ["gas", "What is the rms speed of nitrogen molecules (molar mass 28 g/mol) at 300 K?", Math.sqrt(3 * R * 300 / 0.028), "m/s"],
  // Engines and entropy
  ["eng", "A Carnot engine works between reservoirs at 500 K and 300 K. What is its efficiency?", 40, "%"],
  ["eng", "A heat engine with efficiency 25 % delivers a mechanical power of 500 W. At what rate does it reject heat to the cold reservoir?", 1500, "W"],
  ["eng", "A refrigerator with a coefficient of performance of 3.5 removes 700 J of heat from the inside per cycle. How much work is needed per cycle?", 200, "J"],
  ["eng", "1.0 kg of water at 0 °C freezes to ice at 0 °C. What is the entropy change of the water?", -334000 / 273.15, "J/K"],
  ["eng", "2.0 mol of an ideal gas expands isothermally to twice its volume. What is the entropy change of the gas?", 2 * R * Math.log(2), "J/K"],
  // Electric
  ["el", "Two point charges of 3.0 µC and -5.0 µC are 0.20 m apart. What is the magnitude of the electric force between them?", ke * 15e-12 / 0.04, "N"],
  ["el", "What is the magnitude of the electric field 0.30 m from a point charge of 4.0 nC?", ke * 4e-9 / 0.09, "N/C"],
  ["el", "An electron starts from rest and is accelerated through a potential difference of 500 V. What is its final speed?", Math.sqrt(2 * qe * 500 / me) / 1e6, "×10^6 m/s"],
  ["el", "A parallel-plate capacitor has plates with area 0.020 m^2 separated by 1.0 mm of air. What is its capacitance?", e0 * 0.02 / 0.001 * 1e12, "pF"],
  ["el", "A proton is placed in a uniform electric field of 2000 N/C. What is the magnitude of its acceleration?", qe * 2000 / mp / 1e11, "×10^11 m/s^2"],
  ["el", "What is the electric potential 0.50 m from a point charge of 2.0 µC?", ke * 2e-6 / 0.5 / 1000, "kV"],
  // Circuits
  ["cir", "A copper wire is 10 m long and has a diameter of 1.0 mm. The resistivity of copper is 1.68×10^-8 Ω m. What is the resistance of the wire?", 1.68e-8 * 10 / (PI * 0.0005 ** 2), "Ω"],
  ["cir", "Three resistors of 4.0 Ω, 6.0 Ω and 12 Ω are connected in parallel. What is the equivalent resistance?", 2, "Ω"],
  ["cir", "A battery with emf 9.0 V and internal resistance 0.50 Ω is connected to a 4.0 Ω resistor. What is the current?", 2, "A"],
  ["cir", "A light bulb uses 60 W when connected to 230 V. What is its resistance?", 230 * 230 / 60, "Ω"],
  // Magnetism
  ["mag", "A proton moves at 2.0×10^6 m/s perpendicular to a uniform magnetic field of 0.50 T. What is the radius of its circular path?", mp * 2e6 / (qe * 0.5) * 100, "cm"],
  ["mag", "A long straight wire carries a current of 15 A. What is the magnetic field 5.0 cm from the wire?", mu0 * 15 / (2 * PI * 0.05) * 1e6, "µT"],
  ["mag", "A solenoid is 0.25 m long and has 500 turns. It carries a current of 2.0 A. What is the magnetic field inside it?", mu0 * 2000 * 2 * 1000, "mT"],
  ["mag", "A 0.40 m long straight wire carries a current of 3.0 A perpendicular to a uniform magnetic field of 0.80 T. What is the magnitude of the force on the wire?", 0.4 * 3 * 0.8, "N"],
  // Induction
  ["ind", "A 0.50 m long metal rod moves at 4.0 m/s perpendicular to a uniform magnetic field of 0.30 T. What emf is induced between the ends of the rod?", 0.6, "V"],
  ["ind", "A coil with 200 turns and area 0.010 m^2 is perpendicular to a magnetic field that increases uniformly from 0 to 0.50 T in 0.10 s. What is the magnitude of the induced emf?", 10, "V"],
  ["ind", "A generator coil has 100 turns and area 0.020 m^2 and rotates at 50 Hz in a magnetic field of 0.40 T. What is the peak emf?", 100 * 0.02 * 0.4 * 2 * PI * 50, "V"],
  ["ind", "An ideal transformer has 1000 turns on the primary and 50 turns on the secondary. The primary voltage is 230 V. What is the secondary voltage?", 11.5, "V"],
];

/* A second set written after the fixes for the first, to check that they generalise. */
const H = [
  ["kin", "A cyclist rides at a constant 18 km/h. How long does it take to cover 3.0 km?", 3000 / 5 / 60, "min"],
  ["kin", "A car moving at 30 m/s brakes with a constant deceleration of 6.0 m/s^2. What is the braking distance?", 900 / 12, "m"],
  ["kin", "A stone is thrown horizontally at 8.0 m/s from a bridge 15 m above the water. With what speed does it hit the water?", Math.sqrt(64 + 2 * g * 15), "m/s"],
  ["kin", "En bil accelererer jævnt fra hvile til 50 km/h på 6,0 s. Hvad er bilens acceleration?", 50 / 3.6 / 6, "m/s^2"],
  ["kin", "A ball is thrown vertically upward and comes back to the thrower's hand 3.0 s later. What was its initial speed?", g * 1.5, "m/s"],
  ["for", "A 5.0 kg box rests on a 25° incline, held in place by static friction. What is the magnitude of the friction force?", 5 * g * Math.sin(25 * PI / 180), "N"],
  ["for", "A 900 kg car accelerates uniformly from rest to 27 m/s in 9.0 s. What is the net force on the car?", 900 * 3, "N"],
  ["for", "A 1200 kg elevator is moving downward and slowing down with an acceleration of magnitude 2.0 m/s^2. What is the tension in the cable?", 1200 * (g + 2), "N"],
  ["for", "A curve with radius 120 m is banked so that cars driving at 25 m/s need no friction. What is the banking angle?", Math.atan(625 / (120 * g)) * 180 / PI, "°"],
  ["en", "A 60 kg skier starts from rest and slides down a frictionless slope, descending a vertical height of 20 m. What is her speed at the bottom?", Math.sqrt(2 * g * 20), "m/s"],
  ["en", "A 1500 kg car travels at 90 km/h. What is its kinetic energy?", 0.5 * 1500 * 625 / 1000, "kJ"],
  ["en", "A 75 kg person climbs a staircase 12 m high in 20 s. What is the average power needed to lift the body?", 75 * g * 12 / 20, "W"],
  ["en", "A spring with spring constant 250 N/m is stretched 8.0 cm from equilibrium. How much elastic potential energy is stored in the spring?", 0.5 * 250 * 0.0064, "J"],
  ["mom", "A 60 kg astronaut at rest in space throws a 2.0 kg tool away at 6.0 m/s. What is the astronaut's recoil speed?", 12 / 60, "m/s"],
  ["mom", "A 0.20 kg ball hits a wall at 10 m/s and bounces straight back at 8.0 m/s. The contact time is 0.050 s. What is the magnitude of the average force on the ball?", 0.2 * 18 / 0.05, "N"],
  ["rot", "A merry-go-round starts from rest and reaches 0.50 rev/s in 10 s. What is its angular acceleration?", PI / 10, "rad/s^2"],
  ["rot", "A thin-walled hollow cylinder rolls without slipping from rest down an incline, dropping a height of 1.5 m. What is its speed at the bottom?", Math.sqrt(g * 1.5), "m/s"],
  ["rot", "What is the moment of inertia of a solid sphere with mass 5.0 kg and radius 0.10 m about an axis through its centre?", 0.4 * 5 * 0.01, "kg m^2"],
  ["osc", "A simple pendulum has a period of 2.0 s. What is its length?", g * 4 / (4 * PI * PI), "m"],
  ["osc", "A mass on a spring with spring constant 120 N/m oscillates with frequency 2.5 Hz. What is the mass?", 120 / (2 * PI * 2.5) ** 2, "kg"],
  ["flu", "A wooden block with density 650 kg/m^3 floats in water. What fraction of its volume is under water?", 65, "%"],
  ["flu", "Water flows at 0.50 m/s through a hose with cross-sectional area 3.0 cm^2. What is the volume flow rate?", 0.5 * 3e-4 * 1000, "L/s"],
  ["grav", "What is the orbital speed of a satellite in a circular orbit of radius 8.0×10^6 m around the Earth (mass 5.97×10^24 kg)?", Math.sqrt(G * 5.97e24 / 8e6) / 1000, "km/s"],
  ["grav", "What is the gravitational acceleration 1000 km above the Earth's surface? (Earth: mass 5.97×10^24 kg, radius 6.37×10^6 m)", G * 5.97e24 / 7.37e6 ** 2, "m/s^2"],
  ["heat", "How much heat is needed to turn 0.20 kg of water at 100 °C into steam at 100 °C?", 2256 * 0.2, "kJ"],
  ["heat", "An aluminium rod is 2.0 m long at 20 °C. How much longer is it at 120 °C? The linear expansion coefficient is 23×10^-6 K^-1.", 2 * 23e-6 * 100 * 1000, "mm"],
  ["heat", "0.30 kg of copper (specific heat 387 J/(kg K)) cools from 200 °C to 25 °C. How much heat does it give off?", 0.3 * 387 * 175 / 1000, "kJ"],
  ["gas", "A gas in a closed rigid container has a pressure of 200 kPa at 27 °C. It is heated to 127 °C. What is the new pressure?", 200 * 400.15 / 300.15, "kPa"],
  ["gas", "How many moles of an ideal gas are in a 50 L container at 150 kPa and 20 °C?", 150000 * 0.05 / (R * 293.15), "mol"],
  ["gas", "An ideal gas expands at a constant pressure of 100 kPa from 10 L to 30 L. How much work is done by the gas?", 100000 * 0.02, "J"],
  ["eng", "A heat pump with a coefficient of performance of 4.0 delivers 12 kW of heat to a house. What electric power does it use?", 3, "kW"],
  ["eng", "What is the maximum possible efficiency of a heat engine working between 600 °C and 30 °C?", (1 - 303.15 / 873.15) * 100, "%"],
  ["eng", "500 J of heat flows from a reservoir at 400 K to a reservoir at 300 K. What is the total entropy change of the two reservoirs?", 500 / 300 - 500 / 400, "J/K"],
  ["el", "Two identical point charges of 2.0 µC are 5.0 cm apart. What is the magnitude of the force between them?", ke * 4e-12 / 0.0025, "N"],
  ["el", "A uniform electric field of 500 V/m exists between two parallel plates 4.0 cm apart. What is the potential difference between the plates?", 20, "V"],
  ["el", "A 10 µF capacitor is charged to 12 V. How much charge is stored on it?", 120, "µC"],
  ["cir", "A 2.0 kW heater is connected to 230 V. What current does it draw?", 2000 / 230, "A"],
  ["cir", "Two resistors of 30 Ω and 60 Ω are connected in series to an ideal 12 V battery. What is the current?", 12 / 90 * 1000, "mA"],
  ["mag", "An electron moves at 3.0×10^7 m/s perpendicular to a uniform magnetic field of 2.0 mT. What is the radius of its path?", me * 3e7 / (qe * 0.002) * 100, "cm"],
  ["mag", "Two long parallel wires 10 cm apart each carry a current of 20 A. What is the magnitude of the force per metre between them?", mu0 * 400 / (2 * PI * 0.1) * 1000, "mN/m"],
  ["ind", "A square loop with side 20 cm lies perpendicular to a magnetic field that decreases from 0.80 T to 0.20 T in 0.30 s. What is the magnitude of the induced emf?", 0.04 * 0.6 / 0.3 * 1000, "mV"],
  ["ind", "A 1.2 m long rod slides at 5.0 m/s along rails in a uniform 0.25 T field perpendicular to the rails. The circuit has a resistance of 3.0 Ω. What current flows?", 1.2 * 5 * 0.25 / 3, "A"],
];

const FACT = [1, 0.5, 2, 0.71, 1.41, 3];       // the answer and five typical slips
function fmt(v){
  const a = Math.abs(v), d = a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3;
  return v.toFixed(Math.max(0, d)).replace(/\.0+$/, "") === "-0" ? "0" : v.toFixed(d);
}
function build(q, i){
  const [topic, text, ans, unit] = q;
  let vals = FACT.map((f, j) => ({ v: ans * f, ok: j === 0 }));
  vals.sort((a, b) => a.v - b.v);
  const L = "ABCDEF";
  const opts = vals.map((o, j) => L[j] + ") " + fmt(o.v) + " " + unit.replace("^2", "²").replace("^3", "³").replace("^-1", "⁻¹"));
  return { n: i + 1, topic, text: text + "\n" + opts.join("\n"), key: [L[vals.findIndex(o => o.ok)]], ans };
}
const QS = Q.map(build), HS = H.map(build);
module.exports = { QS, HS };

function runSet(app, set, name, verbose, only){
  let s = { right: 0, wrong: 0, none: 0 }, rows = [], byTopic = {};
  for(const q of set){
    if(only && q.topic !== only) continue;
    let p; try { p = predict(app, q.text, "single"); } catch(e){ p = { why: "error: " + e.message }; }
    const t = byTopic[q.topic] || (byTopic[q.topic] = { right: 0, n: 0 });
    t.n++;
    let res;
    if(!p.pick){ s.none++; res = "  -   " + p.why + (p.tools ? " [" + p.tools.join(",") + "]" : p.tool ? " [" + p.tool + "]" : ""); }
    else if(p.pick[0] === q.key[0]){ s.right++; t.right++; res = " OK   (" + p.tool + ", " + Math.round(100 * p.conf) + " %)"; }
    else { s.wrong++; res = "WRONG picked " + p.pick[0] + " key " + q.key[0] + " (" + p.tool + ", " + Math.round(100 * p.conf) + " %)"; }
    rows.push("Q" + String(q.n).padEnd(3) + q.topic.padEnd(5) + res + "  " + q.text.split("\n")[0].slice(0, 70));
  }
  if(verbose) console.log(rows.join("\n"));
  console.log(Object.entries(byTopic).map(([k, v]) => k + " " + v.right + "/" + v.n).join("  "));
  console.log(`${name}: ${s.right} right, ${s.wrong} wrong, ${s.none} not answered (of ${s.right + s.wrong + s.none}).`);
  return s;
}
if(require.main === module){
  const app = load();
  const args = process.argv.slice(2), verbose = args.includes("-v"), words = args.filter(a => !a.startsWith("-"));
  const which = words.find(w => w === "first" || w === "second"), only = words.find(w => w !== "first" && w !== "second");
  let wrong = 0;
  if(which !== "second") wrong += runSet(app, QS, "First set", verbose, only).wrong;
  if(which !== "first") wrong += runSet(app, HS, "Second set", verbose, only).wrong;
  if(wrong > (+process.env.MAX_WRONG || Infinity)) process.exit(1);
}
