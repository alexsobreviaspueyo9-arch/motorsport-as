import type { WeekContent } from "../../types";
import { FIG_GG } from "../figs";

const FIG_ROZ = `<figure><svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<defs><marker id="r1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e8e9ec"/></marker>
<marker id="r2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e76624"/></marker>
<marker id="r3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#338ced"/></marker></defs>
<line x1="40" y1="150" x2="600" y2="150" stroke="#3a3e48" stroke-width="2"/>
<rect x="230" y="95" width="140" height="55" rx="6" fill="#1c1f26" stroke="#3a3e48"/><text x="300" y="127" fill="#e8e9ec" text-anchor="middle">tire</text>
<line x1="300" y1="95" x2="300" y2="30" stroke="#338ced" stroke-width="2.5" marker-end="url(#r3)" transform="rotate(180 300 95)"/>
<text x="310" y="180" fill="#338ced">N: vertical load (weight + downforce)</text>
<line x1="370" y1="122" x2="470" y2="122" stroke="#e8e9ec" stroke-width="2.5" marker-end="url(#r1)"/><text x="478" y="126" fill="#e8e9ec">pushing force</text>
<line x1="230" y1="146" x2="130" y2="146" stroke="#e76624" stroke-width="2.5" marker-end="url(#r2)"/><text x="40" y="136" fill="#e76624">F max = μ · N</text>
</svg><figcaption>Friction: the maximum force a tire can produce is its grip coefficient μ times the load pressing it into the ground.</figcaption></figure>`;

const FIG_CIRCULO = `<figure><svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<defs><marker id="c1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffc21a"/></marker></defs>
<circle cx="200" cy="130" r="100" fill="#1c1f26" stroke="#338ced" stroke-width="2"/>
<line x1="90" y1="130" x2="310" y2="130" stroke="#2a2d35"/><line x1="200" y1="20" x2="200" y2="240" stroke="#2a2d35"/>
<line x1="200" y1="130" x2="200" y2="32" stroke="#ffc21a" stroke-width="2.5" marker-end="url(#c1)"/>
<line x1="200" y1="130" x2="270" y2="60" stroke="#ffc21a" stroke-width="2.5" marker-end="url(#c1)"/>
<line x1="200" y1="130" x2="298" y2="130" stroke="#ffc21a" stroke-width="2.5" marker-end="url(#c1)"/>
<text x="206" y="18" fill="#e76624">brake</text><text x="206" y="252" fill="#9a9ca5">accelerate</text><text x="316" y="134" fill="#9a9ca5">turn</text>
<text x="380" y="60" fill="#e8e9ec">1. Straight: all the grip for braking</text>
<text x="380" y="100" fill="#e8e9ec">2. Entry: a bit of each (trail braking)</text>
<text x="380" y="140" fill="#e8e9ec">3. Apex: all of it for turning</text>
<text x="380" y="190" fill="#9a9ca5">Inside the circle: unused grip</text>
<text x="380" y="212" fill="#9a9ca5">Outside the circle: the tire slides</text>
</svg><figcaption>The friction circle: braking and turning share the same grip. The total vector cannot leave the circle.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w03-s1",
      title: "Friction and the grip coefficient",
      concept: `
Everything a race car does (braking, turning, accelerating) it does through **four patches of rubber the size of a hand** touching the asphalt. This week you will understand the physics of that contact. It is the foundation of everything that follows: driving, setup, aerodynamics and strategy.

## The law of friction

${FIG_ROZ}

The maximum force a tire can produce before it slides is:

$$F_{\\max} = \\mu \\cdot N$$

- $N$ is the **vertical load**: the force pressing the tire into the ground, in newtons.
- $\\mu$ (mu) is the **grip coefficient**: a unitless number that says how "sticky" the contact is.

| Contact | Approximate μ |
|---|---|
| Road tire on dry asphalt | 0.8 - 1.0 |
| Race tire, cold | 1.1 - 1.2 |
| Race tire at operating temperature | 1.4 - 1.8 |
| Wet asphalt with a rain tire | 0.6 - 0.9 |
| Ice | 0.1 |

A road tire can't go beyond μ ≈ 1. That is why a road car never exceeds 1 g, either braking or cornering.

## From force to acceleration

If there is only weight ($N = mg$), the maximum acceleration is:

$$a_{\\max} = \\frac{F_{\\max}}{m} = \\frac{\\mu\\, m g}{m} = \\mu\\, g$$

The mass cancels out! A car without wings can accelerate, brake or turn at most at $\\mu$ g. With a race tire ($\\mu \\approx 1.5$), about 1.5 g.

But the LC26 brakes at **4 g**. How is that possible? Thanks to **downforce**:

$$N = m g + F_{\\text{aero}}$$

$$a_{\\max} = \\mu\\,\\frac{m g + F_{\\text{aero}}}{m} = \\mu\\, g\\left(1 + \\frac{F_{\\text{aero}}}{m g}\\right)$$

The wings and the floor **press the car into the asphalt** without adding mass. More vertical load, more grip, and the mass to be stopped stays the same.

## The LC26's downforce

From the reference lap data (mass ≈ 800 kg with driver and fuel, weight ≈ 7850 N):

| Speed | Downforce | Compared with weight |
|---|---|---|
| 100 km/h | 1,860 N | 0.24 times |
| 150 km/h | 4,670 N | 0.6 times |
| 200 km/h | 8,730 N | 1.1 times |
| 250 km/h | 13,640 N | 1.7 times |

Above about 190 km/h, the downforce is greater than the car's weight: in theory it could drive **on the ceiling of a tunnel**.

## Calculating μ from telemetry

We can measure the LC26's μ with its own data. In the heaviest braking zone (T4, at 268 km/h):

- Deceleration: $a = 4.07\\,g = 39.9$ m/s²
- Braking force: $F = m a = 800 \\times 39.9 = 31{,}900$ N
- Vertical load: $N \\approx 7850 + 14{,}000 = 21{,}850$ N

$$\\mu \\approx \\frac{31{,}900}{21{,}850} \\approx 1.46$$

<div class="example">

**The same in the slowest corner.** At the T3 apex (61 km/h): $a_y = 1.61\\,g$, downforce of only 660 N.

$$\\mu \\approx \\frac{800 \\times 1.61 \\times 9.81}{7850 + 660} = \\frac{12{,}640}{8510} \\approx 1.49$$

The same μ ≈ 1.5 braking at 268 km/h and turning at 61 km/h. The physics adds up.

</div>

(The calculation is approximate: the air also brakes the car, and in reality μ drops a little when the load rises a lot. You will see this in week 9.)

## What makes μ go up or down

- **Tire temperature**: each compound has a window (week 10). Too cold or overheated, μ drops.
- **Compound**: softs grip more and last less.
- **Asphalt**: roughness, temperature, rubber laid down on the racing line.
- **Water**: μ drops a lot.
- **Wear**: a worn tire grips less.
- **Load**: the more load, slightly less μ (*load sensitivity*, week 9).
`,
      video: {
        watch: ["Why the friction force depends on the vertical load.", "What the coefficient μ means.", "Why a race tire can exceed μ = 1."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1** and look at lap **A** in the **Balance and aero** group: the **Downforce** chart.",
          "Watch how the downforce rises and falls with speed around the lap.",
          "Find the downforce right at the T3 apex (1319 m) and on the straight at 250 km/h (around 1530 m).",
          "With the formula $\\mu = m a / N$, calculate μ at the T3 apex with your numbers.",
        ],
      },
      checks: [
        { q: "How much downforce is there at the T3 apex (61 km/h)? Approximately, in N.", kind: "number", answer: 660, tol: 250, unit: "N", why: "About 660 N: at 61 km/h there is almost no downforce. The corner is taken on mechanical grip." },
        { q: "And at about 250 km/h, on the straight after T3?", kind: "number", answer: 11000, tol: 2500, unit: "N", hint: "Around 1530 m.", why: "About 10,500-11,500 N in that area. More than the car's weight." },
        { q: "If a car without wings has tires with μ = 1.5, what is the maximum lateral acceleration it can have?", kind: "number", answer: 1.5, tol: 0.05, unit: "g", why: "a = μ·g: 1.5 g. The mass cancels out." },
        { q: "Why does downforce increase the maximum acceleration while adding mass does not?", kind: "choice", options: ["Because downforce increases N without increasing the mass to be accelerated", "Because mass doesn't affect grip", "Because air is lighter", "Both increase the acceleration"], answer: 0, why: "With more mass N goes up, but so does the mass to move: it cancels out. Downforce only raises N." },
      ],
      quiz: [
        { q: "The maximum force of a tire is...", options: ["μ + N", "μ · N", "N / μ", "μ²"], answer: 1, why: "F = μ·N." },
        { q: "Without downforce, the maximum acceleration is...", options: ["μ · g", "μ / g", "μ · m", "Infinite"], answer: 0, why: "a = μ·g; the mass cancels out." },
        { q: "The LC26's μ measured from telemetry is about...", options: ["0.5", "1.0", "1.5", "4"], answer: 2, why: "≈1.46-1.49 at T4 and at T3." },
        { q: "At roughly what speed does the LC26's downforce exceed its weight?", options: ["60 km/h", "190 km/h", "300 km/h", "Never"], answer: 1, why: "Around 190-200 km/h." },
      ],
      cards: [
        { front: "Law of friction", back: "F_max = μ · N" },
        { front: "Maximum acceleration without wings", back: "a = μ · g (the mass cancels out)" },
        { front: "Maximum acceleration with downforce", back: "a = μ · g · (1 + F_aero / (m·g))" },
        { front: "LC26 μ measured at RISE", back: "≈ 1.5 (1.46 braking at T4, 1.49 at the T3 apex)." },
        { front: "LC26 downforce at 250 km/h", back: "≈ 13,600 N, 1.7 times its weight." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w03-s2",
      title: "The friction circle",
      concept: `
A tire has limited grip ($\\mu N$). That grip can be used for braking, for turning, for accelerating or for **a mix**. But not for everything at the maximum at the same time. This idea, the **friction circle**, explains almost all of driving technique.

## Forces that add up as vectors

A tire can produce force in two directions: **longitudinal** ($F_x$, braking or accelerating) and **lateral** ($F_y$, turning). The two add up as vectors, and the total cannot exceed the limit:

$$\\sqrt{F_x^2 + F_y^2} \\le \\mu N$$

Dividing by the mass, the same in accelerations:

$$\\sqrt{a_x^2 + a_y^2} \\le a_{\\max}$$

${FIG_CIRCULO}

If a driver uses 100 % of the grip for braking, there is nothing left for turning. If they use 80 % for braking, what is left is:

$$a_y = a_{\\max}\\sqrt{1 - 0.8^2} = 0.6\\, a_{\\max}$$

60 % for turning! Just by releasing 20 % of the brake, they already have more than half of the lateral grip. That is the reason for **trail braking**.

## The perfect driver lives on the edge

A perfect driver is **always on the edge of the circle**: at every instant they use 100 % of the available grip, and only change how it is shared.

1. **Straight-line braking**: at the very top (all brake).
2. **Entry**: the vector rotates toward the side. Releasing the brake while turning.
3. **Apex**: on the side (all turning).
4. **Exit**: the vector rotates downward (throttle).

A less skilled driver does things **separately**: brakes in a straight line, releases the brake, turns, straightens, accelerates. In the transitions, the vector is **inside** the circle: there is grip they don't use. That unused grip is lost time.

## In reality it is an ellipse (and it changes size)

The circle is a simplification. In reality:

- **It is more of an ellipse**: tires usually give a bit more grip braking than turning.
- **It is smaller when accelerating**: the engine only drives two wheels and has limited power. The LC26 reaches −4 g braking but only +1.8 g accelerating.
- **It changes with speed**: more speed, more downforce and a bigger circle.
- **Each wheel has its own**, with its own load (week 9).

## How it looks in the data

At T3 on the reference lap, look at how braking and turning cross over:

| Distance | ax | ay | Total $\\sqrt{a_x^2+a_y^2}$ |
|---|---|---|---|
| 1219 m (braking) | −2.96 | −0.33 | 2.98 g |
| 1284 m | −1.75 | −0.27 | 1.77 g |
| 1300 m (entry) | −0.72 | −0.86 | 1.12 g |
| 1308 m | −0.44 | −1.71 | 1.77 g |
| 1319 m (apex) | −0.05 | −1.60 | 1.60 g |

The total drops through the braking zone because the speed drops (and the downforce with it): **the circle keeps shrinking**. On entry (1300 m) there is a small dip, to 1.12 g: it is the moment of transition, where even the reference AI leaves a little grip unused.

<div class="example">

**How much grip is left for turning.** If at a given point the car can produce 3 g in total and the driver brakes at 2.4 g:

$$a_y = \\sqrt{3^2 - 2.4^2} = \\sqrt{9 - 5.76} = 1.8\\ g$$

There are 1.8 g left for turning: 60 % of the total, using 80 % for braking.

</div>

## What it means for the engineer

- If the driver **releases the brake abruptly** before turning: the vector passes through the inside of the circle. They lose time and the car usually **understeers** on entry too (week 11).
- If they **turn a lot while braking hard**: they go outside the circle. The car slides or locks a wheel.
- If they **apply a lot of throttle with a lot of steering lock**: they also go outside, this time at the rear. The car **oversteers** on exit.
`,
      video: {
        watch: ["How the point moves around the edge of the circle in a well-driven corner.", "What happens when the driver does things separately.", "Why trail braking makes better use of the grip."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1** and zoom in on **T3** (1200 to 1350 m) in lap A's **Longitudinal acceleration** and **Lateral acceleration** charts.",
          "Go through the corner and notice how ax drops (in absolute value) while ay rises.",
          "Pick three points (under braking, on entry and at the apex) and calculate the total $\\sqrt{a_x^2 + a_y^2}$.",
          "Do the same at **T4** (2190 to 2360 m).",
        ],
      },
      checks: [
        { q: "At T3, around 1308 m, lap A has ax ≈ −0.44 g and ay ≈ −1.71 g. What is the total acceleration?", kind: "number", answer: 1.77, tol: 0.05, unit: "g", why: "√(0.44² + 1.71²) = √(0.19 + 2.92) = 1.77 g." },
        { q: "If the car can produce 3 g in total and brakes at 2.4 g, how much is left for turning?", kind: "number", answer: 1.8, tol: 0.05, unit: "g", why: "√(9 − 5.76) = 1.8 g." },
        { q: "What is the maximum combined acceleration over the whole of lap A?", kind: "number", answer: 4.07, tol: 0.1, unit: "g", why: "4.07 g, in the T4 braking zone: almost pure straight-line braking, where there is the most downforce." },
        { q: "A driver fully releases the brake and then starts turning. According to the friction circle...", kind: "choice", options: ["They make better use of the grip", "They leave grip unused in the transition", "They go outside the circle", "It makes no difference"], answer: 1, why: "During the transition the vector is inside the circle." },
      ],
      quiz: [
        { q: "The friction circle says that...", options: ["Braking and turning use different grip", "Braking and turning share the same grip", "You can only turn", "Grip is infinite"], answer: 1, why: "√(Fx² + Fy²) ≤ μN." },
        { q: "Using 80 % of the grip for braking, how much is left for turning?", options: ["20 %", "40 %", "60 %", "80 %"], answer: 2, why: "√(1 − 0.64) = 0.6." },
        { q: "Why is the circle smaller when accelerating?", options: ["Because of the regulations", "Because only two wheels drive and power is limited", "Because of the air", "It isn't"], answer: 1, why: "The LC26: −4 g braking, +1.8 g accelerating." },
        { q: "Why does the circle shrink over a braking zone?", options: ["Because downforce falls", "Because the brakes heat up", "Because the steering turns", "It doesn't shrink"], answer: 0, why: "Less speed, less downforce, less grip." },
      ],
      cards: [
        { front: "Friction circle", back: "√(Fx² + Fy²) ≤ μ·N. Braking, turning and accelerating share the grip." },
        { front: "80 % braking: how much is left for turning?", back: "60 % (√(1 − 0.8²))." },
        { front: "The perfect driver...", back: "Lives on the edge of the circle: always uses 100 % of the grip and only changes how it is shared." },
        { front: "Why the circle is really a changing ellipse", back: "More grip braking than turning, less accelerating, and it grows with downforce (speed)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w03-s3",
      title: "The g-g diagram",
      concept: `
If you plot every sample of the lap as a point, with lateral acceleration on the horizontal axis and longitudinal on the vertical, you get the **g-g diagram**. It is the friction circle **for real**, measured. It is one of engineers' favorite tools because, at a glance, it tells you how much grip the driver uses and how.

## The reference lap's g-g

${FIG_GG}

Each blue point is a sample from the reference lap (2367 points, one in every two samples). Notice the shape:

- **Top** (braking): reaches 4 g. It is the largest part.
- **Sides** (turning): up to 3.3 g on each side.
- **Bottom** (accelerating): only up to 1.8 g. It is the smallest part.
- **The center**: many points near the origin. They are the straights, where the car neither brakes nor turns and barely accelerates (at 300 km/h it accelerates only 0.1-0.3 g).

The overall shape is a **mushroom** or a **half circle with a flat base**: the typical signature of a car with a lot of downforce.

## What you read in a g-g

1. **The size of the cloud**: how much grip the driver uses. If B's cloud is smaller than A's, B is not taking the car to the limit.
2. **The edge**: a good driver has a **full, round** edge. The points pile up on the outline.
3. **The diagonals**: if the cloud is shaped like a **cross** or a diamond (points on the axes but empty diagonals), the driver does things separately: brakes, releases, turns. Good trail braking **fills the diagonals**.
4. **Symmetry**: a car that is equally good turning left and right gives a symmetric cloud. If one side is shorter, it may be the track (few fast corners in that direction) or a problem with the car.

## The g-g and speed

A g-g of the whole lap mixes slow and fast corners, and the limit changes with speed (because of downforce). That is why engineers also plot it **by speed range**:

| Range | Typical LC26 lateral limit |
|---|---|
| < 100 km/h | ~1.6-1.9 g |
| 100-200 km/h | ~2-3 g |
| > 200 km/h | ~3-3.3 g |

At RISE, the maximum lateral acceleration (3.35 g) is in a corner at 215 km/h, in the linked corners section (around 3714 m).

## An important detail: not every corner is at the limit

Look at **T5**, the fast corner at 225-259 km/h: the car is at 75-97 % throttle, without braking, and with about 2.2-2.4 g lateral. If you calculate μ:

$$\\mu \\approx \\frac{800 \\times 2.4 \\times 9.81}{7850 + 11{,}900} \\approx 0.95$$

Far below 1.5. In other words: **T5 is not at the grip limit**. It is taken "flat out" (or nearly): the limit there is power, not the tire. On the g-g, those points sit **inside** the outline, not on the edge. That is normal and fine: you can't go faster if the engine has nothing more to give.

<div class="example">

**How an engineer would read a new driver's g-g.** Compare their cloud with the reference:

- Reaches 4 g braking, but cross-shaped → brakes hard but in a straight line, without trail braking.
- Stays at 2.5 g on the sides in fast corners → doesn't trust the downforce.
- At the bottom, points beyond 1.8 g with a lot of scatter → wheelspin when accelerating.

Three concrete instructions without having looked at a single corner.

</div>
`,
      video: {
        watch: ["The shape of the cloud for a fast driver and a slow one.", "The difference between a round cloud and a cross-shaped one.", "Why the accelerating part is smaller."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1** and look at lap **A** in **Lateral acceleration** and **Longitudinal acceleration**.",
          "Find the maximum lateral acceleration of the lap. Use the map to see which corner it is in and at what speed.",
          "Look at **T5** (2500 to 2790 m): write down the lateral acceleration, the throttle and the speed.",
          "With the lesson's figure in front of you, try to place the T4 braking, the T3 apex and T5 on it.",
        ],
      },
      checks: [
        { q: "At what speed is the lap's maximum lateral acceleration (3.35 g)?", kind: "number", answer: 215, tol: 10, unit: "km/h", why: "At about 215 km/h, around 3714 m, in the linked corners section." },
        { q: "What is the maximum lateral acceleration at T5 (2500-2790 m)?", kind: "number", answer: 2.4, tol: 0.15, unit: "g", why: "About 2.4 g, at the end of the corner (around 2770 m)." },
        { q: "How much throttle does the car have in the middle of T5 (around 2650 m)?", kind: "number", answer: 97, tol: 3, unit: "%", why: "97 %: the corner is taken practically flat out." },
        { q: "Is T5 at the grip limit?", kind: "choice", options: ["Yes, μ ≈ 1.5", "No: μ ≈ 0.95, it is limited by power", "It can't be known"], answer: 1, why: "With 11,900 N of downforce, 2.4 g gives μ ≈ 0.95. It has grip to spare: it can't go faster because the engine has nothing more to give." },
      ],
      quiz: [
        { q: "What is plotted on a g-g diagram?", options: ["Speed against distance", "Lateral against longitudinal acceleration", "rpm against gear", "Time against lap"], answer: 1, why: "Each sample is a point (ay, ax)." },
        { q: "A cross-shaped cloud indicates...", options: ["A perfect driver", "That the driver brakes and turns separately", "A lot of downforce", "A sensor fault"], answer: 1, why: "Empty diagonals = no trail braking." },
        { q: "Why is the bottom part (accelerating) the smallest?", options: ["Because of the brakes", "Because the engine and traction limit more than the brakes", "Because of the air", "Because of the regulations"], answer: 1, why: "Two driven wheels and limited power." },
        { q: "Points inside the outline in a fast corner taken flat out mean...", options: ["Always a driver error", "That the limit is power, not grip", "A car fault", "Rain"], answer: 1, why: "As at T5." },
      ],
      cards: [
        { front: "g-g diagram", back: "Cloud of points (ay, ax) for the whole lap. Its outline is the real grip limit." },
        { front: "Cross-shaped cloud", back: "The driver brakes and turns separately. The diagonals are missing (trail braking)." },
        { front: "Typical g-g shape of a car with a lot of downforce", back: "A mushroom: large at the top (braking), large on the sides, small at the bottom (accelerating)." },
        { front: "T5 at RISE", back: "Fast corner at 225-259 km/h, almost flat out, 2.4 g. Not at the grip limit (μ ≈ 0.95)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w03-s4",
      title: "Maximum cornering speed",
      concept: `
How fast can a corner be taken? With what you already know (friction and lateral acceleration) you can calculate it. It is one of the most useful formulas of the course: lap simulators use it to predict lap times.

## Centripetal acceleration

To follow a corner of radius $r$ at speed $v$, the car needs an acceleration toward the center of the corner:

$$a_y = \\frac{v^2}{r}$$

The tires provide this acceleration with their lateral force. The limit is $a_y \\le \\mu g$ (without aerodynamics). Setting them equal:

$$\\frac{v^2}{r} = \\mu g \\quad\\Longrightarrow\\quad \\boxed{v_{\\max} = \\sqrt{\\mu\\, g\\, r}}$$

- Speed grows with the **square root** of the radius: a corner with **twice** the radius is taken only **41 %** faster ($\\sqrt 2 = 1.41$).
- And with the square root of μ: 10 % more grip gives only 5 % more speed.

## Calculating the radius from telemetry

The other way round, if you know $v$ and $a_y$, you can work out the radius of the corner:

$$r = \\frac{v^2}{a_y}$$

<div class="example">

**The radius of T3.** At the apex: $v = 61$ km/h $= 16.9$ m/s, $a_y = 1.61\\,g = 15.8$ m/s².

$$r = \\frac{16.9^2}{15.8} = 18\\ \\text{m}$$

A hairpin with an 18 m radius. With $\\mu = 1.48$ and no aerodynamics:

$$v_{\\max} = \\sqrt{1.48 \\times 9.81 \\times 18} = 16.2\\ \\text{m/s} = 58\\ \\text{km/h}$$

The car goes through at 61 km/h. The missing 3 km/h come from the little downforce there is at that speed.

</div>

## With downforce

Downforce grows with $v^2$. We write it as $F_{\\text{aero}} = k\\,v^2$. For the LC26, at 250 km/h (69.4 m/s) there are 13,640 N, so:

$$k = \\frac{13{,}640}{69.4^2} \\approx 2.8\\ \\text{N}/(\\text{m/s})^2$$

Now the lateral limit is:

$$m\\frac{v^2}{r} = \\mu\\,(m g + k v^2)$$

Solving for $v$:

$$\\boxed{v_{\\max} = \\sqrt{\\frac{\\mu\\, g\\, r}{1 - \\dfrac{\\mu\\, k\\, r}{m}}}}$$

The denominator is the effect of aerodynamics: the larger $r$ (fast corners), the more important it is. And if $\\mu k r / m \\ge 1$... the formula says **there is no limit**: downforce grows faster than what is needed to turn, and the corner can be taken flat out. That is what happens in very fast corners: they are limited by power, not grip.

<div class="example">

**T3 with aerodynamics.** $\\mu k r / m = 1.48 \\times 2.8 \\times 18 / 800 = 0.093$.

$$v_{\\max} = \\frac{16.2}{\\sqrt{1 - 0.093}} = 17.0\\ \\text{m/s} = 61.3\\ \\text{km/h}$$

**61 km/h, exactly what the car does!** With three numbers (μ, k and r) you predict the minimum corner speed.

</div>

## Slow corners and fast corners

The formula shows why downforce matters so much more in fast corners. For the LC26 (μ = 1.48, k = 2.8, m = 800):

| Radius | Without aero | With aero | Gain |
|---|---|---|---|
| 18 m (T3) | 58 km/h | 61 km/h | +5 % |
| 40 m | 87 km/h | 98 km/h | +13 % |
| 100 m | 137 km/h | 198 km/h | +44 % |
| 150 m | 168 km/h | 356 km/h (more than top speed: flat out) | +112 %! |

From a radius of about 190 m, $\\mu k r / m \\ge 1$: the corner is taken flat out.

## The radii at RISE (calculated with $r = v^2 / a_y$)

| Corner | Minimum speed | $a_y$ | Approximate radius |
|---|---|---|---|
| T3 | 61 km/h | 1.61 g | 18 m |
| T14 | 78 km/h | 1.45 g | 33 m |
| T6-7 | 102 km/h | 1.97 g | 41 m |
| T2 | 134 km/h | 2.19 g | 65 m |

(They are approximate: the driver is not exactly at the limit at every point, and the corner is not a perfect circle.)
`,
      video: {
        watch: ["The formula v = √(μ·g·r) and where it comes from.", "How it changes with downforce.", "Why some very fast corners are taken flat out."],
      },
      practice: {
        kind: "aero",
        steps: [
          "First, open **Case 1** and on lap A measure the minimum speed and the lateral acceleration at the **T14** apex (around 4995 m). Calculate the radius with $r = v^2 / a_y$.",
          "Now open the **Aero engineer**. Try the **High downforce** configuration and see how much downforce it gives at 250 km/h compared with **Balanced**.",
          "Using the formula with aerodynamics, think: in which RISE corners would that extra downforce help more, at T3 or in the linked corners section (147-175 km/h)?",
          "You don't need to test it on track yet: you will do that in week 16.",
        ],
      },
      checks: [
        { q: "Calculate the radius of T14: v = 78 km/h and a_y = 1.45 g.", kind: "number", answer: 33, tol: 3, unit: "m", hint: "78 / 3.6 = 21.7 m/s; 1.45 × 9.81 = 14.2 m/s².", why: "21.7² / 14.2 = 33 m." },
        { q: "Without aerodynamics, with μ = 1.5, at what speed is a corner with a 50 m radius taken?", kind: "number", answer: 98, tol: 3, unit: "km/h", why: "√(1.5 × 9.81 × 50) = 27.1 m/s = 98 km/h." },
        { q: "If the radius doubles, the maximum speed (without aero) is multiplied by...", kind: "number", answer: 1.41, tol: 0.02, unit: "", why: "√2 = 1.41." },
        { q: "In which corners does downforce help most?", kind: "choice", options: ["In slow, small-radius corners", "In fast, large-radius corners", "The same in all"], answer: 1, why: "The term μkr/m grows with r: in fast corners aero is in charge." },
      ],
      quiz: [
        { q: "Centripetal acceleration in a corner of radius r at speed v:", options: ["v / r", "v² / r", "v · r", "r / v²"], answer: 1, why: "a = v²/r." },
        { q: "Maximum cornering speed without aero:", options: ["μ·g·r", "√(μ·g·r)", "μ·g/r", "√(μ/(g·r))"], answer: 1, why: "v = √(μ·g·r)." },
        { q: "The radius of T3 is about...", options: ["5 m", "18 m", "100 m", "500 m"], answer: 1, why: "16.9² / 15.8 ≈ 18 m." },
        { q: "If μ·k·r/m ≥ 1, the corner...", options: ["Is impossible", "Can be taken flat out: it is limited by power", "Is very slow", "Requires braking"], answer: 1, why: "Downforce grows faster than what is needed to turn." },
      ],
      cards: [
        { front: "Maximum cornering speed without aerodynamics", back: "v = √(μ · g · r)" },
        { front: "Maximum speed with downforce F = k·v²", back: "v = √( μ·g·r / (1 − μ·k·r/m) )" },
        { front: "Radius of a corner from telemetry", back: "r = v² / a_y" },
        { front: "Radii at RISE", back: "T3 ≈ 18 m, T14 ≈ 33 m, T6-7 ≈ 41 m, T2 ≈ 65 m." },
        { front: "LC26 aero constant", back: "k ≈ 2.8 N/(m/s)² (13,640 N at 250 km/h)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w03-s5",
      title: "Braking distance",
      concept: `
The last piece of the physics of grip: how many meters does a car need to go from one speed to another? With this you will be able to tell whether a driver brakes where they should, and understand why downforce lets an F1 car brake in so few meters.

## The basic formula

With a constant deceleration $a$, to go from $v_1$ to $v_2$:

$$v_2^2 = v_1^2 - 2\\,a\\,d \\quad\\Longrightarrow\\quad \\boxed{d = \\frac{v_1^2 - v_2^2}{2a}}$$

- Distance grows with the **square** of speed: braking from 300 km/h takes 4 times more meters than from 150.
- And it is inversely proportional to deceleration: brake twice as hard, half the meters.

Without aerodynamics, $a = \\mu g$:

$$d = \\frac{v_1^2 - v_2^2}{2\\,\\mu\\, g}$$

<div class="example">

**A road car versus the LC26.** From 300 to 84 km/h (83.3 to 23.3 m/s):

- Road car, $\\mu = 1$: $d = \\dfrac{83.3^2 - 23.3^2}{2 \\times 9.81} = \\dfrac{6939 - 543}{19.6} = 326$ m
- Race tire without aero, $\\mu = 1.5$: $d = 217$ m
- The real LC26 at T4 (from 307 to 84 km/h): **151 m**

That saving of 70 m is the downforce.

</div>

## Deceleration is not constant

In a car with a lot of downforce, the deceleration **changes** during the braking zone:

- At the start (high speed): a lot of downforce, a lot of grip, **maximum deceleration** (4 g at T4).
- At the end (low speed): little downforce, less grip, less deceleration (1-1.5 g).
- On top of that, **air resistance** helps a lot at the start (at 300 km/h, about 6,700 N with the wing closed: almost 0.9 g on its own).

That is why the **average deceleration** is used:

$$\\bar a = \\frac{v_1^2 - v_2^2}{2d}$$

At T4: $\\bar a = \\dfrac{85.3^2 - 23.3^2}{2 \\times 151} = 22.3$ m/s² $= 2.27\\,g$. The average is a little more than half the peak.

## The braking zones at RISE

| Corner | Starts | From → to | Distance | Time |
|---|---|---|---|---|
| T3 | 1202 m | 250 → 61 km/h | 117 m | 3.0 s |
| T4 | 2194 m | 307 → 84 km/h | 151 m | 3.7 s |

## Why the braking point matters so much

Now you can calculate how much time is lost by braking early. If a driver brakes $\\Delta d$ meters earlier, they cover those meters at much lower speed than they could. An approximation:

$$\\Delta t \\approx \\Delta d \\left(\\frac{1}{\\bar v_{\\text{braking}}} - \\frac{1}{v_{\\text{straight}}}\\right)$$

But there is one more effect: if they brake earlier and softer, they reach corner speed **before the corner**, and roll slowly for a few meters. In Case 1, braking 34 m earlier at T3 costs **0.37 s**: a huge amount for just 34 meters.

## The square rule

The relation $d \\propto v^2$ has a very important practical consequence for the engineer:

| Arrival speed | Distance (same deceleration) |
|---|---|
| 200 km/h | 1× |
| 250 km/h | 1.56× |
| 300 km/h | 2.25× |

If a setup (for example, less downforce) makes the car arrive **10 km/h faster** at the end of a straight, the driver has to **brake earlier**. And on top of that, with less downforce, they brake less hard. The two effects add up, and you will see it in week 16 with the aero engineer.
`,
      video: {
        watch: ["How many meters an F1 car needs to brake from 300 to 100 km/h.", "How much the air helps at the start of the braking zone.", "Why deceleration drops at the end of the braking zone."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1** and look at lap A's **T4** braking zone (2190 to 2360 m) in **Speed**, **Brake** and **Longitudinal acceleration**.",
          "Write down where braking starts, the initial speed, where it reaches minimum speed and what that speed is.",
          "Calculate the braking distance and the average deceleration with the lesson's formulas.",
          "Compare the deceleration at the start of the braking zone with the one at the end. Why are they so different?",
          "Do the same with the **T2** braking zone (from ~682 m).",
        ],
      },
      checks: [
        { q: "How many meters long is the T4 braking zone (from pressing the brake to minimum speed)?", kind: "number", answer: 151, tol: 8, unit: "m", why: "From 2194 to 2344 m: 151 m." },
        { q: "What is the average deceleration of that braking zone? (from 307 to 84 km/h in 151 m)", kind: "number", answer: 2.27, tol: 0.1, unit: "g", why: "(85.3² − 23.3²) / (2 × 151) = 22.3 m/s² = 2.27 g." },
        { q: "How many meters would a road car (μ = 1, no aero) need to go from 250 to 61 km/h?", kind: "number", answer: 231, tol: 8, unit: "m", why: "(69.4² − 16.9²) / (2 × 9.81) = 231 m. The LC26 does it in 117 m." },
        { q: "If a car arrives 20 % faster at a braking zone, with the same deceleration it needs...", kind: "choice", options: ["20 % more meters", "44 % more meters", "Twice as many", "The same"], answer: 1, why: "1.2² = 1.44." },
      ],
      quiz: [
        { q: "Braking distance with constant deceleration:", options: ["(v₁ − v₂)/a", "(v₁² − v₂²)/(2a)", "v₁·a", "a/v²"], answer: 1, why: "From v₂² = v₁² − 2ad." },
        { q: "Why does the LC26's deceleration drop at the end of a braking zone?", options: ["Cold brakes", "Downforce and air resistance fall", "The driver gets tired", "It doesn't drop"], answer: 1, why: "Both depend on v²." },
        { q: "Braking from 300 km/h instead of 150 km/h (at the same deceleration) takes...", options: ["Twice as many meters", "Four times as many meters", "The same", "Half"], answer: 1, why: "d ∝ v²." },
        { q: "In Case 1, braking 34 m earlier at T3 costs...", options: ["0.01 s", "0.1 s", "0.37 s", "1 s"], answer: 2, why: "About 0.37 s." },
      ],
      cards: [
        { front: "Braking distance", back: "d = (v₁² − v₂²) / (2a). Without aero: a = μ·g." },
        { front: "Average deceleration of a measured braking zone", back: "ā = (v₁² − v₂²) / (2d)" },
        { front: "T4 braking zone at RISE", back: "307 → 84 km/h in 151 m and 3.7 s. Peak −4.07 g, average 2.27 g." },
        { front: "Square rule", back: "Arriving 20 % faster = 44 % more braking distance." },
      ],
    },
  ],
  test: [
    { q: "The maximum force of a tire is...", options: ["μ + N", "μ · N", "N / μ", "μ / N"], answer: 1, why: "F = μ·N." },
    { q: "Why does downforce allow braking at 4 g?", options: ["It increases the mass", "It increases the vertical load without increasing the mass", "It reduces μ", "It doesn't"], answer: 1, why: "N goes up, m doesn't." },
    { q: "Using 80 % of the grip for braking, what is left for turning:", options: ["20 %", "60 %", "80 %", "0 %"], answer: 1, why: "√(1 − 0.64) = 0.6." },
    { q: "A cross-shaped g-g cloud indicates:", options: ["Perfect trail braking", "Braking and turning separately", "A lot of downforce", "Rain"], answer: 1, why: "Empty diagonals." },
    { q: "Why is the accelerating part of the g-g the smallest?", options: ["Limited traction and power", "Brakes", "Air", "Regulations"], answer: 0, why: "Two driven wheels and finite power." },
    { q: "Maximum cornering speed without aero:", options: ["√(μ·g·r)", "μ·g·r", "μ/r", "g·r"], answer: 0, why: "v = √(μ·g·r)." },
    { q: "The radius of a corner from telemetry:", options: ["v/a_y", "v²/a_y", "a_y/v", "v·a_y"], answer: 1, why: "r = v²/a_y." },
    { q: "Downforce helps most in corners that are...", options: ["Slow", "Fast", "The same", "Never"], answer: 1, why: "The term μkr/m grows with r." },
    { q: "Braking from twice the speed takes:", options: ["Twice as many meters", "Four times as many meters", "The same", "Half"], answer: 1, why: "d ∝ v²." },
    { q: "The LC26's μ measured from its telemetry is about:", options: ["0.8", "1.0", "1.5", "4"], answer: 2, why: "≈1.46-1.49." },
  ],
};

export default content;
