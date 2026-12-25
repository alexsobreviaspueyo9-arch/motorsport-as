import type { WeekContent } from "../../types";

const FIG_PASADO = `<figure><svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<text x="10" y="16" fill="#9a9ca5" font-size="11">Speed</text>
<line x1="40" y1="215" x2="620" y2="215" stroke="#2a2d35"/>
<path d="M40,30 L150,30 C200,60 240,150 290,180 L330,182 C370,180 420,120 520,70 L620,45" fill="none" stroke="#338ced" stroke-width="2.2"/>
<path d="M40,30 L150,30 C205,55 248,138 290,168 L320,176 C360,186 400,160 440,128 C480,100 540,80 620,52" fill="none" stroke="#e76624" stroke-width="2.2"/>
<text x="196" y="122" fill="#e76624">1. arrives faster</text>
<text x="302" y="204" fill="#e76624">2. runs wide: can't get on the throttle</text>
<text x="430" y="160" fill="#e76624">3. exits slower</text>
<text x="470" y="44" fill="#338ced">A</text><text x="590" y="74" fill="#e76624">B</text>
<line x1="150" y1="225" x2="290" y2="225" stroke="#ffc21a" stroke-width="3"/><text x="170" y="242" fill="#ffc21a" font-size="11">B gains here</text>
<line x1="300" y1="225" x2="600" y2="225" stroke="#e76624" stroke-width="3"/><text x="400" y="242" fill="#e76624" font-size="11">B loses here (and sometimes goes off)</text>
</svg><figcaption>The signature of “overdriving the entry”: gains under braking, loses on the exit. The delta drops and then rises, and the lap may not count.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w08-s1",
      title: "Track limits and valid laps",
      concept: `
A fast lap is worthless if it **isn't valid**. This week you study the deceptive mistakes: the ones that make a driver look faster than they are. We start with the rules.

## What a valid lap is

In almost every series, the track is bounded by the **white lines** along its edges. The F1 rule (and that of most championships) is:

> A car is **on the track** as long as at least some part of the car touches the track or the white line. If **all four wheels** pass completely beyond the line, it has exceeded track limits.

The usual consequences:

- **In qualifying**: the **lap is deleted**. It doesn't count for the grid.
- **In the race**: warnings (black-and-white flag) and, after a certain number, **time penalties** (5 s, 10 s...).
- **In practice**: the lap is deleted from the timesheet.

In our lab, the simulator marks every lap as valid or invalid with a similar rule. You'll see it in each case's attempts table.

## Why drivers go off

Going off track "on purpose" usually gains time: the line becomes wider (larger radius, remember $r = R_i + w/(1-\\cos(\\theta/2))$) and more speed can be carried. That is why drivers look for **the exact limit** of the track width, and why organizers put in curbs, gravel or sensors.

But most excursions are not intentional: they are **the result of a mistake**, above all **entering a corner too fast**. The car can't turn at that speed, runs wide and puts its wheels off on the exit.

## Gaining time on an invalid lap

Look at this real example from the lab. The **Case 4** driver sets **1:34.422**: 0.24 s faster than the reference! But the lap is **invalid**. Where does it gain and where does it go off?

| Zone | What B does | Delta |
|---|---|---|
| T4 braking | Brakes at the same point, but with less pressure (72 % vs 86 %); carries 6 km/h more through the whole braking zone | −0.18 s |
| T4 exit | Runs wide, lifts off the throttle, exits 9 km/h slower | +0.09 s |
| T14 braking | Lifts earlier, brakes with less pressure and carries 4-6 km/h more up to the apex | −0.19 s |

In total, it gains 0.24 s **because it exceeds the limits**. With the line that speed requires, the car doesn't fit on the track.

## The lesson for the engineer

1. **Always check validity** before celebrating a fast lap.
2. **An invalid lap is not a reference**: don't use it for comparisons or for the theoretical lap (week 7).
3. **Ask yourself why it is invalid**: there is almost always a driving mistake behind it (overdriving the entry, too much throttle) that would cost time on a valid lap.
4. **In qualifying, consistency is worth more than risk**: a lap 0.1 s slower but valid is infinitely better than a blazing one that gets deleted.

<div class="example">

**A probability calculation.** If a driver takes a risk and has a 70 % chance of a valid lap gaining 0.15 s, versus a 98 % chance of a valid lap without the risk, what should they do? If a deleted lap means starting 10 places further back, the expected value of the risk is very negative. Strategy engineers do this kind of math before every qualifying session.

</div>
`,
      video: {
        watch: ["The rule of all four wheels beyond the white line.", "How it is detected (cameras, sensors in the curbs).", "Examples of laps deleted in qualifying."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Open **Case 4** (you already started it in week 7; if not, press **Start the case**).",
          "In the attempts table, check the time and the validity.",
          "With the **Delta**, find the zones where B **gains** time (the delta drops) and where it **loses** (it rises).",
          "In T4, compare A's and B's **Brake**, **Speed** and **Throttle** from 2180 to 2500 m.",
          "In the **Balance and aero** group, look at A's and B's **Understeer** on the T4 exit (2380-2420 m).",
        ],
      },
      checks: [
        { q: "What is B's peak brake in T4? (A: 86 %)", kind: "number", answer: 72, tol: 3, unit: "%", why: "72 %: it brakes at the same point but with less pressure, so it arrives faster." },
        { q: "At 2306 m, how much more speed than A does B carry?", kind: "number", answer: 6, tol: 2, unit: "km/h", why: "107 vs 101 km/h: 6 km/h more in the middle of the braking zone." },
        { q: "What maximum understeer does B have on the T4 exit (2380-2420 m)?", kind: "number", answer: 100, tol: 5, unit: "", why: "100 (the top of the scale): the car won't turn at that speed. A reaches about 73." },
        { q: "How much does B lose on the T4 exit (from ~2420 to ~2520 m)?", kind: "number", answer: 0.1, tol: 0.03, unit: "s", why: "About 0.1 s: the delta goes from −0.18 to −0.08 s." },
      ],
      quiz: [
        { q: "In F1, a car exceeds track limits when...", options: ["It touches the white line", "All four wheels pass completely beyond the white line", "It runs over a curb", "It overtakes"], answer: 1, why: "If any part touches the line, it is still on track." },
        { q: "In qualifying, exceeding track limits means...", options: ["Nothing", "The lap is deleted", "You gain time", "Always disqualification"], answer: 1, why: "The lap doesn't count." },
        { q: "Can an invalid lap be used as a reference?", options: ["Yes", "No"], answer: 1, why: "It doesn't represent what the car can do on the track." },
        { q: "Why does going off usually gain time?", options: ["Because the line has a larger radius", "Because the asphalt is better", "Because of the rules", "It doesn't gain time"], answer: 0, why: "Wider = larger radius = more speed." },
      ],
      cards: [
        { front: "Track limits rule (F1)", back: "All four wheels completely beyond the white line = off the track." },
        { front: "Case 4", back: "1:34.422, 0.24 s faster than the reference... and invalid. Gains in the T4 and T14 braking zones, loses on the T4 exit." },
        { front: "4 lessons about invalid laps", back: "Check validity · it's not a reference · look for the mistake behind it · in qualifying, consistency is worth more than risk." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w08-s2",
      title: "Overdriving the entry",
      concept: `
**Overdriving the entry** (*overdriving*: "driving above the limit") is the fast driver's mistake. It is the opposite of overbraking: the driver carries **more speed** than the car can use. And it is treacherous because, in the delta, it **looks** like it gains time... until it loses it afterwards.

${FIG_PASADO}

## The physics: why it doesn't pay off

Remember the maximum cornering speed: $v_{\\max} = \\sqrt{\\mu g r}$. If the driver arrives faster:

1. **It can't turn on the radius of the line**: it needs a larger radius ($r = v^2/a_{y,\\max}$). The car heads **outward**: understeer.
2. **It runs wide**: the apex comes later or disappears, and on the exit it needs the whole width of the track (or more).
3. **It can't get on the throttle**: with the car sliding and lots of steering lock, the friction circle leaves no grip for the throttle. **The driver lifts**.
4. **It exits slower**: and that, remember, is paid for along the whole straight.

On top of that, a sliding tire **heats up and wears** more (week 10).

<div class="example">

**How much radius you need entering 7 % faster.** If a corner is taken at $v$ with radius $r$, at $1.07\\,v$ with the same maximum lateral acceleration you need:

$$r' = \\frac{(1.07 v)^2}{a_{y,\\max}} = 1.145\\, r$$

**14.5 % more radius**. In a 33 m corner (T14), that is almost 5 m more. If it doesn't fit on the track, the car goes off.

</div>

## The signature in the data

| Channel | What you see |
|---|---|
| **Delta** | Drops under braking (gains) and rises on the exit (loses). A **V** shape or an **inverted step**. |
| **Brake** | Brakes at the same point or later, with a **lower** peak. |
| **Speed** | Higher under braking and on entry; lower on the exit. |
| **Understeer** | Very high on entry and at the apex. |
| **Throttle** | Lifts (or is slow to get on it) on the exit. |
| **Validity** | Often invalid. |

In T4 of Case 4: understeer reaches **100** (vs 73 for the reference), throttle drops to **6-7 %** between 2402 and 2414 m (the reference carries 36-38 %), and at 2438 m it is doing 128 km/h vs 137.

## Telling it apart from a car that understeers

An **understeering** car (because of its setup) also shows high understeer and slow exits. How do you know whether it is the driver or the car?

- **Entry speed**: if B arrives **faster** than the reference, it is the driver (overdriving the entry). If it arrives at the same speed or slower and still understeers, it is the car.
- **In every corner or in one**: a setup problem affects every similar corner; a driver mistake, specific corners.
- **Consistency**: if the driver overdrives the entry only on some laps, it is the driving.

You'll see this in depth in week 11 ("Driver or car?").

## The instruction

The instruction is **“Enter slower”**. Each step lowers the target speed in that corner by roughly **3.5 %** (it is the opposite of “Carry more speed through the corner”).

To estimate the steps:

$$\\text{excess} = \\frac{v_B}{v_A} - 1, \\qquad \\text{steps} \\approx \\frac{\\text{excess}}{0.035}$$

measuring $v_B/v_A$ at the **entry and apex** (where B is faster), not on the exit.

> Note: even though the lap is faster, **the instruction is to go slower**. It is one of the hardest instructions to give a driver, and one of the most important.
`,
      video: {
        watch: ["How the car runs wide when entering too fast.", "Why the exit is slower.", "How drivers learn to “go slower to go faster” (slow in, fast out)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Open **Case 4** and zoom in on **T14** (4780 to 5070 m).",
          "Compare A's and B's **Brake**, **Speed** and **Throttle**. Where does B lift? With what peak does it brake?",
          "Measure $v_B/v_A$ at three points on the entry and apex (4916, 4952 and 4988 m) and take the average.",
          "Do the same in **T4** (2282, 2306 and 2330 m).",
          "Work out how many steps of “Enter slower” you would need at each corner. Write it down, without sending it.",
        ],
      },
      checks: [
        { q: "In T14, at 4952 m, what speed does B carry? (A: 95 km/h)", kind: "number", answer: 101, tol: 2, unit: "km/h", why: "101 km/h: 6 % faster than A in the middle of the entry." },
        { q: "B's minimum speed in T14 (A: 78 km/h):", kind: "number", answer: 81, tol: 2, unit: "km/h", why: "About 80-81 km/h: almost 4 % more than the reference." },
        { q: "If v_B/v_A ≈ 1.06 on entry, how many steps of “Enter slower” (3.5 % each) do you need, rounding?", kind: "number", answer: 2, tol: 0, unit: "steps", why: "0.06 / 0.035 ≈ 1.7 → 2 steps (“quite a bit”)." },
        { q: "Entering 7 % faster, how much more radius does the car need?", kind: "number", answer: 14.5, tol: 0.5, unit: "%", why: "1.07² = 1.145: 14.5 % more." },
      ],
      quiz: [
        { q: "The signature of overdriving the entry in the delta is...", options: ["Rises the whole time", "Drops under braking and rises on the exit", "Flat", "Drops the whole time"], answer: 1, why: "Gains on entry, loses on exit." },
        { q: "Why can't a car that overdrives the entry get on the throttle?", options: ["Because of the engine", "Because it slides with lots of steering and the friction circle leaves no grip for the throttle", "Because of the rules", "It can"], answer: 1, why: "All the grip goes into turning." },
        { q: "B arrives faster than the reference and understeers a lot. It is more likely to be...", options: ["The car", "The driver (overdriving the entry)", "The tire", "The track"], answer: 1, why: "If it arrived just as fast and understeered, it would be the car." },
        { q: "The instruction for overdriving the entry is...", options: ["Brake later", "Enter slower", "Get on the throttle earlier", "Carry more speed"], answer: 1, why: "Even though the lap is faster." },
      ],
      cards: [
        { front: "Signature of “overdriving the entry”", back: "Delta drops on entry and rises on exit; lower brake peak; high understeer; lifts off the throttle; often an invalid lap." },
        { front: "Radius needed entering k times faster", back: "r' = k² · r (1.07 → +14.5 %)." },
        { front: "One step of “Enter slower”", back: "≈ 3.5 % less target speed in the corner. Steps ≈ (v_B/v_A − 1) / 0.035, measured at entry and apex." },
        { front: "Driver or car? (understeer)", back: "Arrives faster = driver. Arrives at the same speed and understeers = car. Every corner = car. Some = driver." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w08-s3",
      title: "Two mistakes in the same corner",
      concept: `
In Case 7 you saw two mistakes in the same **zone**. Today you go one step further: two mistakes in the same **corner**, one on entry and one on exit. The challenge is that the delta mixes them, and if you fix only one, the other may stay hidden.

## How two mistakes add up

If a driver overbrakes **and** is late on the throttle in the same corner, the total loss is roughly the sum of both:

$$\\Delta t_{\\text{corner}} \\approx \\Delta t_{\\text{braking}} + \\Delta t_{\\text{exit}}$$

But in the delta you only see **one rise**, which starts under braking and ends on the straight. To separate them, you have to look at **where** the delta rises:

| Section | If it rises here... |
|---|---|
| From braking to the apex | Entry mistake (braking or cornering) |
| From the apex to 100-200 m after | Exit mistake |

And, above all, **look at the channels** for each phase: the brake for the entry and the throttle for the exit.

## The mistake that hides

Here is the trap. Imagine you fix the braking and the lap improves by 0.25 s. It's tempting to think you're done. But if you look at the delta for that corner, it still rises a little: the exit mistake remains, which was previously **masked** by the braking one (it was smaller and mixed in).

> After fixing a mistake, **analyze the whole corner again**. Don't assume the rest was already fine.

## A logical order

When there are two mistakes in the same corner, which should you fix first?

1. **The entry one (braking or cornering)**: it changes the speed at which the car reaches the exit.
2. **Then the exit one**: with the entry fixed, the right throttle point may be different.

Fixing them at the same time can also work, but then you won't know which part of the improvement came from each instruction. To learn, one at a time is better.

<div class="example">

**Case 9 in numbers.** In T4:

- **Braking**: B brakes at **2155 m** with a **57 %** peak. A brakes at **2194 m** with **86 %**. B brakes 39 m earlier and much more gently.
- **Exit**: B's throttle takes longer to come up after the apex.
- Total loss in T4: **~0.31 s**. No other corner loses time.

Which part belongs to each mistake? You'll find out on Friday by fixing one first and seeing what remains.

</div>

## The interaction with risk

Some combinations are dangerous. If a driver overdrives the entry **and** uses too much throttle, the car arrives sliding at the front and then slides at the rear: understeer on entry, oversteer on exit. It's a recipe for a spin. The engineer should fix what carries **the most risk** first, even if it isn't what costs the most time.

## Summary of the mistakes you know

| Phase | Mistake | Opposite |
|---|---|---|
| Braking | Overbrakes | Overdrives the entry (brakes late or too lightly) |
| Corner | Doesn't commit (slow) | Overdrives the entry (fast) |
| Exit | Late on the throttle | Too much throttle (wheelspin) |

With these six pieces you can describe almost any driving mistake in a corner. And they almost always appear **combined**.
`,
      video: {
        watch: ["How each mistake looks in the telemetry.", "How a mistake on entry causes another on exit.", "What you would fix first."],
      },
      practice: {
        kind: "case",
        caseId: "caso-9",
        steps: [
          "Open **Case 9** and press **Start the case**.",
          "With the **Delta**, confirm that all the time is in T4. Measure how much the delta rises between the braking point and the apex (2150-2345 m) and between the apex and T5 (2345-2600 m).",
          "Compare A's and B's **Brake**: point, peak.",
          "Compare A's and B's **Throttle** after the apex (2330-2500 m).",
          "Write the diagnosis with both mistakes and estimate the steps for each instruction. **Don't send them yet**.",
        ],
      },
      checks: [
        { q: "At what meter does B start braking in T4?", kind: "number", answer: 2155, tol: 8, unit: "m", why: "Around 2155 m: 39 m earlier than A." },
        { q: "With what peak brake?", kind: "number", answer: 57, tol: 4, unit: "%", why: "57 %, vs A's 86 %." },
        { q: "How much does it lose in total in T4?", kind: "number", answer: 0.31, tol: 0.05, unit: "s", why: "About 0.31 s, adding entry and exit." },
        { q: "Which two instructions does T4 need?", kind: "choice", options: ["Brake later and get on the throttle earlier", "Enter slower and get on the throttle later", "Carry more speed and brake earlier", "Only brake later"], answer: 0, why: "Overbrakes and is late on the throttle." },
      ],
      quiz: [
        { q: "If the delta rises between the apex and 150 m after it, the mistake is on...", options: ["Entry", "Exit", "The straight", "Nothing"], answer: 1, why: "The section after the apex is the exit." },
        { q: "After fixing a mistake in a corner, you should...", options: ["Move to another corner", "Analyze the whole corner again", "Restart", "Nothing"], answer: 1, why: "Another mistake may remain hidden." },
        { q: "Which is fixed first, the entry or the exit?", options: ["The exit", "The entry, because it changes the speed at which the car reaches the exit", "It doesn't matter", "Neither"], answer: 1, why: "The exit depends on the entry." },
        { q: "Overdriving the entry and using too much throttle at the same time is...", options: ["Fast", "Dangerous: understeer on entry and oversteer on exit", "Impossible", "Normal"], answer: 1, why: "A recipe for a spin." },
      ],
      cards: [
        { front: "Two mistakes in the same corner", back: "Δt ≈ Δt_entry + Δt_exit. Separate them by where the delta rises and with the brake and throttle." },
        { front: "The 6 mistakes of a corner", back: "Overbrakes / overdrives the entry · slow in the corner / too fast in the corner · late on the throttle / too much throttle." },
        { front: "Case 9", back: "T4: brakes 39 m earlier at 57 % (overbrakes) and is late on the throttle. ~0.31 s." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w08-s4",
      title: "Practice: Case 4",
      concept: `
Today you solve **Case 4**, the "too brave" driver. It is the most counterintuitive case in the course: you have to get the driver to set a **slower** lap than they set now. But a **valid** one.

## The goal

Right now: **1:34.422, invalid**. The goal: a **valid** lap within 0.02 s of the reference (1:34.666). In other words, the driver has to lose about 2.5 tenths... and have the lap count.

This happens in real life: a young, fast driver sets spectacular times in practice, but with deleted laps or laps right on the edge. In the race, that turns into penalties, destroyed tires or crashes. Their engineer has to **rein them in** without taking away their confidence.

## Your diagnosis (from the previous sessions)

| Corner | What B does | $v_B/v_A$ at entry and apex |
|---|---|---|
| T4 | Brakes with less pressure (72 % vs 86 %), carries +6 km/h, understeers (100), lifts on the exit | ~1.06 |
| T14 | Lifts earlier, brakes with less pressure, carries +4-6 km/h up to the apex | ~1.05-1.06 |

## The instruction

**“Enter slower”** at both corners. With an excess of ~6-7 %, about 2 steps at each.

## What to expect after the instruction

- The lap will be **slower** than 1:34.422. That's what you're after!
- The delta in the T4 and T14 braking zones will stop dropping.
- Understeer on the T4 exit will drop to normal values.
- The throttle on the T4 exit will come up like the reference's.
- The lap will be **valid**.

If you overdo it (3 steps or more), the driver will go **slower** than the reference through those corners and lose time: the opposite mistake.

## How you would tell a real driver

> *“Very fast lap, you clearly have the pace. But it got deleted: in 4 and 14 you're entering too fast, the car runs wide and you go off on the exit. Enter a bit slower in both: brake with more pressure, just as late. You'll see the exit is much better and the lap counts.”*

Notice the structure: **the good first**, the problem with its **consequence**, the concrete action and the **benefit**.
`,
      video: {
        watch: ["Why entering a bit slower lets you exit faster.", "Examples where a driver loses time by entering too fast.", "How it combines with a late apex."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Open **Case 4**. Send “Enter slower” at **T4** and **T14** with the intensity you calculated.",
          "Check: time, **validity**, understeer in T4 and throttle on the exit.",
          "Adjust until the case comes out **solved** (valid and within ≤ 0.02 s).",
          "Write your report and the message you would give the driver.",
        ],
      },
      checks: [
        { q: "Once solved, how many steps of “Enter slower” did you need at T4?", kind: "number", answer: 2, tol: 0, unit: "steps", why: "Two (~7 %): the driver was carrying 7 % too much." },
        { q: "And at T14?", kind: "number", answer: 2, tol: 0, unit: "steps", why: "Also two." },
        { q: "After solving it, is the lap faster or slower than the starting one (1:34.422)?", kind: "choice", options: ["Faster", "Slower, but valid"], answer: 1, why: "About 1:34.67: slower than the invalid one, but the only one that counts." },
      ],
      quiz: [
        { q: "Why is the goal of Case 4 a slower lap?", options: ["By mistake", "Because the fast one is invalid: only a valid lap counts", "To save fuel", "It isn't"], answer: 1, why: "A deleted lap is worth nothing." },
        { q: "When telling a fast driver to go slower, it's best to...", options: ["Criticize them", "Start with the good and explain the consequence and the benefit", "Tell them nothing", "Shout"], answer: 1, why: "Without taking away their confidence." },
        { q: "“Slow in, fast out” means...", options: ["Always go slow", "Enter a bit slower to exit faster", "Brake earlier", "Get on the throttle late"], answer: 1, why: "The exit matters more than the entry." },
      ],
      cards: [
        { front: "Case 4", back: "Overdrives the entry at T4 and T14 (+6-7 %). “Enter slower”, 2 steps at each. Slower lap, but valid." },
        { front: "Slow in, fast out", back: "Entering a bit slower lets you exit faster: the exit is paid for on the straight." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w08-s5",
      title: "Practice: Case 9",
      concept: `
Last session of the driving block. You solve **Case 9**, two mistakes in T4, and close with a review of everything you've learned about coaching a driver. From next week on, you start looking at **the car**.

## The plan for Case 9

1. **Braking first** (the entry mistake): brakes 39 m early with a 57 % peak. With your formulas from week 4, estimate the steps of “Brake later”.
2. **Send only that instruction** and see what remains in T4. Look at the delta **after the apex**.
3. **Then the exit**: with the entry fixed, measure the throttle delay and estimate the steps of “Get on the throttle earlier”.
4. Check and adjust.

Doing it in two steps teaches you how much each mistake costs on its own: write it down, it's the best way to learn to "read" the size of a mistake in the delta.

## Review of the driving block (weeks 4-8)

**The method**: delta → phase → channels → instruction → check.

**The instructions and their steps:**

| Instruction | Approximate step | How to estimate it |
|---|---|---|
| Brake later / earlier | ~10 % of deceleration | $1 - d_A/d_B$ |
| Carry more speed / Enter slower | ~3.5 % of speed | $v_B/v_A$ in the corner |
| Throttle earlier / later | ~20 m | Delay of full throttle (tends to fall short) |

**The most important lessons:**

1. **Fix the cause, not the symptom** (Case 8: the extra braking was a cornering-speed problem).
2. **The size of the mistake doesn't tell you what it costs**: measure it in the delta (Case 5).
3. **An invalid lap doesn't count** (Case 4).
4. **A few problems hold almost all the time** (Pareto, Case 2).
5. **After fixing a mistake, analyze the whole corner again** (Case 9).
6. **Always check**: an instruction you haven't checked is an opinion.

## What's next

Until now, the car was always the same and the problem was the driver. From week 9 the focus changes: **tires**, **balance**, **mechanical setup**, **engine**, **aerodynamics** and **strategy**. You go from a race engineer coaching a driver to an engineer who understands and adjusts **the car**.
`,
      video: {
        watch: ["How the data engineer works with the driver.", "How they combine data and onboard video.", "What they ask the driver after each run."],
      },
      practice: {
        kind: "case",
        caseId: "caso-9",
        steps: [
          "Open **Case 9**. Send only the instruction for the T4 **braking**.",
          "See how much time remains in T4 and where the delta rises. Write it down.",
          "Send the **exit** instruction. Check and adjust until the case comes out **solved**.",
          "Write your report with what each mistake cost on its own.",
          "Take the **week test**.",
        ],
      },
      checks: [
        { q: "How many steps of “Brake later” did you need?", kind: "number", answer: 3, tol: 0, unit: "steps", why: "Three: the driver was holding back 30 % of the deceleration." },
        { q: "How many steps of “Get on the throttle earlier”?", kind: "number", answer: 3, tol: 0, unit: "steps", why: "Three (~60 m)." },
        { q: "After fixing only the braking, was there still time left in T4?", kind: "choice", options: ["No, it was already solved", "Yes, the exit mistake, after the apex"], answer: 1, why: "The exit mistake was masked by the braking one." },
      ],
      quiz: [
        { q: "The lesson of Case 8 was...", options: ["Brake later", "Fix the cause, not the symptom", "Go slower", "Get on the throttle earlier"], answer: 1, why: "The extra braking was a cornering-speed problem." },
        { q: "The lesson of Case 5 was...", options: ["The size of the mistake doesn't tell you what it costs", "Brake earlier", "Invalid laps", "Pareto"], answer: 0, why: "Same mistake, 1.37 s in T3 and 0.04 s in T4." },
        { q: "The engineer's working method is...", options: ["Instruction → delta", "Delta → phase → channels → instruction → check", "Ask the driver", "Change the setup"], answer: 1, why: "Always the same order." },
      ],
      cards: [
        { front: "Case 9", back: "T4: brake later (3) and get on the throttle earlier (3). Fixing one reveals the other." },
        { front: "6 lessons from the driving block", back: "Cause not symptom · size ≠ cost · invalid doesn't count · Pareto · reanalyze the corner · always check." },
      ],
    },
  ],
  test: [
    { q: "In F1, a car is off the track when...", options: ["It touches the white line", "All four wheels pass completely beyond the line", "It runs over a curb", "It overtakes"], answer: 1, why: "The four-wheel rule." },
    { q: "An invalid lap...", options: ["Works as a reference", "Doesn't count and shouldn't be used as a reference", "Is the best", "Earns points"], answer: 1, why: "It doesn't represent what is possible on the track." },
    { q: "The signature of overdriving the entry in the delta:", options: ["Rises throughout", "Drops on entry and rises on exit", "Flat", "Drops throughout"], answer: 1, why: "Gains on the way in, loses on the way out." },
    { q: "Entering 7 % faster requires...", options: ["7 % more radius", "14.5 % more radius", "The same radius", "Half"], answer: 1, why: "1.07² = 1.145." },
    { q: "B arrives faster and understeers a lot:", options: ["It's the car", "It's the driver (overdriving the entry)", "It's the track", "It's the tire"], answer: 1, why: "If it arrived at the same speed and understeered, it would be the car." },
    { q: "The instruction for overdriving the entry:", options: ["Brake later", "Enter slower", "Get on the throttle earlier", "Carry more speed"], answer: 1, why: "Even though the lap is faster." },
    { q: "Two mistakes in the same corner: the delta...", options: ["Separates them by itself", "Mixes them into one rise: separate them by phases", "Doesn't rise", "Drops"], answer: 1, why: "Brake for the entry, throttle for the exit." },
    { q: "What is fixed first in a corner with two mistakes?", options: ["The exit", "The entry", "It doesn't matter", "Neither"], answer: 1, why: "The exit depends on the entry." },
    { q: "In Case 4, the solved lap is...", options: ["Faster than the initial one", "Slower than the initial one, but valid", "The same", "Invalid"], answer: 1, why: "The initial one was invalid." },
    { q: "“Slow in, fast out” means...", options: ["Always go slow", "Enter a bit slower to exit faster", "Brake earlier", "Get on the throttle late"], answer: 1, why: "The exit matters more." },
  ],
};

export default content;
