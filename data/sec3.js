window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sec3"] = {
  id: "sec3",
  title: "Section 3 — Laplace & Phasor Lecture Examples",
  totalPages: 10,
  imagePrefix: "assets/pages/sec3/",
  pairedLectureSummary: {
    unitId: "lec-ch2",
    unitTitle: "Chapter 2 — Laplace Transform in Circuit Analysis",
    totalLecturePages: 51,
    coveredPages: [22, 23, 24, 25, 26, 39, 40, 42, 43, 44, 45, 46, 47],
    introLabel: "Problem Statements (p.1–2)",
    introSlides: [],
    nextSectionNote:
      "Combined with Section 2, this completes 100% of Chapter 2 (51 slides) — and Examples 4 & 5 appeared verbatim on Midterm ECE 2026 Question #2!"
  },
  questionIndex: [
    { label: "Problem Statements: Lecture Examples 1–4", pages: [1], sheetRef: "Lec Ch. 2 Slides 22, 25, 39, 45" },
    { label: "Problem Statement: Lecture Example 5 (Mid 2026 Q2.1)", pages: [2], sheetRef: "Lec Ch. 2 Slide 42 · Mid 2026 Q2.1" },
    { label: "Example 1: Nodal Analysis with Impulse Source & Initial Voltage", pages: [3, 4], sheetRef: "Lec Ch. 2 Slides 25–26" },
    { label: "Example 2: Mesh Analysis & Underdamped Sine Response", pages: [5, 6], sheetRef: "Lec Ch. 2 Slides 22–24" },
    { label: "Example 3: Series RLC Driven by $15\\cos(40000t)$ via Residues", pages: [6, 7], sheetRef: "Lec Ch. 2 Slides 39–40" },
    { label: "Example 4: Switching RC via Laplace + IVT/FVT (Mid 2026 Q2.2)", pages: [8, 9], sheetRef: "Lec Ch. 2 Slides 45–47 · Mid 2026 Q2.2" },
    { label: "Example 5: Series RLC Sinusoidal Steady-State Phasor (Mid 2026 Q2.1)", pages: [9, 10], sheetRef: "Lec Ch. 2 Slides 42–44 · Mid 2026 Q2.1" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sec3/page-01.jpg",
      title: "Printed Problem Statements — Examples 1 to 4",
      tag: "Problem Sheet",
      sheetRef: { unitId: "lec-ch2", page: 22, label: "Open Lec Ch. 2 Slides" },
      summary:
        "Contains the printed circuit diagrams and problem statements from Chapter 2 lecture slides for Examples 1, 2, 3, and 4 (solved on Pages 3–9 of Section 3).",
      givens:
        "Four worked lecture examples covering impulse sources + initial conditions, underdamped mesh response, sinusoidal forced RLC via complex residues, and switching RC verified with IVT/FVT.",
      formulas: [
        { label: "Ex 1 Answer", latex: "v_o(t) = (10e^{-t} + 15e^{-2t})u(t)\\text{ V}" },
        { label: "Ex 2 Answer", latex: "v_o(t) = \\frac{3}{\\sqrt{2}}e^{-4t}\\sin(\\sqrt{2}t)\\,u(t)\\text{ V}" },
        { label: "Ex 3 Answer", latex: "i(t) = [3.75\\cos(40000t) + 6.25e^{-32000t}\\cos(24000t - 126.87^\\circ)]u(t)\\text{ mA}" },
        { label: "Ex 4 Answer", latex: "v_o(t) = 60e^{-25t}u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "Top Circuit (Solved as Example 1 on Pages 3–4)",
          body: "Find $v_o(t)$ in the parallel/nodal circuit excited by $10e^{-t}u(t)\\text{ V}$ and $2\\delta(t)\\text{ A}$, with $V_o(0) = 5\\text{ V}$ across the $0.1\\text{ F}$ capacitor.",
          math: "\\text{Go to Page 3–4 for full KCL nodal derivation}"
        },
        {
          heading: "Second Circuit (Solved as Example 2 on Pages 5–6)",
          body: "Find $v_o(t)$ across the $1\\text{ H}$ inductor assuming zero initial conditions and step input $u(t)\\text{ V}$.",
          math: "\\text{Go to Page 5–6 for mesh derivation \\& completing the square}"
        },
        {
          heading: "Third & Fourth Circuits (Examples 3 & 4 on Pages 6–9)",
          body: "Third: zero-IC series RLC switched at $t=0$ onto $15\\cos(40000t)\\text{ V}$. Fourth (also **Midterm ECE 2026 Q2.2**): switching RC circuit transferring from $100\\text{ V}$ to a resistive load.",
          math: "\\text{Solved on Pages 6–9}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Printed Typo on Top Problem (Ex 1):** Reads `assuming zero initial conditions. Assume V_o(0) = 5V` (inherited from textbook/slide edit). As solved on Slide 26 and Page 3, you MUST include $V_o(0) = 5\\text{ V}$ (via $CV_o(0) = 0.5\\text{ A}$ current source)!"
      ],
      selfCheck: {
        question: "Why does the first problem include an extra $0.5\\text{ A}$ current source in the s-domain on Page 3 if the prompt says 'zero initial conditions'?",
        answer: "The prompt contains a contradictory copy-paste typo; $V_o(0)=5\\text{ V}$ overrides zero initial conditions, producing $CV_o(0)=0.1\\times 5=0.5\\text{ A}$ in parallel."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [],
        refOnly: true,
        slides: [
          { page: 25, label: "Ch.2 p.25", title: "Ex 1 Statement", image: "assets/pages/lec-ch2/page-25.jpg" },
          { page: 22, label: "Ch.2 p.22", title: "Ex 2 Statement", image: "assets/pages/lec-ch2/page-22.jpg" },
          { page: 39, label: "Ch.2 p.39", title: "Ex 3 Statement", image: "assets/pages/lec-ch2/page-39.jpg" },
          { page: 45, label: "Ch.2 p.45", title: "Ex 4 Statement", image: "assets/pages/lec-ch2/page-45.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sec3/page-02.jpg",
      title: "Printed Problem Statement — Example 5 (Midterm ECE 2026 Q2.1)",
      tag: "Problem Sheet",
      sheetRef: { unitId: "lec-ch2", page: 42, label: "Open Lec Ch. 2 Slide 42" },
      summary:
        "Contains the printed sinusoidal steady-state series RLC phasor problem (Lecture Example 5, identical to Midterm ECE 2026 Q2.1), solved on Pages 9–10.",
      givens:
        "$R = 90\\,\\Omega$, $L = 32\\text{ mH}$, $C = 5\\,\\mu\\text{F}$ in series across $v_s(t) = 750\\cos(5000t + 30^\\circ)\\text{ V}$. Output $v(t)$ is across the capacitor.",
      formulas: [
        { label: "Phasor Transform", latex: "v_s(t) = 750\\cos(5000t + 30^\\circ) \\implies \\mathbf{V}_s = 750\\angle 30^\\circ\\text{ V}, \\; \\omega = 5000\\text{ rad/s}" }
      ],
      steps: [
        {
          heading: "Parts (a), (b), and (c)",
          body: "(a) Construct the frequency-domain (phasor) equivalent circuit. (b) Use voltage division to find capacitor phasor voltage $\\mathbf{V}$. (c) Apply inverse phasor transform to obtain steady-state $v(t)$.",
          math: "v(t) = 200\\cos(5000t - 113.13^\\circ)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Exam Alert:** This exact circuit and numerical values appeared verbatim as **Midterm ECE 2026 Question #2 Part 1**!"
      ],
      selfCheck: {
        question: "Does this problem ask for the complete transient + steady-state response, or ONLY steady state?",
        answer: "Only the steady-state expression $v(t)$ (hence phasors apply directly without Laplace)."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [],
        refOnly: true,
        slides: [
          { page: 42, label: "Ch.2 p.42", title: "Ex 5 Problem Statement", image: "assets/pages/lec-ch2/page-42.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sec3/page-03.jpg",
      title: "Example 1 (Part 1) — s-Domain Conversion & KCL Equation",
      tag: "Example 1",
      sheetRef: { unitId: "lec-ch2", page: 25, label: "View Lec Ch. 2 p.25–26" },
      summary:
        "Converts the first circuit (exponential voltage source, impulse current source, and initial capacitor voltage $V_o(0)=5\\text{ V}$) into the s-domain and writes KCL at the top node $V_o(s)$.",
      givens:
        "$v_s = 10e^{-t}u(t)\\text{ V}$, $R_1 = 10\\,\\Omega$, $R_2 = 10\\,\\Omega$, $C = 0.1\\text{ F}$ with $V_o(0) = 5\\text{ V}$, impulse source $2\\delta(t)\\text{ A}$.",
      formulas: [
        { label: "Source & Impulse", latex: "\\mathcal{L}\\{10e^{-t}u(t)\\} = \\frac{10}{s+1}, \\qquad \\mathcal{L}\\{2\\delta(t)\\} = 2" },
        { label: "Capacitor + IC", latex: "Z_C = \\frac{1}{s(0.1)} = \\frac{10}{s}, \\qquad I_{\\text{IC}} = C V_o(0) = 0.1(5) = 0.5\\text{ A}\\;(\\uparrow)" }
      ],
      steps: [
        {
          heading: "1. Transform every element to the s-domain",
          body: "Represent the capacitor by impedance $\\frac{10}{s}$ in parallel with an upward current source $CV_o(0) = 0.5\\text{ A}$. Add the transformed impulse source $2\\text{ A}$ in parallel.",
          math: "I_{\\text{total, parallel}} = 0.5 + 2 = 2.5\\text{ A}\\;(\\uparrow)"
        },
        {
          heading: "2. Apply KCL at the top node $V_o(s)$",
          body: "Sum all currents leaving (with upward current sources entering): $\\frac{V_o - 10/(s+1)}{10} + \\frac{V_o}{10} + \\frac{V_o}{10/s} = 2.5$. Simplify the bracket:",
          math: "\\frac{V_o}{10}(2 + s) = 2.5 + \\frac{1}{s+1}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice $\\mathcal{L}\\{2\\delta(t)\\} = 2$, NOT $2/s$! An impulse transforms to a constant in the s-domain."
      ],
      selfCheck: {
        question: "Why does the parallel current source $0.5\\text{ A}$ point UPWARD toward node $V_o$?",
        answer: "Because $V_o(0) = +5\\text{ V}$ has its $+$ terminal at the top node, and $I_C(s) = sCV(s) - CV(0)$ subtracts $CV(0)$ leaving the top node (same as adding $CV(0)$ entering the top node)."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [25, 26],
        refOnly: false,
        slides: [
          { page: 25, label: "Ch.2 p.25", title: "Ex 1 Statement", image: "assets/pages/lec-ch2/page-25.jpg" },
          { page: 26, label: "Ch.2 p.26", title: "Ex 1 Nodal Solution", image: "assets/pages/lec-ch2/page-26.jpg" }
        ],
        lectureExtras: [
          "Slide 26 combines the $\\frac{10}{s+1}$ term cleanly as $\\frac{s+3.5}{(s+1)(s+2)}$ or keeps the $\\frac{25}{s+2}$ term separate, reaching the identical final answer $v_o(t) = (10e^{-t} + 15e^{-2t})u(t)\\text{ V}$."
        ]
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sec3/page-04.jpg",
      title: "Example 1 (Part 2) — Partial Fractions & Time-Domain $v_o(t)$",
      tag: "Example 1",
      sheetRef: { unitId: "lec-ch2", page: 26, label: "View Lec Ch. 2 p.26" },
      summary:
        "Solves for $V_o(s)$, expands $\\frac{10}{(s+1)(s+2)}$ via partial fractions, merges like terms with $\\frac{25}{s+2}$, and recovers $v_o(t)$.",
      givens: "From Page 3: $\\frac{V_o}{10}(s+2) = 2.5 + \\frac{1}{s+1} \\implies V_o(s+2) = \\frac{10}{s+1} + 25$.",
      formulas: [
        { label: "Node Voltage $V_o(s)$", latex: "V_o(s) = \\frac{10}{(s+1)(s+2)} + \\frac{25}{s+2}" },
        { label: "Final Output", latex: "v_o(t) = (10e^{-t} + 15e^{-2t})u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Expand $\\frac{10}{(s+1)(s+2)}$",
          body: "Write $\\frac{10}{(s+1)(s+2)} = \\frac{A}{s+1} + \\frac{B}{s+2}$, so $10 = A(s+2)+B(s+1)$.",
          math: "s=-1 \\Rightarrow A=10; \\qquad s=-2 \\Rightarrow B=-10"
        },
        {
          heading: "2. Combine terms and take Inverse Laplace",
          body: "Combine $-\\frac{10}{s+2}$ with $+\\frac{25}{s+2}$ to get $+\\frac{15}{s+2}$, then transform back to time domain:",
          math: "V_o(s) = \\frac{10}{s+1} + \\frac{15}{s+2} \\implies v_o(t) = \\left(10e^{-t} + 15e^{-2t}\\right)u(t)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Check initial value at $t=0^+$! Wait: $v_o(0^+) = 10 + 15 = 25\\text{ V}$, even though $v_o(0^-)=5\\text{ V}$! Why did $v_o$ jump by $+20\\text{ V}$ at $t=0$? Because the impulse current $2\\delta(t)\\text{ A}$ dumped $\\Delta q = 2\\text{ C}$ instantaneously into $C=0.1\\text{ F}$, jumping voltage by $\\Delta q/C = 2/0.1 = +20\\text{ V}$!"
      ],
      selfCheck: {
        question: "Why did capacitor voltage jump from $5\\text{ V}$ at $t=0^-$ to $25\\text{ V}$ at $t=0^+$?",
        answer: "The current source $2\\delta(t)\\text{ A}$ delivers an instantaneous charge impulse of $2\\text{ C}$ at $t=0$, creating $\\Delta v = \\Delta q/C = 2/0.1 = +20\\text{ V}$ (checked via IVT: $\\lim_{s\\to\\infty} sV_o(s) = 10+15 = 25\\text{ V}$)."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [],
        refOnly: true,
        slides: [
          { page: 26, label: "Ch.2 p.26", title: "Ex 1 Final Result", image: "assets/pages/lec-ch2/page-26.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sec3/page-05.jpg",
      title: "Example 2 (Part 1) — Two-Mesh s-Domain Analysis",
      tag: "Example 2",
      sheetRef: { unitId: "lec-ch2", page: 23, label: "View Lec Ch. 2 p.22–24" },
      summary:
        "Converts the zero-IC step-excited RLC circuit to the s-domain, writes Mesh 1 and Mesh 2 equations, solves for $I_2(s)$ and $V_o(s)$, and completes the square for complex poles.",
      givens:
        "Input $u(t)\\text{ V} \\to \\frac{1}{s}$; $R_1=1\\,\\Omega$, $C=\\frac{1}{3}\\text{ F} \\to \\frac{3}{s}$, $R_2=5\\,\\Omega$, $L=1\\text{ H} \\to s$; output $v_o(t)$ across the $1\\text{ H}$ inductor.",
      formulas: [
        { label: "Mesh Currents Ratio", latex: "I_1(s) = \\frac{1}{3}I_2(s)\\,(s^2 + 5s + 3)" },
        { label: "Output Voltage $V_o(s)$", latex: "V_o(s) = sI_2(s) = \\frac{3}{s^2 + 8s + 18} = \\frac{3}{(s+4)^2 + (\\sqrt{2})^2}" }
      ],
      steps: [
        {
          heading: "1. Write Mesh 1 and Mesh 2 equations",
          body: "In Mesh 1: $-\\frac{1}{s} + I_1 + \\frac{3}{s}(I_1 - I_2) = 0$. In Mesh 2: $5I_2 + sI_2 + \\frac{3}{s}(I_2 - I_1) = 0$.",
          math: "\\frac{3}{s}I_1 = \\left(s + 5 + \\frac{3}{s}\\right)I_2 \\implies I_1 = \\frac{I_2}{3}(s^2 + 5s + 3)"
        },
        {
          heading: "2. Substitute $I_1$ into Mesh 1 to find $I_2(s)$ and $V_o(s)$",
          body: "Substitute into $\\frac{1}{s} = I_1(1 + \\frac{3}{s}) - \\frac{3}{s}I_2$ and simplify to obtain $I_2(s)$, then multiply by $Z_L = s$ to get $V_o(s)$.",
          math: "I_2(s) = \\frac{3}{s(s^2 + 8s + 18)}, \\qquad V_o(s) = sI_2(s) = \\frac{3}{(s+4)^2 + (\\sqrt{2})^2}"
        },
        {
          heading: "3. Complete the square & scale numerator for $\\sin(\\omega t)$",
          body: "Since $s^2 + 8s + 18 = (s+4)^2 + 2 = (s+4)^2 + (\\sqrt{2})^2$, multiply and divide by $\\sqrt{2}$ so the numerator matches $\\omega = \\sqrt{2}$.",
          math: "V_o(s) = \\frac{3}{\\sqrt{2}}\\,\\frac{\\sqrt{2}}{(s+4)^2 + (\\sqrt{2})^2}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "When the quadratic denominator has complex conjugate roots ($b^2 - 4ac = 64 - 72 < 0$), do NOT factor into real partial fractions — complete the square directly!"
      ],
      selfCheck: {
        question: "Why does $s$ cancel cleanly from $V_o(s) = sI_2(s)$?",
        answer: "Because $I_2(s)$ has a step pole $1/s$, while inductor impedance is $sL = s$; in DC steady state the $1\\text{ H}$ inductor becomes a short circuit so $v_o(\\infty) = 0\\text{ V}$."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [22, 23, 24],
        refOnly: false,
        slides: [
          { page: 22, label: "Ch.2 p.22", title: "Ex 2 Statement", image: "assets/pages/lec-ch2/page-22.jpg" },
          { page: 23, label: "Ch.2 p.23", title: "Ex 2 Mesh Algebra", image: "assets/pages/lec-ch2/page-23.jpg" },
          { page: 24, label: "Ch.2 p.24", title: "Ex 2 Final Inverse Laplace", image: "assets/pages/lec-ch2/page-24.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sec3/page-06.jpg",
      title: "Example 2 Final Answer & Example 3 (Part 1) — Sinusoidal RLC in s-Domain",
      tag: "Example 2 & 3",
      sheetRef: { unitId: "lec-ch2", page: 39, label: "View Lec Ch. 2 p.39–40" },
      summary:
        "Completes Example 2 with $v_o(t) = \\frac{3}{\\sqrt{2}}e^{-4t}\\sin(\\sqrt{2}t)\\text{ V}$, then starts Example 3: converting the $40000\\text{ rad/s}$ cosine-driven series RLC circuit to $I(s)$ and finding all four poles.",
      givens:
        "Example 3: $v_s(t) = 15\\cos(40000t)\\text{ V}$, $C = 10\\text{ nF} \\to \\frac{10^8}{s}$, $R = 4\\text{ k}\\Omega$, $L = 62.5\\text{ mH} = \\frac{1}{16}\\text{ H} \\to \\frac{s}{16}$, zero initial energy.",
      formulas: [
        { label: "Ex 2 Final Answer", latex: "v_o(t) = \\frac{3}{\\sqrt{2}}e^{-4t}\\sin(\\sqrt{2}t)\\,u(t)\\text{ V}" },
        { label: "Ex 3 Current $I(s)$", latex: "I(s) = \\frac{240s^2}{(s^2 + 40000^2)(s^2 + 64000s + 1.6\\times 10^9)}" },
        { label: "Poles of $I(s)$", latex: "s_{1,2} = \\pm j40000, \\qquad s_{3,4} = -32000 \\pm j24000" }
      ],
      steps: [
        {
          heading: "1. Ex 2 Inverse Laplace",
          body: "From Page 5, $\\mathcal{L}^{-1}\\{\\frac{\\omega}{(s+a)^2+\\omega^2}\\} = e^{-at}\\sin(\\omega t)$ gives:",
          math: "v_o(t) = \\frac{3}{\\sqrt{2}}e^{-4t}\\sin(\\sqrt{2}t)\\text{ V}"
        },
        {
          heading: "2. Ex 3 $s$-Domain Series Loop Impedance & Current",
          body: "Transform $15\\cos(40000t) \\rightarrow \\frac{15s}{s^2 + 40000^2}$ and divide by total series impedance $\\frac{s}{16} + 4000 + \\frac{10^8}{s}$. Multiply top and bottom by $16s$:",
          math: "I(s) = \\frac{15s \\cdot 16s}{(s^2+40000^2)(s^2 + 64000s + 1.6\\times 10^9)}"
        },
        {
          heading: "3. Factor the quadratic denominator (`تحليل ده`)",
          body: "Solving $s^2 + 64000s + 1.6\\times 10^9 = 0$ gives complex conjugate poles $-32000 \\pm j24000$.",
          math: "s^2 + 64000s + 1.6\\times 10^9 = (s + 32000 - j24000)(s + 32000 + j24000)"
        }
      ],
      arabicNotes: [
        { arabic: "تحليل ده", english: "Factor this quadratic (to find its complex roots $s = -32000 \\pm j24000$)" }
      ],
      watchOuts: [
        "**Scratch-out at bottom of Page 6:** The crossed-out line mistakenly kept $15\\times 16$ as `240 s^2` while rewriting $(s+32000)^2 + 24000^2$ — Page 7 instead factors it cleanly into complex conjugate first-order poles for complex-residue PFE!",
        "**Tiny sketch label typo:** On the left of the source in Page 6, `15 cos(4000t)` missed one zero in the sketch, though $40000^2$ is used correctly right next to it!"
      ],
      selfCheck: {
        question: "Which pair of poles produces the steady-state response vs. the decaying transient response in Example 3?",
        answer: "The $j\\omega$-axis poles $\\pm j40000$ produce the steady-state cosine at $40000\\text{ rad/s}$; the left-half-plane poles $-32000 \\pm j24000$ produce the damped transient decaying at $e^{-32000t}$."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [39, 40],
        refOnly: false,
        slides: [
          { page: 39, label: "Ch.2 p.39", title: "Ex 3 Statement", image: "assets/pages/lec-ch2/page-39.jpg" },
          { page: 40, label: "Ch.2 p.40", title: "Ex 3 Parameters & Circuit", image: "assets/pages/lec-ch2/page-40.jpg" }
        ],
        lectureExtras: [
          "Lecture Slide 40 summarizes the exact circuit values ($\\omega = 40000\\text{ rad/s}$, $C = 10\\text{ nF}$, $L = 0.0625\\text{ H}$); Section 3 Pages 6–7 carry out the full complex-residue partial fraction calculation!"
        ]
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sec3/page-07.jpg",
      title: "Example 3 (Part 2) — Complex Residues & Complete $i(t)$",
      tag: "Example 3",
      sheetRef: { unitId: "lec-ch2", page: 40, label: "View Lec Ch. 2 p.40" },
      summary:
        "Evaluates complex residues $K_1$ and $K_2$ at the imaginary and complex poles and converts conjugate pairs directly into cosines using the conjugate-pair identity.",
      givens: "$I(s) = \\frac{K_1}{s - j40000} + \\frac{K_1^*}{s + j40000} + \\frac{K_2}{s + 32000 - j24000} + \\frac{K_2^*}{s + 32000 + j24000}$.",
      formulas: [
        { label: "Conjugate Pair Identity", latex: "\\mathcal{L}^{-1}\\left\\{\\frac{K}{s-p} + \\frac{K^*}{s-p^*}\\right\\} = 2|K|\\,e^{\\alpha t}\\cos(\\beta t + \\theta)\\,u(t)" },
        { label: "Final Current $i(t)$", latex: "i(t) = \\left[3.75\\cos(40000t) + 6.25e^{-32000t}\\cos(24000t - 126.87^\\circ)\\right]u(t)\\text{ mA}" }
      ],
      steps: [
        {
          heading: "1. Compute residue $K_1$ at $s = +j40000$",
          body: "Cover $(s - j40000)$ in $I(s)$ and substitute $s = j40000$:",
          math: "K_1 = \\left.(s - j40000)I(s)\\right|_{s=j40000} = \\frac{240(j40000)^2}{(j80000)(j40000\\cdot 64000)} = 1.875\\times 10^{-3}\\text{ A} = 1.875\\angle 0^\\circ\\text{ mA}"
        },
        {
          heading: "2. Compute residue $K_2$ at $s = -32000 + j24000$",
          body: "Cover $(s + 32000 - j24000)$ and substitute $s = -32000 + j24000$:",
          math: "K_2 = 3.125\\times 10^{-3}\\,e^{-j126.87^\\circ}\\text{ A} = 3.125\\angle -126.87^\\circ\\text{ mA}"
        },
        {
          heading: "3. Convert conjugate pairs to real sinusoids",
          body: "Apply $2|K|e^{\\alpha t}\\cos(\\beta t + \\theta)$ (noting $\\alpha_1=0, \\theta_1=0^\\circ$ for $K_1$, and $\\alpha_2=-32000, \\theta_2=-126.87^\\circ$ for $K_2$):",
          math: "i(t) = \\left[3.75\\cos(40000t) + 6.25e^{-32000t}\\cos(24000t - 126.87^\\circ)\\right]u(t)\\text{ mA}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice how clean $K_1$ turns out at resonance: $\\omega = 40000 = 1/\\sqrt{LC} = 1/\\sqrt{0.0625 \\times 10^{-8}}$, so $X_L = X_C$ and steady-state current is purely in phase with the source: $15\\text{ V} / 4\\text{ k}\\Omega = 3.75\\text{ mA}\\angle 0^\\circ$!",
        "Verify $i(0^+)$ as a sanity check: $3.75 + 6.25\\cos(-126.87^\\circ) = 3.75 + 6.25(-0.6) = 3.75 - 3.75 = 0\\text{ A}$, matching inductor current continuity!"
      ],
      selfCheck: {
        question: "Why must $i(0^+) = 0\\text{ mA}$ in this circuit?",
        answer: "The series inductor ($62.5\\text{ mH}$) started with zero current at $t=0^-$, and indeed $3.75 + 6.25(-0.6) = 0$."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [],
        refOnly: true,
        slides: [
          { page: 40, label: "Ch.2 p.40", title: "Ex 3 Parameters", image: "assets/pages/lec-ch2/page-40.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sec3/page-08.jpg",
      title: "Example 4 [Midterm ECE 2026 Q2.2] — Switching RC Circuit via Laplace",
      tag: "Example 4 · Mid 2026",
      sheetRef: { unitId: "lec-ch2", page: 45, label: "View Lec Ch. 2 p.45–47" },
      summary:
        "Analyzes a two-position switching RC circuit ($t<0$ DC steady state to get $v_C(0)=100\\text{ V}$, then $t\\ge 0$ discharge into resistive divider) to obtain $V_o(s)$ and $v_o(t)$.",
      givens:
        "For $t<0$, switch connects $0.5\\,\\mu\\text{F}$ capacitor across $100\\text{ V}$ via $10\\text{ k}\\Omega$. At $t=0$, switch throws capacitor to $32\\text{ k}\\Omega$ feeding $240\\text{ k}\\Omega \\parallel 60\\text{ k}\\Omega$.",
      formulas: [
        { label: "Initial Condition", latex: "v_C(0^-) = 100\\text{ V}" },
        { label: "Parallel Load", latex: "R_{\\text{eq}} = 240\\text{ k}\\Omega \\parallel 60\\text{ k}\\Omega = \\frac{240\\times 60}{300} = 48\\text{ k}\\Omega" },
        { label: "Output $V_o(s)$ & $v_o(t)$", latex: "V_o(s) = \\frac{60}{s+25} \\implies v_o(t) = 60e^{-25t}u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. $t < 0$: Find initial capacitor voltage $v_C(0)$",
          body: "With the switch connected to $x$ for a long time, the capacitor acts as an open circuit, so zero current drops across $10\\text{ k}\\Omega$ and $v_C(0) = 100\\text{ V}$.",
          math: "v_C(0^-) = 100\\text{ V}"
        },
        {
          heading: "2. $t \\ge 0$: Convert to $s$-domain & combine parallel resistors",
          body: "Model the capacitor as $Z_C = \\frac{1}{0.5\\times 10^{-6}s} = \\frac{2\\times 10^6}{s}$ in series with $\\frac{100}{s}$ (+ on top). Reduce $60\\text{ k}\\Omega \\parallel 240\\text{ k}\\Omega = 48\\text{ k}\\Omega$.",
          math: "R_{\\text{series}} = 32\\text{ k}\\Omega + 48\\text{ k}\\Omega = 80\\text{ k}\\Omega"
        },
        {
          heading: "3. Voltage divider for $V_o(s)$ and Inverse Laplace",
          body: "Apply voltage division across $48\\text{ k}\\Omega$:",
          math: "V_o(s) = \\frac{100}{s}\\cdot\\frac{48\\times 10^3}{80\\times 10^3 + \\frac{2\\times 10^6}{s}} = \\frac{4.8\\times 10^6}{80000s + 2\\times 10^6} = \\frac{60}{s+25} \\implies v_o(t) = 60e^{-25t}u(t)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Midterm Match:** This exact circuit and verification appeared verbatim on **Midterm ECE 2026 Question #2 Part 2**!"
      ],
      selfCheck: {
        question: "Why is $v_o(0^+) = 60\\text{ V}$ instead of $100\\text{ V}$?",
        answer: "At $t=0^+$, the $100\\text{ V}$ charged capacitor divides between $32\\text{ k}\\Omega$ and $48\\text{ k}\\Omega$: $100\\times \\frac{48}{32+48} = 60\\text{ V}$."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [45, 46, 47],
        refOnly: false,
        slides: [
          { page: 45, label: "Ch.2 p.45", title: "Ex 4 Statement", image: "assets/pages/lec-ch2/page-45.jpg" },
          { page: 46, label: "Ch.2 p.46", title: "Ex 4 Parameters & s-Domain", image: "assets/pages/lec-ch2/page-46.jpg" },
          { page: 47, label: "Ch.2 p.47", title: "Ex 4 Voltage Division & Result", image: "assets/pages/lec-ch2/page-47.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/sec3/page-09.jpg",
      title: "Example 4 IVT/FVT Check & Example 5 (Part 1) — Phasor Circuit",
      tag: "Ex 4 & Ex 5 · Mid 2026",
      sheetRef: { unitId: "lec-ch2", page: 42, label: "View Lec Ch. 2 p.42–44" },
      summary:
        "Verifies Example 4 using Initial & Final Value Theorems, then transforms Example 5 (**Midterm ECE 2026 Q2.1**) into the sinusoidal frequency (phasor) domain.",
      givens:
        "Example 5: $v_s(t) = 750\\cos(5000t + 30^\\circ)\\text{ V}$ ($\\omega = 5000\\text{ rad/s}$), $R = 90\\,\\Omega$, $L = 32\\text{ mH}$, $C = 5\\,\\mu\\text{F}$.",
      formulas: [
        { label: "Ex 4 IVT & FVT", latex: "v_o(0^+) = \\lim_{s\\to\\infty} \\frac{60s}{s+25} = 60\\text{ V}, \\qquad v_o(\\infty) = \\lim_{s\\to 0} \\frac{60s}{s+25} = 0\\text{ V}" },
        { label: "Ex 5 Impedances", latex: "Z_L = j\\omega L = j5000(32\\times 10^{-3}) = j160\\,\\Omega, \\qquad Z_C = \\frac{1}{j\\omega C} = -j40\\,\\Omega" }
      ],
      steps: [
        {
          heading: "1. Finish Example 4: Verify via IVT and FVT",
          body: "Check $v_o(0^+)$ and $v_o(\\infty)$ from $V_o(s) = \\frac{60}{s+25}$:",
          math: "\\lim_{s\\to\\infty}\\frac{60}{1+25/s} = 60\\text{ V}, \\qquad \\lim_{s\\to 0}\\frac{60s}{s+25} = 0\\text{ V}"
        },
        {
          heading: "2. Start Example 5 (a): Convert circuit to phasor domain",
          body: "Convert the cosine source to a phasor $\\mathbf{V}_s = 750\\angle 30^\\circ\\text{ V}$ and compute impedances at $\\omega = 5000\\text{ rad/s}$:",
          math: "\\mathbf{V}_s = 750\\angle 30^\\circ\\text{ V}, \\quad R = 90\\,\\Omega, \\quad Z_L = j160\\,\\Omega, \\quad Z_C = -j40\\,\\Omega"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Handwritten Typo in Ex 5 Sketch:** Inside the $v_s$ label on Page 9, `500t` is written missing one zero (`5000t`), and `5 μF` is written quickly. The math right below correctly uses `5000` ($\\omega = 5000\\text{ rad/s}$ gives $Z_L = j160\\,\\Omega$ and $Z_C = -j40\\,\\Omega$)."
      ],
      selfCheck: {
        question: "What sign is the imaginary impedance of a capacitor vs. an inductor at $\\omega = 5000\\text{ rad/s}$?",
        answer: "Inductor: $+j\\omega L = +j160\\,\\Omega$. Capacitor: $\\frac{1}{j\\omega C} = \\frac{-j}{\\omega C} = -j40\\,\\Omega$."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [42, 43],
        refOnly: false,
        slides: [
          { page: 42, label: "Ch.2 p.42", title: "Ex 5 Problem Statement", image: "assets/pages/lec-ch2/page-42.jpg" },
          { page: 43, label: "Ch.2 p.43", title: "Ex 5 Phasor Circuit Setup", image: "assets/pages/lec-ch2/page-43.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/sec3/page-10.jpg",
      title: "Example 5 (Part 2) [Midterm ECE 2026 Q2.1] — Voltage Divider & $v(t)$",
      tag: "Example 5 · Mid 2026",
      sheetRef: { unitId: "lec-ch2", page: 44, label: "View Lec Ch. 2 p.44" },
      summary:
        "Applies phasor voltage division across the series RLC circuit to obtain $\\mathbf{V} = 200\\angle -113.13^\\circ\\text{ V}$ and transforms back to $v(t) = 200\\cos(5000t - 113.13^\\circ)\\text{ V}$.",
      givens: "$\\mathbf{V}_s = 750\\angle 30^\\circ\\text{ V}$, $Z_R = 90\\,\\Omega$, $Z_L = j160\\,\\Omega$, $Z_C = -j40\\,\\Omega$.",
      formulas: [
        { label: "Total Impedance", latex: "Z_{\\text{total}} = 90 + j160 - j40 = 90 + j120 = 150\\angle 53.13^\\circ\\,\\Omega" },
        { label: "Capacitor Phasor", latex: "\\mathbf{V} = (750\\angle 30^\\circ)\\frac{40\\angle -90^\\circ}{150\\angle 53.13^\\circ} = 200\\angle -113.13^\\circ\\text{ V}" },
        { label: "Steady-State Voltage", latex: "v(t) = 200\\cos(5000t - 113.13^\\circ)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Compute total series impedance in polar form",
          body: "Combine reactive parts $j160 - j40 = j120\\,\\Omega$. This is a scaled $3\\text{-}4\\text{-}5$ triangle:",
          math: "Z_{\\text{total}} = 90 + j120 = \\sqrt{90^2 + 120^2}\\angle\\arctan\\!\\left(\\frac{120}{90}\\right) = 150\\angle 53.13^\\circ\\,\\Omega"
        },
        {
          heading: "2. Apply phasor voltage division (Part b)",
          body: "Multiply magnitudes and add/subtract angles: $750 \\times 40 / 150 = 200\\text{ V}$ and $30^\\circ + (-90^\\circ) - 53.13^\\circ = -113.13^\\circ$.",
          math: "\\mathbf{V} = \\mathbf{V}_s\\,\\frac{Z_C}{Z_R + Z_L + Z_C} = 200\\angle -113.13^\\circ\\text{ V}"
        },
        {
          heading: "3. Inverse phasor transform to time domain (Part c)",
          body: "Convert magnitude and angle back to a cosine at $\\omega = 5000\\text{ rad/s}$:",
          math: "v(t) = 200\\cos(5000t - 113.13^\\circ)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice the denominator $(90 + j120)$ is in Quadrant I ($+53.13^\\circ$), while numerator $Z_C = -j40$ is $-90^\\circ$. Keep signs exact: $30^\\circ - 90^\\circ - 53.13^\\circ = -113.13^\\circ$."
      ],
      selfCheck: {
        question: "At $\\omega = 5000\\text{ rad/s}$, is this series RLC circuit operating above or below its resonant frequency?",
        answer: "Above resonance, because $|X_L| = 160\\,\\Omega > |X_C| = 40\\,\\Omega$ (net inductive impedance $+j120\\,\\Omega$)."
      },
      pairedLecture: {
        unitId: "lec-ch2",
        syncPages: [44],
        refOnly: false,
        slides: [
          { page: 44, label: "Ch.2 p.44", title: "Ex 5 Polar Division & Answer", image: "assets/pages/lec-ch2/page-44.jpg" }
        ],
        lectureExtras: []
      }
    }
  ]
};
