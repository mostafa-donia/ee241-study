window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sec-opamp"] = {
  id: "sec-opamp",
  title: "Section — Op-Amp Sheet Solutions & Simscape Lab",
  totalPages: 14,
  imagePrefix: "assets/pages/sec-opamp/",
  pairedLectureSummary: {
    unitId: "lec-opamp2",
    unitTitle: "Active Circuits — Op-Amp (2)",
    totalLecturePages: 49,
    coveredPages: [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
      21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38,
      39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49
    ],
    introLabel: "Op-Amp (2) Foundations & Closing (p.1–10, 49)",
    introSlides: [
      { page: 1, title: "Title — EE 241 Electric Circuits (2)", image: "assets/pages/lec-opamp2/page-01.jpg" },
      { page: 2, title: "Chapter (4) — Active Circuits (Part 2)", image: "assets/pages/lec-opamp2/page-02.jpg" },
      { page: 6, title: "Active Filters Advantages Over RLC", image: "assets/pages/lec-opamp2/page-06.jpg" },
      { page: 7, title: "Recap: Active Inverting LPF (-Z₂/Z₁)", image: "assets/pages/lec-opamp2/page-07.jpg" },
      { page: 9, title: "Recap: Active Inverting HPF (-R₂C₁s / (1+R₁C₁s))", image: "assets/pages/lec-opamp2/page-09.jpg" },
      { page: 49, title: "Closing Slide — Any Questions?", image: "assets/pages/lec-opamp2/page-49.jpg" }
    ],
    nextSectionNote:
      "All 49/49 slides of Op-Amp (2) — Loading/Buffering, Audio BPF, Active Notch Filter & Transfer Function Realization — are paired with this section!"
  },
  groupSyncs: [
    { targetUnitId: "sheet-opamp", targetPage: 1, requiredPages: [1, 2, 3], label: "Sheet Op-Amp p.1 (Q1 & Q3)" },
    { targetUnitId: "sheet-opamp", targetPage: 2, requiredPages: [4, 5, 6, 7], label: "Sheet Op-Amp p.2 (Q4a & Q5a–c)" }
  ],
  questionIndex: [
    { label: "Sheet Op-Amp Q1: 3-Stage Buffered LPF+HPF → 2nd-Order BPF", pages: [1, 2], sheetRef: "Sheet Op-Amp p.1 (Q1)" },
    { label: "Sheet Op-Amp Q3: Single-Sided Comparator Trip Time (69.3 ms)", pages: [3], sheetRef: "Sheet Op-Amp p.1 (Q3)" },
    { label: "Sheet Op-Amp Q4(a): Zero-State Voltage Follower RC Step Response", pages: [4], sheetRef: "Sheet Op-Amp p.2 (Q4a)" },
    { label: "Sheet Op-Amp Q5(a–c): Inverting LPF with Initial Cap Voltage & Saturation", pages: [5, 6, 7], sheetRef: "Sheet Op-Amp p.2 (Q5)" },
    { label: "MATLAB / Simscape Lab: Finite-Gain Op-Amp Saturation Simulation for Q5", pages: [8, 9, 10, 11, 12, 13, 14], sheetRef: "Simscape Lab (Q5)" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sec-opamp/page-01.jpg",
      title: "Sheet 4 Q1 (1/2) — Buffered LPF + HPF Cascade & Proof of Band-Pass Filter",
      tag: "Sheet Op-Amp Q1",
      sheetRef: { unitId: "sheet-opamp", page: 1, label: "Open Sheet Op-Amp p.1 (Q1)" },
      summary:
        "Draws the 3-stage circuit from Sheet 4 Q1 (RC low-pass filter, unity-gain buffer labeled `للعزل`, CR high-pass filter), derives $H_1(s)$ and $H_2(s)$ separately, multiplies them into $H(s) = \\frac{sCR}{(1+sCR)^2}$, and proves it is a Band-Pass Filter by checking $H(0)$ and $H(\\infty)$ with L'Hôpital's rule.",
      givens: "Header: `Sheet 4`, `[1]` — Find $v_2(t)$ for $v_s(t) = 6u(t)\\text{ V}$, $R = 15\\text{ k}\\Omega$, $C = 0.1\\,\\mu\\text{F}$.",
      formulas: [
        { label: "Stage 1 (LPF) & Stage 2 (HPF)", latex: "H_1(s) = \\frac{V_1(s)}{V_s(s)} = \\frac{1}{RsC + 1}, \\qquad H_2(s) = \\frac{V_2(s)}{V_1(s)} = \\frac{sCR}{sCR + 1}" },
        { label: "Overall Cascaded Transfer Function", latex: "H(s) = H_1(s)\\cdot H_2(s) = \\frac{sCR}{(1 + sCR)^2}" },
        { label: "DC & High-Frequency Limits (L'Hôpital)", latex: "H(0) = 0, \\qquad \\lim_{s\\to\\infty} H(s) = \\lim_{s\\to\\infty} \\frac{CR}{2sC^2R^2 + 2CR} = 0" }
      ],
      steps: [
        {
          heading: "1. Read the 3 Red-Circled Stages on the Schematic",
          body: "The photo splits the circuit into three red loops from left to right: (1) `low pass filter` — series $R$ then shunt $C$ to ground with node $v_1$ across $C$; (2) `buffer` (`volt gain = 1`, `للعزل` = for isolation) — an op-amp whose output wires straight back to its inverting (`−`) pin; and (3) `High pass filter` — series $C$ then shunt $R$ to ground with output $v_2(t)$ across $R$. **Why put the buffer in the middle?** Because an ideal op-amp has $I^+ = 0$ (infinite input impedance) and $Z_{\\text{out}} = 0$, so Stage 2 cannot draw current from Stage 1's capacitor node — zero loading occurs!",
          math: "V^+ = V^- = V_1, \\qquad I^+ = 0 \\implies \\text{No interstage loading}"
        },
        {
          heading: "2. Line `H_1(s)` — Voltage Divider for the Left RC Low-Pass Filter",
          body: "Because $I^+ = 0$, all current through series $R$ flows down through shunt $C$ to ground, so $R$ and $\\frac{1}{sC}$ form a clean voltage divider. **Why is $\\frac{1}{sC}$ on top?** Because output $V_1$ is measured across the capacitor $C$, not the resistor $R$. Multiply numerator and denominator by $sC$ to clear the fraction.",
          math: "H_1(s) = \\frac{V_1(s)}{V_s(s)} = \\frac{\\frac{1}{sC}}{R + \\frac{1}{sC}} = \\frac{1}{RsC + 1}"
        },
        {
          heading: "3. Line `H_2(s)` — Voltage Divider for the Right CR High-Pass Filter",
          body: "The buffer output reproduces $V_1(s)$ with zero output impedance, feeding series $C$ and shunt $R$. **Why is $R$ on top here?** Because output $V_2(s)$ is measured across the resistor $R$! Multiplying top and bottom by $sC$ clears $\\frac{1}{sC}$ and puts $sCR$ in the numerator.",
          math: "H_2(s) = \\frac{V_2(s)}{V_1(s)} = \\frac{R}{R + \\frac{1}{sC}} = \\frac{sCR}{sCR + 1}"
        },
        {
          heading: "4. Lines `H(s) = H_1(s) · H_2(s)` — Multiply the Isolated Stages",
          body: "Remember **you are ONLY allowed to multiply $H_1(s)\\cdot H_2(s)$ because of the buffer!** Without it, Stage 2's $C$ and $R$ would appear in parallel with Stage 1's $C$ and alter the voltage divider. Here, the denominators are identical $(1+sCR)$, so multiplying gives $(1+sCR)^2$.",
          math: "H(s) = H_1(s)\\cdot H_2(s) = \\frac{1}{1+sCR}\\cdot\\frac{sCR}{1+sCR} = \\frac{sCR}{(1+sCR)^2}"
        },
        {
          heading: "5. Bottom Check `H(0)` and `H(∞)` — Identify Filter Type",
          body: "Substitute $s = 0$ (DC): the numerator is $0$ and the denominator is $1$, so $H(0) = 0$ (blocks DC — makes sense since Stage 2's series $C$ is an open circuit at DC). Expand the denominator to $1 + s^2C^2R^2 + 2sCR$ and plug in $s = \\infty$: you get the indeterminate form $\\frac{\\infty}{1+\\infty}$, so the photo writes `لوبيتال` (L'Hôpital's rule) and differentiates numerator and denominator w.r.t. $s$. The $s$ in the denominator kills the limit to $0$ (Stage 1's shunt $C$ shorts high frequencies to ground). Blocking both $0$ and $\\infty$ while passing mid-frequencies proves this is a **Band-Pass Filter** (label partially clipped at the bottom left).",
          math: "H(0) = \\frac{0}{1+0} = 0, \\quad H(\\infty) = \\lim_{s\\to\\infty}\\frac{CR}{2sC^2R^2+2CR} = \\frac{CR}{\\infty} = 0"
        }
      ],
      arabicNotes: [
        { arabic: "للعزل", english: "For isolation (unity-gain buffer prevents Stage 2 from loading Stage 1)." },
        { arabic: "لوبيتال", english: "L'Hôpital's rule (used to evaluate the $\\infty/\\infty$ limit of $H(\\infty)$)." }
      ],
      watchOuts: [
        "The very bottom edge of the scan clips the words `Band Pass Filter` and the final `= 0` of L'Hôpital's rule — both are confirmed on Page 2 (`2nd order Band Pass filter`).",
        "Paired `lec-opamp2` Slides 11–18 explicitly contrast **loading** (when two RC stages connect directly without a buffer) vs. **no-load cascading**!"
      ],
      selfCheck: {
        question: "What happens if you remove the buffer op-amp and wire the RC LPF directly into the CR HPF?",
        answer: "The denominator changes from $(RCs+1)^2 = R^2C^2s^2 + 2RCs + 1$ to $R^2C^2s^2 + \\mathbf{3}RCs + 1$ (interstage loading increases damping and lowers the peak midband gain from $1/2$ to $1/3$)!"
      },
      pairedLecture: {
        unitId: "lec-opamp2",
        syncPages: [11, 12, 13, 14, 15, 16, 17, 18],
        refOnly: false,
        slides: [
          { page: 11, label: "Op2 p.11", title: "Loading Effect Between Cascaded Stages", image: "assets/pages/lec-opamp2/page-11.jpg" },
          { page: 13, label: "Op2 p.13", title: "No-Load Condition I_2(s) = 0 via Op-Amp Follower", image: "assets/pages/lec-opamp2/page-13.jpg" },
          { page: 15, label: "Op2 p.15", title: "Active BPF via Buffered HPF + LPF + Gain", image: "assets/pages/lec-opamp2/page-15.jpg" },
          { page: 18, label: "Op2 p.18", title: "Standard Passband Gain Formula K", image: "assets/pages/lec-opamp2/page-18.jpg" }
        ],
        lectureExtras: [
          "**Slides 11–18:** Explain exactly when $H(s) = H_1(s)H_2(s)$ is valid (interstage interface current $I_2(s) = 0$) and design a 3-stage active BPF ($-R_2/R_1$ gain + HPF + LPF)."
        ]
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sec-opamp/page-02.jpg",
      title: "Sheet 4 Q1 (2/2) — Numerical Step Response $v_2(t)$ + LHS Notation Typo",
      tag: "Sheet Op-Amp Q1",
      sheetRef: { unitId: "sheet-opamp", page: 1, label: "Open Sheet Op-Amp p.1 (Q1)" },
      summary:
        "Continues Q1 with the numbers $R = 15\\text{ k}\\Omega$, $C = 0.1\\,\\mu\\text{F}$, and step input $v_s(t) = 6u(t)\\text{ V}$: computes $\\alpha = 1/(RC) = 666.67$, rewrites $H(s)$ in monic pole form, cancels the step's $1/s$ pole against the numerator zero $s$, and takes the inverse Laplace transform to get $v_2(t) = 4000t\\,e^{-666.67t}u(t)\\text{ V}$.",
      givens: "$R = 15\\text{ k}\\Omega$, $C = 0.1\\,\\mu\\text{F}$, $v_s(t) = 6u(t)\\text{ V} \\implies V_s(s) = \\frac{6}{s}$ (zero initial state).",
      formulas: [
        { label: "Time Constant & Pole Frequency", latex: "RC = 1.5\\times 10^{-3}\\text{ s}, \\qquad \\alpha = \\frac{1}{RC} = 666.67\\text{ s}^{-1}" },
        { label: "Monic Form & Step Output", latex: "H(s) = \\frac{\\alpha s}{(s+\\alpha)^2}, \\qquad V_2(s) = \\frac{6}{s}\\cdot\\frac{\\alpha s}{(s+\\alpha)^2} = \\frac{4000}{(s + 666.67)^2}" },
        { label: "Inverse Laplace Transform", latex: "v_2(t) = 4000\\,t\\,e^{-666.67t}\\,u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Top Lines — Compute $RC$ and Pole Frequency $\\alpha$",
          body: "Multiply $R = 15\\times 10^3\\,\\Omega$ by $C = 0.1\\times 10^{-6}\\text{ F}$ to get $RC = 1.5\\times 10^{-3}\\text{ s}$ ($1.5\\text{ ms}$). **Why define $\\alpha = \\frac{1}{RC}$?** Because standard Laplace tables expect $(s + \\alpha)^2$ with a coefficient of **$1$** on $s$, not $(1 + sCR)^2$!",
          math: "RC = 1.5\\times 10^{-3}\\text{ s}, \\qquad \\alpha = \\frac{1}{RC} = \\frac{2000}{3} \\approx 666.67\\text{ rad/s}"
        },
        {
          heading: "2. Middle Line — Rewrite $H(s)$ in Monic Form",
          body: "Take $H(s) = \\frac{sCR}{(1+sCR)^2}$ from Page 1 and divide numerator and denominator by $(RC)^2$. On top, $\\frac{sCR}{(RC)^2} = \\frac{s}{RC} = \\alpha s$. On bottom, pulling $RC$ out of $(1+sCR)$ inside the square yields $(s + 1/RC)^2 = (s+\\alpha)^2$.",
          math: "H(s) = \\frac{\\alpha s}{(s + \\alpha)^2}"
        },
        {
          heading: "3. Lines `V_2(s) = V_s(s) · H(s)` — Cancel $s$ with $1/s$",
          body: "Because the step input is $v_s(t) = 6u(t)$, its Laplace transform is $V_s(s) = \\frac{6}{s}$. Notice the handwritten diagonal slash crossing out the $s$ in $\\frac{6}{s}$ and the $s$ in $\\alpha s$! **Why is that cancellation so helpful?** It removes the need for partial fractions completely, leaving a pure repeated pole $\\frac{6\\alpha}{(s+\\alpha)^2}$. Using the exact fraction $\\alpha = \\frac{2000}{3}$ gives $6\\alpha = 4000$ cleanly (no rounding error!).",
          math: "V_2(s) = \\frac{6}{\\cancel{s}}\\cdot\\frac{\\alpha\\cancel{s}}{(s+\\alpha)^2} = \\frac{6\\alpha}{(s+\\alpha)^2} = \\frac{4000}{(s + 666.67)^2}"
        },
        {
          heading: "4. Bottom Two Lines — Inverse Laplace & Filter Label",
          body: "Apply the standard Laplace pair $\\mathcal{L}^{-1}\\left\\{\\frac{1}{(s+\\alpha)^2}\\right\\} = t\\,e^{-\\alpha t}u(t)$. Physically, $v_2(t)$ starts at $0$, rises to a single pulse peak, and decays back to $0$ because the circuit blocks both sudden DC steps ($t\\to\\infty$) and instantaneous jumps ($t = 0^+$). The handwritten note at the bottom classifies this as a `2nd order Band Pass filter`.",
          math: "v_2(t) = 4000\\,t\\,e^{-666.67t}\\,u(t)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Handwritten Typo on Page 2:** The second-to-last line writes **`V_2(s)`** on the left-hand side (`V_2(s) = 4000 t e^{-666.67t} u(t)`). That is a notation slip — it MUST read **`v_2(t)`**! The math on the right-hand side is 100% correct.",
        "Note: the tiny folded corner at the top-right shows `[3]` and `مضخم عمليات (لا يوجد feedback)` peeking through from Page 3 underneath."
      ],
      selfCheck: {
        question: "At what time $t_{\\max}$ does $v_2(t) = 4000te^{-666.67t}$ reach its peak pulse voltage?",
        answer: "Set $\\frac{dv_2}{dt} = 4000(1 - 666.67t)e^{-666.67t} = 0 \\implies t_{\\max} = RC = 1.5\\text{ ms}$, where $v_2(1.5\\text{ ms}) = 6/e \\approx 2.21\\text{ V}$."
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sec-opamp/page-03.jpg",
      title: "Sheet Op-Amp Q3 — Open-Loop Comparator Rule & Trip Time ($69.3\\text{ ms}$)",
      tag: "Sheet Op-Amp Q3",
      sheetRef: { unitId: "sheet-opamp", page: 1, label: "Open Sheet Op-Amp p.1 (Q3)" },
      summary:
        "No schematic is redrawn on this page — it starts with an Arabic TA explanation of why Q3 is an open-loop **Comparator** (no feedback, so $V^+ \\ne V^-$), states the switching condition $V^+ = V^- = 5\\text{ V}$, and solves the RC charging equation to find the exact trip time $t = 0.0693\\text{ s}$ ($69.3\\text{ ms}$).",
      givens: "From Sheet Op-Amp p.1 Fig. 3 (referenced by `من الرسم`): single-sided comparator rails $+5\\text{ V}/0\\text{ V}$, $V^- = 5\\text{ V}$ reference, RC input charging toward $V_f = 10\\text{ V}$ with $R = 200\\text{ k}\\Omega$, $C = 0.5\\,\\mu\\text{F}$ ($v_c(0)=0$).",
      formulas: [
        { label: "Comparator Decision Rule", latex: "V^+ > V^- \\implies V_{\\text{out}} = \\text{High } (+V_{cc}), \\qquad V^+ < V^- \\implies V_{\\text{out}} = \\text{Low } (-V_{cc}\\text{ or }0\\text{ V})" },
        { label: "RC Charging & Trip Equation", latex: "\\tau = RC = 0.1\\text{ s}, \\qquad v_c(t) = 10\\left(1 - e^{-t/0.1}\\right) = 5 \\implies t = 0.1\\ln 2 = 0.0693\\text{ s}" }
      ],
      steps: [
        {
          heading: "1. Top Arabic Block — Why Virtual Short Does NOT Apply",
          body: "The top lines emphasize: `ده (Comparator)، مش مضخم عمليات (لا يوجد Feedback)` — this is a comparator, **not** a linear amplifier because there is no feedback path connecting output back to input. **Why does that matter?** Without negative feedback, the op-amp never forces $V^+ = V^-$; it simply compares the two inputs (`بيقارن الـ i/p`) and slams its output to the high rail if $V^+ > V^-$ or the low rail if $V^+ < V^-$.",
          math: "V^+ > V^- \\Rightarrow \\text{High } (+V_{cc}), \\qquad V^+ < V^- \\Rightarrow \\text{Low } (-V_{cc})"
        },
        {
          heading: "2. Middle Section (Below Horizontal Line) — Set the Trip Condition",
          body: "Looking at Sheet Q3's diagram (`من الرسم`), the inverting terminal is fixed at $V^- = 5\\text{ V}$. Therefore, the comparator flips state precisely at the instant the rising capacitor voltage on the non-inverting terminal hits $V^+ = 5\\text{ V}$ (`ده الشرط`).",
          math: "V^- = 5\\text{ V} \\implies \\text{Trip when } V^+(t) = v_c(t) = 5\\text{ V}"
        },
        {
          heading: "3. RC Charging Calculation — Solve for $t = 0.0693\\text{ s}$",
          body: "Because the capacitor starts discharged ($v_c(0)=0$) and charges through $R = 200\\text{ k}\\Omega$ from a $10\\text{ V}$ step ($V_f = 10$), use the standard step-response formula $v_c(t) = V_f(1 - e^{-t/\\tau})$. Compute $\\tau = RC = (200\\times 10^3)(0.5\\times 10^{-6}) = 0.1\\text{ s}$. Set $10(1 - e^{-t/0.1}) = 5 \\implies e^{-10t} = 0.5 \\implies t = -0.1\\ln(0.5) = 0.1\\ln 2 = 0.0693\\text{ s}$ (boxed on the photo).",
          math: "10\\left(1 - e^{-t/0.1}\\right) = 5 \\implies e^{-10t} = 0.5 \\implies t = 0.0693\\text{ s}\\;(69.3\\text{ ms})"
        },
        {
          heading: "4. Bottom 3 Lines — Output State Before, At, and After Trip",
          body: "Using Sheet Q3's single-sided rails ($0\\text{ V}$ and $+5\\text{ V}$): before $69.3\\text{ ms}$, $v_c < 5\\text{ V}$ ($V^+ < V^-$), so $V_{o/p} = 0\\text{ V}$. At $t = 69.3\\text{ ms}$, the comparator trips. After $69.3\\text{ ms}$, $v_c > 5\\text{ V}$ ($V^+ > V^-$), so the output jumps to $V_{o/p} = 5\\text{ V}$!",
          math: "V_{o/p}(t) = \\begin{cases} 0\\text{ V}, & t < 69.3\\text{ ms} \\\\ 5\\text{ V}, & t > 69.3\\text{ ms} \\end{cases}"
        }
      ],
      arabicNotes: [
        { arabic: "ده (Comparator)، مش مضخم عمليات (لا يوجد Feedback) — ده بس بيقارن الـ i/p", english: "This is a comparator, not an op-amp amplifier (there is no feedback) — it just compares the two inputs." },
        { arabic: "لو V⁺ > V⁻ فالخرج High (+V_cc)، ولو V⁺ < V⁻ فالخرج Low (-V_cc)", english: "If $V^+ > V^-$, output goes High; if $V^+ < V^-$, output goes Low (here $0\\text{ V}$ for single-sided rails)." },
        { arabic: "من الرسم V⁻ = 5، بالتالي لو (V⁺ = 5) هنا هيغير حالة الـ Comparator — ده الشرط", english: "From the figure $V^- = 5\\text{ V}$, so when $V^+ = 5$ (the trip condition), the comparator switches state." }
      ],
      watchOuts: [
        "Notice the general comparator rule at the top writes `Low (-V_{cc})`, whereas the bottom 3 lines for Sheet Fig. 3 use single-sided rails $+5\\text{ V}$ and $0\\text{ V}$ — hence $V_{o/p} = 0$ before $69.3\\text{ ms}$ (not $-5\\text{ V}$)!",
        "The circuit itself is not drawn on this photo — open Sheet Op-Amp p.1 (Q3) alongside this page to see $V^- = 5\\text{ V}$, $R = 200\\text{ k}\\Omega$, and $C = 0.5\\,\\mu\\text{F}$."
      ],
      selfCheck: {
        question: "Does a comparator satisfy the virtual short rule $V^+ = V^-$?",
        answer: "**NEVER!** Without negative feedback, $V^+$ and $V^-$ are completely independent and the output slams to one of the two supply rails."
      },
      pairedLecture: {
        unitId: "lec-opamp2",
        syncPages: [19, 20, 21, 22, 23, 24, 25, 26, 27, 28],
        refOnly: false,
        slides: [
          { page: 19, label: "Op2 p.19", title: "Cascaded Audio BPF Component Sizing", image: "assets/pages/lec-opamp2/page-19.jpg" },
          { page: 22, label: "Op2 p.22", title: "Example: Audio Pre-Amp BPF (20 Hz–20 kHz, K=10)", image: "assets/pages/lec-opamp2/page-22.jpg" },
          { page: 25, label: "Op2 p.25", title: "Same 20 Hz–20 kHz BPF via Series RLC", image: "assets/pages/lec-opamp2/page-25.jpg" },
          { page: 28, label: "Op2 p.28", title: "Element Count Comparison: RLC vs. Op-Amp Cascade", image: "assets/pages/lec-opamp2/page-28.jpg" }
        ],
        lectureExtras: [
          "**Slides 19–28:** Complete worked audio pre-amp BPF ($20\\text{ Hz–}20\\text{ kHz}, K=10$) designed first with buffered RC + op-amp stages, then compared directly against a series RLC passive design."
        ]
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sec-opamp/page-04.jpg",
      title: "Sheet Op-Amp Q4(a) — Voltage Follower Driving RC Low-Pass Filter",
      tag: "Sheet Op-Amp Q4(a)",
      sheetRef: { unitId: "sheet-opamp", page: 2, label: "Open Sheet Op-Amp p.2 (Q4)" },
      summary:
        "Redraws Q4 with input resistor $R_1 = 50\\text{ k}\\Omega$, red-circled unity-gain `buffer`, and output RC LPF ($R_2 = 2\\text{ k}\\Omega$, $C = 0.1\\,\\mu\\text{F}$). Uses $I^+ = 0$ to ignore $R_1$, takes the $s$-domain voltage divider for $v_s(t) = 2u(t)\\text{ V}$, performs partial fractions, and obtains $v_2(t) = 2u(t) - 2e^{-5000t}u(t)\\text{ V}$.",
      givens: "Boxed `[4]`, part `a) v_s(t) = 2u(t)` (zero-state); $R_1 = 50\\text{ k}\\Omega$ in `+` lead, buffer op-amp, output $R_2 = 2\\text{ k}\\Omega$, $C = 0.1\\,\\mu\\text{F}$.",
      formulas: [
        { label: "Output Transform & Partial Fractions", latex: "V_2(s) = \\frac{2}{s}\\cdot\\frac{\\frac{1}{sC}}{R_2 + \\frac{1}{sC}} = \\frac{2}{s}\\cdot\\frac{5000}{s + 5000} = \\frac{2}{s} - \\frac{2}{s + 5000}" },
        { label: "Step Response", latex: "v_2(t) = 2u(t) - 2e^{-5000t}u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Top Schematic — Why $R_1 = 50\\text{ k}\\Omega$ Drops Out Completely",
          body: "Look at the arrow pointing into the `+` terminal labeled **`I^+ = 0`**. Because an ideal op-amp draws zero input current, the voltage drop across $R_1 = 50\\text{ k}\\Omega$ is $I^+ R_1 = 0\\text{ V}$, so $V^+ = V_s(s)$! Meanwhile, the red-circled **`buffer`** has direct negative feedback from its output to its `−` pin, forcing $V_{\\text{out,buffer}} = V^- = V^+ = V_s(s) = \\frac{2}{s}$. **Why include the buffer?** Without it, $R_1$ would add in series with $R_2$ ($52\\text{ k}\\Omega$ total!) and drastically slow down the RC charging.",
          math: "I^+ = 0 \\implies V^+ = V_s(s), \\qquad V_{\\text{buf}}(s) = V^- = V^+ = \\frac{2}{s}"
        },
        {
          heading: "2. Lines 1–2 — $s$-Domain Voltage Divider Across Output $R_2$–$C$",
          body: "The buffer feeds $V_s(s) = \\frac{2}{s}$ straight into series $R_2$ and shunt $C$. Since $v_2(t)$ is taken across $C$, put $\\frac{1}{sC}$ in the numerator of the voltage divider, then multiply top and bottom by $sC$ to get $\\frac{1}{R_2 C s + 1}$.",
          math: "V_2(s) = \\frac{2}{s}\\cdot\\frac{\\frac{1}{sC}}{R_2 + \\frac{1}{sC}} = \\frac{2}{s}\\cdot\\frac{1}{R_2 C s + 1}"
        },
        {
          heading: "3. Lines 3–4 — Normalize to Monic Form & Plug In $R_2 C$",
          body: "Divide numerator and denominator by $R_2 C$ so the pole factor has coefficient $1$ on $s$. Compute $\\frac{1}{R_2 C} = \\frac{1}{(2\\times 10^3)(0.1\\times 10^{-6})} = \\frac{1}{2\\times 10^{-4}} = 5000\\text{ rad/s}$.",
          math: "V_2(s) = \\frac{2}{s}\\cdot\\frac{1/(R_2 C)}{s + 1/(R_2 C)} = \\frac{2}{s}\\cdot\\frac{5000}{s + 5000}"
        },
        {
          heading: "4. Partial Fraction Line (`Partail fraction`)",
          body: "Split into $\\frac{A}{s} + \\frac{B}{s + 5000}$. Cover-up method: for $A$, plug $s = 0$ into $\\frac{10000}{s+5000}$ to get $A = 2$; for $B$, plug $s = -5000$ into $\\frac{10000}{s}$ to get $B = -2$ (you can see the overwritten `2` and `-2` above `A` and `B` on the sheet!).",
          math: "V_2(s) = \\frac{2}{s} + \\frac{-2}{s + 5000}"
        },
        {
          heading: "5. Bottom Line — Inverse Laplace Transform",
          body: "Invert term by term: $\\frac{2}{s} \\to 2u(t)$ and $\\frac{-2}{s+5000} \\to -2e^{-5000t}u(t)$. Quick sanity check: at $t = 0^+$, $v_2(0^+) = 2 - 2 = 0\\text{ V}$ (matches zero-state capacitor!); as $t\\to\\infty$, $v_2(\\infty) = 2\\text{ V}$ (capacitor acts as an open circuit and reaches the input step value).",
          math: "v_2(t) = 2u(t) - 2e^{-5000t}u(t)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Minor spelling quirk on the sheet: `Partail fraction` (partial fraction).",
        "Q4(b) on Sheet Op-Amp asks for exponential input $v_s(t) = 2e^{-5000t}u(t)$: since the pole $-5000$ repeats the circuit pole, $V_2(s) = \\frac{10000}{(s+5000)^2} \\implies v_2(t) = 10000t\\,e^{-5000t}u(t)\\text{ V}$!",
        "Paired `lec-opamp2` Slides 29–36 introduce **Active Band-Reject (Notch) Filters** built by summing parallel HPF + LPF outputs."
      ],
      selfCheck: {
        question: "Why does $R_1 = 50\\text{ k}\\Omega$ have zero effect on the time constant $\\tau = 1/5000\\text{ s}$?",
        answer: "Ideal $I^+ = 0$ means zero voltage drop across $R_1$, and the follower isolates $R_1$ from the output $R_2\\text{–}C$ branch!"
      },
      pairedLecture: {
        unitId: "lec-opamp2",
        syncPages: [29, 30, 31, 32, 33, 34, 35, 36],
        refOnly: false,
        slides: [
          { page: 30, label: "Op2 p.30", title: "Band-Reject (Notch) Architecture: Parallel LPF + HPF + Summer", image: "assets/pages/lec-opamp2/page-30.jpg" },
          { page: 32, label: "Op2 p.32", title: "Notch Transfer Functions H_HP(s) & H_LP(s)", image: "assets/pages/lec-opamp2/page-32.jpg" },
          { page: 35, label: "Op2 p.35", title: "Worked Active Notch Filter Design (ω₀ = 200 rad/s)", image: "assets/pages/lec-opamp2/page-35.jpg" }
        ],
        lectureExtras: [
          "**Lecture Extra (Slides 29–36):** Build an Active Band-Reject (Notch) filter by feeding parallel active HPF ($\\omega_1$) and active LPF ($\\omega_2$) stages into an inverting summer!"
        ]
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sec-opamp/page-05.jpg",
      title: "Sheet Op-Amp Q5(a) (1/2) — $s$-Domain KCL at Virtual Ground with $v_C(0) = 8\\text{ V}$",
      tag: "Sheet Op-Amp Q5(a)",
      sheetRef: { unitId: "sheet-opamp", page: 2, label: "Open Sheet Op-Amp p.2 (Q5)" },
      summary:
        "Redraws the Q5 inverting active LPF in the $s$-domain by replacing the initially charged capacitor ($V_0 = 8\\text{ V}$, `−` at node `①`, `+` at $V_2$) with an uncharged capacitor in parallel with a Norton current source $CV_0$. Writes KCL at the virtual ground node `①`, divides by $C$ (`نقسم الطرفين على C`), plugs in the numbers, and isolates the term needing partial fractions.",
      givens: "$R_1 = 2\\text{ k}\\Omega$, $R_2 = 20\\text{ k}\\Omega$, $C = 0.1\\,\\mu\\text{F}$, $V_0 = v_C(0) = 8\\text{ V}$ (`−` at node `①`, `+` at output $V_2$), $v_s(t) = 2u(t)\\text{ V} \\implies V_s(s) = \\frac{2}{s}$.",
      formulas: [
        { label: "Virtual Ground KCL at Node ①", latex: "\\frac{V_s(s)}{R_1} = -\\frac{V_2(s)}{R_2} - \\frac{V_2(s)}{\\frac{1}{sC}} + C V_0" },
        { label: "After Dividing by C & Substituting Numbers", latex: "V_2(s)\\left[500 + s\\right] = 8 - \\frac{10000}{s} \\implies V_2(s) = \\frac{8}{s + 500} - \\frac{10000}{s(s + 500)}" }
      ],
      steps: [
        {
          heading: "1. Top Schematic — Norton Model & Polarity of $CV_0$",
          body: "The op-amp's `+` terminal is grounded, and the `−` terminal is labeled node **`①`**. Input $V_s(s) = 2/s$ pushes current through $R_1 = 2\\text{ k}\\Omega$ into node `①`. The feedback network between node `①` and output $V_2(s)$ has $R_2 = 20\\text{ k}\\Omega$ in parallel with the $s$-domain capacitor model: impedance $\\frac{1}{sC}$ in parallel with a current source **$CV_0$**. **Why does the $CV_0$ arrow point RIGHT (from node `①` toward $V_2$)?** Because in the time domain, $i_C = C\\frac{dv_C}{dt}$ transforms to $sC V_C(s) - C V_0$ pointing from `+` (output $V_2$) to `−` (node `①`); splitting that minus sign off gives a parallel source $CV_0$ pointing **out of `−` toward `+`**, i.e., leaving node `①`!",
          math: "I_{C,\\text{left}\\to\\text{right}} = -\\left(sCV_2(s) - CV_0\\right) = -sCV_2(s) + CV_0"
        },
        {
          heading: "2. Ideal Op-Amp Rules & KCL at Node ①",
          body: "Because of negative feedback, `V^+ = V^- = 0` (node `①` is a **virtual ground**) and `I^- = I^+ = 0` (no current enters the op-amp pin). Writing KCL (`I_in = I_out`) at node `①`: current entering through $R_1$ is $\\frac{V_s(s) - 0}{R_1}$; currents leaving to the right through $R_2$, $C$, and the $CV_0$ source are $\\frac{0 - V_2(s)}{R_2}$, $\\frac{0 - V_2(s)}{1/(sC)}$, and $+CV_0$. Notice **why $CV_0$ has a $+$ sign on the right side** while the $V_2$ terms have `−`: the $CV_0$ arrow leaves node `①` directly!",
          math: "\\frac{V_s(s)}{R_1} = -\\frac{V_2(s)}{R_2} - \\frac{V_2(s)}{\\frac{1}{sC}} + CV_0"
        },
        {
          heading: "3. Group $V_2(s)$ Terms & Divide Both Sides by $C$",
          body: "Move the two negative $V_2(s)$ terms to the left and $\\frac{V_s(s)}{R_1}$ to the right: $V_2(s)\\left[\\frac{1}{R_2} + Cs\\right] = CV_0 - \\frac{V_s(s)}{R_1}$. Then follow the Arabic note **`نقسم الطرفين على C`** (divide both sides by $C$). **Why?** Because it turns $Cs$ into monic $s$, clears $C$ from $CV_0$ leaving just $V_0$, and expresses every coefficient as a clean corner frequency $\\frac{1}{RC}$!",
          math: "V_2(s)\\left[\\frac{1}{CR_2} + s\\right] = V_0 - \\frac{V_s(s)}{R_1 C}"
        },
        {
          heading: "4. Compute $\\frac{1}{R_2 C}$ and $\\frac{1}{R_1 C}$",
          body: "Substitute $R_2 = 20\\times 10^3$, $R_1 = 2\\times 10^3$, and $C = 0.1\\times 10^{-6}$: notice $R_1$ is $10\\times$ smaller than $R_2$, so $\\frac{1}{R_1 C} = 5000\\text{ rad/s}$ is exactly $10\\times$ larger than $\\frac{1}{R_2 C} = 500\\text{ rad/s}$ (which matches the inverting DC gain magnitude $\\frac{R_2}{R_1} = 10$!).",
          math: "\\frac{1}{R_2 C} = 500\\text{ rad/s}, \\qquad \\frac{1}{R_1 C} = 5000\\text{ rad/s}"
        },
        {
          heading: "5. Bottom Bracket — Plug In $V_0 = 8\\text{ V}$ and $V_s(s) = \\frac{2}{s}$",
          body: "Plug both givens in: $V_2(s)[500 + s] = 8 - \\frac{2 \\times 5000}{s}$. Divide through by $(s + 500)$ to isolate $V_2(s)$. The first term $\\frac{8}{s+500}$ is already in Laplace table form; the second term $\\frac{10000}{s(s+500)}$ is boxed with an arrow labeled `Partail Frac` to expand on Page 6!",
          math: "V_2(s) = \\frac{8}{s + 500} - \\left[\\frac{10000}{s(s + 500)}\\right]"
        }
      ],
      arabicNotes: [
        { arabic: "نقسم الطرفين على C", english: "Divide both sides of the KCL equation by capacitance $C$ to isolate $s$ and $V_0$." }
      ],
      watchOuts: [
        "**Schematic Notation Typo on Page 5:** The capacitor branch is labeled `1/(sC) = 0.1 μ` — mixing the impedance symbol `1/(sC)` with the capacitance value $C = 0.1\\,\\mu\\text{F}$. All calculations below it correctly use $C = 0.1\\times 10^{-6}\\text{ F}$.",
        "Check initial polarity: `−` on node `①`, `+` on $V_2$ gives $v_2(0^+) = +8\\text{ V}$ (matches the Simscape capacitor orientation on Page 13!).",
        "Paired `lec-opamp2` Slides 37–48 cover **Transfer Function Realization** using cascaded RC + Op-Amp stages vs. passive RLC!"
      ],
      selfCheck: {
        question: "Check $v_2(0^+)$ from $V_2(s) = \\frac{8}{s+500} - \\frac{10000}{s(s+500)}$ via Initial Value Theorem.",
        answer: "$\\lim_{s\\to\\infty} s V_2(s) = \\lim_{s\\to\\infty}\\frac{8s}{s+500} - \\lim_{s\\to\\infty}\\frac{10000}{s+500} = 8 - 0 = +8\\text{ V}$ (exact match with $v_C(0) = +8\\text{ V}$!)."
      },
      pairedLecture: {
        unitId: "lec-opamp2",
        syncPages: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
        refOnly: false,
        slides: [
          { page: 37, label: "Op2 p.37", title: "Realize T_V(s) = 3000s / [(s+1000)(s+4000)]", image: "assets/pages/lec-opamp2/page-37.jpg" },
          { page: 40, label: "Op2 p.40", title: "Two-Inverting-Op-Amp Cascade Realization", image: "assets/pages/lec-opamp2/page-40.jpg" },
          { page: 45, label: "Op2 p.45", title: "Realize 10^6/(s+10^3)^2 with ≤ 1 Op-Amp", image: "assets/pages/lec-opamp2/page-45.jpg" },
          { page: 48, label: "Op2 p.48", title: "Choosing RLC vs. Active RC Realization", image: "assets/pages/lec-opamp2/page-48.jpg" }
        ],
        lectureExtras: [
          "**Lecture Extra (Slides 37–48):** Teach practical op-amp synthesis of arbitrary $T_V(s)$ and compare component counts ($R, L, C$, Op-Amp) when zero power or zero inductors are required."
        ]
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sec-opamp/page-06.jpg",
      title: "Sheet Op-Amp Q5(a) (2/2) — Partial Fractions, $v_2(t)$ & Saturation Caveat",
      tag: "Sheet Op-Amp Q5(a)",
      sheetRef: { unitId: "sheet-opamp", page: 2, label: "Open Sheet Op-Amp p.2 (Q5)" },
      summary:
        "Carries over $V_2(s)$ from Page 5, expands only the boxed fraction $\\frac{10000}{s(s+500)}$ into $\\frac{20}{s} + \\frac{-20}{s+500}$, carefully distributes the leading minus sign to combine $8 - (-20) = 28$, transforms to $v_2(t) = 28e^{-500t}u(t) - 20u(t)\\text{ V}$, and flags that $v_2(\\infty) = -20 < -V_{cc}$ (saturation warning).",
      givens: "$V_2(s) = \\frac{8}{s+500} - \\left[\\frac{10000}{s(s+500)}\\right]$ from Page 5; supply rails $V_{CC} = \\pm 15\\text{ V}$.",
      formulas: [
        { label: "Partial Fraction Decomposition", latex: "\\frac{10000}{s(s+500)} = \\frac{20}{s} + \\frac{-20}{s+500}" },
        { label: "Unsaturated Linear-Mode Output", latex: "V_2(s) = \\frac{28}{s+500} - \\frac{20}{s} \\implies v_2(t) = 28e^{-500t}u(t) - 20u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Top Line — Isolate the Boxed Term for `Partial Fraction`",
          body: "Rewrites Page 5's result and puts a box strictly around $\\frac{10000}{s(s+500)}$. **Smart habit:** leave the minus sign *outside* the box during PFE so you don't drop it halfway through!",
          math: "V_2(s) = \\frac{8}{s+500} - \\left[\\frac{10000}{s(s+500)}\\right]"
        },
        {
          heading: "2. Middle Lines — Solve for $A = 20$ and $B = -20$",
          body: "Write $\\frac{A}{s} + \\frac{B}{s+500} = \\frac{10000}{s(s+500)}$ and multiply through by the common denominator to get $A(s+500) + Bs = 10000$. Plug in **$s = 0$** to kill $B$: $500A = 10000 \\implies A = 20$ (boxed). Plug in **$s = -500$** to kill $A$: $-500B = 10000 \\implies B = -20$ (boxed).",
          math: "A = 20, \\qquad B = -20"
        },
        {
          heading: "3. Distribute the Minus Sign & Combine Like Terms",
          body: "Substitute $A$ and $B$ back behind the outer minus sign: $V_2(s) = \\frac{8}{s+500} - \\frac{20}{s} - \\frac{-20}{s+500}$. **Watch that double negative!** Subtracting $-20$ adds $+20$ to $\\frac{8}{s+500}$, giving $\\frac{28}{s+500} - \\frac{20}{s}$.",
          math: "V_2(s) = \\frac{8 + 20}{s+500} - \\frac{20}{s} = \\frac{28}{s+500} - \\frac{20}{s}"
        },
        {
          heading: "4. Inverse Laplace & Bottom Arabic Saturation Warning",
          body: "Invert directly to time domain: $v_2(t) = 28e^{-500t}u(t) - 20u(t)\\text{ V}$. Sanity check: $v_2(0^+) = 28 - 20 = +8\\text{ V}$ (matches $v_C(0) = 8\\text{ V}$!). Then read the underlined Arabic warning: **`المعادلة دي صح طالما لم يتشبع المضخم`** (this equation is valid ONLY while the op-amp has not saturated). As $t\\to\\infty$, the formula tries to reach $v_2(\\infty) = -20\\text{ V}$, which is below $-V_{cc} = -15\\text{ V}$!",
          math: "v_2(t) = 28e^{-500t}u(t) - 20u(t), \\qquad v_2(\\infty) = -20\\text{ V} < -V_{cc}"
        }
      ],
      arabicNotes: [
        { arabic: "المعادلة دي صح طالما لم يتشبع المضخم", english: "This equation is valid only as long as the amplifier has NOT saturated." }
      ],
      watchOuts: [
        "Double-check the steady-state target physically: at DC ($t\\to\\infty$), the capacitor is an open circuit, so the circuit reduces to an inverting amplifier with gain $-R_2/R_1 = -20\\text{ k}/2\\text{ k} = -10$, giving $v_2(\\infty) = -10(2) = -20\\text{ V}$ — which violates the $-15\\text{ V}$ rail!"
      ],
      selfCheck: {
        question: "Why couldn't the op-amp actually reach $-20\\text{ V}$ physically?",
        answer: "Because its power supply rails are $\\pm 15\\text{ V}$, so the linear exponential trajectory clamps flat at $-15\\text{ V}$ once it hits that limit!"
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sec-opamp/page-07.jpg",
      title: "Sheet Op-Amp Q5(b) & (c) — Zero Crossing ($0.673\\text{ ms}$) & Saturation ($3.45\\text{ ms}$)",
      tag: "Sheet Op-Amp Q5(b–c)",
      sheetRef: { unitId: "sheet-opamp", page: 2, label: "Open Sheet Op-Amp p.2 (Q5)" },
      summary:
        "Answers Q5(b) by setting $v_2(t) = 0$ to find the zero crossing at $t = 0.673\\text{ ms}$, and Q5(c) by confirming saturation occurs (since $v_2(\\infty) = -20 < -15\\text{ V}$) and solving $v_2(t) = -15\\text{ V}$ to get $t = 3.45\\text{ ms}$.",
      givens: "Linear-mode equation from Page 6: $v_2(t) = 28e^{-500t} - 20\\text{ V}$; rails $\\pm V_{cc} = \\pm 15\\text{ V}$.",
      formulas: [
        { label: "Q5(b) Zero Crossing ($v_2 = 0$)", latex: "0 = 28e^{-500t} - 20 \\implies e^{-500t} = \\frac{20}{28} \\implies t = -\\frac{\\ln(5/7)}{500} = 0.673\\text{ ms}" },
        { label: "Q5(c) Saturation Onset ($v_2 = -15\\text{ V}$)", latex: "-15 = 28e^{-500t} - 20 \\implies e^{-500t} = \\frac{5}{28} \\implies t = -\\frac{\\ln(5/28)}{500} = 3.45\\text{ ms}" }
      ],
      steps: [
        {
          heading: "1. Part `b)` — Find When $v_2(t)$ Crosses $0\\text{ V}$",
          body: "Since $v_2(t)$ starts positive at $+8\\text{ V}$ and heads downward toward $-20\\text{ V}$, it must cross zero before hitting $-15\\text{ V}$. Set $0 = 28e^{-500t} - 20$, isolate $e^{-500t} = \\frac{20}{28} = \\frac{5}{7}$, take natural log of both sides, and divide by $-500$: $t = 0.0006729\\text{ s} \\approx 0.673\\text{ ms}$ (boxed on the photo). **Why is this still valid?** Because $0\\text{ V}$ is safely inside $[-15, +15]\\text{ V}$!",
          math: "e^{-500t} = \\frac{20}{28} = \\frac{5}{7} \\implies t = 0.673\\text{ ms}"
        },
        {
          heading: "2. Part `c)` — Does the Op-Amp Saturate?",
          body: "The photo answers **`yes, because v_2(∞) = -20 < -V_cc`** with an arrow under `V_cc` substituting **`-15`**. **Why check $v_2(\\infty)$?** Because an exponential starting at $+8\\text{ V}$ decays monotonically toward its target $-20\\text{ V}$; since $-20\\text{ V}$ lies outside the physical supply range $[-15, +15]\\text{ V}$, the output is guaranteed to slam into the $-15\\text{ V}$ rail.",
          math: "v_2(\\infty) = -20\\text{ V} < -V_{cc} = -15\\text{ V} \\implies \\text{Saturates at } -15\\text{ V}"
        },
        {
          heading: "3. `@ what time? => v_2(t) = -15` — Solve for $t_{\\text{sat}}$",
          body: "Set the linear-mode equation equal to the rail limit $-15\\text{ V}$: $-15 = 28e^{-500t} - 20$. Add $20$ to both sides to get $5 = 28e^{-500t}$, so $e^{-500t} = \\frac{5}{28}$. Take $\\ln$ and divide by $-500$: $t = -\\frac{\\ln(5/28)}{500} = 0.0034455\\text{ s} \\approx 3.45\\text{ ms}$ (boxed on the photo). **Why can we use the linear equation right up to $t = 3.45\\text{ ms}$?** Because negative feedback remains active up until the instant $v_2$ touches $-15\\text{ V}$!",
          math: "5 = 28e^{-500t} \\implies t = -\\frac{\\ln(5/28)}{500} = 3.45\\text{ ms}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Right after $t = 3.45\\text{ ms}$, the linear formula $28e^{-500t} - 20$ is **no longer valid** — the output stays clamped flat at $-15\\text{ V}$ (verified visually on Pages 13–14!)."
      ],
      selfCheck: {
        question: "Once the op-amp saturates at $t = 3.45\\text{ ms}$, is the inverting node still a virtual ground ($V^- = 0$)?",
        answer: "NO! Once the output clamps at $-15\\text{ V}$, negative feedback is broken and $V^-$ begins drifting positive above $0\\text{ V}$."
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sec-opamp/page-08.jpg",
      title: "MATLAB / Simscape Lab (1/7) — Navigate to Foundation Electrical Elements",
      tag: "Simscape Lab",
      sheetRef: { unitId: "sheet-opamp", page: 2, label: "Simscape Setup for Q5" },
      summary:
        "Three stacked Simulink Library Browser screenshots kick off the Simscape verification of Sheet Op-Amp Q5, drilling down the path `Simscape > Foundation Library > Electrical > Electrical Elements`.",
      givens: "MATLAB / Simulink Library Browser.",
      formulas: [],
      steps: [
        {
          heading: "1. Top Screenshot (`Simscape`)",
          body: "In the left tree, expand `Simscape`. In the right pane, select **`Foundation Library`** (highlighted in blue). **Why Foundation Library instead of standard Simulink blocks?** Because Simulink blocks pass abstract directional math signals, whereas Simscape physical components conserve real voltage and current (KVL/KCL automatically!).",
          math: ""
        },
        {
          heading: "2. Middle Screenshot (`Simscape/Foundation Library`)",
          body: "Inside `Foundation Library`, double-click **`Electrical`** (highlighted in blue) to filter out mechanical/gas/hydraulic domains.",
          math: ""
        },
        {
          heading: "3. Bottom Screenshot (`Simscape/Foundation Library/Electrical`)",
          body: "You see three folders: `Electrical Elements`, `Electrical Sensors`, and `Electrical Sources`. Open **`Electrical Elements`** (highlighted in blue) to grab the passive circuit parts (`Resistor`, `Capacitor`, and `Electrical Reference`).",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice `Simscape > Electrical` (seen later on Page 11) is a separate specialized toolbox from `Simscape > Foundation Library > Electrical`. You will need BOTH for Q5: passives/sensors/ground from Foundation Library, and `Finite-Gain Op-Amp` from `Simscape/Electrical/Integrated Circuits`!"
      ],
      selfCheck: {
        question: "Why use the `Electrical Reference` block instead of a Simulink ground?",
        answer: "Simscape uses physical conserving electrical lines rather than Simulink signal lines, so every continuous electrical node must reference Simscape ground (`Electrical Reference`)."
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/sec-opamp/page-09.jpg",
      title: "MATLAB / Simscape Lab (2/7) — Pick `Electrical Reference` & Open `Electrical Sensors`",
      tag: "Simscape Lab",
      summary:
        "Top pane shows all blocks inside `Electrical Elements` with `Electrical Reference` highlighted (plus `Capacitor`, `Resistor`, and the ideal `Op-Amp`). Bottom pane steps back to open `Electrical Sensors`.",
      givens: "Simscape `Foundation Library/Electrical/Electrical Elements`.",
      formulas: [],
      steps: [
        {
          heading: "1. Top Screenshot — Pick Passives & Ground (and Skip Ideal `Op-Amp`!)",
          body: "From `Electrical Elements`, drag **`Capacitor`**, **`Resistor`**, and **`Electrical Reference`** (highlighted in blue) into your model. **Why must you add `Electrical Reference`?** Every physical electrical circuit needs a $0\\text{ V}$ reference node (here connected to the op-amp `+` pin and source ground) or the solver refuses to run. Notice the **`Op-Amp`** block is also visible here, **but we do NOT use it for Q5** because it is completely ideal and lacks $\\pm 15\\text{ V}$ saturation rails!",
          math: ""
        },
        {
          heading: "2. Bottom Screenshot — Switch to `Electrical Sensors`",
          body: "Return to `Simscape/Foundation Library/Electrical` and select **`Electrical Sensors`** (highlighted in blue) so you can measure voltages cleanly without disturbing the circuit.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Every Simscape network ALSO requires a `Solver Configuration` block (shown on Page 10) wired to any physical line inside the circuit."
      ],
      selfCheck: {
        question: "Why can't you wire a Simulink `Scope` directly onto a Simscape wire?",
        answer: "Simscape wires carry physical conserving variables (voltage & current), not dimensionless Simulink signals — you need a `Voltage Sensor` + `PS-Simulink Converter` (Page 10) to bridge into a Scope!"
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/sec-opamp/page-10.jpg",
      title: "MATLAB / Simscape Lab (3/7) — `Voltage Sensor`, `PS-Simulink Converter` & `Solver Configuration`",
      tag: "Simscape Lab",
      summary:
        "Top pane selects `Voltage Sensor` inside `Electrical Sensors`. Bottom pane opens `Simscape/Utilities` and highlights `PS-Simulink Converter`, right next to `Simulink-PS Converter` and `Solver Configuration`.",
      givens: "Simscape `Electrical Sensors` & `Simscape/Utilities`.",
      formulas: [],
      steps: [
        {
          heading: "1. Top Screenshot (`Electrical Sensors`) — Select `Voltage Sensor`",
          body: "Drag **`Voltage Sensor`** (highlighted in blue) onto the canvas. Connect its `+` terminal to the node you want to measure (output $v_2$) and its `−` terminal to `Electrical Reference` (ground). **Why a Voltage Sensor?** It behaves like an ideal voltmeter ($R_{\\text{in}} = \\infty$) so it measures $v_2(t)$ without loading the circuit.",
          math: ""
        },
        {
          heading: "2. Bottom Screenshot (`Simscape/Utilities`) — Add Converters & Solver",
          body: "Highlight **`PS-Simulink Converter`** (blue) to convert the sensor's physical signal (`PS`) port `V` into a normal Simulink wire that feeds a `Scope`. Right next to it, grab **`Solver Configuration`** (`f(x) = 0`) and wire it to any node of the physical circuit — **without it, Simscape cannot compile the circuit equations!** Also note **`Simulink-PS Converter`** is here if you drive the circuit using a Simulink `Step` block.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Make sure you pick **`PS-Simulink Converter`** (Physical Signal → Simulink) for the *output* Scope, and **`Simulink-PS Converter`** (Simulink → Physical Signal) for any *input* Simulink Step block — mixing them up won't connect!"
      ],
      selfCheck: {
        question: "Which block in `Simscape/Utilities` is mandatory for solving every physical Simscape network?",
        answer: "`Solver Configuration` (`f(x) = 0`), located directly below `PS-Simulink Converter` on Page 10."
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/sec-opamp/page-11.jpg",
      title: "MATLAB / Simscape Lab (4/7) — Pick `Finite-Gain Op-Amp` (For $\\pm 15\\text{ V}$ Clipping)",
      tag: "Simscape Lab",
      summary:
        "Top pane opens the specialized `Simscape/Electrical` library (showing `Integrated Circuits`). Bottom pane selects **`Finite-Gain Op-Amp`** inside `Simscape/Electrical/Integrated Circuits` so supply rail limits (`Vmin = -15 V`, `Vmax = +15 V`) can be modeled.",
      givens: "Specialized `Simscape/Electrical/Integrated Circuits` library.",
      formulas: [],
      steps: [
        {
          heading: "1. Top Screenshot (`Simscape/Electrical`)",
          body: "Go to **`Simscape/Electrical`** (outside `Foundation Library`!) and open **`Integrated Circuits`** (middle-left icon in the second row). This specialized toolbox holds realistic semiconductor/op-amp models.",
          math: ""
        },
        {
          heading: "2. Bottom Screenshot (`Integrated Circuits`) — Select `Finite-Gain Op-Amp`",
          body: "Highlight **`Finite-Gain Op-Amp`** (blue box). **Why use this instead of Foundation's `Op-Amp`?** Because Foundation's ideal op-amp has *infinite* output range and would smoothly decay to $-20\\text{ V}$, missing Q5(c) completely! `Finite-Gain Op-Amp` lets you enter exact supply saturation limits `Vmin = -15 V` and `Vmax = +15 V` (set on Page 13).",
          math: "V_{\\min} = -15\\text{ V}, \\qquad V_{\\max} = +15\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice `Comparator` and `Band-Limited Op-Amp` are also in this exact same `Integrated Circuits` folder — useful if you ever simulate Sheet Q3!"
      ],
      selfCheck: {
        question: "Why set `Gain A = 1e12` inside the Finite-Gain Op-Amp block on Page 13?",
        answer: "An ultra-large open-loop gain ($10^{12}$) mimics an ideal op-amp virtual short ($V^- \\approx V^+$) in the linear region while keeping real $\\pm 15\\text{ V}$ rail clamping active!"
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/sec-opamp/page-12.jpg",
      title: "MATLAB / Simscape Lab (5/7) — Capacitor Block Parameters ($0.1\\,\\mu\\text{F}$, $v_C(0) = 8\\text{ V}$)",
      tag: "Simscape Lab",
      summary:
        "Shows the `Block Parameters: Capacitor` dialog configured for Q5: ideal `Capacitance = 0.1e-6 F`, zero parasitic resistance/conductance, and `Initial Targets -> Capacitor voltage` checked with `Priority = High` and `Value = 8 V`.",
      givens: "$C = 0.1\\,\\mu\\text{F}$, $v_C(0) = +8\\text{ V}$ (`Priority = High`).",
      formulas: [],
      steps: [
        {
          heading: "1. `Main` Section — Ideal $0.1\\,\\mu\\text{F}$ Capacitor",
          body: "Set `Capacitance model = Constant`, **`Capacitance = 0.1e-6 F`** ($0.1\\,\\mu\\text{F}$), `Tolerance = None - use nominal value`, and keep **`Series resistance = 0 Ohm`** and **`Parallel conductance = 0 1/Ohm`**. **Why zero parasitics?** So the simulation matches the ideal hand calculation on Pages 5–7 with zero extra ESR/leakage damping!",
          math: "C = 0.1\\times 10^{-6}\\text{ F}, \\qquad R_s = 0, \\quad G_p = 0"
        },
        {
          heading: "2. `Initial Targets` Section — Enforce $v_C(0) = 8\\text{ V}$",
          body: "Check **`Capacitor voltage`**, set **`Priority = High`**, and enter **`Value = 8 V`**. **Why is checking `Capacitor voltage` with `High` priority critical?** Otherwise Simscape assumes a discharged capacitor ($0\\text{ V}$) at $t = 0$, starting $v_2(0)$ at $0\\text{ V}$ instead of $+8\\text{ V}$! Double-check port polarity on Page 13: the capacitor's `+` terminal must face output $v_2$ and `−` must face node `①`.",
          math: "v_C(0) = v_2(0^+) - v^-(0^+) = +8\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "If you wire the capacitor backwards (`+` at node `①`, `−` at output), $v_2(0^+)$ would start at **`-8 V`** instead of **`+8 V`** and saturate almost instantly!"
      ],
      selfCheck: {
        question: "Why set `Priority = High` on the initial capacitor voltage target?",
        answer: "It forces Simscape's initial-condition solver to strictly enforce $v_C(0) = 8\\text{ V}$ at $t = 0$ rather than treating it as an optional guess."
      }
    },
    {
      pageNumber: 13,
      image: "assets/pages/sec-opamp/page-13.jpg",
      title: "MATLAB / Simscape Lab (6/7) — Circuit Polarity, Op-Amp Settings & Full Scope",
      tag: "Simscape Lab",
      summary:
        "Top shows the wired Q5 inverting circuit alongside the `Finite-Gain Op-Amp` dialog (`A = 1e12`, `Rin = 1e6 Ohm`, `Rout = 0 Ohm`, `Vmin = -15 V`, `Vmax = 15 V`). Bottom shows the full $0$–$10\\text{ ms}$ Scope confirming $v_2(t)$ starts at $+8\\text{ V}$, crosses $0\\text{ V}$ near $0.67\\text{ ms}$, and clamps flat at $-15\\text{ V}$ near $3.45\\text{ ms}$.",
      givens: "Op-amp: `A = 1000000000000` ($10^{12}$), `Rin = 1e6 Ohm`, `Rout = 0 Ohm`, `Vmin = -15 V`, `Vmax = 15 V`. Scope window: $t \\in [0,\\; 0.01]\\text{ s}$.",
      formulas: [],
      steps: [
        {
          heading: "1. Top-Left Schematic — Check Every Pin & Capacitor Polarity",
          body: "Look carefully at the blue circuit behind the dialog: input resistor $R_1$ feeds into the top **`−`** (inverting) pin of `Finite-Gain Op-Amp`; the bottom **`+`** pin connects down to `Electrical Reference` (ground). Above the op-amp sit feedback resistor $R_2$ (lower branch) and the **`Capacitor`** (upper branch) with **`−` on the LEFT** (at the inverting pin) and **`+` on the RIGHT** (at the output). **Why?** To match Q5's initial polarity $v_C(0) = +8\\text{ V}$ at the output!",
          math: ""
        },
        {
          heading: "2. Top-Right Dialog (`Block Parameters: Finite-Gain Op-Amp`)",
          body: "Read each parameter: **`Gain, A = 1000000000000`** ($10^{12}$, nearly infinite for ideal virtual ground); **`Input resistance, Rin = 1e6 Ohm`** ($1\\text{ M}\\Omega$, very high so $I^- \\approx 0$); **`Output resistance, Rout = 0 Ohm`** (ideal zero output impedance); **`Minimum output, Vmin = -15 V`** and **`Maximum output, Vmax = 15 V`** (the exact $\\pm V_{cc}$ rails from Q5!).",
          math: "A = 10^{12}, \\quad R_{\\text{in}} = 1\\text{ M}\\Omega, \\quad R_{\\text{out}} = 0\\,\\Omega, \\quad V_{\\text{out}} \\in [-15,\\; +15]\\text{ V}"
        },
        {
          heading: "3. Bottom Scope — Two Subplots ($t = 0$ to $0.01\\text{ s}$)",
          body: "The **top subplot (red trace, $v_2(t)$)** starts right at **`+8 V`** at $t = 0$, curves smoothly downward exponentially, crosses the `0` line slightly past `0.0005 s` (~`0.67 ms`), slams into **`-15 V`** just before `0.0035 s` (~`3.45 ms`), and stays completely flat at **`-15 V`** through `0.01 s` instead of heading to $-20\\text{ V}$! The **bottom subplot (blue trace, $v_s(t)$)** sits flat at **`+2 V`** across the entire interval — confirming the step input $2u(t)$.",
          math: "v_2(0)=+8\\text{ V} \\to v_2(0.673\\text{ ms})=0\\text{ V} \\to v_2(t \\ge 3.45\\text{ ms}) = -15\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice the **tiny** finite `Rin = 1e6 Ohm` (instead of $\\infty$) slightly lowers the ideal impedance — that explains the sub-1% shift seen in Page 14's exact cursor readout!"
      ],
      selfCheck: {
        question: "Why is the blue trace $v_s(t)$ completely flat at $+2\\text{ V}$ across $[0, 0.01]\\text{ s}$?",
        answer: "Because the step input $v_s(t) = 2u(t)$ turns on at $t = 0$ and stays constant at $+2\\text{ V}$ for all $t > 0$."
      }
    },
    {
      pageNumber: 14,
      image: "assets/pages/sec-opamp/page-14.jpg",
      title: "MATLAB / Simscape Lab (7/7) — Zoomed Knee & Cursor (`X = 0.00343672`, `Y = -15`)",
      tag: "Simscape Lab",
      summary:
        "Top pane zooms horizontally into $3\\text{–}3.6\\text{ ms}$ to expose the sharp saturation knee at $-15\\text{ V}$. Bottom pane shows the full $0$–$10\\text{ ms}$ Scope with a Data Tip cursor pinned right on the knee reading **`X = 0.00343672 s` (`3.437 ms`), `Y = -15 V`**, agreeing within $0.25\\%$ of Page 7's analytical $3.4455\\text{ ms}$!",
      givens: "Zoomed Scope window $t \\in [3,\\; 3.6]\\text{ ms}$ and Data Tip cursor readout `X 0.00343672`, `Y -15`.",
      formulas: [
        { label: "Analytical vs. Actual Simscape Cursor Readout", latex: "t_{\\text{analytical}} = -\\frac{\\ln(5/28)}{500} = 3.4455\\text{ ms}, \\qquad t_{\\text{cursor}} = 3.4367\\text{ ms}\\;(\\Delta \\approx 0.25\\%)" }
      ],
      steps: [
        {
          heading: "1. Top Zoomed Scope ($t = 3$ to $3.6\\text{ ms}$)",
          body: "Zooming tightly around the saturation bend shows the red output curve dropping straight into the horizontal clamp at **`-15 V`** just after `3.4 ms` (between `3.4` and `3.6`), turning sharply horizontal with zero rounding — classic hard rail clipping! The blue input subplot below remains completely steady at `+2 V`.",
          math: ""
        },
        {
          heading: "2. Bottom Full Scope — Read the Exact Cursor Box",
          body: "Read the white Data Tip tooltip directly on the red curve: **`X 0.00343672`** ($3.437\\text{ ms}$) and **`Y -15`** ($-15\\text{ V}$). Notice the lower blue subplot is also zoomed vertically from `1` to `3` so you can clearly confirm the step input sits squarely on **`2 V`**. **Why is $3.437\\text{ ms}$ slightly earlier than the analytical $3.4455\\text{ ms}$?** Because of the non-ideal `Rin = 1 MΩ` set on Page 13 and finite Simulink ODE solver time-step interpolation — less than $0.3\\%$ difference!",
          math: "t_{\\text{analytical}} = 3.4455\\text{ ms} \\approx t_{\\text{cursor}} = 3.4367\\text{ ms}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note the exact printed cursor readout on this screenshot is **`X = 0.00343672 s` (`3.437 ms`)**, NOT `3.445 ms` — the tiny $8.8\\,\\mu\\text{s}$ gap comes from `Rin = 1 MΩ` and solver step resolution."
      ],
      selfCheck: {
        question: "What would the curve do after $3.44\\text{ ms}$ if `Vmin` were lowered to `-25 V`?",
        answer: "It would never saturate — it would keep decaying smoothly along $28e^{-500t} - 20$ all the way down to $V_2(\\infty) = -20\\text{ V}$!"
      }
    }
  ]
};
