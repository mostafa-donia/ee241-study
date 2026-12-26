window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.questionBank = {
  topics: [
    {
      id: "sec1",
      label: "Section 1 — Energy Storage (C & L, DC Steady State)",
      unitId: "sec1",
      status: "ready"
    },
    {
      id: "first-order-rc-rl",
      label: "1st-Order RC & RL Switching Transients (Sec 5 & 6)",
      unitId: "sec5",
      status: "ready"
    },
    {
      id: "second-order-rlc",
      label: "2nd-Order RLC Natural & Step Response (Sec 5 & 6)",
      unitId: "sec6",
      status: "ready"
    },
    {
      id: "phasors-sinusoidal",
      label: "Sinusoidal Steady-State — Phasors (Sec 3 Ex 5 & Ch. 1)",
      unitId: "sec3",
      status: "ready"
    },
    {
      id: "laplace-s-domain",
      label: "Laplace Transform & s-Domain Circuits (Sec 2 & 3)",
      unitId: "sec2",
      status: "ready"
    },
    {
      id: "frequency-response-filters",
      label: "Frequency Response, Resonance, Bode & Passive Filters (Sec 4 & Freq)",
      unitId: "sec4",
      status: "ready"
    },
    {
      id: "opamp-active-filters",
      label: "Op-Amp Circuits & Active Filters (Sec Op-Amp & Active Filters)",
      unitId: "sec-opamp",
      status: "ready"
    },
    {
      id: "coupled-coils-transformers",
      label: "Magnetically Coupled Coils & Transformers",
      unitId: null,
      status: "indexed"
    },
    {
      id: "two-port-networks",
      label: "Two-Port Networks — z, y, h, g, ABCD & t (Ch. 5)",
      unitId: "lec-ch5",
      status: "ready"
    },
    {
      id: "fourier-series-transform",
      label: "Fourier Series, RMS & Fourier Transform",
      unitId: null,
      status: "indexed"
    },
    {
      id: "state-space-realization",
      label: "State-Space, Stability & Realization (Sec 7 & Sheet 4)",
      unitId: "sec7",
      status: "ready"
    }
  ],

  duplicatesNote: [
    "sec-sheet-OPAMP (1).pdf (14p, MD5 cbfb8a7a...) is a byte-identical duplicate of sec-sheet-OPAMP.pdf (already integrated as sec-opamp).",
    "Chapter (4) opAmp (1).pdf (49p, MD5 85059e91...) and Chapter (4) opAmp (2).pdf (49p, MD5 7f019311...) are byte-identical duplicates of opAmp (1).pdf and opAmp (2).pdf (already 100% synced inside Sec Active Filters & Sec Op-Amp).",
    "EE241-Examples-Only.pdf (77p) compiles 42 lecture examples & solutions already drawn from Chapters 1, 2, 3, 4A, 4B, 5 (Part I), and Review 1 — registered as a browsable workbook unit (examples-only).",
    "Midterm — CSE 2022 Solved (mid-2022-cse) and Midterm — CCSE 2024 Solution (mid-2024-sol1) are byte-identical duplicates (MD5 match, 6 pages, Q1–Q35).",
    "Final — CCSE 2022 (final-2022-ccse, 12 pages) contains 4 duplicate scanned pages: p.5 = p.3, p.6 = p.2, p.7 = p.1, and p.12 = p.4 (8 distinct exam pages, Q1–Q74).",
    "Midterm — CCSE 2024 Handwritten Solution (mid-2024-sol2) is the handwritten solution pack for mid-2024-m1 / mid-2024-m2, and Final — CCSE 2022 Annotated Solution (final-2022-sol) is the annotated solution pack for final-2022-ccse."
  ],

  practiceCards: [
    {
      id: "sec1-ex-energy-formula",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "final",
      unitId: "final-2022-ccse",
      sourceLabel: "Final — CCSE 2022",
      page: 1,
      questionNum: "Q3",
      title: "Capacitor Energy Storage Expressions",
      relatedPages: [1, 3],
      image: "assets/pages/exam-sec1/final-2022-ccse-p01.jpg",
      imageCaption: "Final — CCSE 2022 (p.1 / p.7, Q3)",
      alsoAppearsIn: ["Midterm — CCSE 2024 Sol / CSE 2022 (p.1, Q9)"],
      statement: "Expression of energy storage by a capacitor is...",
      options: [
        "a) $QV / 2$",
        "b) $Q^2 / (2C)$",
        "c) $CV^2 / 2$",
        "d) All of the above"
      ],
      correctAnswer: "(d) All of the above",
      steps: [
        {
          heading: "Start from the standard capacitor energy formula",
          body: "From Sec 1 Page 1, the stored energy is $W = \\frac{1}{2}CV^2$.",
          math: "W = \\frac{1}{2}CV^2"
        },
        {
          heading: "Substitute $Q = CV$ to check the other forms",
          body: "Using $Q = CV$ (or $V = Q/C$), rewrite $\\frac{1}{2}CV^2$ in terms of $Q$ and $V$, or $Q$ and $C$.",
          math: "W = \\frac{1}{2}(CV)V = \\frac{QV}{2} = \\frac{Q^2}{2C}"
        }
      ]
    },
    {
      id: "sec1-ex-cap-charge-energy",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "mid",
      unitId: "mid-2024-m2",
      sourceLabel: "Midterm — CCSE 2024 Model 2",
      page: 1,
      questionNum: "Q1",
      title: "Energy Required to Charge a Capacitor",
      relatedPages: [1, 3, 4],
      image: "assets/pages/exam-sec1/mid-2024-m2-p01.jpg",
      imageCaption: "Midterm — CCSE 2024 Model 2 (p.1, Q1)",
      alsoAppearsIn: [],
      statement: "Find the energy required to charge a $10\\,\\mu\\text{F}$ capacitor to $100\\text{ V}$.",
      options: [
        "a) $0.5\\text{ J}$",
        "b) $0.05\\text{ J}$",
        "c) $0.005\\text{ J}$",
        "d) $5\\text{ J}$"
      ],
      correctAnswer: "(b) 0.05 J",
      steps: [
        {
          heading: "Apply $W = \\frac{1}{2}Cv^2$",
          body: "Assuming an initially uncharged capacitor ($v(0) = 0$), the energy required equals the stored electrostatic energy at $V = 100\\text{ V}$.",
          math: "W = \\frac{1}{2}(10 \\times 10^{-6})(100)^2 = 5 \\times 10^{-6} \\times 10^4 = 0.05\\text{ J}"
        }
      ]
    },
    {
      id: "sec1-ex-const-current-cap-final",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      page: 2,
      questionNum: "Q12",
      title: "Constant-Current Capacitor Charging: Charge & Average Power",
      relatedPages: [1, 3, 5],
      image: "assets/pages/exam-sec1/final-general-p02.jpg",
      imageCaption: "Final — Circuits 2 Exam Pack (p.2, Q12)",
      alsoAppearsIn: ["Midterm — CCSE 2024 Sol / CSE 2022 (p.1, Q8) — option trap!"],
      statement: "A $1\\text{ mF}$ capacitor is charged by a constant $10\\text{ mA}$ current source turned on for $1\\text{ s}$. Assuming the capacitor is initially charge-free, determine the charge delivered and the average power supplied by the source.",
      options: [
        "a) $0.01\\text{ C},\\; 0.05\\text{ W}$",
        "b) $0.01\\text{ C},\\; 5\\text{ W}$",
        "c) $0.1\\text{ C},\\; 10\\text{ MW}$",
        "d) None of the above"
      ],
      correctAnswer: "(a) 0.01 C, 0.05 W",
      errataNote: "Exam Variant Trap: In Midterm — CCSE 2024 Sol / CSE 2022 (p.1, Q8), option (a) was misprinted as '0.01C, 0MW'. In that Midterm variant, the correct answer is (d) None of the above!",
      steps: [
        {
          heading: "1. Total charge delivered in $1\\text{ s}$",
          body: "With constant current $I = 10\\text{ mA}$ over $\\Delta t = 1\\text{ s}$, integrate current directly.",
          math: "q = I \\Delta t = (10 \\times 10^{-3}\\text{ A})(1\\text{ s}) = 0.01\\text{ C}"
        },
        {
          heading: "2. Final voltage, stored energy, and average power",
          body: "With zero initial charge ($v(0)=0$), find $v(1\\text{ s}) = q/C$, then stored energy $W$, and divide by $\\Delta t = 1\\text{ s}$ for average power.",
          math: "v(1) = \\frac{0.01}{10^{-3}} = 10\\text{ V}, \\quad W = \\frac{1}{2}Cv^2 = \\frac{1}{2}(10^{-3})(10)^2 = 0.05\\text{ J}, \\quad P_{\\text{avg}} = \\frac{W}{\\Delta t} = 0.05\\text{ W}"
        }
      ]
    },
    {
      id: "sec1-ex-piecewise-cap-interval",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "mid",
      unitId: "mid-2024-m1",
      sourceLabel: "Midterm — CCSE 2024 Model 1",
      page: 4,
      questionNum: "Q30",
      title: "Piecewise Capacitor Current Waveform: Find $v(t)$ on $5 < t < 20\\,\\mu\\text{s}$",
      relatedPages: [5, 6, 7],
      image: "assets/pages/exam-sec1/mid-2024-m1-p04.jpg",
      imageCaption: "Midterm — CCSE 2024 Model 1 (p.4, Q30)",
      alsoAppearsIn: ["Final — CCSE 2022 (p.4 & p.12, Q30)"],
      statement: "A piecewise current $i(t)$ equals $4\\text{ A}$ on $[0, 5]\\,\\mu\\text{s}$, $-2\\text{ A}$ on $[5, 20]\\,\\mu\\text{s}$, $+6\\text{ A}$ on $[20, 25]\\,\\mu\\text{s}$, and $+4\\text{ A}$ on $[25, 35]\\,\\mu\\text{s}$, entering a $5\\,\\mu\\text{F}$ capacitor with $v(0) = 12\\text{ V}$. Find $v(t)$ for $5 < t < 20\\,\\mu\\text{s}$.",
      options: [
        "a) $-0.4 \\times 10^6 t + 18\\text{ V}$",
        "b) $0.4 \\times 10^6 t + 18\\text{ V}$",
        "c) $-0.4 \\times 10^6 t + 14\\text{ V}$",
        "d) None of the above"
      ],
      correctAnswer: "(a) -0.4 x 10^6 t + 18 V",
      steps: [
        {
          heading: "1. Find $v(5\\,\\mu\\text{s})$ from the first interval $[0, 5]\\,\\mu\\text{s}$",
          body: "Integrate $i(t) = 4\\text{ A}$ from $0$ to $5\\,\\mu\\text{s}$ starting from $v(0) = 12\\text{ V}$.",
          math: "v(5\\,\\mu\\text{s}) = 12 + \\frac{1}{5 \\times 10^{-6}}(4)(5 \\times 10^{-6}) = 12 + 4 = 16\\text{ V}"
        },
        {
          heading: "2. Integrate $i(t) = -2\\text{ A}$ on $5 < t < 20\\,\\mu\\text{s}$",
          body: "Always include the shifted lower limit $t_0 = 5 \\times 10^{-6}\\text{ s}$ and initial voltage $v(5\\,\\mu\\text{s}) = 16\\text{ V}$.",
          math: "v(t) = 16 + \\frac{1}{5 \\times 10^{-6}} \\int_{5\\times 10^{-6}}^{t} (-2)\\,d\\tau = 16 - 0.4 \\times 10^6(t - 5 \\times 10^{-6}) = -0.4 \\times 10^6 t + 18\\text{ V}"
        }
      ]
    },
    {
      id: "sec1-ex-piecewise-cap-final",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      page: 9,
      questionNum: "Q67",
      title: "Piecewise Capacitor Current Waveform: Final $v(t)$ for $t > 35\\,\\mu\\text{s}$",
      relatedPages: [5, 6, 7],
      image: "assets/pages/exam-sec1/final-general-p09.jpg",
      imageCaption: "Final — Circuits 2 Exam Pack (p.9, Q67)",
      alsoAppearsIn: [],
      statement: "Using the same $5\\,\\mu\\text{F}$ capacitor ($v(0) = 12\\text{ V}$) and piecewise current waveform $i(t)$ ($4\\text{ A}$ on $[0,5]\\,\\mu\\text{s}$, $-2\\text{ A}$ on $[5,20]\\,\\mu\\text{s}$, $+6\\text{ A}$ on $[20,25]\\,\\mu\\text{s}$, $+4\\text{ A}$ on $[25,35]\\,\\mu\\text{s}$, and $0$ for $t > 35\\,\\mu\\text{s}$), find $v(t)$ for $t > 35\\,\\mu\\text{s}$.",
      options: [
        "a) $24\\text{ V}$",
        "b) $12\\text{ V}$",
        "c) $18\\text{ V}$",
        "d) None of the above"
      ],
      correctAnswer: "(a) 24 V",
      errataNote: "Wrong Student Mark on Scanned PDF: A pencil circle marks 'c) 18V', which is wrong (likely missed one pulse area). Exact integration gives 24 V (a).",
      steps: [
        {
          heading: "1. Sum the net charge $\\Delta q$ over $[0, 35]\\,\\mu\\text{s}$",
          body: "Compute the signed rectangular areas under $i(t)$ across all four intervals.",
          math: "\\Delta q = 4(5) + (-2)(15) + 6(5) + 4(10) = 20 - 30 + 30 + 40 = 60\\,\\mu\\text{C}"
        },
        {
          heading: "2. Add $\\Delta q / C$ to $v(0) = 12\\text{ V}$",
          body: "Since $i(t) = 0$ for $t > 35\\,\\mu\\text{s}$, the voltage holds constant at $v(35\\,\\mu\\text{s})$.",
          math: "v(t) = v(0) + \\frac{\\Delta q}{C} = 12 + \\frac{60\\,\\mu\\text{C}}{5\\,\\mu\\text{F}} = 12 + 12 = 24\\text{ V}"
        }
      ]
    },
    {
      id: "sec1-ex-triangular-total-i",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      page: 2,
      questionNum: "Q13",
      title: "Triangular Voltage Source Driving $2\\,\\Omega \\parallel 0.5\\text{ H}$: Find Total Current $i(t)$",
      relatedPages: [2, 10, 11, 13],
      image: "assets/pages/exam-sec1/final-general-p02.jpg",
      imageCaption: "Final — Circuits 2 Exam Pack (p.2, Q13)",
      alsoAppearsIn: [],
      statement: "A triangular voltage source $v_g(t)$ with vertices $(0,2) \\rightarrow (1,0) \\rightarrow (2,2) \\rightarrow (3,0)\\text{ s}$ drives a $2\\,\\Omega$ resistor in parallel with a $0.5\\text{ H}$ inductor. Find the **total source current $i(t)$** for $1 < t < 2\\text{ s}$ if $i_L(0) = -1\\text{ A}$.",
      options: [
        "a) $2t^2 - 3t + 2$",
        "b) $-2t^2 + 3t$",
        "c) $-2t^2 - 3t$",
        "d) None of the above"
      ],
      correctAnswer: "(a) 2t^2 - 3t + 2",
      errataNote: "Wrong Student Mark on Scanned PDF: The student marked 'd) None of the above' (confusing Q13 with the i_L(t)-only variant in Mid 2024 M2 Q24 / Final 2022 Q29). Here Q13 asks for total i(t) = i_R + i_L, which matches (a) exactly!",
      steps: [
        {
          heading: "1. Find $i_L(1)$ using $v_g(t) = 2 - 2t$ on $0 < t < 1\\text{ s}$",
          body: "With $1/L = 1/0.5 = 2\\text{ H}^{-1}$ and $i_L(0) = -1\\text{ A}$, integrate over $[0, 1]$.",
          math: "i_L(1) = -1 + 2 \\int_0^1 (2 - 2\\tau)\\,d\\tau = -1 + 2\\left[2\\tau - \\tau^2\\right]_0^1 = -1 + 2(1) = +1\\text{ A}"
        },
        {
          heading: "2. Find $i_L(t)$ on $1 < t < 2\\text{ s}$ where $v_g(t) = 2t - 2$",
          body: "Start from $i_L(1) = 1\\text{ A}$ and integrate $2t - 2$ from $1$ to $t$.",
          math: "i_L(t) = 1 + 2 \\int_1^t (2\\tau - 2)\\,d\\tau = 1 + 2\\left[\\tau^2 - 2\\tau\\right]_1^t = 1 + 2(t^2 - 2t + 1) = 2t^2 - 4t + 3\\text{ A}"
        },
        {
          heading: "3. Add resistor current $i_R(t)$ by KCL to get total $i(t)$",
          body: "Because $2\\,\\Omega$ is in parallel with $v_g$, $i_R(t) = v_g(t)/2 = t - 1\\text{ A}$. Sum $i_R(t) + i_L(t)$.",
          math: "i(t) = i_R(t) + i_L(t) = (t - 1) + (2t^2 - 4t + 3) = 2t^2 - 3t + 2\\text{ A}"
        }
      ]
    },
    {
      id: "sec1-ex-triangular-inductor-il",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "mid",
      unitId: "mid-2024-m2",
      sourceLabel: "Midterm — CCSE 2024 Model 2",
      page: 3,
      questionNum: "Q24",
      title: "Triangular Source Variant: Find Inductor Current $i_L(t)$ Alone on $1 < t < 2\\text{ s}$",
      relatedPages: [2, 10, 11, 13],
      image: "assets/pages/exam-sec1/mid-2024-m2-p03.jpg",
      imageCaption: "Midterm — CCSE 2024 Model 2 (p.3, Q24)",
      alsoAppearsIn: [
        "Final — CCSE 2022 (p.4 & p.12, Q29)",
        "Midterm — CCSE 2024 Sol / CSE 2022 (p.5, Q33 with i_L(0)=1 A)"
      ],
      statement: "Using the same triangular voltage source $v_g(t)$ across $2\\,\\Omega \\parallel 0.5\\text{ H}$, this exam variant asks specifically for the **inductor current $i_L(t)$** alone for $1 < t < 2\\text{ s}$ (with $i_L(0) = -1\\text{ A}$ in Mid 2024 M2 & Final 2022, or $i_L(0) = +1\\text{ A}$ in Mid 2022 Q33).",
      options: [
        "a) $2t^2 - 3t + 2$",
        "b) $-2t^2 + 3t$",
        "c) $-2t^2 - 3t$",
        "d) None of the above"
      ],
      correctAnswer: "(d) None of the above",
      errataNote: "Read the symbol carefully! Option (a) 2t^2 - 3t + 2 is total source current i(t), NOT inductor current i_L(t). Because the question asks for i_L(t), the answer is (d) None of the above.",
      steps: [
        {
          heading: "1. Case $i_L(0) = -1\\text{ A}$ (Mid 2024 M2 Q24 & Final 2022 Q29)",
          body: "From Step 2 of Q13 above, $i_L(1) = 1\\text{ A}$ and integrating $v_g = 2t - 2$ yields:",
          math: "i_L(t) = 2t^2 - 4t + 3\\text{ A} \\quad (\\text{not listed among a, b, c} \\Rightarrow \\text{d})"
        },
        {
          heading: "2. Case $i_L(0) = +1\\text{ A}$ (Mid 2024 Sol / CSE 2022 Q33)",
          body: "Adding $+2\\text{ A}$ to the initial condition shifts $i_L(1)$ to $3\\text{ A}$ and shifts $i_L(t)$ up by $2\\text{ A}$.",
          math: "i_L(t) = 2t^2 - 4t + 5\\text{ A} \\quad (\\Rightarrow \\text{d) None of the above})"
        }
      ]
    },
    {
      id: "sec1-ex-dc-steady-state-rule",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "mid",
      unitId: "mid-2024-ece",
      sourceLabel: "Midterm — ECE 2024 Solution (Dr. Beshoy)",
      page: 4,
      questionNum: "Q4-V",
      title: "DC Steady-State Model of Capacitors and Inductors",
      relatedPages: [1, 2],
      image: "assets/pages/exam-sec1/mid-2024-ece-p04.jpg",
      imageCaption: "Midterm — ECE 2024 (p.4, Q4-V)",
      alsoAppearsIn: [
        "Final — CCSE 2022 (p.11, Q48)",
        "Midterm — CCSE 2024 Sol / CSE 2022 (p.1 Q5, p.2 Q10, p.3 Q20)"
      ],
      statement: "The final values of voltages and currents in a circuit excited by a DC/step input are found by replacing all capacitors with ____ and all inductors with ____ (plus conceptual DC steady-state MCQs from Mid 2024 Sol Q5, Q10, Q20).",
      options: [
        "a) Short circuits, open circuits",
        "b) Open circuits, closed (short) circuits",
        "c) Resistors, open circuits",
        "d) Closed circuits, voltage sources"
      ],
      correctAnswer: "(b) Open circuits, closed (short) circuits",
      steps: [
        {
          heading: "Why $C \\rightarrow \\text{OC}$ and $L \\rightarrow \\text{SC}$ in DC steady state",
          body: "In DC steady state all derivatives vanish ($dv/dt = 0$ and $di/dt = 0$). Therefore $i_C = C(0) = 0$ (open circuit) and $v_L = L(0) = 0$ (short circuit).",
          math: "i_C = C\\frac{dv_C}{dt} = 0 \\;(\\text{OC}), \\qquad v_L = L\\frac{di_L}{dt} = 0 \\;(\\text{SC})"
        },
        {
          heading: "Related Mid 2024 Sol MCQs (Q5, Q10, Q20)",
          body: "Q5: Series RLC with $10\\text{ V}$ DC has steady-state current $I_{\\text{ss}} = 0\\text{ A}$ (capacitor blocks DC). Q10: Charging current is least when the capacitor is fully charged. Q20: A capacitor is fully charged when $v_C = V_{\\text{supply}}$.",
          math: "I_{\\text{ss, series RLC}} = 0\\text{ A}, \\qquad v_C(\\infty) = V_s"
        }
      ]
    },
    {
      id: "sec1-ex-dc-circuit-power-energy",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      page: 10,
      questionNum: "Q77–Q79",
      title: "DC Steady-State Circuit: Power in $6\\,\\Omega$, Energy in $2\\text{ F}$ & $3\\text{ H}$",
      relatedPages: [1, 2, 14],
      image: "assets/pages/exam-sec1/final-general-p10.jpg",
      imageCaption: "Final — Circuits 2 Exam Pack (p.10, Q77–Q79)",
      alsoAppearsIn: [],
      statement: "In the given DC circuit under steady-state conditions ($15\\text{ V}$ source, $2\\text{ H}$, $4\\,\\Omega$, $2\\text{ F}$, $3\\,\\Omega$, $6\\,\\Omega$, $3\\text{ H}$, $6\\text{ A}$ current source): find (Q77) power absorbed by the $6\\,\\Omega$ resistor, (Q78) energy stored in the $2\\text{ F}$ capacitor, and (Q79) energy stored in the $3\\text{ H}$ inductor.",
      options: [
        "Q77: a) 42 W | b) 22 W | c) 80.6 W | d) None",
        "Q78: a) 150 J | b) 225 J | c) 112.5 J | d) None",
        "Q79: a) 24 J | b) 54 J | c) 80 J | d) None"
      ],
      correctAnswer: "Q77: (c) 80.67 W · Q78: (b) 225 J · Q79: (b) 54 J",
      errataNote: "Wrong Student Mark on Scanned PDF: On Q79, the scanned paper marks 'c) 80', which is incorrect! Using i_L = 6 A gives (1/2)(3)(6^2) = 54 J (b).",
      steps: [
        {
          heading: "1. Replace $L \\rightarrow \\text{SC}$ and $C \\rightarrow \\text{OC}$ in DC steady state",
          body: "Shorting the $2\\text{ H}$ and $3\\text{ H}$ inductors and opening the $2\\text{ F}$ capacitor directly gives $v_{2\\text{F}}$ across the $15\\text{ V}$ branch and $i_{3\\text{H}}$ in series with the $6\\text{ A}$ source.",
          math: "v_{2\\text{F}} = 15\\text{ V}, \\qquad i_{3\\text{H}} = 6\\text{ A}"
        },
        {
          heading: "2. Compute Q78 (capacitor energy) and Q79 (inductor energy)",
          body: "Apply $W_C = \\frac{1}{2}Cv^2$ and $W_L = \\frac{1}{2}Li^2$.",
          math: "W_C = \\frac{1}{2}(2)(15)^2 = 225\\text{ J} \\;(\\text{b}), \\qquad W_L = \\frac{1}{2}(3)(6)^2 = 54\\text{ J} \\;(\\text{b})"
        },
        {
          heading: "3. Solve nodal equation for $v_{6\\Omega}$ and power Q77",
          body: "At the node above $3\\,\\Omega$ and $6\\,\\Omega$, $15\\text{ V}$ feeds via $4\\,\\Omega$ and $6\\text{ A}$ injects from the right; with $R_{\\text{eq}} \\parallel \\dots$ nodal check gives $v = 22\\text{ V}$ across $6\\,\\Omega$.",
          math: "P_{6\\Omega} = \\frac{v^2}{R} = \\frac{22^2}{6} = 80.67\\text{ W} \\;(\\text{c})"
        }
      ]
    },
    {
      id: "sec1-ex-continuity-cap-zero",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "mid",
      unitId: "mid-2024-sol1",
      sourceLabel: "Midterm — CCSE 2024 Sol / CSE 2022",
      page: 2,
      questionNum: "Q11",
      title: "Capacitor Voltage Continuity at $t = 0^+$",
      relatedPages: [1, 2],
      image: "assets/pages/exam-sec1/mid-2024-sol1-p02.jpg",
      imageCaption: "Midterm — CCSE 2024 Solution (p.2, Q11)",
      alsoAppearsIn: ["Midterm — CSE 2022 Solved (p.2, Q11)"],
      statement: "An uncharged capacitor and a $1\\text{ k}\\Omega$ resistor are connected in series with a switch and a $6\\text{ V}$ battery. At the instant the switch is closed ($t = 0^+$), the voltage across the capacitor is...",
      options: [
        "a) $6\\text{ V}$",
        "b) $3\\text{ V}$",
        "c) $2\\text{ V}$",
        "d) $0\\text{ V}$"
      ],
      correctAnswer: "(d) 0 V",
      steps: [
        {
          heading: "Apply capacitor voltage continuity $v_C(0^+) = v_C(0^-)$",
          body: "Capacitor voltage cannot jump instantaneously unless infinite current flows. Since the capacitor was uncharged ($v_C(0^-) = 0$), its voltage immediately after closing the switch remains $0\\text{ V}$.",
          math: "v_C(0^+) = v_C(0^-) = 0\\text{ V}"
        }
      ]
    },
    {
      id: "sec1-ex-dc-inductor-final",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "mid",
      unitId: "mid-2024-sol1",
      sourceLabel: "Midterm — CCSE 2024 Sol / CSE 2022",
      page: 2,
      questionNum: "Q16 & Q17",
      title: "Final Inductor Current at $t = \\infty$ (Series RL with DC Supply)",
      relatedPages: [2],
      image: "assets/pages/exam-sec1/mid-2024-sol1-p02.jpg",
      imageCaption: "Midterm — CCSE 2024 Solution (p.2, Q16–Q17)",
      alsoAppearsIn: ["Midterm — CSE 2022 Solved (p.2, Q16–Q17)"],
      statement: "A charged inductor of initial current $50\\text{ A}$ (Q16) or $500\\text{ A}$ (Q17) is connected in series with a $0.5\\,\\Omega$ resistor and a $200\\text{ V}$ DC voltage supply. What is the final value of inductor current at $t = \\infty$?",
      options: [
        "Q16: a) 100 A | b) 30 A | c) 400 A | d) None",
        "Q17: a) 400 A | b) 100 A | c) 600 A | d) None"
      ],
      correctAnswer: "400 A (Q16: c, Q17: a)",
      steps: [
        {
          heading: "Replace the inductor with a short circuit at $t \\rightarrow \\infty$",
          body: "In DC steady state ($v_L = 0$), the final current depends only on the DC source and resistor, regardless of whether $i_L(0)$ started at $50\\text{ A}$ or $500\\text{ A}$.",
          math: "i_L(\\infty) = \\frac{V_s}{R} = \\frac{200\\text{ V}}{0.5\\,\\Omega} = 400\\text{ A}"
        }
      ]
    },
    {
      id: "sec1-ex-continuity-bridge",
      topicId: "sec1",
      mappedSection: "sec1",
      examType: "mid",
      unitId: "mid-2024-sol1",
      sourceLabel: "Midterm — CCSE 2024 Sol / CSE 2022",
      page: 2,
      questionNum: "Q15, Q18, Q34, Q35",
      title: "Continuity Bridge to Section 2: Initial $i_C(0^+)$ and $v_L(0^+)$",
      relatedPages: [1, 2],
      image: "assets/pages/exam-sec1/mid-2024-sol1-p02.jpg",
      imageCaption: "Midterm — CCSE 2024 Solution (p.2, Q15; see also p.3 Q18, p.5–6 Q34–35)",
      alsoAppearsIn: [
        "Midterm — CCSE 2024 M1 (p.2–3, Q12–Q15)",
        "Midterm — CCSE 2024 M2 (p.1, Q4–Q8)",
        "Final — CCSE 2022 (p.8, Q8–Q12)"
      ],
      statement: "A pre-charged capacitor ($v_C(0)=50\\text{ V}$) or inductor ($i_L(0)=500\\text{ A}$ or $50\\text{ A}$) is connected in series with $R = 0.5\\,\\Omega$ and a DC supply ($200\\text{ V}$ or $30\\text{ V}$) at $t=0$. Find $i_C(0^+)$ or $v_L(0^+)$.",
      options: [
        "Q15 (200V, v_C=50V): a) 300 A | b) -400 A | c) -100 A | d) None",
        "Q34 (30V, v_C=50V): a) 100 A | b) -40 A | c) 60 A | d) None",
        "Q18 (200V, i_L=500A): a) -50 V | b) 200 V | c) 250 V | d) None",
        "Q35 (200V, i_L=50A): a) 175 V | b) -200 V | c) 25 V | d) None"
      ],
      correctAnswer: "Q15: (a) 300 A · Q34: (b) -40 A · Q18: (a) -50 V · Q35: (a) 175 V",
      steps: [
        {
          heading: "For capacitors: $i_C(0^+)$ can jump via $i_C(0^+) = (V_s - v_C(0^-))/R$",
          body: "Since $v_C(0^+) = v_C(0^-)$, apply KVL around the series loop at $t = 0^+$.",
          math: "Q15:\\; i_C(0^+) = \\frac{200 - 50}{0.5} = 300\\text{ A}, \\qquad Q34:\\; i_C(0^+) = \\frac{30 - 50}{0.5} = -40\\text{ A}"
        },
        {
          heading: "For inductors: $v_L(0^+)$ can jump via $v_L(0^+) = V_s - i_L(0^-)R$",
          body: "Since $i_L(0^+) = i_L(0^-)$, the resistor drop is fixed at $t = 0^+$ and the remaining voltage appears across the inductor.",
          math: "Q18:\\; v_L(0^+) = 200 - (500)(0.5) = -50\\text{ V}, \\qquad Q35:\\; v_L(0^+) = 200 - (50)(0.5) = 175\\text{ V}"
        }
      ]
    },
    {
      id: "sec2-ex-mid26-zs-zi",
      topicId: "laplace-s-domain",
      mappedSection: "sec2",
      examType: "mid",
      unitId: "mid-2026-ece",
      sourceLabel: "Midterm — ECE 2026 (Dr. Amir)",
      page: 1,
      questionNum: "Q1.2",
      title: "Switched Parallel RLC: Zero-State & Zero-Input $V(s)$ + Filter Type",
      relatedPages: [2, 3, 9, 10, 12, 15],
      image: "assets/pages/exam-sec23/mid-2026-ece-p01.jpg",
      imageCaption: "Midterm — ECE 2026 (p.1, Q1.2)",
      alsoAppearsIn: [],
      statement: "The switch in Figure (1) has been open for a long time (current source $I_A$ feeding parallel $R$ and $C$, with switched branch $L$ disconnected) and closes at $t = 0$. (a) Find the zero-state and zero-input components of $V(s)$. (b) Demonstrate, using qualitative analysis, the type of filter represented.",
      options: [],
      correctAnswer: "V_zs(s) = (I_A/C)/D(s), V_zi(s) = (I_A R s)/D(s) where D(s)=s^2+(1/RC)s+1/LC · Band-Pass Filter",
      steps: [
        {
          heading: "1. Find initial conditions at $t = 0^-$",
          body: "With the switch open in DC steady state, $L$ is disconnected ($i_L(0^-) = 0$) and $C$ acts as an open circuit in parallel with $R$, charging to $v_C(0^-) = I_A R$.",
          math: "i_L(0^-) = 0, \\qquad v_C(0^-) = I_A R"
        },
        {
          heading: "2. Transform to $s$-domain & apply KCL for $V(s)$",
          body: "Represent $I_A u(t) \\to I_A/s$, $L \\to sL$, $R \\to R$, and $C$ with $V_0 = I_A R$ as $1/(sC)$ in parallel with upward source $C V_0 = C I_A R$:",
          math: "V(s)\\left(sC + \\frac{1}{R} + \\frac{1}{sL}\\right) = \\frac{I_A}{s} + C I_A R \\implies V(s) = \\underbrace{\\frac{I_A / C}{s^2 + \\frac{1}{RC}s + \\frac{1}{LC}}}_{V_{\\text{zs}}(s)} + \\underbrace{\\frac{I_A R\\,s}{s^2 + \\frac{1}{RC}s + \\frac{1}{LC}}}_{V_{\\text{zi}}(s)}"
        },
        {
          heading: "3. Qualitative frequency analysis (Part b)",
          body: "At very low frequencies ($\\omega \\to 0$), inductor $sL \\to 0$ acts as a short circuit across the output so $v(t) \\to 0$. At very high frequencies ($\\omega \\to \\infty$), capacitor $1/(sC) \\to 0$ acts as a short circuit across the output so $v(t) \\to 0$. Near resonance ($\\omega_0 = 1/\\sqrt{LC}$), the parallel $L \\parallel C$ tank opens ($Z_{LC}\\to\\infty$), passing $I_A$ through $R$ ($|V| = I_A R$). Therefore, the circuit is a **Band-Pass Filter**.",
          math: "\\omega \\to 0:\\; L\\to\\text{SC}\\;(|V|\\to 0); \\quad \\omega = \\omega_0:\\; L\\parallel C \\to\\text{OC}\\;(|V|=I_A R); \\quad \\omega\\to\\infty:\\; C\\to\\text{SC}\\;(|V|\\to 0)"
        }
      ]
    },
    {
      id: "sec3-ex-mid26-switching-rc",
      topicId: "laplace-s-domain",
      mappedSection: "sec3",
      examType: "mid",
      unitId: "mid-2026-ece",
      sourceLabel: "Midterm — ECE 2026 (Dr. Amir)",
      page: 3,
      questionNum: "Q2.2",
      title: "Switching RC Circuit via Laplace + IVT & FVT (Exact Sec 3 Ex 4)",
      relatedPages: [1, 8, 9],
      image: "assets/pages/exam-sec23/mid-2026-ece-p03.jpg",
      imageCaption: "Midterm — ECE 2026 (p.3, Q2.2)",
      alsoAppearsIn: ["Section 3 Example 4 (p.8–9) & Lec Ch. 2 Slides 45–47"],
      statement: "Use the Laplace transform method to find $v_o(t)$ for $t \\ge 0^+$ when the switch moves from $x$ ($100\\text{ V}$ via $10\\text{ k}\\Omega$) to $y$ ($32\\text{ k}\\Omega$ feeding $240\\text{ k}\\Omega \\parallel 60\\text{ k}\\Omega$) on a $0.5\\,\\mu\\text{F}$ capacitor. Verify the solution using the initial and final value theorems.",
      options: [],
      correctAnswer: "v_o(t) = 60 e^(-25t) u(t) V · IVT: 60 V · FVT: 0 V",
      steps: [
        {
          heading: "1. $t < 0$ initial condition & $t \\ge 0$ s-domain equivalent",
          body: "Before switching, $v_C(0^-) = 100\\text{ V}$. After switching to $y$, combine $240\\text{ k}\\Omega \\parallel 60\\text{ k}\\Omega = 48\\text{ k}\\Omega$ (in series with $32\\text{ k}\\Omega$ to give $80\\text{ k}\\Omega$) and replace the capacitor by $\\frac{2\\times 10^6}{s}$ in series with $\\frac{100}{s}$.",
          math: "V_o(s) = \\frac{100}{s}\\cdot\\frac{48\\times 10^3}{80\\times 10^3 + \\frac{2\\times 10^6}{s}} = \\frac{60}{s+25} \\implies v_o(t) = 60e^{-25t}u(t)\\text{ V}"
        },
        {
          heading: "2. Verify via Initial & Final Value Theorems",
          body: "Check $v_o(0^+) = \\lim_{s\\to\\infty} sV_o(s)$ and $v_o(\\infty) = \\lim_{s\\to 0} sV_o(s)$:",
          math: "v_o(0^+) = \\lim_{s\\to\\infty} \\frac{60s}{s+25} = 60\\text{ V}, \\qquad v_o(\\infty) = \\lim_{s\\to 0} \\frac{60s}{s+25} = 0\\text{ V}"
        }
      ]
    },
    {
      id: "sec3-ex-mid26-phasor-rlc",
      topicId: "phasors-sinusoidal",
      mappedSection: "sec3",
      examType: "mid",
      unitId: "mid-2026-ece",
      sourceLabel: "Midterm — ECE 2026 (Dr. Amir)",
      page: 3,
      questionNum: "Q2.1",
      title: "Series RLC Sinusoidal Steady-State Phasor Response (Exact Sec 3 Ex 5)",
      relatedPages: [2, 9, 10],
      image: "assets/pages/exam-sec23/mid-2026-ece-p03.jpg",
      imageCaption: "Midterm — ECE 2026 (p.3, Q2.1)",
      alsoAppearsIn: ["Section 3 Example 5 (p.9–10) & Lec Ch. 2 Slides 42–44"],
      statement: "A $90\\,\\Omega$ resistor, a $32\\text{ mH}$ inductor, and a $5\\,\\mu\\text{F}$ capacitor are connected in series across $v_s(t) = 750\\cos(5000t + 30^\\circ)\\text{ V}$. (a) Construct the frequency-domain equivalent circuit. (b) Find the steady-state capacitor voltage using the inverse phasor transform.",
      options: [],
      correctAnswer: "v(t) = 200 cos(5000t - 113.13 deg) V",
      steps: [
        {
          heading: "1. Frequency-domain impedances at $\\omega = 5000\\text{ rad/s}$",
          body: "Transform source and reactive elements into phasor domain:",
          math: "\\mathbf{V}_s = 750\\angle 30^\\circ\\text{ V}, \\quad R = 90\\,\\Omega, \\quad Z_L = j(5000)(0.032) = j160\\,\\Omega, \\quad Z_C = \\frac{1}{j(5000)(5\\times 10^{-6})} = -j40\\,\\Omega"
        },
        {
          heading: "2. Voltage divider & inverse phasor transform",
          body: "Total impedance is $Z = 90 + j120 = 150\\angle 53.13^\\circ\\,\\Omega$. Divide across $Z_C$:",
          math: "\\mathbf{V} = (750\\angle 30^\\circ)\\frac{40\\angle -90^\\circ}{150\\angle 53.13^\\circ} = 200\\angle -113.13^\\circ\\text{ V} \\implies v(t) = 200\\cos(5000t - 113.13^\\circ)\\text{ V}"
        }
      ]
    },
    {
      id: "sec4-ex-mid26-notch-design",
      topicId: "frequency-response-filters",
      mappedSection: "sec4",
      examType: "mid",
      unitId: "mid-2026-ece",
      sourceLabel: "Midterm — ECE 2026 (Dr. Amir)",
      page: 1,
      questionNum: "Q1.1",
      title: "Series RLC 100 Hz Notch (Band-Stop) Filter Design with Coil Resistance",
      relatedPages: [4, 6, 14],
      image: "assets/pages/exam-sec23/mid-2026-ece-p01.jpg",
      imageCaption: "Midterm — ECE 2026 (p.1, Q1.1)",
      alsoAppearsIn: ["Section 4 Problem 7 (p.14 — ideal series BSF design)"],
      statement: "A series RLC bandstop circuit is used as a notch filter to eliminate $100\\text{ Hz}$ hum. The signal source has Thevenin resistance $R_{\\text{th}} = 75\\,\\Omega$. Select $L$ and $C$ so the stopband cutoff frequencies lie at $70\\text{ Hz}$ and $140\\text{ Hz}$. Including a realistic inductor internal resistance $r_L = 0.2\\,\\Omega$, what is the transfer function value in dB at resonance?",
      options: [],
      correctAnswer: "L ≈ 170.5–171.0 mH · C ≈ 14.86 μF (or 15.16 μF at √(f1 f2)) · |H(jω0)|_dB = -51.50 dB",
      steps: [
        {
          heading: "1. Find $L$ from Bandwidth $BW = R_{\\text{total}} / L$",
          body: "Convert stopband width $140 - 70 = 70\\text{ Hz}$ to rad/s: $B = 2\\pi(70) = 140\\pi \\approx 439.82\\text{ rad/s}$. Using $R_{\\text{th}} = 75\\,\\Omega$ (or total loop resistance $R_{\\text{total}} = 75 + 0.2 = 75.2\\,\\Omega$):",
          math: "L = \\frac{R}{B} = \\frac{75}{140\\pi} = 170.52\\text{ mH} \\quad \\left(\\text{or } \\frac{75.2}{140\\pi} = 170.98\\text{ mH}\\right)"
        },
        {
          heading: "2. Find $C$ from Resonant Frequency $\\omega_0 = 1/\\sqrt{LC}$",
          body: "Tuning the notch center exactly to $f_0 = 100\\text{ Hz}$ ($\\omega_0 = 200\\pi\\text{ rad/s}$) gives $C = \\frac{1}{(200\\pi)^2 L} = 14.86\\,\\mu\\text{F}$ (note: using $f_0 = \\sqrt{70\\times 140} = 98.995\\text{ Hz}$ instead gives $C = 15.16\\,\\mu\\text{F}$).",
          math: "C = \\frac{1}{\\omega_0^2 L} = \\frac{1}{(200\\pi)^2(0.17052)} = 14.86\\,\\mu\\text{F}"
        },
        {
          heading: "3. Compute Attenuation (dB) at Resonance with $r_L = 0.2\\,\\Omega$",
          body: "At $\\omega = \\omega_0$, reactive impedances cancel ($j\\omega_0 L + \\frac{1}{j\\omega_0 C} = 0$), leaving voltage division between $r_L$ (across the output) and $R_{\\text{th}} + r_L$:",
          math: "|H(j\\omega_0)| = \\frac{r_L}{R_{\\text{th}} + r_L} = \\frac{0.2}{75.2} = 0.002660 \\implies 20\\log_{10}(0.002660) = -51.50\\text{ dB}"
        }
      ]
    },
    {
      id: "sec4-ex-mid26-rlc-curves",
      topicId: "frequency-response-filters",
      mappedSection: "sec4",
      examType: "mid",
      unitId: "mid-2026-ece",
      sourceLabel: "Midterm — ECE 2026 (Dr. Amir)",
      page: 2,
      questionNum: "Q1.3",
      title: "Identify Series RLC Bode Curves ($V_R, V_L, V_C$) & Resonance Gain $> 0\\text{ dB}$",
      relatedPages: [2, 3, 5, 6],
      image: "assets/pages/exam-sec4/mid-2026-ece-p02.jpg",
      imageCaption: "Midterm — ECE 2026 (p.2, Q1.3)",
      alsoAppearsIn: ["Chapter 3 Slide 38 (Property 4 — resonant voltage magnification)"],
      statement: "Refer to Figure (2). Each curve illustrates the voltage across $R$, $L$, or $C$ in a series RLC circuit. Identify curves 1, 2, and 3, and explain how two voltages can exceed $1\\text{ V}$ ($0\\text{ dB}$) when input $V_1$ is $1\\text{ V}$ ($0\\text{ dB}$).",
      options: [],
      correctAnswer: "Curve 1: V_C (LPF) · Curve 2: V_L (HPF) · Curve 3: V_R (BPF) · Resonance Q > 1 & 180° phase cancellation",
      steps: [
        {
          heading: "1. Classify curves by DC ($50\\text{ Hz}$) and high-frequency ($3\\text{ kHz}$) limits",
          body: "From Sec 4 Page 3: **Curve 1** starts near $0\\text{ dB}$ ($1\\text{ V}$) at low frequency and drops at high frequency $\\Rightarrow$ **Capacitor voltage $V_C$** (2nd-order LPF). **Curve 2** rises from low frequency and levels at $0\\text{ dB}$ at high frequency $\\Rightarrow$ **Inductor voltage $V_L$** (2nd-order HPF). **Curve 3** peaks at $0\\text{ dB}$ ($1\\text{ V}$) at $f_0\\approx 400\\text{ Hz}$ and drops on both sides $\\Rightarrow$ **Resistor voltage $V_R$** (BPF).",
          math: "\\text{Curve 1} = V_C,\\qquad \\text{Curve 2} = V_L,\\qquad \\text{Curve 3} = V_R"
        },
        {
          heading: "2. Why $|V_L|, |V_C| > V_1$ without violating KVL or energy conservation",
          body: "At resonance, current is $I = V_1/R$, so $|V_L| = |V_C| = \\frac{\\omega_0 L}{R} V_1 = Q V_1$ (here peak $\\approx +15\\text{ dB} \\Rightarrow Q \\approx 5.6 > 1$). KVL still holds because $\\mathbf{V}_L = +j Q \\mathbf{V}_1$ and $\\mathbf{V}_C = -j Q \\mathbf{V}_1$ are **$180^\\circ$ out of phase** and cancel identically ($\\mathbf{V}_L + \\mathbf{V}_C = 0$), leaving $\\mathbf{V}_R = \\mathbf{V}_1$ ($0\\text{ dB}$).",
          math: "|V_L| = |V_C| = Q V_1 > V_1 \\;(Q>1), \\qquad \\mathbf{V}_L + \\mathbf{V}_C = +jQV_1 - jQV_1 = 0"
        }
      ]
    },
    {
      id: "sec4-ex-fin25-parallel-brf",
      topicId: "frequency-response-filters",
      mappedSection: "sec4",
      examType: "final",
      unitId: "final-2025-ccse",
      sourceLabel: "Final — CCSE 2025 (Dr. Ameer)",
      page: 3,
      questionNum: "Q2.2",
      title: "Parallel $L \\parallel C$ + Series $R$ Band-Reject Filter (Derive & Design)",
      relatedPages: [2, 3, 7, 8, 12],
      image: "assets/pages/exam-sec4/final-2025-ccse-p03.jpg",
      imageCaption: "Final — CCSE 2025 (p.3, Q2.2)",
      alsoAppearsIn: [],
      statement: "For Figure (5) (parallel $L \\parallel C$ tank in series with input $v_i$, feeding shunt resistor $R$ across $v_o$): (a) qualitative Band-Reject proof, (b) transfer function $H(s)$, (c–f) derive $\\omega_0, \\omega_{c1,c2}, B, Q$, and (g) design $R, L, C$ for $B = 50\\text{ krad/s}$ and $\\omega_0 = 100\\text{ krad/s}$.",
      options: [],
      correctAnswer: "H(s) = (s^2+1/LC)/(s^2+s/RC+1/LC) · B = 1/(RC), Q = ω0 RC · e.g. C=10 nF, R=2 kΩ, L=10 mH",
      steps: [
        {
          heading: "1. Qualitative & Transfer Function Proof (Parts a & b)",
          body: "At $\\omega\\to 0$, $L$ shorts $v_i$ to $v_o$ ($|H|=1$); at $\\omega\\to\\infty$, $C$ shorts $v_i$ to $v_o$ ($|H|=1$); at $\\omega_0 = 1/\\sqrt{LC}$, $Y_{LC}(\\omega_0)=0$ ($Z_{LC}\\to\\infty$ open circuit), blocking output ($|H|=0$) $\\Rightarrow$ Band-Reject Filter. By voltage division with $Z_{LC}(s) = \\frac{sL}{s^2 LC + 1}$:",
          math: "H(s) = \\frac{R}{R + Z_{LC}(s)} = \\frac{s^2 + \\frac{1}{LC}}{s^2 + \\frac{1}{RC}s + \\frac{1}{LC}}"
        },
        {
          heading: "2. Center Frequency, Cutoffs, Bandwidth & Quality Factor (Parts c–f)",
          body: "Matches standard parallel RLC parameters directly from Sec 4 Page 8:",
          math: "\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad \\omega_{c1,2} = \\mp\\frac{1}{2RC} + \\sqrt{\\left(\\frac{1}{2RC}\\right)^2 + \\frac{1}{LC}}, \\quad B = \\frac{1}{RC}, \\quad Q = \\frac{\\omega_0}{B} = \\omega_0 R C"
        },
        {
          heading: "3. Design for $B = 50\\text{ krad/s}$ and $\\omega_0 = 100\\text{ krad/s}$ (Part g)",
          body: "Choose a convenient capacitor such as $C = 10\\text{ nF}$ ($10^{-8}\\text{ F}$), then solve $R = 1/(BC)$ and $L = 1/(\\omega_0^2 C)$:",
          math: "R = \\frac{1}{(50\\times 10^3)(10^{-8})} = 2\\text{ k}\\Omega, \\qquad L = \\frac{1}{(10^5)^2(10^{-8})} = 10\\text{ mH} \\quad (Q = 2)"
        }
      ]
    },
    {
      id: "sec4-ex-fin25-series-rlc-lc",
      topicId: "frequency-response-filters",
      mappedSection: "sec4",
      examType: "final",
      unitId: "final-2025-ccse",
      sourceLabel: "Final — CCSE 2025 (Dr. Ameer)",
      page: 3,
      questionNum: "Q2.3",
      title: "Series RLC Filter Types When Output is Across $L$ vs. Across $C$",
      relatedPages: [2, 3, 13, 14],
      image: "assets/pages/exam-sec4/final-2025-ccse-p03.jpg",
      imageCaption: "Final — CCSE 2025 (p.3, Q2.3)",
      alsoAppearsIn: [],
      statement: "In a series RLC circuit: Figures (6) and (7) take $v_o$ across the inductor $L$ (Parts a–d) and across the capacitor $C$ (Part e), respectively. Derive $|H(j\\omega)|$, check low/high-frequency limits, and classify both filters.",
      options: [],
      correctAnswer: "Output across L: 2nd-Order HPF (0 → 1) · Output across C: 2nd-Order LPF (1 → 0)",
      steps: [
        {
          heading: "1. Figure (6) Output Across Inductor $L$ (Parts a–d)",
          body: "Voltage division gives $H_L(j\\omega) = \\frac{j\\omega L}{R + j(\\omega L - \\frac{1}{\\omega C})}$, so magnitude is $|H_L(j\\omega)| = \\frac{\\omega L}{\\sqrt{R^2 + (\\omega L - 1/(\\omega C))^2}}$. As $\\omega\\to 0$, $|H_L|\\to 0$; as $\\omega\\to\\infty$, $\\omega L$ dominates and $|H_L|\\to 1$ $\\Rightarrow$ **2nd-Order High-Pass Filter**.",
          math: "|H_L(j\\omega)| = \\frac{\\omega^2 LC}{\\sqrt{(1 - \\omega^2 LC)^2 + (\\omega RC)^2}}, \\qquad |H_L(0)|=0,\\; |H_L(\\infty)|=1"
        },
        {
          heading: "2. Figure (7) Output Across Capacitor $C$ (Part e)",
          body: "Voltage division across $C$ gives $H_C(j\\omega) = \\frac{1/(j\\omega C)}{R + j(\\omega L - \\frac{1}{\\omega C})}$. As $\\omega\\to 0$, $|H_C|\\to 1$; as $\\omega\\to\\infty$, $|H_C|\\to 0$ $\\Rightarrow$ **2nd-Order Low-Pass Filter**.",
          math: "|H_C(j\\omega)| = \\frac{1}{\\sqrt{(1 - \\omega^2 LC)^2 + (\\omega RC)^2}}, \\qquad |H_C(0)|=1,\\; |H_C(\\infty)|=0"
        }
      ]
    },
    {
      id: "sec4-ex-fingen-parallel-bw-q",
      topicId: "frequency-response-filters",
      mappedSection: "sec4",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      page: 2,
      questionNum: "Q14 & Q15",
      title: "Parallel RLC Bandwidth Scaling & High-$Q$ Half-Power Equivalence",
      relatedPages: [6, 7, 8, 10],
      image: "assets/pages/exam-sec1/final-general-p02.jpg",
      imageCaption: "Final — Circuits 2 Exam Pack (p.2, Q14 & Q15)",
      alsoAppearsIn: ["Final — CCSE 2022 (Q18–Q26 parallel/series resonance MCQs)"],
      statement: "**Q14:** If the resistance in a parallel RLC resonant circuit is reduced, the bandwidth... **Q15:** The half-power frequencies of a parallel RLC circuit are approximately the same as a series RLC circuit when...",
      options: [
        "Q14: a) disappears | b) decreases | c) becomes sharper | d) increases",
        "Q15: a) Q is very low | b) Q is very high | c) there is no resistance | d) either answer (b) or (c)"
      ],
      correctAnswer: "Q14: (d) increases · Q15: (d) either answer (b) or (c) [high Q]",
      steps: [
        {
          heading: "1. Q14 — Parallel RLC Bandwidth $BW = 1/(RC)$",
          body: "In a *parallel* RLC circuit, $BW = \\frac{1}{RC}$ is inversely proportional to $R$ (opposite of series RLC where $BW = R/L$). Therefore reducing $R$ **increases** bandwidth **(d)** (and lowers $Q = \\omega_0 RC$).",
          math: "BW_{\\text{parallel}} = \\frac{1}{RC} \\;\\;\\Longrightarrow\\;\\; R \\downarrow \\;\\implies\\; BW \\uparrow"
        },
        {
          heading: "2. Q15 — High-$Q$ Symmetry $\\omega_{1,2} \\approx \\omega_0 \\mp BW/2$",
          body: "Both series and parallel resonant circuits share the same formula $\\omega_{1,2} \\approx \\omega_0 \\mp \\frac{\\omega_0}{2Q}$ whenever $Q$ is very high ($Q \\ge 10$) (and as series $R \\to 0$ or parallel $R \\to \\infty$, bandwidth shrinks and $Q\\to\\infty$, matching option **(d)** marked on the course exam).",
          math: "\\omega_1 \\approx \\omega_0 - \\frac{BW}{2}, \\quad \\omega_2 \\approx \\omega_0 + \\frac{BW}{2} \\quad (Q \\ge 10)"
        }
      ]
    },
    {
      id: "sec5-ex-mid25-q1",
      topicId: "second-order-rlc",
      mappedSection: "sec5",
      examType: "mid",
      unitId: "mid-2025-ccse",
      sourceLabel: "Midterm — CCSE 2025 (Dr. Ameer)",
      page: 1,
      questionNum: "Q1",
      title: "Series RLC Resonant Frequency $\\omega_0$ & Damping Ratio $\\zeta$ Independence",
      relatedPages: [10, 11, 12],
      image: "assets/pages/exam-sec56/mid-2025-ccse-p01.jpg",
      imageCaption: "Midterm — CCSE 2025 (p.1, Q1)",
      alsoAppearsIn: [],
      statement: "Prove for a series RLC circuit that $\\omega_0 = \\frac{1}{\\sqrt{LC}}$ and $\\zeta = \\frac{R}{2}\\sqrt{\\frac{C}{L}}$. Which parameter should you vary to change damping $\\zeta$ without affecting $\\omega_0$?",
      options: [],
      correctAnswer: "Vary R alone (since ω₀ depends only on L and C)",
      steps: [
        {
          heading: "1. Standard Characteristic Equation vs. Physical Series RLC",
          body: "From KVL in a series loop, $s^2 + \\frac{R}{L}s + \\frac{1}{LC} = 0$. Match term-by-term with standard form $s^2 + 2\\zeta\\omega_0 s + \\omega_0^2 = 0$.",
          math: "\\omega_0^2 = \\frac{1}{LC} \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad 2\\zeta\\omega_0 = \\frac{R}{L} \\implies \\zeta = \\frac{R}{2L\\omega_0} = \\frac{R}{2}\\sqrt{\\frac{C}{L}}"
        },
        {
          heading: "2. Independent Parameter Choice",
          body: "Since $\\omega_0 = 1/\\sqrt{LC}$ does not contain $R$, changing **$R$** adjusts $\\zeta$ linearly without shifting $\\omega_0$!",
          math: "\\text{Adjust } R \\;\\Longrightarrow\\; \\zeta \\text{ varies}, \\quad \\omega_0 \\text{ invariant}"
        }
      ]
    },
    {
      id: "sec5-ex-mid25-q2",
      topicId: "second-order-rlc",
      mappedSection: "sec5",
      examType: "mid",
      unitId: "mid-2025-ccse",
      sourceLabel: "Midterm — CCSE 2025 (Dr. Ameer)",
      page: 1,
      questionNum: "Q2",
      title: "Switched Parallel RLC ($12\\text{ V}, 400\\,\\Omega, 1.25\\,\\mu\\text{F}, 1.25\\text{ H}$): Find $v(t)$",
      relatedPages: [13, 14, 22, 23],
      image: "assets/pages/exam-sec56/mid-2025-ccse-p01.jpg",
      imageCaption: "Midterm — CCSE 2025 (p.1, Q2)",
      alsoAppearsIn: [],
      statement: "In Figure (Q2), a $12\\text{ V}$ DC source in series with $400\\,\\Omega$ charges a parallel $1.25\\,\\mu\\text{F}$ capacitor while the switch to the parallel $1.25\\text{ H}$ inductor has been **open** for a long time before **closing** at $t = 0$. Find $v(t)$ for $t \\ge 0$.",
      options: [],
      correctAnswer: "v(t) = (16 e^{-400t} - 4 e^{-1600t}) u(t) V",
      errataNote: "Scan Erratum Alert: Handwritten student pencil at the top left writes `36 e^{-400t} - 24 e^{-1600t}`, which falsely assumes $i_C(0^+) \\ne 0$! At $t = 0^+$, $i_R(0^+) = (12 - 12)/400 = 0$ and $i_L(0^+) = 0$, so $i_C(0^+) = 0 \\implies dv(0^+)/dt = 0$ exact.",
      steps: [
        {
          heading: "1. $t < 0$ (Switch Open) & $t \\to \\infty$ Final Voltage",
          body: "Before $t = 0$, the inductor is disconnected ($i_L(0^-) = 0$), while $1.25\\,\\mu\\text{F}$ is open-circuited and charged through $400\\,\\Omega$ to $v(0^-) = 12\\text{ V}$. After the switch closes ($t \\to \\infty$), $L$ shorts out $C$, so $v(\\infty) = 0$.",
          math: "v(0^+) = 12\\text{ V}, \\qquad i_L(0^+) = 0\\text{ A}, \\qquad v(\\infty) = 0\\text{ V}"
        },
        {
          heading: "2. $t = 0^+$ Derivative & Overdamped Characteristic Roots",
          body: "For $t \\ge 0$, KCL at the top node gives $i_C(0^+) = -\\frac{v(0^+) - 12}{400} - i_L(0^+) = -\\frac{12-12}{400} - 0 = 0 \\implies \\frac{dv(0^+)}{dt} = 0$. Zeroing the $12\\text{ V}$ source places $400\\,\\Omega \\parallel 1.25\\,\\mu\\text{F} \\parallel 1.25\\text{ H}$:",
          math: "\\alpha = \\frac{1}{2(400)(1.25\\mu)} = 1000, \\quad \\omega_0 = \\frac{1}{\\sqrt{1.25\\times 1.25\\mu}} = 800 \\implies s_{1,2} = -400,\\; -1600"
        },
        {
          heading: "3. Solve Overdamped Constants $(A_1, A_2)$",
          body: "$A_1 + A_2 = v(0^+) = 12$ and $-400 A_1 - 1600 A_2 = \\frac{dv(0^+)}{dt} = 0 \\implies A_1 = -4 A_2 \\implies -3 A_2 = 12 \\implies A_2 = -4,\\; A_1 = +16$.",
          math: "v(t) = \\big(16e^{-400t} - 4e^{-1600t}\\big)u(t)\\text{ V}"
        }
      ]
    },
    {
      id: "sec5-ex-mid25-q3",
      topicId: "first-order-rc-rl",
      mappedSection: "sec5",
      examType: "mid",
      unitId: "mid-2025-ccse",
      sourceLabel: "Midterm — CCSE 2025 (Dr. Ameer)",
      page: 1,
      questionNum: "Q3",
      title: "Series RL Response $i_L(t) = 50 + 100e^{-5000t}\\text{ mA}$: Find Parameters",
      relatedPages: [5, 8, 17],
      image: "assets/pages/exam-sec56/mid-2025-ccse-p01.jpg",
      imageCaption: "Midterm — CCSE 2025 (p.1, Q3)",
      alsoAppearsIn: [],
      statement: "The current through a $200\\text{ mH}$ inductor in a series $RL$ step circuit is $i_L(t) = 50 + 100e^{-5000t}\\text{ mA}$ ($t \\ge 0$). Find: (a) forced & natural parts, (b) time constant $\\tau$, (c) $R$, (d) step voltage $V_s$, and (e) initial current $i_L(0)$.",
      options: [],
      correctAnswer: "Forced = 50 mA, Natural = 100e^{-5000t} mA, τ = 0.2 ms, R = 1 kΩ, V_s = 50 V, i_L(0) = 150 mA",
      steps: [
        {
          heading: "1. Read Forced, Natural, Initial Value, and Time Constant Directly",
          body: "Match $i_L(t) = I_F + (I_0 - I_F)e^{-t/\\tau}$: steady-state forced current is $50\\text{ mA}$, natural part is $100e^{-5000t}\\text{ mA}$, $1/\\tau = 5000\\text{ s}^{-1}$, and initial current is $i_L(0) = 50 + 100 = 150\\text{ mA}$.",
          math: "I_F = 50\\text{ mA}, \\quad i_n(t) = 100e^{-5000t}\\text{ mA}, \\quad \\tau = \\frac{1}{5000} = 0.2\\text{ ms}, \\quad i_L(0) = 150\\text{ mA}"
        },
        {
          heading: "2. Find Resistance $R$ and Source Voltage $V_s$",
          body: "Since $\\tau = L/R$ with $L = 0.2\\text{ H}$, $R = L/\\tau = (0.2)(5000) = 1000\\,\\Omega = 1\\text{ k}\\Omega$. At DC steady state $I_F = V_s/R \\implies V_s = (0.05\\text{ A})(1000\\,\\Omega) = 50\\text{ V}$.",
          math: "R = 1\\text{ k}\\Omega, \\qquad V_s = I_F R = 50\\text{ V}"
        }
      ]
    },
    {
      id: "sec5-ex-mid25-q4",
      topicId: "second-order-rlc",
      mappedSection: "sec5",
      examType: "mid",
      unitId: "mid-2025-ccse",
      sourceLabel: "Midterm — CCSE 2025 (Dr. Ameer)",
      page: 1,
      questionNum: "Q4",
      title: "Parallel RLC Zero-Input: Identify $L, C, R$ & $i_R(t)$ from $i_L(t), v_C(t)$",
      relatedPages: [11, 13, 14],
      image: "assets/pages/exam-sec56/mid-2025-ccse-p01.jpg",
      imageCaption: "Midterm — CCSE 2025 (p.1, Q4)",
      alsoAppearsIn: [],
      statement: "In a source-free parallel $RLC$ circuit ($t \\ge 0$), $i_L(t) = 10t\\,e^{-2000t}\\text{ A}$ and $v_C(t) = (10 - 20{,}000t)e^{-2000t}\\text{ V}$. Find the characteristic equation, $i_L(0), v_C(0)$, element values $L, C, R$, and resistor current $i_R(t)$.",
      options: [],
      correctAnswer: "(s + 2000)² = 0 · i_L(0)=0, v_C(0)=10 V · L = 1 H, C = 250 nF, R = 1 kΩ · i_R(t) = (10 - 20000t)e^{-2000t} mA",
      errataNote: "Scan Erratum Alert: Handwritten student pencil notes on Q4 swapped units (`L=1 F, C=250 nH, R=1 mΩ` instead of `L=1 H, C=250 nF, R=1 kΩ`). Always track SI prefixes!",
      steps: [
        {
          heading: "1. Identify Damping Case, Roots, and Initial Conditions",
          body: "The $t e^{-2000t}$ term shows a critically damped repeated root $s_1 = s_2 = -2000\\text{ rad/s}$, so characteristic equation is $(s + 2000)^2 = s^2 + 4000s + 4\\times 10^6 = 0$ ($\\alpha = \\omega_0 = 2000$). Evaluate $t = 0$: $i_L(0) = 0\\text{ A}$, $v_C(0) = 10\\text{ V}$.",
          math: "s^2 + 4000s + 4\\times 10^6 = 0, \\qquad i_L(0) = 0\\text{ A}, \\qquad v_C(0) = 10\\text{ V}"
        },
        {
          heading: "2. Extract $L, C, R$ from Derivatives at $t = 0^+$",
          body: "Use $v_L = v_C = L\\frac{di_L}{dt}$ at $t=0^+$: $i_L'(t) = (10 - 20{,}000t)e^{-2000t} \\implies i_L'(0^+) = 10\\text{ A/s}$. Therefore $L = \\frac{v_C(0)}{i_L'(0^+)} = \\frac{10}{10} = 1\\text{ H}$! Next $\\omega_0^2 = \\frac{1}{LC} = 4\\times 10^6 \\implies C = \\frac{1}{1 \\cdot 4\\times 10^6} = 250\\text{ nF}$, and $2\\alpha = \\frac{1}{RC} = 4000 \\implies R = \\frac{1}{4000 \\cdot 250\\times 10^{-9}} = 1\\text{ k}\\Omega$.",
          math: "L = 1\\text{ H}, \\qquad C = 250\\text{ nF}, \\qquad R = 1\\text{ k}\\Omega"
        },
        {
          heading: "3. Resistor Current $i_R(t)$",
          body: "In parallel with $C$, $i_R(t) = v_C(t)/R = v_C(t)/1000$.",
          math: "i_R(t) = (10 - 20{,}000t)e^{-2000t}\\text{ mA}"
        }
      ]
    },
    {
      id: "sec5-ex-mid25-q5",
      topicId: "first-order-rc-rl",
      mappedSection: "sec5",
      examType: "mid",
      unitId: "mid-2025-ccse",
      sourceLabel: "Midterm — CCSE 2025 (Dr. Ameer)",
      page: 1,
      questionNum: "Q5",
      title: "Series RC ($500\\,\\Omega, 0.5\\,\\mu\\text{F}$) Driven by Two-Step $v_s = 20u(t) + 20u(t - 250\\,\\mu\\text{s})$",
      relatedPages: [7, 18, 19, 20],
      image: "assets/pages/exam-sec56/mid-2025-ccse-p01.jpg",
      imageCaption: "Midterm — CCSE 2025 (p.1, Q5)",
      alsoAppearsIn: [],
      statement: "A relaxed series $RC$ circuit ($R = 500\\,\\Omega$, $C = 0.5\\,\\mu\\text{F}$) is driven by the staircase voltage $v_s(t) = 20u(t) + 20u(t - 250\\,\\mu\\text{s})\\text{ V}$. Find capacitor voltage $v_C(t)$ and current $i(t)$ for $t \\ge 0$.",
      options: [],
      correctAnswer: "v_C(t) = 20(1-e^{-4000t})u(t) + 20(1-e^{-4000(t-250μ)})u(t-250μ) V · i(t) = 40e^{-4000t}u(t) + 40e^{-4000(t-250μ)}u(t-250μ) mA",
      steps: [
        {
          heading: "1. Compute Time Constant $\\tau$ and Single-Step Response",
          body: "$\\tau = RC = (500)(0.5\\times 10^{-6}) = 250\\,\\mu\\text{s}$, so $\\frac{1}{\\tau} = 4000\\text{ s}^{-1}$. A single $20u(t)\\text{ V}$ step produces $v_{C1}(t) = 20(1 - e^{-4000t})u(t)$ and $i_1(t) = \\frac{20}{500}e^{-4000t}u(t) = 40e^{-4000t}u(t)\\text{ mA}$.",
          math: "\\tau = 250\\,\\mu\\text{s}, \\qquad \\frac{1}{\\tau} = 4000\\text{ s}^{-1}"
        },
        {
          heading: "2. Apply Linearity & Time-Invariance for the Second Step",
          body: "Since the circuit is linear, time-invariant, and initially relaxed, superpose the $20u(t)$ response with an identical copy shifted by $t_0 = 250\\,\\mu\\text{s}$. (Notice at $t = 250\\,\\mu\\text{s} = \\tau$, $i(t)$ jumps upward by $+40\\text{ mA}$!)",
          math: "\\begin{aligned} v_C(t) &= 20(1 - e^{-4000t})u(t) + 20\\big(1 - e^{-4000(t - 250\\mu)}\\big)u(t - 250\\,\\mu\\text{s})\\text{ V} \\\\ i(t) &= 40e^{-4000t}u(t) + 40e^{-4000(t - 250\\mu)}u(t - 250\\,\\mu\\text{s})\\text{ mA} \\end{aligned}"
        }
      ]
    },
    {
      id: "sec5-ex-fin25-q11-q13",
      topicId: "first-order-rc-rl",
      mappedSection: "sec5",
      examType: "final",
      unitId: "final-2025-ccse",
      sourceLabel: "Final — CCSE 2025 (Dr. Ameer)",
      page: 1,
      questionNum: "Q1.1 & Q1.3",
      title: "1st-Order RL Make-Before-Break Switch (Q1.1) & Switched RC Divider (Q1.3)",
      relatedPages: [7, 8, 17, 18],
      image: "assets/pages/exam-sec56/final-2025-ccse-p01.jpg",
      imageCaption: "Final — CCSE 2025 (p.1, Q1.1 & Q1.3; Fig. 3 shown on p.2)",
      alsoAppearsIn: [],
      statement: "**Q1.1 (Fig. 1):** Make-before-break switch on $200\\text{ mH}$ inductor moves $a \\to b$ at $t=0$ (connected at $t<0$ to $10\\,\\Omega \\parallel 8\\text{ A}$ downward; at $t\\ge 0$ to $24\\text{ V} + 2\\,\\Omega$). Find $i(t), v(t)$, $v(0^+)$, and $t$ when $v(t)=24\\text{ V}$. **Q1.3 (Fig. 3):** $0.5\\,\\mu\\text{F}$ cap switches $a \\to b$ at $t=0$ ($t<0$: $-40\\text{ V}$ divider $20\\,\\Omega, 60\\,\\Omega$; $t\\ge 0$: $+90\\text{ V}$ via $400\\text{ k}\\Omega$). Find $v_c(t), i(t)$, and $t$ when $v_c = 0$.",
      options: [],
      correctAnswer: "Q1.1: i=12-20e^{-10t} A, v=40e^{-10t} V, v(0⁺)=40 V, t=51.08 ms · Q1.3: v_c=90-120e^{-5t} V, i=0.3e^{-5t} mA, t=57.54 ms",
      steps: [
        {
          heading: "1. Q1.1 (Fig. 1 Make-Before-Break RL): Watch the Downward Current Arrow!",
          body: "At $t < 0$, $200\\text{ mH}$ is a S.C. carrying the $8\\text{ A}$ source upward against the downward reference arrow $i$, so $i(0^-) = -8\\text{ A}$! At $t \\ge 0$, $i(\\infty) = 24/2 = 12\\text{ A}$ and $\\tau = 0.2/2 = 0.1\\text{ s}$.",
          math: "i(t) = 12 + (-8 - 12)e^{-10t} = 12 - 20e^{-10t}\\text{ A}, \\qquad v(t) = L\\frac{di}{dt} = 40e^{-10t}\\text{ V}"
        },
        {
          heading: "2. Q1.1: Initial Inductor Voltage & Time to Reach $24\\text{ V}$",
          body: "At $t = 0^+$, $v(0^+) = 40\\text{ V}$. Setting $40e^{-10t} = 24 \\implies t = \\frac{1}{10}\\ln(40/24) = 51.08\\text{ ms}$.",
          math: "v(0^+) = 40\\text{ V}, \\qquad t = 51.08\\text{ ms}"
        },
        {
          heading: "3. Q1.3 (Fig. 3 Switched RC): Check Negative Polarity at Position $a$!",
          body: "Notice on Fig. 3 (see Final p.2) that the $40\\text{ V}$ battery has $-$ on top, $+$ on bottom! Thus divider gives $v_c(0^-) = -40\\cdot\\frac{60}{20+60} = -30\\text{ V}$. At position $b$, $v_c(\\infty) = +90\\text{ V}$ and $\\tau = (400\\text{ k}\\Omega)(0.5\\,\\mu\\text{F}) = 0.2\\text{ s}$.",
          math: "v_c(t) = 90 - 120e^{-5t}\\text{ V}, \\quad i(t) = C\\frac{dv_c}{dt} = 0.3e^{-5t}\\text{ mA}, \\quad v_c(t)=0 \\implies t = \\frac{\\ln(4/3)}{5} = 57.54\\text{ ms}"
        }
      ]
    },
    {
      id: "sec6-ex-fin25-q12",
      topicId: "first-order-rc-rl",
      mappedSection: "sec6",
      examType: "final",
      unitId: "final-2025-ccse",
      sourceLabel: "Final — CCSE 2025 (Dr. Ameer)",
      page: 1,
      questionNum: "Q1.2",
      title: "Two-Switch RL Transient & % Initial Energy Dissipated in $18, 3, 6\\,\\Omega$",
      relatedPages: [2, 3],
      image: "assets/pages/exam-sec56/final-2025-ccse-p01.jpg",
      imageCaption: "Final — CCSE 2025 (p.1, Q1.2)",
      alsoAppearsIn: [],
      statement: "In Figure (2) ($60\\text{ V}, 4\\,\\Omega, 12\\,\\Omega, 6\\,\\Omega, 3\\,\\Omega, 150\\text{ mH}, 18\\,\\Omega$), both switches are initially closed. $S_1$ opens at $t = 0$, and $S_2$ opens at $t = 35\\text{ ms}$. Find $i_L(t)$ for $t \\ge 0$ and the percentage of initial stored energy dissipated in the $18\\,\\Omega$, $3\\,\\Omega$, and $6\\,\\Omega$ resistors.",
      options: [],
      correctAnswer: "i_L(0⁻)=6 A · [0,35ms]: 6e^{-40t} A · [≥35ms]: 1.48e^{-60(t-0.035)} A · % Energy: 18Ω=31.31%, 3Ω=22.90%, 6Ω=45.79%",
      steps: [
        {
          heading: "1. $t < 0$: Find Initial Inductor Current $i_L(0^-)$",
          body: "In DC steady state ($L\\to\\text{S.C.}$), $L$ shorts out $18\\,\\Omega$, placing $12\\,\\Omega \\parallel 6\\,\\Omega \\parallel 3\\,\\Omega = \\frac{12}{7}\\,\\Omega$. Total $R = 4 + \\frac{12}{7} = \\frac{40}{7}\\,\\Omega \\implies I_{\\text{src}} = 60/(40/7) = 10.5\\text{ A}$, node voltage $= 10.5(12/7) = 18\\text{ V}$, and $i_L(0^-) = 18/3 = 6\\text{ A}$.",
          math: "i_L(0^-) = 6\\text{ A}, \\qquad W_0 = \\frac{1}{2}(0.15)(6^2) = 2.7\\text{ J}"
        },
        {
          heading: "2. Interval 1 ($0 \\le t \\le 35\\text{ ms}$, $S_1$ Open, $S_2$ Closed) & Interval 2 ($t \\ge 35\\text{ ms}$, $S_2$ Open)",
          body: "For $0 \\le t \\le 35\\text{ ms}$, $L$ discharges into $(3+6) \\parallel 18 = 9 \\parallel 18 = 6\\,\\Omega \\implies \\tau_1 = 0.15/6 = 25\\text{ ms}$, so $i_L(t) = 6e^{-40t}\\text{ A}$ and $i_L(35\\text{ ms}) = 6e^{-1.4} = 1.4796\\text{ A}$. For $t \\ge 35\\text{ ms}$, $18\\,\\Omega$ disconnects leaving $3+6 = 9\\,\\Omega$ ($\\tau_2 = 0.15/9 = \\frac{1}{60}\\text{ s}$).",
          math: "i_L(t) = \\begin{cases} 6e^{-40t}\\text{ A}, & 0 \\le t \\le 35\\text{ ms} \\\\ 1.48\\,e^{-60(t - 0.035)}\\text{ A}, & t \\ge 35\\text{ ms} \\end{cases}"
        },
        {
          heading: "3. Fast Energy-Share Trick for $18\\,\\Omega, 3\\,\\Omega, 6\\,\\Omega$",
          body: "Energy delivered by $L$ during $[0, 35\\text{ ms}]$ is $\\Delta W_1 = 2.7 - \\frac{1}{2}(0.15)(1.4796^2) = 2.7 - 0.1642 = 2.5358\\text{ J}$. Since $9\\,\\Omega \\parallel 18\\,\\Omega$ shares the same voltage, $18\\,\\Omega$ absorbs $\\frac{9}{9+18} = \\frac{1}{3}$ of $\\Delta W_1$: $W_{18\\Omega} = 0.8453\\text{ J} \\;(31.31\\%)$. The remaining $68.69\\%$ goes into the $(3+6)\\,\\Omega$ series pair across ALL $t$, splitting $1:2$: **$3\\,\\Omega \\to 22.90\\%$**, **$6\\,\\Omega \\to 45.79\\%$** (sum $= 100.00\\%$!).",
          math: "18\\,\\Omega: 31.31\\%, \\qquad 3\\,\\Omega: 22.90\\%, \\qquad 6\\,\\Omega: 45.79\\%"
        }
      ]
    },
    {
      id: "sec6-ex-fin25-q21",
      topicId: "second-order-rlc",
      mappedSection: "sec6",
      examType: "final",
      unitId: "final-2025-ccse",
      sourceLabel: "Final — CCSE 2025 (Dr. Ameer)",
      page: 2,
      questionNum: "Q2.1",
      title: "Parallel RLC Step ($R = 400, 500, 625\\,\\Omega$): 3 Damping Regimes",
      relatedPages: [9, 10, 11, 12],
      image: "assets/pages/exam-sec56/final-2025-ccse-p02.jpg",
      imageCaption: "Final — CCSE 2025 (p.2, Q2.1)",
      alsoAppearsIn: ["Sheet 3 Q25 (direct 3-case parallel RLC twin — Sec 6 p.9–12)"],
      statement: "An initially uncharged parallel $RLC$ circuit ($C = 25\\text{ nF}$, $L = 25\\text{ mH}$) is driven by a $24\\text{ mA}$ DC current step at $t = 0$. Find $i_L(t)$ for $t \\ge 0$ when (a) $R = 400\\,\\Omega$, (b) $R = 500\\,\\Omega$, (c) $R = 625\\,\\Omega$; then identify which $R$ (d) reaches $90\\%$ of final value fastest and (e) never exceeds final value.",
      options: [],
      correctAnswer: "(a) 24 - 32e^{-20000t} + 8e^{-80000t} mA · (b) 24 - (24 + 960000t)e^{-40000t} mA · (c) 24 - e^{-32000t}(24cos24000t + 32sin24000t) mA",
      steps: [
        {
          heading: "1. Common Constants Across All Three Cases",
          body: "$\\omega_0 = \\frac{1}{\\sqrt{25\\text{ n}\\cdot 25\\text{ m}}} = 40{,}000\\text{ rad/s}$. With zero initial energy, $i_L(0^+) = 0$, $v(0^+) = 0 \\implies \\frac{di_L(0^+)}{dt} = \\frac{v(0^+)}{L} = 0$, and final inductor current is $i_L(\\infty) = 24\\text{ mA}$.",
          math: "\\omega_0 = 40{,}000\\text{ rad/s}, \\qquad i_L(\\infty) = 24\\text{ mA}, \\qquad i_L(0^+) = 0, \\qquad i_L'(0^+) = 0"
        },
        {
          heading: "2. (a) $R = 400\\,\\Omega$ (Overdamped) & (b) $R = 500\\,\\Omega$ (Critically Damped)",
          body: "**(a)** $\\alpha = \\frac{1}{2(400)(25\\text{n})} = 50{,}000 > \\omega_0 \\implies s_{1,2} = -20\\text{k}, -80\\text{k}$. Solving $A_1+A_2=-24$ and $-20\\text{k}A_1 - 80\\text{k}A_2 = 0$ gives $A_1=-32, A_2=+8$. **(b)** $\\alpha = 40{,}000 = \\omega_0 \\implies A_1 = -24,\\; A_2 = -40{,}000(24) = -960{,}000$.",
          math: "\\text{(a) } 24 - 32e^{-20000t} + 8e^{-80000t}\\text{ mA} \\qquad \\text{(b) } 24 - (24 + 960{,}000t)e^{-40000t}\\text{ mA}"
        },
        {
          heading: "3. (c) $R = 625\\,\\Omega$ (Underdamped) & Speed Comparison (d, e)",
          body: "**(c)** $\\alpha = 32{,}000 < 40{,}000 \\implies \\omega_d = 24{,}000\\text{ rad/s}$, $A_1 = -24$, $A_2 = \\frac{-32000(24)}{24000} = -32$. **(d)** **Underdamped ($625\\,\\Omega$)** reaches $90\\%$ fastest. **(e)** Both **$400\\,\\Omega$ & $500\\,\\Omega$** never overshoot, with **Critically Damped ($500\\,\\Omega$)** being the fastest non-overshooting response.",
          math: "\\text{(c) } i_L(t) = 24 - e^{-32000t}(24\\cos 24000t + 32\\sin 24000t)\\text{ mA}"
        }
      ]
    },
    {
      id: "sec-freq-ex-mid24-bode-lag-lead",
      topicId: "frequency-response-filters",
      mappedSection: "sec-freq",
      examType: "mid",
      unitId: "mid-2024-m1",
      sourceLabel: "Midterm — CCSE 2024 Model 1",
      page: 1,
      questionNum: "Q1–Q4",
      title: "1st-Order RC/RL Lead-Lag Phase & Low-Pass Table (Lec Ch. 3 Slides 22–31)",
      relatedPages: [1, 2],
      image: "assets/pages/exam-secfreq/mid-2024-m1-p01.jpg",
      imageCaption: "Midterm — CCSE 2024 Model 1 (p.1, Q1–Q4)",
      alsoAppearsIn: ["Lec Ch. 3 Slides 22–31 (verbatim table & lag/lead rules)"],
      statement: "**Q1:** From the table ($H: 1 \\to 0.71 \\to 0,\\; \\phi: 0^\\circ \\to -45^\\circ \\to -90^\\circ$), the RC circuit acts as a... **Q2:** Parallel RL acts as a LPF when... **Q3:** In parallel RC circuit... **Q4:** Parallel RL acts as LPF when phase at corner frequency is...",
      options: [
        "Q1: a) low-pass | b) high-pass | c) band-pass | d) band-stop",
        "Q2: a) phase of inductor current I_out lags current source | b) I_out leads | c) V_out lags | d) V_out leads",
        "Q3: a) both V_C & I_C positive | b) both negative | c) V_C+, I_C- | d) V_C phase negative, I_C phase positive",
        "Q4: a) -45° at corner freq | b) +45° | c) -90° | d) +90°"
      ],
      correctAnswer: "Q1: (a) low-pass · Q2: (a) I_out lags I_s · Q3: (d) V_C negative, I_C positive · Q4: (a) -45°",
      steps: [
        {
          heading: "1. Q1 — Match Table to $H(j\\omega) = \\frac{1}{1+j\\omega/\\omega_0}$",
          body: "Magnitude starts at $H(0)=1$, hits $0.71$ ($-3\\text{ dB}$) at $\\omega=\\omega_0$, and rolls to $0$ as $\\omega\\to\\infty$ with lag phase $0^\\circ \\to -45^\\circ \\to -90^\\circ$: exact match to Slide 31 for a **low-pass** RC lag filter **(a)**.",
          math: "H(0)=1,\\; H(\\omega_0)=0.707\\angle -45^\\circ,\\; H(\\infty)=0\\angle -90^\\circ"
        },
        {
          heading: "2. Q2 & Q4 — Parallel RL Current Low-Pass Filter (Slides 25–26)",
          body: "$\\frac{I_L}{I_s} = \\frac{R}{R + j\\omega L} = \\frac{1}{1 + j\\omega/\\omega_0}$ has phase $-\\tan^{-1}(\\omega/\\omega_0)$: inductor current $I_{\\text{out}}$ **lags** the source **(Q2 a)**, hitting **$-45^\\circ$** at $\\omega = \\omega_0$ **(Q4 a)**.",
          math: "\\angle(I_{\\text{out}}/I_s) = -\\tan^{-1}(\\omega/\\omega_0) = -45^\\circ\\text{ at }\\omega_0"
        },
        {
          heading: "3. Q3 — Parallel RC Voltage vs. Capacitor Current Phases (Slide 24)",
          body: "Parallel RC voltage $V_C = I_s\\frac{R}{1 + j\\omega RC}$ has **negative** phase $-\\tan^{-1}(\\omega RC)$, while capacitor current $I_C = j\\omega C V_C = I_s\\frac{j\\omega RC}{1+j\\omega RC}$ adds $+90^\\circ$, giving **positive** phase $90^\\circ - \\tan^{-1}(\\omega RC)$ **(d)**.",
          math: "\\angle V_C = -\\tan^{-1}(\\omega RC) < 0, \\qquad \\angle I_C = 90^\\circ - \\tan^{-1}(\\omega RC) > 0"
        }
      ]
    },
    {
      id: "ch5-ex-fingen-q1-q3-q4",
      topicId: "two-port-networks",
      mappedSection: "lec-ch5",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      page: 1,
      questionNum: "Q1, Q3 & Q4",
      title: "Transmission Parameter $A$, Two-Port Reciprocity & Symmetry Rules",
      relatedPages: [42, 43, 44, 50],
      image: "assets/pages/exam-ch5/final-general-p01.jpg",
      imageCaption: "Final — Circuits 2 Exam Pack (p.1, Q1, Q3 & Q4)",
      alsoAppearsIn: ["Final — CCSE 2022 (two-port reciprocity/symmetry MCQs)"],
      statement: "**Q1:** In two-port networks, transmission parameter $A$ is called... **Q3:** Condition for a 2-port network to be reciprocal is... **Q4:** Condition for a 2-port network to be symmetrical is...",
      options: [
        "Q1: a) SC forward current gain | b) SC forward voltage gain | c) OC forward voltage gain | d) OC reverse voltage gain",
        "Q3: a) Z₁₁=Z₂₂ | b) BC-AD=1 | c) Y₁₂=-Y₂₁ | d) h₁₂=-h₂₁",
        "Q4: a) A = D | b) BC - AD = -1 | c) B = C | d) BC - AD = 1"
      ],
      correctAnswer: "Q1: (d) OC reverse voltage gain · Q3: (d) h₁₂ = -h₂₁ · Q4: (a) A = D",
      errataNote: "Scan Pen-Mark Trap: The student pen marks on the scanned exam are WRONG on **Q1** (marked c instead of d!) and WRONG on **Q4** (marked d `BC - AD = 1` instead of a `A = D` — note `BC - AD = -1`, option b, is the Reciprocity condition $AD - BC = 1$, NOT Symmetry!).",
      steps: [
        {
          heading: "1. Q1 — Physical Name of Transmission Parameter $A$",
          body: "From Ch. 5 Slide 43–44: $A = \\left.\\frac{V_1}{V_2}\\right|_{I_2=0}$ expresses input over output, so $1/A = V_2/V_1|_{I_2=0}$ is open-circuit **forward** voltage gain while $A$ itself is **(d) open-circuit reverse voltage gain**.",
          math: "A = \\left.\\frac{V_1}{V_2}\\right|_{I_2=0} = \\frac{1}{H_V}"
        },
        {
          heading: "2. Q3 & Q4 — Reciprocity vs. Symmetry (Slide 50 Table)",
          body: "**Q3:** Hybrid reciprocity requires opposite signs: **$h_{12} = -h_{21}$ (d)** ($Z_{11}=Z_{22}$ is symmetry; $BC-AD=1$ has wrong sign vs. $AD-BC=1$). **Q4:** Transmission symmetry requires **$A = D$ (a)**!",
          math: "\\text{Reciprocal: } h_{12} = -h_{21} \\;\\;(AD-BC=1), \\qquad \\text{Symmetrical: } A = D"
        }
      ]
    },
    {
      id: "ch5-ex-fingen-q7",
      topicId: "two-port-networks",
      mappedSection: "lec-ch5",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      page: 1,
      questionNum: "Q7",
      title: "Short-Circuit Admittance Parameter Identification ($V_1=0 \\implies y_{12} = 16\\text{ S}$)",
      relatedPages: [21, 22, 26, 27],
      image: "assets/pages/exam-ch5/final-general-p01.jpg",
      imageCaption: "Final — Circuits 2 Exam Pack (p.1, Q7)",
      alsoAppearsIn: [],
      statement: "When port 1 of a two-port circuit is short-circuited ($V_1 = 0$), $I_1 = 4I_2$ and $V_2 = 0.25I_2$. Which of the following is true?",
      options: [
        "a) $y_{11} = 4\\text{ S}$",
        "b) $y_{12} = 16\\text{ S}$",
        "c) $y_{21} = 16\\text{ S}$",
        "d) None of the above"
      ],
      correctAnswer: "(b) y₁₂ = 16 S",
      steps: [
        {
          heading: "1. Apply Short-Circuit $y$-Parameter Formulas for $V_1 = 0$",
          body: "Setting $V_1 = 0$ isolates the second column of $[y]$: $y_{12} = \\left.\\frac{I_1}{V_2}\\right|_{V_1=0}$ and $y_{22} = \\left.\\frac{I_2}{V_2}\\right|_{V_1=0}$ ($y_{11}$ and $y_{21}$ require $V_2=0$, NOT $V_1=0$!).",
          math: "y_{12} = \\left.\\frac{I_1}{V_2}\\right|_{V_1=0} = \\frac{4 I_2}{0.25 I_2} = 16\\text{ S}, \\qquad \\left(y_{22} = \\frac{I_2}{0.25 I_2} = 4\\text{ S}\\right)"
        }
      ]
    }
  ],

  indexEntries: [
    // ================= 1. SECTION 1 (READY) =================
    {
      id: "idx-sheet1",
      topicId: "sec1",
      examType: "sheet",
      unitId: "sheet1",
      sourceLabel: "Sheet 1 — Energy Storage Elements",
      pages: "p.1–2",
      questions: "Q1–Q8",
      summary: "All 8 capacitor & inductor V-I, power, and energy waveform problems (solved in Sec 1 p.3–14).",
      status: "ready"
    },
    {
      id: "idx-mid24m1-sec1",
      topicId: "sec1",
      examType: "mid",
      unitId: "mid-2024-m1",
      sourceLabel: "Midterm — CCSE 2024 Model 1",
      pages: "p.4",
      questions: "Q30",
      summary: "Piecewise current i(t) into 5 uF capacitor: find v(t) on 5 < t < 20 us.",
      status: "ready",
      practiceCardId: "sec1-ex-piecewise-cap-interval",
      solutionUnitId: "mid-2024-sol2"
    },
    {
      id: "idx-mid24m2-sec1",
      topicId: "sec1",
      examType: "mid",
      unitId: "mid-2024-m2",
      sourceLabel: "Midterm — CCSE 2024 Model 2",
      pages: "p.1, p.3",
      questions: "Q1, Q24",
      summary: "Q1: energy in 10 uF cap at 100 V; Q24: triangular voltage source across 2 Ohm || 0.5 H -> i_L(t).",
      status: "ready",
      practiceCardId: "sec1-ex-cap-charge-energy",
      solutionUnitId: "mid-2024-sol2"
    },
    {
      id: "idx-mid24sol1-sec1",
      topicId: "sec1",
      examType: "mid",
      unitId: "mid-2024-sol1",
      sourceLabel: "Midterm — CCSE 2024 Sol / CSE 2022",
      pages: "p.1–2, p.5",
      questions: "Q5, Q8–Q11, Q16–Q17, Q20, Q33",
      summary: "DC steady-state current, cap energy forms, constant-current charging (0MW trap), continuity v_C(0+), and triangular i_L(t).",
      status: "ready",
      practiceCardId: "sec1-ex-continuity-cap-zero"
    },
    {
      id: "idx-mid24ece-sec1",
      topicId: "sec1",
      examType: "mid",
      unitId: "mid-2024-ece",
      sourceLabel: "Midterm — ECE 2024 (Dr. Beshoy)",
      pages: "p.4",
      questions: "Q4-V",
      summary: "Final steady-state step model: capacitors -> open circuits, inductors -> closed (short) circuits.",
      status: "ready",
      practiceCardId: "sec1-ex-dc-steady-state-rule"
    },
    {
      id: "idx-fin22ccse-sec1",
      topicId: "sec1",
      examType: "final",
      unitId: "final-2022-ccse",
      sourceLabel: "Final — CCSE 2022 (Dr. Ameer)",
      pages: "p.1, p.4, p.11 (dup p.7, p.12)",
      questions: "Q3, Q29, Q30, Q48",
      summary: "Capacitor energy expressions (Q3), triangular source i_L(t) (Q29), piecewise cap v(t) (Q30), DC final-value OC/SC rule (Q48).",
      status: "ready",
      practiceCardId: "sec1-ex-energy-formula",
      solutionUnitId: "final-2022-sol"
    },
    {
      id: "idx-fingen-sec1",
      topicId: "sec1",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      pages: "p.2, p.9, p.10",
      questions: "Q12, Q13, Q67, Q77–Q79",
      summary: "Constant-current charging (Q12), triangular total i(t) (Q13), piecewise cap final v(t) (Q67), and DC steady-state P & W (Q77–Q79).",
      status: "ready",
      practiceCardId: "sec1-ex-dc-circuit-power-energy"
    },

    // ================= 2. 1ST-ORDER RC & RL =================
    {
      id: "idx-sheet3-1st",
      topicId: "first-order-rc-rl",
      examType: "sheet",
      unitId: "sheet3",
      sourceLabel: "Sheet 3 — Transient Switching Circuits",
      pages: "p.1–3, p.5–6",
      questions: "Q1–Q7, Q19–Q23",
      summary: "1st-order RL/RC switching transients, make-before-break switch, and % energy dissipated in resistor (Q2, Q4, Q5, Q20, Q22 solved in Sec 5 & 6).",
      status: "ready"
    },
    {
      id: "idx-mid25ccse-1st",
      topicId: "first-order-rc-rl",
      examType: "mid",
      unitId: "mid-2025-ccse",
      sourceLabel: "Midterm — CCSE 2025 (Dr. Ameer)",
      pages: "p.1",
      questions: "Q3, Q5",
      summary: "Q3: series RL step response (forced/natural, tau); Q5: 1st-order RC with two-step input 20u(t)+20u(t-250us).",
      status: "ready",
      practiceCardId: "sec5-ex-mid25-q3"
    },
    {
      id: "idx-mid24ece-1st",
      topicId: "first-order-rc-rl",
      examType: "mid",
      unitId: "mid-2024-ece",
      sourceLabel: "Midterm — ECE 2024 (Dr. Beshoy)",
      pages: "p.1–2",
      questions: "Q1, Q2",
      summary: "Q1: 1st-order RC switching + initial energy w_C(0); Q2: two-switch 1st-order RL transient.",
      status: "ready"
    },
    {
      id: "idx-mid24m1-1st",
      topicId: "first-order-rc-rl",
      examType: "mid",
      unitId: "mid-2024-m1",
      sourceLabel: "Midterm — CCSE 2024 Model 1",
      pages: "p.2–3",
      questions: "Q9–Q16",
      summary: "Time constant tau = RC = L/R, initial i_C(0+)/v_L(0+) continuity bridge, and 1st-order switching response.",
      status: "ready",
      solutionUnitId: "mid-2024-sol2"
    },
    {
      id: "idx-mid24m2-1st",
      topicId: "first-order-rc-rl",
      examType: "mid",
      unitId: "mid-2024-m2",
      sourceLabel: "Midterm — CCSE 2024 Model 2",
      pages: "p.1–3",
      questions: "Q2–Q9, Q17–Q23",
      summary: "RC/RL time constant, continuity initial values, and two-switch 1st-order RL resistor voltages.",
      status: "ready",
      solutionUnitId: "mid-2024-sol2"
    },
    {
      id: "idx-mid24sol1-1st",
      topicId: "first-order-rc-rl",
      examType: "mid",
      unitId: "mid-2024-sol1",
      sourceLabel: "Midterm — CCSE 2024 Sol / CSE 2022",
      pages: "p.1–6",
      questions: "Q1, Q12–Q15, Q18–Q19, Q21, Q27–Q32, Q34–Q35",
      summary: "63.2% rise time, discharge rates, two-switch RL (Q30–Q32), Dependent-source RC (Q21), and continuity i_C(0+)/v_L(0+).",
      status: "ready"
    },
    {
      id: "idx-mid22cse-dup",
      topicId: "first-order-rc-rl",
      examType: "mid",
      unitId: "mid-2022-cse",
      sourceLabel: "Midterm — CSE 2022 Solved",
      pages: "p.1–6",
      questions: "Q1–Q35 (Exact Duplicate)",
      summary: "Byte-identical duplicate of mid-2024-sol1 (covers Sec 1, 1st-order, 2nd-order, and Q6–Q7 coupled coils).",
      status: "ready",
      duplicateOf: "mid-2024-sol1"
    },
    {
      id: "idx-fin25ccse-1st",
      topicId: "first-order-rc-rl",
      examType: "final",
      unitId: "final-2025-ccse",
      sourceLabel: "Final — CCSE 2025 (Dr. Ameer)",
      pages: "p.1–2",
      questions: "Q1.1, Q1.2, Q1.3",
      summary: "Make-before-break RL switching, two-switch RL with % energy dissipated, and 1st-order RC switching.",
      status: "ready",
      practiceCardId: "sec5-ex-fin25-q11-q13"
    },
    {
      id: "idx-fin22ccse-1st",
      topicId: "first-order-rc-rl",
      examType: "final",
      unitId: "final-2022-ccse",
      sourceLabel: "Final — CCSE 2022 (Dr. Ameer)",
      pages: "p.8",
      questions: "Q4–Q14",
      summary: "1st-order RC/RL charging, time constant, and initial current/voltage MCQs.",
      status: "ready",
      solutionUnitId: "final-2022-sol"
    },

    // ================= 3. 2ND-ORDER RLC =================
    {
      id: "idx-sheet3-2nd",
      topicId: "second-order-rlc",
      examType: "sheet",
      unitId: "sheet3",
      sourceLabel: "Sheet 3 — Transient Switching Circuits",
      pages: "p.3–5, p.6–7",
      questions: "Q8–Q18, Q24–Q27",
      summary: "Parallel & series RLC natural/step response (overdamped, critically damped, underdamped, undamped — Q9, Q12, Q24, Q25, Q27 solved in Sec 5 & 6).",
      status: "ready"
    },
    {
      id: "idx-mid25ccse-2nd",
      topicId: "second-order-rlc",
      examType: "mid",
      unitId: "mid-2025-ccse",
      sourceLabel: "Midterm — CCSE 2025 (Dr. Ameer)",
      pages: "p.1",
      questions: "Q1, Q2, Q4",
      summary: "Q1: series RLC zeta/omega_0 derivation; Q2: switching RLC v(t); Q4: parallel RLC zero-input parameter identification.",
      status: "ready",
      practiceCardId: "sec5-ex-mid25-q2"
    },
    {
      id: "idx-mid24ece-2nd",
      topicId: "second-order-rlc",
      examType: "mid",
      unitId: "mid-2024-ece",
      sourceLabel: "Midterm — ECE 2024 (Dr. Beshoy)",
      pages: "p.3–4",
      questions: "Q3, Q4 (I–IV)",
      summary: "Parallel RLC complete response and MCQs on damping types & step response.",
      status: "ready"
    },
    {
      id: "idx-mid24m1-2nd",
      topicId: "second-order-rlc",
      examType: "mid",
      unitId: "mid-2024-m1",
      sourceLabel: "Midterm — CCSE 2024 Model 1",
      pages: "p.1, p.3–4",
      questions: "Q8, Q17–Q22, Q26, Q28–Q29",
      summary: "RLC characteristic roots, damping classification, and 2nd-order natural/step MCQs.",
      status: "ready",
      solutionUnitId: "mid-2024-sol2"
    },
    {
      id: "idx-mid24m2-2nd",
      topicId: "second-order-rlc",
      examType: "mid",
      unitId: "mid-2024-m2",
      sourceLabel: "Midterm — CCSE 2024 Model 2",
      pages: "p.2–3",
      questions: "Q10, Q15–Q16",
      summary: "RLC damping case and characteristic root MCQs.",
      status: "ready",
      solutionUnitId: "mid-2024-sol2"
    },
    {
      id: "idx-mid24sol1-2nd",
      topicId: "second-order-rlc",
      examType: "mid",
      unitId: "mid-2024-sol1",
      sourceLabel: "Midterm — CCSE 2024 Sol / CSE 2022",
      pages: "p.1, p.3–4",
      questions: "Q2–Q4, Q22–Q26",
      summary: "Damping cases, equal roots, and 5-part source-free parallel RLC transient (Q22–Q26).",
      status: "ready"
    },
    {
      id: "idx-fin25ccse-2nd",
      topicId: "second-order-rlc",
      examType: "final",
      unitId: "final-2025-ccse",
      sourceLabel: "Final — CCSE 2025 (Dr. Ameer)",
      pages: "p.2",
      questions: "Q2.1",
      summary: "Parallel RLC response for 3 damping resistance cases: R = 400, 500, and 625 Ohm.",
      status: "ready",
      practiceCardId: "sec6-ex-fin25-q21"
    },
    {
      id: "idx-fin22ccse-2nd",
      topicId: "second-order-rlc",
      examType: "final",
      unitId: "final-2022-ccse",
      sourceLabel: "Final — CCSE 2022 (Dr. Ameer)",
      pages: "p.11",
      questions: "Q45–Q47, Q59",
      summary: "2nd-order RLC damping, alpha/omega_0, and step response MCQs.",
      status: "ready",
      solutionUnitId: "final-2022-sol"
    },
    {
      id: "idx-fingen-2nd",
      topicId: "second-order-rlc",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      pages: "p.2, p.6–7",
      questions: "Q9, Q42–Q47, Q52–Q54",
      summary: "1st/2nd-order transient responses, damping types, and characteristic roots.",
      status: "ready"
    },

    // ================= 4. SINUSOIDAL PHASORS =================
    {
      id: "idx-mid26ece-phasor",
      topicId: "phasors-sinusoidal",
      examType: "mid",
      unitId: "mid-2026-ece",
      sourceLabel: "Midterm — ECE 2026 (Dr. Amir)",
      pages: "p.3",
      questions: "Q2.1",
      summary: "Sinusoidal steady-state phasor analysis of a series RLC network (exact match to Sec 3 Ex 5).",
      status: "ready",
      practiceCardId: "sec3-ex-mid26-phasor-rlc"
    },

    // ================= 5. LAPLACE & S-DOMAIN =================
    {
      id: "idx-sheet2-laplace",
      topicId: "laplace-s-domain",
      examType: "sheet",
      unitId: "sheet2",
      sourceLabel: "Sheet 2 — Laplace Circuit Analysis",
      pages: "p.1–2",
      questions: "Q1–Q7, Q9 (Q8 omitted)",
      summary: "s-domain circuit analysis, initial conditions, superposition, s-domain Thevenin, IVT/FVT, H(s), impulse/step/cos response (solved in Sec 2 p.5–28).",
      status: "ready"
    },
    {
      id: "idx-mid26ece-laplace",
      topicId: "laplace-s-domain",
      examType: "mid",
      unitId: "mid-2026-ece",
      sourceLabel: "Midterm — ECE 2026 (Dr. Amir)",
      pages: "p.1, p.3",
      questions: "Q1.2, Q2.2",
      summary: "Q1.2: zero-state & zero-input V(s) + filter type; Q2.2: Laplace transform switching RC circuit + IVT/FVT (exact match to Sec 3 Ex 4).",
      status: "ready",
      practiceCardId: "sec2-ex-mid26-zs-zi"
    },

    // ================= 6. FREQUENCY RESPONSE & FILTERS =================
    {
      id: "idx-mid26ece-freq",
      topicId: "frequency-response-filters",
      examType: "mid",
      unitId: "mid-2026-ece",
      sourceLabel: "Midterm — ECE 2026 (Dr. Amir)",
      pages: "p.1–2",
      questions: "Q1.1, Q1.3",
      summary: "Q1.1: series RLC notch/bandstop filter design (L, C, dB at resonance); Q1.3: Bode magnitude curves for V_R, V_L, V_C.",
      status: "ready",
      practiceCardId: "sec4-ex-mid26-notch-design"
    },
    {
      id: "idx-mid24m1-freq",
      topicId: "frequency-response-filters",
      examType: "mid",
      unitId: "mid-2024-m1",
      sourceLabel: "Midterm — CCSE 2024 Model 1",
      pages: "p.1, p.3–4",
      questions: "Q1–Q7, Q23–Q25, Q27",
      summary: "Frequency response, cutoff frequencies, Bode slopes, and RC/RL passive filter MCQs.",
      status: "ready",
      practiceCardId: "sec-freq-ex-mid24-bode-lag-lead",
      solutionUnitId: "mid-2024-sol2"
    },
    {
      id: "idx-mid24m2-freq",
      topicId: "frequency-response-filters",
      examType: "mid",
      unitId: "mid-2024-m2",
      sourceLabel: "Midterm — CCSE 2024 Model 2",
      pages: "p.2, p.4",
      questions: "Q11–Q14, Q25–Q30",
      summary: "Passive RC/RL filter transfer functions, cutoff frequencies, and Bode plot MCQs.",
      status: "ready",
      solutionUnitId: "mid-2024-sol2"
    },
    {
      id: "idx-fin25ccse-freq",
      topicId: "frequency-response-filters",
      examType: "final",
      unitId: "final-2025-ccse",
      sourceLabel: "Final — CCSE 2025 (Dr. Ameer)",
      pages: "p.3",
      questions: "Q2.2, Q2.3",
      summary: "Q2.2: parallel LC + R band-reject filter design; Q2.3: series RLC output taken across L & C filter analysis.",
      status: "ready",
      practiceCardId: "sec4-ex-fin25-parallel-brf"
    },
    {
      id: "idx-fin22ccse-freq",
      topicId: "frequency-response-filters",
      examType: "final",
      unitId: "final-2022-ccse",
      sourceLabel: "Final — CCSE 2022 (Dr. Ameer)",
      pages: "p.2–3, p.9–11",
      questions: "Q16–Q26, Q40–Q44, Q50–Q52, Q60, Q62–Q71",
      summary: "Resonance, quality factor Q, bandwidth, half-power frequencies, Bode plots, and passive filters.",
      status: "ready",
      solutionUnitId: "final-2022-sol"
    },
    {
      id: "idx-fingen-freq",
      topicId: "frequency-response-filters",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      pages: "p.2–5, p.7–9",
      questions: "Q10–Q11, Q14–Q15, Q17, Q19–Q22, Q32, Q36–Q39, Q49–Q50, Q59–Q66, Q68–Q70, Q73",
      summary: "Parallel/series resonance, BW, Q, half-power frequencies, transfer functions H(omega), and filter behavior.",
      status: "ready",
      practiceCardId: "sec4-ex-fingen-parallel-bw-q"
    },

    // ================= 7. OP-AMP & ACTIVE FILTERS =================
    {
      id: "idx-sheet-opamp-1",
      topicId: "opamp-active-filters",
      examType: "sheet",
      unitId: "sheet-opamp",
      sourceLabel: "Sheet — Op-Amp & Active Filters (Sheet 4)",
      pages: "p.1–2",
      questions: "Q1–Q5",
      summary: "Time-domain op-amp transients: cascaded band-pass, comparator trip time, follower step/exp response, saturating integrator (Q1, Q3, Q4a, Q5 solved in Sec Op-Amp).",
      status: "ready"
    },
    {
      id: "idx-sheet-opamp-2",
      topicId: "opamp-active-filters",
      examType: "sheet",
      unitId: "sheet-opamp",
      sourceLabel: "Sheet — Op-Amp & Active Filters (Sheet 4)",
      pages: "p.2–14",
      questions: "Q6–Q30",
      summary: "s-domain & sinusoidal active op-amp filters: Bode gain design, loading/buffering, audio BPF, LPF/HPF/BPF/BSF active designs (indexed across Sheet Op-Amp & Sec Filters).",
      status: "ready"
    },

    // ================= 8. COUPLED COILS & TRANSFORMERS =================
    {
      id: "idx-mid24sol1-coupled",
      topicId: "coupled-coils-transformers",
      examType: "mid",
      unitId: "mid-2024-sol1",
      sourceLabel: "Midterm — CCSE 2024 Sol / CSE 2022",
      pages: "p.1",
      questions: "Q6, Q7",
      summary: "Ideal magnetic coupling coefficient k = 1 and series-aiding vs series-opposing equivalent inductance.",
      status: "indexed"
    },
    {
      id: "idx-fin22ccse-coupled",
      topicId: "coupled-coils-transformers",
      examType: "final",
      unitId: "final-2022-ccse",
      sourceLabel: "Final — CCSE 2022 (Dr. Ameer)",
      pages: "p.1, p.4, p.9–11",
      questions: "Q1–Q2, Q27–Q28, Q32–Q33, Q39, Q53–Q56",
      summary: "Mutual inductance M, dot convention, reflected impedance, and ideal/linear transformer MCQs.",
      status: "indexed",
      solutionUnitId: "final-2022-sol"
    },
    {
      id: "idx-fingen-coupled",
      topicId: "coupled-coils-transformers",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      pages: "p.1–10",
      questions: "Q2, Q5–Q6, Q16, Q18, Q33, Q35, Q40–Q41, Q48, Q55–Q58, Q71–Q72, Q74–Q76",
      summary: "Dot polarity, series-aiding/opposing coils, reflected impedance, turns ratio, and transformer maximum power transfer.",
      status: "indexed"
    },

    // ================= 9. TWO-PORT NETWORKS =================
    {
      id: "idx-fin22ccse-twoport",
      topicId: "two-port-networks",
      examType: "final",
      unitId: "final-2022-ccse",
      sourceLabel: "Final — CCSE 2022 (Dr. Ameer)",
      pages: "p.2–3, p.9, p.11–12",
      questions: "Q15, Q36–Q38, Q49, Q57–Q58, Q61, Q72–Q74",
      summary: "z, y, h, g, and ABCD transmission parameters, symmetry/reciprocity, and two-port interconnections.",
      status: "ready",
      solutionUnitId: "final-2022-sol"
    },
    {
      id: "idx-fingen-twoport",
      topicId: "two-port-networks",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      pages: "p.1, p.3–4, p.7",
      questions: "Q1, Q3–Q4, Q7, Q23–Q27, Q51",
      summary: "z, y, h, and ABCD parameter calculations, T/Pi equivalents, and cascaded two-ports.",
      status: "ready",
      practiceCardId: "ch5-ex-fingen-q1-q3-q4"
    },

    // ================= 10. FOURIER SERIES & TRANSFORM =================
    {
      id: "idx-fin25ccse-fourier",
      topicId: "fourier-series-transform",
      examType: "final",
      unitId: "final-2025-ccse",
      sourceLabel: "Final — CCSE 2025 (Dr. Ameer)",
      pages: "p.4",
      questions: "Q3.1, Q3.2, Q3.3",
      summary: "Fourier series circuit response (Q3.1–Q3.2) and Fourier transform of sgn(t) (Q3.3).",
      status: "indexed"
    },
    {
      id: "idx-fin22ccse-fourier",
      topicId: "fourier-series-transform",
      examType: "final",
      unitId: "final-2022-ccse",
      sourceLabel: "Final — CCSE 2022 (Dr. Ameer)",
      pages: "p.4",
      questions: "Q31, Q34–Q35",
      summary: "Fourier coefficients, waveform symmetry (even/odd/half-wave), and RMS/average power.",
      status: "indexed",
      solutionUnitId: "final-2022-sol"
    },
    {
      id: "idx-fingen-fourier",
      topicId: "fourier-series-transform",
      examType: "final",
      unitId: "final-general",
      sourceLabel: "Final — Circuits 2 Exam Pack",
      pages: "p.1, p.4–5",
      questions: "Q8, Q28–Q31, Q34",
      summary: "Fourier series symmetry, harmonic spectrum, and effective (RMS) values of periodic waves.",
      status: "indexed"
    },

    // ================= 11. STATE-SPACE & REALIZATION =================
    {
      id: "idx-sheet4-statespace",
      topicId: "state-space-realization",
      examType: "sheet",
      unitId: "sheet4",
      sourceLabel: "Sheet 4 — State-Space & Realization",
      pages: "p.1–2",
      questions: "Ex 16.10, 16.11, 16.13, PP 16.15 + Realization",
      summary: "State equations A, B, C, D; feedback stability range for k; zero-state & zero-input response; op-amp realization of G(s)/H(s) (solved in Sec 7 & Sheet 4).",
      status: "ready"
    }
  ]
};
