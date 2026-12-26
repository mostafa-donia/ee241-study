window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sheet-opamp"] = {
  id: "sheet-opamp",
  title: "Sheet — Op-Amp & Active Filters",
  totalPages: 14,
  imagePrefix: "assets/pages/sheet-opamp/",
  questionIndex: [
    { label: "Q1–Q3 (p.1): Buffered BPF (Q1 → Sec Op-Amp p.1–2), Cascade Q2, Comparator Q3 (→ p.3)", pages: [1], sheetRef: "Q1, Q3 → Sec Op-Amp p.1–3" },
    { label: "Q4–Q6 (p.2): Follower Q4 (→ p.4), Saturating LPF Q5 (→ p.5–14), Sinusoidal Q6", pages: [2, 3], sheetRef: "Q4–Q5 → Sec Op-Amp p.4–14" },
    { label: "Q7–Q10 (p.3–5): Sinusoidal Op-Amp, LPF Pole Design & Coupled RC Loading", pages: [3, 4, 5], sheetRef: "Practice Drills (Lec Op1)" },
    { label: "Q11–Q14 (p.5–6): Node Analysis, Audio BPF (80 Hz–25 kHz) & Driving-Point Z", pages: [5, 6], sheetRef: "Practice Drills (Lec Op2)" },
    { label: "Q15–Q19 (p.7–8): Active Filter H(s), Pole Design & Equivalent Realizations", pages: [7, 8], sheetRef: "Compare Sec Filters p.9–11" },
    { label: "Q20–Q23 (p.9–10): Competing ±1000s Realizations & 3-Module Interconnections", pages: [9, 10], sheetRef: "Practice Drills (Lec Op2)" },
    { label: "Q24–Q30 (p.11–14): Bode Gain/Cutoff Classification, Active BPF & Bandstop Designs", pages: [11, 12, 13, 14], sheetRef: "Compare Lec Op-Amp (1) & (2)" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sheet-opamp/page-01.jpg",
      title: "Sheet (Op-Amp) — Page 1: Questions 1 to 3",
      tag: "Questions 1–3",
      sheetRef: { unitId: "sec-opamp", page: 1, label: "Open Q1 & Q3 Solutions in Sec Op-Amp" },
      summary:
        "Presents Q1 (buffered 2-stage BPF — **solved in Sec Op-Amp p.1–2**), Q2 (unbuffered vs. buffered cascade), and Q3 (single-sided comparator trip time — **solved in Sec Op-Amp p.3**).",
      givens: "Auto-syncs complete when Sec Op-Amp p.1–3 are marked done.",
      formulas: [
        { label: "Q1 & Q3 Worked Results", latex: "v_{2,\\text{Q1}}(t) = 4000t\\,e^{-666.67t}u(t)\\text{ V}, \\qquad t_{\\text{trip, Q3}} = 69.3\\text{ ms}" }
      ],
      steps: [
        {
          heading: "Q1 — Buffered LPF–HPF Band-Pass Filter (Solved in Sec Op-Amp p.1–2)",
          body: "Find $H(s) = \\frac{sCR}{(1+sCR)^2}$ and zero-state $v_2(t)$ for $R=15\\text{ k}\\Omega, C=0.1\\,\\mu\\text{F}, v_s=6u(t)$.",
          linkUnit: { unitId: "sec-opamp", page: 1, label: "Go to Sec Op-Amp p.1–2 (Q1)" }
        },
        {
          heading: "Q2 — Two-Stage Cascade Drill",
          body: "Compare natural response when an inverting/non-inverting cascade isolates identical RC time constants."
        },
        {
          heading: "Q3 — Single-Sided Comparator Trip Time (Solved in Sec Op-Amp p.3)",
          body: "$10u(t)\\text{ V}$ charges $0.5\\,\\mu\\text{F}$ via $200\\text{ k}\\Omega$ until hitting $V^- = 5\\text{ V}$ at $t = 69.3\\text{ ms}$.",
          linkUnit: { unitId: "sec-opamp", page: 3, label: "Go to Sec Op-Amp p.3 (Q3)" }
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Why does Q1 produce a $t e^{-\\alpha t}$ response for a unit step?",
        answer: "Because the HPF's numerator zero $s$ cancels the step input's $1/s$ pole, leaving a double pole $1/(s+\\alpha)^2$."
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sheet-opamp/page-02.jpg",
      title: "Sheet (Op-Amp) — Page 2: Questions 4 to 6",
      tag: "Questions 4–6",
      sheetRef: { unitId: "sec-opamp", page: 4, label: "Open Q4 & Q5 Solutions in Sec Op-Amp" },
      summary:
        "Contains Q4 (follower feeding RC — **Q4a solved in Sec Op-Amp p.4**), Q5 (saturating inverting LPF — **Q5a–c solved + Simscape lab in Sec Op-Amp p.5–14**), and Q6 (competing sinusoidal op-amp circuits).",
      givens: "Auto-syncs complete when Sec Op-Amp p.4–7 are marked done.",
      formulas: [
        { label: "Q4(a) & Q5 Results", latex: "v_{2,\\text{Q4a}}(t) = 2(1 - e^{-5000t})u(t)\\text{ V}, \\qquad v_{2,\\text{Q5}}(t) = (28e^{-500t}-20)u(t)\\text{ V}\\;(\\text{clamps at }-15\\text{ V}@3.45\\text{ ms})" }
      ],
      steps: [
        {
          heading: "Q4 — Follower Circuit ($v_s = 2u(t)$ Solved in Sec Op-Amp p.4)",
          body: "Part (a) gives $2(1-e^{-5000t})u(t)\\text{ V}$; for extra drill Part (b) $v_s=2e^{-5000t}u(t)$ gives $10000t e^{-5000t}u(t)\\text{ V}$.",
          linkUnit: { unitId: "sec-opamp", page: 4, label: "Go to Sec Op-Amp p.4 (Q4a)" }
        },
        {
          heading: "Q5 — Saturating Inverting LPF & Simscape Lab (Sec Op-Amp p.5–14)",
          body: "Complete analytical solution + 7-page Simscape Finite-Gain Op-Amp rail simulation.",
          linkUnit: { unitId: "sec-opamp", page: 5, label: "Go to Sec Op-Amp p.5–14 (Q5)" }
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "What causes saturation in Q5?",
        answer: "Linear steady-state target $-\\frac{R_2}{R_1}V_s = -20\\text{ V}$ exceeds the $-15\\text{ V}$ negative supply rail."
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sheet-opamp/page-03.jpg",
      title: "Sheet (Op-Amp) — Page 3: Question 6(b–c) & Question 7",
      tag: "Questions 6–7",
      sheetRef: { unitId: "sec-filters", page: 8, label: "Compare $-Z_2/Z_1$ in Sec Filters p.8" },
      summary:
        "Continues Q6 (comparing two competing op-amp filter transfer curves) and presents Q7 (sinusoidal steady-state active op-amp transfer function $T_v(j\\omega)$).",
      givens: "Steady-state sinusoidal $s = j\\omega$ active op-amp circuits.",
      formulas: [
        { label: "Sinusoidal Op-Amp Ratio", latex: "T_v(j\\omega) = \\frac{\\mathbf{V}_2(j\\omega)}{\\mathbf{V}_1(j\\omega)} = -\\frac{Z_2(j\\omega)}{Z_1(j\\omega)}" }
      ],
      steps: [
        {
          heading: "1. Use $Z_2(j\\omega)/Z_1(j\\omega)$ in Steady State",
          body: "Check DC ($\\omega=0$) vs. high-frequency ($\\omega\\to\\infty$) magnitude limits to classify each circuit (LPF, HPF, BPF) and compare practical component costs/loading.",
          math: "|T_v(j\\omega)|_{\\text{dB}} = 20\\log_{10}|T_v(j\\omega)|"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "In Q6(c), what makes one filter realization preferable over an identical-transfer-function competitor?",
        answer: "Fewer op-amps/capacitors, higher input impedance (no loading), lower output impedance, or no inductors!"
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sheet-opamp/page-04.jpg",
      title: "Sheet (Op-Amp) — Page 4: Questions 8 to 10 (Sinusoidal, LPF & Cascade)",
      tag: "Questions 8–10",
      sheetRef: { unitId: "sec-opamp", page: 1, label: "Compare Buffering in Sec Op-Amp p.1" },
      summary:
        "Covers Q8 (sinusoidal output at $\\omega = 2128\\text{ rad/s}$ & half-gain frequency), Q9 (checking a purported active LPF), and Q10 (zero-state cascade with/without op-amp buffer).",
      givens: "Figures 8–10.",
      formulas: [
        { label: "Unbuffered vs. Buffered Real Pole Comparison", latex: "H_{\\text{buffered}}(s) = \\frac{1}{(R_1C_1s + 1)(R_2C_2s + 1)}" }
      ],
      steps: [
        {
          heading: "1. Approach for Q8–Q10",
          body: "In Q8, find $H(j\\omega)$, plug $\\omega = 2128\\text{ rad/s}$ to scale amplitude & shift phase, and solve $|H(j\\omega)| = 0.5|H|_{\\max}$. In Q10, contrast buffered real-pole placement ($-10\\text{k}, -100\\text{k}$) vs. unbuffered loaded RC stages.",
          math: "\\omega = 2128\\text{ rad/s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "In Q8(b), why is the $0.5$ amplitude point NOT equal to the $-3\\text{ dB}$ corner frequency?",
        answer: "$-3\\text{ dB}$ corresponds to $1/\\sqrt{2} \\approx 0.707$ amplitude (half power), whereas $0.5$ amplitude corresponds to $-6\\text{ dB}$!"
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sheet-opamp/page-05.jpg",
      title: "Sheet (Op-Amp) — Page 5: Questions 10(d), 11 & 12",
      tag: "Questions 11–12",
      sheetRef: { unitId: "sec-filters", page: 9, label: "Compare Node KCL in Sec Filters p.9" },
      summary:
        "Finishes Q10(d) pole placement ($-10\\text{ krad/s}, -100\\text{ krad/s}$), then presents Q11 & Q12 (zero-state op-amp node-voltage $s$-domain derivations).",
      givens: "Figures 10, 11, 12.",
      formulas: [
        { label: "Node-Voltage Ideal Constraints", latex: "V_P(s) = V_N(s), \\qquad I_P(s) = I_N(s) = 0" }
      ],
      steps: [
        {
          heading: "1. Formulate Node Equations at Non-Output Nodes Only",
          body: "Write KCL at passive nodes and at $V^-$ (using $V^- = V^+$), then solve for $V_{\\text{out}}(s)/V_{\\text{in}}(s)$.",
          math: "T_V(s) = \\frac{V_2(s)}{V_1(s)}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Why write node KCL at $V^-$ instead of at the op-amp output pin?",
        answer: "Because an ideal op-amp output acts like a dependent voltage source whose branch current $I_{\\text{out}}$ is unknown."
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sheet-opamp/page-06.jpg",
      title: "Sheet (Op-Amp) — Page 6: Questions 13 & 14 (Audio BPF & Driving-Point $Z$)",
      tag: "Questions 13–14",
      sheetRef: { unitId: "lec-opamp2", page: 22, label: "Compare Audio BPF in Lec Op-Amp (2) p.22" },
      summary:
        "Contains Q13 (audio band-pass filter-amplifier design: $f_1=80\\text{ Hz}, f_2=25{,}000\\text{ Hz}$, combined gain $= 100$) and Q14 (driving-point impedance & $H_V(s)$ — compare Thomas & Rosa Fig. 11–11!).",
      givens: "Fig. 13 Audio BPF ($80\\text{ Hz–}25\\text{ kHz}$, $K=100$); Fig. 14 Op-Amp network.",
      formulas: [
        { label: "Buffered Audio BPF Pole Formulas", latex: "\\omega_1 = 2\\pi(80), \\qquad \\omega_2 = 2\\pi(25{,}000), \\qquad H_{\\text{midband}} = K = 100" }
      ],
      steps: [
        {
          heading: "1. Design Q13 via Buffered HPF + LPF + Gain",
          body: "Set $\\frac{1}{R_1 C_1} = 2\\pi(80)\\text{ rad/s}$ for the high-pass cutoff, $\\frac{1}{R_2 C_2} = 2\\pi(25{,}000)\\text{ rad/s}$ for the low-pass cutoff, and set the product of op-amp gains equal to $100$. Compare directly with Lec `Op-Amp (2)` Slides 17–24!",
          math: "f_1 = 80\\text{ Hz}, \\quad f_2 = 25\\text{ kHz}, \\quad K = 100"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Why must the product of op-amp stage gains stay slightly above nominal passband gain when $\\omega_1$ and $\\omega_2$ are close?",
        answer: "Recall Lec `Op-Amp (2)` p.19: midband gain drops by $\\frac{\\omega_2}{\\omega_1 + \\omega_2}$, though for wide audio bands ($25\\text{ kHz} \\gg 80\\text{ Hz}$) $\\frac{\\omega_1+\\omega_2}{\\omega_2} \\approx 1.003 \\approx 1$!"
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sheet-opamp/page-07.jpg",
      title: "Sheet (Op-Amp) — Page 7: Questions 15 to 17 ($Z_{\\text{DP}}$, $H_V(s)$, Poles)",
      tag: "Questions 15–17",
      sheetRef: { unitId: "sec-filters", page: 11, label: "Compare Fig. 11–11 in Sec Filters p.11" },
      summary:
        "Covers Q15 (driving-point impedance & $H_V(s)$ with pole $-10{,}000\\text{ rad/s}$ — direct sibling of Fig. 11–11 in Sec Filters p.11!), Q16 ($H_V(s)$ derivation), and Q17 ($H(s)$ in terms of $R_F$).",
      givens: "Figures 15, 16, 17.",
      formulas: [
        { label: "Inverting Driving-Point Impedance", latex: "Z_{\\text{DP}}(s) = \\frac{V_1(s)}{I_1(s)} = Z_1(s) \\quad (\\text{since } V^- = 0)" }
      ],
      steps: [
        {
          heading: "1. Find $Z_{\\text{DP}}(s)$ & $H_V(s)$",
          body: "Remember that whenever the inverting input sits at virtual ground ($V^- = 0$), the input impedance seen by $V_1$ is simply the series input branch $Z_1(s)$, and $H_V(s) = -Z_2(s)/Z_1(s)$!",
          math: "Z_{\\text{DP}}(s) = Z_1(s), \\qquad H_V(s) = -\\frac{Z_2(s)}{Z_1(s)}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Does changing the feedback resistor $R_F$ affect $Z_{\\text{DP}}(s)$ of an ideal inverting op-amp stage?",
        answer: "No! Because $V^- = 0$ (virtual ground), feedback components behind $V^-$ do not change the current drawn from $V_1$."
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sheet-opamp/page-08.jpg",
      title: "Sheet (Op-Amp) — Page 8: Questions 18 & 19 (Step Check & Dual Realizations)",
      tag: "Questions 18–19",
      sheetRef: { unitId: "sec-filters", page: 9, label: "Compare Step Check in Sec Filters p.9–10" },
      summary:
        "Contains Q18 (verifying whether Figure 18 matches $v_2(t) = (1 - e^{-t/RC})u(t)$) and Q19 (verifying two competing circuits realize the same $H_V(s)$).",
      givens: "Figures 18 & 19.",
      formulas: [
        { label: "Target Step Transform", latex: "v_2(t) = (1 - e^{-t/RC})u(t) \\iff V_2(s) = \\frac{1/RC}{s(s + 1/RC)} \\implies H_V(s) = \\frac{1/(RC)}{s + 1/(RC)}" }
      ],
      steps: [
        {
          heading: "1. Sign & Gain Verification for Q18 & Q19",
          body: "In Q18, compute $H_V(s)$ of Fig. 18 (watch out for any minus sign from an inverting stage!) and check $V_2(s) = \\frac{1}{s}H_V(s)$. In Q19, compute $-Z_2/Z_1$ or nodal $V_2/V_1$ for both circuits.",
          math: "H_V(s) = \\frac{1}{RCs + 1}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "If Fig. 18 is an *inverting* LPF with DC gain $-1$ and receives a $+u(t)$ step, can it produce $+(1 - e^{-t/RC})u(t)$?",
        answer: "No — an inverting stage reverses polarity to $-(1 - e^{-t/RC})u(t)$, so check the sign carefully!"
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/sheet-opamp/page-09.jpg",
      title: "Sheet (Op-Amp) — Page 9: Questions 20 & 21 ($\\frac{\\pm 1000s}{(s+1000)(s+4000)}$)",
      tag: "Questions 20–21",
      sheetRef: { unitId: "lec-opamp2", page: 37, label: "View Lec Op-Amp (2) Slides 37–43" },
      summary:
        "Contains Q20 (two circuits realizing $H_V(s) = \\frac{\\pm 1000s}{(s+1000)(s+4000)}$ & $1\\text{ k}\\Omega$ load selection) and Q21 (interconnection of three basic op-amp modules).",
      givens: "Figures 20 & 21; matches Lec `Op-Amp (2)` Slides 37–44 (`3000s/[(s+1000)(s+4000)]`)!",
      formulas: [
        { label: "Target Bandpass Realization", latex: "H_V(s) = \\frac{\\pm 1000s}{(s + 1000)(s + 4000)}" }
      ],
      steps: [
        {
          heading: "1. Load-Driving Selection (Part 20b)",
          body: "When an output must drive a low-resistance load ($1\\text{ k}\\Omega$), choose the circuit whose final stage is an **op-amp output** ($Z_{\\text{out}} \\approx 0$), NOT an unbuffered passive RC divider!",
          math: "Z_{\\text{out, op-amp}} \\approx 0 \\;\\ll\\; R_L = 1\\text{ k}\\Omega"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Why does connecting a $1\\text{ k}\\Omega$ load directly onto a passive RC output ruin its poles?",
        answer: "Without an op-amp output buffer, $R_L = 1\\text{ k}\\Omega$ shunts the final stage's impedance, shifting both gain and pole frequency!"
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/sheet-opamp/page-10.jpg",
      title: "Sheet (Op-Amp) — Page 10: Questions 22 & 23 (3-Module Interconnection)",
      tag: "Questions 22–23",
      sheetRef: { unitId: "lec-opamp2", page: 11, label: "View Loading vs. No-Load (Op2 p.11)" },
      summary:
        "Continues Fig. 21, then covers Q22 (loading test, overall $H(s)$, poles/zeros & LHP stability of 3 interconnected modules) and Q23 ($H_V(s)$ derivation).",
      givens: "Figures 21, 22, 23.",
      formulas: [
        { label: "Stability Check", latex: "\\text{All poles } p_i \\text{ in LHP } (\\operatorname{Re}(p_i) < 0) \\implies \\text{Stable}" }
      ],
      steps: [
        {
          heading: "1. Check Op-Amp Isolation Before Multiplying Blocks",
          body: "In Q22, inspect whether each module's output pin is driven by an op-amp (zero loading $\\implies H = H_1 H_2 H_3$) or by a passive RC node (loading exists).",
          math: "H_{\\text{total}}(s) = \\prod_i H_i(s) \\quad (\\text{if buffered})"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Can a cascade of two passive RC stages (no op-amps) ever have an unstable RHP pole?",
        answer: "Never — passive RC circuits only have real negative poles on the LHP axis!"
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/sheet-opamp/page-11.jpg",
      title: "Sheet (Op-Amp) — Page 11: Questions 24 & 25 (Bode Gain & Filter Type)",
      tag: "Questions 24–25",
      sheetRef: { unitId: "sec-filters", page: 12, label: "Compare LPF Bode in Sec Filters p.12" },
      summary:
        "Covers Q24 & Q25: derive $H_V(s)$, extract DC gain $H_V(0)$, infinite-frequency gain $H_V(\\infty)$, cutoff frequency $\\omega_c$, identify response type, and sketch Bode magnitude plot.",
      givens: "Figures 24 & 25.",
      formulas: [
        { label: "Bode Identification Checklist", latex: "K_{\\text{DC}} = |H_V(0)|, \\qquad K_{\\infty} = |H_V(\\infty)|, \\qquad \\omega_c = \\text{pole (or }-3\\text{ dB point)}" }
      ],
      steps: [
        {
          heading: "1. Classify from $H_V(0)$ vs. $H_V(\\infty)$",
          body: "Compare DC gain vs. HF gain: if $K_{\\text{DC}} > K_{\\infty}$ it behaves as a low-pass / lag shelving filter; if $K_{\\infty} > K_{\\text{DC}}$ it is high-pass / lead.",
          math: "|H|_{\\text{dB}} = 20\\log_{10}|H_V(j\\omega)|"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "What is the high-frequency asymptote of a filter whose $H_V(s) = -\\frac{R_2 C s + 1}{R_1 C s + 1}$?",
        answer: "A **shelving filter**: DC gain is $-1$ ($0\\text{ dB}$) and HF gain settles at $-R_2/R_1$ instead of rolling off to $0$!"
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/sheet-opamp/page-12.jpg",
      title: "Sheet (Op-Amp) — Page 12: Questions 26, 27 & 28 (LPF & Active BPF)",
      tag: "Questions 26–28",
      sheetRef: { unitId: "lec-opamp2", page: 15, label: "View Active BPF in Lec Op-Amp (2) p.15" },
      summary:
        "Contains Q26 (DC gain, HF gain, cutoff & Bode plot) and Q27–Q28 (active op-amp band-pass filter analysis & element selection).",
      givens: "Figures 26, 27, 28.",
      formulas: [
        { label: "Active 2nd-Order BPF Form", latex: "H_V(s) = \\frac{\\pm K_0 (\\omega_0/Q) s}{s^2 + (\\omega_0/Q)s + \\omega_0^2} \\quad\\text{or}\\quad \\frac{\\pm K s}{(s+\\omega_1)(s+\\omega_2)}" }
      ],
      steps: [
        {
          heading: "1. Factor or Match Standard 2nd-Order BPF Parameters",
          body: "Identify center frequency $\\omega_0$, bandwidth $BW = \\omega_2 - \\omega_1$, or real poles $-1/(R_1C_1), -1/(R_2C_2)$ depending on topology.",
          math: "BW = \\omega_2 - \\omega_1, \\qquad \\omega_0 = \\sqrt{\\omega_1 \\omega_2}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Why can an op-amp RC BPF only produce real negative poles unless positive/Sallen-Key feedback loops around multiple capacitors are used?",
        answer: "Isolated 1st-order inverting RC stages each contribute one real pole $-1/(RC)$."
      }
    },
    {
      pageNumber: 13,
      image: "assets/pages/sheet-opamp/page-13.jpg",
      title: "Sheet (Op-Amp) — Page 13: Questions 29 & 30 (Active Bandstop / Notch)",
      tag: "Questions 29–30",
      sheetRef: { unitId: "lec-opamp2", page: 30, label: "View Active Notch in Lec Op-Amp (2) p.30" },
      summary:
        "Presents Q29 (active band-stop / notch filter transfer function & cutoff selection — direct twin of Lec `Op-Amp (2)` Slides 30–36!) and Q30 (overall $H_V(s)$ & sinusoidal response).",
      givens: "Figures 29 & 30 (continued on Page 14).",
      formulas: [
        { label: "Active Band-Stop via Parallel HPF + LPF", latex: "H_{\\text{BSF}}(s) = -\\left(\\frac{s}{s + \\omega_1} + \\frac{\\omega_2}{s + \\omega_2}\\right)\\;\\text{or weighted sum}" }
      ],
      steps: [
        {
          heading: "1. Identify Parallel HPF ($\\omega_1$) & LPF ($\\omega_2$) Elements",
          body: "Choose $\\omega_1 > \\omega_2$ so the summing op-amp passes DC ($\\omega < \\omega_2$) and HF ($\\omega > \\omega_1$) while attenuating the stopband $[\\omega_2, \\omega_1]$.",
          math: "\\omega_{\\text{stopband}} \\in [\\omega_2,\\; \\omega_1]"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "In the parallel LPF + HPF summer band-stop topology, why must the HPF corner $\\omega_1$ be HIGHER than the LPF corner $\\omega_2$?",
        answer: "If $\\omega_1 < \\omega_2$, their passbands overlap and you get an all-pass instead of a stopband gap!"
      }
    },
    {
      pageNumber: 14,
      image: "assets/pages/sheet-opamp/page-14.jpg",
      title: "Sheet (Op-Amp) — Page 14: Question 30(b) (Figure 30 Continuation)",
      tag: "Question 30(b)",
      sheetRef: { unitId: "sec-opamp", page: 1, label: "Back to Sec Op-Amp Solutions" },
      summary:
        "Final page of Sheet Op-Amp showing Figure 30 and Part 30(b): compute exact sinusoidal steady-state output amplitude and phase for three test input frequencies and compare against asymptotic Bode estimates.",
      givens: "Figure 30 active filter circuit driven by three sinusoidal test frequencies.",
      formulas: [
        { label: "Sinusoidal Output from $H_V(j\\omega)$", latex: "v_{\\text{out}}(t) = |H_V(j\\omega_k)|\\,V_{\\text{in}}\\cos\\big(\\omega_k t + \\angle H_V(j\\omega_k)\\big)" }
      ],
      steps: [
        {
          heading: "1. Compare Asymptotic Bode Estimate vs. Exact Phasor Value",
          body: "Evaluate $|H_V(j\\omega)|$ in dB ($10^{\\text{dB}/20}$) vs. exact complex division at low, corner ($-3\\text{ dB}$ error max on straight-line Bode!), and high frequencies.",
          math: "\\text{Corner error} = -3.01\\text{ dB}\\;(0.707\\times)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Reminder:** Among the 30 questions in `Sheet- OP-AMP.pdf`, Questions **1, 3, 4(a), and 5(a–c)** are solved in `sec-opamp`, while Questions **6–30** are directly mirrored by worked examples in `sec-filters` and `lec-opamp1` / `lec-opamp2`!"
      ],
      selfCheck: {
        question: "At a single 1st-order real corner frequency $\\omega = \\omega_c$, how many dB does the straight-line Bode asymptote differ from the exact magnitude curve?",
        answer: "By $3.01\\text{ dB}$ ($20\\log_{10}(1/\\sqrt{2})$ for LPF/HPF)!"
      }
    }
  ]
};
