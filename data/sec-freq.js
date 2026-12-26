window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sec-freq"] = {
  id: "sec-freq",
  title: "Section — Frequency Response (Ch. 3 Examples + Bode Slides)",
  totalPages: 23,
  imagePrefix: "assets/pages/sec-freq/",
  pairedLectureSummary: {
    unitId: "lec-ch3",
    unitTitle: "Chapter 3 — Frequency Response (Bode & Lead/Lag Extras)",
    totalLecturePages: 67,
    coveredPages: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31],
    introLabel: "Ch. 3 Bode & Lead/Lag Slides (p.10–31)",
    introSlides: [
      { page: 10, title: "Bode Plots: dB Magnitude & Phase vs. Log Frequency", image: "assets/pages/lec-ch3/page-10.jpg" },
      { page: 12, title: "Series RC Lead Network (High-Pass Filter)", image: "assets/pages/lec-ch3/page-12.jpg" },
      { page: 18, title: "Series RC Lag Network (Low-Pass Filter)", image: "assets/pages/lec-ch3/page-18.jpg" },
      { page: 21, title: "Series RL Lead Network (High-Pass Filter)", image: "assets/pages/lec-ch3/page-21.jpg" },
      { page: 22, title: "Parallel RC High-Pass & Voltage Lag Behavior", image: "assets/pages/lec-ch3/page-22.jpg" },
      { page: 25, title: "Parallel RL Current Low-Pass Filter (Lag Network)", image: "assets/pages/lec-ch3/page-25.jpg" },
      { page: 28, title: "Worked RC Frequency Response Example & Magnitude/Phase", image: "assets/pages/lec-ch3/page-28.jpg" },
      { page: 31, title: "Phase & Amplitude Response Table (Mid 2024 Q1–Q4 Twin!)", image: "assets/pages/lec-ch3/page-31.jpg" }
    ],
    nextSectionNote:
      "Together with Section 4 (slides 1–9, 32–67), all 67/67 slides of Chapter 3 are now 100% covered! Note: Freq response.pdf slides 3–22 cover the exact same 7 problems solved in Section 4 p.9–14."
  },
  groupSyncs: [],
  questionIndex: [
    { label: "Intro & Ch. 3 Bode/Lead-Lag Slides (p.10–31 — Mid 2024 Q1–Q4!)", pages: [1, 2], sheetRef: "Lec Ch. 3 Slides 10–31" },
    { label: "Example 1: Series RLC Resonance (2 Ω, 1 mH, 0.4 μF)", pages: [3, 4, 5, 6, 7], sheetRef: "Twin: Sec 4 p.9" },
    { label: "Example 2: Parallel RLC (8 kΩ, 0.2 mH, 8 μF) + Voltage-Source Erratum", pages: [8, 9, 10], sheetRef: "Twin: Sec 4 p.10" },
    { label: "Example 3: Non-Ideal Parallel Tank ω₀ = 2 rad/s", pages: [11], sheetRef: "Twin: Sec 4 p.11" },
    { label: "Example 4: Variable Capacitor Tuning C=1 F + Schematic Symbol Erratum", pages: [12, 13, 14], sheetRef: "Twin: Sec 4 p.11–12" },
    { label: "Example 5: Parallel RLC Synthesis + CRITICAL ω₁/ω₂ Missing B/2 Erratum", pages: [15, 16, 17], sheetRef: "Twin: Sec 4 p.12–13" },
    { label: "Example 6: 2nd-Order Passive LPF (2 H, 2 kΩ, 2 μF → ω_c = 742 rad/s)", pages: [18, 19, 20], sheetRef: "Twin: Sec 4 p.13–14" },
    { label: "Example 7: Series Resonant Band-Stop Filter Design (150 Ω, 200 Hz, 100 Hz)", pages: [21, 22, 23], sheetRef: "Twin: Sec 4 p.14" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sec-freq/page-01.jpg",
      title: "Cover Slide + Paired Bode Plots & Series RC Lead/Lag Extras (Lec p.10–20)",
      tag: "Cover + Bode Extra",
      sheetRef: { unitId: "lec-ch3", page: 10, label: "View Lec Ch. 3 Slides 10–20" },
      summary:
        "This JPG is the course cover slide (Mansoura University, EE 241 Electric Circuits (2), Assoc. Prof. Amir Abdelmenaem, 2026–2027). It is paired with the uncovered lecture-only **Bode plot & Series RC Lead/Lag slides (`lec-ch3` p.10–20)** so all 67/67 slides of Chapter 3 are explained.",
      givens: "Paired lecture extras (`lec-ch3` p.10–20): decibel scale $|H(j\\omega)|_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|$ and first-order RC corner frequency $\\omega_0 = \\frac{1}{RC}$.",
      formulas: [
        { label: "Decibel Scale & Half-Power (-3 dB) Point", latex: "|H(j\\omega)|_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|, \\qquad 20\\log_{10}\\left(\\frac{1}{\\sqrt{2}}\\right) = -10\\log_{10}(2) \\approx -3.01\\text{ dB}" },
        { label: "Series RC Lead (HPF, output across $R$)", latex: "H_{\\text{lead}}(j\\omega) = \\frac{R}{R + \\frac{1}{j\\omega C}} = \\frac{j\\omega/\\omega_0}{1 + j\\omega/\\omega_0}, \\qquad \\theta(\\omega) = 90^\\circ - \\tan^{-1}(\\omega/\\omega_0)" },
        { label: "Series RC Lag (LPF, output across $C$)", latex: "H_{\\text{lag}}(j\\omega) = \\frac{\\frac{1}{j\\omega C}}{R + \\frac{1}{j\\omega C}} = \\frac{1}{1 + j\\omega/\\omega_0}, \\qquad \\theta(\\omega) = -\\tan^{-1}(\\omega/\\omega_0)" }
      ],
      steps: [
        {
          heading: "1. What Is on This Slide (Top to Bottom)",
          body: "The photo itself is purely the printed cover slide showing the Mansoura University & Electrical Engineering Department emblems flanking the blue banner, followed by **Electric Circuits (2)**, **Course Code: (EE 241)**, **Assoc. Prof. Amir Abdelmenaem**, and **2026-2027**. There are no equations on this JPG — all technical notes below cover the paired lecture slides `lec-ch3` p.10–20.",
          math: "\\text{Deck: } \\text{Freq response.pdf (23 slides)} \\;\\longleftrightarrow\\; \\text{Paired: lec-ch3 p.10–20}"
        },
        {
          heading: "2. Paired Extra (Lec p.10–11): Why Bode Plots Use dB & Log Frequency",
          body: "In a Bode plot, we plot $20\\log_{10}|H(j\\omega)|$ against $\\log_{10}\\omega$ because **logs turn multiplication into addition**. Cascaded stages multiply transfer functions, so in dB their curves simply add, and power-law terms like $(\\omega/\\omega_0)^{\\pm 1}$ become straight lines with slope $\\pm 20\\text{ dB/decade}$ (every $10\\times$ increase in $\\omega$ shifts gain by $20\\log_{10}(10) = 20\\text{ dB}$). The $-3\\text{ dB}$ point occurs where $|H| = 1/\\sqrt{2} \\approx 0.707$, because power is proportional to $|H|^2 = 1/2$.",
          math: "10\\times\\omega \\;\\Rightarrow\\; \\pm 20\\text{ dB/decade}, \\qquad |H|=\\frac{1}{\\sqrt{2}} \\;\\Rightarrow\\; -3.01\\text{ dB}"
        },
        {
          heading: "3. Paired Extra (Lec p.12–17): Series RC Lead Network (High-Pass Filter)",
          body: "Take $V_{\\text{out}}$ across resistor $R$ in a series $R$–$C$ circuit. Why is it a **High-Pass Filter (HPF)**? At low $\\omega$ ($\\omega \\ll \\omega_0$), the capacitor's impedance $1/(j\\omega C)$ is huge (acts open), blocking current so $V_R \\approx 0$. Multiplying numerator and denominator of $\\frac{R}{R + 1/(j\\omega C)}$ by $j\\omega C$ gives $\\frac{j\\omega/\\omega_0}{1 + j\\omega/\\omega_0}$ with $\\omega_0 = 1/RC$. The **zero at the origin** ($j\\omega$) gives a $+20\\text{ dB/dec}$ rising slope and $+90^\\circ$ phase. At the corner $\\omega = \\omega_0$, the **pole** $(1 + j\\omega/\\omega_0)$ bends the slope down by $-20\\text{ dB/dec}$, flattening it to $0\\text{ dB}$ ($|H|=1$) for $\\omega \\gg \\omega_0$. Because $\\theta = 90^\\circ - \\tan^{-1}(\\omega/\\omega_0)$ stays **positive** ($+90^\\circ \\to +45^\\circ \\to 0^\\circ$), output **leads** input.",
          math: "\\omega \\ll \\omega_0:\\; +20\\text{ dB/dec},\\; +90^\\circ \\quad\\to\\quad \\omega = \\omega_0:\\; -3\\text{ dB},\\; +45^\\circ \\quad\\to\\quad \\omega \\gg \\omega_0:\\; 0\\text{ dB},\\; 0^\\circ"
        },
        {
          heading: "4. Paired Extra (Lec p.18–20): Series RC Lag Network (Low-Pass Filter)",
          body: "Now swap where you measure output: take $V_{\\text{out}}$ across capacitor $C$. Why is it a **Low-Pass Filter (LPF)**? At DC ($\\omega = 0$), the capacitor is open so no current flows, zero voltage drops across $R$, and all input voltage appears across $C$ ($|H(0)| = 1 = 0\\text{ dB}$). As $\\omega$ increases past $\\omega_0 = 1/RC$, the capacitor shorts out ($|Z_C| \\to 0$), so the **denominator pole** $(1 + j\\omega/\\omega_0)$ bends the magnitude slope down by $-20\\text{ dB/dec}$ and pushes the phase negative: $\\theta = -\\tan^{-1}(\\omega/\\omega_0)$ ($0^\\circ \\to -45^\\circ \\to -90^\\circ$). Negative phase means output **lags** input.",
          math: "\\omega \\ll \\omega_0:\\; 0\\text{ dB},\\; 0^\\circ \\quad\\to\\quad \\omega = \\omega_0:\\; -3\\text{ dB},\\; -45^\\circ \\quad\\to\\quad \\omega \\gg \\omega_0:\\; -20\\text{ dB/dec},\\; -90^\\circ"
        }
      ],
      arabicNotes: [
        { arabic: "كلية الهندسة - جامعة المنصورة — قسم الهندسة الكهربية", english: "Faculty of Engineering - Mansoura University — Electrical Engineering Department (printed emblems)." }
      ],
      watchOuts: [
        "Slides 3–22 of `Freq response.pdf` contain ONLY the 7 RLC/filter worked examples (no Bode plots). All Bode & 1st-order RC/RL derivations live in `lec-ch3` Slides 10–31, which are paired right here on Pages 1 & 2.",
        "Remember the straight-line Bode error at the corner frequency $\\omega_0$: the asymptote sits at $0\\text{ dB}$, while the **exact** curve sits **$3\\text{ dB}$ below** it (at $-3.01\\text{ dB}$) for a pole."
      ],
      selfCheck: {
        question: "At $\\omega = 10\\,\\omega_0$ in a 1st-order RC Low-Pass Filter, what is the asymptotic magnitude in dB?",
        answer: "One decade above $\\omega_0$, the gain rolls off at $-20\\text{ dB/decade}$, so $|H|_{\\text{dB}} \\approx -20\\text{ dB}$ ($|H| \\approx 0.1$)."
      },
      pairedLecture: {
        unitId: "lec-ch3",
        syncPages: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
        refOnly: false,
        slides: [
          { page: 10, label: "Ch.3 p.10", title: "Bode Plots vs. Log Frequency Axis", image: "assets/pages/lec-ch3/page-10.jpg" },
          { page: 11, label: "Ch.3 p.11", title: "Transfer Magnitude in dB (20 log|H|)", image: "assets/pages/lec-ch3/page-11.jpg" },
          { page: 13, label: "Ch.3 p.13", title: "Series RC Lead Network H(jω) = (jω/ω₀)/(1+jω/ω₀)", image: "assets/pages/lec-ch3/page-13.jpg" },
          { page: 15, label: "Ch.3 p.15", title: "Magnitude -3 dB Point at Corner ω₀", image: "assets/pages/lec-ch3/page-15.jpg" },
          { page: 16, label: "Ch.3 p.16", title: "Lead Phase θ = 90° - arctan(ω/ω₀)", image: "assets/pages/lec-ch3/page-16.jpg" },
          { page: 18, label: "Ch.3 p.18", title: "Series RC Lag Network (V_out across C)", image: "assets/pages/lec-ch3/page-18.jpg" },
          { page: 20, label: "Ch.3 p.20", title: "LPF vs. HPF Frequency Response Comparison", image: "assets/pages/lec-ch3/page-20.jpg" }
        ],
        lectureExtras: [
          "**Lecture-Only Extras (Slides 10–20):** Complete dB Bode magnitude asymptotes (+20 dB/dec, -20 dB/dec, -3 dB corner point) and Series RC Lead (HPF) / Lag (LPF) phase diagrams."
        ]
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sec-freq/page-02.jpg",
      title: "Chapter 3 Title Slide + Paired RL & Parallel RC Lead/Lag Extras (Lec p.21–31)",
      tag: "Title + Lead/Lag Extra",
      sheetRef: { unitId: "lec-ch3", page: 21, label: "View Lec Ch. 3 Slides 21–31" },
      summary:
        "This JPG is simply the chapter title slide (**Chapter (3) Frequency Response**). It is paired with **`lec-ch3` Slides 21–31** covering Series RL, Parallel RC, Parallel RL, and the explicit RC frequency-response table tested word-for-word in Mid 2024 Model 1 Q1–Q4.",
      givens: "Paired lecture extras (`lec-ch3` p.21–31): first-order RL ($\\omega_0 = R/L$) and RC ($\\omega_0 = 1/RC$) networks.",
      formulas: [
        { label: "Series RL Lead (HPF, output across $L$)", latex: "H(j\\omega) = \\frac{V_L}{V_s} = \\frac{j\\omega L}{R + j\\omega L} = \\frac{j\\omega/\\omega_0}{1 + j\\omega/\\omega_0}, \\qquad \\omega_0 = \\frac{R}{L}" },
        { label: "Parallel RL Current LPF (Lag, output $I_L$)", latex: "\\frac{I_L}{I_s} = \\frac{R}{R + j\\omega L} = \\frac{1}{1 + j\\omega/\\omega_0}, \\qquad \\theta(\\omega) = -\\tan^{-1}(\\omega/\\omega_0)" },
        { label: "Parallel RC Current vs. Voltage (Lec p.22 & p.24)", latex: "\\frac{I_C}{I_s} = \\frac{j\\omega RC}{1 + j\\omega RC}\\;(\\text{HPF, }\\theta > 0), \\qquad \\frac{V_C}{I_s} = \\frac{R}{1 + j\\omega RC}\\;(\\text{LPF, }\\theta < 0)" }
      ],
      steps: [
        {
          heading: "1. What Is on This Slide",
          body: "The photo shows only two centered headings: **Chapter (3)** in red and **Frequency Response** in blue. All equations below summarize the paired lecture slides `lec-ch3` p.21–31.",
          math: "\\text{Paired: lec-ch3 p.21–31 (Mid 2024 Model 1 Q1–Q4!)}"
        },
        {
          heading: "2. Paired Extra (Lec p.21): Series RL Lead Network (HPF across $L$)",
          body: "Take $V_L$ across the inductor in series with $R$. Why is it an **HPF**? At DC, an inductor acts as a short ($j\\omega L = 0 \\implies V_L = 0$); at high $\\omega$, it acts open ($V_L \\approx V_s$). Dividing top and bottom of $\\frac{j\\omega L}{R + j\\omega L}$ by $R$ puts it in standard form $\\frac{j\\omega/\\omega_0}{1 + j\\omega/\\omega_0}$ with corner $\\omega_0 = R/L$. The numerator $j\\omega$ gives a **positive lead phase** $90^\\circ - \\tan^{-1}(\\omega/\\omega_0)$.",
          math: "\\omega_0 = \\frac{R}{L}, \\qquad \\theta(\\omega_0) = +45^\\circ"
        },
        {
          heading: "3. Paired Extra (Lec p.22–27): Parallel RC vs. Parallel RL (Current Divider!)",
          body: "When a **current source** $I_s$ drives two elements in parallel, use the **current divider** rule (opposite element on top!). In **Parallel RL**, $I_L/I_s = \\frac{R}{R + j\\omega L} = \\frac{1}{1 + j\\omega L/R}$: at DC the inductor shorts out $R$ so all current takes $L$ ($|H|=1$); at high $\\omega$ the inductor opens so $I_L \\to 0$. Thus $I_L$ is an **LPF (lag)** with $\\theta = -\\tan^{-1}(\\omega/\\omega_0)$ ($-45^\\circ$ at $\\omega_0$). In **Parallel RC** (`lec-ch3` p.22), the output current is defined as capacitor current **$I_{\\text{out}} = I_C$**: $I_C/I_s = \\frac{R}{R + 1/(j\\omega C)} = \\frac{j\\omega RC}{1 + j\\omega RC}$ is an **HPF (lead, $\\theta = 90^\\circ - \\tan^{-1}(\\omega/\\omega_0) > 0$)** because at high $\\omega$ the capacitor shorts out $R$ and takes all current! Meanwhile (`lec-ch3` p.24), node voltage **$V_{\\text{out}}/I_s = V_C/I_s = \\frac{R}{1 + j\\omega RC}$** is an **LPF (lag, $\\theta = -\\tan^{-1}(\\omega/\\omega_0) < 0$)** because at DC all current flows through $R$ ($V_C = I_s R$), while at high $\\omega$ the capacitor shorts $V_C \\to 0$.",
          math: "\\text{Parallel RL: } \\frac{I_L}{I_s} = \\frac{1}{1 + j\\omega/\\omega_0}\\;(\\text{LPF}), \\qquad \\text{Parallel RC: } \\frac{I_C}{I_s}\\;(\\text{HPF}),\\; \\frac{V_C}{I_s}\\;(\\text{LPF})"
        },
        {
          heading: "4. Paired Extra (Lec p.28–31): Explicit RC Response Table",
          body: "Slides 28–31 plug $\\omega/\\omega_0 = 0, 1, 2, 3, 10, 20, 100, \\infty$ into $|H| = 1/\\sqrt{1 + (\\omega/\\omega_0)^2}$ and $\\phi = -\\tan^{-1}(\\omega/\\omega_0)$ to build the exact curve table printed on Midterm 2024 Model 1 Q1. At $\\omega=0$, $|H|=1$ and $\\phi=0^\\circ$; at $\\omega=\\omega_0$, $|H|=1/\\sqrt{2}=0.707$ and $\\phi=-45^\\circ$; at $\\omega=10\\omega_0$, $|H|\\approx 0.0995$ ($-20\\text{ dB}$) and $\\phi=-84.3^\\circ$; as $\\omega\\to\\infty$, $|H|\\to 0$ and $\\phi\\to -90^\\circ$.",
          math: "\\omega/\\omega_0 = 0 \\to (1, 0^\\circ),\\; 1 \\to (0.707, -45^\\circ),\\; 10 \\to (0.0995, -84.3^\\circ),\\; \\infty \\to (0, -90^\\circ)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Midterm Exam Goldmine (Mid 2024 Model 1 Q1–Q4):** Questions 1–4 on Mid 2024 Model 1 come directly from `lec-ch3` Slides 21–31.",
        "**Quick Sanity Check Rule for Parallel RC:** For a current source feeding $R\\parallel C$: at DC, $C$ is open so ALL current goes into $R$ ($I_R = I_s$, $I_C = 0$, $V_C = I_s R$); at $\\omega \\to \\infty$, $C$ shorts so ALL current goes into $C$ ($I_R = 0$, $I_C = I_s$, $V_C = 0$). On `lec-ch3` p.22, $I_{\\text{out}}$ is explicitly **$I_C$** (HPF, positive lead phase), while p.24 plots $V_{\\text{out}}/I_s$ (LPF, negative lag phase)!"
      ],
      selfCheck: {
        question: "At the corner frequency $\\omega_0$, what is the phase of output inductor current $I_L$ in a Parallel RL current low-pass filter?",
        answer: "$-45^\\circ$ ($I_{\\text{out}}$ lags $I_s$ by $45^\\circ$ at $\\omega = \\omega_0$, rolling toward $-90^\\circ$ at high $\\omega$)."
      },
      pairedLecture: {
        unitId: "lec-ch3",
        syncPages: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31],
        refOnly: false,
        slides: [
          { page: 21, label: "Ch.3 p.21", title: "Series RL Lead Network (HPF across L)", image: "assets/pages/lec-ch3/page-21.jpg" },
          { page: 22, label: "Ch.3 p.22", title: "Parallel RC I_out/I_s (Positive Lead Phase)", image: "assets/pages/lec-ch3/page-22.jpg" },
          { page: 24, label: "Ch.3 p.24", title: "Parallel RC V_out/I_s (Negative Lag Phase)", image: "assets/pages/lec-ch3/page-24.jpg" },
          { page: 25, label: "Ch.3 p.25", title: "Parallel RL I_out/I_s = 1/(1+jωL/R)", image: "assets/pages/lec-ch3/page-25.jpg" },
          { page: 26, label: "Ch.3 p.26", title: "Parallel RL LPF Lag Condition (Mid 2024 Q2 & Q4)", image: "assets/pages/lec-ch3/page-26.jpg" },
          { page: 31, label: "Ch.3 p.31", title: "RC Amplitude & Phase Table (Mid 2024 Q1)", image: "assets/pages/lec-ch3/page-31.jpg" }
        ],
        lectureExtras: [
          "**Lecture-Only Extras (Slides 21–31):** Cover Series RL, Parallel RC, Parallel RL, and the explicit tabular evaluation $(0, 1, 2, 3, 10, 20, 100, \\infty)$ tested in Mid 2024 Model 1!"
        ]
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sec-freq/page-03.jpg",
      title: "Example 1 (Statement) — Series RLC Resonance ($2\\,\\Omega, 1\\text{ mH}, 0.4\\,\\mu\\text{F}$)",
      tag: "Example 1",
      sheetRef: { unitId: "sec4", page: 9, label: "See Handwritten Twin: Sec 4 p.9" },
      summary:
        "Problem statement for a series RLC circuit driven by $20\\sin\\omega t\\text{ V}$ with $R = 2\\,\\Omega$, $L = 1\\text{ mH}$, and $C = 0.4\\,\\mu\\text{F}$. Asks for (a) $\\omega_0, \\omega_1, \\omega_2$, (b) $Q, B$, and (c) current amplitude at those three frequencies.",
      givens: "Top-right schematic: voltage source $20\\sin\\omega t$ ($+$ on top) in series with $R = 2\\,\\Omega$, $L = 1\\text{ mH}$, and $C = 0.4\\,\\mu\\text{F}$.",
      formulas: [
        { label: "Series RLC Resonance Formulas", latex: "\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad B = \\frac{R}{L}, \\qquad Q = \\frac{\\omega_0}{B} = \\frac{\\omega_0 L}{R}" }
      ],
      steps: [
        {
          heading: "1. Read the Top-Right Schematic",
          body: "The single loop has a sinusoidal voltage source $20\\sin\\omega t$ in series with $R$, $L$, and $C$. Because all elements are in **series**, the same current $I$ flows through them, so we analyze **total impedance** $\\mathbf{Z}(j\\omega) = R + j(\\omega L - \\frac{1}{\\omega C})$ (easier than admittance $Y$ for series!).",
          math: "\\mathbf{Z}(j\\omega) = R + j\\left(\\omega L - \\frac{1}{\\omega C}\\right)"
        },
        {
          heading: "2. List All Three Sub-Questions (a)–(c)",
          body: "(a) Resonant frequency $\\omega_0$ (where $X_L = X_C$ so $|\\mathbf{Z}|$ is minimum) and half-power frequencies $\\omega_1, \\omega_2$ (where $|\\mathbf{Z}| = \\sqrt{2}R$ and power drops to half its peak). (b) Quality factor $Q$ (sharpness of resonance) and bandwidth $B = \\omega_2 - \\omega_1$. (c) Peak current amplitude $I_m$ at $\\omega_0, \\omega_1, \\omega_2$.",
          math: "V_m = 20\\text{ V}, \\quad R = 2\\,\\Omega, \\quad L = 10^{-3}\\text{ H}, \\quad C = 0.4 \\times 10^{-6}\\text{ F}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Same problem as Sec 4 p.9 (Sadiku Ex 14.5). Note the source amplitude $V_m = 20\\text{ V}$ is **peak** (not RMS), so $V_m/R$ gives peak current amplitude directly."
      ],
      selfCheck: {
        question: "At resonance $\\omega = \\omega_0$, what is the net reactive impedance $j(\\omega_0 L - \\frac{1}{\\omega_0 C})$?",
        answer: "$0\\,\\Omega$ ($X_L$ and $X_C$ cancel completely, leaving purely resistive $Z = R = 2\\,\\Omega$)."
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sec-freq/page-04.jpg",
      title: "Example 1(a) Method 1 — Exact $\\omega_0 = 50\\text{ krad/s}$, $\\omega_1 = 49$, $\\omega_2 = 51$",
      tag: "Example 1",
      sheetRef: { unitId: "sec4", page: 9, label: "See Handwritten Twin: Sec 4 p.9" },
      summary:
        "Computes the resonant frequency $\\omega_0 = 50\\text{ krad/s}$ and uses **Method 1** (the exact quadratic half-power formula) to get $\\omega_1 \\approx 49\\text{ krad/s}$ and $\\omega_2 \\approx 51\\text{ krad/s}$.",
      givens: "$R = 2\\,\\Omega$, $L = 1\\times 10^{-3}\\text{ H}$, $C = 0.4\\times 10^{-6}\\text{ F}$.",
      formulas: [
        { label: "Resonant Frequency", latex: "\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{(1\\times 10^{-3})(0.4\\times 10^{-6})}} = 50\\text{ krad/s}" },
        { label: "Exact Half-Power Frequencies (Series RLC)", latex: "\\omega_{1,2} = \\mp\\frac{R}{2L} + \\sqrt{\\left(\\frac{R}{2L}\\right)^2 + \\frac{1}{LC}}" }
      ],
      steps: [
        {
          heading: "1. Top Line — Compute $\\omega_0$",
          body: "Multiply $LC = (1\\times 10^{-3})(0.4\\times 10^{-6}) = 0.4\\times 10^{-9} = 4\\times 10^{-10}$. Its square root is $2\\times 10^{-5}$, and its reciprocal is $0.5\\times 10^{5} = 50{,}000\\text{ rad/s} = 50\\text{ krad/s}$. Why this formula? Because at series resonance, $\\omega_0 L = 1/(\\omega_0 C) \\implies \\omega_0^2 = 1/(LC)$.",
          math: "\\omega_0 = \\frac{1}{2\\times 10^{-5}} = 50\\text{ krad/s}"
        },
        {
          heading: "2. Method 1 — Lower Half-Power Frequency $\\omega_1$",
          body: "The half-power condition $|\\mathbf{Z}| = \\sqrt{2}R$ means the net reactance equals $\\pm R$: $\\omega L - 1/(\\omega C) = \\pm R$. Solving the resulting quadratic gives $\\omega_1 = -\\frac{R}{2L} + \\sqrt{\\left(\\frac{R}{2L}\\right)^2 + \\frac{1}{LC}}$. Line 2 substitutes $\\frac{R}{2L} = \\frac{2}{2\\times 10^{-3}} = 10^3\\text{ rad/s}$ and $\\frac{1}{LC} = \\omega_0^2 = (50\\times 10^3)^2$.",
          math: "\\omega_1 = -\\frac{2}{2\\times 10^{-3}} + \\sqrt{(10^3)^2 + (50\\times 10^3)^2}"
        },
        {
          heading: "3. Line 3 — Factor Out $10^3$ (Silent Unit Switch to krad/s)",
          body: "The slide pulls $10^3$ out of every term (silently switching units to krad/s!) to write $-1 + \\sqrt{1 + 2500}$. Since $\\sqrt{2501} \\approx 50.01$, we get $\\omega_1 = -1 + 50.01 = 49.01 \\approx 49\\text{ krad/s}$.",
          math: "\\omega_1 = \\big(-1 + \\sqrt{2501}\\big)\\text{ krad/s} = 49.01 \\approx 49\\text{ krad/s}"
        },
        {
          heading: "4. Bottom Line — Upper Half-Power Frequency $\\omega_2$",
          body: "Flip the sign in front of $R/(2L)$ from $-$ to $+$ (corresponding to $\\omega L - 1/(\\omega C) = +R$ above resonance where the circuit is inductive): $\\omega_2 = 1 + \\sqrt{1 + 2500} = 51.01 \\approx 51\\text{ krad/s}$.",
          math: "\\omega_2 = \\big(1 + \\sqrt{2501}\\big)\\text{ krad/s} = 51.01 \\approx 51\\text{ krad/s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Notation Slip on Slide 4:** Between Line 2 and Line 3, the slide drops the common factor `× 10^3` inside `= -1 + sqrt(1 + 2500) = 49 krad/s` without explicitly writing `(in krad/s)`. Keep track of the `10³` multiplier in your exams!"
      ],
      selfCheck: {
        question: "Check geometric symmetry $\\sqrt{\\omega_1\\omega_2} = \\omega_0$ with the unrounded values $49.01$ and $51.01$.",
        answer: "$\\sqrt{49.01 \\times 51.01} = \\sqrt{2500.00} = 50.00\\text{ krad/s}$ exact!"
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sec-freq/page-05.jpg",
      title: "Example 1(b) — Bandwidth $B = 2\\text{ krad/s}$ & Quality Factor $Q = 25$",
      tag: "Example 1",
      sheetRef: { unitId: "sec4", page: 9, label: "See Handwritten Twin: Sec 4 p.9" },
      summary:
        "Calculates bandwidth $B$ two equivalent ways ($\\omega_2 - \\omega_1$ and $R/L$) to confirm $B = 2\\text{ krad/s}$, then finds quality factor $Q = \\omega_0/B = 25$.",
      givens: "$\\omega_0 = 50\\text{ krad/s}$, $\\omega_1 = 49\\text{ krad/s}$, $\\omega_2 = 51\\text{ krad/s}$, $R = 2\\,\\Omega$, $L = 10^{-3}\\text{ H}$.",
      formulas: [
        { label: "Bandwidth (Two Ways)", latex: "B = \\omega_2 - \\omega_1 = \\frac{R}{L} = 2\\text{ krad/s}" },
        { label: "Quality Factor", latex: "Q = \\frac{\\omega_0}{B} = \\frac{50}{2} = 25" }
      ],
      steps: [
        {
          heading: "1. Line 1 & Line 2 — Bandwidth $B$ Two Ways",
          body: "Subtracting the two half-power frequencies from Slide 4 gives $B = \\omega_2 - \\omega_1 = 51 - 49 = 2\\text{ krad/s}$. Checking with the series RLC formula $B = R/L$ gives $2 / 10^{-3} = 2000\\text{ rad/s} = 2\\text{ krad/s}$. Why are they always equal? Because subtracting the exact quadratic roots cancels the $\\sqrt{\\cdots}$ term completely: $(+R/2L) - (-R/2L) = R/L$!",
          math: "B = 51 - 49 = 2\\text{ krad/s} = \\frac{2}{10^{-3}}"
        },
        {
          heading: "2. Bottom Line — Quality Factor $Q$",
          body: "Since both $\\omega_0$ and $B$ are in krad/s, the `k` cancels out in the ratio $Q = \\omega_0/B = 50/2 = 25$ (dimensionless). Physically, $Q$ measures how narrow/selective the resonance peak is — the higher $Q$, the sharper the peak.",
          math: "Q = \\frac{50\\text{ krad/s}}{2\\text{ krad/s}} = 25"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Does $Q = 25$ qualify for the High-$Q$ approximation?",
        answer: "Yes — any $Q \\ge 10$ qualifies as High-$Q$."
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sec-freq/page-06.jpg",
      title: "Example 1 Method 2 — High-$Q$ Shortcut ($Q = 25 > 10$)",
      tag: "Example 1",
      sheetRef: { unitId: "sec4", page: 9, label: "See Handwritten Twin: Sec 4 p.9" },
      summary:
        "Demonstrates **Method 2** (faster on exams!): compute $Q = \\omega_0 L/R = 25$, get $B = \\omega_0/Q = 2\\text{ krad/s}$, confirm $Q > 10$, and use the symmetric approximation $\\omega_{1,2} \\approx \\omega_0 \\mp B/2$.",
      givens: "$\\omega_0 = 50\\times 10^3\\text{ rad/s}$, $L = 10^{-3}\\text{ H}$, $R = 2\\,\\Omega$.",
      formulas: [
        { label: "Direct Series $Q$ and $B$", latex: "Q = \\frac{\\omega_0 L}{R} = 25, \\qquad B = \\frac{\\omega_0}{Q} = 2\\text{ krad/s}" },
        { label: "High-$Q$ Symmetric Half-Power Shortcut ($Q > 10$)", latex: "\\omega_1 \\approx \\omega_0 - \\frac{B}{2} = 49\\text{ krad/s}, \\qquad \\omega_2 \\approx \\omega_0 + \\frac{B}{2} = 51\\text{ krad/s}" }
      ],
      steps: [
        {
          heading: "1. Line 1 — Compute $Q$ Directly from Components",
          body: "Instead of solving a square root first, compute $Q = \\frac{\\omega_0 L}{R} = \\frac{(50\\times 10^3)(10^{-3})}{2} = \\frac{50}{2} = 25$. Notice $10^3 \\times 10^{-3}$ cancels cleanly!",
          math: "Q = \\frac{50}{2} = 25"
        },
        {
          heading: "2. Line 2 — Compute Bandwidth $B$",
          body: "Rearranging $Q = \\omega_0/B$ gives $B = \\omega_0/Q = (50\\times 10^3)/25 = 2\\text{ krad/s}$.",
          math: "B = \\frac{50\\times 10^3}{25} = 2\\text{ krad/s}"
        },
        {
          heading: "3. Lines 3–4 — Check $Q > 10$ and Split $\\pm B/2$",
          body: "Why is $\\omega_{1,2} \\approx \\omega_0 \\mp B/2$ valid here? Look back at Slide 4's exact formula: $\\sqrt{(R/2L)^2 + \\omega_0^2} = \\omega_0\\sqrt{1 + 1/(4Q^2)}$. When $Q > 10$, $1/(4Q^2) < 0.0025$, so the square root equals $\\omega_0$ within $0.125\\%$, leaving $\\omega_0 \\mp R/(2L) = \\omega_0 \\mp B/2$! Here $B/2 = 1\\text{ krad/s}$, giving $50 - 1 = 49$ and $50 + 1 = 51\\text{ krad/s}$.",
          math: "\\omega_1 = 50 - 1 = 49\\text{ krad/s}, \\qquad \\omega_2 = 50 + 1 = 51\\text{ krad/s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Never skip checking $Q > 10$ before using $\\omega_0 \\mp B/2$! If $Q < 10$, the resonance curve is noticeably asymmetric and you MUST use Slide 4's exact quadratic formula."
      ],
      selfCheck: {
        question: "At low $Q < 10$, which half-power frequency sits closer to $\\omega_0$: $\\omega_1$ or $\\omega_2$?",
        answer: "Since $\\omega_0 - \\omega_1 < \\omega_2 - \\omega_0$ (due to geometric mean $\\omega_0 = \\sqrt{\\omega_1\\omega_2}$), $\\omega_1$ is always closer to $\\omega_0$!"
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sec-freq/page-07.jpg",
      title: "Example 1(c) — Current Amplitude at $\\omega_0, \\omega_1, \\omega_2$",
      tag: "Example 1",
      sheetRef: { unitId: "sec4", page: 9, label: "See Handwritten Twin: Sec 4 p.9" },
      summary:
        "Finds peak current $I = 10\\text{ A}$ at resonance $\\omega_0$ and $I = 7.071\\text{ A}$ at both half-power frequencies $\\omega_1, \\omega_2$.",
      givens: "Peak source voltage $V_m = 20\\text{ V}$, resistance $R = 2\\,\\Omega$.",
      formulas: [
        { label: "Current Amplitudes", latex: "I(\\omega_0) = \\frac{V_m}{R} = 10\\text{ A}, \\qquad I(\\omega_1) = I(\\omega_2) = \\frac{V_m}{\\sqrt{2}R} = \\frac{10}{\\sqrt{2}} = 7.071\\text{ A}" }
      ],
      steps: [
        {
          heading: "1. At Resonance ($\\omega = \\omega_0$)",
          body: "Since $X_L$ and $X_C$ cancel completely, total impedance is minimum and purely real: $Z = R = 2\\,\\Omega$. Thus peak current hits its maximum value $I = V_m/R = 20/2 = 10\\text{ A}$.",
          math: "I(\\omega_0) = \\frac{20}{2} = 10\\text{ A}"
        },
        {
          heading: "2. At Half-Power Frequencies ($\\omega = \\omega_1$ and $\\omega_2$)",
          body: "Why divide by $\\sqrt{2}$? Because average power in $R$ is $P = \\frac{1}{2}I^2 R$. For $P$ to drop to **half** its peak value, $I^2$ must drop by $2$, so $I$ drops by $\\sqrt{2}$ (equivalently $|Z| = \\sqrt{R^2 + (\\pm R)^2} = \\sqrt{2}R$). That gives $10/\\sqrt{2} = 7.071\\text{ A}$.",
          math: "I(\\omega_1) = I(\\omega_2) = \\frac{10}{\\sqrt{2}} = 7.071\\text{ A}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "What is the capacitor voltage amplitude $V_C(\\omega_0)$ at resonance in Example 1?",
        answer: "$V_C(\\omega_0) = Q V_m = 25 \\times 20 = 500\\text{ V}$ (25x voltage magnification!)."
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sec-freq/page-08.jpg",
      title: "Example 2 (Statement) — Parallel RLC ($8\\text{ k}\\Omega, 0.2\\text{ mH}, 8\\,\\mu\\text{F}$) + Source Trap",
      tag: "Example 2 + Erratum",
      sheetRef: { unitId: "sec4", page: 10, label: "See Handwritten Twin: Sec 4 p.10" },
      summary:
        "Problem statement for a parallel RLC circuit ($R = 8\\text{ k}\\Omega$, $L = 0.2\\text{ mH}$, $C = 8\\,\\mu\\text{F}$) connected across a $10\\sin\\omega t$ **voltage source** (note the Sadiku erratum explained on Slide 10!).",
      givens: "Bottom-right schematic: ideal voltage source $10\\sin\\omega t$ ($+$ on top) with arrow $i_o$ leaving right into parallel $R = 8\\text{ k}\\Omega$, $L = 0.2\\text{ mH}$, $C = 8\\,\\mu\\text{F}$.",
      formulas: [
        { label: "Parallel RLC Core Formulas (Dual of Series)", latex: "\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad Q = \\frac{R}{\\omega_0 L} = \\omega_0 R C, \\qquad B = \\frac{\\omega_0}{Q} = \\frac{1}{RC}" }
      ],
      steps: [
        {
          heading: "1. Read the Bottom-Right Schematic",
          body: "All three elements ($R$, $L$, $C$) share the exact same voltage across them — they are in **parallel**, so we work with **admittance** $\\mathbf{Y}(j\\omega) = \\frac{1}{R} + j(\\omega C - \\frac{1}{\\omega L})$. Notice the red arrow $i_o$ represents the total current leaving the source.",
          math: "\\mathbf{Y}(j\\omega) = \\frac{1}{R} + j\\left(\\omega C - \\frac{1}{\\omega L}\\right)"
        },
        {
          heading: "2. Spot the Source-Type Detail Early",
          body: "Standard parallel resonance problems use a **current source** $I_m\\sin\\omega t$ so node voltage $V = I_m/|Y|$ peaks at $\\omega_0$ and drops by $1/\\sqrt{2}$ at $\\omega_{1,2}$. This slide draws an ideal **voltage source** $10\\sin\\omega t$ instead — keep that in mind for Part (c) on Slide 10!",
          math: "R = 8\\text{ k}\\Omega, \\quad L = 0.2\\text{ mH}, \\quad C = 8\\,\\mu\\text{F}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Same Sadiku Ex 14.6 problem as Sec 4 p.10 — pay special attention to the voltage-source half-power erratum explained on Slide 10!"
      ],
      selfCheck: {
        question: "Why is $Q = R/(\\omega_0 L)$ in Parallel RLC inverted compared to Series RLC $Q = \\omega_0 L/R$?",
        answer: "Series resonance is a dual of parallel resonance: $R \\leftrightarrow G = 1/R$ and $L \\leftrightarrow C$!"
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/sec-freq/page-09.jpg",
      title: "Example 2(a)–(b) — $\\omega_0 = 25\\text{ krad/s}$, $Q = 1600$, $B = 15.625\\text{ rad/s}$",
      tag: "Example 2",
      sheetRef: { unitId: "sec4", page: 10, label: "See Handwritten Twin: Sec 4 p.10" },
      summary:
        "Computes $\\omega_0 = 25\\text{ krad/s}$, ultra-high $Q = 1600$, narrow bandwidth $B = 15.625\\text{ rad/s}$, and symmetric half-power frequencies $\\omega_1 = 24{,}992\\text{ rad/s}$, $\\omega_2 = 25{,}008\\text{ rad/s}$.",
      givens: "$R = 8\\times 10^3\\,\\Omega$, $L = 0.2\\times 10^{-3}\\text{ H}$, $C = 8\\times 10^{-6}\\text{ F}$.",
      formulas: [
        { label: "Part (a): $\\omega_0, Q, B$", latex: "\\omega_0 = \\frac{10^5}{4} = 25\\text{ krad/s}, \\qquad Q = \\frac{R}{\\omega_0 L} = 1600, \\qquad B = \\frac{\\omega_0}{Q} = 15.625\\text{ rad/s}" },
        { label: "Part (b): Half-Power Frequencies", latex: "\\omega_1 = 25{,}000 - 7.812 = 24{,}992\\text{ rad/s}, \\qquad \\omega_2 = 25{,}000 + 7.812 = 25{,}008\\text{ rad/s}" }
      ],
      steps: [
        {
          heading: "1. Part (a) Line 1 — Resonant Frequency $\\omega_0$",
          body: "Inside the square root: $LC = (0.2\\times 10^{-3})(8\\times 10^{-6}) = 1.6\\times 10^{-9} = 16\\times 10^{-10}$. Its square root is $4\\times 10^{-5}$, giving $1/(4\\times 10^{-5}) = 10^5/4 = 25{,}000\\text{ rad/s} = 25\\text{ krad/s}$.",
          math: "\\omega_0 = \\frac{1}{\\sqrt{16\\times 10^{-10}}} = \\frac{10^5}{4} = 25\\text{ krad/s}"
        },
        {
          heading: "2. Part (a) Line 2 — Quality Factor $Q$",
          body: "Why is $R$ **on top** here (unlike series RLC)? Because in parallel RLC, a larger $R$ leaks LESS current away from the $L$–$C$ tank, so damping is lower and $Q$ is higher! Here $\\omega_0 L = (25\\times 10^3)(0.2\\times 10^{-3}) = 5\\,\\Omega$, so $Q = 8000 / 5 = 1600$.",
          math: "Q = \\frac{8000}{5} = 1600"
        },
        {
          heading: "3. Part (a) Line 3 — Bandwidth $B$",
          body: "$B = \\omega_0/Q = 25{,}000/1600 = 15.625\\text{ rad/s}$. Quick check using the dual formula $B = 1/(RC) = 1/(8000 \\times 8\\times 10^{-6}) = 1/0.064 = 15.625\\text{ rad/s}$ — exact match!",
          math: "B = \\frac{25{,}000}{1600} = 15.625\\text{ rad/s}"
        },
        {
          heading: "4. Part (b) — High-$Q$ Half-Power Frequencies",
          body: "Because $Q = 1600 \\gg 10$, the high-$Q$ symmetric formula $\\omega_0 \\mp B/2$ is virtually exact. Half of $15.625$ is $7.8125$ (truncated on the slide to $7.812$). Rounding to nearest integer rad/s gives $\\omega_1 = 24{,}992$ and $\\omega_2 = 25{,}008\\text{ rad/s}$.",
          math: "\\omega_1 = 25{,}000 - 7.812 = 24{,}992\\text{ rad/s}, \\qquad \\omega_2 = 25{,}000 + 7.812 = 25{,}008\\text{ rad/s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Why is the bandwidth $B = 15.625\\text{ rad/s}$ so tiny compared to $\\omega_0 = 25{,}000\\text{ rad/s}$?",
        answer: "Because $Q = 1600$ is huge ($B = \\omega_0 / Q$), giving a razor-sharp parallel tank resonance."
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/sec-freq/page-10.jpg",
      title: "Example 2(c) — Power Dissipation ($6.25\\text{ mW}$) & Sadiku Erratum ($3.125\\text{ mW}$)",
      tag: "Example 2 + Erratum",
      sheetRef: { unitId: "sec4", page: 10, label: "See Handwritten Twin: Sec 4 p.10" },
      summary:
        "Finds resonant current $I_o = 1.25\\angle -90^\\circ\\text{ mA}$ and power $P(\\omega_0) = 6.25\\text{ mW}$, then divides by $2$ to write $3.125\\text{ mW}$ at $\\omega_1, \\omega_2$ — which carries a famous **Sadiku textbook erratum** due to the ideal voltage source!",
      givens: "Ideal voltage source $10\\sin\\omega t$ ($V = 10\\angle -90^\\circ\\text{ V}$ in cosine reference) across parallel $R = 8\\text{ k}\\Omega \\parallel L \\parallel C$.",
      formulas: [
        { label: "Resonant Current & Power", latex: "I_o = \\frac{10\\angle -90^\\circ}{8000} = 1.25\\angle -90^\\circ\\text{ mA}, \\qquad P(\\omega_0) = \\frac{1}{2}|I_o|^2 R = \\frac{V_m^2}{2R} = 6.25\\text{ mW}" },
        { label: "Slide Half-Power Formula (See Erratum!)", latex: "P_{\\text{slide}}(\\omega_1, \\omega_2) = \\frac{V_m^2}{4R} = 3.125\\text{ mW}" }
      ],
      steps: [
        {
          heading: "1. Lines 1–2 — Impedance & Current $I_o$ at Resonance",
          body: "At $\\omega = \\omega_0$, the inductor and capacitor susceptances cancel ($j\\omega_0 C + 1/(j\\omega_0 L) = 0$), so $L\\parallel C$ behaves as an **open circuit**, leaving $Y = 1/R$ (or $Z = R = 8\\text{ k}\\Omega$). Why does the slide write $\\mathbf{V} = 10\\angle -90^\\circ$? Because phasors use cosine reference: $10\\sin\\omega t = 10\\cos(\\omega t - 90^\\circ)$! Dividing by $8000\\,\\Omega$ gives $I_o = 1.25\\angle -90^\\circ\\text{ mA}$.",
          math: "I_o = \\frac{10\\angle -90^\\circ}{8000} = 1.25\\angle -90^\\circ\\text{ mA}"
        },
        {
          heading: "2. Lines 3–4 — Average Power $P(\\omega_0)$ Two Ways",
          body: "Because the $L$–$C$ tank draws zero net current from the source at resonance, all $1.25\\text{ mA}$ flows through $R$. Using **peak** phasors (that's why the $\\frac{1}{2}$ factor is there!): $P = \\frac{1}{2}|I_o|^2 R = \\frac{1}{2}(1.25\\times 10^{-3})^2(8\\times 10^3) = 6.25\\text{ mW}$. Equivalently, $P = \\frac{V_m^2}{2R} = \\frac{100}{16{,}000} = 6.25\\text{ mW}$.",
          math: "P(\\omega_0) = \\frac{1}{2}(1.25\\times 10^{-3})^2(8\\times 10^3) = \\frac{100}{16{,}000} = 6.25\\text{ mW}"
        },
        {
          heading: "3. Bottom Line — Slide Writes $P(\\omega_1, \\omega_2) = 3.125\\text{ mW}$",
          body: "The slide blindly halves $P(\\omega_0)$ by writing $P = V_m^2/(4R) = 3.125\\text{ mW}$ at the half-power frequencies. See the critical watch-out below for why this ONLY works for a **current-source** drive, NOT the ideal voltage source drawn on Slide 8!",
          math: "P_{\\text{slide}}(\\omega_{1,2}) = \\frac{V_m^2}{4R} = 3.125\\text{ mW}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**CONCEPTUAL SADIKU ERRATUM (Know BOTH for Exams!):** On Slide 8, the source is an *ideal voltage source* $10\\sin\\omega t$. That clamps the voltage across $R$ to $10\\text{ V}$ peak at **every** frequency, so the true average power dissipated in $R$ stays $V_m^2/(2R) = 6.25\\text{ mW}$ even at $\\omega_1, \\omega_2$! Half-power $P = 3.125\\text{ mW}$ only happens when the parallel RLC is driven by a **current source** (where $|V| = I_m/|Y|$ drops by $1/\\sqrt{2}$). Know the textbook slide answer ($3.125\\text{ mW}$) AND the true physics!"
      ],
      selfCheck: {
        question: "At $\\omega_1$, what happens to the total source current $|I_o|$ when $10\\sin\\omega t$ is an ideal voltage source?",
        answer: "$|Y(\\omega_1)| = \\frac{\\sqrt{2}}{R}$, so $|I_o|$ actually *increases* by $\\sqrt{2}$ ($1.768\\text{ mA}$) at $\\pm 45^\\circ$ power factor, keeping $\\frac{1}{2}V_m|I_o|\\cos 45^\\circ = 6.25\\text{ mW}$!"
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/sec-freq/page-11.jpg",
      title: "Example 3 — Non-Ideal Parallel Tank Resonance ($\\omega_0 = 2\\text{ rad/s}$)",
      tag: "Example 3",
      sheetRef: { unitId: "sec4", page: 11, label: "See Handwritten Twin: Sec 4 p.11" },
      summary:
        "Finds the true resonant frequency $\\omega_0$ of a parallel circuit whose inductor has a series winding resistance ($2\\text{ H} + 2\\,\\Omega$) by adding branch admittances $\\mathbf{Y}$ and setting $\\operatorname{Im}(\\mathbf{Y}) = 0 \\implies \\omega_0 = 2\\text{ rad/s}$.",
      givens: "Top-right schematic: current source $I_m\\cos\\omega t$ in parallel with $C = 0.1\\text{ F}$, $R_p = 10\\,\\Omega$, and a practical coil branch ($2\\text{ H}$ in series with $2\\,\\Omega$).",
      formulas: [
        { label: "Total Admittance $\\mathbf{Y}$", latex: "\\mathbf{Y} = j0.1\\omega + \\frac{1}{10} + \\frac{1}{2 + j2\\omega} = 0.1 + j0.1\\omega + \\frac{2 - j2\\omega}{4 + 4\\omega^2}" },
        { label: "Resonance Condition $\\operatorname{Im}(\\mathbf{Y}) = 0$", latex: "0.1\\omega_0 - \\frac{2\\omega_0}{4 + 4\\omega_0^2} = 0 \\;\\Longrightarrow\\; \\omega_0 = 2\\text{ rad/s}" }
      ],
      steps: [
        {
          heading: "1. Why Use Admittance $\\mathbf{Y}$ Instead of Impedance $\\mathbf{Z}$?",
          body: "Look at the top-right circuit: 3 branches are connected in **parallel**. For parallel branches, admittances simply **add** ($\\mathbf{Y} = Y_C + Y_R + Y_{\\text{coil}}$), avoiding messy product-over-sum fractions! Branch 1 ($0.1\\text{ F}$) gives $j\\omega C = j0.1\\omega$. Branch 2 ($10\\,\\Omega$) gives $1/10 = 0.1$. Branch 3 ($2\\,\\Omega$ in series with $2\\text{ H}$) has impedance $2 + j2\\omega$, so its admittance is $1/(2 + j2\\omega)$.",
          math: "\\mathbf{Y} = j\\omega(0.1) + \\frac{1}{10} + \\frac{1}{2 + j\\omega 2}"
        },
        {
          heading: "2. Rationalize $\\frac{1}{2 + j2\\omega}$ (Get $j$ Out of the Denominator!)",
          body: "To separate real and imaginary parts, multiply numerator and denominator by the **complex conjugate** $(2 - j2\\omega)$: the denominator becomes $(2)^2 + (2\\omega)^2 = 4 + 4\\omega^2$ (purely real!), and the numerator becomes $2 - j2\\omega$.",
          math: "\\frac{1}{2 + j2\\omega} \\cdot \\frac{2 - j2\\omega}{2 - j2\\omega} = \\frac{2 - j2\\omega}{4 + 4\\omega^2}"
        },
        {
          heading: "3. Set $\\operatorname{Im}(\\mathbf{Y}) = 0$ and Solve for $\\omega_0$",
          body: "At resonance (unity power factor), the imaginary part of $\\mathbf{Y}$ vanishes: $0.1\\omega_0 - \\frac{2\\omega_0}{4 + 4\\omega_0^2} = 0$. Since we want the non-zero AC resonant frequency ($\\omega_0 \\ne 0$), divide out $\\omega_0$: $0.1 = \\frac{2}{4 + 4\\omega_0^2}$. Cross-multiply: $0.4 + 0.4\\omega_0^2 = 2 \\implies 0.4\\omega_0^2 = 1.6 \\implies \\omega_0^2 = 4 \\implies \\omega_0 = 2\\text{ rad/s}$.",
          math: "0.4(1 + \\omega_0^2) = 2 \\;\\Rightarrow\\; \\omega_0^2 = 4 \\;\\Rightarrow\\; \\omega_0 = 2\\text{ rad/s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "When an inductor has series resistance ($2\\,\\Omega$), **NEVER** blindly plug into $1/\\sqrt{LC}$! You MUST write $\\mathbf{Y}$ and solve $\\operatorname{Im}(\\mathbf{Y}) = 0$.",
        "Note that mathematically $\\omega_0 = 0$ also satisfies $0.1\\omega_0 - \\frac{2\\omega_0}{4+4\\omega_0^2}=0$, which is just the trivial DC case — we discard it to keep $\\omega_0 = 2\\text{ rad/s}$."
      ],
      selfCheck: {
        question: "Compare $1/\\sqrt{LC}$ vs. the true resonant frequency $\\omega_0 = 2\\text{ rad/s}$ here.",
        answer: "$1/\\sqrt{(2)(0.1)} = \\sqrt{5} \\approx 2.236\\text{ rad/s}$, whereas the series $2\\,\\Omega$ shifts resonance down to $2.00\\text{ rad/s}$."
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/sec-freq/page-12.jpg",
      title: "Example 4 (Statement) — Variable $C$ Tuning + Schematic Symbol Typo",
      tag: "Example 4 + Erratum",
      sheetRef: { unitId: "sec4", page: 11, label: "See Handwritten Twin: Sec 4 p.11–12" },
      summary:
        "Problem statement for tuning a variable capacitor $C$ in a parallel network driven by $i(t) = 10\\sin t\\text{ A}$ ($\\omega = 1\\text{ rad/s}$) so that $v(t) = V_o\\sin t\\text{ V}$ is in phase with $i(t)$, then finding $V_o$.",
      givens: "Bottom schematic: current source $i(t) = 10\\sin t\\text{ A}$ ($\\omega = 1\\text{ rad/s}$) in parallel with $\\frac{2}{3}\\text{ H}$ (misdrawn as a resistor zigzag!), $1\\text{ F}$ (with $v(t)$ marked across it), and $(1\\,\\Omega + \\text{variable } C)$.",
      formulas: [
        { label: "In-Phase (Unity Power Factor) Condition", latex: "\\operatorname{Im}\\left\\{\\frac{1}{\\mathbf{Z}(j1)}\\right\\} = 0 \\;\\Longleftrightarrow\\; v(t)\\text{ in phase with }i(t)" }
      ],
      steps: [
        {
          heading: "1. Read the Operating Frequency & Goal",
          body: "Comparing $i(t) = 10\\sin(1\\cdot t)$ to $I_m\\sin(\\omega t)$ tells us the source frequency is fixed at $\\omega = 1\\text{ rad/s}$. We want $v(t) = V_o\\sin t$ with **zero phase shift** relative to $i(t)$ — that happens precisely when the input impedance $\\mathbf{Z}$ (and admittance $1/\\mathbf{Z}$) is **purely real** at $\\omega = 1$.",
          math: "\\omega = 1\\text{ rad/s}, \\qquad \\angle\\mathbf{Z}(j1) = 0^\\circ"
        },
        {
          heading: "2. Spot the Schematic Symbol Typo",
          body: "Look at the leftmost vertical passive element labeled $\\frac{2}{3}\\text{ H}$: whoever drew the slide accidentally used a **resistor zigzag** symbol! Its unit (Henries, $\\text{H}$) confirms it is an inductor — Slide 13 redraws it correctly as a coil $j\\omega(2/3)$.",
          math: "L = \\frac{2}{3}\\text{ H} \\quad (\\text{NOT a resistor!})"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**SCHEMATIC SYMBOL ERRATUM ON p.12:** The $\\frac{2}{3}\\text{ H}$ branch is accidentally drawn with a resistor zigzag symbol instead of an inductor coil. Slide 13 fixes it to an inductor."
      ],
      selfCheck: {
        question: "What does it mean circuit-wise for $v(t) = V_o\\sin t$ to be in phase with $i(t) = 10\\sin t$?",
        answer: "The driving-point impedance $\\mathbf{Z}(j1)$ has zero phase angle (purely real), i.e., unity-power-factor resonance."
      }
    },
    {
      pageNumber: 13,
      image: "assets/pages/sec-freq/page-13.jpg",
      title: "Example 4 Solution (1/2) — Admittance $1/\\mathbf{Z}$ at $\\omega = 1\\text{ rad/s}$",
      tag: "Example 4",
      sheetRef: { unitId: "sec4", page: 12, label: "See Handwritten Twin: Sec 4 p.12" },
      summary:
        "Redraws the circuit in the phasor domain (fixing the $\\frac{2}{3}\\text{ H}$ inductor symbol!), writes total admittance $1/\\mathbf{Z}$ for the 3 parallel branches, substitutes $\\omega = 1$, and splits it into real and imaginary parts.",
      givens: "Phasor diagram: parallel branches $j\\omega(2/3)$, $1/(j\\omega)$, and $(1 + 1/(j\\omega C))$ evaluated at $\\omega = 1\\text{ rad/s}$.",
      formulas: [
        { label: "Total Admittance (General $\\omega$)", latex: "\\frac{1}{\\mathbf{Z}} = \\frac{3}{j2\\omega} + j\\omega + \\frac{1}{1 + \\frac{1}{j\\omega C}}" },
        { label: "Simplified at $\\omega = 1\\text{ rad/s}$", latex: "\\frac{1}{\\mathbf{Z}} = -j0.5 + \\frac{C^2 + jC}{1 + C^2}" }
      ],
      steps: [
        {
          heading: "1. Top Diagram & Line 1 — Sum the Three Parallel Admittances",
          body: "Notice the leftmost branch is now correctly drawn as a coil $j\\omega(2/3)$. Because all 3 branches are in parallel, add their admittances: (1) inductor $\\frac{1}{j\\omega(2/3)} = \\frac{3}{j2\\omega}$, (2) fixed capacitor $\\frac{1}{1/(j\\omega)} = j\\omega$, (3) series $R$–$C$ branch $\\frac{1}{1 + 1/(j\\omega C)}$.",
          math: "\\frac{1}{\\mathbf{Z}} = \\frac{3}{j2\\omega} + j\\omega + \\frac{1}{1 + 1/(j\\omega C)}"
        },
        {
          heading: "2. Line 2 (First Half) — Plug in $\\omega = 1$",
          body: "Use $\\frac{1}{j} = -j$ so $\\frac{3}{j2} = -j1.5$, and $j\\omega = +j$. In the third term, multiply numerator and denominator by $jC$ to clear the nested fraction: $\\frac{1 \\cdot jC}{(1 + 1/(jC))\\cdot jC} = \\frac{jC}{jC + 1} = \\frac{jC}{1 + jC}$.",
          math: "\\frac{1}{\\mathbf{Z}} = -j1.5 + j + \\frac{jC}{1 + jC}"
        },
        {
          heading: "3. Line 2 (Second Half) — Combine & Rationalize",
          body: "Combine $-j1.5 + j = -j0.5$. Then multiply $\\frac{jC}{1 + jC}$ top and bottom by the conjugate $(1 - jC)$: numerator $jC(1 - jC) = jC - j^2 C^2 = C^2 + jC$ (since $-j^2 = +1$!); denominator $(1)^2 + C^2 = 1 + C^2$.",
          math: "\\frac{1}{\\mathbf{Z}} = -j0.5 + \\frac{C^2 + jC}{1 + C^2} = \\frac{C^2}{1 + C^2} + j\\left(\\frac{C}{1 + C^2} - 0.5\\right)"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Why did $-j1.5 + j1$ stay negative ($-j0.5$)?",
        answer: "At $\\omega=1$, the $2/3\\text{ H}$ inductor draws more lagging reactive current ($-j1.5$) than the $1\\text{ F}$ capacitor ($+j1$), so the variable $C$ branch must supply $+j0.5$ to cancel it!"
      }
    },
    {
      pageNumber: 14,
      image: "assets/pages/sec-freq/page-14.jpg",
      title: "Example 4 Solution (2/2) — Solving $C = 1\\text{ F}$ and $V_o = 20\\text{ V}$",
      tag: "Example 4",
      sheetRef: { unitId: "sec4", page: 12, label: "See Handwritten Twin: Sec 4 p.12" },
      summary:
        "Sets $\\operatorname{Im}(1/\\mathbf{Z}) = 0$ to obtain $(C - 1)^2 = 0 \\implies C = 1\\text{ F}$, plugs $C = 1$ into the real part to get $\\mathbf{Z} = 2\\,\\Omega$, and computes $V_o = \\mathbf{Z}I = 20\\text{ V}$.",
      givens: "Admittance $1/\\mathbf{Z} = \\frac{C^2}{1+C^2} + j\\left(\\frac{C}{1+C^2} - 0.5\\right)$ from Slide 13 and peak current $I = 10\\text{ A}$.",
      formulas: [
        { label: "Capacitance, Impedance & Voltage", latex: "C = 1\\text{ F}, \\qquad \\mathbf{Z} = 2\\,\\Omega, \\qquad V_o = \\mathbf{Z}I = (2)(10) = 20\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Line 1 — Zero the Imaginary Part to Find $C$",
          body: "For $v(t)$ and $i(t)$ to be in phase, $\\mathbf{Z}$ (hence $1/\\mathbf{Z}$) must be purely real: $0 = -0.5 + \\frac{C}{1 + C^2}$. Multiply both sides by $2(1 + C^2)$: $2C = 1 + C^2 \\implies C^2 - 2C + 1 = 0 \\implies (C - 1)^2 = 0$, giving a unique repeated root $C = 1\\text{ F}$!",
          math: "C^2 - 2C + 1 = (C - 1)^2 = 0 \\;\\Longrightarrow\\; C = 1\\text{ F}"
        },
        {
          heading: "2. Line 2 — Evaluate Real Impedance $\\mathbf{Z}$",
          body: "Since the imaginary part is zero at $C = 1\\text{ F}$, only the real part remains: $\\frac{1}{\\mathbf{Z}} = \\frac{1^2}{1 + 1^2} = \\frac{1}{2}\\text{ S}$. Flipping gives $\\mathbf{Z} = 2\\,\\Omega$ (purely resistive!).",
          math: "\\frac{1}{\\mathbf{Z}} = \\frac{1}{2} \\;\\Longrightarrow\\; \\mathbf{Z} = 2\\,\\Omega"
        },
        {
          heading: "3. Lines 3–4 — Find Output Voltage $V_o$",
          body: "By Ohm's law for peak phasors, $V = \\mathbf{Z}I = (2)(10) = 20\\text{ V}$. Because $\\mathbf{Z}$ is purely real (zero phase), $v(t) = 20\\sin(t)\\text{ V}$, so $V_o = 20\\text{ V}$.",
          math: "v(t) = 20\\sin(t)\\text{ V}, \\qquad V_o = 20\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Because $(C-1)^2 = 0$ has a repeated root at $C=1$, what is the maximum positive susceptance $\\frac{C}{1+C^2}$ that any $1\\,\\Omega$ + $C$ series branch can produce at $\\omega=1$?",
        answer: "By AM-GM, $\\frac{C}{1+C^2} \\le \\frac{1}{2} = 0.5\\text{ S}$, achieved uniquely at $C = 1\\text{ F}$!"
      }
    },
    {
      pageNumber: 15,
      image: "assets/pages/sec-freq/page-15.jpg",
      title: "Example 5 (Statement) — Parallel RLC Synthesis ($25\\text{ mS}, Q=80, \\omega_0=200\\text{ k}$)",
      tag: "Example 5",
      sheetRef: { unitId: "sec4", page: 12, label: "See Handwritten Twin: Sec 4 p.12" },
      summary:
        "Reverse-design problem: given a parallel RLC circuit's resonant admittance ($25\\times 10^{-3}\\text{ S}$), quality factor ($Q = 80$), and resonant frequency ($\\omega_0 = 200\\text{ krad/s}$), find $R, L, C$, bandwidth $B$, and half-power frequencies $\\omega_1, \\omega_2$.",
      givens: "Parallel RLC: $Y(\\omega_0) = 25\\times 10^{-3}\\text{ S}$, $Q = 80$, $\\omega_0 = 200\\text{ krad/s}$.",
      formulas: [
        { label: "Synthesis Order", latex: "R = \\frac{1}{Y(\\omega_0)}, \\qquad C = \\frac{Q}{\\omega_0 R}, \\qquad L = \\frac{1}{\\omega_0^2 C}" }
      ],
      steps: [
        {
          heading: "1. Plan the Dependency Chain",
          body: "We have 3 unknowns ($R, L, C$) and 3 specs ($Y_0, Q, \\omega_0$). Solve in order: (1) $Y_0$ gives $R$ immediately because $L\\parallel C$ cancel at resonance; (2) $Q = \\omega_0 RC$ uses $R$ and $\\omega_0$ to unlock $C$; (3) $\\omega_0 = 1/\\sqrt{LC}$ uses $C$ to unlock $L$. Then find $B = \\omega_0/Q$ and $\\omega_{1,2}$.",
          math: "Y_0 \\to R \\xrightarrow{Q, \\omega_0} C \\xrightarrow{\\omega_0} L"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Why can you get $R$ immediately from $Y(\\omega_0)$?",
        answer: "At resonance in a parallel tank, $j\\omega_0 C + 1/(j\\omega_0 L) = 0$, leaving $\\mathbf{Y}(\\omega_0) = 1/R$."
      }
    },
    {
      pageNumber: 16,
      image: "assets/pages/sec-freq/page-16.jpg",
      title: "Example 5 Solution (1/2) — $R = 40\\,\\Omega$, $C = 10\\,\\mu\\text{F}$, $L = 2.5\\,\\mu\\text{H}$",
      tag: "Example 5",
      sheetRef: { unitId: "sec4", page: 13, label: "See Handwritten Twin: Sec 4 p.13" },
      summary:
        "Recovers the three parallel RLC component values step by step ($R = 40\\,\\Omega$, $C = 10\\,\\mu\\text{F}$, $L = 2.5\\,\\mu\\text{H}$) and sketches the parallel RLC circuit below.",
      givens: "$Y(\\omega_0) = 25\\times 10^{-3}\\text{ S}$, $Q = 80$, $\\omega_0 = 200\\times 10^3\\text{ rad/s}$.",
      formulas: [
        { label: "Component Values", latex: "R = 40\\,\\Omega, \\qquad C = 10\\,\\mu\\text{F}, \\qquad L = 2.5\\,\\mu\\text{H}" }
      ],
      steps: [
        {
          heading: "1. Line 1 — Find $R$ from Resonant Admittance",
          body: "At resonance in a parallel RLC tank, $L$ and $C$ susceptances cancel, so $Y = 1/R$. Flipping gives $R = 1/Y = 1/(25\\times 10^{-3}) = 1000/25 = 40\\,\\Omega$.",
          math: "R = \\frac{1}{25\\times 10^{-3}} = 40\\,\\Omega"
        },
        {
          heading: "2. Line 2 — Find $C$ from Parallel $Q$",
          body: "Use the parallel capacitance form $Q = \\omega_0 RC$ (not the series form!). Rearranging gives $C = \\frac{Q}{\\omega_0 R} = \\frac{80}{(200\\times 10^3)(40)} = \\frac{80}{8\\times 10^6} = 10\\times 10^{-6}\\text{ F} = 10\\,\\mu\\text{F}$.",
          math: "C = \\frac{80}{8\\times 10^6} = 10\\,\\mu\\text{F}"
        },
        {
          heading: "3. Line 3 — Find $L$ from $\\omega_0$",
          body: "Square $\\omega_0 = 1/\\sqrt{LC}$ to get $\\omega_0^2 = 1/(LC)$, so $L = 1/(\\omega_0^2 C)$. Since $\\omega_0^2 = (200\\times 10^3)^2 = 4\\times 10^{10}$ and $C = 10\\times 10^{-6}$, the denominator is $4\\times 10^5$, giving $L = 2.5\\times 10^{-6}\\text{ H} = 2.5\\,\\mu\\text{H}$. Quick check: $Q = R/(\\omega_0 L) = 40/[(200\\times 10^3)(2.5\\times 10^{-6})] = 40/0.5 = 80$!",
          math: "L = \\frac{1}{(4\\times 10^{10})(10\\times 10^{-6})} = 2.5\\,\\mu\\text{H}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Minor schematic note: the bottom drawing shows an unlabeled voltage source in parallel with $R, L, C$. While the admittance and $R, L, C$ values are unaffected, a true half-power parallel resonant filter normally uses a current source!"
      ],
      selfCheck: {
        question: "What is the tank's bandwidth $B$ in rad/s?",
        answer: "$B = \\omega_0 / Q = 200{,}000 / 80 = 2500\\text{ rad/s}$ ($2.5\\text{ krad/s}$)."
      }
    },
    {
      pageNumber: 17,
      image: "assets/pages/sec-freq/page-17.jpg",
      title: "Example 5 Solution (2/2) — $B = 2.5\\text{ krad/s}$ & CRITICAL $\\omega_1, \\omega_2$ Erratum",
      tag: "Example 5 + Erratum",
      sheetRef: { unitId: "sec4", page: 13, label: "See Handwritten Twin: Sec 4 p.13" },
      summary:
        "Correctly computes $B = 2.5\\text{ krad/s}$, then makes a **CRITICAL error** on Lines 2 & 3: it forgets to divide $B = 2.5$ by $2$ (writing $197.5$ & $202.5$ instead of true **$198.75$ & $201.25\\text{ krad/s}$**) AND mislabels $\\omega_2$ as $\\omega_1$!",
      givens: "$\\omega_0 = 200\\text{ krad/s}$, $Q = 80$.",
      formulas: [
        { label: "Bandwidth (Correct on Slide)", latex: "B = \\frac{\\omega_0}{Q} = \\frac{200\\times 10^3}{80} = 2.5\\text{ krad/s}" },
        { label: "TRUE Half-Power Frequencies (Corrected!)", latex: "\\omega_1 = 200 - \\frac{2.5}{2} = 198.75\\text{ krad/s}, \\qquad \\omega_2 = 200 + \\frac{2.5}{2} = 201.25\\text{ krad/s}" }
      ],
      steps: [
        {
          heading: "1. Line 1 — Bandwidth $B$ (Correct)",
          body: "$B = \\omega_0/Q = (200\\times 10^3)/80 = 2500\\text{ rad/s} = 2.5\\text{ krad/s}$. Also check via $1/(RC) = 1/(40 \\times 10\\times 10^{-6}) = 2500\\text{ rad/s}$ — exact!",
          math: "B = 2.5\\text{ krad/s}"
        },
        {
          heading: "2. Lines 2–3 — Spot the Two Errors in What the Slide Wrote",
          body: "Since $Q = 80 > 10$, the high-$Q$ formula $\\omega_{1,2} = \\omega_0 \\mp B/2$ applies. The slide **writes** $\\omega_0 - B/2$ and $\\omega_0 + B/2$ correctly, **BUT** plugs in $B = 2.5$ instead of $B/2 = 1.25$! That gives wrong values $197.5$ and $202.5\\text{ krad/s}$ (a total span of $5\\text{ krad/s} = 2B$!). It also typos Line 3's label as $\\omega_1$ instead of $\\omega_2$.",
          math: "\\text{Slide wrote (WRONG): } 200 \\mp 2.5 = 197.5,\\; 202.5 \\quad (\\text{span} = 5 = 2B!)"
        },
        {
          heading: "3. Corrected Half-Power Frequencies",
          body: "Divide $B$ by $2$ first: $B/2 = 2.5/2 = 1.25\\text{ krad/s}$. Subtract and add $1.25$ around $200$: $\\omega_1 = 198.75\\text{ krad/s}$ and $\\omega_2 = 201.25\\text{ krad/s}$. Check: $\\omega_2 - \\omega_1 = 201.25 - 198.75 = 2.5\\text{ krad/s} = B$!",
          math: "\\omega_1 = 198.75\\text{ krad/s}, \\qquad \\omega_2 = 201.25\\text{ krad/s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**CRITICAL SLIDE ERRATUM (2 Math Errors + 1 Label Typo):** Slide 17 plugs in $B = 2.5$ instead of $B/2 = 1.25$ AND mislabels $\\omega_2$ as $\\omega_1$! Note that Section 4 p.13 handwritten notes copied this exact slide mistake. On the exam, ALWAYS verify $\\omega_2 - \\omega_1 = B$ — true answers are **$198.75$ and $201.25\\text{ krad/s}$**!"
      ],
      selfCheck: {
        question: "Why is `197.5` and `202.5` immediately recognizable as wrong?",
        answer: "Their difference is $202.5 - 197.5 = 5.0\\text{ krad/s}$, which is twice the calculated bandwidth $B = 2.5\\text{ krad/s}$!"
      }
    },
    {
      pageNumber: 18,
      image: "assets/pages/sec-freq/page-18.jpg",
      title: "Example 6 (Statement) — 2nd-Order Passive Filter ($L = 2\\text{ H}, R = 2\\text{ k}\\Omega, C = 2\\,\\mu\\text{F}$)",
      tag: "Example 6",
      sheetRef: { unitId: "sec4", page: 13, label: "See Handwritten Twin: Sec 4 p.13" },
      summary:
        "Problem statement asking to identify the filter type and compute the corner (cutoff) frequency $\\omega_c$ for a series $L = 2\\text{ H}$ feeding a shunt parallel combination $R = 2\\text{ k}\\Omega \\parallel C = 2\\,\\mu\\text{F}$.",
      givens: "Bottom-right schematic: $v_i(t)$ in series with $L = 2\\text{ H}$, output $v_o(t)$ taken across $R = 2\\text{ k}\\Omega \\parallel C = 2\\,\\mu\\text{F}$.",
      formulas: [
        { label: "Corner (Half-Power) Condition", latex: "|H(j\\omega_c)| = \\frac{1}{\\sqrt{2}}|H|_{\\text{max}}" }
      ],
      steps: [
        {
          heading: "1. Predict the Filter Type Physically (Before Any Algebra!)",
          body: "Check the two frequency extremes on the schematic. At **DC ($\\omega = 0$)**: $L$ is a short circuit and $C$ is an open circuit, so $v_o$ connects straight to $v_i$ ($H(0) = 1$). At **very high frequency ($\\omega \\to \\infty$)**: $L$ is an open circuit and $C$ is a short circuit, clamping $v_o = 0$ ($H(\\infty) = 0$). Two reactive elements ($L$ and $C$) make it a **2nd-order Low-Pass Filter**!",
          math: "H(0) = 1, \\qquad H(\\infty) = 0 \\;\\Longrightarrow\\; \\text{2nd-Order LPF}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Compare this circuit to the Sheet 4 p.2 synthesis topology!",
        answer: "It is the exact same series-$L$, shunt-$(R\\parallel C)$ 2nd-order low-pass filter topology!"
      }
    },
    {
      pageNumber: 19,
      image: "assets/pages/sec-freq/page-19.jpg",
      title: "Example 6 Solution (1/2) — Deriving $H(s)$, $H(\\omega)$ & $|H(\\omega)|$",
      tag: "Example 6",
      sheetRef: { unitId: "sec4", page: 14, label: "See Handwritten Twin: Sec 4 p.14" },
      summary:
        "Uses an $s$-domain voltage divider to derive Eq. (1)–(2) $H(\\omega) = \\frac{R}{-\\omega^2 RLC + j\\omega L + R}$, confirms 2nd-order LPF from $H(0)=1, H(\\infty)=0$, and writes magnitude Eq. (3).",
      givens: "Series $sL$ feeding parallel $(R \\parallel \\frac{1}{sC})$.",
      formulas: [
        { label: "Transfer Function $H(s)$ & $H(\\omega)$ (Eq. 2)", latex: "H(s) = \\frac{R}{s^2 RLC + sL + R} \\;\\xrightarrow{s=j\\omega}\\; H(\\omega) = \\frac{R}{-\\omega^2 RLC + j\\omega L + R}" },
        { label: "Magnitude Response (Eq. 3)", latex: "|H(\\omega)| = \\frac{R}{\\sqrt{(R - \\omega^2 RLC)^2 + \\omega^2 L^2}}" }
      ],
      steps: [
        {
          heading: "1. Eq. (1) — Voltage Divider in $s$-Domain",
          body: "Think of $R\\parallel \\frac{1}{sC}$ as a single output impedance $Z_p(s)$ in series with $sL$. By voltage divider, $H(s) = \\frac{V_o}{V_i} = \\frac{Z_p}{sL + Z_p}$. Why work in $s$ first? It's cleaner to write $sL$ and $1/(sC)$ and substitute $s = j\\omega$ at the end.",
          math: "H(s) = \\frac{R \\parallel \\frac{1}{sC}}{sL + R \\parallel \\frac{1}{sC}}"
        },
        {
          heading: "2. Simplify $R \\parallel \\frac{1}{sC}$ and Substitute Back",
          body: "Product-over-sum gives $\\frac{R/sC}{R + 1/sC}$. Multiply top and bottom by $sC$ to clear nested fractions: $\\frac{R}{1 + sRC}$. Plug into Eq. (1) and multiply top and bottom by $(1 + sRC)$ to get $H(s) = \\frac{R}{s^2 RLC + sL + R}$.",
          math: "H(s) = \\frac{R}{sL(1 + sRC) + R} = \\frac{R}{s^2 RLC + sL + R}"
        },
        {
          heading: "3. Eq. (2) — Substitute $s = j\\omega$ & Verify Filter Type",
          body: "Since $(j\\omega)^2 = -\\omega^2$, the denominator becomes $(R - \\omega^2 RLC) + j\\omega L$. Check endpoints: $H(0) = R/R = 1$ (passes DC) and $H(\\infty) = 0$ (blocks high frequencies) — confirming a **2nd-order low-pass filter**!",
          math: "H(\\omega) = \\frac{R}{-\\omega^2 RLC + j\\omega L + R}"
        },
        {
          heading: "4. Eq. (3) — Take Magnitude $|H(\\omega)|$",
          body: "The magnitude of a ratio equals the ratio of magnitudes. Numerator $R$ is real and positive. Denominator has real part $(R - \\omega^2 RLC)$ and imaginary part $\\omega L$, so its magnitude is $\\sqrt{\\text{Re}^2 + \\text{Im}^2}$.",
          math: "|H(\\omega)| = \\frac{R}{\\sqrt{(R - \\omega^2 RLC)^2 + \\omega^2 L^2}}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Check damping factor $\\zeta$ of this filter: is it overdamped or underdamped?",
        answer: "$\\omega_n = 1/\\sqrt{LC} = 500\\text{ rad/s}$ and $2\\zeta\\omega_n = 1/(RC) = 250 \\implies \\zeta = 0.25$ (underdamped, so $|H|$ actually peaks above $1$ near $468\\text{ rad/s}$ before dropping past $-3\\text{ dB}$ of DC gain at $742\\text{ rad/s}$)."
      }
    },
    {
      pageNumber: 20,
      image: "assets/pages/sec-freq/page-20.jpg",
      title: "Example 6 Solution (2/2) — Solving $\\omega_c = 742\\text{ rad/s}$",
      tag: "Example 6",
      sheetRef: { unitId: "sec4", page: 14, label: "See Handwritten Twin: Sec 4 p.14" },
      summary:
        "Sets $|H(\\omega_c)| = 1/\\sqrt{2}$ (half-power relative to DC gain $1$), squares Eq. (3) to eliminate the square root, reduces to a quadratic in $\\omega_c^2$, and finds $\\omega_c = 0.742\\text{ krad/s} = 742\\text{ rad/s}$.",
      givens: "$R = 2\\text{ k}\\Omega$, $L = 2\\text{ H}$, $C = 2\\,\\mu\\text{F}$ $\\implies LC = 4\\times 10^{-6}\\text{ s}^2$, $L/R = 10^{-3}\\text{ s}$.",
      formulas: [
        { label: "Squared Half-Power Equation", latex: "2 = (1 - \\omega_c^2 LC)^2 + \\left(\\frac{\\omega_c L}{R}\\right)^2" },
        { label: "Biquadratic (in krad/s) & Final Root", latex: "16\\omega_c^4 - 7\\omega_c^2 - 1 = 0 \\;\\Longrightarrow\\; \\omega_c^2 = 0.5509 \\;\\Longrightarrow\\; \\omega_c = 0.742\\text{ krad/s} = 742\\text{ rad/s}" }
      ],
      steps: [
        {
          heading: "1. Why $\\frac{1}{\\sqrt{2}}$ Becomes $2$ When Squared & Inverted",
          body: "Set $|H(\\omega_c)| = 1/\\sqrt{2}$ (relative to DC gain $1$). Square both sides to remove the square root: $\\frac{1}{2} = \\frac{R^2}{(R - \\omega_c^2 RLC)^2 + \\omega_c^2 L^2}$. Now **divide numerator & denominator by $R^2$** and take reciprocals (cross-multiply): the $\\frac{1}{2}$ flips into **$2$** on the left!",
          math: "\\frac{1}{2} = \\frac{1}{(1 - \\omega_c^2 LC)^2 + (\\omega_c L/R)^2} \\;\\Longrightarrow\\; 2 = (1 - \\omega_c^2 LC)^2 + \\left(\\frac{\\omega_c L}{R}\\right)^2"
        },
        {
          heading: "2. Plug In Values & Switch $\\omega_c$ to krad/s",
          body: "Compute $LC = (2)(2\\times 10^{-6}) = 4\\times 10^{-6}$ and $L/R = 2/2000 = 10^{-3}$. Letting $\\omega_c$ be measured in **krad/s** replaces $\\omega_c$ by $10^3\\omega_c$, neatly canceling $10^{-6}$ and $10^{-3}$!",
          math: "2 = (1 - 4\\omega_c^2)^2 + \\omega_c^2 \\quad (\\omega_c\\text{ in krad/s})"
        },
        {
          heading: "3. Expand & Solve the Quadratic in $x = \\omega_c^2$",
          body: "Expand $(1 - 4\\omega_c^2)^2 = 1 - 8\\omega_c^2 + 16\\omega_c^4$. Add $+\\omega_c^2$ to get $1 - 7\\omega_c^2 + 16\\omega_c^4 = 2$. Move $2$ over: $16\\omega_c^4 - 7\\omega_c^2 - 1 = 0$. Applying the quadratic formula to $x = \\omega_c^2$: $x = \\frac{7 \\pm \\sqrt{49 + 64}}{32} = \\frac{7 \\pm \\sqrt{113}}{32} = 0.5509$ or $-0.1134$.",
          math: "\\omega_c^2 = \\frac{7 \\pm \\sqrt{113}}{32} = 0.5509 \\text{ or } -0.1134"
        },
        {
          heading: "4. Reject Negative Root & Take Square Root",
          body: "A physical frequency $\\omega_c$ must be real and positive, so $\\omega_c^2$ cannot be negative — discard $-0.1134$. Taking $\\sqrt{0.5509} = 0.742\\text{ krad/s} = 742\\text{ rad/s}$.",
          math: "\\omega_c = \\sqrt{0.5509} = 0.742\\text{ krad/s} = 742\\text{ rad/s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Why did we reject the root $\\omega_c^2 = -0.1134$?",
        answer: "Physical frequencies $\\omega_c$ must be real and positive, so $\\omega_c^2 > 0$."
      }
    },
    {
      pageNumber: 21,
      image: "assets/pages/sec-freq/page-21.jpg",
      title: "Example 7 (Statement) — Series Band-Stop / Notch Filter ($200\\text{ Hz}, B = 100\\text{ Hz}$)",
      tag: "Example 7",
      sheetRef: { unitId: "sec4", page: 14, label: "See Handwritten Twin: Sec 4 p.14" },
      summary:
        "Design problem: size $L$ and $C$ in a series RLC band-stop (notch) filter with $R = 150\\,\\Omega$ so it rejects $f_0 = 200\\text{ Hz}$ with bandwidth $B_f = 100\\text{ Hz}$.",
      givens: "Bottom-right schematic: $v_i(t)$ in series with $R = 150\\,\\Omega$, $C$, and $L$; output $v_o(t)$ taken across the series $C$–$L$ combination. $f_0 = 200\\text{ Hz}$, $B_f = 100\\text{ Hz}$.",
      formulas: [
        { label: "Hz-to-rad/s Conversion & Series RLC Laws", latex: "B = 2\\pi B_f = \\frac{R}{L}, \\qquad \\omega_0 = 2\\pi f_0 = \\frac{1}{\\sqrt{LC}}" }
      ],
      steps: [
        {
          heading: "1. Why Output Across Series $C$–$L$ Is a Band-Stop Filter",
          body: "Look at the bottom-right schematic. At **DC ($\\omega = 0$)**: $C$ is open $\\implies$ no current flows $\\implies v_o = v_i$ (passes). At **very high $\\omega$**: $L$ is open $\\implies v_o = v_i$ (passes). At **resonance ($\\omega = \\omega_0$)**: $j\\omega_0 L$ and $1/(j\\omega_0 C)$ cancel to zero (**short circuit!**), clamping $v_o = 0$ — rejecting the $200\\text{ Hz}$ sinusoid!",
          math: "Z_{LC}(\\omega_0) = j\\omega_0 L + \\frac{1}{j\\omega_0 C} = 0 \\;\\Longrightarrow\\; v_o(\\omega_0) = 0"
        },
        {
          heading: "2. Watch the Units (Hz vs. rad/s!)",
          body: "The problem gives $f_0 = 200\\text{ Hz}$ and bandwidth $100\\text{ Hz}$, whereas $R/L$ and $1/\\sqrt{LC}$ require **angular** frequencies in rad/s. Multiply both by $2\\pi$ before solving!",
          math: "B = 2\\pi(100) = 200\\pi\\text{ rad/s}, \\qquad \\omega_0 = 2\\pi(200) = 400\\pi\\text{ rad/s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Minor wording typo on the slide: reads `in the following filter` instead of `in the following figure`."
      ],
      selfCheck: {
        question: "Why does taking $v_o$ across the series $L$–$C$ pair create a Band-Stop filter?",
        answer: "At resonance $\\omega_0$, $j\\omega_0 L + 1/(j\\omega_0 C) = 0$ (series LC acts as a short circuit), forcing $v_o(\\omega_0) = 0$ while passing very low and very high frequencies!"
      }
    },
    {
      pageNumber: 22,
      image: "assets/pages/sec-freq/page-22.jpg",
      title: "Example 7 Solution — $L = 0.2387\\text{ H}$ and $C = 2.653\\,\\mu\\text{F}$ (+ Typo)",
      tag: "Example 7 + Erratum",
      sheetRef: { unitId: "sec4", page: 14, label: "See Handwritten Twin: Sec 4 p.14" },
      summary:
        "Converts $B$ and $f_0$ from Hz to rad/s, solves $L = R/B = 0.2387\\text{ H}$, then solves $C = 1/(\\omega_0^2 L) = 2.653\\,\\mu\\text{F}$ (with a minor missing-parentheses typesetting typo in the denominator).",
      givens: "$R = 150\\,\\Omega$, $B_f = 100\\text{ Hz}$, $f_0 = 200\\text{ Hz}$.",
      formulas: [
        { label: "Component Design Values", latex: "L = \\frac{R}{B} = \\frac{150}{200\\pi} = 0.2387\\text{ H}, \\qquad C = \\frac{1}{\\omega_0^2 L} = \\frac{1}{(400\\pi)^2(0.2387)} = 2.653\\,\\mu\\text{F}" }
      ],
      steps: [
        {
          heading: "1. Lines 1–2 — Convert $B$ & Solve for $L$",
          body: "Convert bandwidth: $B = 2\\pi(100) = 200\\pi\\text{ rad/s}$. Because this is a **series** RLC circuit, bandwidth is $B = R/L$. Rearranging isolates $L = R/B = 150/(200\\pi) = 0.2387\\text{ H}$. (Notice we get $L$ first because $B$ depends only on $R$ and $L$, not $C$!)",
          math: "L = \\frac{150}{200\\pi} = 0.2387\\text{ H}"
        },
        {
          heading: "2. Lines 3–4 — Convert $f_0$ & Solve for $C$",
          body: "Convert center frequency: $\\omega_0 = 2\\pi(200) = 400\\pi\\text{ rad/s} \\approx 1256.64\\text{ rad/s}$. Rearranging $\\omega_0 = 1/\\sqrt{LC}$ gives $C = 1/(\\omega_0^2 L) = \\frac{1}{(400\\pi)^2(0.2387)} = 2.653\\times 10^{-6}\\text{ F} = 2.653\\,\\mu\\text{F}$.",
          math: "C = \\frac{1}{(400\\pi)^2(0.2387)} = 2.653\\,\\mu\\text{F}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Typesetting Typo on Slide 22:** The denominator of $C$ prints `(400π²(0.2387))` instead of `((400π)²(0.2387))` — missing parentheses around `400π` so it looks like only `π` is squared! The actual calculation properly squares all of `400π` to get $2.653\\,\\mu\\text{F}$."
      ],
      selfCheck: {
        question: "What is the quality factor $Q$ of this notch filter?",
        answer: "$Q = f_0 / B_f = 200 / 100 = 2$."
      }
    },
    {
      pageNumber: 23,
      image: "assets/pages/sec-freq/page-23.jpg",
      title: "Chapter 3 Frequency Response — Closing Slide",
      tag: "Closing",
      sheetRef: { unitId: "lec-ch3", page: 10, label: "Review Ch. 3 Bode Slides (p.10)" },
      summary:
        "Closing slide showing `Thank You And Any Question?` with a bouquet of roses. Together with Section 4, all 67/67 slides of Chapter 3 are now covered.",
      givens: "",
      formulas: [],
      steps: [
        {
          heading: "1. What Is on This Slide",
          body: "Decorative closing slide of Assoc. Prof. Amir's `Freq response.pdf` deck reading **Thank You And Any Question?** above a red and pink rose bouquet — no new circuit content.",
          math: "\\text{Ch. 3 Progress: } 67/67\\text{ slides paired}"
        },
        {
          heading: "2. Exam Review Checklist (4 Errata to Remember)",
          body: "Before closing Chapter 3, make sure you remember all 4 deck errata: (1) p.10 voltage-source parallel RLC power stays $6.25\\text{ mW}$ vs. Sadiku's $3.125\\text{ mW}$; (2) p.12 $2/3\\text{ H}$ inductor drawn as resistor; (3) **p.17 Ex 5 forgot $B/2$** ($\\omega_{1,2} = 198.75, 201.25$ NOT $197.5, 202.5$); (4) p.22 missing parentheses around $(400\\pi)^2$.",
          math: "\\text{Ex 5 true: } \\omega_1 = 198.75,\\; \\omega_2 = 201.25\\text{ krad/s}"
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Name the 4 errata uncovered across Chapter 3 Examples (`Freq response.pdf`) so you avoid them on the exam.",
        answer: "(1) p.10 voltage-source parallel RLC $P=V_m^2/(2R)$ constant vs. Sadiku's $P_0/2$; (2) p.12 inductor $2/3\\text{ H}$ drawn as resistor; (3) **p.17 Ex 5 forgot $B/2$** ($\\omega_{1,2} = 198.75, 201.25$ NOT $197.5, 202.5$); (4) p.22 missing parens around $(400\\pi)^2$."
      }
    }
  ]
};
