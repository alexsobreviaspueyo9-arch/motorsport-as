import type { WeekContent } from "../../types";

/** Figure: the engineer's work cycle */
const FIG_CICLO = `<figure><svg viewBox="0 0 640 210" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="13">
<defs><marker id="a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#9a9ca5"/></marker></defs>
<g fill="#1c1f26" stroke="#3a3e48">
<rect x="20" y="30" width="105" height="56" rx="8"/><rect x="145" y="30" width="105" height="56" rx="8"/><rect x="270" y="30" width="105" height="56" rx="8"/>
<rect x="395" y="30" width="105" height="56" rx="8"/><rect x="520" y="30" width="105" height="56" rx="8"/></g>
<g fill="#e8e9ec" text-anchor="middle"><text x="72" y="55">1. Compare</text><text x="72" y="73" fill="#9a9ca5" font-size="11">A against B</text>
<text x="197" y="55">2. Where</text><text x="197" y="73" fill="#9a9ca5" font-size="11">time delta</text>
<text x="322" y="55">3. Why</text><text x="322" y="73" fill="#9a9ca5" font-size="11">braking, corner, exit</text>
<text x="447" y="55">4. Decide</text><text x="447" y="73" fill="#9a9ca5" font-size="11">instruction or setup</text>
<text x="572" y="55">5. Verify</text><text x="572" y="73" fill="#9a9ca5" font-size="11">another lap</text></g>
<g stroke="#9a9ca5" stroke-width="1.5" marker-end="url(#a1)"><line x1="125" y1="58" x2="143" y2="58"/><line x1="250" y1="58" x2="268" y2="58"/><line x1="375" y1="58" x2="393" y2="58"/><line x1="500" y1="58" x2="518" y2="58"/>
<path d="M572,86 C572,170 72,170 72,88" fill="none"/></g>
<text x="322" y="182" fill="#9a9ca5" text-anchor="middle" font-size="12">and start again: every run on track is one turn of the cycle</text>
</svg><figcaption>A track engineer's working method. You will repeat it throughout the course.</figcaption></figure>`;

/** Figure: car axes */
const FIG_EJES = `<figure><svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="13">
<defs><marker id="a2b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#338ced"/></marker><marker id="a2o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e76624"/></marker><marker id="a2g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#ffc21a"/></marker></defs>
<!-- car seen from above -->
<rect x="250" y="70" width="140" height="120" rx="30" fill="#1c1f26" stroke="#3a3e48"/>
<rect x="232" y="78" width="22" height="38" rx="4" fill="#3a3e48"/><rect x="386" y="78" width="22" height="38" rx="4" fill="#3a3e48"/>
<rect x="232" y="146" width="22" height="38" rx="4" fill="#3a3e48"/><rect x="386" y="146" width="22" height="38" rx="4" fill="#3a3e48"/>
<text x="320" y="135" fill="#9a9ca5" text-anchor="middle" font-size="11">seen from above</text>
<g fill="#e8e9ec" font-size="11"><text x="226" y="74" text-anchor="end">FL</text><text x="414" y="74">FR</text><text x="226" y="198" text-anchor="end">RL</text><text x="414" y="198">RR</text></g>
<g color="#338ced" stroke="#338ced" stroke-width="2.5"><line x1="320" y1="130" x2="320" y2="22" marker-end="url(#a2b)"/></g>
<text x="330" y="26" fill="#338ced">x: longitudinal (ax &gt; 0 accelerating)</text>
<g color="#e76624" stroke="#e76624" stroke-width="2.5"><line x1="320" y1="130" x2="520" y2="130" marker-end="url(#a2o)"/></g>
<text x="420" y="120" fill="#e76624">y: lateral (ay &gt; 0 = right)</text>
<path d="M286,226 A40,14 0 1 0 354,226" fill="none" stroke="#ffc21a" stroke-width="2" marker-end="url(#a2g)"/>
<text x="372" y="236" fill="#ffc21a">yaw: rotating about itself</text>
</svg><figcaption>The car's axes and the name of each wheel. This is how they are named throughout telemetry.</figcaption></figure>`;

/** Figure: sampling a signal */
const FIG_MUESTREO = `<figure><svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<line x1="30" y1="110" x2="620" y2="110" stroke="#2a2d35"/>
<path d="M30,110 C60,40 90,40 120,110 S180,180 210,110 S270,40 300,110 S360,180 390,110 S450,40 480,110 S540,180 570,110 S600,60 620,80" fill="none" stroke="#338ced" stroke-width="2"/>
<g fill="#e76624"><circle cx="30" cy="110" r="4"/><circle cx="105" cy="57" r="4"/><circle cx="180" cy="165" r="4"/><circle cx="255" cy="57" r="4"/><circle cx="330" cy="165" r="4"/><circle cx="405" cy="57" r="4"/><circle cx="480" cy="110" r="4"/><circle cx="555" cy="165" r="4"/></g>
<text x="30" y="210" fill="#338ced">— what really happens</text><text x="220" y="210" fill="#e76624">● what the sensor records (one sample every Δt)</text>
<text x="30" y="20" fill="#9a9ca5">Well sampled: with 2 or more samples per oscillation, the shape can be reconstructed</text>
</svg><figcaption>Sampling means writing down a signal's value at regular intervals. With too few samples, whatever happens between them is lost.</figcaption></figure>`;

/** Figure: distance versus time */
const FIG_DIST = `<figure><svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<text x="20" y="18" fill="#9a9ca5">Against TIME: B's corner arrives later and everything is shifted</text>
<line x1="20" y1="100" x2="620" y2="100" stroke="#2a2d35"/>
<path d="M20,40 L180,40 L240,90 L280,90 L360,40 L620,40" fill="none" stroke="#338ced" stroke-width="2"/>
<path d="M20,40 L200,40 L270,90 L320,90 L410,40 L620,40" fill="none" stroke="#e76624" stroke-width="2"/>
<text x="20" y="138" fill="#9a9ca5">Against DISTANCE: both laps pass the same spot together and the real difference shows</text>
<line x1="20" y1="220" x2="620" y2="220" stroke="#2a2d35"/>
<path d="M20,160 L180,160 L240,210 L280,210 L360,160 L620,160" fill="none" stroke="#338ced" stroke-width="2"/>
<path d="M20,160 L165,160 L240,214 L280,214 L370,160 L620,160" fill="none" stroke="#e76624" stroke-width="2"/>
<text x="140" y="240" fill="#e76624">B brakes earlier</text><text x="250" y="240" fill="#e76624">and goes through slower</text>
</svg><figcaption>Speed of two laps through the same corner. Against time they look different everywhere; against distance you can see exactly where.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w01-s1",
      title: "What telemetry is and how an engineer works",
      concept: `
A modern race car carries **more than 300 sensors**. They measure the speed of each wheel, the brake pressure, how far the driver presses the throttle, the steering wheel position, the forces acting on the car, the temperature of each tire, the car's height above the asphalt... Many of them hundreds of times per second.

**Telemetry** literally means "measuring at a distance" (from the Greek *tele*, far, and *metron*, measure). In motorsport it is the set of all that data: the car **telling you in numbers** everything it has done. In Formula 1 it is sent by radio to the pit wall while the car is on track; in other series it is downloaded when the car returns to the garage. The idea is the same.

## Why it exists

A driver feels the car, but has three limits:

1. **Memory.** A lap has 14 corners and lasts a minute and a half. Nobody remembers exactly at which meter they braked in each one.
2. **Perception.** What the driver *thinks* they do and what they really do don't always match. A driver can swear they brake at the same point as their teammate while braking 15 meters earlier.
3. **What cannot be felt.** The inner temperature of a tire, the aerodynamic load or the battery energy cannot be felt with the body.

Telemetry solves all three. **It has no opinions**: it says exactly what happened.

## What an engineer does with it

A team has several engineers who live off the data. You will see this in detail in week 18, but for now:

- The **race engineer** talks to the driver and decides the car's setup over the weekend.
- The **performance engineer** or **data engineer** analyzes the data lap by lap and tells the race engineer where time is gained or lost.
- The **aerodynamicists**, **vehicle engineers** and **strategy** engineers use the same data for their own areas.

They all turn data into **decisions** of two kinds:

1. **Advice to the driver**: *"in turn 3 you are braking 30 meters earlier than on your best lap"*.
2. **Changes to the car**: *"the car understeers in the slow corners: let's soften the front anti-roll bar"*.

In this course you will do both. The first by coaching the **student driver**: an AI that drives the LC26 with hidden mistakes you have to find and fix. The second with the lab's **aero** and **mechanical** engineers.

## The working method

Every engineer follows the same cycle, which you will repeat hundreds of times:

${FIG_CICLO}

1. **Compare.** A single lap says very little. Is 1:35 fast or slow? It depends. What is useful is **putting it next to another one**: the driver's best lap, their teammate's, last season's. In this course: blue = reference (**A**), orange = the lap you are studying (**B**).
2. **Find where time is lost.** Not "over the whole lap": at specific places. That is what the **time delta** is for (week 2).
3. **Understand why.** Braking earlier? Slower through the corner? Late on the throttle? That is the work of weeks 4 to 8.
4. **Decide.** A clear instruction to the driver or a change to the car.
5. **Verify.** Another lap and back to step 1. A decision that is not verified is an opinion.

> Notice that step 1 is already comparing. If you ever find yourself looking at a lap on its own, ask yourself: what am I comparing it against?

## Our lab

Everything you will do here is real in the sense that matters:

- **The car**: the LC26, a single-seater in the style of 2026 Formula 1, with a hybrid power unit, active aerodynamics and tires that heat up and wear.
- **The physics**: simulated **500 times per second**, with tire, suspension, aerodynamic and engine models like those used by professional simulators.
- **The telemetry**: recorded just like on a real car, **50 times per second**, with 38 channels.
- **The track**: **RISE Motordrome**, in its short layout: **5.34 km** and **14 corners**. It has everything: straights above 300 km/h, hairpins at 60 km/h and fast corners at 250 km/h.

The tools, each in its own tab:

| Tool | What for |
|---|---|
| **Student driver** | Cases to coach the AI as a race engineer |
| **Telemetry** | Your sessions and laps, with the viewer to compare them |
| **Wind tunnel** | A 2D tunnel to understand how a wing works |
| **Aero engineer** | Change the LC26's wings and ride heights and test it on track |
| **Mechanical engineer** and **Strategy** | Mechanical setup, long runs and race strategy |

<div class="example">

**The reference lap in numbers.** The LC26's clean lap at RISE (the blue line in every case) takes **1:34.666**. On it the car reaches **314 km/h**, drops to **61 km/h** in the slowest corner, brakes at up to **4 g** of deceleration and corners at up to **3.3 g** of lateral acceleration. A normal road car never goes beyond 1 g in either.

</div>

## What you will learn in this course

19 weeks, from simple to advanced:

1. **Reading telemetry** (weeks 1-3): channels, traces, the physics of grip.
2. **Coaching a driver** (weeks 4-8): braking, cornering, exit, lap analysis.
3. **Understanding the car** (weeks 9-13): tires, balance, mechanics, engine and energy.
4. **Aerodynamics** (weeks 14-16): from the airfoil in the tunnel to the car on track.
5. **Strategy and team** (weeks 17-18): races, pit stops and how a team works from the inside.
6. **Exam** (week 19).
`,
      video: {
        watch: ["What kinds of data the car sends and how many sensors it carries.", "How they compare two overlaid laps.", "How a piece of data becomes a setup change or advice to the driver."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1** and press **Start the case**. It takes about 20 seconds: the AI drives a reference lap and another one with its mistakes.",
          "Don't give it any instructions yet. Scroll down to the viewer and look only at the **blue** line (A): it is the reference lap.",
          "Move the mouse over the **Speed** chart and watch the white dot move around the map. Go through the whole lap, from start to finish.",
          "Find the highest and lowest speed of the lap, and at which meter each one is.",
          "Look at the attempts table: write down the times of A and B.",
        ],
      },
      checks: [
        { q: "What is the top speed of the reference lap (A)?", kind: "number", answer: 314, tol: 3, unit: "km/h", hint: "It is the highest peak on the speed chart, at the end of the longest straight.", why: "313.8 km/h, at the end of the straight that runs from the exit of T3 to the T4 braking zone, around 2130 m." },
        { q: "At which meter of the lap does it reach that top speed?", kind: "number", answer: 2130, tol: 40, unit: "m", why: "Around 2130 m, just before the heaviest braking of the lap (T4, at 2194 m)." },
        { q: "What is the minimum speed of the lap?", kind: "number", answer: 61, tol: 3, unit: "km/h", why: "60.5 km/h, in the T3 hairpin. It is the slowest corner on the track." },
        { q: "How much slower is lap B than lap A?", kind: "number", answer: 0.452, tol: 0.01, unit: "s", hint: "Subtract the two times in the attempts table.", why: "1:35.118 − 1:34.666 = 0.452 s. Over the next weeks you will learn to find exactly where that time is lost." },
      ],
      quiz: [
        { q: "What is the first thing an engineer does with a lap?", options: ["Change the setup", "Compare it with another one", "Look only at the final time", "Ask the driver"], answer: 1, why: "A single lap says very little. Compared with another one, it shows where and why time is lost." },
        { q: "Why isn't what the driver says enough?", options: ["Because they lie", "Because of memory, perception and what cannot be felt", "Because they know nothing about cars", "It is enough"], answer: 1, why: "Those are the three limits: they don't remember every meter, what they think they do doesn't always match, and there are things (temperatures, energy) they can't feel." },
        { q: "How many times per second does the lab's telemetry record?", options: ["1", "10", "50", "500"], answer: 2, why: "50 times per second. The physics is simulated at 500, but telemetry is recorded at 50, as on many real cars." },
        { q: "What two kinds of decision come out of telemetry?", options: ["Price and sponsorship", "Advice to the driver and changes to the car", "Tires and fuel", "None"], answer: 1, why: "All of the engineer's work ends up in one of the two." },
        { q: "Which step of the method comes after \"find where time is lost\"?", options: ["Compare", "Understand why", "Verify", "Decide"], answer: 1, why: "Compare, where, why, decide, verify." },
      ],
      cards: [
        { front: "What does \"telemetry\" mean?", back: "Measuring at a distance. In motorsport: the data recorded by the car's sensors." },
        { front: "The 5 steps of the engineer's method", back: "Compare → where time is lost → why → decide → verify." },
        { front: "In the course viewer, which color is the reference?", back: "Blue = A (reference). Orange = B (the lap you are studying)." },
        { front: "Three driver limits that telemetry solves", back: "Memory, perception and what cannot be felt (temperatures, energy, load)." },
        { front: "LC26 reference lap at RISE", back: "1:34.666 · 314 km/h top speed · 61 km/h minimum (T3) · up to 4 g braking and 3.3 g cornering." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w01-s2",
      title: "Channels, units and the car's axes",
      concept: `
Everything a sensor measures is stored in a **channel**: a list of numbers, one per instant. "Speed" is a channel, "brake" is another, "front left tire temperature" is another. Our telemetry has **38 channels**. Today you learn to read them.

## The car's axes

Before the channels, you need to know which way everything points. All engineers use the same axes:

${FIG_EJES}

- **x (longitudinal)**: forward. **Longitudinal acceleration** (*ax*) is positive when accelerating and negative when braking.
- **y (lateral)**: sideways. In our telemetry, **lateral acceleration** (*ay*) is positive when the car turns **right**.
- **z (vertical)**: upward. Downforce acts along this axis, pushing down.
- **Yaw**: rotating about the vertical axis, like a spinning top. The **yaw rate** says how many degrees per second the car rotates.

The wheels are always named the same way: **FL** (front left), **FR** (front right), **RL** (rear left) and **RR** (rear right).

## Acceleration in g

Acceleration is measured in **g**: multiples of gravity, $g = 9.81\\ \\text{m/s}^2$. 1 g is what you feel standing up: your own weight. 4 g of braking means the driver's body is pushed forward with **four times its weight**. A 70 kg driver feels pushed into the belts with 280 kg.

The relation between acceleration and speed:

$$a = \\frac{\\Delta v}{\\Delta t}$$

If a car goes from 300 to 100 km/h (from 83.3 to 27.8 m/s) in 1.6 s:

$$a = \\frac{27.8 - 83.3}{1.6} = -34.7\\ \\text{m/s}^2 = -3.5\\ g$$

## The channels of our telemetry

We group them into families. No need to memorize them: the viewer shows them in three groups (**Driving**, **Tires**, **Balance and aero**).

**What the driver does (inputs):**

| Channel | Unit | What it is |
|---|---|---|
| throttle | 0 to 1 (0 to 100 %) | How far the throttle is pressed |
| brake | 0 to 1 (0 to 100 %) | How far the brake is pressed. **Progressive**: not just "on or off" |
| steer | −1 to 1 | Steering wheel angle relative to the maximum. + = right |
| gear | −1 to 8 | Gear (−1 reverse, 0 neutral) |

**What the car does (responses):**

| Channel | Unit | What it is |
|---|---|---|
| speed | km/h | Speed |
| rpm | rpm | Engine revolutions |
| ax, ay | g | Longitudinal and lateral accelerations |
| yawRate | °/s | Yaw rate |

**Tires and brakes (one per wheel: FL, FR, RL, RR):**

| Channel | Unit | What it is |
|---|---|---|
| slipAngle | ° | Slip angle (week 9) |
| slipRatio | — | How much it spins or locks (week 9) |
| tyreLoad | N | Vertical load on the wheel |
| tyreTemp | °C | Tire temperature |
| brakeTemp | °C | Brake disc temperature |

**The whole car:**

| Channel | Unit | What it is |
|---|---|---|
| understeer, oversteer | 0 to 100 | How much it understeers or oversteers (week 11) |
| downforce, drag | N | Aerodynamic downforce and drag |
| x, z | m | Position on the track (for the map) |
| lapDist | m | Distance covered in the lap |
| t | ms | Lap time |

## Inputs and responses: the most important idea of today

Notice the difference between the first two groups:

- **Inputs**: what the driver **asks for** (throttle, brake, steering).
- **Responses**: what the car **does** (speed, accelerations, yaw).

A good analysis always compares the two. If the driver turns the steering wheel a lot (input) but the car turns little (response), the car is not obeying: that is **understeer**. If the driver presses the brake to 100 % but the deceleration is small, the wheels are locking. All of track engineering lives in that difference.

<div class="example">

**An example with LC26 numbers.** In the T4 braking zone (at 2194 m), the driver presses the brake up to **86 %** (input) and the car decelerates at **4.07 g** (response). At T3 (at 1202 m) they press only up to **61 %** and decelerate at **2.96 g**. Why brake less at T3? Because the car arrives slower (250 versus 307 km/h) and with less downforce: pressing harder would lock the wheels. You will fully understand this in week 3.

</div>

## Units: watch out for the traps

- Speed in km/h for reading, but in **m/s** for calculating. Divide by 3.6: 300 km/h = 83.3 m/s.
- Brake and throttle go from 0 to 1 in the data, but the viewer shows them in %.
- Load in **newtons** (N). 1 kg weighs 9.81 N; to go from N to kg, divide by 9.81. A downforce of 18,600 N is about 1900 kg.
`,
      video: {
        watch: ["Where the speed sensor is (on the wheels) and the acceleration sensor (near the center of gravity).", "Which sensors measure tire temperature (infrared cameras looking at the rubber).", "How much data a car generates over a weekend."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1** (if you already started it, you will see your laps; if not, press **Start the case**).",
          "In the viewer, **Driving** group: look at the blue lap (A) in **Brake**, **Longitudinal acceleration** and **Lateral acceleration**.",
          "Find the heaviest braking of the lap: the highest brake peak and the deepest valley in longitudinal acceleration.",
          "Find the corner with the most lateral acceleration. Use the map to see which corner it is and which way it turns.",
          "Click the **Tires** group and then **Balance and aero** just to see what is there. You will study those channels later.",
        ],
      },
      checks: [
        { q: "What is the highest brake peak of lap A?", kind: "number", answer: 86, tol: 2, unit: "%", why: "86 %, in the T4 braking zone (around 2194 m), coming from 307 km/h." },
        { q: "What is the maximum deceleration of lap A? (the most negative value of longitudinal acceleration)", kind: "number", answer: -4.07, tol: 0.1, unit: "g", why: "−4.07 g in that same T4 braking zone. The driver feels four times their weight pushing them forward." },
        { q: "What is the maximum lateral acceleration, in absolute value?", kind: "number", answer: 3.35, tol: 0.1, unit: "g", why: "3.35 g. More than three times gravity, sideways: the driver's neck holds up the head and helmet as if they weighed more than 20 kg." },
        { q: "What is the maximum positive longitudinal acceleration (accelerating)?", kind: "number", answer: 1.77, tol: 0.1, unit: "g", hint: "Look for the highest value on the longitudinal acceleration chart, at the exit of a slow corner.", why: "1.77 g. Braking reaches −4 g but accelerating only 1.8 g: the engine cannot push as hard as the brakes can stop (you will see why in week 3)." },
        { q: "On the lateral acceleration chart, a positive value means the car is turning...", kind: "choice", options: ["Left", "Right", "Upward", "It isn't turning"], answer: 1, why: "In our telemetry, ay > 0 = right-hand corner. Check it on the map with any corner." },
      ],
      quiz: [
        { q: "What is a telemetry channel?", options: ["A video", "A list of values from a sensor, one per instant", "The driver's radio", "A type of tire"], answer: 1, why: "Each sensor (or calculation) gives one channel." },
        { q: "4 g of braking on a 70 kg driver is like being pushed with...", options: ["70 kg", "140 kg", "280 kg", "4 kg"], answer: 2, why: "4 × 70 = 280 kg." },
        { q: "300 km/h in m/s is...", options: ["30 m/s", "83.3 m/s", "108 m/s", "300 m/s"], answer: 1, why: "300 / 3.6 = 83.3 m/s." },
        { q: "Lots of steering and the car turns little. Comparing input and response, what is happening?", options: ["Oversteer", "Understeer", "Lockup", "All good"], answer: 1, why: "The car doesn't obey the steering wheel: the front has no grip." },
        { q: "Which wheel is RL?", options: ["Front left", "Rear left", "Front right", "Rear right"], answer: 1, why: "R = rear, L = left." },
      ],
      cards: [
        { front: "Sign of ax and ay in our telemetry", back: "ax > 0 accelerating, < 0 braking. ay > 0 = turning right." },
        { front: "What is 1 g?", back: "The acceleration of gravity, 9.81 m/s². What you weigh standing up." },
        { front: "From km/h to m/s", back: "Divide by 3.6. 300 km/h = 83.3 m/s." },
        { front: "Inputs versus responses", back: "Inputs: what the driver asks for (throttle, brake, steering). Responses: what the car does (speed, g, yaw). The analysis lives in the difference." },
        { front: "LC26 maximum braking and maximum cornering at RISE", back: "−4.07 g at T4 and 3.35 g of lateral acceleration." },
        { front: "From newtons to kilograms", back: "Divide by 9.81. 18,600 N ≈ 1900 kg." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w01-s3",
      title: "Sampling rate and Nyquist",
      concept: `
A sensor doesn't measure "all the time": it measures **at intervals**. Each measurement is a **sample**. How many samples it takes per second is the **sampling rate**, in hertz (Hz). Today you will understand why that number matters so much, and learn one of the most useful theorems in data engineering.

## Sampling

${FIG_MUESTREO}

If a sensor samples at $f_s$ hertz, the time between two samples is:

$$\\Delta t = \\frac{1}{f_s}$$

Our telemetry samples at **50 Hz**: one sample every $\\Delta t = 1/50 = 0.02$ s, that is, every **20 milliseconds**.

Is that a lot or a little? It depends on how fast the thing you measure changes. At 300 km/h (83.3 m/s), between two samples the car travels:

$$\\Delta x = v \\cdot \\Delta t = 83.3 \\times 0.02 = 1.67\\ \\text{m}$$

In other words, at 50 Hz we "see" the car's position every 1.7 meters on the fastest straight. To know where a driver brakes, that is more than enough: the braking mistakes you will look for are 10, 20 or 30 meters.

## How many samples a lap has

A 94.666 s lap at 50 Hz has:

$$N = 94.666 \\times 50 + 1 \\approx 4734\\ \\text{samples}$$

per channel. With 38 channels, that is about 180,000 numbers per lap. On a real F1 car, with hundreds of channels and some at 1000 Hz or more, a lap generates millions of numbers.

## The Nyquist theorem

Here is the key question: **what is the fastest thing I can see with a given sampling rate?**

Harry Nyquist gave the answer in 1928 (and Claude Shannon proved it in 1949):

> To be able to reconstruct a signal, you must sample it **at least twice** as fast as its highest frequency.

$$f_s \\ge 2 \\cdot f_{\\max} \\qquad\\Longleftrightarrow\\qquad f_{\\max} \\le \\frac{f_s}{2} = f_{\\text{Nyquist}}$$

Half the sampling rate is called the **Nyquist frequency**. With our 50 Hz, the Nyquist frequency is **25 Hz**: we can see anything that oscillates up to 25 times per second. Anything faster, **we don't see properly**.

### What if it isn't met? Aliasing

If you sample a signal that is too fast, you don't just lose it: **a false, slower signal appears** that doesn't exist. That is **aliasing**.

You have seen it in videos: car wheels that seem to spin backwards. The camera records at 25 or 30 frames per second, the wheel spins faster, and the "sampled" image looks like a slow wheel turning the wrong way. It is exactly the same phenomenon.

## What happens at which frequency on a car

| Phenomenon | Typical frequency | Do we see it at 50 Hz? |
|---|---|---|
| Braking, accelerating, turning (what the driver does) | 0.1 to 2 Hz | Yes, easily |
| Chassis movements on the suspension | 1 to 3 Hz | Yes |
| Wheel hop on the suspension | 10 to 20 Hz | Just barely |
| Porpoising (aerodynamic bouncing) | 4 to 8 Hz | Yes |
| Curb vibrations | 20 to 60 Hz | No |
| Engine vibrations (at 12,000 rpm) | 200 Hz or more | No |

That is why teams sample each sensor at its own rate: suspension sensors at 200-1000 Hz, engine sensors at 1000 Hz or more, and water temperature at 1 Hz (it doesn't change quickly). Sampling everything at the maximum rate would waste storage and radio bandwidth.

## Our telemetry, from the inside

A detail worth knowing: the simulator computes the physics at **500 Hz**, but the logger takes a snapshot on every screen frame (about 60 per second) and then **resamples** everything onto an exact 50 Hz grid. For what we will do in the course (driving, balance, aerodynamics, strategy) it is perfect.

<div class="example">

**Quick calculation: how wrong can a braking point be?** If the driver presses the brake right between two samples, the maximum error is half a sample: $0.01$ s. At 300 km/h that is $83.3 \\times 0.01 = 0.83$ m. Compared with a braking mistake of 30 m, it is negligible.

</div>
`,
      video: {
        watch: ["What happens to a signal when it is sampled below twice its frequency.", "Why a false, lower frequency appears (aliasing).", "Relate it to the wheel that seems to spin backwards in videos."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**. In the viewer, **drag the mouse** over a small area of the speed chart (about 50 m) to zoom in. Double-click to go back.",
          "Zoom in on the fastest straight (around 2100 m) and on the slowest corner (around 1300 m). Notice how much the speed changes from one point to the next.",
          "Zoom in hard on the **Gear** chart in an area with gear changes. Can you see the steps?",
          "Use the formula $\\Delta x = v \\cdot \\Delta t$ to calculate how many meters there are between samples at the top speed and at the minimum speed.",
        ],
      },
      checks: [
        { q: "Lap A lasts 94.666 s and is recorded at 50 Hz. How many samples does each channel have? (round)", kind: "number", answer: 4734, tol: 3, unit: "samples", why: "94.666 × 50 = 4733.3, plus the sample at instant 0: 4734." },
        { q: "At the lap's top speed (314 km/h), how many meters does the car travel between two samples?", kind: "number", answer: 1.74, tol: 0.05, unit: "m", hint: "Convert to m/s (divide by 3.6) and multiply by 0.02 s.", why: "314 / 3.6 = 87.2 m/s; × 0.02 = 1.74 m." },
        { q: "And at the minimum speed (61 km/h)?", kind: "number", answer: 0.34, tol: 0.03, unit: "m", why: "61 / 3.6 = 16.9 m/s; × 0.02 = 0.34 m. In slow corners telemetry is even more precise in distance." },
        { q: "What is the Nyquist frequency of our telemetry?", kind: "number", answer: 25, tol: 0, unit: "Hz", why: "Half of 50 Hz. Anything oscillating faster than 25 times per second is not seen properly." },
        { q: "Could we study engine vibrations at 12,000 rpm with this telemetry?", kind: "choice", options: ["Yes", "No: 12,000 rpm is 200 Hz, far above 25 Hz"], answer: 1, why: "12,000 rpm / 60 = 200 revolutions per second. You would need to sample at more than 400 Hz." },
      ],
      quiz: [
        { q: "How much time passes between samples at 50 Hz?", options: ["0.5 s", "0.05 s", "0.02 s", "0.002 s"], answer: 2, why: "1/50 = 0.02 s = 20 ms." },
        { q: "According to Nyquist, to see a 10 Hz signal you must sample at least at...", options: ["5 Hz", "10 Hz", "20 Hz", "100 Hz"], answer: 2, why: "At twice the highest frequency." },
        { q: "What is aliasing?", options: ["A type of sensor", "A false signal that appears when sampling too slowly", "A filter", "A driver error"], answer: 1, why: "Like the wheel that seems to spin backwards in a video." },
        { q: "Why isn't everything sampled at 1000 Hz?", options: ["It is forbidden", "Because each phenomenon needs its own rate and anything more wastes storage", "Because sensors can't do it", "It is"], answer: 1, why: "Water temperature doesn't need 1000 Hz; suspension does need much more than 1 Hz." },
      ],
      cards: [
        { front: "Nyquist theorem", back: "You must sample at least twice the highest frequency: f_s ≥ 2·f_max." },
        { front: "Nyquist frequency of our telemetry", back: "25 Hz (half of 50 Hz)." },
        { front: "Aliasing", back: "A false, slower signal that appears when sampling below Nyquist. E.g.: wheels that seem to spin backwards on video." },
        { front: "Distance between samples at 300 km/h and 50 Hz", back: "83.3 m/s × 0.02 s ≈ 1.7 m." },
        { front: "At what rate is the physics computed in the lab, and at what rate is it recorded?", back: "Physics at 500 Hz; telemetry resampled to 50 Hz." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w01-s4",
      title: "Distance versus time",
      concept: `
Every chart in the viewer has the **distance covered** in the lap, in meters, on the horizontal axis. Not time. It looks like a detail, but it is one of the most important decisions in motorsport data analysis. Today you will understand why.

## The problem with time

Imagine two laps by the same car. B is 0.5 s slower. If you plot the speed of both **against time**:

- At second 18, lap A is braking for T3.
- At second 18, lap B is still on the straight, because it arrives later.

Comparing "second 18 of A" with "second 18 of B" means comparing **two different places on the track**. And the further into the lap, the more they drift apart. At the end of the lap, B is half a second behind: at 300 km/h that is 40 meters!

## The solution: distance

If you plot both laps **against distance**, each point on the horizontal axis is **the same place on the track** for both. At meter 1202 both laps are at exactly the same point on the track. Now you can compare: how fast does each one go through here? Are both braking?

${FIG_DIST}

## How distance is measured

The **lapDist** channel says how many meters the car has covered since the finish line, measured along the track's **centerline**. It is computed by integrating speed:

$$d(t) = \\int_0^t v(\\tau)\\, d\\tau \\;\\approx\\; \\sum_i v_i \\cdot \\Delta t$$

On a real car there is a problem: if the driver takes a wider or tighter line, they cover more or fewer meters, and the wheels slip a little. That is why each lap's distance comes out slightly different and teams **correct** it with beacons on the track or with GPS. In our simulator distance is measured along the centerline, so it always lines up.

## Resampling by distance

To compare two laps, the viewer performs a key operation: **resampling by distance**. It creates a common grid (one point every 2 m: 0, 2, 4, 6... up to the end of the lap) and, for each lap, computes the value of each channel at those points by **interpolating** between the nearest samples.

Linear interpolation between two samples $(d_1, y_1)$ and $(d_2, y_2)$:

$$y(d) = y_1 + (y_2 - y_1) \\cdot \\frac{d - d_1}{d_2 - d_1}$$

So even though each lap was recorded every 20 ms (and therefore at different distances), both end up on the same points and can be overlaid and subtracted.

## Time doesn't disappear: it becomes the delta

And time? It is still there, as one more channel (**t**). At each distance point you know how much time each lap had taken. If you subtract:

$$\\Delta t(d) = t_B(d) - t_A(d)$$

you get the **time delta**: how much time B is behind A at that point on the track. It is the most important chart in lap analysis, and you will study it in depth next week.

## Distance and time, each for its own job

| Against distance | Against time |
|---|---|
| Comparing laps (where they brake, how fast they go through) | Seeing how long something lasts (a braking phase, a gear change) |
| All driving analysis | Fast phenomena (vibrations, suspension) |
| 95 % of what you will do | Specific cases |

<div class="example">

**A calculation to fix the idea.** Driver B in Case 1 loses 0.452 s over the lap. If you plotted both laps against time, at the finish line lap B would be 0.452 s "behind". At the speed at the finish line (about 270 km/h = 75 m/s), that is $75 \\times 0.452 = 34$ m of offset. Impossible to compare anything.

</div>
`,
      video: {
        watch: ["What happens when you overlay two laps against time.", "Why corners line up when you use distance.", "How to read the delta alongside the speed."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**. Now look at both lines: **blue (A)** and **orange (B)**.",
          "Go through the lap with the mouse on the speed chart. Look for the places where the two lines **separate**.",
          "At those places, also look at **Brake**: does B start braking at the same meter as A?",
          "Look at the first chart, **Delta B − A**: where does it rise?",
        ],
      },
      checks: [
        { q: "At which meter does lap A start braking for T3? (when the brake starts to rise)", kind: "number", answer: 1202, tol: 8, unit: "m", why: "Around 1202 m, at 250 km/h." },
        { q: "And lap B for the same corner?", kind: "number", answer: 1168, tol: 8, unit: "m", why: "Around 1168 m: about 34 m earlier than the reference." },
        { q: "How many seconds into the lap is A when that braking starts? (read the time at the cursor or estimate)", kind: "number", answer: 18.0, tol: 0.5, unit: "s", hint: "Lap A averages about 56 m/s; or use the speed on the straight.", why: "About 18.0 s. By that point in the lap B is already somewhat behind: that is why you must compare by distance." },
        { q: "At the end of the lap, B is 0.452 s behind. At about 270 km/h, how many meters of offset would there be if you compared against time?", kind: "number", answer: 34, tol: 3, unit: "m", why: "270 / 3.6 = 75 m/s; × 0.452 = 34 m." },
      ],
      quiz: [
        { q: "Why are laps compared against distance?", options: ["Because it looks nicer", "Because each point on the axis is the same place on the track for both laps", "Because time isn't recorded", "Because of the regulations"], answer: 1, why: "Against time, the laps drift out of sync." },
        { q: "What is resampling by distance?", options: ["Recording faster", "Putting both laps on a common grid of meters, by interpolating", "Deleting samples", "Changing tracks"], answer: 1, why: "That way they can be overlaid and subtracted." },
        { q: "What is the time delta?", options: ["The speed difference", "t_B − t_A at each distance point", "The total time", "The gear difference"], answer: 1, why: "How much time B is behind A at that point on the track." },
        { q: "When is it better to look against time?", options: ["To compare braking", "For fast phenomena or how long something lasts", "Never", "Always"], answer: 1, why: "For example, how long a braking phase lasts or suspension vibrations." },
      ],
      cards: [
        { front: "Why is the chart axis distance?", back: "So that each point is the same place on the track for both laps. Against time they drift apart." },
        { front: "Time delta", back: "Δt(d) = t_B(d) − t_A(d): how much time B is behind A at each point of the lap." },
        { front: "Linear interpolation", back: "y(d) = y₁ + (y₂ − y₁)·(d − d₁)/(d₂ − d₁)" },
        { front: "T3 braking point: reference and Case 1", back: "A: 1202 m. B (Case 1): 1168 m, about 34 m earlier." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w01-s5",
      title: "Your first lap reading",
      concept: `
Today you bring together everything from this week and do your **first complete reading** of a lap, as a performance engineer would on their first day. You won't correct the driver yet (that starts in week 4): you will **describe** precisely what happens.

## The track map

The first thing an engineer memorizes is the track: where the straights, corners and braking zones are. RISE (short layout) is **5.34 km** long and has these sections:

| Section | Distance | What happens |
|---|---|---|
| T1 | ~5015 → 516 m (crosses the line) | Fast corner after the finish line |
| T2 | 516 → 930 m | Braking at ~682 m, medium corner (~134 km/h) |
| T3 | 930 → 1344 m | Braking at ~1202 m, **61 km/h hairpin** (the slowest) |
| T4 | 1344 → 2425 m | **Long straight** (314 km/h) and the heaviest braking, at ~2194 m (84 km/h) |
| T5 | 2425 → 2790 m | **Fast corner** at ~225-250 km/h |
| T6-7 | 2790 → 3480 m | Braking at ~3255 m, slow corner (~102 km/h) |
| T8-13 | 3480 → ~4840 m | **Linked corners section** (147-175 km/h) |
| T14 | ~4840 → 5015 m | Braking at ~4844 m, last slow corner (78 km/h) |

Corners are numbered in the order they are driven from the start. When the lab talks about "T3" or "T6-7", it means these sections: each one starts at its corner's braking zone and ends before the next braking zone.

## How to read a lap: from general to specific

1. **The time.** How long is it? Is it valid?
2. **The shape of the speed.** Peaks (ends of straights) and valleys (corners). Count how many straights and corners there are.
3. **The proportions.** What share of the lap is flat out? How much braking? A track with a lot of time flat out is a "power track"; with lots of corners, a "chassis track".
4. **The extremes.** Top and minimum speed, heaviest braking, fastest corner.
5. **The corners one by one.** For each speed valley: where braking starts, the minimum speed, which gear.

## What the LC26 reference lap says

- **Time**: 1:34.666, valid.
- **Average speed**: $\\bar v = \\dfrac{5339\\ \\text{m}}{94.666\\ \\text{s}} = 56.4\\ \\text{m/s} = 203\\ \\text{km/h}$
- **Braking**: the brake is pressed (more than 2 %) for **20 %** of the lap time.
- **Flat out**: throttle above 90 % almost **half** of the time (49 %). Notice a detail: it almost never reaches exactly 100 % (only 8 % of the time above 98 %). The AI driver modulates the throttle on the straights instead of flooring it; so when you want to know whether it is "flat out", check whether it is above 90 %, not 100 %.
- **Gear changes**: 56 in one lap.
- **Ten braking zones**, four of them heavy (T2, T3, T4 and T14) and the rest light touches in the linked corners section.

## What makes a good reading report

Engineers write down what they see briefly and with numbers. For example, for T3:

> *T3: braking at 1202 m from 250 km/h, brake peak 61 %, maximum deceleration 2.96 g. Minimum of 61 km/h in first gear at 1319 m. The slowest of the lap.*

Notice: **where, how much, which gear**. No opinions. That is the foundation on which decisions are made later.

<div class="example">

**Comparative reading (a preview of what is coming).** In Case 1, lap B loses 0.452 s. If you compare T3 on both:

- A: brakes at **1202 m** with a peak of **61 %**.
- B: brakes at **1168 m** with a peak of **40 %**.
- Both go through the corner at **61 km/h**.

B brakes 34 m earlier and more gently, and arrives at the corner just as fast. In other words: it over-brakes. In week 4 you will learn to correct it.

</div>

## Week 1 summary

1. Telemetry is the car's data. The engineer turns it into **decisions**.
2. The method: **compare → where → why → decide → verify**.
3. The **axes**: ax (+ accelerating), ay (+ right), yaw. The wheels: FL, FR, RL, RR.
4. **Inputs** (what the driver asks for) versus **responses** (what the car does).
5. **50 Hz**: one sample every 20 ms. **Nyquist**: we see up to 25 Hz.
6. Laps are compared **against distance**, and time becomes the **delta**.
`,
      video: {
        watch: ["When the driver brakes and when they get back on the throttle in each corner.", "How many gears they shift down in the slow corners.", "Which corners are flat out and which ones are hardest."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**. Use only lap **A** (blue) for your reading.",
          "Go through the lap and write in **Your notes** one line per slow corner (T2, T3, T4 and T14), as in the example: where it brakes, brake peak, minimum speed and gear.",
          "Then compare only **T3** of A and B. Write one line with the difference.",
          "Answer the questions below with what you have measured.",
        ],
      },
      checks: [
        { q: "At which meter does the T4 braking start on lap A?", kind: "number", answer: 2194, tol: 8, unit: "m", why: "Around 2194 m, from 307 km/h." },
        { q: "What is the minimum speed at T4?", kind: "number", answer: 84, tol: 3, unit: "km/h", why: "84 km/h, around 2344 m." },
        { q: "In which gear does the car go through the T3 hairpin?", kind: "number", answer: 1, tol: 0, unit: "gear", why: "In first. It is the slowest corner, at 61 km/h." },
        { q: "What is the minimum speed at T14 (the last corner)?", kind: "number", answer: 78, tol: 3, unit: "km/h", why: "78 km/h, around 4995 m." },
        { q: "At T3, how many meters earlier than A does B start braking?", kind: "number", answer: 34, tol: 8, unit: "m", why: "A brakes at 1202 m and B at 1168 m: 34 m earlier. It is one of the mistakes in Case 1." },
      ],
      quiz: [
        { q: "Which is the slowest corner at RISE?", options: ["T1", "T3", "T5", "T8"], answer: 1, why: "The T3 hairpin, at 61 km/h." },
        { q: "What does a good reading line for a corner include?", options: ["Color, shape and name", "Where it brakes, how much, minimum speed and gear", "Only the time", "The driver's opinion"], answer: 1, why: "Where, how much, which gear. No opinions." },
        { q: "The average speed of the reference lap is about...", options: ["120 km/h", "203 km/h", "260 km/h", "314 km/h"], answer: 1, why: "5339 m / 94.666 s = 56.4 m/s = 203 km/h." },
        { q: "In Case 1, B brakes 34 m earlier at T3 and goes through at the same minimum speed. What is it doing?", options: ["Over-braking", "Overshooting the entry", "Getting on the throttle late", "Nothing"], answer: 0, why: "It loses time braking earlier than necessary: it reaches corner speed too soon and rolls slowly up to the corner." },
      ],
      cards: [
        { front: "The 4 heavy braking zones at RISE", back: "T2 (~682 m), T3 (~1202 m), T4 (~2194 m, the heaviest) and T14 (~4844 m)." },
        { front: "Order for reading a lap", back: "Time → shape of the speed → proportions (throttle, brake) → extremes → corner by corner." },
        { front: "Average speed of the reference at RISE", back: "203 km/h (5339 m in 94.666 s)." },
        { front: "Example reading line for T3", back: "Braking at 1202 m from 250 km/h, peak 61 %, 2.96 g. Minimum 61 km/h in 1st at 1319 m." },
      ],
    },
  ],
  test: [
    { q: "What is the first thing an engineer does with a lap?", options: ["Change the setup", "Compare it with another one", "Look only at the time", "Ask the driver"], answer: 1, why: "Comparing is step 1." },
    { q: "In our telemetry, ay > 0 means...", options: ["Braking", "Accelerating", "Turning right", "Turning left"], answer: 2, why: "Positive lateral acceleration = right-hand corner." },
    { q: "The sampling rate of our telemetry is...", options: ["5 Hz", "50 Hz", "500 Hz", "5000 Hz"], answer: 1, why: "50 Hz: one sample every 20 ms." },
    { q: "At 50 Hz, what is the fastest thing we can see?", options: ["50 Hz", "25 Hz", "100 Hz", "10 Hz"], answer: 1, why: "The Nyquist frequency: half the sampling rate." },
    { q: "What is aliasing?", options: ["A sensor", "A false signal from sampling too slowly", "A type of corner", "A driver error"], answer: 1, why: "Like wheels that seem to spin backwards on video." },
    { q: "Why are laps compared against distance?", options: ["For looks", "So that each point is the same place on the track", "Because there is no time", "Because of the regulations"], answer: 1, why: "Against time they drift out of sync." },
    { q: "The time delta is...", options: ["v_B − v_A", "t_B − t_A at each distance point", "The total time", "The difference in gears"], answer: 1, why: "How much B is behind A at each point." },
    { q: "4 g of braking on a 70 kg driver is equivalent to a push of...", options: ["70 kg", "140 kg", "280 kg", "17 kg"], answer: 2, why: "4 × 70 kg." },
    { q: "Lots of steering and the car turns little: comparing input and response...", options: ["Oversteer", "Understeer", "Lockup", "Nothing"], answer: 1, why: "The car doesn't obey the steering wheel." },
    { q: "Which is the slowest corner at RISE?", options: ["T1", "T3", "T5", "T14"], answer: 1, why: "The T3 hairpin, at 61 km/h." },
  ],
};

export default content;
