import type { WeekContent } from "../../types";

/** Pacejka curve drawn from the formula (B = 9, C = 1.9, E = 0.5, peak at ~8°) */
function pacejkaSvg(): string {
  const B = 9, C = 1.9, E = 0.5;
  const f = (a: number) => { const x = a * Math.PI / 180; const bx = B * x; return Math.sin(C * Math.atan(bx - E * (bx - Math.atan(bx)))); };
  const pts: string[] = [];
  let peakA = 0, peak = 0;
  for (let a = 0; a <= 20; a += 0.25) {
    const y = f(a); if (y > peak) { peak = y; peakA = a; }
    pts.push(`${(50 + a / 20 * 560).toFixed(1)},${(200 - y * 160).toFixed(1)}`);
  }
  const px = 50 + peakA / 20 * 560;
  return `<figure><svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<line x1="50" y1="200" x2="620" y2="200" stroke="#2a2d35"/><line x1="50" y1="20" x2="50" y2="200" stroke="#2a2d35"/>
<rect x="50" y="20" width="${(px - 50 - 40).toFixed(0)}" height="180" fill="#338ced" fill-opacity="0.06"/>
<rect x="${(px - 40).toFixed(0)}" y="20" width="80" height="180" fill="#ffc21a" fill-opacity="0.08"/>
<polyline points="${pts.join(" ")}" fill="none" stroke="#338ced" stroke-width="2.4"/>
<line x1="${px.toFixed(0)}" y1="${(200 - peak * 160).toFixed(0)}" x2="${px.toFixed(0)}" y2="200" stroke="#ffc21a" stroke-dasharray="3 3"/>
<text x="${(px + 6).toFixed(0)}" y="${(200 - peak * 160 - 6).toFixed(0)}" fill="#ffc21a">peak ≈ ${peakA.toFixed(0)}°</text>
<text x="60" y="40" fill="#338ced" font-size="11">linear zone: more angle, more force</text>
<text x="${(px + 50).toFixed(0)}" y="70" fill="#e76624" font-size="11">past the peak: it slides, force drops</text>
<text x="56" y="218" fill="#6d7079" font-size="11">0°</text><text x="${(50 + 10 / 20 * 560).toFixed(0)}" y="218" fill="#6d7079" font-size="11">10°</text><text x="600" y="218" fill="#6d7079" font-size="11">20°</text>
<text x="330" y="240" fill="#9a9ca5" text-anchor="middle">slip angle α</text>
<text x="8" y="16" fill="#9a9ca5" font-size="11">lateral force / maximum</text>
</svg><figcaption>The tire curve (Pacejka's magic formula): force grows with slip angle up to a peak and then drops. The fast driver lives right in the highlighted zone around the peak.</figcaption></figure>`;
}
const FIG_PACEJKA = pacejkaSvg();

const FIG_DERIVA = `<figure><svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<defs><marker id="d1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#338ced"/></marker>
<marker id="d2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e76624"/></marker></defs>
<g transform="rotate(-12 320 120)"><rect x="270" y="60" width="100" height="120" rx="14" fill="#1c1f26" stroke="#3a3e48" stroke-width="2"/>
<line x1="320" y1="120" x2="320" y2="20" stroke="#338ced" stroke-width="2.5" marker-end="url(#d1)"/></g>
<line x1="320" y1="120" x2="320" y2="18" stroke="#e76624" stroke-width="2.5" marker-end="url(#d2)" transform="rotate(-4 320 120)"/>
<path d="M327,40 A80,80 0 0 0 304,42" fill="none" stroke="#ffc21a" stroke-width="2"/>
<text x="350" y="40" fill="#338ced">where the wheel points</text>
<text x="130" y="28" fill="#e76624">where it actually goes</text>
<text x="330" y="70" fill="#ffc21a">α</text>
<text x="20" y="215" fill="#9a9ca5">The rubber twists in the contact patch: the wheel moves at a small angle to where it points.</text>
</svg><figcaption>The slip angle α: the difference between where the wheel points and where it moves.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w09-s1",
      title: "The contact patch",
      concept: `
The **understanding the car** block begins. And it begins with the most important part: the **tires**. Everything the car does goes through them: a 1000 hp engine or two tons of downforce are worthless if the tires can't transmit them to the asphalt.

## A piece of rubber the size of a hand

The part of the tire that touches the ground is called the **contact patch**. On an F1 car it is roughly a rectangle of about 15 × 30 cm per wheel: more or less **the size of an open hand**. All of the car's grip comes from four of those rectangles.

The size of the contact patch depends on the load and the tire pressure:

$$A_{\\text{patch}} \\approx \\frac{F_z}{p}$$

where $F_z$ is the vertical load and $p$ the inflation pressure. With more load (or less pressure), the contact patch grows.

<div class="example">

**The LC26's contact patch on a straight at 314 km/h.** The rear-left wheel carries 7616 N (almost 780 kg, including downforce). With a pressure of 1.5 bar (150,000 Pa):

$$A = \\frac{7616}{150\\,000} = 0.051\\ \\text{m}^2 = 510\\ \\text{cm}^2$$

About 17 × 30 cm. At the T3 apex (61 km/h), the front-left wheel carries only **269 N**: its contact patch is tiny and it barely grips (the corner is a left-hander and that wheel is the inside one).

</div>

(In reality the tire carcass also carries part of the load, so the formula is approximate; but the idea is correct.)

## How rubber grips

The rubber of a racing tire grips through two mechanisms:

1. **Adhesion**: at the molecular scale, the rubber "sticks" to the asphalt (Van der Waals forces). It works best on smooth, clean asphalt.
2. **Hysteresis** (deformation): the rubber deforms as it passes over the roughness of the asphalt and doesn't recover its shape right away; that deformation "grips" the bumps. It works best on rough asphalt.

Both depend enormously on **temperature**: racing rubber is hard and slippery when cold, and soft and sticky at its working temperature. That is why tires have a **temperature window** (week 10).

## Why an F1 car doesn't use narrow tires

Remember $F = \\mu N$: in simple theory, grip doesn't depend on area. So why do F1 cars run such wide tires?

- Soft racing rubber **doesn't follow** that law well: with more area, the same load is spread out and each piece of rubber works less, heats up less and wears less. And the rubber's μ drops when it is pressed hard (load sensitivity, session 5).
- More area = heat spread out = the rubber stays in its window.
- More area = less wear per unit of surface.

## What tire telemetry measures

In our lab, for each wheel:

| Channel | What it is | Session |
|---|---|---|
| tyreLoad | Vertical load $F_z$ (N) | Today and session 5 |
| slipAngle | Slip angle α (°) | Session 2 |
| slipRatio | Longitudinal slip κ | Session 3 |
| tyreTemp | Temperature (°C) | Week 10 |

And the tire's condition (wear, pressure) you'll see in the long runs of week 10.
`,
      video: {
        watch: ["The size of the contact patch.", "The difference between adhesion and hysteresis.", "Why racing rubber needs to be hot."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1** and look only at lap **A**. Press the viewer's **Tires** group.",
          "Look at the **Load** chart (front and rear): when is it highest? When is it lowest?",
          "Find the load on the straight at 314 km/h (around 2120 m) and at the T3 apex (1319 m).",
          "Work out the contact patch at both points with the formula $A = F_z / p$ (use 1.5 bar). How many times bigger is it on the straight?",
        ],
      },
      checks: [
        { q: "With a load of 7616 N and 1.5 bar (150,000 Pa), how big is the contact patch?", kind: "number", answer: 508, tol: 10, unit: "cm²", why: "7616 / 150,000 = 0.0508 m² = 508 cm²." },
        { q: "At the T3 apex, what load does the front-left wheel (the inside one) have?", kind: "number", answer: 270, tol: 150, unit: "N", why: "About 270 N: it almost lifts. The corner is a left-hander and the weight goes to the right-hand wheels." },
        { q: "Why is the wheel load much higher on the straight at 314 km/h than at the T3 apex?", kind: "choice", options: ["Because of downforce, which grows with v²", "Because of the brakes", "Because of temperature", "Because of the gear"], answer: 0, why: "At 314 km/h there are about 14,000 N of downforce; at 61 km/h, almost none." },
      ],
      quiz: [
        { q: "An F1 car's contact patch is the size of...", options: ["A coin", "An open hand", "A sheet of A3 paper", "A door"], answer: 1, why: "About 15 × 30 cm." },
        { q: "Approximate contact patch area:", options: ["F_z · p", "F_z / p", "p / F_z", "μ · F_z"], answer: 1, why: "More load or less pressure, bigger patch." },
        { q: "The two grip mechanisms of rubber are...", options: ["Adhesion and hysteresis", "Friction and brakes", "Aerodynamics and mass", "Pressure and color"], answer: 0, why: "Sticking and deforming." },
        { q: "Why do F1 cars run wide tires?", options: ["For looks", "To spread load and heat, and wear less", "Only because of the rules", "They don't"], answer: 1, why: "Soft rubber doesn't follow F = μN well." },
      ],
      cards: [
        { front: "Contact patch", back: "The part of the tire that touches the ground. A ≈ F_z / p. On an F1 car, the size of a hand." },
        { front: "Adhesion and hysteresis", back: "Adhesion: the rubber sticks to the asphalt. Hysteresis: it deforms over the roughness and “grips” it." },
        { front: "Lab tire channels", back: "tyreLoad (N), slipAngle (°), slipRatio, tyreTemp (°C), per wheel." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w09-s2",
      title: "Slip angle",
      concept: `
When a car turns, its wheels **don't go exactly where they point**. There is always a small angle between the wheel's direction and its real path. That angle, the **slip angle**, is what generates lateral force. It is the most important concept in vehicle dynamics.

## What it is

${FIG_DERIVA}

$$\\alpha = \\arctan\\left(\\frac{v_y}{v_x}\\right)$$

where $v_x$ and $v_y$ are the longitudinal and lateral velocities **of the wheel**, in the wheel's own axes.

Why does it appear? Because rubber is elastic. When you turn the steering wheel, the front of the contact patch points into the corner, but the rubber already stuck to the asphalt stays behind for an instant. The contact patch **twists**, and that twist is a force: the **lateral force** that makes the car turn.

> Without slip angle there is no lateral force. A rigid tire couldn't turn.

## Typical values

| Tire | Slip angle at maximum grip |
|---|---|
| Road car | 6 - 10° |
| Racing tire | 4 - 8° |
| F1 front (LC26, in the telemetry) | up to ~7.6° |

In the LC26 reference:

- **Front wheels**: up to **7.6°** (in slow corners, like T3).
- **Rear wheels**: up to **5.1°**.
- **On a straight**: about 0.1-0.2° (because of toe, week 12).

<div class="example">

**Slip angle in three LC26 corners** (real reference data):

| Point | Speed | a_y | α front | α rear |
|---|---|---|---|---|
| T3, apex | 61 km/h | 1.6 g | 7.1° / 6.9° | 3.1° / 3.2° |
| T5 | 230 km/h | 2.2 g | 1.9° / 1.8° | 1.5° / 1.1° |
| 3.35 g corner | 215 km/h | 3.35 g | 4.4° / 4.2° | 3.7° / 3.3° |

Note: in T5 the slip angle is very small (1-2°). Remember that T5 isn't taken at the grip limit (week 3): **little slip angle = unused grip margin**.

</div>

## Front vs rear slip angle: the balance

This is the bridge to week 11. If you compare the slip angle of the front wheels with that of the rear wheels:

- **Front > rear**: the fronts slide more. The car tends to go straight: **understeer**.
- **Rear > front**: the rears slide more. The car tends to turn too much: **oversteer**.

In T3 of the reference: 7° front vs 3° rear. The LC26 **understeers** in slow corners. This is common in race cars: a little understeer is stable and safe.

The course viewer calculates the **slip-angle balance** (front − rear slip angle). You'll use it a lot.

## Cornering stiffness

In the linear zone (small angles), the force is proportional to the angle:

$$F_y \\approx C_\\alpha \\cdot \\alpha$$

$C_\\alpha$ is the **cornering stiffness**, in N/°. A stiffer tire gives more force with less angle: it responds faster to the steering. Stiffness depends on the tire's load, pressure, temperature and construction.
`,
      video: {
        watch: ["Why the wheel doesn't go exactly where it points.", "How lateral force is generated by the deformation of the contact patch.", "What happens when the angle is too large."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**, lap **A**, **Tires** group. Look at the **Slip angle** charts (front and rear).",
          "Find the lap's maximum front slip angle. Which corner is it in?",
          "Look at the slip angle in T5 (2500-2790 m) and in the linked-corner zone (3600-3800 m).",
          "In the **Balance and aero** group, look at the **slip-angle balance**. Is it positive (understeer) in the slow corners?",
        ],
      },
      checks: [
        { q: "What is the maximum front-wheel slip angle on lap A?", kind: "number", answer: 7.6, tol: 0.5, unit: "°", why: "About 7.6°, in the slow corners." },
        { q: "And the rear?", kind: "number", answer: 5.1, tol: 0.5, unit: "°", why: "About 5.1°." },
        { q: "At the T3 apex there is ~7° at the front and ~3° at the rear. The car...", kind: "choice", options: ["Understeers", "Oversteers", "Is neutral"], answer: 0, why: "The fronts slide more: understeer." },
        { q: "In T5 the slip angle is only 1-2°. What does that indicate?", kind: "choice", options: ["That it's at the limit", "That there is unused grip margin", "That the tire is broken", "Nothing"], answer: 1, why: "Little slip angle = far from the peak of the tire curve." },
      ],
      quiz: [
        { q: "The slip angle is...", options: ["The steering wheel angle", "The difference between where the wheel points and where it goes", "The tilt of the wheel", "Toe"], answer: 1, why: "α = arctan(v_y/v_x)." },
        { q: "Without slip angle...", options: ["The car turns better", "There is no lateral force", "There is more grip", "It brakes"], answer: 1, why: "The force comes from the deformation of the contact patch." },
        { q: "Front slip angle larger than rear:", options: ["Oversteer", "Understeer", "Neutral", "Lockup"], answer: 1, why: "The nose slides more." },
        { q: "In the linear zone, F_y ≈", options: ["C_α · α", "μ · N", "m · g", "α²"], answer: 0, why: "Cornering stiffness times angle." },
      ],
      cards: [
        { front: "Slip angle", back: "α = arctan(v_y / v_x): difference between the wheel's direction and its path. Without slip angle there is no lateral force." },
        { front: "LC26 maximum slip angle at RISE", back: "Front ~7.6°, rear ~5.1° (slow corners)." },
        { front: "Balance from slip angle", back: "Front > rear = understeer. Rear > front = oversteer." },
        { front: "Cornering stiffness", back: "F_y ≈ C_α · α in the linear zone (N/°)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w09-s3",
      title: "Slip ratio",
      concept: `
The **slip ratio** is to braking and accelerating what the slip angle is to turning. You already saw it in passing in week 6. Today you study it in depth, because it tells you whether a wheel **locks** under braking or **spins** under acceleration.

## The definition

$$\\kappa = \\frac{\\omega\\, r - v}{v}$$

- $\\omega r$: the speed of the tire's surface (how fast it spins, times its radius).
- $v$: the speed at which the wheel moves forward.

| κ | What happens |
|---|---|
| 0 | The wheel rolls freely: neither braking nor driving |
| −0.05 to −0.15 | Braking in the maximum-grip zone |
| −1 | **Locked wheel** (doesn't spin while the car moves forward) |
| +0.05 to +0.15 | Driving in the maximum-grip zone |
| > +0.2 | **Wheelspin**: it spins much faster than it moves forward |

As with slip angle, longitudinal force grows with slip ratio up to a **peak** and then drops. A locked wheel ($\\kappa = -1$) brakes **less** than one at its peak, and also **can't steer** (all its grip goes into sliding).

## Why a locked wheel is so bad

1. **It brakes less**: it is past the peak.
2. **It doesn't steer**: the car goes straight even if the driver turns the wheel (if the fronts lock).
3. **Flat spots**: the rubber wears at a single point and a **flat spot** appears. The wheel vibrates for the rest of the stint and the driver loses confidence (and sometimes it has to be changed).

That is why road cars have ABS. In F1 it is banned: the driver has to modulate.

## In the LC26 telemetry

| Situation | Wheel | κ |
|---|---|---|
| T4 braking (−4 g) | Fronts | −0.04 |
| | Rears | −0.02 |
| Hardest braking of the lap (T3, 1289 m) | Front left | −0.07 |
| T3 exit | Rears | +0.06 / +0.07 |
| Straight at 240 km/h | Rears | +0.02 |

No lockups and no wheelspin: the reference is clean.

## A curious peak: the inside wheel

One value stands out: the **rear left** reaches **κ = 0.5** at the T14 apex (4994 m), with the throttle at zero! How can it spin with no throttle?

Because at the apex of a slow left-hander, the rear-left wheel is the **inside** one, and it is left almost **unloaded** (all the weight goes to the outside). With almost no load, any small torque (from the differential, the engine at idle, engine braking) makes it spin freely. It isn't a driving problem: it is **load transfer** (session 5) leaving it in the air.

> Engineer's lesson: before getting alarmed by a peak in a channel, look at the context (load, throttle, brake, corner).

<div class="example">

**Calculating a slip ratio.** A wheel with a 0.36 m radius spins at 240 rad/s while the car does 80 km/h (22.2 m/s):

$$\\kappa = \\frac{240 \\times 0.36 - 22.2}{22.2} = \\frac{86.4 - 22.2}{22.2} = 2.9$$

It's spinning like crazy! (That's what happens in a standing start with too much throttle.)

</div>
`,
      video: {
        watch: ["Why maximum braking happens with a little slip, not with zero or with the wheel locked.", "What a flat spot on a tire is.", "How the driver modulates to avoid locking."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**, lap **A**, **Tires** group. Look at the front and rear **Slip ratio**.",
          "Find the most negative front value (braking) and which braking zone it's in.",
          "Find the highest rear value. Where is it? Look at throttle, brake and load at that point.",
          "Compare A's and B's front slip ratio in the T3 braking zone: does B lock? Does it brake more or less than A?",
        ],
      },
      checks: [
        { q: "What is the most negative front slip ratio on lap A?", kind: "number", answer: -0.07, tol: 0.02, unit: "", why: "About −0.07, in the T3 braking zone (around 1289 m): hard braking without locking." },
        { q: "The rear slip ratio reaches 0.5 at the T14 apex with the throttle at zero. Why?", kind: "choice", options: ["The driver uses too much throttle", "The inside wheel is left almost unloaded and spins freely", "A failure", "Rain"], answer: 1, why: "Load transfer: the inside wheel almost lifts." },
        { q: "Work out κ: radius 0.36 m, ω = 70 rad/s, v = 24 m/s.", kind: "number", answer: 0.05, tol: 0.01, unit: "", why: "(25.2 − 24)/24 = 0.05: traction in the good zone." },
        { q: "A locked wheel has κ =", kind: "number", answer: -1, tol: 0, unit: "", why: "ω = 0 → κ = −v/v = −1." },
      ],
      quiz: [
        { q: "Slip ratio:", options: ["(ωr − v)/v", "v/ωr", "α/v", "μN"], answer: 0, why: "κ = (ωr − v)/v." },
        { q: "Maximum braking happens with...", options: ["κ = 0", "κ ≈ −0.05 to −0.15", "κ = −1", "κ = +1"], answer: 1, why: "A little slip." },
        { q: "Why is a locked wheel bad?", options: ["It brakes less, doesn't steer and causes flat spots", "It brakes more", "It wears less", "It isn't"], answer: 0, why: "Three problems." },
        { q: "Faced with a strange peak in a channel, the first thing is...", options: ["Change the setup", "Look at the context (load, throttle, brake, corner)", "Ignore it", "Restart"], answer: 1, why: "Like the inside wheel at T14." },
      ],
      cards: [
        { front: "Slip ratio", back: "κ = (ω·r − v)/v. Optimum ≈ ±0.05-0.15. −1 = locked. > 0.2 = wheelspin." },
        { front: "Three problems with a locked wheel", back: "It brakes less, doesn't steer, and causes flat spots." },
        { front: "Inside wheel in a slow corner", back: "Almost unloaded: it can spin freely (high κ) without throttle. Always check the load." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w09-s4",
      title: "The tire curve (Pacejka)",
      concept: `
You already know that tire force grows with slip angle (or slip ratio) up to a peak and then drops. Today you see the formula that every professional simulator uses to describe that curve: **Pacejka's magic formula**.

## The magic formula

Hans Pacejka, a professor at Delft University, proposed in the 1980s an empirical formula that fits the measurements of almost any tire:

$$F(x) = D\\,\\sin\\Big(C\\,\\arctan\\big(Bx - E\\,(Bx - \\arctan(Bx))\\big)\\Big)$$

where $x$ is the slip angle (for lateral force) or the slip ratio (for longitudinal force). The four coefficients have a clear meaning:

| Coefficient | Name | What it controls |
|---|---|---|
| **D** | Peak | The maximum force: $D = \\mu F_z$ |
| **C** | Shape | How much the curve drops after the peak (~1.3 longitudinal, ~1.9 lateral) |
| **B** | Stiffness | The slope at the start |
| **E** | Curvature | The shape of the peak zone |

The cornering stiffness (the slope at the origin) is $C_\\alpha = B \\cdot C \\cdot D$.

${FIG_PACEJKA}

## The three zones

1. **Linear** (small angle): force grows almost in proportion to the angle. The car responds predictably.
2. **Peak** (transition zone): maximum force. It's where the driver wants to be in every corner at the limit.
3. **Sliding** (past the peak): force **drops**. The tire slides, heats up and wears. The car gets away.

The hard part of driving at the limit is that the peak is **flat**: near the peak, a bit more angle barely gives more force, so the driver barely notices... until they go past it.

## Combining both directions

When the tire brakes and turns at the same time, the two curves interact: it is the **friction circle** of week 3, but at the tire level. Full models (like our simulator's) combine slip angle and slip ratio to calculate both forces at once.

<div class="example">

**Calculate a point on the curve.** With B = 9, C = 1.9, D = 1 (normalized) and E = 0.5, for α = 4° (0.0698 rad):

- $Bx = 0.628$
- $\\arctan(Bx) = 0.561$
- $Bx - E(Bx - \\arctan Bx) = 0.628 - 0.5 \\times 0.067 = 0.595$
- $C \\cdot \\arctan(0.595) = 1.9 \\times 0.537 = 1.020$
- $F = \\sin(1.020) = 0.852$

At 4° the tire gives **85 %** of its maximum force. To get the missing 15 % you have to go to about 8°: double the angle for a little more force.

</div>

## Why it matters to the engineer

- **Knowing where the peak is** tells you how much the tire can slide before losing grip. On the LC26, the front wheels go up to ~7.6°: close to the peak.
- **The setup moves the curve**: pressure, camber, temperature and load change B, C, D and E.
- **The simulator** (like the lab's) uses curves like this for each tire. What you see in the telemetry comes from them.
`,
      video: {
        watch: ["What each coefficient means (B, C, D, E).", "The shape of the lateral and longitudinal curves.", "How it is fitted to real tire measurements."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "With a calculator (or on your computer with Python), evaluate the Pacejka formula with B = 9, C = 1.9, D = 1, E = 0.5 for 2°, 4°, 8° and 14°.",
          "Plot the four points in your notes. Where is the peak?",
          "Open **Case 1**, lap A, **Tires** group: find moments when the front slip angle is close to 7-8° and look at the lateral acceleration at those points.",
          "Think: if the driver turned the steering wheel more at the T3 apex, would they gain much lateral force?",
        ],
      },
      checks: [
        { q: "With B = 9, C = 1.9, D = 1, E = 0.5, what is F at 2°?", kind: "number", answer: 0.54, tol: 0.03, unit: "", hint: "x = 0.0349 rad; Bx = 0.314.", why: "≈ 0.54: 54 % of the maximum." },
        { q: "And at 14°?", kind: "number", answer: 0.93, tol: 0.03, unit: "", why: "≈ 0.93: already past the peak (1.0 around 8°), the force starts to drop." },
        { q: "Pacejka's coefficient D is...", kind: "choice", options: ["The stiffness", "The peak: μ·F_z", "The shape", "The curvature"], answer: 1, why: "D = maximum force." },
        { q: "Would the driver gain much lateral force by turning more at the T3 apex?", kind: "choice", options: ["Yes, a lot", "No: the fronts are already near the peak (~7°); more angle barely adds force and then it drops"], answer: 1, why: "The peak is flat and near it more angle doesn't help." },
      ],
      quiz: [
        { q: "Pacejka's magic formula describes...", options: ["The engine", "Tire force versus slip angle or slip ratio", "Aerodynamics", "Fuel"], answer: 1, why: "It is the standard tire model." },
        { q: "What happens past the peak?", options: ["More force", "Force drops and the tire slides", "Nothing", "It locks"], answer: 1, why: "Sliding zone." },
        { q: "Cornering stiffness in Pacejka:", options: ["B·C·D", "D/B", "E·C", "C²"], answer: 0, why: "The slope at the origin." },
        { q: "Why is it hard to drive right at the peak?", options: ["Because the peak is flat and you barely feel the difference until you go past it", "Because it's very narrow", "Because of noise", "It isn't"], answer: 0, why: "The driver doesn't feel they are going over." },
      ],
      cards: [
        { front: "Pacejka's magic formula", back: "F = D · sin(C · arctan(Bx − E·(Bx − arctan Bx)))" },
        { front: "Pacejka coefficients", back: "D: peak (μ·F_z). C: shape. B: stiffness. E: curvature. C_α = B·C·D." },
        { front: "The 3 zones of the tire curve", back: "Linear (predictable) → peak (maximum force) → sliding (force drops)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w09-s5",
      title: "Load and weight transfer",
      concept: `
The last piece of the tire: **load**. You already saw that under braking the weight moves forward and under acceleration it moves back. In corners the same thing happens sideways: the weight goes to the **outside** wheels. And since rubber grip **doesn't grow in proportion** to load, that transfer **reduces total grip**. It is one of the keys to mechanical setup (week 12).

## Lateral load transfer

In a corner, lateral acceleration pushes the center of gravity outward. The load that moves from the inside wheels to the outside wheels is:

$$\\Delta F_z = \\frac{m\\, a_y\\, h}{t}$$

where $h$ is the height of the center of gravity and $t$ the **track width** (the distance between the left and right wheels; on the LC26, 1.55 m at the front and 1.48 m at the rear).

To reduce it: a **low center of gravity** (that's why F1 cars run so close to the ground) and a **wide track**.

<div class="example">

**The LC26's load transfer, measured** (real reference data):

| Point | a_y | FL | FR | RL | RR |
|---|---|---|---|---|---|
| Straight, 314 km/h | 0 | 6110 | 6149 | 7616 | 7659 |
| T3, apex (left-hander) | −1.6 g | **269** | 2970 | 1140 | 2730 |
| 3.35 g corner (right-hander) | +3.35 g | 6298 | **1432** | 6589 | 2103 |

At the T3 apex, the front-left wheel almost lifts: from the ~3200 N it would have at rest (with the little downforce there is at 61 km/h) it drops to **269 N**.

</div>

## Load sensitivity: why load transfer costs grip

If the rubber's μ were constant, load transfer wouldn't matter: what the inside wheel loses, the outside wheel gains. But in reality, **μ drops as load rises** (load sensitivity). A simple model:

$$\\mu(F_z) = \\mu_0 - k\\, F_z$$

<div class="example">

**The effect in numbers.** Two wheels with 4000 N each, $\\mu_0 = 1.8$ and $k = 0.0001$ /N:

- No transfer: $\\mu = 1.8 - 0.4 = 1.4$ on each. Total force = $2 \\times 1.4 \\times 4000 = 11\\,200$ N.
- With 2000 N of transfer (6000 and 2000 N): $\\mu_{ext} = 1.2$, $\\mu_{int} = 1.6$. Total force = $1.2 \\times 6000 + 1.6 \\times 2000 = 10\\,400$ N.

**7 % less grip** with the same total load, just from distributing it worse.

</div>

## The engineer's tool: distributing the load transfer

A car's **total** load transfer depends only on $m$, $a_y$, $h$ and the track width. But **how it is split between the front and rear axles** is decided by the engineer with the **springs** and the **anti-roll bars**:

- The **stiffer** axle (stiffer bar or springs) takes **more load transfer**.
- The axle with more load transfer **loses more grip** (because of load sensitivity).

Therefore:

| Change | More load transfer on... | Effect |
|---|---|---|
| Stiffer front anti-roll bar | The front axle | Loses grip at the front → **more understeer** |
| Stiffer rear anti-roll bar | The rear axle | Loses grip at the rear → **more oversteer** (or less understeer) |

This is the basis of mechanical setup: you'll practice it with the **Mechanical engineer** in week 12.

## Summary of tire block I

1. **Contact patch**: $A \\approx F_z/p$. Adhesion and hysteresis.
2. **Slip angle**: $\\alpha$. Without slip angle there is no lateral force. Front > rear = understeer.
3. **Slip ratio**: $\\kappa$. Optimum ±0.05-0.15. −1 lockup.
4. **Pacejka**: peak, linear zone and sliding.
5. **Load**: transfer $m a h / t$; μ drops with load; the split is tuned with anti-roll bars and springs.
`,
      video: {
        watch: ["Why the weight goes to the outside wheels.", "What load sensitivity is.", "Why a stiffer front anti-roll bar gives more understeer."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**, lap **A**, **Tires** group: look at the **Load** chart.",
          "Zoom in on the T3 apex (1300-1340 m): compare front and rear load.",
          "Work out the lateral load transfer with the formula: m = 800 kg, a_y = 1.6 g, h = 0.3 m, t = 1.5 m.",
          "Redo the load-sensitivity example with 3000 N of transfer instead of 2000 N.",
        ],
      },
      checks: [
        { q: "Lateral load transfer with m = 800 kg, a_y = 1.6 g, h = 0.3 m, t = 1.5 m:", kind: "number", answer: 2511, tol: 60, unit: "N", why: "800 × 15.7 × 0.3 / 1.5 = 2511 N." },
        { q: "With 3000 N of transfer (7000 and 1000 N), μ₀ = 1.8 and k = 0.0001, what is the total force?", kind: "number", answer: 9400, tol: 100, unit: "N", why: "μ_ext = 1.8 − 0.7 = 1.1 → 7700 N; μ_int = 1.8 − 0.1 = 1.7 → 1700 N. Total 9400 N: 16 % less than without transfer (11,200 N)." },
        { q: "If you stiffen the rear anti-roll bar, the car tends to...", kind: "choice", options: ["More understeer", "More oversteer (or less understeer)", "Nothing"], answer: 1, why: "The rear axle takes more load transfer and loses grip." },
        { q: "Which wheel almost lifts at the T3 apex?", kind: "choice", options: ["Front left", "Front right", "Rear right"], answer: 0, why: "The inside front (left-hander): ~270 N." },
      ],
      quiz: [
        { q: "Lateral load transfer:", options: ["m·a_y·h/t", "m·g", "a_y/h", "t/h"], answer: 0, why: "ΔFz = m·a_y·h/t." },
        { q: "To reduce load transfer...", options: ["High CG and narrow track", "Low CG and wide track", "More mass", "More power"], answer: 1, why: "Small h, large t." },
        { q: "Why does load transfer reduce total grip?", options: ["It doesn't", "Because μ drops with load (load sensitivity)", "Because of aerodynamics", "Because of the engine"], answer: 1, why: "The outside wheel gains less than the inside one loses." },
        { q: "The stiffer axle...", options: ["Takes less load transfer", "Takes more load transfer and loses more grip", "Doesn't change", "Gains grip"], answer: 1, why: "The basis of mechanical setup." },
      ],
      cards: [
        { front: "Lateral load transfer", back: "ΔFz = m · a_y · h / t (h: CG height, t: track width)." },
        { front: "Load sensitivity", back: "μ drops as load rises: distributing load unevenly reduces total grip." },
        { front: "Anti-roll bars and balance", back: "Stiffer front bar → more understeer. Stiffer rear bar → more oversteer." },
        { front: "LC26 track width", back: "1.55 m front, 1.48 m rear. Wheelbase 3.4 m." },
      ],
    },
  ],
  test: [
    { q: "Contact patch area:", options: ["F_z·p", "F_z/p", "p/F_z", "μF_z"], answer: 1, why: "More load or less pressure, bigger patch." },
    { q: "Without slip angle...", options: ["More grip", "There is no lateral force", "More speed", "Lockup"], answer: 1, why: "The force comes from the deformation." },
    { q: "Front slip angle > rear:", options: ["Understeer", "Oversteer", "Neutral", "Lockup"], answer: 0, why: "The nose slides more." },
    { q: "Locked wheel: κ =", options: ["0", "1", "−1", "0.1"], answer: 2, why: "ω = 0." },
    { q: "Maximum braking with κ ≈", options: ["0", "−0.05 to −0.15", "−1", "+1"], answer: 1, why: "A little slip." },
    { q: "D in Pacejka is...", options: ["The stiffness", "The peak μ·F_z", "The shape", "The curvature"], answer: 1, why: "The maximum force." },
    { q: "Past the peak of the tire curve...", options: ["More force", "Force drops", "The same", "Lockup"], answer: 1, why: "Sliding." },
    { q: "Lateral load transfer:", options: ["m·a_y·h/t", "m·g·t", "h/t", "a_y"], answer: 0, why: "ΔFz = m·a_y·h/t." },
    { q: "Why does load transfer reduce total grip?", options: ["Load sensitivity", "Aerodynamics", "Engine", "It doesn't"], answer: 0, why: "μ drops with load." },
    { q: "Stiffer front anti-roll bar:", options: ["More oversteer", "More understeer", "Nothing", "More power"], answer: 1, why: "The front axle takes more load transfer." },
  ],
};

export default content;
