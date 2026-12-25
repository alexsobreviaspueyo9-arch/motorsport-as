import type { WeekContent } from "../../types";

const FIG_SALIDA = `<figure><svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<line x1="40" y1="200" x2="620" y2="200" stroke="#2a2d35"/><line x1="40" y1="20" x2="40" y2="200" stroke="#2a2d35"/>
<path d="M40,185 C90,185 110,120 180,90 C260,58 360,42 620,36" fill="none" stroke="#338ced" stroke-width="2.2"/>
<path d="M40,185 L95,185 C140,185 160,128 220,100 C300,66 380,48 620,38" fill="none" stroke="#e76624" stroke-width="2.2"/>
<path d="M180,90 L180,112" stroke="#e8e9ec" stroke-dasharray="2 2"/><text x="186" y="108" fill="#e8e9ec" font-size="11">large Δv at the start...</text>
<path d="M520,38 L520,46" stroke="#e8e9ec"/><text x="430" y="66" fill="#e8e9ec" font-size="11">...and small at the end, but it lasts the whole straight</text>
<text x="44" y="216" fill="#9a9ca5" font-size="11">apex</text><text x="560" y="216" fill="#9a9ca5" font-size="11">end of straight</text>
<text x="48" y="172" fill="#e76624" font-size="11">B waits</text>
</svg><figcaption>A late exit: B (orange) is slow to get on the throttle and is slower down the whole straight. The gap closes little by little, once power takes over.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w06-s1",
      title: "Back on the throttle",
      concept: `
You already know how to fix braking and cornering. The last phase is the **exit**: the moment the driver gets back on the throttle. It is the phase that can cost the most time, because a mistake here **carries all the way down the straight**.

## The throttle point

Just as there is a braking point, there is a **throttle point**: the meter where the driver gets back on the throttle after the apex. There are two measurements:

1. **First touch**: when the throttle rises above 0% (for the reference, at the apex or just before).
2. **Hard throttle**: when it goes above, say, 50% (the car is really accelerating).

<div class="example">

**The reference's T3 exit** (real data):

| Distance | Speed | Throttle | Steering |
|---|---|---|---|
| 1311 m | 62 km/h | 1% | 72% |
| 1320 m | 61 km/h | 11% | 76% |
| 1330 m | 63 km/h | 15% | 75% |
| 1340 m | 70 km/h | 54% | 27% |
| 1350 m | 92 km/h | 86% | 2% |
| 1360 m | 110 km/h | 70% | 0% |

The driver touches the throttle right at the apex, keeps it low (10-15%) while the steering is still heavily turned and, as soon as the wheel straightens (1340 m), presses hard. In 20 m it goes from 63 to 92 km/h.

</div>

## The steering and throttle rule

Look at the table: the throttle rises **as the steering comes down**. It is no coincidence: it is the friction circle again.

$$\\sqrt{a_x^2 + a_y^2} \\le a_{\\max}$$

With a lot of steering, the rear tire uses almost all its grip to turn ($a_y$ high). If the driver goes flat out, they also ask for a lot of $a_x$: the total leaves the circle, the rear wheels spin and the car **oversteers**. So the driver "trades" steering for throttle.

A practical way to see it: **the sooner the steering straightens, the sooner the driver can go flat out**. That is why the late apex (week 5) helps: it gets the car straighter sooner.

## Exit mistakes

| Mistake | Footprint in the data | Instruction |
|---|---|---|
| **Late on the throttle** | Throttle rises meters after the reference; speed stays flat after the apex | Get on the throttle earlier |
| **Too much throttle (too early)** | High throttle with lots of steering; rear wheels spin (high slip ratio); oversteer; steering corrections | Get on the throttle later |
| **Jerky throttle** | Throttle goes up and down several times | The driver doesn't trust the car (could be setup) |
| **Slow exit from a slow apex** | The throttle is fine, but speed is lower from the apex onward | It is a cornering problem (week 5) |

## What "late on the throttle" looks like

The signature is very clear:

- **Flat speed** after the apex: the car "waits" without gaining speed.
- **Throttle at zero or very low** where the reference is already pressing.
- Then the throttle shoots up (sometimes harder than the reference, to make up for it).
- **Delta rising very quickly** just after the apex, then flat on the straight.

## How the Student driver responds

The instruction **"Get on the throttle earlier"** moves the point where the driver goes back to hard throttle closer to the apex. Each step is about **20 meters**. The opposite instruction is **"Get on the throttle later"**.

To estimate the steps, measure how many meters after the reference B starts hard throttle (for example, when its throttle goes above 50%):

$$\\text{steps} \\approx \\frac{d_{B,\\text{throttle}} - d_{A,\\text{throttle}}}{20\\ \\text{m}}$$
`,
      video: {
        watch: ["How the throttle rises as the steering comes down.", "What happens when a driver gets on the throttle too early (oversteer).", "Why the exit is said to be the most important phase."],
      },
      practice: {
        kind: "case",
        caseId: "caso-5",
        steps: [
          "Open **Case 5** and press **Start the case**.",
          "Look at the **Delta** and find where it rises. How many zones are there and how much time is lost in each?",
          "Zoom into the **T3** exit (1300 to 1450 m): compare A's and B's **Speed**, **Throttle** and **Steering**.",
          "Find the point where A's throttle goes above 50%, and B's. Write down both meters.",
          "Do the same at the **T4** exit (2330 to 2450 m).",
        ],
      },
      checks: [
        { q: "At what meter does A's throttle go above 50% on the T3 exit?", kind: "number", answer: 1340, tol: 5, unit: "m", why: "Around 1340 m, when the steering drops to 27%." },
        { q: "And B's?", kind: "number", answer: 1378, tol: 6, unit: "m", why: "Around 1378 m: about 38 m later. Meanwhile, B sits at 63-64 km/h without accelerating." },
        { q: "How much does B lose on the T3 exit (from ~1300 to ~1550 m)?", kind: "number", answer: 1.37, tol: 0.08, unit: "s", why: "About 1.37 s: almost a second and a half for roughly 40 m of waiting in the slowest corner!" },
        { q: "What does B's speed do between 1340 and 1375 m?", kind: "choice", options: ["Rises like A's", "Stays flat at about 63 km/h", "Drops a lot", "Is higher than A's"], answer: 1, why: "B waits without accelerating: flat speed." },
      ],
      quiz: [
        { q: "Why does the throttle rise as the steering comes down?", options: ["Out of habit", "Because of the friction circle: with lots of steering there's no grip left to accelerate", "Because of the engine", "Because of the rules"], answer: 1, why: "√(ax² + ay²) ≤ a_max." },
        { q: "The footprint of \"late on the throttle\" is...", options: ["Flat speed after the apex and low throttle where the reference is already pressing", "High slip ratio", "Braking on the exit", "More speed at the apex"], answer: 0, why: "The car waits." },
        { q: "High throttle with lots of steering, high rear slip ratio and steering corrections:", options: ["Late on the throttle", "Too much throttle", "Brakes late", "Perfect"], answer: 1, why: "The rear spins: oversteer." },
        { q: "One \"Get on the throttle earlier\" step is about...", options: ["2 m", "20 m", "200 m", "Nothing"], answer: 1, why: "≈20 m." },
      ],
      cards: [
        { front: "Throttle point", back: "Where the driver gets back on the throttle after the apex: first touch and hard throttle (> 50%)." },
        { front: "Steering and throttle rule", back: "The throttle rises as the steering comes down (friction circle). Straighten sooner = accelerate sooner." },
        { front: "Footprint of \"late on the throttle\"", back: "Flat speed after the apex, low throttle where the reference is already pressing, delta rising just after the apex." },
        { front: "One \"Get on the throttle earlier\" step", back: "≈ 20 m. Steps ≈ (meters of hard-throttle delay) / 20." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w06-s2",
      title: "The traction limit",
      concept: `
Why can't the driver go flat out right after the apex? Because the rear wheels **would spin**. Today you learn the physics of traction: how much force the driven wheels can transmit, and when grip is in charge and when power is.

## The driven wheels

On the LC26, as on every F1 car, only the **rear wheels** push. The maximum traction force is:

$$F_{\\text{traction,max}} = \\mu \\, N_{\\text{rear}}$$

And the load on the rear axle **increases** under acceleration because of load transfer (the opposite of braking):

$$N_{\\text{rear}} = N_{\\text{rear, static}} + F_{\\text{aero,rear}} + \\frac{m\\, a_x\\, h}{L}$$

Under acceleration, the car "squats" at the rear: the rear wheels gain load and a bit of grip. It is a small help.

## Grip or power: which is in charge

The force the engine can put through the wheels is:

$$F_{\\text{engine}} = \\frac{P}{v}$$

At low speed, $P/v$ is huge (in theory infinite at 0 km/h): the engine can deliver far more force than the tires can handle. **Grip is in charge**: if the driver goes flat out, the wheels spin.

At high speed, $P/v$ is small: the tire can handle everything the engine gives. **Power is in charge**: the driver can go flat out.

Between the two zones there is a **crossover speed**:

$$\\mu\\, N_{\\text{rear}} = \\frac{P}{v} \\quad\\Longrightarrow\\quad v_{\\text{crossover}} = \\frac{P}{\\mu\\, N_{\\text{rear}}}$$

<div class="example">

**The crossover on the LC26.** Look at how it accelerates out of T3 (week 2):

| Speed | Acceleration | Throttle |
|---|---|---|
| 100 km/h | 1.5 g | 79% |
| 190 km/h | 1.5 g | 83% |
| 230 km/h | 0.73 g | 74% |
| 255 km/h | 0.48 g | 94% |

Up to about 190-200 km/h the acceleration is constant (≈1.5 g) and the throttle **doesn't reach 100%**: grip is in charge. From there on, acceleration falls with speed: power is in charge. With $a = 1.5$ g at 190 km/h (52.8 m/s), the power reaching the wheels is roughly:

$$P \\approx (m a + F_{\\text{air}})\\, v = (800 \\times 14.7 + 1700) \\times 52.8 \\approx 710\\ \\text{kW}$$

About **950 hp**: the combustion engine plus the electric part of a 2026 car.

</div>

## Slip ratio

When a tire transmits traction force, it spins a little **faster** than the car is moving. That "excess" is the **slip ratio**:

$$\\kappa = \\frac{\\omega r - v}{v}$$

- $\\kappa = 0$: the wheel rolls freely.
- Small positive $\\kappa$ (0.05-0.10): the wheel is in its best traction window.
- Large $\\kappa$ (> 0.15-0.2): the wheel **spins**: grip drops and the rear steps out.
- Negative $\\kappa$: braking (and $-1$ = locked wheel).

On the reference's T3 exit, the rear slip ratio stays between **0.04 and 0.08**: good traction, no wheelspin. You will study it in depth in week 9.

## Traction control

Many categories (not F1 since 2008) have **traction control**: a system that cuts the engine if the wheels spin. Without it, everything depends on the driver's right foot. That is why the shape of the throttle trace gets so much attention in telemetry: a good driver **modulates** to keep the slip ratio in its best window.

## What the engineer decides

With this physics, the engineer can help through the car, not just the driving:

- **More rear downforce** (rear wing): more $N_{\\text{rear}}$, more traction at low speed.
- **Differential** (week 12): splits the force between the two rear wheels; badly set, the inside wheel spins.
- **Engine map and electric deployment** (week 13): a softer delivery at low rpm.
- **Gearing**: a longer first gear gives less force at the wheel.
`,
      video: {
        watch: ["How the throttle is modulated in slow corners.", "What happens when the rear wheels spin.", "How gear and steering are used to avoid losing traction."],
      },
      practice: {
        kind: "case",
        caseId: "caso-5",
        steps: [
          "Open **Case 5** and zoom into the straight from **T3** to **T4** (1340 to 2190 m) on lap A.",
          "Look at **Throttle** and **Longitudinal acceleration** together. Up to what speed does the throttle not reach 100%?",
          "In the **Tires** group, look at the **Rear slip ratio** on the T3 exit for A and for B.",
          "Compute the crossover speed with the formula from the lesson (use P = 710 kW, μ = 1.5 and N_rear ≈ 9000 N).",
        ],
      },
      checks: [
        { q: "What (maximum) rear slip ratio does A have on the T3 exit (1320-1400 m)?", kind: "number", answer: 0.08, tol: 0.03, unit: "", why: "About 0.07-0.08: good traction, no wheelspin." },
        { q: "Crossover speed with P = 710 kW, μ = 1.5 and N_rear = 9000 N:", kind: "number", answer: 189, tol: 6, unit: "km/h", hint: "v = P / (μ·N), in m/s; then × 3.6.", why: "710,000 / 13,500 = 52.6 m/s = 189 km/h. It matches what the data shows." },
        { q: "Below the crossover speed, what limits acceleration?", kind: "choice", options: ["Power", "Rear-wheel grip", "The brakes", "The air"], answer: 1, why: "The engine delivers more force than the tires can handle." },
        { q: "If a setup puts more downforce at the rear, traction in slow corners...", kind: "choice", options: ["Improves a little", "Gets worse", "Doesn't change"], answer: 0, why: "More N_rear = more μN. Even though there is little downforce at low speed, it helps a bit." },
      ],
      quiz: [
        { q: "The maximum traction force is...", options: ["P·v", "μ·N_rear", "m·g", "P/μ"], answer: 1, why: "Only the rear wheels push." },
        { q: "Under acceleration, the load on the rear axle...", options: ["Drops", "Rises (load transfer)", "Doesn't change", "Cancels out"], answer: 1, why: "The car squats at the rear." },
        { q: "The slip ratio of a locked wheel is...", options: ["0", "1", "−1", "0.1"], answer: 2, why: "κ = (ωr − v)/v with ω = 0." },
        { q: "Why doesn't the LC26's throttle reach 100% at 150 km/h?", options: ["To save fuel", "Grip is in charge: flat out it would spin", "A fault", "The rules"], answer: 1, why: "Below ~190 km/h." },
      ],
      cards: [
        { front: "Maximum traction", back: "F = μ · N_rear, with N_rear = static + rear downforce + m·a·h/L." },
        { front: "Grip/power crossover speed", back: "v = P / (μ · N_rear). LC26: ~190 km/h." },
        { front: "Slip ratio", back: "κ = (ω·r − v) / v. Optimal traction ~0.05-0.10; > 0.15-0.2 spins; −1 lockup." },
        { front: "LC26 power at the wheels (estimated from telemetry)", back: "≈ 710 kW (≈ 950 hp)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w06-s3",
      title: "The exit pays off down the straight",
      concept: `
It is one of the most repeated sayings in motorsport: **the exit pays off down the straight**. Today you turn it into numbers and understand why the same mistake costs very different amounts depending on the corner.

${FIG_SALIDA}

## Time lost on a straight

If a car leaves a corner with a speed $\\Delta v_0$ lower, that difference **doesn't vanish at once**. It closes little by little during the acceleration:

- While **grip is in charge** (below ~190 km/h), both cars accelerate the same (≈1.5 g) and the speed difference stays almost constant, although **in distance** it shows less and less.
- When **power is in charge**, the faster car accelerates less ($F = P/v$) and the slower one accelerates more: the gap closes.
- At the end of a long straight, both arrive at almost the same top speed.

The total time lost is the sum along the whole straight:

$$\\Delta t = \\int_0^L \\left(\\frac{1}{v_B(x)} - \\frac{1}{v_A(x)}\\right) dx \\approx \\int_0^L \\frac{\\Delta v(x)}{v(x)^2}\\, dx$$

Most of the loss is at the **start**, where $v$ is small ($1/v^2$ large) and $\\Delta v$ is large. But the whole straight adds up.

## Why the same mistake costs different amounts

In Case 5, the driver is late on the throttle at T3 and at T4. The mistake is the same (about 40-60 m of delay), but look at what it costs:

| Corner | Time lost | Why |
|---|---|---|
| T3 | ~1.37 s | Very slow corner (61 km/h) and B sits at 63 km/h for about 40 m; then comes the longest straight |
| T4 | ~0.04 s net | A already accelerates gently (traction at 85 km/h with the car turning is limited) and B recovers some of it at T5 |

At T3 the loss is huge for two reasons: B waits at **very low speed** (each meter at 63 km/h costs 57 ms) and then comes a long acceleration. At T4, the reference already accelerates on little throttle (20-30%) during the exit, so waiting a bit longer costs less... and on top of that B, pressing later but harder, leaves with slightly more speed toward T5 and recovers some.

> Lesson for the engineer: **the size of the mistake doesn't tell you what it costs**. Always measure on the delta.

## The effect on the rest of the lap

A bad exit also affects what comes after:

- **Top speed**: if the straight is short, the car reaches the next braking zone slower. It can brake a little later, but that doesn't make up for it.
- **Overtaking**: in a race, a good exit is what lets you get into the slipstream and overtake in the next braking zone. A car that exits badly is a car that can't attack.
- **Tires**: too much throttle (wheelspin) wears and overheats the rear tires. In a race, that is paid for many laps later (week 10).

## The engineer's priorities

When a driver has several mistakes, where do you start? A practical rule:

1. **What costs the most time** (looking at the delta, not at the size of the mistake).
2. **What is easiest to fix with no risk** (braking zones before fast corners).
3. **Exits onto long straights**.

<div class="example">

**What waiting at low speed costs.** Each meter covered at 63 km/h (17.5 m/s) costs $1/17.5 = 57$ ms. If the reference is already at 100 km/h (27.8 m/s) on that same stretch, it only costs $1/27.8 = 36$ ms. Difference: **21 ms per meter**. Over 40 m of waiting: 0.84 s... and the whole acceleration afterwards is still to come, with B always behind on speed.

</div>
`,
      video: {
        watch: ["How a good exit lets a driver get into the slipstream.", "Which corners on a track are considered \"critical\" because of the straight that follows.", "How exit speed is compared between drivers."],
      },
      practice: {
        kind: "case",
        caseId: "caso-5",
        steps: [
          "Open **Case 5**. Look at A's and B's speed along the whole straight from **T3** to **T4** (1340 to 2190 m).",
          "Measure the speed difference (A − B) at 1380, 1450, 1550 and 2000 m. How does it close?",
          "Look at the **Delta** in the same zone: where does it rise the most?",
          "Compare with the **T4** exit (2330 to 2600 m): how much is lost there, and why less?",
        ],
      },
      checks: [
        { q: "At 1400 m, how much faster is A than B?", kind: "number", answer: 35, tol: 5, unit: "km/h", why: "152 − 117 = 35 km/h." },
        { q: "And at 1500 m?", kind: "number", answer: 6, tol: 3, unit: "km/h", why: "233 − 227 = 6 km/h. The gap closes quickly, because B goes flat out while A is still modulating." },
        { q: "Where does the delta rise the most on the T3 exit?", kind: "choice", options: ["Between 1340 and 1400 m, while B waits at low speed", "At the end of the straight, near 2100 m", "Equally along the whole straight"], answer: 0, why: "At low speed each meter costs a lot (1/v²)." },
        { q: "How much does B lose on the T4 exit, net (from 2330 to 2600 m)?", kind: "number", answer: 0.04, tol: 0.03, unit: "s", why: "About 0.04 s net: it loses ~0.13 s and recovers ~0.09 s by leaving faster toward T5." },
      ],
      quiz: [
        { q: "Where is the loss from a slow exit concentrated?", options: ["At the end of the straight", "At the start, where speed is low and Δv large", "Equally everywhere", "In the next braking zone"], answer: 1, why: "Δt ∝ Δv/v²." },
        { q: "The same exit mistake costs more in...", options: ["A fast corner with a short straight", "A slow corner before a long straight", "The same everywhere", "It never costs anything"], answer: 1, why: "Low speed and lots of straight." },
        { q: "What decides the order in which mistakes are fixed?", options: ["The size of the mistake", "The time it costs (delta) and the risk", "The order of the corners", "Chance"], answer: 1, why: "First what costs the most and carries the least risk." },
        { q: "Each meter at 63 km/h costs...", options: ["5.7 ms", "57 ms", "570 ms", "0.57 ms"], answer: 1, why: "1/17.5 m/s = 57 ms." },
      ],
      cards: [
        { front: "The exit pays off down the straight", back: "Δt = ∫ Δv / v² dx. The loss is concentrated at the start, but it lasts the whole straight." },
        { front: "Case 5: T3 versus T4", back: "Same mistake (late on the throttle), T3 ≈ 1.37 s and T4 ≈ 0.04 s net. The size of the mistake doesn't tell you what it costs." },
        { front: "The engineer's priorities", back: "1. What costs the most (delta). 2. What is easiest and risk-free. 3. Exits onto long straights." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w06-s4",
      title: "Practice: Case 5",
      concept: `
Today you solve **Case 5**: a driver who brakes well and corners well, but is late on the throttle at two exits.

## The full diagnosis

| Corner | What B does | Hard-throttle delay | Loss |
|---|---|---|---|
| T3 | Sits at 63 km/h with no throttle from 1340 to 1375 m | ~38 m | ~1.37 s |
| T4 | Lower throttle from 2350 to 2385 m, then harder | ~? (measure it) | ~0.04 s net |

## Choosing the intensity

With steps of ~20 m:

$$\\text{steps} \\approx \\frac{\\Delta d_{\\text{throttle}}}{20\\ \\text{m}}$$

At T3, 38 m gives about 2 steps. **But careful**: the point where the throttle goes above 50% is not exactly the parameter the driver controls. The Student driver decides how many meters **after the apex** to hold the apex speed before going flat out, and the reference has its own margin too. So treat your estimate as a **starting point** and adjust using the attempts table.

## A trap at T4

At T4 the net loss is small, because B recovers some at T5. It may seem not worth fixing. But the case is only solved if you get within **0.02 s or less** of the reference: you have to fix both.

Besides, with a real driver, "recovering in the next corner" isn't free: it means arriving at T5 with a different speed, and that changes everything that follows.

## If you overdo it

If you ask them to get on the throttle **too early**, they will press hard with the steering heavily turned: the rear slip ratio will shoot up, the car will oversteer and lose time (or the lap). Check it in the **Tires** group (rear slip ratio) and in **Balance and aero** (oversteer).

## The report

> *Case 5. Diagnosis: late on the throttle at T3 (throttle > 50% 38 m after the reference, waits at 63 km/h, −1.37 s) and T4 (…). Instructions: … Result: …*
`,
      video: {
        watch: ["How long the driver takes to go flat out after the apex.", "How the steering is straightened before pressing.", "Whether steering corrections show up (a sign of wheelspin)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-5",
        steps: [
          "Open **Case 5**. Measure the hard-throttle delay at **T4** (when it goes above 50%) just as you did at T3.",
          "Decide the instructions for **T3** and **T4** and their intensity. Send the driver out.",
          "Check the delta at each exit, the rear slip ratio and lap validity.",
          "Adjust until the case shows as **solved**. Write your report.",
        ],
      },
      checks: [
        { q: "Which instruction do both corners need?", kind: "choice", options: ["Brake later", "Carry more speed in the corner", "Get on the throttle earlier", "Get on the throttle later"], answer: 2, why: "It is an exit mistake." },
        { q: "Once solved, how many \"Get on the throttle earlier\" steps did you need at T3?", kind: "number", answer: 3, tol: 0, unit: "steps", why: "Three steps (~60 m). The delay measured at 50% throttle (38 m) falls short, because the reference modulates too: that is why you have to check." },
        { q: "And at T4?", kind: "number", answer: 3, tol: 0, unit: "steps", why: "Also three: the mistake is the same size in both corners even though it costs very different amounts." },
        { q: "If you overdo \"Get on the throttle earlier\", which channel shoots up?", kind: "choice", options: ["The rear slip ratio (and oversteer)", "Brake temperature", "rpm on the straight", "The brake"], answer: 0, why: "The driver presses with the steering heavily turned and the rear spins." },
      ],
      quiz: [
        { q: "Why fix T4 if it only loses 0.04 s net?", options: ["No need", "Because the case is solved at 0.02 s and because recovering later isn't free", "For looks", "Because of the rules"], answer: 1, why: "Everything adds up." },
        { q: "Why is the step estimate from 50% throttle only a starting point?", options: ["Because it is random", "Because it doesn't measure exactly the driver's parameter and the reference modulates too", "Because the driver doesn't listen", "It is exact"], answer: 1, why: "You have to check with the next lap." },
      ],
      cards: [
        { front: "Case 5", back: "Late on the throttle at T3 (−1.37 s) and T4 (−0.04 s net). Instruction: get on the throttle earlier, 3 steps at each." },
        { front: "Sign of overdoing \"Get on the throttle earlier\"", back: "High rear slip ratio and oversteer on the exit." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w06-s5",
      title: "Exit test",
      concept: `
You are closing the phase-by-phase driving block: braking, cornering and exit. Today you review the exit and bring the three phases together in a single mental map, which you will use in weeks 7 and 8 for cases with several mistakes.

## Week summary

**The throttle point.** First touch and hard throttle. The throttle rises as the steering comes down (friction circle).

**The traction limit.** $F = \\mu N_{\\text{rear}}$. Below the crossover speed ($v = P/(\\mu N)$, ~190 km/h on the LC26) grip is in charge; above it, power.

**Slip ratio.** $\\kappa = (\\omega r - v)/v$. Optimal traction ~0.05-0.10.

**The exit pays off down the straight.** $\\Delta t = \\int \\Delta v / v^2\\, dx$. The same mistake costs very different amounts depending on the corner: always measure on the delta.

## The map of the three phases

| | Braking | Cornering | Exit |
|---|---|---|---|
| **Key channel** | Brake, ax | Minimum speed, ay | Throttle, speed after the apex |
| **Typical mistake** | Over-brakes | Doesn't commit | Late on the throttle |
| **Opposite mistake** | Overshoots entry | Overshoots entry | Too much throttle (wheelspin) |
| **Instruction** | Brake later | Carry more speed | Get on the throttle earlier |
| **Student driver step** | ~10% of deceleration | ~3.5% of speed | ~20 m |
| **Physics** | $d = (v_1^2 - v_2^2)/2a$ | $v = \\sqrt{\\mu g r}$ | $F = \\mu N$, $F = P/v$ |

## Mistakes that look alike

Now that you know the three phases, be careful not to mix them up:

- **Slow apex from over-braking** versus **slow apex from not committing**: look at the braking point. If it is the same, it is the corner.
- **Slow exit from being late on the throttle** versus **slow exit from a slow apex**: look at the throttle. If the throttle rises at the same spot but the speed is lower from the apex onward, it is the corner.
- **Extra braking in a fast corner**: almost always a cornering symptom, not a braking one.

<div class="example">

**An example interview question.** *"The driver says the car has no traction in Turn 10. What do you look at?"*

Rear slip ratio and throttle on the exit (is it really spinning?), steering (is the driver pressing with a lot of lock?), oversteer, comparison with the teammate, and then the car: differential, rear downforce, engine map, rear tire pressure and temperature. You will see all of it before the end of the course.

</div>
`,
      video: {
        watch: ["How analysts separate entry, apex and exit.", "Which channel they look at in each phase.", "How they decide which phase the difference is in."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Open **Case 2** and press **Start the case**. It has two mistakes in different phases.",
          "Find the two zones with the **Delta** and, for each, decide the phase (braking, cornering or exit) using the map from the lesson.",
          "Write the diagnosis of both zones in your notes. **Don't send instructions yet**: you will solve this case next week.",
          "Then take the **week test**.",
        ],
      },
      checks: [
        { q: "In Case 2, how much time does the driver lose in total?", kind: "number", answer: 1.29, tol: 0.1, unit: "s", why: "About 1.29 s (95.960 vs 94.666)." },
        { q: "In which zone is the most time lost?", kind: "choice", options: ["T3", "T4", "T6-7", "T14"], answer: 1, why: "At T4 (straight and corner): about 0.68 s." },
        { q: "At T4 in Case 2, what is B's minimum speed? (A: 84.5 km/h at 2344 m)", kind: "number", answer: 77, tol: 2, unit: "km/h", why: "About 77 km/h, around 2333 m: it goes through the corner slower." },
        { q: "Which phase is the other zone?", kind: "choice", options: ["Braking", "Cornering", "Exit (late on the throttle)"], answer: 2, why: "At T6-7: B's throttle rises later after the apex." },
      ],
      quiz: [
        { q: "Key channel for the exit:", options: ["Brake", "Throttle and speed after the apex", "Temperature", "Gear"], answer: 1, why: "The throttle point." },
        { q: "The LC26's grip/power crossover speed:", options: ["~60 km/h", "~190 km/h", "~300 km/h", "There isn't one"], answer: 1, why: "P/(μN) ≈ 52 m/s." },
        { q: "Slow exit with the throttle rising at the same spot as the reference:", options: ["Late on the throttle", "Slow apex", "Brakes late", "Nothing"], answer: 1, why: "The problem comes from the corner." },
      ],
      cards: [
        { front: "Map of the three phases: instructions", back: "Braking → brake later. Cornering → carry more speed. Exit → get on the throttle earlier." },
        { front: "Map of the three phases: Student driver steps", back: "Braking ~10% of deceleration · cornering ~3.5% of speed · exit ~20 m." },
        { front: "Slow exit: throttle or corner?", back: "If the throttle rises at the same spot but the speed is lower from the apex onward, the problem is the corner." },
      ],
    },
  ],
  test: [
    { q: "Why does the throttle rise as the steering comes down?", options: ["Habit", "Friction circle", "Engine", "Rules"], answer: 1, why: "With lots of steering there's no grip left to accelerate." },
    { q: "Footprint of \"late on the throttle\":", options: ["Flat speed after the apex", "High slip ratio", "Braking on the exit", "More speed at the apex"], answer: 0, why: "The car waits." },
    { q: "Maximum traction force:", options: ["μ·N_rear", "P·v", "m·g", "μ/N"], answer: 0, why: "Only the rear wheels push." },
    { q: "Engine force at speed v:", options: ["P·v", "P/v", "P/v²", "Constant"], answer: 1, why: "F = P/v." },
    { q: "Below the crossover speed, what is in charge is...", options: ["Power", "Grip", "The air", "The brakes"], answer: 1, why: "The engine delivers more than the wheels can handle." },
    { q: "Optimal traction slip ratio:", options: ["−1", "0", "0.05-0.10", "0.5"], answer: 2, why: "Above ~0.15-0.2 the wheel spins." },
    { q: "The loss from a slow exit is concentrated...", options: ["At the start of the straight", "At the end", "In the next braking zone", "There's no loss"], answer: 0, why: "Large Δv and small v." },
    { q: "In Case 5, the same mistake costs 1.37 s at T3 and 0.04 s at T4. This shows that...", options: ["T4 doesn't matter", "The size of the mistake doesn't tell you what it costs: you have to measure on the delta", "T3 is wrong", "Nothing"], answer: 1, why: "Always measure on the delta." },
    { q: "One \"Get on the throttle earlier\" step is about...", options: ["2 m", "20 m", "100 m", "1%"], answer: 1, why: "≈20 m." },
    { q: "If you overdo \"Get on the throttle earlier\", what appears is...", options: ["Understeer", "Rear wheelspin and oversteer", "Lockup", "Nothing"], answer: 1, why: "The driver presses with the steering turned." },
  ],
};

export default content;
