/* One question per formula of the course's Formula Booklet that tools/formulas.js did not list before (chapters "bk-…"),
   with the booklet's own symbols and words. The answer is computed here; the other options are typical slips.
   Usage: node tests/booklet.js [-v] */
"use strict";
const { load } = require("./load"); const app = load();
const V = process.argv.includes("-v");
const g = 9.82, R = 8.314, kB = 1.381e-23, NA = 6.022e23, ke = 8.99e9, e = 1.602e-19, mu0 = 4 * Math.PI * 1e-7, D = Math.PI / 180;
const { sin, cos, sqrt, PI, exp } = Math;
/* [formula, question, symbol, unit, value in that unit, extra wrong factors] */
const Q = [
  ["time of flight from y0", "A ball is thrown from the edge of a roof, 12.0 m above the ground, with speed v0 = 15.0 m/s at an angle of 30° above the horizontal. How long is the ball in the air before it hits the ground?", "t", "s", (15 * sin(30 * D) + sqrt((15 * sin(30 * D)) ** 2 + 2 * g * 12)) / g],
  ["maximal height from y0", "A ball is thrown from a balcony 5.0 m above the ground with speed 14.0 m/s at an angle of 50° above the horizontal. What is the maximal height of the ball above the ground?", "h", "m", 5 + (14 * sin(50 * D)) ** 2 / (2 * g)],
  ["period from ω", "A disc rotates with the constant angular velocity ω = 8.0 rad/s. What is the period of rotation?", "T", "s", 2 * PI / 8],
  ["total acceleration", "A car drives along a curve. At one moment its centripetal acceleration is 3.0 m/s² and its tangential acceleration is 1.6 m/s². What is the magnitude of the total acceleration?", "a", "m/s²", sqrt(9 + 2.56)],
  ["centripetal force from ω", "A 0.40 kg ball moves in a horizontal circle of radius 0.80 m with the angular velocity 6.0 rad/s. What is the magnitude of the centripetal force?", "F", "N", 0.4 * 0.8 * 36],
  ["K from p", "A body with mass 3.0 kg has the momentum p = 12 kg·m/s. What is its kinetic energy?", "K", "J", 24],
  ["work by gravity", "A 4.0 kg stone is moved from a height of 9.0 m to a height of 2.5 m above the ground along a curved path. What is the work done by gravity on the stone?", "W", "J", 4 * g * 6.5],
  ["work by a spring", "A block is fastened to a spring with spring constant k = 250 N/m. What is the work done by the spring on the block when the stretch of the spring changes from x1 = 0.30 m to x2 = 0.10 m?", "W", "J", 0.5 * 250 * (0.09 - 0.01)],
  ["power at an angle", "A sledge is pulled with a force of 80 N at an angle of 35° above the horizontal ground. The sledge moves with the constant speed 1.5 m/s. What is the power delivered by the force?", "P", "W", 80 * 1.5 * cos(35 * D)],
  ["mechanical energy", "A bird with mass 0.60 kg flies with speed 8.0 m/s at a height of 25 m above the ground. What is the mechanical energy of the bird when the potential energy is zero at the ground?", "E", "J", 0.5 * 0.6 * 64 + 0.6 * g * 25],
  ["impulse from velocities", "A 0.50 kg ball moving along the x-axis changes its velocity from 3.0 m/s to 11 m/s in the same direction when it is hit. What is the magnitude of the impulse on the ball?", "J", "N·s", 4],
  ["angle from average ω", "A wheel with constant angular acceleration changes its angular velocity from 4.0 rad/s to 10 rad/s in 5.0 s. Through what angle does the wheel turn in this time?", "θ", "rad", 35],
  ["rolling K", "A wheel with mass 6.0 kg, radius 0.25 m and moment of inertia 0.30 kg·m² rolls without slipping with speed 3.0 m/s. What is the total kinetic energy of the wheel?", "K", "J", 27 + 0.5 * 0.3 * 144],
  ["rotational work", "A flywheel with moment of inertia I = 2.5 kg·m² is sped up from ω1 = 6.0 rad/s to ω2 = 14 rad/s. What is the net work done on the flywheel?", "W", "J", 0.5 * 2.5 * (196 - 36)],
  ["L at an angle", "A particle with mass 0.20 kg has the speed 5.0 m/s. At one moment its distance from the point O is 1.5 m, and the angle between the position vector from O and the velocity is 40°. What is the magnitude of the angular momentum of the particle about O?", "L", "kg·m²/s", 0.2 * 5 * 1.5 * sin(40 * D)],
  ["torque from ΔL", "The angular momentum of a wheel increases from 3.0 kg·m²/s to 15 kg·m²/s in 4.0 s. What is the average net torque on the wheel?", "τ", "N·m", 3],
  ["isochoric p/T", "A gas in a rigid container has the pressure 120 kPa at the temperature 290 K. The gas is heated to 406 K. What is the pressure now?", "p2", "kPa", 168],
  ["isobaric V/T", "An ideal gas is heated at constant pressure from T1 = 300 K to T2 = 420 K. The volume at the start is V1 = 2.0 L. What is the volume after the heating?", "V2", "L", 2.8],
  ["isothermal pV", "An ideal gas is compressed at constant temperature from the volume 6.0 L to the volume 1.5 L. The pressure at the start is 100 kPa. What is the pressure at the end?", "p2", "kPa", 400],
  ["adiabatic T(p)", "Air with γ = 1.40 is compressed adiabatically and reversibly from the pressure 100 kPa and the temperature 300 K to the pressure 700 kPa. What is the temperature after the compression?", "T2", "K", 300 * 7 ** (0.4 / 1.4)],
  ["isobaric W = nRΔT", "2.0 mol of an ideal gas is heated by 50 K at constant pressure. How much work does the gas do?", "W", "J", 2 * R * 50],
  ["mean free path (r, p)", "The molecules of a gas are spheres with radius r = 1.5·10⁻¹⁰ m. The gas has the temperature 300 K and the pressure 1.0·10⁵ Pa. What is the mean free path of the molecules?", "λ", "nm", 1e9 * kB * 300 / (4 * sqrt(2) * PI * 2.25e-20 * 1e5)],
  ["mean free path (N/V)", "A gas has 2.5·10²⁵ molecules per cubic metre. The radius of a molecule is 1.8·10⁻¹⁰ m. What is the mean free path?", "λ", "nm", 1e9 / (4 * sqrt(2) * PI * 1.8e-10 ** 2 * 2.5e25)],
  ["mean free time", "In a gas at 300 K and 1.0·10⁵ Pa the molecules have radius 1.5·10⁻¹⁰ m and rms speed 480 m/s. What is the mean free time between collisions?", "τ", "ns", 1e9 * kB * 300 / (4 * sqrt(2) * PI * 2.25e-20 * 1e5 * 480)],
  ["U with f", "What is the internal energy of 3.0 mol of a diatomic ideal gas with 5 degrees of freedom at the temperature 350 K?", "Eint", "kJ", 2.5 * 3 * R * 350 / 1000],
  ["U with N", "A monatomic ideal gas consists of 4.0·10²³ molecules at the temperature 280 K. What is the internal energy of the gas?", "Eint", "kJ", 1.5 * 4e23 * kB * 280 / 1000],
  ["Cv from f", "A gas has molecules with 7 degrees of freedom. What is its molar heat capacity at constant volume?", "CV", "J/(mol·K)", 3.5 * R],
  ["average speed (m)", "What is the average speed of molecules with mass 5.3·10⁻²⁶ kg in an ideal gas at 300 K?", "v", "m/s", sqrt(8 * kB * 300 / (PI * 5.3e-26))],
  ["most probable speed (m)", "What is the most probable speed of molecules with mass 5.3·10⁻²⁶ kg in an ideal gas at 300 K?", "vp", "m/s", sqrt(2 * kB * 300 / 5.3e-26)],
  ["Maxwell-Boltzmann f(v)", "Nitrogen gas (M = 28.0 g/mol) has the temperature 300 K. What is the value of the Maxwell-Boltzmann distribution f(v) at the speed v = 500 m/s?", "f", "s/km", 1000 * 4 / sqrt(PI) * (0.028 / (2 * R * 300)) ** 1.5 * 25e4 * exp(-0.028 * 25e4 / (2 * R * 300))],
  ["Q = nCpΔT", "How much heat must be added to 1.5 mol of a gas with Cp = 29.1 J/(mol·K) to warm it by 60 K at constant pressure?", "Q", "kJ", 1.5 * 29.1 * 60 / 1000],
  ["Carnot Qc/Qh", "A Carnot engine works between reservoirs at 500 K and 300 K. In each cycle it takes in 800 J of heat from the hot reservoir. How much heat is given off to the cold reservoir in each cycle?", "QC", "J", 480],
  ["COP fridge from heats", "A refrigerator removes 300 J of heat from the cold reservoir and gives off 420 J of heat to the hot reservoir in each cycle. What is its coefficient of performance?", "KR", "", 2.5],
  ["COP heat pump from heats", "A heat pump takes 300 J of heat from the outside air and delivers 420 J of heat to a house in each cycle. What is its coefficient of performance?", "KP", "", 3.5],
  ["line charge density", "A thin rod of length 0.40 m carries the charge 6.0 nC, spread evenly along the rod. What is the linear charge density of the rod?", "λ", "nC/m", 15],
  ["surface charge density", "A plate with area 0.050 m² carries the charge 2.0 μC spread evenly over its surface. What is the surface charge density?", "σ", "μC/m²", 40],
  ["volume charge density", "A charge of 8.0 nC is spread evenly in a volume of 0.0020 m³. What is the volume charge density?", "ρ", "μC/m³", 4],
  ["work between two distances", "Two point charges of 2.0 μC and 3.0 μC are moved from a distance of 0.20 m to a distance of 0.60 m from each other. How much work does the electric force do?", "W", "J", ke * 6e-12 * (5 - 1 / 0.6)],
  ["dipole moment", "An electric dipole consists of the charges +4.0 nC and −4.0 nC separated by 3.0 mm. What is its dipole moment?", "p", "pC·m", 12],
  ["dipole potential", "An electric dipole has the dipole moment p = 5.0·10⁻¹² C·m. What is the electric potential at a point P at the distance 0.10 m from the dipole, when the angle between the dipole moment and the direction to P is 60°?", "V", "V", ke * 5e-12 * 0.5 / 0.01],
  ["dipole torque", "An electric dipole with dipole moment 6.0·10⁻¹² C·m is placed in a uniform electric field of 2.0·10⁵ N/C. The angle between the dipole moment and the field is 30°. What is the magnitude of the torque on the dipole?", "τ", "μN·m", 0.6],
  ["dipole energy", "An electric dipole with dipole moment 6.0·10⁻¹² C·m is placed in a uniform electric field of 2.0·10⁵ N/C. The angle between the dipole moment and the field is 60°. What is the potential energy of the dipole?", "U", "μJ", -0.6],
  ["J = nqv", "The free electrons in a copper wire have the density 8.5·10²⁸ m⁻³ and the drift velocity 0.12 mm/s. What is the current density in the wire?", "J", "A/mm²", 8.5e28 * e * 1.2e-4 / 1e6],
  ["E = ρJ", "The current density in a wire is J = 2.0·10⁶ A/m² and the resistivity is ρ = 1.7·10⁻⁸ Ω·m. What is the electric field in the wire?", "E", "mV/m", 34],
  ["conductivity", "A metal has the resistivity 2.65·10⁻⁸ Ω·m. What is its conductivity?", "σ", "1/(Ω·m)", 1 / 2.65e-8],
  ["ρ(T)", "Copper has the resistivity 1.68·10⁻⁸ Ω·m at 20 °C and the temperature coefficient α = 0.0039 1/K. What is the resistivity at 95 °C?", "ρ", "nΩ·m", 16.8 * (1 + 0.0039 * 75)],
  ["ω = qB/m", "A proton (m = 1.67·10⁻²⁷ kg) moves in a circle perpendicular to a magnetic field of 0.50 T. What is the angular frequency of the motion?", "ω", "rad/s", e * 0.5 / 1.67e-27],
  ["Hall voltage IBl/(neA)", "A conductor with cross-sectional area A = 2.0·10⁻⁶ m² and width l = 2.0 mm between the sides carries the current 10 A perpendicular to a magnetic field of 1.5 T. The density of free electrons is n = 8.5·10²⁸ m⁻³. What is the Hall voltage?", "VH", "μV", 1e6 * 10 * 1.5 * 2e-3 / (8.5e28 * e * 2e-6)],
  ["Hall voltage Blv", "In a Hall probe of width l = 5.0 mm the charge carriers have the drift velocity 0.30 m/s in a magnetic field of 0.80 T perpendicular to the current. What is the Hall voltage?", "VH", "mV", 1.2],
  ["coil on the axis", "A coil with N = 50 turns and radius R = 0.10 m carries the current 2.0 A. What is the magnetic field on the axis of the coil at the distance x = 0.15 m from its centre?", "B", "μT", 1e6 * mu0 * 50 * 2 * 0.01 / (2 * (0.0225 + 0.01) ** 1.5)],
  ["coil energy", "A flat coil with 20 turns and area 0.030 m² carries the current 1.5 A in a uniform magnetic field of 0.40 T. The angle between the field and the normal of the coil is 60°. What is the potential energy of the coil in the field?", "U", "J", -20 * 1.5 * 0.03 * 0.4 * 0.5],
  /* on the older list, but in no single tool's boxes */
  ["ΔS isothermal", "2.0 mol of an ideal gas expands at constant temperature from 3.0 L to 9.0 L. What is the change in entropy of the gas?", "ΔS", "J/K", 2 * R * Math.log(3)],
  ["ΔS isochoric", "1.5 mol of a monatomic ideal gas is heated at constant volume from 300 K to 450 K. What is the change in entropy of the gas?", "ΔS", "J/K", 1.5 * 1.5 * R * Math.log(1.5)],
  ["ΔS isobaric", "1.5 mol of a monatomic ideal gas is heated at constant pressure from 300 K to 450 K. What is the change in entropy of the gas?", "ΔS", "J/K", 1.5 * 2.5 * R * Math.log(1.5)],
  ["R(T)", "A copper wire has the resistance 4.0 Ω at 20 °C. The temperature coefficient is α = 0.0039 1/K. What is the resistance of the wire at 90 °C?", "R", "Ω", 4 * (1 + 0.0039 * 70)],
  ["average emf", "The magnetic flux through each turn of a coil with 200 turns changes by 3.0 mWb in 0.040 s. What is the average induced emf in the coil?", "ε", "V", 15],
  ["charge through a loop", "The magnetic flux through a loop with the resistance 0.50 Ω changes by 2.0 mWb. How much charge flows through the loop?", "Q", "mC", 4],
  ["p = qBr", "A proton moves in a circle with radius 0.20 m perpendicular to a magnetic field of 0.80 T. What is the momentum of the proton?", "p", "kg·m/s", e * 0.8 * 0.2],
  /* from the course review of 2 December 2026 */
  ["capillary rise", "Water with surface tension γ = 0.072 N/m and density 1000 kg/m³ rises in a thin glass tube with radius 0.40 mm. How high does the water rise in the tube?", "h", "cm", 100 * 2 * 0.072 / (1000 * g * 4e-4)],
  ["plate about its centre", "A thin rectangular plate has mass 3.0 kg and sides a = 0.40 m and b = 0.60 m. What is its moment of inertia about an axis through its centre, perpendicular to the plate?", "I", "kg·m²", 3 * (0.16 + 0.36) / 12],
  ["thick hollow cylinder", "A hollow cylinder has mass 5.0 kg, inner radius 0.10 m and outer radius 0.20 m. What is its moment of inertia about its symmetry axis?", "I", "kg·m²", 2.5 * 0.05],
  ["rotational work of a torque", "A constant torque of 12 N·m turns a wheel through an angle of 8.0 rad. How much work does the torque do?", "W", "J", 96],
  ["Carnot fridge COP", "An ideal refrigerator works between 265 K and 295 K. What is its largest possible coefficient of performance?", "KR", "", 265 / 30],
];
const fmt = v => { const s = Number(v.toPrecision(3)); return (Math.abs(s) >= 1e5 ? s.toExponential(2) : String(s)).replace(/e\+?(-?\d+)/, "·10^$1"); };
let n = 0, W = 0; const bad = [];
Q.forEach((q, i) => {
  const fs = [0.5, 0.71, 1, 1.41, 2, 3.2], x = q[4], L = "ABCDEF", rot = i % 3, f2 = rot === 0 ? fs : rot === 1 ? [0.25, 0.5, 0.75, 1, 1.5, 2] : [1, 1.25, 1.57, 2, 3.14, 4];
  const vals = f2.map(f => f * x).sort((a, b) => a - b), key = L[vals.indexOf(x)];
  const text = q[1] + "\n" + vals.map((v, j) => `${L[j]}) ${q[2]} = ${fmt(v)}${q[3] ? " " + q[3] : ""}`).join("\n") + "\nG) Don't know";
  let r = {}; try { r = app.answerOf(app.cleanPaste(text)); } catch(err){ r = { why: err.message }; }
  const got = (r.pick || []).join(""), s = !got ? "-" : got === key ? "R" : "W"; if(s === "R") n++; else bad.push(q[0]); if(s === "W") W++;
  if(V || s !== "R"){ const h = app.rankText(app.splitOptions(app.canonText(app.cleanPaste(text))).stem, app.extractQty(q[1])); console.log(s, q[0].padEnd(28), "key", key, "got", got || "-", "| top", h.slice(0, 3).map(x => x.t.id).join(" "), "|", String(r.how || r.why || "").replace(/<[^>]+>/g, "").slice(0, 90)); }
});
console.log(`Formula Booklet questions: ${n} right, ${W} wrong, ${Q.length - n - W} not answered (of ${Q.length}).`);
