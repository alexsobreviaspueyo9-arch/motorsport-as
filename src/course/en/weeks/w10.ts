import type { WeekContent } from "../../types";

/** Real data: 30-lap stints of the LC26 at RISE with fuel and wear (lab, Dec 24, 2026) */
const SOFT = [94526, 94360, 94290, 94280, 94254, 94256, 94252, 94252, 94252, 94098, 94070, 94072, 94070, 94070, 94068, 94072, 94082, 93950, 93946, 94006, 99274, 94396, 94438, 106592, 113836];
const MED = [94740, 94590, 94524, 94490, 94476, 94466, 94442, 94430, 94428, 94264, 94230, 94224, 94224, 94210, 94204, 94196, 94188, 94034, 93998, 93992, 93986, 93978, 93974, 93964, 93964, 93786, 93786, 93782, 93786, 93806];
const HARD = [94976, 94786, 94748, 94720, 94700, 94678, 94674, 94672, 94668, 94502, 94474, 94468, 94448, 94428, 94426, 94408, 94390, 94218, 94188, 94186, 94178, 94158, 94146, 94126, 94116, 93936, 93924, 93908, 93906, 93894];
const SOFT_RW = [6.9, 10.1, 13.3, 16.5, 19.7, 22.9, 26.1, 29.3, 32.5, 35.8, 39, 42.3, 45.5, 48.8, 52.1, 55.3, 58.6, 62, 65.3, 68.7, 73.3, 76.8, 80.4, 85.4, 91.6];
const MED_RW = [4.7, 6.8, 9, 11.1, 13.3, 15.4, 17.5, 19.7, 21.8, 24, 26.1, 28.3, 30.4, 32.6, 34.7, 36.9, 39, 41.2, 43.3, 45.5, 47.6, 49.8, 51.9, 54.1, 56.2, 58.4, 60.6, 62.8, 64.9, 67.1];
const HARD_RW = [3.4, 4.9, 6.4, 8, 9.5, 11, 12.6, 14.1, 15.6, 17.2, 18.7, 20.2, 21.8, 23.3, 24.8, 26.3, 27.9, 29.4, 30.9, 32.5, 34, 35.5, 37, 38.6, 40.1, 41.6, 43.1, 44.7, 46.2, 47.7];

function lineChart(series: { data: number[]; color: string; label: string }[], lo: number, hi: number, yLabel: string, ticks: number[], fmt: (v: number) => string, clip = true): string {
  const X0 = 60, X1 = 610, Y0 = 20, Y1 = 200, n = 30;
  const x = (i: number) => X0 + (i / (n - 1)) * (X1 - X0);
  const y = (v: number) => Y1 - ((Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo)) * (Y1 - Y0);
  const lines = series.map((s) => `<polyline points="${s.data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}" fill="none" stroke="${s.color}" stroke-width="2"/>` +
    `<text x="${(x(s.data.length - 1) + 4).toFixed(0)}" y="${(y(s.data[s.data.length - 1]) + (clip && s.data[s.data.length - 1] > hi ? 12 : 4)).toFixed(0)}" fill="${s.color}" font-size="11">${s.label}</text>`).join("");
  const grid = ticks.map((t) => `<line x1="${X0}" y1="${y(t).toFixed(0)}" x2="${X1}" y2="${y(t).toFixed(0)}" stroke="#2a2d35"/><text x="${X0 - 6}" y="${(y(t) + 4).toFixed(0)}" fill="#6d7079" font-size="10" text-anchor="end">${fmt(t)}</text>`).join("");
  const xt = [1, 5, 10, 15, 20, 25, 30].map((l) => `<text x="${x(l - 1).toFixed(0)}" y="216" fill="#6d7079" font-size="10" text-anchor="middle">${l}</text>`).join("");
  return `<svg viewBox="0 0 660 232" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">${grid}${lines}${xt}<text x="8" y="14" fill="#9a9ca5" font-size="11">${yLabel}</text><text x="335" y="230" fill="#9a9ca5" font-size="10" text-anchor="middle">lap</text></svg>`;
}

const FIG_DESGASTE = `<figure>${lineChart([
  { data: SOFT_RW, color: "#e76624", label: "soft" },
  { data: MED_RW, color: "#ffc21a", label: "medium" },
  { data: HARD_RW, color: "#e8e9ec", label: "hard" },
], 0, 100, "Rear-left tire wear (%)", [0, 25, 50, 75, 100], (v) => v.toFixed(0))}<figcaption>Rear tire wear over the stint. It grows almost in a straight line: about 3.3 % per lap for the soft, 2.2 % for the medium and 1.5 % for the hard.</figcaption></figure>`;

const toS = (a: number[]) => a.map((v) => v / 1000);
const FIG_TIEMPOS_S = `<figure>${lineChart([
  { data: toS(SOFT), color: "#e76624", label: "soft" },
  { data: toS(MED), color: "#ffc21a", label: "medium" },
  { data: toS(HARD), color: "#e8e9ec", label: "hard" },
], 93.6, 95.2, "Lap time (s)", [93.8, 94.2, 94.6, 95.0], (v) => v.toFixed(1))}<figcaption>30-lap stints on the three compounds (real lab data). The soft is the fastest... until lap 21, when it gives out: a spin and laps of 99 to 114 s (off the top of the chart).</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w10-s1",
      title: "The temperature window",
      concept: `
Last week you saw how a tire grips. This week you see how it **changes** over a race: it heats up, wears and loses grip. It's what decides strategies and what gives race engineers the most work. We start with temperature.

## The window

Racing rubber only grips well within a temperature range: the **operating window**. Outside it, μ drops:

- **Below** (cold): the rubber is hard, it neither deforms nor sticks. The car slides and the driver has no confidence. On top of that, the surface tears into small strips: **graining**.
- **Inside**: maximum grip.
- **Above** (overheated): the rubber gets too soft, loses consistency and degrades **permanently**: the heat "cooks" the compound. In extreme cases, bubbles appear: **blistering**.

The LC26 tire windows:

| Compound | Operating window |
|---|---|
| Soft | 86 - 100 °C |
| Medium | 89 - 102 °C |
| Hard | 92 - 105 °C |

Harder compounds need **more temperature** to work: they are harder to warm up.

## Where the heat comes from

$$\\dot Q_{\\text{in}} = \\underbrace{F \\cdot v_{\\text{sliding}}}_{\\text{friction}} + \\underbrace{\\text{hysteresis}}_{\\text{deformation}} \\qquad \\dot Q_{\\text{out}} = h A (T - T_{\\text{air}}) + \\text{conduction to the asphalt}$$

1. **Friction**: the more the tire slides (more slip angle, more slip ratio), the more heat. An aggressive driver or a car that slides heats the tires more.
2. **Hysteresis**: the rubber deforms with every turn of the wheel; part of that energy turns into heat. More load, more heat.
3. **Cooling**: the air (more at high speed) and the asphalt (if it is cooler than the rubber).

The temperature stabilizes when what goes in equals what goes out.

## What the LC26 telemetry says

On the reference lap (tires already hot, no wear):

- **Fronts**: 77 - 92 °C.
- **Rears**: 88 - 103 °C.

On a long run with fuel (real lab data, soft):

| Lap | Fronts | Rears |
|---|---|---|
| 1 | 84 / 83 °C | 94 / 94 °C |
| 5 | 89 / 87 °C | 107 / 106 °C |
| 10 | 91 / 89 °C | 112 / 111 °C |
| 20 | 91 / 89 °C | 116 / 114 °C |

<div class="example">

**An engineer's reading.** The soft rears pass 100 °C around lap 3 and keep climbing to 116 °C: **15 degrees above the window**. The fronts stay inside (86-100 °C) or slightly below. At RISE, with this setup, the LC26 **overheats the rears**: the exits of the slow corners (traction) and the fast corners punish them. A race engineer would look to bring that temperature down: less sliding at the rear, more rear downforce, a softer differential, or a harder compound.

</div>

## Temperature and pressure go together

As it heats up, the air in the tire expands and the **pressure rises** (gas law: $p/T$ constant at constant volume). That is why teams inflate tires **cold** to a lower pressure than they want hot. A rule of thumb: every 10 °C, the pressure rises by about 3 %. Pressure also changes the contact patch and grip (week 9).

## Tire blankets and the out-lap

To make the tire start close to its window, teams use **tire blankets** in the garage (up to 70 °C in F1). Even so, the **out-lap** is used to finish warming them up. In our stints, the **first lap** is always the slowest (0.2-0.5 s): the tires aren't up to temperature yet.
`,
      video: {
        watch: ["What happens when a tire is cold (graining).", "What happens when it overheats (blistering, thermal degradation).", "Why tire blankets are used."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**, lap **A**, **Tires** group: look at the front and rear **Temperature** chart.",
          "In which parts of the lap does the rear temperature rise? And the front?",
          "Compare the rear temperature on the exits of slow corners (T3, T4, T14) with that on the straights.",
          "Using the long-run table in the lesson: on which lap do the soft rears go past their window?",
        ],
      },
      checks: [
        { q: "What is the upper limit of the LC26 soft's window?", kind: "number", answer: 100, tol: 0, unit: "°C", why: "86-100 °C." },
        { q: "On the soft long run, what temperature do the rears reach on lap 20?", kind: "number", answer: 116, tol: 2, unit: "°C", why: "116 °C: 16 degrees above the window." },
        { q: "How much slower is the first lap of the soft stint than the fifth?", kind: "number", answer: 0.27, tol: 0.03, unit: "s", why: "94.526 − 94.254 = 0.27 s: the tires weren't up to temperature yet." },
        { q: "If a tire works well above its window for a long time...", kind: "choice", options: ["It gains grip", "It loses grip permanently (thermal degradation) and can blister", "Nothing happens", "It cools down"], answer: 1, why: "The heat cooks the compound." },
      ],
      quiz: [
        { q: "Below the window, the tire...", options: ["Grips more", "Is hard, grips little and can grain", "Blisters", "Wears less and grips more"], answer: 1, why: "Graining." },
        { q: "Above the window, the tire...", options: ["Grips more", "Degrades permanently and can blister", "Cools down", "Nothing"], answer: 1, why: "Blistering and thermal degradation." },
        { q: "Two sources of tire heat:", options: ["Friction and hysteresis", "Only engine and brakes", "Sun and wind", "Pressure and color"], answer: 0, why: "Sliding and deforming." },
        { q: "As it heats up, the tire pressure...", options: ["Drops", "Rises", "Doesn't change", "Disappears"], answer: 1, why: "p/T constant." },
      ],
      cards: [
        { front: "LC26 temperature windows", back: "Soft 86-100 °C · medium 89-102 °C · hard 92-105 °C." },
        { front: "Graining and blistering", back: "Graining: cold rubber tears into strips. Blistering: bubbles from overheating." },
        { front: "Sources of tire heat", back: "Friction (sliding) and hysteresis (deformation). It is cooled by the air and the asphalt." },
        { front: "LC26 at RISE, soft stint", back: "Rears at 107 °C on lap 5 and 116 °C on lap 20: above the window." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w10-s2",
      title: "Wear and degradation",
      concept: `
Two words that seem the same but aren't:

- **Wear**: the rubber that is lost. The tire is left with less tread thickness.
- **Degradation**: the loss of **performance** (lap time) over the stint. It can come from wear, but also from temperature (cooked rubber) or graining.

A tire can wear a lot and degrade little, or the other way around.

## Wear, measured

${FIG_DESGASTE}

In our lab, wear grows almost **in a straight line**. With the real data:

| Compound | Rears (%/lap) | Fronts (%/lap) |
|---|---|---|
| Soft | ~3.3 | ~2.1 |
| Medium | ~2.2 | ~1.4 |
| Hard | ~1.5 | ~1.0 |

Note: the **rears wear more** than the fronts (50 % more). They are the driven wheels: they put down traction on every exit, and they are also hotter.

A linear model works for prediction:

$$W(n) \\approx W_0 + w \\cdot n$$

where $w$ is the wear per lap and $n$ the number of laps.

## Degradation: gradual and the cliff

In reality, degradation has two phases:

1. **Gradual**: the tire loses a few hundredths per lap (in F1, typically 0.03 - 0.15 s/lap depending on compound and track).
2. **Cliff**: beyond a certain level of wear, grip collapses suddenly. The driver loses seconds per lap and the car becomes undriveable.

In our simulator, the tire model **keeps grip almost intact** until wear is very high, and then it collapses. Look at the soft stint:

| Lap | Rear wear | Time | |
|---|---|---|---|
| 18 | 62 % | 93.950 s | Normal |
| 19 | 65 % | 93.946 s | Normal |
| 20 | 69 % | 94.006 s | Starting to show |
| **21** | **73 %** | **99.274 s** | **Spin**: invalid lap |
| 24 | 85 % | 106.6 s | The car can't hold on |
| 25 | 92 % | 113.8 s | |

**The soft's cliff arrives around 70 % rear wear**, on lap 20-21. From there on, staying out means losing 5-20 seconds per lap.

## The fuel effect: the lap-time trap

Look at the lap-time chart in the next session: the times **go down** over the stint! Are the tires getting better? No: the car **loses weight** as it burns fuel.

The LC26 burns about **1.26 kg per lap** at RISE. A classic F1 rule: **every 10 kg costs about 0.3 s per lap** (0.03 s/kg). In our data, the medium stint drops from 94.59 s (lap 2, 36 kg) to 93.79 s (lap 28, 3 kg): 0.8 s for 33 kg, i.e. about **0.024 s/kg**.

That is why, to measure true degradation, you have to **correct for fuel**:

$$t_{\\text{corrected}}(n) = t(n) + k_{\\text{fuel}} \\cdot (m_{\\text{fuel}}(0) - m_{\\text{fuel}}(n))$$

<div class="example">

**Correcting the medium stint.** Lap 2: 94.590 s with 36.1 kg. Lap 28: 93.782 s with 3.3 kg. Correcting with 0.024 s/kg:

$$t_{28,\\text{corr}} = 93.782 + 0.024 \\times (36.1 - 3.3) = 93.782 + 0.787 = 94.569\\ \\text{s}$$

Practically the same as lap 2: **the medium barely degrades** in 28 laps (until its cliff, which still hasn't arrived at 63 % rear wear).

</div>
`,
      video: {
        watch: ["The difference between wear and degradation.", "Why lap times drop at the start of a race (fuel).", "What the tire cliff is."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Open the **Strategy** tab and choose **Long run**.",
          "Run a **12-lap** stint on **mediums** (it takes about 70 seconds).",
          "In the results table, look at the time, wear and fuel for each lap.",
          "Work out the rear wear per lap and correct the lap 12 time for fuel (0.024 s/kg). Does the medium degrade?",
        ],
      },
      checks: [
        { q: "On your medium stint, how much does the rear-left wear per lap? (approximate)", kind: "number", answer: 2.2, tol: 0.3, unit: "%/lap", why: "About 2.1-2.2 % per lap." },
        { q: "How much fuel does the LC26 burn per lap?", kind: "number", answer: 1.26, tol: 0.05, unit: "kg", why: "1.26 kg per lap." },
        { q: "At about what rear wear does the soft's cliff arrive?", kind: "number", answer: 70, tol: 5, unit: "%", why: "Around 70 % (lap 20-21): a spin on lap 21." },
        { q: "Lap times drop over a stint. The most likely reason is...", kind: "choice", options: ["The tires get better", "The car loses weight as it burns fuel", "The driver learns", "An error"], answer: 1, why: "≈0.024 s/kg in our data." },
      ],
      quiz: [
        { q: "Wear vs degradation:", options: ["They're the same", "Wear = rubber lost; degradation = performance lost", "Degradation = rubber lost", "Neither exists"], answer: 1, why: "They can happen separately." },
        { q: "F1 rule of thumb for fuel:", options: ["0.003 s/kg", "~0.03 s/kg", "0.3 s/kg", "3 s/kg"], answer: 1, why: "10 kg ≈ 0.3 s/lap." },
        { q: "What is the cliff?", options: ["A corner", "The moment grip collapses due to wear", "The fastest lap", "The start"], answer: 1, why: "Seconds per lap." },
        { q: "Why do the LC26 rears wear more?", options: ["They're smaller", "They're the driven wheels and run hotter", "Because of the color", "They don't"], answer: 1, why: "Traction on every exit." },
      ],
      cards: [
        { front: "LC26 wear per lap at RISE (rears)", back: "Soft ~3.3 % · medium ~2.2 % · hard ~1.5 %. Fronts, a third less." },
        { front: "Soft cliff", back: "Around 70 % rear wear (lap 20-21): a spin and laps of 99-114 s." },
        { front: "Fuel effect", back: "≈ 0.024-0.03 s per kg. LC26: 1.26 kg/lap." },
        { front: "Fuel-corrected lap time", back: "t_corr(n) = t(n) + k · (m(0) − m(n))" },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w10-s3",
      title: "Compounds: soft, medium and hard",
      concept: `
Teams have several tire **compounds**: different rubber recipes. The general rule is simple: **the softer, the more grip and the shorter it lasts**. Choosing which one and when is the basis of every strategy.

## The LC26 compounds

| | Soft | Medium | Hard |
|---|---|---|---|
| Grip | The most | Intermediate | The least |
| Temperature window | 86-100 °C | 89-102 °C | 92-105 °C |
| Tread life (relative, model constant) | 1× | 1.75× | 2.5× |
| Rear wear at RISE | ~3.3 %/lap | ~2.2 %/lap | ~1.5 %/lap |

## Pace: how much faster each one is

${FIG_TIEMPOS_S}

Comparing laps with the **same fuel** (the same lap from each stint):

| Lap | Soft | Medium | Hard | Soft − medium | Medium − hard |
|---|---|---|---|---|---|
| 5 | 94.254 | 94.476 | 94.700 | −0.22 s | −0.22 s |
| 15 | 94.068 | 94.204 | 94.426 | −0.14 s | −0.22 s |

Each compound step is worth about **two tenths per lap** at RISE.

## How long each one lasts

With linear wear and the cliff around 70 % at the rear:

$$n_{\\text{max}} \\approx \\frac{70 - W_0}{w}$$

| Compound | Laps until the cliff (approx.) |
|---|---|
| Soft | ~20 |
| Medium | ~31 |
| Hard | ~45 |

<div class="example">

**Which is better for a 25-lap race?** With no stops:

- **Soft**: impossible. It reaches the cliff on lap 20-21. The last 4-5 laps would cost 20-40 seconds.
- **Medium**: reaches the end with 56 % rear wear, no cliff. About 0.2 s per lap slower than the soft.
- **Hard**: gets there with plenty to spare (40 %), but 0.2 s per lap slower than the medium: about 5 s more over the race.

And with one stop? If stopping costs 22 seconds, is it worth running softs twice? Two tenths per lap over 25 laps is **5 seconds**: much less than the 22 of the stop. **In this race, the medium with no stop is the fastest strategy.** You'll check it with the strategy simulator in week 17.

</div>

## How teams choose

In real F1, Pirelli brings 3 compounds to each race (from a range of 5-6) and the rules require using at least two different ones in a dry race. Pirelli summarizes it like this for a high-degradation track (Barcelona 2025): a bit over 20 laps on the soft and 30 or more on the medium. Our LC26 at RISE gives almost the same. Teams decide based on:

1. **The pace** of each compound (long runs in free practice).
2. **Degradation** and where the cliff is.
3. **Track temperature** (a hot track pushes the soft compounds toward their upper limit).
4. **Track position** and what rivals do (week 17).

## Setup and tires

The engineer can **look after** the tires with the car:

- **Less sliding** at the rear (softer differential, more rear downforce) → lower rear temperature and wear.
- **Pressures**: more pressure = smaller contact patch = more temperature in the center.
- **Camber** and **toe**: change where the contact patch works and how much the wheel scrubs.
- **The driver**: managing (lifting earlier, smoother on the throttle) costs time per lap but extends the stint.
`,
      video: {
        watch: ["The range of compounds (C1 to C6) and the colors.", "The rule of using two compounds in the race.", "How track temperature has an effect."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Open the **Strategy** tab, **Long run** mode.",
          "Run a **10-lap** stint on **softs** and another **10-lap** stint on **hards**.",
          "Compare lap 5 of each: how many tenths are there between the two compounds?",
          "Compare the rear wear on lap 10 and work out how many laps each would last until 70 %.",
        ],
      },
      checks: [
        { q: "How much faster is the soft than the hard with the same fuel (lap 5)?", kind: "number", answer: 0.45, tol: 0.06, unit: "s", why: "94.254 vs 94.700: about 0.45 s (two compound steps)." },
        { q: "With 3.3 %/lap and 4 % initial wear, how many laps does the soft last until 70 %?", kind: "number", answer: 20, tol: 1, unit: "laps", why: "(70 − 4)/3.3 = 20 laps." },
        { q: "With 2.2 %/lap and 3 % initial wear, how many for the medium?", kind: "number", answer: 30, tol: 1.5, unit: "laps", why: "(70 − 3)/2.2 ≈ 30 laps." },
        { q: "25-lap race, 22 s stop. Which strategy is fastest?", kind: "choice", options: ["Soft with no stop", "Medium with no stop", "Two soft stints (one stop)"], answer: 1, why: "The soft doesn't make it; two soft stints gain ~5 s on track but lose 22 s in the stop." },
      ],
      quiz: [
        { q: "The softer the compound...", options: ["Less grip and lasts longer", "More grip and doesn't last as long", "The same", "More grip and lasts longer"], answer: 1, why: "The general rule." },
        { q: "One compound step at RISE is worth about...", options: ["0.02 s", "0.2 s", "2 s", "Nothing"], answer: 1, why: "Two tenths per lap." },
        { q: "Harder compounds need...", options: ["Less temperature", "More temperature", "The same", "They don't heat up"], answer: 1, why: "Higher windows." },
        { q: "In F1, in a dry race you must use at least...", options: ["1 compound", "2 different compounds", "3", "None"], answer: 1, why: "A sporting regulations rule." },
      ],
      cards: [
        { front: "LC26 compounds: tread life", back: "Soft 1× · medium 1.75× · hard 2.5× (softer = more grip and less life)." },
        { front: "Pace difference between compounds at RISE", back: "≈ 0.2 s per lap per step." },
        { front: "Laps until the cliff at RISE", back: "Soft ~20 · medium ~31 · hard ~45." },
        { front: "Maximum laps on a compound", back: "n ≈ (W_cliff − W₀) / w" },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w10-s4",
      title: "Practice: long runs",
      concept: `
On F1 free practice Fridays, teams devote almost an entire hour to **long runs**: 10-15 consecutive laps with lots of fuel, simulating the race. It's the most important session for strategy. Today you do yours.

## How a long run is analyzed

1. **Remove the odd laps**: the out-lap, laps in traffic, laps with a mistake or invalid laps.
2. **Correct for fuel**: to separate the effect of weight from the effect of the tires.
3. **Fit a straight line** to the corrected times: the slope is the **degradation** in s/lap.

$$t_{\\text{corr}}(n) \\approx t_0 + d \\cdot n$$

4. **Look at wear and temperatures**: is the cliff approaching? Are the tires in their window?
5. **Compare compounds**: average pace and degradation of each.

## Calculating the slope

With two points (or better, with many and a linear regression):

$$d = \\frac{t_{\\text{corr}}(n_2) - t_{\\text{corr}}(n_1)}{n_2 - n_1}$$

<div class="example">

**The soft stint, corrected** (0.024 s/kg, 36.1 kg of fuel on lap 2):

| Lap | Time | Fuel | Corrected |
|---|---|---|---|
| 2 | 94.360 | 36.1 | 94.360 |
| 10 | 94.098 | 26.0 | 94.340 |
| 19 | 93.946 | 14.7 | 94.460 |

Degradation from lap 2 to 19: $(94.460 - 94.360)/17 = 0.006$ s/lap. Almost nothing... until the cliff on lap 21.

</div>

## What the team learns

With the stints on all three compounds, the strategy engineer can write a **lap-time model** for the race:

$$t(n) = t_{\\text{base}} + \\Delta_{\\text{compound}} + d_{\\text{compound}} \\cdot n_{\\text{tire}} - k_{\\text{fuel}} \\cdot n_{\\text{race}} \\cdot q + \\text{cliff}$$

where $q$ is the consumption per lap. With that model they can compare strategies without running the race: you'll do it in week 17.

## Setups are also tested on long runs

A setup that is faster over one lap can be **worse in the race** if it heats or wears the tires more. That is why teams also compare setups on long runs. In week 12 you'll do it with the Mechanical engineer.
`,
      video: {
        watch: ["How they clean up the lap times (laps in traffic, mistakes).", "How they compare the teams' pace.", "How they estimate the degradation of each compound."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Open the **Strategy** tab, **Long run** mode, and run a **24-lap** stint on **softs** (about 3 minutes).",
          "In the table, find the cliff: on which lap does the time shoot up? With what rear wear?",
          "Correct laps 2, 10 and 19 for fuel and work out the degradation before the cliff.",
          "Look at the rear temperature: on which lap do they leave the window (100 °C)?",
          "Press **View in the viewer**: compare the first and last laps of the stint. Where does the car lose time on worn-out tires?",
        ],
      },
      checks: [
        { q: "On which lap does the soft's cliff arrive?", kind: "number", answer: 21, tol: 1, unit: "", why: "On lap 21 (with ~73 % rear wear): a spin." },
        { q: "Soft degradation from lap 2 to 19, corrected for fuel:", kind: "number", answer: 0.006, tol: 0.006, unit: "s/lap", why: "≈0.006 s/lap: almost nothing before the cliff." },
        { q: "What does the car do in the last laps on worn-out softs? (look at the viewer)", kind: "choice", options: ["The same as before", "Oversteers: the rears don't grip, especially on the exits", "Understeers more", "Goes faster"], answer: 1, why: "Average oversteer goes from 0.05 to 7-13: the rear axle, the most worn, lets go." },
      ],
      quiz: [
        { q: "The steps to analyze a long run are...", options: ["Look at the best time", "Clean up laps, correct for fuel, fit a line, look at wear and temperatures", "Count laps", "Ask the driver"], answer: 1, why: "Five steps." },
        { q: "The slope of the corrected times is...", options: ["The consumption", "The degradation (s/lap)", "The wear", "The speed"], answer: 1, why: "t_corr ≈ t₀ + d·n." },
        { q: "Why test setups on long runs?", options: ["To fill free time", "Because a setup that's fast over one lap may wear the tires more", "There's no need", "Because of the rules"], answer: 1, why: "The race is long." },
      ],
      cards: [
        { front: "Analyzing a long run", back: "Clean up laps → correct for fuel → straight line (degradation) → wear and temperatures → compare compounds." },
        { front: "Lap-time model for strategy", back: "t = base + Δcompound + d·n_tire − k·consumption·n_race + cliff." },
        { front: "Worn-out softs on the LC26", back: "Oversteer: the rear axle (the most worn) loses grip." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w10-s5",
      title: "Tire test",
      concept: `
You close the two weeks on tires. Today you review, and you run a stint on a compound you haven't tested in depth yet to lock in the ideas.

## Summary of the two weeks

**How it grips (week 9):**

- Contact patch $A \\approx F_z / p$. Adhesion and hysteresis.
- Slip angle α: without it there is no lateral force. Front > rear = understeer.
- Slip ratio κ: optimum ±0.05-0.15; −1 is a lockup.
- Pacejka: linear zone, peak and sliding.
- Load transfer $m a h / t$ and load sensitivity.

**How it changes (week 10):**

- Temperature window (soft 86-100, medium 89-102, hard 92-105 °C). Cold: graining. Overheated: degradation and blistering.
- Almost linear wear: 3.3 / 2.2 / 1.5 % per lap (rears).
- Small gradual degradation and a cliff around 70 % rear wear.
- Fuel: 1.26 kg/lap, ~0.024 s/kg.
- Compounds: ~0.2 s per step.

## What a tire engineer does over a weekend

1. **Before**: choose the starting pressures and cambers based on the forecast temperature.
2. **Practice**: short runs (one-lap pace) and long runs (degradation). Measure temperatures and wear when the car returns to the garage.
3. **Qualifying**: prepare the tires (out-lap) so they are in the window right on the fast lap.
4. **Race**: watch wear and temperatures lap by lap, and warn the strategist when the cliff is approaching.

<div class="example">

**Interview question.** *“On the long run, the driver says the car is oversteering more and more. What do you look at?”*

Rear temperature (above the window?), rear wear (close to the cliff?), fuel-corrected lap times (is there real degradation?), the balance on corner exit and the rear slip ratio (more wheelspin?). With that you decide whether it's a tire problem (management, compound) or a setup problem (more rear downforce, differential).

</div>
`,
      video: {
        watch: ["How tires are prepared and fitted at the track.", "How pressures and blankets are controlled.", "What data the technicians measure when the car comes back."],
      },
      practice: {
        kind: "strategy",
        steps: [
          "Open the **Strategy** tab, **Long run** mode, and run a **20-lap** stint on **hards**.",
          "Work out the wear per lap, the fuel-corrected degradation and how many laps it would last until 70 % at the rear.",
          "Compare with what you know about the soft and the medium: write a table in your notes with the three compounds (pace, wear, life).",
          "Take the **week test**.",
        ],
      },
      checks: [
        { q: "Hard rear wear per lap:", kind: "number", answer: 1.5, tol: 0.2, unit: "%/lap", why: "≈1.5 % per lap." },
        { q: "Laps until 70 % on the hard (initial wear ~3 %):", kind: "number", answer: 45, tol: 3, unit: "laps", why: "(70 − 3)/1.5 ≈ 45 laps: more than the whole fuel tank (30 laps)." },
        { q: "At what average temperature do the hard rears run from lap 10 on?", kind: "number", answer: 115, tol: 3, unit: "°C", why: "114-117 °C: above its window (92-105 °C) as well." },
      ],
      quiz: [
        { q: "The LC26 medium's window is...", options: ["70-80 °C", "89-102 °C", "120-130 °C", "50-60 °C"], answer: 1, why: "89-102 °C." },
        { q: "When does the cliff arrive in our simulator?", options: ["At 10 % wear", "Around 70 % rear wear", "Never", "At 100 %"], answer: 1, why: "For the soft, on lap 20-21." },
        { q: "A tire engineer in the race...", options: ["Changes the tires personally", "Watches wear and temperatures and warns the strategist", "Drives", "Does nothing"], answer: 1, why: "Warns about the cliff." },
      ],
      cards: [
        { front: "Tire summary II", back: "Temperature window · linear wear · cliff ~70 % · fuel 0.024 s/kg · 0.2 s per compound." },
        { front: "LC26 hard at RISE", back: "~1.5 %/lap rear, ~45 laps until the cliff, 0.2 s/lap slower than the medium." },
      ],
    },
  ],
  test: [
    { q: "Below the temperature window, the tire...", options: ["Grips more", "Grips little and can grain", "Blisters", "Nothing"], answer: 1, why: "Graining." },
    { q: "The LC26 soft's window:", options: ["86-100 °C", "60-70 °C", "110-120 °C", "92-105 °C"], answer: 0, why: "86-100 °C." },
    { q: "Wear vs degradation:", options: ["The same", "Rubber lost vs performance lost", "The other way around", "Neither"], answer: 1, why: "They can happen separately." },
    { q: "Per lap at RISE, the LC26 burns...", options: ["0.1 kg", "1.26 kg", "5 kg", "12 kg"], answer: 1, why: "1.26 kg." },
    { q: "Each kg of fuel costs about...", options: ["0.0024 s", "0.024 s", "0.24 s", "2.4 s"], answer: 1, why: "≈0.024 s/kg." },
    { q: "Why do lap times drop over a stint?", options: ["Better tires", "Less fuel", "More air", "An error"], answer: 1, why: "The car weighs less." },
    { q: "The soft's cliff at RISE arrives on lap...", options: ["5", "~21", "40", "Never"], answer: 1, why: "With ~73 % rear wear." },
    { q: "One compound step is worth...", options: ["0.02 s", "0.2 s", "2 s", "Nothing"], answer: 1, why: "≈0.2 s/lap." },
    { q: "25-lap race, 22 s stop: the fastest is...", options: ["Soft with no stop", "Medium with no stop", "Soft + soft", "Hard + hard"], answer: 1, why: "The soft doesn't make it; stopping costs more than it gains." },
    { q: "The slope of the fuel-corrected times is...", options: ["The wear", "The degradation", "The consumption", "The speed"], answer: 1, why: "s/lap." },
  ],
};

export default content;
