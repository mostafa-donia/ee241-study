window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sec4"] = {
  id: "sec4",
  title: "Section 4 — Frequency Response, Passive Filters & Resonance",
  totalPages: 14,
  imagePrefix: "assets/pages/sec4/",
  pairedLectureSummary: {
    unitId: "lec-ch3",
    unitTitle: "Chapter 3 — Frequency Response",
    totalLecturePages: 67,
    coveredPages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67],
    introLabel: "Intro & Recap (p.1–6)",
    introSlides: [
      { page: 1, title: "Title — EE 241 Electric Circuits (2)", image: "assets/pages/lec-ch3/page-01.jpg" },
      { page: 2, title: "Chapter 3 — Frequency Response", image: "assets/pages/lec-ch3/page-02.jpg" },
      { page: 3, title: "Recap: Impedance Concept V = I Z", image: "assets/pages/lec-ch3/page-03.jpg" },
      { page: 4, title: "Recap: First-Order RC & RL Circuits", image: "assets/pages/lec-ch3/page-04.jpg" },
      { page: 5, title: "Recap: Second-Order Circuits", image: "assets/pages/lec-ch3/page-05.jpg" },
      { page: 6, title: "Scope: First- & Second-Order Frequency-Domain Response", image: "assets/pages/lec-ch3/page-06.jpg" }
    ],
    nextSectionNote:
      "Slides 10–31 (Bode Plots & 1st-Order RC/RL Lead/Lag Networks) pair with the upcoming Frequency Response section (Freq response.pdf)."
  },
  groupSyncs: [],
  questionIndex: [
    { label: "Theory 1: Frequency Response & Transfer Function H(ω)", pages: [1], sheetRef: "Lec Ch. 3 Slides 7–9" },
    { label: "Theory 2: Passive Filters & H(0)/H(∞)/H(ω₀) Table", pages: [2, 3], sheetRef: "Lec Ch. 3 Slides 32–35" },
    { label: "Theory 3: Series RLC Resonance, BW, ω₁/ω₂, Q & High-Q Approx", pages: [4, 5, 6, 7], sheetRef: "Lec Ch. 3 Slides 36–51" },
    { label: "Theory 4: Parallel RLC Resonance, Y, BW, Q & Cutoff Formulas", pages: [7, 8], sheetRef: "Lec Ch. 3 Slides 57–67" },
    { label: "Problem 1: Series RLC (2 Ω, 1 mH, 0.4 μF) → ω₀, ω₁, ω₂, BW, Q, I", pages: [9], sheetRef: "Section Sheet Q1" },
    { label: "Problem 2: Parallel RLC (8 kΩ, 0.2 mH, 8 μF) → ω₀, Q, BW, ω₁, ω₂, P", pages: [10], sheetRef: "Section Sheet Q2" },
    { label: "Problem 3 (Top Unnumbered): Non-Ideal Parallel Tank ω₀", pages: [11], sheetRef: "Section Example 3" },
    { label: "Problem 4: Tuning Variable Capacitor C=1 F at ω=1 & Finding v(t)", pages: [11, 12], sheetRef: "Section Sheet Q4" },
    { label: "Problem 5: Parallel RLC Design (Y=25 mS, Q=80, ω₀=200 krad/s)", pages: [12, 13], sheetRef: "Section Sheet Q5" },
    { label: "Problem 6: 2nd-Order Low-Pass Filter H(s) & Cutoff ωc", pages: [13, 14], sheetRef: "Section Sheet Q6" },
    { label: "Problem 7: Series Resonant Band-Stop Filter Design (150 Ω, 100 Hz, 200 Hz)", pages: [14], sheetRef: "Lec Ch. 3 Slides 52–56" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sec4/page-01.jpg",
      title: "Frequency Response, Transfer Function H(ω) & Element Table",
      tag: "Theory 1",
      sheetRef: { unitId: "lec-ch3", page: 7, label: "View Lec Ch. 3 Slides 7–9" },
      summary:
        "Introduces Section 4 (Freq. Response) in two Arabic notes, defines the transfer function block diagram $H(\\omega) = Y(\\omega)/X(\\omega)$, and compares $R, L, C$ impedances in the frequency domain ($j\\omega$) vs. the $s$-domain.",
      givens: "",
      formulas: [
        { label: "Transfer Function", latex: "H(\\omega) = \\frac{Y(\\omega)}{X(\\omega)}" },
        { label: "Frequency vs. s-Domain", latex: "R \\leftrightarrow R, \\qquad j\\omega L \\leftrightarrow sL, \\qquad \\frac{1}{j\\omega C} \\leftrightarrow \\frac{1}{sC}" }
      ],
      steps: [
        {
          heading: "1. Top Arabic notes — what frequency response means & why we study it",
          body: "The first bullet defines frequency response as how a circuit's steady-state behavior changes when the input signal's frequency changes (unlike DC where $\\omega=0$ is fixed). The second bullet explains its main engineering applications: communications and control systems, especially **filters** that pass wanted frequency bands and reject unwanted noise/interference.",
          math: "H(j\\omega) = |H(j\\omega)|\\angle\\theta(\\omega)"
        },
        {
          heading: "2. Middle block diagram — Transfer Function $H(\\omega)$",
          body: "The drawing shows input $X(\\omega)$ entering block $H(\\omega)$ and output $Y(\\omega)$ leaving. **Why write $H(\\omega) = Y(\\omega)/X(\\omega)$?** Dividing output by input removes the specific amplitude of the input source, leaving a pure property of the circuit itself (a gain ratio that depends only on frequency $\\omega$).",
          math: "H(\\omega) = \\frac{Y(\\omega)}{X(\\omega)}"
        },
        {
          heading: "3. Bottom 3-column table — `element | Freq. Domain | S-Domain`",
          body: "This table translates every passive element directly from Laplace ($s$-domain) to sinusoidal steady-state ($j\\omega$-domain) by substituting $s = j\\omega$. **Why does $R$ stay constant while $L$ and $C$ change with $\\omega$?** A resistor dissipates power independent of frequency, whereas an inductor opposes faster current changes ($j\\omega L$ grows with $\\omega$) and a capacitor passes faster voltage changes more easily ($1/(j\\omega C)$ shrinks with $\\omega$).",
          math: "Z_R = R,\\qquad Z_L = j\\omega L = sL\\big|_{s=j\\omega},\\qquad Z_C = \\frac{1}{j\\omega C} = \\frac{1}{sC}\\big|_{s=j\\omega}"
        }
      ],
      arabicNotes: [
        { arabic: "الـ Freq. Response هو تغير سلوك الدائرة مع تغير الإشارة الداخلة لها", english: "Frequency response is the change in circuit behavior as the input signal (frequency) changes." },
        { arabic: "يستخدم في عدد من التطبيقات خاصة في الاتصالات وأنظمة التحكم، مثل الفلاتر للحصول على ترددات معينة وإزالة ترددات أخرى", english: "Used in communications and control systems — e.g., filters to select specific frequencies and reject others." }
      ],
      watchOuts: [
        "Replacing $s \\to j\\omega$ directly works when initial conditions are zero and the circuit is stable (all poles in the left-half $s$-plane)."
      ],
      selfCheck: {
        question: "What are the 4 possible types of network transfer functions $H(\\omega)$ from Lecture Slide 8?",
        answer: "Voltage gain $\\mathbf{V}_o/\\mathbf{V}_i$, Current gain $\\mathbf{I}_o/\\mathbf{I}_i$, Transfer impedance $\\mathbf{V}_o/\\mathbf{I}_i$, and Transfer admittance $\\mathbf{I}_o/\\mathbf{V}_i$."
      },
      pairedLecture: {
        unitId: "lec-ch3",
        syncPages: [7, 8, 9],
        refOnly: false,
        slides: [
          { page: 7, label: "Ch.3 p.7", title: "Frequency Response & H(ω) Definition", image: "assets/pages/lec-ch3/page-07.jpg" },
          { page: 8, label: "Ch.3 p.8", title: "4 Transfer Function Types & Poles/Zeros", image: "assets/pages/lec-ch3/page-08.jpg" },
          { page: 9, label: "Ch.3 p.9", title: "Converting Circuit Elements to jω Domain", image: "assets/pages/lec-ch3/page-09.jpg" }
        ],
        lectureExtras: [
          "**Slides 8–9:** Emphasizes that $|H(j\\omega)|$ is plotted vs. $\\omega$ (amplitude response) and $\\theta(\\omega)$ vs. $\\omega$ (phase response), and that every filter has zero initial conditions."
        ]
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sec4/page-02.jpg",
      title: "Passive Filters — Ideal vs. Actual $|H(\\omega)|$ Curves (4 Types)",
      tag: "Theory 2",
      sheetRef: { unitId: "lec-ch3", page: 33, label: "View Lec Ch. 3 Slides 32–35" },
      summary:
        "Defines passive filters as networks built strictly from $R, L, C$ elements and sketches all four types: Low-Pass and High-Pass (both Ideal brick-wall and Actual smooth curves with $1/\\sqrt{2}$ at $\\omega_c$), plus ideal Band-Pass and Band-Stop filters.",
      givens: "Passive elements only ($R, L, C$ — no op-amps or external power supply, so $|H(\\omega)|_{\\max} \\le 1$).",
      formulas: [
        { label: "Half-Power Cutoff Level", latex: "|H(\\omega_c)| = \\frac{1}{\\sqrt{2}}\\,|H|_{\\max} \\approx 0.7071\\,|H|_{\\max} \\;(-3\\text{ dB})" }
      ],
      steps: [
        {
          heading: "1. Top header — `Passive filters: Consists only of Passive element R, L, C`",
          body: "Because there are no active amplifiers (like op-amps) injecting external power, a passive filter cannot amplify the overall transfer ratio above $1$ — that is why every graph's maximum vertical height is labeled $1$.",
          math: "|H(\\omega)|_{\\max} \\le 1"
        },
        {
          heading: "2. Sketch [1] — Low Pass Filter (left: `Ideal`, right: `actual`)",
          body: "The shaded **Ideal** brick wall passes every frequency from $0$ to $\\omega_c$ with gain $1$ and drops instantly to $0$ past $\\omega_c$. Real $R, L, C$ elements cannot drop vertically, so the **actual** curve on the right starts at $1$, bends smoothly downward, and crosses **$\\frac{1}{\\sqrt{2}}$** at $\\omega_c$. **Why $\\frac{1}{\\sqrt{2}}$?** Because power is proportional to $|H|^2$, and $(1/\\sqrt{2})^2 = 1/2$ (half power, $-3\\text{ dB}$).",
          math: "\\text{LPF passes } 0 \\le \\omega \\le \\omega_c,\\qquad |H(\\omega_c)| = \\frac{1}{\\sqrt{2}}"
        },
        {
          heading: "3. Sketch [2] — High Pass Filter (left: `Ideal`, right: actual)",
          body: "The exact mirror image of the LPF: the **Ideal** curve blocks everything below $\\omega_c$ and passes everything above $\\omega_c$ at gain $1$. The **actual** curve on the right starts at $0$ (blocking DC), rises smoothly through $\\frac{1}{\\sqrt{2}}$ at $\\omega_c$, and levels off toward $1$ as $\\omega \\to \\infty$.",
          math: "\\text{HPF passes } \\omega \\ge \\omega_c,\\qquad |H(\\omega_c)| = \\frac{1}{\\sqrt{2}}"
        },
        {
          heading: "4. Sketches [3] & [4] — Band Pass Filter & Band Stop Filter (Ideal)",
          body: "In **[3] Band Pass**, only frequencies inside the shaded window $[\\omega_1, \\omega_2]$ pass through at gain $1$, while very low and very high frequencies are blocked (gain $0$). In **[4] Band Stop** (also called notch/band-reject), the window $[\\omega_1, \\omega_2]$ is blocked (gain $0$) while frequencies below $\\omega_1$ and above $\\omega_2$ pass at gain $1$.",
          math: "\\text{BPF passes } [\\omega_1,\\omega_2];\\qquad \\text{BSF rejects } [\\omega_1,\\omega_2]"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice the stray `* Ser` clipped at the top-right edge of the scan — that is just the margin edge peeking from another page, not part of this heading.",
        "Although $|H(\\omega)| \\le 1$ for a passive voltage divider output, individual reactive voltages $V_L$ or $V_C$ inside a resonant series RLC circuit *can* exceed $V_{\\text{in}}$ by factor $Q$!"
      ],
      selfCheck: {
        question: "At the cutoff frequency $\\omega_c$, why is $|H(\\omega_c)| = 1/\\sqrt{2}$ called the half-power point?",
        answer: "Because power is proportional to $|H|^2$, and $(1/\\sqrt{2})^2 = 1/2$ (half the maximum passband power, or $-3.01\\text{ dB}$)."
      },
      pairedLecture: {
        unitId: "lec-ch3",
        syncPages: [32, 33, 34, 35],
        refOnly: false,
        slides: [
          { page: 33, label: "Ch.3 p.33", title: "Filter Definition & Types", image: "assets/pages/lec-ch3/page-33.jpg" },
          { page: 34, label: "Ch.3 p.34", title: "Ideal Filter Brick-Wall Specifications", image: "assets/pages/lec-ch3/page-34.jpg" },
          { page: 35, label: "Ch.3 p.35", title: "Ideal vs. Practical Filter Curves", image: "assets/pages/lec-ch3/page-35.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sec4/page-03.jpg",
      title: "Filter Classification Table: $H(0)$, $H(\\infty)$, and $H(\\omega_c\\text{ or }\\omega_0)$",
      tag: "Theory 2",
      sheetRef: { unitId: "lec-ch3", page: 34, label: "Match with Ch. 3 Slide 34" },
      summary:
        "A single 4-row reference table summarizing the magnitude of $H(\\omega)$ at DC ($\\omega=0$), infinite frequency ($\\omega\\to\\infty$), and the key frequency ($\\omega_c$ or $\\omega_0$) for Low Pass, High Pass, Band Pass, and Band Stop filters.",
      givens: "",
      formulas: [
        { label: "LPF & HPF", latex: "\\text{LPF: }(1,\\;0,\\;\\tfrac{1}{\\sqrt{2}}),\\qquad \\text{HPF: }(0,\\;1,\\;\\tfrac{1}{\\sqrt{2}})" },
        { label: "BPF & BSF", latex: "\\text{BPF: }(0,\\;0,\\;1),\\qquad \\text{BSF: }(1,\\;1,\\;0)" }
      ],
      steps: [
        {
          heading: "1. Why columns $H(0)$ and $H(\\infty)$ are all you need to identify a filter",
          body: "Instead of doing heavy algebra first, test any circuit at the two extremes: at DC ($\\omega = 0$), every inductor $L$ becomes a **short circuit** ($Z_L = 0$) and every capacitor $C$ becomes an **open circuit** ($Z_C = \\infty$). At $\\omega \\to \\infty$, they flip: $L$ becomes **open** and $C$ becomes **short**. Each of the four filter types has a unique pair $(H(0), H(\\infty))$!",
          math: "\\omega = 0:\\; L\\to\\text{SC},\\; C\\to\\text{OC};\\qquad \\omega \\to \\infty:\\; L\\to\\text{OC},\\; C\\to\\text{SC}"
        },
        {
          heading: "2. Rows 1 & 2 — Low Pass `(1, 0, 1/√2)` and High Pass `(0, 1, 1/√2)`",
          body: "Read across the top two rows: **Low Pass** gives $H(0)=1$ (passes DC) and $H(\\infty)=0$ (blocks high frequencies), dropping to $\\frac{1}{\\sqrt{2}}$ at its cutoff $\\omega_c$. **High Pass** is opposite: $H(0)=0$ and $H(\\infty)=1$, rising to $\\frac{1}{\\sqrt{2}}$ at $\\omega_c$.",
          math: "\\text{LPF: } (1, 0) \\text{ with } H(\\omega_c)=\\frac{1}{\\sqrt{2}},\\qquad \\text{HPF: } (0, 1) \\text{ with } H(\\omega_c)=\\frac{1}{\\sqrt{2}}"
        },
        {
          heading: "3. Rows 3 & 4 — Band Pass `(0, 0, 1)` and Band Stop `(1, 1, 0)`",
          body: "Read the bottom two rows: **Band Pass** blocks both extremes ($H(0)=0, H(\\infty)=0$) and **peaks** at $H(\\omega_0)=1$ at its center (resonant) frequency $\\omega_0$. **Band Stop** passes both extremes ($H(0)=1, H(\\infty)=1$) and **nulls** to $H(\\omega_0)=0$ at $\\omega_0$. Notice why the last column header says $H(\\omega_c)$ or $H(\\omega_0)$: $\\omega_c$ is the $-3\\text{ dB}$ edge of LPF/HPF, while $\\omega_0$ is the center peak/null of BPF/BSF.",
          math: "\\text{BPF: } (0, 0, H(\\omega_0)=1),\\qquad \\text{BSF: } (1, 1, H(\\omega_0)=0)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Remember this table assumes normalized passive filters with passband gain $1$. If a circuit has a resistor divider at the passband, the `1` becomes that constant passband ratio $K < 1$ (and $1/\\sqrt{2}$ becomes $K/\\sqrt{2}$)."
      ],
      selfCheck: {
        question: "If a passive circuit gives $|H(0)|=1$ and $|H(\\infty)|=1$, which filter type is it and what happens at $\\omega_0$?",
        answer: "Band-Stop (Band-Reject / Notch) Filter, where ideal $|H(\\omega_0)| = 0$ at resonance $\\omega_0$."
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sec4/page-04.jpg",
      title: "Series Resonance — Impedance $Z(\\omega)$ & Resonant Frequency $\\omega_0$",
      tag: "Theory 3",
      sheetRef: { unitId: "lec-ch3", page: 36, label: "View Lec Ch. 3 Slides 36–38" },
      summary:
        "Draws a series RLC circuit driven by $V_m\\angle\\phi$, writes its total impedance $Z(\\omega)$ in rectangular form, applies the resonance condition $\\text{Im}(Z)=0$ ($|X_L|=|X_C|$), and derives $\\omega_0 = 1/\\sqrt{LC}$ and $f_0 = 1/(2\\pi\\sqrt{LC})$.",
      givens: "AC voltage source $V_m\\angle\\phi$ driving series $R$, $L$, and $C$.",
      formulas: [
        { label: "Series Impedance", latex: "Z = R + j\\omega L + \\frac{1}{j\\omega C} = R + j\\left(\\omega L - \\frac{1}{\\omega C}\\right)" },
        { label: "Resonance Condition", latex: "\\text{Im}(Z) = 0 \\iff |X_L| = |X_C| \\iff \\omega_0 L = \\frac{1}{\\omega_0 C}" },
        { label: "Resonant Frequency", latex: "\\omega_0 = \\frac{1}{\\sqrt{LC}}\\;\\text{rad/s},\\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}\\;\\text{Hz}" }
      ],
      steps: [
        {
          heading: "1. Top-right circuit & Arabic note (`يحدث الرنين عندما X_L = X_C`)",
          body: "The circuit connects $V_m\\angle\\phi$, $R$, $L$, and $C$ in one single loop (series). **Why add impedances $Z$ instead of admittances $Y$?** Because elements in series share the same current, so total impedance is simply the sum $Z_R + Z_L + Z_C$. The Arabic line summarizes the physics: resonance happens when inductive and capacitive reactances are equal and cancel each other, leaving only $R$.",
          math: "Z = R + j\\omega L + \\frac{1}{j\\omega C}"
        },
        {
          heading: "2. Line 2 under `From the Circuit` — rewrite $\\frac{1}{j\\omega C}$ as $\\frac{-j}{\\omega C}$",
          body: "**Why did the `+` sign turn into a `-` sign inside the parentheses?** Because $\\frac{1}{j} = \\frac{1}{j}\\cdot\\frac{-j}{-j} = \\frac{-j}{-j^2} = -j$ (since $j^2 = -1$). Grouping the two imaginary terms together reveals $j(\\omega L - \\frac{1}{\\omega C})$, making it obvious that $X_L$ and $X_C$ pull in opposite phase directions ($+90^\\circ$ vs. $-90^\\circ$).",
          math: "Z = R + j\\left(\\omega L - \\frac{1}{\\omega C}\\right)"
        },
        {
          heading: "3. `@ Resonance` — set $\\text{Im}(Z) = 0$ and solve for $\\omega_0$ and $f_0$",
          body: "Setting the boxed condition $\\text{Im}(Z) = 0$ means $|X_L| = |X_C|$, so $\\omega_0 L = \\frac{1}{\\omega_0 C}$. Multiply both sides by $\\omega_0$ and divide by $L$ to get $\\omega_0^2 = \\frac{1}{LC}$, then take the positive square root for angular resonant frequency $\\omega_0$ in rad/s. Finally, using $\\omega_0 = 2\\pi f_0$, divide by $2\\pi$ to get $f_0$ in Hz.",
          math: "\\omega_0 = \\frac{1}{\\sqrt{LC}}\\;\\text{rad/s},\\qquad f_0 = \\frac{\\omega_0}{2\\pi} = \\frac{1}{2\\pi\\sqrt{LC}}\\;\\text{Hz}"
        }
      ],
      arabicNotes: [
        { arabic: "يحدث الرنين عندما $X_L = X_C$ وبالتالي تصبح الدائرة $R$ فقط", english: "Resonance occurs when $X_L = X_C$, and consequently the circuit behaves purely as $R$." }
      ],
      watchOuts: [
        "Always check whether a question asks for $\\omega_0$ (rad/s) or $f_0$ (Hz) — forgetting the $2\\pi$ factor is one of the most common exam mistakes!"
      ],
      selfCheck: {
        question: "At resonance $\\omega = \\omega_0$, what is the phase angle between source voltage $\\mathbf{V}$ and series current $\\mathbf{I}$?",
        answer: "$0^\\circ$ (unity power factor $\\cos\\phi = 1$), because $Z = R$ is purely real."
      },
      pairedLecture: {
        unitId: "lec-ch3",
        syncPages: [36, 37, 38],
        refOnly: false,
        slides: [
          { page: 36, label: "Ch.3 p.36", title: "Series RLC Resonance Conditions", image: "assets/pages/lec-ch3/page-36.jpg" },
          { page: 37, label: "Ch.3 p.37", title: "Impedance Z(ω) = R + j(ωL - 1/ωC) Plots", image: "assets/pages/lec-ch3/page-37.jpg" },
          { page: 38, label: "Ch.3 p.38", title: "5 Key Properties at Series Resonance", image: "assets/pages/lec-ch3/page-38.jpg" }
        ],
        lectureExtras: [
          "**Slide 38 (All 5 Properties at Resonance):** (1) $Z = R$ (minimum), (2) current $\\mathbf{I}$ and voltage $\\mathbf{V}$ are in phase ($\\cos\\theta=1$), (3) current amplitude is maximum $V_m/R$, (4) $V_L$ and $V_C$ can greatly exceed source voltage $V_m$ by factor $Q$, (5) resonant frequency $\\omega_0 = 1/\\sqrt{LC}$."
        ]
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sec4/page-05.jpg",
      title: "Series Resonance Curves ($|Z|$, $X$, $|I|$), Bandwidth & Half-Power",
      tag: "Theory 3",
      sheetRef: { unitId: "lec-ch3", page: 41, label: "View Lec Ch. 3 Slides 39–44" },
      summary:
        "Sketches $|Z|$ vs. $\\omega$, $X_L$ & $X_C$ vs. $\\omega$, and the bell-shaped $|I|$ curve; lists the three properties at $\\omega=\\omega_0$; and defines Bandwidth $BW = \\omega_2 - \\omega_1$ and half-power points where $I = I_m/\\sqrt{2}$ and $P = \\frac{1}{2}P_{\\omega_0}$.",
      givens: "Series RLC circuit driven by peak voltage $V_m$ with resonant peak current $I_m = V_m/R$.",
      formulas: [
        { label: "At $\\omega = \\omega_0$", latex: "Z = R,\\quad I = \\frac{V_m}{R} = I_m,\\quad \\cos\\phi = 1,\\quad P_{\\omega_0} = I_{\\text{rms}}^2 R = \\frac{1}{2}I_m^2 R = \\frac{1}{2}\\frac{V_m^2}{R}" },
        { label: "Bandwidth & Half-Power", latex: "BW = \\omega_2 - \\omega_1\\;(\\text{rad/s}) = f_2 - f_1\\;(\\text{Hz}),\\qquad P_{\\omega_1,\\omega_2} = \\frac{1}{2}P_{\\omega_0}" }
      ],
      steps: [
        {
          heading: "1. Top-left & top-right graphs — $|Z|$ vs. $\\omega$ and $X_L, X_C$ vs. $\\omega$",
          body: "On the **top-right** graph, $X_L = \\omega L$ rises linearly from $0$ while $X_C = 1/(\\omega C)$ falls as a hyperbola; they cross at $\\omega_0$ (`X_L = X_C`). Therefore, on the **top-left** graph, $|Z| = \\sqrt{R^2 + (X_L - X_C)^2}$ hits its **minimum value $R$** right at $\\omega_0$ (`Series Resonance`). **Why is the left side labeled Capacitive and the right side Inductive?** For $\\omega < \\omega_0$, $X_C > X_L$ so the capacitor dominates; for $\\omega > \\omega_0$, $X_L > X_C$ so the inductor dominates.",
          math: "\\omega < \\omega_0:\\; X_C > X_L\\;(\\text{Capacitive});\\qquad \\omega > \\omega_0:\\; X_L > X_C\\;(\\text{Inductive})"
        },
        {
          heading: "2. Middle list — `@ ω = ω_0` (items ①, ②, ③)",
          body: "Since reactive parts cancel: ① $Z = R$ (minimum possible impedance), ② $I = V_m/Z = V_m/R$ (the **maximum** current, as the Arabic note explains: `ويكون اقصى تيار لان المعاوقه قلت`), and ③ power factor $\\cos\\phi = 1$ because phase angle $\\phi = 0^\\circ$ (purely resistive).",
          math: "Z_{\\min} = R \\implies I_{\\max} = \\frac{V_m}{R} = I_m,\\qquad \\cos\\phi = 1"
        },
        {
          heading: "3. Bottom graph & Arabic note — `Band width` and the `I_m/√2` level",
          body: "The bottom-right bell curve plots $|I|$ vs. $\\omega$, peaking at $I_m = V_m/R$ at $\\omega_0$. The Arabic note defines Bandwidth as the frequency range where the curve is at or above $\\frac{\\text{Max}}{\\sqrt{2}}$ (`Range الترددات تكون عندها قيمة الموجة تساوي Max/√2`). Those two intersections mark $\\omega_1$ and $\\omega_2$, giving $BW = \\omega_2 - \\omega_1$ (rad/s) or $f_2 - f_1$ (Hz).",
          math: "BW = \\omega_2 - \\omega_1\\;(\\text{rad/s}) = f_2 - f_1\\;(\\text{Hz})"
        },
        {
          heading: "4. Bottom lines — half-power points & why $P$ has a $\\frac{1}{2}$ factor",
          body: "At $\\omega_1$ and $\\omega_2$, current falls to $I_m/\\sqrt{2}$, so average power falls to half of the resonant power: $P_{\\omega_1,\\omega_2} = \\frac{1}{2}P_{\\omega_0}$. **Why does the last line write $P = \\frac{1}{2}I_m^2 R$ instead of $I_m^2 R$?** Because average AC power uses **RMS** current ($I_{\\text{rms}} = I_m/\\sqrt{2}$), and squaring $1/\\sqrt{2}$ produces the $\\frac{1}{2}$ factor: $P = I_{\\text{rms}}^2 R = \\frac{1}{2}I_m^2 R = \\frac{1}{2}V_m^2/R$.",
          math: "P_{\\omega_0} = I_{\\text{rms}}^2 R = \\frac{1}{2}I_m^2 R = \\frac{1}{2}\\frac{V_m^2}{R},\\qquad P_{\\omega_1,\\omega_2} = \\frac{1}{2}P_{\\omega_0}"
        }
      ],
      arabicNotes: [
        { arabic: "ويكون أقصى تيار لأن المعاوقة قلت", english: "And the current is maximum because impedance reached its minimum ($R$)." },
        { arabic: "Range الترددات يكون عندها قيمة الموجة تساوي $\\frac{\\text{Max}}{\\sqrt{2}}$", english: "Bandwidth is the frequency range between points where the wave magnitude equals $\\text{Max}/\\sqrt{2}$." }
      ],
      watchOuts: [
        "Always check whether a source gives peak amplitude $V_m$ or RMS value $V_{\\text{rms}}$: for sinusoidal sources like $20\\sin(\\omega t)$, $20$ is $V_m$, so $P = \\frac{1}{2}V_m^2/R$!"
      ],
      selfCheck: {
        question: "If a series RLC circuit has $V_m = 20\\text{ V}$ and $R = 2\\,\\Omega$, what is the power dissipated at $\\omega_0$ and at $\\omega_1$?",
        answer: "$P(\\omega_0) = \\frac{20^2}{2(2)} = 100\\text{ W}$; at $\\omega_1$, $P(\\omega_1) = \\frac{1}{2}(100) = 50\\text{ W}$."
      },
      pairedLecture: {
        unitId: "lec-ch3",
        syncPages: [39, 40, 41, 42, 43, 44],
        refOnly: false,
        slides: [
          { page: 41, label: "Ch.3 p.41", title: "Magnitude & Cutoff Points of Series RLC", image: "assets/pages/lec-ch3/page-41.jpg" },
          { page: 43, label: "Ch.3 p.43", title: "Half-Power Current Derivation", image: "assets/pages/lec-ch3/page-43.jpg" },
          { page: 44, label: "Ch.3 p.44", title: "Power at Half-Power Frequencies", image: "assets/pages/lec-ch3/page-44.jpg" }
        ],
        lectureExtras: []
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sec4/page-06.jpg",
      title: "Series Half-Power Cutoffs $\\omega_1, \\omega_2$ & Quality Factor $Q$",
      tag: "Theory 3",
      sheetRef: { unitId: "lec-ch3", page: 45, label: "View Lec Ch. 3 Slides 45–51" },
      summary:
        "Writes half-power dissipation $\\frac{1}{2}\\cdot\\frac{1}{2}I_m^2 R$, derives exact series cutoff frequencies $\\omega_1, \\omega_2$ from $|Z|=\\sqrt{2}R$, states $\\omega_0=\\sqrt{\\omega_1\\omega_2}$, and defines Quality Factor $Q$ and its inverse relation with $BW$.",
      givens: "At $\\omega_1, \\omega_2$: $I = I_m/\\sqrt{2} \\iff |Z| = \\sqrt{2}R$.",
      formulas: [
        { label: "Exact Series Cutoffs", latex: "\\omega_1 = -\\frac{R}{2L} + \\sqrt{\\frac{R^2}{4L^2} + \\frac{1}{LC}},\\qquad \\omega_2 = +\\frac{R}{2L} + \\sqrt{\\frac{R^2}{4L^2} + \\frac{1}{LC}}" },
        { label: "Geometric Mean", latex: "\\omega_0 = \\sqrt{\\omega_1\\,\\omega_2}" },
        { label: "Quality Factor & Bandwidth", latex: "Q = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 R C} = \\frac{\\omega_0}{BW},\\qquad BW = \\frac{R}{L} = \\frac{\\omega_0}{Q}" }
      ],
      steps: [
        {
          heading: "1. Top lines — why there are TWO $\\frac{1}{2}$ factors at $\\omega_1$ and $\\omega_2$",
          body: "Line 2 writes $P = \\frac{1}{2}\\cdot\\frac{1}{2}I_m^2 R = \\frac{1}{2}\\cdot\\frac{1}{2}V_m^2/R$. One $\\frac{1}{2}$ comes from converting peak amplitude to RMS ($I_{\\text{rms}}^2 = \\frac{1}{2}I_m^2$), and the second $\\frac{1}{2}$ comes from being at a **half-power** point where $I = I_m/\\sqrt{2}$ (giving another $(1/\\sqrt{2})^2 = 1/2$).",
          math: "P(\\omega_1,\\omega_2) = \\frac{1}{2}\\cdot\\frac{1}{2}I_m^2 R = \\frac{1}{4}I_m^2 R = \\frac{1}{4}\\frac{V_m^2}{R}"
        },
        {
          heading: "2. Middle derivation — from $Z = \\sqrt{2}R$ to exact $\\omega_1, \\omega_2$",
          body: "**Why set $Z = \\sqrt{2}R$?** Because $I = V_m/|Z| = (V_m/R)/\\sqrt{2}$ forces $|Z| = \\sqrt{2}R$. Squaring both sides gives $R^2 + (\\omega L - \\frac{1}{\\omega C})^2 = 2R^2$, so $\\omega L - \\frac{1}{\\omega C} = \\mp R$. Solving the two quadratics (and keeping only positive frequencies) yields $\\omega_1$ (lower cutoff $f_L$, with **$-R/(2L)$**) and $\\omega_2$ (upper cutoff $f_H$, with **$+R/(2L)$**). Notice $\\omega_2 - \\omega_1$ cancels the square root cleanly to give $BW = R/L$, and multiplying $\\omega_1\\omega_2$ gives $\\omega_0 = \\sqrt{\\omega_1\\omega_2}$ (geometric mean, NOT arithmetic average!).",
          math: "\\omega_1 = -\\frac{R}{2L} + \\sqrt{\\frac{R^2}{4L^2} + \\frac{1}{LC}},\\qquad \\omega_2 = \\frac{R}{2L} + \\sqrt{\\frac{R^2}{4L^2} + \\frac{1}{LC}}"
        },
        {
          heading: "3. Bottom section — `Quality Factor (Q)` (`مقياس لمعامل جودة الإشارة`)",
          body: "The two cloud-boxed formulas measure how **sharp** (selective) the resonance peak is. **Why is $Q \\propto 1/BW$?** Since $Q = \\omega_0/BW = \\omega_0 L/R$, a smaller resistor $R$ shrinks $BW = R/L$ and raises $Q$, producing a taller, narrower bell curve that selects a tight band of frequencies around $\\omega_0$ (and $\\omega_0 L/R = 1/(\\omega_0 RC)$ because $\\omega_0 L = 1/(\\omega_0 C)$ at resonance!).",
          math: "Q = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 RC},\\qquad BW = \\frac{R}{L} = \\frac{\\omega_0}{Q} \\implies Q \\propto \\frac{1}{BW}"
        }
      ],
      arabicNotes: [
        { arabic: "مقياس لمعامل جودة الإشارة", english: "A measure of the signal selectivity / resonance quality factor." }
      ],
      watchOuts: [
        "**Lecture Slide 49 Erratum:** Chapter 3 Slide 49 accidentally reverses the signs on $\\frac{R}{2L}$ inside $\\omega_1$ and $\\omega_2$ ($+\\frac{R}{2L}$ written on $\\omega_1$ and $-\\frac{R}{2L}$ on $\\omega_2$). **Section 4 Page 6 has the CORRECT signs**: $-\\frac{R}{2L}$ for lower cutoff $\\omega_1$ and $+\\frac{R}{2L}$ for upper cutoff $\\omega_2$!"
      ],
      selfCheck: {
        question: "In a series RLC circuit, if you double $R$ while keeping $L$ and $C$ fixed, what happens to $\\omega_0$, $BW$, and $Q$?",
        answer: "$\\omega_0 = 1/\\sqrt{LC}$ stays unchanged, $BW = R/L$ doubles, and $Q = \\omega_0/BW$ halves (broader resonance peak)."
      },
      pairedLecture: {
        unitId: "lec-ch3",
        syncPages: [45, 46, 47, 48, 49, 50, 51],
        refOnly: false,
        slides: [
          { page: 45, label: "Ch.3 p.45", title: "Half-Power Quadratic Setup", image: "assets/pages/lec-ch3/page-45.jpg" },
          { page: 46, label: "Ch.3 p.46", title: "Bandwidth B = R/L = ω₀/Q", image: "assets/pages/lec-ch3/page-46.jpg" },
          { page: 49, label: "Ch.3 p.49", title: "Parameters in Terms of Q (Watch Sign Typo!)", image: "assets/pages/lec-ch3/page-49.jpg" },
          { page: 50, label: "Ch.3 p.50", title: "Effect of Q on Selectivity", image: "assets/pages/lec-ch3/page-50.jpg" }
        ],
        lectureExtras: [
          "**Slides 48 & 50:** Show graphically that as $Q$ increases (or $R$ decreases in series RLC), the resonance curve becomes sharper and narrower ($Q > 10$ considered high selectivity)."
        ]
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sec4/page-07.jpg",
      title: "High-$Q$ Approximation ($Q \\ge 10$) & Parallel Resonance Admittance $Y$",
      tag: "Theory 3 & 4",
      sheetRef: { unitId: "lec-ch3", page: 57, label: "View Lec Ch. 3 Slides 57–63" },
      summary:
        "Gives the symmetric High-$Q$ cutoff shortcut ($Q \\ge 10$), then switches to **Parallel Resonance** with a current-source $R \\parallel L \\parallel C$ circuit, summing admittances $Y_{\\text{total}} = Y_1+Y_2+Y_3$ and setting $\\text{Im}(Y)=0$ to get $\\omega_0 = 1/\\sqrt{LC}$.",
      givens: "Top: Any resonant RLC circuit with $Q \\ge 10$. Bottom: Current source $I_m\\angle\\phi$ feeding $R \\parallel L \\parallel C$.",
      formulas: [
        { label: "High-Q Approximation ($Q \\ge 10$)", latex: "\\omega_1 \\approx \\omega_0 - \\frac{BW}{2},\\qquad \\omega_2 \\approx \\omega_0 + \\frac{BW}{2}" },
        { label: "Parallel Admittance", latex: "Y_{\\text{total}} = \\frac{1}{R} + \\frac{1}{j\\omega L} + j\\omega C = \\frac{1}{R} + j\\left(\\omega C - \\frac{1}{\\omega L}\\right)" },
        { label: "Parallel Resonance", latex: "\\text{Im}(Y) = 0 \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}}\\;\\text{rad/s},\\quad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}\\;\\text{Hz}" }
      ],
      steps: [
        {
          heading: "1. Top section — High-$Q$ shortcut (`if Q ≥ 10`)",
          body: "Look at the Arabic reason written beside the formulas: `لان الكيرف يكون متماثل حول ω_0` (because the curve becomes symmetric around $\\omega_0$). Mathematically, when $Q \\ge 10$, $\\frac{R^2}{4L^2} \\ll \\frac{1}{LC}$ inside the exact square root, so $\\sqrt{\\frac{R^2}{4L^2} + \\frac{1}{LC}} \\approx \\omega_0$, collapsing the exact formulas to $\\omega_0 \\mp BW/2$!",
          math: "\\omega_1 \\approx \\omega_0 - \\frac{BW}{2},\\qquad \\omega_2 \\approx \\omega_0 + \\frac{BW}{2}"
        },
        {
          heading: "2. Middle circuit & `Y_total` — why we sum $Y$ instead of $Z$",
          body: "The circuit connects current source $I_m\\angle\\phi$, $R$, $L$, and $C$ all **in parallel** (sharing the same voltage). **Why use admittance $Y = 1/Z$ here?** Because parallel admittances add directly with no messy product-over-sum fractions: $Y_1 = 1/R$, $Y_2 = 1/(j\\omega L)$, and $Y_3 = \\frac{1}{1/(j\\omega C)} = j\\omega C$.",
          math: "Y_{\\text{total}} = Y_1 + Y_2 + Y_3 = \\frac{1}{R} + \\frac{1}{j\\omega L} + j\\omega C"
        },
        {
          heading: "3. Grouping terms & `@ Resonance: Img(Y) = 0`",
          body: "Using $\\frac{1}{j\\omega L} = \\frac{-j}{\\omega L}$, combine the imaginary parts into $j(\\omega C - \\frac{1}{\\omega L})$. Setting $\\text{Im}(Y) = 0$ gives $\\omega_0 C = \\frac{1}{\\omega_0 L}$, which solves to the exact same $\\omega_0 = \\frac{1}{\\sqrt{LC}}$ and $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$ as series resonance (for an *ideal* parallel RLC where $R$, $L$, and $C$ are strictly in parallel).",
          math: "\\omega_0 C = \\frac{1}{\\omega_0 L} \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}}\\;\\text{rad/s},\\quad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}\\;\\text{Hz}"
        }
      ],
      arabicNotes: [
        { arabic: "لأن الكيرف يكون متماثل حول $\\omega_0$", english: "Because the resonance curve becomes symmetric around $\\omega_0$ (when $Q \\ge 10$)." }
      ],
      watchOuts: [
        "Notice Series–Parallel **duality**: $R \\leftrightarrow G=1/R$, $L \\leftrightarrow C$, $Z \\leftrightarrow Y$, and $V \\leftrightarrow I$.",
        "Warning: $\\omega_0 = 1/\\sqrt{LC}$ ONLY holds for an ideal parallel RLC. If a resistor is inside the $L$ or $C$ branch (like Problems 3 & 4 on p.11), you MUST compute total $Y(\\omega)$ and set $\\text{Im}(Y)=0$!"
      ],
      selfCheck: {
        question: "At parallel resonance $\\omega = \\omega_0$, what is the equivalent impedance of the $L \\parallel C$ sub-tank alone?",
        answer: "Infinite impedance (open circuit), because $Y_{LC}(\\omega_0) = j(\\omega_0 C - \\frac{1}{\\omega_0 L}) = 0$, so ALL source current $I_m$ flows through $R$!"
      },
      pairedLecture: {
        unitId: "lec-ch3",
        syncPages: [57, 58, 59, 60, 61, 62, 63],
        refOnly: false,
        slides: [
          { page: 57, label: "Ch.3 p.57", title: "Parallel RLC Resonance Overview", image: "assets/pages/lec-ch3/page-57.jpg" },
          { page: 58, label: "Ch.3 p.58", title: "Parallel Admittance & Voltage Peak", image: "assets/pages/lec-ch3/page-58.jpg" },
          { page: 63, label: "Ch.3 p.63", title: "Voltage |V| vs. Frequency Curve", image: "assets/pages/lec-ch3/page-63.jpg" }
        ],
        lectureExtras: [
          "**Slides 60–62:** Note that in a current-driven parallel RLC circuit, the transfer curve $|V(\\omega)|$ (and resistor current fraction) has the exact same bell-shaped Band-Pass resonance shape as $|I(\\omega)|$ in a voltage-driven series RLC circuit!"
        ]
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sec4/page-08.jpg",
      title: "Parallel Resonance $BW$, $Q$ & Sign Erratum on Handwritten $\\omega_1$",
      tag: "Theory 4 · Erratum",
      sheetRef: { unitId: "lec-ch3", page: 64, label: "View Lec Ch. 3 Slides 64–67" },
      summary:
        "Continues Parallel Resonance: properties at $\\omega_0$ ($Y=1/R, Z=R, \\cos\\phi=1$), the $|V|$ bell curve peaking at $I_m R = V_m$, $BW = 1/(RC)$, $Q = \\omega_0 RC = R/(\\omega_0 L)$, High-$Q$ formulas, and flags a **critical sign typo** in handwritten $\\omega_1$.",
      givens: "Parallel $R \\parallel L \\parallel C$ driven by current source $I_m\\angle\\phi$.",
      formulas: [
        { label: "Correct Parallel Cutoffs", latex: "\\omega_1 = -\\frac{1}{2RC} + \\sqrt{\\frac{1}{4R^2C^2} + \\frac{1}{LC}},\\qquad \\omega_2 = +\\frac{1}{2RC} + \\sqrt{\\frac{1}{4R^2C^2} + \\frac{1}{LC}}" },
        { label: "Parallel $BW$ & $Q$", latex: "BW = \\omega_2 - \\omega_1 = \\frac{1}{RC},\\qquad Q = \\frac{\\omega_0}{B} = \\omega_0 R C = \\frac{R}{\\omega_0 L}" }
      ],
      steps: [
        {
          heading: "1. Top lines — `@ Resonance ω = ω_0`",
          body: "When $\\text{Im}(Y) = 0$, admittance drops to its **minimum** $Y = 1/R$. Therefore impedance hits its **maximum** $Z = 1/Y = R$ (the exact opposite of series resonance, where $Z$ was minimum!), and power factor is $\\cos\\phi = 1$.",
          math: "Y_{\\min} = \\frac{1}{R} \\implies Z_{\\max} = R,\\qquad \\cos\\phi = 1"
        },
        {
          heading: "2. Middle graph — `V` vs. `ω` and half-power bandwidth",
          body: "Since the circuit is driven by current source $I_m$, node voltage is $V = I_m/|Y|$, so $|V|$ peaks at $V_m = I_m R$ at $\\omega_0$. At $\\omega_1$ and $\\omega_2$, $|V|$ drops to $V_m/\\sqrt{2}$, making power half the peak ($P_{\\omega_1,\\omega_2} = \\frac{1}{2}P(\\omega_0)$). Bandwidth is $BW = \\omega_2 - \\omega_1$ (rad/s) $= f_2 - f_1$ (Hz).",
          math: "V_m = I_m R,\\qquad |V(\\omega_{1,2})| = \\frac{V_m}{\\sqrt{2}},\\qquad P_{\\omega_1,\\omega_2} = \\frac{1}{2}P(\\omega_0)"
        },
        {
          heading: "3. Exact $\\omega_1, \\omega_2$ lines (with handwritten sign erratum!) & `BW = 1/(RC)`",
          body: "By duality with series RLC ($R/L \\to 1/(RC)$), solving $|Y| = \\sqrt{2}/R$ yields two positive cutoff frequencies whose difference is the boxed formula $BW = \\omega_2 - \\omega_1 = \\frac{1}{RC}$. **Watch out:** the photo accidentally wrote $\\omega_1 = \\frac{1}{2RC} - \\sqrt{\\cdots}$ (which gives a *negative* frequency!); the correct formula has `−` on the first term and `+` on the square root (see Watch Out below).",
          math: "\\omega_1 = -\\frac{1}{2RC} + \\sqrt{\\frac{1}{4R^2C^2} + \\frac{1}{LC}},\\qquad BW = \\omega_2 - \\omega_1 = \\frac{1}{RC}"
        },
        {
          heading: "4. Bottom boxed `Quality factor` & `for Q ≥ 10` shortcut",
          body: "Substitute $BW = 1/(RC)$ into $Q = \\omega_0/B$ to get $Q = \\omega_0 RC$. Using $\\omega_0^2 LC = 1$ gives the equivalent form $Q = R/(\\omega_0 L)$. Notice $R$ is now on the **top** of $Q$ (unlike series RLC where $R$ is on the bottom!): a *larger* parallel resistance wastes less current and makes resonance *sharper*. When $Q \\ge 10$, use the same symmetric approximation $\\omega_{1,2} \\approx \\omega_0 \\mp BW/2$.",
          math: "Q = \\frac{\\omega_0}{B} = \\omega_0 RC = \\frac{R}{\\omega_0 L};\\qquad Q \\ge 10 \\implies \\omega_{1,2} \\approx \\omega_0 \\mp \\frac{BW}{2}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**CRITICAL HANDWRITTEN ERRATUM ON PAGE 8:** The photo writes $\\omega_1 = \\frac{1}{2RC} - \\sqrt{\\frac{1}{4R^2C^2} + \\frac{1}{LC}}$. Because $\\sqrt{\\frac{1}{4R^2C^2} + \\frac{1}{LC}} > \\frac{1}{2RC}$, subtracting it makes **$\\omega_1 < 0$** (physically impossible!) and breaks $\\omega_2 - \\omega_1 = 1/(RC)$. As confirmed on **Lecture Slide 64**, the correct formula is **$\\omega_1 = -\\frac{1}{2RC} + \\sqrt{\\frac{1}{4R^2C^2} + \\frac{1}{LC}}$**."
      ],
      selfCheck: {
        question: "Compare $Q$ and $BW$ dependence on $R$ between Series RLC vs. Parallel RLC.",
        answer: "Series RLC: $BW = R/L$, $Q = \\omega_0 L/R$ (larger $R \\Rightarrow$ *larger* $BW$, *lower* $Q$). Parallel RLC: $BW = 1/(RC)$, $Q = \\omega_0 RC$ (larger $R \\Rightarrow$ *smaller* $BW$, *higher* $Q$)."
      },
      pairedLecture: {
        unitId: "lec-ch3",
        syncPages: [64, 65, 66, 67],
        refOnly: false,
        slides: [
          { page: 64, label: "Ch.3 p.64", title: "Correct Parallel Half-Power Formulas", image: "assets/pages/lec-ch3/page-64.jpg" },
          { page: 65, label: "Ch.3 p.65", title: "Parallel Q = ω₀RC & High-Q Formulas", image: "assets/pages/lec-ch3/page-65.jpg" },
          { page: 66, label: "Ch.3 p.66", title: "Full Series vs. Parallel Summary Table", image: "assets/pages/lec-ch3/page-66.jpg" }
        ],
        lectureExtras: [
          "**Lecture Slide 66 Master Comparison Table:** Memorize this 6-row table comparing $\\omega_0$, $Q$, $B$, $\\omega_1, \\omega_2$ (exact), and $\\omega_1, \\omega_2$ (high-$Q$) side-by-side for Series vs. Parallel RLC!"
        ]
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/sec4/page-09.jpg",
      title: "Problem 1 — Series RLC Resonance ($2\\,\\Omega, 1\\text{ mH}, 0.4\\,\\mu\\text{F}$)",
      tag: "Problem 1",
      sheetRef: null,
      summary:
        "Complete solution to Sheet Problem 1: finds $\\omega_0 = 50\\text{ krad/s}$, exact half-power frequencies $\\omega_1 = 49\\text{ krad/s}$ and $\\omega_2 = 51\\text{ krad/s}$, $BW = 2\\text{ krad/s}$, $Q = 25$, and peak currents $I(\\omega_0) = 10\\text{ A}$ and $I(\\omega_{1,2}) = 7.071\\text{ A}$.",
      givens: "Series RLC loop: $v_s(t) = 20\\sin(\\omega t)\\text{ V}$, $R = 2\\,\\Omega$, $L = 1\\text{ mH} = 10^{-3}\\text{ H}$, $C = 0.4\\,\\mu\\text{F} = 0.4\\times 10^{-6}\\text{ F}$.",
      formulas: [
        { label: "Resonant Frequency", latex: "\\omega_0 = \\frac{1}{\\sqrt{(1\\times 10^{-3})(0.4\\times 10^{-6})}} = 50\\text{ krad/s}" },
        { label: "Bandwidth & Quality Factor", latex: "BW = \\frac{R}{L} = 2\\text{ krad/s},\\qquad Q = \\frac{\\omega_0}{BW} = \\frac{50}{2} = 25" },
        { label: "Peak Currents", latex: "I(\\omega_0) = \\frac{V_m}{R} = 10\\text{ A},\\qquad I(\\omega_{1,2}) = \\frac{I_m}{\\sqrt{2}} = 7.071\\text{ A}" }
      ],
      steps: [
        {
          heading: "1. Part (a), line 1 — compute $\\omega_0$ from the series circuit",
          body: "Convert units to base SI first ($1\\text{ mH} = 10^{-3}\\text{ H}$, $0.4\\,\\mu\\text{F} = 0.4\\times 10^{-6}\\text{ F}$). Multiplying gives $LC = 0.4\\times 10^{-9} = 4\\times 10^{-10}$, whose square root is $2\\times 10^{-5}$. Inverting gives $5\\times 10^4\\text{ rad/s} = 50\\text{ krad/s}$.",
          math: "\\omega_0 = \\frac{1}{\\sqrt{4\\times 10^{-10}}} = \\frac{1}{2\\times 10^{-5}} = 50\\text{ krad/s}"
        },
        {
          heading: "2. Part (a), lines 2–5 — exact $\\omega_1$ and $\\omega_2$",
          body: "Plug into the exact **series** cutoff formula (correct `−` sign for $\\omega_1$, `+` sign for $\\omega_2$). First compute $\\frac{R}{2L} = \\frac{2}{2\\times 10^{-3}} = 10^3 = 1\\text{ krad/s}$, and $\\frac{1}{LC} = 2.5\\times 10^9 = 2500\\times 10^6$. Factoring out $10^3$ keeps every term cleanly in **krad/s**: $\\sqrt{1 + 2500} = \\sqrt{2501} \\approx 50.01$, so $\\omega_1 = -1 + 50.01 \\approx 49\\text{ krad/s}$ and $\\omega_2 = +1 + 50.01 \\approx 51\\text{ krad/s}$.",
          math: "\\omega_1 = -1 + \\sqrt{1 + 2500} \\approx 49\\text{ krad/s},\\qquad \\omega_2 = +1 + \\sqrt{1 + 2500} \\approx 51\\text{ krad/s}"
        },
        {
          heading: "3. Part (b) — compute $BW$ (two ways) and $Q$, plus Arabic high-$Q$ note",
          body: "Both $BW = \\omega_2 - \\omega_1 = 51 - 49$ and $BW = R/L = 2/10^{-3}$ give **$2\\text{ krad/s}$** (checking $R/L$ is a great exam sanity check!). Then $Q = \\omega_0/BW = 50/2 = 25$. Because $Q = 25 \\ge 10$, the Arabic note points out you could also have used $\\omega_0 \\mp BW/2 = 50 \\mp 1$ and gotten the exact same $49$ and $51\\text{ krad/s}$ (`ممكن أيضاً بما أن Q ≥ 10 تطلع نفس النواتج السابقة`).",
          math: "BW = 2\\text{ krad/s},\\qquad Q = \\frac{50}{2} = 25 \\ge 10"
        },
        {
          heading: "4. Part (c) — peak current at $\\omega_0$ and at $\\omega_1, \\omega_2$",
          body: "At $\\omega = \\omega_0$, $X_L$ cancels $X_C$ so $Z = R = 2\\,\\Omega$, giving peak current $I(\\omega_0) = V_m/R = 20/2 = 10\\text{ A}$. At the half-power frequencies $\\omega_1, \\omega_2$, impedance increases to $\\sqrt{2}R$, so peak current drops by $1/\\sqrt{2}$: $20/(\\sqrt{2}\\cdot 2) = 10/\\sqrt{2} = 7.071\\text{ A}$.",
          math: "I(\\omega_0) = \\frac{20}{2} = 10\\text{ A},\\qquad I(\\omega_{1,2}) = \\frac{20}{\\sqrt{2}\\cdot 2} = 7.071\\text{ A}"
        }
      ],
      arabicNotes: [
        { arabic: "ممكن أيضاً بما أن $Q \\ge 10$ تطلع نفس النواتج السابقة", english: "Alternatively, since $Q \\ge 10$, you can use $\\omega_0 \\mp BW/2$ and get the same results ($49$ and $51\\text{ krad/s}$)." }
      ],
      watchOuts: [
        "Notice exact arithmetic: $\\sqrt{2501} = 50.009999$, so $\\omega_1 = 49.01\\text{ krad/s}$ and $\\omega_2 = 51.01\\text{ krad/s}$ (rounded to $49$ and $51\\text{ krad/s}$ on the sheet).",
        "On the very last handwritten line of Part (c), the fraction denominator is tightly written; remember it represents $\\frac{V_m}{\\sqrt{2}\\,R} = \\frac{I_m}{\\sqrt{2}} = \\frac{10}{\\sqrt{2}} = 7.071\\text{ A}$ (since $R=2\\,\\Omega$)."
      ],
      selfCheck: {
        question: "If $R$ were increased from $2\\,\\Omega$ to $10\\,\\Omega$, would $Q \\ge 10$ still hold?",
        answer: "$BW = R/L = 10/10^{-3} = 10\\text{ krad/s}$, so $Q = 50/10 = 5 < 10$ — you would have to use the exact square-root formula instead of the high-$Q$ approximation!"
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/sec4/page-10.jpg",
      title: "Problem 2 — Parallel RLC Resonance ($8\\text{ k}\\Omega, 0.2\\text{ mH}, 8\\,\\mu\\text{F}$)",
      tag: "Problem 2 · Erratum",
      sheetRef: null,
      summary:
        "Solves Sheet Problem 2 for a parallel RLC circuit: finds $\\omega_0 = 25\\text{ krad/s}$, $Q = 1600$, $BW = 15.625\\text{ rad/s}$, high-$Q$ cutoffs $\\omega_1 = 24992\\text{ rad/s}$ and $\\omega_2 = 25008\\text{ rad/s}$, and dissipated powers $6.25\\text{ mW}$ and $3.125\\text{ mW}$.",
      givens: "$R = 8\\text{ k}\\Omega$, $L = 0.2\\text{ mH}$, $C = 8\\,\\mu\\text{F}$; schematic shows `10 sin(ωt)` with arrow `i →` (see Watch Out!).",
      formulas: [
        { label: "Resonance & Q", latex: "\\omega_0 = \\frac{1}{\\sqrt{(0.2\\times 10^{-3})(8\\times 10^{-6})}} = 25\\text{ krad/s},\\qquad Q = \\frac{R}{\\omega_0 L} = 1600" },
        { label: "Bandwidth & Cutoffs", latex: "BW = \\frac{\\omega_0}{Q} = 15.625\\text{ rad/s},\\qquad \\omega_1 \\approx 24992\\text{ rad/s},\\quad \\omega_2 \\approx 25008\\text{ rad/s}" },
        { label: "Dissipated Power", latex: "P(\\omega_0) = \\frac{1}{2}\\frac{V_m^2}{R} = 6.25\\text{ mW},\\qquad P(\\omega_{1,2}) = \\frac{1}{4}\\frac{V_m^2}{R} = 3.125\\text{ mW}" }
      ],
      steps: [
        {
          heading: "1. Part (a) — compute $\\omega_0$, $Q$, and $BW$ (parallel formulas!)",
          body: "Since $R, L, C$ are connected in **parallel**, use the **parallel** formula $Q = \\frac{R}{\\omega_0 L}$ (NOT $\\omega_0 L/R$!). First $\\omega_0 = 1/\\sqrt{1.6\\times 10^{-9}} = 1/(4\\times 10^{-5}) = 25\\text{ krad/s}$. Next $\\omega_0 L = (25\\times 10^3)(0.2\\times 10^{-3}) = 5\\,\\Omega$, so $Q = 8000/5 = 1600$. Finally $BW = \\omega_0/Q = 25000/1600 = 15.625\\text{ rad/s}$ (careful: **rad/s**, NOT krad/s!).",
          math: "\\omega_0 = 25\\text{ krad/s},\\qquad Q = 1600,\\qquad BW = 15.625\\text{ rad/s}"
        },
        {
          heading: "2. Part (b) — high-$Q$ cutoffs $\\omega_1$ and $\\omega_2$",
          body: "Because $Q = 1600 \\gg 10$, the resonance curve is ultra-sharp and symmetric, so we use the shortcut $\\omega_0 \\mp BW/2$. Notice **unit matching**: write $\\omega_0$ as $25000\\text{ rad/s}$ (NOT $25$!) before subtracting $BW/2 = 15.625/2 = 7.8125\\text{ rad/s}$ (rounded to $7.812$ on the page), giving $24992\\text{ rad/s}$ and $25008\\text{ rad/s}$.",
          math: "\\omega_1 = 25000 - 7.812 \\approx 24992\\text{ rad/s},\\qquad \\omega_2 = 25000 + 7.812 \\approx 25008\\text{ rad/s}"
        },
        {
          heading: "3. Part (c) — power at $\\omega_0$ and at $\\omega_1, \\omega_2$",
          body: "Using peak voltage $V_m = 10\\text{ V}$ across $R = 8\\text{ k}\\Omega$, resonant average power is $P(\\omega_0) = \\frac{1}{2}\\frac{V_m^2}{R} = \\frac{1}{2}\\frac{100}{8000} = 6.25\\text{ mW}$ (the $\\frac{1}{2}$ converts peak $V_m$ to RMS). At the half-power points $\\omega_1, \\omega_2$, power drops by another factor of $\\frac{1}{2}$, giving the $\\frac{1}{4}$ written on the page: $P(\\omega_{1,2}) = \\frac{1}{4}\\frac{10^2}{8000} = 3.125\\text{ mW}$.",
          math: "P(\\omega_0) = 6.25\\text{ mW},\\qquad P(\\omega_{1,2}) = 3.125\\text{ mW}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**SCHEMATIC vs. FORMULA ERRATUM:** The handwritten sketch draws an ideal **voltage** source labeled `10 sin(ωt)` with arrow `i →` directly in parallel with $R, L, C$. Physically, an ideal voltage source forces $|V_R| = 10\\text{ V}$ constant at *every* frequency, so $P_R$ would NEVER drop to half at $\\omega_1, \\omega_2$! The worked solution assumes a **current-driven** (Norton/textbook) parallel RLC where $V_m = I_m R = 10\\text{ V}$ at resonance (meaning $I_m = 10/8000 = 1.25\\text{ mA}$), so $|V|$ drops to $10/\\sqrt{2}$ and $P$ drops to $3.125\\text{ mW}$ at $\\omega_1, \\omega_2$."
      ],
      selfCheck: {
        question: "Double-check $BW$ using $\\frac{1}{RC}$ directly on $R=8\\text{ k}\\Omega$ and $C=8\\,\\mu\\text{F}$.",
        answer: "$\\frac{1}{(8\\times 10^3)(8\\times 10^{-6})} = \\frac{1}{0.064} = 15.625\\text{ rad/s}$ — matches $\\omega_0/Q$!"
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/sec4/page-11.jpg",
      title: "Problem 3 (Non-Ideal Parallel Tank $\\omega_0$) & Problem 4 (Tuning $C$)",
      tag: "Problem 3 & 4",
      sheetRef: null,
      summary:
        "Applies $\\text{Im}(Y)=0$ to two non-standard parallel resonant circuits: **Problem 3** (top unnumbered, coil with $2\\,\\Omega$ series resistance) yielding $\\omega_0 = 2\\text{ rad/s}$, and **Problem 4** (bottom, tuning variable $C$ at $\\omega = 1\\text{ rad/s}$) yielding $C = 1\\text{ F}$.",
      givens: "Top (P3): $I_m\\cos(\\omega t)$ feeding $0.1\\text{ F} \\parallel 10\\,\\Omega \\parallel (2\\text{ H} + 2\\,\\Omega)$. Bottom (P4): $i(t)=10\\sin(t)\\text{ A}$ ($\\omega=1$), $\\frac{2}{3}\\text{ H} \\parallel 1\\text{ F} \\parallel (1\\,\\Omega + C)$.",
      formulas: [
        { label: "P3 Admittance", latex: "Y = 0.1 + j0.1\\omega + \\frac{1}{2 + j2\\omega} = 0.1 + j0.1\\omega + \\frac{2 - j2\\omega}{4 + 4\\omega^2}" },
        { label: "P4 Admittance ($\\omega=1$)", latex: "Y = -j1.5 + j + \\frac{jC}{1 + jC}\\cdot\\frac{1 - jC}{1 - jC} = -j0.5 + \\frac{C^2 + jC}{1 + C^2}" }
      ],
      steps: [
        {
          heading: "1. Problem 3 (top circuit) — write $Y$ & rationalize $\\frac{1}{2+j2\\omega}$",
          body: "Because the $2\\,\\Omega$ resistor is in **series** with the $2\\text{ H}$ coil inside one branch, $\\omega_0 = 1/\\sqrt{LC}$ does **NOT** apply! Sum the three parallel branch admittances: $Y = j0.1\\omega + \\frac{1}{10} + \\frac{1}{2+j2\\omega}$. **Why multiply top and bottom of $\\frac{1}{2+j2\\omega}$ by the conjugate $(2-j2\\omega)$?** To eliminate $j$ from the denominator using $(a+jb)(a-jb) = a^2+b^2 = 4+4\\omega^2$, cleanly separating the real and imaginary parts.",
          math: "Y = 0.1 + j0.1\\omega + \\frac{2 - j2\\omega}{4 + 4\\omega^2}"
        },
        {
          heading: "2. Problem 3 (`@ Resonance img(Y) = 0`) — solve for $\\omega_0$",
          body: "Collect ONLY the imaginary coefficients (ignore $0.1$ and $\\frac{2}{4+4\\omega^2}$!): $0.1\\omega_0 - \\frac{2\\omega_0}{4 + 4\\omega_0^2} = 0$. Dividing by $\\omega_0$ (for non-DC resonance $\\omega_0 > 0$) gives $0.1 = \\frac{2}{4+4\\omega_0^2} \\Rightarrow 4 + 4\\omega_0^2 = 20 \\Rightarrow 4\\omega_0^2 = 16 \\Rightarrow \\omega_0^2 = 4 \\Rightarrow \\omega_0 = 2\\text{ rad/s}$.",
          math: "0.1\\omega_0 - \\frac{2\\omega_0}{4 + 4\\omega_0^2} = 0 \\implies 4 + 4\\omega_0^2 = 20 \\implies \\omega_0 = 2\\text{ rad/s}"
        },
        {
          heading: "3. Problem 4 (bottom circuit) — write $Y$ and plug boxed `ω = 1`",
          body: "From $i(t) = 10\\sin(1\\cdot t)$, the source frequency is fixed at **$\\omega = 1\\text{ rad/s}$**. Sum the three parallel branches: $\\frac{1}{j\\omega(2/3)}$ (inductor), $+j\\omega(1)$ (capacitor), and $\\frac{1}{1 + 1/(j\\omega C)}$ (series $1\\,\\Omega$ + variable $C$). Substituting $\\omega = 1$ gives $\\frac{1}{j(2/3)} = \\frac{-j3}{2} = -1.5j$, $+j$, and clearing the nested fraction by multiplying top and bottom by $jC$ gives $\\frac{jC}{1 + jC}$.",
          math: "Y = -1.5j + j + \\frac{jC}{1 + jC}\\cdot\\frac{1 - jC}{1 - jC}"
        },
        {
          heading: "4. Problem 4 — rationalize & solve `img(Y) = 0` for $C$",
          body: "Multiply the numerator carefully: $jC(1 - jC) = jC - j^2 C^2 = C^2 + jC$ (since $j^2 = -1$ flips the minus to plus!). Combine $-1.5j + j = -0.5j$. Setting $\\text{Im}(Y) = 0$ yields $-0.5 + \\frac{C}{1+C^2} = 0 \\Rightarrow \\frac{C}{1+C^2} = \\frac{1}{2} \\Rightarrow 1 + C^2 = 2C \\Rightarrow C^2 - 2C + 1 = (C - 1)^2 = 0$, giving the unique value **$C = 1\\text{ F}$**.",
          math: "-0.5 + \\frac{C}{1 + C^2} = 0 \\implies (C - 1)^2 = 0 \\implies C = 1\\text{ F}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Exam Trap:** Never blindly use $\\omega_0 = 1/\\sqrt{LC}$ when a resistor sits inside the $L$ or $C$ branch! Always write total $Y(\\omega)$ (for parallel) or $Z(\\omega)$ (for series), multiply fractions by their complex conjugate, and solve $\\text{Im} = 0$."
      ],
      selfCheck: {
        question: "In Problem 3, what would $\\omega_0$ have been if the $2\\,\\Omega$ coil resistance were zero?",
        answer: "$1/\\sqrt{LC} = 1/\\sqrt{2\\times 0.1} = \\sqrt{5} \\approx 2.236\\text{ rad/s}$ — internal resistance lowers $\\omega_0$ slightly to $2\\text{ rad/s}$!"
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/sec4/page-12.jpg",
      title: "Problem 4 (Final $v(t)$) & Problem 5 (Design $R, C, L, BW$)",
      tag: "Problem 4 & 5",
      sheetRef: null,
      summary:
        "Finishes Problem 4 by taking the real part of $Y$ ($Y = 1/2\\text{ S} \\Rightarrow Z = 2\\,\\Omega \\Rightarrow v(t) = 20\\sin(t)\\text{ V}$), then starts Problem 5: designs a parallel RLC tank from $Y(\\omega_0) = 25\\text{ mS}$, $Q = 80$, and $\\omega_0 = 200\\text{ krad/s}$.",
      givens: "P4 cont.: $C = 1\\text{ F}$, $i(t) = 10\\sin(t)\\text{ A}$. P5: At resonance, $Y = 25\\times 10^{-3}\\text{ S}$, $Q = 80$, $\\omega_0 = 200\\text{ krad/s}$.",
      formulas: [
        { label: "P4 Output Voltage", latex: "Y = \\frac{C^2}{1 + C^2} = \\frac{1}{2}\\text{ S} \\implies Z = 2\\,\\Omega \\implies v(t) = 20\\sin(t)\\text{ V}" },
        { label: "P5 Design Values", latex: "R = 40\\,\\Omega,\\quad C = 10\\,\\mu\\text{F},\\quad L = 2.5\\,\\mu\\text{H},\\quad BW = 2.5\\text{ krad/s}" }
      ],
      steps: [
        {
          heading: "1. Top of page — finish Problem 4 (`الجزء الحقيقي لان التخيلي = صفر`)",
          body: "Look at the Arabic note pointing to $Y = \\frac{C^2}{1+C^2}$: because we tuned $C = 1\\text{ F}$ specifically to force $\\text{Im}(Y) = 0$, the **entire** admittance is now just the real part $\\frac{1^2}{1+1^2} = \\frac{1}{2}\\text{ S}$. Inverting gives purely real impedance $Z = 1/Y = 2\\,\\Omega$.",
          math: "Y = \\frac{1^2}{1 + 1^2} = \\frac{1}{2}\\text{ S} \\implies Z = \\frac{1}{Y} = 2\\,\\Omega"
        },
        {
          heading: "2. Lines 2–4 — find $v(t) = 20\\sin(t)\\text{ V}$",
          body: "By Ohm's law, $V_m = Z\\,I_m = 2\\times 10 = 20\\text{ V}$. **Why does $v(t)$ have the exact same phase as $i(t) = 10\\sin(t)$ (no phase shift)?** Because at resonance $Z = 2\\angle 0^\\circ\\,\\Omega$ is purely real, so voltage and current are in phase!",
          math: "V = Z\\,I = 2\\cdot 10 = 20\\text{ V} \\implies v(t) = 20\\sin(t)\\text{ V}"
        },
        {
          heading: "3. Problem 5 (`@ Resonance`) — find $R$, $C$, and $L$ one by one",
          body: "At resonance of a **parallel** RLC circuit, reactive branches cancel so $Y = 1/R \\Rightarrow R = \\frac{1}{25\\times 10^{-3}} = 40\\,\\Omega$. Next use the parallel quality factor formula $Q = \\omega_0 RC$ to isolate $C$: $C = \\frac{80}{40 \\times 200\\times 10^3} = 10\\times 10^{-6}\\text{ F} = 10\\,\\mu\\text{F}$. Finally solve $\\omega_0 = 1/\\sqrt{LC}$ for $L$: $L = \\frac{1}{(200\\times 10^3)^2 (10\\times 10^{-6})} = 2.5\\times 10^{-6}\\text{ H} = 2.5\\,\\mu\\text{H}$.",
          math: "R = 40\\,\\Omega,\\qquad C = 10\\,\\mu\\text{F},\\qquad L = 2.5\\,\\mu\\text{H}"
        },
        {
          heading: "4. Bottom sketch & bandwidth line — $BW = 2.5\\text{ krad/s}$",
          body: "The sketch shows the designed parallel $L \\parallel C \\parallel R$ tank. (Note the small `+`/`-` circle sketch represents the driving port, though a standard parallel RLC tank is current-driven.) Finally, the bottom line calculates $BW = \\frac{\\omega_0}{Q} = \\frac{200\\times 10^3}{80} = 2.5\\text{ krad/s}$.",
          math: "BW = \\frac{\\omega_0}{Q} = \\frac{200\\times 10^3}{80} = 2.5\\text{ krad/s}"
        }
      ],
      arabicNotes: [
        { arabic: "الجزء الحقيقي لأن التخيلي = صفر", english: "Take only the real part of $Y$ because the imaginary part equals zero at resonance." }
      ],
      watchOuts: [
        "Notice how Problem 5 gives $Y$ (siemens, $\\text{S}$) — that's your immediate clue that the circuit is **parallel** RLC, so use $Q = \\omega_0 RC$ (NOT $\\omega_0 L/R$)."
      ],
      selfCheck: {
        question: "Cross-check $BW = 2.5\\text{ krad/s}$ in Problem 5 using $\\frac{1}{RC}$.",
        answer: "$\\frac{1}{40 \\times 10\\times 10^{-6}} = \\frac{1}{400\\times 10^{-6}} = 2500\\text{ rad/s} = 2.5\\text{ krad/s}$!"
      }
    },
    {
      pageNumber: 13,
      image: "assets/pages/sec4/page-13.jpg",
      title: "Problem 5 (Erratum on BW/2!) & Problem 6 (2nd-Order LPF $H(s)$)",
      tag: "Problem 5 & 6 · Erratum",
      sheetRef: null,
      summary:
        "Finishes Problem 5 (catching a critical slip where $BW = 2.5$ was NOT divided by $2$) and solves Problem 6 Part 1: converts the RLC circuit to the $s$-domain, derives $H(s) = \\frac{R}{s^2 RLC + sL + R}$, and classifies it as a 2nd-order Low-Pass Filter.",
      givens: "P5 cont.: $\\omega_0 = 200\\text{ krad/s}$, $BW = 2.5\\text{ krad/s}$, $Q = 80$. P6: $v_i(t)$ feeds series $L = 2\\text{ H}$ into parallel ($R = 2\\text{ k}\\Omega \\parallel C = 2\\,\\mu\\text{F}$) across output $v_o(t)$.",
      formulas: [
        { label: "Corrected P5 Cutoffs", latex: "\\omega_1 = 200 - \\frac{2.5}{2} = 198.75\\text{ krad/s},\\qquad \\omega_2 = 200 + \\frac{2.5}{2} = 201.25\\text{ krad/s}" },
        { label: "P6 Transfer Function", latex: "H(s) = \\frac{V_o(s)}{V_i(s)} = \\frac{R}{s^2 RLC + sL + R}" }
      ],
      steps: [
        {
          heading: "1. Top of page — P5 High-$Q$ cutoffs (photo forgot to divide $BW$ by 2!)",
          body: "Since $Q = 80 \\ge 10$, write $\\omega_1 = \\omega_0 - BW/2$ and $\\omega_2 = \\omega_0 + BW/2$. **Critical erratum:** the photo wrote $200 - 2.5 = 197.5$ and $200 + 2.5 = 202.5\\text{ krad/s}$ (forgetting to divide $2.5$ by $2$, which doubles the bandwidth to $5\\text{ krad/s}$!). With $BW/2 = 1.25\\text{ krad/s}$, the **true** answers are $198.75\\text{ krad/s}$ and $201.25\\text{ krad/s}$.",
          math: "\\omega_1 = 200 - 1.25 = 198.75\\text{ krad/s},\\qquad \\omega_2 = 200 + 1.25 = 201.25\\text{ krad/s}"
        },
        {
          heading: "2. Problem 6 — convert circuit to $s$-domain & combine $R \\parallel C$",
          body: "In the right-hand redrawing, $L$ becomes $sL$, $C$ becomes $1/(sC)$, and $R$ stays $R$. **Why combine $R \\parallel C$ first?** Because $v_o$ sits across both of them together! Using product-over-sum: $\\frac{R\\cdot (1/sC)}{R + 1/(sC)}$, multiply top and bottom by $sC$ to get the clean box impedance $\\frac{R}{1 + sRC}$.",
          math: "Z_{RC}(s) = R \\parallel \\frac{1}{sC} = \\frac{R/(sC)}{R + 1/(sC)} = \\frac{R}{1 + sRC}"
        },
        {
          heading: "3. Left equation — voltage divider to derive $H(s)$",
          body: "Now $V_i(s)$ feeds two elements in series: $sL$ and $Z_{RC}(s)$. Apply the voltage divider across $Z_{RC}(s)$: $H(s) = \\frac{Z_{RC}}{sL + Z_{RC}}$. Multiply numerator and denominator by $(1 + sRC)$ to clear the nested fraction, giving $H(s) = \\frac{R}{sL(1+sRC) + R} = \\frac{R}{s^2 RLC + sL + R}$.",
          math: "H(s) = \\frac{R/(1+sRC)}{sL + R/(1+sRC)} = \\frac{R}{s^2 RLC + sL + R}"
        },
        {
          heading: "4. Substitute `s = jω` (catch dropped `L` typo!) & classify the filter",
          body: "Since $(j\\omega)^2 = -\\omega^2$, the denominator becomes $(R - \\omega^2 RLC) + j\\omega L$ (note the photo accidentally dropped the $L$ from `+ jωL`!). Now test the extremes from page 3's table: at $\\omega = 0$, $H(0) = R/R = 1$; at $\\omega \\to \\infty$, the denominator explodes so $H(\\infty) = 0$. Therefore it is a **Low-Pass Filter** — and as the Arabic note highlights (`معايا 2 عنصر يخزن الطاقة L و C`), having two energy-storage elements (and $s^2$ in the denominator) makes it **2nd-order**.",
          math: "H(\\omega) = \\frac{R}{(R - \\omega^2 RLC) + j\\omega L},\\qquad H(0) = 1,\\; H(\\infty) = 0"
        }
      ],
      arabicNotes: [
        { arabic: "معايا $2$ عنصر يخزن الطاقة $L$ و $C$", english: "We have $2$ energy-storage elements ($L$ and $C$), making it a 2nd-order filter." }
      ],
      watchOuts: [
        "**CRITICAL ARITHMETIC ERRATUM (TOP OF PAGE 13):** Photo wrote $\\omega_1 = 200 - 2.5 = 197.5$ and $\\omega_2 = 200 + 2.5 = 202.5\\text{ krad/s}$ — it forgot to divide $BW = 2.5$ by $2$! Check: $202.5 - 197.5 = 5 \\neq 2.5$! True answers: **$198.75$** and **$201.25\\text{ krad/s}$**.",
        "**MINOR COPY TYPO (BOTTOM OF PAGE 13):** Handwritten $H(\\omega)$ dropped $L$ in `+ jωL` (it wrote `-ω²RLC + jω + R`). Page 14 restores `(ωL)²` correctly!"
      ],
      selfCheck: {
        question: "At $\\omega = 0$ and $\\omega \\to \\infty$, verify $H(0)=1$ and $H(\\infty)=0$ directly from the circuit sketch of Problem 6.",
        answer: "At DC ($\\omega=0$), $L$ is a short and $C$ is open, so $v_o = v_i$ ($H=1$). At $\\omega\\to\\infty$, $L$ is open and $C$ is a short, so $v_o = 0$ ($H=0$)."
      }
    },
    {
      pageNumber: 14,
      image: "assets/pages/sec4/page-14.jpg",
      title: "Problem 6 (Cutoff $\\omega_c = 742\\text{ rad/s}$) & Problem 7 (Band-Stop Design)",
      tag: "Problem 6 & 7",
      sheetRef: { unitId: "lec-ch3", page: 52, label: "View Lec Ch. 3 Slides 52–56" },
      summary:
        "Finishes Problem 6 by solving $|H(\\omega_c)| = 1/\\sqrt{2}$ to get $\\omega_c = 742\\text{ rad/s}$, and solves Problem 7: designs a series resonant **Band-Stop** filter ($v_o$ across $C+L$) with $R=150\\,\\Omega$, $B=100\\text{ Hz}$, $f_0=200\\text{ Hz}$ giving $L = 0.2387\\text{ H}$ and $C = 2.653\\,\\mu\\text{F}$.",
      givens: "P6: $R=2\\text{ k}\\Omega, L=2\\text{ H}, C=2\\,\\mu\\text{F}$. P7: Series RLC with $v_o$ across $(C+L)$, $R = 150\\,\\Omega$, $B = 100\\text{ Hz}$, $f_0 = 200\\text{ Hz}$.",
      formulas: [
        { label: "P6 Cutoff Equation", latex: "2 = (1 - \\omega_c^2 LC)^2 + \\left(\\frac{\\omega_c L}{R}\\right)^2 = (1 - 4\\times 10^{-6}\\omega_c^2)^2 + (10^{-3}\\omega_c)^2" },
        { label: "P6 Cutoff Frequency", latex: "\\omega_c = 742\\text{ rad/s} = 0.742\\text{ krad/s}" },
        { label: "P7 Band-Stop Design", latex: "L = \\frac{R}{B} = \\frac{150}{200\\pi} = 0.2387\\text{ H},\\qquad C = \\frac{1}{\\omega_0^2 L} = 2.653\\,\\mu\\text{F}" }
      ],
      steps: [
        {
          heading: "1. P6 top lines — take magnitude $|H(\\omega)|$ and set $|H(\\omega_c)| = 1/\\sqrt{2}$",
          body: "From the corrected $H(\\omega) = \\frac{R}{(R - \\omega^2 RLC) + j\\omega L}$, take the magnitude $|a+jb| = \\sqrt{a^2+b^2}$ to get $\\frac{R}{\\sqrt{(R - \\omega^2 RLC)^2 + (\\omega L)^2}}$ (note **`L` is restored correctly** here!). Because passband max gain is $H(0) = 1$, the cutoff frequency satisfies $|H(\\omega_c)| = \\frac{1}{\\sqrt{2}}$.",
          math: "\\frac{1}{\\sqrt{2}} = \\frac{R}{\\sqrt{(R - \\omega_c^2 RLC)^2 + (\\omega_c L)^2}}"
        },
        {
          heading: "2. P6 middle lines — WHY `1/√2` became `2` and where `R` went!",
          body: "Divide numerator and denominator on the right side by $R$ (so the top becomes $1$, and inside the square root $R$ cancels out of the first term and divides $\\omega_c L$ in the second term). Now flip both sides: $\\sqrt{2} = \\sqrt{(1 - \\omega_c^2 LC)^2 + (\\omega_c L/R)^2}$. **Square both sides** to eliminate the roots: $(\\sqrt{2})^2 = 2$! Substituting $LC = (2)(2\\times 10^{-6}) = 4\\times 10^{-6}$ and $L/R = 2/2000 = 10^{-3}$ gives the exact numerical equation.",
          math: "2 = \\left(1 - 4\\times 10^{-6}\\omega_c^2\\right)^2 + \\left(10^{-3}\\omega_c\\right)^2"
        },
        {
          heading: "3. P6 answer — solve quadratic for $\\omega_c = 742\\text{ rad/s}$",
          body: "Substitute $x = 10^{-6}\\omega_c^2$ so the equation becomes a plain quadratic: $(1 - 4x)^2 + x = 2 \\Rightarrow 1 - 8x + 16x^2 + x - 2 = 0 \\Rightarrow 16x^2 - 7x - 1 = 0$. Using the positive root $x = \\frac{7 + \\sqrt{49 + 64}}{32} = \\frac{7 + \\sqrt{113}}{32} \\approx 0.5509$, take the square root and multiply by $10^3$: $\\omega_c \\approx 742.25\\text{ rad/s} \\approx 0.742\\text{ krad/s}$.",
          math: "16x^2 - 7x - 1 = 0 \\implies x \\approx 0.5509 \\implies \\omega_c \\approx 742\\text{ rad/s} = 0.742\\text{ krad/s}"
        },
        {
          heading: "4. Problem 7 (`Series Resonant circuit`) — why $v_o$ across $C+L$ is a Band-Stop filter & compute $L, C$",
          body: "Look at the right-hand circuit: output $v_o$ is taken across **$C$ and $L$ together**. At resonance $\\omega_0$, $X_L$ cancels $X_C$ ($Z_{LC} = 0$), shorting the output so $v_o = 0$; at DC and $\\omega\\to\\infty$, $Z_{LC} \\to \\infty$ so $v_o = v_i$ — a classic **Band-Stop (Notch)** filter! **Why multiply by $2\\pi$?** The formulas $B = R/L$ and $\\omega_0 = 1/\\sqrt{LC}$ require **rad/s**, NOT Hz! Converting $B = 2\\pi(100) = 200\\pi\\text{ rad/s}$ gives $L = R/B = 150/(200\\pi) = 0.2387\\text{ H}$. Converting $f_0 = 200\\text{ Hz} \\Rightarrow \\omega_0 = 400\\pi\\text{ rad/s}$ gives $C = 1/(\\omega_0^2 L) = 2.653\\,\\mu\\text{F}$.",
          math: "L = \\frac{150}{200\\pi} = 0.2387\\text{ H},\\qquad C = \\frac{1}{(400\\pi)^2(0.2387)} = 2.653\\,\\mu\\text{F}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Unit trap in Problem 7: $B = R/L$ and $\\omega_0 = 1/\\sqrt{LC}$ ALWAYS need rad/s — forgetting $2\\pi$ on $100\\text{ Hz}$ or $200\\text{ Hz}$ ruins both $L$ and $C$!"
      ],
      selfCheck: {
        question: "In Problem 7's circuit, what type of filter would it become if $V_o$ were taken across $R$ instead of across $(C+L)$?",
        answer: "A Band-Pass Filter ($H(\\omega) = \\frac{R}{R + j(\\omega L - 1/\\omega C)}$, peaking at $1$ when $\\omega = \\omega_0$)."
      },
      pairedLecture: {
        unitId: "lec-ch3",
        syncPages: [52, 53, 54, 55, 56],
        refOnly: false,
        slides: [
          { page: 52, label: "Ch.3 p.52", title: "Band-Pass & Band-Stop Filters Overview", image: "assets/pages/lec-ch3/page-52.jpg" },
          { page: 53, label: "Ch.3 p.53", title: "Band-Pass Filter Across R", image: "assets/pages/lec-ch3/page-53.jpg" },
          { page: 54, label: "Ch.3 p.54", title: "Band-Stop Filter Across L+C", image: "assets/pages/lec-ch3/page-54.jpg" },
          { page: 56, label: "Ch.3 p.56", title: "BSF & BPF Magnitude Curves", image: "assets/pages/lec-ch3/page-56.jpg" }
        ],
        lectureExtras: [
          "**Slides 52–56:** Show exact $H(s)$ for both Band-Pass (output across $R$: $\\frac{R}{R+Z_{LC}}$) and Band-Stop (output across $L+C$: $\\frac{Z_{LC}}{R+Z_{LC}}$) in a series RLC circuit."
        ]
      }
    }
  ]
};
