window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sec5"] = {
  id: "sec5",
  title: "Section 5 — 1st- & 2nd-Order Transients (Time Domain) & Sheet 3",
  totalPages: 26,
  imagePrefix: "assets/pages/sec5/",
  pairedLectureSummary: {
    unitId: "lec-ch4",
    unitTitle: "Chapter 4 — Applications of Laplace Transform",
    totalLecturePages: 49,
    coveredPages: [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
      21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40
    ],
    introLabel: "Intro & Overview (p.1–5)",
    introSlides: [
      { page: 1, title: "Title — EE 241 Electric Circuits (2)", image: "assets/pages/lec-ch4/page-01.jpg" },
      { page: 2, title: "Chapter 4 — Applications of Laplace Transform", image: "assets/pages/lec-ch4/page-02.jpg" },
      { page: 3, title: "Overview: First-Order Circuits (RC & RL)", image: "assets/pages/lec-ch4/page-03.jpg" },
      { page: 4, title: "Overview: Second-Order Circuits (RLC)", image: "assets/pages/lec-ch4/page-04.jpg" },
      { page: 5, title: "Laplace Transform Role in Transient Analysis", image: "assets/pages/lec-ch4/page-05.jpg" }
    ],
    nextSectionNote:
      "Slides 41–49 (Transfer Function H(s), Effect of Q on RLC Stability, Network Stability & Prototype) are paired with Section 6."
  },
  groupSyncs: [
    { targetUnitId: "sheet3", targetPage: 1, requiredPages: [17], label: "Sheet 3 p.1 (Q2)" },
    { targetUnitId: "sheet3", targetPage: 6, requiredPages: [18, 24, 25, 26], label: "Sheet 3 p.6 (Q22 & Q24)" },
    { targetUnitId: "sheet3", targetPage: 5, requiredPages: [19, 20, 21], label: "Sheet 3 p.5 (Q20)" },
    { targetUnitId: "sheet3", targetPage: 3, requiredPages: [22, 23], label: "Sheet 3 p.3 (Q9)" }
  ],
  questionIndex: [
    { label: "Classification Flowchart: 1st-Order vs. 2nd-Order Transients", pages: [1], sheetRef: "Lec Ch. 4 Slides 1–5" },
    { label: "1st-Order [1] Source-Free RC Theory & Waveforms", pages: [2, 3, 4], sheetRef: "Lec Ch. 4 Slides 6–11" },
    { label: "1st-Order [2] Source-Free RL Theory & Waveforms", pages: [5, 6], sheetRef: "Lec Ch. 4 Slides 12–13" },
    { label: "1st-Order [3] Step Response RC (+ Sinusoidal RC Extra)", pages: [7], sheetRef: "Lec Ch. 4 Slides 14–16, 24–28" },
    { label: "1st-Order [4] Step Response RL (+ Superposition & 3-Step Rule)", pages: [8], sheetRef: "Lec Ch. 4 Slides 17–23" },
    { label: "2nd-Order [1] Source-Free Series RLC & 3 Damping Cases", pages: [9, 10, 11, 12], sheetRef: "Lec Ch. 4 Slides 29–38" },
    { label: "2nd-Order [2] Source-Free Parallel RLC & 3 Damping Cases", pages: [13, 14], sheetRef: "Lec Ch. 4 Slides 39–40" },
    { label: "2nd-Order [3] Complete Step Response of Series/Parallel RLC", pages: [15, 16], sheetRef: "Time-Domain Method" },
    { label: "Sheet 3 Q2: Source-Free RL Switching → i_o(t), v_o(t)", pages: [17], sheetRef: "Sheet 3 p.1 (Q2)" },
    { label: "Sheet 3 Q22: Switched RC Step Response → v(t), v(1s), v(4s)", pages: [18], sheetRef: "Sheet 3 p.6 (Q22)" },
    { label: "Sheet 3 Q20: Two-Switch RL Transient (t=0 & t=4 s) + Plot", pages: [19, 20, 21], sheetRef: "Sheet 3 p.5 (Q20)" },
    { label: "Sheet 3 Q9: Synchronized 2-Switch Parallel RLC (Underdamped)", pages: [22, 23], sheetRef: "Sheet 3 p.3 (Q9)" },
    { label: "Sheet 3 Q24: Series RLC Step Response for R = 5 Ohm (Overdamped)", pages: [24, 25, 26], sheetRef: "Sheet 3 p.6 (Q24)" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sec5/page-01.jpg",
      title: "Types of Circuits During Transients — Classification Flowchart",
      tag: "Overview",
      sheetRef: { unitId: "lec-ch4", page: 1, label: "View Lec Ch. 4 Slides 1–5" },
      summary:
        "A single handwritten tree diagram classifying all transient circuits by order (1st Order vs. 2nd Order) and by whether an independent source remains active after switching (Source Free vs. Step Response).",
      givens: "",
      formulas: [
        { label: "1st-Order Elements", latex: "R, L \\quad \\text{or} \\quad R, C" },
        { label: "2nd-Order Elements", latex: "R, L, C \\quad \\text{or} \\quad L, C" }
      ],
      steps: [
        {
          heading: "Top Box & Left Branch — 1st Order (`تحتوي`: R,L or R,C)",
          body: "From the boxed title `Types of Circuits during Transients`, the left arrow goes to `1st Order`, listing `R, L` and `R, C`. WHY are these 1st-order? Because they contain only ONE independent energy-storage element (one equivalent inductor or one equivalent capacitor), which leads to a 1st-order differential equation with a single time constant $\\tau$.",
          math: "\\text{1st Order} \\Rightarrow \\text{1 storage element} \\; (v_C \\text{ or } i_L) \\Rightarrow \\tau"
        },
        {
          heading: "Right Branch — 2nd Order (R,L,C or L,C)",
          body: "The right arrow goes to `2nd Order`, listing `R, L, C` and `L, C`. WHY is a pure `L, C` circuit still 2nd-order even without `R`? Because circuit order equals the number of independent storage elements, not whether a resistor is present — two storage elements exchange energy back and forth (oscillating forever if $R = 0$, giving an undamped 2nd-order ODE).",
          math: "\\text{2nd Order} \\Rightarrow \\text{2 storage elements} \\; (v_C \\text{ and } i_L) \\Rightarrow s_{1,2}"
        },
        {
          heading: "Bottom Split — Source Free vs. Step Response",
          body: "Both `1st Order` and `2nd Order` split into `Source free` and `Step Response`. WHY do we care about this split? Look ONLY at the circuit for $t > 0$ (after switching): if NO independent source feeds the storage element(s), it is **Source Free** (the stored energy simply decays to zero). If a DC/step source stays connected at $t \\ge 0$, it is a **Step Response**, so the total response adds a steady-state **Forced** part to the decaying **Natural** part.",
          math: "\\text{Source Free: } x(t) = x_n(t) \\qquad | \\qquad \\text{Step Response: } x(t) = x_F + x_n(t)"
        }
      ],
      arabicNotes: [
        { arabic: "تحتوي: (1) 1st Order تحتوي R, L أو R, C — (2) 2nd Order تحتوي R, L, C أو L, C", english: "Contains: 1st-order circuits contain R,L or R,C; 2nd-order circuits contain R,L,C or L,C." }
      ],
      watchOuts: [
        "Minor spelling slip in the top box: `Trasiens` means **Transients**.",
        "Classification (Source Free vs. Step Response) depends ONLY on the circuit for $t > 0$ — even a Source-Free circuit normally had a DC source at $t < 0$ to store its initial energy!"
      ],
      selfCheck: {
        question: "Why can a circuit with two capacitors connected directly in parallel still be 1st-order?",
        answer: "Because parallel capacitors combine into a single equivalent capacitor $C_{\\text{eq}} = C_1 + C_2$ sharing one voltage state variable."
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [],
        refOnly: false,
        slides: [
          { page: 1, label: "Ch.4 p.1", title: "Title — EE 241 Electric Circuits (2)", image: "assets/pages/lec-ch4/page-01.jpg" },
          { page: 3, label: "Ch.4 p.3", title: "First-Order Circuits (RC & RL)", image: "assets/pages/lec-ch4/page-03.jpg" },
          { page: 4, label: "Ch.4 p.4", title: "Second-Order Circuits (RLC)", image: "assets/pages/lec-ch4/page-04.jpg" }
        ],
        lectureExtras: [
          "**Slides 1–5:** Frame first-order and second-order transients as special cases of Laplace-domain analysis (explored via time domain in Sec 5 and via $s$-domain in Sec 6)."
        ]
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sec5/page-02.jpg",
      title: "1st Order — [1] Source-Free RC Circuits (Circuit & Two Intervals)",
      tag: "Theory 1st-Order",
      sheetRef: { unitId: "lec-ch4", page: 6, label: "View Lec Ch. 4 Slides 6–7" },
      summary:
        "Introduces `[1] Source free RC Circuits` with a parallel `C–R` discharging loop and splits the analysis into two time intervals: charging to DC steady state at $t < 0$ and source-free discharge at $t > 0$.",
      givens: "Parallel `C` and `R` loop (top node voltage `+V` to grounded bottom node `-`), with `i_c` pointing down into `C` and `i_R` pointing down into `R`.",
      formulas: [
        { label: "At $t < 0$ (DC Steady State)", latex: "C \\longrightarrow \\text{O.C.} \\implies v_C(0^-) = V_0" },
        { label: "At $t > 0$ (KCL at Top Node)", latex: "i_c + i_R = 0 \\implies C\\frac{dv}{dt} + \\frac{v}{R} = 0" }
      ],
      steps: [
        {
          heading: "Top Circuit Diagram — Parallel C and R with Passive Arrows",
          body: "Look at the diagram on the right: `C` and `R` share the same voltage `v` (`+` on top, `-` on bottom grounded node). Both current arrows `i_c` (left branch) and `i_R` (right branch) point **downward** out of the top node into the `+` terminal of each element. WHY draw both pointing down? So passive sign convention holds directly for both ($i_c = C\\frac{dv}{dt}$ and $i_R = \\frac{v}{R}$), and KCL at the top node gives $i_c + i_R = 0 \\Rightarrow i_R = -i_c$.",
          math: "i_c + i_R = 0 \\implies C\\frac{dv}{dt} + \\frac{v}{R} = 0"
        },
        {
          heading: "Bubble `@ t < 0` — Charging Interval (Find Initial Value)",
          body: "The note explains that during $t < 0$, the capacitor was charging from a DC source for a long time until steady state. WHY do we replace `C` with an **Open Circuit (O.C.)** here? Because at DC steady state the voltage is constant ($dv/dt = 0$), so $i_c = C\\,dv/dt = 0$ — zero current enters the capacitor, meaning it behaves like an open circuit whose terminal voltage equals the initial value $V_0$.",
          math: "\\frac{dv}{dt} = 0 \\implies i_c(0^-) = 0 \\; (\\text{O.C.}), \\qquad v_C(0^-) = V_0"
        },
        {
          heading: "Bubble `@ t > 0` — Discharging Interval (Source Free)",
          body: "After the switch disconnects the source at $t = 0$, the capacitor discharges its stored energy $V_0$ through the resistor(s) still connected to it. Because NO independent source remains in this $t > 0$ circuit, it is called **Source free**.",
          math: "\\frac{dv}{dt} + \\frac{1}{RC}v = 0"
        }
      ],
      arabicNotes: [
        { arabic: "في هذا النوع من الدوائر يكون هناك فترتين من الزمن", english: "In this type of circuit there are two time intervals ($t < 0$ before switching and $t > 0$ after switching)." }
      ],
      watchOuts: [
        "Even though the capacitor was charged by a DC battery for $t < 0$, the $t > 0$ circuit is still called **Source Free** because the battery is disconnected during discharge."
      ],
      selfCheck: {
        question: "If a circuit has multiple resistors connected after $t=0$, how do you reduce them to a single $R$?",
        answer: "Find the Thevenin equivalent resistance $R_{\\text{eq}}$ seen across the terminals of the capacitor for $t > 0$."
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [6, 7],
        refOnly: false,
        slides: [
          { page: 6, label: "Ch.4 p.6", title: "Source-Free RC Transformed in s-Domain", image: "assets/pages/lec-ch4/page-06.jpg" },
          { page: 7, label: "Ch.4 p.7", title: "V_C(s) = V_A / (s + 1/RC) Derivation", image: "assets/pages/lec-ch4/page-07.jpg" }
        ],
        lectureExtras: [
          "**Slides 6–7:** Show the parallel $s$-domain model $C V_0$ current source and derive $V_C(s) = \\frac{V_A}{s + 1/RC} \\implies v_C(t) = V_A e^{-t/RC}$."
        ]
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sec5/page-03.jpg",
      title: "Source-Free RC Equations, Continuity & Time Constant $\\tau$",
      tag: "Theory 1st-Order",
      sheetRef: { unitId: "lec-ch4", page: 8, label: "View Lec Ch. 4 Slides 8–9" },
      summary:
        "Lists the piecewise time-domain formulas for `v(t)`, `i_c(t)`, and `i_R(t)` across $t < 0$ and $t \\ge 0$, states capacitor voltage continuity, and defines $R = R_{\\text{eq}}$ and $\\tau = RC$.",
      givens: "Initial voltage $v(0^-) = V_0$, capacitance $C$, and equivalent resistance $R = R_{\\text{eq}}$ seen at capacitor terminals for $t \\ge 0$.",
      formulas: [
        { label: "Capacitor Voltage", latex: "v(t) = \\begin{cases} V_0, & t < 0 \\\\ V_0 e^{-t/\\tau}, & t \\ge 0 \\end{cases}, \\qquad \\tau = R_{\\text{eq}}C" },
        { label: "Capacitor & Resistor Currents", latex: "i_c(t) = \\begin{cases} 0, & t < 0 \\\\ -\\frac{V_0}{R}e^{-t/\\tau}, & t \\ge 0 \\end{cases}, \\qquad i_R(t) = -i_c(t) = \\begin{cases} 0, & t < 0 \\\\ \\frac{V_0}{R}e^{-t/\\tau}, & t \\ge 0 \\end{cases}" }
      ],
      steps: [
        {
          heading: "Line 1 — Piecewise Capacitor Voltage `v(t)`",
          body: "For $t < 0$, the capacitor holds steady at $V_0$. For $t \\ge 0$, solving the KCL ODE from Page 2 ($\\frac{dv}{v} = -\\frac{dt}{RC}$) yields an exponential decay $V_0 e^{-t/\\tau}$, where $\\tau = RC$ controls how fast it discharges.",
          math: "v(t) = V_0 e^{-t/\\tau}, \\qquad t \\ge 0"
        },
        {
          heading: "Arabic Note & Continuity Line — `v(0^-) = v(0^+) = V_0`",
          body: "The note states a capacitor does NOT allow its terminal voltage to change abruptly. WHY? Because $i_c = C\\frac{dv}{dt}$: an instantaneous voltage jump would require $dv/dt = \\infty$, i.e. infinite current, which is physically impossible in a normal finite-resistance circuit. So the voltage right after switching equals the voltage right before switching.",
          math: "v(0^-) = v(0^+) = V_0"
        },
        {
          heading: "Middle Block — Capacitor Current `i_c(t) = C dv/dt`",
          body: "For $t < 0$, $v(t) = V_0$ is constant so $i_c = 0$ (open circuit). For $t \\ge 0$, differentiating $V_0 e^{-t/\\tau}$ pulls down $-\\frac{1}{\\tau} = -\\frac{1}{RC}$, and multiplying by $C$ cancels $C$ to give $-\\frac{V_0}{R}e^{-t/\\tau}$. WHY is it negative? Because `i_c` was drawn *into* the `+` plate on Page 2, whereas during discharge current actually flows *out* of the `+` plate!",
          math: "i_c(t) = C\\left(-\\frac{V_0}{RC}e^{-t/RC}\\right) = -\\frac{V_0}{R}e^{-t/\\tau}, \\quad t \\ge 0"
        },
        {
          heading: "Lower Block — Resistor Current `i_R = -i_c(t)`",
          body: "From KCL on Page 2 ($i_c + i_R = 0$), $i_R$ is the exact negative of $i_c$: it jumps from $0$ (in the isolated $t < 0$ discharge loop) up to $+\\frac{V_0}{R}$ at $t = 0^+$, then decays exponentially to $0$. Notice current CAN jump abruptly at $t = 0$ — only $v_C$ is continuous!",
          math: "i_R(t) = -i_c(t) = \\frac{V_0}{R}e^{-t/\\tau}, \\quad t \\ge 0"
        },
        {
          heading: "Bottom Two Lines — `R → R_eq` and `τ = RC`",
          body: "When the $t > 0$ circuit has more than one resistor, you replace `R` by $R_{\\text{eq}}$ — the Thevenin equivalent resistance looking into the capacitor's terminals with all independent sources killed — and plug that into $\\tau = R_{\\text{eq}}C$.",
          math: "\\tau = R_{\\text{eq}}C \\quad (\\text{units: } \\Omega \\cdot \\text{F} = \\text{s})"
        }
      ],
      arabicNotes: [
        { arabic: "المكثف لا يسمح بتغير الجهد على أطرافه فجأة وبالتالي v(0⁻) = v(0⁺) = V₀", english: "A capacitor does not allow its terminal voltage to change abruptly, hence v(0⁻) = v(0⁺) = V₀." },
        { arabic: "R = R_eq على أطراف المكثف", english: "R is the equivalent resistance seen at the capacitor terminals." }
      ],
      watchOuts: [
        "Only capacitor voltage $v_C$ is guaranteed continuous across $t=0$; capacitor current $i_C$ and resistor current $i_R$ jump instantaneously at $t = 0^+$."
      ],
      selfCheck: {
        question: "At $t = \\tau$, what percentage of the initial voltage $V_0$ remains across the capacitor?",
        answer: "$e^{-1} \\approx 36.8\\%$ of $V_0$ remains (it has decayed by $63.2\\%$)."
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [8, 9],
        refOnly: false,
        slides: [
          { page: 8, label: "Ch.4 p.8", title: "Time Constant (τ = R_T C) & 36.8% Rule", image: "assets/pages/lec-ch4/page-08.jpg" },
          { page: 9, label: "Ch.4 p.9", title: "Finding R_T as Thevenin Resistance at Terminals", image: "assets/pages/lec-ch4/page-09.jpg" }
        ],
        lectureExtras: [
          "**Slides 8–9:** Emphasize that $R_T$ is the Thevenin equivalent resistance at the capacitor terminals and $\\tau = R_T C$ is where the curve decays to $1/e = 36.8\\%$."
        ]
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sec5/page-04.jpg",
      title: "Source-Free RC Waveforms ($v_C, i_C, i_R$) Up to $5\\tau$",
      tag: "Waveforms",
      sheetRef: { unitId: "lec-ch4", page: 10, label: "View Lec Ch. 4 Slides 10–11" },
      summary:
        "Three vertically aligned time plots showing `v_c(t)`, `i_c(t)`, and `i_R(t)` from $t < 0$ through the vertical $5\\tau$ settling line, contrasting continuous voltage vs. abrupt current jumps at $t = 0$.",
      givens: "Initial voltage $V_0$, resistance $R$, and time constant $\\tau = RC$.",
      formulas: [
        { label: "5τ Settling Rule", latex: "t = 5\\tau \\implies e^{-5} \\approx 0.0067 < 1\\% \\quad (\\text{effectively zero})" }
      ],
      steps: [
        {
          heading: "Top Plot — Capacitor Voltage `v_c` (`جهد المكثف`)",
          body: "For $t < 0$, the curve sits flat at $V_0$ (annotated `Cap oc` near the axis to remind you the capacitor acted as an open circuit in steady state). At $t = 0$, the curve connects **smoothly with NO vertical jump** because $v_c(0^-) = v_c(0^+) = V_0$, then decays exponentially down to effectively $0$ at the vertical marker $5\\tau$.",
          math: "v_c(0^-) = v_c(0^+) = V_0, \\qquad v_c(5\\tau) \\approx 0"
        },
        {
          heading: "Middle Plot — Capacitor Current `i_c` (`تيار المكثف`)",
          body: "For $t < 0$, `i_c` is zero along the $t$-axis (since $C$ is O.C.). At $t = 0^+$, it jumps straight down to $-V_0/R$ — showing that capacitor current **can** jump abruptly and flows *out* of the `+` plate during discharge — then rises exponentially back up to $0$ by $5\\tau$.",
          math: "i_c(0^-) = 0 \\;\\longrightarrow\\; i_c(0^+) = -\\frac{V_0}{R}"
        },
        {
          heading: "Bottom Plot — Resistor Current `i_R` (`تيار المقاومة`)",
          body: "This is the vertical mirror image of `i_c` (since $i_R = -i_c$): it starts from $0$ before $t = 0$, jumps straight up to $+V_0/R$ at $t = 0^+$ (Ohm's law: $V_0$ suddenly drives current through $R$), and decays exponentially down to $0$ at $5\\tau$. WHY is the vertical $5\\tau$ line aligned through all three graphs? Because $v_c, i_c,$ and $i_R$ all decay with the exact same time constant $\\tau = RC$!",
          math: "i_R(0^+) = +\\frac{V_0}{R}, \\qquad i_R(5\\tau) \\approx 0"
        }
      ],
      arabicNotes: [
        { arabic: "جهد المكثف — تيار المكثف — تيار المقاومة", english: "Capacitor voltage ($v_C$), capacitor current ($i_C$), and resistor current ($i_R$)." }
      ],
      watchOuts: [
        "Notice how `i_c(t)` and `i_R(t)` jump cleanly at $t = 0$, while `v_c(t)` is continuous at $V_0$. In exams, drawing a vertical jump on $v_c(t)$ is an instant mark loss!"
      ],
      selfCheck: {
        question: "From Lec Slide 11: In a series RC circuit with different charging resistor $R_1$ and discharging resistor $R_2$, which one sets the decay $\\tau$ after the switch opens?",
        answer: "Only the post-switching ($t > 0$) discharging loop resistor $R_2$ sets $\\tau = R_2 C$ during discharge!"
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [10, 11],
        refOnly: false,
        slides: [
          { page: 10, label: "Ch.4 p.10", title: "Smaller τ = Faster Exponential Decay", image: "assets/pages/lec-ch4/page-10.jpg" },
          { page: 11, label: "Ch.4 p.11", title: "Lecture Extra: Series RC with Different Charge/Discharge Resistors", image: "assets/pages/lec-ch4/page-11.jpg" }
        ],
        lectureExtras: [
          "**Lecture Extra (Slide 11):** Series RC with different charging resistor $R_1$ and discharging resistor $R_2$ — $R_2$ alone governs $\\tau = R_2 C$ for $t > 0$."
        ]
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sec5/page-05.jpg",
      title: "1st Order — [2] Source-Free RL Circuits",
      tag: "Theory 1st-Order",
      sheetRef: { unitId: "lec-ch4", page: 12, label: "View Lec Ch. 4 Slides 12–13" },
      summary:
        "Dual of source-free RC: sets up the `R–L` loop with counter-clockwise current `i`, states `L → SC` at $t < 0$ for $I_0$, applies KVL $v_L + v_R = 0$ for $t \\ge 0$, and writes piecewise equations for `i(t)`, `v_L`, `v_R`, and $\\tau = L/R$.",
      givens: "Closed `R–L` loop (top-right diagram) with counter-clockwise current `i`: `v_R` has `+` on top / `-` on bottom, while `v_L` has `-` on top / `+` on bottom.",
      formulas: [
        { label: "Loop KVL & Time Constant", latex: "v_L + v_R = 0 \\implies L\\frac{di}{dt} + Ri = 0, \\qquad \\tau = \\frac{L}{R}" },
        { label: "Piecewise Responses", latex: "i(t) = \\begin{cases} I_0, & t<0 \\\\ I_0 e^{-t/\\tau}, & t\\ge 0 \\end{cases}, \\quad v_L = \\begin{cases} 0, & t<0 \\\\ -I_0 R e^{-t/\\tau}, & t\\ge 0 \\end{cases}, \\quad v_R = \\begin{cases} 0, & t<0 \\\\ I_0 R e^{-t/\\tau}, & t\\ge 0 \\end{cases}" }
      ],
      steps: [
        {
          heading: "Top-Right Diagram — Why `v_L` Has `-` on Top and `+` on Bottom",
          body: "Look closely at the polarity marks! The current arrow `i` flows counter-clockwise: **up** through `L`, left along the top wire, and **down** through `R`. That means `i` enters the `+` terminal of `R` (at the top) AND enters the `+` terminal of `L` (at the bottom!). WHY draw it that way? To satisfy the passive sign convention on *both* elements simultaneously, giving $v_R = +iR$ and $v_L = +L\\frac{di}{dt}$ directly.",
          math: "v_L = L\\frac{di}{dt}, \\qquad v_R = iR"
        },
        {
          heading: "Bubble `at t < 0` — Initial Value `I(0⁻) = I₀` (Inductor is S.C.)",
          body: "In DC steady state before switching, the inductor current is constant ($di/dt = 0$), so $v_L = L\\frac{di}{dt} = 0$ — zero voltage drop means `L` behaves as a **Short Circuit (S.C.)** carrying $I_0$. Because an inductor resists abrupt current changes ($v_L = L\\frac{di}{dt}$ would become infinite on a jump), $i(0^+) = i(0^-) = I_0$.",
          math: "L \\longrightarrow \\text{S.C.}, \\qquad i(0^-) = i(0^+) = I_0"
        },
        {
          heading: "Bubble `at t >= 0` — KVL `v_L + v_R = 0` and Piecewise Equations",
          body: "Going around the loop in the direction of `i` gives $v_L + v_R = 0 \\Rightarrow L\\frac{di}{dt} + Ri = 0$, whose solution is $i(t) = I_0 e^{-t/\\tau}$ with $\\tau = L/R$. Differentiating `i(t)` gives $v_L = L\\left(-\\frac{I_0}{L/R}\\right)e^{-t/\\tau} = -I_0 R\\,e^{-t/\\tau}$ (the `L`'s cancel!). Then from KVL, $v_R = -v_L = +I_0 R\\,e^{-t/\\tau}$.",
          math: "\\tau = \\frac{L}{R}, \\qquad v_L = -I_0 R\\,e^{-t/\\tau}, \\qquad v_R = +I_0 R\\,e^{-t/\\tau}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Most common RL mistake: writing $\\tau = LR$ instead of $\\tau = L/R_{\\text{eq}}$. Always check units: $\\text{H}/\\Omega = \\text{seconds}$!"
      ],
      selfCheck: {
        question: "Why is $v_L(0^+) = -I_0 R$ negative even though $i_L(0^+) = +I_0$ is positive?",
        answer: "Passive sign convention on $L$ with KVL $v_L + v_R = 0$: resistor voltage $v_R(0^+) = +I_0 R$, so $v_L(0^+) = -v_R(0^+) = -I_0 R$."
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [12, 13],
        refOnly: false,
        slides: [
          { page: 12, label: "Ch.4 p.12", title: "Source-Free RL Differential Equation", image: "assets/pages/lec-ch4/page-12.jpg" },
          { page: 13, label: "Ch.4 p.13", title: "Source-Free RL Solution i_L(t) = I_0 e^{-Rt/L} u(t)", image: "assets/pages/lec-ch4/page-13.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sec5/page-06.jpg",
      title: "Source-Free RL Waveforms ($i_L, v_L, v_R$) Up to $5\\tau$",
      tag: "Waveforms",
      summary:
        "Three stacked waveforms showing `i_L(t)` (continuous decay), `v_L(t)` (jumps down to $-I_0 R$), and `v_R(t)` (jumps up to $+I_0 R$), all settling by the vertical $5\\tau$ line.",
      givens: "Initial inductor current $I_0$, resistance $R$, and time constant $\\tau = L/R$.",
      formulas: [
        { label: "Duality with Source-Free RC", latex: "(i_L, v_L, v_R, L, R) \\;\\longleftrightarrow\\; (v_C, i_C, i_R, C, G)" }
      ],
      steps: [
        {
          heading: "Top Plot — Inductor Current `i_L(t)` (`تيار الملف`)",
          body: "For $t < 0$, the current sits flat at $+I_0$. At $t = 0$, it passes **continuously with NO jump** because $i_L(0^-) = i_L(0^+) = I_0$, then decays exponentially to $0$ by the vertical line $5\\tau$.",
          math: "i_L(0^-) = i_L(0^+) = I_0, \\qquad i_L(5\\tau) \\approx 0"
        },
        {
          heading: "Middle Plot — Inductor Voltage `v_L(t)` (`جهد الملف`)",
          body: "Because `L` was a short circuit before switching, $v_L(0^-) = 0$. At $t = 0^+$, KVL forces $v_L$ to jump straight down to $-I_0 R$ (voltages across an inductor CAN jump abruptly!), then it rises exponentially back to $0$ at $5\\tau$.",
          math: "v_L(0^-) = 0 \\;\\longrightarrow\\; v_L(0^+) = -I_0 R"
        },
        {
          heading: "Bottom Plot — Resistor Voltage `v_R(t)` (`جهد المقاومة`)",
          body: "Opposite of `v_L(t)` (since $v_R = -v_L$): at $t = 0^+$ it sits at $+I_0 R$ because the inductor forces its current $I_0$ straight through $R$, then decays exponentially down to $0$ by $5\\tau$ along the same aligned time axis.",
          math: "v_R(0^+) = +I_0 R, \\qquad v_R(5\\tau) \\approx 0"
        }
      ],
      arabicNotes: [
        { arabic: "تيار الملف — جهد الملف — جهد المقاومة", english: "Inductor current ($i_L$), inductor voltage ($v_L$), and resistor voltage ($v_R$)." }
      ],
      watchOuts: [
        "Look closely at the left side of the $v_R(t)$ plot: there is a short hatched/scratched horizontal mark at $+I_0 R$ for $t < 0$. Remember from Page 5 that in the isolated source-free model $v_R(0^-) = 0$ (so it jumps from $0$ to $+I_0 R$ at $t=0^+$), and in a real switched circuit $v_R(0^-)$ equals whatever voltage was across $R$ before the switch moved!"
      ],
      selfCheck: {
        question: "At $t = 0^-$, why is $v_L(0^-) = 0$ while $v_L(0^+) = -I_0 R \\ne 0$?",
        answer: "Before switching, the circuit was in DC steady state ($di_L/dt = 0 \\implies v_L = 0$); at $t=0^+$, KVL forces the current $I_0$ through $R$, creating an instantaneous voltage jump across $L$."
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sec5/page-07.jpg",
      title: "1st Order — [3] Step Response of RC Circuits (+ Sinusoidal Input Extra)",
      tag: "Theory 1st-Order",
      sheetRef: { unitId: "lec-ch4", page: 14, label: "View Lec Ch. 4 Slides 14–16, 24–28" },
      summary:
        "Covers `[3] Step Response RC Circuits` with the switched `V_s–R–C` diagram, decomposes `v(t) = V_F + V_n`, sketches `V_c(t)` charging from $V_0$ toward $V_s$ by $5\\tau$, and gives the general formula $v(t) = V_F + (V_0 - V_F)e^{-t/(RC)}$.",
      givens: "DC source `V_s` connected through series resistor `R` to capacitor `C` (`+` top, `-` bottom, voltage `v`) when the switch closes at $t = 0$.",
      formulas: [
        { label: "General RC Step Response ($t \\ge 0$)", latex: "v(t) = V_F + V_n = V_F + (V_0 - V_F)e^{-t/\\tau}, \\qquad \\tau = R_{\\text{eq}}C" },
        { label: "Lecture Extra (Sinusoidal Input $V_A\\cos\\omega t\\,u(t)$)", latex: "v_C(t) = \\left[V_0 - \\frac{V_A}{1 + (\\omega R_T C)^2}\\right]e^{-t/R_TC} + \\frac{V_A}{\\sqrt{1 + (\\omega R_T C)^2}}\\cos(\\omega t + \\theta)" }
      ],
      steps: [
        {
          heading: "Top Circuit & Arabic Note — Why a Source Makes It a Step Response",
          body: "Unlike Pages 2–4, closing the switch at $t = 0$ connects the DC source `V_s` in series with `R` and `C` for $t \\ge 0$. Because the source stays active *after* switching, the capacitor does NOT decay to $0$ — it charges (or discharges) toward the final voltage forced by `V_s`.",
          math: "t \\ge 0: \\quad \\text{source } V_s \\text{ remains connected}"
        },
        {
          heading: "Block `for t < 0` — Initial Voltage `v(0) = V₀`",
          body: "Before the switch moves, treat `C` as an **Open Circuit (O.C.)** in DC steady state and read off its initial voltage $V_0 = v_c(0^-)$. By capacitor voltage continuity, $v_c(0^+) = V_0$.",
          math: "C \\longrightarrow \\text{O.C.}, \\qquad v(0^-) = v(0^+) = V_0"
        },
        {
          heading: "Block `for t >= 0` — Forced (`V_F`) + Natural (`V_n`) & Graph",
          body: "The page splits `v(t) = V_F + V_n` with labeled arrows: `V_F` is the **Forced / Steady-State / Final** component (constant value at $t \\to \\infty$, found when `C` is again **O.C.** under the $t \\ge 0$ source!). `V_n` is the **Natural / Transient** component that decays to zero via $e^{-t/(RC)}$. The sketch on the right shows `V_c(t)` starting at $V_0$, rising exponentially toward the dashed line $V_s$, and reaching it at $5\\tau$ (`Cap. O.C`).",
          math: "V_F = v(\\infty) \\;(\\text{with } C \\to \\text{O.C.})"
        },
        {
          heading: "Bottom Formula — Why the Coefficient Is `(V₀ − V_F)`",
          body: "Since $V_n(t) = A e^{-t/(RC)}$, plug $t = 0$ into $v(t) = V_F + A e^{-t/(RC)}$: we get $V_0 = V_F + A \\implies A = V_0 - V_F$. Thus the curve always starts at $V_0$ (at $t=0$) and ends at $V_F$ (at $t\\to\\infty$)! For circuits with multiple resistors at $t > 0$, use $R = R_{\\text{eq}}$ seen across `C`.",
          math: "v(t) = V_F + (V_0 - V_F)e^{-\\frac{t}{RC}}"
        }
      ],
      arabicNotes: [
        { arabic: "في هذا النوع يوجد مصدر في الدائرة عند t ≥ 0 على عكس الأنواع السابقة", english: "In this type, a source is present in the circuit for $t \\ge 0$, unlike the source-free types." },
        { arabic: "يتم حساب الـ V_F وذلك في حالة t ≥ 0 وعندما يكون المكثف OC (تمام الشحن/التفريغ)", english: "$V_F$ is calculated for $t \\ge 0$ when the capacitor acts as an open circuit (final steady state)." }
      ],
      watchOuts: [
        "Minor handwriting slip: `tratsiet Resp.` means **transient Resp.**",
        "Note on **Lecture Extra (Slides 24–28)**: when the input is sinusoidal $V_A\\cos(\\omega t)u(t)$ instead of a DC step, you CANNOT use a constant $V_F$! Solve via Laplace where $\\theta = -\\tan^{-1}(\\omega R_T C)$."
      ],
      selfCheck: {
        question: "If $V_0 = 5\\text{ V}$, $V_F = 20\\text{ V}$, and $\\tau = 2\\text{ s}$, write $v_C(t)$ for $t \\ge 0$.",
        answer: "$v_C(t) = 20 + (5 - 20)e^{-0.5t} = 20 - 15e^{-0.5t}\\text{ V}$."
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [14, 15, 16, 24, 25, 26, 27, 28],
        refOnly: false,
        slides: [
          { page: 14, label: "Ch.4 p.14", title: "Series RC Step Response (KVL & Diff Eq)", image: "assets/pages/lec-ch4/page-14.jpg" },
          { page: 15, label: "Ch.4 p.15", title: "s-Domain Solution & Residues", image: "assets/pages/lec-ch4/page-15.jpg" },
          { page: 16, label: "Ch.4 p.16", title: "Zero-Input + Zero-State Components", image: "assets/pages/lec-ch4/page-16.jpg" },
          { page: 24, label: "Ch.4 p.24", title: "Lecture Extra: Series RC with v_S(t)", image: "assets/pages/lec-ch4/page-24.jpg" },
          { page: 25, label: "Ch.4 p.25", title: "Laplace RC Sinusoidal V_A cos(ωt)u(t)", image: "assets/pages/lec-ch4/page-25.jpg" },
          { page: 26, label: "Ch.4 p.26", title: "Phasor/Amplitude Conversion of Forced Part", image: "assets/pages/lec-ch4/page-26.jpg" },
          { page: 27, label: "Ch.4 p.27", title: "Complete RC Sinusoidal Response Boxed", image: "assets/pages/lec-ch4/page-27.jpg" },
          { page: 28, label: "Ch.4 p.28", title: "Comments on Steady State vs. Transient", image: "assets/pages/lec-ch4/page-28.jpg" }
        ],
        lectureExtras: [
          "**Slides 14–16:** Prove the step-response formula via Laplace PFE, separating Forced $+\\,$Natural vs. Zero-State $+\\,$Zero-Input.",
          "**Lecture-Only Extra (Slides 24–28):** Series RC with initial condition $V_0$ and **sinusoidal input** $V_A\\cos(\\omega t)u(t)$ — gives both the natural decay $e^{-t/R_TC}$ AND the sinusoidal steady-state forced response $\\frac{V_A}{\\sqrt{1+(\\omega R_T C)^2}}\\cos(\\omega t + \\theta)$!"
        ]
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sec5/page-08.jpg",
      title: "1st Order — [4] Step Response of RL Circuits (+ Superposition Rule)",
      tag: "Theory 1st-Order",
      sheetRef: { unitId: "lec-ch4", page: 17, label: "View Lec Ch. 4 Slides 17–23" },
      summary:
        "Dual of Page 7 for RL circuits: switched `V_s–R–L` circuit, initial condition `I₀` with `L → S.C.`, decomposition `i(t) = I_F + I_n`, plot decaying from `I₀` toward `V_s/R`, and formula $I(t) = I_F + (I_0 - I_F)e^{-tR/L}$.",
      givens: "DC source `V_s` connected through resistor `R` to inductor `L` when the switch closes at $t = 0$.",
      formulas: [
        { label: "General RL Step Response ($t \\ge 0$)", latex: "I(t) = I_F + I_n = I_F + (I_0 - I_F)e^{-\\frac{tR}{L}}, \\qquad \\tau = \\frac{L}{R_{\\text{eq}}}" },
        { label: "Alternative Decomposition (Slides 19–21)", latex: "i(t) = \\underbrace{\\frac{V_A}{R}(1 - e^{-Rt/L})}_{\\text{Zero-State}} + \\underbrace{I_0 e^{-Rt/L}}_{\\text{Zero-Input}} \\;\\equiv\\; \\underbrace{\\frac{V_A}{R}}_{\\text{Forced}} + \\underbrace{(I_0 - \\tfrac{V_A}{R})e^{-Rt/L}}_{\\text{Natural}}" }
      ],
      steps: [
        {
          heading: "Top Circuit & `for t < 0` — Initial Current `I(0) = I₀`",
          body: "Before switching, `L` acts as a **Short Circuit (S.C.)** in DC steady state, carrying initial current $I_0$. By inductor current continuity, $i_L(0^+) = I_0$. At $t = 0$, the switch closes and connects `V_s` through `R` to `L`.",
          math: "L \\longrightarrow \\text{S.C.}, \\qquad I(0^-) = I(0^+) = I_0"
        },
        {
          heading: "Block `for t >= 0` & Graph — Why `I₀` Decays Toward `V_s/R`",
          body: "Just like RC, we write $i(t) = I_F + I_n$, where $I_F = i(\\infty)$ is computed when `L` reaches steady state (**S.C.**) under the $t \\ge 0$ source — here $I_F = V_s/R$. Notice in the graph on the right that $I_0$ is drawn **above** $V_s/R$, so the curve decays downward toward the dashed asymptote $V_s/R$ by $5\\tau$! That reminds you the same formula works whether the inductor is charging up ($I_0 < I_F$) or discharging down ($I_0 > I_F$).",
          math: "I_F = \\frac{V_s}{R} \\;(\\text{at } t \\to \\infty,\\; L \\to \\text{S.C.})"
        },
        {
          heading: "Bottom Formula — Universal 3-Step Rule",
          body: "Plugging $t = 0$ into $I(t) = I_F + A e^{-tR/L}$ fixes $A = I_0 - I_F$. So for ANY 1st-order DC switched circuit (RL or RC), you only ever need 3 numbers: (1) initial value $X(0)$, (2) final steady-state value $X(\\infty)$, and (3) time constant $\\tau = R_{\\text{eq}}C$ or $L/R_{\\text{eq}}$ seen at the storage element's terminals for $t > 0$!",
          math: "I(t) = I_F + (I_0 - I_F)e^{-\\frac{tR}{L}}, \\qquad X(t) = X(\\infty) + [X(0) - X(\\infty)]e^{-t/\\tau}"
        }
      ],
      arabicNotes: [
        { arabic: "بنفس الطريقة السابقة في دوائر RC يتم حساب I_F عندما يصل الملف إلى تمام الشحن والتفريغ (S.C.)", english: "Just as in RC circuits, $I_F$ is computed when the inductor reaches full charge/discharge (acting as a short circuit at $t \\to \\infty$)." }
      ],
      watchOuts: [
        "Once you find the state variable $i_L(t)$ (or $v_C(t)$), NEVER plug non-state outputs like $v_R(t)$ or $i_R(t)$ blindly into $X(\\infty) + [X(0^-) - X(\\infty)]e^{-t/\\tau}$ — you must use $X(0^+)$, NOT $X(0^-)$!"
      ],
      selfCheck: {
        question: "What is the difference between Natural/Forced decomposition and Zero-Input/Zero-State decomposition?",
        answer: "Zero-Input sets independent inputs to 0 (keeps only initial energy $I_0$ or $V_0$), while Zero-State sets ICs to 0 (keeps only the source, contributing both the forced term and part of the natural transient). Their sum is identical!"
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [17, 18, 19, 20, 21, 22, 23],
        refOnly: false,
        slides: [
          { page: 17, label: "Ch.4 p.17", title: "Step Response RL in s-Domain (L i_L(0) Source)", image: "assets/pages/lec-ch4/page-17.jpg" },
          { page: 19, label: "Ch.4 p.19", title: "Forced+Natural vs. Zero-State+Zero-Input", image: "assets/pages/lec-ch4/page-19.jpg" },
          { page: 21, label: "Ch.4 p.21", title: "Side-by-Side RC & RL Step Formula Summary", image: "assets/pages/lec-ch4/page-21.jpg" },
          { page: 22, label: "Ch.4 p.22", title: "Universal State-Variable Template", image: "assets/pages/lec-ch4/page-22.jpg" },
          { page: 23, label: "Ch.4 p.23", title: "3-Step Procedure for Switched Dynamic Circuits", image: "assets/pages/lec-ch4/page-23.jpg" }
        ],
        lectureExtras: [
          "**Slides 17–23:** Formalize the superposition view ($\\text{ZIR} + \\text{ZSR}$) and give the golden 3-step shortcut (IV, FV, $\\tau$) valid for every 1st-order DC switched circuit."
        ]
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/sec5/page-09.jpg",
      title: "2nd-Order Circuits — [1] Source-Free Series RLC Setup ($t<0, t=0^+, t>0$)",
      tag: "Theory 2nd-Order",
      sheetRef: { unitId: "lec-ch4", page: 29, label: "View Lec Ch. 4 Slides 29–30" },
      summary:
        "Starts `2nd Order Circuits` with `[1] Source free Series RLC`: draws the series `R–L–C` loop and sets up all three analysis stages — `@ t < 0` for $(I_0, V_0)$, `@ t = 0^+` for initial derivatives, and `@ t >= 0` KVL.",
      givens: "Series closed loop containing `R`, `L`, and `C` with clockwise loop current `i` and capacitor voltage `v` (`+` top, `-` bottom).",
      formulas: [
        { label: "Initial Derivative Relations ($t = 0^+$)", latex: "\\frac{dI_L(0)}{dt} = \\frac{V_L(0^+)}{L}, \\qquad \\frac{dV_c(0)}{dt} = \\frac{I_c(0^+)}{C}" },
        { label: "Series Loop KVL ($t \\ge 0$)", latex: "V_R + V_L + V_c = 0" }
      ],
      steps: [
        {
          heading: "Top-Right Circuit & Bubble `@ t < 0` — Two Initial Conditions",
          body: "In the series loop, clockwise current `i` enters the `+` terminal of `C` (top). At $t < 0$ (DC steady state), replace `L → S.C.` and `C → O.C.` to find BOTH initial storage values: $I(0) = I_0$ and $V(0) = V_0$. WHY do we need *two* initial values now instead of one? Because a 2nd-order circuit has TWO unknown constants ($A_1, A_2$) to solve later!",
          math: "L \\to \\text{S.C.},\\; C \\to \\text{O.C.} \\implies i_L(0^-) = I_0,\\; v_C(0^-) = V_0"
        },
        {
          heading: "Bubble `@ t = 0⁺` — Finding Initial Slopes via KVL & KCL",
          body: "The Arabic note states that at $t = 0^+$, both `L` and `C` are present in the circuit (holding their continuous values $I_0$ and $V_0$), so we apply KVL and KCL to solve for $V_L(0^+)$ and $I_c(0^+)$. WHY do we hunt for $V_L(0^+)$ and $I_c(0^+)$ specifically? Because dividing them by $L$ and $C$ gives the initial derivatives $\\frac{dI_L(0)}{dt}$ and $\\frac{dV_c(0)}{dt}$ needed for the second constant equation!",
          math: "\\frac{dI_L(0^+)}{dt} = \\frac{V_L(0^+)}{L}, \\qquad \\frac{dV_c(0^+)}{dt} = \\frac{I_c(0^+)}{C}"
        },
        {
          heading: "Bubble `@ t >= 0` — Apply KVL",
          body: "Around the single series loop (where the same current `i` flows through `R`, `L`, and `C`), KVL gives $V_R + V_L + V_c = 0$ — continued on Page 10 to derive the characteristic equation.",
          math: "V_R + V_L + V_c = 0"
        }
      ],
      arabicNotes: [
        { arabic: "في هذه الحالة يكون الملف والمكثف موجودين في الدائرة ونقوم بتطبيق KVL و KCL للحصول على V_L(0⁺) و I_c(0⁺)", english: "At $t=0^+$, both $L$ and $C$ remain in the circuit (at values $I_0, V_0$) and we apply KVL and KCL to solve for $v_L(0^+)$ and $i_C(0^+)$." }
      ],
      watchOuts: [
        "Every 2nd-order circuit requires **two** initial conditions: the value at $0^+$ AND the first derivative at $0^+$."
      ],
      selfCheck: {
        question: "Why do we need to find $v_L(0^+)$ at $t = 0^+$ if we already know $i_L(0^+) = I_0$?",
        answer: "Because solving for the two constants in a 2nd-order response requires $\\frac{di_L(0^+)}{dt}$, which equals $\\frac{v_L(0^+)}{L}$!"
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [29, 30],
        refOnly: false,
        slides: [
          { page: 29, label: "Ch.4 p.29", title: "Series RLC Natural Response Differential Equation", image: "assets/pages/lec-ch4/page-29.jpg" },
          { page: 30, label: "Ch.4 p.30", title: "Series RLC KVL & Quadratic Equation", image: "assets/pages/lec-ch4/page-30.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/sec5/page-10.jpg",
      title: "Series RLC Characteristic Equation: $\\alpha$, $\\omega_0$, and Roots $s_{1,2}$",
      tag: "Theory 2nd-Order",
      sheetRef: { unitId: "lec-ch4", page: 31, label: "View Lec Ch. 4 Slides 31–33" },
      summary:
        "Turns the Series RLC KVL equation into a 2nd-order ODE, applies Laplace to get the boxed characteristic equation $s^2 + \\frac{R}{L}s + \\frac{1}{LC} = 0$, solves roots $s_{1,2}$, and defines $\\alpha = R/(2L)$ and $\\omega_0 = 1/\\sqrt{LC}$.",
      givens: "Series RLC parameters $R, L, C$.",
      formulas: [
        { label: "Characteristic Equation (Series RLC)", latex: "s^2 + \\frac{R}{L}s + \\frac{1}{LC} = 0" },
        { label: "Roots & Parameters (Series)", latex: "s_{1,2} = -\\alpha \\pm \\sqrt{\\alpha^2 - \\omega_0^2}, \\qquad \\alpha = \\frac{R}{2L}, \\qquad \\omega_0 = \\frac{1}{\\sqrt{LC}}" }
      ],
      steps: [
        {
          heading: "Lines 1–2 — Substitute Element Laws into KVL",
          body: "Starting from $V_R + V_L + V_c = 0$, replace each voltage in terms of the shared series current `i`: $V_R = iR$, $V_L = L\\frac{di}{dt}$, and $V_c = \\frac{1}{C}\\int i\\,dt$.",
          math: "iR + L\\frac{di}{dt} + \\frac{1}{C}\\int i\\,dt = 0"
        },
        {
          heading: "Line 3 — Differentiate & Divide by L (`تفاضل ثم قسمة على L`)",
          body: "WHY differentiate once? To eliminate the annoying $\\int i\\,dt$ integral and get a pure ODE! WHY divide by `L`? To make the coefficient of the highest derivative $\\frac{d^2 i}{dt^2}$ equal to `1` (standard monic form).",
          math: "\\frac{d^2 i}{dt^2} + \\frac{R}{L}\\frac{di}{dt} + \\frac{i}{LC} = 0"
        },
        {
          heading: "Lines 4–5 — Apply Laplace to Get the Boxed `C/Cs eq.`",
          body: "Replacing derivatives with powers of `s` (for the natural response roots, ignoring ICs) factors out `I(s)`: $(s^2 + \\frac{R}{L}s + \\frac{1}{LC})I(s) = 0$. Setting the bracket to zero yields the boxed characteristic equation `s² + (R/L)s + 1/(LC) = 0`.",
          math: "s^2 + \\frac{R}{L}s + \\frac{1}{LC} = 0"
        },
        {
          heading: "Bottom Half — Quadratic Formula, `α`, `ω₀`, and 3 Cases",
          body: "Solving with the quadratic formula gives $s_{1,2} = -\\frac{R}{2L} \\pm \\sqrt{\\left(\\frac{R}{2L}\\right)^2 - \\frac{1}{LC}}$. Naming $\\alpha = \\frac{R}{2L}$ (damping factor / Neper frequency) and $\\omega_0 = \\frac{1}{\\sqrt{LC}}$ (resonant frequency) cleans this up to $s_{1,2} = -\\alpha \\pm \\sqrt{\\alpha^2 - \\omega_0^2}$. Because the term under the square root $(\\alpha^2 - \\omega_0^2)$ can be **positive, zero, or negative**, the bottom note concludes there are **3 possibilities** (`هنا يوجد 3 احتمالات`).",
          math: "\\alpha = \\frac{R}{2L}, \\qquad \\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad s_{1,2} = -\\alpha \\pm \\sqrt{\\alpha^2 - \\omega_0^2}"
        }
      ],
      arabicNotes: [
        { arabic: "تفاضل ثم قسمة على L", english: "Differentiate once with respect to $t$, then divide through by $L$." },
        { arabic: "هذه المعادلة لها جذرين — هنا يوجد 3 احتمالات", english: "This characteristic equation has two roots $s_{1,2}$, giving 3 possible damping cases." }
      ],
      watchOuts: [
        "Notice $\\omega_0 = 1/\\sqrt{LC}$ does NOT depend on $R$, whereas $\\alpha = R/(2L)$ is directly proportional to $R$. Changing $R$ changes damping without moving $\\omega_0$!"
      ],
      selfCheck: {
        question: "For a Series RLC circuit with $L = 1\\text{ H}, C = 0.25\\text{ F}$, what value of $R$ makes it critically damped?",
        answer: "$\\omega_0 = 1/\\sqrt{0.25} = 2\\text{ rad/s}$. Critical damping needs $\\alpha = R/(2L) = \\omega_0 \\implies R = 2L\\omega_0 = 4\\,\\Omega$."
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [31, 32, 33],
        refOnly: false,
        slides: [
          { page: 31, label: "Ch.4 p.31", title: "3 Types of Solutions (Over / Critical / Under)", image: "assets/pages/lec-ch4/page-31.jpg" },
          { page: 32, label: "Ch.4 p.32", title: "Natural Parameters s, α, ω_0, and β", image: "assets/pages/lec-ch4/page-32.jpg" },
          { page: 33, label: "Ch.4 p.33", title: "Complete Table with Damping Ratio ζ & α=0", image: "assets/pages/lec-ch4/page-33.jpg" }
        ],
        lectureExtras: [
          "**Slides 32–33:** Introduce damping ratio $\\zeta = \\alpha/\\omega_0$ and include the 4th lossless limit $\\alpha = 0$ (undamped sustained oscillation at $\\omega_0$)."
        ]
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/sec5/page-11.jpg",
      title: "Three Damping Cases of Series RLC (Overdamped, Critical, Underdamped)",
      tag: "Theory 2nd-Order",
      sheetRef: { unitId: "lec-ch4", page: 34, label: "View Lec Ch. 4 Slides 34–35" },
      summary:
        "Breaks out the three boxes from Page 10 for Series RLC: `[1] Over damped` ($\\alpha > \\omega_0, C > 4L/R^2$), `[2] Critical damped` ($\\alpha = \\omega_0, C = 4L/R^2$), and `[3] under damped` ($\\alpha < \\omega_0, C < 4L/R^2$).",
      givens: "Characteristic roots $s_{1,2} = -\\alpha \\pm \\sqrt{\\alpha^2 - \\omega_0^2}$ for Series RLC ($\\alpha = R/(2L),\\; \\omega_0 = 1/\\sqrt{LC}$).",
      formulas: [
        { label: "Case 1 — Overdamped ($\\alpha > \\omega_0$)", latex: "i_n(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}, \\qquad v_n(t) = A e^{s_1 t} + B e^{s_2 t}" },
        { label: "Case 2 — Critically Damped ($\\alpha = \\omega_0$)", latex: "i_n(t) = (A_1 + A_2 t)e^{-\\alpha t}, \\qquad v_n(t) = (A + Bt)e^{-\\alpha t}" }
      ],
      steps: [
        {
          heading: "Box `[1]` — Overdamped (`α > ω₀`)",
          body: "When $\\alpha > \\omega_0$, squaring both sides gives $\\frac{R^2}{4L^2} > \\frac{1}{LC} \\Rightarrow C > \\frac{4L}{R^2}$. WHY are both roots $s_1, s_2$ **real and negative** (`قيم Real وسالبة`)? Because $\\sqrt{\\alpha^2 - \\omega_0^2}$ is positive and strictly smaller than $\\alpha$ (since $\\omega_0^2 > 0$), so even $-\\alpha + \\sqrt{\\alpha^2 - \\omega_0^2} < 0$! That guarantees both exponentials decay peacefully to zero.",
          math: "C > \\frac{4L}{R^2}, \\qquad s_1, s_2 < 0 \\;\\;(\\text{real, distinct})"
        },
        {
          heading: "Box `[2]` — Critically Damped (`α = ω₀`)",
          body: "Here $C = \\frac{4L}{R^2}$, the square root vanishes, and we get a repeated negative real root $s_1 = s_2 = -\\alpha = -\\frac{R}{2L}$. WHY multiply the second term by `t` to write $(A_1 + A_2 t)e^{-\\alpha t}$? Because if you wrote $A_1 e^{-\\alpha t} + A_2 e^{-\\alpha t}$, both terms would collapse into $(A_1 + A_2)e^{-\\alpha t}$, leaving only ONE constant for a 2nd-order ODE!",
          math: "s_1 = s_2 = -\\alpha = -\\frac{R}{2L}, \\qquad i_n(t) = (A_1 + A_2 t)e^{-\\alpha t}"
        },
        {
          heading: "Box `[3]` — Underdamped (`α < ω₀`)",
          body: "Here $C < \\frac{4L}{R^2}$, so $\\alpha^2 - \\omega_0^2 < 0$: taking the square root of a negative number produces **complex conjugate roots** $s_{1,2}$ (expanded into cosine and sine on Page 12).",
          math: "C < \\frac{4L}{R^2} \\implies s_1, s_2 \\text{ are complex conjugates}"
        }
      ],
      arabicNotes: [
        { arabic: "تيار الملف (i_n) — جهد المكثف (v_n)", english: "Natural inductor current $i_n(t)$ and natural capacitor voltage $v_n(t)$." }
      ],
      watchOuts: [
        "Be careful: $C > 4L/R^2$ means Overdamped for **Series RLC** only! For Parallel RLC the inequality reverses — so always compare $\\alpha$ vs. $\\omega_0$ directly rather than memorizing $C$ inequalities."
      ],
      selfCheck: {
        question: "Between Overdamped and Critically Damped responses starting from the same initial condition, which returns to steady state faster without overshooting?",
        answer: "Critically damped ($\\alpha = \\omega_0$) is the fastest non-overshooting response."
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [34, 35],
        refOnly: false,
        slides: [
          { page: 34, label: "Ch.4 p.34", title: "Waveform Comparison: Over vs. Critical vs. Under", image: "assets/pages/lec-ch4/page-34.jpg" },
          { page: 35, label: "Ch.4 p.35", title: "s-Plane Pole Locus Locations for All 3 Cases", image: "assets/pages/lec-ch4/page-35.jpg" }
        ],
        lectureExtras: [
          "**Slides 34–35:** Plot the three responses side-by-side and show the root-locus geometry in the complex $s$-plane ($\\sigma + j\\beta$)."
        ]
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/sec5/page-12.jpg",
      title: "Underdamped Response ($\\omega_d$) & Initial Conditions Needed",
      tag: "Theory 2nd-Order",
      sheetRef: { unitId: "lec-ch4", page: 36, label: "View Lec Ch. 4 Slides 36–38" },
      summary:
        "Continues Box `[3]` Underdamped from Page 11: writes complex roots $s_{1,2} = -\\alpha \\pm j\\omega_d$, defines $\\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2}$, writes real damped sinusoids for `i_n(t)` and `v_n(t)`, and lists the exact initial data needed to solve $(A_1, A_2)$ or $(A, B)$.",
      givens: "Underdamped parameters $\\alpha < \\omega_0$ and damped frequency $\\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2}$.",
      formulas: [
        { label: "Complex Conjugate Roots & Damped Frequency", latex: "s_{1,2} = -\\alpha \\pm j\\omega_d, \\qquad \\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2}" },
        { label: "Underdamped Natural Forms", latex: "i_n(t) = \\big[A_1\\cos(\\omega_d t) + A_2\\sin(\\omega_d t)\\big]e^{-\\alpha t}, \\qquad v_n(t) = \\big[A\\cos(\\omega_d t) + B\\sin(\\omega_d t)\\big]e^{-\\alpha t}" }
      ],
      steps: [
        {
          heading: "Top 3 Lines — Complex Roots & Why `ω₀² − α²` Flipped Order",
          body: "Since $\\alpha < \\omega_0$, the discriminant $\\alpha^2 - \\omega_0^2$ is negative. Factoring out $\\sqrt{-1} = j$ flips the subtraction to positive inside the root: $\\sqrt{\\alpha^2 - \\omega_0^2} = j\\sqrt{\\omega_0^2 - \\alpha^2} = j\\omega_d$, giving $s_1 = -\\alpha + j\\omega_d$ and $s_2 = -\\alpha - j\\omega_d$.",
          math: "s_{1,2} = -\\alpha \\pm j\\omega_d, \\qquad \\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2}"
        },
        {
          heading: "Middle Equations — Real Damped Sinusoid Forms",
          body: "Using Euler's formula ($e^{\\pm j\\omega_d t} = \\cos\\omega_d t \\pm j\\sin\\omega_d t$), the complex exponentials turn into real oscillations $\\cos(\\omega_d t)$ and $\\sin(\\omega_d t)$ wrapped inside the decaying envelope $e^{-\\alpha t}$: `e^{-αt}` shrinks the amplitude to zero while `ω_d` sets the ringing speed.",
          math: "i_n(t) = [A_1\\cos(\\omega_d t) + A_2\\sin(\\omega_d t)]e^{-\\alpha t}, \\qquad v_n(t) = [A\\cos(\\omega_d t) + B\\sin(\\omega_d t)]e^{-\\alpha t}"
        },
        {
          heading: "Bottom Section — Which 2 Initial Conditions Find the Constants",
          body: "To find `A₁, A₂` (in `i_n`), the page notes you need $I_L(0)$ (plugging $t=0$ immediately gives $A_1$ since $\\cos 0 = 1, \\sin 0 = 0$) and $\\frac{dI(0)}{dt}$ (gives $-\\alpha A_1 + \\omega_d A_2$ via the product rule!). Likewise, to find `A, B` (in `v_n`), you need $V(0)$ and $\\frac{dV(0)}{dt}$.",
          math: "\\{I_L(0),\\; \\tfrac{dI(0)}{dt}\\} \\to (A_1, A_2) \\qquad | \\qquad \\{V(0),\\; \\tfrac{dV(0)}{dt}\\} \\to (A, B)"
        }
      ],
      arabicNotes: [
        { arabic: "لحساب A₁, A₂ محتاجين: I_L(0) و dI(0)/dt", english: "To find $A_1, A_2$, we need $i_L(0^+)$ and $di_L(0^+)/dt$." },
        { arabic: "لحساب A, B محتاجين: V(0) و dV(0)/dt", english: "To find $A, B$, we need $v_C(0^+)$ and $dv_C(0^+)/dt$." }
      ],
      watchOuts: [
        "**Product Rule Trap:** Never forget the $-\\alpha A_1$ term when differentiating $e^{-\\alpha t}[A_1\\cos\\omega_d t + A_2\\sin\\omega_d t]$ at $t=0$!"
      ],
      selfCheck: {
        question: "From Lec Slides 36–37: Does an exponential growing input $x(t) = e^{10t}$ make the circuit itself unstable?",
        answer: "No! Slide 37 stresses that **circuit stability is determined by its natural poles (eigenvalues)**, NOT forced poles from the external input. All natural poles strictly in the LHP ($\\text{Re}(s) < 0$) mean a stable circuit."
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [36, 37, 38],
        refOnly: false,
        slides: [
          { page: 36, label: "Ch.4 p.36", title: "Waveforms Across All s-Plane Pole Locations", image: "assets/pages/lec-ch4/page-36.jpg" },
          { page: 37, label: "Ch.4 p.37", title: "Natural Poles vs. Forced Poles Stability Rule", image: "assets/pages/lec-ch4/page-37.jpg" },
          { page: 38, label: "Ch.4 p.38", title: "Predicting Number of Natural Poles by Inspection", image: "assets/pages/lec-ch4/page-38.jpg" }
        ],
        lectureExtras: [
          "**Slides 36–38:** Connect pole locations in the $s$-plane directly to time waveforms (LHP decays, $j\\omega$-axis oscillates steadily, RHP blows up), and distinguish natural vs. forced poles."
        ]
      }
    },
    {
      pageNumber: 13,
      image: "assets/pages/sec5/page-13.jpg",
      title: "2nd-Order Circuits — [2] Source-Free Parallel RLC",
      tag: "Theory 2nd-Order",
      sheetRef: { unitId: "lec-ch4", page: 39, label: "View Lec Ch. 4 Slides 39–40" },
      summary:
        "Dual of Series RLC: draws `R || L || C` sharing node voltage `v`, sets up `@ t < 0` and `@ t = 0^+`, and writes the Parallel RLC roots `s₁, s₂` with $\\alpha = \\frac{1}{2RC}$ and $\\omega_0 = \\frac{1}{\\sqrt{LC}}$.",
      givens: "Parallel combination of `R`, `L` (downward current `i` / `I₀`), and `C` (voltage `V₀`, `+` top, `-` bottom) above grounded bottom node.",
      formulas: [
        { label: "Parallel RLC Roots", latex: "s_{1,2} = -\\frac{1}{2RC} \\pm \\sqrt{\\left(\\frac{1}{2RC}\\right)^2 - \\frac{1}{LC}} = -\\alpha \\pm \\sqrt{\\alpha^2 - \\omega_0^2}" },
        { label: "Parallel Parameters", latex: "\\alpha = \\frac{1}{2RC}, \\qquad \\omega_0 = \\frac{1}{\\sqrt{LC}}" }
      ],
      steps: [
        {
          heading: "Top-Right Diagram & `@ t < 0` — Initial Values `(V₀, I₀)`",
          body: "In the parallel circuit, `R`, `L`, and `C` all connect between the same top node and ground. At $t < 0$ (DC steady state), set `C → O.C.` and `L → S.C.` to find both continuous state variables: $V(0) = V_0$ and $I(0) = I_0$.",
          math: "C \\to \\text{O.C.},\\; L \\to \\text{S.C.} \\implies v_C(0^-) = V_0,\\; i_L(0^-) = I_0"
        },
        {
          heading: "Bubble `@ t = 0⁺` — Find `I_c(0⁺)` and `V_L(0⁺)`",
          body: "Just like Page 9, we need $I_c(0^+)$ and $V_L(0^+)$ at $t = 0^+$ to obtain the initial derivatives $\\frac{dv(0^+)}{dt} = \\frac{I_c(0^+)}{C}$ and $\\frac{di_L(0^+)}{dt} = \\frac{V_L(0^+)}{L}$. In this pure parallel tank, all elements share voltage $V_0$, so $V_L(0^+) = V_0$ and KCL gives $I_c(0^+) = -\\frac{V_0}{R} - I_0$.",
          math: "\\frac{dv(0^+)}{dt} = \\frac{I_c(0^+)}{C}, \\qquad \\frac{di_L(0^+)}{dt} = \\frac{V_L(0^+)}{L}"
        },
        {
          heading: "Bubble `@ t >= 0` — Why `α` Changes to `1/(2RC)` (Missing KCL Step)",
          body: "The photo jumps directly to $s_1, s_2$. Where did $\\frac{1}{2RC}$ come from? Apply **KCL** at the top node instead of KVL: $\\frac{v}{R} + \\frac{1}{L}\\int v\\,dt + C\\frac{dv}{dt} = 0$. Differentiate once and divide by `C` to get $\\frac{d^2 v}{dt^2} + \\frac{1}{RC}\\frac{dv}{dt} + \\frac{v}{LC} = 0 \\Rightarrow s^2 + \\frac{1}{RC}s + \\frac{1}{LC} = 0$. Solving the quadratic gives the exact same formula as Series RLC, EXCEPT $\\alpha = \\frac{1}{2RC}$ instead of $\\frac{R}{2L}$!",
          math: "s^2 + \\frac{1}{RC}s + \\frac{1}{LC} = 0 \\implies \\alpha = \\frac{1}{2RC}, \\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}"
        }
      ],
      arabicNotes: [
        { arabic: "t = 0⁺ لإيجاد I_c(0⁺) و V_L(0⁺)", english: "Snapshot at $t = 0^+$ to determine $i_C(0^+)$ and $v_L(0^+)$ for initial derivatives." }
      ],
      watchOuts: [
        "Look closely at the far right of the `s₂` line: the handwritten minus sign before `\\sqrt{α² − ω₀²}` is smudged/heavy, confirming $s_2 = -\\alpha - \\sqrt{\\alpha^2 - \\omega_0^2}$.",
        "Mixing up **Series** ($\\alpha = \\frac{R}{2L}$) and **Parallel** ($\\alpha = \\frac{1}{2RC}$) is the #1 error on 2nd-order exam problems!"
      ],
      selfCheck: {
        question: "In a Parallel RLC circuit, does increasing $R$ increase or decrease damping $\\alpha$?",
        answer: "Increasing $R$ **decreases** $\\alpha = \\frac{1}{2RC}$ (unlike Series RLC where larger $R$ increases damping)! Making $R \\to \\infty$ (removing $R$) leaves $\\alpha = 0$ (undamped tank)."
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [39, 40],
        refOnly: false,
        slides: [
          { page: 39, label: "Ch.4 p.39", title: "Source-Free Parallel RLC KCL & Characteristic Eq", image: "assets/pages/lec-ch4/page-39.jpg" },
          { page: 40, label: "Ch.4 p.40", title: "Response Transform Y(s) → PFE → Time Domain", image: "assets/pages/lec-ch4/page-40.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 14,
      image: "assets/pages/sec5/page-14.jpg",
      title: "Parallel RLC Three Damping Cases in General Variable $X(t)$",
      tag: "Theory 2nd-Order",
      summary:
        "Lists the exact same three damping templates (`Over damped`, `Critically damped`, `under damped`) using a generic unknown `X(t)` so the formula works for either voltage `v(t)` or current `i(t)`.",
      givens: "Parallel RLC parameters $\\alpha = \\frac{1}{2RC}$ and $\\omega_0 = \\frac{1}{\\sqrt{LC}}$.",
      formulas: [
        { label: "Unified Natural Template $X(t)$", latex: "X(t) = \\begin{cases} A_1 e^{s_1 t} + A_2 e^{s_2 t}, & \\alpha > \\omega_0 \\;(\\text{Overdamped}) \\\\ (A_1 + A_2 t)e^{-\\alpha t}, & \\alpha = \\omega_0 \\;(\\text{Critical}) \\\\ [A_1\\cos(\\omega_d t) + A_2\\sin(\\omega_d t)]e^{-\\alpha t}, & \\alpha < \\omega_0 \\;(\\text{Underdamped}) \\end{cases}" }
      ],
      steps: [
        {
          heading: "Case `(1)` — Overdamped (`α > ω₀`)",
          body: "Both roots `s₁, s₂` are real and negative (`s → Real, -ve`). Because Parallel RLC shares the exact same quadratic structure $s^2 + 2\\alpha s + \\omega_0^2 = 0$, the response form is identical to Series RLC: a sum of two decaying exponentials.",
          math: "X(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}"
        },
        {
          heading: "Case `(2)` — Critically Damped (`α = ω₀`)",
          body: "Repeated real root $s = -\\alpha$. Multiply one term by `t` to keep two independent constants `A₁, A₂`.",
          math: "X(t) = (A_1 + A_2 t)e^{-\\alpha t}"
        },
        {
          heading: "Case `(3)` — Underdamped (`α < ω₀`)",
          body: "Complex conjugate roots $s_{1,2} = -\\alpha \\pm j\\omega_d$ with $\\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2}$, giving a decaying sinusoid. WHY write `X(t)` instead of `v(t)` or `i(t)`? Because *every* variable in the source-free circuit (whether `v_C`, `i_L`, or `i_R`) obeys the exact same characteristic roots and template — only its constants `A₁, A₂` change!",
          math: "X(t) = \\big[A_1\\cos(\\omega_d t) + A_2\\sin(\\omega_d t)\\big]e^{-\\alpha t}"
        }
      ],
      arabicNotes: [
        { arabic: "أيضاً عندنا 3 احتمالات", english: "Here too (for Parallel RLC) we have the same 3 damping possibilities based on $\\alpha$ vs. $\\omega_0$." }
      ],
      watchOuts: [
        "Make sure you solve $(A_1, A_2)$ using $X(0^+)$ and $X'(0^+)$ for that specific variable — and ONLY after adding $X_F$ if a source is present for $t > 0$!"
      ],
      selfCheck: {
        question: "For Parallel RLC, write the condition on $R$ (in terms of $L, C$) for Critical Damping.",
        answer: "$\\frac{1}{2RC} = \\frac{1}{\\sqrt{LC}} \\implies R = \\frac{1}{2}\\sqrt{\\frac{L}{C}}$."
      }
    },
    {
      pageNumber: 15,
      image: "assets/pages/sec5/page-15.jpg",
      title: "2nd-Order Circuits — [3] Step Response of RLC Circuits (3-Box Method)",
      tag: "Theory 2nd-Order",
      summary:
        "Presents the recipe for `[3] Step Response of R,L,C Circuits` (Series **or** Parallel) when a source remains active for $t > 0$: solve `t < 0`, draw the `t = 0⁺` snapshot replacing `L → C.S.` and `C → V.S.`, and evaluate `t > 0` steady state for the forced component.",
      givens: "RLC circuit (Series or Parallel) driven by independent DC source(s) for $t > 0$.",
      formulas: [
        { label: "Snapshot $t = 0^+$ Replacements", latex: "L \\;\\longrightarrow\\; \\text{Current Source } I_0, \\qquad C \\;\\longrightarrow\\; \\text{Voltage Source } V_0" },
        { label: "Derivative Formulas", latex: "\\frac{dv(0)}{dt} = \\frac{i_c(0^+)}{C}, \\qquad \\frac{di(0)}{dt} = \\frac{v_L(0^+)}{L}" }
      ],
      steps: [
        {
          heading: "Header & Box `t < 0` — Initial Energy `(I₀, V₀)`",
          body: "The note flags that because a source exists for $t > 0$, a **forced component** (`X_F`) appears. First, solve the DC steady state at $t < 0$ with `L → S.C.` and `C → O.C.` to obtain $I_L(0) = I_0$ and $V_c(0) = V_0$.",
          math: "L \\to \\text{S.C.} \\implies I_L(0) = I_0, \\qquad C \\to \\text{O.C.} \\implies V_c(0) = V_0"
        },
        {
          heading: "Box `t = 0⁺` — Replace `L → C.S. (I₀)` and `C → V.S. (V₀)`",
          body: "At the exact instant $t = 0^+$, the inductor's current cannot jump from $I_0$, so it behaves instantaneously like a **Current Source** of value $I_0$; the capacitor's voltage cannot jump from $V_0$, so it behaves like a **Voltage Source** of value $V_0$! WHY draw this purely resistive snapshot circuit? Because ordinary KVL/KCL/Ohm's law immediately gives `i_c(0⁺)` and `v_L(0⁺)`, which give the initial derivatives `dv(0)/dt` and `di(0)/dt`!",
          math: "i_c(0^+),\\; v_L(0^+) \\;\\Longrightarrow\\; \\frac{dv(0)}{dt} = \\frac{i_c(0^+)}{C},\\; \\frac{di(0)}{dt} = \\frac{v_L(0^+)}{L}"
        },
        {
          heading: "Bottom Block `t > 0` — Forced Component (`L → S.C., C → O.C.`)",
          body: "To get the steady-state forced component $X_F = X(\\infty)$ for a DC step source, wait until all transients die out ($t \\to \\infty$) and replace `L → S.C.`, `C → O.C.` in the $t > 0$ circuit (keeping the $t > 0$ source active!).",
          math: "t \\to \\infty: \\; L \\to \\text{S.C.},\\; C \\to \\text{O.C.} \\implies X_F = X(\\infty)"
        }
      ],
      arabicNotes: [
        { arabic: "هنا يكون يوجد مصدر في الدائرة عند t > 0 يوجد forced comp.", english: "Here there is a source in the circuit for $t > 0$, so a forced component $X_F$ exists." },
        { arabic: "عند t = 0⁺: L -> Current Source قيمته I₀ — C -> Volt. Source قيمته V₀", english: "At $t = 0^+$, replace $L$ with an independent current source $I_0$ and $C$ with an independent voltage source $V_0$." },
        { arabic: "لحساب i_c(0⁺), v_L(0⁺) -> dv(0)/dt, di(0)/dt", english: "Calculate $i_C(0^+), v_L(0^+)$ in order to obtain $dv(0^+)/dt$ and $di(0^+)/dt$." }
      ],
      watchOuts: [
        "Make sure the `t = 0⁺` current source arrow for `I₀` and voltage source polarity for `V₀` keep the EXACT same direction/polarity you defined at $t < 0$!"
      ],
      selfCheck: {
        question: "Why do we turn $L$ into a short circuit and $C$ into an open circuit at $t \\to \\infty$ to find $X_F$?",
        answer: "Because all active sources for a step response are DC, so once transients decay ($t \\to \\infty$), $di_L/dt = 0 \\implies v_L = 0$ (S.C.) and $dv_C/dt = 0 \\implies i_C = 0$ (O.C.)."
      }
    },
    {
      pageNumber: 16,
      image: "assets/pages/sec5/page-16.jpg",
      title: "Complete 2nd-Order Step Response Templates ($X = X_F + X_n$)",
      tag: "Theory 2nd-Order",
      summary:
        "Writes out the three full step-response equations `X(t) = X_F + X_n(t)` for Overdamped, Critically Damped, and Underdamped RLC circuits.",
      givens: "Forced steady-state value $X_F$ and characteristic roots from the deactivated $t > 0$ circuit.",
      formulas: [
        { label: "Overdamped Step Response", latex: "X(t) = X_F + A_1 e^{s_1 t} + A_2 e^{s_2 t}" },
        { label: "Critically Damped Step Response", latex: "X(t) = X_F + (A_1 + A_2 t)e^{-\\alpha t}" },
        { label: "Underdamped Step Response", latex: "X(t) = X_F + \\big(A_1\\cos(\\omega_d t) + A_2\\sin(\\omega_d t)\\big)e^{-\\alpha t}" }
      ],
      steps: [
        {
          heading: "Top Formula & Three Damping Templates",
          body: "Simply add the constant steady-state value $X_F$ (from the bottom of Page 15) in front of the exact natural response $X_n(t)$ corresponding to your damping case (`Over damped`, `Critical damped`, or `under damped`). WHY do you solve for `A₁, A₂` **after** adding `X_F`? Because the physical initial conditions $X(0^+)$ and $X'(0^+)$ apply to the **total** response $X(t)$, not just $X_n(t)$! Note that for a DC source, $\\frac{dX_F}{dt} = 0$, so $X_F$ shifts the $X(0^+)$ equation ($X(0^+) = X_F + X_n(0^+)$) and drops out when you differentiate.",
          math: "X(0^+) = X_F + X_n(0^+), \\qquad X'(0^+) = X_n'(0^+)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Tiny ink correction over `(\\omega_d t)` inside `\\sin(\\omega_d t)` on the bottom line — it is definitely `\\sin(\\omega_d t)`. Never forget `X_F` when plugging in $t = 0$ to solve for `A₁, A₂`!"
      ],
      selfCheck: {
        question: "In an underdamped step response with $X(0^+)=0$, $X_F = 24$, what is $A_1$?",
        answer: "$0 = 24 + A_1 \\implies A_1 = -24$!"
      }
    },
    {
      pageNumber: 17,
      image: "assets/pages/sec5/page-17.jpg",
      title: "Sheet 3 Q2 — Source-Free RL Switching Circuit ($i_o(t)$ & $v_o(t)$)",
      tag: "Sheet 3 Q2",
      sheetRef: { unitId: "sheet3", page: 1, label: "Open Sheet 3 p.1 (Q2)" },
      summary:
        "Complete solution of Sheet 3 Q2 directly from the photo: at $t < 0$ the shorted inductor draws `i_o(0⁻) = 0.6 A` via current division between `50 Ω` and `75 Ω`; at $t > 0$ the left half disconnects so `20 mH` decays through `3 Ω + (60 || 15) = 15 Ω` ($\\tau = 1/750\\text{ s}$), giving `i_o(t)` and `v_o(t)`.",
      givens: "$t < 0$: `50 V` source (`+` top), `20 Ω` (`i_g` right), `75 Ω` shunt, `50 Ω` series leading to shorted `20 mH` vertical branch (`i_o` down). $t > 0$: `20 mH` (`i_o` down), `3 Ω`, and `60 Ω || 15 Ω` (`v_o` `+` top / `-` bottom).",
      formulas: [
        { label: "Source Current & Initial $i_o(0^-)$", latex: "i_g = \\frac{50}{20 + (50 \\parallel 75)} = \\frac{50}{50} = 1\\text{ A}, \\qquad i_o(0^+) = i_o(0^-) = 1 \\times \\frac{75}{75 + 50} = 0.6\\text{ A}" },
        { label: "Final Outputs ($t \\ge 0$)", latex: "\\tau = \\frac{0.02}{3 + (60 \\parallel 15)} = \\frac{1}{750}\\text{ s}, \\quad i_o(t) = 0.6\\,e^{-750t}\\text{ A}, \\quad v_o(t) = -7.2\\,e^{-750t}\\text{ V}" }
      ],
      steps: [
        {
          heading: "Top Circuit (`t < 0`) — Find `i_g` and `i_o(0⁻)`",
          body: "In DC steady state, the `20 mH` inductor acts as a **Short Circuit (S.C.)** straight to ground right after the `50 Ω` resistor — which shorts out the `3 Ω`, `60 Ω`, and `15 Ω` resistors on the right (zero current enters them!). So the circuit simplifies to `20 Ω` in series with `50 Ω || 75 Ω`. Computing $50 \\parallel 75 = \\frac{50\\times 75}{125} = 30\\,\\Omega$ gives $R_{\\text{total}} = 20 + 30 = 50\\,\\Omega$, so $i_g = 1\\text{ A}$. Then **current divider** puts the *opposite* resistor `75 Ω` on top to find the current entering the `50 Ω` (and straight down through `i_o`): $i_o(0^-) = 1 \\times \\frac{75}{75+50} = 0.6\\text{ A}$. By inductor continuity, $i_o(0^+) = 0.6\\text{ A}$.",
          math: "i_g = \\frac{50}{20 + (50 \\parallel 75)} = 1\\text{ A}, \\qquad i_o(0^+) = i_o(0^-) = 1 \\times \\frac{75}{125} = 0.6\\text{ A}"
        },
        {
          heading: "Bottom Circuit (`t > 0`) — Equivalent Resistance & `τ`",
          body: "At $t = 0$, the switch opens and completely isolates the left side (`50 V, 20 Ω, 75 Ω, 50 Ω`), making this a **source-free RL** circuit. The `20 mH` inductor (`0.02 H`) now discharges strictly through `3 Ω` in series with `60 Ω || 15 Ω`. The boxed note on the right computes $15 \\parallel 60 = \\frac{15\\times 60}{75} = 12\\,\\Omega$, so $R_{\\text{eq}} = 3 + 12 = 15\\,\\Omega$. Plugging into $\\tau = L/R_{\\text{eq}}$ gives $\\frac{0.02}{15} = \\frac{1}{750}\\text{ s}$, so $-t/\\tau = -750t$.",
          math: "\\tau = \\frac{0.02}{3 + 12} = \\frac{1}{750}\\text{ s} \\implies i_o(t) = 0.6\\,e^{-750t}\\text{ A}, \\quad t \\ge 0"
        },
        {
          heading: "Bottom Lines — Why `v_o` Has a Minus Sign",
          body: "Look at the current arrow `i_o` in the `t > 0` circuit: it points **down** through `20 mH`, flows right along the bottom wire, and climbs **up** through the `60 Ω || 15 Ω = 12 Ω` parallel pair — entering the **`-`** terminal of `v_o` (`+` top, `-` bottom)! Because it enters the negative terminal, passive sign convention gives a minus sign in Ohm's law: $v_o = -i_o R_{\\text{parallel}} = -0.6\\,e^{-750t} \\times 12 = -7.2\\,e^{-750t}\\text{ V}$.",
          math: "v_o(t) = -i_o R_{\\text{parallel}} = -(0.6\\,e^{-750t})(12) = -7.2\\,e^{-750t}\\text{ V}, \\quad t \\ge 0"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Unit note near `τ = 1/750`: the stroke after `s` looks like `s⁻¹`, but the correct unit of time constant `τ` is **seconds (`s`)** (while `1/τ = 750 s⁻¹`).",
        "Don't forget why `v_o` is negative: `i_o` flows up into the `-` terminal of `v_o` in the `t > 0` discharging loop!"
      ],
      selfCheck: {
        question: "Why doesn't the $75\\,\\Omega$ resistor affect $\\tau$ for $t \\ge 0$?",
        answer: "Because opening the switch at $t = 0$ completely disconnects the $50\\text{ V}$–$20\\,\\Omega$–$75\\,\\Omega$–$50\\,\\Omega$ left half from the $20\\text{ mH}$ inductor."
      }
    },
    {
      pageNumber: 18,
      image: "assets/pages/sec5/page-18.jpg",
      title: "Sheet 3 Q22 — Switched RC Step Response $v(t)$ ($t=1, 4\\text{ s}$)",
      tag: "Sheet 3 Q22",
      sheetRef: { unitId: "sheet3", page: 6, label: "Open Sheet 3 p.6 (Q22)" },
      summary:
        "Complete solution of Sheet 3 Q22: finds $V(0^-) = 15\\text{ V}$ via a voltage divider at $t < 0$, finds $V(\\infty) = 30\\text{ V}$ and $\\tau = 2\\text{ s}$ at $t > 0$, assembles $V(t) = 30 - 15e^{-0.5t}\\text{ V}$, and evaluates $V(1)$ and $V(4)$.",
      givens: "$t < 0$: `24 V` source with `3 kΩ` and `5 kΩ` divider across open `C` terminals. $t > 0$: `4 kΩ` resistor and `30 V` source across `C = 0.5 mF`.",
      formulas: [
        { label: "Initial, Final, and Time Constant", latex: "V(0^-) = 24 \\times \\frac{5\\text{k}}{5\\text{k}+3\\text{k}} = 15\\text{ V}, \\qquad V(\\infty) = 30\\text{ V}, \\qquad \\tau = (4\\times 10^3)(0.5\\times 10^{-3}) = 2\\text{ s}" },
        { label: "Step Response ($t > 0$)", latex: "V(t) = 30 - 15e^{-0.5t}\\text{ V}" }
      ],
      steps: [
        {
          heading: "Top Circuit (`t < 0`) — Voltage Divider for `V(0⁻)`",
          body: "Capacitor `C` is open-circuited in DC steady state, so zero current leaves into the open terminals. All current runs through `3 kΩ` and `5 kΩ` in series, meaning the capacitor sees the exact voltage across `5 kΩ` by voltage divider (`5k` on top!): $V(0^-) = 24 \\times \\frac{5\\text{k}}{8\\text{k}} = 15\\text{ V}$. By continuity, $V(0^+) = 15\\text{ V}$.",
          math: "V(0^+) = V(0^-) = 24 \\times \\frac{5\\text{k}}{5\\text{k} + 3\\text{k}} = 15\\text{ V}"
        },
        {
          heading: "Middle Circuit (`t > 0`) — Final Value `V(∞)` and `τ = RC`",
          body: "At $t > 0$, the switch isolates the left side and connects `C` through `4 kΩ` to `30 V`. At $t \\to \\infty$, `C` is again **O.C.**, so zero current flows through `4 kΩ` (zero voltage drop!), meaning the entire `30 V` appears across the terminals: $V(\\infty) = 30\\text{ V}$. For the time constant, multiply $R_{\\text{eq}} = 4\\text{ k}\\Omega$ by $C = 0.5\\text{ mF}$: the `10³` and `10⁻³` cancel cleanly to give $\\tau = 2\\text{ s}$.",
          math: "V(\\infty) = 30\\text{ V}, \\qquad \\tau = (4\\times 10^3)(0.5\\times 10^{-3}) = 2\\text{ s}"
        },
        {
          heading: "Bottom Block — Plug into Step Formula & Evaluate `V(1), V(4)`",
          body: "Plug `V(∞) = 30`, `V(0⁺) = 15`, and `τ = 2` into the 1st-order step template: $30 + (15 - 30)e^{-t/2} = 30 - 15e^{-0.5t}\\text{ V}$. Finally, plug in `t = 1 s` and `t = 4 s` directly.",
          math: "V(1) = 30 - 15e^{-0.5} \\approx 20.9\\text{ V}, \\qquad V(4) = 30 - 15e^{-2} \\approx 27.97\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note on the handwritten `4 kΩ` resistor at `t > 0`: the `4` is written slightly heavily over a corrected digit — it is definitely **`4 kΩ`**, verified by `τ = 4×10³ × 0.5×10⁻³ = 2 s`."
      ],
      selfCheck: {
        question: "After how many seconds does $v(t)$ effectively reach $30\\text{ V}$ ($5\\tau$)?",
        answer: "$5\\tau = 5 \\times 2 = 10\\text{ s}$."
      }
    },
    {
      pageNumber: 19,
      image: "assets/pages/sec5/page-19.jpg",
      title: "Sheet 3 Q20 (Part 1/3) — Two-Switch RL Circuit ($0 \\le t < 4\\text{ s}$)",
      tag: "Sheet 3 Q20",
      sheetRef: { unitId: "sheet3", page: 5, label: "Open Sheet 3 p.5 (Q20)" },
      summary:
        "Part 1 of Sheet 3 Q20: sets $i(0) = 0$ for $t < 0$, then analyzes interval $0 \\le t < 4\\text{ s}$ (`40 V` feeding `4 Ω + 6 Ω` in series with `5 H`) to find $i(t) = 4(1 - e^{-2t})\\text{ A}$.",
      givens: "Initially uncharged `5 H` inductor. At $t = 0$, first switch connects `40 V`, `4 Ω`, `6 Ω`, and `5 H` in series; second switch stays open until $t = 4\\text{ s}$.",
      formulas: [
        { label: "Interval $0 \\le t < 4\\text{ s}$", latex: "i(\\infty) = \\frac{40}{4 + 6} = 4\\text{ A}, \\qquad \\tau = \\frac{5}{10} = 0.5\\text{ s} \\implies i(t) = 4(1 - e^{-2t})\\text{ A}" }
      ],
      steps: [
        {
          heading: "Top Box (`t < 0`) — Zero Initial Current",
          body: "Before $t = 0$, the inductor is disconnected from any source, so $i(0^-) = 0$. By inductor current continuity, $i(0^+) = 0\\text{ A}$.",
          math: "i(0^-) = i(0^+) = 0\\text{ A}"
        },
        {
          heading: "Circuit (`0 ≤ t < 4`) — Virtual Final Value `i(∞)` and `τ`",
          body: "During $0 \\le t < 4\\text{ s}$, only `40 V`, `4 Ω`, `6 Ω`, and `5 H` form the loop. WHY do we pretend `t → ∞` (`5 H → S.C.`) and write `i(∞) = 4 A` even though another switch will close at `t = 4 s`? Because *while* the circuit is in this configuration, it doesn't know a switch will close later — its differential equation drives it exponentially toward `40 / (4+6) = 4 A` with time constant $\\tau = L/R = 5/10 = 0.5\\text{ s}$!",
          math: "i(\\infty) = \\frac{40}{4 + 6} = 4\\text{ A}, \\qquad \\tau = \\frac{5}{10} = 0.5\\text{ s}"
        },
        {
          heading: "Bottom Block — Assemble `i(t)` for `0 ≤ t < 4 s`",
          body: "Plug `i(∞) = 4`, `i(0) = 0`, and `1/τ = 1/0.5 = 2` into the 1st-order step template: $4 + (0 - 4)e^{-2t} = 4(1 - e^{-2t})\\text{ A}$.",
          math: "i(t) = 4(1 - e^{-2t})\\text{ A}, \\qquad 0 \\le t < 4\\text{ s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Tiny handwriting note: the box `0 ≤ t < 4` has a `t` that looks slightly like a `6` — it means time $t$ from $0$ to $4\\text{ s}$."
      ],
      selfCheck: {
        question: "Why is $\\tau_1 = 0.5\\text{ s}$ important when comparing against the switching time $t = 4\\text{ s}$?",
        answer: "Because $t = 4\\text{ s} = 8\\tau_1 > 5\\tau_1$, the inductor current almost completely reaches $4\\text{ A}$ ($3.998\\text{ A}$) just before $S_2$ closes!"
      }
    },
    {
      pageNumber: 20,
      image: "assets/pages/sec5/page-20.jpg",
      title: "Sheet 3 Q20 (Part 2/3) — Transition at $t = 4\\text{ s}$ & Nodal $i(\\infty)$",
      tag: "Sheet 3 Q20",
      sheetRef: { unitId: "sheet3", page: 5, label: "Open Sheet 3 p.5 (Q20)" },
      summary:
        "Part 2 of Q20 (`t >= 4 s`): carries $i(4) = 3.998\\text{ A}$ from the previous interval, sets up the time-shifted formula $e^{-(t-4)/\\tau}$, and uses Nodal analysis on the `t → ∞` circuit to find the new target $i(\\infty) = 2.727\\text{ A}$.",
      givens: "At $t = 4\\text{ s}$, a middle branch (`2 Ω` in series with `10 V` source, `+` top) connects between the top middle node and the bottom rail.",
      formulas: [
        { label: "Time-Shifted Formula & Continuity at $t = 4$", latex: "i(t) = i(\\infty) + [i(4) - i(\\infty)]e^{-\\frac{t-4}{\\tau}}, \\qquad i(4) = 4 - 4e^{-8} = 3.998\\text{ A}" },
        { label: "Nodal KCL at $t \\to \\infty$", latex: "\\frac{V - 40}{4} + \\frac{V - 10}{2} + \\frac{V}{6} = 0 \\implies V = 16.363\\text{ V} \\implies i(\\infty) = \\frac{V}{6} = 2.727\\text{ A}" }
      ],
      steps: [
        {
          heading: "Top Circuit (`t ≥ 4`) & Time-Shifted Step Template",
          body: "When the second switch closes at $t = 4\\text{ s}$, the `2 Ω` and `10 V` branch joins the middle node. WHY does the exponent change from `e^{-t/τ}` to **`e^{-(t-4)/τ}`**? Because this new interval starts at $t_0 = 4\\text{ s}$, NOT $t = 0$! Plugging $t = 4$ into $e^{-(t-4)/\\tau}$ gives $e^0 = 1$, guaranteeing $i(t)$ starts right at $i(4)$!",
          math: "i(t) = i(\\infty) + [i(4) - i(\\infty)]e^{-\\frac{t-4}{\\tau}}"
        },
        {
          heading: "Arabic Note (`من الفترة السابقة`) — Carry Over `i(4)`",
          body: "Because inductor current cannot jump instantaneously at $t = 4\\text{ s}$, plug $t = 4$ into the **previous** interval's formula ($4 - 4e^{-2t}$) to get the starting current $i(4^+) = i(4^-) = 4 - 4e^{-8} = 3.998\\text{ A}$.",
          math: "i(4) = 4 - 4e^{-2\\times 4} = 3.998\\text{ A}"
        },
        {
          heading: "Bottom Circuit (`apply Nodal`) — Find New `i(∞)`",
          body: "Replace `5 H` with a **Short Circuit (S.C.)** (since we want the new steady state $t \\to \\infty$) and label the top middle node `V`. All three arrows (`i₁` left, `i₂` down, `i` right) leave node `V`, so KCL gives $i_1 + i_2 + i = 0 \\Rightarrow \\frac{V - 40}{4} + \\frac{V - 10}{2} + \\frac{V}{6} = 0$. Multiply through by 12: $3(V-40) + 6(V-10) + 2V = 0 \\Rightarrow 11V = 180 \\Rightarrow V = 16.363\\text{ V}$. Thus $i(\\infty) = \\frac{V}{6} = 2.727\\text{ A}$.",
          math: "11V = 180 \\implies V = 16.363\\text{ V}, \\qquad i(\\infty) = \\frac{V}{6} = 2.727\\text{ A}"
        }
      ],
      arabicNotes: [
        { arabic: "من الفترة السابقة i(4) = 3.998 A", english: "$i(4)$ comes directly from the previous time interval formula." }
      ],
      watchOuts: [
        "Rounding note: $4(1 - e^{-8}) = 3.99866\\text{ A}$ (the page truncates to `3.998 A`), and $180/11 = 16.3636\\text{ V}$ (truncated to `16.363 V`). Difference is under $0.02\\%$."
      ],
      selfCheck: {
        question: "At $t = 4\\text{ s}$, why does $i(t)$ decay from $3.998\\text{ A}$ DOWN to $2.727\\text{ A}$?",
        answer: "Closing $S_2$ connects a lower-voltage $10\\text{ V}$ branch via $2\\,\\Omega$, dragging the middle node voltage down from $24\\text{ V}$ to $16.363\\text{ V}$."
      }
    },
    {
      pageNumber: 21,
      image: "assets/pages/sec5/page-21.jpg",
      title: "Sheet 3 Q20 (Part 3/3) — $R_{\\text{eq}}$, Final Formula & Plot",
      tag: "Sheet 3 Q20",
      sheetRef: { unitId: "sheet3", page: 5, label: "Open Sheet 3 p.5 (Q20)" },
      summary:
        "Completes Sheet 3 Q20: shorts both voltage sources to find $R_{\\text{eq}} = \\frac{22}{3}\\,\\Omega$ and $\\tau = \\frac{15}{22}\\text{ s}$, writes $i(t)$ for $t \\ge 4\\text{ s}$, evaluates `i(2)` and `i(5)`, and sketches `i_L(t)`.",
      givens: "From p.20: $i(4) = 3.998\\text{ A}$, $i(\\infty) = 2.727\\text{ A}$, and $L = 5\\text{ H}$.",
      formulas: [
        { label: "New $R_{\\text{eq}}$ & Time Constant", latex: "R_{\\text{eq}} = 6 + (4 \\parallel 2) = \\frac{22}{3}\\,\\Omega, \\qquad \\tau = \\frac{5}{22/3} = \\frac{15}{22}\\text{ s}" },
        { label: "Shifted Current ($t \\ge 4\\text{ s}$)", latex: "i(t) = 2.727 + (3.998 - 2.727)e^{-\\frac{22}{15}(t-4)}\\text{ A}" }
      ],
      steps: [
        {
          heading: "Top Circuit — Finding `R_eq` Seen by the `5 H` Inductor",
          body: "Remove `5 H` and kill both independent voltage sources (`40 V → S.C.` and `10 V → S.C.`)! Looking left into the open terminals, you immediately see `6 Ω` in **series** with the parallel pair `4 Ω || 2 Ω` (`4/3 Ω`), giving $R_{\\text{eq}} = 6 + \\frac{4}{3} = \\frac{22}{3}\\,\\Omega$. Thus $\\tau = \\frac{L}{R_{\\text{eq}}} = \\frac{5}{22/3} = \\frac{15}{22}\\text{ s}$ (so $1/\\tau = \\frac{22}{15}\\text{ s}^{-1}$).",
          math: "R_{\\text{eq}} = 6 + \\frac{4\\times 2}{4 + 2} = \\frac{22}{3}\\,\\Omega \\implies \\tau = \\frac{15}{22}\\text{ s}"
        },
        {
          heading: "Middle Equation & Evaluations `i(2)` and `i(5)`",
          body: "Substitute $i(\\infty)=2.727$, $i(4)=3.998$, and $1/\\tau = 22/15$ into the shifted template. Notice **which formula** we pick for each time: for **`i(2)`**, since $0 \\le 2 < 4$, use the *first* interval formula (`4 - 4e^{-2×2} = 3.927 A`). For **`i(5)`**, since $5 \\ge 4$, use the *second* shifted formula (`t - 4 = 1`, giving `3.021 A`)!",
          math: "i(2) = 4 - 4e^{-4} = 3.927\\text{ A}, \\qquad i(5) = 2.727 + 1.271\\,e^{-\\frac{22}{15}(1)} = 3.021\\text{ A}"
        },
        {
          heading: "Bottom-Right Plot — `i_L` vs. `t (s)`",
          body: "Starts at `0`, climbs exponentially toward the dashed line `4` until the vertical mark at `t = 4`, hits a **continuous corner** (no vertical jump!) right at `3.998 A`, and then decays exponentially down toward the lower dashed asymptote `2.727 A`.",
          math: "i(0)=0 \\to i(2)=3.927 \\to i(4)=3.998 \\to i(5)=3.021 \\to i(\\infty)=2.727\\text{ A}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Always pick the piecewise branch matching the requested `t`: use interval 1 for `i(2)`, and interval 2 (with `t − 4 = 1`, NOT `t = 5`!) for `i(5)`."
      ],
      selfCheck: {
        question: "Confirm continuity at $t = 4\\text{ s}$ from both piecewise expressions.",
        answer: "Interval 1 gives $4(1 - e^{-8}) = 3.998\\text{ A}$; Interval 2 gives $2.727 + (3.998 - 2.727)e^0 = 3.998\\text{ A}$. Exact match!"
      }
    },
    {
      pageNumber: 22,
      image: "assets/pages/sec5/page-22.jpg",
      title: "Sheet 3 Q9 (Part 1/2) — Synchronized 2-Switch Parallel RLC Setup",
      tag: "Sheet 3 Q9",
      sheetRef: { unitId: "sheet3", page: 3, label: "Open Sheet 3 p.3 (Q9)" },
      summary:
        "Part 1 of Sheet 3 Q9: solves the disconnected left/right halves at $t < 0$ for `i_L(0) = 5 A` and `V_c(0) = 100 V`, forms the source-free parallel tank for $t \\ge 0$, computes $\\alpha = 400, \\omega_0 = 500 \\implies$ underdamped ($\\omega_d = 300$), and finds `B₁ = 100`.",
      givens: "Left (`t<0`): `5 A` source, `250 Ω`, `160 mH` (`i_L` down). Middle: `50 Ω`. Right (`t<0`): `25 µF` (`v_c`, `+` top), `75 Ω`, `100 V` source.",
      formulas: [
        { label: "Initial State ($t < 0$)", latex: "i_L(0) = 5\\text{ A}, \\qquad V_c(0) = 100\\text{ V}" },
        { label: "Parallel RLC Parameters ($t \\ge 0$)", latex: "\\alpha = \\frac{1}{2RC} = 400, \\qquad \\omega_0 = \\frac{1}{\\sqrt{LC}} = 500, \\qquad \\omega_d = \\sqrt{500^2 - 400^2} = 300\\text{ rad/s}" }
      ],
      steps: [
        {
          heading: "Top Circuit (`t < 0`) — Two Disconnected Halves Give `i_L(0)` and `V_c(0)`",
          body: "Before switching, the left and right sides are separate! On the **left**, `160 mH` acts as a **Short Circuit (S.C.)** in DC steady state, which shorts out `250 Ω` completely — so ALL `5 A` from the current source flows downward through `L`: $i_L(0) = 5\\text{ A}$. On the **right**, `25 µF` acts as an **Open Circuit (O.C.)**, so zero current flows through `75 Ω` (zero voltage drop!) — meaning the full `100 V` source appears across `C`: $V_c(0) = 100\\text{ V}$.",
          math: "i_L(0^+) = i_L(0^-) = 5\\text{ A}, \\qquad V_c(0^+) = V_c(0^-) = 100\\text{ V}"
        },
        {
          heading: "Middle Circuit (`t ≥ 0`) — Source-Free Parallel RLC Tank",
          body: "When the switches move at $t = 0$, both sources disconnect and `L = 160 mH`, `R = 50 Ω`, and `C = 25 µF` sit directly in **parallel** sharing voltage `v_o` (`+` top, `-` bottom). Because it is **Parallel** (not Series!), use $\\alpha = \\frac{1}{2RC} = \\frac{1}{2(50)(25\\times 10^{-6})} = 400$ and $\\omega_0 = \\frac{1}{\\sqrt{0.16\\times 25\\times 10^{-6}}} = 500$.",
          math: "\\alpha = \\frac{1}{2(50)(25\\times 10^{-6})} = 400, \\qquad \\omega_0 = \\frac{1}{\\sqrt{0.16\\times 25\\times 10^{-6}}} = 500\\text{ rad/s}"
        },
        {
          heading: "Bottom Block — Underdamped Form & `B₁ = 100`",
          body: "Since $\\omega_0 = 500 > \\alpha = 400$, the circuit is **underdamped** with $\\omega_d = \\sqrt{500^2 - 400^2} = 300\\text{ rad/s}$ (a classic 3–4–5 triangle!). Plug `t = 0` into $v_o = e^{-400t}(B_1\\cos 300t + B_2\\sin 300t)$: since $e^0 = 1, \\cos 0 = 1, \\sin 0 = 0$, we immediately get $B_1 = v_o(0) = 100$.",
          math: "v_o(t) = e^{-400t}\\big(B_1\\cos(300t) + B_2\\sin(300t)\\big) \\implies v_o(0) = B_1 = 100"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Unit note: the photo writes `α = 400 rad/s`; standard unit for damping factor `α` is **`Np/s`** (or `s⁻¹`), while `ω₀` and `ω_d` are in `rad/s`.",
        "Classic 3–4–5 Pythagorean triple (`ω_d = 300, α = 400, ω₀ = 500`) — a great sanity check on your arithmetic!"
      ],
      selfCheck: {
        question: "Why does $B_1 = 100$ immediately without differentiation?",
        answer: "Evaluating $v_o(t) = e^{-400t}(B_1\\cos 300t + B_2\\sin 300t)$ at $t = 0$ gives $v_o(0^+) = B_1 = 100\\text{ V}$."
      }
    },
    {
      pageNumber: 23,
      image: "assets/pages/sec5/page-23.jpg",
      title: "Sheet 3 Q9 (Part 2/2) — $t=0^+$ KCL Derivative & Final $v_o(t)$",
      tag: "Sheet 3 Q9",
      sheetRef: { unitId: "sheet3", page: 3, label: "Open Sheet 3 p.3 (Q9)" },
      summary:
        "Completes Sheet 3 Q9: differentiates $v_o(t)$ by the product rule at $t = 0$, draws the $t = 0^+$ parallel snapshot (`5 A` down, `50 Ω`, `100 V`) to compute $i_c(0^+) = -7\\text{ A}$ and $dv_o(0^+)/dt = -280{,}000\\text{ V/s}$, solves $B_2 = -800$, and writes the final $v_o(t)$.",
      givens: "From p.22: $v_o(t) = e^{-400t}(B_1\\cos 300t + B_2\\sin 300t)$, $B_1 = 100$, $R = 50\\,\\Omega$, $C = 25\\,\\mu\\text{F}$, $i_L(0^+) = 5\\text{ A}$.",
      formulas: [
        { label: "Derivative at $t = 0$ & KCL Snapshot", latex: "\\frac{dv_o(0)}{dt} = -400 B_1 + 300 B_2, \\qquad i_c(0^+) = -5 - \\frac{100}{50} = -7\\text{ A} \\implies \\frac{dv_o(0^+)}{dt} = \\frac{-7}{25\\times 10^{-6}} = -280{,}000\\text{ V/s}" },
        { label: "Final Answer ($t \\ge 0$)", latex: "B_2 = -800 \\implies v_o(t) = e^{-400t}\\big(100\\cos(300t) - 800\\sin(300t)\\big)\\text{ V}" }
      ],
      steps: [
        {
          heading: "Top Half — Differentiate `v_o(t)` Using the Product Rule",
          body: "Applying $(u\\cdot w)' = u'w + uw'$ to $e^{-400t}(B_1\\cos 300t + B_2\\sin 300t)$: the first term differentiates $e^{-400t}$ to bring down `-400`, and the second term differentiates the trig bracket to bring out `ω_d = 300`. Setting `t = 0` wipes out both `sin(0)` terms and turns `e^0 = cos(0) = 1`, giving $\\frac{dv_o(0)}{dt} = -400 B_1 + \\omega_d B_2 = -40{,}000 + 300 B_2$.",
          math: "\\frac{dv_o(0)}{dt} = -400(100) + 300 B_2 = -40{,}000 + 300 B_2"
        },
        {
          heading: "Bottom Circuit (`@ t = 0⁺`) — Find `i_c(0⁺) = −7 A` via KCL",
          body: "Replace `L` by a **`5 A` current source pointing DOWN** (keeping the $t<0$ direction of `i_L`!), keep `50 Ω` in the middle (`i_R` down), and replace `C` by a **`100 V` voltage source (`+` top)** with `i_c(0⁺)` pointing down into `+`. Since all three branches share `100 V`, $i_R = \\frac{100}{50} = 2\\text{ A}$ downward. KCL at the top node gives $5 + 2 + i_c(0^+) = 0 \\implies i_c(0^+) = -5 - 2 = -7\\text{ A}$! (Note the photo crossed out an earlier sign slip `-3 A` and fixed it cleanly to `-7 A`!)",
          math: "i_c(0^+) = -5 - \\frac{100}{50} = -7\\text{ A}"
        },
        {
          heading: "Middle & Bottom Lines — Solve `B₂ = −800` and Final `v_o(t)`",
          body: "Plug `i_c(0⁺) = -7 A` into $\\frac{dv_o(0^+)}{dt} = \\frac{i_c(0^+)}{C} = \\frac{-7}{25\\times 10^{-6}} = -280{,}000\\text{ V/s}$. Equate that to $-40{,}000 + 300 B_2$: $300 B_2 = -240{,}000 \\implies B_2 = -800$. Substitute $B_1 = 100$ and $B_2 = -800$ into $v_o(t)$.",
          math: "-280{,}000 = -40{,}000 + 300 B_2 \\implies B_2 = -800 \\implies v_o(t) = e^{-400t}\\big(100\\cos 300t - 800\\sin 300t\\big)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice the sign of `i_L(0⁺)` in the `t = 0⁺` diagram: because it points **down** out of the top node (same way as `i_R` and `i_c`), all three currents add in KCL (`5 + 2 + i_c = 0`), giving `i_c = -7 A`, NOT `-3 A` (the crossed-out slip in the photo)."
      ],
      selfCheck: {
        question: "In Q10 (where $R$ is lowered to $32\\,\\Omega$) and Q11 ($R = 40\\,\\Omega$), what do the damping cases become?",
        answer: "At $R = 40\\,\\Omega$: $\\alpha = \\frac{1}{2(40)(25\\mu)} = 500 = \\omega_0$ (**Critically damped**!). At $R = 32\\,\\Omega$: $\\alpha = 625 > 500$ (**Overdamped**!)."
      }
    },
    {
      pageNumber: 24,
      image: "assets/pages/sec5/page-24.jpg",
      title: "Sheet 3 Q24 (Part 1/3) — Series RLC ($R=5\\,\\Omega$) Setup & $t=0^+$",
      tag: "Sheet 3 Q24",
      sheetRef: { unitId: "sheet3", page: 6, label: "Open Sheet 3 p.6 (Q24)" },
      summary:
        "Part 1 of Sheet 3 Q24 for the `R = 5 Ω` case: finds $I_0 = 4\\text{ A}, V_0 = 4\\text{ V}$ at $t < 0$, draws the series `t = 0⁺` snapshot to get $I_c = 4\\text{ A}$ and $V_L = 0$, and computes the initial derivatives `dv/dt = 16` and `dI/dt = 0`.",
      givens: "`24 V` source, `R = 5 Ω`, `1 Ω` parallel to `C` (disconnected at `t = 0`), `L = 1 H`, `C = 1/4 F`.",
      formulas: [
        { label: "Initial State ($t < 0$)", latex: "I_0 = \\frac{24}{5 + 1} = 4\\text{ A}, \\qquad V_0 = 24 - 4(5) = 4\\text{ V}" },
        { label: "Snapshot $t = 0^+$ & Derivatives", latex: "I_c = 4\\text{ A},\\; V_L = 0 \\implies \\frac{dv(0^+)}{dt} = \\frac{4}{1/4} = 16\\text{ V/s},\\; \\frac{dI(0^+)}{dt} = 0" }
      ],
      steps: [
        {
          heading: "Top Circuit (`t < 0`) — Find `I₀ = 4 A` and `V₀ = 4 V`",
          body: "With `C → O.C.` and `L → S.C.`, the `24 V` source simply feeds `5 Ω` and `1 Ω` in series (`5 + 1 = 6 Ω`), so $I_0 = \\frac{24}{6} = 4\\text{ A}$. The open capacitor terminals sit right across `1 Ω`, so $V_0 = 24 - 4\\times 5 = 4\\text{ V}$ (equivalently $4\\times 1 = 4\\text{ V}$).",
          math: "I_0 = \\frac{24}{6} = 4\\text{ A}, \\qquad V_0 = 24 - 4\\times 5 = 4\\text{ V}"
        },
        {
          heading: "Middle Circuit (`t = 0⁺`) — Series Loop KVL Gives `V_L = 0`",
          body: "At $t = 0$, the `1 Ω` branch opens/disconnects, leaving a single series loop: `24 V → 5 Ω → L → C`. Following Page 15's rule, replace `L` by a **`4 A` current source** (arrow right, `+` left / `-` right for `V_L`) and `C` by a **`4 V` voltage source** (`+` top / `-` bottom). Because all elements are in series, `I_c = I_0 = 4 A` immediately! Walking the clockwise KVL loop gives $-24 + 4\\times 5 + V_L + 4 = 0 \\implies -24 + 20 + V_L + 4 = 0 \\implies V_L = 0$.",
          math: "I_c = 4\\text{ A}, \\qquad -24 + 20 + V_L + 4 = 0 \\implies V_L = 0"
        },
        {
          heading: "Bottom Two Lines — Initial Derivatives",
          body: "Divide `I_c` by `C = 1/4 F` and `V_L` by `L = 1 H` to get the exact initial slopes needed for solving `(A₁, A₂)` on Page 25.",
          math: "\\frac{dv}{dt} = \\frac{4}{1/4} = 16\\text{ V/s}, \\qquad \\frac{dI}{dt} = \\frac{0}{1} = 0"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Keep that `dI/dt = 0` result in mind — it becomes a killer sanity check on Page 26 to catch the TA's square-root slip on Page 25!"
      ],
      selfCheck: {
        question: "Why is $i(t)$ in this Series RLC loop equal to $C\\frac{dv_C}{dt}$ for $t > 0$?",
        answer: "Because once the $1\\,\\Omega$ branch opens at $t=0$, $L$ and $C$ are strictly in series, so $i_L(t) = i_C(t) = C\\frac{dv}{dt}$!"
      }
    },
    {
      pageNumber: 25,
      image: "assets/pages/sec5/page-25.jpg",
      title: "Sheet 3 Q24 (Part 2/3) — Forced Value, Overdamped Roots & Equations (1),(2)",
      tag: "Sheet 3 Q24",
      sheetRef: { unitId: "sheet3", page: 6, label: "Open Sheet 3 p.6 (Q24)" },
      summary:
        "Part 2 of Q24 (`R = 5 Ω`): finds `V(∞) = 24 V` and `α = 2.5, ω₀ = 2` (Overdamped), writes equations `(1)` and `(2)` from `V(0) = 4` and `dv(0)/dt = 16`. Contains an important erratum in the square root (`ω₀` instead of `ω₀²`)!",
      givens: "Series RLC for $t > 0$: `24 V` source, `R = 5 Ω`, `L = 1 H`, `C = 1/4 F`. From p.24: $V(0) = 4\\text{ V}$, $dv(0)/dt = 16\\text{ V/s}$.",
      formulas: [
        { label: "Steady State & Series Parameters", latex: "I(\\infty) = 0,\\; V(\\infty) = 24\\text{ V}, \\qquad \\alpha = \\frac{R}{2L} = 2.5, \\qquad \\omega_0 = \\frac{1}{\\sqrt{LC}} = 2" },
        { label: "True Roots vs. Photo Roots", latex: "s_{\\text{true}} = -2.5 \\pm \\sqrt{2.5^2 - 2^2} = -4,\\; -1 \\quad\\Big|\\quad \\text{Photo uses } -2.5 \\pm \\sqrt{2.5^2 - 2} \\approx -4.56,\\; -0.438" }
      ],
      steps: [
        {
          heading: "Top Circuit (`for t > 0` to get `V_F`) — `I(∞) = 0, V(∞) = 24 V`",
          body: "Replace `L → S.C.` and `C → O.C.` with the `24 V` source connected. Because `C` is open, zero current flows through `5 Ω` ($I(\\infty) = 0$), so there is zero voltage drop across `5 Ω` and all `24 V` appears across the capacitor terminals: $V_F = V(\\infty) = 24\\text{ V}$.",
          math: "I(\\infty) = 0, \\qquad V(\\infty) = 24\\text{ V}"
        },
        {
          heading: "Middle Block — Compute `α`, `ω₀`, and Roots `s₁, s₂`",
          body: "Because this is a **Series** RLC loop, use $\\alpha = \\frac{R}{2L} = \\frac{5}{2} = 2.5$ and $\\omega_0 = \\frac{1}{\\sqrt{1\\times 0.25}} = 2$. Since $\\alpha > \\omega_0$, the response is **Over damped**. Note the arithmetic error in the photo: inside $\\sqrt{\\alpha^2 - \\omega_0^2}$, the TA accidentally subtracted `2` instead of `2² = 4`, writing `-4.56` and `-0.438` (instead of the true roots **`-4` and `-1`**!). We follow the photo's numbers below so Page 26 matches, and put the exact solution in `Watch-Outs`.",
          math: "\\text{Photo: } s_1 = -4.56,\\; s_2 = -0.438 \\qquad (\\text{Exact: } s_1 = -4,\\; s_2 = -1)"
        },
        {
          heading: "Bottom Block — Set Up Equations `(1)` and `(2)`",
          body: "Write `V(t) = 24 + A₁ e^{s₁t} + A₂ e^{s₂t}`. First, plug `t = 0` and `V(0) = 4`: $4 = 24 + A_1 + A_2 \\Rightarrow A_1 + A_2 = -20$ (Eq. `1`). Next, follow the Arabic note `فاضلها وحط مكان t = 0`: differentiate `V(t)` and set `t = 0` equal to `dv(0)/dt = 16` to get $-4.56 A_1 - 0.438 A_2 = 16$ (Eq. `2`).",
          math: "(1)\\; A_1 + A_2 = -20, \\qquad (2)\\; -4.56 A_1 - 0.438 A_2 = 16"
        }
      ],
      arabicNotes: [
        { arabic: "فاضلها وحط مكان t = 0", english: "Differentiate $v(t)$ with respect to $t$, then substitute $t = 0$." }
      ],
      watchOuts: [
        "**ERRATUM 1 (Major):** On p.25, the TA computed $\\sqrt{2.5^2 - 2} = 2.0616$, forgetting to square $\\omega_0 = 2$! That gave $s_{1,2} = -4.56, -0.438$ instead of the true roots $-2.5 \\pm \\sqrt{6.25 - 4} = -2.5 \\pm 1.5 = \\mathbf{-4,\\; -1}$.",
        "**ERRATUM 2 (Typo):** On the line `V(t) = 24 + A₁ e^{-4.36t} + A₂ e^{-0.438t}`, the photo briefly wrote `-4.36t` instead of `-4.56t` (it returns to `-4.56` in Eq. `2` and on p.26)."
      ],
      selfCheck: {
        question: "Why wasn't $i(t)$ solved separately from its own $(A_1, A_2)$ constants?",
        answer: "You *can* solve $i(t)$ directly, OR differentiate $v(t)$ via $i(t) = C\\frac{dv}{dt}$ (shown on Page 26) — since $L$ and $C$ are in series, differentiating $v(t)$ saves solving another system of equations!"
      }
    },
    {
      pageNumber: 26,
      image: "assets/pages/sec5/page-26.jpg",
      title: "Sheet 3 Q24 (Part 3/3) — Solving $(A_1, A_2)$ for $v(t)$ and $i(t)$",
      tag: "Sheet 3 Q24",
      sheetRef: { unitId: "sheet3", page: 6, label: "Open Sheet 3 p.6 (Q24)" },
      summary:
        "Completes Sheet 3 Q24 (`R = 5 Ω`) using Page 25's equations: solves `A₁ = −1.756, A₂ = −18.24` to write `V(t)`, then differentiates `i(t) = C dv/dt` to get `i(t) = 2 e^{-4.56t} + 1.995 e^{-0.438t} A` — with the exact corrected solution clearly noted in Watch-Outs!",
      givens: "From p.25: $A_1 + A_2 = -20$, $-4.56 A_1 - 0.438 A_2 = 16$, and $C = \\frac{1}{4}\\text{ F}$.",
      formulas: [
        { label: "Photo Results (Using p.25 Roots)", latex: "V(t) = 24 - 1.756\\,e^{-4.56t} - 18.24\\,e^{-0.438t}\\text{ V}, \\qquad i(t) = 2\\,e^{-4.56t} + 1.995\\,e^{-0.438t}\\text{ A}" },
        { label: "Exact Corrected Results ($s = -4, -1$)", latex: "V_{\\text{exact}}(t) = 24 + \\frac{4}{3}e^{-4t} - \\frac{64}{3}e^{-t}\\text{ V}, \\qquad i_{\\text{exact}}(t) = -\\frac{4}{3}e^{-4t} + \\frac{16}{3}e^{-t}\\text{ A}" }
      ],
      steps: [
        {
          heading: "Top Block — Solve Equations (1) & (2) for `A₁, A₂`",
          body: "Solving the $2 \\times 2$ linear system from Page 25 ($A_1 + A_2 = -20$ and $-4.56 A_1 - 0.438 A_2 = 16$) gives $A_1 = -1.756$ and $A_2 = -18.24$. Plugging them into $V(t)$ gives $V(t) = 24 + (-1.756)e^{-4.56t} - 18.24e^{-0.438t}\\text{ V}$.",
          math: "A_1 = -1.756, \\qquad A_2 = -18.24 \\implies V(t) = 24 - 1.756\\,e^{-4.56t} - 18.24\\,e^{-0.438t}"
        },
        {
          heading: "Bottom Block — Find `i(t) = C dv/dt`",
          body: "WHY can we just differentiate `V(t)` instead of solving a whole second system for `i(t)`? Because for $t > 0$, `L` and `C` are strictly in **series**, so $i(t) = i_C(t) = C\\frac{dv}{dt}$! Differentiating brings down `-4.56` (giving $(-1.756)(-4.56) \\approx 8$) and `-0.438` (giving $(-18.24)(-0.438) \\approx 7.98$), and multiplying by $C = \\frac{1}{4}$ yields $2\\,e^{-4.56t} + 1.995\\,e^{-0.438t}\\text{ A}$.",
          math: "i(t) = \\frac{1}{4}\\big(8\\,e^{-4.56t} + 7.98\\,e^{-0.438t}\\big) = 2\\,e^{-4.56t} + 1.995\\,e^{-0.438t}\\text{ A}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**How to write the EXACT exam answer (fixing p.25's `ω₀²` slip):** With true roots $s = -4, -1$, solving $A_1 + A_2 = -20$ and $-4A_1 - A_2 = 16$ gives $A_1 = \\frac{4}{3}, A_2 = -\\frac{64}{3}$, so $V(t) = 24 + \\frac{4}{3}e^{-4t} - \\frac{64}{3}e^{-t}\\text{ V}$ and $i(t) = -\\frac{4}{3}e^{-4t} + \\frac{16}{3}e^{-t}\\text{ A}$.",
        "Sanity check proves the exact answer: the photo's $i(t)$ gives $i'(0^+) \\approx -10\\text{ A/s} \\ne 0$ (violating $V_L(0^+) = 0$ on p.24!), whereas the exact $i(t)$ gives $i'(0^+) = \\frac{16}{3} - \\frac{16}{3} = 0$!"
      ],
      selfCheck: {
        question: "How can we immediately detect the p.25 root slip ($-4.56, -0.438$ vs. $-1, -4$) from $i(t)$ on p.26?",
        answer: "Differentiating $i(t) = 2e^{-4.56t} + 1.995e^{-0.438t}$ at $t=0$ gives $i'(0^+) \\approx -10\\text{ A/s} \\ne 0$, violating $v_L(0^+) = 0$ from p.24 — whereas $i(t) = \\frac{16}{3}e^{-t} - \\frac{4}{3}e^{-4t}$ gives $i'(0^+) = -\\frac{16}{3} + \\frac{16}{3} = 0$ exact!"
      }
    }
  ]
};
