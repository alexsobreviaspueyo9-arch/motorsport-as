import type { WeekContent } from "../../types";

const FIG_PERFIL = `<figure><svg viewBox="0 0 640 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<defs><marker id="a14" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#9a9ca5"/></marker>
<marker id="a14o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#e76624"/></marker></defs>
<path d="M150,95 C200,80 330,78 470,100 C340,112 210,118 150,95 Z" fill="#2a2d35" stroke="#e8e9ec" stroke-width="1.5" transform="rotate(10 310 100) scale(1,-1) translate(0,-200)"/>
<line x1="40" y1="60" x2="120" y2="60" stroke="#9a9ca5" marker-end="url(#a14)"/><line x1="40" y1="100" x2="120" y2="100" stroke="#9a9ca5" marker-end="url(#a14)"/><line x1="40" y1="140" x2="120" y2="140" stroke="#9a9ca5" marker-end="url(#a14)"/>
<text x="40" y="45" fill="#9a9ca5" font-size="11">air (speed V)</text>
<text x="330" y="60" fill="#e76624" font-size="11">pressure side (top): slower air, higher pressure</text>
<text x="330" y="160" fill="#338ced" font-size="11">suction side (bottom): faster air, lower pressure</text>
<line x1="310" y1="105" x2="310" y2="195" stroke="#e76624" stroke-width="3" marker-end="url(#a14o)"/><text x="318" y="192" fill="#e76624">downforce (toward the ground)</text>
<line x1="315" y1="100" x2="395" y2="100" stroke="#ffc21a" stroke-width="2" marker-end="url(#a14o)"/><text x="400" y="104" fill="#ffc21a" font-size="11">drag</text>
<text x="160" y="205" fill="#9a9ca5" font-size="11">α = angle of attack between the chord and the air</text>
</svg><figcaption>A car wing is an airplane wing turned upside down: the curved side faces the ground, so the lift pushes downward (downforce).</figcaption></figure>`;

const FIG_CL = `<figure><svg viewBox="0 0 640 230" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="12">
<line x1="60" y1="200" x2="610" y2="200" stroke="#2a2d35"/><line x1="60" y1="20" x2="60" y2="200" stroke="#2a2d35"/>
<path d="M60,190 L120,160 L180,130 L240,100 L300,72 L350,55 L385,50 L410,56 L440,90 L480,115 L540,125 L600,128" fill="none" stroke="#338ced" stroke-width="2.5"/>
<path d="M120,160 L300,72" fill="none" stroke="#9a9ca5" stroke-dasharray="4 3"/>
<text x="150" y="105" fill="#9a9ca5" font-size="11">linear region: CL ≈ 2π·α</text>
<circle cx="385" cy="50" r="5" fill="#e76624"/><text x="395" y="42" fill="#e76624" font-size="11">maximum CL</text>
<text x="450" y="80" fill="#e05a7a" font-size="11">stall</text>
<text x="335" y="220" fill="#9a9ca5" font-size="11" text-anchor="middle">angle of attack α →</text>
<text x="12" y="16" fill="#9a9ca5" font-size="11">CL (downforce)</text>
</svg><figcaption>Typical airfoil curve: downforce grows almost linearly with the angle, reaches a maximum and drops suddenly when the air separates from the suction side.</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w14-s1",
      title: "Pressure and speed: Bernoulli",
      concept: `
The **aerodynamics** block begins: three weeks, from the physics of air to choosing the LC26's aero setup. It is the field that moves the most money in F1 and one of the two jobs you are interested in (Aero engineer).

## The air pushes

Air has mass (1.2 kg per cubic meter at sea level) and **pressure**: about 101,000 Pa, that is, about **10 metric tons per square meter**, from all sides at once. We don't feel it because it balances out. A wing works by creating a **small difference** in pressure between its two sides: 1-3 % is enough to generate tons of downforce.

## The Bernoulli equation

Along a streamline, in a lossless flow:

$$p + \\tfrac{1}{2}\\rho v^2 = \\text{constant}$$

- $p$: static pressure (the one that pushes on surfaces).
- $\\tfrac{1}{2}\\rho v^2$: **dynamic pressure** $q$ (the energy of the motion).

If the air **speeds up**, its pressure **drops**. If it slows down, the pressure rises.

<div class="example">

**How big the dynamic pressure is.** At 250 km/h (69.4 m/s):

$$q = \\tfrac{1}{2} \\times 1.2 \\times 69.4^2 = 2890\\ \\text{Pa}$$

If on a 1 m² wing the bottom side has, on average, $-1.5\\,q$ and the top side $+0.5\\,q$, the difference is $2q = 5780$ Pa: **590 kg of downforce** from a single square meter.

</div>

## The pressure coefficient

To compare at any speed we use:

$$C_p = \\frac{p - p_\\infty}{q_\\infty} = 1 - \\left(\\frac{v}{v_\\infty}\\right)^2$$

- $C_p = 1$: stagnation point (the air comes to a complete stop, at the leading edge).
- $C_p = 0$: the air moves at the free-stream speed.
- $C_p < 0$: suction. On the suction side of an F1 wing it reaches $C_p \\approx -3$ or $-4$.

## Forces as coefficients

$$L = \\tfrac{1}{2}\\rho v^2 S\\, C_L \\qquad D = \\tfrac{1}{2}\\rho v^2 S\\, C_D$$

$C_L$ (downforce) and $C_D$ (drag) have no units: they say how good an airfoil is, regardless of speed and size. What changes with speed is $q$: **downforce goes with $v^2$**.
`,
      video: {
        watch: ["Why faster air has lower pressure.", "What dynamic pressure is.", "The \"equal transit time\" myth (it's false)."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Open the **Wind tunnel** with the default wing and wait for **Stable**.",
          "Choose the **Pressure** view: find the stagnation point (red, at the leading edge) and the suction zone (blue).",
          "Switch to the **Velocity** view: where is the air fastest? Does it match the low-pressure zone?",
          "Turn on **Streamlines**: do they bunch together or spread apart where the air speeds up?",
        ],
      },
      checks: [
        { q: "Dynamic pressure at 300 km/h (ρ = 1.2):", kind: "number", answer: 4167, tol: 30, unit: "Pa", why: "0.5 × 1.2 × 83.3² = 4167 Pa." },
        { q: "If the air moves at 1.5 times the free-stream speed, what is C_p?", kind: "number", answer: -1.25, tol: 0.02, unit: "", why: "1 − 1.5² = −1.25." },
        { q: "In the tunnel, does the fastest-air zone match the lowest-pressure zone?", kind: "choice", options: ["Yes", "No"], answer: 0, why: "Bernoulli: more speed, less pressure." },
      ],
      quiz: [
        { q: "Bernoulli says that if the air speeds up...", options: ["Its pressure rises", "Its pressure drops", "Nothing changes", "It heats up"], answer: 1, why: "p + ½ρv² constant." },
        { q: "Downforce grows with...", options: ["v", "v²", "v³", "It doesn't depend on v"], answer: 1, why: "L = ½ρv²SC_L." },
        { q: "C_p = 1 means...", options: ["Maximum suction", "Stopped air (stagnation)", "Free stream", "Nothing"], answer: 1, why: "Leading edge." },
      ],
      cards: [
        { front: "Bernoulli", back: "p + ½ρv² = constant: faster air, lower pressure." },
        { front: "Dynamic pressure", back: "q = ½ρv². At 250 km/h ≈ 2890 Pa." },
        { front: "Downforce and drag", back: "L = q·S·C_L · D = q·S·C_D" },
        { front: "Pressure coefficient", back: "C_p = 1 − (v/v∞)². Stagnation 1; suction < 0." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w14-s2",
      title: "How a wing makes downforce",
      concept: `
${FIG_PERFIL}

## Two ways to see it (both are true)

1. **Pressures**: the curved side (the suction side, facing the ground) speeds up the air; its pressure drops. The other side has slightly more pressure. The difference pushes the wing **downward**.
2. **Action and reaction**: the wing deflects the air **upward**. Changing the direction of a mass of air takes a force; the reaction pushes the wing down.

$$L = \\dot m\\, \\Delta v_{\\perp}$$

## The parameters of an airfoil

Our tunnel uses **4-digit NACA** airfoils. NACA 4412:

- **4**: maximum camber of 4 % of the chord.
- **4**: that camber sits at 40 % of the chord.
- **12**: maximum thickness of 12 %.

Effects:

| Parameter | More... |
|---|---|
| **Camber** | More downforce at any angle (the C_L–α curve moves up). Slightly more drag. |
| **Angle of attack** | More downforce, up to the stall. |
| **Thickness** | Stalls more gently and at a higher angle; slightly more drag. |

## Thin airfoil theory

For a thin airfoil at small angles, the theory gives a beautiful result:

$$C_L \\approx 2\\pi\\, (\\alpha - \\alpha_{L0})$$

with $\\alpha$ in radians and $\\alpha_{L0}$ the zero-lift angle (negative if there is camber: a cambered airfoil makes downforce even at 0°).

<div class="example">

**Symmetric airfoil at 6°.** $\\alpha = 6° = 0.105$ rad. $C_L \\approx 2\\pi \\times 0.105 = 0.66$.

With 4 % camber, $\\alpha_{L0} \\approx -4°$, so at 6° the effective angle is 10°: $C_L \\approx 2\\pi \\times 0.175 = 1.10$.

(In our tunnel, because it works at a very low Reynolds number, the values come out lower; the **trends** are the same.)

</div>

## A real wing is finite

At the tips of a wing, air from the pressure side leaks around to the suction side and forms **tip vortices**. That takes away downforce and adds **induced drag**:

$$C_{D,i} = \\frac{C_L^2}{\\pi\\, e\\, AR}$$

with $AR$ = span²/area (aspect ratio) and $e \\approx 0.7$-$0.9$. That's why wings have **endplates**: they reduce the air leaking around the tips.
`,
      video: {
        watch: ["The inverted wing.", "Tip vortices and endplates.", "How much downforce each wing makes."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Open the **Wind tunnel**. Set **Camber** to 0 % (symmetric airfoil) and **Angle of attack** to 6°. Wait for Stable and note the downforce.",
          "Raise the camber to 4 % and then to 8 %, at the same angle. Note the downforce and the drag.",
          "Go back to 4 % and change **Thickness** from 12 % to 20 %. What changes?",
          "Set the camber to 0 % and the angle to 0°: is there any downforce? Why?",
        ],
      },
      checks: [
        { q: "Thin airfoil theory: C_L of a symmetric airfoil at 8°:", kind: "number", answer: 0.88, tol: 0.02, unit: "", why: "2π × 0.1396 = 0.877." },
        { q: "A symmetric airfoil at 0°, in the tunnel, gives...", kind: "choice", options: ["Lots of downforce", "Almost no downforce", "Upward lift"], answer: 1, why: "With no camber and no angle there is no asymmetry." },
        { q: "Raising the camber at the same angle, the downforce...", kind: "choice", options: ["Goes up", "Goes down", "Stays the same"], answer: 0, why: "The C_L–α curve shifts upward." },
      ],
      quiz: [
        { q: "NACA 2412 has a thickness of...", options: ["2 %", "4 %", "12 %", "24 %"], answer: 2, why: "The last two digits." },
        { q: "C_L ≈ 2π·α is valid...", options: ["Always", "At small angles, for thin airfoils", "Only in stall", "Never"], answer: 1, why: "Linear region." },
        { q: "Endplates are there to...", options: ["Decorate", "Reduce the air leaking around the tips (vortices)", "Brake", "Cool"], answer: 1, why: "Less induced drag." },
      ],
      cards: [
        { front: "4-digit NACA (e.g. 4412)", back: "Camber 4 % · at 40 % of the chord · thickness 12 %." },
        { front: "Thin airfoil theory", back: "C_L ≈ 2π(α − α_L0), α in radians." },
        { front: "Induced drag", back: "C_Di = C_L² / (π e AR). That's why there are endplates." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w14-s3",
      title: "Angle of attack and stall",
      concept: `
${FIG_CL}

## Stall

As the angle rises, the air on the suction side has to "climb a hill" of pressure that gets steeper and steeper toward the trailing edge (the **adverse gradient**). The layer of air attached to the airfoil, the **boundary layer**, loses energy and at some point **separates**. Behind it there is a zone of churning air: downforce drops suddenly and drag shoots up. That is the **stall**.

## Three regions

1. **Linear**: downforce grows in proportion to the angle. Drag grows little.
2. **Maximum** ($C_{L,\\text{max}}$): the angle just before separation.
3. **Stall**: the air separates. Downforce drops, drag rises a lot, and the flow **oscillates** (vortices shed alternately: in the tunnel you see it as a state that never settles).

## The Reynolds number

$$Re = \\frac{\\rho\\, v\\, c}{\\mu}$$

It measures whether the air's inertia or its viscosity is in charge. An F1 wing works at $Re \\approx 10^6$; our tunnel, at **2400**, because simulating a million takes a far finer mesh. At low Reynolds numbers, the boundary layer is "stickier" and thicker: $C_L$ values come out lower and the stall gentler. **The trends are real; the exact numbers are not.** It is an important lesson for an aerodynamicist: you always have to know what limits your tool (tunnel, CFD or track).

## Efficiency

$$E = \\frac{C_L}{C_D}$$

The angle of **best efficiency** comes **before** the angle of maximum downforce: near the maximum, each extra degree gives little extra downforce and a lot of drag.

<div class="example">

**Which angle to choose.** At a circuit with long straights (Monza) efficiency matters: a low angle, near the maximum of $C_L/C_D$. At a slow, twisty one (Monaco) downforce matters: an angle near the maximum of $C_L$, **with a margin** so as not to stall when the car pitches or runs behind another car.

</div>
`,
      video: {
        watch: ["What the boundary layer is.", "Why it separates at high angles.", "What happens to downforce and drag in a stall."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Open the **Wind tunnel** with the default wing. Set the **Angle of attack** to 4°, 10°, 16° and 22°.",
          "At each one wait for **Stable** (or for it to oscillate) and note downforce, drag and efficiency.",
          "With **Streamlines** on, at what angle do you see the air separate from the bottom side?",
          "At what angle is downforce highest? And efficiency?",
        ],
      },
      checks: [
        { q: "Is the angle of best efficiency before or after the angle of maximum downforce?", kind: "choice", options: ["Before", "After", "It's the same"], answer: 0, why: "Near the maximum, drag grows much faster than downforce." },
        { q: "Re of a wing with a 0.3 m chord at 250 km/h (μ = 1.8·10⁻⁵, ρ = 1.2):", kind: "number", answer: 1390000, tol: 30000, unit: "", why: "1.2 × 69.4 × 0.3 / 1.8·10⁻⁵ ≈ 1.39 million." },
        { q: "In the tunnel, at 22°, the state...", kind: "choice", options: ["Settles right away", "Oscillates: the flow has separated", "There is no air"], answer: 1, why: "Vortex shedding in stall." },
      ],
      quiz: [
        { q: "Stall happens because...", options: ["The air heats up", "The boundary layer separates from the suction side", "The wing breaks", "Speed drops"], answer: 1, why: "Adverse gradient." },
        { q: "The tunnel works at Re ≈ 2400. That means...", options: ["The numbers are exact", "The trends hold, the exact numbers don't", "It's useless", "It's better than reality"], answer: 1, why: "Know the limits of the tool." },
        { q: "At Monaco you look for...", options: ["Minimum drag", "Lots of downforce, with a margin to the stall", "Zero angle", "Nothing"], answer: 1, why: "Slow circuit." },
      ],
      cards: [
        { front: "Stall", back: "The boundary layer separates: downforce drops and drag rises." },
        { front: "Reynolds number", back: "Re = ρvc/μ. F1 ~10⁶; our tunnel ~2400 (trends yes, numbers no)." },
        { front: "Efficiency", back: "E = C_L/C_D. Its maximum comes before the downforce maximum." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w14-s4",
      title: "Practice: tunnel sweep",
      concept: `
Today you do an **angle sweep**: the basic test of any airfoil, in a tunnel or in CFD. It is the first plot an aerodynamicist makes with a new design.

## The protocol

1. Fix the geometry (airfoil, camber, thickness).
2. Step through the angles from −4° to 20°, waiting for the flow to settle at each one.
3. Plot three curves: $C_L(\\alpha)$, $C_D(\\alpha)$ and $C_L/C_D(\\alpha)$. Sometimes also the **polar**: $C_L$ against $C_D$.
4. Read off: slope of the linear region, $C_{L,\\text{max}}$ and its angle, angle of best efficiency, stall behavior (abrupt or gentle).

## Comparing designs

The tunnel keeps up to **three sweeps** on the plot. That way you can compare, for example:

- Camber 2 %, 4 % and 8 %.
- Thickness 8 %, 12 % and 20 %.

<div class="example">

**What to expect** (trends):

- **More camber**: the whole downforce curve moves up; the stall may come a little earlier.
- **More thickness**: the stall comes later and is gentler; at low angles, slightly more drag.
- **The polar**: the point where a line from the origin touches the curve is the point of best efficiency.

</div>

## Writing up the result like an aerodynamicist

A tunnel report has: configuration tested, conditions (Re, speed), plots, key numbers (slope, $C_{L,\\text{max}}$, best $E$) and **limitations** (low Re, 2D, no ground). Without the limitations, an aerodynamics report is not serious.
`,
      video: {
        watch: ["How an angle sweep is done.", "What the C_L–C_D polar is.", "How one airfoil is compared with another."],
      },
      practice: {
        kind: "tunnel",
        steps: [
          "Open the **Wind tunnel** and press **Angle sweep** with the default wing (it takes 1-3 minutes).",
          "Change **Camber** to 8 % and run another sweep. Then set **Thickness** to 20 % and run a third.",
          "Compare the three curves: which one has the highest maximum downforce? Which stalls most gently? Which has the best efficiency?",
          "Write a five-line tunnel report in your notes, including its limitations.",
        ],
      },
      checks: [
        { q: "More thickness usually makes the stall...", kind: "choice", options: ["More abrupt", "Gentler and at a higher angle", "The same"], answer: 1, why: "The rounded leading edge helps the air stay attached." },
        { q: "On the polar, the point of best efficiency is...", kind: "choice", options: ["The one with the most downforce", "Where the line from the origin touches the curve", "The one with the least drag"], answer: 1, why: "Maximum of C_L/C_D." },
      ],
      quiz: [
        { q: "An angle sweep gives...", options: ["Just one number", "The C_L, C_D and C_L/C_D curves against angle", "Top speed", "The weight"], answer: 1, why: "The basic test." },
        { q: "A serious tunnel report includes...", options: ["Only the good parts", "The limitations of the test", "The budget", "Nothing"], answer: 1, why: "Re, 2D, no ground..." },
      ],
      cards: [
        { front: "Angle sweep", back: "C_L(α), C_D(α), C_L/C_D(α) and the polar. Read the slope, C_L max, best E and the stall." },
        { front: "Tunnel report", back: "Configuration · conditions · plots · key numbers · limitations." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w14-s5",
      title: "Basic aerodynamics test",
      concept: `
## Summary

1. **Bernoulli**: $p + \\tfrac12 \\rho v^2$ constant. Fast air, low pressure.
2. **Forces**: $L = qSC_L$, $D = qSC_D$, with $q = \\tfrac12 \\rho v^2$. Downforce goes with $v^2$.
3. An **inverted wing** speeds up the air along its bottom side: suction, downforce toward the ground.
4. **Thin airfoil theory**: $C_L \\approx 2\\pi(\\alpha - \\alpha_{L0})$.
5. **Stall**: the boundary layer separates at high angle.
6. **Efficiency** $C_L/C_D$: its best value comes before maximum downforce.
7. **Reynolds**: our tunnel works at 2400; trends yes, numbers no.

## A closing calculation: driving on the ceiling

The LC26 with the stock setup generates about **1350 kg of downforce at 250 km/h**. It weighs 800 kg with the driver. At what speed does the downforce equal the weight?

$$v = 250 \\times \\sqrt{\\frac{800}{1350}} = 192\\ \\text{km/h}$$

Above about 190 km/h, the LC26 could (in theory) drive upside down on the ceiling of a tunnel.

Next week: **ground effect**, where most of a 2026 car's downforce comes from, **flaps** and the **efficiency** of the whole car.
`,
      video: {
        watch: ["Where an F1 car's downforce comes from (wings and floor).", "How much downforce it makes relative to its weight.", "The downforce-drag trade-off."],
      },
      practice: {
        kind: "none",
        steps: ["Repeat the ceiling calculation at 300 km/h: how many times its own weight does the LC26 generate? (downforce goes with v²).", "Take the **test of the week**."],
      },
      checks: [
        { q: "LC26 downforce at 300 km/h if it is 1350 kg at 250 km/h:", kind: "number", answer: 1944, tol: 10, unit: "kg", why: "1350 × (300/250)² = 1944 kg: 2.4 times its weight." },
        { q: "Speed at which downforce equals 800 kg:", kind: "number", answer: 192, tol: 3, unit: "km/h", why: "250 × √(800/1350) = 192 km/h." },
      ],
      quiz: [
        { q: "A car wing is...", options: ["A normal airplane wing", "An airplane wing turned upside down", "A flat plate", "A diffuser"], answer: 1, why: "Downforce toward the ground." },
        { q: "If you double the speed, downforce is multiplied by...", options: ["2", "4", "8", "1"], answer: 1, why: "v²." },
      ],
      cards: [{ front: "LC26 downforce", back: "~1350 kg at 250 km/h (stock); equals its weight around 192 km/h." }],
    },
  ],
  test: [
    { q: "Bernoulli: if the air speeds up, the pressure...", options: ["Rises", "Drops", "Stays the same", "Cancels out"], answer: 1, why: "p + ½ρv² constant." },
    { q: "Dynamic pressure is...", options: ["ρv", "½ρv²", "ρv³", "p/ρ"], answer: 1, why: "q." },
    { q: "Downforce grows with...", options: ["v", "v²", "v³", "√v"], answer: 1, why: "L = qSC_L." },
    { q: "The suction side of a car wing faces...", options: ["The sky", "The ground", "Forward", "Backward"], answer: 1, why: "Inverted wing." },
    { q: "NACA 4412: the 12 is...", options: ["The camber", "The thickness (%)", "The angle", "The chord"], answer: 1, why: "Maximum thickness." },
    { q: "C_L of a thin symmetric airfoil at 5° (≈0.087 rad):", options: ["0.05", "0.55", "5.5", "55"], answer: 1, why: "2π × 0.087 = 0.55." },
    { q: "Stall is...", options: ["When the car brakes", "When the boundary layer separates and downforce drops", "An engine failure", "Minimum drag"], answer: 1, why: "Stall." },
    { q: "The angle of best efficiency is...", options: ["After the angle of maximum downforce", "Before the angle of maximum downforce", "At 0°", "In the stall"], answer: 1, why: "Near the maximum, drag grows a lot." },
    { q: "Endplates reduce...", options: ["Weight", "Induced drag from the tip vortices", "Downforce", "The Reynolds number"], answer: 1, why: "Endplates." },
    { q: "Our tunnel at Re 2400 is useful for...", options: ["Exact values", "Seeing trends", "Nothing", "Homologation"], answer: 1, why: "Know the limits." },
  ],
};

export default content;
