window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sheet4"] = {
  id: "sheet4",
  title: "Sheet 4 — State-Space, Stability & Network Synthesis",
  totalPages: 2,
  imagePrefix: "assets/pages/sheet4/",
  questionIndex: [
    { label: "Ex 16.10: Series-Parallel RLC State-Space & H(s) (Solved in Sec 7 p.4–7)", pages: [1], sheetRef: "Sec 7 p.4–7" },
    { label: "Ex 16.11: 2-Input/2-Output RLC State Model (Solved in Sec 7 p.8–10)", pages: [1], sheetRef: "Sec 7 p.8–10" },
    { label: "Ex 16.13: CCVS Active RC Stability Condition k < 2R (Sec 7 p.11–12)", pages: [1], sheetRef: "Sec 7 p.11–12" },
    { label: "PP 16.15: Network Realization L, C for G(s) (Solved in Sec 7 p.13)", pages: [1], sheetRef: "Sec 7 p.13" },
    { label: "p.2 Top: ZSR & ZIR Response v_A(t), v_B(t) + Missing Unit Fix (Sec 7 p.14–16)", pages: [2], sheetRef: "Sec 7 p.14–16" },
    { label: "p.2 Bottom: Extra Network Synthesis H(s)=10/(s²+3s+10) (Solved Here)", pages: [2], sheetRef: "Solved Below" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sheet4/page-01.jpg",
      title: "Sheet (4) — Page 1: Ex 16.10, Ex 16.11, Ex 16.13 & PP 16.15",
      tag: "State-Space & Synthesis",
      sheetRef: { unitId: "sec7", page: 4, label: "Open Solutions in Sec 7 (p.4–13)" },
      summary:
        "Contains four classic Ch. 16 problems (all solved in Section 7 p.4–13): single-input state-space & $H(s)$ (Ex 16.10), MIMO state model (Ex 16.11), active stability condition (Ex 16.13), and series RLC transfer-function synthesis (PP 16.15).",
      givens: "Auto-syncs complete once Section 7 pages 4–13 are marked done.",
      formulas: [
        { label: "State-Space Transfer Function", latex: "\\dot{X} = AX + BZ,\\; y = CX + DZ \\implies H(s) = C(sI - A)^{-1}B + D" }
      ],
      steps: [
        {
          heading: "Example 16.10 — Series-Parallel RLC (Fig. 16.22 — Solved in Sec 7 p.4–7)",
          body: "With $R=1\\,\\Omega, C=0.25\\text{ F}, L=0.5\\text{ H}$, derive $A, B, C, D$ and compute $H(s) = I_x(s)/V_s(s)$.",
          math: "H(s) = \\frac{8}{s^2 + 4s + 8}",
          linkUnit: { unitId: "sec7", page: 4, label: "Go to Sec 7 p.4–7 (Ex 16.10)" }
        },
        {
          heading: "Example 16.11 — Two-Input, Two-Output System (Fig. 16.24 — Solved in Sec 7 p.8–10)",
          body: "Find the $2\\times 2$ state-space model $(A, B, C, D)$ for inputs $(v_s, v_i)$ and outputs $(v_o, i_o)$. *(Note: Sec 7 p.10 stops after matrices; compute $C(sI-A)^{-1}B+D$ if full $H(s)$ is requested.)*",
          linkUnit: { unitId: "sec7", page: 8, label: "Go to Sec 7 p.8–10 (Ex 16.11)" }
        },
        {
          heading: "Example 16.13 — Stability of Active CCVS Circuit (Fig. 16.28 — Solved in Sec 7 p.11–12)",
          body: "Mesh determinant gives pole $P = \\frac{k-2R}{CR^2}$, which stays in the LHP iff $k < 2R$.",
          math: "k < 2R",
          linkUnit: { unitId: "sec7", page: 11, label: "Go to Sec 7 p.11–12 (Ex 16.13)" }
        },
        {
          heading: "Practice Problem 16.15 — Series RLC Realization (Fig. 16.31 — Solved in Sec 7 p.13)",
          body: "Realize $G(s) = \\frac{4s}{s^2 + 4s + 20}$ selecting $R = 2\\,\\Omega$: gives $L = 500\\text{ mH}$, $C = 100\\text{ mF}$.",
          math: "L = 0.5\\text{ H}\\;(500\\text{ mH}), \\qquad C = 0.1\\text{ F}\\;(100\\text{ mF})",
          linkUnit: { unitId: "sec7", page: 13, label: "Go to Sec 7 p.13 (PP 16.15)" }
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Ex 16.13 depends heavily on the CCVS polarity ($-$ on top, $+$ on bottom). Always check sign conventions in Mesh 2!"
      ],
      selfCheck: {
        question: "In Ex 16.10, what is the natural damping frequency $\\omega_d$ of $H(s) = \\frac{8}{s^2+4s+8}$?",
        answer: "$s^2+4s+8 = (s+2)^2 + 2^2 \\implies \\omega_d = 2\\text{ rad/s}$ ($\\alpha=2$, underdamped)."
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sheet4/page-02.jpg",
      title: "Sheet (4) — Page 2: ZSR/ZIR Problem & Network Synthesis Example",
      tag: "ZSR/ZIR & Synthesis",
      sheetRef: { unitId: "sec7", page: 14, label: "Open ZSR/ZIR in Sec 7 (p.14–16)" },
      summary:
        "Covers the ZSR/ZIR separation problem (solved in Sec 7 p.14–16, flagging the missing `kΩ, mH, mA` print typos) AND provides the complete worked solution to the bottom Network Synthesis example ($H(s) = \\frac{10}{s^2+3s+10}$) not included in Section 7.",
      givens: "Top: ZSR/ZIR $i_S \\parallel R \\to L \\to C$. Bottom: Series $L$ feeding $C \\parallel R$, $v_o$ across $R$.",
      formulas: [
        { label: "Bottom Example Circuit $H(s)$", latex: "H(s) = \\frac{V_o(s)}{V_i(s)} = \\frac{\\frac{1}{LC}}{s^2 + \\frac{1}{RC}s + \\frac{1}{LC}} = \\frac{10}{s^2 + 3s + 10}" },
        { label: "Bottom Example Solutions", latex: "\\text{(a) } R = 5\\,\\Omega \\implies C = \\frac{1}{15}\\text{ F},\\; L = 1.5\\text{ H} \\qquad \\text{(b) } R = 1\\,\\Omega \\implies C = \\frac{1}{3}\\text{ F},\\; L = 0.3\\text{ H}" }
      ],
      steps: [
        {
          heading: "Problem 1 (Top) — ZSR & ZIR Identification + $v_A(t), v_B(t)$ (Solved in Sec 7 p.14–16)",
          body: "Separates $V_A(s)$ and $V_B(s)$ via Cramer's Rule and computes time-domain ZSR waveforms using the true values $R=1\\text{ k}\\Omega, C=0.2\\,\\mu\\text{F}, L=500\\text{ mH}, i_S=10u(t)\\text{ mA}$.",
          math: "v_{AZS}(t) = \\left(10 - \\tfrac{20}{3}e^{-1000t}\\sin 3000t\\right)u(t)\\text{ V}",
          linkUnit: { unitId: "sec7", page: 14, label: "Go to Sec 7 p.14–16 (ZSR/ZIR)" }
        },
        {
          heading: "Problem 2 (Bottom — Solved Here): Realize $H(s) = \\frac{10}{s^2 + 3s + 10}$",
          body: "Voltage division across $Z_p = R \\parallel \\frac{1}{sC} = \\frac{R}{1 + RCs}$ gives $H(s) = \\frac{Z_p}{sL + Z_p} = \\frac{R}{LC R s^2 + Ls + R} = \\frac{1/(LC)}{s^2 + \\frac{1}{RC}s + \\frac{1}{LC}}$. Matching $H(s) = \\frac{10}{s^2+3s+10}$ gives $\\frac{1}{RC} = 3$ and $\\frac{1}{LC} = 10$:",
          math: "\\begin{aligned} \\text{(a) } R = 5\\,\\Omega:\\;& C = \\frac{1}{3R} = \\frac{1}{15}\\text{ F}\\;(66.67\\text{ mF}),\\quad L = \\frac{1}{10C} = 1.5\\text{ H} \\\\ \\text{(b) } R = 1\\,\\Omega:\\;& C = \\frac{1}{3R} = \\frac{1}{3}\\text{ F}\\;(333.3\\text{ mF}),\\quad L = \\frac{1}{10C} = 0.3\\text{ H} \\end{aligned}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**CRITICAL PRINT TYPOS ON p.2 TOP:** Sheet 4 prints `R = 1 Ω, C = 0.2 μ, L = 500, i_S(t) = 10 u(t)` without `kΩ`, `F`, `mH`, `mA`, and omits the node labels $v_A$ (left) and $v_B$ (right). Use Sec 7 p.14–16 for the true textbook units!"
      ],
      selfCheck: {
        question: "In the bottom Synthesis Example, verify why choosing smaller $R$ ($1\\,\\Omega$ vs. $5\\,\\Omega$) lowers $L$ by factor 5 while increasing $C$ by factor 5.",
        answer: "Because $1/(RC) = 3 \\implies C \\propto 1/R$ and $1/(LC) = 10 \\implies L \\propto 1/C \\propto R$!"
      }
    }
  ]
};
