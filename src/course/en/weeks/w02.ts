import type { WeekContent } from "../../types";
import { FIG_T3, FIG_DELTA_C1, FIG_GEARS } from "../figs";

const FIG_PENDIENTE = `<figure><svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<line x1="40" y1="190" x2="620" y2="190" stroke="#2a2d35"/><line x1="40" y1="20" x2="40" y2="190" stroke="#2a2d35"/>
<path d="M40,170 C120,165 160,60 260,45 L330,42 C360,42 380,150 420,165 L450,168 C500,160 560,70 620,55" fill="none" stroke="#338ced" stroke-width="2.2"/>
<line x1="95" y1="150" x2="175" y2="80" stroke="#ffc21a" stroke-width="1.5" stroke-dasharray="4 3"/><text x="70" y="70" fill="#ffc21a">rises steeply: strong acceleration</text>
<line x1="270" y1="44" x2="330" y2="42" stroke="#9a9ca5" stroke-width="1.5" stroke-dasharray="4 3"/><text x="250" y="30" fill="#9a9ca5">flat: constant speed</text>
<line x1="360" y1="70" x2="405" y2="150" stroke="#e76624" stroke-width="1.5" stroke-dasharray="4 3"/><text x="410" y="110" fill="#e76624">drops very fast: braking</text>
<text x="44" y="208" fill="#6d7079" font-size="11">distance →</text><text x="8" y="30" fill="#6d7079" font-size="11">v</text>
</svg><figcaption>The slope of the speed chart is the acceleration. Notice that braking is much steeper than acceleration.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w02-s1",
      title: "Speed and acceleration",
      concept: `
The speed chart is the most important one in telemetry: if you could only look at one, it would be this one. Today you will learn to really read it, and to work out from its **shape** how hard the car accelerates or brakes.

## The slope is the acceleration

Acceleration is how much speed changes per unit of time:

$$a = \\frac{dv}{dt} \\approx \\frac{\\Delta v}{\\Delta t}$$

On a speed-versus-time chart, acceleration is the **slope**: the steeper it is, the harder the car accelerates (if it rises) or brakes (if it falls).

${FIG_PENDIENTE}

But our charts are plotted against **distance**. There the slope is not exactly the acceleration. The relation is:

$$a = \\frac{dv}{dt} = \\frac{dv}{dx}\\cdot\\frac{dx}{dt} = v\\,\\frac{dv}{dx}$$

In other words: with the same slope per meter, more speed means more acceleration. At 300 km/h, a drop that looks gentle on the chart is actually brutal braking, because the car covers many meters per second. That is why, to read the real acceleration, you look directly at the **ax** channel, which measures it in g.

A useful formula that comes from this, for constant acceleration:

$$v_2^2 = v_1^2 + 2\\,a\\,\\Delta x$$

You will use it a lot in week 3 to calculate braking distances.

## Braking is much stronger than accelerating

Look at the speed chart of any lap: the drops are **much steeper** than the rises. On the LC26 reference lap:

| | Maximum |
|---|---|
| Accelerating | +1.77 g |
| Braking | −4.07 g |

Why? Because when braking, **all four tires** brake and **air resistance** helps too. When accelerating, only the **two rear wheels** push, the engine has limited power and the air holds the car back.

## Acceleration falls with speed

This is the most interesting part of today. Look at how the LC26 accelerates out of T3 (real data from the reference lap):

| Speed | Acceleration |
|---|---|
| 100 km/h | 1.5 g |
| 190 km/h | 1.5 g |
| 255 km/h | 0.48 g |
| 300 km/h | 0.30 g |
| 314 km/h | 0 g |

At low speed, the limit is the **grip** of the rear wheels: if the driver pressed harder, they would spin. That is why they use only 70-80 % throttle. At high speed, the limit is **power**. The force an engine of power $P$ can deliver at speed $v$ is:

$$F_{\\text{engine}} = \\frac{P}{v}$$

The faster you go, the less force the engine has to push with. And at the same time air resistance grows with the square of speed:

$$F_{\\text{air}} = \\tfrac{1}{2}\\,\\rho\\,C_d A\\,v^2$$

When the two forces are equal, the car can't accelerate any more: that is its **top speed**. On the LC26 it happens at 314 km/h. You will study it in depth in week 13.

<div class="example">

**How long each stretch takes.** On the straight after T3, the LC26 goes from 100 to 200 km/h in **2.2 s**, but from 200 to 300 km/h it takes **5.2 s**. The same extra 100 km/h costs more than twice the time, because power and air are in charge.

</div>

## Reading the shape of the speed

With this you can now read any speed chart:

- **Valleys**: corners. The deeper, the slower.
- **Steep drops before a valley**: braking zones. They start where the line breaks downward.
- **Rises that flatten out**: acceleration. At first it rises fast (grip limit) and then flattens (power and air limit).
- **Plateaus at the top**: top speed.
- **Small teeth on the rise**: gear changes (the drive is cut for an instant).
`,
      video: {
        watch: ["How many g are reached braking and how many accelerating.", "Why the air helps braking at high speed.", "How much of the braking is done by the discs and how much by the hybrid system."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1** and look at lap **A** (blue) in **Speed** and **Longitudinal acceleration**.",
          "Go to the exit of T3 (around 1340 m) and follow the straight to T4 (2190 m). Watch how the acceleration falls as speed rises.",
          "Find the moments when the car passes 100, 200 and 300 km/h and write down the lap time at each (it appears in the legend when you hover the mouse).",
          "Compare the T4 braking (2194 m) with the acceleration before it: which slope is steeper?",
        ],
      },
      checks: [
        { q: "What longitudinal acceleration does the car have around 1435 m (about 190 km/h)?", kind: "number", answer: 1.5, tol: 0.15, unit: "g", why: "About 1.5 g. At this speed the grip of the rear wheels is still the limit." },
        { q: "And around 1830 m (about 300 km/h)?", kind: "number", answer: 0.3, tol: 0.1, unit: "g", why: "About 0.3 g: five times less. At 300 km/h power and air are in charge." },
        { q: "How many seconds does it take to go from 200 to 300 km/h on that straight?", kind: "number", answer: 5.2, tol: 0.4, unit: "s", hint: "Find the lap time when it passes 200 km/h (around 1450 m) and 300 km/h (around 1830 m).", why: "From 25.8 s to 31.0 s: about 5.2 s. From 100 to 200 it took only 2.2 s." },
        { q: "Why does the car stop accelerating at 314 km/h?", kind: "choice", options: ["Because the straight ends", "Because the engine force (P/v) equals the air resistance", "Because the driver lifts", "Because the wheels spin"], answer: 1, why: "Engine force falls with speed and air grows with v²: when they are equal, that's it." },
      ],
      quiz: [
        { q: "On a speed-versus-time chart, acceleration is...", options: ["The height", "The slope", "The area", "The color"], answer: 1, why: "a = dv/dt: the slope." },
        { q: "Why does it brake much harder than it accelerates?", options: ["Because four wheels brake and the air helps; accelerating, two push and the air holds it back", "Because of the regulations", "Because the engine is small", "It isn't true"], answer: 0, why: "More wheels working and the air on your side." },
        { q: "The force an engine of power P delivers at speed v is...", options: ["P·v", "P/v", "P·v²", "Constant"], answer: 1, why: "F = P/v: the faster, the less force." },
        { q: "Air resistance grows with...", options: ["v", "v²", "√v", "It doesn't depend on v"], answer: 1, why: "F = ½·ρ·CdA·v²." },
      ],
      cards: [
        { front: "Relation between acceleration and slope against distance", back: "a = v · dv/dx. With the same slope, more speed = more acceleration." },
        { front: "v₂² = v₁² + 2·a·Δx", back: "Relation between speeds, (constant) acceleration and distance." },
        { front: "Engine force at speed v", back: "F = P / v. It falls with speed." },
        { front: "Aerodynamic drag", back: "F = ½ · ρ · CdA · v²" },
        { front: "LC26: 100→200 and 200→300 km/h", back: "2.2 s and 5.2 s." },
        { front: "What limits acceleration at low and at high speed?", back: "Low: the grip of the rear wheels (traction). High: power and air resistance." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w02-s2",
      title: "Throttle and progressive braking",
      concept: `
Throttle and brake are the driver's two most important inputs. They look simple (press or don't press), but in a good driver they are **progressive**: they are metered with millimeter precision. Today you will learn to read their shape.

## The brake: four phases

A heavy braking from a professional driver always has the same shape:

1. **Attack.** The pedal goes from 0 to the peak in a very short time (one or two tenths). The faster it reaches the peak, the less time is lost.
2. **Peak.** Maximum pressure, right at the start, when the car is fastest and has the most downforce (and therefore the most grip).
3. **Release ramp.** Pressure drops gradually as speed drops: with less speed there is less downforce, less grip, and if the pressure were held the wheels would lock.
4. **Release.** The pedal reaches zero, usually already inside the corner while the driver is turning (this is **trail braking**, week 4).

$$\\text{available grip} \\approx \\mu\\,(m g + F_{\\text{aero}}),\\qquad F_{\\text{aero}} \\propto v^2$$

This formula explains the release ramp: downforce falls with the square of speed, so the grip available for braking falls over the braking zone.

<div class="example">

**The reference lap's T3 braking, number by number** (real data):

| Distance | Time | Speed | Brake | Deceleration |
|---|---|---|---|---|
| 1199 m | 18.0 s | 250 km/h | 0 % | — |
| 1206 m | 18.1 s | 244 km/h | 58 % | −2.2 g |
| 1219 m | 18.3 s | 223 km/h | **61 %** | **−2.96 g** |
| 1255 m | 19.0 s | 159 km/h | 47 % | −2.3 g |
| 1284 m | 19.8 s | 102 km/h | 38 % | −1.75 g |
| 1300 m | 20.5 s | 71 km/h | 12 % | −0.7 g |
| 1310 m | 21.0 s | 63 km/h | 0 % | — |

The attack lasts one tenth, the peak comes right away and then the pressure drops smoothly over 3 seconds. A textbook braking.

</div>

## The throttle: metering traction

At the exit of a slow corner, the driver can't go flat out: the rear wheels would spin. So they **meter** it:

1. **First touch** at the apex or just after: 10-20 %, to stabilize the car.
2. **Ramp**: it rises as the car straightens and gains speed.
3. **Flat out** (or nearly) when the steering is straight and the speed is high enough that the engine can't spin the wheels.

At T3 on the reference lap, throttle starts at 1311 m (right at the apex) with 1 %, rises to 15-20 % while the car is still turning, and jumps to 60-80 % from 1340 m, when the steering is almost straight again.

## Throttle drops at gear changes

If you zoom in on the throttle on a straight, you will see it **drops to zero for an instant** at some gear changes (for example at 1361 and 1411 m after T3). It is the ignition cut during the shift: the system cuts the engine for a few hundredths so the gear goes in smoothly. It is not the driver lifting off.

## Careful: brake and throttle at the same time

In a normal race car, the driver almost never presses brake and throttle at the same time. If you see both pressed together in the telemetry, it could be:

- A specific technique (in some cars a bit of throttle is used under braking to stabilize the car).
- A mistake or a sensor problem.

In our telemetry, when there is brake the throttle is at zero.

## What the shape tells you

| What you see | What it means |
|---|---|
| The brake takes a while to reach the peak (slow attack) | Insecure driver: feeling for the grip |
| Low peak and long braking | Braking out of fear: losing time |
| The brake drops to zero abruptly before turning | No trail braking: the car may understeer on entry |
| Jerky throttle (up and down) | The car is spinning its wheels or the driver isn't comfortable |
| Flat out very late | Losing the exit, and that is paid for along the whole straight |
`,
      video: {
        watch: ["How fast the brake rises at the start.", "How the driver eases off the pedal while turning.", "How they meter the throttle at the exit of slow corners."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**. Zoom in on the **T3** braking zone (from 1150 to 1350 m) in **Brake** and **Speed**.",
          "Look at the four phases on lap A: attack, peak, release ramp and release. Write down at which meter each one is.",
          "Now look at lap **B** in the same braking zone: where does it start? What peak does it have? What shape?",
          "Zoom in on the **Throttle** at the exit of T3 (1300 to 1450 m) and look for the drops at the gear changes.",
        ],
      },
      checks: [
        { q: "What is B's brake peak at T3?", kind: "number", answer: 40, tol: 3, unit: "%", why: "40 %, versus A's 61 %. It brakes earlier and softer." },
        { q: "At which meter does A fully release the brake at T3?", kind: "number", answer: 1310, tol: 6, unit: "m", why: "Around 1310 m, practically at the apex. It has been easing off while turning." },
        { q: "At which meter does A touch the throttle again at T3?", kind: "number", answer: 1311, tol: 6, unit: "m", why: "Around 1311 m: right when it releases the brake, with a very small touch." },
        { q: "Given the shape of B's braking at T3 (earlier and with a lower peak), what diagnosis would you give?", kind: "choice", options: ["Braking out of fear: earlier and softer than the car allows", "Braking too hard", "Not braking", "Braking perfectly"], answer: 0, why: "It is the typical pattern of an insecure driver. You will correct it in week 4." },
      ],
      quiz: [
        { q: "Why does the brake pressure drop over the braking zone?", options: ["Because the driver gets tired", "Because downforce (∝ v²) falls and grip falls with it", "To save pads", "Because of the regulations"], answer: 1, why: "Less speed, less downforce, less grip: with the same pressure it would lock." },
        { q: "What does a slow brake attack indicate?", options: ["Confidence", "Insecurity: the driver is feeling for grip", "Cold brakes", "Nothing"], answer: 1, why: "A confident driver reaches the peak in one or two tenths." },
        { q: "The throttle drops to zero for an instant on a straight. Most likely it is...", options: ["The driver lifting", "The gear change cut", "An engine failure", "A braking zone"], answer: 1, why: "The system cuts for a few hundredths so the gear goes in smoothly." },
        { q: "Why doesn't the driver go flat out at the exit of a slow corner?", options: ["To save fuel", "Because the rear wheels would spin", "Because of the regulations", "They do go flat out"], answer: 1, why: "At low speed, the engine has more force than the wheels have grip." },
      ],
      cards: [
        { front: "The 4 phases of a braking zone", back: "Attack (fast) → peak (at the start) → release ramp (downforce falls) → release (already turning)." },
        { front: "T3 brake peak: A and B (Case 1)", back: "A: 61 % at 1202 m. B: 40 % at 1168 m." },
        { front: "The 3 throttle phases at the exit", back: "First touch (stabilize) → ramp (as it straightens) → flat out (steering straight)." },
        { front: "Low peak + long braking means...", back: "Braking out of fear: losing time." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w02-s3",
      title: "Gears and rpm",
      concept: `
A combustion engine only delivers its power in a narrow rev range. The gearbox keeps it there at any speed. Today you will learn to read gears and rpm, and to calculate the relation between them.

## The sawtooth

${FIG_GEARS}

When the car accelerates in a gear, rpm rise along with speed. When they reach the top (on the LC26, about **12,000 rpm**), the driver shifts to the next gear and the rpm drop (to about **10,400**). Then they rise again. The result is a **sawtooth**.

On the straight from T3 to T4 on the reference lap, the LC26 shifts from 1st to 8th in about 570 m:

| Shift | Distance | rpm before | rpm after | Speed |
|---|---|---|---|---|
| 1st → 2nd | 1362 m | 12,139 | 9,603 | 113 km/h |
| 2nd → 3rd | 1388 m | 10,863 | 10,372 | 141 km/h |
| 3rd → 4th | 1412 m | 11,746 | 10,362 | 164 km/h |
| 4th → 5th | 1443 m | 11,425 | 10,530 | 196 km/h |
| 5th → 6th | 1493 m | 12,050 | 10,495 | 229 km/h |
| 6th → 7th | 1627 m | 12,091 | 10,542 | 267 km/h |
| 7th → 8th | 1927 m | 12,111 | 10,593 | 308 km/h |

## The relation between speed and rpm

In a fixed gear, speed and rpm are proportional. The wheel turns $n_{\\text{wheel}} = n_{\\text{engine}}/i$ times, where $i$ is the **overall ratio** of that gear (gearbox × differential). The car's speed is:

$$v = \\frac{2\\pi\\, r_{\\text{wheel}}\\; n_{\\text{engine}}}{60 \\cdot i}$$

with $v$ in m/s, $n$ in rpm and $r$ in meters. You don't need to know the gearbox numbers: with one point from the telemetry you can calculate how many km/h each gear gives per 1000 rpm.

<div class="example">

**Example.** Just before shifting from 7th to 8th, the car is doing 308 km/h at 12,111 rpm. In 7th:

$$\\frac{308}{12{,}111} = 25.4\\ \\text{km/h per 1000 rpm}$$

Right after the shift, in 8th, it is at the same speed at 10,593 rpm: $308/10{,}593 = 29.1$ km/h per 1000 rpm. The ratio between the gears is $29.1/25.4 = 1.14$: 8th is 14 % "taller" than 7th.

</div>

## Does it hit the limiter in top gear?

This question is key for choosing the gear ratios. On the reference lap, the LC26 reaches 314 km/h in 8th at only **10,800 rpm**: it has about 1200 rpm to spare. That means **it is limited not by the gearbox but by the air** (there isn't enough power for more). If 8th were shorter, the car would accelerate a bit harder on the straight, but it would reach the same top speed. You will study this in week 13.

## How much time in each gear

Another useful reading: what percentage of the lap is spent in each gear. On the reference lap:

| Gear | 1st | 2nd | 3rd | 4th | 5th | 6th | 7th | 8th |
|---|---|---|---|---|---|---|---|---|
| % of time | 11 % | 7 % | 4 % | 12 % | 18 % | 23 % | 22 % | 4 % |

Only 4 % in 8th: at RISE there is only one straight long enough to use it.

## Downshifts

In braking zones, the driver shifts down gear by gear. At T3 on the reference lap, from 6th to 1st in about 45 m (from 1246 to 1290 m). Each downshift makes the rpm **jump** up (the engine has to spin faster at the same speed). If you downshift too early, the rpm go over the limit or the rear wheels lock for an instant: you will see it as a spike in the rear slip ratio (week 9).
`,
      video: {
        watch: ["What a \"seamless\" shift is (without cutting the drive).", "Why an F1 car has 8 gears and not 5 or 6.", "What it means for a gear to be \"tall\" or \"short\"."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**. Look at lap **A** in the **Gear** and **rpm** charts, from the exit of T3 (1340 m) to the T4 braking zone (2190 m).",
          "Hover the mouse just before and just after the shift from 7th to 8th (around 1927 m) and write down speed and rpm.",
          "Look at the rpm at the end of the straight, at top speed. Do they reach 12,000?",
          "Find the downshifts in the T3 braking zone and count how many gears it drops.",
        ],
      },
      checks: [
        { q: "At roughly what rpm does the LC26 shift gear?", kind: "number", answer: 12000, tol: 300, unit: "rpm", why: "About 12,000 rpm on almost every shift." },
        { q: "What rpm is the engine at the lap's top speed, in 8th?", kind: "number", answer: 10800, tol: 300, unit: "rpm", why: "About 10,800 rpm: it doesn't reach the limiter. It is limited by the air, not the gearbox." },
        { q: "In 7th, at 308 km/h and 12,111 rpm, how many km/h does each 1000 rpm give?", kind: "number", answer: 25.4, tol: 0.3, unit: "km/h", why: "308 / 12.111 (thousands of rpm) = 25.4 km/h per 1000 rpm." },
        { q: "What is the lowest gear it uses at T3?", kind: "number", answer: 1, tol: 0, unit: "gear", why: "First: T3 is a 61 km/h hairpin." },
        { q: "What does it indicate when the car doesn't hit the limiter in top gear?", kind: "choice", options: ["That the gearbox limits the top speed", "That the air limits the top speed, not the gearbox", "That the engine is broken", "Nothing"], answer: 1, why: "If it hit the limiter, the gearbox would be the limit. Since there are rpm to spare, the power isn't enough to overcome more air." },
      ],
      quiz: [
        { q: "What is the gearbox for?", options: ["Braking", "Keeping the engine in its power band at any speed", "Saving fuel", "Turning"], answer: 1, why: "The engine only delivers its power in a narrow rpm range." },
        { q: "In a fixed gear, speed and rpm are...", options: ["Independent", "Proportional", "Inversely related", "Random"], answer: 1, why: "v = 2π·r·n / (60·i)." },
        { q: "What happens to the rpm when shifting down?", options: ["They drop", "They jump up", "They don't change", "The engine stalls"], answer: 1, why: "At the same speed, a shorter gear makes the engine spin faster." },
        { q: "What percentage of the lap does the LC26 spend in 8th at RISE?", options: ["4 %", "20 %", "50 %", "80 %"], answer: 0, why: "Only one straight is long enough." },
      ],
      cards: [
        { front: "Speed, rpm and gear ratio", back: "v = 2π · r · n / (60 · i). In a fixed gear, v ∝ rpm." },
        { front: "LC26: shift rpm and rpm after the shift", back: "Shifts at ~12,000 rpm and drops to ~10,400." },
        { front: "LC26 in 8th at 314 km/h", back: "~10,800 rpm: doesn't reach the limiter. Limited by the air." },
        { front: "What is a \"tall\" gear?", back: "One that gives more speed per 1000 rpm (lower ratio)." },
        { front: "Sawtooth", back: "The shape of the rpm while accelerating: they rise in each gear and drop at each shift." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w02-s4",
      title: "Anatomy of a corner",
      concept: `
Every corner has the same phases, and each phase has its own signature in the telemetry. If you learn to separate them, you will be able to say not only *in which corner* a driver loses time, but *in which part of the corner*. It is the basic vocabulary of a track engineer.

## The four phases

${FIG_T3}

1. **Braking** (in a straight line). High brake, steering almost straight, speed falling very fast. Downshifts.
2. **Entry** (*turn-in*). The driver starts turning while still braking (trail braking). The brake goes down and the steering goes up: they cross.
3. **Apex**. The tightest and slowest point of the corner: minimum speed, maximum steering, neither brake nor throttle (or very little throttle). It is the moment of **transition** from braking to accelerating.
4. **Exit**. The steering unwinds, the throttle rises, speed grows. Upshifts.

## T3, phase by phase (real data from the reference lap)

| Phase | From → to | What you see |
|---|---|---|
| Braking | 1202 → 1290 m | Brake 61 % → 33 %, from 250 to 91 km/h, 6th → 1st |
| Entry | 1290 → 1310 m | Brake drops from 33 % to 0; steering goes from 8 % to 57 % |
| Apex | ~1319 m | 61 km/h, steering ~76 %, throttle at 10 % |
| Exit | 1336 → 1360 m | Steering drops to 20 %, throttle rises to 80 %, from 65 to 112 km/h |

Notice a detail: the steering is **negative** at T3. It is a **left-hander**. And the lateral acceleration is negative too (−1.6 to −1.8 g).

## What is lost in each phase

Each phase has its typical mistakes, and each mistake leaves a different footprint in the data:

| Phase | Typical mistake | Footprint in the data |
|---|---|---|
| Braking | Braking too early | B's brake starts earlier; speed drops earlier |
| Braking | Braking too softly | Lower brake peak, less deceleration |
| Entry | Releasing the brake abruptly | The brake drops vertically before turning |
| Apex | Going through too slowly | Minimum speed lower than the reference |
| Apex | Entering too fast (overshooting) | Higher minimum, but the car runs wide and exits badly |
| Exit | Getting on the throttle late | Throttle rises a few meters later than the reference |
| Exit | Too much throttle | Rear wheels spin, oversteer |

In weeks 4, 5 and 6 you will study them one by one: braking, cornering and exit.

## What each phase is worth

There is a classic engineers' rule: **a bad exit costs more than a bad entry**. Why? If you exit a corner leading onto a long straight 2 km/h slower, you are 2 km/h slower **along the whole straight**. If you enter badly, you only lose time in that corner.

A rough calculation: if a car is on average $\\Delta v$ slower over a distance $L$ at a speed $v$, it loses:

$$\\Delta t \\approx \\frac{L\\,\\Delta v}{v^2}$$

<div class="example">

**A slow exit from T3.** If the car exits T3 2 km/h slower and that difference shrinks along the 850 m straight (say it is on average 1 km/h = 0.28 m/s slower, at an average of about 250 km/h = 69 m/s):

$$\\Delta t \\approx \\frac{850 \\times 0.28}{69^2} = 0.05\\ \\text{s}$$

Half a tenth for just 2 km/h. On a lap with 14 corners, that adds up.

</div>

## Slow, medium and fast corners

Not every corner is driven the same way:

- **Slow** (< 120 km/h, like T3 or T14): the limit is mechanical traction. They are won in **braking** and on **exit**.
- **Medium** (120-200 km/h, like T2 or T6-7): a balance of everything.
- **Fast** (> 200 km/h, like T5): the limit is downforce. They are won in **minimum (mid-corner) speed**; there is hardly any braking.
`,
      video: {
        watch: ["Where each phase starts and ends.", "Why the apex is the transition point between braking and accelerating.", "Why the exit is said to be more important than the entry."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1**. Zoom in on **T3** (1150 to 1470 m) and look at lap A's **Speed**, **Throttle**, **Brake**, **Steering** and **Gear** together.",
          "Mark in your notes where each phase starts: braking, entry, apex and exit.",
          "Do the same with **T14** (4800 to 5100 m).",
          "Compare A and B at T3 phase by phase: in which phase do they separate?",
        ],
      },
      checks: [
        { q: "What is A's maximum steering at T3, in absolute value?", kind: "number", answer: 77, tol: 5, unit: "%", hint: "The steering is negative (left-hander). Look for the most negative value.", why: "Around −0.77, that is 77 % of maximum steering lock, at the apex." },
        { q: "Is T3 a right-hander or a left-hander?", kind: "choice", options: ["Right-hander", "Left-hander"], answer: 1, why: "Steering and lateral acceleration are negative: left-hander." },
        { q: "In which phase of T3 does B lose time?", kind: "choice", options: ["Braking", "Apex", "Exit"], answer: 0, why: "It brakes 34 m earlier and softer, and goes through the apex at the same speed: the time is lost under braking." },
        { q: "What is the minimum speed at T14 on lap A?", kind: "number", answer: 78, tol: 3, unit: "km/h", why: "78 km/h, around 4995 m. Another slow corner." },
      ],
      quiz: [
        { q: "What happens at the apex?", options: ["Maximum brake", "Minimum speed and the transition from braking to accelerating", "Top speed", "Shift to 8th"], answer: 1, why: "It is the slowest and tightest point." },
        { q: "On entry, brake and steering...", options: ["Rise together", "Cross: the brake goes down and the steering goes up", "Are at zero", "Are at maximum"], answer: 1, why: "That is trail braking." },
        { q: "Why does a bad exit cost more than a bad entry?", options: ["It isn't true", "Because you are slower along the whole following straight", "Because of wear", "Because of the regulations"], answer: 1, why: "The speed difference is carried over many meters." },
        { q: "In a fast corner (> 200 km/h), time is mostly gained in...", options: ["Braking", "Minimum speed", "The exit", "The gear change"], answer: 1, why: "There is hardly any braking: downforce is in charge." },
      ],
      cards: [
        { front: "The 4 phases of a corner", back: "Braking → entry (turn-in) → apex → exit." },
        { front: "Footprint of \"braking too early\"", back: "B's brake starts earlier and the speed drops earlier, with the same minimum." },
        { front: "Footprint of \"late on the throttle\"", back: "B's throttle rises a few meters later than A's after the apex." },
        { front: "Time lost by being Δv slower over L meters", back: "Δt ≈ L · Δv / v²" },
        { front: "T3 at RISE", back: "Left-hand hairpin: braking at 1202 m, apex at 61 km/h in 1st around 1319 m." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w02-s5",
      title: "The time delta",
      concept: `
The **time delta** is the chart engineers use most. It tells you, at each meter of the lap, how much time one lap is behind another. With it you go from "B is 0.45 s slower" to "B loses 0.37 s at T3 and 0.11 s at T14". Today you will learn to calculate it and, above all, to read it.

## The definition

$$\\Delta t(d) = t_B(d) - t_A(d)$$

where $t_A(d)$ is the time lap A had taken when it passed meter $d$ (and the same for B). It is calculated by resampling both laps by distance (week 1) and subtracting the time channel.

- If $\\Delta t$ is **positive**, B is **behind** A at that point.
- At the end of the lap, $\\Delta t$ is the lap time difference.

## The golden rule: look at the slope, not the height

This is the most common mistake when reading a delta. **The height** tells you how much B has lost *since the start*. **The slope** tells you where it is losing it *right now*.

- Delta **rises**: B loses time in that section.
- Delta **falls**: B gains time in that section.
- Delta **flat**: they are equally fast (even if B is behind).

The slope of the delta is related to the speed difference:

$$\\frac{d(\\Delta t)}{dd} = \\frac{1}{v_B} - \\frac{1}{v_A} \\approx \\frac{v_A - v_B}{v^2}$$

In other words, the delta rises where B is slower than A, and **rises more in slow sections** (because $v^2$ is small). Being 10 km/h slower at 60 km/h costs much more than at 300 km/h.

<div class="example">

**Why slow corners weigh so much.** Being 5 km/h slower over 100 m:

- At 300 km/h (83 m/s): $\\Delta t \\approx \\dfrac{100 \\times 1.39}{83^2} = 0.020$ s
- At 80 km/h (22 m/s): $\\Delta t \\approx \\dfrac{100 \\times 1.39}{22^2} = 0.29$ s

Fourteen times more in the slow corner!

</div>

## The Case 1 delta

${FIG_DELTA_C1}

Read the chart like an engineer:

1. **From 0 to 1200 m**: the delta is flat and slightly below zero (−0.013 s). B is even a little faster: tiny differences that don't matter.
2. **From 1200 to 1320 m (T3)**: the delta shoots up to +0.36 s. **This is the main problem**.
3. **From 1400 to 4800 m**: flat. B is as fast as A, although it is 0.36 s behind.
4. **From 4800 to 4990 m (T14)**: it rises again, +0.11 s. **Second problem**.
5. **From 5000 to the finish line**: it drops a little (−0.03 s). B comes out of T14 with the lap "realigned" and recovers a few hundredths.

Total: **+0.454 s**, which matches the lap time difference (0.452 s; the small difference is due to resampling).

## From the delta to the cause

The delta tells you **where**. To know **why**, you look at the other channels right in that section. At T3 in Case 1:

- **Speed**: B starts slowing earlier (around 1168 m instead of 1202 m).
- **Brake**: B presses earlier and softer (40 % versus 61 %).
- **Minimum speed**: the same (61 km/h).

Conclusion: B loses 0.37 s by **braking too early** at T3. In week 4 you will give it the instruction to correct it.

## Why the delta is so powerful

- It tells you **how much** each problem is worth. If one problem is worth 0.37 s and another 0.02 s, you know where to start.
- It is **cumulative**: if you fix T3, the whole delta after it drops by 0.37 s.
- It works with **any pair** of laps: driver versus teammate, today's lap versus yesterday's, setup A versus setup B.

> This week's method: **delta to find where → channels to understand why**.
`,
      video: {
        watch: ["How to read speed, throttle and brake on a lap.", "How the chart shows where one driver is faster than another.", "Which kinds of corner make the most difference."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Open **Case 1** and look at the **Delta B − A** chart, at the very top.",
          "Go through the lap and write down every section where the delta **rises**. For each one, measure how much it rises (value at the end of the section minus value at the start).",
          "For each section, scroll down to **Speed** and **Brake** and write a line explaining why B loses time there.",
          "Look at the case's **Time lost per corner** table and compare it with what you measured.",
        ],
      },
      checks: [
        { q: "How much does the delta rise at T3 (from ~1150 to ~1400 m)?", kind: "number", answer: 0.37, tol: 0.03, unit: "s", why: "From −0.013 to +0.361 s: about 0.37 s." },
        { q: "How much does it rise at T14 (from ~4800 to ~5000 m)?", kind: "number", answer: 0.11, tol: 0.03, unit: "s", why: "From 0.362 to 0.473 s: about 0.11 s." },
        { q: "Between 2000 and 4000 m the delta is flat at +0.36 s. What does that mean?", kind: "choice", options: ["That B loses time there", "That B is equally fast; it lost the 0.36 s earlier", "That B gains time", "That there is an error"], answer: 1, why: "The height is what was lost since the start; a flat slope means it loses nothing in that section." },
        { q: "What does B do at T14 to lose time? (look at the brake)", kind: "choice", options: ["Brakes earlier than A", "Gets on the throttle late", "Goes through faster"], answer: 0, why: "It brakes at 4820 m instead of 4844 m, with a lower peak: the same mistake as at T3." },
      ],
      quiz: [
        { q: "The time delta falls in a section. That means...", options: ["B loses time there", "B gains time there", "They are equal", "There is an error"], answer: 1, why: "Negative slope = B is recovering." },
        { q: "What does the height of the delta at a point tell you?", options: ["What B loses in that section", "What B has lost since the start", "The speed", "Nothing"], answer: 1, why: "The slope tells you where; the height, the accumulated total." },
        { q: "Being 5 km/h slower over 100 m costs more...", options: ["At 300 km/h", "At 80 km/h", "The same", "It depends on the gear"], answer: 1, why: "The loss goes with 1/v²: much more in slow sections." },
        { q: "This week's method is...", options: ["Channels and then delta", "Delta to find where and channels for the why", "Only the final time", "Ask the driver"], answer: 1, why: "First where, then why." },
      ],
      cards: [
        { front: "Time delta", back: "Δt(d) = t_B(d) − t_A(d). Positive = B is behind." },
        { front: "Golden rule of the delta", back: "Look at the slope, not the height. Rises = B loses there. Falls = B gains." },
        { front: "Slope of the delta", back: "d(Δt)/dd ≈ (v_A − v_B) / v². It weighs much more in slow sections." },
        { front: "Case 1: where B loses time", back: "T3: +0.37 s (brakes early). T14: +0.11 s (brakes early). Total 0.45 s." },
      ],
    },
  ],
  test: [
    { q: "On a speed-versus-distance chart, acceleration is...", options: ["The slope alone", "v · dv/dx", "The height", "The area"], answer: 1, why: "a = v · dv/dx." },
    { q: "What limits the LC26's acceleration at 300 km/h?", options: ["Grip", "Power and air resistance", "The brakes", "The steering"], answer: 1, why: "F = P/v and the air grows with v²." },
    { q: "Why does the brake pressure drop over the braking zone?", options: ["The driver gets tired", "Downforce falls and grip falls with it", "To save", "Regulations"], answer: 1, why: "F_aero ∝ v²." },
    { q: "The throttle drops to 0 for an instant in the middle of a straight. Most likely:", options: ["The driver lifts", "Gear change cut", "A failure", "Braking"], answer: 1, why: "Ignition cut during the shift." },
    { q: "The LC26 reaches top speed in 8th at 10,800 rpm (limiter at ~12,000). What limits top speed?", options: ["The gearbox", "The air", "The driver", "The tires"], answer: 1, why: "It has rpm to spare: the power isn't enough for more air." },
    { q: "In which phase of the corner is the minimum speed?", options: ["Braking", "Entry", "Apex", "Exit"], answer: 2, why: "The apex." },
    { q: "Brake and steering cross like an X in...", options: ["Straight-line braking", "The entry (trail braking)", "The exit", "The straight"], answer: 1, why: "The brake goes down while the steering goes up." },
    { q: "The delta rises between 1200 and 1320 m. It means...", options: ["B gains there", "B loses there", "They are equal", "Error"], answer: 1, why: "Positive slope." },
    { q: "The delta is flat at +0.36 s. It means...", options: ["B loses 0.36 s in that section", "B is equally fast in that section", "B gains", "Nothing"], answer: 1, why: "The height is the accumulated total." },
    { q: "Where does being a little slower weigh most?", options: ["On fast straights", "In slow corners", "The same", "At the finish line"], answer: 1, why: "Δt ∝ 1/v²." },
  ],
};

export default content;
