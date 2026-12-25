import type { WeekContent } from "../../types";
import { FIG_T3 } from "../figs";

const FIG_FRENADA = `<figure><svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<text x="10" y="16" fill="#9a9ca5" font-size="11">Brake (%)</text>
<line x1="40" y1="190" x2="620" y2="190" stroke="#2a2d35"/>
<path d="M40,190 L170,190 L180,50 L200,45 C260,60 330,110 380,150 L420,190 L620,190" fill="none" stroke="#338ced" stroke-width="2.2"/>
<path d="M40,190 L120,190 L150,105 L170,100 C240,110 320,140 380,160 L430,190 L620,190" fill="none" stroke="#e76624" stroke-width="2.2"/>
<line x1="120" y1="200" x2="120" y2="40" stroke="#e76624" stroke-dasharray="3 3"/><line x1="170" y1="200" x2="170" y2="40" stroke="#338ced" stroke-dasharray="3 3"/>
<text x="96" y="215" fill="#e76624">B brakes</text><text x="160" y="215" fill="#338ced">A brakes</text>
<text x="210" y="40" fill="#338ced">A: high, early peak</text><text x="185" y="96" fill="#e76624">B: low peak</text>
<text x="440" y="150" fill="#9a9ca5">both release near the apex</text>
<text x="125" y="58" fill="#e8e9ec" font-size="11">← Δd meters →</text>
</svg><figcaption>The signature of a timid braking zone: B starts earlier (Δd meters) and with a lower peak. It is the most common braking mistake.</figcaption></figure>`;

const FIG_ARBOL = `<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<g fill="#1c1f26" stroke="#3a3e48"><rect x="220" y="10" width="200" height="40" rx="8"/>
<rect x="20" y="100" width="180" height="44" rx="8"/><rect x="230" y="100" width="180" height="44" rx="8"/><rect x="440" y="100" width="180" height="44" rx="8"/>
<rect x="20" y="210" width="180" height="70" rx="8"/><rect x="230" y="210" width="180" height="70" rx="8"/><rect x="440" y="210" width="180" height="70" rx="8"/></g>
<g fill="#e8e9ec" text-anchor="middle"><text x="320" y="35">Does the delta rise under braking?</text>
<text x="110" y="120">B brakes earlier,</text><text x="110" y="136">same minimum</text>
<text x="320" y="120">B brakes later,</text><text x="320" y="136">higher minimum</text>
<text x="530" y="120">Same point,</text><text x="530" y="136">lower peak</text></g>
<g text-anchor="middle"><text x="110" y="234" fill="#ffc21a">Over-brakes</text><text x="110" y="254" fill="#9a9ca5" font-size="11">"Brake later"</text>
<text x="320" y="234" fill="#e76624">Overshoots entry</text><text x="320" y="254" fill="#9a9ca5" font-size="11">"Enter slower"</text><text x="320" y="270" fill="#9a9ca5" font-size="11">(valid lap?)</text>
<text x="530" y="234" fill="#ffc21a">Brakes too softly</text><text x="530" y="254" fill="#9a9ca5" font-size="11">lower deceleration</text><text x="530" y="270" fill="#9a9ca5" font-size="11">"Brake later"</text></g>
<g stroke="#9a9ca5"><line x1="320" y1="50" x2="110" y2="100"/><line x1="320" y1="50" x2="320" y2="100"/><line x1="320" y1="50" x2="530" y2="100"/>
<line x1="110" y1="144" x2="110" y2="210"/><line x1="320" y1="144" x2="320" y2="210"/><line x1="530" y1="144" x2="530" y2="210"/></g>
</svg><figcaption>Diagnosis tree for a braking zone. Always start from the delta and finish with a concrete instruction.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w04-s1",
      title: "Braking point and peak pressure",
      concept: `
This starts the **coaching the driver** block. For the next five weeks you will be the race engineer of the Student driver: find their mistakes in the data and give them instructions to fix them. We start with braking, which is where you gain the most time for the least risk.

## Why braking comes first

From what you saw in week 3:

- A heavy braking zone lasts **2-4 seconds**, and in it the car sheds 150-220 km/h.
- The loss from going slower scales with $1/v^2$: every meter of mistimed braking is covered at a much lower speed than possible.
- Fixing a braking zone has **no mechanical risk** and does not change the car: it is pure driving.

A driver who does not trust the car, the track or the tires nearly always does the same thing: **brakes earlier and softer**. They are looking for margin. It is the most common mistake in the world, from a rookie to an F1 driver on cold tires.

## The two key measurements

${FIG_FRENADA}

**1. The braking point.** The meter where the brake starts to rise. It is the main measurement:

$$\\Delta d = d_A - d_B$$

If $\\Delta d > 0$, B brakes **earlier** than the reference.

**2. The peak pressure.** How high the brake goes. It tells you how hard the driver dares to press. A lower peak means **less deceleration**, which you confirm in the **ax** channel.

The two usually go together: whoever brakes earlier also brakes more softly. If you start earlier, you need less deceleration to reach the same speed at the same spot.

## The link between peak and deceleration

If B brakes more softly, how much margin is being left? A useful approximation is to compare the average deceleration of the two braking zones. To reach the same speed $v_2$ from the same $v_1$:

$$\\frac{\\bar a_B}{\\bar a_A} = \\frac{d_A}{d_B}$$

where $d_A$ and $d_B$ are the **braking distances** (from pressing the pedal to the minimum speed). If B needs 151 m where A needs 117 m, B's average deceleration is $117/151 = 0.77$ of A's: **23% less**.

<div class="example">

**T3 in Case 1.**

| | A (reference) | B (Student driver) |
|---|---|---|
| Braking point | 1202 m | 1168 m |
| Brake peak | 61% | 40% |
| Minimum speed | 61 km/h at 1319 m | 61 km/h |
| Braking distance | 117 m | ~151 m |

B starts 34 m earlier and presses with two thirds of the pressure. Its average deceleration is 23% lower: it is leaving almost a quarter of the grip unused under braking.

</div>

## How the Student driver talks

The Student driver understands instructions per corner, with three intensities. For braking:

| Instruction | What it does |
|---|---|
| **Brake later** · a little / quite a bit / a lot | Uses more deceleration and starts braking later |
| **Brake earlier** · a little / quite a bit / a lot | The opposite |

Each step ("a little" = 1 step, "quite a bit" = 2, "a lot" = 3) changes roughly **10% of the deceleration** the driver is holding back. Instructions **add up**: if you say "a little" and then "a little" again, it is the same as "quite a bit".

So your job as the engineer is to estimate **what percentage of deceleration** the driver is holding back, and turn it into steps. It is exactly what a real engineer does ("brake 10 meters later into 3"), but on a scale.

> Be careful not to overdo it. If you ask for more than the car can give, the driver will arrive too fast: run wide, lose the exit and may even go off track, and the lap will not count.

## The driver's reference points

Real drivers brake using visual references: the **distance boards** (100, 50 m before the corner), a mark on the asphalt, the end of a curb. When an engineer says "brake 10 m later", the driver translates it to "half a board later". That is why instructions have to be **concrete and measurable**.
`,
      video: {
        watch: ["How different drivers brake: a sharp peak or a longer braking phase.", "How to compare two drivers' braking in the same corner.", "Why braking style changes how the car turns."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**. Look at the **Delta** and find the two corners where B loses time (you already did this in week 2).",
          "At **T14** (4780 to 5000 m), measure in **Brake**: braking point and peak for A and for B.",
          "Also measure each one's minimum speed and where it happens.",
          "Compute A's and B's braking distances and the ratio $d_A/d_B$. What percentage of deceleration is B holding back?",
          "Write down in your notes the instruction you would give at T14. **Don't send it yet**: you will do that on Thursday.",
        ],
      },
      checks: [
        { q: "At what meter does A start braking at T14?", kind: "number", answer: 4844, tol: 8, unit: "m", why: "Around 4844 m, from 254 km/h." },
        { q: "And B?", kind: "number", answer: 4820, tol: 8, unit: "m", why: "Around 4820 m: 24 m earlier." },
        { q: "What is B's brake peak at T14?", kind: "number", answer: 41, tol: 4, unit: "%", why: "41%, versus A's 61%." },
        { q: "At T3, A brakes in 117 m and B in 151 m down to the same speed. What percentage less average deceleration does B use?", kind: "number", answer: 23, tol: 3, unit: "%", why: "117/151 = 0.77: 23% less." },
      ],
      quiz: [
        { q: "What does a driver lacking confidence usually do?", options: ["Brakes later and harder", "Brakes earlier and softer", "Doesn't brake", "Brakes the same"], answer: 1, why: "They look for margin." },
        { q: "Why is braking the first thing to fix?", options: ["Because it is easy, has no mechanical risk, and gains a lot of time", "Because it is the longest part", "Because of the rules", "Because of the tires"], answer: 0, why: "Lots of time, little risk, pure driving." },
        { q: "Two \"brake later, a little\" instructions are equal to...", options: ["A little", "Quite a bit", "A lot", "Nothing"], answer: 1, why: "Instructions add up: 1 + 1 = 2 steps." },
        { q: "If B brakes in 150 m and A in 120 m down to the same speed, B's average deceleration is...", options: ["20% lower", "25% higher", "The same", "50% lower"], answer: 0, why: "120/150 = 0.8." },
      ],
      cards: [
        { front: "The two key measurements of a braking zone", back: "Braking point (where it starts) and peak pressure (how hard the driver presses)." },
        { front: "Ratio of average decelerations with the same v₁ and v₂", back: "ā_B / ā_A = d_A / d_B" },
        { front: "One \"brake later\" step for the Student driver", back: "≈ 10% of the deceleration being held back. A little = 1, quite a bit = 2, a lot = 3. They add up." },
        { front: "Case 1, T14", back: "A brakes at 4844 m (61%). B at 4820 m (41%)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w04-s2",
      title: "Trail braking: releasing the brake while turning",
      concept: `
Braking does not end when the car starts to turn. Good drivers **keep braking while they turn**, releasing the pedal little by little all the way to the apex. It is called **trail braking**, and it is the technique that separates a good driver from an average one.

## Reason 1: the friction circle

You saw it in week 3. Grip is shared between braking and turning:

$$\\sqrt{a_x^2 + a_y^2} \\le a_{\\max}$$

If the driver releases the brake all at once and only then turns, during the transition the vector sits **inside** the circle: the car is neither braking nor turning at the limit. With trail braking, it rides **along the edge** the whole time.

## Reason 2: load transfer

Under braking the car "pitches" forward: part of the weight moves from the rear wheels to the front wheels. The amount is:

$$\\Delta F_z = \\frac{m\\, a_x\\, h}{L}$$

where $h$ is the height of the center of gravity and $L$ the wheelbase (distance between the axles; 3.4 m on the LC26).

More load on the front wheels = **more front grip** (remember $F = \\mu N$). And the front wheels are the ones that turn the car. So if the driver is still braking a little as they start to turn, the nose **grips more** and the car turns in better.

<div class="example">

**The LC26's load transfer, measured.** In the T4 braking zone (sum of the loads on the two wheels of each axle):

| Moment | Speed | Front axle | Rear axle | % front |
|---|---|---|---|---|
| Before braking | 308 km/h | 11,960 N | 15,730 N | 43% |
| Braking at −4 g | 266 km/h | 12,880 N | 11,470 N | 53% |

Under braking, the distribution goes from 43% to 53% on the front. Ten points of load move to the nose!

</div>

If the driver releases the brake all at once, that load snaps back to the rear, the nose loses grip right when it starts to turn, and the car **understeers** on entry (week 11).

## Reason 3: the car rotates better

With more load on the front and less on the rear, the rear axle has slightly less grip and the car **rotates** more easily (turns about itself). Well dosed, it helps tighten the corner. Badly dosed (too much brake with a lot of steering), the car **oversteers** and can spin.

## What it looks like in the telemetry

${FIG_T3}

At the reference's T3, look at the **entry** zone (1290-1310 m):

| Distance | Brake | Steering |
|---|---|---|
| 1284 m | 38% | 4% |
| 1290 m | 33% | 8% |
| 1296 m | 21% | 14% |
| 1302 m | 9% | 38% |
| 1308 m | 2% | 59% |
| 1310 m | 0% | 57% |

The brake comes down **in a ramp** while the steering goes up: **they cross**. That crossover is the signature of trail braking. If the brake dropped vertically before the steering started to rise, there would be no trail braking.

At T4 it is even clearer: the brake drops from 49% (at 2276 m) to 0% (at 2318 m) in 42 meters, while the steering goes from 4% to 29%.

## How much trail braking

There is no perfect amount: it depends on the corner and the car.

- **Slow, tight corners** (T3, T14): a lot of trail braking. The transition is long and the car needs to rotate.
- **Fast corners** (T5): almost none. There is barely any braking.
- **Cars with a lot of downforce**: somewhat less, because the downforce already gives front grip.
- **A car that oversteers**: less, or the rear will step out.
- **A car that understeers on entry**: more (or a different setup, week 12).

> The Student driver always trail brakes, like the reference. But when you analyze real drivers (or your own driving in the simulator), it is the first thing to check after the braking point.
`,
      video: {
        watch: ["How the car's weight shifts under braking.", "Why the car turns better with a little brake.", "What happens if the brake is released all at once or held too long."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1** and zoom into **T3** (1270 to 1330 m) on lap A's **Brake** and **Steering**.",
          "Find the point where they cross: where the brake is already coming down and the steering going up.",
          "Now do the same at **T4** (2270 to 2330 m).",
          "In the **Tires** group, look at the **Load** chart (front and rear) during the T4 braking zone: can you see how they cross when the car brakes?",
          "Look at lap **B** at T3: does it trail brake too? Where is the difference from A?",
        ],
      },
      checks: [
        { q: "At T4, at what meter does A's brake reach zero?", kind: "number", answer: 2318, tol: 5, unit: "m", why: "Around 2318 m, with the steering already at 29%." },
        { q: "What percentage of the weight is on the front axle when braking at −4 g at T4?", kind: "number", answer: 53, tol: 3, unit: "%", why: "12,880 / (12,880 + 11,470) = 53%, versus 43% before braking." },
        { q: "With m = 800 kg, a = 4 g, L = 3.4 m and a center of gravity height of 0.3 m, how much load moves to the front axle?", kind: "number", answer: 2770, tol: 100, unit: "N", why: "ΔF = 800 × 39.2 × 0.3 / 3.4 = 2770 N." },
        { q: "Does B trail brake at T3?", kind: "choice", options: ["No: it releases the brake all at once", "Yes: it releases the brake while turning, like A; its mistake is earlier, in the braking point and peak"], answer: 1, why: "The end of B's braking looks like A's. Its problem is the start." },
      ],
      quiz: [
        { q: "What is trail braking?", options: ["Braking in a straight line and releasing before turning", "Continuing to brake while starting to turn, releasing little by little", "Braking with the left foot", "Braking flat out in the corner"], answer: 1, why: "The brake ramps down while the steering rises." },
        { q: "Longitudinal load transfer under braking:", options: ["m·a·h / L", "m·g·L", "a/h", "m·h/a"], answer: 0, why: "ΔFz = m·a·h/L." },
        { q: "Why does trail braking help the car turn?", options: ["Because it slows the front wheels", "Because it keeps load on the front wheels, which turn the car", "Because it uses less fuel", "It doesn't help"], answer: 1, why: "More load on the front, more front grip." },
        { q: "If the brake is released all at once when starting to turn, the car tends to...", options: ["Oversteer", "Understeer on entry", "Go faster", "Nothing"], answer: 1, why: "The load moves back and the nose loses grip." },
      ],
      cards: [
        { front: "Trail braking in the telemetry", back: "The brake ramps down while the steering rises: they cross." },
        { front: "Load transfer under braking", back: "ΔFz = m · a · h / L (h: CG height, L: wheelbase)." },
        { front: "LC26: load distribution before and during the T4 braking zone", back: "43% front before braking → 53% braking at −4 g." },
        { front: "Three reasons for trail braking", back: "1. Uses the friction circle. 2. Keeps load on the front. 3. Helps the car rotate." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w04-s3",
      title: "Diagnosing a braking zone",
      concept: `
Today you build your **method** for diagnosing any braking zone. A good engineer doesn't improvise: they always follow the same steps, in the same order, so nothing slips through.

## The five steps

1. **Is time lost here?** Look at the delta. If it doesn't rise under braking, there is nothing to fix (even if the traces look different).
2. **Where does it start?** Compare the braking point. Earlier, the same, or later?
3. **How hard does the driver press?** Compare the brake peak and the deceleration (**ax**).
4. **At what speed does the car go through?** Compare the minimum speed and where it is.
5. **Does the lap count?** If B brakes later and is faster, check that the lap is valid.

${FIG_ARBOL}

## The three braking patterns

| Pattern | Point | Peak | Minimum | Diagnosis | Instruction |
|---|---|---|---|---|---|
| **Over-brakes** | Earlier | Lower | Same | Loses time under braking | Brake later |
| **Overshoots entry** | Later | Same or higher | Higher | Loses at the apex and exit | Enter slower |
| **Brakes too softly** | Same | Lower | Lower | Doesn't brake properly | Brake later (and sometimes more corner speed) |

The first is by far the most common. The second is deceptive: the driver **looks** faster under braking (brakes later), but arrives too fast, can't turn, runs wide and exits badly. You will study it in week 8.

## Reading mistakes to avoid

- **Looking at the height of the delta instead of its slope.** If the delta in the T14 braking zone sits at +0.36 s, it doesn't mean 0.36 s are lost there: they were lost earlier.
- **Fixing what doesn't lose time.** If B brakes 5 m earlier in a corner but the delta doesn't rise, don't touch anything: it is noise or a difference that doesn't matter.
- **Fixing the symptom instead of the cause.** If B is slower through the apex **because** it braked far too early and reached the corner already slow, the instruction is about braking, not about corner speed.
- **Ignoring lap validity.** A faster but invalid lap is worth nothing.

## Brake temperature

Another clue to how a driver brakes: the discs. In the T4 braking zone, the reference's front-left disc goes from **300 °C to 595 °C** in three seconds. An F1 car's carbon discs work well between roughly 400 and 1000 °C.

- A driver who brakes softly heats the discs less.
- If the discs are cold (for example after a safety car), they brake worse and the driver has to brake earlier.
- If they get too hot, they wear very quickly: teams open or close the brake **cooling ducts** depending on the track (week 12).

<div class="example">

**Diagnosing T2 in Case 6, step by step.** (You will do it in the practice; here is the template.)

1. Delta: does it rise between 650 and 870 m? → *(measure it)*
2. Braking point: A at ~682 m. B at *(measure it)*.
3. Peak: A 65%. B *(measure it)*.
4. Minimum: A 134 km/h at 867 m. B *(measure it)*.
5. Valid lap: *(check the table)*.

One-line conclusion: *"T2: B brakes X m earlier with a Y% peak, same minimum → over-brakes. Instruction: brake later, Z."*

</div>
`,
      video: {
        watch: ["In what order the channels are checked.", "How lap overlays are used to find where time is lost.", "Which channels are added to understand a braking zone (brake, deceleration)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-6",
        steps: [
          "Open **Case 6** and press **Start the case**. This case has two mistakes; today you only diagnose the **braking** one.",
          "Look at the **Delta** and find which corner has a braking mistake (the other mistake is about cornering; leave it for next week).",
          "Follow the five steps from the lesson and fill in the example template in your notes.",
          "Also look at the **Brake temperature** chart (Tires group) in that braking zone: does B heat the discs less?",
          "Write the instruction you would give. **Don't send it**: you will use it on Friday.",
        ],
      },
      checks: [
        { q: "In which corner does the Case 6 driver make the braking mistake?", kind: "choice", options: ["T2", "T3", "T4", "T14"], answer: 0, why: "At T2: they brake earlier than the reference." },
        { q: "What temperature does A's front-left disc reach at the end of the T4 braking zone?", kind: "number", answer: 595, tol: 15, unit: "°C", why: "About 595 °C, from 300 °C before braking." },
        { q: "B brakes 20 m later than A, goes 8 km/h faster through the apex and the lap is invalid. Which pattern is it?", kind: "choice", options: ["Over-brakes", "Overshoots entry", "Brakes too softly", "Perfect"], answer: 1, why: "Brakes later, higher minimum and invalid: overshoots entry." },
        { q: "B is slower through the apex because it braked far too early and arrived already slow. What instruction do you give?", kind: "choice", options: ["Carry more speed in the corner", "Brake later", "Get on the throttle earlier", "None"], answer: 1, why: "Fix the cause (the braking), not the symptom." },
      ],
      quiz: [
        { q: "What is the first step in diagnosing a braking zone?", options: ["Look at the brake", "Check whether the delta rises there", "Ask the driver", "Change the setup"], answer: 1, why: "If no time is lost, there is nothing to fix." },
        { q: "Brakes earlier, lower peak, same minimum:", options: ["Over-brakes", "Overshoots entry", "Brakes too softly", "Perfect"], answer: 0, why: "The most common pattern." },
        { q: "Why do you have to check lap validity?", options: ["For looks", "Because a faster but invalid lap doesn't count", "Because of the brakes", "There's no need"], answer: 1, why: "Overshooting the entry can produce false times." },
        { q: "F1 carbon discs, approximate operating range:", options: ["50-100 °C", "400-1000 °C", "2000 °C", "0 °C"], answer: 1, why: "Below it they brake poorly; above it they wear fast." },
      ],
      cards: [
        { front: "The 5 steps to diagnose a braking zone", back: "1. Does the delta rise? 2. Braking point. 3. Peak and deceleration. 4. Minimum speed. 5. Valid lap?" },
        { front: "\"Overshoots entry\" pattern", back: "Brakes later, higher minimum, poor exit (and sometimes an invalid lap). Instruction: enter slower." },
        { front: "Symptom versus cause", back: "If the minimum is low because the driver braked too early, fix the braking, not the corner." },
        { front: "LC26 front disc at T4", back: "From 300 to 595 °C in a 3.7 s braking zone." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w04-s4",
      title: "Practice: Case 1",
      concept: `
Today you solve your first complete case as a race engineer. You have everything you need: you can read the delta, diagnose a braking zone, and you know how the driver responds to instructions. This session is almost all practice.

## The loop, for real

Review the method from week 1, which you are now going to use for real:

1. **Compare**: the driver's lap against the reference.
2. **Where**: the delta.
3. **Why**: the five braking steps.
4. **Decide**: one instruction per corner, with its intensity.
5. **Check**: send the driver out on track and look at the new lap.

And start again until the driver is within **0.02 s or less** of the reference with a valid lap.

## How to choose the intensity

In week 4 you computed what percentage of deceleration the driver is holding back in each braking zone:

$$\\text{margin} \\approx 1 - \\frac{\\bar a_B}{\\bar a_A} = 1 - \\frac{d_A}{d_B}$$

Each "brake later" step removes roughly 10% of that margin. But careful: the relationship between the driver's margin and what you measure is not exact (the driver also changes how the braking is distributed). So:

- **Start with a reasonable estimate**, without being afraid of falling short.
- **Look at the result** and adjust. If the delta in that corner drops but doesn't disappear, more is needed. If it overshoots (brakes later than the reference, higher minimum), it was too much.

## One corner or all at once

You can send instructions for several corners in the same run. Pros and cons:

| Strategy | Pro | Con |
|---|---|---|
| All at once | Fewer runs | If something goes wrong, it is hard to tell which instruction caused it |
| One at a time | You see the effect of each instruction | More runs |

On a real race weekend, track time is very limited and engineers try to fix several things per run, but **only if they are independent** (different corners, effects that don't mix). The two braking zones in Case 1 are.

## The attempts table

Each time you send the driver out, the case stores an attempt with its time and the **time lost per corner**. Use it to:

- See which corners are already solved (≈ 0).
- See whether an instruction has made another corner worse (it shouldn't, if they are independent).
- Count how many runs you need. A good engineer solves it in few.

## What to write afterwards

When you solve it, write a three-line **session report** in your notes, as a real engineer would:

> *Case 1. Diagnosis: over-braking at T3 (34 m earlier, peak 40% vs 61%) and T14 (24 m earlier, 41% vs 61%). Instructions: ... Result: ... in N runs.*
`,
      video: {
        watch: ["How short the messages are.", "How the engineer gives a number, not an opinion.", "How many things they say at once (few)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**. If you want to start from scratch, press **Reset the case**.",
          "Using this week's diagnosis (T3 and T14), choose the instruction and intensity for each corner.",
          "Add both instructions and press **Send the driver out**. Wait for the new lap (about 20 s).",
          "Look at the attempts table and the delta of the new attempt. Is there time left in any corner? Did you overdo it anywhere?",
          "Adjust and repeat until the case shows as **solved**. Write the session report in your notes.",
        ],
      },
      checks: [
        { q: "In how many runs did you solve it? (any number is valid; what matters is writing it down)", kind: "number", answer: 0, tol: 100, unit: "runs", why: "With a good diagnosis it can be solved in 1 or 2 runs. If you needed more, review how you estimated the intensity." },
        { q: "Once solved, how many \"brake later\" steps did you need in total at T3? (a little = 1, quite a bit = 2, a lot = 3, and they add up)", kind: "number", answer: 3, tol: 0, unit: "steps", why: "Three steps: the driver was holding back 30% of the deceleration. It fits what was measured: 23% less average deceleration (the rest was eaten up by starting earlier)." },
        { q: "And at T14?", kind: "number", answer: 3, tol: 0, unit: "steps", why: "Also three. Both mistakes are the same size even though the meters differ (34 m at T3 and 24 m at T14): T14 is reached at a lower speed, so the same lack of deceleration turns into fewer meters." },
        { q: "If you overdo it (for example, 4 steps), what do you see in the telemetry?", kind: "choice", options: ["B brakes later than A, goes faster through the apex and exits worse", "Nothing", "B brakes even earlier", "The car stops"], answer: 0, why: "It becomes \"overshoots entry\": the opposite mistake." },
      ],
      quiz: [
        { q: "When can you fix several corners in the same run?", options: ["Never", "When the mistakes are independent", "Always", "Only in qualifying"], answer: 1, why: "That way you know which instruction caused each effect." },
        { q: "After your instruction, the delta at T3 drops but doesn't disappear. What do you do?", options: ["Give another instruction in the same direction", "Give the opposite instruction", "Leave it", "Move to another corner"], answer: 0, why: "It needs a little more correction." },
        { q: "After your instruction, B brakes later than A and the minimum is higher. What happened?", options: ["You overdid it: now it overshoots the entry", "It's perfect", "It braked earlier", "Simulator error"], answer: 0, why: "Part of the instruction has to be undone." },
        { q: "What goes into a good session report?", options: ["Opinions", "Diagnosis with numbers, instructions and result", "Only the time", "Nothing"], answer: 1, why: "Short, concrete and with numbers." },
      ],
      cards: [
        { front: "Criterion for a solved case", back: "Within 0.02 s or less of the reference, with a valid lap." },
        { front: "Estimated deceleration margin", back: "margin ≈ 1 − d_A / d_B (braking distances down to the same minimum)." },
        { front: "If you overdo \"brake later\"...", back: "The opposite mistake appears: overshoots entry (brakes later, higher minimum, poor exit)." },
        { front: "Session report format", back: "Diagnosis (with numbers) → instructions → result (time and number of runs)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w04-s5",
      title: "Braking test",
      concept: `
Last session of the braking block. Today you consolidate what you learned with a review and another case, with no help: the braking mistake in **Case 6** that you diagnosed on Wednesday.

## Week summary

**Why braking.** Lots of time, little risk, pure driving. A driver without confidence brakes earlier and softer.

**The measurements.** Braking point, peak pressure, deceleration (ax), minimum speed and lap validity. The ratio of average decelerations:

$$\\frac{\\bar a_B}{\\bar a_A} = \\frac{d_A}{d_B}$$

**Trail braking.** Releasing the brake while turning. Three reasons: the friction circle, load transfer ($\\Delta F_z = m a h / L$) and the car's rotation. In the telemetry, brake and steering cross.

**Diagnosis in five steps.** Delta → point → peak → minimum → validity.

**The three patterns.** Over-brakes (the most common), overshoots entry (deceptive) and brakes too softly.

## The physics behind it, in one table

| Concept | Formula | LC26 figure |
|---|---|---|
| Braking distance | $d = \\dfrac{v_1^2 - v_2^2}{2\\bar a}$ | T4: 307 → 84 km/h in 151 m |
| Maximum deceleration | $a = \\mu g (1 + F_{aero}/mg)$ | −4.07 g |
| Load transfer | $\\Delta F_z = m a h / L$ | 43% → 53% front |
| Friction circle | $\\sqrt{a_x^2 + a_y^2} \\le a_{max}$ | The "circle" shrinks under braking |

## What a real engineer would add

In a real team, a braking zone is also analyzed with:

- **Brake pressure in bar** (not %): it lets you compare different cars. An F1 car goes over 150 bar.
- **Brake bias**: what share of the braking the front wheels do. You will see it in week 12.
- **Slip ratio**: whether any wheel locks (week 9).
- **Brake migration**: some cars change the bias automatically during the braking phase.

<div class="example">

**An example interview question for a performance engineer.** *"Your driver loses 0.2 s to their teammate in the Turn 1 braking zone. What do you look at?"*

Textbook answer: the delta to confirm exactly where; braking point and peak pressure; deceleration in g; minimum speed; brake bias and disc and tire temperatures (in case it is the car and not the driver); and whether the teammate's lap is valid. Exactly what you learned this week.

</div>
`,
      video: {
        watch: ["What brake bias is and why the driver changes it corner by corner.", "How the hybrid system affects rear braking.", "Why the discs need to be at a certain temperature."],
      },
      practice: {
        kind: "case",
        caseId: "caso-6",
        steps: [
          "Open **Case 6** and pull up the **T2** diagnosis you wrote on Wednesday.",
          "Send only the **T2** instruction (the other mistake, at T6-7, is about cornering: you will solve it next week).",
          "Check in the attempts table that the time lost at T2 disappears and that nothing else gets worse.",
          "If you overdo it or fall short, adjust. Write your session report.",
          "Then take the **week test** (at the end of the list of week 4 sessions).",
        ],
      },
      checks: [
        { q: "At T2, at what meter does A start braking?", kind: "number", answer: 682, tol: 8, unit: "m", why: "Around 682 m, from 299 km/h." },
        { q: "What is A's minimum speed at T2?", kind: "number", answer: 134, tol: 3, unit: "km/h", why: "134 km/h, around 867 m." },
        { q: "After fixing T2, how much time does the driver still lose at T2 according to the attempts table?", kind: "number", answer: 0, tol: 0.02, unit: "s", why: "Practically zero. The rest of the time lost is at T6-7." },
        { q: "Which channel would you use to confirm that B brakes more softly, without relying on the pedal?", kind: "choice", options: ["Speed", "Longitudinal acceleration (ax)", "Gear", "rpm"], answer: 1, why: "The real deceleration in g." },
      ],
      quiz: [
        { q: "What is the most common braking mistake?", options: ["Over-braking (earlier and softer)", "Overshooting the entry", "Not braking", "Locking up"], answer: 0, why: "It is what anyone looking for margin does." },
        { q: "The signature of trail braking in the telemetry is...", options: ["Brake and steering cross", "Brake at zero before turning", "Throttle and brake at the same time", "Steering straight"], answer: 0, why: "The brake ramps down while the steering rises." },
        { q: "An F1 car's brake pressure can exceed...", options: ["5 bar", "20 bar", "150 bar", "1000 bar"], answer: 2, why: "Over 150 bar in heavy braking zones." },
        { q: "Brake bias is...", options: ["The disc temperature", "What share of the braking each axle does", "The braking point", "The gear"], answer: 1, why: "You will see it in week 12." },
      ],
      cards: [
        { front: "Braking week summary", back: "Measure point, peak, deceleration, minimum and validity. Diagnosis in 5 steps. Three patterns. Trail braking." },
        { front: "RISE T2", back: "Braking at ~682 m from 299 km/h, minimum 134 km/h at 867 m, in 4th gear." },
        { front: "What else a real engineer looks at in a braking zone", back: "Pressure in bar, brake bias, slip ratio (lockups), disc and tire temperatures." },
      ],
    },
  ],
  test: [
    { q: "A driver without confidence usually...", options: ["Brakes later", "Brakes earlier and softer", "Doesn't brake", "Brakes the same"], answer: 1, why: "They look for margin." },
    { q: "B brakes earlier, with a lower peak, and reaches the same minimum speed. Instruction:", options: ["Brake later", "Enter slower", "Get on the throttle earlier", "Nothing"], answer: 0, why: "Over-brakes." },
    { q: "B brakes later, higher minimum and invalid lap. Instruction:", options: ["Brake later", "Enter slower", "Get on the throttle earlier", "Nothing"], answer: 1, why: "Overshoots entry." },
    { q: "If d_A = 120 m and d_B = 150 m (same v₁ and v₂), B's average deceleration is...", options: ["20% lower", "25% higher", "The same", "50% lower"], answer: 0, why: "120/150 = 0.8." },
    { q: "Longitudinal load transfer is...", options: ["m·a·h/L", "m·g", "a·L/h", "μ·N"], answer: 0, why: "ΔFz = m·a·h/L." },
    { q: "The signature of trail braking:", options: ["Brake and steering cross", "Vertical brake drop before turning", "Throttle under braking", "Steering at zero"], answer: 0, why: "Brake ramp with the steering rising." },
    { q: "The first step in diagnosing a braking zone is...", options: ["Look at the brake", "Check whether the delta rises there", "Ask the driver", "Change the setup"], answer: 1, why: "If no time is lost, leave it alone." },
    { q: "Two \"brake later, a little\" instructions are equal to...", options: ["A little", "Quite a bit", "A lot", "Nothing"], answer: 1, why: "1 + 1 = 2 steps." },
    { q: "If you overcorrect an over-braking mistake, what appears is...", options: ["The same mistake", "The opposite mistake: overshoots entry", "Nothing", "Always a spin"], answer: 1, why: "Overcorrecting leads to the opposite mistake." },
    { q: "In the T4 braking zone, the LC26's load distribution goes from...", options: ["53% to 43% front", "43% to 53% front", "50% to 50%", "30% to 70%"], answer: 1, why: "Load moves to the nose under braking." },
  ],
};

export default content;
