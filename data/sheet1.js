window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sheet1"] = {
  id: "sheet1",
  title: "Sheet 1 — Energy Storage Elements",
  totalPages: 2,
  imagePrefix: "assets/pages/sheet1/",
  questionIndex: [
    { label: "Q1: Piecewise Capacitor Voltage → i, W, P", pages: [1], sheetRef: "Solved in Sec 1 (p.3–4)" },
    { label: "Q2: Exponential Capacitor Voltage → i(t)", pages: [1], sheetRef: "Solved in Sec 1 (p.5)" },
    { label: "Q3: Rectangular Current Pulse → v(t)", pages: [1], sheetRef: "Solved in Sec 1 (p.6–7)" },
    { label: "Q4: Exponential Voltage → q, i, Power", pages: [1], sheetRef: "Solved in Sec 1 (p.8)" },
    { label: "Q5: Sinusoidal Inductor Current → v_L(t)", pages: [1], sheetRef: "Solved in Sec 1 (p.9)" },
    { label: "Q6: Exponential Inductor Voltage → i, P, W", pages: [1], sheetRef: "Solved in Sec 1 (p.9–10)" },
    { label: "Q7: Unknown Storage Element from Plots", pages: [2], sheetRef: "Solved in Sec 1 (p.11)" },
    { label: "Q8: Double-Exponential Current → v, Zero-Crossing, P", pages: [2], sheetRef: "Solved in Sec 1 (p.12–14)" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sheet1/page-01.png",
      title: "Sheet (1) — Page 1: Questions 1 to 6",
      tag: "Questions 1–6",
      sheetRef: { unitId: "sec1", page: 3, label: "Open Solutions in Sec 1 (p.3)" },
      summary:
        "Contains six problems covering capacitor V–I differentiation/integration, charge, energy, power, and inductor differentiation/integration.",
      givens: "All six problems on this page are completely solved in Section 1 pages 3 through 10.",
      formulas: [
        { label: "Capacitor", latex: "i_c = C\\frac{dv_c}{dt}, \\quad v_c(t) = v_c(0) + \\frac{1}{C}\\int_0^t i_c(\\tau)\\,d\\tau, \\quad W_c = \\frac{1}{2}Cv_c^2" },
        { label: "Inductor", latex: "v_L = L\\frac{di_L}{dt}, \\quad i_L(t) = i_L(0) + \\frac{1}{L}\\int_0^t v_L(\\tau)\\,d\\tau, \\quad W_L = \\frac{1}{2}Li_L^2" }
      ],
      steps: [
        {
          heading: "Question 1 — Piecewise Capacitor Waveform",
          body: "The voltage in Figure (1) ($0\\to 10\\text{ V}$ in $[0,2]\\text{ ms}$, $10\\to 5\\text{ V}$ in $[2,3]\\text{ ms}$, $5\\text{ V}$ for $t\\ge 3\\text{ ms}$) appears across a $0.5\\,\\mu\\text{F}$ capacitor. (a) Find the current through the capacitor. (b) Find the capacitor's energy and power.",
          math: "\\text{Solution in Sec 1: Pages 3 \\& 4}",
          linkUnit: { unitId: "sec1", page: 3, label: "Go to Sec 1 Page 3 (Q1a)" }
        },
        {
          heading: "Question 2 — Exponential Capacitor Voltage",
          body: "A $0.01\\,\\mu\\text{F}$ capacitor has $v(t) = 100e^{-100t}u(t)\\text{ V}$ impressed across it. Find the current through the capacitor for $t > 0$.",
          math: "\\text{Solution in Sec 1: Page 5}",
          linkUnit: { unitId: "sec1", page: 5, label: "Go to Sec 1 Page 5 (Q2)" }
        },
        {
          heading: "Question 3 — Rectangular Current Pulse",
          body: "At $t = 0$, $v_c(0) = -5\\text{ V}$ across a $100\\text{ pF}$ capacitor, and $i_c(t) = 10[u(t)-u(t-10^{-4})]\\,\\mu\\text{A}$. What is the voltage across the capacitor for $t > 0$?",
          math: "\\text{Solution in Sec 1: Pages 6 \\& 7}",
          linkUnit: { unitId: "sec1", page: 6, label: "Go to Sec 1 Page 6 (Q3)" }
        },
        {
          heading: "Question 4 — Charge, Current & Power Sign",
          body: "For $t \\ge 0$, $v_c(t) = 5e^{-4000t}\\text{ V}$ across a $200\\text{ pF}$ capacitor. (a) Charge at $t=0$ and $t=+\\infty$. (b) Current for $t\\ge 0$. (c) Absorbing or delivering power for $t>0$?",
          math: "\\text{Solution in Sec 1: Page 8}",
          linkUnit: { unitId: "sec1", page: 8, label: "Go to Sec 1 Page 8 (Q4)" }
        },
        {
          heading: "Question 5 — Sinusoidal Inductor Voltage",
          body: "The current through a $2\\text{ mH}$ inductor is $i_L(t) = 4\\sin(1000t) + \\sin(3000t)\\text{ A}$. Find the resulting inductor voltage.",
          math: "\\text{Solution in Sec 1: Page 9}",
          linkUnit: { unitId: "sec1", page: 9, label: "Go to Sec 1 Page 9 (Q5)" }
        },
        {
          heading: "Question 6 — Exponential Inductor Voltage",
          body: "For $t > 0$, $v_L(t) = 20e^{-2000t}\\text{ V}$ across a $4\\text{ mH}$ inductor with $i_L(0) = 0$. Find (a) current, (b) power, and (c) energy for $t > 0$.",
          math: "\\text{Solution in Sec 1: Pages 9 \\& 10}",
          linkUnit: { unitId: "sec1", page: 9, label: "Go to Sec 1 Page 9 (Q6)" }
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Printed typo in Q1: the PDF text reads `0 5-μF` (missing the decimal dot); it means **$0.5\\,\\mu\\text{F}$**, as solved in Sec 1 Page 3."
      ],
      selfCheck: {
        question: "Before checking Sec 1, which problems on Page 1 require differentiation vs. integration?",
        answer: "Differentiation: Q1(a), Q2, Q4(b), Q5. Integration: Q3, Q6(a)."
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sheet1/page-02.png",
      title: "Sheet (1) — Page 2: Questions 7 and 8",
      tag: "Questions 7–8",
      sheetRef: { unitId: "sec1", page: 11, label: "Open Solutions in Sec 1 (p.11)" },
      summary:
        "Contains two deeper inductor problems: identifying an unknown element from $i(t)$ and $v(t)$ graphs, and analyzing a double-exponential current pulse for zero-crossing and absorb/deliver power intervals.",
      givens: "Both problems on this page are completely solved in Section 1 pages 11 through 14.",
      formulas: [
        { label: "Element ID", latex: "L = \\frac{v_L}{di_L/dt}, \\qquad C = \\frac{i_c}{dv_c/dt}" },
        { label: "Power Sign", latex: "P(t) = v(t)\\,i(t) > 0 \\text{ (absorb)}, \\quad P(t) < 0 \\text{ (deliver)}" }
      ],
      steps: [
        {
          heading: "Question 7 — Unknown Energy Storage Element",
          body: "Figure (2) shows $i(t)$ ramping from $0$ to $10\\text{ A}$ over $[0,1]\\text{ s}$ then flat at $10\\text{ A}$, and $v(t) = 0.1\\text{ V}$ over $[0,1]\\text{ s}$ then $0\\text{ V}$. (a) What is the element and its numerical value? (b) If initial energy at $t=0$ is zero, how much energy is stored at $t=1\\text{ s}$?",
          math: "\\text{Solution in Sec 1: Page 11} \\implies \\text{Inductor, } L = 10\\text{ mH}, \\; W(1) = 0.5\\text{ J}",
          linkUnit: { unitId: "sec1", page: 11, label: "Go to Sec 1 Page 11 (Q7)" }
        },
        {
          heading: "Question 8 — Double-Exponential Inductor Current",
          body: "For $t < 0$, $i_L = 0$ in a $100\\text{ mH}$ inductor; for $t \\ge 0$, $i_L(t) = 20e^{-2000t} - 20e^{-4000t}\\text{ mA}$. (a) Derive $v_L(t)$ for $t>0$. (b) Find when $v_L(t)$ crosses zero. (c) Derive $P(t)$ for $t>0$. (d) Find the intervals where the inductor absorbs vs. delivers power.",
          math: "\\text{Solution in Sec 1: Pages 12, 13 \\& 14}",
          linkUnit: { unitId: "sec1", page: 12, label: "Go to Sec 1 Page 12 (Q8)" }
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "In Q8, $i_L(t)$ is given in **mA**, while $L$ is in **mH**. Always convert both to base SI units ($\\text{A}$ and $\\text{H}$) before computing $v_L = L\\,di_L/dt$ and $P = v_L i_L$."
      ],
      selfCheck: {
        question: "In Q8, why is the voltage zero-crossing time $t_0$ the exact boundary between absorbing and delivering power?",
        answer: "Because $i_L(t) > 0$ for all $t > 0$, so $P(t) = v_L(t)\\,i_L(t)$ changes sign if and only if $v_L(t)$ changes sign."
      }
    }
  ]
};
