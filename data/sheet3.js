window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sheet3"] = {
  id: "sheet3",
  title: "Sheet 3 — Transient Switching Circuits",
  totalPages: 7,
  imagePrefix: "assets/pages/sheet3/",
  questionIndex: [
    { label: "Q1–Q3: Source-Free & Switched RL Transients (Q2 solved in Sec 5 p.17)", pages: [1], sheetRef: "Q2 → Sec 5 p.17" },
    { label: "Q4–Q7: Switched RL Energy Dissipation (Q4–Q5 solved in Sec 6 p.2–3)", pages: [2, 3], sheetRef: "Q4–Q5 → Sec 6 p.2–3" },
    { label: "Q8–Q9: Parallel RLC Natural Response (Q9 solved in Sec 5 p.22–23)", pages: [3], sheetRef: "Q9 → Sec 5 p.22–23" },
    { label: "Q10–Q17: Parallel RLC Variants & Dependent-Source Q12 (→ Sec 6 p.7–8)", pages: [4], sheetRef: "Q12 → Sec 6 p.7–8" },
    { label: "Q18–Q21: Design, RL & Two-Switch Q20 (→ Sec 5 p.19–21)", pages: [5], sheetRef: "Q20 → Sec 5 p.19–21" },
    { label: "Q22–Q24: Switched RC Q22 (→ Sec 5 p.18) & Series RLC Q24 (→ Sec 5 p.24–26)", pages: [6], sheetRef: "Sec 5 p.18, 24–26" },
    { label: "Q25–Q27: Laplace 2nd-Order Q25 (→ Sec 6 p.9–12) & Q27 (→ Sec 6 p.4–6)", pages: [7], sheetRef: "Sec 6 p.4–6, 9–12" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sheet3/page-01.jpg",
      title: "Sheet (3) — Page 1: Questions 1 to 3 (1st-Order RL Switching)",
      tag: "Questions 1–3",
      sheetRef: { unitId: "sec5", page: 17, label: "Open Q2 Solution in Sec 5 (p.17)" },
      summary:
        "Contains 1st-order RL switching problems Q1, Q2 (solved step-by-step in Sec 5 p.17), and Q3 (make-before-break RL switch — exact template for Final 2025 Q1.1!).",
      givens: "RL switched circuits (Figures 1–3); auto-syncs when Sec 5 p.17 (Q2) is marked complete.",
      formulas: [
        { label: "1st-Order RL Formula", latex: "i_L(t) = i_L(\\infty) + \\big[i_L(0^-) - i_L(\\infty)\\big]e^{-t/\\tau}, \\qquad \\tau = \\frac{L}{R_{\\text{eq}}}" }
      ],
      steps: [
        {
          heading: "Question 1 — Switch Closes at $t = 0$ (Figure 1)",
          body: "Extra Drill: Find $i_L(0^-)$ when open, then with switch closed at $t \\ge 0$ solve $i_o(t), v_o(t), v_1(t), v_2(t)$ and time for $i_o = 100\\text{ mA}$."
        },
        {
          heading: "Question 2 — Switch Opens at $t = 0$ (Figure 2 — Solved in Sec 5 p.17)",
          body: "Find $i_o(t)$ and $v_o(t)$ for $t \\ge 0$: $i_o(0^-)=0.6\\text{ A}$, $R_{\\text{eq}} = 3 + (60\\parallel 15) = 15\\,\\Omega$, $\\tau = 1/750\\text{ s}$.",
          math: "i_o(t) = 0.6\\,e^{-750t}\\text{ A}, \\qquad v_o(t) = -7.2\\,e^{-750t}\\text{ V}",
          linkUnit: { unitId: "sec5", page: 17, label: "Go to Sec 5 Page 17 (Q2)" }
        },
        {
          heading: "Question 3 — Make-Before-Break Switch (Figure 3)",
          body: "Extra Drill (Exam Classic — compare **Final 2025 Q1.1**!): A make-before-break switch guarantees inductor current continuity when moving $a \\to b$ at $t=0$ without open-circuiting $L$."
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Exam Link:** Q3's make-before-break RL switch mechanism appears directly in Final — CCSE 2025 Q1.1!"
      ],
      selfCheck: {
        question: "Why must a switch connected to an inductor be 'make-before-break' rather than 'break-before-make'?",
        answer: "Opening an inductor's path instantaneously forces $di_L/dt \\to -\\infty$, creating a destructive $v_L = L\\frac{di_L}{dt}$ voltage spike (arc)."
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sheet3/page-02.jpg",
      title: "Sheet (3) — Page 2: Questions 4 to 7 (RL % Energy & Two-Switch RL)",
      tag: "Questions 4–7",
      sheetRef: { unitId: "sec6", page: 2, label: "Open Q4 & Q5 in Sec 6 (p.2–3)" },
      summary:
        "Contains Figure 3 & Figures 4–6 covering Q4 & Q5 (solved via Laplace in Sec 6 p.2–3), Q6 (two-switch RL), and Q7 (finding $L$ from half-voltage time and % energy dissipated).",
      givens: "Q4 & Q5 solved completely in Sec 6 p.2–3 (auto-syncs when Sec 6 p.2–3 finish).",
      formulas: [
        { label: "Q4 & Q5 Answers", latex: "v_o(t) = 15e^{-500t}u(t)\\text{ V}, \\qquad \\%W_{6\\Omega} = \\frac{0.0375}{0.1125} = 33.33\\%" }
      ],
      steps: [
        {
          heading: "Questions 4 & 5 — Figure 4 ($t < 0$ pos 1 $\\to t \\ge 0$ pos 2, Solved in Sec 6 p.2–3)",
          body: "Find $v_o(t)$ across the $6\\,\\Omega$ resistor for $t \\ge 0$ (Q4) and the percentage of initial inductor energy $W_0 = 0.1125\\text{ J}$ eventually dissipated in that $6\\,\\Omega$ resistor (Q5).",
          math: "v_o(t) = 15\\,e^{-500t}\\text{ V}, \\qquad \\%\\text{ in } 6\\,\\Omega = 33.33\\%",
          linkUnit: { unitId: "sec6", page: 2, label: "Go to Sec 6 Page 2–3 (Q4 & Q5)" }
        },
        {
          heading: "Questions 6 & 7 — Synchronized & Timing Energy Drills (Figures 5–6)",
          body: "Extra Drills: Q6 features two synchronized switches; Q7 asks you to size $L$ so $v_o(1\\text{ ms}) = 0.5\\,v_o(0^+)$ ($e^{-t/\\tau} = 0.5 \\implies \\tau = 1\\text{ ms}/\\ln 2$)."
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note how Q4 & Q5 in Sec 6 mirror Final 2025 Q1.2 (% of initial inductor energy dissipated in a specific resistor)!"
      ],
      selfCheck: {
        question: "In Q7(a), if $v_o(1\\text{ ms}) = 0.5\\,v_o(0^+)$, what is $1/\\tau$?",
        answer: "$e^{-0.001/\\tau} = 0.5 \\implies \\frac{1}{\\tau} = 1000\\ln 2 \\approx 693.15\\text{ s}^{-1}$, so $L = R_{\\text{eq}}/693.15$."
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sheet3/page-03.jpg",
      title: "Sheet (3) — Page 3: Questions 8 & 9 (Parallel RLC Natural Response)",
      tag: "Questions 8–9",
      sheetRef: { unitId: "sec5", page: 22, label: "Open Q9 in Sec 5 (p.22–23)" },
      summary:
        "Continues Q7 parts (a–b), introduces Q8 (extracting $R, L, C, i_L(0^+)$ from $v(t) = -11e^{-100t} + 20e^{-400t}\\text{ V}$), and presents Q9 (synchronized 2-switch parallel RLC, solved in Sec 5 p.22–23).",
      givens: "Q9 solved completely in Sec 5 p.22–23 (auto-syncs when Sec 5 p.22–23 finish).",
      formulas: [
        { label: "Q9 Result ($t \\ge 0$)", latex: "v_o(t) = e^{-400t}\\big(100\\cos 300t - 800\\sin 300t\\big)\\text{ V}" }
      ],
      steps: [
        {
          heading: "Question 8 — Parameter Identification from Given Response (Figure 7)",
          body: "Extra Drill (Exam Classic — compare **Mid 2025 Q4**!): Given $v(t) = -11e^{-100t} + 20e^{-400t}\\text{ V}$, read off $s_1 = -100, s_2 = -400 \\implies 2\\alpha = 500, \\omega_0^2 = 40{,}000$, and $v(0^+) = +9\\text{ V}$, $v'(0^+) = +1100 - 8000 = -6900\\text{ V/s}$."
        },
        {
          heading: "Question 9 — Synchronized 2-Switch Parallel RLC (Figure 8 — Solved in Sec 5 p.22–23)",
          body: "With $R = 50\\,\\Omega, L = 160\\text{ mH}, C = 25\\,\\mu\\text{F}$, finds $i_L(0)=5\\text{ A}, v_C(0)=100\\text{ V}$, $\\alpha=400, \\omega_0=500, \\omega_d=300$ (Underdamped), and $v_o(t)$.",
          math: "v_o(t) = e^{-400t}\\big(100\\cos 300t - 800\\sin 300t\\big)\\text{ V}",
          linkUnit: { unitId: "sec5", page: 22, label: "Go to Sec 5 Page 22–23 (Q9)" }
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Practice Q8 alongside Mid 2025 Q4: both reverse the problem by giving you the final time-domain waveform and asking for $R, L, C$ and initial conditions!"
      ],
      selfCheck: {
        question: "In Q8, given $s_1 = -100, s_2 = -400$ in a parallel RLC with known $C$ (from Fig. 7), how do you find $R$ and $L$?",
        answer: "$2\\alpha = \\frac{1}{RC} = -(s_1+s_2) = 500 \\implies R = \\frac{1}{500C}$, and $\\omega_0^2 = \\frac{1}{LC} = s_1 s_2 = 40{,}000 \\implies L = \\frac{1}{40000C}$."
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sheet3/page-04.jpg",
      title: "Sheet (3) — Page 4: Questions 10 to 17 (Damping Variants & Q12)",
      tag: "Questions 10–17",
      sheetRef: { unitId: "sec6", page: 7, label: "Open Q12 in Sec 6 (p.7–8)" },
      summary:
        "Contains parameter-sweep variants Q10–Q11 (changing $R$ in Q9's Figure 8), **Q12** (dependent-source $10i_\\phi$ parallel RLC solved in Sec 6 p.7–8), Q13–Q14 (increasing $L$ to $80\\text{ mH}, 125\\text{ mH}$), and Q15–Q17 (Figure 7 tank drills).",
      givens: "Q12 solved completely via Laplace $s$-domain in Sec 6 p.7–8.",
      formulas: [
        { label: "Q12 Answer ($t \\ge 0$)", latex: "v_o(t) = e^{-1250t}\\big[20\\cos(937.5t) - 26.667\\sin(937.5t)\\big]u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "Questions 10 & 11 — Figure 8 Resistance Sweep ($R = 32\\,\\Omega,\\; 40\\,\\Omega$)",
          body: "Variants of Q9: same $I_0 = 5\\text{ A}, V_0 = 100\\text{ V}, \\omega_0 = 500$, but $R=40\\,\\Omega \\implies \\alpha = 500$ (Critically Damped) and $R=32\\,\\Omega \\implies \\alpha = 625$ (Overdamped with $s = -250, -1000$!)."
        },
        {
          heading: "Question 12 — Dependent-Source Parallel RLC (Figure 9 — Solved in Sec 6 p.7–8)",
          body: "Shows $150\\,\\Omega, 60\\,\\Omega, 10i_\\phi$ simplifies to $R_{\\text{eq}} = 50\\,\\Omega$, then solves the underdamped parallel tank via $V_o(s)$.",
          math: "v_o(t) = e^{-1250t}\\big[20\\cos(937.5t) - 26.667\\sin(937.5t)\\big]u(t)\\text{ V}",
          linkUnit: { unitId: "sec6", page: 7, label: "Go to Sec 6 Page 7–8 (Q12)" }
        },
        {
          heading: "Questions 13–17 — Inductance Sweep & Tank Drills",
          body: "Q13 ($L=80\\text{ mH} \\implies$ critical damping $\\alpha=\\omega_0=1250$) and Q14 ($L=125\\text{ mH} \\implies$ overdamped $s=-500, -2000$); Q15–Q17 practice overdamped, lossless ($R\\to\\infty$), and underdamped parallel RLC."
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice the clean numbers TA/book authors pick: Q10 ($s=-250, -1000$), Q11 (double $-500$), Q12 ($-1250\\pm j937.5$), Q13 (double $-1250$), Q14 ($-500, -2000$)!"
      ],
      selfCheck: {
        question: "In Q16, if resistor $R$ is removed ($R \\to \\infty$) from a parallel RLC circuit, what happens to $\\alpha$?",
        answer: "$\\alpha = \\frac{1}{2RC} \\to 0$, leaving an undamped pure cosine/sine oscillation at $\\omega_0 = \\frac{1}{\\sqrt{LC}}$!"
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sheet3/page-05.jpg",
      title: "Sheet (3) — Page 5: Questions 18 to 21 (Critically Damped Design & Q20)",
      tag: "Questions 18–21",
      sheetRef: { unitId: "sec5", page: 19, label: "Open Q20 in Sec 5 (p.19–21)" },
      summary:
        "Covers Q18 (parallel RLC critically damped design), Q19 (1st-order RL step), **Q20** (two-switch RL solved in complete detail in Sec 5 p.19–21), and Q21 (multi-element step circuit Figure 12).",
      givens: "Q20 solved across Sec 5 p.19–21 (auto-syncs when Sec 5 p.19–21 finish).",
      formulas: [
        { label: "Q20 Piecewise Current", latex: "i(t) = \\begin{cases} 4(1 - e^{-2t})\\text{ A}, & 0 \\le t \\le 4\\text{ s} \\\\ 2.727 + 1.271\\,e^{-\\frac{22}{15}(t-4)}\\text{ A}, & t \\ge 4\\text{ s} \\end{cases}" }
      ],
      steps: [
        {
          heading: "Questions 18 & 19 — Critically Damped Design & RL Step",
          body: "Extra Drills: Q18 asks you to pick $L, C$ with $\\omega_0 = 5000\\text{ rad/s}$ and set $R = \\frac{1}{2}\\sqrt{L/C}$ so $s_1 = s_2 = -5000$; Q19 solves Figure 10 $i(t)$ for $t > 0$."
        },
        {
          heading: "Question 20 — Two-Switch RL at $t=0$ & $t=4\\text{ s}$ (Figure 11 — Solved in Sec 5 p.19–21)",
          body: "Solves $0 \\le t \\le 4\\text{ s}$ ($i(2)=3.927\\text{ A}, i(4)=3.998\\text{ A}$) and $t \\ge 4\\text{ s}$ via nodal analysis ($i(\\infty)=2.727\\text{ A}, i(5)=3.021\\text{ A}$), plus waveform sketch.",
          math: "i(2) = 3.927\\text{ A}, \\qquad i(4) = 3.998\\text{ A}, \\qquad i(5) = 3.021\\text{ A}",
          linkUnit: { unitId: "sec5", page: 19, label: "Go to Sec 5 Page 19–21 (Q20)" }
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Figure 12 (for Q21) is printed at the top of Sheet 3 Page 6 right above Q22."
      ],
      selfCheck: {
        question: "In Q18, if you choose $L = 1\\text{ mH}$ for $\\omega_0 = 5000\\text{ rad/s}$, what $C$ and $R$ give critical damping?",
        answer: "$C = \\frac{1}{\\omega_0^2 L} = \\frac{1}{(2.5\\times 10^7)(10^{-3})} = 40\\,\\mu\\text{F}$, and $R = \\frac{1}{2\\alpha C} = \\frac{1}{2(5000)(40\\mu)} = 2.5\\,\\Omega$."
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sheet3/page-06.jpg",
      title: "Sheet (3) — Page 6: Questions 22 to 24 (Switched RC & Series RLC)",
      tag: "Questions 22–24",
      sheetRef: { unitId: "sec5", page: 18, label: "Open Q22 & Q24 in Sec 5" },
      summary:
        "Contains **Q22** (solved in Sec 5 p.18), Q23 (1st-order opening switch), and **Q24** (Series RLC step response solved for $R = 5\\,\\Omega$ in Sec 5 p.24–26).",
      givens: "Q22 (Sec 5 p.18) and Q24 (Sec 5 p.24–26) auto-sync Sheet 3 p.6 upon completion.",
      formulas: [
        { label: "Q22 Result", latex: "v(t) = 30 - 15e^{-0.5t}\\text{ V} \\quad (v(1)=20.9\\text{ V},\\; v(4)=27.97\\text{ V})" },
        { label: "Q24 Result (Sec 5 p.26, $R=5\\,\\Omega$)", latex: "v(t) = 24 - 1.756e^{-4.56t} - 18.24e^{-0.438t}\\text{ V}" }
      ],
      steps: [
        {
          heading: "Question 22 — Switched RC at $t=0$ (Figure 13 — Solved in Sec 5 p.18)",
          body: "Divider at A gives $v(0^-)=15\\text{ V}$; at B charges toward $30\\text{ V}$ with $\\tau = 2\\text{ s}$.",
          math: "v(t) = 30 - 15e^{-0.5t}\\text{ V}",
          linkUnit: { unitId: "sec5", page: 18, label: "Go to Sec 5 Page 18 (Q22)" }
        },
        {
          heading: "Question 23 — Opening Switch (Figure 14)",
          body: "Extra Drill: Switch has been closed long enough for steady state and opens at $t = 0$; find $i(t)$ and $v(t)$ for all $t$."
        },
        {
          heading: "Question 24 — Series RLC Step Response (Figure 15 — Solved in Sec 5 p.24–26)",
          body: "Complete 2nd-order step response solved in Section 5 for $R = 5\\,\\Omega$ (Overdamped; note the printed Sheet 3 asks multiple resistance cases — see Sec 5 p.26 Watch-Out on $\\omega_0^2$!).",
          linkUnit: { unitId: "sec5", page: 24, label: "Go to Sec 5 Page 24–26 (Q24)" }
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "See Section 5 p.25–26 Watch-Outs regarding the intermediate root rounding/exponent typo and Figure 15 capacitor value."
      ],
      selfCheck: {
        question: "In Q22, if the switch in Figure 13 stayed at A only for $1\\text{ s}$ instead of 'a long time', could you still take $v(0^-)=15\\text{ V}$?",
        answer: "No — 'a long time' ($t \\gg 5\\tau_A$) is specifically what guarantees $v_C$ reached the DC steady-state divider voltage $15\\text{ V}$!"
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sheet3/page-07.jpg",
      title: "Sheet (3) — Page 7: Questions 25 to 27 (2nd-Order Laplace & Q25 Erratum)",
      tag: "Questions 25–27",
      sheetRef: { unitId: "sec6", page: 9, label: "Open Q25 & Q27 in Sec 6" },
      summary:
        "Final page of Sheet 3: **Q25 (a–c)** ($R=1.923, 5, 6.25\\,\\Omega$ parallel RLC solved in Sec 6 p.9–12, with CRITICAL erratum on Case a!), Q26 (extra RLC drill), and **Q27** (two-loop RLC complete response solved in Sec 6 p.4–6).",
      givens: "Q25 and Q27 are solved completely in Sec 6 p.4–6 and p.9–12 (auto-syncs Sheet 3 p.7).",
      formulas: [
        { label: "Q25 Verified Case (a, b, c) Solutions", latex: "\\begin{aligned} (a)\\;& (-0.2083e^{-2t}+5.2083e^{-50t})u(t)\\text{ V}\\\\ (b)\\;& (5 - 50t)e^{-10t}u(t)\\text{ V}\\\\ (c)\\;& e^{-8t}(5\\cos 6t - 6.67\\sin 6t)u(t)\\text{ V} \\end{aligned}" },
        { label: "Q27 Solutions", latex: "i(t) = (2 - 6e^{-2t} + 4e^{-3t})u(t)\\text{ A}, \\qquad v(t) = (4 + 12e^{-2t} - 4e^{-3t})u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "Question 25 (a, b, c) — Parallel RLC ($v(0)=5\\text{ V}, i(0)=0, L=1\\text{ H}, C=10\\text{ mF}$)",
          body: "Derives $V(s) = \\frac{5s}{s^2 + (100/R)s + 100}$ and solves Overdamped ($1.923\\,\\Omega$), Critically Damped ($5\\,\\Omega$), and Underdamped ($6.25\\,\\Omega$). **Note:** Sec 6 p.10 has an upside-down division error (`-4.8` vs true `-0.2083`) — use the verified answer above!",
          linkUnit: { unitId: "sec6", page: 9, label: "Go to Sec 6 Page 9–12 (Q25)" }
        },
        {
          heading: "Question 26 — Figure 17 (Extra Drill)",
          body: "Practice solving Figure 17 via $s$-domain nodal/mesh analysis with initial conditions $v_C(0), i_L(0)$."
        },
        {
          heading: "Question 27 — Complete Response $v(t)$ and $i(t)$ (Figure 18 — Solved in Sec 6 p.4–6)",
          body: "Solves the two-loop RLC step circuit in the $s$-domain, proving how $\\pm\\frac{12}{s+1}$ cancels cleanly in $V(s)$.",
          linkUnit: { unitId: "sec6", page: 4, label: "Go to Sec 6 Page 4–6 (Q27)" }
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Q25 is directly mirrored by **Final — CCSE 2025 Q2.1** ($R=400, 500, 625\\,\\Omega$ stepping current into $25\\text{ nF} \\parallel 25\\text{ mH}$ — identical three damping regimes with scaled frequency $\\omega_0 = 40{,}000$ instead of $10$!)."
      ],
      selfCheck: {
        question: "Compare Q25's resistance ratios $(1.923, 5, 6.25)$ with Final 2025 Q2.1's $(400, 500, 625)$!",
        answer: "Notice $5 / 6.25 = 0.8$ and $500 / 625 = 0.8$ (so both give $\\alpha/\\omega_0 = 0.8$ and the exact same $3\\text{–}4\\text{–}5$ triangle $\\omega_d = 0.6\\omega_0$!), while $400/500 = 0.8$ gives roots $-0.5\\omega_0, -2\\omega_0$."
      }
    }
  ]
};
