import type { WeekContent } from "../../types";

const FIG_ORG = `<figure><svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="11">
<g fill="#2a2d35" stroke="#6d7079">
<rect x="250" y="10" width="140" height="30" rx="6"/>
<rect x="40" y="70" width="150" height="30" rx="6"/><rect x="245" y="70" width="150" height="30" rx="6"/><rect x="450" y="70" width="150" height="30" rx="6"/>
<rect x="10" y="130" width="100" height="28" rx="6"/><rect x="120" y="130" width="100" height="28" rx="6"/>
<rect x="230" y="130" width="85" height="28" rx="6"/><rect x="325" y="130" width="85" height="28" rx="6"/>
<rect x="420" y="130" width="100" height="28" rx="6"/><rect x="530" y="130" width="100" height="28" rx="6"/>
<rect x="10" y="190" width="100" height="28" rx="6"/><rect x="120" y="190" width="100" height="28" rx="6"/>
<rect x="420" y="190" width="100" height="28" rx="6"/><rect x="530" y="190" width="100" height="28" rx="6"/>
</g>
<g stroke="#3a3e48"><line x1="320" y1="40" x2="115" y2="70"/><line x1="320" y1="40" x2="320" y2="70"/><line x1="320" y1="40" x2="525" y2="70"/>
<line x1="115" y1="100" x2="60" y2="130"/><line x1="115" y1="100" x2="170" y2="130"/><line x1="320" y1="100" x2="272" y2="130"/><line x1="320" y1="100" x2="367" y2="130"/>
<line x1="525" y1="100" x2="470" y2="130"/><line x1="525" y1="100" x2="580" y2="130"/><line x1="60" y1="158" x2="60" y2="190"/><line x1="170" y1="158" x2="170" y2="190"/>
<line x1="470" y1="158" x2="470" y2="190"/><line x1="580" y1="158" x2="580" y2="190"/></g>
<g fill="#e8e9ec" text-anchor="middle">
<text x="320" y="29">Team principal</text>
<text x="115" y="89">Technical director</text><text x="320" y="89">Operations</text><text x="525" y="89">Head of trackside eng.</text>
<text x="60" y="148">Aerodynamics</text><text x="170" y="148">Design</text>
<text x="272" y="148">Manufacturing</text><text x="367" y="148">Logistics</text>
<text x="470" y="148">Performance</text><text x="580" y="148">Race engineers</text>
<text x="60" y="208">CFD &amp; tunnel</text><text x="170" y="208">Simulation</text>
<text x="470" y="208">Data &amp; systems</text><text x="580" y="208">Strategy</text>
</g>
<text x="320" y="245" fill="#9a9ca5" text-anchor="middle">Every team organizes it its own way. Project managers cut across engineering, manufacturing and operations.</text>
</svg><figcaption>Simplified org chart of an F1 team (in 2026, between 800 and more than 1500 people).</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w18-s1",
      title: "Org chart of a racing team",
      concept: `
This week there are no physics formulas: it is about **organization**. It is the week most directly useful for your career goal (project manager, telemetry engineer or aerodynamics engineer). You will see how a team is organized, who does what, how information flows and where each of those roles fits.

${FIG_ORG}

## The two halves of a team

1. **The factory** (most of the people): designs, simulates, tests and builds the car. Aerodynamics (CFD and wind tunnel), design (CAD of every part), structures and composites, manufacturing, quality, simulation (including the driver-in-the-loop simulator), electronics and software.
2. **The race team** (about 60-80 people at each Grand Prix, with a regulation limit for some roles): race engineers, mechanics, strategists, tire and power unit engineers, logistics.

And between the two, the **operations room** (*mission control* or *race support room*) at the factory: dozens of engineers who analyze the data live during every session and send recommendations to the circuit.

## The key roles

| Role | What they do |
|---|---|
| **Team principal** | Runs everything: sporting, technical and commercial. Deals with the FIA and the sponsors. |
| **Technical director** | Responsible for the car's design. Sets the technical philosophy and priorities. |
| **Head of aerodynamics** | Leads the aerodynamicists (CFD, wind tunnel, trackside). |
| **Head of trackside engineering** | Coordinates the engineers at the circuit. |
| **Race engineer** | The driver's voice. Decides the setup with them. |
| **Performance engineer** | Analyzes the data and proposes how to go faster. |
| **Data / systems engineer** | Sensors, telemetry, acquisition software, reliability. |
| **Strategist** | Tires, pit stops, fuel, the race. |
| **Project manager** | Deadlines, parts, resources and coordination between departments. |

## The constraints that change everything

- **Cost cap**: since 2021 every team has a maximum budget for the car (in 2026, about 215 million dollars, with more items included than before). Overspending brings sporting penalties. Doing things **efficiently** is as important as doing them well: a project manager's job.
- **Aerodynamic testing restrictions**: limited wind tunnel and CFD hours, with more time for the lower-placed teams. Every experiment counts.
`,
      video: {
        watch: ["How many people work in a team and where.", "What the factory operations room does.", "How the cost cap has an effect."],
      },
      practice: {
        kind: "none",
        steps: [
          "Draw in your notes the org chart of a team with the roles from the table.",
          "Mark where you would sit for each of your three goals (PM, telemetry, aerodynamics) and which departments you would talk to every day.",
          "Find on LinkedIn or on a team's website a real job posting for each of those three roles and write down what they ask for.",
        ],
      },
      checks: [
        { q: "Who is the driver's voice in the team?", kind: "choice", options: ["The team principal", "The race engineer", "The strategist"], answer: 1, why: "Race engineer." },
        { q: "Which constraint makes spending efficiency key?", kind: "choice", options: ["The cost cap", "The number of drivers", "The calendar"], answer: 0, why: "Maximum budget with penalties." },
      ],
      quiz: [
        { q: "Most of a team's people work at...", options: ["The circuit", "The factory", "The commercial offices", "The FIA"], answer: 1, why: "Design, manufacturing, simulation." },
        { q: "The factory operations room...", options: ["Makes parts", "Analyzes data live during the sessions", "Sells tickets", "Handles logistics"], answer: 1, why: "Race support room." },
        { q: "Wind tunnel hours...", options: ["Are unlimited", "Are limited, with more for the lower-placed teams", "Are decided by the driver", "Don't exist"], answer: 1, why: "Aero restrictions." },
      ],
      cards: [
        { front: "The two halves of a team", back: "Factory (design, aero, manufacturing, simulation) and race team; linked by the operations room." },
        { front: "Cost cap", back: "Maximum budget per team (2026: ~$215 M). Efficiency = performance." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w18-s2",
      title: "The telemetry engineer and the performance engineer",
      concept: `
You have spent 17 weeks doing the work of these two roles. Today you see what they are really like.

## The data engineer (telemetry, systems)

Their job is to make sure **the data exists and is reliable**:

- Set up the acquisition: which channels, at what frequency (Nyquist, week 1), which sensors.
- Check the sensors before every run (calibrations, dead or noisy channels).
- Monitor **reliability** live: temperatures, pressures, alarms. Many retirements are avoided here ("box, box: oil pressure problem").
- Maintain the tools: analysis software, *math channels*, templates.

Typical tools: the acquisition software from the electronics supplier (in F1, McLaren Applied/ATLAS is the standard of the common electronics), MoTeC or Pi Toolbox in other categories, and lots of **Python** for in-house analysis.

## The performance engineer

Uses that data to **go faster**:

- Compare laps and drivers (delta, mini-sectors, week 7).
- Propose setup changes and measure their effect (week 12).
- Maintain the car and tire model (weeks 9-10) and correlate simulation with the track.
- Prepare the weekend with the simulator.

## A typical day at a Grand Prix

| Time | Data engineer | Performance engineer |
|---|---|---|
| Before the session | Sensor and alarm checks | Test plan (what gets tested on each run) |
| During | Monitor reliability, flag problems | Compare laps, prepare the next change |
| Between runs | Download and review data | Propose changes to the race engineer |
| After | Reliability report | Debrief, performance report, plan for tomorrow |

<div class="example">

**What a real job posting asks for** (typical summary):

- Engineering degree (mechanical, industrial, aeronautical, electronic).
- Vehicle dynamics and data analysis.
- **Python or MATLAB**, and sometimes SQL.
- Experience with telemetry software (MoTeC, ATLAS, Pi Toolbox) or in Formula Student.
- Communication: explaining data to drivers and to engineers from other areas.

What you have done in this course (reading traces, delta, balance, mechanics, strategy, a lab with a simulator) is exactly that syllabus. A **personal data project** (like this lab) is one of the best things to show in an interview.

</div>
`,
      video: {
        watch: ["What software they use.", "How they split the work with the race engineer.", "What advice they give for getting in."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Imagine you are the Student driver's performance engineer in **Case 2**. Open the case and prepare a one-page report: where they lose time, why, what you propose.",
          "Now play the data engineer: review the channels of lap A and note whether any look odd or noisy.",
          "Write in your notes which part of each job you like more.",
        ],
      },
      checks: [
        { q: "Who monitors reliability live (temperatures, pressures)?", kind: "choice", options: ["The strategist", "The data / systems engineer", "The team principal"], answer: 1, why: "Making sure the data exists and the car holds up." },
        { q: "The programming language most requested for these roles is...", kind: "choice", options: ["Python (or MATLAB)", "COBOL", "None"], answer: 0, why: "Data analysis." },
      ],
      quiz: [
        { q: "The performance engineer...", options: ["Makes parts", "Uses the data to go faster", "Handles logistics", "Drives"], answer: 1, why: "Performance." },
        { q: "A math channel is...", options: ["A TV channel", "A channel calculated from other channels", "A sensor", "A radio"], answer: 1, why: "E.g.: δ − L/R." },
      ],
      cards: [
        { front: "Data engineer", back: "Acquisition, sensors, live reliability, tools (ATLAS, MoTeC, Python)." },
        { front: "Performance engineer", back: "Compare laps, propose setups, models, correlation, simulator." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w18-s3",
      title: "The aerodynamicist: from CFD to the track",
      concept: `
## The life cycle of an aero part

1. **Idea**: a new concept (for example, a different shape for the floor edge).
2. **CFD** (*computational fluid dynamics*): computer simulation. Hundreds of variants, each with hours of computing. Limited by the regulations.
3. **Wind tunnel**: the best variants are made as a scale model (60 %) and tested. Also limited.
4. **Design**: the real part in CAD, with structure, weight, manufacturing.
5. **Manufacturing**: molds and carbon fiber. From weeks to months.
6. **Track**: tested with sensors (pressure rakes, *aero rakes*), visualization paint (*flow-vis*) and comparison with CFD.
7. **Correlation**: if the track doesn't deliver what CFD promised, you have to understand why (week 15).

## The roles

- **CFD aerodynamicist**: prepares meshes, launches simulations, analyzes results.
- **Wind tunnel aerodynamicist**: designs and runs the tunnel tests.
- **Development aerodynamicist**: proposes the new shapes; works with CFD and the tunnel.
- **Trackside aerodynamicist**: takes the aero package to the circuit, decides the downforce level and the adjustments, and measures correlation.

## The metrics they use

- **Downforce points** and **% of drag** (week 15).
- **Balance** and its migration with speed and ride height (week 16).
- **Sensitivity to ride height** and pitch (*ride-height maps*).
- **Lap-time equivalence**: what each point is worth at each circuit.

<div class="example">

**What you have done, on a small scale.** The 2D tunnel (angle sweeps, flaps, ground) is step 3 at toy scale; the Aero engineer (packages, ride heights, balance, lap on track) is step 6. And when you saw that at Reynolds 2400 ground effect came out backwards at low angles, you did step 7: understanding the limits of your tool. In an aerodynamics interview, telling this story with numbers is gold.

</div>

## What job postings ask for

A bachelor's or master's in aeronautical or mechanical engineering, solid fluid mechanics, experience with a CFD code (STAR-CCM+, Fluent, OpenFOAM), Python to automate and analyze, and often Formula Student or a personal aerodynamics project.
`,
      video: {
        watch: ["How long a part takes from idea to track.", "How CFD and the wind tunnel are used together.", "What background they have."],
      },
      practice: {
        kind: "none",
        steps: [
          "Write in your notes the life cycle of an aero part (seven steps) and, next to it, which tool from the course matches each step.",
          "Prepare a 5-sentence summary of your aero experiments (tunnel and LC26) as you would tell it in an interview: problem, method, result, limitations.",
        ],
      },
      checks: [
        { q: "At what scale are models usually tested in an F1 wind tunnel?", kind: "number", answer: 60, tol: 0, unit: "%", why: "The regulations limit the model to 60 %." },
        { q: "Which step compares the track with CFD and the tunnel?", kind: "choice", options: ["Design", "Correlation", "Manufacturing"], answer: 1, why: "Correlation." },
      ],
      quiz: [
        { q: "The trackside aerodynamicist...", options: ["Only does CFD", "Takes the package to the circuit and measures correlation", "Makes wings", "Drives"], answer: 1, why: "Trackside." },
        { q: "Flow-vis is...", options: ["Software", "Paint that shows how the air flows over the part", "A tire", "A strategy"], answer: 1, why: "Visualization." },
      ],
      cards: [
        { front: "Life cycle of an aero part", back: "Idea → CFD → wind tunnel (60 %) → design → manufacturing → track → correlation." },
        { front: "Aerodynamics roles", back: "CFD · wind tunnel · development · trackside." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w18-s4",
      title: "The project manager: deadlines, parts and budget",
      concept: `
For someone with an industrial engineering background, this is probably the role where that training fits most directly. A racing team has project managers for **car upgrades**, for each season's **new car**, for **facilities** (a new wind tunnel or simulator) and for **partner projects**.

## The problem

An aero upgrade for a Grand Prix involves: aerodynamics (designing the shape), design (CAD), structures (stress analysis), purchasing (material), manufacturing (molds, layup, curing, machining), quality (inspection), logistics (getting it to the circuit) and the race team (fitting and testing it). If a part arrives late, the upgrade doesn't race. If too many are made, budget under the cost cap is wasted.

## The usual tools, applied

**1. Work breakdown structure (WBS) and Gantt chart**: every task, with its duration and its dependencies.

**2. Critical path**: the longest chain of dependent tasks. Any delay on it delays delivery.

<div class="example">

**A new floor for race 6** (in working days):

| Task | Duration | Depends on |
|---|---|---|
| A. Final aero design | 10 | — |
| B. Part CAD | 6 | A |
| C. Stress analysis | 4 | B |
| D. Molds | 8 | B |
| E. Layup and curing | 5 | C, D |
| F. Inspection and testing | 3 | E |
| G. Shipping to the circuit | 4 | F |

Paths: A-B-C-E-F-G = 10+6+4+5+3+4 = 32 days; A-B-D-E-F-G = 10+6+8+5+3+4 = **36 days**. The critical path goes through the **molds**. The stress analysis has 4 days of float. If the race is 34 days away, you have to shorten the molds (another supplier, overtime) or accept arriving at race 7.

</div>

**3. Earned value**: to know whether a project is on track for time and money:

$$CPI = \\frac{EV}{AC} \\qquad SPI = \\frac{EV}{PV}$$

- $EV$: value of the work done (according to the budget). $AC$: what it actually cost. $PV$: what should have been done by this date.
- $CPI < 1$: spending more than planned. $SPI < 1$: running late.

**4. Risks**: a register with probability × impact and a plan for each one (for example, "first part fails inspection: make a spare in parallel").

## The most typical decision: is this upgrade worth it?

Cost (wind tunnel hours, CFD, manufacturing, money under the cost cap) versus gain (tenths per lap × races remaining). It is the "downforce points" calculation from week 15, turned into money and deadlines. A good racing PM understands the engineering well enough to do that calculation with the technical people.
`,
      video: {
        watch: ["How long an upgrade takes from idea to track.", "Who decides what gets made.", "How the cost cap affects planning."],
      },
      practice: {
        kind: "none",
        steps: [
          "Copy the new-floor table and draw the Gantt chart in your notes.",
          "Calculate the float of each task.",
          "If the molds can be done in 5 days by paying 40 % more, which path is critical now and how many days does the project take?",
          "A project has EV = €80k, AC = €100k and PV = €90k: calculate CPI and SPI and interpret them.",
        ],
      },
      checks: [
        { q: "Duration of the floor project (critical path):", kind: "number", answer: 36, tol: 0, unit: "days", why: "A-B-D-E-F-G." },
        { q: "If the molds drop to 5 days, how long does the project take?", kind: "number", answer: 33, tol: 0, unit: "days", hint: "Recalculate both paths.", why: "Through the molds: 10+6+5+5+3+4 = 33; through the stress analysis: 32. The molds path still rules, but now with only 1 day of margin over the other." },
        { q: "CPI with EV = 80 and AC = 100:", kind: "number", answer: 0.8, tol: 0.01, unit: "", why: "80/100: spending 25 % more than planned for the work done." },
        { q: "SPI with EV = 80 and PV = 90:", kind: "number", answer: 0.89, tol: 0.01, unit: "", why: "80/90: running late." },
      ],
      quiz: [
        { q: "The critical path is...", options: ["The most expensive task", "The longest chain of dependent tasks", "The first task", "The easiest one"], answer: 1, why: "It sets the duration." },
        { q: "CPI < 1 means...", options: ["Ahead of schedule", "Spending more than planned", "Everything is perfect", "Spending less"], answer: 1, why: "EV/AC." },
        { q: "A racing PM decides whether an upgrade is worth it by comparing...", options: ["Colors", "Cost (money, hours, deadlines) versus lap-time gain", "Only the price", "Nothing"], answer: 1, why: "Cost-benefit." },
      ],
      cards: [
        { front: "Critical path", back: "The longest chain of dependent tasks: its duration is the project's duration." },
        { front: "Earned value", back: "CPI = EV/AC (cost) · SPI = EV/PV (schedule). < 1 = bad." },
        { front: "PM in a team", back: "Upgrades, new car, facilities. Deadlines, parts, budget (cost cap) and risks." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w18-s5",
      title: "A race weekend, hour by hour",
      concept: `
To close the week, an F1 weekend seen from the inside, with what each of the roles you are interested in does.

## Before (weeks ahead)

- **Factory**: circuit simulations, choice of downforce level, incoming upgrades (PM: are they on time?).
- **Simulator**: the test driver and the race driver prepare the setup.
- **Logistics**: the equipment leaves by sea or air weeks in advance.

## Thursday

Garage build, FIA technical checks, engineers' meeting: **test plan** for practice (what gets tested on each run, which compounds, how many laps). Drivers' press conference.

## Friday: free practice

- **FP1**: check systems, test the upgrades (trackside aero with rakes and *flow-vis*), first setup references.
- **FP2**: qualifying simulation (low fuel, softs) and **long runs** (high fuel): the key session for strategy (week 10).
- **Evening**: long debrief, data analysis at the factory, setup decisions for Saturday.

## Saturday

- **FP3**: final adjustments with the qualifying setup.
- **Qualifying**: the race engineer and the driver prepare each attempt (tire temperature, traffic, battery energy).
- **Afterwards**: the car goes into **parc fermé**: the setup can hardly be touched until the race. The strategy is locked in with the long-run data.

## Sunday: race

- **Strategists**: race model updated every lap, pit stop decisions, safety cars.
- **Race engineer**: radio with the driver (short messages), managing tires, energy and fuel.
- **Data engineers**: live reliability.
- **Factory**: the operations room backs every decision.

## Afterwards

Debrief, reports, shipping parts back to the factory for inspection, and preparation for **the next race** begins. With 24 races a year, the pace is enormous: **organization** (and the PMs) are as important as speed.

<div class="example">

**Your career plan, engineer-style.** Objective (role), requirements (what the job postings ask for), current state (what you already know after this course), gaps (what's missing: for example, advanced Python, CFD, Formula Student), plan (courses, projects, contacts) and deadlines. It is a project like any other.

</div>
`,
      video: {
        watch: ["How many people are in the garage and what they do.", "How the sessions are prepared.", "What happens at the factory during the race."],
      },
      practice: {
        kind: "none",
        steps: [
          "Write a Friday test plan for the LC26 at RISE: what you would test in FP1 and in FP2, using what you learned in weeks 10-17.",
          "Write your career plan (objective, requirements, current state, gaps, plan, deadlines).",
          "Take the **week's test**.",
        ],
      },
      checks: [
        { q: "In which session are the long runs that are key for strategy done?", kind: "choice", options: ["FP1", "FP2", "Qualifying"], answer: 1, why: "FP2: race simulation." },
        { q: "After qualifying, the car goes into...", kind: "choice", options: ["The wind tunnel", "Parc fermé: the setup can hardly be changed", "The factory"], answer: 1, why: "Parc fermé rule." },
      ],
      quiz: [
        { q: "The test plan is decided...", options: ["During the race", "Before practice (Thursday)", "After the season", "It doesn't exist"], answer: 1, why: "Thursday meeting." },
        { q: "During the race, the factory...", options: ["Is closed", "Supports from the operations room", "Builds the car", "Sells tickets"], answer: 1, why: "Mission control." },
      ],
      cards: [
        { front: "F1 weekend", back: "Thursday: plan · Friday: practice (upgrades, long runs) · Saturday: qualifying + parc fermé · Sunday: race." },
      ],
    },
  ],
  test: [
    { q: "Most of a team works at...", options: ["The circuit", "The factory", "The FIA", "Marketing"], answer: 1, why: "Design, aero, manufacturing." },
    { q: "The race engineer is...", options: ["The team principal", "The driver's voice in the team", "The strategist", "The chief mechanic"], answer: 1, why: "Race engineer." },
    { q: "The data engineer is in charge of...", options: ["Pit stops", "Sensors, acquisition and reliability", "CFD", "The budget"], answer: 1, why: "Making sure the data exists." },
    { q: "F1 wind tunnel models are at a scale of...", options: ["10 %", "60 %", "100 %", "200 %"], answer: 1, why: "Regulations." },
    { q: "Correlation in aerodynamics:", options: ["Agreement between CFD, wind tunnel and track", "A type of wing", "A sensor", "A strategy"], answer: 0, why: "Key in aero." },
    { q: "The critical path determines...", options: ["The cost", "The project's duration", "The quality", "The weight"], answer: 1, why: "Longest chain." },
    { q: "SPI = EV/PV < 1 means...", options: ["Ahead", "Running late", "Cheap", "Expensive"], answer: 1, why: "Schedule." },
    { q: "The cost cap forces teams to...", options: ["Spend more", "Be efficient with the budget", "Stop developing", "Nothing"], answer: 1, why: "Cost cap." },
    { q: "Friday's long runs are used for...", options: ["Qualifying", "Race strategy", "Marketing", "Nothing"], answer: 1, why: "Degradation and pace." },
    { q: "Parc fermé means...", options: ["The garage is closed", "The setup can hardly be changed between qualifying and the race", "There is no crowd", "You can't refuel"], answer: 1, why: "Sporting rule." },
  ],
};

export default content;
