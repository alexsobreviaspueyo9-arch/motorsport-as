import type { WeekContent } from "../../types";
import { FIG_DIFF_T14 } from "../figs2";

/** Real lab experiments (Dec 24, 2026): one autopilot lap at RISE per change, everything else stock */
const RESULTS: [string, string, string, string][] = [
  // change, lap (s), average mid-corner understeer (%), front roll stiffness share (model, %)
  ["Baseline", "94.552", "5.7", "58.5"],
  ["Front bar −50 %", "94.510", "4.8", "55.4"],
  ["Front bar +50 %", "94.590", "6.0", "61.3"],
  ["Rear bar −50 %", "94.532", "5.8", "59.8"],
  ["Rear bar +50 %", "94.552", "5.3", "57.4"],
  ["Front spring −30 %", "94.514", "4.8", "52.2"],
  ["Front spring +30 %", "94.592", "5.9", "—"],
  ["Rear spring −30 %", "94.470", "5.8", "66.0"],
  ["Rear spring +30 %", "94.590", "5.0", "52.6"],
];
const TABLE = `| Change | Lap (s) | Average mid-corner understeer (%) | Front roll stiffness share (%) |\n|---|---|---|---|\n${RESULTS.map((r) => `| ${r.join(" | ")} |`).join("\n")}`;

const FIG_LLTD = `<figure><svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<text x="160" y="20" fill="#e8e9ec" text-anchor="middle">Car seen from behind, in a left-hand corner</text>
<rect x="70" y="70" width="180" height="50" rx="8" fill="#2a2d35" stroke="#9a9ca5"/>
<circle cx="90" cy="140" r="18" fill="#1b1d22" stroke="#9a9ca5"/><circle cx="230" cy="140" r="18" fill="#1b1d22" stroke="#9a9ca5"/>
<line x1="70" y1="160" x2="250" y2="160" stroke="#6d7079"/>
<path d="M160,95 L290,95" stroke="#e76624" stroke-width="2.5" marker-end="url(#m12)"/><text x="295" y="99" fill="#e76624">centrifugal force m·a_y</text>
<path d="M230,180 L230,195" stroke="#ffc21a" stroke-width="3"/><text x="240" y="192" fill="#ffc21a" font-size="11">+ΔF (outside)</text>
<path d="M90,180 L90,195" stroke="#338ced" stroke-width="3"/><text x="10" y="192" fill="#338ced" font-size="11">−ΔF (inside)</text>
<circle cx="160" cy="95" r="4" fill="#e8e9ec"/><text x="150" y="60" fill="#9a9ca5" font-size="11">center of gravity (height h)</text>
<defs><marker id="m12" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e76624"/></marker></defs>
<text x="440" y="130" fill="#9a9ca5" font-size="11" text-anchor="middle">Total transfer is set by m, a_y, h and the track width.</text>
<text x="440" y="148" fill="#9a9ca5" font-size="11" text-anchor="middle">Anti-roll bars and springs only decide</text>
<text x="440" y="166" fill="#e8e9ec" font-size="11" text-anchor="middle">which axle takes the larger share.</text>
</svg><figcaption>Lateral load transfer: in a corner, the outside wheel gains load and the inside wheel loses it.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w12-s1",
      title: "Suspension: springs and anti-roll bars",
      concept: `
This week you are the **Mechanical engineer**. You are not going to design parts: you are going to understand what each setup control does, predict its effect with simple physics and check it with data. That is what a race or performance engineer does every session.

## What the suspension is for

1. **Keeping the tires on the ground** with the load as constant as possible (over bumps and curbs).
2. **Controlling the platform**: keeping the car from pitching or rolling too much, especially in a ground-effect car (week 15), where a few millimeters of ride height change the downforce a lot.
3. **Splitting the load transfer** between the two axles: this decides the **balance**.

## The spring and the frequency

Each corner of the car is a mass on a spring. Its natural frequency:

$$f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}$$

<div class="example">

**The LC26.** Spring rate at the wheel: 200 kN/m front and 185 kN/m rear. Sprung mass per corner: about 169 kg front and 203 kg rear (800 kg with driver, 45.4 % on the front, minus the unsprung masses).

$$f_{\\text{front}} = \\frac{1}{2\\pi}\\sqrt{\\frac{200\\,000}{169}} = 5.5\\ \\text{Hz} \\qquad f_{\\text{rear}} = \\frac{1}{2\\pi}\\sqrt{\\frac{185\\,000}{203}} = 4.8\\ \\text{Hz}$$

A road car runs at 1-1.5 Hz; a race car with lots of downforce, at 4-7 Hz or more. Very stiff, so the aerodynamics work at a constant ride height.

</div>

## The anti-roll bar

The **anti-roll bar** connects the left and right wheels of an axle. When the car rolls in a corner, the bar twists and resists. **It does nothing if both wheels rise together** (braking, identical bumps): it only acts in roll.

## Lateral load transfer

${FIG_LLTD}

In a corner, load moves from the inside wheels to the outside wheels. The **total** transfer does not depend on the setup:

$$\\Delta F_{\\text{total}} = \\frac{m\\, a_y\\, h}{t}$$

But **how it is split between the axles** does: the axle that is stiffer in roll takes more of the transfer. The front axle's share is approximately:

$$\\text{share}_{\\text{front}} \\approx \\frac{K_{\\phi,\\text{front}}}{K_{\\phi,\\text{front}} + K_{\\phi,\\text{rear}}} \\qquad K_{\\phi} \\propto (k_{\\text{spring}} + k_{\\text{bar}})\\, t^2$$

## And why that changes the balance

Because of **load sensitivity** (week 9): a tire with twice the load does **not** give twice the force. If an axle has more transfer, its two tires together give **less** lateral grip.

> **Golden rule**: stiffening an axle takes grip away from that axle.
> - Stiffer at the front (bar or spring) → more understeer.
> - Stiffer at the rear → less understeer (more oversteer).

## The lab experiments

${TABLE}

The front roll stiffness share comes from a simplified model ($k_{\\text{bar}}$ = 64 kN/m front and 20 kN/m rear; track widths 1.55 and 1.48 m). **Every change follows the golden rule**: the larger the front share, the more average understeer.

<div class="example">

**The surprise: rear spring −30 %.** It shifts more share to the front (66 %) and raises understeer slightly, but it is **the fastest change** (−0.082 s). Why? A soft rear spring lets the rears "dig in" better under acceleration: more **traction** on the exit of slow corners (the minimum speed in T4 rises from 84.5 to 85.5 km/h) and less traction oversteer (the maximum peak drops from 35 % to 21 %). At RISE, with so many slow exits, traction rules.

**The lesson**: balance at the apex is not everything. A good setup looks at all three phases.

</div>
`,
      video: {
        watch: ["Why total load transfer doesn't change with the anti-roll bars.", "Load sensitivity: why the stiffer axle loses grip.", "What a soft spring does for traction."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Open the **Mechanical engineer** tab and run the **baseline** lap (everything at 0).",
          "Run one lap with the **front bar +50 %** and another with the **front bar −50 %**.",
          "Compare all three in the viewer: understeer at the apex of T3 and T4, and the lap time.",
          "Run a lap with the **rear spring −30 %** and check the minimum speed in T4 and the oversteer on exit.",
        ],
      },
      checks: [
        { q: "Frequency of a corner with k = 140,000 N/m and m = 169 kg:", kind: "number", answer: 4.6, tol: 0.15, unit: "Hz", why: "(1/2π)·√(140,000/169) = 4.6 Hz." },
        { q: "Stiffer front bar: what happens to the balance?", kind: "choice", options: ["Less understeer", "More understeer", "Nothing"], answer: 1, why: "The stiff axle takes more transfer and loses grip: 5.7 → 6.0 %." },
        { q: "Which suspension change gains the most time at RISE?", kind: "choice", options: ["Front bar −50 %", "Front spring −30 %", "Rear spring −30 %", "Rear bar +50 %"], answer: 2, why: "−0.082 s, from traction." },
        { q: "With the rear spring −30 %, how much does the minimum speed in T4 go up?", kind: "number", answer: 1.0, tol: 0.3, unit: "km/h", why: "84.5 → 85.5 km/h." },
      ],
      quiz: [
        { q: "The anti-roll bar acts...", options: ["Under braking", "Only in roll (sideways lean)", "On the straight", "Always the same"], answer: 1, why: "It connects left and right." },
        { q: "Total lateral load transfer depends on...", options: ["The anti-roll bars", "m, a_y, h and the track width", "The wing", "The springs"], answer: 1, why: "ΔF = m a_y h / t." },
        { q: "Stiffening an axle...", options: ["Gives it grip", "Takes grip away from that axle", "Changes nothing", "Locks it"], answer: 1, why: "Load sensitivity." },
        { q: "A race car with lots of downforce runs at a frequency of...", options: ["1 Hz", "4-7 Hz or more", "50 Hz", "0.1 Hz"], answer: 1, why: "Stiff platform for the aero." },
      ],
      cards: [
        { front: "Suspension frequency", back: "f = (1/2π)·√(k/m). LC26: 5.5 Hz front, 4.8 Hz rear." },
        { front: "Golden rule of bars and springs", back: "Stiffening an axle takes grip away from that axle. Stiffer at the front → more understeer." },
        { front: "Total lateral load transfer", back: "ΔF = m·a_y·h / t. The setup only decides the split between axles." },
        { front: "Rear spring −30 % on the LC26", back: "The fastest (−0.082 s): more traction on slow exits, even though understeer goes up a little." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w12-s2",
      title: "Brake bias",
      concept: `
**Brake bias** is the percentage of the braking force that goes to the front axle. F1 drivers change it **several times per lap** with a dial on the steering wheel. It is one of the finest and most used adjustments.

## The ideal bias

Under braking, load transfers forward (week 4):

$$\\Delta F_z = \\frac{m\\, a_x\\, h}{L}$$

Each axle can brake at most $\\mu \\cdot F_z$ of that axle. To brake as hard as possible, both axles have to reach their limit **at the same time**: the ideal bias equals the **share of the load** the front axle carries during braking.

$$\\text{ideal bias}_{\\text{front}} = \\frac{F_{z,\\text{front}}}{F_{z,\\text{total}}}\\ \\text{(under braking)}$$

On the LC26, the front load share goes from **43 %** on the straight to **53 %** under full braking (you measured it in week 4).

- **Bias further forward** than ideal: the fronts lock first. Understeer on entry, flat spots on the front tires, but stable.
- **Bias further rearward**: the rears lock first. The car turns in better... until the rear steps out. Unstable.

## Why it changes over a lap

- **Speed**: at 300 km/h there is a lot of downforce (distributed differently from the weight) and the deceleration is huge.
- **Fuel**: as the tank empties, the weight distribution changes.
- **Slow versus fast corners**: in a slow corner, the driver wants more rearward bias so the car turns.

The LC26 runs **56 % front** as standard, with a **migration** of 6 %: with the pedal fully pressed the bias moves further forward, and as the pedal is released (on corner entry) it moves back. That way the car is stable under hard braking and turns better as the brake comes off.

## Brake temperature

Carbon discs work well between about **400 and 1000 °C**. Below that, they don't brake well; well above it, they wear quickly. Teams control them with the **brake ducts**: more open, cooler, but more aerodynamic drag.

## The lab experiments

| Front bias | Lap (s) | Front disc max. | Rear disc max. |
|---|---|---|---|
| 52 % | 94.554 | 558 °C | 148 °C |
| **56 % (stock)** | **94.552** | **593 °C** | **120 °C** |
| 60 % | 94.534 | 626 °C | 94 °C |
| 64 % | 94.506 | 657 °C | 73 °C |

And with the front brake duct fully open (+3): front disc from 593 to **476 °C**, same lap time.

<div class="example">

**Reading.** The lap time barely changes (0.05 s between 52 and 64 %): the car has **ABS**, which prevents lock-ups even if the bias is not ideal. What does change a lot are the **temperatures**: at 64 %, the rears stay at 73 °C, far too cold for a carbon disc; the fronts climb to 657 °C. In a car without ABS (like a real F1 car), a bias like that would lock the fronts in every heavy braking zone. **In real life, brake bias is chosen for stability, lock-ups and temperatures, not just lap time.**

</div>
`,
      video: {
        watch: ["What happens if the bias is too far forward or too far back.", "Why drivers change it corner by corner.", "What brake migration is."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Open the **Mechanical engineer** tab.",
          "Run laps with the **brake bias** at **52 %** and at **64 %**.",
          "Compare with the baseline in the viewer: **Tires** group, front disc temperature in T4 (the rear one is in the setup sheet).",
          "Also look at the front slip ratio in the T4 braking zone: does it get closer to a lock-up at 64 %?",
        ],
      },
      checks: [
        { q: "The LC26's stock front brake bias is...", kind: "number", answer: 56, tol: 0, unit: "%", why: "56 % with 6 % migration." },
        { q: "If under full braking the front axle carries 53 % of the load, the ideal bias is...", kind: "number", answer: 53, tol: 1, unit: "%", why: "Equal to the load share under braking." },
        { q: "At 64 % front, what maximum temperature does the rear disc reach?", kind: "number", answer: 73, tol: 5, unit: "°C", why: "73 °C: too cold." },
        { q: "Bias too far rearward in a car without ABS...", kind: "choice", options: ["Locks the fronts", "Locks the rears: unstable", "Nothing"], answer: 1, why: "The rear steps out." },
      ],
      quiz: [
        { q: "Brake bias is...", options: ["Engine power", "The share of braking that goes to the front axle", "The ABS", "The pressure"], answer: 1, why: "Brake bias." },
        { q: "The ideal bias matches...", options: ["50 %", "The front axle's load share during braking", "The static weight", "100 %"], answer: 1, why: "Both axles at the limit at the same time." },
        { q: "More open brake ducts...", options: ["Heat more", "Cool more but add drag", "Change nothing", "Lock up"], answer: 1, why: "A trade-off with the aero." },
        { q: "Why does the lap time change so little with bias on the LC26?", options: ["Because of the ABS", "Because it doesn't brake", "Because of the engine", "Because of the aero"], answer: 0, why: "The ABS prevents lock-ups." },
      ],
      cards: [
        { front: "Ideal brake bias", back: "The front axle's load share under full braking (LC26: ~53 %)." },
        { front: "Bias forward / rearward", back: "Forward: front lock-up, stable. Rearward: turns better, but unstable." },
        { front: "Carbon discs", back: "Work at ~400-1000 °C. Controlled with the brake ducts." },
        { front: "LC26: bias 52 → 64 %", back: "Lap almost the same (ABS); front disc 558 → 657 °C, rear 148 → 73 °C." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w12-s3",
      title: "The differential",
      concept: `
In a corner, the outside wheel travels farther than the inside one: it has to spin **faster**. The **differential** is the part that makes this possible. But leaving it completely free has one problem, and locking it fully has another. Choosing the point in between is one of the adjustments with the biggest effect on balance.

## Open, locked and limited-slip

- **Open**: the wheels spin at whatever speed they want, but torque is split **equally** between them. If the unloaded inside wheel spins up, all the power goes through it. Bad for traction.
- **Locked**: both wheels always spin at the same speed. Maximum traction, but the car doesn't want to turn: it pushes straight on (**understeer**).
- **Limited-slip** (*LSD, limited-slip differential*): lets the wheels spin differently up to a certain torque, and locks beyond that. This is what race cars use.

The torque a limited-slip differential can transfer from one wheel to the other:

$$T_{\\text{lock}} = T_{\\text{preload}} + \\lambda \\cdot |T_{\\text{input}}|$$

where $\\lambda$ is the **locking percentage**: 0 is open and 1 is fully locked.

## The three phases of the LC26 differential

Like a real F1 car, the LC26 has an **electronic** differential with a different locking value in each phase of the corner. The driver sets it on the steering wheel, from 1 to 12:

| Phase | When it acts | Locking (1 → 12) | Stock |
|---|---|---|---|
| **Entry** | Braking (more than 0.5 g) | 8 % → 74 % | 3 |
| **Mid** | In between | proportional to the other two | 5 |
| **Exit** | Accelerating or above 250 km/h | 10 % → 60 % | 5 |

Typical effects:

- **More entry locking**: the car is more stable under braking and when releasing the brake (the rear wheels don't decouple), but turns in slightly worse.
- **More exit locking**: more traction and less inside-wheel spin, but a tendency to understeer on exit.

## The experiment: T14

${FIG_DIFF_T14}

| Differential | Lap (s) | T14 minimum speed | Max. inside rear slip | Oversteer peak |
|---|---|---|---|---|
| Entry 2 | 94.554 | 77.3 km/h | 0.50 | 49 % |
| **Stock (entry 3, exit 5)** | **94.552** | **77.7 km/h** | **0.50** | **35 %** |
| **Entry 11** | **94.446** | **78.9 km/h** | **0.10** | **30 %** |
| Exit 2 | 94.590 | 76.9 km/h | 0.50 | 54 % |
| Exit 11 | 94.532 | 78.7 km/h | 0.24 | 17 % |

<div class="example">

**Reading.** At the apex of T14, the inside rear wheel is almost in the air (it unloads in the corner) and the driver hasn't opened the throttle yet. With little entry locking, that wheel spins freely (slip 0.5) and the rear loses stability. With **entry at 11**, both wheels turn almost together: the car is more stable, carries 1.2 km/h more and the lap improves by **0.106 s**. It is the best mechanical change we have found. Locking the exit (11) also stabilizes the car (the oversteer peak drops to 17 %), but gains less.

</div>
`,
      video: {
        watch: ["Why an open differential loses traction.", "What happens with a locked differential in a corner.", "How F1 drivers adjust the entry and exit differential."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Open the **Mechanical engineer** tab.",
          "Run one lap with the **entry differential at 11** and another with the **exit differential at 11**.",
          "In the viewer, compare the **rear slip ratio** at the apex of T14 (around 4995 m) and the **oversteer** channel with the baseline.",
          "Also look at the minimum speed in T14 and the lap time.",
        ],
      },
      checks: [
        { q: "How much time does the entry differential at 11 gain?", kind: "number", answer: 0.106, tol: 0.01, unit: "s", why: "94.552 → 94.446 s." },
        { q: "Maximum inside rear slip in T14 with the entry differential at 11:", kind: "number", answer: 0.1, tol: 0.05, unit: "", why: "It drops from 0.50 to 0.10." },
        { q: "A fully locked differential tends to...", kind: "choice", options: ["Oversteer", "Understeer: the car pushes straight on", "Nothing"], answer: 1, why: "Both wheels spin the same and the car doesn't want to turn." },
        { q: "With exit at 2 (little locking), what happens to the oversteer peak?", kind: "choice", options: ["It goes down", "It goes up (from 35 % to 54 %)", "Same"], answer: 1, why: "More wheelspin and less stability at the rear." },
      ],
      quiz: [
        { q: "The differential allows...", options: ["The wheels to spin at different speeds in a corner", "The car to brake", "The engine to turn", "The wheels to lock"], answer: 0, why: "The outside wheel travels farther." },
        { q: "A limited-slip differential transfers at most...", options: ["All the torque", "T_preload + λ·|T_input|", "Nothing", "The engine torque"], answer: 1, why: "Limited locking." },
        { q: "The entry differential acts...", options: ["Accelerating", "Braking", "Flat out on the straight", "Never"], answer: 1, why: "Below −0.5 g." },
        { q: "More exit locking...", options: ["Less traction", "More traction and some understeer", "Nothing", "More top speed"], answer: 1, why: "The wheels don't spin up." },
      ],
      cards: [
        { front: "Open / locked / limited-slip differential", back: "Open: equal torque, the inside wheel spins. Locked: traction but understeer. Limited-slip: in between." },
        { front: "Locking torque of a limited-slip differential", back: "T = T_preload + λ·|T_input|" },
        { front: "LC26 differential", back: "Entry (braking) 8-74 %, exit 10-60 %, in steps from 1 to 12. Stock: 3 / 5 / 5." },
        { front: "Entry differential at 11", back: "−0.106 s: the inside rear stops spinning in T14 (0.5 → 0.1)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w12-s4",
      title: "Practice: Mechanical engineer",
      concept: `
Today you work as in a real practice session. The method matters as much as the result.

## The race engineer's method

1. **Diagnosis**: what problem does the car have? Where and in which phase? (week 11).
2. **Hypothesis**: "if I soften the front anti-roll bar, understeer at the apex of slow corners will go down".
3. **One change at a time**. If you change two things at once, you won't know which one worked.
4. **Measure**: lap time, but above all the channels the hypothesis predicted.
5. **Decide**: does it stay or go? Write it down in the **setup sheet**.

## Watch out for noise

An autopilot lap in the lab is **deterministic**: with the same setup, it always gives the same time. That's why a 0.02 s difference here is real. In real life, a driver varies by 0.1-0.2 s from one lap to the next, and you need several laps (or runs) to separate the effect of the setup from the noise.

## Changes don't always add up

If the front bar −50 % gains 0.04 s and the entry differential at 11 gains 0.106 s, do they gain 0.146 s together? **Not necessarily**. Changes **interact**: both affect the balance. Sometimes they add up, sometimes they overlap, and sometimes together they are worse. That's why, after finding good changes one at a time, you test them **combined**.

In our tests, three changes that gained 0.106 + 0.082 + 0.042 = 0.230 s separately gained **0.160 s** together: quite a lot, but not the sum.

## The setup sheet

Every team records each change:

| Run | Change | Hypothesis | Time | Key channel | Decision |
|---|---|---|---|---|---|
| 1 | Baseline | — | 94.552 | Understeer T4 15 % | Reference |
| 2 | Front bar −50 % | Less understeer in slow corners | 94.510 | Understeer T4 10 % | Keep |
| 3 | ... | ... | ... | ... | ... |

<div class="example">

**How to measure understeer in the viewer.** Group **Balance and aero**, channel **Understeer**. Zoom into T4 (2300-2420 m) and compare the traces of the two laps. If you want a number, the viewer shows the value under the cursor: move it across the apex.

</div>
`,
      video: {
        watch: ["How much time they have to change the car.", "How they decide what to change.", "The role of the setup sheet and the performance engineer."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Open the **Mechanical engineer** tab and run the baseline.",
          "Make a setup sheet in your notes. Test **one change at a time**: front bar, rear bar, front spring, rear spring, brake bias, entry and exit differential.",
          "For each one, write the hypothesis first (what you think will happen) and then the result.",
          "Keep the three changes that gain the most and test them **together**. Do they add up?",
        ],
      },
      checks: [
        { q: "Why change only one thing at a time?", kind: "choice", options: ["To save time", "To know which change produced the effect", "Because of the rules", "It doesn't matter"], answer: 1, why: "Otherwise you can't separate them." },
        { q: "Two changes that gain 0.04 and 0.106 s separately, together...", kind: "choice", options: ["Always gain 0.146 s", "Can gain more, less or even lose time: you have to test them", "Always lose time"], answer: 1, why: "Changes interact." },
      ],
      quiz: [
        { q: "The order of the method is...", options: ["Change, measure, think", "Diagnosis, hypothesis, one change, measure, decide", "Copy the rival", "Change everything"], answer: 1, why: "Scientific method." },
        { q: "In the lab, 0.02 s is...", options: ["Noise", "A real difference (the autopilot is deterministic)", "Impossible", "An error"], answer: 1, why: "Same setup, same time." },
      ],
      cards: [
        { front: "The race engineer's method", back: "Diagnosis → hypothesis → one change → measure → decide and record." },
        { front: "Do setup changes add up?", back: "Not always: they interact. Test them combined at the end." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w12-s5",
      title: "Mechanics challenge",
      concept: `
## The challenge

Find the **fastest mechanical setup** for the LC26 at RISE, with the stock aerodynamics. You can change anti-roll bars, springs, brake bias and differential. The baseline is **94.552 s**.

Rules:

1. The lap has to be **valid**.
2. Record each run in your setup sheet, with its hypothesis.
3. When you have your best setup, explain **why** it is faster using two channels from the viewer.

## Hints (without giving away the solution)

- The three fastest individual changes in our tests were to the **differential**, the **springs** and the **anti-roll bars**, in that order.
- Think about the exits of slow corners: RISE has many.
- Think about T14 and the inside rear wheel.
- Not everything that improves the balance at the apex improves the lap.

## How to present a result (as in a team)

A one-page report for the chief engineer:

1. **Objective**: what you were looking for.
2. **Result**: the final setup and its time versus the baseline.
3. **Why**: two or three pieces of evidence from the data (channel, corner, number).
4. **Risks**: what could go wrong in the race? (tire or brake temperatures, stability, traffic).
5. **Next step**: what you would test next.

<div class="example">

**Risks an engineer always thinks about.** A brake bias far forward cools the rear discs (73 °C at 64 %). A very soft rear spring can bottom out with a full tank. A heavily locked differential can wear the rears more over a long stint. **What is fast over one lap is not always best in the race.**

</div>
`,
      video: {
        watch: ["Why a qualifying setup may not work in the race.", "Which risks engineers look at.", "How they choose the compromise."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Open the **Mechanical engineer** tab and look for the fastest setup (baseline 94.552 s).",
          "When you have it, run a **long stint** of 10 laps with that setup in the **Strategy** tab (if the tab allows it) or compare the tire temperatures over the lap.",
          "Write the one-page report in your notes.",
          "Take the **test of the week**.",
        ],
      },
      checks: [
        { q: "Enter your best valid time (ours: 94.392 s, 0.16 s better than the baseline).", kind: "number", answer: 94.39, tol: 0.05, unit: "s", why: "Combining the entry differential, rear spring and front bar gets you to 94.392 s. If you ended up far off, go over the hints again." },
      ],
      quiz: [
        { q: "A report for the chief engineer starts with...", options: ["The raw data", "The objective and the result", "Excuses", "The budget"], answer: 1, why: "The important things first." },
        { q: "A setup that is fast over one lap...", options: ["Is always best in the race", "May not be (temperatures, wear, stability)", "Is never good", "Doesn't exist"], answer: 1, why: "Qualifying-race compromise." },
      ],
      cards: [
        { front: "Setup report", back: "Objective · result · why (evidence) · risks · next step." },
      ],
    },
  ],
  test: [
    { q: "f = (1/2π)·√(k/m). With k = 200 kN/m and m = 169 kg:", options: ["0.5 Hz", "5.5 Hz", "55 Hz", "1.5 Hz"], answer: 1, why: "≈5.5 Hz." },
    { q: "The anti-roll bar acts in...", options: ["Braking", "Roll", "The straight", "Acceleration"], answer: 1, why: "It connects left and right." },
    { q: "Stiffening the front axle produces...", options: ["Less understeer", "More understeer", "Nothing", "More top speed"], answer: 1, why: "Golden rule." },
    { q: "Total lateral load transfer depends on...", options: ["The anti-roll bars", "m, a_y, h and the track width", "The differential", "The brake bias"], answer: 1, why: "ΔF = m a_y h / t." },
    { q: "The rear spring −30 % is fast at RISE because of...", options: ["Top speed", "Traction on slow exits", "Braking", "Aero"], answer: 1, why: "−0.082 s." },
    { q: "The ideal brake bias is...", options: ["50 %", "The front load share under braking", "100 %", "The static weight"], answer: 1, why: "Both axles at the limit." },
    { q: "With brake bias at 64 %, the rear disc...", options: ["Overheats", "Stays far too cold (73 °C)", "Breaks", "Same"], answer: 1, why: "It barely brakes." },
    { q: "An open differential...", options: ["Locks the wheels", "Splits torque equally: if one wheel spins, traction is lost", "Is best for racing", "Doesn't exist"], answer: 1, why: "That's why limited-slip is used." },
    { q: "The best individual change found was...", options: ["Front bar −50 %", "Entry differential at 11", "Bias 52 %", "Brake duct +3"], answer: 1, why: "−0.106 s." },
    { q: "When testing setups, the right approach is...", options: ["Change everything at once", "One change at a time, then combine", "Don't measure", "Copy"], answer: 1, why: "Method." },
  ],
};

export default content;
