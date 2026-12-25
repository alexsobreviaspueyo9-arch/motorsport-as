import type { WeekContent } from "../../types";

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w19-s1",
      title: "Working method and communication",
      concept: `
Final week. You have spent 18 weeks learning separate pieces: driving, tires, balance, mechanics, the engine, aerodynamics, strategy and how a team is organized. This week you put them together into **a single method**, a race engineer's, and you take your exams.

## The session cycle

1. **Objective**: what I want to learn or improve on this run.
2. **Run on track**: the driver does laps and the data is recorded.
3. **Analysis**: telemetry and what the driver says.
4. **Decision**: an instruction to the driver, a setup change, or both.
5. **Back to step 1.**

## The analysis checklist (copy it: you will use it in the exam)

1. **Total time and validity.** How much is being lost? Does the lap count?
2. **Delta: where.** The rises in the delta. Rank the corners by time lost (mini-sectors, week 7).
3. **By phase, in each corner** (weeks 4-6):
   - Braking: point and pressure.
   - Apex: minimum speed (lower = slow; higher = is the driver overdriving the entry?).
   - Exit: when they get back on the throttle.
4. **Balance** (week 11): understeer or oversteer, and in which phase.
5. **Driver or car?** If the reference, with the same car, does it better → driver. If it appears in every corner of the same type and in the reference too → car (weeks 12 and 16).
6. **Prioritize**: time at stake, confidence in the diagnosis, ease, risk.
7. **Decide**: where, what and how much.
8. **Check** with a new lap.

## The traps you already know

- A fast lap that is **invalid** doesn't count (Case 4).
- **Overdriving the entry** looks fast on the way in and is paid for on the exit.
- **Two mistakes** in the same corner: if the first fix isn't enough, look at the other phase (Case 9).
- **Overcorrecting** leads to the opposite mistake.
- **A bad exit** is paid for along the whole straight.
- A section in the lab can include **more than one corner** (T4, T6-7, T8-13).

## Communication

**On the radio**: short, specific (corner + action), on a straight and, if possible, positive: *"Turn 3, you can brake later."*

**In the debrief**: listen to the driver first, then two or three plots (speed and delta are usually enough), agree on the plan with them and summarize.

> An engineer doesn't give orders: they **persuade**. The driver is the one driving.
`,
      video: {
        watch: ["What radio messages sound like.", "How a debrief is prepared.", "What makes a good race engineer, according to drivers."],
      },
      practice: {
        kind: "none",
        steps: [
          "Copy the analysis checklist into your notes. You will use it in Case 3 and in the exams.",
          "Next to each trap, write which case you saw it in.",
          "Pick one of the cases you have already solved and write the radio messages you would give the driver and how you would explain the problem in the debrief.",
        ],
      },
      checks: [
        { q: "What is the first thing you look at on a lap?", kind: "choice", options: ["The steering", "The total time and whether it is valid", "The temperature"], answer: 1, why: "If the lap doesn't count, the time is useless." },
        { q: "The reference, with the same car, brakes 20 m later. Driver or car?", kind: "choice", options: ["Driver", "Car", "Can't tell"], answer: 0, why: "If the same car can do it, it's down to the driver." },
        { q: "Which is a good radio message?", kind: "choice", options: ["You're losing time in several corners", "Turn 3, you can brake later", "Go faster"], answer: 1, why: "Short and specific." },
      ],
      quiz: [
        { q: "What do you do first in a debrief?", options: ["Show all the plots", "Listen to the driver", "Change the setup", "Give orders"], answer: 1, why: "The driver feels things that help you read the data." },
        { q: "If you fix the braking and the corner still loses time...", options: ["It was another corner", "Look at the other phase: there may be two mistakes", "Brake even later", "Leave it"], answer: 1, why: "Case 9." },
      ],
      cards: [
        { front: "Analysis checklist", back: "Time and validity → delta → phases → balance → driver or car? → prioritize → decide → check." },
        { front: "Radio message", back: "Short, specific (corner + action), on a straight, positive if possible." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w19-s2",
      title: "Practice: Case 3",
      concept: `
**Case 3** is the exam's dress rehearsal: the Student driver has **several different mistakes** in different corners. There are no more hints about what type of mistake to look for.

## How to tackle it

1. Use the analysis checklist step by step. Don't jump to the first mistake you see.
2. Build the **corner table**: for each corner, time lost, braking (point and pressure), minimum speed, 90 % throttle point. Always compare with A.
3. For each corner that loses time, write a **hypothesis** in the form *"in corner X, the driver [does this] in the [braking / apex / exit] phase"*.
4. Rank the hypotheses by time at stake and by confidence.
5. Give **one or two instructions at a time** and check. If something gets worse, undo it and think.

## General hints (not specific to the case)

- If the minimum speed is **higher** than in A and the lap loses time, think "overdriving the entry": look at oversteer or understeer on exit and at validity.
- A braking zone that starts **earlier** and with **less pressure** tells its own story (week 4).
- If the driver gets back on the throttle **later** than A with the same minimum speed, the loss shows up **on the following straight**, not in the corner (week 6).
- A section's delta can come from the **previous** corner: look at where it starts to rise.

## When you finish

Write the five-point report (symptom, where, evidence, cause, proposal) and the radio messages you would give the driver. Time how long it took you: in the exam you will have about 45 minutes.
`,
      video: {
        watch: ["How engineers rank corners by time lost.", "How they separate braking, apex and exit.", "What they tell the driver."],
      },
      practice: {
        kind: "case",
        caseId: "caso-3",
        steps: [
          "Open **Case 3** in the **Student driver** and apply the analysis checklist.",
          "Build the corner table comparing A and B.",
          "Write your ranked hypotheses and give instructions one at a time until you solve it.",
          "Write the report and the radio messages. Note how long it took you.",
        ],
      },
      checks: [
        { q: "Did you solve Case 3 (within ≤0.02 s of A and with a valid lap)?", kind: "choice", options: ["Yes", "Not yet"], answer: 0, why: "If not, review the corner table: there are mistakes in three different corners, each in a different phase." },
        { q: "In how many corners did the driver make mistakes?", kind: "number", answer: 3, tol: 0, unit: "", why: "T3 (overdrives the entry), T4 (brakes early) and T14 (late on the throttle)." },
        { q: "Lap B of Case 3 was...", kind: "choice", options: ["Valid", "Invalid"], answer: 1, why: "Overdriving the entry to T3 takes them off track: that's why it doesn't count even though part of it is fast." },
      ],
      quiz: [
        { q: "With several mistakes, the best approach is...", options: ["Fix everything at once", "One or two instructions at a time and check", "Fix only the first one", "Do nothing"], answer: 1, why: "Otherwise you don't know what worked." },
        { q: "A section's delta can come...", options: ["Only from that section", "From the previous corner (bad exit)", "From the engine", "From the sun"], answer: 1, why: "Look at where it starts to rise." },
      ],
      cards: [{ front: "Diagnostic hypothesis", back: "«In corner X, the driver does Y in phase Z». Rank by time and confidence." }],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w19-s3",
      title: "General review",
      concept: `
Before the exams, a review of the whole course on one page. Also go through your **pending cards**.

## Driving and data (weeks 1-8)

- Sampling and Nyquist: $f_s > 2 f_{\\text{max}}$. Distance as the axis.
- Corner phases: braking, entry, apex, exit. Delta and mini-sectors.
- Friction circle: $\\sqrt{a_x^2 + a_y^2} \\le \\mu g$. g-g diagram.
- Braking: $d = \\dfrac{v_1^2 - v_2^2}{2a}$. Cornering speed: $v = \\sqrt{\\mu g R}$ (plus aero in fast corners).
- Traction: a bad exit is paid for along the whole straight.
- Theoretical lap; prioritize by time, confidence and risk; invalid laps.

## The car (weeks 9-13)

- Tire: slip angle, slip ratio, Pacejka, temperature window, wear and the cliff.
- Balance: $\\delta = L/R + (\\alpha_F - \\alpha_R)$; understeer and oversteer by phase.
- Mechanics: stiffening an axle takes grip away from it; brake bias; entry and exit differential.
- Engine: $P = T\\omega$; gears; $P_{\\text{air}} \\propto v^3$; 2026 hybrid energy.

## Aerodynamics (weeks 14-16)

- Bernoulli; $L = qSC_L$; stall; efficiency $C_L/C_D$.
- Ground effect, flaps, active aero (−32 % drag on the straight).
- Downforce, balance and ride height; packages; RISE rewards low downforce.

## Strategy and the team (weeks 17-18)

- Total time; fuel ~0.022 s/kg; gain from one stop $d N^2/4$; undercut and overcut.
- Roles: race engineer, performance engineer, data engineer, aerodynamicist, strategist, project manager. Critical path and earned value.

<div class="example">

**Quick review exercise.** Reopen **Case 2** (or whichever ones you found hardest) and solve it again **against the clock**, without looking at your notes. If it takes you less than 30 minutes, you're ready for the exam.

</div>
`,
      video: {
        watch: ["The basic channels.", "The order of the analysis.", "Typical mistakes."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Go through your **pending cards** (the course review button).",
          "Solve **Case 2** again against the clock and without notes.",
          "Review the questions you got wrong in the weekly tests.",
        ],
      },
      checks: [
        { q: "Braking distance from 300 to 100 km/h with 5 g average deceleration:", kind: "number", answer: 63, tol: 2, unit: "m", why: "(83.3² − 27.8²)/(2 × 49.05) = 62.9 m." },
        { q: "Maximum gain from one stop with d = 0.05 s/lap and 40 laps:", kind: "number", answer: 20, tol: 0.5, unit: "s", why: "0.05 × 1600/4 = 20 s: not worth it with a 22 s stop." },
        { q: "Did it take you less than 30 minutes to solve Case 2?", kind: "choice", options: ["Yes", "No"], answer: 0, why: "If not, review the analysis checklist and try again another day." },
      ],
      quiz: [
        { q: "Nyquist says the sampling frequency must be...", options: ["Equal to the signal's", "More than twice the signal's maximum frequency", "Half", "It doesn't matter"], answer: 1, why: "Week 1." },
        { q: "Stiffening the front anti-roll bar...", options: ["Removes understeer", "Increases understeer", "Changes nothing", "Locks the wheels"], answer: 1, why: "Week 12." },
        { q: "At RISE, the best aero package is...", options: ["High downforce", "Low downforce", "Balanced", "No wings"], answer: 1, why: "Week 16." },
      ],
      cards: [{ front: "The course in one sentence", back: "Data → where → why (phases, balance, driver or car) → prioritize → decide → check." }],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w19-s4",
      title: "Exam: Case 10",
      concept: `
## The practical exam

**Case 10** is the hardest: the Student driver has **several mistakes** spread around the lap, of different types. It's what you would find with a new driver on their first day.

**Time**: 45 minutes.

**Rules**:

1. No looking at the solutions to other cases. You can use your notes and the analysis checklist.
2. Before giving any instruction, write your **corner table** and your ranked **hypotheses**.
3. Give at most **two instructions** per attempt.
4. Count your attempts: a good race engineer solves it in few attempts, because every run on track costs time and tires.

## How it is scored (self-assessment)

| Criterion | Points |
|---|---|
| Case solved (≤0.02 s and valid lap) | 4 |
| Corner table and hypotheses before the first instruction | 2 |
| 6 attempts or fewer | 2 |
| Final report (symptom, where, evidence, cause, proposal) | 1 |
| Short, specific radio messages | 1 |

**Pass: 7 out of 10.**

<div class="example">

**If you get stuck**: go back to the checklist. Have you checked validity? Have you looked at where the delta of each section **starts** to rise? Does any corner have two phases wrong? Have you overcorrected anywhere?

</div>
`,
      video: {
        watch: ["How engineers prioritize.", "How they communicate when time is short."],
      },
      practice: {
        kind: "case",
        caseId: "caso-10",
        steps: [
          "Set a 45-minute timer.",
          "Open **Case 10** in the **Student driver**. Build the corner table and the hypotheses before giving any instruction.",
          "Solve the case with at most two instructions per attempt. Count your attempts.",
          "Write the final report and the radio messages. Score yourself with the table.",
        ],
      },
      checks: [
        { q: "Did you solve Case 10?", kind: "choice", options: ["Yes", "No"], answer: 0, why: "It had four mistakes: early braking at T2, overdriven entry at T3, slow apex at T5 and late throttle at T14." },
        { q: "How many points did you give yourself in the self-assessment?", kind: "number", answer: 10, tol: 3, unit: "out of 10", why: "Pass with 7. If you didn't get there, redo Case 3 and try again another day." },
      ],
      quiz: [
        { q: "Before the first instruction you have to...", options: ["Give it quickly", "Write the corner table and the hypotheses", "Change the setup", "Call the boss"], answer: 1, why: "Method." },
        { q: "Few attempts matter because...", options: ["They don't", "Every run on track costs time and tires", "The regulations say so", "For looks"], answer: 1, why: "Limited resources." },
      ],
      cards: [{ front: "Practical exam", back: "Corner table + hypotheses before instructing; max. 2 instructions per attempt; few attempts." }],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w19-s5",
      title: "Exam: setup and strategy",
      concept: `
## The engineering exam

Three parts, like a race weekend: setup, strategy and report. **Time**: 60 minutes (plus however long the simulations take).

### Part 1. Setup (Mechanical engineer and Aero engineer)

Find an LC26 setup that goes under **1:34.40** at RISE. You can combine what you learned in mechanics and in aerodynamics. Write down each run with its hypothesis.

### Part 2. Strategy (Strategy)

A **20-lap** race, a **22 s** stop, **two compounds mandatory**. Write down your estimate of the total time for two strategies before simulating. Then simulate both and choose.

### Part 3. Report for the team principal (one page)

1. Chosen setup, time and why it is fast (two pieces of evidence from the viewer).
2. Chosen strategy, total time and plan B.
3. Risks (tires, brakes, dirty air, safety car).
4. What you would do with one more day of testing.

## Scoring (self-assessment)

| Criterion | Points |
|---|---|
| Setup under 1:34.40 | 3 |
| Strategy estimate before simulating, within 5 s of the result | 2 |
| Correct strategy chosen (the faster of the two you simulated) | 2 |
| Complete, clear report | 3 |

**Pass: 7 out of 10.**

## And after that

If you have made it this far, you have covered in one semester the path of a junior race engineer: reading data, diagnosing, understanding the car, deciding setup and strategy, and communicating it. Next: a personal project with real data (Formula Student, karting with a data logger, simulators with telemetry), Python to automate your analyses, and your career plan from week 18.
`,
      video: {
        watch: ["What training and projects teams value.", "Formula Student and other routes in.", "Typical mistakes when looking for your first job."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Part 1: in the **Mechanical engineer** and the **Aero engineer**, find a setup under 1:34.40.",
          "Part 2: in **Strategy**, **Race** mode, estimate and simulate two 20-lap strategies with two compounds.",
          "Part 3: write the one-page report.",
          "Score yourself with the table. Congratulations on finishing the course!",
        ],
      },
      checks: [
        { q: "Did you go under 1:34.40 (94.40 s)? Enter your best time.", kind: "number", answer: 94.3, tol: 0.1, unit: "s", why: "The best mechanical setup (94.39) or the best aero setup (94.22) already gets you under; combined, you should go lower still." },
        { q: "How many points did you give yourself in the engineering exam?", kind: "number", answer: 10, tol: 3, unit: "out of 10", why: "Pass with 7." },
      ],
      quiz: [
        { q: "A report for the team principal starts with...", options: ["The technical details", "The decision and the result", "The excuses", "The budget"], answer: 1, why: "The important things first." },
        { q: "With two mandatory compounds, you have to pit at least...", options: ["0 times", "1 time", "2 times", "3 times"], answer: 1, why: "To change compound." },
      ],
      cards: [{ front: "Engineering exam", back: "Setup < 1:34.40 · two-compound strategy · one-page report." }],
    },
  ],
  test: [
    { q: "The first step of the analysis is...", options: ["The steering", "Total time and validity", "The temperature", "The setup"], answer: 1, why: "If it doesn't count, it's useless." },
    { q: "The delta tells you...", options: ["Top speed", "Where time is lost", "Fuel consumption", "The temperature"], answer: 1, why: "The rises." },
    { q: "Minimum speed higher than the reference and a slower lap:", options: ["Braking late, well done", "May be overdriving the entry", "Perfect", "Engine"], answer: 1, why: "It's paid for on the exit." },
    { q: "If the same car does it better with the reference, the problem is...", options: ["The car", "The driver", "The tire", "The circuit"], answer: 1, why: "Compare with the reference." },
    { q: "A good radio message is...", options: ["Long and detailed", "Short: corner + action", "Negative", "Given under braking"], answer: 1, why: "Communication." },
    { q: "In a debrief, first...", options: ["Plots", "Listen to the driver", "Change the car", "Leave"], answer: 1, why: "The driver contributes." },
    { q: "Several mistakes: instructions...", options: ["All at once", "One or two at a time", "None", "At random"], answer: 1, why: "To know what worked." },
    { q: "Overcorrecting leads to...", options: ["The solution", "The opposite mistake", "Nothing", "Always more speed"], answer: 1, why: "A known trap." },
    { q: "The best known aero setup at RISE is around...", options: ["1:34.55", "1:34.22", "1:33.00", "1:35.00"], answer: 1, why: "Low downforce and −8 mm." },
    { q: "The fastest 25-lap strategy without the compound rule is...", options: ["Soft, no stop", "Medium, no stop", "Two stops", "Hard + soft"], answer: 1, why: "39:16." },
  ],
};

export default content;
