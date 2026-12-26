window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sheet2"] = {
  id: "sheet2",
  title: "Sheet 2 — Laplace Circuit Analysis",
  totalPages: 2,
  imagePrefix: "assets/pages/sheet2/",
  questionIndex: [
    { label: "Q1: Zero-IC Parallel-Series RLC ($2.5u(t)$ A) → $v_o(t)$", pages: [1], sheetRef: "Solved in Sec 2 (p.5–6)" },
    { label: "Q2: Exponential Source RL Circuit ($15e^{-2t}u(t)$ V)", pages: [1], sheetRef: "Solved in Sec 2 (p.7–9)" },
    { label: "Q3: Switched RC Circuit (b → a at t=0) → $v(t)$", pages: [1], sheetRef: "Solved in Sec 2 (p.9–11)" },
    { label: "Q4: Non-Zero IC Parallel RLC (Direct Nodal) → $v_C(t), i_L(t)$", pages: [1, 2], sheetRef: "Solved in Sec 2 (p.12–15)" },
    { label: "Q5: Same Circuit as Q4 Solved by 3-Source Superposition", pages: [2], sheetRef: "Solved in Sec 2 (p.15–20)" },
    { label: "Q6: Dependent Source + $s$-Domain Thevenin + IVT/FVT", pages: [2], sheetRef: "Solved in Sec 2 (p.21–25)" },
    { label: "Q7: Transfer Function $H(s)=2s/(s+6)$ → $h(t)$ & $y(t)$", pages: [2], sheetRef: "Solved in Sec 2 (p.26)" },
    { label: "Q9 (Sec 2 Q8): Transfer Function $H(s)$, Step & Cos Response", pages: [2], sheetRef: "Solved in Sec 2 (p.26–28)" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sheet2/page-01.png",
      title: "Sheet (2) — Page 1: Questions 1 to 4",
      tag: "Questions 1–4",
      sheetRef: { unitId: "sec2", page: 5, label: "Open Solutions in Sec 2 (p.5)" },
      summary:
        "Covers four foundational Laplace circuit problems: zero-initial-condition current/voltage sources, repeated poles, first-order switching via s-domain, and full non-zero initial conditions.",
      givens: "Questions 1–4 are solved in complete step-by-step detail in Section 2 pages 5 through 15 (with Figure 4 appearing on Sheet 2 Page 2).",
      formulas: [
        { label: "Zero-IC Impedances", latex: "Z_R = R, \\quad Z_L = sL, \\quad Z_C = \\frac{1}{sC}" },
        { label: "Inductor with IC", latex: "V(s) = sL I(s) - L i_L(0^-) \\;\\Longleftrightarrow\\; I(s) = \\frac{V(s)}{sL} + \\frac{i_L(0^-)}{s}" },
        { label: "Capacitor with IC", latex: "V(s) = \\frac{I(s)}{sC} + \\frac{v_C(0^-)}{s} \\;\\Longleftrightarrow\\; I(s) = sC V(s) - C v_C(0^-)" }
      ],
      steps: [
        {
          heading: "Question 1 — Zero-IC Circuit with Current Source (Figure 1)",
          body: "Assuming zero initial conditions, find $v_o(t)$ in Figure 1 ($2.5u(t)\\text{ A}$ current source in parallel with $\\frac{1}{4}\\text{ F}$ capacitor, feeding series $1\\text{ H}$ inductor and $4\\,\\Omega$ load).",
          math: "V_o(s) = \\frac{40}{s(s+2)^2} \\implies v_o(t) = (10 - 10e^{-2t} - 20te^{-2t})u(t)\\text{ V}",
          linkUnit: { unitId: "sec2", page: 5, label: "Go to Sec 2 Page 5 (Q1)" }
        },
        {
          heading: "Question 2 — Exponential Source & RL Network (Figure 2)",
          body: "Find $v_o(t)$ across the $2\\,\\Omega$ resistor for Figure 2 ($15e^{-2t}u(t)\\text{ V}$, $1\\,\\Omega$ series, $2\\text{ H} \\parallel 2\\,\\Omega$, with $i_L(0)=0$).",
          math: "V_o(s) = \\frac{30s}{(s+2)(3s+1)} \\implies v_o(t) = \\left(12e^{-2t} - 2e^{-t/3}\\right)u(t)\\text{ V}",
          linkUnit: { unitId: "sec2", page: 7, label: "Go to Sec 2 Page 7 (Q2)" }
        },
        {
          heading: "Question 3 — Switched RC Circuit ($b \\rightarrow a$ at $t=0$, Figure 3)",
          body: "Switch has been at position $b$ (DC source $V_o$) for a long time and moves to $a$ (current source $I_o$) at $t=0$. Find $v(t)$ across $R \\parallel C$ for $t > 0$.",
          math: "v(t) = (V_o - I_o R)e^{-t/RC} + I_o R, \\quad t > 0",
          linkUnit: { unitId: "sec2", page: 9, label: "Go to Sec 2 Page 9 (Q3)" }
        },
        {
          heading: "Question 4 — Non-Zero Initial Conditions (Figure 4 on p.2)",
          body: "Given $v_s(t)=10u(t)\\text{ V}$, $R=10/3\\,\\Omega$, $L=5\\text{ H}$ with $i_L(0)=-1\\text{ A}$, and $C=0.1\\text{ F}$ with $v_C(0)=+5\\text{ V}$, find $i_L(t)$ and $v_C(t)$ for $t>0$.",
          math: "v_C(t) = (35e^{-t} - 30e^{-2t})u(t)\\text{ V}, \\qquad i_L(t) = (3 - 7e^{-t} + 3e^{-2t})u(t)\\text{ A}",
          linkUnit: { unitId: "sec2", page: 12, label: "Go to Sec 2 Page 12 (Q4)" }
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Printed Typo in Q1 (Figure 1):** The arrow inside the current source is labeled `2.5u(t) V` — that unit `V` is a misprint for **Amperes (`A`)**, since it is a current source (solved correctly in Sec 2 p.5 as $2.5/s$).",
        "**Printed Typo in Q2:** The problem text reads `voltage input is amplified by u(t)` — this means **multiplied by $u(t)$**."
      ],
      selfCheck: {
        question: "In Q4, how does the negative initial inductor current $i_L(0) = -1\\text{ A}$ change the current-source s-domain equivalent?",
        answer: "In the parallel s-domain model $I_L(s) = V(s)/(5s) + i_L(0)/s$, a downward current source has value $i_L(0)/s = -1/s$ (equivalently $+1/s$ pointing upward into the top node)."
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sheet2/page-02.png",
      title: "Sheet (2) — Page 2: Questions 5, 6, 7 & 9",
      tag: "Questions 5–9",
      sheetRef: { unitId: "sec2", page: 15, label: "Open Solutions in Sec 2 (p.15)" },
      summary:
        "Covers superposition in the s-domain, s-domain Thevenin theorem with dependent sources, Initial/Final Value Theorems, and transfer function $H(s)$ response to impulse, step, exponential, and cosine inputs.",
      givens: "All four problems (Q5, Q6, Q7, Q9) are solved in Section 2 pages 15 through 28 (with Q4–Q6 and Q9 also illustrated in Lec Ch. 2 slides 27–38).",
      formulas: [
        { label: "Thevenin in s-Domain", latex: "V_o(s) = V_{\\text{th}}(s)\\,\\frac{Z_L(s)}{Z_L(s) + Z_{\\text{th}}(s)}" },
        { label: "IVT & FVT", latex: "f(0^+) = \\lim_{s\\to\\infty} sF(s), \\qquad f(\\infty) = \\lim_{s\\to 0} sF(s)" },
        { label: "Transfer Function", latex: "H(s) = \\frac{Y(s)}{X(s)}, \\qquad h(t) = \\mathcal{L}^{-1}\\{H(s)\\}" }
      ],
      steps: [
        {
          heading: "Question 5 — Superposition on Figure 4 (3 Independent Sources in s-Domain)",
          body: "Solve Q4 again by turning on one s-domain source at a time ($10/s$ source alone, $i_L(0)/s$ alone, $v_C(0)/s$ alone) and summing $v_1+v_2+v_3$ and $i_1+i_2+i_3$.",
          math: "v_C(t) = (35e^{-t}-30e^{-2t})u(t)\\text{ V}, \\qquad i_L(t) = (3-7e^{-t}+3e^{-2t})u(t)\\text{ A}",
          linkUnit: { unitId: "sec2", page: 15, label: "Go to Sec 2 Page 15 (Q5)" }
        },
        {
          heading: "Question 6 — Dependent-Source Thevenin Theorem & IVT/FVT (Figure 5 top)",
          body: "With $v_s = 360u(t)\\text{ V}$ and zero initial energy: (a) use s-domain Thevenin ($V_{\\text{th}}, Z_{\\text{th}}=V_{\\text{th}}/I_{\\text{sc}}$) to find $V_o(s)$; (b) find $v_o(0^+)$ and $v_o(\\infty)$ via IVT/FVT; (c) find $v_o(t)$.",
          math: "V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)} \\implies v_o(0^+)=288\\text{ V},\\; v_o(\\infty)=240\\text{ V},\\; v_o(t)=(240+48e^{-0.3t})u(t)\\text{ V}",
          linkUnit: { unitId: "sec2", page: 21, label: "Go to Sec 2 Page 21 (Q6)" }
        },
        {
          heading: "Question 7 — Transfer Function $H(s) = \\frac{2s}{s+6}$",
          body: "Find the impulse response $h(t)$ (via long division since improper!) and the output $y(t)$ resulting from input $x(t) = 45e^{-3t}u(t)$.",
          math: "h(t) = 2\\delta(t) - 12e^{-6t}u(t), \\qquad y(t) = (-90e^{-3t} + 180e^{-6t})u(t)",
          linkUnit: { unitId: "sec2", page: 26, label: "Go to Sec 2 Page 26 (Q7)" }
        },
        {
          heading: "Question 9 (Labeled Q8 in Sec 2) — Circuit Transfer Function & Responses (Figure 5 bottom)",
          body: "For the s-domain resistive-capacitive circuit ($1\\,\\Omega$ series, $1\\,\\Omega \\parallel \\frac{2}{s}$): find (a) $H(s)=V_o/V_i$, (b) $h(t)$, (c) step response $v_i=u(t)$, and (d) sinusoidal response $v_i=8\\cos(2t)\\,u(t)$.",
          math: "H(s) = \\frac{2}{s+4}, \\qquad v_o(t)\\big|_{8\\cos 2t} = \\frac{16}{5}\\left(-e^{-4t} + \\cos 2t + \\frac{1}{2}\\sin 2t\\right)u(t)\\text{ V}",
          linkUnit: { unitId: "sec2", page: 26, label: "Go to Sec 2 Page 26–28 (Q9/Q8)" }
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Numbering Skips Q8 on Printed Sheet:** Sheet 2 jumps from `7-` directly to `9-` (and labels both Q6 and Q9 figures `Figure 5`, plus mislabels Q6 parts `(a) ... (a) ... (c)`). Section 2 pages 26–28 solve `9-` under label **`[8]`**.",
        "**Double Typo in Q7:** Sheet 2 prints `H(s) = 2s s + 6` (missing fraction bar), `impulse response of the output y(t)` (meaning find $h(t)$ AND output $y(t)$), and an extra `t` in `45e^{-3t} t u(t)` — Sec 2 p.26 solves the intended input $45e^{-3t}u(t)$."
      ],
      selfCheck: {
        question: "Why must you perform polynomial long division on $H(s) = \\frac{2s}{s+6}$ in Q7 before taking $\\mathcal{L}^{-1}$?",
        answer: "Because $\\deg(\\text{num}) = \\deg(\\text{den}) = 1$ (an improper rational function); dividing yields the constant $2$ (which transforms to $2\\delta(t)$) plus a strictly proper fraction $-12/(s+6)$."
      }
    }
  ]
};
