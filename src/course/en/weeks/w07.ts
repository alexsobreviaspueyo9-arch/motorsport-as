import type { WeekContent } from "../../types";

/** Case 2 minisector map (B's loss in each one, 20 minisectors of 267 m) */
const MS = [0.003, 0, 0, 0, 0.001, 0.031, 0, 0.134, 0.665, 0.006, -0.002, -0.007, 0.132, 0.322, 0.004, 0.004, 0.001, 0, 0, 0.003];
const FIG_MINIS = `<figure><svg viewBox="0 0 640 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="11">
${MS.map((v, i) => {
  const x = 20 + i * 30, h = Math.max(2, Math.abs(v) / 0.7 * 100), up = v >= 0;
  const col = v > 0.05 ? "#e76624" : v < -0.005 ? "#ffc21a" : "#3a3e48";
  return `<rect x="${x}" y="${up ? 120 - h : 120}" width="26" height="${h}" rx="3" fill="${col}"/><text x="${x + 13}" y="138" fill="#6d7079" text-anchor="middle">${i + 1}</text>` +
    (Math.abs(v) > 0.05 ? `<text x="${x + 13}" y="${116 - h}" fill="#e8e9ec" text-anchor="middle">+${v.toFixed(2)}</text>` : "");
}).join("")}
<line x1="18" y1="120" x2="622" y2="120" stroke="#6d7079"/>
<text x="20" y="160" fill="#9a9ca5">minisector (267 m each) · height = time B loses to A in that minisector</text>
</svg><figcaption>Case 2 in minisectors: almost everything is gray (equal). The loss sits in four minisectors: 8-9 (T4) and 13-14 (T6-7).</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w07-s1",
      title: "Minisectors",
      concept: `
Until now you have analyzed corner by corner. This week you take a step back and look at the **whole lap** the way a performance engineer would: with numbers you can compare, add up and prioritize. The first tool is **minisectors**.

## Sectors and minisectors

Tracks are officially split into **3 sectors**, with a timing line at each boundary. That is the information you see on TV (the purple, green and yellow colors). But 3 sectors are far too coarse for an engineer: each sector contains several corners.

That is why engineers use **minisectors**: much smaller pieces, usually between 15 and 50 per lap. There are two ways to build them:

1. **By fixed distance**: the lap in $N$ equal pieces. Simple and objective.
2. **By corners**: one minisector per zone (braking, corner, straight). More useful for giving instructions, but it has to be defined by hand.

The time of a minisector between $d_1$ and $d_2$:

$$t_{\\text{ms}} = t(d_2) - t(d_1)$$

And the difference between two laps in that minisector:

$$\\Delta t_{\\text{ms}} = \\big(t_B(d_2) - t_B(d_1)\\big) - \\big(t_A(d_2) - t_A(d_1)\\big) = \\Delta t(d_2) - \\Delta t(d_1)$$

That is exactly **how much the delta rises** over that piece! Minisectors are the delta "cut into slices".

## Case 2 in minisectors

Splitting RISE into 20 minisectors of 267 m:

${FIG_MINIS}

| Minisector | Meters | Zone | B loses |
|---|---|---|---|
| 8 | 1869-2136 | End of the straight into T4 | +0.13 s |
| 9 | 2136-2403 | T4 braking and corner | +0.67 s |
| 13 | 3204-3471 | T6-7 braking and corner | +0.13 s |
| 14 | 3471-3738 | T6-7 exit | +0.32 s |
| The rest (16) | | | ±0.03 s |

In a single table you see that **98 % of the time** is in 4 of 20 minisectors.

## Why minisectors are so useful

- **They are numbers**: you can sort them, add them, put them in a color-coded table. The delta is a curve; minisectors are a list.
- **They compare across many laps**: with 30 laps from a session, you can see in which minisectors the driver is **consistent** and in which they are not.
- **They are the basis of the theoretical lap** (tomorrow).
- **They separate zones**: in Case 2, minisector 8 is a straight (B lifts in a fast corner that A takes flat out) and 9 is the slow corner. They are two different things in the same "T4 zone".

## Size matters

- Minisectors that are **too big**: they mix a braking zone with the corner and the exit, and you can't tell which phase is failing.
- Minisectors that are **too small**: each one lasts 1-2 tenths, and noise (small, meaningless differences) looks important.

A rule of thumb: **each minisector should last 2-6 seconds** and contain a single important phase.

<div class="example">

**The TV colors.** In F1, each sector is painted **purple** (the best of all drivers), **green** (the driver's personal best) or **yellow** (slower than their best). Teams do the same with minisectors, but much finer, and with a color scale based on how much is lost or gained.

</div>
`,
      video: {
        watch: ["How many sectors and minisectors an F1 track has.", "What purple, green and yellow mean.", "How teams use minisectors to see where their rivals are fast."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Open **Case 2** (the one you diagnosed on Friday).",
          "With the **Delta**, work out the loss in minisectors 8, 9, 13 and 14 of the table yourself: delta value at the end minus at the start.",
          "Look at what happens in minisector 8 (1869-2136 m): what does B do in **Speed** and **Brake** that A doesn't?",
          "Look at the case's **Time lost per corner** table. Do your minisectors match the lab's corners?",
        ],
      },
      checks: [
        { q: "How much does B lose in minisector 9 (2136-2403 m)?", kind: "number", answer: 0.67, tol: 0.05, unit: "s", why: "About 0.67 s: the T4 braking zone and corner." },
        { q: "And in 14 (3471-3738 m)?", kind: "number", answer: 0.32, tol: 0.05, unit: "s", why: "About 0.32 s: the T6-7 exit, where B waits without getting on the throttle." },
        { q: "In minisector 8 (end of the straight), what does B do?", kind: "choice", options: ["Brakes (around 2031 m) in a fast corner that A takes flat out", "Gets on the throttle earlier", "Goes faster", "Nothing"], answer: 0, why: "B lifts and brakes (a 68-93 % peak) from 310 to 279 km/h. It is the same cornering-speed mistake as in T4: the lab's T4 section includes that fast corner." },
        { q: "If a minisector lasts 0.15 s, is that a good size?", kind: "choice", options: ["Yes", "No: too small, noise looks important"], answer: 1, why: "The rule of thumb is 2-6 s per minisector." },
      ],
      quiz: [
        { q: "The difference between two laps in a minisector is...", options: ["The height of the delta", "How much the delta rises over that piece", "The average speed", "The lap time"], answer: 1, why: "Δt(d₂) − Δt(d₁)." },
        { q: "Why aren't the 3 official sectors enough?", options: ["Because they are too coarse", "Because they are wrong", "Because they don't exist", "They are enough"], answer: 0, why: "Each sector contains several corners." },
        { q: "On TV, a purple sector means...", options: ["The worst", "The best of all drivers", "The personal best", "No time"], answer: 1, why: "Purple = overall best." },
        { q: "Recommended duration of a minisector:", options: ["0.1 s", "2-6 s", "30 s", "One lap"], answer: 1, why: "One important phase per minisector." },
      ],
      cards: [
        { front: "Minisector", back: "A piece of the lap (15-50 per lap). Δt_ms = how much the delta rises over that piece." },
        { front: "Minisector size", back: "2-6 s, with a single important phase inside." },
        { front: "Case 2 in minisectors", back: "Ms 8 (+0.13, lifts in a fast corner), 9 (+0.67, T4), 13 (+0.13), 14 (+0.32, T6-7 exit)." },
        { front: "F1 colors", back: "Purple: overall best. Green: personal best. Yellow: slower than their best." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w07-s2",
      title: "The optimal theoretical lap",
      concept: `
If the driver put their best minisector from every zone into a single lap, what would they do? That is the **optimal theoretical lap** (or *ideal lap*, *potential lap*). It is one of the most important numbers of a session: it tells you how much time is "inside" the driver and the car.

## The definition

With $V$ laps and $N$ minisectors:

$$t_{\\text{theoretical}} = \\sum_{i=1}^{N} \\min_{v=1..V} t_{v,i}$$

In other words: for each minisector, the best time from all laps, and you add them up.

It always holds that:

$$t_{\\text{theoretical}} \\le t_{\\text{best lap}}$$

The difference between the two is the **time the driver has but hasn't put together**. If it is large, the driver is fast in different places on each lap: consistency is missing. If it is small, the driver is already close to their maximum with that car.

## An example with our data (and its trap)

Combine the reference lap (A) with the **Case 4** lap (the "too brave" driver, who overshoots the entry at T4 and T14). In 20 minisectors:

| Minisector | Zone | A | Case 4 − A |
|---|---|---|---|
| 9 | T4 braking | 6.602 s | **−0.172 s** |
| 10 | T4 exit | 5.088 s | +0.090 s |
| 19 | T14 braking | 7.304 s | **−0.188 s** |
| (rest) | | | ≈ 0 |

Case 4 is faster in minisectors 9 and 19, because it brakes later. The theoretical lap, combining the best of each:

$$t_{\\text{theoretical}} = 94.655 - 0.172 - 0.188 \\approx 94.30\\ \\text{s}$$

Almost 4 tenths faster than the reference! But there are **two traps**:

1. **The Case 4 lap is not valid**: it goes off track. A minisector from an invalid lap **does not count**.
2. **Minisectors are not independent**: in 9, Case 4 gains 0.17 s by overshooting the entry, but in 10 it loses 0.09 s because the exit is worse. The theoretical lap takes 9 from Case 4 and 10 from A... but **you can't have both**: if you overshoot the entry, your exit is worse.

> The theoretical lap is an **optimistic estimate**. It is useful to know how much is there, but always check which laps each minisector comes from.

## Rules for a good theoretical lap

- Only **valid** laps in **similar conditions** (same fuel, similar tires).
- Minisector boundaries **on the straights**, not in the middle of a corner: that way the entry speed into the next minisector is similar on every lap.
- Check **continuity**: if the best exit minisector comes from a lap with a slow entry, it may not be combinable with the best entry.

## What the team uses it for

- **Driver target**: "your theoretical is 1:34.30, your best 1:34.67: there are almost 4 tenths in T4 and T14".
- **Comparing setups**: the best lap depends on whether the driver nailed everything; the theoretical is more stable for comparing two cars.
- **Qualifying strategy**: if a rival's theoretical is much better than their best lap, they may improve on the next attempt.

<div class="example">

**The theoretical lap in the lab.** In the Student driver cases, each attempt is a lap. If in attempt 2 you fix T3 but ruin T14, and in attempt 3 the opposite, the theoretical lap of your attempts tells you the case is solved "in pieces": you only need to put it together with the right instructions at both corners at once.

</div>
`,
      video: {
        watch: ["How the best sector or minisector from each lap is added up.", "How much difference there usually is between the best lap and the theoretical lap.", "Why the theoretical lap is optimistic and how to use it to prioritize."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Open **Case 4** and press **Start the case**. Don't give any instructions: you are only going to measure.",
          "Check in the attempts table whether the lap is **valid** and its time.",
          "With the **Delta**, measure B's difference to A in the T4 braking zone (2136-2403 m), at the exit (2403-2670 m) and in the T14 braking zone (4806-5072 m).",
          "Work out the theoretical lap by combining the best of A and B in those three pieces. Would it be real?",
        ],
      },
      checks: [
        { q: "What is B's lap time in Case 4?", kind: "number", answer: 94.42, tol: 0.05, unit: "s", why: "1:34.422: faster than the reference (1:34.666)... but invalid." },
        { q: "Is B's lap valid?", kind: "choice", options: ["Yes", "No"], answer: 1, why: "No: it overshoots the entry and goes off track." },
        { q: "How much does B gain on A in the T14 braking zone (4806-5072 m)?", kind: "number", answer: 0.19, tol: 0.04, unit: "s", why: "About 0.19 s, by braking later." },
        { q: "Is a theoretical lap real if it takes the T4 braking from Case 4 and the T4 exit from A?", kind: "choice", options: ["Yes", "No: if you overshoot the entry, your exit is worse; minisectors are not independent (and the lap is invalid)"], answer: 1, why: "Both traps at once." },
      ],
      quiz: [
        { q: "The theoretical lap is...", options: ["The best lap", "The sum of the best time in each minisector", "The average", "The worst"], answer: 1, why: "Σ min per minisector." },
        { q: "It always holds that the theoretical lap is...", options: ["Greater than the best lap", "Less than or equal to the best lap", "Equal", "Impossible to know"], answer: 1, why: "It takes the best of each piece." },
        { q: "Can a minisector from an invalid lap go into the theoretical lap?", options: ["Yes", "No"], answer: 1, why: "It doesn't count." },
        { q: "Where should minisector boundaries go?", options: ["In the middle of corners", "On the straights", "Only at the finish line", "It doesn't matter"], answer: 1, why: "So the entry into the next one is similar." },
      ],
      cards: [
        { front: "Theoretical lap", back: "t = Σ min(t per minisector). Always ≤ the best lap. The difference = time not put together." },
        { front: "Two traps of the theoretical lap", back: "1. Only valid, comparable laps. 2. Minisectors are not independent (overshooting the entry improves one and worsens the next)." },
        { front: "Case 4 vs A in minisectors", back: "Gains 0.17 s in the T4 braking zone and 0.19 s in T14, loses 0.09 s at the T4 exit. Invalid lap." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w07-s3",
      title: "Prioritizing and giving clear instructions",
      concept: `
Finding the problems is half the job. The other half is **deciding what to fix first** and **telling the driver** in a way they understand and can execute at 300 km/h. Today you learn both, which are also the basis of a **project manager**'s work (week 18).

## Prioritizing: time, risk and effort

With the minisector table in front of you, each problem has three attributes:

1. **Time**: how much it costs (from the delta).
2. **Risk**: what can go wrong when fixing it (going off in a fast corner, wearing the tires...).
3. **Effort**: how hard it is for the driver (a braking point is easy to change; confidence in a fast corner is not).

A simple way to rank them is a **score**:

$$\\text{priority} = \\frac{\\text{time}}{\\text{risk} \\times \\text{effort}}$$

with risk and effort on a scale from 1 to 3. It isn't an exact science, but it forces you to think about all three.

<div class="example">

**Prioritizing Case 2.**

| Problem | Time | Risk | Effort | Priority |
|---|---|---|---|---|
| T4: too slow through it (including the fast corner at 2031 m) | 0.85 s | 2 (fast corner) | 2 | 0.21 |
| T6-7: late on the throttle | 0.45 s | 1 | 1 | 0.45 |

Although T4 costs more, T6-7 is easier and safer: it is a good candidate for the first run. If track time allows, both are done at once.

</div>

## The Pareto rule

In almost every analysis, **a few problems explain almost all the time**. In Case 2, 4 of 20 minisectors hold 98 % of the loss. It is the **80/20 rule** (Pareto): 20 % of the causes produce 80 % of the effects. A good engineer doesn't get lost in the 16 minisectors at ±0.01 s.

## Clear instructions: how an engineer talks

A driver at 300 km/h, with a heart rate of 170, can't process a paragraph. Good instructions are:

1. **Concrete**: one corner, one action. "*In 4, carry more speed*", not "*you need to improve in the middle part*".
2. **Measurable**: with a number if possible. "*Your teammate doesn't brake in 5*", "*you can brake 10 meters later in 3*".
3. **Few**: two or three per stop at most. The rest, at the next one.
4. **Positive**: "*brake later*" is better than "*don't brake so early*".
5. **With the reason** (if there is time, in the pit box): the driver trusts you more if they understand why.

## Structure of a message in the pit box

When the driver comes into the pits between runs, the engineer has a couple of minutes. Typical structure:

1. **The result**: "*1:35.9, 1.3 off the reference*".
2. **The good**: "*the braking is perfect*". (It matters: the driver needs confidence.)
3. **The 2 things to change**, in order: "*One: in 6-7 get on the throttle earlier, you're waiting about 60 meters. Two: in 4, the fast corner before the braking zone is flat out*".
4. **The target**: "*with that you should go under 1:35*".

> In the lab, each run on track is a "pit stop": decide which instructions to send together and which to leave for the next one.

## What not to do

- Give 8 instructions at once: the driver won't do any of them well.
- Correct something that doesn't cost time (noise).
- Change the car and the driving at the same time: if it gets better or worse, you won't know why.
- Criticize without giving an action.
`,
      video: {
        watch: ["How short they are.", "Whether they include a concrete number (corner, meters, tenths).", "How the tone changes when the driver is frustrated."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Open **Case 2**. With your minisectors and the case table, build the priority table (time, risk, effort) in your notes.",
          "Write the message you would give in the pit box using the lesson's structure (result, the good, two things, target).",
          "Work out how many steps you would need at each corner: in T4, compare A's and B's speeds in the fast corner (2050 m) and at the apex (2340 m); in T6-7, measure the throttle delay.",
          "**Don't send instructions yet**: you'll solve the case on Thursday.",
        ],
      },
      checks: [
        { q: "In the fast corner at 2050 m, how fast does B go through? (A: 313 km/h flat out)", kind: "number", answer: 280, tol: 4, unit: "km/h", why: "About 279-280 km/h: 11 % slower." },
        { q: "At what meter does B's throttle pass 50 % on the T6-7 exit? (A: around 3450 m)", kind: "number", answer: 3480, tol: 8, unit: "m", why: "Around 3480 m: B waits at ~101 km/h about 30-40 m longer than A." },
        { q: "According to the Pareto rule, in Case 2...", kind: "choice", options: ["All 20 minisectors must be corrected", "4 of 20 minisectors hold almost all the time", "Nothing needs correcting"], answer: 1, why: "98 % is in 4 minisectors." },
        { q: "Which of these instructions is better?", kind: "choice", options: ["“You need to improve in the middle part”", "“In 6-7 get on the throttle earlier, you're waiting about 60 meters”", "“Don't go so slow”", "“Everything's wrong”"], answer: 1, why: "Concrete, measurable and positive." },
      ],
      quiz: [
        { q: "A problem's priority depends on...", options: ["Only the time", "Time, risk and effort", "The order of the corners", "The driver"], answer: 1, why: "Priority ≈ time / (risk × effort)." },
        { q: "How many instructions are given in one stop?", options: ["All of them", "2-3 at most", "None", "10"], answer: 1, why: "The driver can't process more." },
        { q: "Why say the good things first?", options: ["To be polite", "Because the driver needs confidence", "You don't say them", "Because of the rules"], answer: 1, why: "A confident driver performs better." },
        { q: "Why not change the car and the driving at the same time?", options: ["It's illegal", "Because you won't know what caused the improvement or the loss", "Because it's expensive", "You should"], answer: 1, why: "One change at a time." },
      ],
      cards: [
        { front: "Priority of a problem", back: "≈ time / (risk × effort)." },
        { front: "Pareto rule in telemetry", back: "A few problems (≈20 %) explain almost all the time (≈80 %)." },
        { front: "5 rules of a clear instruction", back: "Concrete, measurable, few, positive, with the reason." },
        { front: "Structure of the pit-box message", back: "Result → the good → 2 things to change → target." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w07-s4",
      title: "Practice: Case 2",
      concept: `
Today you solve **Case 2** completely, with the whole method of the week: minisectors, priorities and instructions.

## Your diagnosis (review)

| Zone | Phase | What B does | Loss |
|---|---|---|---|
| T4 (from 1344 to 2425 m) | Cornering | Lifts and brakes in the fast corner at 2031 m (280 vs 313 km/h) and goes through T4 at 77 km/h (A: 84.5) | ~0.85 s |
| T6-7 (from 2790 to 3480 m) | Exit | Waits at ~101 km/h after the apex; the throttle comes up about 30-40 m late | ~0.45 s |

## Estimating the steps

**T4 (cornering)**: the speed ratio is $280/313 = 0.89$ in the fast corner and $77/84.5 = 0.91$ at the apex. Deficit ~10 %. With 3.5 % steps:

$$\\text{steps} \\approx 0.10/0.035 \\approx 3$$

**T6-7 (exit)**: full throttle arrives about 30-40 m late. With 20 m steps, between 2 and 3. Remember what you learned in Case 5: the delay measured at 50 % throttle tends to **fall short**.

## An engineer's decision

You have two options:

1. **Both instructions in the same run**: they are different, independent zones, so it is reasonable.
2. **T6-7 first** (easy and safe) and then T4: more runs, but more control.

On a real race weekend, with little track time, option 1 is the usual one if you trust your diagnosis. Choose and justify it in your report.

## What to check after each run

- The **time lost per corner** table: has each zone dropped to ~0?
- The **minisectors**: has a loss appeared anywhere new?
- The **validity** of the lap.
- In T4: does the braking at 2031 m disappear?
`,
      video: {
        watch: ["How long a pit stop lasts and what is discussed.", "How the race engineer and the performance engineer split the work.", "How the plan for the next run is decided."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Open **Case 2**. Choose the strategy (all together or in parts) and send the instructions.",
          "After each run, review the time-lost table, the delta and the validity.",
          "Adjust until the case comes out **solved**.",
          "Write your report with the pit-box message, the instructions, the number of runs and why you chose that strategy.",
        ],
      },
      checks: [
        { q: "How many steps of “Carry more speed through the corner” did you need at T4?", kind: "number", answer: 3, tol: 0, unit: "steps", why: "Three (~10.5 %)." },
        { q: "How many steps of “Get on the throttle earlier” did you need at T6-7?", kind: "number", answer: 3, tol: 0, unit: "steps", why: "Three (~60 m). The delay measured at 50 % throttle fell short, as in Case 5." },
        { q: "After fixing T4, does B brake in the fast corner at 2031 m?", kind: "choice", options: ["Yes", "No"], answer: 1, why: "Once the speed target is corrected, the braking disappears." },
      ],
      quiz: [
        { q: "When are two instructions sent in the same run?", options: ["Never", "When they are independent zones and you trust the diagnosis", "Always", "Only in the race"], answer: 1, why: "It saves track time." },
        { q: "If after an instruction a loss appears in a new minisector...", options: ["You ignore it", "You check what changed: the instruction may have affected another zone", "You give more instructions", "You restart"], answer: 1, why: "Always check everything." },
      ],
      cards: [
        { front: "Case 2", back: "T4: cornering 10 % slow (also in the fast corner at 2031 m) → 3 steps. T6-7: late on the throttle → 3 steps." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w07-s5",
      title: "Practice: Case 7",
      concept: `
**Case 7** is the longest so far: the driver loses **2.6 seconds**, all in the same zone, the linked corners (T8 to T13). And there are **two mistakes mixed in the same place**. It is a good test of everything from this week.

## The slow zone of RISE

The T8-13 section runs from 3480 to 4840 m: almost 1.4 km of linked corners at 140-220 km/h, with light brake touches. The reference's minimum speeds:

| Subzone | Apex | Minimum speed |
|---|---|---|
| T8-9 | ~3822 m | 147 km/h |
| T10-11 | ~4301 m | 172 km/h |
| T12-13 | ~4522 m | 174 km/h |

In the minisectors, Case 7 loses in all of the ones in this zone: about 0.7-0.8 s in each subzone.

## Two mistakes in the same zone

When two mistakes are mixed, the delta doesn't separate them for you: it rises across the whole zone. You have to look at the **phases**:

- **Apexes**: is the driver slower through them? Compare minimum speeds.
- **Exits**: does the throttle come up later than the reference **after** the apex?

If you see both, there are two mistakes: cornering and exit.

## Which to fix first

There is a subtlety here: the two mistakes **interact**. If the driver goes slower through the apex, the point where they "should" get on the throttle also changes. A sensible strategy:

1. Fix the **cornering** first (it changes the whole shape of the speed trace).
2. Look at how the exit looks with the new speed.
3. Fix the **exit**.

Or, if you trust your measurements, both at once. What matters is that you **check** after each run how much time remains and in which phase.

## Week review

- **Minisectors**: the delta cut into slices. $\\Delta t_{ms} = \\Delta t(d_2) - \\Delta t(d_1)$.
- **Theoretical lap**: $\\sum \\min t_{v,i}$. Optimistic: watch out for invalid laps and minisectors that are not independent.
- **Priority** ≈ time / (risk × effort). Pareto: a few problems, almost all the time.
- **Instructions**: concrete, measurable, few, positive, with the reason.
`,
      video: {
        watch: ["How the driver barely brakes through the whole sequence.", "How the speed of each corner depends on the previous one.", "How much time a small mistake at the start can cost."],
      },
      practice: {
        kind: "case",
        caseId: "caso-7",
        steps: [
          "Open **Case 7** and press **Start the case**.",
          "With the **Delta** and the minisectors, confirm that all the time is in the T8-13 zone.",
          "In each subzone (T8-9, T10-11, T12-13), compare A's and B's minimum speed and throttle point.",
          "Decide the two instructions for the **T8-13** zone and their intensity. Send them to the driver, check and adjust until it is solved.",
          "Write your report and take the **week test**.",
        ],
      },
      checks: [
        { q: "How much does the Case 7 driver lose in total?", kind: "number", answer: 2.63, tol: 0.1, unit: "s", why: "1:37.292 vs 1:34.666: 2.63 s." },
        { q: "What minimum speed does B carry in T8-9? (A: 147 km/h)", kind: "number", answer: 129, tol: 3, unit: "km/h", why: "About 129 km/h: 12 % slower." },
        { q: "Which two instructions does the T8-13 zone need?", kind: "choice", options: ["Brake later and get on the throttle earlier", "Carry more speed through the corner and get on the throttle earlier", "Enter slower and get on the throttle later", "Only get on the throttle earlier"], answer: 1, why: "Slow through the apexes and late on the throttle at the exit." },
        { q: "Once solved, how many steps of each instruction did you need?", kind: "number", answer: 3, tol: 0, unit: "steps", why: "Three of each: cornering (−10.5 %) and exit (60 m)." },
      ],
      quiz: [
        { q: "If there are two mistakes in the same zone, the delta...", options: ["Separates them", "Rises across the whole zone: you have to separate them by phases", "Doesn't rise", "Drops"], answer: 1, why: "Look at apexes and exits separately." },
        { q: "Why fix the cornering first when there is also an exit mistake?", options: ["Out of habit", "Because it changes the whole shape of the speed trace, and the exit with it", "Because it's easier", "It doesn't matter"], answer: 1, why: "The two mistakes interact." },
        { q: "The theoretical lap is...", options: ["Pessimistic", "Optimistic", "Exact", "Useless"], answer: 1, why: "It combines the best of each piece, even if they can't always be combined." },
      ],
      cards: [
        { front: "Case 7", back: "T8-13 zone: ~10-12 % slow through the corners and late on the throttle. Carry more speed (3) and get on the throttle earlier (3). Loses 2.63 s." },
        { front: "Apexes of the RISE T8-13 zone", back: "T8-9 147 km/h · T10-11 172 km/h · T12-13 174 km/h." },
      ],
    },
  ],
  test: [
    { q: "The loss in a minisector is...", options: ["The height of the delta", "How much the delta rises over that piece", "The average speed", "The lap time"], answer: 1, why: "Δt(d₂) − Δt(d₁)." },
    { q: "Recommended duration of a minisector:", options: ["0.1 s", "2-6 s", "30 s", "1 lap"], answer: 1, why: "One phase per minisector." },
    { q: "The theoretical lap is always...", options: ["Greater than the best lap", "Less than or equal to the best lap", "Equal", "The average"], answer: 1, why: "It combines the best." },
    { q: "Can a minisector from an invalid lap go into the theoretical lap?", options: ["Yes", "No"], answer: 1, why: "It doesn't count." },
    { q: "Why is the theoretical lap optimistic?", options: ["Because minisectors are not independent", "Because it's miscalculated", "Because it uses the average", "It isn't"], answer: 0, why: "Overshooting the entry improves one piece and worsens the next." },
    { q: "Priority of a problem ≈", options: ["time / (risk × effort)", "time × risk", "effort", "1"], answer: 0, why: "Three attributes." },
    { q: "The Pareto rule says that...", options: ["Everything weighs the same", "A few problems explain almost all the time", "Everything must be fixed", "Nothing"], answer: 1, why: "80/20." },
    { q: "How many instructions are given in one stop?", options: ["All of them", "2-3", "10", "None"], answer: 1, why: "The driver can't process more." },
    { q: "A good instruction is...", options: ["Long and detailed", "Concrete, measurable and positive", "A criticism", "Vague"], answer: 1, why: "Like “brake 10 m later in 3”." },
    { q: "In Case 7, the time is in...", options: ["The whole lap", "The linked-corner zone T8-13", "T3", "The straight"], answer: 1, why: "2.6 s in the same zone." },
  ],
};

export default content;
