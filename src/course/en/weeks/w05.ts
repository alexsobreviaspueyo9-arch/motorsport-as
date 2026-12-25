import type { WeekContent } from "../../types";

const FIG_LINEA = `<figure><svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<path d="M60,290 L60,120 A100,100 0 0 1 160,20 L620,20" fill="none" stroke="#3a3e48" stroke-width="2"/>
<path d="M170,290 L170,130 A0,0 0 0 1 170,130 L620,130" fill="none" stroke="#3a3e48" stroke-width="2"/>
<path d="M115,290 L115,125 A55,55 0 0 1 170,75 L620,75" fill="none" stroke="#6d7079" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="M68,290 L68,250 C68,160 120,128 170,128 C260,128 300,30 620,28" fill="none" stroke="#ffc21a" stroke-width="2.5"/>
<circle cx="170" cy="129" r="5" fill="#e76624"/><text x="180" y="150" fill="#e76624">apex (clipping point)</text>
<text x="340" y="66" fill="#6d7079">down the middle: small radius</text>
<text x="330" y="22" fill="#ffc21a" dy="-6">racing line: outside-inside-outside, large radius</text>
<text x="20" y="290" fill="#9a9ca5" font-size="11">entry</text><text x="575" y="50" fill="#9a9ca5" font-size="11">exit</text>
</svg><figcaption>The racing line uses the full width of the track to make the radius as large as possible. More radius, more speed: v = √(μ·g·r).</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w05-s1",
      title: "Apex and minimum speed",
      concept: `
Last week you fixed braking zones. This week you go up a level: **cornering**. Here the mistakes are subtler, because the driver can brake at the right spot and still lose time... by going through the corner too slowly.

## Minimum speed: each corner's number

Every corner has one number that sums it up: the **minimum speed**, the speed the car carries at the apex. It is the result of everything you saw in week 3:

$$v_{\\min} = \\sqrt{\\frac{\\mu\\, g\\, r}{1 - \\mu k r / m}}$$

If the driver goes slower than that, they are **leaving grip unused**. If they try to go faster, the car slides and runs wide.

The reference's minimum speeds at RISE:

| Corner | Minimum speed | Where |
|---|---|---|
| T2 | 134 km/h | 867 m |
| T3 | 61 km/h | 1319 m |
| T4 | 84 km/h | 2344 m |
| T6-7 | 102 km/h | 3428 m |
| T8-9 | 147 km/h | 3822 m |
| T10-11 | 172 km/h | 4301 m |
| T12-13 | 174 km/h | 4522 m |
| T14 | 78 km/h | 4995 m |

**T5** is special: it has no slow apex. It is a long, fast corner (220 to 260 km/h) taken without braking and almost flat out.

## Why minimum speed matters so much

Going slower at the apex has a **double effect**:

1. **In the corner**: you cover the apex more slowly. And remember: the loss scales with $1/v^2$, so in slow sections it weighs a great deal.
2. **On the exit and the following straight**: you start accelerating from a lower speed, so you are slower **during the whole acceleration phase**, until the car reaches a speed where power dominates and the two laps even out.

Remember the formula from week 2:

$$\\Delta t \\approx \\frac{L\\, \\overline{\\Delta v}}{\\bar v^2}$$

<div class="example">

**What a slow apex costs.** Imagine that at T6-7 the driver goes through at 92 km/h instead of 102 km/h. Over the ~100 m around the apex they are on average about 10 km/h (2.8 m/s) slower, at about 100 km/h (27.8 m/s):

$$\\Delta t \\approx \\frac{100 \\times 2.8}{27.8^2} = 0.36\\ \\text{s}$$

And then the difference carries through the acceleration. More than a third of a second for 10 km/h at one apex!

</div>

## Slow apex: the three causes

When a driver is slower through the apex, you need to know **why**:

| Cause | What it looks like | Instruction |
|---|---|---|
| Over-brakes (arrives already slow) | Brakes earlier, low minimum | Brake later |
| Doesn't commit in the corner | Brakes at the right spot (or even lifts), low minimum, lower lateral acceleration | Carry more speed in the corner |
| The car won't let them (understeer) | Lots of steering, lower lateral acceleration, the car doesn't turn | Change the setup (weeks 11-12) |

This week you focus on the second one: the driver who **doesn't dare** take the car to the limit in the corner. It is typical in fast corners, where a mistake is expensive and the driver needs to trust the downforce.

## How to find the apex in the data

- **Minimum speed**: the valley in the speed trace.
- **Maximum steering**: usually very close by.
- **Brake-to-throttle transition**: the brake is already at zero and the throttle starts to rise.
- **Lateral acceleration**: high and steady around the apex.
`,
      video: {
        watch: ["The four phases of a corner and where the minimum speed is.", "Why minimum speed sums up how you took the corner.", "How it affects the following straight."],
      },
      practice: {
        kind: "case",
        caseId: "caso-8",
        steps: [
          "Open **Case 8** and press **Start the case**. The brief says there is a single mistake: find it with the **Delta**.",
          "Once you locate the corner, compare A's and B's speed through the whole corner and on the exit.",
          "Look at **Brake** and **Throttle** in that corner. What does B do that A doesn't?",
          "Look at how the delta behaves on the following straight: does it stop rising right at the corner exit, or keep rising a little?",
        ],
      },
      checks: [
        { q: "In which corner does the Case 8 driver lose time?", kind: "choice", options: ["T3", "T4", "T5", "T14"], answer: 2, why: "At T5, the fast corner." },
        { q: "How much time is lost at T5 (from ~2490 to ~2790 m)?", kind: "number", answer: 0.41, tol: 0.04, unit: "s", why: "About 0.41 s. And the loss continues a little on the following straight." },
        { q: "What minimum speed does B carry at T5? (A never drops below 222 km/h in the corner)", kind: "number", answer: 203, tol: 4, unit: "km/h", why: "About 203 km/h, around 2560 m. A goes through there at 226 km/h." },
        { q: "What does B do on the entry to T5 that A doesn't?", kind: "choice", options: ["Brakes (peak of ~71% at 2532 m) where A goes through without braking", "Gets on the throttle earlier", "Steers less", "Nothing"], answer: 0, why: "A takes T5 without touching the brake; B brakes at 2532 m from 219 km/h." },
      ],
      quiz: [
        { q: "Which number sums up a corner?", options: ["The braking point", "The minimum speed", "The gear", "The temperature"], answer: 1, why: "It is the result of grip and radius." },
        { q: "Why does a slow apex have a double effect?", options: ["Because time is lost in the corner and in the following acceleration", "Because it uses more fuel", "Because of the rules", "It doesn't"], answer: 0, why: "You exit from a lower speed." },
        { q: "B brakes at the right spot, but goes through slower and with less lateral acceleration. Instruction:", options: ["Brake later", "Carry more speed in the corner", "Get on the throttle earlier", "Enter slower"], answer: 1, why: "They don't commit in the corner." },
        { q: "What is the reference's minimum speed at T3?", options: ["61 km/h", "84 km/h", "134 km/h", "226 km/h"], answer: 0, why: "The T3 hairpin." },
      ],
      cards: [
        { front: "RISE minimum speeds (reference)", back: "T2 134 · T3 61 · T4 84 · T6-7 102 · T8-9 147 · T10-11 172 · T12-13 174 · T14 78 km/h. T5 is taken at 220-260 without braking." },
        { front: "Three causes of a slow apex", back: "Over-brakes (arrives slow) · doesn't commit in the corner · the car understeers." },
        { front: "Case 8", back: "One mistake at T5: brakes at 2532 m (A doesn't brake), goes through at ~203 km/h instead of ~226. Loses ~0.41 s in the corner." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w05-s2",
      title: "Lateral acceleration and grip used",
      concept: `
Minimum speed tells you **how much** slower a driver goes through. **Lateral acceleration** tells you **how much grip they are using**. With it you can answer the key cornering question: is there room to go faster?

## Lateral acceleration and speed

In a corner of radius $r$:

$$a_y = \\frac{v^2}{r}$$

If two drivers take the **same line** (same radius) and one is 10% slower, their lateral acceleration is:

$$\\frac{a_{y,B}}{a_{y,A}} = \\left(\\frac{v_B}{v_A}\\right)^2 = 0.9^2 = 0.81$$

19% less. Lateral acceleration is **more sensitive** than speed: it is a magnifying glass for seeing whether a driver is using the grip.

How do you know they take the same line? Look at the **steering**: if both turn the same amount at the same spot, the line is practically the same (in that case, the difference in lateral acceleration is due to speed alone).

## Available grip

How much could the car give in that corner? With the formula from week 3:

$$a_{y,\\max}(v) = \\mu g \\left(1 + \\frac{k v^2}{m g}\\right)$$

And the **grip used** is:

$$\\text{grip used} = \\frac{a_y}{a_{y,\\max}(v)}$$

<div class="example">

**Grip used at T5 in Case 8.** At 230 km/h (63.9 m/s), with μ = 1.48, k = 2.8 and m = 800 kg:

$$a_{y,\\max} = 1.48 \\times 9.81 \\times \\left(1 + \\frac{2.8 \\times 63.9^2}{7850}\\right) = 14.5 \\times 2.46 = 35.7\\ \\text{m/s}^2 = 3.6\\ g$$

| | Speed (2580 m) | $a_y$ | Grip used |
|---|---|---|---|
| A | 230 km/h | 2.23 g | 62% |
| B | 205 km/h | 1.73 g | 48% (with its own $a_{y,\\max}$ at 205 km/h: 3.1 g → 56%) |

Neither of them is at the grip limit at T5: it is a **power** corner (week 3). But B also lifts and brakes: it goes 10% slower for no reason.

</div>

## Fast corners and confidence

In a slow corner, if the driver overdoes it a little, the car slides and they catch it. In a **fast** corner, at 230 km/h, if the car goes, the crash is huge. That is why fast corners need the most **confidence**, and where an insecure driver shows the most:

- Lifts off (or even brakes) on entry.
- Lateral acceleration lower than the car can give.
- Lower speed through the whole corner, not just at the apex.

At T5 in Case 8, B is between 20 and 25 km/h slower **through the whole corner** (from 2540 to 2780 m), on the same line (the steering is identical).

## What the engineer can do

1. **Give them data**: "In 5, the reference doesn't brake and carries 226 km/h at the apex." A concrete number builds confidence.
2. **Ask for progression**: "carry a little more speed in 5" and look at the next lap.
3. **Look at the car**: if the car understeers or oversteers in that corner, the driver won't commit. Maybe it needs more downforce or a balance change (weeks 11 and 16).

## How the Student driver responds

The instruction **"Carry more speed in the corner"** raises the driver's target speed through that whole corner. Each step is roughly **3.5%** of speed. The opposite instruction is **"Enter slower"**.

To estimate how many steps are needed:

$$\\text{deficit} = 1 - \\frac{v_B}{v_A}, \\qquad \\text{steps} \\approx \\frac{\\text{deficit}}{0.035}$$

Measure the speed ratio at several points in the corner (not just at the minimum) and use the average.
`,
      video: {
        watch: ["Why fast corners depend on downforce.", "Whether the driver lifts or goes through flat out.", "How confidence in the car plays a role."],
      },
      practice: {
        kind: "case",
        caseId: "caso-8",
        steps: [
          "Open **Case 8** and zoom into **T5** (2480 to 2820 m).",
          "Compare A's and B's **Steering**: is it the same line?",
          "Compare **Lateral acceleration**: measure A's and B's at three points (2580, 2680 and 2760 m).",
          "Measure A's and B's speed at the same three points and compute $v_B/v_A$ at each. Take the average.",
          "With the average deficit, compute how many \"Carry more speed in the corner\" steps you would need. Write it down, without sending it.",
        ],
      },
      checks: [
        { q: "Is it the same line? (compare A's and B's steering at T5)", kind: "choice", options: ["Yes, the steering is almost identical", "No, B steers much more"], answer: 0, why: "The steering is practically the same: the difference in lateral acceleration is due to speed alone." },
        { q: "At 2580 m, what lateral acceleration does B have?", kind: "number", answer: 1.73, tol: 0.1, unit: "g", why: "1.73 g, versus A's 2.23 g." },
        { q: "If v_B/v_A = 0.89 on the same line, what is a_y,B / a_y,A?", kind: "number", answer: 0.79, tol: 0.02, unit: "", why: "0.89² = 0.79." },
        { q: "With a 10% speed deficit and 3.5% steps, how many steps (rounded) do you need?", kind: "number", answer: 3, tol: 0, unit: "steps", why: "0.10 / 0.035 ≈ 2.9 → 3 steps (\"a lot\")." },
      ],
      quiz: [
        { q: "On the same line, 10% less speed gives...", options: ["10% less a_y", "19% less a_y", "The same a_y", "20% more"], answer: 1, why: "a_y ∝ v²: 0.9² = 0.81." },
        { q: "How do you check that two drivers take the same line?", options: ["By the speed", "By the steering", "By the rpm", "By the brake"], answer: 1, why: "If they turn the same at the same spot, the line is the same." },
        { q: "Grip used =", options: ["a_y / a_y,max(v)", "v / r", "μ·N", "a_x · a_y"], answer: 0, why: "The fraction of available grip being used." },
        { q: "Why do fast corners need more confidence?", options: ["Because a mistake costs much more", "Because there's more braking", "Because of the rules", "They don't"], answer: 0, why: "A slip at 230 km/h is a big crash." },
      ],
      cards: [
        { front: "a_y on the same line", back: "a_y,B / a_y,A = (v_B / v_A)². Lateral acceleration is a magnifying glass for speed." },
        { front: "Available grip at speed v", back: "a_y,max = μ·g·(1 + k·v² / (m·g))" },
        { front: "One \"Carry more speed in the corner\" step", back: "≈ 3.5% of speed through the whole corner." },
        { front: "Steps needed for cornering", back: "steps ≈ (1 − v_B/v_A) / 0.035, using the average of several points in the corner." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w05-s3",
      title: "The ideal line",
      concept: `
Until now you have assumed the driver follows "the line". But what is the ideal racing line and why is it that one? Today you learn the geometry of a corner: how a driver turns track width into speed.

## More radius, more speed

Maximum cornering speed grows with the square root of the radius: $v = \\sqrt{\\mu g r}$. The radius is not decided by the track: it is decided by **the line the driver takes**. By using the full width of the track, they can make a radius much larger than the corner's own.

${FIG_LINEA}

The classic racing line: **outside-inside-outside**:

1. **Entry** from the outside of the track.
2. **Apex** (or clipping point) tight to the inside.
3. **Exit** opening up to the outside.

## The geometry, with numbers

For a corner with inner radius $R_i$, track width $w$ and turning angle $\\theta$, the radius of the line that touches the outside on entry, the inside at the apex and the outside on exit is:

$$r = R_i + \\frac{w}{1 - \\cos(\\theta/2)}$$

<div class="example">

**A 90° corner with a 15 m inner radius and 12 m width.**

- Down the middle of the track: $r = 15 + 6 = 21$ m.
- On the racing line: $r = 15 + \\dfrac{12}{1 - \\cos 45°} = 15 + \\dfrac{12}{0.293} = 56$ m.

With $\\mu = 1.5$ (no aero): down the middle, $v = \\sqrt{1.5 \\times 9.81 \\times 21} = 17.6$ m/s $= 63$ km/h. On the racing line, $v = \\sqrt{1.5 \\times 9.81 \\times 56} = 28.7$ m/s $= 103$ km/h.

**63% faster** just from using the width of the track!

</div>

Notice how it changes with the angle: in a gentle corner (small θ), $1 - \\cos(\\theta/2)$ is very small and the racing line's radius is huge: the corner almost disappears (that is why many fast corners are taken flat out). In a hairpin (θ = 180°), $r = R_i + w$: the line helps less.

## The late apex

The geometric line (a single constant radius) is the fastest **in the corner**, but not always the fastest **over the lap**. If a long straight follows the corner, it pays to **exit faster** even if you go through the corner a little slower. To do that, the driver:

- **Delays the apex**: turns in a bit later and touches the inside further along.
- Makes the first part of the corner tighter (slower) and the second part more open.
- That way they can **get on the throttle earlier** and with the steering straighter.

It is the **late apex**, and it is the norm in corners that lead onto long straights, like RISE's T3 (which leads onto the 850 m straight to T4).

| Corner type | Apex | Why |
|---|---|---|
| Before a long straight | Late | The exit pays off down the whole straight |
| After a long straight | Slightly early | Make the most of the braking |
| Linked corners (chicanes, esses) | Compromise | Sacrifice the first to get the second right |

## Linked corners

In sequences of linked corners (RISE's T8-13), you can't take the ideal line in all of them: one corner's exit is the next one's entry. The rule is: **prioritize the one that leads onto the longest straight**. You sacrifice the first corner to be well placed for the last.

## What the engineer sees

Our telemetry doesn't have the lateral position on track directly, but the line can be deduced from:

- **The steering**: same line = same steering at the same point.
- **The map** (x, z positions): zoomed in, you can see whether a line is wider or tighter.
- **Lateral acceleration and speed**: $r = v^2 / a_y$ at each point.

> In our lab, the Student driver always follows the same line as the reference: their mistakes are about speed, braking and throttle, not the line. But in real cars (and in simulators), the line is a huge source of lap time.
`,
      video: {
        watch: ["The outside-inside-outside line.", "The difference between a geometric apex and a late apex.", "How one corner is sacrificed in a chicane."],
      },
      practice: {
        kind: "case",
        caseId: "caso-8",
        steps: [
          "Open **Case 8** and look at the viewer's **map**. Hover over T3 and T4 and notice the shape of each corner.",
          "At T3, see where the maximum steering is and where the minimum speed is. Do they coincide, or is the minimum a little later?",
          "Compute the radius at the T3 apex ($r = v^2/a_y$) and compare it with T2's (134 km/h, a_y ≈ 2.2 g).",
          "Using the formula from the lesson, compute the racing line radius for a 60° corner with $R_i$ = 40 m and $w$ = 12 m.",
        ],
      },
      checks: [
        { q: "Racing line radius for a 90° corner, R_i = 15 m, w = 12 m:", kind: "number", answer: 56, tol: 2, unit: "m", why: "15 + 12 / 0.293 = 56 m." },
        { q: "Racing line radius for a 60° corner, R_i = 40 m, w = 12 m:", kind: "number", answer: 130, tol: 4, unit: "m", hint: "cos 30° = 0.866.", why: "40 + 12 / (1 − 0.866) = 40 + 89.6 = 130 m." },
        { q: "Approximate radius at the T2 apex (134 km/h, a_y = 2.19 g):", kind: "number", answer: 65, tol: 4, unit: "m", why: "37.2² / 21.5 = 64-65 m." },
        { q: "Why is a late apex used at T3?", kind: "choice", options: ["Because it leads onto the longest straight and the exit pays off down the whole straight", "Because it is the fastest corner", "Because of rain", "It isn't used"], answer: 0, why: "The 850 m straight to T4." },
      ],
      quiz: [
        { q: "The classic racing line is...", options: ["Down the middle", "Outside-inside-outside", "Along the inside", "Along the outside"], answer: 1, why: "To maximize the radius." },
        { q: "Racing line radius:", options: ["R_i + w / (1 − cos(θ/2))", "R_i · w", "w / θ", "R_i − w"], answer: 0, why: "Corner geometry." },
        { q: "What is a late apex?", options: ["Turning in earlier", "Delaying the apex to get on the throttle earlier and exit faster", "Not touching the inside", "Braking more"], answer: 1, why: "It trades entry for exit." },
        { q: "In linked corners, you prioritize...", options: ["The first one", "The one leading onto the longest straight", "The slowest one", "None"], answer: 1, why: "That's where the time is." },
      ],
      cards: [
        { front: "Ideal racing line radius", back: "r = R_i + w / (1 − cos(θ/2)). 90° corner: r ≈ R_i + 3.4·w." },
        { front: "Late apex", back: "Turn in a bit later to get on the throttle earlier and exit faster. Used before long straights." },
        { front: "Linked corners", back: "Sacrifice the first to be well placed for the one leading onto the longest straight." },
        { front: "How to deduce the line without lateral position", back: "Steering, map (x, z) and radius r = v²/a_y at each point." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w05-s4",
      title: "Practice: Case 8",
      concept: `
Today you solve **Case 8** completely. You already have the diagnosis from the last two sessions; now it is time to decide, send the driver out and check.

## Diagnosis recap

- **Where**: T5, the fast corner. The delta rises by about 0.41 s between 2490 and 2790 m, and keeps rising a little on the following straight (up to ~0.5 s at 2900 m).
- **What B does**: brakes at 2532 m (71% peak) where A doesn't brake, and goes through the whole corner about 20-25 km/h slower, on the same line.
- **Why**: doesn't commit in the fast corner. It is not a braking problem (A doesn't brake here): B brakes *because* it wants to go slower.

## An interesting trap

Look at the data again: B **brakes** at T5. Should the instruction be "brake later"? **No.** That braking is the consequence, not the cause. B brakes because its target speed in the corner is lower. If you tell it "brake later", it will still want to go through at 203 km/h and will simply brake harder and later.

The correct instruction attacks the cause: **"Carry more speed in the corner"**. When the target speed rises to the reference's, the braking disappears on its own.

> This is what sets a good engineer apart: **fix the cause, not the symptom**.

## Choosing the intensity

You already computed it on Tuesday:

| Point | A | B | v_B / v_A |
|---|---|---|---|
| 2580 m | 230 km/h | 205 km/h | 0.89 |
| 2680 m | 248 km/h | 224 km/h | 0.90 |
| 2760 m | 257 km/h | 233 km/h | 0.91 |

Average deficit: ~10%. With 3.5% steps, about 3 steps.

## What to check after the instruction

1. Does B's braking at T5 disappear?
2. Does it match A's speed through the whole corner?
3. Does the delta at T5 drop to ~0?
4. Is the lap still valid?

If you overdo it (ask for more speed than the car can give), the driver will arrive at the corner too fast, the car will slide, run wide, and the lap may not be valid. In a 230 km/h corner, overdoing it is expensive.

## The report

> *Case 8. Diagnosis: T5, B brakes at 2532 m (A doesn't brake) and is ~10% slower through the whole corner on the same line (2.2 → 1.7 g). Cause: lack of confidence in the fast corner, not braking. Instruction: carry more speed in the corner, ... Result: ...*
`,
      video: {
        watch: ["Messages with a concrete number.", "How the driver reacts.", "How confidence and pace are talked about."],
      },
      practice: {
        kind: "case",
        caseId: "caso-8",
        steps: [
          "Open **Case 8**. Add the instruction for **T5** with the intensity you computed and press **Send the driver out**.",
          "Check the four points from the lesson: braking, speed, delta and validity.",
          "Adjust if needed, until the case shows as **solved**.",
          "Write your session report in your notes.",
        ],
      },
      checks: [
        { q: "What is the correct instruction for T5?", kind: "choice", options: ["Brake later", "Carry more speed in the corner", "Get on the throttle earlier", "Enter slower"], answer: 1, why: "The braking is the symptom; the cause is the low target speed in the corner." },
        { q: "Once solved, how many \"Carry more speed in the corner\" steps did you need at T5?", kind: "number", answer: 3, tol: 0, unit: "steps", why: "Three steps (~10.5%), which fits the measured deficit of ~10%." },
        { q: "After solving it, does B still brake at T5?", kind: "choice", options: ["Yes", "No: once the target speed rises, the braking disappears on its own"], answer: 1, why: "When you fix the cause, the symptom disappears." },
      ],
      quiz: [
        { q: "B brakes in a corner where the reference doesn't, and goes through slower on the same line. Instruction:", options: ["Brake later", "Carry more speed in the corner", "Get on the throttle earlier", "None"], answer: 1, why: "The braking is a consequence of the low target." },
        { q: "What sets a good engineer apart?", options: ["Giving lots of instructions", "Fixing the cause, not the symptom", "Always changing the setup", "Not talking to the driver"], answer: 1, why: "If you fix the symptom, the problem comes back." },
        { q: "What happens if you overdo \"Carry more speed in the corner\" in a fast corner?", options: ["Nothing", "Runs wide, exits badly and the lap may not count", "Gains a lot of time", "Brakes earlier"], answer: 1, why: "You are asking for more than the car can give." },
      ],
      cards: [
        { front: "Cause versus symptom (Case 8)", back: "B brakes at T5 because it wants to go slower. The instruction is \"carry more speed in the corner\", not \"brake later\"." },
        { front: "The 4 checks after a cornering instruction", back: "Does the extra braking disappear? Does the speed match? Delta at ~0? Valid lap?" },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w05-s5",
      title: "Cornering test",
      concept: `
To close the cornering block, you finish **Case 6**. Last week you fixed its T2 braking; today it is time for its second mistake, which is about cornering, at **T6-7**. And it is a good example of a section with **several corners together**.

## T6-7: more than one corner

The section the lab calls **T6-7** runs from 2790 to 3480 m and has three parts:

1. A **fast right-hander** around 2890 m, which the reference takes flat out at **274 km/h**.
2. Another fast corner around 3160-3250 m, to the left, also flat out (281-283 km/h).
3. The **braking zone** at 3253 m and the slow left-hander, with the apex at **102 km/h** around 3428 m.

When the Student driver has a cornering mistake in a section, they have it in **every corner of that section**. In Case 6, B is 10% slower in all three parts:

| Point | A | B | v_B / v_A |
|---|---|---|---|
| 2890 m (fast corner) | 274 km/h | 246 km/h | 0.90 |
| 3160 m (fast corner) | 281 km/h | 252 km/h | 0.90 |
| 3430 m (slow apex) | 102 km/h | 92 km/h | 0.90 |

It is a very constant ratio. With real drivers it is rarely this clean, but the method is the same.

## Week review

**Minimum speed.** The number that sums up the corner. Going slower has a double effect: in the corner and in the following acceleration.

**Three causes of a slow apex**: over-braking, not committing, the car understeering. Each has its instruction.

**Lateral acceleration.** On the same line (same steering), $a_{y,B}/a_{y,A} = (v_B/v_A)^2$. Grip used is $a_y / a_{y,\\max}(v)$.

**The racing line.** $r = R_i + w/(1 - \\cos(\\theta/2))$. Late apex before long straights.

**Cause versus symptom.** If B brakes where A doesn't because it wants to go slower, the instruction is about corner speed.

## A detail you will see in the practice

In Case 6, B also **brakes** in the fast corners of T6-7 (or lifts a lot), just like in Case 8. And in the T6-7 braking zone it brakes **earlier** (around 3141 m, in addition to 3253 m). Is it a braking problem? No: once again it is the symptom of a lower target speed. That is why Case 6 describes it as "one braking mistake (T2) and one cornering mistake (T6-7)".
`,
      video: {
        watch: ["Which corner is sacrificed in a sequence.", "How one corner's exit is the next one's entry.", "Which part of the sequence gives the most time."],
      },
      practice: {
        kind: "case",
        caseId: "caso-6",
        steps: [
          "Open **Case 6**. If you fixed T2 last week, the case keeps your instructions; if not, start with T2.",
          "Measure A's and B's speed at the three points in the lesson's table and check the ratio.",
          "Decide the instruction for **T6-7** and its intensity. Send the driver out.",
          "Adjust until the case shows as **solved**. Write your report.",
          "Take the **week test**.",
        ],
      },
      checks: [
        { q: "How much time does B lose at T6-7 before fixing it? (look at the case's table)", kind: "number", answer: 0.96, tol: 0.1, unit: "s", why: "Almost a second: it is a long section with two fast corners and a slow one, all 10% slower." },
        { q: "What is the instruction for T6-7?", kind: "choice", options: ["Brake later", "Carry more speed in the corner", "Get on the throttle earlier", "Enter slower"], answer: 1, why: "It is a cornering mistake; the extra braking is the symptom." },
        { q: "How many steps did you need at T6-7?", kind: "number", answer: 3, tol: 0, unit: "steps", why: "Three, the same as in Case 8: a 10% deficit." },
        { q: "At what speed does the reference go through the fast corner at 2890 m?", kind: "number", answer: 274, tol: 4, unit: "km/h", why: "274 km/h, flat out." },
      ],
      quiz: [
        { q: "In a section with several corners, a Student driver with a cornering mistake...", options: ["Has it in only one", "Has it in every corner of the section", "Doesn't have it", "It depends"], answer: 1, why: "The target speed drops across the whole section." },
        { q: "B brakes earlier before the slow corner of T6-7 and also lifts in the fast ones, all 10% slower. What is it?", options: ["Braking mistake", "Cornering mistake (the braking is a symptom)", "Exit mistake", "Nothing"], answer: 1, why: "Low speed across the whole section." },
        { q: "On the same line, a_y,B / a_y,A =", options: ["v_B/v_A", "(v_B/v_A)²", "1", "v_A/v_B"], answer: 1, why: "a_y = v²/r." },
      ],
      cards: [
        { front: "RISE T6-7", back: "Two fast flat-out corners (274 and 281 km/h) and a braking zone at 3253 m with a slow apex at 102 km/h (3428 m)." },
        { front: "Case 6", back: "T2: over-brakes (brake later). T6-7: 10% slow across the whole section (carry more speed in the corner, 3 steps)." },
      ],
    },
  ],
  test: [
    { q: "A corner's minimum speed depends on...", options: ["Grip, radius and downforce", "Only the driver", "The gear", "The color"], answer: 0, why: "v = √(μgr / (1 − μkr/m))." },
    { q: "Why does a slow apex cost double?", options: ["Time is lost in the corner and in the following acceleration", "It uses more fuel", "It wears the brakes", "It doesn't cost anything"], answer: 0, why: "You exit from a lower speed." },
    { q: "On the same line and with 10% less speed, a_y is...", options: ["10% lower", "19% lower", "The same", "Higher"], answer: 1, why: "0.9² = 0.81." },
    { q: "The same line is checked with...", options: ["The steering", "The rpm", "The brake", "The gear"], answer: 0, why: "Same steering at the same spot." },
    { q: "B brakes where A doesn't and goes through slower on the same line. Instruction:", options: ["Brake later", "Carry more speed in the corner", "Get on the throttle earlier", "None"], answer: 1, why: "Cause: low target speed." },
    { q: "Racing line radius in a 90° corner:", options: ["R_i + 3.4·w", "R_i", "w", "R_i − w"], answer: 0, why: "1/(1 − cos 45°) ≈ 3.4." },
    { q: "A late apex is used to...", options: ["Enter faster", "Get on the throttle earlier and exit faster", "Brake less", "Nothing"], answer: 1, why: "Before long straights." },
    { q: "One \"Carry more speed in the corner\" step is about...", options: ["1%", "3.5%", "10%", "20%"], answer: 1, why: "≈3.5% of speed." },
    { q: "Is T5 at the grip limit for the reference?", options: ["Yes", "No: power limits it"], answer: 1, why: "μ used ≈ 0.95." },
    { q: "In linked corners, you prioritize...", options: ["The first one", "The one leading onto the longest straight", "The slowest one", "None"], answer: 1, why: "That's where the time is." },
  ],
};

export default content;
