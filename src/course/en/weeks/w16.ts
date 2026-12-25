import type { WeekContent } from "../../types";

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w16-s1",
      title: "Downforce and v²",
      concept: `
You have looked at the wing and the floor separately. This week you look at the **whole car on track**: how much downforce it has in each corner, how it is split between the axles, how it changes with ride height and active aero, and what the best setup for RISE is. This is the daily work of the **trackside aerodynamicist**.

## Downforce in each corner

$$F_{\\text{aero}} = k\\, v^2 \\qquad (k \\approx 2.8\\ \\text{N/(m/s)}^2\\ \\text{on the LC26, in corners})$$

Measured on the reference lap (**downforce** channel):

| Speed | Downforce | Relative to weight (7850 N) |
|---|---|---|
| 100 km/h | ~1860 N | 0.24 × |
| 150 km/h | ~4670 N | 0.59 × |
| 200 km/h | ~8730 N | 1.1 × |
| 250 km/h | ~13,640 N | 1.7 × |

## Why downforce is worth more in fast corners

Maximum lateral grip is $\\mu (m g + k v^2)$. In the corner, that has to equal $m v^2/R$:

$$\\frac{m v^2}{R} = \\mu (m g + k v^2) \\Rightarrow v_{\\text{max}} = \\sqrt{\\frac{\\mu g R}{1 - \\mu k R / m}}$$

<div class="example">

**Two corners at RISE** (μ ≈ 1.47, m = 800 kg, k = 2.8):

- **T3** (R = 18 m): $\\mu k R/m = 1.47 \\times 2.8 \\times 18 / 800 = 0.093$. Without aero: $\\sqrt{1.47 \\times 9.81 \\times 18} = 16.1$ m/s. With aero: $16.1/\\sqrt{0.907} = 16.9$ m/s. **+5 %**.
- **Corner with R = 150 m**: $\\mu k R / m = 0.77$. Without aero: 46.5 m/s (167 km/h). With aero: $46.5/\\sqrt{0.23} = 97$ m/s (349 km/h): the car would take it flat out.

With this model, **downforce barely matters in slow corners and is everything in fast ones**. That is why a slow circuit like RISE rewards low drag.

</div>

## Downforce is not constant

In the telemetry, $k = F/v^2$ is not fixed: it drops on the straights (from 2.8 to 1.8-2.3), because:

1. **Straight-line mode** opens the wings (next session).
2. At high speed the car **gets squashed** onto the ground (by its own downforce): ride height changes and, with ground effect, so does downforce.
3. Under braking the nose drops and under acceleration it rises: **pitch** changes the ride height at each axle.
`,
      video: {
        watch: ["Downforce versus speed.", "Slow corners (mechanical) versus fast corners (aero).", "How the setup changes from circuit to circuit."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**, lap **A**, group **Balance and aero**: look at the **downforce** channel along the lap.",
          "Write down the downforce at the apex of T3 (61 km/h), T4 (84 km/h) and at T5 (~225 km/h).",
          "Divide each downforce figure by v² (in m/s): does it always come out similar (~2.8)?",
          "Find where k = F/v² drops the most: does it match the straights?",
        ],
      },
      checks: [
        { q: "LC26 downforce at 180 km/h with k = 2.8:", kind: "number", answer: 7000, tol: 100, unit: "N", why: "2.8 × 50² = 7000 N: almost its weight." },
        { q: "μkR/m in a 60 m corner (μ 1.47, k 2.8, m 800):", kind: "number", answer: 0.31, tol: 0.01, unit: "", why: "1.47 × 2.8 × 60 / 800 = 0.309." },
        { q: "How much faster does downforce let you take that 60 m corner?", kind: "number", answer: 20, tol: 2, unit: "%", why: "1/√(1 − 0.309) = 1.20: 20 %." },
      ],
      quiz: [
        { q: "Downforce matters most in...", options: ["Slow corners", "Fast corners", "The same in all of them", "Straights"], answer: 1, why: "F ∝ v²." },
        { q: "k = F/v² drops on the straights because of...", options: ["Straight-line mode and the car squashing down", "The engine", "The brakes", "Nothing"], answer: 0, why: "Active aero and ride height." },
        { q: "At 200 km/h the LC26's downforce is...", options: ["0.1 × its weight", "~1.1 × its weight", "10 × its weight", "Nothing"], answer: 1, why: "8730 N." },
      ],
      cards: [
        { front: "Maximum cornering speed with aero", back: "v = √(μgR / (1 − μkR/m))" },
        { front: "LC26 downforce", back: "k ≈ 2.8 N/(m/s)² in corners: 1860 N at 100 km/h, 13,640 N at 250 km/h." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w16-s2",
      title: "Aero balance",
      concept: `
## What it is

**Aero balance** is the share of downforce that goes to the **front axle**:

$$\\text{balance} = \\frac{F_{\\text{aero, front}}}{F_{\\text{aero, total}}}$$

On the stock LC26 it is **47.3 %**. The weight is 45.4 % at the front: the aero puts slightly more load on the front than the weight does.

## Why it matters

In fast corners, grip comes mostly from aero. If the aero loads one axle more, that axle has more grip:

- **Balance further forward** → less understeer in fast corners. Go too far and you get oversteer: very dangerous at 250 km/h.
- **Balance further back** → more stable, more understeer.

Drivers want the car **stable** in fast corners, so the balance is left slightly rearward of what a neutral car would have.

## How the balance moves on the LC26

Aero engineer data:

| Change | Downforce at 250 km/h | Drag | Front balance |
|---|---|---|---|
| Baseline | 1352 kg | 501 kg | 47.3 % |
| Front wing +10 clicks | 1358 kg | 507 kg | 47.6 % |
| Front wing +25 | 1367 kg | 516 kg | 48.2 % |
| Rear wing +10 | 1374 kg | 509 kg | 46.5 % |
| Rear wing −25 | 1299 kg | 480 kg | 49.4 % |
| Front ride height −8 mm | 1395 kg | 501 kg | 47.2 % |
| Rear ride height −8 mm | 1405 kg | 501 kg | 46.8 % |

These are **small** changes, as on a real car: an engineer moves the balance half a point at a time.

## Balance changes with speed and attitude

On many cars the balance is not the same at 150 as at 300 km/h. It also changes under braking (the nose drops: more front downforce if the front wing gets closer to the ground) and under acceleration. That is why a car can understeer in medium-speed corners and oversteer in very fast ones. Tuning the balance **"migration"** is one of an aerodynamicist's finest jobs.

<div class="example">

**Link to week 11.** The LC26 understeers at the apex of slow corners, but the aero has almost no say there. That is what the anti-roll bars and springs are for (week 12). The aero balance is tuned by looking at the **fast corners**: at RISE, T5 and the T8-13 sequence.

</div>
`,
      video: {
        watch: ["What aero balance is and how it is calculated.", "What happens if you add downforce on only one axle.", "How the balance affects stability in fast corners."],
      },
      practice: {
        kind: "aero",
        steps: [
          "Open the **Aero engineer**. Move the **Front wing** from −25 to +25 and watch **Balance (front downforce)** and the total downforce.",
          "Do the same with the **Rear wing**.",
          "Lower only the front ride height 8 mm, then only the rear: what does each one do to the balance?",
          "Find a combination that keeps the balance at 47.3 % but with more total downforce.",
        ],
      },
      checks: [
        { q: "Stock LC26 balance:", kind: "number", answer: 47.3, tol: 0.1, unit: "%", why: "47.3 % at the front." },
        { q: "With the rear wing at −25 clicks, the balance goes to...", kind: "number", answer: 49.4, tol: 0.2, unit: "%", why: "Less downforce at the rear: the split moves forward." },
        { q: "To remove understeer in fast corners, the aero balance should go...", kind: "choice", options: ["Further forward", "Further back"], answer: 0, why: "More front downforce = more front grip." },
      ],
      quiz: [
        { q: "Aero balance is...", options: ["The total downforce", "The share of downforce on the front axle", "The weight", "The drag"], answer: 1, why: "Downforce split." },
        { q: "The aero balance is tuned mostly by looking at...", options: ["Slow corners", "Fast corners", "Straights", "The pit lane"], answer: 1, why: "Where aero rules." },
        { q: "In fast corners drivers prefer a car that is...", options: ["Oversteering", "Stable (slightly understeering)", "Without downforce", "Very low"], answer: 1, why: "Safety." },
      ],
      cards: [
        { front: "LC26 aero balance", back: "47.3 % front (weight: 45.4 %). Front wing +10: 47.6 %; rear +10: 46.5 %." },
        { front: "Balance forward / rearward", back: "Forward: less understeer in fast corners (risk of oversteer). Rearward: more stable." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w16-s3",
      title: "Ride height and rake",
      concept: `
## Ride height

With ground effect, the car's ride height is the most powerful aero control:

| Ride height (front and rear) | Downforce at 250 km/h | Drag | Efficiency | Lap |
|---|---|---|---|---|
| 0 mm | 1352 kg | 501 kg | 2.70 | 1:34.55 |
| −8 mm | 1525 kg | 501 kg | 3.05 | 1:34.38 |
| −15 mm | 1586 kg | 501 kg | 3.17 | 1:34.39 |

From −8 to −15 mm downforce keeps rising, but the lap **does not improve**. Why? Remember session 1: at RISE almost every corner is slow or medium speed, where extra downforce barely buys time. And in real life, lower still brings bottoming, porpoising and plank wear.

## Rake

**Rake** is the ride-height difference between rear and front (nose lower than the tail). With the 2014-2021 cars, lots of rake gave a "bigger" diffuser and more downforce (Red Bull was famous for it). With the 2022-2026 ground-effect cars, the floor works better **flatter** and the cars run little rake.

On the LC26, lowering only the tail 8 mm (less rake) gives 1405 kg and moves the balance rearward (46.8 %); lowering only the nose gives 1395 kg and barely moves the balance (47.2 %).

## 2026 active aero

The 2026 regulations introduce **movable** wings front and rear, with two positions:

- **Corner mode** (*Z-mode*): wings closed, maximum downforce.
- **Straight-line mode** (*X-mode*): wings open on the designated straights, minimum drag.

<div class="example">

**The LC26 on the reference lap.** The drag coefficient ($F/v^2$) from the drag channel:

| Zone | Drag k | Downforce k |
|---|---|---|
| Corners (corner mode) | 0.89 | ~2.8 |
| Straights (straight-line mode) | 0.61 | ~2.2-2.4 |

It opens on the main straight (up to about 380 m), on the straight from T3 to T4 (from about 1480 to 2100 m) and on the exit of T14 (from about 5180 m). **Drag drops by 32 %**: that is why the LC26 reaches 313 km/h with "only" 435 kW.

</div>

The 2026 aerodynamicist has to design **two cars**: one for corners and one for straights, and make the transition between them smooth and safe (so the car doesn't lose the rear when the wings close under braking).
`,
      video: {
        watch: ["How the wings move.", "Where straight-line mode can be used.", "What changes for drivers and engineers."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**, lap **A**, group **Balance and aero**: look at the **drag** channel along the lap.",
          "Find where it steps down (straight-line mode opens) and where it goes back up.",
          "Calculate k = drag/v² just before and just after the step on the straight from T3 to T4.",
          "Open the **Aero engineer** and compare downforce and efficiency at −8 and −15 mm.",
        ],
      },
      checks: [
        { q: "How much does drag drop in straight-line mode? (k from 0.89 to 0.61)", kind: "number", answer: 31, tol: 2, unit: "%", why: "1 − 0.61/0.89 = 31.5 %." },
        { q: "How much does the lap gain from −8 to −15 mm?", kind: "number", answer: 0, tol: 0.02, unit: "s", why: "Nothing (1:34.38 vs 1:34.39): the extra downforce buys no time at RISE." },
        { q: "Ground-effect cars run...", kind: "choice", options: ["Lots of rake", "Little rake (flatter)", "Always negative rake"], answer: 1, why: "The floor works better flat." },
      ],
      quiz: [
        { q: "Rake is...", options: ["The average ride height", "The ride-height difference between rear and front", "The wing angle", "The drag"], answer: 1, why: "Nose low, tail high." },
        { q: "The 2026 straight-line mode...", options: ["Closes the wings", "Opens the wings to remove drag", "Raises the power", "Brakes"], answer: 1, why: "X-mode." },
        { q: "Lowering the car further always gains time:", options: ["True", "False: there comes a point where it no longer pays off"], answer: 1, why: "−15 mm doesn't improve on −8 mm at RISE." },
      ],
      cards: [
        { front: "LC26 ride height", back: "−8 mm: 1525 kg and 1:34.38 · −15 mm: 1586 kg and 1:34.39 (not worth it)." },
        { front: "2026 active aero", back: "Corner mode (downforce) and straight-line mode (−32 % drag on the LC26)." },
        { front: "Rake", back: "Rear ride height − front. Key in 2014-2021; little on ground-effect cars." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w16-s4",
      title: "Practice: Aero engineer",
      concept: `
## The downforce packages

The LC26 has three packages (wings of different specification), like real teams:

| Package | Downforce at 250 km/h | Drag | Efficiency | Balance | Top speed | Lap |
|---|---|---|---|---|---|---|
| Low downforce | 1280 kg | 450 kg | **2.84** | 49.3 % | **319 km/h** | **1:34.40** |
| Balanced | 1352 kg | 501 kg | 2.70 | 47.3 % | 313 km/h | 1:34.55 |
| High downforce | 1410 kg | 531 kg | 2.66 | 46.3 % | 308 km/h | 1:34.65 |

At RISE the **low downforce** package wins: more efficient and 6 km/h more top speed. The downforce it gives up barely matters in slow corners.

## Reading the setup's effect on the lap

When you compare two laps in the viewer (low downforce vs high downforce), look for:

1. **Straights**: the low-downforce car is faster; the delta drops on every straight.
2. **Fast corners** (T5, T8-13): the high-downforce car may go through a bit faster.
3. **Slow corners** (T3, T14): almost the same.
4. **Braking**: with more downforce you can brake harder at high speed.

That way you know **where** time is gained and lost, not just how much.

<div class="example">

**Combining.** Low downforce and −8 mm together: 1453 kg of downforce, 450 kg of drag, efficiency **3.23**. It is the most efficient of the basic combinations. Will it be the fastest? You find out in the challenge.

</div>

## A working method for the trackside aerodynamicist

1. Choose the **downforce level** (package) for the type of circuit.
2. Set the **ride height** for the best efficiency without touching the ground.
3. Tune the **balance** with the wings (clicks), looking at the fast corners and at what the driver says.
4. Check on track and in the viewer **where** each change gains or loses.
`,
      video: {
        watch: ["Sensor rakes (aero rakes) and flow-vis paint.", "How what CFD said is checked on track.", "How the aero package is chosen."],
      },
      practice: {
        kind: "aero",
        steps: [
          "Open the **Aero engineer**. Run the **Low downforce** package on track and then the **High downforce** one (everything else at 0).",
          "Compare them in the viewer: where does each one gain time? Look at the speed on the straights and in T5.",
          "Try **Low downforce** with **−8 mm** front and rear. Write down the time.",
          "Write in your notes where each configuration gains and why.",
        ],
      },
      checks: [
        { q: "Top speed of the low-downforce package:", kind: "number", answer: 319, tol: 2, unit: "km/h", why: "319 vs 313 (balanced) and 308 (high downforce)." },
        { q: "Efficiency of low downforce at −8 mm (1453/450):", kind: "number", answer: 3.23, tol: 0.03, unit: "", why: "The most efficient of the basic options." },
        { q: "Where does the high-downforce package gain?", kind: "choice", options: ["On the straights", "In fast corners and high-speed braking", "In slow corners"], answer: 1, why: "Where downforce matters." },
      ],
      quiz: [
        { q: "At RISE the winning package is...", options: ["High downforce", "Low downforce", "Balanced", "All the same"], answer: 1, why: "Slow circuit with long straights." },
        { q: "The order of the trackside aero method is...", options: ["Balance, ride height, package", "Package, ride height, balance, check", "Change everything at once", "Copy the rival"], answer: 1, why: "From coarse to fine." },
      ],
      cards: [
        { front: "LC26 packages at RISE", back: "Low downforce 1:34.40 (319 km/h) · balanced 1:34.55 · high downforce 1:34.65." },
        { front: "Trackside aero method", back: "Downforce level → ride height → balance → check where it gains in the viewer." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w16-s5",
      title: "Aero challenge: the fastest lap",
      concept: `
## The challenge

Find the LC26's fastest aero setup at RISE (package, wings and ride heights). The reference is the baseline setup: **1:34.55**.

| Medal | Time |
|---|---|
| Bronze | under 1:34.40 |
| Silver | under 1:34.30 |
| Gold | under 1:34.25 |

## Hints

1. Start with the big things: the **package** and the **ride height**.
2. Remember that the corners at RISE are slow: efficiency matters more than downforce.
3. Once you have the big things, fine-tune with the wings. **A few clicks at a time.**
4. Use the viewer to see **where** each change gains or loses.
5. Lower is not always better.

## The final aerodynamics report

1. **Chosen configuration** and time vs the baseline.
2. **Where it gains** (straights, fast corners, braking), using the viewer.
3. **Aero numbers**: downforce, drag, efficiency and balance vs the baseline.
4. **Risks**: what would happen at a circuit with fast corners? And behind another car (dirty air)? Does it bottom out with a full tank?

<div class="example">

**Food for thought (no solution).** If you could also change the mechanical setup (week 12), would the two add up? Think about which parts of the lap each one improves: the mechanical setup gained on the slow exits and T14; the aero, on the straights. They touch different zones, so they are likely to add up better than two mechanical changes would with each other.

</div>
`,
      video: {
        watch: ["The trade-off between qualifying and the race.", "How dirty air affects the race.", "Why teams sometimes choose more downforce than ideal for one lap."],
      },
      practice: {
        kind: "aero",
        steps: [
          "Open the **Aero engineer** and find the fastest lap (reference 1:34.55).",
          "Write down each run with its hypothesis, as in week 12.",
          "Write the final aerodynamics report in your notes.",
          "Take the **week's test**.",
        ],
      },
      checks: [
        { q: "Enter your best time (in seconds, e.g. 94.30). The best found is 94.22.", kind: "number", answer: 94.22, tol: 0.08, unit: "s", why: "The best we know: low downforce and −8 mm, about 94.22 s (gold)." },
      ],
      quiz: [
        { q: "For gold you have to get under...", options: ["1:34.55", "1:34.40", "1:34.25", "1:33.00"], answer: 2, why: "Medal table." },
        { q: "An aero report includes the risks because...", options: ["It is mandatory", "What is fast over one lap can fail in other conditions", "It looks nice", "It isn't needed"], answer: 1, why: "Dirty air, fast corners, the ground." },
      ],
      cards: [{ front: "Best known aero setup at RISE", back: "Low downforce and −8 mm: ~1:34.22." }],
    },
  ],
  test: [
    { q: "Aerodynamic downforce grows with...", options: ["v", "v²", "v³", "1/v"], answer: 1, why: "F = k·v²." },
    { q: "Downforce helps most in...", options: ["Slow corners", "Fast corners", "The same", "Straights"], answer: 1, why: "μkR/m grows with R (and with v²)." },
    { q: "Stock LC26 aero balance:", options: ["30 %", "47.3 %", "60 %", "50 %"], answer: 1, why: "Front." },
    { q: "Rear wing +10 clicks: the balance...", options: ["Moves forward", "Moves rearward (46.5 %)", "Stays the same", "Disappears"], answer: 1, why: "More downforce at the rear." },
    { q: "From −8 to −15 mm, the LC26's lap...", options: ["Improves by 0.2 s", "Doesn't improve", "Gets 1 s worse", "Is invalid"], answer: 1, why: "1:34.38 vs 1:34.39." },
    { q: "The LC26's straight-line mode removes...", options: ["~10 % of drag", "~32 % of drag", "All the drag", "Nothing"], answer: 1, why: "0.89 → 0.61." },
    { q: "Rake is...", options: ["Rear ride height − front", "The wing angle", "The total downforce", "The drag"], answer: 0, why: "Nose down." },
    { q: "The fastest package at RISE is...", options: ["High downforce", "Low downforce", "Balanced", "No wings"], answer: 1, why: "1:34.40." },
    { q: "Efficiency of the low-downforce package:", options: ["2.84", "1.0", "5", "2.0"], answer: 0, why: "1280/450." },
    { q: "Trackside aero method:", options: ["Package → ride height → balance → check", "Balance → package", "Random", "Wings only"], answer: 0, why: "From coarse to fine." },
  ],
};

export default content;
