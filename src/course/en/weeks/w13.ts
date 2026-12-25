import type { WeekContent } from "../../types";
import { FIG_GEARS } from "../figs";

/** LC26 combustion engine curve (naturally aspirated torque × (1 + boost pressure)), from the car's data */
const ICE: [number, number][] = [[5000, 0], [6000, 0], [7000, 0], [8000, 0], [9000, 0], [10000, 0], [10500, 0], [11000, 0], [11500, 0], [12000, 0], [12500, 0], [13000, 0]];
const NA: [number, number][] = [[4500, 115.3], [5296, 128.5], [6359, 129.4], [6961, 132], [7453, 133.8], [8024, 134.6], [8500, 137.3], [9166, 139], [11528, 140.8], [11972, 139.9], [12500, 140.8], [13082, 136.4], [13558, 140.8]];
const BOOST: [number, number][] = [[4500, 0.9], [5500, 1.6], [6000, 1.8], [7000, 2.2], [10500, 2.2], [12000, 2], [13000, 1.5]];
const lut = (t: [number, number][], x: number) => {
  if (x <= t[0][0]) return t[0][1];
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return t[i - 1][1] + ((x - t[i - 1][0]) / (t[i][0] - t[i - 1][0])) * (t[i][1] - t[i - 1][1]);
  return t[t.length - 1][1];
};
for (const p of ICE) p[1] = lut(NA, p[0]) * (1 + lut(BOOST, p[0]));

function engineFig(): string {
  const X0 = 60, X1 = 596, Y0 = 20, Y1 = 200;
  const x = (r: number) => X0 + ((r - 5000) / 8000) * (X1 - X0);
  const yT = (t: number) => Y1 - (t / 500) * (Y1 - Y0);
  const yP = (p: number) => Y1 - (p / 600) * (Y1 - Y0);
  const torque = ICE.map(([r, t]) => `${x(r).toFixed(1)},${yT(t).toFixed(1)}`).join(" ");
  const power = ICE.map(([r, t]) => `${x(r).toFixed(1)},${yP((t * r * 2 * Math.PI) / 60 / 1000).toFixed(1)}`).join(" ");
  const xt = [5000, 7000, 9000, 11000, 13000].map((r) => `<text x="${x(r)}" y="216" fill="#6d7079" font-size="10" text-anchor="middle">${r / 1000}k</text>`).join("");
  const grid = [0, 200, 400].map((t) => `<line x1="${X0}" y1="${yT(t)}" x2="${X1}" y2="${yT(t)}" stroke="#2a2d35"/><text x="${X0 - 6}" y="${yT(t) + 4}" fill="#6d7079" font-size="10" text-anchor="end">${t}</text>`).join("");
  return `<figure><svg viewBox="0 0 640 232" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">${grid}${xt}
<polyline points="${torque}" fill="none" stroke="#338ced" stroke-width="2"/><polyline points="${power}" fill="none" stroke="#e76624" stroke-width="2"/>
<line x1="${x(12000)}" y1="20" x2="${x(12000)}" y2="200" stroke="#3a3e48" stroke-dasharray="3 3"/><text x="${x(12000) - 4}" y="196" fill="#e8e9ec" font-size="11" text-anchor="end">shift ≈ 12,000 rpm</text>
${[0, 200, 400, 600].map((p) => `<text x="${X1 + 6}" y="${yP(p) + 4}" fill="#e76624" font-size="10">${p}</text>`).join("")}
<text x="8" y="14" fill="#338ced" font-size="11">Torque (N·m), left scale</text><text x="636" y="14" fill="#e76624" font-size="11" text-anchor="end">Power (kW), right scale</text>
<text x="330" y="230" fill="#9a9ca5" font-size="10" text-anchor="middle">rpm</text></svg>
<figcaption>LC26 combustion engine (without the electric part), calculated from the car's tables: naturally aspirated torque multiplied by (1 + boost pressure). Torque is almost flat between 7000 and 10,500 rpm; power keeps rising to its maximum, about 527 kW, around 12,000 rpm.</figcaption></figure>`;
}
const FIG_ENGINE = engineFig();

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w13-s1",
      title: "Torque, power and the engine curve",
      concept: `
So far you have mostly looked at braking zones and corners. This week you look at what pushes the car: the **engine**, the **gears** and the **electrical energy**. In 2026 half of an F1 car's power is electric, so energy management is an engineering job in its own right.

## Torque and power

- **Torque** (N·m): the turning force the engine produces. It is what you feel as "push".
- **Power** (W): torque times rotational speed. It is what decides acceleration at high speed and top speed.

$$P = T \\cdot \\omega = T \\cdot \\frac{2\\pi\\, n}{60}$$

with $n$ in rpm. An engine with lots of torque at low rpm pulls hard out of slow corners; an engine with lots of power at the top end wins on the straights.

## The LC26 engine curve

${FIG_ENGINE}

<div class="example">

**Power at 12,000 rpm.** The naturally aspirated torque is 139.9 N·m and the boost pressure 2.0 bar, so the torque is $139.9 \\times (1 + 2.0) = 420$ N·m.

$$P = 420 \\times \\frac{2\\pi \\times 12\\,000}{60} = 420 \\times 1257 = 527\\ \\text{kW}\\ (\\approx 717\\ \\text{PS})$$

At 10,500 rpm: 448 N·m but only 493 kW. **That's why the car shifts up around 12,000 rpm**: that is where peak power is. Past that point, the turbo blows less and power drops.

</div>

## Power and acceleration

On a straight, all the power that reaches the wheels is split between accelerating the car and overcoming the air:

$$P_{\\text{wheels}} = m\\, a\\, v + F_{\\text{air}}\\, v + F_{\\text{rolling}}\\, v$$

At low speed almost all the power accelerates the car (but the limit is usually **grip**: the wheels spin). At high speed the air eats almost all of it. In week 6 you saw that the LC26 stops being traction-limited around **190 km/h**: from there on, the limit is power.

## What you see in the telemetry

- **rpm**: a sawtooth on every straight, from about 9000-10,000 rpm after each shift up to about 12,000.
- **Gear**: steps.
- **Throttle at 100 %** and longitudinal acceleration that falls as speed rises: less acceleration with the same power, because $a \\approx P/(m v)$ and the air pushes back harder.
`,
      video: {
        watch: ["The formula P = T·ω.", "Why you shift near peak power and not peak torque.", "What an engine curve is."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**, lap **A**, and look at the straight between T3 and T4 (1350-2190 m).",
          "In the **Driving** group, look at **rpm** and **gear**: at what rpm does it shift up? What does it drop to after the shift?",
          "Look at the **longitudinal acceleration**: how does it change as speed rises?",
          "Calculate the combustion engine's power at 9000 rpm with a torque of 139 × (1 + 2.2) N·m.",
        ],
      },
      checks: [
        { q: "Power with 420 N·m at 12,000 rpm:", kind: "number", answer: 527, tol: 8, unit: "kW", why: "420 × 2π × 12,000 / 60 = 527 kW." },
        { q: "Power at 9000 rpm with a torque of 139 × (1 + 2.2) N·m:", kind: "number", answer: 419, tol: 8, unit: "kW", why: "445 N·m × 942 rad/s = 419 kW." },
        { q: "At what rpm does the LC26 shift up (approximately)?", kind: "number", answer: 12000, tol: 400, unit: "rpm", why: "Around 12,000 rpm, where power peaks." },
        { q: "Why does acceleration drop as speed rises with the throttle flat out?", kind: "choice", options: ["The engine breaks", "a ≈ P/(m·v) and the air pushes back harder", "The driver lifts"], answer: 1, why: "With the same power, more speed means less force." },
      ],
      quiz: [
        { q: "P = ...", options: ["T/ω", "T·ω", "T + ω", "T²"], answer: 1, why: "Torque times angular velocity." },
        { q: "You shift up near...", options: ["Peak torque", "Peak power", "Idle", "Always the rev limiter"], answer: 1, why: "Peak power = maximum force at the wheel at that speed." },
        { q: "At high speed, power goes mostly into...", options: ["Accelerating", "Overcoming the air", "Braking", "The gearbox"], answer: 1, why: "F_air grows with v²." },
      ],
      cards: [
        { front: "Power", back: "P = T·ω = T·2πn/60" },
        { front: "LC26 combustion engine", back: "Peak ~527 kW at 12,000 rpm (420 N·m). Shifts up around 12,000 rpm." },
        { front: "Wheel power on a straight", back: "P = m·a·v + F_air·v + F_rolling·v" },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w13-s2",
      title: "Gear ratios",
      concept: `
The engine runs between about 9000 and 12,500 rpm when the car is going fast, but the wheels turn from almost 0 to over 2500 rpm. The **gearbox** connects the two.

## From rpm to speed

$$v = \\frac{2\\pi\\, n}{60} \\cdot \\frac{r_{\\text{wheel}}}{i_{\\text{gear}} \\cdot i_{\\text{final}}}$$

- $i_{\\text{gear}}$: the ratio of each gear. On the LC26: 2.97 (1st), 2.40, 2.03, 1.72, 1.48, 1.28, 1.11 and 0.97 (8th).
- $i_{\\text{final}}$: the final drive, 4.75.
- $r_{\\text{wheel}}$: the radius of the rear wheel.

And the force at the wheel, the other way round:

$$F_{\\text{wheel}} = \\frac{T_{\\text{engine}} \\cdot i_{\\text{gear}} \\cdot i_{\\text{final}} \\cdot \\eta}{r_{\\text{wheel}}}$$

A short gear (high ratio) multiplies the torque: lots of force, little speed. A long one does the opposite.

## The LC26 gears, measured

${FIG_GEARS}

Dividing speed by rpm in each gear (reference lap):

| Gear | km/h per 1000 rpm | Speed at 12,000 rpm |
|---|---|---|
| 1st | 9.3 | 111 km/h |
| 2nd | 11.5 | 138 km/h |
| 3rd | 13.6 | 163 km/h |
| 4th | 16.2 | 194 km/h |
| 5th | 18.8 | 226 km/h |
| 6th | 21.9 | 263 km/h |
| 7th | 25.3 | 303 km/h |
| 8th | 29.1 | 349 km/h |

<div class="example">

**Checking with the formula.** In 8th: $i = 0.9667 \\times 4.75 = 4.59$. At 1000 rpm, the engine turns at 104.7 rad/s and the wheel at $104.7/4.59 = 22.8$ rad/s. With 29.1 km/h = 8.08 m/s:

$$r = \\frac{8.08}{22.8} = 0.354\\ \\text{m}$$

A wheel radius of about 35 cm: it matches an 18-inch F1 tire (about 72 cm in diameter).

</div>

## Choosing the gears

The engineer wants two things that clash:

1. **Top gear** has to reach top speed **near peak power** (not before, because it would hit the rev limiter; nor much later, because there would be gear to spare).
2. **The intermediate gears** have to be **close together**, so the engine always drops near its sweet spot after each shift.

At RISE, the LC26 reaches **314 km/h in 8th at about 10,800 rpm**: it doesn't reach peak power. There is gear to spare: 8th is a bit **long** for this circuit (designed for faster tracks). In current F1 the ratios are fixed for the whole season, so teams choose a compromise.

## The rpm drop on a shift

$$\\frac{n_{\\text{after}}}{n_{\\text{before}}} = \\frac{i_{\\text{gear}+1}}{i_{\\text{gear}}}$$

From 3rd to 4th: $1.7155/2.0334 = 0.84$. Shifting at 12,000 rpm, the engine drops to about 10,100 rpm.
`,
      video: {
        watch: ["What a seamless-shift gearbox is.", "Why the ratios are fixed for the whole season.", "How gears are chosen for a circuit."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**, lap **A**. Pick three points on the main straight and note speed, rpm and gear.",
          "Calculate the km/h per 1000 rpm for each gear and compare them with the table.",
          "Find the lap's maximum speed: in which gear and at what rpm?",
          "Check how much the rpm drop on the shift from 3rd to 4th.",
        ],
      },
      checks: [
        { q: "Speed in 4th at 11,000 rpm (16.2 km/h per 1000 rpm):", kind: "number", answer: 178, tol: 2, unit: "km/h", why: "16.2 × 11 = 178 km/h." },
        { q: "If you shift from 5th to 6th at 12,000 rpm, what rpm does the engine drop to? (1.48 → 1.28)", kind: "number", answer: 10380, tol: 100, unit: "rpm", why: "12,000 × 1.28/1.48 = 10,378 rpm." },
        { q: "At what rpm is the engine running at top speed at RISE?", kind: "number", answer: 10800, tol: 200, unit: "rpm", why: "About 10,800 rpm in 8th: 8th is a bit long for RISE." },
      ],
      quiz: [
        { q: "A short gear...", options: ["Gives more speed and less force", "Gives more force and less speed", "Changes nothing", "Uses less fuel"], answer: 1, why: "It multiplies the torque." },
        { q: "The rpm drop on a shift is...", options: ["i_{n+1}/i_n", "i_n · i_{n+1}", "Always 1000 rpm", "Zero"], answer: 0, why: "Ratio of the gear ratios." },
        { q: "If top speed is reached well below peak power, top gear is...", options: ["Short", "Long", "Perfect", "Broken"], answer: 1, why: "There is gear to spare." },
      ],
      cards: [
        { front: "Speed and rpm", back: "v = (2πn/60) · r / (i_gear · i_final)" },
        { front: "Force at the wheel", back: "F = T · i_gear · i_final · η / r" },
        { front: "LC26 gears at 12,000 rpm", back: "111 · 138 · 163 · 194 · 226 · 263 · 303 · 349 km/h" },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w13-s3",
      title: "Power and drag: top speed",
      concept: `
Why doesn't a car keep accelerating forever? Because air resistance grows with the **square** of speed, and the power needed to overcome it with the **cube**.

## Aerodynamic drag

$$F_{\\text{air}} = \\tfrac{1}{2}\\, \\rho\\, C_D A\\, v^2 \\qquad P_{\\text{air}} = F_{\\text{air}} \\cdot v = \\tfrac{1}{2}\\, \\rho\\, C_D A\\, v^3$$

Twice as fast: four times the force and **eight times the power**.

## Top speed

At top speed, the car no longer accelerates: the air eats all the power (plus a little rolling resistance).

$$P_{\\text{wheels}} \\approx \\tfrac{1}{2}\\, \\rho\\, C_D A\\, v_{\\text{max}}^3 \\quad \\Rightarrow \\quad v_{\\text{max}} \\approx \\sqrt[3]{\\frac{2 P}{\\rho\\, C_D A}}$$

<div class="example">

**The LC26 at the end of the RISE straight.** At 313 km/h (87 m/s), the **drag** channel reads about 4600 N and the acceleration is still +0.05 g.

$$P_{\\text{air}} = 4600 \\times 87 = 400\\ \\text{kW} \\qquad P_{\\text{accel}} = 800 \\times 0.05 \\times 9.81 \\times 87 = 34\\ \\text{kW}$$

About **435 kW** at the wheels. And the drag area:

$$C_D A = \\frac{2 F}{\\rho\\, v^2} = \\frac{2 \\times 4600}{1.2 \\times 87^2} \\approx 1.0\\ \\text{m}^2$$

Careful: that 1.0 m² is with **straight-line mode** open. As in 2026 F1, the LC26 has **active aerodynamics**: on the straights it opens the wings, drag drops by 32 % (from $k = 0.89$ to $0.61$ N/(m/s)², that is, $C_D A$ from 1.5 to 1.0 m²) and downforce drops too. In the corners it closes them. You will see it in week 16.

And why only 435 kW at the wheels, if the combustion engine alone gives more than 500? Because at that speed **the electric part has almost switched off**: the 2026 rules cut MGU-K power above 290 km/h (you will see it tomorrow).

</div>

## The downforce-drag trade-off

More downforce (steeper wings) = more grip in the corners, but more $C_D A$ = less top speed. It is the big trade-off of aero setup, and you will study it in depth in weeks 14-16. At RISE, with the LC26, the **low-downforce** setup won (1:34.22 versus 1:34.55 stock).

## Sensitivity: what 1 % of drag is worth

If power doesn't change, $v_{\\text{max}} \\propto (C_D A)^{-1/3}$: 3 % less drag gives 1 % more top speed (about 3 km/h at 313 km/h). That's why teams chase every small drag saving at fast circuits like Monza.
`,
      video: {
        watch: ["Why the power needed grows with v³.", "What teams change for Monza.", "The downforce-drag trade-off."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**, lap **A**, group **Balance and aero**: look at the **drag** channel along the main straight.",
          "Note the drag at 200, 250 and 300 km/h. Does it grow with v²?",
          "Calculate the power the air takes at 300 km/h.",
          "Calculate C_D·A with ρ = 1.2 kg/m³.",
        ],
      },
      checks: [
        { q: "If drag is 4600 N at 313 km/h, what will it be at 250 km/h (with v²)?", kind: "number", answer: 2935, tol: 80, unit: "N", why: "4600 × (250/313)² = 2935 N." },
        { q: "Power taken by the air with 4600 N at 87 m/s:", kind: "number", answer: 400, tol: 5, unit: "kW", why: "4600 × 87 = 400 kW." },
        { q: "If you remove 3 % of drag with the same power, top speed rises by approximately...", kind: "number", answer: 1, tol: 0.2, unit: "%", why: "v ∝ (C_D·A)^(−1/3): 0.97^(−1/3) = 1.010." },
      ],
      quiz: [
        { q: "The power needed to overcome the air grows with...", options: ["v", "v²", "v³", "√v"], answer: 2, why: "F·v with F ∝ v²." },
        { q: "At top speed...", options: ["The car accelerates a lot", "The air consumes all the power", "There is no drag", "The engine is stopped"], answer: 1, why: "Equilibrium." },
        { q: "More downforce usually gives...", options: ["More top speed", "Less top speed and more grip", "Nothing", "More engine"], answer: 1, why: "Trade-off." },
      ],
      cards: [
        { front: "Air power", back: "P = ½ ρ C_D A v³: twice as fast, eight times the power." },
        { front: "Top speed", back: "v_max ≈ ∛(2P / (ρ C_D A))" },
        { front: "LC26 at the end of the straight", back: "313 km/h, ~4600 N of drag with straight-line mode open, ~435 kW at the wheels, C_D·A ≈ 1.0 m² (1.5 m² with the wings closed)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w13-s4",
      title: "Hybrid energy: harvesting and deploying",
      concept: `
Since 2026, an F1 car has a smaller combustion engine and a much more powerful electric motor. Managing the battery has become one of the keys to the lap and the race.

## The 2026 power unit

| | 2014-2025 | 2026 |
|---|---|---|
| Combustion engine (V6 1.6 turbo) | ~550 kW | ~400 kW |
| MGU-K (motor-generator on the axle) | 120 kW | **350 kW** |
| MGU-H (on the turbo) | Yes | **Removed** |
| Recoverable energy per lap | 2 MJ | up to ~8.5 MJ |
| Fuel | Partly renewable | 100 % sustainable |

Almost **half the power** is electric. (Our simulator LC26 has a somewhat more powerful combustion engine than the real one, about 527 kW, but the 350 kW MGU-K and the 4 MJ battery are the ones in the rules.)

## Harvesting: energy recovery

The MGU-K works in reverse when the car brakes: the axle drives the generator, which **charges the battery** and also helps slow the car.

$$E_{\\text{recovered}} \\approx \\eta \\int P_{\\text{gen}}\\, dt$$

With 350 kW during a 3 s braking zone, you recover at most $350 \\times 3 = 1050$ kJ (≈1 MJ), minus losses (efficiency of ~90 %).

## Deploying: using the energy

With a full battery (4 MJ usable) and the MGU-K at 350 kW:

$$t = \\frac{E}{P} = \\frac{4\\,000\\,000}{350\\,000} = 11.4\\ \\text{s}$$

Only 11 seconds at full power! At RISE, the throttle is at 100 % for almost half the lap (about 45 s). There isn't energy for everything: you have to **decide where to spend it**.

## Where it pays to spend

An electric joule is worth more where the car is **slower** and accelerating, because there the same energy gains more time:

$$\\Delta t \\approx \\frac{\\Delta v}{v} \\cdot t_{\\text{section}}$$

An energy engineer looks for the **deployment map** that gains the most time per joule. On top of that, the 2026 rules limit electric power at high speed:

- Up to **290 km/h**: 350 kW.
- From 290 to 340 km/h: it drops linearly (1800 − 5v kW): at 313 km/h, 235 kW; at 340, 100 kW.
- From 345 km/h: nothing.

That's why on the RISE straight the LC26's wheel power falls to about 435 kW at the end: the electric part fades out gradually.

## The LC26 modes

The steering wheel has energy modes, as in a real F1 car:

| Mode | What for |
|---|---|
| PSH (push) | Deploys and harvests at maximum: fast lap, overtaking |
| RAC (race) | Balanced for the race |
| BAL | Somewhat more conservative |
| CHR (charge) | Harvests to fill the battery |

<div class="example">

**The long-straight problem.** If the driver spends the whole battery in the first half of the straight, there is no electric power at the end and another car with charge left overtakes. In 2026 teams talk about **"clipping"**: the car runs out of energy before the end of the straight and loses speed even though the driver is flat on the throttle.

</div>
`,
      video: {
        watch: ["Why almost half the power is electric.", "What happens when the MGU-H is removed.", "How energy management affects driving and overtaking."],
      },
      practice: {
        kind: "none",
        steps: [
          "Calculate how many seconds the battery lasts at full power (4 MJ at 350 kW) and compare it with the full-throttle time of a RISE lap (~45 s).",
          "Calculate the electric power allowed at 300, 320 and 340 km/h with the formula 1800 − 5v (kW).",
          "Open **Case 1**, lap **A**, and find the heavy braking zones (T3, T4, T14): estimate how much energy could be recovered in each one at 350 kW.",
          "Write in your notes where you would spend the battery at RISE and why.",
        ],
      },
      checks: [
        { q: "Duration of 4 MJ at 350 kW:", kind: "number", answer: 11.4, tol: 0.2, unit: "s", why: "4,000,000 / 350,000 = 11.4 s." },
        { q: "Electric power allowed at 320 km/h:", kind: "number", answer: 200, tol: 2, unit: "kW", why: "1800 − 5 × 320 = 200 kW." },
        { q: "Maximum energy recovered in the T4 braking zone (3.7 s at 350 kW, no losses):", kind: "number", answer: 1.3, tol: 0.05, unit: "MJ", why: "350 × 3.7 = 1295 kJ ≈ 1.3 MJ." },
        { q: "Where is an electric joule worth the most?", kind: "choice", options: ["At the end of the straight, at 310 km/h", "Exiting a slow corner, accelerating", "Under braking"], answer: 1, why: "The same energy gives more Δv/v at low speed." },
      ],
      quiz: [
        { q: "In 2026, the MGU-K delivers...", options: ["120 kW", "350 kW", "1000 kW", "0 kW"], answer: 1, why: "Almost three times as much as before." },
        { q: "The MGU-H in 2026...", options: ["Is doubled", "Is removed", "Is mandatory", "Goes on the brake"], answer: 1, why: "To simplify and attract manufacturers." },
        { q: "Above 290 km/h, the allowed electric power...", options: ["Goes up", "Drops to zero around 345 km/h", "Doesn't change", "Doubles"], answer: 1, why: "1800 − 5v kW." },
        { q: "Clipping is...", options: ["A type of tire", "Running out of electric energy before the end of the straight", "An overtake", "Locking wheels"], answer: 1, why: "Flat on the throttle but no electric power." },
      ],
      cards: [
        { front: "2026 power unit", back: "Combustion ~400 kW + MGU-K 350 kW, no MGU-H, 100 % sustainable fuel." },
        { front: "Battery at full power", back: "4 MJ / 350 kW = 11.4 s of maximum deployment." },
        { front: "Electric limit by speed (2026)", back: "350 kW up to 290 km/h; 1800 − 5v kW up to 340; nothing from 345." },
        { front: "Where to deploy", back: "Where the car is slowest and accelerating: more time gained per joule." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w13-s5",
      title: "Engine and energy test",
      concept: `
## Summary

- **Power**: $P = T\\omega$. The LC26 shifts up around 12,000 rpm, at its peak power (~527 kW from combustion).
- **Gears**: $v = \\omega_{\\text{engine}}\\, r / (i_{\\text{gear}} i_{\\text{final}})$. rpm drop on a shift $= i_{n+1}/i_n$.
- **Top speed**: $P \\approx \\tfrac12 \\rho C_D A v^3$. LC26 at RISE: 314 km/h, $C_D A \\approx 1.0$ m².
- **2026 energy**: MGU-K 350 kW, 4 MJ battery (11 s at full power), cut above 290 km/h. Deploy where the car is slow.

## Exercise: the energy engineer

Your job is to decide where the battery is spent on a lap of RISE. The main straights, with entry and exit speed:

| Section | From | To | Approximate time |
|---|---|---|---|
| T3 exit → T4 braking | 61 km/h | 307 km/h | ~12 s |
| T4 exit → T5 | 84 km/h | ~226 km/h | ~6 s |
| T14 exit → main straight | 78 km/h | ~280 km/h | ~8 s |

With 4 MJ (11.4 s at 350 kW), where would you spend it? Hint: look at where the car spends the most time accelerating at low speed, and remember the cut above 290 km/h.

<div class="example">

**A reasonable answer.** Spend it on the first phases of acceleration out of the three slow corners (from 60-80 km/h up to about 250 km/h), where energy gains the most time, and **don't** spend it at the end of the long straight above 290 km/h, where the rules cut it and the air eats it. Recharge in the three heavy braking zones (T3, T4, T14), which give close to 1 MJ each.

</div>
`,
      video: {
        watch: ["Where the cars harvest energy.", "Where they deploy it.", "How it changes between qualifying and the race."],
      },
      practice: {
        kind: "none",
        steps: [
          "Do the energy engineer exercise in your notes: split 11.4 s of deployment among the RISE straights.",
          "Justify your split with the formula Δt ≈ (Δv/v)·t.",
          "Take the **test of the week**.",
        ],
      },
      checks: [
        { q: "Speed in 6th at 12,000 rpm:", kind: "number", answer: 263, tol: 3, unit: "km/h", why: "21.9 × 12 ≈ 263 km/h." },
        { q: "Does it pay to deploy at 320 km/h at RISE?", kind: "choice", options: ["Yes, that's where you gain the most", "No: the rules cut the power and the air eats it"], answer: 1, why: "At 320 km/h only 200 kW are allowed." },
      ],
      quiz: [
        { q: "The LC26 combustion engine's peak power is around...", options: ["6000 rpm", "12,000 rpm", "15,500 rpm", "4000 rpm"], answer: 1, why: "~527 kW." },
        { q: "The 2026-rules battery stores about...", options: ["0.4 MJ", "4 MJ", "40 MJ", "400 MJ"], answer: 1, why: "4 MJ usable." },
      ],
      cards: [
        { front: "Engine and energy summary", back: "P = Tω · shift at peak power · P_air ∝ v³ · MGU-K 350 kW · 4 MJ · cut > 290 km/h." },
      ],
    },
  ],
  test: [
    { q: "P = T·ω. With 400 N·m at 10,000 rpm:", options: ["~42 kW", "~419 kW", "~4190 kW", "~4 kW"], answer: 1, why: "400 × 1047 = 419 kW." },
    { q: "You shift up near...", options: ["Peak torque", "Peak power", "Idle", "Always the rev limiter"], answer: 1, why: "Maximum force at the wheel." },
    { q: "rpm drop from 3rd (2.03) to 4th (1.72) from 12,000 rpm:", options: ["~8000", "~10,100", "~11,900", "~6000"], answer: 1, why: "12,000 × 0.845." },
    { q: "A short gear gives...", options: ["More speed", "More force", "Always more fuel use", "Nothing"], answer: 1, why: "It multiplies the torque." },
    { q: "Air power grows with...", options: ["v", "v²", "v³", "v⁴"], answer: 2, why: "½ρC_DAv³." },
    { q: "The LC26's 8th gear at RISE is...", options: ["Short: it hits the limiter", "A bit long: it reaches 10,800 rpm", "Perfect", "Not used"], answer: 1, why: "It doesn't reach peak power." },
    { q: "The 2026 MGU-K delivers...", options: ["120 kW", "350 kW", "550 kW", "0"], answer: 1, why: "Rules." },
    { q: "A 4 MJ battery at 350 kW lasts...", options: ["1.1 s", "11.4 s", "114 s", "The whole lap"], answer: 1, why: "E/P." },
    { q: "Above 290 km/h the electric power...", options: ["Goes up", "Goes down", "Stays the same", "Doubles"], answer: 1, why: "1800 − 5v kW." },
    { q: "An electric joule gains the most time...", options: ["At high speed", "At low speed, accelerating", "Under braking", "The same everywhere"], answer: 1, why: "Δt ≈ (Δv/v)·t." },
  ],
};

export default content;
