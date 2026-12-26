window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sec-filters"] = {
  id: "sec-filters",
  title: "Section — Op-Amp Fundamentals & Active Filters",
  totalPages: 13,
  imagePrefix: "assets/pages/sec-filters/",
  pairedLectureSummary: {
    unitId: "lec-opamp1",
    unitTitle: "Active Circuits — Op-Amp (1)",
    totalLecturePages: 49,
    coveredPages: [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
      21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38,
      39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49
    ],
    introLabel: "Op-Amp (1) Cover & Closing (p.1–4, 49)",
    introSlides: [
      { page: 1, title: "Title — EE 241 Electric Circuits (2)", image: "assets/pages/lec-opamp1/page-01.jpg" },
      { page: 2, title: "Chapter (4) — Active Circuits", image: "assets/pages/lec-opamp1/page-02.jpg" },
      { page: 3, title: "Operational Amplifier (OP AMP) Overview", image: "assets/pages/lec-opamp1/page-03.jpg" },
      { page: 4, title: "Input Terminals (+ Noninverting, − Inverting)", image: "assets/pages/lec-opamp1/page-04.jpg" },
      { page: 49, title: "Closing Slide — Any Questions?", image: "assets/pages/lec-opamp1/page-49.jpg" }
    ],
    nextSectionNote:
      "All 49/49 slides of Op-Amp (1) — including Non-Inverting Active LPF (+4) & Active High-Pass Filter extras (Slides 40–48) — are synced inside this section."
  },
  groupSyncs: [],
  questionIndex: [
    { label: "[1] Op-Amp Symbol, Rails & Open-Loop Law", pages: [1], sheetRef: "Lec Op-Amp (1) p.1–4" },
    { label: "Transfer Characteristics (Linear vs. Saturation) + Example", pages: [2], sheetRef: "Lec Op-Amp (1) p.5–7" },
    { label: "Ideal Op-Amp Assumptions & [1] Inverting Amplifier", pages: [3, 4], sheetRef: "Lec Op-Amp (1) p.11" },
    { label: "[2] Non-Inverting Amplifier, [3] Buffer, [4] Summer & [5] Difference Amp", pages: [4, 5, 6], sheetRef: "Lec Op-Amp (1) p.8, 12–16" },
    { label: "Finite Op-Amp Gain A & Output Resistance R_o Effect", pages: [7], sheetRef: "Lec Op-Amp (1) p.9–10" },
    { label: "General s-Domain Transfer Functions (−Z₂/Z₁ and 1 + Z₂/Z₁)", pages: [8], sheetRef: "Lec Op-Amp (1) p.17–19" },
    { label: "Fig. 10–38: 1st-Order Inverting LPF (V_O(s), Step Response & Design)", pages: [9, 10], sheetRef: "Lec Op-Amp (1) p.20–23, 29–33" },
    { label: "Fig. 11–11: 2nd-Order Inverting BPF & Driving-Point Z_DP", pages: [11], sheetRef: "Lec Op-Amp (1) p.24–28" },
    { label: "Fig. 12–7: 1st-Order Active LPF Design (+ Active HPF Extras)", pages: [12, 13], sheetRef: "Lec Op-Amp (1) p.34–48" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sec-filters/page-01.jpg",
      title: "[1] Operational Amplifier (Op-Amp) Symbol, Terminals, Rails & Open-Loop Law",
      tag: "Theory",
      sheetRef: { unitId: "lec-opamp1", page: 3, label: "View Lec Op-Amp (1) Slides 1–4" },
      summary:
        "Handwritten intro page titled `Active fiters` (typo for `filters`), introducing the op-amp triangle symbol, its two input terminals ($V^+, V^-$), output ($V_o$), DC power supply rails ($+V_{CC}, -V_{EE}$ or $-V_{CC}$), and the open-loop amplification law $V_o = A_o(V^+ - V^-)$.",
      givens: "Non-inverting input $V^+$, inverting input $V^-$, positive supply $+V_{CC}$, negative supply $-V_{EE}$ (or $-V_{CC}$), open-loop gain $A_o$.",
      formulas: [
        { label: "Open-Loop Output Law (Linear Region)", latex: "V_o = A_o\\,(V^+ - V^-)" }
      ],
      steps: [
        {
          heading: "1. Top Box & Section [1] Op-Amp Symbol",
          body: "The boxed title at the top reads `Active fiters` (spelling slip). Below it, `[1] Operational amplifier (OP-Amp)` draws the standard triangle with $+$ on top ($V^+$), $-$ on bottom ($V^-$), $A_o$ written inside, output $V_o$ exiting right, top DC rail $+V_{CC}$, and bottom DC rail $-V_{EE}$.",
          math: "V^+\\;(+), \\quad V^-\\;(-), \\quad V_o, \\quad +V_{CC}/-V_{EE}"
        },
        {
          heading: "2. Middle List — Terminal & Supply Definitions",
          body: "Reading line by line: $V^+$ is the **non-inverting input terminal** (output moves in the same direction as $V^+$); $V^-$ is the **inverting input terminal** (output moves opposite to $V^-$); $+V_{CC}$ is the positive supply; $-V_{EE}$ (circled note: `or -V_CC` for symmetric supplies) is the negative supply; $V_o$ is the output voltage; and $A_o$ is the **open-loop gain** (very large, typically $10^4\\text{–}10^6$, when no feedback is connected).",
          math: "-V_{EE} \\le V_o \\le +V_{CC}"
        },
        {
          heading: "3. Bottom Law — Differential Amplification",
          body: "Why is the output proportional to $(V^+ - V^-)$ instead of just one input? Because an op-amp is a **differential amplifier** — it ignores whatever voltage both inputs share and amplifies only the difference between them by $A_o$.",
          math: "V_o = A_o\\,(V^+ - V^-)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Despite the cover title `Active filters`, pages 1–8 cover foundational op-amp blocks matching `Op-Amp (1)` slides 1–19, while pages 9–13 solve 3 active LPF/BPF designs (no Sallen-Key or BSF in this packet — see Sec Op-Amp + Lec Op-Amp (2) for Active Notch!).",
        "Minor cover spelling typo: writes `Active fiters` instead of `Active filters`."
      ],
      selfCheck: {
        question: "Why can't $V_o$ exceed $+V_{CC}$ even if $A_o(V^+ - V^-)$ computes to $10{,}000\\text{ V}$?",
        answer: "The internal output transistors clip/saturate at the DC power supply rails $+V_{CC}$ and $-V_{EE}$."
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sec-filters/page-02.jpg",
      title: "Op-Amp Transfer Characteristics (Linear vs. Saturation) + Example",
      tag: "Theory + Example",
      sheetRef: { unitId: "lec-opamp1", page: 5, label: "View Lec Op-Amp (1) Slides 5–7" },
      summary:
        "Sketches the piecewise plot of $V_o$ vs. $(V_p - V_n)$ showing the steep **linear** region between two flat **saturation** rails ($\\pm V_{CC}$), lists the 3 inequality rules, and works a boxed Arabic-labeled example (`مثال`) proving the op-amp clips at $+15\\text{ V}$ (`+ve Sat.`).",
      givens: "Boxed example (`مثال`): $V_{CC} = +15\\text{ V}$, $V_{EE} = -15\\text{ V}$, $A_o = 10{,}000$, $V^+ = 2\\text{ V}$, $V^- = 1\\text{ V}$.",
      formulas: [
        { label: "Three Operating Regions", latex: "V_o = \\begin{cases} +V_{CC}, & A_o(V_p - V_n) > V_{CC} \\\\ A_o(V_p - V_n), & A_o|V_p - V_n| < V_{CC} \\\\ -V_{CC}, & A_o(V_p - V_n) < -V_{CC} \\end{cases}" }
      ],
      steps: [
        {
          heading: "1. Top Graph — Transfer C/Cs ($V_o$ vs. $V_p - V_n$)",
          body: "The horizontal axis is the differential input $(V_p - V_n)$ (same as $V^+ - V^-$); the vertical axis is output $V_o$, bounded at the top-right as $-V_{CC} \\le V_o \\le V_{CC}$. In the middle narrow strip, $V_o$ rises linearly with huge slope $A_o$. Beyond the dashed vertical knees ($\\pm V_{CC}/A_o$), the curve flattens completely into **`+ve Sat.`** (top right) and **`-ve Sat.`** (bottom left) because the op-amp cannot output more voltage than its own power supply!",
          math: "\\text{Linear window: } |V_p - V_n| < \\frac{V_{CC}}{A_o}"
        },
        {
          heading: "2. Middle Rules — Three Piecewise Inequalities",
          body: "The photo lists the three conditions with arrows to their labels: (1) `+ve Sat.` when $A_o(V_p - V_n) > V_{CC} \\Rightarrow V_o = V_{CC}$; (2) `-ve Sat.` when $A_o(V_p - V_n) < -V_{CC} \\Rightarrow V_o = -V_{CC}$; (3) `linear` when $A_o|V_p - V_n| < V_{CC} \\Rightarrow V_o = A_o(V_p - V_n)$.",
          math: "V_o \\in [-V_{CC},\\; +V_{CC}]"
        },
        {
          heading: "3. Bottom Worked Example (`مثال`) — Check Saturation!",
          body: "First compute the raw open-loop formula: $V_o = A(V^+ - V^-) = 10{,}000(2 - 1) = 10{,}000\\text{ V}$. Next, compare with the supply rails: **`but` max value $V_{CC} = 15$**. Since $10{,}000 > 15$, the output physically **clips** at $V_o = 15\\text{ V}$ (**`+ve Sat.`**).",
          math: "10{,}000(2 - 1) = 10{,}000\\text{ V} > 15\\text{ V} \\;\\Longrightarrow\\; V_o = +15\\text{ V}\\;(\\text{+ve Sat.})"
        }
      ],
      arabicNotes: [
        { arabic: "مثال", english: "Example (boxed worked problem)." }
      ],
      watchOuts: [
        "Without negative feedback, the linear window $|V^+ - V^-| < V_{CC}/A_o = 15/10{,}000 = 1.5\\text{ mV}$ is razor-thin! That's why open-loop op-amps saturate easily (comparators), while linear amplifiers & active filters ALWAYS use **negative feedback**."
      ],
      selfCheck: {
        question: "If $V^+ = 2\\text{ V}$ and $V^- = 2.001\\text{ V}$ with $A_o = 10{,}000$ and $\\pm 15\\text{ V}$ rails, what is $V_o$?",
        answer: "$V_o = 10{,}000(-0.001) = -10\\text{ V}$, which lies strictly inside $[-15, +15]\\text{ V}$ (**Linear region**)."
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [5, 6, 7],
        refOnly: false,
        slides: [
          { page: 5, label: "Op1 p.5", title: "Transfer Characteristics v_o vs. (v_P - v_N)", image: "assets/pages/lec-opamp1/page-05.jpg" },
          { page: 6, label: "Op1 p.6", title: "Dependent-Source Linear Model (R_I, A, R_O)", image: "assets/pages/lec-opamp1/page-06.jpg" },
          { page: 7, label: "Op1 p.7", title: "Ideal Op-Amp Assumptions (A→∞, R_I→∞, R_O→0)", image: "assets/pages/lec-opamp1/page-07.jpg" }
        ],
        lectureExtras: [
          "**Slides 5–7:** Show both the practical dependent-source op-amp circuit model ($R_I, A, R_O$) and the ideal limit."
        ]
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sec-filters/page-03.jpg",
      title: "Ideal Op-Amp Rules & [1] Inverting Amplifier ($V_o = -\\frac{R_2}{R_1}V_{\\text{in}}$)",
      tag: "Core Building Block",
      sheetRef: { unitId: "lec-opamp1", page: 11, label: "View Lec Op-Amp (1) Slide 11" },
      summary:
        "Top half lists the 4 **Ideal Op-Amp** rules ($A_o = \\infty \\implies V^+ = V^-$, $Z_{\\text{in}} = \\infty \\implies I^+ = I^- = 0$, $Z_{o/p} = 0$). Bottom half derives **`[1] Inverting Amplifier`** using KCL at node `①` (virtual ground) to obtain $V_o = -\\frac{R_2}{R_1}V_{\\text{in}}$.",
      givens: "Inverting amp schematic: $V^+$ grounded; $V_{\\text{in}}$ through $R_1$ to node `①` ($V^-$); feedback resistor $R_2$ from node `①` to output $V_o$.",
      formulas: [
        { label: "Ideal Op-Amp Rules", latex: "V^+ = V^-, \\qquad I^+ = I^- = 0, \\qquad Z_{\\text{in}} = \\infty, \\qquad Z_{o/p} = 0" },
        { label: "Inverting Amplifier Gain", latex: "\\frac{V_o}{V_{\\text{in}}} = -\\frac{R_2}{R_1}" }
      ],
      steps: [
        {
          heading: "1. Top Half — Why the Ideal Op-Amp Rules Follow Each Other",
          body: "First rule: **Open-loop gain $A_o = \\infty$** $\\implies$ since any finite linear output satisfies $V^+ - V^- = V_o/A_o$, dividing by $\\infty$ forces the boxed **virtual short** rule $V^+ = V^-$ (valid **only** under negative feedback!). Second rule: **$Z_{\\text{in}} = \\infty$** (drawn between $+$ and $-$ on the right mini-symbol) $\\implies$ no current can enter the input terminals: $I^+ = I^- = 0$. Third rule: **$Z_{o/p} = 0$** (acts as an ideal voltage source at the output, so load resistors won't pull $V_o$ down).",
          math: "V^+ - V^- = \\frac{V_o}{\\infty} = 0 \\;\\Rightarrow\\; V^+ = V^-, \\qquad I^+ = I^- = 0"
        },
        {
          heading: "2. Bottom Schematic — Identify Node ① (Virtual Ground)",
          body: "Because the $+$ terminal is tied directly to ground ($V^+ = 0$), the virtual short rule forces $V^+ = V^- = 0\\text{ V}$ (node `①` is called a **virtual ground** — it sits at $0\\text{ V}$ even though no wire connects it to ground!).",
          math: "V^+ = V^- = 0, \\qquad I^- = I^+ = 0"
        },
        {
          heading: "3. KCL at Node ① — Derive $V_o = -\\frac{R_2}{R_1}V_{\\text{in}}$",
          body: "Follow the arrows drawn on the schematic: $I_1$ enters node `①` from the left through $R_1$, while $I^-$ (into the op-amp) and $I_2$ (right through $R_2$) leave node `①`. Thus $I_1 = I^- + I_2$. Substitute Ohm's law and cross out $V^- = 0$ (written with small `0`s right above the crossed-out $V^-$ terms!): $\\frac{V_{\\text{in}} - 0}{R_1} = 0 + \\frac{0 - V_o}{R_2} \\implies \\frac{V_{\\text{in}}}{R_1} = -\\frac{V_o}{R_2}$. Multiply both sides by $-R_2$ to get $V_o = -\\frac{R_2}{R_1}V_{\\text{in}}$ (voltage gain $= -R_2/R_1$).",
          math: "\\frac{V_{\\text{in}}}{R_1} = -\\frac{V_o}{R_2} \\;\\Longrightarrow\\; \\frac{V_o}{V_{\\text{in}}} = -\\frac{R_2}{R_1}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "NEVER write KCL at the op-amp output node $V_o$! Its internal output current is unknown (supplied by the $\\pm V_{CC}$ rails). Always write KCL at input nodes ($V^-, V^+$) instead."
      ],
      selfCheck: {
        question: "What is the input resistance $R_{\\text{in}}$ seen by $V_{\\text{in}}$ in an inverting amplifier?",
        answer: "Because node $V^-$ is a virtual ground ($0\\text{ V}$), $R_{\\text{in}} = R_1$ (NOT $\\infty$ — finite $R_1$ loads the source!)."
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [11],
        refOnly: false,
        slides: [
          { page: 11, label: "Op1 p.11", title: "Inverting Amplifier Configuration", image: "assets/pages/lec-opamp1/page-11.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sec-filters/page-04.jpg",
      title: "Inverting $180^\\circ$ Waveform & [2] Non-Inverting Amplifier ($1 + \\frac{R_2}{R_1}$)",
      tag: "Core Building Block",
      sheetRef: { unitId: "lec-opamp1", page: 8, label: "View Lec Op-Amp (1) Slide 8" },
      summary:
        "Top half illustrates the $180^\\circ$ inverted sine output of the inverting amplifier (peak $-V_{\\max}\\frac{R_2}{R_1}$). Bottom half introduces **`[2] Non inverting amplifier`** and derives its positive gain $1 + \\frac{R_2}{R_1}$ via KCL at node `①`.",
      givens: "Non-inverting schematic: $V_{\\text{in}}$ wired straight to $V^+$; $R_1$ from node `①` ($V^-$) to GND; feedback $R_2$ from $V_{\\text{out}}$ back to node `①`.",
      formulas: [
        { label: "Non-Inverting Amplifier Gain", latex: "\\frac{V_o}{V_{\\text{in}}} = 1 + \\frac{R_2}{R_1}" }
      ],
      steps: [
        {
          heading: "1. Top Waveforms — Why the Minus Sign Means $180^\\circ$ Phase Shift",
          body: "When $V_{\\text{in}}$ goes **positive** to $+V_{\\max}$, the minus sign in $V_o = -\\frac{R_2}{R_1}V_{\\text{in}}$ flips $V_{\\text{out}}$ **negative** to $-V_{\\max}\\frac{R_2}{R_1}$ (and vice versa). The photo summarizes this right below: `there is a phase shift of 180° between i/p & o/p`.",
          math: "V_{\\text{in}} = +V_{\\max} \\;\\Longrightarrow\\; V_{\\text{out}} = -V_{\\max}\\frac{R_2}{R_1}\\;(180^\\circ\\text{ shift})"
        },
        {
          heading: "2. Bottom Schematic — Apply Ideal Rules to `[2] Non inverting amplifier`",
          body: "Because $V_{\\text{in}}$ connects directly to the $+$ input, $V^+ = V_{\\text{in}}$, and by virtual short **$V^+ = V^- = V_{\\text{in}}$** (NOT zero here!). Also $I^+ = I^- = 0$ — meaning the source $V_{\\text{in}}$ delivers **zero current** ($R_{\\text{in}} = \\infty$!).",
          math: "V^+ = V^- = V_{\\text{in}}, \\qquad I^+ = I^- = 0"
        },
        {
          heading: "3. KCL at Node ① — Notice All Arrows Point IN",
          body: "Follow the three arrows on the drawing: $I_1$ enters node `①` from ground through $R_1$, $I_2$ enters from $V_o$ through $R_2$, and $I^-$ points into the node (equals $0$). Summing entering currents: $I_1 + I_2 + I^- = 0 \\implies \\frac{0 - V^-}{R_1} + \\frac{V_o - V^-}{R_2} + 0 = 0$. Replace $V^- = V_{\\text{in}}$ and split the fraction: $-\\frac{V_{\\text{in}}}{R_1} + \\frac{V_o}{R_2} - \\frac{V_{\\text{in}}}{R_2} = 0$. Move the $V_{\\text{in}}$ terms right and multiply by $R_2$: **$V_o = V_{\\text{in}}(1 + \\frac{R_2}{R_1})$**.",
          math: "\\frac{V_o}{R_2} = V_{\\text{in}}\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right) \\;\\Longrightarrow\\; \\frac{V_o}{V_{\\text{in}}} = 1 + \\frac{R_2}{R_1}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Unlike the inverting amp ($R_{\\text{in}} = R_1$), a non-inverting amplifier draws zero current from the signal source ($R_{\\text{in}} = \\infty$ ideally) — perfect for reading high-impedance sensors or passive filters without loading them!"
      ],
      selfCheck: {
        question: "Can an ideal non-inverting amplifier ever have voltage gain less than $1$?",
        answer: "No — since $R_1, R_2 \\ge 0$, gain $1 + R_2/R_1 \\ge 1$ always (equals $1$ in the buffer limit $R_2=0, R_1=\\infty$)."
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [8],
        refOnly: false,
        slides: [
          { page: 8, label: "Op1 p.8", title: "Noninverting Amplifier (+ Gain & 0° Phase)", image: "assets/pages/lec-opamp1/page-08.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sec-filters/page-05.jpg",
      title: "Non-Inverting Waveform, [3] Buffer & [4] Summer Setup",
      tag: "Core Building Block",
      sheetRef: { unitId: "lec-opamp1", page: 12, label: "View Lec Op-Amp (1) Slide 12" },
      summary:
        "Top half shows the in-phase amplified sine wave for the non-inverting amp. Middle derives **`[3] Buffer / Volt. follower / unity gain amp.`** ($A_v = 1$). Bottom sets up KCL at virtual ground node `①` for a 3-input **`[4] Summer amplifier`**.",
      givens: "Buffer: $V_{\\text{in}}$ to $+$, $V_{\\text{out}}$ shorted straight back to $-$. Summer: $V_1, V_2, V_3$ via $R_1, R_2, R_3$ to node `①` ($V^-$), feedback $R_F$ to $V_{\\text{out}}$, $+$ grounded.",
      formulas: [
        { label: "Voltage Follower (Buffer)", latex: "V_{\\text{out}} = V^- = V^+ = V_{\\text{in}}, \\qquad A_v = 1" },
        { label: "Summer KCL at Node ① ($V^- = 0$)", latex: "\\frac{V_1 - V^-}{R_1} + \\frac{V_2 - V^-}{R_2} + \\frac{V_3 - V^-}{R_3} = \\frac{V^- - V_{\\text{out}}}{R_F}" }
      ],
      steps: [
        {
          heading: "1. Top Waveforms — Non-Inverting $0^\\circ$ Phase Shift",
          body: "Finishes the previous page: when $V_{\\text{in}}$ peaks positively at $V_m$, $V_{o/p}$ peaks positively at the exact same instant with height $V_m(1 + \\frac{R_2}{R_1})$ — **$0^\\circ$ phase shift** (in phase!).",
          math: "V_{\\text{in}} = +V_m \\;\\Longrightarrow\\; V_{o/p} = +V_m\\left(1 + \\frac{R_2}{R_1}\\right)"
        },
        {
          heading: "2. Middle — [3] Buffer (Voltage Follower / Unity Gain Amp)",
          body: "Shorting $V_{\\text{out}}$ directly to $V^-$ makes $V_{\\text{out}} = V^-$. With ideal rules ($I^- = I^+ = 0$ and $V^- = V^+ = V_{\\text{in}}$), we immediately get $V_{\\text{out}} = V_{\\text{in}}$, so $A_v = V_o/V_{\\text{in}} = 1$. **Why use an amp with gain $1$?** For **isolation**! It has $Z_{\\text{in}} = \\infty$ (draws zero current from Stage 1) and $Z_{\\text{out}} = 0$ (drives Stage 2 with zero voltage drop), letting cascaded filters multiply cleanly as $H_1(s)\\cdot H_2(s)$!",
          math: "A_v = 1, \\qquad Z_{\\text{in}} = \\infty, \\qquad Z_{\\text{out}} = 0"
        },
        {
          heading: "3. Bottom — [4] Summer Amplifier KCL Setup",
          body: "The 3 input branches ($V_1/R_1, V_2/R_2, V_3/R_3$) all meet at node `①` ($V^-$). Because $+$ is grounded, virtual ground forces $V^+ = V^- = 0$ and $I^- = I^+ = 0$. Writing KCL (currents in from left $=$ current out right through $R_F$): $\\frac{V_1 - V^-}{R_1} + \\frac{V_2 - V^-}{R_2} + \\frac{V_3 - V^-}{R_3} = \\frac{V^- - V_{\\text{out}}}{R_F}$. (Notice the small `0` written above $V_1$ is a slightly shifted cancel mark meant for $V^-$!) Continued on Page 6.",
          math: "\\frac{V_1}{R_1} + \\frac{V_2}{R_2} + \\frac{V_3}{R_3} = -\\frac{V_{\\text{out}}}{R_F}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Recall Sheet Op-Amp Q1 (`sec-opamp p.1`) places this exact `[3] Buffer` (`للعزل` = for isolation) between an RC LPF and CR HPF so the second filter doesn't load the first!",
        "Tiny writing slip on the bottom line: the `0` cancel mark sits near $V_1$ — it means cross out **$V^-$**, NOT $V_1$!"
      ],
      selfCheck: {
        question: "Why doesn't changing $V_2$ in an inverting summer affect the current coming from $V_1$?",
        answer: "Because the inverting node stays fixed at virtual ground ($0\\text{ V}$), isolating all input branches from each other!"
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [12],
        refOnly: false,
        slides: [
          { page: 12, label: "Op1 p.12", title: "Summing Amplifier (Weighted Adder Circuit)", image: "assets/pages/lec-opamp1/page-12.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sec-filters/page-06.jpg",
      title: "Summer Final Result & [5] Difference Amplifier via Superposition",
      tag: "Core Building Block",
      sheetRef: { unitId: "lec-opamp1", page: 13, label: "View Lec Op-Amp (1) Slides 13–16" },
      summary:
        "Top line finishes `[4] Summer` by solving for $V_o$. The rest of the page derives **`[5] differente amplifier`** (typo for `difference`) by splitting into two **Superposition** cases ($V_1$ only, then $V_2$ only) and adding $V_{\\text{out}} = V_{\\text{out}_1} + V_{\\text{out}_2}$.",
      givens: "Difference amp: $V_1$ through $R_1$ to $-$, feedback $R_F$; $V_2$ through $R_2$ to $+$, $R_3$ from $+$ to GND.",
      formulas: [
        { label: "Inverting Summer Output (Top Line)", latex: "V_o = -\\left(\\frac{R_F}{R_1}V_1 + \\frac{R_F}{R_2}V_2 + \\frac{R_F}{R_3}V_3\\right)" },
        { label: "Difference Amplifier Output (Bottom Line)", latex: "V_{\\text{out}} = -V_1\\frac{R_F}{R_1} + V_2\\frac{R_3}{R_3 + R_2}\\left(1 + \\frac{R_F}{R_1}\\right)" }
      ],
      steps: [
        {
          heading: "1. Top Line — Finish the Summing Amplifier",
          body: "Multiplying Page 5's bottom KCL equation by $-R_F$ gives the weighted inverting sum: $V_o = -\\left(\\frac{R_F}{R_1}V_1 + \\frac{R_F}{R_2}V_2 + \\frac{R_F}{R_3}V_3\\right)$. If $R_1 = R_2 = R_3 = R_F$, it outputs $-(V_1 + V_2 + V_3)$.",
          math: "V_o = -\\left(\\frac{R_F}{R_1}V_1 + \\frac{R_F}{R_2}V_2 + \\frac{R_F}{R_3}V_3\\right)"
        },
        {
          heading: "2. Why Use Superposition for `[5] Difference Amplifier`?",
          body: "Because the op-amp operates in its **linear** region, both inputs contribute independently! Turning one input off (grounding it) reduces the circuit to a block we **already solved** on Pages 3 & 4 — much faster than doing KCL from scratch.",
          math: "V_{\\text{out}} = V_{\\text{out}_1}\\big|_{V_2=0} + V_{\\text{out}_2}\\big|_{V_1=0}"
        },
        {
          heading: "3. Left Column — Case 1: $V_1$ Only ($V_2 = 0$)",
          body: "Ground $V_2$. Because $I^+ = 0$, NO current flows through $R_2$ or $R_3$, so zero voltage drops across them and $V^+ = 0\\text{ V}$. That reduces the circuit to a standard **inverting amp** (Page 3), giving $V_{\\text{out}_1} = -\\frac{R_F}{R_1}V_1$. (Note the handwritten slip: writes $V_{\\text{in}}$ instead of $V_1$ here, then fixes it to $V_1$ in the bottom sum!)",
          math: "V_{\\text{out}_1} = -\\frac{R_F}{R_1}V_1"
        },
        {
          heading: "4. Right Column — Case 2: $V_2$ Only ($V_1 = 0$)",
          body: "Ground $V_1$. Now the circuit is a **non-inverting amp** (Page 4) whose input is $V^+$, so $V_{\\text{out}_2} = V^+\\left(1 + \\frac{R_F}{R_1}\\right)$. And since $I^+ = 0$, $R_2$ and $R_3$ form a simple unloaded **voltage divider** fed by $V_2$: $V^+ = V_2\\frac{R_3}{R_3 + R_2}$.",
          math: "V_{\\text{out}_2} = V_2\\frac{R_3}{R_3 + R_2}\\left(1 + \\frac{R_F}{R_1}\\right)"
        },
        {
          heading: "5. Bottom Line — Add Both Contributions",
          body: "Summing $V_{\\text{out}_1} + V_{\\text{out}_2}$ gives the full difference-amp formula (notice a small crossed-out `V_out2` scribble right above the second term). When balanced so $\\frac{R_F}{R_1} = \\frac{R_3}{R_2}$, it simplifies cleanly to a pure subtractor $V_{\\text{out}} = \\frac{R_F}{R_1}(V_2 - V_1)$!",
          math: "V_{\\text{out}} = -V_1\\frac{R_F}{R_1} + V_2\\frac{R_3}{R_3 + R_2}\\left(1 + \\frac{R_F}{R_1}\\right)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Handwriting Slips on p.6:** Heading writes `differente amplifier`, and the left-column intermediate formula writes $V_{\\text{in}}$ instead of $V_1$ (fixed correctly to $V_1$ in the final bottom line!)."
      ],
      selfCheck: {
        question: "What resistor ratio makes the difference amplifier act as a pure differential subtractor $K(V_2 - V_1)$?",
        answer: "Set $\\frac{R_F}{R_1} = \\frac{R_3}{R_2}$ (so the common-mode gain cancels to $0$)."
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [13, 14, 15, 16],
        refOnly: false,
        slides: [
          { page: 13, label: "Op1 p.13", title: "Difference (Differential) Amplifier", image: "assets/pages/lec-opamp1/page-13.jpg" },
          { page: 14, label: "Op1 p.14", title: "Difference Amp Node Equations", image: "assets/pages/lec-opamp1/page-14.jpg" },
          { page: 15, label: "Op1 p.15", title: "Balanced Subtractor Condition", image: "assets/pages/lec-opamp1/page-15.jpg" },
          { page: 16, label: "Op1 p.16", title: "Basic Op-Amp Building Blocks Header", image: "assets/pages/lec-opamp1/page-16.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sec-filters/page-07.jpg",
      title: "Effects of Finite Op-Amp Gain $A$ & Output Resistance $R_o$ (Non-Inverting)",
      tag: "Non-Ideal Op-Amp",
      sheetRef: { unitId: "lec-opamp1", page: 9, label: "View Lec Op-Amp (1) Slides 9–10" },
      summary:
        "Replaces the ideal op-amp inside a non-inverting amplifier with a dependent source $A(V_p - V_n)$ in series with output resistance $R_o$, derives the exact output $V_o$, then neglects $R_o$ (`بإهمال R_o`) to obtain $V_o = \\frac{K}{1 + K/A}V_s$ with $K = 1 + R_1/R_2$.",
      givens: "Inside op-amp triangle: dependent source $A(V_p - V_n)$ in series with $R_o$; $V_s$ at $+$; feedback $R_1$ ($V_o$ to $-$) and $R_2$ ($-$ to GND). Notice $R_1$ and $R_2$ are SWAPPED compared to Page 4!",
      formulas: [
        { label: "Exact Finite-$A$, Finite-$R_o$ Output", latex: "V_o = \\frac{A(R_1 + R_2)}{R_o + (R_1 + R_2) + AR_2}\\,V_s" },
        { label: "Neglecting $R_o$ (`بإهمال R_o`)", latex: "V_o = \\frac{K}{1 + K/A}\\,V_s, \\qquad K = 1 + \\frac{R_1}{R_2}" }
      ],
      steps: [
        {
          heading: "1. Line 1 — Output Voltage Divider (With $R_o$)",
          body: "Look inside the triangle: the dependent source $A(V_p - V_n)$ drives three series resistors: $R_o$ (inside op-amp), $R_1$, and $R_2$ (to ground) — because $I^- = 0$, NO current branches off into the $-$ input! Thus $V_o$ (across $R_1 + R_2$) is simply a voltage divider: $V_o = A(V_p - V_n)\\cdot\\frac{R_1 + R_2}{R_1 + R_2 + R_o}$.",
          math: "V_o = A(V_p - V_n)\\cdot\\frac{R_1 + R_2}{R_1 + R_2 + R_o}"
        },
        {
          heading: "2. Line 2 — Substitute $V_p = V_s$ and $V_n = V_o\\frac{R_2}{R_1 + R_2}$",
          body: "Since $I^- = 0$, $R_1$ and $R_2$ also form a clean voltage divider from $V_o$ to ground, giving the feedback voltage $V_n = V_o\\frac{R_2}{R_1 + R_2}$. Notice **we cannot assume $V_p = V_n$ anymore** because $A$ is finite!",
          math: "V_o = A\\left(V_s - V_o\\frac{R_2}{R_1 + R_2}\\right)\\left(\\frac{R_1 + R_2}{R_1 + R_2 + R_o}\\right)"
        },
        {
          heading: "3. Line 3 — Collect All $V_o$ Terms on the Left",
          body: "Multiply through by $(R_1 + R_2 + R_o)$: $V_o(R_o + R_1 + R_2) = A(R_1 + R_2)V_s - AR_2 V_o$ (notice $(R_1+R_2)$ cancels cleanly in the $V_o$ term!). Move $-AR_2 V_o$ left and divide to isolate $V_o$: $V_o = \\frac{A(R_1 + R_2)}{R_o + (R_1 + R_2) + AR_2}V_s$.",
          math: "V_o = \\frac{A(R_1 + R_2)}{R_o + (R_1 + R_2) + AR_2}\\,V_s"
        },
        {
          heading: "4. Bottom Lines — Neglect $R_o$ (`بإهمال R_o`) & Define $K$",
          body: "Set $R_o = 0$, then **divide both numerator and denominator by $AR_2$**. Why divide by $AR_2$? To make the ideal gain $K = \\frac{R_1 + R_2}{R_2} = 1 + \\frac{R_1}{R_2}$ pop right out on top and $+1$ on the bottom: $V_o = \\frac{K}{1 + K/A}V_s$. As $A \\to \\infty$, $K/A \\to 0$ and we recover ideal gain $K$!",
          math: "V_o = \\frac{\\frac{R_1 + R_2}{R_2}}{\\frac{R_1 + R_2}{AR_2} + 1}V_s = \\frac{K}{1 + K/A}V_s, \\qquad K = 1 + \\frac{R_1}{R_2}"
        }
      ],
      arabicNotes: [
        { arabic: "بإهمال R_o", english: "Neglecting output resistance $R_o$ ($R_o \\to 0$)." }
      ],
      watchOuts: [
        "**Resistor Label Swap Alert!** On Page 7 (matching `Op-Amp (1)` Slide 10 / Thomas & Rosa), the **feedback** resistor is labeled **$R_1$** and the **ground** resistor is **$R_2$**, giving $K = 1 + R_1/R_2$ — swapped relative to Page 4's $1 + R_2/R_1$! Always trace which resistor goes to ground vs. output before plugging in."
      ],
      selfCheck: {
        question: "If ideal closed-loop gain $K = 100$ and open-loop gain $A = 10^4$, what is the actual gain?",
        answer: "$\\frac{100}{1 + 100/10000} = \\frac{100}{1.01} \\approx 99.01$ ($\\sim 1\\%$ gain error)."
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [9, 10],
        refOnly: false,
        slides: [
          { page: 9, label: "Op1 p.9", title: "Effects of Finite Op-Amp Gain A", image: "assets/pages/lec-opamp1/page-09.jpg" },
          { page: 10, label: "Op1 p.10", title: "Deriving V_o = K/(1 + K/A) V_s", image: "assets/pages/lec-opamp1/page-10.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sec-filters/page-08.jpg",
      title: "General $s$-Domain Op-Amp Transfer Functions ($-Z_2/Z_1$ and $1 + Z_2/Z_1$)",
      tag: "s-Domain Theory",
      sheetRef: { unitId: "lec-opamp1", page: 17, label: "View Lec Op-Amp (1) Slides 17–19" },
      summary:
        "Generalizes the resistive amplifier formulas from Pages 3–4 into arbitrary $s$-domain impedance blocks $Z_1(s)$ and $Z_2(s)$ so we can build active filters immediately: `[1] inverting` gives $-Z_2(s)/Z_1(s)$ and `[2] non inverting` gives $1 + Z_2(s)/Z_1(s)$.",
      givens: "Zero-initial-condition $s$-domain impedances $Z_1(s)$ and feedback $Z_2(s)$ connected around an ideal op-amp.",
      formulas: [
        { label: "[1] Inverting $s$-Domain Block", latex: "T_v = H_v(s) = \\frac{V_2(s)}{V_1(s)} = -\\frac{Z_2(s)}{Z_1(s)}" },
        { label: "[2] Non-Inverting $s$-Domain Block", latex: "\\frac{V_2}{V_1} = 1 + \\frac{Z_2(s)}{Z_1(s)}" }
      ],
      steps: [
        {
          heading: "1. [1] Inverting — Replace $R_1, R_2$ with $Z_1(s), Z_2(s)$",
          body: "In the Laplace ($s$) domain with **zero initial conditions**, capacitors ($1/sC$) and inductors ($sL$) obey generalized Ohm's law $V(s) = Z(s)I(s)$ just like resistors! So Page 3's KCL derivation repeats identically with $Z_1(s)$ and $Z_2(s)$, giving the universal shortcut $T_v = H_v(s) = \\frac{V_2(s)}{V_1(s)} = -\\frac{Z_2(s)}{Z_1(s)}$.",
          math: "R_1 \\to Z_1(s),\\; R_2 \\to Z_2(s) \\;\\Longrightarrow\\; H_v(s) = -\\frac{Z_2(s)}{Z_1(s)}"
        },
        {
          heading: "2. [2] Non-Inverting — Same Replacement",
          body: "Similarly, placing $Z_1(s)$ from $-$ to ground and $Z_2(s)$ as feedback from output $V_2$ to $-$ (with input $V_1$ on $+$) gives $\\frac{V_2}{V_1} = 1 + \\frac{Z_2(s)}{Z_1(s)}$. Note that if you need **gain $< 1$** (like attenuation in a stopband!), use the **inverting** topology because $|1 + Z_2/Z_1|$ can never drop below $1$ for pure resistors!",
          math: "\\frac{V_2(s)}{V_1(s)} = 1 + \\frac{Z_2(s)}{Z_1(s)}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "These shortcuts ($-Z_2/Z_1$ and $1+Z_2/Z_1$) are **ONLY valid for zero initial energy** ($v_C(0)=0, i_L(0)=0$). If a capacitor has initial voltage $V_0 \\ne 0$, add its $s$-domain initial-condition source and run full nodal KCL at $V^-$!"
      ],
      selfCheck: {
        question: "If $Z_1(s) = R_1$ and $Z_2(s) = R_2 \\parallel \\frac{1}{sC}$, what filter type does $-Z_2/Z_1$ realize?",
        answer: "At DC ($s=0$), $Z_2 = R_2$; as $s\\to\\infty$, $Z_2 \\to 0 \\implies$ **Active 1st-Order Inverting Low-Pass Filter**!"
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [17, 18, 19],
        refOnly: false,
        slides: [
          { page: 17, label: "Op1 p.17", title: "Node-Voltage Analysis Steps with Op-Amps", image: "assets/pages/lec-opamp1/page-17.jpg" },
          { page: 18, label: "Op1 p.18", title: "Inverting Block H(s) = -Z_2(s)/Z_1(s)", image: "assets/pages/lec-opamp1/page-18.jpg" },
          { page: 19, label: "Op1 p.19", title: "Noninverting Block H(s) = 1 + Z_2(s)/Z_1(s)", image: "assets/pages/lec-opamp1/page-19.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/sec-filters/page-09.jpg",
      title: "Fig. 10–38 (1/2) — 1st-Order Inverting Active LPF $V_O(s)$ & Step Setup",
      tag: "Worked Problem",
      sheetRef: { unitId: "lec-opamp1", page: 20, label: "View Lec Op-Amp (1) Slides 20–23" },
      summary:
        "Solves part **(a)** of Thomas & Rosa Fig. 10–38 (`Transfer function & node volt. analysis`): finds $Z_F = R_2 \\parallel \\frac{1}{sC}$ and puts $V_o(s)$ into standard monic-pole form $\\frac{-1/(R_1C)}{s + 1/(R_2C)}V_s(s)$, then starts part **(b)** with step input $V_s(s) = V_A/s$.",
      givens: "Printed Figure 10–38 (redrawn right): inverting op-amp with $Z_1 = R_1$ and feedback $Z_F = R_2 \\parallel \\frac{1}{sC}$, zero initial state.",
      formulas: [
        { label: "Feedback Impedance & Transfer Function (Part a)", latex: "Z_F = R_2 \\parallel \\frac{1}{sC} = \\frac{R_2}{1 + R_2 C s} \\;\\Longrightarrow\\; V_o(s) = \\frac{-\\frac{1}{R_1 C}}{s + \\frac{1}{R_2 C}}\\,V_s(s)" },
        { label: "Step Input Substitution (Part b Start)", latex: "V_s(s) = \\frac{V_A}{s} \\;\\Longrightarrow\\; V_o(s) = \\frac{-V_A}{s}\\cdot\\frac{\\frac{1}{R_1 C}}{s + \\frac{1}{R_2 C}}" }
      ],
      steps: [
        {
          heading: "1. Part (a) — Compute Parallel Feedback $Z_F$ and $Z_1$",
          body: "In the redrawn diagram on the right, the parallel combo of $R_2$ and $1/(sC)$ is labeled $Z_F$. Product-over-sum gives $\\frac{R_2/(sC)}{R_2 + 1/(sC)}$, and multiplying top and bottom by $sC$ clears the nested fraction to $Z_F = \\frac{R_2}{1 + R_2 s C}$. Input impedance is simply $Z_1 = R_1$.",
          math: "Z_F = \\frac{R_2}{1 + R_2 s C}, \\qquad Z_1 = R_1"
        },
        {
          heading: "2. Part (a) — Apply $-Z_F/Z_1$ and Normalize to $(s + a)$ Form",
          body: "Using Page 8's inverting shortcut: $\\frac{V_o}{V_s} = H_v(s) = -\\frac{Z_F}{R_1} = \\frac{-R_2}{R_1(1 + R_2 s C)}$. **Why divide top and bottom by $R_2 C$?** So the coefficient of $s$ becomes **$1$** (standard Laplace form $\\frac{K}{s + a}$ where you can read the pole $s = -a = -1/(R_2 C)$ straight off and do inverse Laplace immediately!). Dividing numerator $-R_2/R_1$ by $R_2 C$ cancels $R_2$ to leave $-1/(R_1 C)$.",
          math: "V_o(s) = \\frac{-\\frac{1}{R_1 C}}{s + \\frac{1}{R_2 C}}\\,V_s(s)"
        },
        {
          heading: "3. Part (b) — Plug In Step Input $v_s(t) = V_A u(t)$",
          body: "The Laplace transform of a step of amplitude $V_A$ is $V_s(s) = \\frac{V_A}{s}$. Substituting into part (a) yields $V_o(s) = \\frac{-V_A}{s}\\cdot\\frac{1/(R_1 C)}{s + 1/(R_2 C)}$, ready for partial fractions on Page 10!",
          math: "V_o(s) = \\frac{-V_A}{s}\\cdot\\frac{\\frac{1}{R_1 C}}{s + \\frac{1}{R_2 C}}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Scan Artifact:** The very bottom strip of `page-09.jpg` accidentally shows the bottom line of Page 6 (`V_out = V_out1 + V_out2 = ...`) peeking out underneath the sheet! Ignore it — Fig. 10–38 ends cleanly at $V_o(s) = \\frac{-V_A}{s}\\frac{1/(R_1 C)}{s + 1/(R_2 C)}$."
      ],
      selfCheck: {
        question: "What is the DC gain of this circuit in terms of $R_1, R_2$?",
        answer: "Set $s=0$: $H_v(0) = -\\frac{1/(R_1 C)}{1/(R_2 C)} = -\\frac{R_2}{R_1}$."
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [20, 21, 22, 23],
        refOnly: false,
        slides: [
          { page: 20, label: "Op1 p.20", title: "Example Problem: Fig. 10–38 Zero-State V_O(s)", image: "assets/pages/lec-opamp1/page-20.jpg" },
          { page: 21, label: "Op1 p.21", title: "Node-Voltage Setup at Inverting Node", image: "assets/pages/lec-opamp1/page-21.jpg" },
          { page: 22, label: "Op1 p.22", title: "Virtual Ground V_N(s) = V_C(s) = 0", image: "assets/pages/lec-opamp1/page-22.jpg" },
          { page: 23, label: "Op1 p.23", title: "Step Response v_O(t) = -(V_A R_2/R_1)(1 - e^{-t/R₂C})u(t)", image: "assets/pages/lec-opamp1/page-23.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/sec-filters/page-10.jpg",
      title: "Fig. 10–38 (2/2) — Partial Fractions, Step Response $v_o(t)$ & Design",
      tag: "Worked Problem",
      sheetRef: { unitId: "lec-opamp1", page: 29, label: "View Lec Op-Amp (1) Slides 29–33" },
      summary:
        "Substitutes $a = 1/(R_2 C)$, performs partial fractions on $\\frac{1}{s(s+a)}$ to invert into $v_o(t) = -\\frac{V_A R_2}{R_1}(1 - e^{-t/(R_2 C)})u(t)$, then completes **(c)** choosing $R_2 = 100\\text{ k}\\Omega$, $R_1 = 1\\text{ k}\\Omega$, $C = 0.001\\,\\mu\\text{F}$ ($1\\text{ nF}$).",
      givens: "Part (c) specs: max (DC) gain $= -100$, pole at $s = -10\\text{ krad/s}$ ($10^4\\text{ rad/s}$).",
      formulas: [
        { label: "Step Response (Part b)", latex: "v_o(t) = -\\frac{V_A R_2}{R_1}\\left(1 - e^{-t/(R_2 C)}\\right)u(t)" },
        { label: "Design Values (Part c)", latex: "R_2 = 100\\text{ k}\\Omega, \\qquad R_1 = 1\\text{ k}\\Omega, \\qquad C = 0.001\\,\\mu\\text{F}\\;(1\\text{ nF})" }
      ],
      steps: [
        {
          heading: "1. Lines 1–3 — Define $a = 1/(R_2 C)$ & Do Partial Fractions",
          body: "Introducing shorthand $a = \\frac{1}{R_2 C}$ keeps the algebra clean: $V_o(s) = -\\frac{V_A}{R_1 C}\\left(\\frac{1}{s(s+a)}\\right)$. Decomposing the circled factor via partial fractions: residue at $s=0$ is $1/a$, and residue at $s=-a$ is $-1/a$, so $\\frac{1}{s(s+a)} = \\frac{1/a}{s} - \\frac{1/a}{s+a}$.",
          math: "\\frac{1}{s(s+a)} = \\frac{1/a}{s} - \\frac{1/a}{s+a}, \\qquad \\frac{1}{a} = R_2 C"
        },
        {
          heading: "2. Lines 4–5 — Cancel $C$ & Take Inverse Laplace",
          body: "Substitute $1/a = R_2 C$: the $C$ in the numerator **cancels** the $C$ in $R_1 C$ (shown slashed out on the page!), leaving DC amplitude $-\\frac{V_A R_2}{R_1}$. Inverting $\\frac{1}{s} \\to u(t)$ and $\\frac{1}{s + 1/(R_2 C)} \\to e^{-t/(R_2 C)}u(t)$ gives $v_o(t) = -\\frac{V_A R_2}{R_1}\\left(1 - e^{-t/(R_2 C)}\\right)u(t)$. Physical sanity check: at $t=0$, $v_o(0) = 0$; as $t\\to\\infty$, $v_o(\\infty) = -\\frac{V_A R_2}{R_1}$ (matches DC gain times $V_A$!).",
          math: "v_o(t) = -\\frac{V_A R_2}{R_1}\\left(1 - e^{-t/(R_2 C)}\\right)u(t)"
        },
        {
          heading: "3. Part (c) — Gain Condition Then Pole Condition",
          body: "Why satisfy the **gain** condition first? Because $R_2$ appears in **both** gain ($-R_2/R_1 = -100$) and pole ($1/(R_2 C) = 10^4$), while $C$ appears **only** in the pole! Pick a practical resistor $R_2 = 100\\text{ k}\\Omega \\implies R_1 = 1\\text{ k}\\Omega$. Then solve the pole condition: $C = \\frac{1}{R_2 \\cdot 10^4} = \\frac{1}{10^5 \\cdot 10^4} = 10^{-9}\\text{ F} = 0.001\\,\\mu\\text{F}$ ($1\\text{ nF}$).",
          math: "R_2 = 100\\text{ k}\\Omega, \\quad R_1 = 1\\text{ k}\\Omega, \\quad C = \\frac{1}{(100\\times 10^3)(10^4)} = 0.001\\,\\mu\\text{F}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice on Lecture Slides 29–33 (`Op-Amp (1)`), two extra synthesis exercises appear: synthesizing $v_2(t) = (1 - e^{-1000t})u(t)$ and a non-inverting amplifier + RC divider cascade!"
      ],
      selfCheck: {
        question: "Why does $R_2$ control BOTH the DC gain AND the cutoff frequency $\\omega_c = 1/(R_2 C)$?",
        answer: "In this inverting LPF, feedback resistance $R_2$ sets DC gain ($-R_2/R_1$) and feedback time constant ($R_2C$): pick $R_2/R_1$ first for gain, then $C$ sets $\\omega_c$!"
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [29, 30, 31, 32, 33],
        refOnly: false,
        slides: [
          { page: 29, label: "Op1 p.29", title: "Lecture Extra: Step Response Design Exercise", image: "assets/pages/lec-opamp1/page-29.jpg" },
          { page: 30, label: "Op1 p.30", title: "Solution: H(s) = 1000/(s+1000)", image: "assets/pages/lec-opamp1/page-30.jpg" },
          { page: 31, label: "Op1 p.31", title: "Lecture Extra: Noninverting Amp + RC Divider", image: "assets/pages/lec-opamp1/page-31.jpg" },
          { page: 32, label: "Op1 p.32", title: "Stage Gain K & Cascade Transfer Function T(s)", image: "assets/pages/lec-opamp1/page-32.jpg" },
          { page: 33, label: "Op1 p.33", title: "Inverse Laplace Step Response of Cascade", image: "assets/pages/lec-opamp1/page-33.jpg" }
        ],
        lectureExtras: [
          "**Lecture Extras (Slides 29–33):** Cover inverse design from desired step waveform $v_2(t) = (1 - e^{-1000t})u(t)$ and a non-inverting op-amp cascaded into an RC divider."
        ]
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/sec-filters/page-11.jpg",
      title: "Fig. 11–11 — 2nd-Order Inverting Band-Pass Filter ($Z_{\\text{DP}}$ & $T_V(s)$)",
      tag: "Worked Problem",
      sheetRef: { unitId: "lec-opamp1", page: 24, label: "View Lec Op-Amp (1) Slides 24–28" },
      summary:
        "Solves Thomas & Rosa Fig. 11–11: computes series input $Z_1(s)$ (which equals driving-point impedance $Z_{\\text{DP}}$!), parallel feedback $Z_2(s)$ using admittances, forms $T_V(s) = \\frac{-R_2 C_1 s}{(R_1 C_1 s + 1)(R_2 C_2 s + 1)}$, and solves $C_1 = 0.05\\,\\mu\\text{F}$, $C_2 = 0.01\\,\\mu\\text{F}$.",
      givens: "Printed Figure 11–11: input series $R_1 + \\frac{1}{C_1 s}$; feedback parallel $R_2 \\parallel \\frac{1}{C_2 s}$; poles $p_1 = -1000\\text{ rad/s}$, $p_2 = -5000\\text{ rad/s}$; $R_1 = R_2 = 20\\text{ k}\\Omega$.",
      formulas: [
        { label: "Driving-Point Impedance & Transfer Function", latex: "Z_{\\text{DP}}(s) = Z_1(s) = R_1 + \\frac{1}{C_1 s}, \\qquad T_V(s) = \\frac{-R_2 C_1 s}{(R_1 C_1 s + 1)(R_2 C_2 s + 1)}" },
        { label: "Required Capacitors", latex: "C_1 = \\frac{1}{1000(20\\text{ k})} = 0.05\\,\\mu\\text{F}, \\qquad C_2 = \\frac{1}{5000(20\\text{ k})} = 0.01\\,\\mu\\text{F}" }
      ],
      steps: [
        {
          heading: "1. Compute $Z_1(s)$ (Also Equals $Z_{\\text{DP}}(s)$!) & $Z_2(s)$",
          body: "Series input branch: $Z_1(s) = R_1 + \\frac{1}{C_1 s} = \\frac{R_1 C_1 s + 1}{C_1 s}$. Because the inverting node is a **virtual ground ($0\\text{ V}$)**, $V_1(s)$ sees ONLY $Z_1(s)$ — so $Z_{\\text{DP}}(s) = Z_1(s)$! For parallel feedback $Z_2(s)$, the photo uses the fast admittance trick: add admittances in the denominator ($\\frac{1}{R_2} + C_2 s$) and take the reciprocal, giving $\\frac{R_2}{R_2 C_2 s + 1}$.",
          math: "Z_1 = \\frac{R_1 C_1 s + 1}{C_1 s}, \\qquad Z_2 = \\frac{1}{\\frac{1}{R_2} + C_2 s} = \\frac{R_2}{R_2 C_2 s + 1}"
        },
        {
          heading: "2. Form $T_V(s) = -Z_2/Z_1$ (Notice Why It's a Band-Pass Filter!)",
          body: "Flip $Z_1$ and multiply by $-Z_2$: $T_V(s) = \\frac{-R_2 C_1 s}{(R_1 C_1 s + 1)(R_2 C_2 s + 1)}$. Check endpoints: at DC ($s=0$), numerator $s = 0 \\implies T_V(0) = 0$ ($C_1$ blocks DC!); at high $\\omega$ ($s\\to\\infty$), denominator grows as $s^2$ vs. numerator $s \\implies T_V(\\infty) = 0$ ($C_2$ shorts feedback!). Thus it passes only the **midband** — a **Band-Pass Filter**!",
          math: "T_V(s) = \\frac{-R_2 C_1 s}{(R_1 C_1 s + 1)(R_2 C_2 s + 1)}"
        },
        {
          heading: "3. Set Poles to $-1000$ and $-5000\\text{ rad/s}$ & Solve $C_1, C_2$",
          body: "Setting each denominator factor to zero gives the two real poles: $p_1 = -\\frac{1}{R_1 C_1} = -1000$ and $p_2 = -\\frac{1}{R_2 C_2} = -5000$. Plugging in $R_1 = R_2 = 20\\times 10^3\\,\\Omega$ (shown with small downward arrows on the photo): $C_1 = \\frac{1}{(1000)(20\\times 10^3)} = 0.05\\,\\mu\\text{F}$ and $C_2 = \\frac{1}{(5000)(20\\times 10^3)} = 0.01\\,\\mu\\text{F}$.",
          math: "C_1 = 0.05\\,\\mu\\text{F}, \\qquad C_2 = 0.01\\,\\mu\\text{F}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Omission Flag on p.11:** Fig. 11–11 explicitly asks to *'Find the driving-point impedance seen by the voltage source'*. The TA computes $Z_1(s) = R_1 + \\frac{1}{C_1 s}$ correctly, **but forgets to label it $Z_{\\text{DP}}(s) = Z_1(s)$**! Don't forget that label on your exam."
      ],
      selfCheck: {
        question: "Does swapping $C_1 = 0.01\\,\\mu\\text{F}$ and $C_2 = 0.05\\,\\mu\\text{F}$ still give the exact same pole locations $-1000, -5000$?",
        answer: "Yes, the denominator poles stay identical — only the numerator factor $-R_2 C_1$ (midband gain) scales down by $5\\times$!"
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [24, 25, 26, 27, 28],
        refOnly: false,
        slides: [
          { page: 24, label: "Op1 p.24", title: "Example Problem: Fig. 11–11 Driving-Point Z & T_V(s)", image: "assets/pages/lec-opamp1/page-24.jpg" },
          { page: 25, label: "Op1 p.25", title: "Derivation of Z_1(s) and Z_2(s)", image: "assets/pages/lec-opamp1/page-25.jpg" },
          { page: 26, label: "Op1 p.26", title: "Lecture Step Example (R₁=10, R₂=100, C₁=C₂=0.1 μF)", image: "assets/pages/lec-opamp1/page-26.jpg" },
          { page: 28, label: "Op1 p.28", title: "Step Response v_2(t) = (10/9)(-e^{-100t}+e^{-1000t})u(t)", image: "assets/pages/lec-opamp1/page-28.jpg" }
        ],
        lectureExtras: [
          "**Lecture Extra (Slides 26–28):** Solves the step response of this exact Fig. 11–11 BPF with $R_1=10\\,\\Omega, R_2=100\\,\\Omega, C_1=C_2=0.1\\,\\mu\\text{F} \\implies v_2(t) = \\frac{10}{9}(-e^{-100t} + e^{-1000t})u(t)\\text{ V}$."
        ]
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/sec-filters/page-12.jpg",
      title: "Fig. 12–7 (1/2) — Active Inverting LPF Transfer Verification",
      tag: "Active Filter Design",
      sheetRef: { unitId: "lec-opamp1", page: 34, label: "View Lec Op-Amp (1) Slides 34–39" },
      summary:
        "Solves part **(a)** of Thomas & Rosa Fig. 12–7: derives $T(s) = -\\frac{R_2}{R_1}\\cdot\\frac{1}{R_2 C_2 s + 1}$ for the inverting active RC circuit and evaluates $T(0)$ and $T(\\infty)$ to prove it is a **low-pass filter** (`low pass fitelr` typo!).",
      givens: "Printed Figure 12–7: inverting op-amp with $Z_1 = R_1$ and feedback $Z_2 = R_2 \\parallel \\frac{1}{C_2 s}$. Part (b) (slightly clipped at top): passband gain $-4$, cutoff $100\\text{ rad/s}$.",
      formulas: [
        { label: "Active LPF Transfer Function", latex: "T(s) = -\\frac{R_2}{R_1}\\cdot\\frac{1}{R_2 C_2 s + 1}" },
        { label: "Endpoint Limits", latex: "T(0) = -\\frac{R_2}{R_1}, \\qquad T(\\infty) = 0" }
      ],
      steps: [
        {
          heading: "1. Identify Topology & Write $Z_1, Z_2$",
          body: "The circuit is an **inverting op-amp** (`* inverting amp.`), so $T(s) = -\\frac{Z_2}{Z_1}$. Input impedance is $Z_1 = R_1$. Feedback $Z_2$ puts $R_2$ and $1/(C_2 s)$ in parallel — using admittance addition gives $Z_2 = \\frac{1}{1/R_2 + C_2 s} = \\frac{R_2}{R_2 C_2 s + 1}$.",
          math: "Z_1 = R_1, \\qquad Z_2 = \\frac{R_2}{R_2 C_2 s + 1}"
        },
        {
          heading: "2. Factor Out DC Gain $-\\frac{R_2}{R_1}$",
          body: "Dividing $-Z_2$ by $Z_1$ and factoring out $-\\frac{R_2}{R_1}$ cleanly separates the **passband gain** ($-R_2/R_1$) from the **low-pass frequency factor** $\\frac{1}{R_2 C_2 s + 1}$ (where you can immediately read the cutoff frequency $\\omega_c = \\frac{1}{R_2 C_2}$!).",
          math: "T(s) = -\\frac{R_2}{R_1}\\cdot\\frac{1}{R_2 C_2 s + 1}"
        },
        {
          heading: "3. Check $T(0)$ and $T(\\infty)$ to Prove LPF",
          body: "Plug in $s = 0$ (DC): $T(0) = -\\frac{R_2}{R_1}$ (full passband gain, because capacitor $C_2$ acts open!). Plug in $s \\to \\infty$: $T(\\infty) = 0$ (complete attenuation, because $C_2$ shorts feedback $Z_2 \\to 0$!). That proves it is a **1st-order Active Low-Pass Filter**.",
          math: "T(0) = -\\frac{R_2}{R_1}, \\qquad T(\\infty) = 0 \\;\\Longrightarrow\\; \\text{Active LPF}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Minor spelling slip at the bottom of the page: writes `low pass fitelr` instead of `low pass filter`."
      ],
      selfCheck: {
        question: "Why do active filters avoid inductors unlike passive RLC filters (Lecture Slide 35)?",
        answer: "Inductors are bulky, heavy, expensive, and non-ideal at audio frequencies; active RC op-amp filters realize the same poles compactly and can provide passband gain $> 1$!"
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [34, 35, 36, 37, 38, 39],
        refOnly: false,
        slides: [
          { page: 34, label: "Op1 p.34", title: "Active Filters Motivation", image: "assets/pages/lec-opamp1/page-34.jpg" },
          { page: 36, label: "Op1 p.36", title: "Inverting Active LPF Derivation", image: "assets/pages/lec-opamp1/page-36.jpg" },
          { page: 38, label: "Op1 p.38", title: "Design Active LPF (Gain -4, ω_c = 100 rad/s)", image: "assets/pages/lec-opamp1/page-38.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 13,
      image: "assets/pages/sec-filters/page-13.jpg",
      title: "Fig. 12–7 (2/2) — LPF Design ($-4, \\omega_c=100$) + Active HPF Extras",
      tag: "Active Filter Design",
      sheetRef: { unitId: "lec-opamp1", page: 40, label: "View Lec Op-Amp (1) Slides 40–48" },
      summary:
        "Completes part **(b)** of Fig. 12–7 (`gain const.`): imposes $|T(0)| = R_2/R_1 = 4$ and $\\omega_c = 1/(R_2 C_2) = 100\\text{ rad/s}$, picks $R_1 = 10\\text{ k}\\Omega$, and solves $R_2 = 40\\text{ k}\\Omega$, $C_2 = 0.25\\,\\mu\\text{F}$. Paired with Lecture Extras on **positive-gain LPF ($+4$)** and **Active High-Pass Filters**!",
      givens: "$|T(0)| = R_2/R_1 = 4$ (passband gain $-4$), $\\omega_c = \\frac{1}{R_2 C_2} = 100\\text{ rad/s}$.",
      formulas: [
        { label: "LPF Design Choices ($R_1 = 10\\text{ k}\\Omega$)", latex: "R_2 = 4 R_1 = 40\\text{ k}\\Omega, \\qquad C_2 = \\frac{1}{\\omega_c R_2} = \\frac{1}{100(40\\times 10^3)} = 0.25\\,\\mu\\text{F}" },
        { label: "Lecture Extra — Inverting Active HPF (Slides 46–48)", latex: "Z_1 = R_1 + \\frac{1}{sC},\\; Z_2 = R_2 \\;\\Longrightarrow\\; T(s) = -\\frac{R_2}{R_1}\\cdot\\frac{s}{s + \\frac{1}{R_1 C}}" }
      ],
      steps: [
        {
          heading: "1. Lines 1–2 — Write Both Design Constraints",
          body: "From Page 12's transfer function $T(s) = -\\frac{R_2}{R_1}\\frac{1}{R_2 C_2 s + 1}$: (1) passband gain constraint $|T(0)| = \\frac{R_2}{R_1} = 4$; (2) cutoff frequency constraint $\\omega_c = \\frac{1}{R_2 C_2} = 100\\text{ rad/s}$ (this is where the denominator magnitude $\\sqrt{1 + (\\omega_c R_2 C_2)^2} = \\sqrt{2}$, i.e., $-3\\text{ dB}$!).",
          math: "\\frac{R_2}{R_1} = 4, \\qquad \\omega_c = \\frac{1}{R_2 C_2} = 100\\text{ rad/s}"
        },
        {
          heading: "2. Lines 3–4 — Pick $R_1$, Then Compute $R_2$ & $C_2$",
          body: "There are 3 unknowns ($R_1, R_2, C_2$) and only 2 equations — so **we have 1 free design choice**! Picking a standard mid-range resistor $R_1 = 10\\text{ k}\\Omega$ avoids excessive current draw (too small) and op-amp bias errors/noise (too large). Then $R_2 = 4(10\\text{ k}) = 40\\text{ k}\\Omega$, and $C_2 = \\frac{1}{100 \\cdot 40\\times 10^3} = 0.25\\times 10^{-6}\\text{ F} = 0.25\\,\\mu\\text{F}$.",
          math: "R_1 = 10\\text{ k}\\Omega, \\qquad R_2 = 40\\text{ k}\\Omega, \\qquad C_2 = 0.25\\,\\mu\\text{F}"
        },
        {
          heading: "3. Paired Lecture Extras (Slides 40–48): Non-Inverting LPF & Active HPF",
          body: "Slides 40–42 show how to get **positive gain $+4$** ($0^\\circ$ phase shift, infinite $R_{\\text{in}}$): cascade a passive RC LPF into a non-inverting op-amp with $1 + R_2/R_1 = 4$. Slides 46–48 flip the capacitor to the **input** branch ($Z_1 = R_1 + 1/(sC), Z_2 = R_2$) to create an **Inverting Active High-Pass Filter** $T(s) = -\\frac{R_2}{R_1}\\frac{s}{s + 1/(R_1 C)}$ — notice at DC, $C$ blocks input ($T(0)=0$), while at high $\\omega$, $C$ shorts so gain settles at $-R_2/R_1$!",
          math: "\\text{Active HPF: } T(s) = -\\frac{R_2}{R_1}\\cdot\\frac{s}{s + \\frac{1}{R_1 C}}, \\qquad \\omega_c = \\frac{1}{R_1 C}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Ignore Faint Bleed-Through:** The very light marks in the lower half of `page-13.jpg` are just reverse bleed-through from the back of the paper — the actual solution ends cleanly at $C_2 = 0.25\\,\\mu\\text{F}$.",
        "**Lecture-Only Extras (Slides 40–48):** Compare inverting LPF ($-4$, $180^\\circ$ shift) vs. non-inverting LPF ($+4$, $0^\\circ$ shift, higher input $Z$), AND practice Active HPF design $T(s) = \\frac{-200s}{s + 5000}$!"
      ],
      selfCheck: {
        question: "Using the Active HPF formula $T(s) = -\\frac{R_2}{R_1}\\frac{s}{s + 1/(R_1 C)}$, how would you realize $T(s) = -\\frac{200s}{s + 5000}$ with $R_1 = 1\\text{ k}\\Omega$?",
        answer: "$R_2/R_1 = 200 \\implies R_2 = 200\\text{ k}\\Omega$, and $\\frac{1}{R_1 C} = 5000 \\implies C = \\frac{1}{(1000)(5000)} = 0.2\\,\\mu\\text{F}$!"
      },
      pairedLecture: {
        unitId: "lec-opamp1",
        syncPages: [40, 41, 42, 43, 44, 45, 46, 47, 48],
        refOnly: false,
        slides: [
          { page: 40, label: "Op1 p.40", title: "Lecture Extra: Positive Gain (+4) Non-Inverting LPF", image: "assets/pages/lec-opamp1/page-40.jpg" },
          { page: 42, label: "Op1 p.42", title: "Comparing Inverting (-4) vs. Non-Inverting (+4) LPF", image: "assets/pages/lec-opamp1/page-42.jpg" },
          { page: 46, label: "Op1 p.46", title: "Lecture Extra: Inverting Active High-Pass Filter", image: "assets/pages/lec-opamp1/page-46.jpg" },
          { page: 48, label: "Op1 p.48", title: "Worked Active HPF Design T(s) = -200s/(s+5000)", image: "assets/pages/lec-opamp1/page-48.jpg" }
        ],
        lectureExtras: [
          "**Slides 40–42:** Realizing positive passband gain $+4$ by cascading passive RC LPF into a non-inverting amplifier ($0^\\circ$ phase shift, infinite input resistance).",
          "**Slides 43–48:** Classify low-pass vs. high-pass active topologies and design an inverting Active HPF for $T(s) = -200s/(s+5000)$."
        ]
      }
    }
  ]
};
