import type { WeekContent } from "../../types";

/** Races simulated in the lab (Dec 24, 2026): 25 laps of RISE, 22 s pit stop */
const RACES: [string, string, string, string, string][] = [
  ["Medium 25 (no stop)", "0", "39:16.216", "39:16.216", "—"],
  ["Hard 25 (no stop)", "0", "39:21.482", "39:21.482", "+5.3 s"],
  ["Soft 12 → Soft 13", "1", "39:10.706", "39:32.706", "+16.5 s"],
  ["Soft 10 → Medium 15", "1", "39:13.258", "39:35.258", "+19.0 s"],
  ["Medium 13 → Soft 12", "1", "39:13.218", "39:35.218", "+19.0 s"],
  ["Soft 25 (no stop)", "0", "39:51.762", "39:51.762", "+35.5 s"],
  ["Soft 8 → 8 → 9", "2", "39:10.388", "39:54.388", "+38.2 s"],
];
const RACE_TABLE = `| Strategy | Stops | Time on track | Total (with stops) | Vs the best |\n|---|---|---|---|---|\n${RACES.map((r) => `| ${r.join(" | ")} |`).join("\n")}`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w17-s1",
      title: "Race pace and consistency",
      concept: `
This week you are the **strategy engineer**. It is a role very close to what a project manager does: deciding with incomplete data, under time pressure, comparing options by their cost and their risk.

## Fast lap versus race pace

- **Fast lap** (qualifying): little fuel, new tires, everything on the limit for one lap.
- **Race pace**: the average of many laps with fuel, tires that wear and traffic.

A car can be the fastest over one lap and not in the race (it wears its tires more, or overheats in dirty air). The race is won on **total time**:

$$T_{\\text{race}} = \\sum_{n=1}^{N} t_n + N_{\\text{stops}} \\cdot t_{\\text{stop}}$$

## Consistency

A real driver never does two identical laps. It is measured with the **standard deviation**:

$$\\sigma = \\sqrt{\\frac{1}{N-1}\\sum (t_n - \\bar t)^2}$$

An F1 driver on a clean stint has a σ of 0.1-0.2 s; an amateur driver, 0.5-1 s. Consistency matters for two reasons: total time and **predictability**. A strategist plans better with a consistent driver.

<div class="example">

**Our lab is perfect.** The LC26 autopilot is deterministic: with the same car and the same tire and fuel state, it always gives the same time. That is a huge advantage for learning: any difference comes from the car, the tires or the strategy, not from the driver. In reality, the engineer has to separate all of that from the driver's noise, which is why they run many laps and look at averages and trends.

</div>

## How to compare the pace of two cars

1. Take the "clean" laps (no traffic, no mistakes, no out-lap).
2. Correct for fuel (week 10).
3. Compare the **averages** and the **slopes** (degradation).
4. Look at σ: a 0.1 s difference with σ = 0.3 s is not significant with only a few laps.

To know whether a difference is real, a quick rule: the error of the mean is $\\sigma/\\sqrt{N}$. With σ = 0.3 s and 9 laps, ±0.1 s.
`,
      video: {
        watch: ["How laps are cleaned up.", "How the pace of two drivers is compared.", "Why the fast lap doesn't always tell you who will win."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Open the **Strategy** tab, **Long run** mode, and simulate 8 laps on **mediums**.",
          "Correct for fuel (0.024 s/kg) and calculate the average of laps 2 to 8.",
          "Calculate the standard deviation of the corrected times: is it almost zero? Why?",
          "Imagine a real driver with σ = 0.25 s: how many laps would you need to measure their pace with an error of ±0.05 s?",
        ],
      },
      checks: [
        { q: "Error of the mean with σ = 0.25 s and 25 laps:", kind: "number", answer: 0.05, tol: 0.005, unit: "s", why: "0.25/√25 = 0.05 s." },
        { q: "Laps needed for ±0.05 s with σ = 0.25 s:", kind: "number", answer: 25, tol: 1, unit: "", why: "N = (σ/0.05)² = 25." },
        { q: "Why is the autopilot's σ almost zero?", kind: "choice", options: ["Because it is slow", "Because it is deterministic: same state, same time", "By mistake"], answer: 1, why: "Only fuel and tires change." },
      ],
      quiz: [
        { q: "The race is won on...", options: ["The fast lap", "Total time", "Top speed", "The start"], answer: 1, why: "Sum of laps + stops." },
        { q: "Consistency is measured with...", options: ["The mean", "The standard deviation", "The maximum", "The mode"], answer: 1, why: "σ." },
        { q: "The error of the mean of N laps is...", options: ["σ·N", "σ/√N", "σ/N²", "N/σ"], answer: 1, why: "Basic statistics." },
      ],
      cards: [
        { front: "Race time", back: "T = Σ t_n + stops × t_stop" },
        { front: "Consistency", back: "σ of the lap times. F1: 0.1-0.2 s. Error of the mean: σ/√N." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w17-s2",
      title: "Fuel and weight",
      concept: `
## What each kilo costs

In week 10 you estimated the fuel effect from the long runs (~0.024 s/kg). Today you measure it directly: the lab lets you start with more or less fuel.

| Extra fuel | Lap 1 | Lap 2 | Vs baseline (lap 1) |
|---|---|---|---|
| −20 kg | 94.284 | 94.116 | −0.456 s |
| 0 (baseline, 37.4 kg) | 94.740 | 94.590 | — |
| +20 kg | 95.190 | 95.032 | +0.450 s |
| +40 kg | 95.614 | 95.454 | +0.874 s |

$$k_{\\text{fuel}} = \\frac{0.874}{40} = 0.022\\ \\text{s/kg}$$

Almost linear. The F1 rule of thumb (0.03 s/kg) is the same order of magnitude; it depends on the circuit (more at tracks with lots of braking and acceleration).

## Why it weighs so much

More mass means:

- More force to **accelerate** ($F = ma$).
- Longer **braking** distance (aero downforce doesn't grow with weight).
- Less speed in **corners**: aero grip $\\mu k v^2$ doesn't grow with mass, but the centrifugal force $m v^2/R$ does.

## The fuel calculation

The LC26 burns **1.26 kg per lap** at RISE. For a 25-lap race:

$$m_{\\text{fuel}} = 25 \\times 1.26 + \\text{margin} = 31.5 + \\text{margin}$$

The regulations require finishing with a sample in the tank (in F1, 1 liter) and nobody wants to run out of fuel on the last lap. But every extra kilo is paid for **on every lap** while you carry it.

<div class="example">

**What a 5 kg margin costs.** The extra fuel is carried the whole race; since fuel burns off evenly, the cost of carrying 5 kg too much for 25 laps is:

$$\\Delta T = 5 \\times 0.022 \\times 25 = 2.75\\ \\text{s}$$

(The extra 5 kg is not burned: it reaches the finish.) Almost 3 seconds of race time. That is why teams calculate fuel very precisely, and sometimes ask the driver to **save** (lift before braking, *lift and coast*) so they can start with less.

</div>

## Saving fuel: lift and coast

Lifting 100-200 m before the braking point and letting the car coast uses much less fuel and loses little time, because the car was going to brake anyway. Also, in 2026, the MGU-K recovers energy while the car coasts. It is one of the first radio messages you'll hear in any race.
`,
      video: {
        watch: ["What each kilo of fuel costs.", "What lift and coast is.", "Why teams don't fill the tank."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Open the **Strategy** tab, **Long run** mode, and simulate 3 laps on **mediums**.",
          "Compare the fuel on each lap: how much does it drop per lap?",
          "Using the table in the lesson, calculate what starting a 25-lap race with 10 kg too much costs.",
          "Calculate the minimum fuel for 25 laps with a 1.5 kg margin.",
        ],
      },
      checks: [
        { q: "Cost per kilo measured in the lab:", kind: "number", answer: 0.022, tol: 0.002, unit: "s/kg", why: "0.874/40 = 0.022 s/kg." },
        { q: "Cost of carrying 10 kg too much for 25 laps:", kind: "number", answer: 5.5, tol: 0.3, unit: "s", why: "10 × 0.022 × 25 = 5.5 s." },
        { q: "Minimum fuel for 25 laps with a 1.5 kg margin:", kind: "number", answer: 33, tol: 0.1, unit: "kg", why: "25 × 1.26 + 1.5 = 33 kg." },
      ],
      quiz: [
        { q: "Fuel affects lap time...", options: ["Hardly at all", "A few hundredths per kilo per lap", "Seconds per kilo", "Only at the start"], answer: 1, why: "~0.022 s/kg." },
        { q: "Lift and coast is...", options: ["Braking later", "Lifting before braking to save fuel", "Accelerating earlier", "A pit stop"], answer: 1, why: "Fuel saving." },
        { q: "More mass reduces cornering speed because...", options: ["Aero downforce doesn't grow with mass", "The engine loses power", "The brakes overheat", "It doesn't reduce it"], answer: 0, why: "Centrifugal ∝ m; aero grip isn't." },
      ],
      cards: [
        { front: "Fuel effect on the LC26", back: "≈ 0.022 s per kg per lap (measured: +40 kg = +0.87 s)." },
        { front: "Fuel for a race", back: "laps × consumption + margin. LC26 at RISE: 1.26 kg/lap." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w17-s3",
      title: "When to pit",
      concept: `
The basic strategic decision: **how many stops, when and on which tires?**

## The balance of a pit stop

A stop costs the **time lost in the pit lane** (coming in, driving at the speed limit, changing tires, going out). In F1 it is about 20-25 s depending on the circuit. In our lab, **22 s**.

A stop pays off if the new tires gain more time than the stop costs:

$$\\sum_{n} \\big(t_{\\text{old}}(n) - t_{\\text{new}}(n)\\big) > t_{\\text{stop}}$$

With linear degradation $d$ (s per lap of tire age), after a stop on lap $p$ of an $N$-lap race, you gain approximately:

$$\\Delta \\approx d \\cdot p \\cdot (N - p)$$

The maximum is stopping at half distance: $d N^2/4$. The stop pays off if $d N^2/4 > t_{\\text{stop}}$.

<div class="example">

**One stop at RISE?** With degradation of about 0.01 s/lap (our tires barely degrade before the cliff) and 25 laps:

$$\\Delta_{\\text{max}} = 0.01 \\times 25^2 / 4 = 1.6\\ \\text{s}$$

Much less than 22 s. **Pitting doesn't pay off except to avoid the cliff.** At an F1 circuit with high degradation (0.1 s/lap, 60 laps): $0.1 \\times 3600/4 = 90$ s. There it does pay off, even twice.

</div>

## The simulated races

${RACE_TABLE}

Takeaways:

1. **Medium, no stop** wins: it doesn't reach the cliff and doesn't pay for a stop.
2. **Soft + soft** is the fastest **on track** (5.5 s less than the medium), but the 22 s stop eats it up. It would pay off with a stop of less than 5.5 s, which doesn't exist.
3. **Soft, no stop** falls off the cliff on lap 21: three invalid laps and 35 s lost.
4. **Two stops** is the worst: 44 s in the pit lane.
5. **The order** (soft first or medium first) barely changes the total here.

## The two-compound rule

In real F1, in a dry race you must use **at least two different compounds**: "medium, no stop" would not be allowed. So the question becomes *which two compounds and when to switch*. Our lab doesn't have that rule, but you can simulate it yourself.
`,
      video: {
        watch: ["What a pit stop costs in time.", "How degradation affects the number of stops.", "The two-compound rule."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Open the **Strategy** tab, **Race** mode. Simulate **Medium 25** with no stops (about 2 minutes).",
          "Simulate **Soft 12 → Soft 13** with a 22 s stop and compare the total and the time on track.",
          "Change the **time lost per stop** to 5 s and repeat: does the winning strategy change?",
          "Design your strategy under the two-compound rule and simulate it.",
        ],
      },
      checks: [
        { q: "Difference in time on track between Soft 12 → 13 and Medium 25:", kind: "number", answer: 5.5, tol: 0.2, unit: "s", why: "2356.216 − 2350.706 = 5.51 s." },
        { q: "Below what stop time would Soft 12 → 13 pay off?", kind: "number", answer: 5.5, tol: 0.3, unit: "s", why: "Below 5.5 s: impossible in reality." },
        { q: "d = 0.08 s/lap, N = 50, 22 s stop. Does one stop pay off? (Δmax = dN²/4)", kind: "choice", options: ["Yes: 50 s > 22 s", "No"], answer: 0, why: "0.08 × 2500/4 = 50 s." },
      ],
      quiz: [
        { q: "A stop pays off if...", options: ["Always", "What the new tires gain exceeds the stop time", "Never", "If it rains"], answer: 1, why: "Balance." },
        { q: "With linear degradation, the best moment for a single stop is...", options: ["Lap 1", "Half distance", "The last lap", "It doesn't matter"], answer: 1, why: "Maximum of p(N−p)." },
        { q: "At RISE, the fastest 25-lap strategy is...", options: ["Soft, no stop", "Medium, no stop", "Two stops", "Soft + soft"], answer: 1, why: "39:16.2." },
      ],
      cards: [
        { front: "Gain from one stop (linear degradation)", back: "Δ ≈ d·p·(N − p); maximum d·N²/4 at half distance." },
        { front: "RISE, 25 laps, 22 s stop", back: "Medium, no stop wins. Soft+soft is 5.5 s faster on track but loses 22 s in the pits." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w17-s4",
      title: "Undercut and overcut",
      concept: `
When two cars run together on track, overtaking is hard. Strategy can do the overtaking for you, in the pits.

## The undercut

The car **behind** pits **first**. It comes out on new tires and laps faster while the car ahead stays out on worn tires. When the car ahead pits one or two laps later, it comes out... behind.

The undercut works if:

$$\\underbrace{(t_{\\text{old}} - t_{\\text{new}}) \\times n_{\\text{laps}}}_{\\text{what it gains on new tires}} > \\text{gap between the two cars}$$

It depends on two things:

1. **The new-tire advantage**: large if there is a lot of degradation, and if the new tire warms up quickly.
2. **The gap**: if the car ahead is 1 s up the road, gaining 1 s is enough.

## The overcut

The opposite: the car behind stays out **longer**. It works when:

- The new tire takes time to warm up (the out-lap is slow).
- Degradation is low (the old tire holds up well).
- The car that pitted comes out in **traffic**.
- With less fuel, the car that stays out goes faster.

<div class="example">

**Undercut in our lab.** On lap 13, the new soft (just fitted) did **94.046 s**. The old soft, on the same lap of the no-stop race, **94.070 s**. The advantage is only **0.024 s per lap**: almost nothing, because our tires barely degrade before the cliff.

With that advantage, gaining 1 s of gap would take $1/0.024 = 42$ laps: **the undercut doesn't work** at RISE with the LC26. It would only work near the cliff (lap 20 on softs), when the old tire loses seconds per lap. Then whoever pits first gains a lot... and whoever stays out can lose everything.

</div>

## What weighs on the real decision

- The pit **window**: when you can stop without coming out in traffic.
- The **safety car** or VSC: a stop under a safety car costs half or less (everyone else is going slowly).
- **What the rivals do**: sometimes you pit to "cover" an undercut from the car behind.
- **Risk**: a slow stop or a mistake on the out-lap.

The strategist keeps all of this in a **race model** updated every lap. It is a job of data, probabilities and quick decisions: very similar to managing a project under uncertainty.
`,
      video: {
        watch: ["When the undercut works.", "When the overcut works.", "The role of the safety car in pit stops."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Open the **Strategy** tab, **Race** mode. Simulate **Soft 18 → Medium 7** and **Soft 20 → Medium 5**.",
          "Compare laps 19 to 22 of each: how much does the new tire gain when the old one approaches the cliff?",
          "Calculate how many undercut laps it would take to recover 2 s in each case.",
          "Write in your notes when you would use an undercut and when an overcut at RISE.",
        ],
      },
      checks: [
        { q: "Advantage of the new soft over the old one on lap 13:", kind: "number", answer: 0.024, tol: 0.005, unit: "s", why: "94.070 − 94.046." },
        { q: "Laps to recover 1 s at 0.024 s/lap:", kind: "number", answer: 42, tol: 2, unit: "", why: "1/0.024 ≈ 42." },
        { q: "The overcut works best when...", kind: "choice", options: ["Degradation is high", "Degradation is low and the new tire is slow to warm up", "It always rains"], answer: 1, why: "The old tire holds up and the new one loses time on the out-lap." },
      ],
      quiz: [
        { q: "An undercut is...", options: ["Pitting later", "Pitting before the rival to beat them on new tires", "Overtaking on the outside", "Not pitting"], answer: 1, why: "The car behind pits first." },
        { q: "A stop under the safety car...", options: ["Costs more", "Costs less", "Is forbidden", "Costs the same"], answer: 1, why: "Everyone else is going slowly." },
        { q: "At RISE, the undercut barely works because...", options: ["The stops are short", "Degradation is very low before the cliff", "There are no pits", "There is a lot of traffic"], answer: 1, why: "0.024 s/lap." },
      ],
      cards: [
        { front: "Undercut", back: "Pit first: works if (t_old − t_new) × laps > gap to the rival." },
        { front: "Overcut", back: "Stay out: works with low degradation, a cold new tire or traffic on exit." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w17-s5",
      title: "Practice: strategy simulator",
      concept: `
## The strategy challenge

A **25-lap** race at RISE with the LC26, a **22 s** stop, and the F1 rule: **at least two different compounds**. Find the fastest strategy.

A strategist's steps:

1. **Model**: with what you know about each compound (pace, wear, cliff), write down an estimate of the total time for 3 or 4 strategies **before** simulating.
2. **Simulation**: simulate the best two or three.
3. **Comparison**: a table with time on track, stops, total, risk.
4. **Decision**: choose one and a plan B.

## Plan B

A good strategy always has alternatives:

- If there is a safety car on lap 8, do you pit?
- If the driver complains about the rears on lap 15, do you bring the stop forward?
- If the rival behind pits first (undercut), do you cover them?

<div class="example">

**How to present the strategy to the team** (in a pre-race meeting):

> "Plan A: medium 13 → soft 12, stop on lap 13 (window 11-15). Estimated total 39:35. Plan B: if there is a safety car between laps 8 and 15, we pit on that lap. Main risk: on the soft, don't go past lap 18-19 of the stint (cliff at around 70 % rear wear)."

Objective, plan, window, alternatives and risks: in five lines. Just like a project manager's report.

</div>
`,
      video: {
        watch: ["How many simulations teams run.", "Who makes the decision during the race.", "How they communicate the plan to the driver."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Write in your notes an estimate of the total time for 3 two-compound strategies (without simulating).",
          "Open the **Strategy** tab, **Race** mode, and simulate the best two.",
          "Compare with your estimate: where were you wrong?",
          "Write plan A, plan B and the risks in five lines.",
        ],
      },
      checks: [
        { q: "The best two-compound strategy we know takes about 39:35 (2375 s). How much longer than medium, no stop?", kind: "number", answer: 19, tol: 0.5, unit: "s", why: "2375.2 − 2356.2 = 19 s: what the two-compound rule costs at RISE." },
      ],
      quiz: [
        { q: "A good strategy plan includes...", options: ["Only plan A", "Plan A, window, plan B and risks", "Nothing written down", "Only the stop lap"], answer: 1, why: "Like a PM report." },
        { q: "If a safety car comes out inside your window...", options: ["You never pit", "Pitting usually pays off (the stop costs less)", "You have to retire", "It doesn't matter"], answer: 1, why: "Cheap stop." },
      ],
      cards: [{ front: "Presenting a strategy", back: "Objective · plan A with window · plan B · risks. Five lines." }],
    },
  ],
  test: [
    { q: "Race time is...", options: ["Fast lap × laps", "Σ laps + stops × stop time", "The average", "Top speed"], answer: 1, why: "Total." },
    { q: "Error of the mean with σ = 0.3 s and 9 laps:", options: ["±0.03 s", "±0.1 s", "±0.3 s", "±2.7 s"], answer: 1, why: "0.3/3." },
    { q: "Each kg of fuel costs the LC26...", options: ["0.0022 s", "0.022 s", "0.22 s", "2.2 s"], answer: 1, why: "Measured." },
    { q: "Lift and coast is used to...", options: ["Overtake", "Save fuel and energy", "Warm the tires", "Brake later"], answer: 1, why: "Saving." },
    { q: "With linear degradation, the maximum gain from one stop is...", options: ["d·N", "d·N²/4", "d/N", "N/d"], answer: 1, why: "At half distance." },
    { q: "At RISE over 25 laps the winner is...", options: ["Soft, no stop", "Medium, no stop", "Two stops", "Hard + soft"], answer: 1, why: "39:16.2." },
    { q: "Soft + soft loses because...", options: ["It is slower on track", "The stop (22 s) costs more than it gains (5.5 s)", "It goes off", "There are no softs"], answer: 1, why: "Balance." },
    { q: "Undercut:", options: ["Pitting before the rival", "Pitting after", "Not pitting", "Overtaking on track"], answer: 0, why: "New tires first." },
    { q: "The undercut works best with...", options: ["Low degradation", "High degradation", "Rain", "More fuel"], answer: 1, why: "Big advantage for the new tire." },
    { q: "The two-compound rule at RISE costs about...", options: ["0 s", "~19 s", "~60 s", "~2 s"], answer: 1, why: "It forces a stop." },
  ],
};

export default content;
