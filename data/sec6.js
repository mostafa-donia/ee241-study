window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sec6"] = {
  id: "sec6",
  title: "Section 6 — Transients via Laplace s-Domain & Sheet 3",
  totalPages: 12,
  imagePrefix: "assets/pages/sec6/",
  pairedLectureSummary: {
    unitId: "lec-ch4",
    unitTitle: "Chapter 4 — Applications of Laplace Transform",
    totalLecturePages: 49,
    coveredPages: [41, 42, 43, 44, 45, 46, 47, 48, 49],
    introLabel: "Ch. 4 Closing Slide (p.49)",
    introSlides: [
      { page: 49, title: "Chapter 4 Closing — Thank You & Any Questions?", image: "assets/pages/lec-ch4/page-49.jpg" }
    ],
    nextSectionNote:
      "All 49 slides of Chapter 4 are now 100% covered across Section 5 (p.1–40) and Section 6 (p.41–49)."
  },
  groupSyncs: [
    { targetUnitId: "sheet3", targetPage: 2, requiredPages: [2, 3], label: "Sheet 3 p.2 (Q4 & Q5)" },
    { targetUnitId: "sheet3", targetPage: 4, requiredPages: [7, 8], label: "Sheet 3 p.4 (Q12)" },
    { targetUnitId: "sheet3", targetPage: 7, requiredPages: [4, 5, 6, 9, 10, 11, 12], label: "Sheet 3 p.7 (Q25 & Q27)" }
  ],
  questionIndex: [
    { label: "Recap: s-Domain Equivalents for R, L, C with Initial Conditions", pages: [1], sheetRef: "Lec Ch. 4 Slides 41–42" },
    { label: "Sheet 3 Q4 & Q5: Switched RL v_o(t) & % Energy Dissipated in 6 Ω", pages: [2, 3], sheetRef: "Sheet 3 p.2 (Q4 & Q5)" },
    { label: "Sheet 3 Q27: Two-Loop RLC Complete Response v(t) & i(t)", pages: [4, 5, 6], sheetRef: "Sheet 3 p.7 (Q27)" },
    { label: "Sheet 3 Q12: Switched Parallel RLC with Dependent Source 10i_φ", pages: [7, 8], sheetRef: "Sheet 3 p.4 (Q12)" },
    { label: "Sheet 3 Q25 (a–c): Parallel RLC (Over, Critical, Underdamped) + ERRATUM", pages: [9, 10, 11, 12], sheetRef: "Sheet 3 p.7 (Q25)" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sec6/page-01.jpg",
      title: "Time-Domain to $s$-Domain Element Equivalents ($R, L, C$)",
      tag: "Theory",
      sheetRef: { unitId: "lec-ch4", page: 41, label: "View Lec Ch. 4 Slides 41–42" },
      summary:
        "Draws the exact Time-Domain $\\Rightarrow$ $s$-Domain conversion table for resistors ($R$), inductors ($L$ with downward initial current $i(0)$), and capacitors ($C$ with initial voltage $v_c(0)$) in both series (Thevenin) and parallel (Norton) forms.",
      givens: "",
      formulas: [
        { label: "Resistor", latex: "R \\;\\Longrightarrow\\; R" },
        { label: "Inductor (Series & Parallel)", latex: "V(s) = sL\\,I(s) - L\\,i(0) \\quad\\Longleftrightarrow\\quad I(s) = \\frac{V(s)}{sL} + \\frac{i(0)}{s}" },
        { label: "Capacitor (Series & Parallel)", latex: "V(s) = \\frac{I(s)}{sC} + \\frac{v_c(0)}{s} \\quad\\Longleftrightarrow\\quad I(s) = sC\\,V(s) - C\\,v_0" }
      ],
      steps: [
        {
          heading: "1. Top Row — Resistor ($R \\Rightarrow R$)",
          body: "In the top section under `Time Domain ⇒ s Domain`, the resistor $R$ stays simply $R$ with no extra source. **Why?** Because a resistor stores zero energy, so its law $v(t) = R\\,i(t)$ contains no derivative and therefore produces no initial-condition term under Laplace transform.",
          math: "V(s) = R\\,I(s)"
        },
        {
          heading: "2. Middle Row — Inductor ($L$ with downward $i$)",
          body: "Start from $v(t) = L\\frac{di}{dt}$ with current $i$ pointing **downward** (entering the top terminal). Taking Laplace gives $V(s) = sL\\,I(s) - L\\,i(0)$. **Why is the series voltage source $Li(0)$ drawn with $-$ on top and $+$ on the bottom?** Because walking downward in the direction of $i$ gives a drop $+sL\\,I(s)$ followed by a rise $-L\\,i(0)$ (it pushes current downward to keep $i(0)$ flowing!). For the **`Or` parallel form** on the right, divide by $sL$ to get $I(s) = \\frac{V(s)}{sL} + \\frac{i(0)}{s}$: that is impedance $sL$ in parallel with a current source $\\frac{i(0)}{s}$ pointing **downward** (same direction as $i$).",
          math: "\\text{Series: } sL \\text{ + } Li(0)\\;(-\\text{ top, }+\\text{ bot}) \\qquad\\Longleftrightarrow\\qquad \\text{Parallel: } sL \\parallel \\frac{i(0)}{s}\\;(\\downarrow)"
        },
        {
          heading: "3. Bottom Row — Capacitor ($C$ with $+$ top, $-$ bottom)",
          body: "Start from $i(t) = C\\frac{dv}{dt}$ with $v$ labeled $+$ on top and $-$ on the bottom. Taking Laplace gives $I(s) = sC\\,V(s) - C\\,v_0$. **Why does the parallel current source $Cv_0$ point UPWARD?** Because moving current out of the top node gives $sC\\,V(s)$ leaving, minus $Cv_0$ **entering** the top $+$ terminal! For the **series form** in the middle, solve for $V(s)$: $V(s) = \\frac{I(s)}{sC} + \\frac{v_c(0)}{s}$, giving impedance $\\frac{1}{sC}$ in series with voltage source $\\frac{v_c(0)}{s}$ with **`+` on top and `-` on bottom** (same polarity as $v_c(0)$).",
          math: "\\text{Series: } \\frac{1}{sC} \\text{ + } \\frac{v_c(0)}{s}\\;(+\\text{ top, }-\\text{ bot}) \\qquad\\Longleftrightarrow\\qquad \\text{Parallel: } \\frac{1}{sC} \\parallel C v_0\\;(\\uparrow)"
        },
        {
          heading: "4. When to Pick Series vs. Parallel (Exam Strategy)",
          body: "The two `Or` models are exact source transformations of each other: for the inductor, $(i(0)/s)\\cdot(sL) = Li(0)$; for the capacitor, $(Cv_0)\\cdot(1/(sC)) = v_0/s$. **Why keep both?** Use the **series** model in **KVL / Mesh** loops (avoids adding an extra node), and use the **parallel** model in **KCL / Nodal** equations (avoids adding an extra branch current)!",
          math: "\\text{KVL / Mesh} \\to \\text{Series model}; \\qquad \\text{KCL / Nodal} \\to \\text{Parallel model}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Double-check polarities against the arrow/sign in the time domain! For $L$, the series source $Li(0)$ has **`-` where $i$ enters** and **`+` where $i$ exits**. For $C$, the series source $\\frac{v_c(0)}{s}$ has the **same `+`/`-` polarity** as $v_c(0)$, while the parallel current source $Cv_0$ points **into the `+` terminal**.",
        "Note on the paired lecture (Slides 41–42): Lecture defines the Network / Transfer Function $H(s) = Y(s)/X(s)$ assuming **zero** initial conditions, whereas Sheet 3 transient problems keep the initial-condition sources."
      ],
      selfCheck: {
        question: "Why does solving 2nd-order transients in the $s$-domain eliminate separate $t=0^+$ derivative calculations ($di/dt, dv/dt$)?",
        answer: "Because the initial conditions $i_L(0^-)$ and $v_C(0^-)$ are already baked into the $s$-domain sources, so PFE and $\\mathcal{L}^{-1}$ automatically satisfy BOTH $X(0^+)$ and $X'(0^+)$!"
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [41, 42],
        refOnly: false,
        slides: [
          { page: 41, label: "Ch.4 p.41", title: "Transfer / Network Function H(s) = Y(s)/X(s)", image: "assets/pages/lec-ch4/page-41.jpg" },
          { page: 42, label: "Ch.4 p.42", title: "Poles of H(s) & LHP Natural Stability", image: "assets/pages/lec-ch4/page-42.jpg" }
        ],
        lectureExtras: [
          "**Slides 41–42:** Define the Network Function $H(s)$ under zero initial conditions ($Y(s) = H(s)X(s)$) and confirm that poles of $H(s)$ lie strictly in the LHP for stable circuits."
        ]
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sec6/page-02.jpg",
      title: "Sheet 3 Q4 (Part 1/2) — $t < 0$ Initial Current & $s$-Domain Loop KVL",
      tag: "Sheet 3 Q4–Q5",
      sheetRef: { unitId: "sheet3", page: 2, label: "Open Sheet 3 p.2 (Q4 & Q5)" },
      summary:
        "Starts Sheet 3 Q4: finds $i_{6\\Omega}(0^-) = i_L(0^-) = 2.5\\text{ A}$ from the DC steady-state circuit at $t < 0$, then redraws the $t \\ge 0$ circuit, collapses resistors to $R_{\\text{eq}} = 18\\,\\Omega$, and solves KVL for $I(s) = \\frac{2.5}{s+500}$.",
      givens: "$90\\text{ V}$ source, resistors $13\\,\\Omega, 12\\,\\Omega, 30\\,\\Omega, 6\\,\\Omega, 8\\,\\Omega$, inductor $L = 36\\text{ mH} = 0.036\\text{ H}$. Switch moves from position 1 to 2 at $t = 0$.",
      formulas: [
        { label: "$t < 0$ DC Steady State", latex: "R_{\\text{eq}} = (6 \\parallel 30) + 13 + 12 = 5 + 13 + 12 = 30\\,\\Omega, \\quad I = \\frac{90}{30} = 3\\text{ A}" },
        { label: "Initial Voltage & Inductor Current", latex: "V_o = 3 \\times 5 = 15\\text{ V}, \\qquad i_{6\\Omega} = \\frac{15}{6} = 2.5\\text{ A}" },
        { label: "$t \\ge 0$ KVL & $I(s)$", latex: "[sL\\,I(s) - L\\,i(0)] + I(s)\\,R_{\\text{eq}} = 0 \\implies I(s) = \\frac{0.09}{0.036s + 18} = \\frac{2.5}{s + 500}" }
      ],
      steps: [
        {
          heading: "1. Top Circuit ($t < 0$): Replace $L$ with a Short Circuit",
          body: "In the top diagram (marked `t < 0`), the $90\\text{ V}$ source feeds $13\\,\\Omega$ and $12\\,\\Omega$ in series, and then splits across $30\\,\\Omega \\parallel 6\\,\\Omega$ (the $8\\,\\Omega$ branch is disconnected at the open switch mark). **Why is the inductor not drawn?** Because at DC steady state ($t < 0$), $L$ acts as a **short circuit**, so $6\\,\\Omega$ is directly in parallel with $30\\,\\Omega$ and carries the exact inductor current $i_L(0^-)$.",
          math: "6 \\parallel 30 = \\frac{6 \\times 30}{6 + 30} = 5\\,\\Omega"
        },
        {
          heading: "2. Lines Under Top Circuit: Find $R_{\\text{eq}}$, $I$, $V_o$, and $i_{6\\Omega}$",
          body: "Add the series resistors to the parallel combination: $R_{\\text{eq}} = 5 + 13 + 12 = 30\\,\\Omega$. By Ohm's law, the total source current is $I = 90/30 = 3\\text{ A}$. Multiply $I$ by the parallel block $5\\,\\Omega$ to get the voltage across both $30\\,\\Omega$ and $6\\,\\Omega$: $V_o = 3 \\times 5 = 15\\text{ V}$. Finally, divide by $6\\,\\Omega$ to find the inductor's initial current $i_L(0^-) = i_{6\\Omega} = 15/6 = 2.5\\text{ A}$ (pointing downward). **Why do we only need $i_L(0^-)$?** Because an inductor current cannot jump instantaneously at $t = 0$, so $i_L(0^+) = i_L(0^-) = 2.5\\text{ A}$.",
          math: "R_{\\text{eq}} = 30\\,\\Omega \\;\\Rightarrow\\; I = 3\\text{ A} \\;\\Rightarrow\\; V_o = 15\\text{ V} \\;\\Rightarrow\\; i_L(0^-) = \\frac{15}{6} = 2.5\\text{ A}"
        },
        {
          heading: "3. Middle-Left Circuit ($t \\ge 0$): Collapse Resistors to $R_{\\text{eq}} = 18\\,\\Omega$",
          body: "When the switch moves to position 2, the $90\\text{ V}$ source and $13\\,\\Omega$ are disconnected. On the left, the photo circles $8\\,\\Omega$ and $12\\,\\Omega$ in series ($8 + 12 = 20\\,\\Omega$), which sit in parallel with $30\\,\\Omega$: $20 \\parallel 30 = 12\\,\\Omega$. That $12\\,\\Omega$ equivalent is in series with the $36\\text{ mH}$ inductor and the $6\\,\\Omega$ resistor, giving $R_{\\text{eq}} = 12 + 6 = 18\\,\\Omega$. **Why is it legal to absorb $6\\,\\Omega$ into $R_{\\text{eq}}$ even though we want $V_o$ across $6\\,\\Omega$?** Because $6\\,\\Omega$ is in series with the inductor, so finding the single loop current $I(s)$ lets us recover $V_o(s) = 6\\,I(s)$ immediately on Page 3!",
          math: "20 \\parallel 30 = 12\\,\\Omega, \\qquad R_{\\text{eq}} = 12 + 6 = 18\\,\\Omega"
        },
        {
          heading: "4. Middle-Right Circuit: Series $s$-Domain Equivalent",
          body: "Since we have a single series loop, we use the **series** inductor model from Page 1: impedance $sL = 0.036s$ in series with initial voltage source $L\\,i(0) = 0.036 \\times 2.5 = 0.09\\text{ V}$. **Why is $-$ on top and $+$ on the bottom?** Because the initial current $i_L(0) = 2.5\\text{ A}$ flows **clockwise** (down through the right branch), so following the loop arrow $I(s)$ enters the $-$ terminal and leaves the $+$ terminal to push current in the same clockwise direction.",
          math: "sL = 0.036s, \\qquad L\\,i(0) = 0.036 \\times 2.5 = 0.09\\text{ V}"
        },
        {
          heading: "5. Bottom 5 Lines: KVL & Solve for $I(s)$",
          body: "Walk clockwise around the single loop: the total inductor voltage drop $V_L = sL\\,I(s) - L\\,i(0)$ plus the resistive drop $I(s)\\,R_{\\text{eq}}$ equals $0$. Plug in $L = 0.036$, $Li(0) = 0.09$, and $R_{\\text{eq}} = 18$, move $-0.09$ to the RHS, and factor out $I(s)$. Finally, divide numerator and denominator by $0.036$ (`0.09/0.036 = 2.5`, `18/0.036 = 500`) to put $I(s)$ in standard inverse-Laplace form $\\frac{A}{s+a}$!",
          math: "0.036s\\,I(s) - 0.09 + 18\\,I(s) = 0 \\;\\Rightarrow\\; I(s) = \\frac{0.09}{0.036s + 18} = \\frac{2.5}{s + 500}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice the sign in $V_L = sL\\,I(s) - L\\,i(0)$: the minus sign comes from entering the **`-` terminal** of the $0.09\\text{ V}$ source when walking clockwise.",
        "Quick check via Initial Value Theorem: $\\lim_{s\\to\\infty} s\\,I(s) = \\lim_{s\\to\\infty} \\frac{2.5s}{s+500} = 2.5\\text{ A} = i_L(0^-)$ — exact match!"
      ],
      selfCheck: {
        question: "Does the $v_o(t)$ voltage across the $6\\,\\Omega$ resistor stay continuous across $t=0$ in Q4?",
        answer: "YES! Because $6\\,\\Omega$ is directly in series with the inductor, $v_o(t) = 6\\,i_L(t)$, and $i_L$ cannot jump at $t=0$ ($V_o(0^-) = 15\\text{ V} = v_o(0^+)$)!"
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sec6/page-03.jpg",
      title: "Sheet 3 Q4 & Q5 (Part 2/2) — $v_o(t)$ and % Energy Dissipated in $6\\,\\Omega$",
      tag: "Sheet 3 Q4–Q5",
      sheetRef: { unitId: "sheet3", page: 2, label: "Open Sheet 3 p.2 (Q4 & Q5)" },
      summary:
        "Finishes Q4 by multiplying $I(s)$ by $6$ to get $v_o(t) = 15e^{-500t}u(t)\\text{ V}$, then solves Q5 by computing initial stored energy $W_o = 0.1125\\text{ J}$, integrating $v_o^2/6$ for $W_{6\\Omega} = 0.0375\\text{ J}$, and finding $\\%\\text{ diss} = 33.33\\%$.",
      givens: "From Page 2: $L = 0.036\\text{ H}$, $i_o = i_L(0) = 2.5\\text{ A}$, $I(s) = \\frac{2.5}{s + 500}$.",
      formulas: [
        { label: "Q4 — Output Voltage", latex: "V_o(s) = 6\\,I(s) = \\frac{15}{s + 500} \\implies v_o(t) = 15\\,e^{-500t}u(t)\\text{ V}" },
        { label: "Q5 — Initial Energy & Energy in $6\\,\\Omega$", latex: "W_o = \\frac{1}{2}L i_o^2 = 0.1125\\text{ J}, \\qquad W_{6\\Omega} = \\int_0^\\infty \\frac{v_o^2}{6}\\,dt = 0.0375\\text{ J}" },
        { label: "Percentage Dissipated", latex: "\\%\\text{ diss} = \\frac{0.0375}{0.1125} \\times 100 = 33.33\\%" }
      ],
      steps: [
        {
          heading: "1. Top 3 Lines (Finish Q4): Get $V_o(s)$ and Invert to $v_o(t)$",
          body: "Line 1 writes $V_o(s) = 6\\,I(s)$ with the Arabic note beside it explaining **why**: `التيار في المقاومة 6 Ω هو تيار الملف` (the current through the $6\\,\\Omega$ resistor is the inductor current itself!). Multiplying $6 \\times 2.5 = 15$ gives $V_o(s) = \\frac{15}{s+500}$. Using the standard inverse Laplace pair $\\frac{1}{s+a} \\leftrightarrow e^{-at}u(t)$ gives $v_o(t) = 15\\,e^{-500t}u(t)\\text{ V}$.",
          math: "V_o(s) = 6\\left(\\frac{2.5}{s + 500}\\right) = \\frac{15}{s + 500} \\;\\Rightarrow\\; v_o(t) = 15\\,e^{-500t}u(t)\\text{ V}"
        },
        {
          heading: "2. Boxed 5, Lines 1–2 (Q5): Initial Stored Energy $W_o$",
          body: "At $t \\ge 0$ there is NO independent source left in the circuit, so **all** the energy dissipated by the resistors must come from the initial magnetic energy stored in the inductor: $W_o = \\frac{1}{2} L i_o^2 = \\frac{1}{2}(0.036)(2.5^2) = 0.1125\\text{ J}$.",
          math: "W_o = \\frac{1}{2}(0.036)(6.25) = 0.1125\\text{ J}"
        },
        {
          heading: "3. Middle Lines (Q5): Integrate Power in $6\\,\\Omega$ from $0$ to $\\infty$",
          body: "Energy dissipated in the $6\\,\\Omega$ resistor is $W_{6\\Omega} = \\int_0^\\infty p_{6\\Omega}(t)\\,dt = \\int_0^\\infty \\frac{v_o^2(t)}{6}\\,dt$. **Why does the exponent become $-1000t$?** Because squaring $15\\,e^{-500t}$ gives $15^2\\,(e^{-500t})^2 = 225\\,e^{-1000t}$. Integrating $e^{-1000t}$ gives $\\frac{e^{-1000t}}{-1000}$; evaluating from $0$ to $\\infty$ gives $0 - \\left(-\\frac{1}{1000}\\right) = +\\frac{1}{1000}$. Multiplying by $\\frac{225}{6} = 37.5$ yields $W_{6\\Omega} = 0.0375\\text{ J}$.",
          math: "W_{6\\Omega} = \\frac{225}{6}\\left[\\frac{e^{-1000t}}{-1000}\\right]_0^\\infty = 37.5 \\times \\frac{1}{1000} = 0.0375\\text{ J}"
        },
        {
          heading: "4. Bottom Line (Q5): Percentage Dissipated",
          body: "Divide the energy burned in $6\\,\\Omega$ by the total initial energy $W_o$ and multiply by $100$: $\\frac{0.0375}{0.1125}\\times 100 = 33.33\\%$. **Intuition check:** because $6\\,\\Omega$ is in series with the remaining $12\\,\\Omega$ equivalent ($R_{\\text{eq}} = 18\\,\\Omega$), both carry the exact same current $i(t)$, so the $6\\,\\Omega$ resistor always receives $\\frac{6}{18} = \\frac{1}{3} = 33.33\\%$ of the total energy!",
          math: "\\%\\text{ diss} = \\frac{0.0375}{0.1125} \\times 100 = 33.33\\%"
        }
      ],
      arabicNotes: [
        { arabic: "التيار في المقاومة 6 Ω هو تيار الملف", english: "The current through the $6\\,\\Omega$ resistor is identical to the inductor current $i_L$." }
      ],
      watchOuts: [
        "When squaring an exponential $e^{-at}$, multiply the exponent by $2$ ($e^{-2at}$), do NOT square $a$!",
        "Notice the exam shortcut for Final 2025 Q1.2 too: whenever resistors carry the same series current during a pure decay, the energy fraction absorbed by resistor $R_i$ is simply $R_i / R_{\\text{total}}$."
      ],
      selfCheck: {
        question: "How much energy is dissipated in the remaining $12\\,\\Omega$ equivalent network ($20\\,\\Omega \\parallel 30\\,\\Omega$)?",
        answer: "$100\\% - 33.33\\% = 66.67\\%$, which equals $0.075\\text{ J}$."
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sec6/page-04.jpg",
      title: "Sheet 3 Q27 (Part 1/3) — Initial Conditions, KCL for $V(s)$, and KVL Reduction",
      tag: "Sheet 3 Q27",
      sheetRef: { unitId: "sheet3", page: 7, label: "Open Sheet 3 p.7 (Q27)" },
      summary:
        "Starts Sheet 3 Q27: finds $i_L(0) = 0, v_c(0) = 12\\text{ V}$ at $t < 0$, transforms the $t \\ge 0$ circuit into the $s$-domain, writes KCL at node $V$ to get $V(s) = \\frac{2I(s)+12}{s+1}$, and substitutes it into KVL to reach $\\frac{12}{s} = I(s)(s+2)(s+3)$.",
      givens: "$12\\text{ V}$ source, $4\\,\\Omega$ series resistor, $1\\text{ H}$ inductor, $2\\,\\Omega$ resistor, $C = \\frac{1}{2}\\text{ F}$ capacitor.",
      formulas: [
        { label: "Initial Conditions ($t < 0$)", latex: "i_L(0) = 0, \\qquad v_c(0) = 12\\text{ V}" },
        { label: "KCL at Node $V$", latex: "I = \\frac{V(s)}{2} + \\frac{sV(s)}{2} - 6 \\implies V(s) = \\frac{2I(s) + 12}{s + 1}" },
        { label: "Reduced KVL Equation", latex: "\\frac{12}{s} = I(s)(s + 2)(s + 3)" }
      ],
      steps: [
        {
          heading: "1. Top Circuit ($t < 0$): Find $i_L(0)$ and $v_c(0)$",
          body: "Before $t = 0$, the switch disconnects the $1\\text{ H}$ inductor branch, so no current can flow through it: $i_L(0) = 0$. Meanwhile, the $12\\text{ V}$ source connects across $4\\,\\Omega$ to the capacitor terminals marked $+ V(0) -$. **Why is $v_c(0) = 12\\text{ V}$?** Because in DC steady state the capacitor acts as an **open circuit**, so current through $4\\,\\Omega$ is $0$, the voltage drop across $4\\,\\Omega$ is $0$, and the full $12\\text{ V}$ appears across the capacitor.",
          math: "i_L(0) = 0, \\qquad v_c(0) = 12\\text{ V}"
        },
        {
          heading: "2. Middle Circuits ($t \\ge 0$): Transform to $s$-Domain",
          body: "At $t \\ge 0$ (left circuit), the $1\\text{ H}$ inductor joins $4\\,\\Omega$ in series, feeding node $V$ which connects to $2\\,\\Omega \\parallel \\frac{1}{2}\\text{ F}$. Arrow `⇒` transforms each element: the DC source $12\\text{ V}$ becomes $\\frac{12}{s}$; $L = 1\\text{ H}$ becomes $s \\cdot 1 = s$ with **no** initial source because $i_L(0) = 0$; $C = \\frac{1}{2}\\text{ F}$ becomes $\\frac{1}{s(1/2)} = \\frac{2}{s}$ in **parallel** with upward current source $C v_c(0) = \\frac{1}{2}\\times 12 = 6\\text{ A}$. **Why the parallel capacitor model?** Because $C$ is already in parallel with $2\\,\\Omega$ at node $V$, so we can write KCL directly without creating an extra loop variable!",
          math: "12\\text{ V} \\to \\frac{12}{s}, \\quad 1\\text{ H} \\to s, \\quad \\frac{1}{2}\\text{ F} \\to \\frac{2}{s} \\parallel 6\\;(\\uparrow)"
        },
        {
          heading: "3. Middle Equations: KCL at Node $V$ (Boxed Formula)",
          body: "At top node $V$, currents entering are $I$ (from left) and $6$ (upward from $C v_c(0)$); currents leaving are $\\frac{V(s)}{2}$ (through $2\\,\\Omega$) and $\\frac{V(s)}{2/s} = \\frac{sV(s)}{2}$ (through the capacitor). Moving $6$ to the RHS gives $I = \\frac{V(s)}{2} + \\frac{sV(s)}{2} - 6 = V(s)\\left[\\frac{s+1}{2}\\right] - 6$. Add $6$ to both sides and multiply by $\\frac{2}{s+1}$ to get the boxed relation for $V(s)$.",
          math: "V(s) = \\frac{2\\,I(s) + 12}{s + 1}"
        },
        {
          heading: "4. Bottom 4 Lines: KVL Around the Left Loop & Cancel $12$",
          body: "Write KVL clockwise around the left loop: source rise $\\frac{12}{s}$ equals drops $4\\,I(s) + s\\,I(s) + V(s)$. Substitute the boxed $V(s)$, then **multiply every term by $(s + 1)$** to clear the fraction: $\\frac{12(s+1)}{s} = I(s)[s+4][s+1] + 2\\,I(s) + 12$. Expand $(s+4)(s+1) + 2 = s^2 + 5s + 4 + 2 = s^2 + 5s + 6$ (underlined on the photo!). On the LHS, split $\\frac{12s}{s} + \\frac{12}{s} = 12 + \\frac{12}{s}$. Notice the photo slashes out both the $\\frac{s}{s}$ and the matching **`12`** on both sides, leaving $\\frac{12}{s} = I(s)(s+2)(s+3)$!",
          math: "\\frac{12s}{s} + \\frac{12}{s} = I(s)(s^2 + 5s + 6) + 12 \\;\\Rightarrow\\; \\frac{12}{s} = I(s)(s+2)(s+3)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Make sure the `6` current source in KCL has a **minus** sign on the RHS when you write $I = \\frac{V}{2} + \\frac{sV}{2} - 6$ (because the upward arrow **enters** node $V$, helping $I$!).",
        "Note in Lec Slides 43–44: Lecture analyzes stability via **Quality Factor $Q$** directly in $H(s)$ — low-damping poles remain inside the LHP as long as $R > 0$!"
      ],
      selfCheck: {
        question: "Why does $V(s)$ in KCL have coefficient $(s+1)$ in the denominator?",
        answer: "Because the right-hand parallel branch is $2\\,\\Omega \\parallel \\frac{2}{s}$, whose admittance is $Y = \\frac{1}{2} + \\frac{s}{2} = \\frac{s+1}{2}$!"
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [43, 44],
        refOnly: false,
        slides: [
          { page: 43, label: "Ch.4 p.43", title: "Lecture Extra: Effect of Q on Series RLC Stability", image: "assets/pages/lec-ch4/page-43.jpg" },
          { page: 44, label: "Ch.4 p.44", title: "Lecture Extra: Effect of Q on Parallel RLC Stability", image: "assets/pages/lec-ch4/page-44.jpg" }
        ],
        lectureExtras: [
          "**Lecture Extra (Slides 43–44):** Express the characteristic denominators in terms of $\\omega_0$ and $Q$: $s^2 + \\frac{\\omega_0}{Q}s + \\omega_0^2 = 0$, showing how higher $Q$ pushes complex poles closer to the $j\\omega$-axis (more oscillatory, less damped, yet still stable if $Q > 0$)."
        ]
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sec6/page-05.jpg",
      title: "Sheet 3 Q27 (Part 2/3) — Solving $i(t)$ by PFE & Setting Up $V(s)$",
      tag: "Sheet 3 Q27",
      sheetRef: { unitId: "sheet3", page: 7, label: "Open Sheet 3 p.7 (Q27)" },
      summary:
        "Continues Q27 from p.4: expands $I(s) = \\frac{12}{s(s+2)(s+3)}$ by partial fractions to get boxed $i(t) = 2u(t) - 6e^{-2t}u(t) + 4e^{-3t}u(t)$, then substitutes $I(s)$ into $V(s)$ and splits off $V_x$ for PFE.",
      givens: "From Page 4: $\\frac{12}{s} = I(s)(s+2)(s+3)$ and $V(s) = \\frac{2I(s)+12}{s+1}$.",
      formulas: [
        { label: "Loop Current Transform", latex: "I(s) = \\frac{12}{s(s+2)(s+3)} = \\frac{A}{s} + \\frac{B}{s+2} + \\frac{C}{s+3}" },
        { label: "Time-Domain Current $i(t)$", latex: "i(t) = 2u(t) - 6e^{-2t}u(t) + 4e^{-3t}u(t)\\text{ A}" },
        { label: "Splitting $V(s)$", latex: "V(s) = \\underbrace{\\frac{24}{s(s+1)(s+2)(s+3)}}_{V_x} + \\frac{12}{s+1}" }
      ],
      steps: [
        {
          heading: "1. Top 3 Lines: Write $I(s)$ & Clear Denominators",
          body: "Divide the last equation of Page 4 by $(s+2)(s+3)$ to isolate $I(s) = \\frac{12}{s(s+2)(s+3)}$. Because the denominator has three distinct real linear factors, expand as $\\frac{A}{s} + \\frac{B}{s+2} + \\frac{C}{s+3}$. Multiply both sides by $s(s+2)(s+3)$ to get the polynomial identity $12 = A(s+2)(s+3) + Bs(s+3) + Cs(s+2)$.",
          math: "12 = A(s+2)(s+3) + Bs(s+3) + Cs(s+2)"
        },
        {
          heading: "2. Middle Boxed Steps: Plug Each Pole to Find $A, B, C$",
          body: "**Why plug $s = 0, -2, -3$?** Because each pole zeroes out two of the three terms at once, isolating one unknown immediately!\n• At $s = 0$: $12 = A(2)(3) = 6A \\Rightarrow A = 2$.\n• At $s = -2$: $12 = B(-2)(1) = -2B \\Rightarrow B = -6$.\n• At $s = -3$: $12 = C(-3)(-1) = +3C \\Rightarrow C = 4$.",
          math: "A = 2, \\qquad B = -6, \\qquad C = 4"
        },
        {
          heading: "3. Reconstruct $I(s)$ & Boxed $i(t)$",
          body: "Substitute $A, B, C$ back into $I(s)$ and invert term by term using $\\frac{1}{s} \\leftrightarrow u(t)$ and $\\frac{1}{s+a} \\leftrightarrow e^{-at}u(t)$: $i(t) = 2u(t) - 6e^{-2t}u(t) + 4e^{-3t}u(t)\\text{ A}$.",
          math: "I(s) = \\frac{2}{s} - \\frac{6}{s+2} + \\frac{4}{s+3} \\;\\Rightarrow\\; i(t) = 2u(t) - 6e^{-2t}u(t) + 4e^{-3t}u(t)"
        },
        {
          heading: "4. Bottom 4 Lines: Substitute $I(s)$ into $V(s)$ & Split Out $V_x$",
          body: "Plug the single-fraction $I(s) = \\frac{12}{s(s+2)(s+3)}$ (NOT the PFE sum—single fraction makes combining easier!) into $V(s) = \\frac{2I(s)+12}{s+1}$. **Why split into two fractions?** Because $\\frac{12}{s+1}$ is already a simple term ready to invert, so we only need Partial Fractions on the first piece, labeled **`V_x ⇒ Partial Fraction`**: $V_x = \\frac{24}{s(s+1)(s+2)(s+3)} = \\frac{A}{s} + \\frac{B}{s+1} + \\frac{C}{s+2} + \\frac{D}{s+3}$.",
          math: "V(s) = \\frac{24}{s(s+1)(s+2)(s+3)} + \\frac{12}{s+1}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Quick sanity check on $i(t)$: at $t = 0^+$, $i(0^+) = 2 - 6 + 4 = 0\\text{ A}$ (matches $i_L(0) = 0$!). At $t \\to \\infty$, $i(\\infty) = 2\\text{ A}$ (matches DC steady state $\\frac{12}{4 + 2} = 2\\text{ A}$!)."
      ],
      selfCheck: {
        question: "Why did $(s+1)$ cancel out cleanly from $I(s)$?",
        answer: "Because the $(s+1)$ pole belongs strictly to the output voltage node relation, whereas the whole system characteristic polynomial is only 2nd-order: $(s+2)(s+3)$!"
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sec6/page-06.jpg",
      title: "Sheet 3 Q27 (Part 3/3) — PFE of $V_x$, Pole Cancellation & Final $v(t)$",
      tag: "Sheet 3 Q27",
      sheetRef: { unitId: "sheet3", page: 7, label: "Open Sheet 3 p.7 (Q27)" },
      summary:
        "Finishes Sheet 3 Q27: computes all four residues ($A=4, B=-12, C=+12, D=-4$) of $V_x$, shows $-\\frac{12}{s+1}$ cancelling $+\\frac{12}{s+1}$ identically, and boxes $v(t) = 4u(t) + 12e^{-2t}u(t) - 4e^{-3t}u(t)\\text{ V}$.",
      givens: "From Page 5: $V(s) = V_x + \\frac{12}{s+1}$ where $V_x = \\frac{24}{s(s+1)(s+2)(s+3)}$.",
      formulas: [
        { label: "Residues of $V_x$", latex: "A = 4, \\quad B = -12, \\quad C = +12, \\quad D = -4" },
        { label: "Pole Cancellation & Final $v(t)$", latex: "V(s) = \\frac{4}{s} - \\cancel{\\frac{12}{s+1}} + \\frac{12}{s+2} - \\frac{4}{s+3} + \\cancel{\\frac{12}{s+1}} \\implies v(t) = 4u(t) + 12e^{-2t}u(t) - 4e^{-3t}u(t)" }
      ],
      steps: [
        {
          heading: "1. Top Line: Clear Denominators of $V_x$",
          body: "Multiply $V_x = \\frac{A}{s} + \\frac{B}{s+1} + \\frac{C}{s+2} + \\frac{D}{s+3}$ by $s(s+1)(s+2)(s+3)$ to get the identity $24 = A(s+1)(s+2)(s+3) + Bs(s+2)(s+3) + Cs(s+1)(s+3) + Ds(s+1)(s+2)$. Notice the tiny helper numbers written directly above/below the factors in the photo — they are just plugging in $-1$, $-2$, and $-3$ mentally so you don't slip a sign!",
          math: "24 = A(s+1)(s+2)(s+3) + Bs(s+2)(s+3) + Cs(s+1)(s+3) + Ds(s+1)(s+2)"
        },
        {
          heading: "2. Boxed Steps: Evaluate Residues $A, B, C, D$",
          body: "Plug each pole to zero out the other three terms:\n• $A$ ($s = 0$): $24 = A(1)(2)(3) = 6A \\Rightarrow A = 4$.\n• $B$ ($s = -1$): $24 = B(-1)(1)(2) = -2B \\Rightarrow B = -12$.\n• $C$ ($s = -2$): $24 = C(-2)(-1)(1) = +2C \\Rightarrow C = +12$.\n• $D$ ($s = -3$): $24 = D(-3)(-2)(-1) = -6D \\Rightarrow D = -4$.",
          math: "A = 4, \\quad B = -12, \\quad C = +12, \\quad D = -4"
        },
        {
          heading: "3. Assemble $V(s)$ & Cancel $\\pm\\frac{12}{s+1}$",
          body: "Substitute $V_x$ back into $V(s) = V_x + \\frac{12}{s+1}$. The photo crosses out **both** $-\\frac{12}{s+1}$ and $+\\frac{12}{s+1}$ with diagonal slashes! **Why must they cancel?** Because this circuit has only two energy-storage elements ($1\\text{ H}$ and $\\frac{1}{2}\\text{ F}$), so it is strictly **2nd-order** and can only have two natural poles ($s=-2$ and $s=-3$) — a third pole at $s=-1$ is physically impossible!",
          math: "V(s) = \\frac{4}{s} + \\frac{12}{s+2} - \\frac{4}{s+3}"
        },
        {
          heading: "4. Boxed Final Answer: Invert to $v(t)$",
          body: "Invert term by term to get $v(t) = 4u(t) + 12e^{-2t}u(t) - 4e^{-3t}u(t)\\text{ V}$. Check the endpoints: $v(0^+) = 4 + 12 - 4 = 12\\text{ V} = v_c(0^-)$, and $v(\\infty) = 4\\text{ V} = 12\\times\\frac{2}{4+2}$ (DC voltage divider!).",
          math: "v(t) = 4u(t) + 12e^{-2t}u(t) - 4e^{-3t}u(t)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Always double-check signs when multiplying three negative numbers! At $s=-3$, $(-3)(-2)(-1) = -6$ (negative), whereas at $s=-2$, $(-2)(-1)(+1) = +2$ (positive).",
        "Always verify BOTH $v(0^+) = 12\\text{ V}$ and $v(\\infty) = 4\\text{ V}$ — that catches 99% of residue sign errors instantly!"
      ],
      selfCheck: {
        question: "What does the cancellation of $-12/(s+1) + 12/(s+1)$ confirm physically?",
        answer: "A 2nd-order RLC circuit can ONLY have two natural poles ($s=-2$ and $s=-3$), never a third pole at $s=-1$!"
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sec6/page-07.jpg",
      title: "Sheet 3 Q12 (Part 1/2) — $t<0$, Dependent-Source $R_{\\text{eq}} = 50\\,\\Omega$, & $s$-Domain KCL",
      tag: "Sheet 3 Q12",
      sheetRef: { unitId: "sheet3", page: 4, label: "Open Sheet 3 p.4 (Q12)" },
      summary:
        "Starts Sheet 3 Q12: finds $V_o = 20\\text{ V}$ and $i_L(0) = 0$ at $t < 0$, reduces the dependent-source network ($10i_\\phi, 150\\,\\Omega, 60\\,\\Omega$) to $R_{\\text{eq}} = 50\\,\\Omega$ for $t \\ge 0$, and builds the $s$-domain parallel RLC KCL equation.",
      givens: "$50\\text{ V}$ source, $6\\text{ k}\\Omega, 4\\text{ k}\\Omega$, $C = 8\\,\\mu\\text{F}$, $L = 51.2\\text{ mH}$, $150\\,\\Omega$, $60\\,\\Omega$, CCVS $10i_\\phi$. Switch moves at $t = 0$.",
      formulas: [
        { label: "Initial State ($t < 0$)", latex: "V_o = 50 \\times \\frac{4k}{4k + 6k} = 20\\text{ V}, \\qquad i_L(0) = 0" },
        { label: "Dependent-Source $R_{\\text{eq}}$", latex: "i_\\phi = -\\frac{V_x}{60}, \\quad V_x = \\frac{6V_o}{7}, \\quad i = \\frac{7V_x}{300} = \\frac{V_o}{50} \\implies R_{\\text{eq}} = 50\\,\\Omega" },
        { label: "$s$-Domain KCL (Multiplied by $s$)", latex: "160\\times 10^{-6}s = V_o(s)\\left[8\\times 10^{-6}s^2 + 0.02s + 19.53\\right]" }
      ],
      steps: [
        {
          heading: "1. Top Circuit ($t < 0$): Two Separated Subcircuits",
          body: "Before $t = 0$, the switch leaves the left divider and right tank completely disconnected. On the left, the capacitor is an **open circuit** in DC steady state, so voltage division gives $V_o = 50\\times\\frac{4k}{4k+6k} = 20\\text{ V}$. On the right, there is **no independent source** (only the dependent source $10i_\\phi$, which cannot excite a circuit by itself), so the shorted inductor carries $i_L(0) = 0$.",
          math: "V_o = 50 \\times \\frac{4k}{4k + 6k} = 20\\text{ V}, \\qquad i_L(0) = 0"
        },
        {
          heading: "2. Middle Circuit ($t \\ge 0$): Relate $V_x$ to $V_o$",
          body: "For $t \\ge 0$, the capacitor ($8\\,\\mu\\text{F}$) and inductor ($51.2\\text{ mH}$) share voltage $V_o$ and send current $i$ right into the CCVS $10i_\\phi$ (`-` on the left at $V_o$, `+` on the right at circled node $V_x$) feeding $150\\,\\Omega \\parallel 60\\,\\Omega$. Look closely at the arrow for $i_\\phi$: it flows **up** out of $60\\,\\Omega$ and **left** along the top wire, so by Ohm's law $i_\\phi = -\\frac{V_x}{60}$ (**minus sign** because current leaves the ground end toward $V_x$, opposite to passive sign convention!). Across the CCVS, `V_+ - V_- = 10 i_φ`, giving $V_x - V_o = 10\\left(-\\frac{V_x}{60}\\right) = -\\frac{V_x}{6}$. Solve for the boxed ratios: $V_o = \\frac{7V_x}{6}$ and $V_x = \\frac{6V_o}{7}$.",
          math: "V_x - V_o = -\\frac{10V_x}{60} \\;\\Rightarrow\\; V_o = \\frac{7V_x}{6} \\;\\Rightarrow\\; V_x = \\frac{6V_o}{7}"
        },
        {
          heading: "3. Substitute $V_x$ to Prove $R_{\\text{eq}} = 50\\,\\Omega$",
          body: "By KCL at node $V_x$, the total current $i$ entering the resistive block equals the sum of the two downward resistor currents: $i = \\frac{V_x}{150} + \\frac{V_x}{60} = \\frac{2V_x + 5V_x}{300} = \\frac{7V_x}{300}$. Follow the arrow on the photo substituting $V_x = \\frac{6V_o}{7}$: the $7$ cancels cleanly, giving $i = \\frac{6V_o}{300} = \\frac{V_o}{50}$! Thus the entire dependent-source block acts just like an ordinary resistor $R_{\\text{eq}} = \\frac{V_o}{i} = 50\\,\\Omega$. **Why didn't we zero $10i_\\phi$?** Because you **never** deactivate dependent sources — they respond to whatever voltage $V_o$ exists!",
          math: "i = \\frac{7}{300} \\cdot \\frac{6V_o}{7} = \\frac{V_o}{50} \\;\\Rightarrow\\; R_{\\text{eq}} = 50\\,\\Omega"
        },
        {
          heading: "4. Bottom Circuit & KCL: Parallel $s$-Domain Tank",
          body: "Draw the **parallel** $s$-domain model: upward current source $CV_o$ ($8\\times 10^{-6}\\times 20 = 160\\times 10^{-6}$), capacitor $\\frac{1}{sC}$, inductor $sL$ (no parallel source since $i_L(0) = 0$), and $R_{\\text{eq}} = 50\\,\\Omega$. Write KCL at node $V_o$ and **multiply both sides by $s$** (shown directly on the left and right of the photo!) to clear the $\\frac{1}{s}$ inside the inductor branch: $160\\times 10^{-6}s = V_o(s)\\left[8\\times 10^{-6}s^2 + 0.02s + 19.53\\right]$, where $\\frac{1}{50} = 0.02$ and $\\frac{1}{0.0512} \\approx 19.53125$.",
          math: "s\\left(8\\times 10^{-6}\\cdot 20\\right) = s\\left(V_o\\,s\\,8\\times 10^{-6} + \\frac{V_o}{0.0512s} + \\frac{V_o}{50}\\right)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Be super careful with the polarity of the CCVS $10i_\\phi$: **`-` is on the $V_o$ side and `+` is on the $V_x$ side**, so KVL gives $V_x - V_o = 10i_\\phi$ (NOT $V_o - V_x$).",
        "Notice $1/0.0512 = 19.53125$ exact — the handwritten line rounds it to `19.53`, though Page 8 uses the exact value when computing $\\frac{1}{LC} = 2{,}441{,}406.25$."
      ],
      selfCheck: {
        question: "Why couldn't we just zero the dependent source $10 i_\\phi$ when finding $R_{\\text{eq}}$?",
        answer: "Never deactivate dependent sources! We had to keep $10 i_\\phi$ active and relate test voltage $V_o$ to test current $i$."
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sec6/page-08.jpg",
      title: "Sheet 3 Q12 (Part 2/2) — Monic $V_o(s)$, Completing the Square & $v(t)$",
      tag: "Sheet 3 Q12",
      sheetRef: { unitId: "sheet3", page: 4, label: "Open Sheet 3 p.4 (Q12)" },
      summary:
        "Solves for $V_o(s)$ from p.7, divides by $C = 8\\times 10^{-6}$ to get $V_o(s) = \\frac{20s}{s^2+2500s+2{,}441{,}406.25}$, completes the square into $(s+1250)^2 + (937.5)^2$, and inverts to the underdamped voltage $v(t)$.",
      givens: "From Page 7: $160\\times 10^{-6}s = V_o(s)[8\\times 10^{-6}s^2 + 0.02s + 19.53125]$.",
      formulas: [
        { label: "Monic Standard Form", latex: "V_o(s) = \\frac{20s}{s^2 + 2500s + 2{,}441{,}406.25} = \\frac{20s}{(s+1250)^2 + (937.5)^2}" },
        { label: "Numerator Split for Cos/Sin", latex: "V_o(s) = \\frac{20(s+1250) - 25{,}000}{(s+1250)^2 + (937.5)^2}" },
        { label: "Final Underdamped Voltage", latex: "v(t) = e^{-1250t}\\big[20\\cos(937.5t) - 26.667\\sin(937.5t)\\big]u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Lines 1–2: Isolate $V_o(s)$ & Make $s^2$ Coefficient Equal to $1$",
          body: "Line 1 divides by the bracket from p.7 (note the handwriting typo dropping $s$ in the numerator — see Watch Out!). Line 2 restores the $s$ and divides **both** numerator and denominator by $C = 8\\times 10^{-6}$ (**why?** to make the $s^2$ coefficient $1$ so we can read $2\\alpha$ and $\\omega_0^2$ directly!): $\\frac{160\\times 10^{-6}}{8\\times 10^{-6}} = 20$, $\\frac{0.02}{8\\times 10^{-6}} = 2500$, and $\\frac{19.53125}{8\\times 10^{-6}} = 2{,}441{,}406.25$.",
          math: "V_o(s) = \\frac{20s}{s^2 + 2500s + 2{,}441{,}406.25}"
        },
        {
          heading: "2. Line 3: Complete the Square",
          body: "Take half of the $s$ coefficient: $\\alpha = \\frac{2500}{2} = 1250$. Subtract $\\alpha^2$ from the constant term: $2{,}441{,}406.25 - 1250^2 = 2{,}441{,}406.25 - 1{,}562{,}500 = 878{,}906.25 = (937.5)^2$. **Why positive?** Because $\\alpha < \\omega_0$ ($1250 < 1562.5$), so the poles are complex conjugates $-1250 \\pm j937.5$ — meaning the response is **underdamped**!",
          math: "(s + 1250)^2 + (937.5)^2"
        },
        {
          heading: "3. Line 4 (Circled): Rewrite $20s$ to Match Cosine Template",
          body: "To invert using $\\frac{s+\\alpha}{(s+\\alpha)^2 + \\omega_d^2} \\leftrightarrow e^{-\\alpha t}\\cos(\\omega_d t)$, the numerator needs $(s + 1250)$, NOT bare $s$. Add and subtract $1250$ inside: $20s = 20(s + 1250) - 20(1250) = 20(s + 1250) - 25{,}000$.",
          math: "V_o(s) = \\frac{20(s + 1250) - 25{,}000}{(s + 1250)^2 + (937.5)^2}"
        },
        {
          heading: "4. Lines 5–6: Inverse Laplace & Factor Out $e^{-1250t}$",
          body: "Invert the cosine term directly ($20\\,e^{-1250t}\\cos(937.5t)$). For the sine term, the Laplace template needs $\\omega_d = 937.5$ on top, so divide $-25{,}000$ by $937.5$ (`= -26.667`). Factor out $e^{-1250t}$ and add $u(t)$: the photo underlines both `20` and `26.667` and boxes **`underdamped`** at the bottom!",
          math: "v(t) = e^{-1250t}\\big[20\\cos(937.5t) - 26.667\\sin(937.5t)\\big]u(t)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Handwriting Typo on p.8 Line 1:** Line 1 drops $s$ from the numerator (writes `160 × 10^{-6}` instead of `160 × 10^{-6} s`) before correctly restoring `20s` on Line 2!",
        "Check initial value: $v(0^+) = e^0[20\\cos(0) - 26.667\\sin(0)] = 20\\text{ V} = v_C(0^-)$ — exact match!"
      ],
      selfCheck: {
        question: "In Sheet 3 Q13 ($L$ increased to $80\\text{ mH}$) and Q14 ($L = 125\\text{ mH}$), which $\\omega_0$ makes Q13/Q14 critically damped?",
        answer: "Since $\\alpha = 1250\\text{ Np/s}$ is fixed by $R_{\\text{eq}}=50\\,\\Omega, C=8\\,\\mu\\text{F}$: at $L = 80\\text{ mH}$, $\\omega_0 = 1/\\sqrt{0.08\\cdot 8\\mu} = 1250 = \\alpha$ (**Critically damped**!); at $L = 125\\text{ mH}$, $\\omega_0 = 1000 < \\alpha$ (**Overdamped**!)."
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/sec6/page-09.jpg",
      title: "Sheet 3 Q25 (Intro) — General Parallel RLC $V(s)$ in Terms of $R$",
      tag: "Sheet 3 Q25",
      sheetRef: { unitId: "sheet3", page: 7, label: "Open Sheet 3 p.7 (Q25)" },
      summary:
        "Sets up Sheet 3 Q25 ($i(0)=0, v(0)=5\\text{ V}, L=1\\text{ H}, C=10\\text{ mF}$) by drawing the parallel $s$-domain circuit, writing KCL at node $V$, multiplying by $s$, dividing by $C$, and deriving the general formula $V(s) = \\frac{5s}{s^2 + \\frac{100}{R}s + 100}$.",
      givens: "Parallel $R \\parallel L \\parallel C$ with $L = 1\\text{ H}$, $C = 10\\text{ mF} = 10\\times 10^{-3}\\text{ F}$, $i(0) = 0$, $v(0) = 5\\text{ V}$.",
      formulas: [
        { label: "KCL at Node $V$", latex: "\\frac{V}{R} + \\frac{V}{s} + sCV = CV_o" },
        { label: "General $V(s)$ Formula", latex: "V(s) = \\frac{5s}{s^2 + \\frac{100}{R}s + 100}" },
        { label: "Stability Criterion (Slides 45–46)", latex: "\\text{Stable} \\iff h(t) \\text{ bounded} \\iff \\text{all poles of } H(s) \\text{ strictly in LHP}" }
      ],
      steps: [
        {
          heading: "1. Top Section ($t < 0$ & $t > 0$ Element Values)",
          body: "The given initial conditions are $i(0) = 0$ and $v(0) = 5\\text{ V}$. Under `t > 0`, convert $L = 1\\text{ H}$ to $sL = s$ (no parallel current source because $i(0) = 0$), and convert $C = 10\\text{ mF}$ to impedance $\\frac{1}{sC} = \\frac{1}{s\\cdot 10\\times 10^{-3}} = \\frac{100}{s}$ in parallel with upward current source $CV_o = (0.01)(5) = 0.05$.",
          math: "sL = s, \\qquad \\frac{1}{sC} = \\frac{100}{s}, \\qquad CV_o = 0.05"
        },
        {
          heading: "2. Right Diagram & KCL at Top Node $V$",
          body: "Draw $R$, $Ls$, $\\frac{1}{sC}$, and the upward source $CV_o$ in parallel sharing top node $V$. **Why KCL here?** Because all four branches share the exact same single node voltage $V$, giving one equation in one unknown: currents leaving equal current entering, so $\\frac{V}{R} + \\frac{V}{s} + sCV = CV_o$.",
          math: "\\frac{V}{R} + \\frac{V}{s} + sCV = CV_o"
        },
        {
          heading: "3. Next Two Lines: Multiply by $s$ (`نضرب في s`), Then Divide by $C$ (`نقسم على C`)",
          body: "Follow the two Arabic margin notes step by step!\n• **`نضرب في s` (Multiply by $s$):** clears the $\\frac{1}{s}$ fraction from the inductor term $\\frac{V}{s}$, turning it into $V\\left[\\frac{s}{R} + 1 + s^2 C\\right] = sCV_o$.\n• **`نقسم على C` (Divide by $C$):** makes the $s^2$ coefficient equal to **`1`** (monic standard form), giving $V\\left[\\frac{s}{RC} + \\frac{1}{C} + s^2\\right] = sV_o$.",
          math: "V\\left[\\frac{s}{R} + 1 + s^2C\\right] = sCV_o \\;\\xrightarrow{\\div C}\\; V\\left[\\frac{s}{RC} + \\frac{1}{C} + s^2\\right] = sV_o"
        },
        {
          heading: "4. Bottom Two Lines: Substitute $C = 0.01$ and $V_o = 5$",
          body: "Plug in $\\frac{1}{C} = 100$ and $V_o = 5$: $V(s)\\left[\\frac{100s}{R} + 100 + s^2\\right] = 5s$. Dividing gives the general formula $V(s) = \\frac{5s}{s^2 + \\frac{100}{R}s + 100}$. **Why keep $R$ as a symbol?** So we can solve all three cases (a), (b), and (c) on Pages 10–12 just by plugging in each $R$ value!",
          math: "V(s) = \\frac{5s}{s^2 + \\frac{100}{R}s + 100}"
        }
      ],
      arabicNotes: [
        { arabic: "نضرب في s — ثم نقسم على C", english: "Multiply both sides by $s$ (to clear $1/s$), then divide through by $C$ (to make $s^2$ coefficient $1$)." }
      ],
      watchOuts: [
        "Confirm $v(0^+)$ via Initial Value Theorem: $\\lim_{s\\to\\infty} s V(s) = \\lim_{s\\to\\infty} \\frac{5s^2}{s^2 + \\dots} = 5\\text{ V}$, independent of $R$!",
        "Notice $\\omega_0^2 = 100 \\Rightarrow \\omega_0 = 10\\text{ rad/s}$ is fixed for all three cases, while $\\alpha = \\frac{50}{R}$ varies with $R$."
      ],
      selfCheck: {
        question: "What critical value of $R$ gives repeated roots $(s+10)^2$ in $s^2 + \\frac{100}{R}s + 100 = 0$?",
        answer: "$\\frac{100}{R} = 20 \\implies R = 5\\,\\Omega$ (Case b on Page 11)!"
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [45, 46],
        refOnly: false,
        slides: [
          { page: 45, label: "Ch.4 p.45", title: "Network Stability via Bounded Impulse Response h(t)", image: "assets/pages/lec-ch4/page-45.jpg" },
          { page: 46, label: "Ch.4 p.46", title: "Poles of H(s) = N(s)/D(s) in LHP", image: "assets/pages/lec-ch4/page-46.jpg" }
        ],
        lectureExtras: [
          "**Slides 45–46:** Prove that a circuit is stable iff every root of $D(s) = 0$ has a strictly negative real part (so $h(t)$ stays bounded as $t \\to \\infty$)."
        ]
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/sec6/page-10.jpg",
      title: "Sheet 3 Q25 Case (a): $R = 1.923\\,\\Omega$ (Overdamped) — CRITICAL ERRATUM",
      tag: "Sheet 3 Q25(a) + Erratum",
      sheetRef: { unitId: "sheet3", page: 7, label: "Open Sheet 3 p.7 (Q25)" },
      summary:
        "Evaluates Q25 Case (a) with $R = 1.923\\,\\Omega$ ($\\frac{100}{R} \\approx 52 \\implies$ poles at $s=-2,-50$). **CRITICAL ERRATUM on photo:** $A = -10/48$ is inverted as $-4.8$; the verified true value is $A = -0.2083$!",
      givens: "$R = 1.923\\,\\Omega \\implies \\frac{100}{R} \\approx 52$, giving $V(s) = \\frac{5s}{s^2 + 52s + 100}$.",
      formulas: [
        { label: "Factored $V(s)$", latex: "V(s) = \\frac{5s}{(s+2)(s+50)} = \\frac{A}{s+2} + \\frac{B}{s+50}" },
        { label: "Photo Writes (ERRATUM in $A$!)", latex: "v_{\\text{photo}}(t) = -4.8e^{-2t} + 5.21e^{-50t} \\quad (\\text{gives } v(0^+) = 0.41 \\ne 5\\text{ V!})" },
        { label: "VERIFIED Corrected Response", latex: "v(t) = \\big(-0.2083\\,e^{-2t} + 5.2083\\,e^{-50t}\\big)u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Top 3 Lines: Plug $R = 1.923\\,\\Omega$ & Factor Denominator",
          body: "Substitute $R = 1.923$ into Page 9's general formula: $\\frac{100}{1.923} \\approx 52$, giving $V(s) = \\frac{5s}{s^2 + 52s + 100}$. Factor into $(s+2)(s+50)$ (check: $2 + 50 = 52$ and $2 \\times 50 = 100$). Because the poles $s = -2$ and $s = -50$ are real and distinct ($\\alpha = 26 > \\omega_0 = 10$), this case is **Overdamped**.",
          math: "V(s) = \\frac{5s}{(s+2)(s+50)}"
        },
        {
          heading: "2. Middle Lines: PFE & Residue Evaluation (ERRATUM on $A$!)",
          body: "Write $5s = A(s+50) + B(s+2)$:\n• At $s = -2$: $-10 = 48A$. **Watch out!** The photo divides upside-down (`-48/10`) and writes **`A = -4.8`**! The TRUE value is $A = \\frac{-10}{48} = -0.2083$.\n• At $s = -50$: $-250 = -48B \\Rightarrow B = \\frac{250}{48} = +5.2083 \\approx 5.21$ (the photo got $B$ right!).",
          math: "A = \\frac{-10}{48} = -0.2083\\;(\\text{NOT }-4.8!), \\qquad B = \\frac{250}{48} = +5.2083"
        },
        {
          heading: "3. Bottom Lines: Corrected Inverse Laplace & $t=0$ Verification",
          body: "Using the **corrected** $A = -0.2083$ and $B = 5.2083$, invert term by term to get $v(t) = (-0.2083e^{-2t} + 5.2083e^{-50t})u(t)\\text{ V}$. **Why do we check $v(0^+)$ immediately?** Plug $t = 0$: $-0.2083 + 5.2083 = 5.000\\text{ V} = v(0^-)$ (exact match!). By contrast, the photo's `-4.8 + 5.21 = +0.41 V` fails immediately!",
          math: "v(t) = \\big(-0.2083\\,e^{-2t} + 5.2083\\,e^{-50t}\\big)u(t)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**CRITICAL HANDWRITING ERRATUM:** On p.10, the TA divided $-10 = 48A$ upside-down as `-48/10 = -4.8`, leading to `-4.8 e^{-2t} + 5.21 e^{-50t}` (which gives $v(0^+) = 0.41\\text{ V} \\ne 5\\text{ V}$!). The true residue is **$A = -10/48 = -0.2083$**, giving $v(t) = (-0.2083e^{-2t} + 5.2083e^{-50t})u(t)\\text{ V}$.",
        "Always check $A + B = v(0^+) = 5\\text{ V}$ AND check initial slope $v'(0^+) = (-0.2083)(-2) + (5.2083)(-50) = -260\\text{ V/s} = \\frac{-v(0)/R}{C}$!"
      ],
      selfCheck: {
        question: "How can you instantly spot on an exam that `(-4.8 e^{-2t} + 5.2083 e^{-50t})` is wrong?",
        answer: "Plug in $t = 0$: $-4.8 + 5.2083 = 0.4083\\text{ V} \\ne 5\\text{ V}$ (whereas $-0.2083 + 5.2083 = 5.000\\text{ V}$ exact!)."
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/sec6/page-11.jpg",
      title: "Sheet 3 Q25 Case (b): $R = 5\\,\\Omega$ (Critically Damped)",
      tag: "Sheet 3 Q25(b)",
      sheetRef: { unitId: "sheet3", page: 7, label: "Open Sheet 3 p.7 (Q25)" },
      summary:
        "Evaluates Q25 Case (b) with $R = 5\\,\\Omega$ ($\\frac{100}{R} = 20 \\implies$ double pole at $s=-10$). Shows the quick numerator split $\\frac{5(s+10)-50}{(s+10)^2}$, verifies via repeated-root PFE with `مقارنة معاملات`, and inverts to $v(t) = -50te^{-10t} + 5e^{-10t}$.",
      givens: "$R = 5\\,\\Omega \\implies \\frac{100}{R} = 20$, giving $V(s) = \\frac{5s}{s^2 + 20s + 100} = \\frac{5s}{(s+10)^2}$.",
      formulas: [
        { label: "Quick Algebraic Split", latex: "V(s) = \\frac{5(s+10) - 50}{(s+10)^2} = \\frac{5}{s+10} - \\frac{50}{(s+10)^2}" },
        { label: "Repeated-Root PFE (Photo Order)", latex: "\\frac{5s}{(s+10)^2} = \\frac{A}{(s+10)^2} + \\frac{B}{s+10}, \\quad A = -50,\\; B = 5" },
        { label: "Final Critically Damped Voltage", latex: "v(t) = (-50t e^{-10t} + 5e^{-10t})u(t) = (5 - 50t)e^{-10t}u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Top 3 Lines: Plug $R = 5\\,\\Omega$, Factor, & Quick Split",
          body: "Plug $R = 5$ into Page 9's general formula: $\\frac{100}{5} = 20$, giving $V(s) = \\frac{5s}{s^2 + 20s + 100} = \\frac{5s}{(s+10)^2}$. A repeated real pole at $s = -10$ ($\\alpha = \\omega_0 = 10$) means **Critically damped**. Notice Line 3 shows a super-fast shortcut: add and subtract $50$ on top to write $\\frac{5(s+10) - 50}{(s+10)^2}$, which immediately splits into $\\frac{5}{s+10} - \\frac{50}{(s+10)^2}$!",
          math: "V(s) = \\frac{5s}{(s+10)^2} = \\frac{5(s+10) - 50}{(s+10)^2}"
        },
        {
          heading: "2. Middle Lines: Formal Repeated-Root PFE & `مقارنة معاملات`",
          body: "Below the shortcut, the photo also shows the general repeated-root PFE method (matching its exact letter order: **`A` over $(s+10)^2$ and `B` over $(s+10)$**): multiply by $(s+10)^2$ to get $5s = A + B(s+10)$.\n• Find $A$ by plugging the pole $s = -10$: $5(-10) = A + 0 \\Rightarrow A = -50$.\n• Find $B$ by **`مقارنة معاملات` (coefficient comparison)** on the $s$-term (since there is no other pole left to plug in!): comparing coefficients of $s$ gives $5 = B$.",
          math: "5s = A + B(s+10) \\;\\Rightarrow\\; A = -50, \\quad B = 5"
        },
        {
          heading: "3. Bottom 2 Lines: Invert to Time Domain",
          body: "Substitute $A = -50$ and $B = 5$ back into $V(s) = \\frac{-50}{(s+10)^2} + \\frac{5}{s+10}$. Using $\\mathcal{L}^{-1}\\{\\frac{1}{(s+a)^2}\\} = t\\,e^{-at}$ and $\\mathcal{L}^{-1}\\{\\frac{1}{s+a}\\} = e^{-at}$ gives $v(t) = -50te^{-10t} + 5e^{-10t}$ (for $t \\ge 0$), labeled **`Critical damped`**.",
          math: "v(t) = (-50t\\,e^{-10t} + 5\\,e^{-10t})u(t) = (5 - 50t)e^{-10t}u(t)\\text{ V}"
        }
      ],
      arabicNotes: [
        { arabic: "مقارنة معاملات", english: "Coefficient comparison method for repeated-root partial fractions." }
      ],
      watchOuts: [
        "Remember: for a repeated pole $(s+a)^2$, you MUST include BOTH $\\frac{A}{(s+a)^2}$ and $\\frac{B}{s+a}$ in PFE (or use the fast numerator split $\\frac{5(s+10)-50}{(s+10)^2}$!).",
        "Notice $v(t)$ crosses zero at $t = 0.1\\text{ s}$ and dips negative slightly before decaying to $0$! Even a critically damped circuit can cross zero once when its initial slope is strongly negative ($v'(0^+) = -100\\text{ V/s}$)."
      ],
      selfCheck: {
        question: "Check $dv(0^+)/dt$ from $v(t) = (5 - 50t)e^{-10t}$ against KCL at $t = 0^+$.",
        answer: "$v'(0^+) = -50 + 5(-10) = -100\\text{ V/s}$. Meanwhile from KCL at $t=0^+$, $i_C(0^+) = -v(0)/R = -5/5 = -1\\text{ A}$, so $dv(0^+)/dt = i_C(0^+)/C = -1/0.01 = -100\\text{ V/s}$!"
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/sec6/page-12.jpg",
      title: "Sheet 3 Q25 Case (c): $R = 6.25\\,\\Omega$ (Underdamped)",
      tag: "Sheet 3 Q25(c)",
      sheetRef: { unitId: "sheet3", page: 7, label: "Open Sheet 3 p.7 (Q25)" },
      summary:
        "Completes Sheet 3 Q25 with $R = 6.25\\,\\Omega$ ($\\frac{100}{R} = 16$): completes the square into $(s+8)^2 + 36$, splits $5s = 5(s+8) - 40$, and inverts to the underdamped voltage $v(t) = 5\\cos(6t)e^{-8t} - \\frac{40}{6}\\sin(6t)e^{-8t}$.",
      givens: "$R = 6.25\\,\\Omega \\implies \\frac{100}{R} = 16$, giving $V(s) = \\frac{5s}{s^2 + 16s + 100}$.",
      formulas: [
        { label: "Completing the Square", latex: "V(s) = \\frac{5s}{(s+8)^2 + 36} = \\frac{5(s+8) - 40}{(s+8)^2 + 6^2}" },
        { label: "Final Underdamped Voltage", latex: "v(t) = \\left(5\\cos(6t) - \\frac{40}{6}\\sin(6t)\\right)e^{-8t}u(t)\\text{ V} \\quad\\left(\\frac{40}{6} \\approx 6.667\\right)" }
      ],
      steps: [
        {
          heading: "1. Lines 1–2: Plug $R = 6.25\\,\\Omega$ & Complete the Square",
          body: "Substitute $R = 6.25$ into Page 9's general formula: $\\frac{100}{6.25} = 16$, giving $V(s) = \\frac{5s}{s^2 + 16s + 100}$. Take half of $16$ to get $\\alpha = 8$, square it ($8^2 = 64$), and subtract from $100$ to leave $36 = 6^2$. **Why is this underdamped?** Because $\\alpha = 8 < \\omega_0 = 10$, giving complex conjugate poles $-8 \\pm j6$ (a classic $6\\text{–}8\\text{–}10$ triangle!) and damped frequency $\\omega_d = \\sqrt{36} = 6\\text{ rad/s}$.",
          math: "V(s) = \\frac{5s}{(s+8)^2 + 36}"
        },
        {
          heading: "2. Line 3: Rewrite Numerator as $5(s + 8) - 40$",
          body: "To match the cosine Laplace template $\\frac{s+8}{(s+8)^2 + 6^2}$, we need $(s + 8)$ inside the factor of $5$. Adding $8$ inside adds $5 \\times 8 = +40$, so **subtract $40$** right after to keep the numerator identical to $5s$!",
          math: "V(s) = \\frac{5(s + 8) - 40}{(s + 8)^2 + 36}"
        },
        {
          heading: "3. Bottom Line: Invert Term by Term",
          body: "The first term inverts directly to $5\\cos(6t)e^{-8t}$. For the second term, the sine template requires $\\omega_d = 6$ (NOT $36$!) in the numerator, so divide $40$ by $6$ (`40/6 = 20/3 ≈ 6.667`) to obtain $-\\frac{40}{6}\\sin(6t)e^{-8t}$. The curved arrow points down to **`underdamped`**. Sanity check: $v(0^+) = 5\\cos(0) - 0 = 5\\text{ V} = v(0^-)$!",
          math: "v(t) = 5\\cos(6t)e^{-8t} - \\frac{40}{6}\\sin(6t)e^{-8t}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Divide the sine constant `40` by **`ω_d = 6`**, NOT by `ω_d^2 = 36`!",
        "Check initial slope too: $v'(0^+) = 5(-8) - \\frac{40}{6}(6) = -80\\text{ V/s}$, which matches KCL $\\frac{-v(0)/R}{C} = \\frac{-5/6.25}{0.01} = -80\\text{ V/s}$!"
      ],
      selfCheck: {
        question: "From Lec Slides 47–48, what does a 'Network Prototype' mean?",
        answer: "Synthesizing an actual $R, L, C$ circuit topology whose transfer function $H(s)$ matches a desired target rational function $N(s)/D(s)$."
      },
      pairedLecture: {
        unitId: "lec-ch4",
        syncPages: [47, 48],
        refOnly: false,
        slides: [
          { page: 47, label: "Ch.4 p.47", title: "Lecture Extra: Series RLC H(s) Stability Example", image: "assets/pages/lec-ch4/page-47.jpg" },
          { page: 48, label: "Ch.4 p.48", title: "Lecture Extra: Network Prototype Synthesis", image: "assets/pages/lec-ch4/page-48.jpg" }
        ],
        lectureExtras: [
          "**Slides 47–48:** Wrap up Chapter 4 by verifying stability of a 2nd-order low-pass RLC $H(s) = \\frac{1/LC}{s^2 + s(R/L) + 1/LC}$ and introducing Network Prototypes (realizing a given $H(s)$ as a physical circuit)."
        ]
      }
    }
  ]
};
