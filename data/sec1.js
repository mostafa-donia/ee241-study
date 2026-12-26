window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sec1"] = {
  id: "sec1",
  title: "Section 1 — Capacitors, Inductors & Sheet 1",
  totalPages: 14,
  imagePrefix: "assets/pages/sec1/",
  pairedLectureSummary: {
    unitId: "lec-ch1",
    unitTitle: "Chapter 1 — Energy Storage Elements",
    totalLecturePages: 56,
    coveredPages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    nextSectionNote: "Slide 12 starts Steady-State Sinusoidal Circuit Analysis (covered in upcoming sections).",
    introSlides: [
      { page: 1, title: "Title — EE 241 Electric Circuits (2)", image: "assets/pages/lec-ch1/page-01.jpg" },
      { page: 2, title: "Course Info & Reference Textbooks (Alexander 6th ed., Izadian 2019)", image: "assets/pages/lec-ch1/page-02.jpg" },
      { page: 3, title: "Course Description (Part 1)", image: "assets/pages/lec-ch1/page-03.jpg" },
      { page: 4, title: "Course Description (Part 2)", image: "assets/pages/lec-ch1/page-04.jpg" },
      { page: 5, title: "Assessment Schedule (Midterm 20, Work 20, Final 110)", image: "assets/pages/lec-ch1/page-05.jpg" }
    ]
  },
  groupSyncs: [
    { whenPages: [3, 4, 5, 6, 7, 8, 9, 10], targetUnitId: "sheet1", targetPages: [1], label: "Sheet 1 Page 1 (Q1–Q6)" },
    { whenPages: [11, 12, 13, 14], targetUnitId: "sheet1", targetPages: [2], label: "Sheet 1 Page 2 (Q7–Q8)" }
  ],
  questionIndex: [
    { label: "Theory 1: Capacitors", pages: [1], sheetRef: "Lecture / Intro" },
    { label: "Theory 2: Inductors", pages: [2], sheetRef: "Lecture / Intro" },
    { label: "Q1 (a): Piecewise Capacitor Current", pages: [3], sheetRef: "Sheet 1 — Q1(a) (p.1)" },
    { label: "Q1 (b): Capacitor Power & Energy Plots", pages: [4], sheetRef: "Sheet 1 — Q1(b) (p.1)" },
    { label: "Q2: Exponential Voltage → Current", pages: [5], sheetRef: "Sheet 1 — Q2 (p.1)" },
    { label: "Q3: Rectangular Current Pulse → Voltage", pages: [6, 7], sheetRef: "Sheet 1 — Q3 (p.1)" },
    { label: "Q4 (a, b, c): Charge, Current & Power Sign", pages: [8], sheetRef: "Sheet 1 — Q4 (p.1)" },
    { label: "Q5: Sinusoidal Inductor Voltage", pages: [9], sheetRef: "Sheet 1 — Q5 (p.1)" },
    { label: "Q6 (a, b, c): Exponential Inductor Voltage → i, P, W", pages: [9, 10], sheetRef: "Sheet 1 — Q6 (p.1)" },
    { label: "Q7 (a, b): Identify Unknown Element from Plots", pages: [11], sheetRef: "Sheet 1 — Q7 (p.2)" },
    { label: "Q8 (a, b, c, d): Double-Exponential Current → v, Zero-Crossing, P", pages: [12, 13, 14], sheetRef: "Sheet 1 — Q8 (p.2)" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sec1/page-01.jpg",
      title: "[1] Capacitors — Structure, V–I Law, Power & Energy",
      tag: "Theory",
      sheetRef: { unitId: "sheet1", page: 1, label: "Applies to Sheet 1 Q1–Q4" },
      summary:
        "Introduces the capacitor as an energy-storage element storing energy in its electric field, its physical construction, voltage–current differentiation/integration laws, power/energy equations, and DC / continuity behavior.",
      givens:
        "Physical model: two parallel conducting plates of area $A$ separated by distance $d$ with an insulator (dielectric) in between. Conductors listed: $\\text{Al, Cu, Fe}$. Insulators listed: $\\text{air, plastic, glass}$.",
      formulas: [
        { label: "Charge–Voltage", latex: "q = C\\,v" },
        { label: "Parallel-Plate Capacitance", latex: "C = \\frac{\\varepsilon A}{d}" },
        { label: "Current from Voltage", latex: "i(t) = C\\,\\frac{dv_c(t)}{dt}" },
        { label: "Voltage from Current", latex: "v_c(t) = v_c(t_0) + \\frac{1}{C}\\int_{t_0}^{t} i_c(x)\\,dx" },
        { label: "Instantaneous Power", latex: "P = v\\cdot i \\quad (+:\\text{ absorb},\\; -:\\text{ deliver})" },
        { label: "Stored Energy", latex: "W = \\frac{1}{2}C\\,v^2" }
      ],
      steps: [
        {
          heading: "1. Physical Structure & Electric Field Storage",
          body: "A capacitor consists of two conducting plates (`موصل`) separated by a dielectric insulator (`عازل`). When voltage is applied, equal and opposite charges ($q^+$ and $q^-$) accumulate on the plates, storing energy in the electric field between them.",
          math: "q = C\\,v, \\qquad C = \\frac{\\varepsilon A}{d}"
        },
        {
          heading: "2. Passive Sign Convention & V–I Relationship",
          body: "With current $i$ entering the positive voltage terminal, current is proportional to the rate of change of voltage across the capacitor.",
          math: "i(t) = C\\,\\frac{dv_c(t)}{dt}"
        },
        {
          heading: "3. Integral Form & Initial Condition",
          body: "Integrating from $t_0$ to $t$ gives the voltage including its initial value $v_c(t_0)$. Setting $t_0 = 0$ gives the standard form used in problem solving.",
          math: "v_c(t) = v_c(0) + \\frac{1}{C}\\int_{0}^{t} i_c(x)\\,dx"
        },
        {
          heading: "4. Power, Energy & Two Key Circuit Notes",
          body: "Power $P = vi$ is positive when the capacitor absorbs (stores) energy and negative when it delivers energy back to the circuit. Key notes on the right margin: (1) Under DC steady-state voltage, $dv/dt = 0 \\Rightarrow i_c = 0$, so the capacitor acts like an Open Circuit (OC). (2) Voltage across a capacitor is a continuous function — it cannot jump instantaneously (for finite current).",
          math: "P = v\\cdot i, \\qquad W = \\frac{1}{2}C\\,v^2"
        }
      ],
      arabicNotes: [
        { arabic: "موصل", english: "Conductor (metal plate: Al, Cu, Fe)" },
        { arabic: "عازل", english: "Insulator / Dielectric (air, plastic, glass)" }
      ],
      watchOuts: [
        "Always check passive sign convention: $i$ enters the $+$ terminal of $v_c$.",
        "Voltage across a capacitor cannot jump instantaneously unless an infinite impulse current is present."
      ],
      selfCheck: {
        question: "Why does a capacitor act as an open circuit in DC steady state, and what quantity must stay continuous across $t=0$?",
        answer: "In DC steady state, voltage is constant so $dv_c/dt = 0 \\Rightarrow i_c = C\\,dv_c/dt = 0$ (open circuit). Capacitor voltage $v_c(t)$ must stay continuous."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        syncPages: [6, 7, 8, 9],
        refOnly: false,
        slides: [
          { page: 6, label: "Ch.1 p.6", title: "Introduction — Passive Energy Storage Elements", image: "assets/pages/lec-ch1/page-06.jpg" },
          { page: 7, label: "Ch.1 p.7", title: "Capacitor Structure, Permittivity & C = εA/d", image: "assets/pages/lec-ch1/page-07.jpg" },
          { page: 8, label: "Ch.1 p.8", title: "Dielectric Breakdown, Max Voltage & Memory Effect", image: "assets/pages/lec-ch1/page-08.jpg" },
          { page: 9, label: "Ch.1 p.9", title: "Integral Form, DC Open Circuit & Impulse Proof", image: "assets/pages/lec-ch1/page-09.jpg" }
        ],
        lectureExtras: [
          "Exact permittivity constant (Slide 7): $\\varepsilon = \\varepsilon_0\\varepsilon_r$ with vacuum permittivity $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$.",
          "**Dielectric Breakdown & Max Operating Voltage (Slide 8):** As $v$ rises, electric field intensity between the plates rises; above the dielectric's breakdown strength, insulation fails and the capacitor is damaged — every practical capacitor has a rated max voltage.",
          "**Memory Effect (Slides 8–9):** $q(t) = \\int_{-\\infty}^{t} i(\\tau)\\,d\\tau$ and $v(t) = \\frac{1}{C}\\int_{-\\infty}^{t} i(\\tau)\\,d\\tau$, so capacitor voltage depends on the entire past current history, summarized at $t_0$ by $v(t_0) = q(t_0)/C$.",
          "**Why No Abrupt Voltage Jump (Slide 9):** Differentiating a step voltage $u(t)$ produces a unit impulse $\\delta(t)$ with $\\delta(0) = \\infty$, which would demand infinite current (physically impossible)."
        ]
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sec1/page-02.jpg",
      title: "[2] Inductors — Magnetic Field, V–I Law, Power & Energy",
      tag: "Theory",
      sheetRef: { unitId: "sheet1", page: 2, label: "Applies to Sheet 1 Q5–Q8" },
      summary:
        "Introduces the inductor as a coil storing energy in its magnetic field, its V–I differentiation/integration laws, power/energy equations, and DC short-circuit / current-continuity properties.",
      givens:
        "Physical model: a coiled wire carrying current $i$, surrounded by magnetic flux lines. Stores energy in its magnetic field.",
      formulas: [
        { label: "Voltage from Current", latex: "v_L(t) = L\\,\\frac{di}{dt}" },
        { label: "Current from Voltage", latex: "i_L(t) = i_L(t_0) + \\frac{1}{L}\\int_{t_0}^{t} v_L(x)\\,dx" },
        { label: "Instantaneous Power", latex: "P = v\\cdot i \\quad (+:\\text{ stores},\\; -:\\text{ delivers})" },
        { label: "Stored Energy", latex: "W = \\frac{1}{2}L\\,i^2" }
      ],
      steps: [
        {
          heading: "1. Magnetic Field Storage",
          body: "Current flowing through the coil establishes a magnetic field around the turns. Unlike a resistor (which dissipates energy as heat), an ideal inductor stores energy in this magnetic field.",
          math: "W = \\frac{1}{2}L\\,i^2"
        },
        {
          heading: "2. V–I Differential & Integral Relations",
          body: "Inductor voltage is proportional to the time derivative of current. Conversely, current equals its initial value $i_L(t_0)$ plus the scaled integral of voltage.",
          math: "v_L(t) = L\\,\\frac{di}{dt}, \\qquad i_L(t) = i_L(t_0) + \\frac{1}{L}\\int_{t_0}^{t} v_L(x)\\,dx"
        },
        {
          heading: "3. Power & Two Key Circuit Notes",
          body: "Power $P = v\\cdot i$ is positive when storing energy and negative when delivering energy. Key notes on the right: (1) If the current is constant (DC), $di/dt = 0 \\Rightarrow v_L = 0$, so the inductor acts like a Short Circuit (SC). (2) Current through an inductor is a continuous function — it cannot jump instantaneously.",
          math: "\\text{DC current } (i = \\text{const}) \\implies v_L = 0 \\;(\\text{SC})"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Duality reminder: Capacitor resists sudden jumps in $v_c$ (DC = OC); Inductor resists sudden jumps in $i_L$ (DC = SC)."
      ],
      selfCheck: {
        question: "If a constant DC current of $5\\text{ A}$ flows through a $10\\text{ mH}$ inductor, what are $v_L$ and the stored energy $W_L$?",
        answer: "$v_L = L\\frac{di}{dt} = 0\\text{ V}$ (short circuit), while stored energy is $W_L = \\frac{1}{2}(10\\times 10^{-3})(5^2) = 0.125\\text{ J}$."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        syncPages: [10, 11],
        refOnly: false,
        slides: [
          { page: 10, label: "Ch.1 p.10", title: "Inductor Structure, Magnetic Flux & L = μN²A/l", image: "assets/pages/lec-ch1/page-10.jpg" },
          { page: 11, label: "Ch.1 p.11", title: "DC Short Circuit, Continuity & Ignition Application", image: "assets/pages/lec-ch1/page-11.jpg" }
        ],
        lectureExtras: [
          "**Physical Inductance Formula (Slide 10):** $L = \\frac{\\mu N^2 A}{l}$, where $\\mu$ is core permeability, $N$ is number of turns, $A$ is cross-sectional area, and $l$ is coil length.",
          "**Magnetic Flux Linkage (Slides 10–11):** Inductance is the ratio of stored magnetic flux $\\phi$ to current $i$: $\\phi = L\\,i$, giving Faraday's law $v = \\frac{d\\phi}{dt} = L\\,\\frac{di}{dt}$.",
          "**Practical High-Voltage Application (Slide 11):** Because interrupting current rapidly creates a huge $di/dt$, an inductor can generate very high voltage — e.g., used as an **igniting element**."
        ]
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sec1/page-03.jpg",
      title: "Sheet 1 — Problem 1(a): Piecewise Capacitor Current",
      tag: "Problem 1(a)",
      sheetRef: { unitId: "sheet1", page: 1, label: "View Sheet 1 — Q1" },
      summary:
        "Computes the capacitor current $i_c(t)$ from a piecewise-linear voltage waveform $v_c(t)$ across a $0.5\\,\\mu\\text{F}$ capacitor by taking the slope on each time interval.",
      givens:
        "$C = 0.5\\,\\mu\\text{F} = 0.5\\times 10^{-6}\\text{ F}$. From Figure (1): $v_c(t)$ ramps linearly from $0$ to $10\\text{ V}$ over $t\\in[0,2]\\text{ ms}$, drops linearly from $10\\text{ V}$ to $5\\text{ V}$ over $t\\in(2,3]\\text{ ms}$, and remains constant at $5\\text{ V}$ for $t > 3\\text{ ms}$.",
      formulas: [
        { label: "Slope Law", latex: "i_c(t) = C\\,\\frac{dv_c}{dt} = C\\cdot (\\text{slope of } v_c)" }
      ],
      steps: [
        {
          heading: "1. Interval $t \\in [0, 2]\\text{ ms}$",
          body: "Compute the constant slope $\\Delta v / \\Delta t$ from $(0, 0)$ to $(2\\text{ ms}, 10\\text{ V})$, then multiply by $C$.",
          math: "\\frac{dv_c}{dt} = \\frac{10 - 0}{2\\times 10^{-3}} = 5000\\text{ V/s} \\implies i_c(t) = (0.5\\times 10^{-6})(5000) = 2.5\\text{ mA}"
        },
        {
          heading: "2. Interval $t \\in (2, 3]\\text{ ms}$",
          body: "Voltage drops from $10\\text{ V}$ to $5\\text{ V}$ in $1\\text{ ms}$, giving a negative slope.",
          math: "\\frac{dv_c}{dt} = \\frac{5 - 10}{(3-2)\\times 10^{-3}} = \\frac{-5}{1\\times 10^{-3}} = -5000\\text{ V/s} \\implies i_c(t) = (0.5\\times 10^{-6})(-5000) = -2.5\\text{ mA}"
        },
        {
          heading: "3. Interval $t > 3\\text{ ms}$",
          body: "Voltage is flat at $5\\text{ V}$ (zero slope), so current drops to zero. The resulting $i_c(t)$ plot is a $+2.5\\text{ mA}$ pulse on $[0,2]\\text{ ms}$, a $-2.5\\text{ mA}$ pulse on $(2,3]\\text{ ms}$, and $0$ for $t>3\\text{ ms}$.",
          math: "\\frac{dv_c}{dt} = 0 \\implies i_c(t) = 0\\text{ mA}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Always convert milliseconds ($\\times 10^{-3}\\text{ s}$) before computing $\\text{V/s}$ so you don't slip by a factor of $1000$."
      ],
      selfCheck: {
        question: "Why does $i_c(t)$ jump discontinuously at $t = 2\\text{ ms}$ and $t = 3\\text{ ms}$ even though $v_c(t)$ is continuous?",
        answer: "Because $v_c(t)$ has sharp corners (piecewise-linear segments with different slopes). The derivative of a continuous piecewise-linear signal is a discontinuous step/pulse signal."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 6, label: "Ch.1 p.6", title: "Introduction — Passive Energy Storage Elements", image: "assets/pages/lec-ch1/page-06.jpg" },
          { page: 7, label: "Ch.1 p.7", title: "Capacitor Structure, Permittivity & C = εA/d", image: "assets/pages/lec-ch1/page-07.jpg" },
          { page: 8, label: "Ch.1 p.8", title: "Dielectric Breakdown, Max Voltage & Memory Effect", image: "assets/pages/lec-ch1/page-08.jpg" },
          { page: 9, label: "Ch.1 p.9", title: "Integral Form, DC Open Circuit & Impulse Proof", image: "assets/pages/lec-ch1/page-09.jpg" }
        ]
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sec1/page-04.jpg",
      title: "Sheet 1 — Problem 1(b): Capacitor Power & Energy Plots",
      tag: "Problem 1(b)",
      sheetRef: { unitId: "sheet1", page: 1, label: "View Sheet 1 — Q1" },
      summary:
        "Multiplies $v(t)$ and $i(t)$ to sketch instantaneous power $P(t)$ (identifying absorb vs. deliver intervals) and computes/sketches stored energy $W_c(t) = \\frac{1}{2}Cv^2(t)$.",
      givens:
        "$v(t)$ and $i(t)$ from Page 3 with $C = 0.5\\,\\mu\\text{F}$.",
      formulas: [
        { label: "Power", latex: "P(t) = v(t)\\cdot i(t)" },
        { label: "Energy", latex: "W_c(t) = \\frac{1}{2}C\\,v^2(t)" }
      ],
      steps: [
        {
          heading: "1. Power on $[0, 2]\\text{ ms}$ (Absorbing)",
          body: "Since $i(t) = +2.5\\text{ mA}$ is constant and $v(t)$ rises linearly from $0$ to $10\\text{ V}$, $P(t)$ rises linearly from $0$ to $10\\text{ V} \\times 2.5\\text{ mA} = +25\\text{ mW}$. Positive power means the capacitor absorbs power.",
          math: "P(2^-) = 10\\text{ V} \\times 2.5\\text{ mA} = +25\\text{ mW}"
        },
        {
          heading: "2. Power on $(2, 3]\\text{ ms}$ (Delivering) & $t > 3\\text{ ms}$",
          body: "At $t = 2^+\\text{ ms}$, $i(t)$ jumps to $-2.5\\text{ mA}$ while $v(2) = 10\\text{ V}$, so $P(2^+) = -25\\text{ mW}$. As $v(t)$ drops linearly to $5\\text{ V}$ at $t = 3^-\\text{ ms}$, $P(3^-) = 5\\text{ V} \\times (-2.5\\text{ mA}) = -12.5\\text{ mW}$. Negative power means the capacitor delivers power. For $t > 3\\text{ ms}$, $i = 0 \\Rightarrow P(t) = 0$.",
          math: "P(2^+) = -25\\text{ mW}, \\quad P(3^-) = -12.5\\text{ mW}, \\quad P(t>3\\text{ ms}) = 0"
        },
        {
          heading: "3. Energy $W_c(t) = \\frac{1}{2}C v^2(t)$",
          body: "Since $v(t)$ is linear on $[0,2]$ and $(2,3]$, $W_c(t)$ is parabolic on both intervals, peaking at $t=2\\text{ ms}$ and settling at a constant stored energy for $t \\ge 3\\text{ ms}$.",
          math: "W(2\\text{ ms}) = \\frac{1}{2}(0.5\\times 10^{-6})(10^2) = 25\\,\\mu\\text{J}, \\qquad W(3\\text{ ms}) = \\frac{1}{2}(0.5\\times 10^{-6})(5^2) = 6.25\\,\\mu\\text{J}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Handwritten typo on this page: the $P(t)$ vertical axis is labeled `P(t) W` instead of `P(t) mW`! Because $v$ is in $\\text{V}$ and $i$ is in $\\text{mA}$, the peaks are $+25\\text{ mW}$, $-25\\text{ mW}$, and $-12.5\\text{ mW}$ (milliwatts, not watts).",
        "Consistency check: area under $P(t)$ on $[0,2]\\text{ ms}$ is $\\frac{1}{2}(2\\text{ ms})(25\\text{ mW}) = +25\\,\\mu\\text{J}$; area on $(2,3]\\text{ ms}$ is $-\\frac{1}{2}(25+12.5)\\text{ mW}(1\\text{ ms}) = -18.75\\,\\mu\\text{J}$; net stored energy $= 25 - 18.75 = 6.25\\,\\mu\\text{J}$, matching $W(3\\text{ ms})$."
      ],
      selfCheck: {
        question: "Why is $W_c(t)$ curved (parabolic) while $v(t)$ and $P(t)$ are straight lines on $[0,2]\\text{ ms}$?",
        answer: "Because $v(t) \\propto t$ on $[0,2]\\text{ ms}$, so $W_c(t) = \\frac{1}{2}Cv^2(t) \\propto t^2$ (a parabola), whereas $i$ is constant so $P = vi \\propto t$ (a straight line)."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 6, label: "Ch.1 p.6", title: "Introduction — Passive Energy Storage Elements", image: "assets/pages/lec-ch1/page-06.jpg" },
          { page: 7, label: "Ch.1 p.7", title: "Capacitor Structure, Permittivity & C = εA/d", image: "assets/pages/lec-ch1/page-07.jpg" },
          { page: 8, label: "Ch.1 p.8", title: "Dielectric Breakdown, Max Voltage & Memory Effect", image: "assets/pages/lec-ch1/page-08.jpg" },
          { page: 9, label: "Ch.1 p.9", title: "Integral Form, DC Open Circuit & Impulse Proof", image: "assets/pages/lec-ch1/page-09.jpg" }
        ]
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sec1/page-05.jpg",
      title: "Sheet 1 — Problem 2: Exponential Voltage → Capacitor Current",
      tag: "Problem 2",
      sheetRef: { unitId: "sheet1", page: 1, label: "View Sheet 1 — Q2" },
      summary:
        "Finds the current $i_c(t)$ for $t > 0$ through a $0.01\\,\\mu\\text{F}$ capacitor given an exponentially decaying step voltage $v(t) = 100e^{-100t}u(t)\\text{ V}$.",
      givens:
        "$C = 0.01\\,\\mu\\text{F} = 0.01\\times 10^{-6}\\text{ F}$, $\\;v(t) = 100e^{-100t}u(t)\\text{ V}$. Find $i_c(t)$ for $t > 0$.",
      formulas: [
        { label: "Unit Step for $t>0$", latex: "u(t) = 1 \\quad (t > 0)" },
        { label: "Capacitor Current", latex: "i_c(t) = C\\,\\frac{dv(t)}{dt}" }
      ],
      steps: [
        {
          heading: "1. Simplify $u(t)$ on the Domain $t > 0$",
          body: "Because the problem asks for $t > 0$ strictly (excluding $t = 0$), the unit step function $u(t) = 1$, leaving $v(t) = 100e^{-100t}\\text{ V}$.",
          math: "\\text{For } t > 0: \\quad u(t) = 1 \\implies v(t) = 100e^{-100t}\\text{ V}"
        },
        {
          heading: "2. Differentiate and Multiply by $C$",
          body: "Apply $i_c(t) = C\\,dv/dt$ and convert the result from Amperes to milliamperes.",
          math: "i_c(t) = (0.01\\times 10^{-6}) \\cdot 100 \\cdot (-100)e^{-100t} = -10^{-4}e^{-100t}\\text{ A} = -0.1\\,e^{-100t}\\,u(t)\\text{ mA}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note why the question restricts to $t > 0$: at $t = 0$, $v(t)$ jumps from $0$ to $100\\text{ V}$, which mathematically produces an impulse $C\\cdot 100\\,\\delta(t)$ that is excluded for $t>0$."
      ],
      selfCheck: {
        question: "What is the value of $i_c(0^+)$ in $\\mu\\text{A}$?",
        answer: "$i_c(0^+) = -0.1\\,e^{0}\\text{ mA} = -0.1\\text{ mA} = -100\\,\\mu\\text{A}$."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 6, label: "Ch.1 p.6", title: "Introduction — Passive Energy Storage Elements", image: "assets/pages/lec-ch1/page-06.jpg" },
          { page: 7, label: "Ch.1 p.7", title: "Capacitor Structure, Permittivity & C = εA/d", image: "assets/pages/lec-ch1/page-07.jpg" },
          { page: 8, label: "Ch.1 p.8", title: "Dielectric Breakdown, Max Voltage & Memory Effect", image: "assets/pages/lec-ch1/page-08.jpg" },
          { page: 9, label: "Ch.1 p.9", title: "Integral Form, DC Open Circuit & Impulse Proof", image: "assets/pages/lec-ch1/page-09.jpg" }
        ]
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sec1/page-06.jpg",
      title: "Sheet 1 — Problem 3 (Part 1): Rectangular Current Pulse → Voltage",
      tag: "Problem 3 (1/2)",
      sheetRef: { unitId: "sheet1", page: 1, label: "View Sheet 1 — Q3" },
      summary:
        "Sketches the rectangular current pulse $i_c(t) = 10[u(t)-u(t-10^{-4})]\\,\\mu\\text{A}$ and integrates it to find $v(t)$ on the active pulse interval $0 < t < 10^{-4}\\text{ s}$.",
      givens:
        "$C = 100\\text{ pF} = 100\\times 10^{-12}\\text{ F}$, $\\;v_c(0) = -5\\text{ V}$, $\\;i_c(t) = 10[u(t)-u(t-10^{-4})]\\,\\mu\\text{A}$. Find $v_c(t)$ for $t > 0$.",
      formulas: [
        { label: "Capacitor Voltage Integral", latex: "v(t) = v(0) + \\frac{1}{C}\\int_{0}^{t} i_c(\\tau)\\,d\\tau" }
      ],
      steps: [
        {
          heading: "1. Sketch the Current Waveform (`شكل موجة التيار`)",
          body: "The difference $u(t) - u(t-10^{-4})$ equals $1$ inside $[0, 10^{-4})$ and $0$ everywhere else. So $i_c(t)$ is a rectangular pulse of height $10\\,\\mu\\text{A}$ from $t=0$ to $t=10^{-4}\\text{ s}$.",
          math: "i_c(t) = \\begin{cases} 10\\,\\mu\\text{A}, & 0 < t < 10^{-4}\\text{ s} \\\\ 0, & t \\ge 10^{-4}\\text{ s} \\end{cases}"
        },
        {
          heading: "2. Integrate on the First Interval ($0 < t < 10^{-4}\\text{ s}$)",
          body: "Substitute $v(0) = -5\\text{ V}$, $C = 100\\times 10^{-12}\\text{ F}$, and $i_c(\\tau) = 10\\times 10^{-6}\\text{ A}$ into the voltage integral.",
          math: "v(t) = -5 + \\frac{1}{100\\times 10^{-12}}\\int_{0}^{t} 10\\times 10^{-6}\\,d\\tau = -5 + \\frac{10\\times 10^{-6}\\,t}{100\\times 10^{-12}} = -5 + 10^{5}\\,t\\text{ V}"
        }
      ],
      arabicNotes: [
        { arabic: "شكل موجة التيار", english: "Shape of the current waveform" }
      ],
      watchOuts: [
        "Watch the powers of 10 carefully: $\\frac{10\\times 10^{-6}}{100\\times 10^{-12}} = \\frac{10^{-5}}{10^{-10}} = 10^{5}\\text{ V/s}$."
      ],
      selfCheck: {
        question: "What is the slope of $v(t)$ during the current pulse, and at what time does $v(t)$ cross $0\\text{ V}$?",
        answer: "Slope is $10^{5}\\text{ V/s}$. Setting $-5 + 10^5 t = 0$ gives $t = 5\\times 10^{-5}\\text{ s} = 50\\,\\mu\\text{s}$."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 6, label: "Ch.1 p.6", title: "Introduction — Passive Energy Storage Elements", image: "assets/pages/lec-ch1/page-06.jpg" },
          { page: 7, label: "Ch.1 p.7", title: "Capacitor Structure, Permittivity & C = εA/d", image: "assets/pages/lec-ch1/page-07.jpg" },
          { page: 8, label: "Ch.1 p.8", title: "Dielectric Breakdown, Max Voltage & Memory Effect", image: "assets/pages/lec-ch1/page-08.jpg" },
          { page: 9, label: "Ch.1 p.9", title: "Integral Form, DC Open Circuit & Impulse Proof", image: "assets/pages/lec-ch1/page-09.jpg" }
        ]
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sec1/page-07.jpg",
      title: "Sheet 1 — Problem 3 (Part 2): Hold Voltage for $t \\ge 10^{-4}\\text{ s}$",
      tag: "Problem 3 (2/2)",
      sheetRef: { unitId: "sheet1", page: 1, label: "View Sheet 1 — Q3" },
      summary:
        "Evaluates the voltage reached at the end of the current pulse ($t = 10^{-4}\\text{ s}$) and explains why $v(t)$ remains constant at $5\\text{ V}$ for $t \\ge 10^{-4}\\text{ s}$.",
      givens:
        "From Page 6: $v(t) = -5 + 10^5 t\\text{ V}$ on $0 < t < 10^{-4}\\text{ s}$, and $i_c(t) = 0$ for $t \\ge 10^{-4}\\text{ s}$.",
      formulas: [
        { label: "Continuity at Transition", latex: "v(t) = v(10^{-4}) + \\frac{1}{C}\\int_{10^{-4}}^{t} 0\\,d\\tau = v(10^{-4})" }
      ],
      steps: [
        {
          heading: "1. Zero Current Implies Constant Voltage",
          body: "For $t \\ge 10^{-4}\\text{ s}$, the current is zero, so $dv/dt = i_c/C = 0$. Therefore the voltage stays fixed at the final value it reached at $t = 10^{-4}\\text{ s}$.",
          math: "v(10^{-4}) = -5 + 10^{5}(10^{-4}) = -5 + 10 = 5\\text{ V}"
        },
        {
          heading: "2. Complete Piecewise Answer for $t > 0$",
          body: "Combine both intervals into the final piecewise expression for $v(t)$.",
          math: "v(t) = \\begin{cases} -5 + 10^{5}\\,t\\text{ V}, & 0 < t < 10^{-4}\\text{ s} \\\\ 5\\text{ V}, & t \\ge 10^{-4}\\text{ s} \\end{cases}"
        }
      ],
      arabicNotes: [
        {
          arabic: "التيار هيكون بصفر بالتالي الجهد هيكون ثابت عند القيمة اللي وصل ليها عند t = 10^{-4}",
          english: "The current will be zero, so the voltage will remain constant at the value it reached at t = 10^-4."
        }
      ],
      watchOuts: [
        "Do NOT plug $i_c = 0$ into $v(0) + \\frac{1}{C}\\int_0^t 0\\,d\\tau$ and accidentally write $-5\\text{ V}$ for $t \\ge 10^{-4}$; you must integrate from $t_0 = 10^{-4}\\text{ s}$ using $v(10^{-4}) = +5\\text{ V}$!"
      ],
      selfCheck: {
        question: "Why doesn't the capacitor voltage return to $0\\text{ V}$ after the current pulse ends at $t = 10^{-4}\\text{ s}$?",
        answer: "An ideal capacitor with $i_c = 0$ (open circuit) has no discharge path, so it holds its stored charge and remains at $5\\text{ V}$ indefinitely."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 6, label: "Ch.1 p.6", title: "Introduction — Passive Energy Storage Elements", image: "assets/pages/lec-ch1/page-06.jpg" },
          { page: 7, label: "Ch.1 p.7", title: "Capacitor Structure, Permittivity & C = εA/d", image: "assets/pages/lec-ch1/page-07.jpg" },
          { page: 8, label: "Ch.1 p.8", title: "Dielectric Breakdown, Max Voltage & Memory Effect", image: "assets/pages/lec-ch1/page-08.jpg" },
          { page: 9, label: "Ch.1 p.9", title: "Integral Form, DC Open Circuit & Impulse Proof", image: "assets/pages/lec-ch1/page-09.jpg" }
        ]
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sec1/page-08.jpg",
      title: "Sheet 1 — Problem 4 (a, b, c): Charge, Current & Power Sign",
      tag: "Problem 4",
      sheetRef: { unitId: "sheet1", page: 1, label: "View Sheet 1 — Q4" },
      summary:
        "Calculates stored charge at $t=0$ and $t\\to\\infty$, derives capacitor current $i(t)$, and determines whether the capacitor absorbs or delivers power for $t > 0$.",
      givens:
        "For $t \\ge 0$: $\\;v_c(t) = 5e^{-4000t}\\text{ V}$, $\\;C = 200\\text{ pF} = 200\\times 10^{-12}\\text{ F}$.",
      formulas: [
        { label: "Charge", latex: "q(t) = C\\,v(t)" },
        { label: "Current", latex: "i(t) = C\\,\\frac{dv}{dt}" },
        { label: "Power", latex: "P(t) = v(t)\\cdot i(t)" }
      ],
      steps: [
        {
          heading: "Part (a): Charge $q(t)$ at $t = 0$ and $t \\to \\infty$",
          body: "Multiply $C$ by $v_c(t)$, then evaluate at the two requested instants.",
          math: "q(t) = (200\\times 10^{-12})(5e^{-4000t}) = 1\\times 10^{-9}e^{-4000t}\\text{ C} \\implies q(0) = 1\\text{ nC}, \\quad q(\\infty) = 0\\text{ C}"
        },
        {
          heading: "Part (b): Current $i(t)$ for $t \\ge 0$",
          body: "Differentiate $v_c(t)$ with respect to $t$ and multiply by $C$.",
          math: "i(t) = 200\\times 10^{-12}\\left[5(-4000)e^{-4000t}\\right] = -4\\times 10^{-6}e^{-4000t}\\text{ A} = -4e^{-4000t}\\,\\mu\\text{A}"
        },
        {
          heading: "Part (c): Absorbing or Delivering Power for $t > 0$?",
          body: "Multiply $v(t)$ and $i(t)$. Since the exponential is always positive and the coefficient is $-20\\times 10^{-6}$, $P(t) < 0$ for all $t > 0$, meaning the capacitor is delivering power to the circuit.",
          math: "P(t) = (5e^{-4000t})(-4\\times 10^{-6}e^{-4000t}) = -20\\times 10^{-6}e^{-8000t}\\text{ W} < 0 \\implies \\text{delivering power}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice the exponent doubles in power: $e^{-4000t}\\cdot e^{-4000t} = e^{-8000t}$."
      ],
      selfCheck: {
        question: "How much total energy does the capacitor deliver from $t = 0$ to $t = \\infty$?",
        answer: "Initially $W(0) = \\frac{1}{2}Cv(0)^2 = \\frac{1}{2}(200\\times 10^{-12})(25) = 2.5\\text{ nJ}$, and $W(\\infty) = 0$, so it delivers all $2.5\\text{ nJ}$ (which also equals $\\int_0^\\infty 20\\times 10^{-6}e^{-8000t}\\,dt = 2.5\\text{ nJ}$)."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 6, label: "Ch.1 p.6", title: "Introduction — Passive Energy Storage Elements", image: "assets/pages/lec-ch1/page-06.jpg" },
          { page: 7, label: "Ch.1 p.7", title: "Capacitor Structure, Permittivity & C = εA/d", image: "assets/pages/lec-ch1/page-07.jpg" },
          { page: 8, label: "Ch.1 p.8", title: "Dielectric Breakdown, Max Voltage & Memory Effect", image: "assets/pages/lec-ch1/page-08.jpg" },
          { page: 9, label: "Ch.1 p.9", title: "Integral Form, DC Open Circuit & Impulse Proof", image: "assets/pages/lec-ch1/page-09.jpg" }
        ]
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/sec1/page-09.jpg",
      title: "Sheet 1 — Problem 5 & Problem 6(a): Inductor V–I Laws",
      tag: "Problems 5 & 6(a)",
      sheetRef: { unitId: "sheet1", page: 1, label: "View Sheet 1 — Q5 & Q6" },
      summary:
        "Solves Problem 5 (differentiating a dual-frequency sinusoidal inductor current to get $v_L$) and Problem 6(a) (integrating an exponential inductor voltage with $i_L(0)=0$).",
      givens:
        "Q5: $L = 2\\text{ mH} = 2\\times 10^{-3}\\text{ H}$, $\\;i_L(t) = 4\\sin(1000t) + \\sin(3000t)\\text{ A}$.\nQ6: $L = 4\\text{ mH} = 4\\times 10^{-3}\\text{ H}$, $\\;v_L(t) = 20e^{-2000t}\\text{ V}$ for $t>0$, $\\;i_L(0)=0$.",
      formulas: [
        { label: "Q5 — Differentiation", latex: "v_L(t) = L\\,\\frac{di_L(t)}{dt}" },
        { label: "Q6 — Integration", latex: "i_L(t) = \\frac{1}{L}\\int v_L(t)\\,dt" }
      ],
      steps: [
        {
          heading: "Problem 5: Resulting Inductor Voltage",
          body: "Differentiate each sine term using the chain rule, then scale by $L = 2\\times 10^{-3}\\text{ H}$.",
          math: "v_L(t) = 2\\times 10^{-3}\\left[4(1000)\\cos(1000t) + 3000\\cos(3000t)\\right] = 8\\cos(1000t) + 6\\cos(3000t)\\text{ V}"
        },
        {
          heading: "Problem 6(a): Inductor Current (Indefinite Integral + $k$)",
          body: "Divide $v_L(t)$ by $L = 4\\times 10^{-3}\\text{ H}$ to get $5000e^{-2000t}$, integrate with constant $k$, then solve for $k$ using $i_L(0)=0$.",
          math: "i_L(t) = \\frac{1}{4\\times 10^{-3}}\\int 20e^{-2000t}\\,dt = \\int 5000e^{-2000t}\\,dt = -2.5e^{-2000t} + k"
        },
        {
          heading: "Apply Initial Condition $i_L(0) = 0$",
          body: "Substitute $t = 0$ and $i_L(0) = 0$ to find $k = 2.5\\text{ A}$.",
          math: "0 = -2.5 + k \\implies k = 2.5 \\implies i_L(t) = 2.5 - 2.5e^{-2000t}\\text{ A}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Minor handwritten slip in Q6 setup line: `v_L = 20 e^{2000t}` is missing the minus sign in the exponent, though the integration line right below correctly uses `e^{-2000t}` matching Sheet 1 ($20e^{-2000t}\\text{ V}$)."
      ],
      selfCheck: {
        question: "What is the steady-state current $\\lim_{t\\to\\infty} i_L(t)$ in Problem 6(a)?",
        answer: "As $t \\to \\infty$, $e^{-2000t} \\to 0$, so $i_L(\\infty) = 2.5\\text{ A}$."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 10, label: "Ch.1 p.10", title: "Inductor Structure, Magnetic Flux & L = μN²A/l", image: "assets/pages/lec-ch1/page-10.jpg" },
          { page: 11, label: "Ch.1 p.11", title: "DC Short Circuit, Continuity & Ignition Application", image: "assets/pages/lec-ch1/page-11.jpg" }
        ]
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/sec1/page-10.jpg",
      title: "Sheet 1 — Problem 6(b) & 6(c): Inductor Power & Energy",
      tag: "Problem 6(b, c)",
      sheetRef: { unitId: "sheet1", page: 1, label: "View Sheet 1 — Q6" },
      summary:
        "Completes Problem 6 by deriving the inductor's instantaneous power $P(t)$ and stored energy $W(t)$ for $t > 0$.",
      givens:
        "From Page 9: $L = 4\\times 10^{-3}\\text{ H}$, $\\;v(t) = 20e^{-2000t}\\text{ V}$, $\\;i(t) = 2.5 - 2.5e^{-2000t}\\text{ A}$.",
      formulas: [
        { label: "Power", latex: "P(t) = v(t)\\cdot i(t)" },
        { label: "Energy", latex: "W(t) = \\frac{1}{2}L\\,i^2(t)" }
      ],
      steps: [
        {
          heading: "Part (b): Instantaneous Power $P(t)$",
          body: "Multiply $v(t)$ by $i(t)$ and factor out $50$. Notice $e^{-2000t} > e^{-4000t}$ for all $t > 0$, so $P(t) > 0$ (the inductor is absorbing/storing energy).",
          math: "P(t) = (20e^{-2000t})(2.5 - 2.5e^{-2000t}) = 50e^{-2000t} - 50e^{-4000t} = 50\\left(e^{-2000t} - e^{-4000t}\\right)\\text{ W}"
        },
        {
          heading: "Part (c): Stored Energy $W(t)$",
          body: "Factor $2.5$ out of $i(t) = 2.5(1 - e^{-2000t})$ before squaring, then expand $(1 - e^{-2000t})^2$.",
          math: "W(t) = \\frac{1}{2}(4\\times 10^{-3})(2.5)^2\\left(1 - e^{-2000t}\\right)^2 = 0.0125\\left(1 - 2e^{-2000t} + e^{-4000t}\\right)\\text{ J} = 12.5\\left(1 - 2e^{-2000t} + e^{-4000t}\\right)\\text{ mJ}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Check the arithmetic: $\\frac{1}{2}(4\\times 10^{-3})(6.25) = 2\\times 10^{-3}\\times 6.25 = 0.0125\\text{ J} = 12.5\\text{ mJ}$."
      ],
      selfCheck: {
        question: "Verify that $\\frac{dW}{dt}$ equals $P(t)$ from part (b).",
        answer: "$\\frac{dW}{dt} = 0.0125\\left(4000e^{-2000t} - 4000e^{-4000t}\\right) = 50(e^{-2000t} - e^{-4000t}) = P(t)$."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 10, label: "Ch.1 p.10", title: "Inductor Structure, Magnetic Flux & L = μN²A/l", image: "assets/pages/lec-ch1/page-10.jpg" },
          { page: 11, label: "Ch.1 p.11", title: "DC Short Circuit, Continuity & Ignition Application", image: "assets/pages/lec-ch1/page-11.jpg" }
        ]
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/sec1/page-11.jpg",
      title: "Sheet 1 — Problem 7(a) & 7(b): Identify Unknown Element",
      tag: "Problem 7",
      sheetRef: { unitId: "sheet1", page: 2, label: "View Sheet 1 — Q7" },
      summary:
        "Compares the given current and voltage plots to identify the unknown storage element as an inductor, computes its inductance $L = 10\\text{ mH}$, and finds the energy stored at $t = 1\\text{ s}$.",
      givens:
        "From Figure (2): $i(t)$ ramps linearly from $0$ to $10\\text{ A}$ on $[0, 1]\\text{ s}$ and stays constant at $10\\text{ A}$ for $t \\ge 1\\text{ s}$. Meanwhile $v(t) = 0.1\\text{ V}$ on $[0, 1)\\text{ s}$ and $0\\text{ V}$ for $t > 1\\text{ s}$. Energy at $t=0$ is $0$.",
      formulas: [
        { label: "Inductor Identification", latex: "v_L = L\\,\\frac{di}{dt} \\implies L = \\frac{v_L}{di/dt}" },
        { label: "Stored Energy at $t=1\\text{ s}$", latex: "W_L(1) = \\frac{1}{2}L\\,i^2(1)" }
      ],
      steps: [
        {
          heading: "Part (a): Compare Plots & Identify Element",
          body: "For $0 < t < 1\\text{ s}$, the slope of current is $\\frac{di}{dt} = 10\\text{ A/s}$ while $v(t) = 0.1\\text{ V}$ (constant). For $t \\ge 1\\text{ s}$, $\\frac{di}{dt} = 0$ and $v(t) = 0$. Since voltage is proportional to the derivative of current, the element is an **inductor**.",
          math: "L = \\frac{v_L}{di/dt} = \\frac{0.1}{10} = 0.01\\text{ H} = 10\\text{ mH}"
        },
        {
          heading: "Part (b): Stored Energy at $t = 1\\text{ s}$",
          body: "At $t = 1\\text{ s}$, $i(1) = 10\\text{ A}$. Substitute $L = 10\\times 10^{-3}\\text{ H}$ and $i(1) = 10\\text{ A}$ into $\\frac{1}{2}Li^2$.",
          math: "W_L(1) = \\frac{1}{2}(10\\times 10^{-3})(10)^2 = 0.5\\text{ J}"
        }
      ],
      arabicNotes: [
        {
          arabic: "بمقارنة الرسمتين نلاحظ ان الجهد بيتناسب مع تفاضل التيار",
          english: "By comparing the two plots, we notice that the voltage is proportional to the derivative of the current."
        },
        {
          arabic: "اذا العنصر هو inductor",
          english: "Therefore, the element is an inductor."
        }
      ],
      watchOuts: [
        "Always check whether $v \\propto di/dt$ (inductor) or $i \\propto dv/dt$ (capacitor) or $v \\propto i$ (resistor) before picking a formula."
      ],
      selfCheck: {
        question: "How much energy is stored in the element at $t = 1.5\\text{ s}$?",
        answer: "At $t = 1.5\\text{ s}$, $i(1.5) = 10\\text{ A}$ (unchanged), and $v = 0$ so $P = 0$; therefore $W_L(1.5) = 0.5\\text{ J}$."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 10, label: "Ch.1 p.10", title: "Inductor Structure, Magnetic Flux & L = μN²A/l", image: "assets/pages/lec-ch1/page-10.jpg" },
          { page: 11, label: "Ch.1 p.11", title: "DC Short Circuit, Continuity & Ignition Application", image: "assets/pages/lec-ch1/page-11.jpg" }
        ]
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/sec1/page-12.jpg",
      title: "Sheet 1 — Problem 8(a) & 8(b): Voltage & Zero-Crossing Time",
      tag: "Problem 8(a, b)",
      sheetRef: { unitId: "sheet1", page: 2, label: "View Sheet 1 — Q8" },
      summary:
        "Converts $i_L(t)$ from $\\text{mA}$ to $\\text{A}$, derives the inductor voltage $v_L(t)$ for $t > 0$, and solves $v_L(t) = 0$ to find the zero-crossing time.",
      givens:
        "$L = 100\\text{ mH} = 0.1\\text{ H}$; for $t \\ge 0$, $\\;i_L(t) = 20e^{-2000t} - 20e^{-4000t}\\text{ mA} = 20\\times 10^{-3}e^{-2000t} - 20\\times 10^{-3}e^{-4000t}\\text{ A}$.",
      formulas: [
        { label: "Inductor Voltage", latex: "v_L(t) = L\\,\\frac{di_L}{dt}" },
        { label: "Zero-Crossing Condition", latex: "v_L(t) = 0" }
      ],
      steps: [
        {
          heading: "Part (a): Derive $v_L(t)$ for $t > 0$",
          body: "First convert $i_L$ to Amperes ($20\\times 10^{-3}\\text{ A}$), differentiate each exponential term, and multiply by $L = 0.1\\text{ H}$.",
          math: "v_L(t) = 0.1\\left[20\\times 10^{-3}(-2000)e^{-2000t} - 20\\times 10^{-3}(-4000)e^{-4000t}\\right] = 0.1\\left[-40e^{-2000t} + 80e^{-4000t}\\right] = -4e^{-2000t} + 8e^{-4000t}\\text{ V}"
        },
        {
          heading: "Part (b): Time $t > 0$ When $v_L(t) = 0$",
          body: "Set $v_L(t) = 0$, divide both sides by $4e^{-2000t}$, and take the natural logarithm.",
          math: "4e^{-2000t} = 8e^{-4000t} \\implies 1 = 2e^{-2000t} \\implies 0.5 = e^{-2000t} \\implies \\ln(0.5) = -2000t \\implies t = 3.467\\times 10^{-4}\\text{ s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Rounding note: the page writes $t = 3.467\\times 10^{-4}\\text{ s}$ (likely from using $\\ln(0.5)\\approx -0.6934$); the exact value is $\\frac{\\ln 2}{2000} \\approx 3.4657\\times 10^{-4}\\text{ s} \\approx 0.3466\\text{ ms}$. Both are accurate to 3 significant figures ($0.347\\text{ ms}$)."
      ],
      selfCheck: {
        question: "What is the initial inductor voltage $v_L(0^+)$ right after $t = 0$?",
        answer: "$v_L(0^+) = -4e^0 + 8e^0 = +4\\text{ V}$."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 10, label: "Ch.1 p.10", title: "Inductor Structure, Magnetic Flux & L = μN²A/l", image: "assets/pages/lec-ch1/page-10.jpg" },
          { page: 11, label: "Ch.1 p.11", title: "DC Short Circuit, Continuity & Ignition Application", image: "assets/pages/lec-ch1/page-11.jpg" }
        ]
      }
    },
    {
      pageNumber: 13,
      image: "assets/pages/sec1/page-13.jpg",
      title: "Sheet 1 — Problem 8(c) & 8(d) Part 1: Power & Current Sign",
      tag: "Problem 8(c, d1)",
      sheetRef: { unitId: "sheet1", page: 2, label: "View Sheet 1 — Q8" },
      summary:
        "Expands $P(t) = v_L(t)\\,i_L(t)$ into three exponential terms and begins part (d) by proving that $i_L(t) > 0$ for all $t > 0$, so the sign of $P(t)$ depends solely on $v_L(t)$.",
      givens:
        "From Page 12: $v_L(t) = -4e^{-2000t} + 8e^{-4000t}\\text{ V}$ and $i_L(t) = 0.02\\left(e^{-2000t} - e^{-4000t}\\right)\\text{ A}$.",
      formulas: [
        { label: "Power", latex: "P(t) = v_L(t)\\cdot i_L(t)" },
        { label: "Sign Rule", latex: "P(t) > 0 \\text{ (absorb)}, \\qquad P(t) < 0 \\text{ (deliver)}" }
      ],
      steps: [
        {
          heading: "Part (c): Derive $P(t)$ for $t > 0$",
          body: "Factor out $0.02$ from $i_L(t)$ and multiply the binomials term-by-term, combining the two $e^{-6000t}$ terms ($+4 + 8 = +12$).",
          math: "P(t) = 0.02\\left[-4e^{-4000t} + 4e^{-6000t} + 8e^{-6000t} - 8e^{-8000t}\\right] = -0.08e^{-4000t} + 0.24e^{-6000t} - 0.16e^{-8000t}\\text{ W}"
        },
        {
          heading: "Part (d) Step 1: Check the Sign of $i_L(t)$ for $t > 0$",
          body: "For any $t > 0$, $-2000t > -4000t$, which implies $e^{-2000t} > e^{-4000t}$. Therefore $i_L(t) = 0.02(e^{-2000t} - e^{-4000t}) > 0$ for all $t > 0$. Since $P = v\\cdot i$ and $i > 0$ always, we only need to check the sign of $v_L(t)$ (`نبص ع الجهد`).",
          math: "t > 0 \\implies e^{-2000t} > e^{-4000t} \\implies i_L(t) > 0 \\;\\forall\\, t > 0"
        }
      ],
      arabicNotes: [
        { arabic: "الباور P(t) = v · i", english: "Power P(t) = v · i" },
        { arabic: "بالتالي i_L > 0 — التيار دائما هيكون موجب", english: "Therefore i_L > 0 — the current will always be positive." },
        { arabic: "نبص ع الجهد", english: "We look at the voltage (to determine the sign of power)." }
      ],
      watchOuts: [
        "Factoring $P(t) = v_L(t)\\,i_L(t)$ instead of trying to solve $-0.08e^{-4000t} + 0.24e^{-6000t} - 0.16e^{-8000t} = 0$ directly makes finding the absorb/deliver intervals much faster and error-free!"
      ],
      selfCheck: {
        question: "Why is $P(0^+) = 0$ even though $v_L(0^+) = 4\\text{ V} \\ne 0$?",
        answer: "Because $i_L(0) = 0.02(1 - 1) = 0\\text{ A}$, so $P(0^+) = 4 \\times 0 = 0\\text{ W}$ (also $-0.08 + 0.24 - 0.16 = 0$)."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 10, label: "Ch.1 p.10", title: "Inductor Structure, Magnetic Flux & L = μN²A/l", image: "assets/pages/lec-ch1/page-10.jpg" },
          { page: 11, label: "Ch.1 p.11", title: "DC Short Circuit, Continuity & Ignition Application", image: "assets/pages/lec-ch1/page-11.jpg" }
        ]
      }
    },
    {
      pageNumber: 14,
      image: "assets/pages/sec1/page-14.jpg",
      title: "Sheet 1 — Problem 8(d) Part 2: Absorb & Deliver Intervals",
      tag: "Problem 8(d2)",
      sheetRef: { unitId: "sheet1", page: 2, label: "View Sheet 1 — Q8" },
      summary:
        "Uses the voltage zero-crossing $t_0 = 3.467\\times 10^{-4}\\text{ s}$ as the transition point and tests sample points before and after $t_0$ to classify the absorbing and delivering intervals.",
      givens:
        "From Page 12 & 13: $i_L(t) > 0$ for all $t > 0$; $v_L(t) = 8e^{-4000t} - 4e^{-2000t}$; $v_L(t) = 0$ at $t_0 \\approx 3.467\\times 10^{-4}\\text{ s}$.",
      formulas: [
        { label: "Transition Point", latex: "t_0 = 3.467\\times 10^{-4}\\text{ s} \\quad (v_L(t_0) = 0)" }
      ],
      steps: [
        {
          heading: "1. Identify the Sign-Flip Transition Point (`نقطة التحول`)",
          body: "Since $i_L(t) > 0$ everywhere for $t > 0$, the final sign of $P(t)$ depends entirely on $v_L(t)$. From part (b), $v_L = 0$ at $t_0 = 3.467\\times 10^{-4}\\text{ s}$, which is the unique transition point from $+$ to $-$ (or $-$ to $+$).",
          math: "v_L(t_0) = 0 \\quad \\text{at } t_0 = 3.467\\times 10^{-4}\\text{ s}"
        },
        {
          heading: "2. Test Before $t_0$ ($t = 2\\times 10^{-4}\\text{ s}$)",
          body: "Substitute a test value smaller than $3.467\\times 10^{-4}\\text{ s}$, such as $t = 2\\times 10^{-4}\\text{ s}$, into $v_L(t)$.",
          math: "v(2\\times 10^{-4}) = +9.1335\\times 10^{-1}\\text{ V} > 0 \\implies 0 < t < 3.467\\times 10^{-4}\\text{ s}: \\; v > 0,\\; i > 0 \\implies P > 0\\;(\\text{absorbs})"
        },
        {
          heading: "3. Test After $t_0$ ($t = 4\\times 10^{-4}\\text{ s}$)",
          body: "Substitute a test value larger than $3.467\\times 10^{-4}\\text{ s}$, such as $t = 4\\times 10^{-4}\\text{ s}$, into $v_L(t)$.",
          math: "v(4\\times 10^{-4}) = -1.82\\times 10^{-1}\\text{ V} < 0 \\implies t > 3.467\\times 10^{-4}\\text{ s}: \\; v < 0,\\; i > 0 \\implies P < 0\\;(\\text{delivers})"
        }
      ],
      arabicNotes: [
        { arabic: "يعني اشارة الباور النهائية هتعتمد على اشارة الجهد، عايزين نعرف امتى الجهد موجب وامتى سالب", english: "Meaning the final sign of power depends on the sign of voltage; we want to know when voltage is positive and when it is negative." },
        { arabic: "دي نقطة التحول (من + إلى - أو - إلى +)", english: "This is the transition point (from + to - or - to +)." },
        { arabic: "نعوض برقم أصغر / أكبر في معادلة الجهد ونشوف اشارة الجهد", english: "We substitute a smaller / larger number into the voltage equation and check the sign of the voltage." },
        { arabic: "يعني الباور موجبة ← absorb / يعني الباور سالبة ← deliver", english: "Meaning power is positive → absorb / power is negative → deliver." }
      ],
      watchOuts: [
        "Minor handwritten slip: the page writes `من فقرة (c)` ('from part c') when referring to the zero-crossing time $3.467\\times 10^{-4}\\text{ s}$, which was actually found in **part (b)**.",
        "Physical sanity check: $i_L(t)$ starts at $0$, rises to its peak at $t = 3.467\\times 10^{-4}\\text{ s}$ (where $di_L/dt = 0 \\Rightarrow v_L = 0$), and then decays back toward $0$. While $i_L$ is rising, energy $W_L = \\frac{1}{2}Li_L^2$ is increasing (absorbing); while $i_L$ is falling, energy is decreasing (delivering)."
      ],
      selfCheck: {
        question: "At the exact instant $t = 3.467\\times 10^{-4}\\text{ s}$, what is happening to $i_L(t)$ and $W_L(t)$?",
        answer: "Since $v_L = L\\frac{di_L}{dt} = 0$, $i_L(t)$ reaches its maximum value ($5\\text{ mA}$) and stored energy $W_L(t)$ reaches its maximum ($1.25\\,\\mu\\text{J}$) before discharging."
      },
      pairedLecture: {
        unitId: "lec-ch1",
        refOnly: true,
        slides: [
          { page: 10, label: "Ch.1 p.10", title: "Inductor Structure, Magnetic Flux & L = μN²A/l", image: "assets/pages/lec-ch1/page-10.jpg" },
          { page: 11, label: "Ch.1 p.11", title: "DC Short Circuit, Continuity & Ignition Application", image: "assets/pages/lec-ch1/page-11.jpg" }
        ]
      }
    }
  ]
};
