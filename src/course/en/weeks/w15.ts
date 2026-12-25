import type { WeekContent } from "../../types";

const FIG_SUELO = `<figure><svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<path d="M60,70 L420,70 Q500,70 560,40 L560,60 Q500,95 420,95 L300,95 Q250,110 200,110 L130,110 Q90,110 60,95 Z" fill="#2a2d35" stroke="#e8e9ec" stroke-width="1.5"/>
<line x1="30" y1="160" x2="620" y2="160" stroke="#6d7079" stroke-width="2"/>
<text x="40" y="180" fill="#9a9ca5" font-size="11">track (moves at the car's speed)</text>
<path d="M50,140 L120,140 Q180,128 250,128 L330,128 Q420,132 520,110" fill="none" stroke="#338ced" stroke-width="2" stroke-dasharray="6 4"/>
<text x="140" y="145" fill="#338ced" font-size="11">throat (Venturi): very fast air, very low pressure</text>
<text x="430" y="125" fill="#ffc21a" font-size="11">diffuser: the air slows down</text>
<text x="70" y="60" fill="#e8e9ec" font-size="11">flat floor with Venturi tunnels</text>
</svg><figcaption>Ground effect: the gap between the floor and the track narrows (throat) and then opens up (diffuser). The air speeds up in the throat and the pressure drops: the whole floor surface pushes the car toward the ground.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w15-s1",
      title: "Ground effect",
      concept: `
On a 2022-2026 car, most of the downforce **does not come from the wings**: it comes from the car's **floor**. This is **ground effect**, and it is the most important thing a modern F1 aerodynamicist has to understand.

${FIG_SUELO}

## How it works

1. The car's floor and the track form a **duct**. If the gap narrows, continuity says the air has to go faster:

$$A_1 v_1 = A_2 v_2$$

2. By Bernoulli, faster air = lower pressure. The whole floor area (about 4-5 m²) is under suction.
3. The **diffuser** (the rising rear section) slows the air down gradually to bring it back to outside pressure. A good diffuser "pulls" the air and makes it run even faster underneath.

## Why it is so efficient

A wing makes downforce by deflecting air and leaves vortices and a wake behind: lots of **drag**. The floor makes downforce with a surface that is already there, barely deflecting any air: **lots of downforce for little drag**. That is why the 2022 and 2026 regulations bet on the floor: the cars leave less dirty air and can follow each other more closely.

## Ride height: the closer, the more downforce... until it isn't

<div class="example">

**The LC26** (Aero engineer data, at 250 km/h):

| Ride height vs baseline | Downforce | Drag | Efficiency |
|---|---|---|---|
| 0 mm | ~1350 kg | ~500 kg | 2.70 |
| −8 mm | ~1525 kg | ~501 kg | **3.05** |
| −15 mm | ~1585 kg | — | — |

Dropping 8 mm gives **175 kg more downforce for the same drag**: free downforce. But from −8 to −15 mm you gain much less (60 kg), and on track the lap **no longer improves** (1:34.39 vs 1:34.38).

</div>

Very close to the ground, bad things happen:

- The duct "chokes" and the flow separates in the diffuser: downforce **drops suddenly** (like a stall).
- The car **bottoms out** over bumps and under braking: the plank under the floor wears (there is a regulation limit) and downforce is lost.
- **Porpoising**: the car drops, gains downforce, drops further, chokes, loses downforce, rises... and bounces several times per second. It was the big problem of 2022.

## Ride-height sensitivity

That is why ground-effect cars run **very stiff** suspension (you saw it in week 12: 5.5 Hz): the platform has to stay at an almost constant height. The aerodynamicist and the mechanical engineer work on this together.
`,
      video: {
        watch: ["Venturi tunnels and the diffuser.", "Why the floor is more efficient than the wings.", "What porpoising is and how it was fixed."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Open the **Wind tunnel** with the default wing (10°). Write down the downforce **without ground**.",
          "Tick **Moving ground below**. Set the **Ground clearance** to 1, 0.5, 0.3 and 0.15 chords. Write down the downforce at each one.",
          "Look at the **Velocity** view: what happens to the air in the gap between the wing and the ground as you lower it?",
          "Note: because of the tunnel's low Reynolds number, ground effect only shows up properly around 10° of angle. At low angles it can come out backwards: that is a limitation of the tunnel, not of the physics.",
        ],
      },
      checks: [
        { q: "If the gap goes from 10 to 6 cm high (same width), how much faster does the air go?", kind: "number", answer: 1.67, tol: 0.02, unit: "times", why: "Continuity: 10/6 = 1.67." },
        { q: "LC26 efficiency at −8 mm:", kind: "number", answer: 3.05, tol: 0.03, unit: "", why: "1525/501 ≈ 3.05." },
        { q: "In the tunnel, when you bring the wing closer to the ground (at 10°), the downforce...", kind: "choice", options: ["Goes up", "Goes down", "Stays the same"], answer: 0, why: "Ground effect: the air speeds up in the gap." },
        { q: "Porpoising is...", kind: "choice", options: ["An overtake", "The car bouncing because downforce changes with ride height", "A type of tire"], answer: 1, why: "The big problem of 2022." },
      ],
      quiz: [
        { q: "Most of a modern F1 car's downforce comes from...", options: ["The front wing", "The floor (ground effect)", "The rear wing", "The tires"], answer: 1, why: "Venturi + diffuser." },
        { q: "Ground effect is efficient because...", options: ["It is heavier", "It gives lots of downforce for little drag", "It does not exist", "It uses the engine"], answer: 1, why: "It uses a surface that is already there." },
        { q: "The diffuser...", options: ["Speeds the air up", "Slows the air down gradually at the exit", "Heats the air", "Blocks the air"], answer: 1, why: "It recovers pressure." },
        { q: "Ground-effect cars run suspension that is...", options: ["Very soft", "Very stiff", "Without springs", "Pneumatic"], answer: 1, why: "Stable platform." },
      ],
      cards: [
        { front: "Ground effect", back: "The floor-track gap narrows: the air speeds up, the pressure drops, the floor sucks. Diffuser: slows the air down at the exit." },
        { front: "LC26 dropping 8 mm", back: "+175 kg of downforce at 250 km/h for the same drag (efficiency 2.70 → 3.05)." },
        { front: "Porpoising", back: "Bouncing: drops → more downforce → chokes → loses downforce → rises. Very sensitive to ride height." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w15-s2",
      title: "Flaps",
      concept: `
A single-piece wing stalls quickly if you tilt it a lot. The solution, invented for aircraft: split it into **several elements** with a **slot** between them.

## How the slot helps

Air from the pressure side (higher pressure) sneaks through the slot onto the suction side of the **flap** and energizes its boundary layer. That "recharged" layer copes better with the adverse gradient and **does not separate**. Result:

- Much higher **$C_{L,\\text{max}}$**: from ~1.5 with one element to 3 or more with two or three.
- You can reach much larger total angles without stalling.
- The main element improves too: the flap "sucks" air off its trailing edge (circulation effect).

## An F1 car's wings

- **Front wing**: up to 4 elements. Besides downforce, it prepares the air for the rest of the car (steering it around the wheels and toward the floor).
- **Rear wing**: 2 elements, the main plane and the flap. **DRS** (until 2025) and the 2026 **active aero** open the flap on the straights: you lose some downforce and, above all, a lot of drag.

## The price

A steeply angled flap gives more downforce, but:

- More **drag** (much more beyond a certain angle).
- If the angle is too high, the flap stalls on its own: the air can no longer follow it, even with the slot.

<div class="example">

**The LC26 straight-line mode.** On the reference lap, the **drag** channel shows the drag coefficient ($F/v^2$) going from 0.89 to **0.61** N/(m/s)² on the straights: **32 % less** drag with the wings open. Downforce drops from about 2.8 to 2.2-2.4. At 300 km/h that is about **1940 N less drag**: 162 kW the engine does not have to spend.

</div>
`,
      video: {
        watch: ["Why the slot delays the stall.", "How many elements an F1 car's wings have.", "What DRS (or the 2026 active wing) does."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Open the **Wind tunnel** with the default wing (10°), write down downforce and drag.",
          "Tick **Add flap** with the **Flap angle** at 20°. Wait for Stable and write them down.",
          "Try the flap at 10°, 30° and 40°. When does it stop paying off? Look at the **Streamlines** in the slot.",
          "Run an **Angle sweep** with the flap at 20° and compare it with the sweep without a flap: does the stall angle change?",
        ],
      },
      checks: [
        { q: "Drag saved at 300 km/h if the coefficient drops from 0.89 to 0.61 N/(m/s)²:", kind: "number", answer: 1944, tol: 30, unit: "N", why: "(0.89 − 0.61) × 83.3² = 1944 N." },
        { q: "What happens to the stall angle with the flap?", kind: "choice", options: ["It comes earlier", "It comes later (or the maximum downforce is higher)", "It does not change"], answer: 1, why: "The slot recharges the boundary layer." },
        { q: "With the flap at 40°, usually...", kind: "choice", options: ["It is the best", "The flap separates and drag shoots up", "There is no air"], answer: 1, why: "Too much angle even for the flap." },
      ],
      quiz: [
        { q: "The slot between elements is there to...", options: ["Cool things", "Energize the flap's boundary layer and delay the stall", "Look nice", "Brake"], answer: 1, why: "Air from the pressure side." },
        { q: "DRS or active aero...", options: ["Gives more downforce in corners", "Opens the flap on the straight to remove drag", "Brakes the car", "Cools the engine"], answer: 1, why: "Less drag." },
        { q: "An F1 car's front wing also...", options: ["Carries the engine", "Directs the air to the rest of the car", "Does nothing", "Is the brake"], answer: 1, why: "It prepares the flow." },
      ],
      cards: [
        { front: "Flap and slot", back: "High-pressure air goes through the slot and recharges the flap's boundary layer: higher C_L max without stalling." },
        { front: "LC26 straight-line mode", back: "Drag −32 % (k 0.89 → 0.61) and a bit less downforce on the straights." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w15-s3",
      title: "Drag and efficiency",
      concept: `
## The types of drag

$$C_D = C_{D,\\text{form}} + C_{D,\\text{friction}} + C_{D,\\text{induced}}$$

- **Form** (pressure) drag: the wake behind the car. A bluff body leaves a big wake. An F1 car's open wheels are a large part of it.
- **Friction** drag: air rubbing against the surface. Small on a car.
- **Induced** drag: the "price" of making downforce, because of the vortices: $C_{D,i} \\propto C_L^2$.

## The whole car

With the stock setup, the LC26 at 250 km/h makes about **1350 kg of downforce** and **500 kg of drag**: an efficiency of **2.7**. At 300 km/h: 1950 kg of downforce and 720 kg of drag.

A real F1 car has an efficiency of about 3-4 at normal circuits. A sporty road car, close to 0 (or negative: lift).

## Downforce or efficiency: what you chase

You almost never look for "more downforce" on its own, but for **more downforce per kilo of drag**:

| Change | Downforce | Drag | Good? |
|---|---|---|---|
| A | +5 % | +5 % | Depends on the circuit |
| B | +5 % | 0 % | Almost always |
| C | 0 % | −5 % | Almost always |
| D | −10 % | −15 % | At circuits with long straights |

## An aerodynamicist's bookkeeping

Teams talk in downforce **"points"** (1 point = 1 % of $C_L$, or a fixed amount depending on the team) and value every new part with a lap-time equivalent: for example, "10 points of downforce = 0.1 s/lap at this circuit" and "1 % of drag = 0.03 s". That is how they decide whether a part goes on the car. It is one of the daily tasks of an aerodynamics engineer, and of a project manager who has to prioritize which parts get made.

<div class="example">

**A new part.** CFD says: +8 points of downforce and +2 % drag. At a circuit with 0.01 s/point and 0.03 s/% of drag:

$$\\Delta t = -8 \\times 0.01 + 2 \\times 0.03 = -0.08 + 0.06 = -0.02\\ \\text{s}$$

It gains two hundredths: not much, for what it costs to make. At a slow circuit (0.015 s/point, 0.02 s/%) it would gain 0.08 s: there it is worth it.

</div>
`,
      video: {
        watch: ["Which parts of the car create the most drag.", "Why people talk about efficiency and not just downforce.", "How aero packages change from circuit to circuit."],
      },
      practice: {
        kind: "aero",
        steps: [
          "Open the **Aero engineer**. Look at the **Downforce at 250 km/h**, **Drag at 250 km/h** and **Efficiency** boxes with the baseline setup.",
          "Switch the package to **Low downforce** and to **High downforce**: write down the three figures for each.",
          "With the balanced package, lower the ride height 8 mm front and rear: how much does the efficiency change?",
          "Which change looks like change «B» in the table (more downforce, same drag)?",
        ],
      },
      checks: [
        { q: "Efficiency of the Low downforce package (1280 kg / 450 kg):", kind: "number", answer: 2.84, tol: 0.03, unit: "", why: "1280/450 = 2.84: the most efficient." },
        { q: "A part gives +10 points and +1 % drag; 0.01 s/point and 0.03 s/%. How much does it gain?", kind: "number", answer: -0.07, tol: 0.005, unit: "s", why: "−0.10 + 0.03 = −0.07 s." },
        { q: "Lowering the car 8 mm looks like change...", kind: "choice", options: ["A (+5 % / +5 %)", "B (more downforce, same drag)", "D (less downforce, much less drag)"], answer: 1, why: "+175 kg with no extra drag." },
      ],
      quiz: [
        { q: "Induced drag grows with...", options: ["C_L", "C_L²", "Engine speed", "Weight"], answer: 1, why: "Vortices." },
        { q: "Stock LC26 efficiency:", options: ["0.5", "2.7", "10", "27"], answer: 1, why: "1350/500." },
        { q: "What you usually chase is...", options: ["More downforce at any price", "More downforce per kilo of drag", "Always less downforce", "More weight"], answer: 1, why: "Efficiency." },
      ],
      cards: [
        { front: "Types of drag", back: "Form (wake) + friction + induced (∝ C_L²)." },
        { front: "Stock LC26 at 250 km/h", back: "1350 kg of downforce, 500 kg of drag, efficiency 2.7." },
        { front: "Valuing a part", back: "Δt = −points × (s/point) + %drag × (s/%)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w15-s4",
      title: "Practice: three configurations",
      concept: `
Today you compare three wing configurations the way a team would before deciding what to bring to a circuit.

## The three configurations

1. **Single element, low downforce**: low angle (4-6°), no flap. For fast circuits.
2. **Single element, medium downforce**: the default wing (10°).
3. **Two elements, high downforce**: 10° with the flap at 20°.

## What to measure

For each one, an angle sweep and, at the chosen angle: $C_L$, $C_D$, $C_L/C_D$ and the stall margin (how many degrees are left until maximum downforce).

## The stall margin matters

On track, the wing's effective angle changes: under braking the nose drops, under acceleration the tail drops, and behind another car turbulent air arrives from a different direction. A wing working right at the edge of the stall can **lose its downforce suddenly** in a fast corner. Aerodynamicists always leave a few degrees of margin.

<div class="example">

**How to present it.** A table with one row per configuration (C_L, C_D, efficiency, margin) and a recommendation: *"For RISE, with long straights and slow corners, configuration 1 or 2: good efficiency and enough margin. Configuration 3 gives lots of downforce, but the extra drag does not pay off at a circuit with few fast corners."* Next week you will check it with the whole car on track.

</div>
`,
      video: {
        watch: ["How much wings change between circuits.", "What each one gains and loses.", "Why teams bring several specifications."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Open the **Wind tunnel** and run an **Angle sweep** for each configuration: (1) no flap, (2) no flap with a different camber, (3) with the flap at 20°.",
          "For each one, choose the working angle and write down C_L, C_D, efficiency and stall margin.",
          "Write the table and your recommendation for RISE in your notes.",
        ],
      },
      checks: [
        { q: "Why do you leave a stall margin?", kind: "choice", options: ["For looks", "Because the effective angle changes on track (braking, dirty air)", "Because of the regulations"], answer: 1, why: "So you don't lose downforce suddenly." },
        { q: "Which configuration has the highest maximum downforce in the tunnel?", kind: "choice", options: ["Single element at a low angle", "Two elements (with flap)", "All the same"], answer: 1, why: "The slot delays the stall." },
      ],
      quiz: [
        { q: "For a circuit with long straights you choose...", options: ["High downforce", "Low downforce and good efficiency", "No wing", "It doesn't matter"], answer: 1, why: "Monza." },
        { q: "A wing's effective angle on track...", options: ["Is fixed", "Changes with pitch and the air from other cars", "Is zero", "Is set by the driver"], answer: 1, why: "Stall margin." },
      ],
      cards: [{ front: "Stall margin", back: "Leave degrees of margin: the effective angle changes under braking, acceleration or when following another car." }],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w15-s5",
      title: "Test",
      concept: `
## Week summary

1. **Ground effect**: the floor-track gap narrows, the air speeds up, the pressure drops. Lots of downforce and little drag. The diffuser recovers the pressure.
2. **Ride height**: lowering gives free downforce (LC26: −8 mm, +175 kg)... until the diffuser chokes, the car bottoms out or porpoising appears.
3. **Flaps**: the slot recharges the boundary layer; more maximum downforce without stalling.
4. **Active aero**: the LC26 opens its wings on the straight: −32 % drag.
5. **Efficiency** $C_L/C_D$: stock LC26, 2.7; low downforce, 2.84; at −8 mm, 3.05.
6. **Valuing parts**: downforce points and % of drag, translated into lap time.

## Interview question

*"Your new part gives 15 points of downforce in CFD, but on track the driver feels nothing and the lap times don't improve. What do you look at?"*

CFD-track correlation: is the car running at the ride height CFD assumed? (downforce depends heavily on ride height), has the balance changed so the car now understeers?, does the downforce arrive at speeds where it helps?, is there more drag than expected? In teams, **correlation** between wind tunnel, CFD and track is a whole job in itself.
`,
      video: {
        watch: ["What correlation is.", "Why a part sometimes doesn't work on track.", "The regulation limits on wind tunnel and CFD hours."],
      },
      practice: { kind: "none", steps: ["Write the answer to the interview question in your notes, in your own words.", "Take the **week's test**."] },
      checks: [{ q: "Downforce gained by the LC26 when lowered 8 mm (at 250 km/h):", kind: "number", answer: 175, tol: 10, unit: "kg", why: "1350 → 1525 kg." }],
      quiz: [
        { q: "Correlation is...", options: ["A type of wing", "CFD, the wind tunnel and the track giving the same result", "A strategy", "A tire"], answer: 1, why: "A key job in aero." },
        { q: "Lowering the car too much can...", options: ["Always give more downforce", "Choke the diffuser and cause porpoising", "Bring drag down to zero", "Nothing"], answer: 1, why: "The limit of ground effect." },
      ],
      cards: [{ front: "Correlation", back: "CFD ↔ wind tunnel ↔ track. If a part doesn't work on track: real ride height, balance, speed, drag." }],
    },
  ],
  test: [
    { q: "Most of a 2026 F1 car's downforce comes from...", options: ["The wings", "The floor (ground effect)", "The tires", "The engine"], answer: 1, why: "Venturi." },
    { q: "Continuity: if the area halves, the velocity...", options: ["Halves", "Doubles", "Stays the same", "Quadruples"], answer: 1, why: "A·v constant." },
    { q: "The diffuser...", options: ["Speeds the air up", "Slows the air down gradually", "Blocks the air", "Heats it"], answer: 1, why: "It recovers pressure." },
    { q: "When the LC26 is lowered 8 mm it...", options: ["Loses downforce", "Gains ~175 kg with no extra drag", "Gains drag", "Doesn't change"], answer: 1, why: "Ground effect." },
    { q: "Porpoising:", options: ["Bouncing because downforce changes with ride height", "Brake lock-up", "A type of wing", "An overtake"], answer: 0, why: "2022." },
    { q: "A flap's slot...", options: ["Delays the stall", "Brings the stall earlier", "Does nothing", "Brakes"], answer: 0, why: "It recharges the boundary layer." },
    { q: "LC26 straight-line mode:", options: ["+32 % downforce", "−32 % drag", "More weight", "More rpm"], answer: 1, why: "k 0.89 → 0.61." },
    { q: "Induced drag grows with...", options: ["C_L", "C_L²", "v", "Weight"], answer: 1, why: "Vortices." },
    { q: "The LC26's most efficient package is...", options: ["High downforce", "Balanced", "Low downforce", "All the same"], answer: 2, why: "2.84." },
    { q: "+10 points of downforce and +2 % drag, with 0.01 s/point and 0.03 s/%:", options: ["−0.04 s", "−0.16 s", "+0.04 s", "0"], answer: 0, why: "−0.10 + 0.06." },
  ],
};

export default content;
