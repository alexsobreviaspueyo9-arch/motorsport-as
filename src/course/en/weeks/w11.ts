import type { WeekContent } from "../../types";
import { FIG_BAL_T3, FIG_OS_T4 } from "../figs2";

const FIG_US_OS = `<figure><svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<defs><marker id="b11a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#9a9ca5"/></marker></defs>
<text x="105" y="20" fill="#e8e9ec" text-anchor="middle">Neutral</text>
<path d="M40,230 Q40,90 170,60" fill="none" stroke="#9a9ca5" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M40,230 Q40,90 170,60" fill="none" stroke="#ffc21a" stroke-width="2.5"/>
<text x="105" y="245" fill="#9a9ca5" font-size="11" text-anchor="middle">follows the line</text>
<text x="320" y="20" fill="#e8e9ec" text-anchor="middle">Understeer</text>
<path d="M255,230 Q255,90 385,60" fill="none" stroke="#9a9ca5" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M255,230 Q262,120 395,100" fill="none" stroke="#e76624" stroke-width="2.5"/>
<text x="320" y="245" fill="#9a9ca5" font-size="11" text-anchor="middle">the nose runs wide</text>
<text x="535" y="20" fill="#e8e9ec" text-anchor="middle">Oversteer</text>
<path d="M470,230 Q470,90 600,60" fill="none" stroke="#9a9ca5" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M470,230 Q468,80 580,40" fill="none" stroke="#e05a7a" stroke-width="2.5"/>
<text x="535" y="245" fill="#9a9ca5" font-size="11" text-anchor="middle">the rear steps out</text>
</svg><figcaption>Dashed gray: the line the driver wants. Color: the line the car actually takes. In understeer it turns less than the steering asks for; in oversteer it turns more.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w11-s1",
      title: "Understeer and oversteer",
      concept: `
"The car won't turn" and "the rear is getting away from me" are the two phrases a race engineer hears most. The first is **understeer**; the second, **oversteer**. This week you learn to see them in the data, to say **where** and **why** they happen, and to separate what is the car's fault from what is the driver's.

## The definitions

${FIG_US_OS}

- **Understeer**: the **front** tires reach their limit before the rears. The car turns less than the steering asks for; the nose "pushes" wide.
- **Oversteer**: the **rear** tires reach their limit first. The car turns more than the steering asks for; the rear steps out. If it is not corrected, it spins.
- **Neutral**: both axles reach the limit at the same time. It is the fastest, but also the most delicate.

## In slip angles

Remember from week 9: to produce lateral force, each tire needs a **slip angle** α. If the fronts need more angle than the rears ($\\alpha_F > \\alpha_R$), the car understeers; if it is the other way round, it oversteers.

$$\\alpha_F > \\alpha_R \\Rightarrow \\text{understeer} \\qquad \\alpha_F < \\alpha_R \\Rightarrow \\text{oversteer}$$

In T3 of the reference lap, at the apex: $\\alpha_F = 7.0°$ and $\\alpha_R = 3.1°$. **The LC26 understeers in T3.**

## Why a race car is set up with a little understeer

Understeer is **stable**: if the driver overdoes it, the car goes straight on and loses time, but it does not spin. Oversteer is **unstable**: if the driver overdoes it, the car turns more and more, and the spin arrives within tenths of a second. That is why:

- Almost all road cars understeer a lot, on purpose.
- Race cars are set up **slightly** understeery, and the fastest drivers can handle a more neutral car, or even one with a little oversteer on corner entry (it turns in better).

## The lab's balance channels

The LC26 logger records two channels, from 0 to 100 %:

- **understeer**: how far the fronts are past their peak grip **while the rears still hold on**.
- **oversteer**: the same, the other way round.

They only light up **near the limit**: if the tires are below 85 % of their peak, they read 0 even if there is some difference between axles. They are a "telltale" of which axle is in charge at each moment.

<div class="example">

**The whole reference lap.** Understeer above 30 % in T3 (1300 m), T4 (2350-2400 m), at the end of T6-7 (3400 m) and in the linked corners T8-13 (4250-4300 m). Oversteer only in two short peaks: the exit of T4 when the driver opens the throttle (2407 m, 38 %) and the apex of T14 (4993 m, 40 %). **Diagnosis: a car that understeers in slow corners, with two moments of traction oversteer.**

</div>
`,
      video: {
        watch: ["Which axle loses grip in each case.", "Why oversteer is unstable.", "How the driver corrects each one (countersteer, lifting)."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Open **Case 4**, lap **A**, group **Balance and aero**: find the peaks of the **Understeer** and **Oversteer** channels over the whole lap.",
          "Note in which corners understeer shows up and in which ones oversteer does.",
          "Now look at lap **B** (the Student driver overshoots the entry of T4 and T14). Does the understeer on the exit of T4 change?",
          "Look at the front and rear slip angles at the apex of T3 (Tires group): which one is larger?",
        ],
      },
      checks: [
        { q: "At the apex of T3, what is the front α?", kind: "number", answer: 7.0, tol: 0.3, unit: "°", why: "7.0° at the front versus 3.1° at the rear: understeer." },
        { q: "Which axle is in charge in T3 of the reference lap?", kind: "choice", options: ["The front: understeer", "The rear: oversteer", "Neither: neutral"], answer: 0, why: "α_F > α_R and the understeer channel reaches 57 %." },
        { q: "Where does the oversteer peak on the exit of T4 appear? (distance)", kind: "number", answer: 2407, tol: 15, unit: "m", why: "At 2407 m, right as the throttle opens: traction oversteer." },
        { q: "In Case 4 (overshot entry), the average understeer on the exit of T4...", kind: "choice", options: ["Goes down", "Goes up (from 17 % to 28 %)", "Disappears"], answer: 1, why: "Entering too fast loads the fronts beyond their limit." },
      ],
      quiz: [
        { q: "Understeer is...", options: ["The rears lose grip first", "The fronts lose grip first", "Braking late", "Going slowly"], answer: 1, why: "The nose runs wide." },
        { q: "Why is oversteer dangerous?", options: ["It is slower", "It is unstable: the car turns more and more", "It wears the brakes", "It isn't"], answer: 1, why: "A spin in tenths of a second." },
        { q: "α_F > α_R means...", options: ["Oversteer", "Understeer", "Neutral", "Lock-up"], answer: 1, why: "The fronts need more angle." },
        { q: "The lab's understeer/oversteer channels read 0...", options: ["Always", "Far from the limit (below 85 % of peak)", "Only on straights", "Never"], answer: 1, why: "They are limit telltales." },
      ],
      cards: [
        { front: "Understeer", back: "The fronts reach the limit first (α_F > α_R). Stable: the car goes straight on." },
        { front: "Oversteer", back: "The rears reach the limit first (α_F < α_R). Unstable: it spins if not corrected." },
        { front: "LC26 balance at RISE", back: "Understeers in slow corners (T3 57 %), with traction oversteer peaks on the exit of T4 and in T14." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w11-s2",
      title: "Steering, yaw and lateral acceleration",
      concept: `
The lab's balance channels are convenient, but a real car does not have them: nobody measures "how much it understeers". The engineer **calculates** it from three channels that every car does have: **steering**, **yaw rate** and **lateral acceleration**. Today you learn how.

## The steering you would need without sliding

If the tires did not slip, to follow a corner of radius $R$ with a wheelbase $L$, the front wheels would have to turn by an angle:

$$\\delta_{\\text{Ackermann}} = \\frac{L}{R} \\quad (\\text{in radians})$$

With slip, the driver has to steer **more** or **less** depending on which axle slips more:

$$\\boxed{\\delta = \\frac{L}{R} + (\\alpha_F - \\alpha_R)}$$

This is **the balance equation**. If $\\alpha_F - \\alpha_R > 0$, the driver needs more steering than the geometric angle: understeer.

<div class="example">

**T3, with real numbers.** At the apex: 61 km/h (16.9 m/s) and 1.6 g (15.7 m/s²). The radius comes from $a_y = v^2/R$:

$$R = \\frac{v^2}{a_y} = \\frac{16.9^2}{15.7} = 18.2\\ \\text{m}$$

The geometric angle: $\\delta_A = 3.4/18.2 = 0.187$ rad $= 10.7°$.

The recorded steering: 76.5 % of full lock. On the LC26, full lock is 19.3° at the wheel, so $\\delta = 0.765 \\times 19.3 = 14.8°$.

Difference: $14.8 - 10.7 = 4.1°$. And $\\alpha_F - \\alpha_R = 7.0 - 3.1 = 3.9°$. **It adds up**: the driver steers 4° extra because the fronts slip 4° more than the rears.

</div>

${FIG_BAL_T3}

## Yaw rate

**Yaw** is the car's rotation around its vertical axis. If the car follows a corner of radius $R$ at speed $v$, the "ideal" yaw rate is:

$$r = \\frac{v}{R} = \\frac{a_y}{v}$$

In T3: $r = 16.9/18.2 = 0.93$ rad/s $= 53$ °/s. The recorded yawRate channel: 54 °/s. It adds up again.

What is useful is comparing the **actual** yaw rate with the one the steering would ask for:

- Actual yaw rate **lower** than the steering's → the car turns less than the driver asks: **understeer**.
- Actual yaw rate **higher** → it turns more: **oversteer**. If the yaw rate also shoots up without the steering moving, the car is starting to spin.

## The understeer gradient

If you plot steering against lateral acceleration over many corners, you get almost a straight line:

$$\\delta = \\frac{L}{R} + K \\cdot a_y$$

The slope $K$ (in degrees per g) is the **understeer gradient**. $K > 0$: understeery. $K = 0$: neutral. $K < 0$: oversteery. It is the number an engineer uses to sum up a car's balance after an afternoon of testing.
`,
      video: {
        watch: ["The Ackermann angle L/R.", "How the understeer gradient is measured in a constant-radius test.", "What positive, zero and negative K mean."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**, lap **A**. Go to the apex of **T14** (minimum speed around 4990 m).",
          "Read the speed, the lateral acceleration and the steering (Driving group) at that point.",
          "Calculate R, the geometric angle L/R (L = 3.4 m) and compare it with steering × 19.3°.",
          "Calculate the ideal yaw rate v/R and compare it with the yaw rate channel.",
        ],
      },
      checks: [
        { q: "T14: 78 km/h and 1.5 g at the apex. What is R?", kind: "number", answer: 32, tol: 2, unit: "m", hint: "v = 21.7 m/s; a_y = 1.5 × 9.81", why: "21.7²/14.7 ≈ 32 m." },
        { q: "With R = 32 m and L = 3.4 m, what is the geometric angle?", kind: "number", answer: 6.1, tol: 0.3, unit: "°", why: "3.4/32 = 0.106 rad = 6.1°." },
        { q: "Ideal yaw rate in T14:", kind: "number", answer: 39, tol: 3, unit: "°/s", why: "21.7/32 = 0.68 rad/s ≈ 39 °/s (the channel reads about 35: it turns a bit less, a little understeer)." },
        { q: "If the driver needs more steering than the geometric angle, the car...", kind: "choice", options: ["Oversteers", "Understeers", "Is neutral"], answer: 1, why: "δ − L/R = α_F − α_R > 0." },
      ],
      quiz: [
        { q: "The balance equation is...", options: ["δ = L/R + (α_F − α_R)", "δ = v/R", "δ = μ g", "δ = L·R"], answer: 0, why: "Geometry plus the slip angle difference." },
        { q: "The ideal yaw rate is...", options: ["v·R", "v/R", "R/v", "a_y·v"], answer: 1, why: "r = v/R = a_y/v." },
        { q: "An understeer gradient K > 0 means...", options: ["Oversteery", "Understeery", "Neutral", "No data"], answer: 1, why: "More steering for every g." },
        { q: "Yaw rate shooting up without the steering moving:", options: ["Understeer", "Start of a spin (oversteer)", "Normal", "Braking"], answer: 1, why: "The car is turning on its own." },
      ],
      cards: [
        { front: "Balance equation", back: "δ = L/R + (α_F − α_R)" },
        { front: "Ideal yaw rate", back: "r = v/R = a_y/v" },
        { front: "Understeer gradient", back: "δ = L/R + K·a_y. K > 0 understeery, K < 0 oversteery." },
        { front: "T3 in numbers", back: "R 18 m · geometric δ 10.7° · steering 14.8° · α_F − α_R 3.9°." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w11-s3",
      title: "Balance by phase",
      concept: `
"The car understeers" is not enough. An engineer always asks **where**: on entry, at the apex or on exit? Each phase has different causes and different fixes.

## The three phases

| Phase | What happens | Load transfer | Typical causes of imbalance |
|---|---|---|---|
| **Entry** (braking and turning) | The driver gradually releases the brake | **Forward** | Brake bias, entry differential, trail braking |
| **Apex** (off the pedals, or nearly) | Minimum speed, maximum steering | Lateral | Anti-roll bars, springs, aero balance, compound |
| **Exit** (accelerating) | The driver opens the throttle | **Rearward** | Exit differential, traction, throttle too early |

The intuition:

- **Entry**: under braking, the front axle is loaded and the rear is unloaded. The fronts have more grip and the rears less: a tendency to **oversteer** on entry. If the brake bias is too far rearward, the rears brake too much and the rear steps out.
- **Apex**: the car's "pure" balance: anti-roll bars, springs and aerodynamics.
- **Exit**: under acceleration, engine torque goes through the rears and eats into their lateral grip (friction circle, week 3). A tendency to **oversteer** under hard throttle; to **understeer** if the differential locks a lot and pushes the car straight.

## The LC26 by phase

${FIG_OS_T4}

With the reference lap's balance channels, by phase (average of the channel in each phase):

| Corner | Entry | Apex | Exit |
|---|---|---|---|
| T3 | under. 0 % | **under. 57 %** | under. 0 % |
| T4 | under. 0 % | under. 15 % | under. 17 % (+ 38 % oversteer peak on throttle) |
| T6-7 | 0 % | under. 4 % | 0 % |
| T14 | — | oversteer 4 % (peak 40 %) | 0 % |

<div class="example">

**An engineer's reading.** The LC26 has no problems on entry (the ABS and the stock brake bias work). In slow corners it **understeers at the apex**: it lacks front grip just when it is turning the most. And it has occasional **traction oversteer** on slow exits (T4) and in T14, where the inside rear tire, almost unloaded, spins up (slip ratio 0.5).

The fixes would be different: for the apex, a softer front anti-roll bar or more front aero load; for traction, the differential or a more progressive throttle pedal. You will see it with the Mechanical engineer next week.

</div>

## How to separate the phases in the data

1. **Entry**: from when the driver starts braking to the apex, with brake > 3 %.
2. **Apex**: the stretch around minimum speed, no brake and little throttle.
3. **Exit**: from when the throttle passes 30 % until it reaches 90 %.

In each phase you look at the average understeer and oversteer (or, on a real car, of $\\delta - L/R$).
`,
      video: {
        watch: ["Why the car tends to oversteer on entry under braking.", "What affects the apex (anti-roll bars, aero).", "Traction oversteer on exit."],
      },
      practice: {
        kind: "case",
        caseId: "caso-4",
        steps: [
          "Open **Case 4** (the Student driver overshoots the entry of T4 and T14). Compare A and B in **T4**.",
          "Split the corner into entry, apex and exit using the brake and throttle channels.",
          "In each phase, compare the understeer and oversteer of A and B.",
          "Write in your notes: in which phase does the balance change most when the driver overshoots the entry?",
        ],
      },
      checks: [
        { q: "In which phase does the LC26 understeer most in T3?", kind: "choice", options: ["Entry", "Apex", "Exit"], answer: 1, why: "57 % at the apex, 0 on entry and exit." },
        { q: "Under braking, load moves forward. What tendency does that create?", kind: "choice", options: ["Understeer", "Oversteer (unloaded rears)", "None"], answer: 1, why: "The rears have less grip." },
        { q: "In Case 4, how much does the average understeer on the exit of T4 go up?", kind: "number", answer: 11, tol: 3, unit: "points", why: "From 17 % to 28 %: +11 points." },
        { q: "For the traction oversteer on the exit of T4, you would adjust...", kind: "choice", options: ["The front wing", "The differential (exit) or the way the throttle is applied", "The front tire pressure"], answer: 1, why: "It is a traction problem at the rear axle." },
      ],
      quiz: [
        { q: "On corner entry, load transfers...", options: ["Rearward", "Forward", "It doesn't change", "Upward"], answer: 1, why: "Braking." },
        { q: "Balance at the apex depends mostly on...", options: ["Brake bias", "Anti-roll bars, springs and aerodynamics", "Fuel", "The engine"], answer: 1, why: "It is the pure balance." },
        { q: "Traction oversteer:", options: ["Under braking", "Under acceleration on exit", "On the straight", "Never"], answer: 1, why: "Torque eats lateral grip at the rear." },
      ],
      cards: [
        { front: "The three phases of balance", back: "Entry (brake, load forward), apex (pure balance), exit (throttle, load rearward)." },
        { front: "Causes by phase", back: "Entry: brake bias, entry differential. Apex: anti-roll bars, springs, aero. Exit: exit differential, traction." },
        { front: "LC26 by phase", back: "No problems on entry; understeer at the apex of slow corners; occasional traction oversteer (T4, T14)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w11-s4",
      title: "Driver or car?",
      concept: `
The driver comes back to the garage: *"The car understeers in T4"*. Before touching the setup, the engineer has to answer an uncomfortable question: **is it the car, or the way it is being driven?** A driver who enters too fast causes understeer in any car.

## The fingerprints of each

| Symptom | If it is the **driver** | If it is the **car** |
|---|---|---|
| Understeer in a corner | Higher entry speed than on other laps; brakes later; happens only on that lap | Appears on every lap and in every similar corner, at normal speed |
| Oversteer on exit | Abrupt throttle (very steep throttle slope), throttle before straightening the wheel | Appears with smooth, progressive throttle |
| Lock-up | Very abrupt pedal, braking while turning | Always appears on the same wheel (brake bias) |

The key: **compare** with a reference. With other laps by the same driver, with the teammate or with a reference lap.

## The experiment: driver versus car

You have two ways to change the understeer in T4 in our lab:

**1. The driver** (Case 4: the Student driver overshoots the entry):

| | Reference | Case 4 |
|---|---|---|
| Minimum speed in T4 | 84 km/h | 84 km/h |
| Average understeer, T4 exit | 17 % | **28 %** |
| Oversteer at the apex | 0 % | 5 % |
| Lap | 94.666 s | 94.422 s, **invalid** |

**2. The car** (front anti-roll bar 50 % softer, with the reference driver):

| | Baseline | Front bar −50 % |
|---|---|---|
| Average understeer, T4 apex | 15 % | **10 %** |
| Average understeer, T4 exit | 17 % | **11 %** |
| Average mid-corner understeer, whole lap | 5.7 % | **4.8 %** |
| Lap | 94.552 s | **94.510 s** (valid) |

<div class="example">

**Reading.** Both change the understeer, but in different ways. The driver, by overshooting the entry, **increases** understeer and **also** runs off track. The soft bar **reduces** it in every corner, without changing the driving, and gains 0.04 s. If the driver says "it understeers" and the data show they are entering 5 km/h faster than usual, the answer is not the bar: it is talking to the driver.

</div>

## How to tell the driver

Drivers are very sensitive to being told that they are the problem. A good race engineer:

1. **Shows the data**, not opinions: "On lap 5 you entered at 92 and on lap 3 at 87; on lap 5 you had understeer, on lap 3 you didn't".
2. **Proposes a concrete change**: "Try braking 5 m earlier and see if it turns better".
3. **If the problem repeats** with the correct driving, then the car gets changed.
`,
      video: {
        watch: ["How the engineer translates the driver's feelings into data.", "How the decision to change the car is made.", "The tone of the communication."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Open the **Mechanical engineer** tab.",
          "Set the **front anti-roll bar** to **−50 %** and run the lap (it takes about 30 seconds).",
          "In the viewer, compare the **Understeer** channel in T3 and T4 with the baseline lap.",
          "Now open **Case 4** and compare A and B in T4. Write in your notes the differences between driver-induced understeer and car-induced understeer.",
        ],
      },
      checks: [
        { q: "With the front bar at −50 %, how much does the average understeer on the exit of T4 drop?", kind: "number", answer: 6, tol: 2, unit: "points", why: "From 17 % to 11 %." },
        { q: "How much time does the front bar at −50 % gain?", kind: "number", answer: 0.04, tol: 0.02, unit: "s", why: "94.552 → 94.510 s." },
        { q: "The driver says the car understeers in T4; the data say they entered 6 km/h faster than on other laps. The first thing to do is...", kind: "choice", options: ["Soften the front anti-roll bar", "Talk to the driver: it's their entry", "Change the wing"], answer: 1, why: "The symptom comes from the driving." },
      ],
      quiz: [
        { q: "Understeer that appears on only one lap and with higher entry speed comes from...", options: ["The car", "The driver", "The tire", "The engine"], answer: 1, why: "Compare with other laps." },
        { q: "A softer front anti-roll bar...", options: ["Increases understeer", "Reduces understeer", "Changes nothing", "Locks wheels"], answer: 1, why: "More relative grip at the front." },
        { q: "When giving feedback to the driver, it's best to...", options: ["Give opinions", "Show data and propose a concrete change", "Say nothing", "Change the car without saying anything"], answer: 1, why: "Data, not opinions." },
      ],
      cards: [
        { front: "Driver or car? The key", back: "Compare with a reference: other laps, the teammate, the reference lap." },
        { front: "Front bar −50 % on the LC26", back: "T4 understeer 15/17 % → 10/11 %; lap 0.04 s faster." },
        { front: "Driver feedback", back: "Data (not opinions) → concrete change → if it repeats, change the car." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w11-s5",
      title: "Balance test",
      concept: `
Review of the week and a complete diagnosis exercise.

## Summary

- **Understeer**: fronts at the limit first ($\\alpha_F > \\alpha_R$). **Oversteer**: rears first.
- **Balance equation**: $\\delta = L/R + (\\alpha_F - \\alpha_R)$.
- **Ideal yaw rate**: $r = v/R = a_y/v$. Actual lower → understeer; higher → oversteer.
- **Understeer gradient**: $\\delta = L/R + K a_y$.
- **Phases**: entry (brake, load forward, tendency to oversteer), apex (pure balance), exit (throttle, traction).
- **Driver or car**: always compare with a reference.

## Diagnosis exercise

An engineer's report always has the same shape:

1. **Symptom**: what the driver says or what you see.
2. **Where**: corner and phase.
3. **Evidence**: channels and numbers.
4. **Likely cause**: driver or car, and which part of the car.
5. **Proposal**: a concrete change and how you will measure whether it works.

<div class="example">

**Example with the reference lap.**

1. Symptom: the car won't turn in slow corners.
2. Where: apex of T3 and T4.
3. Evidence: understeer 57 % at the apex of T3; $\\alpha_F - \\alpha_R = 3.9°$; the steering is 4° above the geometric angle.
4. Cause: the car (it happens on every lap at normal speed). Lack of front grip in slow corners.
5. Proposal: front anti-roll bar −50 %. Measure: understeer at the apex of T4 and lap time. Lab result: 15 → 10 %, −0.04 s.

</div>
`,
      video: {
        watch: ["How they organize the information.", "Which channels they show.", "Which changes they propose."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**, lap **A**, and pick a corner other than T3: **T6-7** or **T14**.",
          "Write a five-point report (symptom, where, evidence, cause, proposal) in your notes.",
          "Take the **test of the week**.",
        ],
      },
      checks: [
        { q: "A diagnosis report has... (number of points)", kind: "number", answer: 5, tol: 0, unit: "", why: "Symptom, where, evidence, cause, proposal." },
        { q: "In T14 of the reference lap, what appears at the apex?", kind: "choice", options: ["Strong understeer", "A short oversteer peak with the inside rear spinning up", "Nothing"], answer: 1, why: "A 40 % peak with slip ratio 0.5 at the inside rear." },
      ],
      quiz: [
        { q: "δ − L/R measures...", options: ["Speed", "α_F − α_R: the balance", "Yaw rate", "The radius"], answer: 1, why: "The balance equation." },
        { q: "The first step of a diagnosis is...", options: ["Changing the car", "Describing the symptom", "Calling the driver", "Going faster"], answer: 1, why: "Symptom → where → evidence → cause → proposal." },
      ],
      cards: [
        { front: "Diagnosis report", back: "Symptom · where (corner and phase) · evidence · cause · proposal with its measure." },
      ],
    },
  ],
  test: [
    { q: "Understeer means that...", options: ["The rears lose grip first", "The fronts lose grip first", "The car brakes", "The engine fails"], answer: 1, why: "α_F > α_R." },
    { q: "Why are cars set up with a little understeer?", options: ["It is always faster", "It is stable", "The rules require it", "It uses less fuel"], answer: 1, why: "Oversteer is unstable." },
    { q: "The balance equation:", options: ["δ = L/R + (α_F − α_R)", "δ = R/L", "δ = v²/R", "δ = μ"], answer: 0, why: "Geometry + slip." },
    { q: "Radius of a corner at 61 km/h and 1.6 g:", options: ["~5 m", "~18 m", "~60 m", "~180 m"], answer: 1, why: "16.9²/15.7 ≈ 18 m." },
    { q: "The ideal yaw rate is...", options: ["v·R", "v/R", "a_y·R", "L/R"], answer: 1, why: "r = v/R." },
    { q: "K > 0 in the understeer gradient:", options: ["Oversteery", "Understeery", "Neutral", "Doesn't exist"], answer: 1, why: "More steering per g." },
    { q: "Braking on entry, the tendency is...", options: ["Understeer", "Oversteer", "None", "Certain lock-up"], answer: 1, why: "Unloaded rears." },
    { q: "The LC26 at RISE understeers mostly...", options: ["On entry", "At the apex of slow corners", "On the straight", "Never"], answer: 1, why: "T3 57 %." },
    { q: "Understeer that only appears when the driver enters faster:", options: ["Car", "Driver", "Tire", "Aero"], answer: 1, why: "Compare with a reference." },
    { q: "The softer front anti-roll bar on the LC26...", options: ["Increases understeer", "Reduces it and gains 0.04 s", "Changes nothing", "Breaks the car"], answer: 1, why: "15 → 10 % at the apex of T4." },
  ],
};

export default content;
