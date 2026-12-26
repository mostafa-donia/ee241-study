window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sec2"] = {
  id: "sec2",
  title: "Section 2 — Laplace Transform & Sheet 2",
  totalPages: 28,
  imagePrefix: "assets/pages/sec2/",
  pairedLectureSummary: {
    unitId: "lec-ch2",
    unitTitle: "Chapter 2 — Laplace Transform in Circuit Analysis",
    totalLecturePages: 51,
    coveredPages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 41, 48, 49, 50, 51],
    introLabel: "Intro & Recap (p.1–6)",
    introSlides: [
      { page: 1, title: "Title — EE 241 Electric Circuits (2)", image: "assets/pages/lec-ch2/page-01.jpg" },
      { page: 2, title: "Chapter 2 — Laplace Transform in Circuit Analysis", image: "assets/pages/lec-ch2/page-02.jpg" },
      { page: 3, title: "Recap: Total Response of Series RL Circuit", image: "assets/pages/lec-ch2/page-03.jpg" },
      { page: 4, title: "Recap: Transient vs. Steady-State Components", image: "assets/pages/lec-ch2/page-04.jpg" },
      { page: 5, title: "Recap: Why Chapter 1 Focuses on Sinusoidal Steady State", image: "assets/pages/lec-ch2/page-05.jpg" },
      { page: 6, title: "Recap: Four Reasons Motivating Phasor Analysis", image: "assets/pages/lec-ch2/page-06.jpg" }
    ],
    nextSectionNote:
      "Slides 22–26, 39–40, and 42–47 are paired in Section 3, so finishing Section 2 + Section 3 completes 100% of Chapter 2 (51 slides) + Sheet 2!"
  },
  groupSyncs: [
    { whenPages: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], targetUnitId: "sheet2", targetPages: [1], label: "Sheet 2 p.1 (Q1–Q4)" },
    { whenPages: [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28], targetUnitId: "sheet2", targetPages: [2], label: "Sheet 2 p.2 (Q5–Q7, Q9)" },
    { whenPages: [2], targetUnitId: "lec-board2", targetPages: [1, 2, 3], label: "Lec 2 Boards (p.1–3)" }
  ],
  questionIndex: [
    { label: "Theory 1–4: Laplace Table, s-Elements, IVT/FVT & H(s), Zero-IC", pages: [1, 2, 3, 4], sheetRef: "Lec Ch. 2 Slides 7–21, 41" },
    { label: "Sheet 2 Q1: Zero-IC Current Source & Repeated Pole", pages: [5, 6], sheetRef: "Sheet 2 — Q1 (p.1)" },
    { label: "Sheet 2 Q2: Exponential Source RL Nodal Analysis", pages: [7, 8, 9], sheetRef: "Sheet 2 — Q2 (p.1)" },
    { label: "Sheet 2 Q3: Switched RC Circuit (b → a at t=0)", pages: [9, 10, 11], sheetRef: "Sheet 2 — Q3 (p.1)" },
    { label: "Sheet 2 Q4: Non-Zero IC Parallel RLC (Direct Nodal)", pages: [12, 13, 14, 15], sheetRef: "Sheet 2 — Q4 (p.1–2)" },
    { label: "Sheet 2 Q5: Same Circuit Solved by 3-Source Superposition", pages: [15, 16, 17, 18, 19, 20], sheetRef: "Sheet 2 — Q5 (p.2)" },
    { label: "Sheet 2 Q6: Dependent Source + s-Domain Thevenin & IVT/FVT", pages: [21, 22, 23, 24, 25], sheetRef: "Sheet 2 — Q6 (p.2)" },
    { label: "Sheet 2 Q7: Improper H(s) = 2s/(s+6) → Impulse & Output", pages: [26], sheetRef: "Sheet 2 — Q7 (p.2)" },
    { label: "Sheet 2 Q9 (Q8 in Sec 2): H(s), Impulse, Step & Cosine Response", pages: [26, 27, 28], sheetRef: "Sheet 2 — Q9 (p.2)" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sec2/page-01.jpg",
      title: "Laplace Transform Definition & Essential Pairs Table",
      tag: "Theory 1",
      sheetRef: { unitId: "sheet2", page: 1, label: "Applies to Sheet 2" },
      summary:
        "Introduces why Laplace transforms convert differential and integral time-domain circuit equations into purely algebraic $s$-domain equations, along with the 9 core transform pairs.",
      givens: "Time-domain signal $f(t)$ ($t \\ge 0$) mapped to complex frequency function $F(s)$.",
      formulas: [
        { label: "Impulse & Step", latex: "\\delta(t) \\leftrightarrow 1, \\qquad u(t) \\leftrightarrow \\frac{1}{s}" },
        { label: "Exponentials & Powers", latex: "e^{-at}u(t) \\leftrightarrow \\frac{1}{s+a}, \\qquad t^n u(t) \\leftrightarrow \\frac{n!}{s^{n+1}}, \\qquad t^n e^{-at}u(t) \\leftrightarrow \\frac{n!}{(s+a)^{n+1}}" },
        { label: "Sinusoids", latex: "\\sin(\\omega t) \\leftrightarrow \\frac{\\omega}{s^2+\\omega^2}, \\qquad \\cos(\\omega t) \\leftrightarrow \\frac{s}{s^2+\\omega^2}" }
      ],
      steps: [
        {
          heading: "1. Purpose of the Laplace Transform",
          body: "Transforms $f(t)$ from the time domain to the $s$-domain so integro-differential circuit equations (from $L\\,di/dt$ and $\\frac{1}{C}\\int i\\,dt$) become simple algebraic equations in $s$.",
          math: "f(t) \\xrightarrow{\\mathcal{L}} F(s) = \\int_0^{\\infty} f(t)e^{-st}\\,dt"
        },
        {
          heading: "2. Core Table Rows Written on Page 1",
          body: "Memorize all 9 rows: $\\delta(t)\\to 1$, $u(t)\\to 1/s$, $e^{-at}u(t)\\to 1/(s+a)$, $t u(t)\\to 1/s^2$, $t^n u(t)\\to n!/s^{n+1}$, $te^{-at}\\to 1/(s+a)^2$, $t^n e^{-at}\\to n!/(s+a)^{n+1}$, $\\sin(\\omega t)\\to \\omega/(s^2+\\omega^2)$, and $\\cos(\\omega t)\\to s/(s^2+\\omega^2)$.",
          math: "t\\,e^{-at}u(t) \\leftrightarrow \\frac{1}{(s+a)^2}"
        }
      ],
      arabicNotes: [
        { arabic: "نحوّل الدالة من الـ time domain إلى الـ s-domain", english: "We transform the function from the time domain into the s-domain." },
        { arabic: "الهدف إنه يحوّل المعادلات التفاضلية والتكاملية إلى معادلات جبرية", english: "The goal is to convert differential and integral equations into algebraic equations." }
      ],
      watchOuts: [
        "Note on Page 1 rows 6 & 7: $te^{-at}$ and $t^n e^{-at}$ implicitly carry $u(t)$ (valid for $t \\ge 0$)."
      ],
      selfCheck: {
        question: "What is the Laplace transform of $5t^2 e^{-3t} u(t)$?",
        answer: "$5 \\cdot \\frac{2!}{(s+3)^3} = \\frac{10}{(s+3)^3}$."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [7, 8, 9, 10, 11, 12, 13],
        refOnly: false,
        slides: [
          { page: 10, label: "Ch.2 p.10", title: "Laplace Integral Definition", image: "assets/pages/lec-ch2/page-10.jpg" },
          { page: 12, label: "Ch.2 p.12", title: "Derivation of L{u(t)} = 1/s", image: "assets/pages/lec-ch2/page-12.jpg" },
          { page: 13, label: "Ch.2 p.13", title: "Complete Properties & Pairs Table", image: "assets/pages/lec-ch2/page-13.jpg" }
        ],
        lectureExtras: [
          "**Full Properties Table (Slide 13):** Linearity, time scaling $f(at) \\leftrightarrow \\frac{1}{a}F(s/a)$, time shift $f(t-a)u(t-a) \\leftrightarrow e^{-as}F(s)$, frequency shift $e^{-at}f(t) \\leftrightarrow F(s+a)$, differentiation $sF(s)-f(0^-)$, integration $F(s)/s$, convolution $F_1(s)F_2(s)$.",
          "**Damped Sinusoids (Slide 13):** $e^{-at}\\sin(\\omega t) \\leftrightarrow \\frac{\\omega}{(s+a)^2+\\omega^2}$ and $e^{-at}\\cos(\\omega t) \\leftrightarrow \\frac{s+a}{(s+a)^2+\\omega^2}$ (used directly in Section 3 Example 2!)."
        ]
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sec2/page-02.jpg",
      title: "Circuit Elements in the s-Domain (With Initial Conditions)",
      tag: "Theory 2",
      sheetRef: { unitId: "sheet2", page: 1, label: "Applies to Sheet 2 Q3 & Q4" },
      summary:
        "Shows the exact s-domain series and parallel equivalent models for resistors, inductors with initial current $I_0$, and capacitors with initial voltage $V_0$.",
      givens: "Passive sign convention: $i(t)$ enters the $+$ terminal of $v(t)$, with $i_L(0^-) = I_0$ and $v_C(0^-) = V_0$.",
      formulas: [
        { label: "Resistor", latex: "V(s) = R\\,I(s)" },
        { label: "Inductor (Series / Parallel)", latex: "V(s) = sL\\,I(s) - L I_0 \\;\\Longleftrightarrow\\; I(s) = \\frac{V(s)}{sL} + \\frac{I_0}{s}" },
        { label: "Capacitor (Series / Parallel)", latex: "V_c(s) = \\frac{1}{sC}I(s) + \\frac{V_0}{s} \\;\\Longleftrightarrow\\; I(s) = sC V_c(s) - C V_0" }
      ],
      steps: [
        {
          heading: "1. Resistor $R$ (`لا تتغير`)",
          body: "Resistors remain unchanged in the s-domain with impedance $R$ and no initial-condition source.",
          math: "Z_R(s) = R"
        },
        {
          heading: "2. Inductor $L$ with initial current $I_0$",
          body: "Either place impedance $sL$ in series with a voltage source $LI_0$ aiding current ($-$ on top, $+$ on bottom for downward $I(s)$), OR in parallel with a downward current source $\\frac{I_0}{s}$.",
          math: "V(s) = sL\\,I(s) - L I_0"
        },
        {
          heading: "3. Capacitor $C$ with initial voltage $V_0$",
          body: "Either place impedance $\\frac{1}{sC}$ in series with a voltage source $\\frac{V_0}{s}$ ($+$ on top, opposing downward $I(s)$), OR in parallel with an upward current source $C V_0$.",
          math: "V_c(s) = \\frac{1}{sC}I(s) + \\frac{V_0}{s}"
        }
      ],
      arabicNotes: [
        { arabic: "لا تتغير", english: "Does not change (resistor $R$ stays $R$ in $s$-domain)" }
      ],
      watchOuts: [
        "Use the **series** model ($LI_0$ or $V_0/s$ voltage source) when writing Mesh Analysis, and the **parallel** model ($I_0/s$ or $CV_0$ current source) when writing Nodal Analysis — they are source transformations of each other!",
        "**Board Reference:** Completing Page 2 also syncs **Lecture 2 Board Notes (p.1–3)** showing Time vs. Phasor vs. s-Domain side by side."
      ],
      selfCheck: {
        question: "Check source transformation: if you multiply the capacitor's parallel current source $CV_0$ by its impedance $\\frac{1}{sC}$, what do you get?",
        answer: "$(CV_0)\\left(\\frac{1}{sC}\\right) = \\frac{V_0}{s}$, which is the exact series voltage source!"
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [17, 19, 20],
        refOnly: false,
        slides: [
          { page: 17, label: "Ch.2 p.17", title: "3-Step Element Transformation Procedure", image: "assets/pages/lec-ch2/page-17.jpg" },
          { page: 19, label: "Ch.2 p.19", title: "Inductor Time & s-Domain Equivalents", image: "assets/pages/lec-ch2/page-19.jpg" },
          { page: 20, label: "Ch.2 p.20", title: "Capacitor Time & s-Domain Equivalents", image: "assets/pages/lec-ch2/page-20.jpg" }
        ],
        lectureExtras: [
          "**Lecture 2 Boards (p.1–3):** Compares $R, L, C$ across Time domain, Phasor domain ($\\mathbf{V}=I X_L$ leads by $90^\\circ$, $\\mathbf{V}=I X_C$ lags by $90^\\circ$), and s-domain ($sL$, $1/sC$ with IC sources)."
        ]
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sec2/page-03.jpg",
      title: "Initial & Final Value Theorems (IVT / FVT) and Transfer Function H(s)",
      tag: "Theory 3",
      sheetRef: { unitId: "sheet2", page: 2, label: "Applies to Sheet 2 Q6–Q9" },
      summary:
        "States the Initial Value Theorem and Final Value Theorem (with existence condition) and defines the Transfer Function $H(s) = Y(s)/X(s)$, impulse response $h(t)$, and the 4 types of network gains.",
      givens: "Linear system with s-domain input $X(s)$ and zero-state output $Y(s)$.",
      formulas: [
        { label: "Initial Value Theorem (IVT)", latex: "f(0^+) = \\lim_{t\\to 0} f(t) = \\lim_{s\\to\\infty} s F(s)" },
        { label: "Final Value Theorem (FVT)", latex: "f(\\infty) = \\lim_{t\\to\\infty} f(t) = \\lim_{s\\to 0} s F(s)" },
        { label: "Transfer Function & Impulse Response", latex: "H(s) = \\frac{Y(s)}{X(s)}, \\qquad h(t) = \\mathcal{L}^{-1}\\{H(s)\\}" }
      ],
      steps: [
        {
          heading: "1. Initial & Final Value Theorems",
          body: "Find $f(0^+)$ without taking inverse Laplace by taking $\\lim_{s\\to\\infty} sF(s)$ (requires $f(t), f'(t)$ to be Laplace-transformable). Find $f(\\infty)$ via $\\lim_{s\\to 0} sF(s)$.",
          math: "f(0^+) = \\lim_{s\\to\\infty} sF(s), \\qquad f(\\infty) = \\lim_{s\\to 0} sF(s)"
        },
        {
          heading: "2. Transfer Function $H(s)$ & Four Gain Types",
          body: "Defined as Output Response over Input Excitation (with all initial conditions set to zero): Voltage gain $V_o/V_i$, Current gain $I_o/I_i$, Transfer impedance $V_o/I_i$, and Transfer admittance $I_o/V_i$.",
          math: "h(t) = \\mathcal{L}^{-1}\\{H(s)\\} \\equiv \\text{Impulse Response}"
        }
      ],
      arabicNotes: [
        { arabic: "$f(t)$ و $f'(t)$ ليهم لابلاس — ساعتها نطبق هذه النظرية", english: "When $f(t)$ and $f'(t)$ are Laplace-transformable, then we can apply IVT/FVT." }
      ],
      watchOuts: [
        "**Critical FVT Pole Restriction:** FVT is ONLY valid if all poles of $sF(s)$ lie strictly in the **left-half s-plane** ($\text{Re}(p) < 0$). Never apply FVT to undamped sinusoids like $\\frac{\\omega}{s^2+\\omega^2}$ (poles on $j\\omega$-axis) or unstable RHP poles!"
      ],
      selfCheck: {
        question: "If $F(s) = \\frac{s}{s^2 + 4}$ (which is $\\cos 2t$), why is $\\lim_{s\\to 0} sF(s) = 0$ NOT the final value of $\\cos 2t$?",
        answer: "Because $sF(s) = \\frac{s^2}{s^2+4}$ has poles on the imaginary axis ($s = \\pm j2$), violating FVT's requirement that all poles have negative real parts; $\\cos(2t)$ oscillates forever and has no limit."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [41],
        refOnly: false,
        slides: [
          { page: 41, label: "Ch.2 p.41", title: "Step 6: Initial & Final Value Theorems", image: "assets/pages/lec-ch2/page-41.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sec2/page-04.jpg",
      title: "Zero Initial Condition Models & General s-Domain Solution Steps",
      tag: "Theory 4",
      sheetRef: { unitId: "sheet2", page: 1, label: "Applies to Sheet 2 Q1 & Q2" },
      summary:
        "Simplifies the s-domain element models when $i_L(0)=0$ and $v_c(0)=0$ ($L\\to sL$, $C\\to \\frac{1}{sC}$) and summarizes the 3-step s-domain circuit solution workflow.",
      givens: "Zero initial conditions: $i_L(0) = 0$ and $v_c(0) = 0$.",
      formulas: [
        { label: "Zero-IC Elements", latex: "R \\to R, \\qquad L \\to sL, \\qquad C \\to \\frac{1}{sC}" }
      ],
      steps: [
        {
          heading: "Step 1 — Convert the circuit into the s-domain",
          body: "Transform all independent/dependent sources using the Laplace table and replace $R, L, C$ by impedances $R, sL, \\frac{1}{sC}$ (plus IC sources if non-zero).",
          math: "\\text{Time-domain circuit} \\longrightarrow s\\text{-domain circuit}"
        },
        {
          heading: "Step 2 — Solve algebraically for desired $X(s)$",
          body: "Use nodal analysis, mesh analysis, voltage/current division, superposition, or Thevenin's theorem as you would for resistive circuits.",
          math: "\\text{Solve for } X(s)"
        },
        {
          heading: "Step 3 — Take Inverse Laplace Transform",
          body: "Expand $X(s)$ using partial fractions and invert term-by-term to obtain $x(t)$ for $t \\ge 0$.",
          math: "x(t) = \\mathcal{L}^{-1}\\{X(s)\\}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "What are the poles and zeros of a rational function $F(s) = \\frac{N(s)}{D(s)}$?",
        answer: "Zeros are the roots of numerator $N(s)=0$; poles are the roots of denominator $D(s)=0$ (which determine the natural response terms in $f(t)$)."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [14, 15, 16, 18, 21],
        refOnly: false,
        slides: [
          { page: 14, label: "Ch.2 p.14", title: "Steps to Find Inverse Laplace Transform", image: "assets/pages/lec-ch2/page-14.jpg" },
          { page: 16, label: "Ch.2 p.16", title: "Poles and Zeros of F(s)", image: "assets/pages/lec-ch2/page-16.jpg" },
          { page: 18, label: "Ch.2 p.18", title: "Zero-IC Passive Elements in s-Domain", image: "assets/pages/lec-ch2/page-18.jpg" },
          { page: 21, label: "Ch.2 p.21", title: "5-Step Laplace Transform Method Summary", image: "assets/pages/lec-ch2/page-21.jpg" }
        ],
        lectureExtras: [
          "**Slides 14–16 (Partial Fractions & Poles):** Distinct real poles yield simple exponentials; repeated poles $(s+a)^r$ produce $t^{k-1}e^{-at}$ terms; complex conjugate poles produce damped sinusoids."
        ]
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sec2/page-05.jpg",
      title: "Sheet 2 — Problem 1 (Part 1): s-Domain Setup & $V_o(s)$",
      tag: "Problem 1",
      sheetRef: { unitId: "sheet2", page: 1, label: "View Sheet 2 — Q1" },
      summary:
        "Converts the zero-IC circuit of Sheet 2 Q1 ($2.5u(t)\\text{ A}$, $\\frac{1}{4}\\text{ F}$, $1\\text{ H}$, $4\\,\\Omega$) to the s-domain and applies current division to find $V_o(s) = \\frac{40}{s(s+2)^2}$.",
      givens:
        "Source $i_s(t) = 2.5u(t)\\text{ A}$, $C = \\frac{1}{4}\\text{ F}$, $L = 1\\text{ H}$, $R = 4\\,\\Omega$, zero initial conditions.",
      formulas: [
        { label: "s-Domain Elements", latex: "I_s(s) = \\frac{2.5}{s}, \\quad Z_L = s, \\quad Z_C = \\frac{1}{s/4} = \\frac{4}{s}" },
        { label: "Output Voltage $V_o(s)$", latex: "V_o(s) = 4\\,I_2(s) = \\frac{40}{s(s+2)^2}" }
      ],
      steps: [
        {
          heading: "1. Transform circuit to the $s$-domain",
          body: "Replace $2.5u(t) \\to 2.5/s$, $1\\text{ H} \\to s$, $\\frac{1}{4}\\text{ F} \\to 4/s$, and $4\\,\\Omega \\to 4$.",
          math: "Z_{\\text{right}} = s + 4"
        },
        {
          heading: "2. Find $I_2(s)$ using Current Division",
          body: "Current $\\frac{2.5}{s}$ splits between $\\frac{4}{s}$ and $(s+4)$:",
          math: "I_2(s) = \\frac{2.5}{s}\\cdot\\frac{4/s}{4/s + s + 4} = \\frac{10/s^2}{(s^2+4s+4)/s} = \\frac{10}{s(s+2)^2}"
        },
        {
          heading: "3. Multiply by $4\\,\\Omega$ to get $V_o(s)$",
          body: "Apply Ohm's law across the $4\\,\\Omega$ output resistor:",
          math: "V_o(s) = 4\\,I_2(s) = \\frac{40}{s(s+2)^2}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Sheet 2 Printed Typo:** Sheet 2 Figure 1 labels the current source `2.5u(t) V`; its symbol is a current source, so the intended unit is **Amperes (`A`)**, as solved here."
      ],
      selfCheck: {
        question: "Why does $(s+2)^2$ indicate a critically damped natural pole in Q1?",
        answer: "Repeated real pole at $s = -2$ creates both $e^{-2t}$ and $t\\,e^{-2t}$ terms upon partial fraction expansion."
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sec2/page-06.jpg",
      title: "Sheet 2 — Problem 1 (Part 2): Repeated-Pole Partial Fractions & $v_o(t)$",
      tag: "Problem 1",
      sheetRef: { unitId: "sheet2", page: 1, label: "View Sheet 2 — Q1" },
      summary:
        "Performs partial fraction expansion on $V_o(s) = \\frac{40}{s(s+2)^2}$ by substituting $s=0$, $s=-2$, and comparing $s^2$ coefficients, yielding $v_o(t) = (10 - 10e^{-2t} - 20te^{-2t})u(t)\\text{ V}$.",
      givens: "From Page 5: $V_o(s) = \\frac{40}{s(s+2)^2} = \\frac{A}{s} + \\frac{B}{s+2} + \\frac{C}{(s+2)^2}$.",
      formulas: [
        { label: "Partial Fraction Coefficients", latex: "A = 10, \\quad B = -10, \\quad C = -20" },
        { label: "Final Output", latex: "v_o(t) = \\left(10 - 10e^{-2t} - 20t\\,e^{-2t}\\right)u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Clear denominator and solve for $A$ and $C$",
          body: "Multiply through by $s(s+2)^2$: $40 = A(s+2)^2 + Bs(s+2) + Cs$. Evaluate at $s=0$ and $s=-2$:",
          math: "s=0 \\Rightarrow 40 = 4A \\Rightarrow A = 10; \\qquad s=-2 \\Rightarrow 40 = -2C \\Rightarrow C = -20"
        },
        {
          heading: "2. Compare coefficients of $s^2$ (`تم مقارنة معاملات`)",
          body: "Note: on the LHS the coefficient of $s^2$ is $0$; on the RHS it is $A + B = 0$, giving $B = -10$. (Page 6 alternatively compares coefficients of $s^1$ or $s^2$ — wait: Page 6 writes $0 = 4A + 2B + C$ which is the $s^1$ coefficient! Check: $4(10) + 2B - 20 = 0 \\Rightarrow 2B = -20 \\Rightarrow B = -10$!)",
          math: "s^1\\text{ coeff: } 0 = 4A + 2B + C \\implies 40 + 2B - 20 = 0 \\implies B = -10"
        },
        {
          heading: "3. Inverse Laplace Transform",
          body: "Invert each term using $u(t) \\leftrightarrow 1/s$, $e^{-2t}u(t) \\leftrightarrow 1/(s+2)$, and $te^{-2t}u(t) \\leftrightarrow 1/(s+2)^2$:",
          math: "v_o(t) = 10u(t) - 10e^{-2t}u(t) - 20t\\,e^{-2t}u(t)\\text{ V}"
        }
      ],
      arabicNotes: [
        { arabic: "تم مقارنة معاملات $s^1$", english: "Compared coefficients of $s^1$ (gives $0 = 4A + 2B + C \\Rightarrow B = -10$)" }
      ],
      watchOuts: [
        "Always check IVT & FVT on your final expression! At $t=0^+$: $10 - 10 - 0 = 0\\text{ V}$ (correct, inductor blocks sudden jump in $I_2$). At $t\\to\\infty$: $10\\text{ V} = (2.5\\text{ A})(4\\,\\Omega)$ (cap is OC, inductor is SC)!"
      ],
      selfCheck: {
        question: "At $t \\to \\infty$, verify $v_o(\\infty) = 10\\text{ V}$ directly by DC inspection of Figure 1.",
        answer: "In DC steady state, the $\\frac{1}{4}\\text{ F}$ capacitor is open and the $1\\text{ H}$ inductor is a short, so all $2.5\\text{ A}$ flows through $4\\,\\Omega \\Rightarrow v_o(\\infty) = 2.5 \\times 4 = 10\\text{ V}$."
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sec2/page-07.jpg",
      title: "Sheet 2 — Problem 2 (Part 1): Exponential Source Nodal Analysis",
      tag: "Problem 2",
      sheetRef: { unitId: "sheet2", page: 1, label: "View Sheet 2 — Q2" },
      summary:
        "Converts Sheet 2 Q2 ($15e^{-2t}u(t)\\text{ V}$, $1\\,\\Omega$, $2\\text{ H}$, $2\\,\\Omega$) into the s-domain and applies KCL at the output node $V_o(s)$ to find $V_o(s) = \\frac{30s}{(s+2)(3s+1)}$.",
      givens:
        "Source $v_s(t) = 15e^{-2t}u(t)\\text{ V}$, series resistor $1\\,\\Omega$, parallel branches $2\\text{ H}$ and $2\\,\\Omega$, zero initial current $i_L(0)=0$.",
      formulas: [
        { label: "s-Domain Equivalents", latex: "V_s(s) = \\frac{15}{s+2}, \\quad Z_L = 2s, \\quad R_1=1\\,\\Omega, \\; R_2=2\\,\\Omega" },
        { label: "Nodal Output $V_o(s)$", latex: "V_o(s) = \\frac{30s}{(s+2)(3s+1)}" }
      ],
      steps: [
        {
          heading: "1. Transform source & elements to the s-domain",
          body: "Transform $15e^{-2t}u(t) \\to \\frac{15}{s+2}$ and $2\\text{ H} \\to 2s$.",
          math: "V_s(s) = \\frac{15}{s+2}, \\qquad Z_L = 2s"
        },
        {
          heading: "2. Write KCL at the top output node $V_o$",
          body: "Incoming branch current from source equals outgoing currents through $2s$ and $2\\,\\Omega$:",
          math: "\\frac{\\frac{15}{s+2} - V_o}{1} = \\frac{V_o}{2s} + \\frac{V_o}{2}"
        },
        {
          heading: "3. Solve algebraically for $V_o(s)$",
          body: "Group terms: $V_o\\left(1 + \\frac{1}{2} + \\frac{1}{2s}\\right) = V_o\\left(\\frac{3s+1}{2s}\\right) = \\frac{15}{s+2}$. Multiply through by $\\frac{2s}{3s+1}$:",
          math: "V_o(s) = \\frac{15(2s)}{(s+2)(3s+1)} = \\frac{30s}{(s+2)(3s+1)}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Handwritten Sketch Typo:** Top-left figure label reads `5e^{-2t}u(t)` (missing the `1` of `15`), while the s-domain source right next to it and on Sheet 2 p.1 are correctly $\\frac{15}{s+2}$."
      ],
      selfCheck: {
        question: "What is the time constant $\\tau$ of the natural pole in $3s + 1 = 0$?",
        answer: "Pole is $s = -1/3 \\Rightarrow \\tau = 3\\text{ s}$ (also equal to $L / R_{\\text{th}} = 2 / (1\\parallel 2) = 2 / (2/3) = 3\\text{ s}$!)."
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sec2/page-08.jpg",
      title: "Sheet 2 — Problem 2 (Part 2): Partial Fraction Expansion",
      tag: "Problem 2",
      sheetRef: { unitId: "sheet2", page: 1, label: "View Sheet 2 — Q2" },
      summary:
        "Expands $V_o(s) = \\frac{30s}{(s+2)(3s+1)}$ into simple first-order poles ($A=12$, $B=-6$) and normalizes $\\frac{6}{3s+1}$ to $\\frac{2}{s + 1/3}$.",
      givens: "From Page 7: $V_o(s) = \\frac{30s}{(s+2)(3s+1)} = \\frac{A}{s+2} + \\frac{B}{3s+1}$.",
      formulas: [
        { label: "Residues", latex: "A = 12, \\qquad B = -6" },
        { label: "Normalized Form", latex: "V_o(s) = \\frac{12}{s+2} - \\frac{2}{s + \\frac{1}{3}}" }
      ],
      steps: [
        {
          heading: "1. Find $A$ and $B$",
          body: "From $30s = A(3s+1) + B(s+2)$: plug $s = -2$ to get $-60 = -5A \\Rightarrow A = 12$; plug $s = -\\frac{1}{3}$ to get $-10 = B(\\frac{5}{3}) \\Rightarrow B = -6$.",
          math: "A = 12, \\qquad B = -6"
        },
        {
          heading: "2. Factor out $3$ from $3s+1$ before Inverse Laplace",
          body: "To match the standard pair $\\frac{1}{s+a}$, divide numerator and denominator of $\\frac{-6}{3s+1}$ by $3$:",
          math: "V_o(s) = \\frac{12}{s+2} - \\frac{6/3}{s + 1/3} = \\frac{12}{s+2} - \\frac{2}{s + \\frac{1}{3}}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Never invert $\\frac{6}{3s+1}$ as $6e^{-t/3}$ — always make the coefficient of $s$ equal to $1$ first!"
      ],
      selfCheck: {
        question: "Does $v_o(0^+)$ equal $10\\text{ V}$? Check using Voltage Division at $t=0^+$.",
        answer: "At $t=0^+$, $i_L(0^+)=0$ (inductor acts like OC momentarily), so $15\\text{ V}$ divides across $1\\,\\Omega$ and $2\\,\\Omega$: $v_o(0^+) = 15\\times\\frac{2}{1+2} = 10\\text{ V} = 12 - 2$!"
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/sec2/page-09.jpg",
      title: "Sheet 2 — Problem 2 Final Answer & Problem 3 (Part 1): Switched RC",
      tag: "Problem 2 & 3",
      sheetRef: { unitId: "sheet2", page: 1, label: "View Sheet 2 — Q2 & Q3" },
      summary:
        "Finishes Q2 ($v_o(t)=(12e^{-2t}-2e^{-t/3})u(t)\\text{ V}$) and starts Q3: analyzing $t < 0$ to find $v_C(0) = V_o$, then converting the $t > 0$ parallel $I_o$-$R$-$C$ circuit into the s-domain.",
      givens:
        "Q3: For $t < 0$, switch at $b$ connects $V_o$ directly across $R \\parallel C$. At $t=0$, switch throws to $a$, connecting $I_o$ across $R \\parallel C$.",
      formulas: [
        { label: "Q2 Final Output", latex: "v_o(t) = \\left(12e^{-2t} - 2e^{-\\frac{1}{3}t}\\right)u(t)\\text{ V}" },
        { label: "Q3 Initial Voltage", latex: "v_c(0^-) = v_c(0^+) = V_o" }
      ],
      steps: [
        {
          heading: "1. Complete Q2 via Inverse Laplace",
          body: "Inverting $\\frac{12}{s+2} - \\frac{2}{s+1/3}$ gives:",
          math: "v_o(t) = \\left(12e^{-2t} - 2e^{-\\frac{1}{3}t}\\right)u(t)\\text{ V}"
        },
        {
          heading: "2. Q3 at $t < 0$: Find initial capacitor voltage",
          body: "In DC steady state with switch at $b$, the capacitor is open and sits directly across voltage source $V_o$.",
          math: "v_c(0) = V_o"
        },
        {
          heading: "3. Q3 at $t > 0$: Draw s-domain equivalent",
          body: "Current source $I_o \\to \\frac{I_o}{s}$, resistor $R \\to R$, and capacitor $C$ with $v_c(0)=V_o$ is modeled as $\\frac{1}{sC}$ in parallel with upward current source $C v_c(0) = CV_o$.",
          math: "I_s(s) = \\frac{I_o}{s} + C V_o"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Why did Page 9 choose the parallel current-source model ($CV_o$ in parallel with $1/sC$) instead of the series voltage-source model?",
        answer: "Because $I_o$, $R$, and $C$ are all in parallel — one KCL equation solves the entire circuit in a single line!"
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/sec2/page-10.jpg",
      title: "Sheet 2 — Problem 3 (Part 2): Single-Node KCL & Partial Fractions Setup",
      tag: "Problem 3",
      sheetRef: { unitId: "sheet2", page: 1, label: "View Sheet 2 — Q3" },
      summary:
        "Solves the single-node KCL equation for $V(s)$ in symbolic form using $\\tau = RC$, splitting forced step response and natural initial-voltage response.",
      givens: "Node voltage $V(s)$ across parallel $I_o/s$, $R$, $1/(Cs)$, and $CV_o$.",
      formulas: [
        { label: "KCL Equation", latex: "\\frac{I_o}{s} + C V_o = V(s)\\left(\\frac{1}{R} + Cs\\right)" },
        { label: "Symbolic $V(s)$", latex: "V(s) = \\frac{\\frac{R}{\\tau} I_o}{s\\left(s + \\frac{1}{\\tau}\\right)} + \\frac{V_o}{s + \\frac{1}{\\tau}}, \\qquad \\tau = RC" }
      ],
      steps: [
        {
          heading: "1. Write KCL and factor out $V(s)$",
          body: "Equate currents entering from $I_o/s$ and $CV_o$ to currents leaving through $R$ and $C$:",
          math: "V(s)\\left(\\frac{1 + sCR}{R}\\right) = \\frac{I_o}{s} + C V_o"
        },
        {
          heading: "2. Express in terms of time constant $\\tau = RC$",
          body: "Multiply both sides by $\\frac{R}{1+sRC} = \\frac{R}{1+s\\tau}$, then divide numerator and denominator by $\\tau$ to isolate monic $(s + 1/\\tau)$:",
          math: "V(s) = \\frac{R I_o}{s(1+s\\tau)} + \\frac{V_o\\tau}{1+s\\tau} = \\frac{(R/\\tau)I_o}{s(s + 1/\\tau)} + \\frac{V_o}{s + 1/\\tau}"
        },
        {
          heading: "3. Set up Partial Fractions for the first term",
          body: "Write $\\frac{(R/\\tau)I_o}{s(s+1/\\tau)} = \\frac{A}{s} + \\frac{B}{s+1/\\tau}$ so $\\frac{R}{\\tau}I_o = A(s + 1/\\tau) + Bs$.",
          math: "\\frac{R}{\\tau}I_o = A\\left(s + \\frac{1}{\\tau}\\right) + Bs"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice how clean the division by $\\tau$ is: $CV_o \\cdot R = V_o\\tau$, so $\\frac{V_o\\tau}{1+s\\tau}$ immediately becomes $\\frac{V_o}{s + 1/\\tau}$!"
      ],
      selfCheck: {
        question: "Which term in $V(s)$ is the zero-state response and which is the zero-input response?",
        answer: "First term $\\frac{(R/\\tau)I_o}{s(s+1/\\tau)}$ is zero-state (due to $I_o$); second term $\\frac{V_o}{s+1/\\tau}$ is zero-input (due to initial voltage $V_o$)."
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/sec2/page-11.jpg",
      title: "Sheet 2 — Problem 3 (Final) + Dual Switching RL Lecture Example",
      tag: "Problem 3 · Lec Dual",
      sheetRef: { unitId: "sheet2", page: 1, label: "View Sheet 2 — Q3" },
      summary:
        "Completes Q3 ($v(t) = (V_o - I_o R)e^{-t/RC} + I_o R$) and pairs the **Lecture-Only Dual Switching RL Example** from Chapter 2 Slides 48–51.",
      givens: "From Page 10: $\\frac{R}{\\tau}I_o = A(s+1/\\tau) + Bs$.",
      formulas: [
        { label: "Q3 Switched RC Result", latex: "v(t) = (V_o - I_o R)e^{-t/\\tau} + I_o R, \\quad \\tau = RC" },
        { label: "Lecture Dual (Switched RL)", latex: "i(t) = \\left(I_o - \\frac{V_o}{R}\\right)e^{-t/\\tau} + \\frac{V_o}{R}, \\quad \\tau = \\frac{L}{R}" }
      ],
      steps: [
        {
          heading: "1. Evaluate $A$ and $B$ and invert to time domain",
          body: "Plug $s=0 \\Rightarrow A = R I_o$; plug $s=-1/\\tau \\Rightarrow B = -R I_o$. Combine with $\\frac{V_o}{s+1/\\tau}$:",
          math: "V(s) = \\frac{R I_o}{s} - \\frac{R I_o}{s + 1/\\tau} + \\frac{V_o}{s + 1/\\tau} \\implies v(t) = (V_o - I_o R)e^{-t/\\tau} + I_o R \\;\\;(t>0)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice this matches the general 1st-order complete response template: $x(t) = [x(0) - x(\\infty)]e^{-t/\\tau} + x(\\infty)$!"
      ],
      selfCheck: {
        question: "What is the dual inductor problem on Lec Ch. 2 Slides 48–50 when a series $R$-$L$ switches from $I_o$ to $V_o$?",
        answer: "$i(t) = \\left(I_o - \\frac{V_o}{R}\\right)e^{-t/\\tau} + \\frac{V_o}{R}$, with time constant $\\tau = L/R$."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [48, 49, 50, 51],
        refOnly: false,
        slides: [
          { page: 48, label: "Ch.2 p.48", title: "Dual Switching RL Problem Statement", image: "assets/pages/lec-ch2/page-48.jpg" },
          { page: 49, label: "Ch.2 p.49", title: "Series s-Domain Solution (V_o/s + LI_o)", image: "assets/pages/lec-ch2/page-49.jpg" },
          { page: 50, label: "Ch.2 p.50", title: "Natural + Forced / Step Response Split", image: "assets/pages/lec-ch2/page-50.jpg" }
        ],
        lectureExtras: [
          "**Lecture-Only Dual Example (Slides 48–50):** Dual of Sheet 2 Q3! Switch moves from current source $I_o$ to voltage source $V_o$ feeding series $R$-$L$: mesh gives $I(s)(R+sL) - LI_o - V_o/s = 0 \\implies i(t) = I_o e^{-t/\\tau} + \\frac{V_o}{R}(1 - e^{-t/\\tau})$.",
          "**Critical Slide Typo Catch (Slides 49–50):** Both slides write `where τ = R/L` in the prose sentence right under $e^{-t/\\tau}$ — that is a typo! From $s + R/L$, the true RL time constant is **$\\tau = L/R$**."
        ]
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/sec2/page-12.jpg",
      title: "Sheet 2 — Problem 4 (Part 1): Non-Zero ICs & KCL Setup",
      tag: "Problem 4",
      sheetRef: { unitId: "sheet2", page: 1, label: "View Sheet 2 — Q4 (Fig. 4 on p.2)" },
      summary:
        "Sets up the parallel $R$-$L$-$C$ circuit of Q4 with ALL three sources active simultaneously: $10u(t)\\text{ V}$, $i_L(0)=-1\\text{ A}$, and $v_C(0)=+5\\text{ V}$, forming the nodal equation at $V_1(s)$.",
      givens:
        "$v_s(t) = 10u(t)\\text{ V} \\to \\frac{10}{s}$, $R = \\frac{10}{3}\\,\\Omega$, $L = 5\\text{ H} \\to 5s$ with $i_L(0) = -1\\text{ A}$, $C = 0.1\\text{ F} \\to \\frac{10}{s}$ with $v_C(0) = +5\\text{ V}$.",
      formulas: [
        { label: "Nodal KCL at $V_1$", latex: "\\frac{V_1 - 10/s}{10/3} + \\frac{V_1}{5s} + \\frac{i_L(0)}{s} + \\frac{V_1 - v_C(0)/s}{10/s} = 0" },
        { label: "Simplified Node Equation", latex: "\\frac{V_1}{10}(s^2 + 3s + 2) = 4 + 0.5s" }
      ],
      steps: [
        {
          heading: "1. Convert all elements and initial conditions to $s$-domain",
          body: "Use parallel IC model $\\frac{i(0)}{s}$ downward across inductor $5s$, and series IC model $\\frac{v(0)}{s}$ ($+$ on top) in series with capacitor $\\frac{10}{s}$.",
          math: "I_L(s) = \\frac{V_1}{5s} + \\frac{i_L(0)}{s} = \\frac{V_1}{5s} - \\frac{1}{s}, \\qquad I_C(s) = \\frac{V_1 - 5/s}{10/s} = \\frac{sV_1}{10} - 0.5"
        },
        {
          heading: "2. Combine KCL terms at $V_1$",
          body: "Group $V_1$ terms on the left and known sources ($3/s + 1/s + 0.5 = 4/s + 0.5$) on the right:",
          math: "\\frac{V_1}{10}\\left(\\frac{s^2 + 3s + 2}{s}\\right) = \\frac{4 + 0.5s}{s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice how using the **series** model for $C$ and **parallel** model for $L$ works cleanly as long as you write the exact branch currents into KCL!"
      ],
      selfCheck: {
        question: "In $I_L(s) = \\frac{V_1}{5s} + \\frac{i_L(0)}{s}$, why did $+\\frac{i_L(0)}{s}$ become $-\\frac{1}{s}$?",
        answer: "Because the given initial downward inductor current is $i_L(0) = -1\\text{ A}$."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [27, 28],
        refOnly: false,
        slides: [
          { page: 27, label: "Ch.2 p.27", title: "Sheet 2 Q4 Problem Statement (Slides)", image: "assets/pages/lec-ch2/page-27.jpg" },
          { page: 28, label: "Ch.2 p.28", title: "Sheet 2 Q4 Parallel-IC Nodal Solution", image: "assets/pages/lec-ch2/page-28.jpg" }
        ],
        lectureExtras: [
          "Lecture Slide 28 models BOTH $L$ and $C$ with parallel current sources ($1/s$ upward for $L$, and $CV_0 = 0.5\\text{ A}$ upward for $C$), giving the exact same nodal equation directly!"
        ]
      }
    },
    {
      pageNumber: 13,
      image: "assets/pages/sec2/page-13.jpg",
      title: "Sheet 2 — Problem 4 (Part 2): Capacitor Voltage $v_C(t)$",
      tag: "Problem 4",
      sheetRef: { unitId: "sheet2", page: 1, label: "View Sheet 2 — Q4" },
      summary:
        "Solves for capacitor voltage $V_1(s) = \\frac{40 + 5s}{(s+1)(s+2)}$, performs partial fractions ($A=35, B=-30$), and recovers $v_C(t) = (35e^{-t} - 30e^{-2t})u(t)\\text{ V}$.",
      givens: "From Page 12: $\\frac{V_1}{10}(s^2+3s+2) = 4 + 0.5s$.",
      formulas: [
        { label: "Capacitor Voltage $V_1(s)$", latex: "V_1(s) = \\frac{40 + 5s}{s^2 + 3s + 2} = \\frac{35}{s+1} - \\frac{30}{s+2}" },
        { label: "Time-Domain $v_C(t)$", latex: "v_C(t) = \\left(35e^{-t} - 30e^{-2t}\\right)u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Factor $s^2+3s+2 = (s+1)(s+2)$",
          body: "Multiply $(4 + 0.5s)$ by $10$ to get $40 + 5s$, and cancel $s$ from both sides.",
          math: "V_1(s) = \\frac{40 + 5s}{(s+1)(s+2)} = \\frac{A}{s+1} + \\frac{B}{s+2}"
        },
        {
          heading: "2. Find $A$ and $B$ and invert",
          body: "Evaluate $40 + 5s = A(s+2) + B(s+1)$ at $s=-1 \\Rightarrow A = 35$, and $s=-2 \\Rightarrow -B = 30 \\Rightarrow B = -30$.",
          math: "v_C(t) = \\left(35e^{-t} - 30e^{-2t}\\right)u(t)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Sanity check at $t=0^+$: $v_C(0^+) = 35 - 30 = +5\\text{ V}$, matching the given initial capacitor voltage!"
      ],
      selfCheck: {
        question: "What is $v_C(\\infty)$ from the formula $35e^{-t}-30e^{-2t}$ and why physically?",
        answer: "$v_C(\\infty) = 0\\text{ V}$, because at DC steady state the $5\\text{ H}$ inductor acts as a short circuit across the $0.1\\text{ F}$ capacitor!"
      }
    },
    {
      pageNumber: 14,
      image: "assets/pages/sec2/page-14.jpg",
      title: "Sheet 2 — Problem 4 (Part 3): Inductor Current $I(s)$ via Partial Fractions",
      tag: "Problem 4",
      sheetRef: { unitId: "sheet2", page: 1, label: "View Sheet 2 — Q4" },
      summary:
        "Uses $I_L(s) = \\frac{V_1(s)}{5s} - \\frac{1}{s}$ to compute $I(s) = \\frac{3}{s} - \\frac{7}{s+1} + \\frac{3}{s+2}$ for the inductor current in Q4.",
      givens: "From Page 12–13: $V_1(s) = \\frac{40+5s}{(s+1)(s+2)}$, and $I_L(s) = I_1(s) + I_2(s) = \\frac{V_1}{5s} - \\frac{1}{s}$.",
      formulas: [
        { label: "First Term $I_1(s)$", latex: "I_1(s) = \\frac{8+s}{s(s+1)(s+2)} = \\frac{4}{s} - \\frac{7}{s+1} + \\frac{3}{s+2}" },
        { label: "Total $I(s)$", latex: "I(s) = I_1(s) - \\frac{1}{s} = \\frac{3}{s} - \\frac{7}{s+1} + \\frac{3}{s+2}" }
      ],
      steps: [
        {
          heading: "1. Simplify $I_1(s) = V_1(s) / (5s)$",
          body: "Dividing $40+5s$ by $5$ yields $8+s$:",
          math: "I_1(s) = \\frac{8+s}{s(s+1)(s+2)} = \\frac{A}{s} + \\frac{B}{s+1} + \\frac{C}{s+2}"
        },
        {
          heading: "2. Solve $A, B, C$ and subtract $\\frac{1}{s}$",
          body: "At $s=0$: $8=2A\\Rightarrow A=4$; $s=-1$: $7=-B\\Rightarrow B=-7$; $s=-2$: $6=2C\\Rightarrow C=3$. Combining $\\frac{4}{s} - \\frac{1}{s} = \\frac{3}{s}$ gives $I(s)$.",
          math: "I(s) = \\frac{3}{s} - \\frac{7}{s+1} + \\frac{3}{s+2}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Crucial Distinction:** Do NOT forget the $-\\frac{1}{s}$ ($= i_L(0)/s$) branch when finding inductor current $i_L(t)$! $V_1/(5s)$ alone is only the current through the impedance branch, NOT the total inductor current."
      ],
      selfCheck: {
        question: "Check $i_L(0^+)$ and $i_L(\\infty)$ from $I(s) = \\frac{3}{s} - \\frac{7}{s+1} + \\frac{3}{s+2}$.",
        answer: "$i_L(0^+) = 3 - 7 + 3 = -1\\text{ A}$ (matches given IC!); $i_L(\\infty) = 3\\text{ A}$ (which equals $\\frac{10\\text{ V}}{10/3\\,\\Omega}$ since $L$ is a DC short!)."
      }
    },
    {
      pageNumber: 15,
      image: "assets/pages/sec2/page-15.jpg",
      title: "Sheet 2 — Q4 Final Current & Q5 (Part 1): Superposition Source 1 ($10/s$)",
      tag: "Problem 4 & 5",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q5" },
      summary:
        "Writes the final Q4 inductor current $i_L(t) = (3 - 7e^{-t} + 3e^{-2t})u(t)\\text{ A}$, then begins Q5 by solving Q4's circuit with ONLY the $10u(t)$ source active ($i_L(0)=0, v_C(0)=0$).",
      givens: "Source 1 active: $V_s = \\frac{10}{s}$, with $i_L(0)=0$ and $v_C(0)=0$ turned off.",
      formulas: [
        { label: "Q4 Final Current", latex: "i_L(t) = \\left(3 - 7e^{-t} + 3e^{-2t}\\right)u(t)\\text{ A}" },
        { label: "Source 1 Nodal Equation", latex: "V_1(s)\\,(s^2 + 3s + 2) = 30" }
      ],
      steps: [
        {
          heading: "1. Write KCL with only $10/s$ active",
          body: "With $i_L(0)=0$ and $v_C(0)=0$ set to zero, nodal analysis at $V_1$ gives:",
          math: "\\frac{V_1 - 10/s}{10/3} + \\frac{V_1}{5s} + \\frac{V_1}{10/s} = 0 \\implies V_1(s)\\left(\\frac{3}{10} + \\frac{1}{5s} + \\frac{s}{10}\\right) = \\frac{3}{s}"
        },
        {
          heading: "2. Simplify to $V_1(s) = \\frac{30}{(s+1)(s+2)}$",
          body: "Multiply both sides by $10s$:",
          math: "V_1(s^2 + 3s + 2) = 30 \\implies V_1(s) = \\frac{30}{(s+1)(s+2)}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "How many separate sub-circuits must be solved when applying superposition to Sheet 2 Q5?",
        answer: "Three sub-circuits: (1) $v_s = 10/s$ alone, (2) initial current $i_L(0)/s = 1/s$ alone, and (3) initial voltage $v_C(0)/s = 5/s$ alone."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [29, 30],
        refOnly: false,
        slides: [
          { page: 29, label: "Ch.2 p.29", title: "Sheet 2 Q5 Statement (Slides)", image: "assets/pages/lec-ch2/page-29.jpg" },
          { page: 30, label: "Ch.2 p.30", title: "Superposition Concept & Source 1", image: "assets/pages/lec-ch2/page-30.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 16,
      image: "assets/pages/sec2/page-16.jpg",
      title: "Sheet 2 — Problem 5 (Part 2): Finish Source 1 ($V_1, I_1$)",
      tag: "Problem 5",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q5" },
      summary:
        "Expands $V_1(s) = \\frac{30}{(s+1)(s+2)}$ into $\\frac{30}{s+1} - \\frac{30}{s+2}$, giving $v_1(t) = (30e^{-t} - 30e^{-2t})u(t)\\text{ V}$ and branch current $I_1(s) = \\frac{1}{5s}(\\frac{30}{s+1}-\\frac{30}{s+2})$.",
      givens: "From Page 15: $V_1(s) = \\frac{30}{(s+1)(s+2)}$.",
      formulas: [
        { label: "Source 1 Voltage", latex: "V_1(s) = \\frac{30}{s+1} - \\frac{30}{s+2} \\implies v_1(t) = \\left(30e^{-t} - 30e^{-2t}\\right)u(t)" },
        { label: "Source 1 Current", latex: "I_1(s) = \\frac{1}{5s}\\left(\\frac{30}{s+1} - \\frac{30}{s+2}\\right)" }
      ],
      steps: [
        {
          heading: "1. Partial fractions for $V_1(s)$",
          body: "From $30 = A(s+2) + B(s+1)$: $s=-1 \\Rightarrow A=30$, $s=-2 \\Rightarrow B=-30$.",
          math: "v_1(t) = (30e^{-t} - 30e^{-2t})u(t)\\text{ V}"
        },
        {
          heading: "2. Express $I_1(s)$ cleanly for final summation",
          body: "Since $i_L(0)=0$ in Sub-circuit 1, inductor current is simply $I_1(s) = V_1(s)/(5s)$. (Wait until all 3 currents are summed on Page 19–20 before expanding $1/s$ — smart time-saver!)",
          math: "I_1(s) = \\frac{1}{5s}\\left(\\frac{30}{s+1} - \\frac{30}{s+2}\\right)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note the crossed-out circuit sketch in the middle was drawn for Source 2 with $V_2$ accidentally labeled inside Source 1's page — Source 2 continues cleanly at the top of Page 17!"
      ],
      selfCheck: {
        question: "Why keep $I_1(s)$ factored as $\\frac{1}{5s}(\\dots)$ instead of taking $\\mathcal{L}^{-1}\\{I_1(s)\\}$ right away?",
        answer: "Summing $I_1(s)+I_2(s)+I_3(s)$ in the $s$-domain first lets you combine all numerators over $(s+1)$ and $(s+2)$ so you only run Partial Fractions ONCE on $I(s)$!"
      }
    },
    {
      pageNumber: 17,
      image: "assets/pages/sec2/page-17.jpg",
      title: "Sheet 2 — Problem 5 (Part 3): Source 2 ($i_L(0)/s$ Alone)",
      tag: "Problem 5",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q5" },
      summary:
        "Turns off $v_s$ (short circuit) and $v_C(0)$ (short circuit), leaving only initial inductor current $i_L(0)/s = -1/s$ to obtain $v_2(t) = (10e^{-t} - 10e^{-2t})u(t)\\text{ V}$.",
      givens: "Voltage source $v_s = 0$ (short), $v_C(0) = 0$ (no IC source), only $\\frac{i_L(0)}{s} = -\\frac{1}{s}$ downward.",
      formulas: [
        { label: "KCL for Source 2", latex: "\\frac{V_2}{10/3} + \\frac{V_2}{5s} + \\frac{V_2}{10/s} + \\frac{-1}{s} = 0" },
        { label: "Source 2 Output", latex: "V_2(s) = \\frac{10}{(s+1)(s+2)} = \\frac{10}{s+1} - \\frac{10}{s+2} \\implies v_2(t) = (10e^{-t} - 10e^{-2t})u(t)" }
      ],
      steps: [
        {
          heading: "1. Solve KCL for $V_2(s)$",
          body: "Move $-1/s$ to RHS as $+1/s$ and multiply both sides by $10s$:",
          math: "V_2\\left(s^2 + 3s + 2\\right) = 10 \\implies V_2(s) = \\frac{10}{(s+1)(s+2)}"
        },
        {
          heading: "2. Partial fractions & time-domain $v_2(t)$",
          body: "At $s=-1 \\Rightarrow A=10$; $s=-2 \\Rightarrow B=-10$.",
          math: "v_2(t) = \\left(10e^{-t} - 10e^{-2t}\\right)u(t)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note on Page 17 label `[13]` at bottom is the original hand-written page counter; `v_2(t) = (10e^{-t} - 10e^{-2t})u(t)`."
      ],
      selfCheck: {
        question: "Why does turning off the $10/s$ voltage source create a short circuit to ground on the left side of the $10/3\\,\\Omega$ resistor?",
        answer: "An independent voltage source set to zero ($0\\text{ V}$) acts as a short circuit (wire)."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [31],
        refOnly: false,
        slides: [
          { page: 31, label: "Ch.2 p.31", title: "Superposition Source 2 KCL (Slides)", image: "assets/pages/lec-ch2/page-31.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 18,
      image: "assets/pages/sec2/page-18.jpg",
      title: "Sheet 2 — Problem 5 (Part 4): Source 3 ($v_C(0)/s$ Alone)",
      tag: "Problem 5",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q5" },
      summary:
        "Sets $v_s = 0$ and $i_L(0) = 0$, leaving only the capacitor initial-voltage source $V_0/s = 5/s$, yielding $V_3(s) = \\frac{5s}{(s+1)(s+2)} = \\frac{10}{s+2} - \\frac{5}{s+1}$.",
      givens: "Only $v_C(0)/s = 5/s$ active; $v_s=0$ (SC) and $i_L(0)=0$ (OC).",
      formulas: [
        { label: "Source 3 Current", latex: "I_2(s) = \\frac{V_2}{5s} - \\frac{1}{s}" },
        { label: "Source 3 KCL & $V_3(s)$", latex: "\\frac{V_3}{10/3} + \\frac{V_3}{5s} + \\frac{V_3 - 5/s}{10/s} = 0 \\implies V_3(s) = \\frac{5s}{(s+1)(s+2)}" }
      ],
      steps: [
        {
          heading: "1. Write Source 2 inductor current $I_2(s)$ at top of page",
          body: "From Page 17, include Source 2's active $-1/s$ branch when writing $I_2(s)$:",
          math: "I_2(s) = \\frac{1}{5s}\\left(\\frac{10}{s+1} - \\frac{10}{s+2}\\right) - \\frac{1}{s}"
        },
        {
          heading: "2. Solve Source 3 KCL for $V_3(s)$",
          body: "Simplifying KCL gives $V_3(s^2+3s+2) = 5s \\Rightarrow V_3(s) = \\frac{5s}{(s+1)(s+2)}$. Partial fractions give $A=10$ (at $s=-2$) and $B=-5$ (at $s=-1$).",
          math: "V_3(s) = \\frac{10}{s+2} - \\frac{5}{s+1}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Why does $I_3(s) = \\frac{V_3(s)}{5s}$ have no $-1/s$ term, unlike $I_2(s)$?",
        answer: "Because in Sub-circuit 3, the initial inductor current $i_L(0)/s$ is turned OFF ($=0$)."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [32],
        refOnly: false,
        slides: [
          { page: 32, label: "Ch.2 p.32", title: "Superposition Source 3 KCL (Slides)", image: "assets/pages/lec-ch2/page-32.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 19,
      image: "assets/pages/sec2/page-19.jpg",
      title: "Sheet 2 — Problem 5 (Part 5): Combine Voltages & Sum $I(s)$",
      tag: "Problem 5",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q5" },
      summary:
        "Sums $v_1(t)+v_2(t)+v_3(t)$ to confirm $v(t) = (35e^{-t}-30e^{-2t})u(t)\\text{ V}$ and combines $I_1(s)+I_2(s)+I_3(s)$ into a single fraction for $I(s)$.",
      givens: "$v_3(t) = (10e^{-2t} - 5e^{-t})u(t)$ plus $v_1(t), v_2(t)$ from Pages 16–17.",
      formulas: [
        { label: "Total Voltage Sum", latex: "v(t) = (30+10-5)e^{-t}u(t) + (-30-10+10)e^{-2t}u(t) = (35e^{-t}-30e^{-2t})u(t)\\text{ V}" },
        { label: "Total Current Setup", latex: "I(s) = \\frac{1}{5s}\\left[-5 + \\frac{35}{s+1} - \\frac{30}{s+2}\\right]" }
      ],
      steps: [
        {
          heading: "1. Finish $v_3(t)$ & add $v_1 + v_2 + v_3$",
          body: "Summing coefficients of $e^{-t}$: $30+10-5 = 35$; coefficients of $e^{-2t}$: $-30-10+10 = -30$ — exact match to Q4!",
          math: "v(t) = \\left(35e^{-t} - 30e^{-2t}\\right)u(t)\\text{ V}"
        },
        {
          heading: "2. Sum $I_1(s) + I_2(s) + I_3(s)$",
          body: "Combine the $\\frac{1}{5s}$ fractions and factor $-\\frac{1}{s} = \\frac{1}{5s}(-5)$ inside the bracket:",
          math: "I(s) = \\frac{1}{5s}\\left[\\frac{-5(s+1)(s+2) + 35(s+2) - 30(s+1)}{(s+1)(s+2)}\\right]"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Factor $5$ out of $[-5(s+1)(s+2) + 35(s+2) - 30(s+1)]$ — what cancels?",
        answer: "The factor $5$ cancels with $5$ in $\\frac{1}{5s}$, leaving $I(s) = \\frac{1}{s}\\left[\\frac{-(s+1)(s+2) + 7(s+2) - 6(s+1)}{(s+1)(s+2)}\\right]$!"
      }
    },
    {
      pageNumber: 20,
      image: "assets/pages/sec2/page-20.jpg",
      title: "Sheet 2 — Problem 5 (Final): Total Current $i(t)$ Verified",
      tag: "Problem 5",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q5" },
      summary:
        "Evaluates the partial fractions for the summed $I(s) = \\frac{A}{s} + \\frac{B}{s+1} + \\frac{C}{s+2}$ ($A=3, B=-7, C=3$) to obtain $i(t) = (3 - 7e^{-t} + 3e^{-2t})u(t)\\text{ A}$, matching Q4 identically.",
      givens: "Numerator of $I(s)$: $-(s+1)(s+2) + 7(s+2) - 6(s+1)$.",
      formulas: [
        { label: "Total $I(s)$", latex: "I(s) = \\frac{3}{s} - \\frac{7}{s+1} + \\frac{3}{s+2}" },
        { label: "Final Inductor Current", latex: "i(t) = \\left(3 - 7e^{-t} + 3e^{-2t}\\right)u(t)\\text{ A}" }
      ],
      steps: [
        {
          heading: "1. Find $A$, $B$, $C$ by pole substitution",
          body: "Set $-(s+1)(s+2) + 7(s+2) - 6(s+1) = A(s+1)(s+2) + Bs(s+2) + Cs(s+1)$:",
          math: "s=0 \\Rightarrow -2+14-6 = 6 = 2A \\Rightarrow A=3; \\quad s=-1 \\Rightarrow 7 = -B \\Rightarrow B=-7; \\quad s=-2 \\Rightarrow 6 = 2C \\Rightarrow C=3"
        },
        {
          heading: "2. Inverse Laplace & compare to Q4",
          body: "Both $v_C(t)$ and $i_L(t)$ match Q4 Page 13 & Page 15 identically.",
          math: "i(t) = \\left(3 - 7e^{-t} + 3e^{-2t}\\right)u(t)\\text{ A}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Between Q4 (one nodal equation) and Q5 (superposition of 3 sources), when is Q5's method actually worth doing?",
        answer: "When you want to separate the **zero-state response** (due to external source $v_s$) from the **zero-input response** (due to initial energy stored in $L$ and $C$), or when initial conditions change between design cases."
      }
    },
    {
      pageNumber: 21,
      image: "assets/pages/sec2/page-21.jpg",
      title: "Sheet 2 — Problem 6 (Part a-1): s-Domain Thevenin Open-Circuit $V_{\\text{th}}$",
      tag: "Problem 6",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q6" },
      summary:
        "Begins Sheet 2 Q6 (dependent CCVS $4i_x$, $360u(t)\\text{ V}$, $1\\,\\Omega$, $1\\text{ F}$, $2\\,\\Omega$ load) by removing the $2\\,\\Omega$ load to find $I_x(s)$ and $V_{\\text{th}}(s)$.",
      givens:
        "$v_s = 360u(t)\\text{ V} \\to \\frac{360}{s}$, $R_1 = 1\\,\\Omega$, $C = 1\\text{ F} \\to \\frac{1}{s}$, dependent voltage source $4I_x$ ($+$ on top), load $R_L = 2\\,\\Omega$, zero initial energy.",
      formulas: [
        { label: "Open-Circuit Loop", latex: "-\\frac{360}{s} + I_x\\left(1 + \\frac{1}{s} + 4\\right) = 0 \\implies I_x = \\frac{360}{5s+1}" },
        { label: "Left-Loop $V_{\\text{th}}$ Equation", latex: "-\\frac{360}{s} + I_x + V_{\\text{th}} = 0" }
      ],
      steps: [
        {
          heading: "1. Disconnect the $2\\,\\Omega$ load resistor",
          body: "With the load terminals open-circuited, the same current $I_x$ flows through $1\\,\\Omega$, $\\frac{1}{s}$, and $4I_x$.",
          math: "\\left(5 + \\frac{1}{s}\\right)I_x = \\frac{360}{s} \\implies I_x = \\frac{360}{5s + 1}"
        },
        {
          heading: "2. Write KVL around the left loop for $V_{\\text{th}}$",
          body: "Going clockwise from bottom-left: $-\\frac{360}{s} + 1\\cdot I_x + V_{\\text{th}} = 0$, continued at the top of Page 22.",
          math: "V_{\\text{th}} = \\frac{360}{s} - \\frac{360}{5s+1}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Important Dependent-Source Rule:** You CANNOT simply short the $360/s$ source and combine impedances by series/parallel when finding $Z_{\\text{th}}$, because $4I_x$ depends on $I_x$! Either use $Z_{\\text{th}} = V_{\\text{th}}/I_{\\text{sc}}$ (as done on p.22) or apply a test source $V_{\\text{test}}/I_{\\text{test}}$ with independent source turned off."
      ],
      selfCheck: {
        question: "Why did $5 + 1/s$ appear instead of $1 + 1/s$ in KVL around the outer loop?",
        answer: "Because the dependent voltage source $4I_x$ contributes $4\\,I_x$ in series with $1\\cdot I_x$, acting like an extra $4\\,\\Omega$ around that loop ($1 + 4 = 5$)."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [33, 34, 35],
        refOnly: false,
        slides: [
          { page: 33, label: "Ch.2 p.33", title: "Lec Extra: Thevenin Example Statement ($10u(t)$ A)", image: "assets/pages/lec-ch2/page-33.jpg" },
          { page: 34, label: "Ch.2 p.34", title: "Lec Extra: Thevenin Step-by-Step Solution", image: "assets/pages/lec-ch2/page-34.jpg" },
          { page: 35, label: "Ch.2 p.35", title: "Lec Extra: $V_o(s) = 125/[s(s+4)]$ & IVT/FVT", image: "assets/pages/lec-ch2/page-35.jpg" }
        ],
        lectureExtras: [
          "**Extra Lecture Example (Slides 33–35):** The lecture slides illustrate s-domain Thevenin + IVT/FVT on a different circuit ($10u(t)\\text{ A}$ current source, $2\\,\\Omega, 1\\,\\Omega, 0.5\\text{ F}, 0.5\\text{ H}, 5\\,\\Omega$ load): $V_{\\text{th}} = 50/s$, $Z_{\\text{th}} = 2s + 3$, giving $V_o(s) = \\frac{125}{s(s+4)}$, $v_o(0^+)=0$, $v_o(\\infty)=31.25\\text{ V}$."
        ]
      }
    },
    {
      pageNumber: 22,
      image: "assets/pages/sec2/page-22.jpg",
      title: "Sheet 2 — Problem 6 (Part a-2): Find $I_{\\text{sc}}$ and $Z_{\\text{th}}$",
      tag: "Problem 6",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q6" },
      summary:
        "Simplifies $V_{\\text{th}} = \\frac{360(4s+1)}{s(5s+1)}$, shorts the output terminals to find $I_{\\text{sc}} = \\frac{360(1+4s)}{s}$, and divides to obtain $Z_{\\text{th}} = \\frac{1}{5s+1}$.",
      givens: "From Page 21: $V_{\\text{th}} = \\frac{360}{s} - \\frac{360}{5s+1}$.",
      formulas: [
        { label: "Thevenin Voltage", latex: "V_{\\text{th}}(s) = \\frac{360(4s+1)}{s(5s+1)}" },
        { label: "Short-Circuit Current", latex: "I_{\\text{sc}}(s) = I_x + I_2 = \\frac{360}{s} + 1440 = \\frac{360(1+4s)}{s}" },
        { label: "Thevenin Impedance", latex: "Z_{\\text{th}}(s) = \\frac{V_{\\text{th}}}{I_{\\text{sc}}} = \\frac{1}{5s+1}" }
      ],
      steps: [
        {
          heading: "1. Combine fractions for $V_{\\text{th}}(s)$",
          body: "$V_{\\text{th}} = \\frac{360(5s+1) - 360s}{s(5s+1)} = \\frac{360(4s+1)}{s(5s+1)}$.",
          math: "V_{\\text{th}}(s) = \\frac{360(4s+1)}{s(5s+1)}"
        },
        {
          heading: "2. Place a short circuit at the load port and find $I_{\\text{sc}}$",
          body: "With node voltage at the port forced to $0$, left-mesh current is $I_x = \\frac{360/s}{1} = \\frac{360}{s}$, and right-mesh current into the short is $I_2 = \\frac{4I_x}{1/s} = 4\\left(\\frac{360}{s}\\right)s = 1440$.",
          math: "I_{\\text{sc}} = I_x + I_2 = \\frac{360(1+4s)}{s}"
        },
        {
          heading: "3. Divide $V_{\\text{th}} / I_{\\text{sc}}$ to find $Z_{\\text{th}}(s)$",
          body: "Both $360(4s+1)$ and $s$ cancel cleanly!",
          math: "Z_{\\text{th}}(s) = \\frac{360(4s+1)}{s(5s+1)}\\cdot\\frac{s}{360(4s+1)} = \\frac{1}{5s+1}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice $Z_{\\text{th}} = \\frac{1}{5s+1}$ corresponds to a $1\\,\\Omega$ resistor in parallel with a $5\\text{ F}$ capacitor — the dependent source effectively multiplied the $1\\text{ F}$ capacitance by $5$!"
      ],
      selfCheck: {
        question: "Why does $I_{\\text{sc}} = I_x + I_2$ have a $+$ sign in Page 22?",
        answer: "By KCL at the top node of the short circuit, $I_x$ flows right into the short and $I_2$ (chosen counterclockwise from $4I_x$ toward the short) also flows down through the short!"
      }
    },
    {
      pageNumber: 23,
      image: "assets/pages/sec2/page-23.jpg",
      title: "Sheet 2 — Problem 6 (Part a-3): Connect $2\\,\\Omega$ Load to Find $V_o(s)$",
      tag: "Problem 6",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q6" },
      summary:
        "Reattaches the $2\\,\\Omega$ load across the Thevenin equivalent circuit ($V_{\\text{th}}, Z_{\\text{th}}$) and divides voltage to obtain $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)}$.",
      givens: "$V_{\\text{th}} = \\frac{360(4s+1)}{s(5s+1)}$, $Z_{\\text{th}} = \\frac{1}{5s+1}$, $R_L = 2\\,\\Omega$.",
      formulas: [
        { label: "Voltage Division", latex: "V_o(s) = V_{\\text{th}}\\cdot\\frac{2}{2 + Z_{\\text{th}}} = \\frac{720(4s+1)}{s(10s+3)}" },
        { label: "Monic Form", latex: "V_o(s) = \\frac{288(s + 0.25)}{s(s + 0.3)}" }
      ],
      steps: [
        {
          heading: "1. Substitute $V_{\\text{th}}$ and $Z_{\\text{th}}$ into the voltage divider",
          body: "Simplify $2 + \\frac{1}{5s+1} = \\frac{10s+3}{5s+1}$ so $(5s+1)$ cancels between $V_{\\text{th}}$ and denominator:",
          math: "V_o(s) = \\frac{720(4s+1)}{s(10s+3)}"
        },
        {
          heading: "2. Normalize numerator and denominator",
          body: "Factor $4$ from $(4s+1)$ ($720\\times 4 = 2880$) and $10$ from $(10s+3)$ ($2880/10 = 288$):",
          math: "V_o(s) = \\frac{288(s + 0.25)}{s(s + 0.3)}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "From $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)}$, what is the pole $s = -0.3$ physically?",
        answer: "With $Z_{\\text{th}} \\parallel 2\\,\\Omega = \\frac{1}{5s+1} \\parallel 2 = \\frac{2}{10s+3}$, the natural pole sits at $s = -0.3\\text{ rad/s}$ ($\\tau = 1/0.3 = 10/3\\text{ s}$)."
      }
    },
    {
      pageNumber: 24,
      image: "assets/pages/sec2/page-24.jpg",
      title: "Sheet 2 — Problem 6 (Part b): IVT & FVT Verification",
      tag: "Problem 6",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q6" },
      summary:
        "Applies Initial Value Theorem ($s\\to\\infty$) and Final Value Theorem ($s\\to 0$) directly to $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)}$, yielding $v_o(0^+) = 288\\text{ V}$ and $v_o(\\infty) = 240\\text{ V}$.",
      givens: "From Page 23: $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)}$.",
      formulas: [
        { label: "Initial Value (IVT)", latex: "v_o(0^+) = \\lim_{s\\to\\infty} s\\,V_o(s) = \\lim_{s\\to\\infty} \\frac{288(1 + 0.25/s)}{1 + 0.3/s} = 288\\text{ V}" },
        { label: "Final Value (FVT)", latex: "v_o(\\infty) = \\lim_{s\\to 0} s\\,V_o(s) = \\lim_{s\\to 0} \\frac{288(s+0.25)}{s+0.3} = 240\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Compute $v_o(0^+)$ (`try to reach 1/s form` for $s\\to\\infty$)",
          body: "Multiply by $s$ (canceling $s$ in denominator), then divide top and bottom by $s$ so every $1/s \\to 0$ as $s\\to\\infty$:",
          math: "v_o(0^+) = \\frac{288(1 + 0)}{1 + 0} = 288\\text{ V}"
        },
        {
          heading: "2. Compute $v_o(\\infty)$ (`try to reach s + ... form` for $s\\to 0$)",
          body: "After canceling $s$, evaluate directly at $s=0$ (safe since the remaining pole $s=-0.3$ is strictly in the LHP!):",
          math: "v_o(\\infty) = \\frac{288(0.25)}{0.3} = 240\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Sheet 2 Misprint:** Sheet 2 p.2 prints `(a) Use Thevenin... (a) Determine vo(0)... (c) Acquire vo(t)` (two `(a)` labels; the second is Part `(b)`).",
        "Physical check! At $t=0^+$, uncharged $1\\text{ F}$ capacitor is a short ($v_C=0$), so $360\\text{ V}$ drives $1\\,\\Omega \\to$ Wait: $i_x = \\frac{360-v_o}{1}$, $v_o = 4i_x$! Solving: $v_o = 4(360-v_o) \\Rightarrow 5v_o = 1440 \\Rightarrow v_o(0^+) = 288\\text{ V}$! And at $t\\to\\infty$, cap is OC ($i_x = v_o/2$), KVL: $360 - i_x - 2i_x = 0 \\Rightarrow i_x = 120\\text{ A} \\Rightarrow v_o(\\infty) = 240\\text{ V}$!"
      ],
      selfCheck: {
        question: "Why divide top and bottom by $s$ before taking $\\lim_{s\\to\\infty}$ instead of plugging $\\infty$ directly?",
        answer: "Direct substitution gives the indeterminate form $\\infty / \\infty$; dividing by the highest power of $s$ turns terms into $c/s \\to 0$ cleanly."
      }
    },
    {
      pageNumber: 25,
      image: "assets/pages/sec2/page-25.jpg",
      title: "Sheet 2 — Problem 6 (Part c): Inverse Laplace $v_o(t)$",
      tag: "Problem 6",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q6" },
      summary:
        "Completes Sheet 2 Q6 via partial fractions on $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)}$ ($A=240, B=48$), yielding $v_o(t) = (240 + 48e^{-0.3t})u(t)\\text{ V}$.",
      givens: "From Page 23: $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)} = \\frac{A}{s} + \\frac{B}{s+0.3}$.",
      formulas: [
        { label: "Final Output", latex: "v_o(t) = \\left(240 + 48e^{-0.3t}\\right)u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Find $A$ and $B$",
          body: "From $288(s+0.25) = A(s+0.3) + Bs$: at $s=0$, $288(0.25) = 0.3A \\Rightarrow A = 240$; at $s=-0.3$, $288(-0.05) = -0.3B \\Rightarrow B = 48$.",
          math: "V_o(s) = \\frac{240}{s} + \\frac{48}{s+0.3}"
        },
        {
          heading: "2. Invert & cross-check with Part (b)",
          body: "Take Inverse Laplace: $v_o(t) = (240 + 48e^{-0.3t})u(t)\\text{ V}$. Notice $v_o(0^+) = 240+48 = 288\\text{ V}$ and $v_o(\\infty) = 240\\text{ V}$, matching IVT/FVT 100%!",
          math: "v_o(t) = \\left(240 + 48e^{-0.3t}\\right)u(t)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Compare $A$ in partial fractions ($\\frac{A}{s}$) with $v_o(\\infty)$ from FVT.",
        answer: "They are ALWAYS equal ($A = 240 = v_o(\\infty)$) whenever all other poles lie in the open left-half plane!"
      }
    },
    {
      pageNumber: 26,
      image: "assets/pages/sec2/page-26.jpg",
      title: "Sheet 2 — Problem 7 ($H(s)=\\frac{2s}{s+6}$) & Problem 9/8 (Part a)",
      tag: "Problem 7 & 9(a)",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q7 & Q9" },
      summary:
        "Solves Q7 (polynomial long division of improper $H(s) = \\frac{2s}{s+6}$ to find $h(t)$ and $y(t)$ for $x(t)=45e^{-3t}u(t)$) and starts Sheet 2 Q9 (labeled `[8]` in Sec 2) by deriving $H(s) = \\frac{2}{s+4}$.",
      givens:
        "Q7: $H(s)=\\frac{2s}{s+6}$, $X(s)=\\frac{45}{s+3}$. Q9 (`[8]`): $V_i$ feeds series $1\\,\\Omega$ into parallel $(1\\,\\Omega \\parallel \\frac{2}{s})$.",
      formulas: [
        { label: "Q7 Long Division & Impulse Response", latex: "H(s) = 2 - \\frac{12}{s+6} \\implies h(t) = 2\\delta(t) - 12e^{-6t}u(t)" },
        { label: "Q7 Output", latex: "Y(s) = \\frac{90s}{(s+3)(s+6)} = \\frac{-90}{s+3} + \\frac{180}{s+6} \\implies y(t) = (-90e^{-3t}+180e^{-6t})u(t)" },
        { label: "Q9(a) Transfer Function", latex: "H(s) = \\frac{V_o(s)}{V_i(s)} = \\frac{2}{s+4}" }
      ],
      steps: [
        {
          heading: "1. Q7: Long division on improper $H(s) = \\frac{2s}{s+6}$",
          body: "Since numerator and denominator are both degree $1$, divide $(2s) \\div (s+6)$ to get quotient $2$ and remainder $-12$, giving an impulse term $2\\delta(t)$ in $h(t)$.",
          math: "h(t) = 2\\delta(t) - 12e^{-6t}u(t)"
        },
        {
          heading: "2. Q7: Compute $Y(s) = X(s)H(s)$",
          body: "Multiply $\\frac{45}{s+3}\\cdot\\frac{2s}{s+6} = \\frac{90s}{(s+3)(s+6)}$ and expand: $s=-3 \\Rightarrow A = -270/3 = -90$; $s=-6 \\Rightarrow B = -540/(-3) = 180$.",
          math: "y(t) = (-90e^{-3t} + 180e^{-6t})u(t)"
        },
        {
          heading: "3. Q9 (`[8]`) Part (a): Derive $H(s) = V_o/V_i$",
          body: "Combine right parallel branch $1 \\parallel \\frac{2}{s} = \\frac{2/s}{1+2/s} = \\frac{2}{s+2}$, then apply voltage divider with series $1\\,\\Omega$:",
          math: "H(s) = \\frac{\\frac{2}{s+2}}{1 + \\frac{2}{s+2}} = \\frac{2}{s+4}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Sheet 2 Typo Alert (Q7):** Printed sheet says `H(s) = 2s s + 6`, `impulse response of the output y(t)`, and `45e^{-3t} t u(t)` — Sec 2 correctly solves $H(s)=\\frac{2s}{s+6}$ for both $h(t)$ and $y(t)$ with input $45e^{-3t}u(t)$.",
        "**Numbering Alert:** Sheet 2 labels this final problem **`9-`** (skipping 8), whereas Sec 2 p.26 labels it **`[8]`**."
      ],
      selfCheck: {
        question: "Why did $H(s)$ in Q7 produce a $\\delta(t)$ impulse term, whereas $H(s)$ in Q9(a) did not?",
        answer: "In Q7 $\\deg(N) = \\deg(D) = 1$ (improper); in Q9(a) $H(s) = \\frac{2}{s+4}$ is strictly proper ($\\deg(N) < \\deg(D)$)."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [36, 37],
        refOnly: false,
        slides: [
          { page: 36, label: "Ch.2 p.36", title: "Sheet 2 Q9 Statement (Slides)", image: "assets/pages/lec-ch2/page-36.jpg" },
          { page: 37, label: "Ch.2 p.37", title: "Q9(a–c) Derivation on Slides", image: "assets/pages/lec-ch2/page-37.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 27,
      image: "assets/pages/sec2/page-27.jpg",
      title: "Sheet 2 — Problem 9 (`[8]`, Parts b & c): Impulse & Step Response",
      tag: "Problem 9 (b–c)",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q9" },
      summary:
        "Finds the impulse response $h(t) = 2e^{-4t}u(t)$ (Part b) and the unit-step response $v_o(t) = \\frac{1}{2}(1 - e^{-4t})u(t)\\text{ V}$ (Part c) from $H(s) = \\frac{2}{s+4}$.",
      givens: "From Page 26: $H(s) = \\frac{2}{s+4}$. For Part (c), $v_i(t) = u(t) \\implies V_i(s) = \\frac{1}{s}$.",
      formulas: [
        { label: "Part (b): Impulse Response", latex: "h(t) = \\mathcal{L}^{-1}\\left\\{\\frac{2}{s+4}\\right\\} = 2e^{-4t}u(t)" },
        { label: "Part (c): Step Response", latex: "V_o(s) = \\frac{2}{s(s+4)} = \\frac{1/2}{s} - \\frac{1/2}{s+4} \\implies v_o(t) = \\frac{1}{2}(1 - e^{-4t})u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Part (b): Take Inverse Laplace of $H(s)$",
          body: "Since $H(s) = \\frac{2}{s+4}$ is already in standard form, $h(t)$ follows immediately.",
          math: "h(t) = 2e^{-4t}u(t)"
        },
        {
          heading: "2. Part (c): Multiply by $V_i(s) = \\frac{1}{s}$ and expand",
          body: "Write $V_o(s) = \\frac{2}{s(s+4)} = \\frac{A}{s} + \\frac{B}{s+4}$: at $s=0$, $A=\\frac{1}{2}$; at $s=-4$, $B=-\\frac{1}{2}$.",
          math: "v_o(t) = \\frac{1}{2}\\left(1 - e^{-4t}\\right)u(t)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Verify the relationship between step response $s(t)$ and impulse response $h(t)$ on Parts (b) and (c).",
        answer: "Differentiating $v_o(t) = \\frac{1}{2}(1-e^{-4t})u(t)$ gives $\\frac{dv_o}{dt} = 2e^{-4t}u(t) = h(t)$!"
      }
    },
    {
      pageNumber: 28,
      image: "assets/pages/sec2/page-28.jpg",
      title: "Sheet 2 — Problem 9 (`[8]`, Part d): Response to $8\\cos(2t)$",
      tag: "Problem 9 (d)",
      sheetRef: { unitId: "sheet2", page: 2, label: "View Sheet 2 — Q9" },
      summary:
        "Computes the complete response $v_o(t)$ to $v_i(t) = 8\\cos(2t)\\,u(t)$ using quadratic-factor partial fractions (`مقارنة معاملات`), yielding $v_o(t) = \\frac{16}{5}(-e^{-4t} + \\cos 2t + \\frac{1}{2}\\sin 2t)u(t)\\text{ V}$.",
      givens: "$H(s) = \\frac{2}{s+4}$, $v_i(t) = 8\\cos(2t)\\,u(t) \\implies V_i(s) = \\frac{8s}{s^2+4}$.",
      formulas: [
        { label: "Partial Fractions", latex: "V_o(s) = \\frac{16s}{(s+4)(s^2+4)} = \\frac{-16/5}{s+4} + \\frac{(16/5)s + 16/5}{s^2+4}" },
        { label: "Complete Cosine Response", latex: "v_o(t) = \\frac{16}{5}\\left(-e^{-4t} + \\cos(2t) + \\frac{1}{2}\\sin(2t)\\right)u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Multiply $H(s)V_i(s)$ & set up quadratic partial fractions",
          body: "Write $\\frac{16s}{(s+4)(s^2+4)} = \\frac{A}{s+4} + \\frac{Bs+C}{s^2+4}$, so $16s = A(s^2+4) + (Bs+C)(s+4)$.",
          math: "s=-4 \\implies -64 = 20A \\implies A = -\\frac{16}{5}"
        },
        {
          heading: "2. Compare coefficients (`مقارنة معاملات`) for $B$ and $C$",
          body: "Wait: Sec 2 p.28 compares $s^0$ and $s^1$! Wait — look closely at Page 28! From $16s = A(s^2+4) + (Bs+C)(s+4) = (A+B)s^2 + (4B+C)s + (4A+4C)$: $s^0$: $0 = 4A+4C \\Rightarrow C = -A = \\frac{16}{5}$. $s^1$: $16 = 4B+C \\Rightarrow 4B = 16 - 3.2 = 12.8 \\Rightarrow B = 3.2 = \\frac{16}{5}$! (And $s^2$: $A+B = -16/5 + 16/5 = 0$, consistent!)",
          math: "C = \\frac{16}{5}, \\qquad B = \\frac{16}{5}"
        },
        {
          heading: "3. Split $\\frac{16/5}{s^2+4}$ as $\\frac{16}{5}\\cdot\\frac{1}{2}\\cdot\\frac{2}{s^2+4}$ and invert",
          body: "Factor out $\\frac{16}{5}$ across all three terms and remember $\\mathcal{L}^{-1}\\{\\frac{2}{s^2+4}\\} = \\sin(2t)$ (so $\\frac{1}{s^2+4} \\to \\frac{1}{2}\\sin(2t)$):",
          math: "v_o(t) = \\frac{16}{5}\\left(-e^{-4t} + \\cos(2t) + \\frac{1}{2}\\sin(2t)\\right)u(t)\\text{ V}"
        }
      ],
      arabicNotes: [
        { arabic: "مقارنة معاملات", english: "Equating polynomial coefficients ($s^0$ and $s^1$ terms)" }
      ],
      watchOuts: [
        "Notice how clean the initial-value check is: $v_o(0^+) = \\frac{16}{5}(-1 + 1 + 0) = 0\\text{ V}$, because the $0.5\\text{ F}$ capacitor initially acts as a short!"
      ],
      selfCheck: {
        question: "In Page 28's final line, why does $\\frac{1}{2}$ appear in front of $\\sin(2t)$ while $\\frac{16}{5}$ is factored out?",
        answer: "Because the constant numerator is $C = \\frac{16}{5}$, and $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s^2+2^2}\\right\\} = \\frac{1}{2}\\sin(2t)$."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [38],
        refOnly: false,
        slides: [
          { page: 38, label: "Ch.2 p.38", title: "Q9(d) Complete Cosine Solution (Slides)", image: "assets/pages/lec-ch2/page-38.jpg" }
        ],
        lectureExtras: [
          "Lecture Slide 38 shows the alternative phasor/magnitude-angle combination for the forced sinusoidal component."
        ]
      }
    }
  ]
};
