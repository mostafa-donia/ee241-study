window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sec7"] = {
  id: "sec7",
  title: "Section 7 — State-Space, Stability, Synthesis & Sheet 4",
  totalPages: 16,
  imagePrefix: "assets/pages/sec7/",
  pairedLectureSummary: {
    unitId: "lec-review1",
    unitTitle: "Review 1 — Network Functions",
    totalLecturePages: 49,
    coveredPages: [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
      21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38,
      39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49
    ],
    introLabel: "Review 1 Cover & Closing (p.1–2, 49)",
    introSlides: [
      { page: 1, title: "Title — EE 241 Electric Circuits (2)", image: "assets/pages/lec-review1/page-01.jpg" },
      { page: 2, title: "Review (1) — Network Functions & Synthesis", image: "assets/pages/lec-review1/page-02.jpg" },
      { page: 49, title: "Closing Slide — Any Questions?", image: "assets/pages/lec-review1/page-49.jpg" }
    ],
    nextSectionNote:
      "All 49 slides of Review 1 (Network Functions, Stability, ZSR Poles, 2nd-Order Filter Summary & Synthesis) are 100% synced inside Section 7."
  },
  groupSyncs: [
    { targetUnitId: "sheet4", targetPage: 1, requiredPages: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13], label: "Sheet 4 p.1 (Ex 16.10, 16.11, 16.13, PP 16.15)" },
    { targetUnitId: "sheet4", targetPage: 2, requiredPages: [14, 15, 16], label: "Sheet 4 p.2 (ZSR/ZIR Problem)" }
  ],
  questionIndex: [
    { label: "[1] State-Space Equations (A, B, C, D), State Selection & H(s)", pages: [1, 2, 3], sheetRef: "Lec Review 1 Slides 3–9" },
    { label: "Sheet 4 Ex 16.10: Series-Parallel RLC State-Space & H(s)", pages: [4, 5, 6, 7], sheetRef: "Sheet 4 p.1 (Ex 16.10)" },
    { label: "Sheet 4 Ex 16.11: 2-Input, 2-Output RLC Matrices A, B, C, D", pages: [8, 9, 10], sheetRef: "Sheet 4 p.1 (Ex 16.11)" },
    { label: "Network Stability & Sheet 4 Ex 16.13 (Stable Range k < 2R)", pages: [11, 12], sheetRef: "Sheet 4 p.1 (Ex 16.13)" },
    { label: "[3] Network Synthesis & Sheet 4 PP 16.15 (Find L, C for G(s))", pages: [13], sheetRef: "Sheet 4 p.1 (PP 16.15)" },
    { label: "Sheet 4 p.2 ZSR/ZIR Problem (Cramer's Rule & Unit Fix)", pages: [14, 15, 16], sheetRef: "Sheet 4 p.2 (ZSR/ZIR)" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sec7/page-01.jpg",
      title: "[1] State-Space Representation ($\\dot{X} = AX + BZ$, $y = CX + DZ$)",
      tag: "Theory 1",
      sheetRef: { unitId: "lec-review1", page: 3, label: "View Review 1 Slides 3–9" },
      summary:
        "Defines the two standard state-space matrix equations for single- or multi-input/multi-output (MIMO) circuits, lists the vector sizes ($n, m, p$), and names the four constant matrices ($A, B, C, D$) with their exact dimensions.",
      givens: "General linear circuit with $n$ state variables, $m$ inputs, and $p$ outputs.",
      formulas: [
        { label: "State Equation", latex: "\\dot{X} = A X + B Z" },
        { label: "Output Equation", latex: "y = C X + D Z" },
        { label: "Vector & Matrix Dimensions", latex: "X_{n\\times 1},\\; y_{p\\times 1},\\; Z_{m\\times 1}, \\qquad A_{n\\times n},\\; B_{n\\times m},\\; C_{p\\times n},\\; D_{p\\times m}" }
      ],
      steps: [
        {
          heading: "1. Top Header & Purpose of State-Space",
          body: "Under `[1] State Space Representation`, the note explains why we need this model: when a circuit has multiple inputs (`i/p`) and multiple outputs (`o/p`), a single transfer function $H(s)$ only relates one pair at a time. State-space packages every dynamic relationship inside one unified matrix model built from two equations.",
          math: "\\text{MIMO system: } m\\text{ inputs},\\; p\\text{ outputs},\\; n\\text{ states}"
        },
        {
          heading: "2. Middle Brace & Two Boxed Equations",
          body: "On the left, the page defines the counts: $n$ = number of state variables, $m$ = number of inputs, and $p$ = number of outputs. Next to it are the two boxed core equations: the **state equation** links the derivatives $\\dot{X}$ of all energy-storage variables to the current states $X$ and inputs $Z$; the **output equation** extracts any desired voltages or currents $y$ algebraically from $X$ and $Z$.",
          math: "\\dot{X} = AX + BZ, \\qquad y = CX + DZ"
        },
        {
          heading: "3. Order of the Three Vectors",
          body: "Under `Order`, the photo lists the column-vector dimensions: $X(t)$ is $n\\times 1$ (one row per state variable), $y(t)$ is $p\\times 1$ (one row per output), and $Z(t)$ is $m\\times 1$ (one row per input). Note that in the handwritten boxes the input letter was scratched out and rewritten cleanly as $Z$ to match Alexander & Sadiku's textbook notation.",
          math: "X(t)_{n\\times 1}, \\qquad y(t)_{p\\times 1}, \\qquad Z(t)_{m\\times 1}"
        },
        {
          heading: "4. Bottom Brace: Naming the Four Constant Matrices",
          body: "The vertical Arabic brace labels $A, B, C, D$ as constant matrices (`ثوابت كمصفوفات`) because the circuit elements ($R, L, C$) are constant. Their dimensions are forced by matrix multiplication compatibility: $AX$ must be $n\\times 1 \\Rightarrow A$ is $n\\times n$ (state/evolution matrix); $BZ$ must be $n\\times 1 \\Rightarrow B$ is $n\\times m$ (input/control matrix); $CX$ must be $p\\times 1 \\Rightarrow C$ is $p\\times n$ (output/observation matrix); and $DZ$ must be $p\\times 1 \\Rightarrow D$ is $p\\times m$ (direct transmission matrix, also called feedthrough).",
          math: "A_{n\\times n},\\quad B_{n\\times m},\\quad C_{p\\times n},\\quad D_{p\\times m}"
        }
      ],
      arabicNotes: [
        { arabic: "بستخدمه لما يكون عندي system فيه أكتر من i/p وأكتر من o/p وعايز أمثلهم في علاقة واحدة.", english: "Used when I have a system with multiple inputs and multiple outputs and want to represent them in one relation." },
        { arabic: "الموديل بيتكون من معادلتين رئيسيتين — ثوابت كمصفوفات (A, B, C, D)", english: "The model consists of two main equations with constant matrices $A, B, C, D$." }
      ],
      watchOuts: [
        "Alexander & Sadiku Ch. 16 denotes the input vector by **$Z(t)$** (not $u(t)$ as in some control textbooks) specifically to avoid confusion with the unit step function $u(t)$."
      ],
      selfCheck: {
        question: "If a circuit has $n=2$ storage elements, $m=2$ independent sources, and $p=3$ measured outputs, what is the size of matrix $D$?",
        answer: "$D$ is $p \\times m = 3 \\times 2$ (mapping the 2 inputs directly to the 3 outputs)."
      },
      pairedLecture: {
        unitId: "lec-review1",
        syncPages: [3, 4, 5, 6, 7, 8, 9],
        refOnly: false,
        slides: [
          { page: 3, label: "Rev1 p.3", title: "Driving-Point Impedance & Transfer Functions", image: "assets/pages/lec-review1/page-03.jpg" },
          { page: 5, label: "Rev1 p.5", title: "General Network Function H(s) = Y(s)/X(s)", image: "assets/pages/lec-review1/page-05.jpg" },
          { page: 6, label: "Rev1 p.6", title: "Natural Poles & LHP Stability Rule", image: "assets/pages/lec-review1/page-06.jpg" },
          { page: 8, label: "Rev1 p.8", title: "Node-Voltage Method in s-Domain", image: "assets/pages/lec-review1/page-08.jpg" },
          { page: 9, label: "Rev1 p.9", title: "Mesh-Current Method in s-Domain", image: "assets/pages/lec-review1/page-09.jpg" }
        ],
        lectureExtras: [
          "**Review 1 Slides 3–9:** Summarize driving-point impedance $Z(s)$ vs. transfer function $H(s)$, nodal/mesh $s$-domain formulation, and LHP stability."
        ]
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sec7/page-02.jpg",
      title: "Choosing State Variables ($i_L, v_C$) & Why We Write $(sI - A)X(s) = BZ(s)$",
      tag: "Theory 1",
      summary:
        "Explains why only inductors and capacitors determine the state variables ($i_L$ and $v_C$), then takes the Laplace transform with zero initial conditions (Z.I.C.) and inserts the identity matrix $I$ so $(sI - A)$ is valid matrix subtraction.",
      givens: "Linear circuit with inductors $L$, capacitors $C$, and Zero Initial Conditions ($X(0^-) = 0$).",
      formulas: [
        { label: "Element Differentiation Laws", latex: "v_L = L\\frac{di_L}{dt}, \\qquad i_C = C\\frac{dv_C}{dt}" },
        { label: "Laplace-Domain State Equation", latex: "sX(s) = AX(s) + BZ(s) \\;\\Longrightarrow\\; (sI - A)X(s) = BZ(s)" }
      ],
      steps: [
        {
          heading: "1. Top Bullet: Count Only Energy-Storage Elements",
          body: "The first bullet states we choose the number of state variables based only on the inductors and capacitors (`الملفات والمكثفات اللي عندي فقط`), ignoring resistors. Why? Because resistors have purely algebraic laws ($v = iR$) with no derivatives and store zero energy, whereas $L$ and $C$ store energy and introduce first-order differential equations.",
          math: "n = (\\text{\\# of independent } L\\text{ and }C)"
        },
        {
          heading: "2. Middle Bullets: Pick $i_L$ for Inductors and $v_C$ for Capacitors",
          body: "Why specifically **current** $i_L$ for an inductor and **voltage** $v_C$ for a capacitor? Because the photo directly points to their constitutive laws: in $v_L = L\\frac{di_L}{dt}$, current is the variable being differentiated; in $i_C = C\\frac{dv_C}{dt}$, voltage is the variable being differentiated. Picking $(i_L, v_C)$ keeps every state equation purely first-order ($\\dot{X} = AX + BZ$).",
          math: "v_L = L\\frac{di_L}{dt} \\Rightarrow \\text{state } i_L, \\qquad i_C = C\\frac{dv_C}{dt} \\Rightarrow \\text{state } v_C"
        },
        {
          heading: "3. Below Divider: Take Laplace Transform with Z.I.C.",
          body: "Under `T.F & State Space`, the page copies both matrix equations and writes `By Taking Laplace Transform w. Z.I.C`. Why Zero Initial Conditions? Because a transfer function $H(s) = Y(s)/Z(s)$ is defined strictly as the ratio of output to input when all stored energy is initially zero ($X(0^-) = 0$), so $\\mathcal{L}\\{\\dot{X}(t)\\} = sX(s) - 0 = sX(s)$.",
          math: "sX(s) = AX(s) + BZ(s), \\qquad y(s) = CX(s) + DZ(s)"
        },
        {
          heading: "4. Bottom Two Lines: Why Scalar $s$ Needs Identity Matrix $I$",
          body: "Moving $AX(s)$ to the left side gives the intermediate line $(s - A)X(s) = BZ(s)$. Look at the tiny Arabic warning right beneath it: one term (`A`) is a **matrix** (`مصفوفة`) and the other (`s`) is a **scalar number** (`رقم`) — subtracting a matrix from a scalar is mathematically invalid! Rewriting $sX(s) = (sI)X(s)$ using the $n\\times n$ identity matrix $I$ (`مصفوفة الوحدة`) lets us legally factor $(sI - A)X(s) = BZ(s)$.",
          math: "(sI - A)X(s) = BZ(s), \\qquad I = \\begin{bmatrix}1 & 0 \\\\ 0 & 1\\end{bmatrix}\\text{ (for }n=2\\text{)}"
        }
      ],
      arabicNotes: [
        { arabic: "بفرض عدد الـ (State Var.) بناءً على عدد الملفات والمكثفات اللي عندي فقط . (العناصر التي تخزن الطاقة).", english: "Choose the number of state variables based only on the inductors and capacitors present (the energy-storing elements)." },
        { arabic: "بالنسبة للملف بفرض الـ (State Var.) يساوي تيار الملف لأن التيار هو اللي بيتفاضل — وللمكثف جهد المكثف لأن الجهد هو اللي بيتفاضل", english: "Pick inductor current $i_L$ (since current is differentiated) and capacitor voltage $v_C$ (since voltage is differentiated)." },
        { arabic: "رقم (s) — مصفوفة (A) — مصفوفة الوحدة (I)", english: "$s$ is a scalar number, $A$ is a matrix, and $I$ is the identity matrix." }
      ],
      watchOuts: [
        "Always assume $X(0^-) = 0$ (w. Z.I.C.) when deriving a transfer function $H(s)$ from state-space. Initial conditions belong in the Zero-Input Response (ZIR), not in $H(s)$."
      ],
      selfCheck: {
        question: "Why can we NOT pick capacitor current $i_C$ or resistor voltage $v_R$ as a state variable?",
        answer: "Resistors store no energy ($v_R = i_R R$ has no derivative), and picking $i_C$ instead of $v_C$ would force derivatives/integrals of $i_C$ rather than a clean first-order system $\\dot{X} = AX + BZ$."
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sec7/page-03.jpg",
      title: "Deriving the Transfer Function $H(s) = C(sI - A)^{-1}B + D$",
      tag: "Theory 1",
      summary:
        "Solves the Laplace state equation from Page 2 for $X(s)$ by left-multiplying by $(sI - A)^{-1}$, substitutes $X(s)$ into $y(s)$, and extracts the transfer function formula $H(s) = C(sI - A)^{-1}B + D$.",
      givens: "$(sI - A)X(s) = BZ(s)$ and $y(s) = CX(s) + DZ(s)$ from Page 2.",
      formulas: [
        { label: "State Vector in $s$-Domain", latex: "X(s) = (sI - A)^{-1} B Z(s)" },
        { label: "State-Space Transfer Function", latex: "H(s) = \\frac{y(s)}{Z(s)} = C(sI - A)^{-1}B + D" }
      ],
      steps: [
        {
          heading: "1. Line 1: Isolate $X(s)$ Using the Matrix Inverse",
          body: "Continuing from $(sI - A)X(s) = BZ(s)$ on Page 2, we cannot 'divide' by a matrix. Instead, we **left-multiply** both sides by the inverse matrix $(sI - A)^{-1}$. Left multiplication is mandatory so $(sI - A)^{-1}(sI - A) = I$ cancels cleanly on the left side.",
          math: "X(s) = (sI - A)^{-1} B Z(s)"
        },
        {
          heading: "2. Lines 2–3: Substitute $X(s)$ into the Output Equation",
          body: "Start from $y(s) = CX(s) + DZ(s)$ and replace $X(s)$ with the bracketed expression $\\big[(sI - A)^{-1}BZ(s)\\big]$. Notice that $Z(s)$ now sits on the **right** side of both terms.",
          math: "y(s) = C\\big[(sI - A)^{-1}BZ(s)\\big] + DZ(s)"
        },
        {
          heading: "3. Line 4 & Boxed Formula: Factor $Z(s)$ and Extract $H(s)$",
          body: "The photo pulls $Z(s)$ out as a common factor and boxes the final transfer function $H(s) = \\frac{y(s)}{Z(s)} = C(sI - A)^{-1}B + D$. Because matrix multiplication does not commute, the rigorous matrix factorization puts $Z(s)$ on the **right** (`[C(sI - A)^{-1}B + D]Z(s)`), leaving the $p\\times m$ transfer function matrix directly inside the brackets.",
          math: "y(s) = \\big[C(sI - A)^{-1}B + D\\big]Z(s) \\;\\Longrightarrow\\; H(s) = C(sI - A)^{-1}B + D"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Algebraic Rigor Flag:** On Line 4 of the photo, the TA factored $Z(s)$ out on the *left* (`y(s) = Z(s)[C(sI - A)^{-1}B + D]`) and divided `y(s)/Z(s)`. That shortcut works only for **SISO** systems where $Z(s)$ is a scalar ($1\\times 1$). For **MIMO** systems ($m > 1$ inputs), matrices do **not** commute, so you must factor $Z(s)$ on the **right**!"
      ],
      selfCheck: {
        question: "What polynomial gives the natural poles of the circuit inside $H(s) = C(sI - A)^{-1}B + D$?",
        answer: "The characteristic polynomial $\\det(sI - A) = 0$ (whose roots are the eigenvalues of $A$)."
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sec7/page-04.jpg",
      title: "Sheet 4 Ex 16.10 (Part 1/4) — Circuit Setup & KCL for $\\dot{v}_c$",
      tag: "Sheet 4 Ex 16.10",
      sheetRef: { unitId: "sheet4", page: 1, label: "Open Sheet 4 p.1 (Ex 16.10)" },
      summary:
        "Starts Sheet 4 Example 16.10: labels the input ($v_s$), output ($i_x$), and two state variables ($i_L, v_c$) on the hand-drawn RLC circuit, then applies KCL at Node (1) to derive the first state equation $\\dot{v}_c = -\\frac{v_c}{RC} + \\frac{i_L}{C}$.",
      givens: "Voltage source $v_s$ in series with inductor $L$ into Node (1); vertical resistor $R$ (unlabeled on sketch, carrying $i_x$ downward) in parallel with capacitor $C$ (voltage $+v_c-$) to bottom return wire. Input: $v_s$. Output: $i_x$.",
      formulas: [
        { label: "Node (1) KCL", latex: "i_L = i_x + i_c \\;\\Longrightarrow\\; C\\frac{dv_c}{dt} = i_L - \\frac{v_c}{R}" },
        { label: "First State Derivative ($\\dot{v}_c$)", latex: "\\dot{v}_c = -\\frac{v_c}{RC} + \\frac{i_L}{C}" }
      ],
      steps: [
        {
          heading: "1. Top Left & Schematic: Identify Input, Output & Branch Currents",
          body: "Look at the top-right sketch: voltage source $v_s$ (`+` on top) pushes inductor current $i_L$ rightward through $L$ into Node `(1)`. From Node `(1)`, current splits into $i_x$ going downward through the unlabeled resistor $R$ and $i_c$ going rightward into the capacitor (labeled `+ v -`, meaning $v_c$). On the left, the photo lists `v_s -> i/p` and `i_x -> o/p`.",
          math: "\\text{Input: } v_s, \\qquad \\text{Output: } i_x"
        },
        {
          heading: "2. Steps [1] & [2]: Count States & Recall Derivative Laws",
          body: "In `[1]`, there is 1 inductor and 1 capacitor, so `عدد الـ state var. = 2`: $i_L$ and $v_c$. Step `[2]` states our goal: `find i̇_L & v̇_c`, writing the two element equations right below so we know how to turn $v_L$ into $\\dot{i}_L$ and $i_c$ into $\\dot{v}_c$.",
          math: "\\dot{i}_L = \\frac{di_L}{dt} \\Rightarrow v_L = L\\frac{di_L}{dt}, \\qquad \\dot{v}_c = \\frac{dv_c}{dt} \\Rightarrow i_c = C\\frac{dv_c}{dt}"
        },
        {
          heading: "3. KCL @ (1): Isolate $i_c$ and Eliminate Non-State $i_x$",
          body: "Why apply **KCL** at Node (1) first? Because we want an equation containing $i_c = C\\dot{v}_c$, and Node (1) directly connects $L$, $R$, and $C$. Writing incoming = outgoing gives $i_L = i_x + i_c$, so $i_c = i_L - i_x$. Replacing $i_c$ gives $C\\frac{dv_c}{dt} = i_L - i_x$. Since $R$ and $C$ are in **parallel** between Node (1) and the bottom wire, the voltage across $R$ equals $v_c$, so Ohm's law eliminates $i_x = \\frac{v_c}{R}$.",
          math: "C\\frac{dv_c}{dt} = i_L - i_x = i_L - \\frac{v_c}{R}"
        },
        {
          heading: "4. Divide by $C$ & Box $\\dot{v}_c$",
          body: "Divide every term by $C$ to isolate the pure derivative $\\dot{v}_c$ on the left side. In the boxed final line, the photo puts the $-\\frac{v_c}{RC}$ term before $+\\frac{i_L}{C}$ so the state ordering $[v_c,\\; i_L]^T$ stays consistent on the next two pages.",
          math: "\\dot{v}_c = -\\frac{v_c}{RC} + \\frac{i_L}{C}"
        }
      ],
      arabicNotes: [
        { arabic: "[1] عدد الـ state var. = 2", english: "Number of state variables = 2 ($i_L$ and $v_c$)." }
      ],
      watchOuts: [
        "On the hand-drawn schematic on p.4, the vertical resistor is not labeled `R` and the capacitor is not labeled `C` (only `+ v -`), but both `R` and `C` are used immediately in $i_x = v_c/R$ and $i_c = C\\frac{dv_c}{dt}$."
      ],
      selfCheck: {
        question: "Why didn't $v_s$ appear inside the $\\dot{v}_c$ equation?",
        answer: "Because inductor $L$ sits between $v_s$ and Node (1), so the capacitor branch only sees the inductor current $i_L$ and resistor current $v_c/R$ — not $v_s$ directly."
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sec7/page-05.jpg",
      title: "Sheet 4 Ex 16.10 (Part 2/4) — Outer-Loop KVL for $\\dot{i}_L$ & Standard Alignment",
      tag: "Sheet 4 Ex 16.10",
      sheetRef: { unitId: "sheet4", page: 1, label: "Open Sheet 4 p.1 (Ex 16.10)" },
      summary:
        "Applies KVL around the outer loop of Page 4's circuit to derive $\\dot{i}_L = \\frac{v_s}{L} - \\frac{v_c}{L}$, then aligns both state equations in the order $[v_c,\\; i_L,\\; v_s]$ with explicit zero placeholders to prepare matrix assembly.",
      givens: "Outer loop of Ex 16.10 (Page 4): source $v_s$, inductor $L$ ($v_L = L\\dot{i}_L$), and capacitor $C$ ($v_c$).",
      formulas: [
        { label: "Second State Derivative ($\\dot{i}_L$)", latex: "v_s = L\\frac{di_L}{dt} + v_c \\;\\Longrightarrow\\; \\dot{i}_L = \\frac{v_s}{L} - \\frac{v_c}{L}" },
        { label: "Aligned Standard Form", latex: "\\begin{cases} \\dot{v}_c = -\\dfrac{1}{RC}v_c + \\dfrac{1}{C}i_L + 0\\,v_s \\\\[6pt] \\dot{i}_L = -\\dfrac{1}{L}v_c + 0\\,i_L + \\dfrac{1}{L}v_s \\end{cases}" }
      ],
      steps: [
        {
          heading: "1. Top Section: Why KVL Around the Outer Loop?",
          body: "We still need $\\dot{i}_L$, which lives inside $v_L = L\\frac{di_L}{dt}$. Tracing the **outer loop** clockwise on Page 4's circuit ($v_s \\to L \\to C \\to$ back to $v_s$) avoids the resistor $R$ altogether and directly connects the input $v_s$, the inductor drop $v_L$, and the state variable $v_c$: $v_s = v_L + v_c$.",
          math: "v_s = v_L + v_c \\;\\Longrightarrow\\; v_L = v_s - v_c"
        },
        {
          heading: "2. Substitute $v_L = L\\frac{di_L}{dt}$ & Box $\\dot{i}_L$",
          body: "Replace $v_L$ with $L\\frac{di_L}{dt}$ and divide every term by $L$ to isolate $\\dot{i}_L$ on the left. Since every term on the right ($v_s$ and $v_c$) is already an input or a state variable, no extra elimination is needed!",
          math: "L\\frac{di_L}{dt} = v_s - v_c \\;\\Longrightarrow\\; \\dot{i}_L = \\frac{v_s}{L} - \\frac{v_c}{L}"
        },
        {
          heading: "3. Middle Comparison: Match Against $\\dot{X} = AX + BZ$",
          body: "Next to the vertical brace, the photo copies the general model $\\dot{X} = AX + BZ$ and $y = CX + DZ$ right beside our two equations ($\\dot{i}_L$ and $\\dot{v}_c$). This reminds us that matrices $A$ and $B$ can only be read off cleanly once the state variables sit in the **exact same column order** on every row.",
          math: "\\dot{X} = AX + BZ, \\qquad y = CX + DZ"
        },
        {
          heading: "4. Step [3]: Reorder & Write Explicit Zero Coefficients",
          body: "Under `[3] Write state eq. in form of Ẋ = A(X) + B(Z)`, the TA puts $\\dot{v}_c$ as Row 1 and $\\dot{i}_L$ as Row 2, ordering every right-hand side as `v_c`, then `i_L`, then `v_s`. Writing $+0\\,v_s$ in Row 1 and $+0\\,i_L$ in Row 2 prevents accidentally dropping a zero entry or swapping columns when copying into $A$ and $B$ on Page 6.",
          math: "\\dot{v}_c = -\\frac{v_c}{RC} + \\frac{i_L}{C} + 0\\,v_s, \\qquad \\dot{i}_L = -\\frac{v_c}{L} + 0\\,i_L + \\frac{v_s}{L}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice the state-vector order chosen here: $[v_c,\\; i_L]^T$ (Alexander & Sadiku puts $[i,\\; v]^T$). Either order is 100% valid — swapping rows/columns only permutes $A, B, C$ and leaves the transfer function $H(s)$ unchanged."
      ],
      selfCheck: {
        question: "If you swapped the order of rows to $[i_L,\\; v_c]^T$, would $A$ look different? Would $\\det(sI-A)$ change?",
        answer: "$A$'s rows and columns permute ($A_{11}$ and $A_{22}$ swap, $A_{12}$ and $A_{21}$ swap), but $\\det(sI-A)$ and $H(s)$ remain **identical**!"
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sec7/page-06.jpg",
      title: "Sheet 4 Ex 16.10 (Part 3/4) — Assembling Symbolic & Numeric $A, B, C, D$",
      tag: "Sheet 4 Ex 16.10",
      sheetRef: { unitId: "sheet4", page: 1, label: "Open Sheet 4 p.1 (Ex 16.10)" },
      summary:
        "Converts Page 5's aligned equations into symbolic matrices $A$ and $B$, derives the output row $C$ and feedthrough $D = [0]$ from $i_x = v_c/R$, and plugs in $R=1, C=\\frac{1}{4}, L=\\frac{1}{2}$ to prepare $H(s)$.",
      givens: "Aligned state equations from Page 5; numeric values $R = 1\\,\\Omega$, $C = \\frac{1}{4}\\text{ F}$, $L = \\frac{1}{2}\\text{ H}$; output $y = i_x = v_c/R$.",
      formulas: [
        { label: "Symbolic State & Output Matrices", latex: "A = \\begin{bmatrix} -\\frac{1}{RC} & \\frac{1}{C} \\\\ -\\frac{1}{L} & 0 \\end{bmatrix}, \\quad B = \\begin{bmatrix} 0 \\\\ \\frac{1}{L} \\end{bmatrix}, \\quad C = \\begin{bmatrix} \\frac{1}{R} & 0 \\end{bmatrix}, \\quad D = [0]" },
        { label: "Numeric Matrices ($R=1, C=\\tfrac{1}{4}, L=\\tfrac{1}{2}$)", latex: "A = \\begin{bmatrix} -4 & 4 \\\\ -2 & 0 \\end{bmatrix}, \\qquad B = \\begin{bmatrix} 0 \\\\ 2 \\end{bmatrix}, \\qquad C = \\begin{bmatrix} 1 & 0 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "1. Top Matrix: Copy Coefficients Directly into $A$ and $B$",
          body: "Reading Row 1 ($\\dot{v}_c$) and Row 2 ($\\dot{i}_L$) straight off the bottom of Page 5: Row 1 has $v_c$-coeff $-\\frac{1}{RC}$, $i_L$-coeff $\\frac{1}{C}$, and $v_s$-coeff $0$. Row 2 has $v_c$-coeff $-\\frac{1}{L}$, $i_L$-coeff $0$, and $v_s$-coeff $\\frac{1}{L}$. That fills the $2\\times 2$ matrix $A$ and the $2\\times 1$ column vector $B$.",
          math: "\\begin{bmatrix}\\dot{v}_c \\\\ \\dot{i}_L\\end{bmatrix} = \\begin{bmatrix}-\\frac{1}{RC} & \\frac{1}{C} \\\\ -\\frac{1}{L} & 0\\end{bmatrix}\\begin{bmatrix}v_c \\\\ i_L\\end{bmatrix} + \\begin{bmatrix}0 \\\\ \\frac{1}{L}\\end{bmatrix}v_s"
        },
        {
          heading: "2. Step [4]: Write Output $i_x$ with Zero Placeholders",
          body: "In Ex 16.10, the requested output is resistor current $i_x$. Because $R \\parallel C$ across $v_c$, Ohm's law gives $i_x = \\frac{v_c}{R}$. Adding explicit zeros yields $i_x = \\frac{1}{R}v_c + 0\\,i_L + 0\\,v_s$, which keeps the column order matching $[v_c,\\; i_L]^T$ and $v_s$.",
          math: "i_x = \\frac{v_c}{R} + 0\\,i_L + 0\\,v_s"
        },
        {
          heading: "3. Read Off $C$ (Row Vector) and $D = [0]$",
          body: "The coefficients of $[v_c,\\; i_L]^T$ form the $1\\times 2$ row matrix $C = [\\frac{1}{R},\\; 0]$. Because $v_s$ has coefficient $0$ (no purely resistive path from $v_s$ to $R$ without crossing inductor $L$), the direct transmission matrix is $D = [0]$.",
          math: "i_x = \\underbrace{\\begin{bmatrix}\\frac{1}{R} & 0\\end{bmatrix}}_{C}\\begin{bmatrix}v_c \\\\ i_L\\end{bmatrix} + \\underbrace{[0]}_{D}[v_s]"
        },
        {
          heading: "4. Step [5]: Substitute Numeric Values",
          body: "Since $D = [0]$, the formula simplifies to $H(s) = C(sI - A)^{-1}B$. Plugging $R = 1$, $C = \\frac{1}{4}$, $L = \\frac{1}{2}$ turns every fraction into a clean integer: $-\\frac{1}{RC} = -\\frac{1}{1/4} = -4$, $\\frac{1}{C} = 4$, $-\\frac{1}{L} = -2$, $\\frac{1}{L} = 2$, and $\\frac{1}{R} = 1$.",
          math: "A = \\begin{bmatrix}-4 & 4 \\\\ -2 & 0\\end{bmatrix}, \\qquad B = \\begin{bmatrix}0 \\\\ 2\\end{bmatrix}, \\qquad C = \\begin{bmatrix}1 & 0\\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Verify matrix dimensions before multiplying: $C$ is $1\\times 2$, $(sI - A)^{-1}$ is $2\\times 2$, and $B$ is $2\\times 1$, so $(1\\times 2)(2\\times 2)(2\\times 1) = 1\\times 1$ (scalar SISO $H(s)$)."
      ],
      selfCheck: {
        question: "Why is $D = 0$ in Ex 16.10?",
        answer: "Because resistor current $i_x = v_c/R$ depends strictly on capacitor voltage $v_c$ (a state variable); $v_s$ cannot jump directly to $i_x$ without passing through inductor $L$."
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sec7/page-07.jpg",
      title: "Sheet 4 Ex 16.10 (Part 4/4) — Matrix Inverse $(sI - A)^{-1}$ & Final $H(s)$",
      tag: "Sheet 4 Ex 16.10",
      sheetRef: { unitId: "sheet4", page: 1, label: "Open Sheet 4 p.1 (Ex 16.10)" },
      summary:
        "Builds $sI - A$, computes its $2\\times 2$ inverse using $\\frac{1}{\\det}\\,\\text{adj}(sI - A)$, and multiplies $C(sI - A)^{-1}B$ (right two matrices first, circled on the page) to reach $H(s) = \\frac{8}{s^2 + 4s + 8}$.",
      givens: "Numeric matrices $A = \\begin{bmatrix}-4 & 4\\\\-2 & 0\\end{bmatrix}$, $B = \\begin{bmatrix}0\\\\2\\end{bmatrix}$, $C = \\begin{bmatrix}1 & 0\\end{bmatrix}$ from Page 6.",
      formulas: [
        { label: "Resolvent Matrix $(sI - A)^{-1}$", latex: "sI - A = \\begin{bmatrix} s+4 & -4 \\\\ 2 & s \\end{bmatrix}, \\qquad (sI - A)^{-1} = \\frac{1}{s^2 + 4s + 8}\\begin{bmatrix} s & 4 \\\\ -2 & s+4 \\end{bmatrix}" },
        { label: "Final Transfer Function", latex: "H(s) = \\frac{I_x(s)}{V_s(s)} = \\frac{\\begin{bmatrix} 1 & 0 \\end{bmatrix}\\begin{bmatrix} 8 \\\\ 2s+8 \\end{bmatrix}}{s^2 + 4s + 8} = \\frac{8}{s^2 + 4s + 8}" }
      ],
      steps: [
        {
          heading: "1. Top Line: Compute $sI - A$ Carefully Entry by Entry",
          body: "Write $sI$ as $\\begin{bmatrix}s & 0\\\\0 & s\\end{bmatrix}$ and subtract $A$ element-by-element. Watch the double negatives carefully: top-left $s - (-4) = s + 4$, top-right $0 - 4 = -4$, bottom-left $0 - (-2) = +2$, and bottom-right $s - 0 = s$.",
          math: "\\begin{bmatrix}s & 0 \\\\ 0 & s\\end{bmatrix} - \\begin{bmatrix}-4 & 4 \\\\ -2 & 0\\end{bmatrix} = \\begin{bmatrix}s+4 & -4 \\\\ 2 & s\\end{bmatrix}"
        },
        {
          heading: "2. Middle Lines: $2\\times 2$ Determinant & Adjoint Rule",
          body: "Using $(sI - A)^{-1} = \\frac{1}{\\text{المحدد}} \\times \\text{adjoint}$: first calculate the determinant $(ad - bc) = (s+4)(s) - (-4)(2) = s(s+4) + 8 = s^2 + 4s + 8$. To form the adjoint of a $2\\times 2$ matrix, **swap** the main diagonal entries ($s+4 \\leftrightarrow s$) and **negate** the off-diagonal entries ($-4 \\to +4$ and $+2 \\to -2$).",
          math: "(sI - A)^{-1} = \\frac{1}{s^2 + 4s + 8}\\begin{bmatrix}s & 4 \\\\ -2 & s+4\\end{bmatrix}"
        },
        {
          heading: "3. Circled Product: Multiply $\\text{adj}(sI - A) \\cdot B$ First",
          body: "Look at the big handwritten circle around the adjoint matrix and $B = \\begin{bmatrix}0\\\\2\\end{bmatrix}$. Doing that matrix-vector product first keeps the math super clean: Row 1 is $s(0) + 4(2) = 8$; Row 2 is $(-2)(0) + (s+4)(2) = 2s + 8$. The scalar denominator $s^2 + 4s + 8$ simply sits underneath the whole fraction.",
          math: "\\begin{bmatrix}s & 4 \\\\ -2 & s+4\\end{bmatrix}\\begin{bmatrix}0 \\\\ 2\\end{bmatrix} = \\begin{bmatrix}8 \\\\ 2s+8\\end{bmatrix}"
        },
        {
          heading: "4. Bottom Line: Left-Multiply by $C = [1\\;\\;0]$",
          body: "Multiplying $[1\\;\\;0]$ by $[8,\\; 2s+8]^T$ selects only the top entry: $1(8) + 0(2s+8) = 8$. Putting it back over the determinant yields the final answer $H(s) = \\frac{8}{s^2 + 4s + 8}$.",
          math: "H(s) = \\frac{\\begin{bmatrix}1 & 0\\end{bmatrix}\\begin{bmatrix}8 \\\\ 2s+8\\end{bmatrix}}{s^2 + 4s + 8} = \\frac{8}{s^2 + 4s + 8}"
        }
      ],
      arabicNotes: [
        { arabic: "المحدد (det(sI - A))", english: "The determinant $\\det(sI - A)$ in the denominator of $(sI - A)^{-1}$." }
      ],
      watchOuts: [
        "Fast exam sanity check via $s$-domain voltage divider on Page 4's circuit: $V_c = \\frac{R\\parallel\\frac{1}{sC}}{sL + (R\\parallel\\frac{1}{sC})}V_s \\Rightarrow \\frac{I_x}{V_s} = \\frac{1/R}{LCs^2 + (L/R)s + 1} = \\frac{1}{0.125s^2 + 0.5s + 1} = \\frac{8}{s^2 + 4s + 8}$ — exact match!"
      ],
      selfCheck: {
        question: "What is the DC value $H(0)$ of $I_x/V_s$, and does it match the circuit physically?",
        answer: "$H(0) = 8/8 = 1\\text{ S}$; physically at DC ($L\\to\\text{short circuit}, C\\to\\text{open circuit}$), $i_x = v_s/R = v_s/1\\,\\Omega \\implies I_x/V_s = 1\\text{ S}$!"
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sec7/page-08.jpg",
      title: "Sheet 4 Ex 16.11 (Part 1/3) — Eliminating $i_1$ to Find $\\dot{i}$",
      tag: "Sheet 4 Ex 16.11",
      sheetRef: { unitId: "sheet4", page: 1, label: "Open Sheet 4 p.1 (Ex 16.11)" },
      summary:
        "Starts Sheet 4 Example 16.11 (2 inputs $v_s, v_i$; 2 outputs $v_o, i_o$): picks states $i$ and $v$, writes KVL around Loop (1) to get $\\dot{i} = 6v_s - 6i_1$, then combines Loop (2) KVL and Node (1) KCL to eliminate the non-state current $i_1$.",
      givens: "Left source $v_s$, series $1\\,\\Omega$ ($i_1$) to Node (1), shunt $\\frac{1}{6}\\text{ H}$ ($i$ down); $2\\,\\Omega$ ($+v_o-$) to Node (2); shunt $\\frac{1}{3}\\text{ F}$ ($+v-$); $3\\,\\Omega$ ($i_o$ right) to right source $v_i$.",
      formulas: [
        { label: "Loop (1) KVL (Before Elimination)", latex: "v_s = i_1 + \\frac{1}{6}\\dot{i} \\;\\Longrightarrow\\; \\dot{i} = 6v_s - 6i_1" },
        { label: "Eliminated Auxiliary Current $i_1$", latex: "i_1 = \\frac{v_s + 2i - v}{3}" },
        { label: "First State Equation ($\\dot{i}$)", latex: "\\dot{i} = 6v_s - 2(v_s + 2i - v) = 4v_s - 4i + 2v" }
      ],
      steps: [
        {
          heading: "1. Top Header & Schematic: Identify the 2 Inputs, 2 Outputs & 2 States",
          body: "The boxed labels at the top note `Ex 16.11`, `2 i/p` ($v_s$ on the left, $v_i$ on the right), and `2 o/p` ($v_o$ across the $2\\,\\Omega$ resistor, $i_o$ rightward through the $3\\,\\Omega$ resistor). Steps `[1]` and `[2]` select the 2 state variables from the only two storage elements: $i$ (current in the $\\frac{1}{6}\\text{ H}$ inductor) and $v$ (voltage across the $\\frac{1}{3}\\text{ F}$ capacitor). Our goal is $\\dot{v}$ and $\\dot{i}$.",
          math: "X = \\begin{bmatrix}v \\\\ i\\end{bmatrix}, \\qquad Z = \\begin{bmatrix}v_s \\\\ v_i\\end{bmatrix}, \\qquad y = \\begin{bmatrix}v_o \\\\ i_o\\end{bmatrix}"
        },
        {
          heading: "2. KVL @ Loop (1): Express $\\dot{i}$ and Flag $i_1$",
          body: "Follow the small clockwise arrow labeled `1` on the sketch: $v_s$ equals the drop across the $1\\,\\Omega$ resistor ($1\\cdot i_1 = i_1$) plus $v_L = \\frac{1}{6}\\dot{i}$. Multiplying by $6$ isolates $\\dot{i} = 6v_s - 6i_1$. Look at the arrow pointing from $i_1$ to the Arabic warning (`لازم نشيله`): we **must eliminate $i_1$** because state equations are only allowed to contain state variables ($i, v$) and input variables ($v_s, v_i$)!",
          math: "v_s = i_1 + \\frac{1}{6}\\dot{i} \\;\\Longrightarrow\\; \\dot{i} = 6v_s - 6i_1"
        },
        {
          heading: "3. KVL @ Loop (2): Relate $v_s$, $i_1$, $v_o$, and $v$",
          body: "Follow the larger clockwise loop labeled `2` on the sketch ($v_s \\to 1\\,\\Omega \\to 2\\,\\Omega \\to \\frac{1}{3}\\text{ F}$ back to $v_s$). That gives $v_s = i_1 + v_o + v$. Why take this loop? Because it links the unwanted variable $i_1$ directly to the state voltage $v$ and the resistor voltage $v_o$ (which we can write in terms of $i_1$ and $i$).",
          math: "v_s = i_1 + v_o + v"
        },
        {
          heading: "4. KCL @ Node (1): Eliminate $v_o$ and Solve for $i_1$",
          body: "At Node `(1)`, current $i_1$ enters from the left and splits down into $i$ and right into the $2\\,\\Omega$ resistor (current $= v_o/2$ because `+ v_o -` points left-to-right). Solving gives $v_o = 2(i_1 - i)$ — follow the curved arrow substituting this straight into `KVL @ (2)`: $v_s = i_1 + 2i_1 - 2i + v = 3i_1 - 2i + v$. Isolating $i_1$ yields $i_1 = \\frac{v_s + 2i - v}{3}$.",
          math: "v_s = 3i_1 - 2i + v \\;\\Longrightarrow\\; i_1 = \\frac{v_s + 2i - v}{3}"
        },
        {
          heading: "5. Bottom Boxed Equation: Substitute $i_1$ Back into $\\dot{i}$",
          body: "Follow the long curved arrow carrying $i_1$ up to the boxed $\\dot{i} = 6v_s - 6i_1$. Since $-6/3 = -2$, we distribute $-2(v_s + 2i - v) = -2v_s - 4i + 2v$ and combine $6v_s - 2v_s = 4v_s$. As the margin note says (`كده المعادلة الأولى جاهزة`), our first state equation is complete!",
          math: "\\dot{i} = 6v_s - 2v_s - 4i + 2v = 4v_s - 4i + 2v"
        }
      ],
      arabicNotes: [
        { arabic: "i -> تيار الملف — v -> جهد المكثف", english: "$i$ is inductor current, $v$ is capacitor voltage." },
        { arabic: "لازم نشيله — إحنا عايزينها بدلالة { state var., i/p var. }", english: "We must eliminate $i_1$ — we want the state equation strictly in terms of state variables and input variables." },
        { arabic: "كده المعادلة الأولى جاهزة", english: "Thus the first state equation is ready." }
      ],
      watchOuts: [
        "Never leave auxiliary resistor currents or voltages ($i_1, v_o, i_o$) inside $\\dot{X}$! Eliminate them completely until only $\\{i, v, v_s, v_i\\}$ remain."
      ],
      selfCheck: {
        question: "Why is a single loop equation not enough to find $\\dot{i}$ in Ex 16.11?",
        answer: "Because the $1\\,\\Omega$ resistor current $i_1$ divides at Node (1) between the inductor ($i$) and the $2\\,\\Omega$ branch ($v_o/2$), coupling both storage elements together."
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/sec7/page-09.jpg",
      title: "Sheet 4 Ex 16.11 (Part 2/3) — Solving Outputs $i_o, v_o$ & Second State $\\dot{v}$",
      tag: "Sheet 4 Ex 16.11",
      sheetRef: { unitId: "sheet4", page: 1, label: "Open Sheet 4 p.1 (Ex 16.11)" },
      summary:
        "Applies KCL at Node (2) to start $\\dot{v} = \\frac{3}{2}v_o - 3i_o$, solves both outputs $i_o$ and $v_o$ purely in terms of state/input variables (reusing Page 8's $i_1$), and substitutes them to finish $\\dot{v} = -2v - i + v_s + v_i$.",
      givens: "Node (2) of Ex 16.11 (Page 8); $v_o = 2(i_1 - i)$ and $i_1 = \\frac{v_s + 2i - v}{3}$ from Page 8.",
      formulas: [
        { label: "Node (2) KCL", latex: "\\frac{v_o}{2} = i_o + \\frac{1}{3}\\dot{v} \\;\\Longrightarrow\\; \\dot{v} = \\frac{3}{2}v_o - 3i_o" },
        { label: "Outputs in State/Input Form", latex: "i_o = \\frac{v - v_i}{3}, \\qquad v_o = -\\frac{2}{3}(v + i - v_s)" },
        { label: "Second State Equation ($\\dot{v}$)", latex: "\\dot{v} = -2v - i + v_s + v_i" }
      ],
      steps: [
        {
          heading: "1. Top Line: KCL @ Node (2) to Isolate $\\dot{v}$",
          body: "Look at Node `(2)` on Page 8's circuit: the current entering from the left through the $2\\,\\Omega$ resistor is $\\frac{v_o}{2}$, and the two currents leaving are $i_o$ (rightward through $3\\,\\Omega$) and $i_c = \\frac{1}{3}\\dot{v}$ (downward through $\\frac{1}{3}\\text{ F}$). Multiplying $\\frac{v_o}{2} = i_o + \\frac{1}{3}\\dot{v}$ by $3$ gives $\\dot{v} = \\frac{3}{2}v_o - 3i_o$. The bracket underneath reminds us: we must eliminate both $v_o$ and $i_o$ (which also gives us our two output equations!).",
          math: "\\frac{v_o}{2} = i_o + \\frac{1}{3}\\dot{v} \\;\\Longrightarrow\\; \\dot{v} = \\frac{3}{2}v_o - 3i_o"
        },
        {
          heading: "2. Circled Equation: Solve Output $i_o$ Immediately",
          body: "On the right branch of Page 8's circuit, the $3\\,\\Omega$ resistor sits between node voltage $v$ (left) and source voltage $v_i$ (right), with $i_o$ pointing left-to-right. Ohm's law directly yields $i_o = \\frac{v - v_i}{3}$ — already strictly in terms of state $v$ and input $v_i$! The curved arrow carries it up to $-3i_o$.",
          math: "i_o = \\frac{v - v_i}{3}"
        },
        {
          heading: "3. Middle Block: Substitute Page 8's $i_1$ into $v_o = 2(i_1 - i)$",
          body: "Copying $v_o = 2(i_1 - i)$ from Page 8 (`الصفحة السابقة`), replace $i_1$ with $\\frac{v_s + 2i - v}{3}$. Put $-i$ over the common denominator $3$ as $-\\frac{3i}{3}$ so the numerator becomes $2i - v + v_s - 3i = -i - v + v_s = -(v + i - v_s)$.",
          math: "v_o = 2\\left(\\frac{v_s + 2i - v}{3} - \\frac{3i}{3}\\right) = 2\\left(\\frac{-v - i + v_s}{3}\\right)"
        },
        {
          heading: "4. Circled Output $v_o$",
          body: "Factor out the minus sign cleanly to obtain the circled expression $v_o = -\\frac{2}{3}(v + i - v_s)$. (Notice on the photo that the TA accidentally wrote `2i_1` inside three intermediate lines, then properly treated it as `2i` when combining $2i - 3i = -i$ here!) The long curved arrow carries $v_o$ up to $\\frac{3}{2}v_o$.",
          math: "v_o = -\\frac{2}{3}(v + i - v_s)"
        },
        {
          heading: "5. Bottom Boxed Equation: Substitute Both Outputs into $\\dot{v}$",
          body: "Plug both circled expressions into $\\dot{v} = \\frac{3}{2}v_o - 3i_o$. Watch the clean fraction cancellations: $\\frac{3}{2}\\cdot\\left(-\\frac{2}{3}\\right) = -1$ and $3\\cdot\\frac{1}{3} = 1$. That leaves $(-v - i + v_s) - (v - v_i) = -2v - i + v_s + v_i$ — remember to distribute the minus sign onto $-v_i$ to get $+v_i$!",
          math: "\\dot{v} = -(v + i - v_s) - (v - v_i) = -2v - i + v_s + v_i"
        }
      ],
      arabicNotes: [
        { arabic: "لازم نشيل [v_o و i_o] — الصفحة السابقة — [المعادلة] الثانية جاهزة", english: "We must eliminate $v_o$ and $i_o$ (using Page 8) — thus the second state equation is ready." }
      ],
      watchOuts: [
        "**Handwriting Slip on p.9 (Self-Corrected):** In 3 intermediate lines near the middle of the photo, the TA wrote `2i_1` instead of `2i` inside `(v_s + 2i_1 - v)/3`. On the circled line immediately below, the TA correctly combined `2i - 3i = -i`, so both the circled $v_o$ and boxed $\\dot{v}$ are **100% correct**!"
      ],
      selfCheck: {
        question: "Why do both inputs $v_s$ and $v_i$ appear inside $v_o$ and $i_o$ (meaning $D \\ne 0$)?",
        answer: "Because there are purely resistive paths from $v_s$ to $v_o$ (through $1\\,\\Omega$ and $2\\,\\Omega$) and from $v_i$ to $i_o$ (through $3\\,\\Omega$) without passing strictly through reactive elements ($L$ or $C$)."
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/sec7/page-10.jpg",
      title: "Sheet 4 Ex 16.11 (Part 3/3) — Final $2\\times 2$ Matrices $A, B, C, D$",
      tag: "Sheet 4 Ex 16.11",
      sheetRef: { unitId: "sheet4", page: 1, label: "Open Sheet 4 p.1 (Ex 16.11)" },
      summary:
        "Assembles the complete $2\\times 2$ state equation ($A, B$) in state order $[v,\\; i]^T$ and the complete $2\\times 2$ output equation ($C, D$) in output order $[v_o,\\; i_o]^T$ using explicit zero placeholders from Pages 8–9.",
      givens: "State equations $\\dot{i}, \\dot{v}$ and output equations $i_o, v_o$ derived on Pages 8–9.",
      formulas: [
        { label: "State Equation ($\\dot{X} = AX + BZ$)", latex: "\\begin{bmatrix}\\dot{v}\\\\\\dot{i}\\end{bmatrix} = \\begin{bmatrix}-2 & -1 \\\\ 2 & -4\\end{bmatrix}\\begin{bmatrix}v\\\\i\\end{bmatrix} + \\begin{bmatrix}1 & 1 \\\\ 4 & 0\\end{bmatrix}\\begin{bmatrix}v_s\\\\v_i\\end{bmatrix}" },
        { label: "Output Equation ($y = CX + DZ$)", latex: "\\begin{bmatrix}v_o\\\\i_o\\end{bmatrix} = \\begin{bmatrix}-\\frac{2}{3} & -\\frac{2}{3} \\\\ \\frac{1}{3} & 0\\end{bmatrix}\\begin{bmatrix}v\\\\i\\end{bmatrix} + \\begin{bmatrix}\\frac{2}{3} & 0 \\\\ 0 & -\\frac{1}{3}\\end{bmatrix}\\begin{bmatrix}v_s\\\\v_i\\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "1. Top Two Faded Lines: Align Both State Equations",
          body: "The slightly faint lines at the top list both state equations side-by-side with variable order $v, i, v_s, v_i$: $\\dot{i} = 2v - 4i + 4v_s + 0v_i$ (from Page 8) and $\\dot{v} = -2v - i + v_s + v_i$ (from Page 9). Notice $0v_i$ is written explicitly in $\\dot{i}$ because source $v_i$ never entered Loop (1) or Loop (2).",
          math: "\\dot{i} = 2v - 4i + 4v_s + 0\\,v_i, \\qquad \\dot{v} = -2v - i + v_s + v_i"
        },
        {
          heading: "2. State Matrix Equation (Watch the Row Swap!)",
          body: "When filling the matrix right below, the TA swaps the row order to put $\\dot{v}$ on Row 1 and $\\dot{i}$ on Row 2 so it matches the column vector $[v,\\; i]^T$ and input vector $[v_s,\\; v_i]^T$. Check every entry: Row 1 ($\\dot{v}$) reads `[-2, -1]` for $A$ and `[1, 1]` for $B$; Row 2 ($\\dot{i}$) reads `[2, -4]` for $A$ and `[4, 0]` for $B$.",
          math: "\\begin{bmatrix}\\dot{v}\\\\\\dot{i}\\end{bmatrix} = \\underbrace{\\begin{bmatrix}-2 & -1 \\\\ 2 & -4\\end{bmatrix}}_{A}\\begin{bmatrix}v\\\\i\\end{bmatrix} + \\underbrace{\\begin{bmatrix}1 & 1 \\\\ 4 & 0\\end{bmatrix}}_{B}\\begin{bmatrix}v_s\\\\v_i\\end{bmatrix}"
        },
        {
          heading: "3. Middle Output Lines & Template $y = CX + DZ$",
          body: "Below the horizontal divider, the boxed template reminds us of $y = CX + DZ$, and the two output equations from Page 9 are copied down: $i_o = \\frac{v - v_i}{3}$ and $v_o = -\\frac{2}{3}(v + i - v_s)$.",
          math: "i_o = \\frac{v - v_i}{3}, \\qquad v_o = -\\frac{2}{3}(v + i - v_s)"
        },
        {
          heading: "4. Expand Both Outputs with Explicit Zero Placeholders",
          body: "Distribute the fractions and align every column in exact order `v, i, v_s, v_i` with zeros where variables are absent: $i_o = \\frac{v}{3} + 0i + 0v_s - \\frac{v_i}{3}$ and $v_o = -\\frac{2}{3}v - \\frac{2}{3}i + \\frac{2}{3}v_s + 0v_i$. Notice how distributing $-\\frac{2}{3}$ onto $-v_s$ flips the sign to $+\\frac{2}{3}v_s$!",
          math: "i_o = \\frac{1}{3}v + 0i + 0v_s - \\frac{1}{3}v_i, \\qquad v_o = -\\frac{2}{3}v - \\frac{2}{3}i + \\frac{2}{3}v_s + 0v_i"
        },
        {
          heading: "5. Bottom Output Matrix Equation (Row Order $[v_o,\\; i_o]^T$)",
          body: "Again watch the row order! The final output vector puts $v_o$ on Row 1 and $i_o$ on Row 2 (opposite to the expansion lines above): Row 1 ($v_o$) gives `[-2/3, -2/3]` in $C$ and `[2/3, 0]` in $D$; Row 2 ($i_o$) gives `[1/3, 0]` in $C$ and `[0, -1/3]` in $D$. Note that $\\det(sI - A) = (s+2)(s+4) + 2 = s^2 + 6s + 10$ gives LHP poles at $-3 \\pm j1$ (strictly stable).",
          math: "\\begin{bmatrix}v_o\\\\i_o\\end{bmatrix} = \\underbrace{\\begin{bmatrix}-\\frac{2}{3} & -\\frac{2}{3} \\\\ \\frac{1}{3} & 0\\end{bmatrix}}_{C}\\begin{bmatrix}v\\\\i\\end{bmatrix} + \\underbrace{\\begin{bmatrix}\\frac{2}{3} & 0 \\\\ 0 & -\\frac{1}{3}\\end{bmatrix}}_{D}\\begin{bmatrix}v_s\\\\v_i\\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**Row-Swap Heads-Up:** Both the top two faded lines (`i̇` above `v̇`) and the middle output lines (`i_o` above `v_o`) are listed opposite to the final matrix rows (`[v̇, i̇]^T` and `[v_o, i_o]^T`). Always double-check row labels when copying coefficients!",
        "**Sheet 4 Completeness Note:** Sheet 4 Ex 16.11 asks for both the state model AND the $2\\times 2$ transfer function matrix $H(s) = C(sI - A)^{-1}B + D$, whereas this page stops after $A, B, C, D$. Using $(sI-A)^{-1} = \\frac{1}{s^2+6s+10}\\begin{bmatrix}s+4 & -1\\\\2 & s+2\\end{bmatrix}$ completes $H(s)$ in one multiplication if asked on an exam."
      ],
      selfCheck: {
        question: "Check $H(s)$ at high frequency ($s \\to \\infty$): what must $H(\\infty)$ equal?",
        answer: "$\\lim_{s\\to\\infty} C(sI - A)^{-1}B + D = 0 + D = \\begin{bmatrix}2/3 & 0\\\\0 & -1/3\\end{bmatrix}$. Physically as $s\\to\\infty$, $C\\to\\text{S.C.}$ ($v=0$) and $L\\to\\text{O.C.}$ ($i=0$): $v_o = \\frac{2}{1+2}v_s = \\frac{2}{3}v_s$ and $i_o = -\\frac{1}{3}v_i$!"
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/sec7/page-11.jpg",
      title: "[2] Network Stability & Sheet 4 Ex 16.13 (Mesh Determinant $\\Delta(s)$)",
      tag: "Sheet 4 Ex 16.13",
      sheetRef: { unitId: "sheet4", page: 1, label: "Open Sheet 4 p.1 (Ex 16.13)" },
      summary:
        "Defines stability via left half-plane (LHP) poles, draws the $s$-domain 2-mesh circuit of Sheet 4 Ex 16.13 containing a CCVS $kI_1$, writes both mesh equations in matrix form, and sets $\\Delta(s) = 0$ to obtain $\\frac{sCR^2 + 2R - k}{sC} = 0$.",
      givens: "2-mesh $s$-domain circuit: Mesh 1 has $V_i$ (`+` top), $R$, and shared shunt $\\frac{1}{sC}$; Mesh 2 has shared $\\frac{1}{sC}$, $R$, and dependent voltage source (CCVS) $kI_1$ (`-` top, `+` bottom).",
      formulas: [
        { label: "Mesh Matrix Equation", latex: "\\begin{bmatrix} R + \\frac{1}{sC} & -\\frac{1}{sC} \\\\ -\\left(k + \\frac{1}{sC}\\right) & R + \\frac{1}{sC} \\end{bmatrix}\\begin{bmatrix} I_1 \\\\ I_2 \\end{bmatrix} = \\begin{bmatrix} V_i \\\\ 0 \\end{bmatrix}" },
        { label: "Characteristic Equation ($\\Delta = 0$)", latex: "\\Delta(s) = R^2 + \\frac{2R - k}{sC} = \\frac{sCR^2 + 2R - k}{sC} = 0" }
      ],
      steps: [
        {
          heading: "1. Top Rule: When Is a Circuit Stable?",
          body: "Under `Network Stability`, the Arabic rule states: a circuit is **stable** if and only if **all poles** of its transfer function lie in the **left half of the $s$-plane** (LHP, i.e., negative real part $\\operatorname{Re}(s) < 0$). Why? Because a pole at $s = p$ produces a time-domain term $e^{pt}$: negative real parts decay to zero, whereas positive real parts blow up exponentially.",
          math: "\\text{Stable} \\iff \\operatorname{Re}(p_i) < 0 \\;\\forall\\text{ poles }p_i"
        },
        {
          heading: "2. Schematic & Mesh 1 KVL",
          body: "Look at the $s$-domain schematic for `Ex 16.13` with clockwise mesh currents $I_1$ and $I_2$. Going around Mesh 1, source rise $V_i$ equals the drop across the left resistor ($I_1 R$) plus the drop across the shared capacitor ($\\frac{1}{sC}(I_1 - I_2)$). Grouping $I_1$ and $I_2$ produces the first boxed equation.",
          math: "V_i = \\left(R + \\frac{1}{sC}\\right)I_1 - \\frac{1}{sC}I_2"
        },
        {
          heading: "3. Mesh 2 KVL (Watch the CCVS Sign!)",
          body: "Trace Mesh 2 clockwise starting at the capacitor: going down through the diamond CCVS $kI_1$ moves from **`-` to `+`**, which is a voltage **rise** of $+kI_1$ (equivalently a voltage **drop** of $-kI_1$). Writing sum of drops = 0 gives $0 = -kI_1 + \\frac{1}{sC}(I_2 - I_1) + I_2 R$. Collecting the $I_1$ terms produces $-\\left(k + \\frac{1}{sC}\\right)I_1$, giving the second boxed equation.",
          math: "0 = -\\left(k + \\frac{1}{sC}\\right)I_1 + \\left(R + \\frac{1}{sC}\\right)I_2"
        },
        {
          heading: "4. Pack into Matrix Form & Why Set Determinant $\\Delta = 0$",
          body: "As the Arabic line notes, we have two equations in two unknowns $I_1, I_2$. By Cramer's rule, every response ($I_1(s) = \\Delta_1/\\Delta$, $I_2(s) = \\Delta_2/\\Delta$) shares $\\Delta(s)$ in its denominator — so setting the system determinant $\\Delta(s) = 0$ directly finds the natural poles of the circuit without even having to compute $H(s)$!",
          math: "\\begin{bmatrix}V_i \\\\ 0\\end{bmatrix} = \\begin{bmatrix}R + \\frac{1}{sC} & -\\frac{1}{sC} \\\\ -\\left(k + \\frac{1}{sC}\\right) & R + \\frac{1}{sC}\\end{bmatrix}\\begin{bmatrix}I_1 \\\\ I_2\\end{bmatrix}"
        },
        {
          heading: "5. Expand $\\Delta(s)$ & Combine Over Common Denominator $sC$",
          body: "Multiply the main diagonal to get $\\left(R + \\frac{1}{sC}\\right)^2 = R^2 + \\frac{2R}{sC} + \\frac{1}{s^2C^2}$. Multiply the off-diagonal: $\\left(-\\frac{1}{sC}\\right)\\left(-\\left(k + \\frac{1}{sC}\\right)\\right) = +\\frac{k}{sC} + \\frac{1}{s^2C^2}$. Subtracting the off-diagonal cancels $\\frac{1}{s^2C^2}$ cleanly (shown slashed out on the photo), leaving $R^2 + \\frac{2R - k}{sC} = \\frac{sCR^2 + 2R - k}{sC} = 0$.",
          math: "\\Delta(s) = R^2 + \\frac{2R}{sC} + \\cancel{\\frac{1}{s^2C^2}} - \\frac{k}{sC} - \\cancel{\\frac{1}{s^2C^2}} = \\frac{sCR^2 + 2R - k}{sC} = 0"
        }
      ],
      arabicNotes: [
        { arabic: "الدائرة تكون stable لو كل الـ Poles بتاعت الـ T.F في الجزء اليسار من الـ s-plane", english: "The circuit is stable if all poles of the transfer function lie in the left half of the $s$-plane." },
        { arabic: "معانا معادلتين فيهم I₁ & I₂ مجهولين — المحدد = 0", english: "We have two equations with two unknowns $I_1, I_2$; set the determinant to zero." }
      ],
      watchOuts: [
        "Why can this RC circuit become **unstable**? Passive $R, L, C$ circuits alone always have LHP poles, but adding an **active dependent source** ($kI_1$) can inject energy and push a pole into the right half-plane (RHP) if $k$ is too large!"
      ],
      selfCheck: {
        question: "From Review 1 Slides 15–17, what is the difference between a cascading chain rule $H(s)=H_1(s)H_2(s)$ with buffering vs. loading?",
        answer: "When isolated (via an op-amp follower or $Z_{\\text{in2}} \\gg Z_{\\text{out1}}$), $H(s) = H_1(s)H_2(s)$ exactly; with loading, the stages interact and must be solved together."
      },
      pairedLecture: {
        unitId: "lec-review1",
        syncPages: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 30, 31, 32, 33, 34, 35, 36, 37],
        refOnly: false,
        slides: [
          { page: 15, label: "Rev1 p.15", title: "Cascade Connection & Chain Rule", image: "assets/pages/lec-review1/page-15.jpg" },
          { page: 18, label: "Rev1 p.18", title: "Divider H(s) & Driving-Point Z(s) Examples", image: "assets/pages/lec-review1/page-18.jpg" },
          { page: 23, label: "Rev1 p.23", title: "RLC Branch Network Functions I_R/V_1 & I_C/V_1", image: "assets/pages/lec-review1/page-23.jpg" },
          { page: 31, label: "Rev1 p.31", title: "Complete Summary of 2nd-Order RLC Filter Formulas", image: "assets/pages/lec-review1/page-31.jpg" },
          { page: 32, label: "Rev1 p.32", title: "Standard Normalized 2nd-Order Denominator forms", image: "assets/pages/lec-review1/page-32.jpg" }
        ],
        lectureExtras: [
          "**Review 1 Slides 10–25:** Cover 1st-order LPF/HPF review, chain-rule buffering (`R_1` high vs `Z_out` low), and RLC branch transfer examples.",
          "**Review 1 Slides 30–37:** Summarize all 2nd-order Series & Parallel RLC BPF/BSF formulas side-by-side (`BW = R/L = 1/(RC)`, $\\zeta = \\frac{1}{2Q}$)."
        ]
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/sec7/page-12.jpg",
      title: "Sheet 4 Ex 16.13 (Part 2/2) — Solving the Pole & Stability Condition $k < 2R$",
      tag: "Sheet 4 Ex 16.13",
      sheetRef: { unitId: "sheet4", page: 1, label: "Open Sheet 4 p.1 (Ex 16.13)" },
      summary:
        "Takes the characteristic numerator $sCR^2 + 2R - k = 0$ from Page 11, solves for the single natural pole $P = \\frac{k - 2R}{CR^2}$, and applies the LHP condition $P < 0$ to obtain $k < 2R$.",
      givens: "Numerator $sCR^2 + 2R - k = 0$ from Page 11, with physical passive components $R > 0$ and $C > 0$.",
      formulas: [
        { label: "Natural Pole", latex: "s = P = \\frac{k - 2R}{CR^2}" },
        { label: "Stability Range", latex: "P < 0 \\;\\Longrightarrow\\; \\frac{k - 2R}{CR^2} < 0 \\;\\Longrightarrow\\; k < 2R" }
      ],
      steps: [
        {
          heading: "1. Top Two Lines: Solve Numerator for the Pole $P$",
          body: "From Page 11's fraction $\\frac{sCR^2 + 2R - k}{sC} = 0$, a fraction equals zero only when its numerator equals zero (the $sC$ cancels with the $1/(sC)$ factors in $\\Delta_1, \\Delta_2$). Moving $2R - k$ to the right gives $sCR^2 = k - 2R$; dividing both sides by $CR^2$ isolates the single real pole $P = \\frac{k - 2R}{CR^2}$.",
          math: "sCR^2 = k - 2R \\;\\Longrightarrow\\; P = \\frac{k - 2R}{CR^2}"
        },
        {
          heading: "2. Middle Boxed Inequality: Enforce Left Half-Plane ($P < 0$)",
          body: "Because $P$ is purely real, putting it strictly in the left half of the $s$-plane means enforcing `شرط الاستقرار`: $P < 0$. Substitute the expression for $P$ into the inequality: $\\frac{k - 2R}{CR^2} < 0$.",
          math: "P < 0 \\;\\Longrightarrow\\; \\frac{k - 2R}{CR^2} < 0"
        },
        {
          heading: "3. Arabic Argument & Final Boxed Range $k < 2R$",
          body: "Read the Arabic explanation right below the fraction: since physical $R > 0$ (so $R^2 > 0$) and $C > 0$, the denominator $CR^2$ is guaranteed **strictly positive**. Therefore, for the fraction to be negative, the **numerator** must be negative: $k - 2R < 0$, which yields the boxed stability condition $k < 2R$.",
          math: "k - 2R < 0 \\;\\Longrightarrow\\; k < 2R"
        }
      ],
      arabicNotes: [
        { arabic: "شرط الاستقرار (P < 0  =>  k < 2R)", english: "Stability condition." },
        { arabic: "بما إن R موجبة و C موجبة إذاً لازم البسط هو اللي سالب", english: "Since $R$ and $C$ are positive, the numerator $(k - 2R)$ must be negative." }
      ],
      watchOuts: [
        "At the boundary $k = 2R$, the pole sits directly at $s = 0$ (marginally unstable — constant step output never decays). For $k > 2R$, the pole crosses into the RHP ($P > 0$) and the response explodes exponentially."
      ],
      selfCheck: {
        question: "If $R = 500\\,\\Omega$, what is the maximum positive transresistance gain $k$ for stability?",
        answer: "$k < 2(500) = 1000\\,\\Omega$ ($1\\text{ k}\\Omega$)."
      }
    },
    {
      pageNumber: 13,
      image: "assets/pages/sec7/page-13.jpg",
      title: "[3] Network Synthesis & Sheet 4 PP 16.15 ($G(s) = \\frac{4s}{s^2+4s+20}$)",
      tag: "Sheet 4 PP 16.15",
      sheetRef: { unitId: "sheet4", page: 1, label: "Open Sheet 4 p.1 (PP 16.15)" },
      summary:
        "Introduces Network Synthesis (finding $R, L, C$ values that produce a given transfer function) and solves Sheet 4 Practice Problem 16.15 by writing the series RLC voltage divider in monic form and matching coefficients with $R = 2\\,\\Omega$ to get $L = 0.5\\text{ H}$ and $C = 0.1\\text{ F}$.",
      givens: "Target $G(s) = \\frac{V_o(s)}{V_i(s)} = \\frac{4s}{s^2 + 4s + 20}$; series circuit $v_i$–$C$–$L$–$R$ with output $v_o$ across $R$; chosen resistor $R = 2\\,\\Omega$.",
      formulas: [
        { label: "Symbolic Voltage Divider (Monic Form)", latex: "G(s) = \\frac{R}{R + sL + \\frac{1}{sC}} = \\frac{\\frac{R}{L}s}{s^2 + \\frac{R}{L}s + \\frac{1}{LC}}" },
        { label: "Matched Elements ($R = 2\\,\\Omega$)", latex: "\\frac{R}{L} = 4 \\implies L = 0.5\\text{ H}, \\qquad \\frac{1}{LC} = 20 \\implies C = 0.1\\text{ F}" }
      ],
      steps: [
        {
          heading: "1. Top Header & Problem Statement: What Is Network Synthesis?",
          body: "Unlike analysis (given a circuit, find $H(s)$), `[3] Network Synthesis` works backwards: given a desired transfer function $G(s)$ and a topology, find the component values (`إيجاد عناصر الدائرة الكهربية التي تحقق الـ T.F المعطاة`). For `Prob. 16.15`, the target is $G(s) = \\frac{4s}{s^2 + 4s + 20}$ on a series $C$–$L$–$R$ loop with $v_o$ taken across $R$, fixing $R = 2\\,\\Omega$ to find $L$ and $C$.",
          math: "G(s) = \\frac{4s}{s^2 + 4s + 20}, \\qquad R = 2\\,\\Omega"
        },
        {
          heading: "2. Line 1 of `Sol.`: Write $s$-Domain Voltage Divider",
          body: "Since $C$, $L$, and $R$ are all in **series** with input $V_i(s)$ and the output $V_o(s)$ is measured across $R$, the voltage divider places $R$ on top and the total series impedance $R + sL + \\frac{1}{sC}$ on the bottom.",
          math: "V_o = V_i \\cdot \\frac{R}{R + sL + \\frac{1}{sC}}"
        },
        {
          heading: "3. Lines 2–3: Clear Fractions & Convert to Monic Form",
          body: "Why can't we match coefficients directly yet? Because the given $G(s)$ has leading coefficient **`1`** in front of $s^2$. Multiply top and bottom by $sC$ to clear $\\frac{1}{sC}$, then divide top and bottom by $CL$ (shown as `/CL` on the photo) so the $s^2$ coefficient becomes $1$. That gives the clean monic form $\\frac{(R/L)s}{s^2 + (R/L)s + 1/(LC)}$.",
          math: "G(s) = \\frac{sCR/(CL)}{(RsC + s^2CL + 1)/(CL)} = \\frac{\\frac{R}{L}s}{s^2 + \\frac{R}{L}s + \\frac{1}{LC}}"
        },
        {
          heading: "4. Bottom Line (`بالمقارنة بالمعطاة`): Match Coefficients & Solve",
          body: "Compare term-by-term with $\\frac{4s}{s^2 + 4s + 20}$: both the numerator $s$-term and the denominator $s$-term equal $\\frac{R}{L} = 4$ (an automatic consistency check!). Substituting $R = 2\\,\\Omega$ gives $\\frac{2}{L} = 4 \\implies L = 0.5\\text{ H}$ ($500\\text{ mH}$). Then matching the constant term gives $\\frac{1}{LC} = 20 \\implies \\frac{1}{0.5\\,C} = 20 \\implies C = 0.1\\text{ F}$ ($100\\text{ mF}$).",
          math: "\\frac{2}{L} = 4 \\Rightarrow L = 0.5\\text{ H}, \\qquad \\frac{1}{0.5\\,C} = 20 \\Rightarrow C = 0.1\\text{ F}"
        }
      ],
      arabicNotes: [
        { arabic: "الغرض إيجاد عناصر الدائرة الكهربية التي تحقق الـ T.F المعطاة", english: "The objective is to find the electric circuit element values that realize the given transfer function." },
        { arabic: "بالمقارنة بالمعطاة", english: "By matching coefficients with the given $G(s)$." }
      ],
      watchOuts: [
        "Always check **all three** coefficients (numerator included!): here $\\frac{R}{L} = 4$ matches both the numerator $4s$ and the denominator middle term $4s$, confirming a bandpass circuit with unity center-frequency gain."
      ],
      selfCheck: {
        question: "From Review 1 Slide 48, if a synthesized RLC bandpass circuit exhibits unwanted ringing, how do you remove ringing without shifting $\\omega_0$?",
        answer: "Increase damping ratio to critical damping ($\\zeta = 1$) by adjusting $R$ — changing $R$ eliminates ringing while leaving $\\omega_0 = 1/\\sqrt{LC}$ completely unchanged!"
      },
      pairedLecture: {
        unitId: "lec-review1",
        syncPages: [38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
        refOnly: false,
        slides: [
          { page: 38, label: "Rev1 p.38", title: "Show Poles of Z(s) Equal Poles of H_Z(s)", image: "assets/pages/lec-review1/page-38.jpg" },
          { page: 40, label: "Rev1 p.40", title: "Series-Parallel Z_in(s) & Pole/Zero Design", image: "assets/pages/lec-review1/page-40.jpg" },
          { page: 44, label: "Rev1 p.44", title: "Design Circuit for H(s) with R ≥ 1 kΩ", image: "assets/pages/lec-review1/page-44.jpg" },
          { page: 47, label: "Rev1 p.47", title: "Removing Ringing Without Shifting ω_0", image: "assets/pages/lec-review1/page-47.jpg" },
          { page: 48, label: "Rev1 p.48", title: "Set ζ = 1 (Critically Damped) via R", image: "assets/pages/lec-review1/page-48.jpg" }
        ],
        lectureExtras: [
          "**Review 1 Slides 38–48:** Cover driving-point vs. transfer poles, synthesizing $H(s) = \\frac{200s}{s+10000} + \\frac{20000}{s+100}$ with practical resistors ($R \\ge 1\\text{ k}\\Omega$), and tuning $\\zeta \\to 1$ to eliminate step ringing without moving $\\omega_0$."
        ]
      }
    },
    {
      pageNumber: 14,
      image: "assets/pages/sec7/page-14.jpg",
      title: "Sheet 4 p.2 ZSR/ZIR Problem (Part 1/3) — $s$-Domain Norton Model & Nodal KCL",
      tag: "Sheet 4 p.2 (ZSR/ZIR)",
      sheetRef: { unitId: "sheet4", page: 2, label: "Open Sheet 4 p.2 (ZSR/ZIR)" },
      summary:
        "Redraws the Sheet 4 p.2 RLC circuit in the $s$-domain using **parallel Norton** initial-condition sources for $L$ and $C$, then writes KCL at Node $A$ and Node $B$ to set up a compact $2\\times 2$ system for Cramer's Rule.",
      givens: "Time-domain top-right sketch: upward source $i_s(t) \\parallel R$ at Node $A$; series $L$ from Node $A$ to Node $B$; shunt $C$ from Node $B$ to ground.",
      formulas: [
        { label: "Node A KCL", latex: "\\left(\\frac{1}{R} + \\frac{1}{Ls}\\right)V_A(s) - \\frac{1}{Ls}V_B(s) = I_s(s) - \\frac{i_L(0)}{s}" },
        { label: "Node B KCL", latex: "-\\frac{1}{Ls}V_A(s) + \\left(\\frac{1}{Ls} + Cs\\right)V_B(s) = \\frac{i_L(0)}{s} + C v_c(0)" }
      ],
      steps: [
        {
          heading: "1. Top-Right Circuit vs. $s$-Domain Equivalent",
          body: "Follow the curved arrow from the time-domain circuit down to the `s-Domain` drawing. Why did we use **parallel current sources** (Norton form) instead of series voltage sources (Thevenin form)? Because we want to run **nodal analysis** (only 2 unknown node voltages $V_A, V_B$!), and parallel current sources add directly into KCL without creating extra nodes or supernodes.",
          math: "i_s(t) \\to I_s(s), \\qquad L \\to sL \\parallel \\frac{i_L(0)}{s}, \\qquad C \\to \\frac{1}{sC} \\parallel Cv_c(0)"
        },
        {
          heading: "2. Why the Two Initial-Condition Arrows Point Right and Up",
          body: "Check the exact arrow directions drawn on the $s$-domain sketch: for the inductor, $I_L(s) = \\frac{V_A - V_B}{sL} + \\frac{i_L(0)}{s}$, so the parallel source $\\frac{i_L(0)}{s}$ points **right** (leaving Node $A$, entering Node $B$, matching the assumed initial current direction). For the capacitor, going downward gives $I_C(s) = sCV_B - Cv_c(0)$, which equals a downward impedance $\\frac{1}{sC}$ in parallel with an **upward** current source $Cv_c(0)$ entering Node $B$.",
          math: "I_L(s) = \\frac{V_A - V_B}{sL} + \\frac{i_L(0)}{s}, \\qquad I_C(s) = sCV_B - Cv_c(0)"
        },
        {
          heading: "3. KCL @ Node (A)",
          body: "Set sum of currents entering Node $A$ equal to sum leaving: $I_s(s) = \\frac{V_A(s)}{R} + \\frac{V_A(s) - V_B(s)}{sL} + \\frac{i_L(0)}{s}$. Move the known initial-condition source $\\frac{i_L(0)}{s}$ to the side of $I_s(s)$ and factor $V_A(s)$ and $V_B(s)$ to get the first boxed equation.",
          math: "\\left(\\frac{1}{R} + \\frac{1}{Ls}\\right)V_A(s) - \\frac{1}{Ls}V_B(s) = I_s(s) - \\frac{i_L(0)}{s}"
        },
        {
          heading: "4. KCL @ Node (B) & Plan (`هنحل بـ Cramer's Rule`)",
          body: "At Node $B$, both initial-condition sources enter ($\\frac{i_L(0)}{s} + Cv_c(0)$), while the two passive branches leave ($\\frac{V_B(s)}{1/(sC)} + \\frac{V_B(s) - V_A(s)}{sL}$). Remember that dividing by $\\frac{1}{sC}$ equals multiplying by $Cs$, so collecting $V_A(s)$ and $V_B(s)$ produces the second boxed equation. At the bottom, the TA notes we will solve this $2\\times 2$ system using Cramer's Rule on Page 15.",
          math: "\\frac{i_L(0)}{s} + Cv_c(0) = -\\frac{1}{Ls}V_A(s) + \\left(\\frac{1}{Ls} + Cs\\right)V_B(s)"
        }
      ],
      arabicNotes: [
        { arabic: "هنحل بـ Cramer's Rule", english: "We will solve the 2-node system using Cramer's Rule." }
      ],
      watchOuts: [
        "Always check the sign of initial-condition sources twice! Notice $\\frac{i_L(0)}{s}$ appears with a **minus** sign on the right-hand side of Node $A$'s equation (leaving $A$) and a **plus** sign on Node $B$'s equation (entering $B$)."
      ],
      selfCheck: {
        question: "From Review 1 Slides 26–29, when an input $v_1(t) = 10(1 - e^{-5000t})u(t)$ drives an RC circuit, which poles are forced vs. natural?",
        answer: "$s=0$ and $s=-5000$ in $V_1(s)$ are **forced poles** (from the source), while $s = -1/(RC)$ is the **natural pole** of the circuit!"
      },
      pairedLecture: {
        unitId: "lec-review1",
        syncPages: [26, 27, 28, 29],
        refOnly: false,
        slides: [
          { page: 26, label: "Rev1 p.26", title: "Series RC Driven by Charging Exponential", image: "assets/pages/lec-review1/page-26.jpg" },
          { page: 27, label: "Rev1 p.27", title: "Zero-State Output Transform V_2(s) = H(s)V_1(s)", image: "assets/pages/lec-review1/page-27.jpg" },
          { page: 28, label: "Rev1 p.28", title: "Forced Poles vs. Natural Pole in PFE", image: "assets/pages/lec-review1/page-28.jpg" },
          { page: 29, label: "Rev1 p.29", title: "Complete ZSR Solution v_2(t)", image: "assets/pages/lec-review1/page-29.jpg" }
        ],
        lectureExtras: [
          "**Review 1 Slides 26–29:** Worked Zero-State Response (ZSR) example separating forced input poles ($0, -5000$) from the circuit's natural pole ($-10000$)."
        ]
      }
    },
    {
      pageNumber: 15,
      image: "assets/pages/sec7/page-15.jpg",
      title: "Sheet 4 p.2 ZSR/ZIR Problem (Part 2/3) — Cramer's Rule & ZSR/ZIR Split",
      tag: "Sheet 4 p.2 (ZSR/ZIR)",
      sheetRef: { unitId: "sheet4", page: 2, label: "Open Sheet 4 p.2 (ZSR/ZIR)" },
      summary:
        "Packs Page 14's KCL equations into a $2\\times 2$ admittance matrix, computes the system determinant $\\Delta(s) = \\frac{LCs^2 + RCs + 1}{RLs}$, and uses Cramer's Rule to split both $V_A(s)$ and $V_B(s)$ into **ZSR** (input $I_s(s)$) and **ZIR** (initial conditions $i_L(0), v_c(0)$).",
      givens: "Boxed Node A and Node B KCL equations from Page 14.",
      formulas: [
        { label: "Nodal Determinant", latex: "\\Delta(s) = \\frac{LCs^2 + RCs + 1}{RLs}" },
        { label: "$V_A(s) = V_{A,\\text{ZSR}} + V_{A,\\text{ZIR}}$", latex: "V_A(s) = \\underbrace{\\frac{(LCs^2 + 1)R\\,I_s(s)}{LCs^2 + RCs + 1}}_{\\text{ZSR}} + \\underbrace{\\frac{-RLCs\\,i_L(0) + RC\\,v_c(0)}{LCs^2 + RCs + 1}}_{\\text{ZIR}}" },
        { label: "$V_B(s) = V_{B,\\text{ZSR}} + V_{B,\\text{ZIR}}$", latex: "V_B(s) = \\underbrace{\\frac{R\\,I_s(s)}{LCs^2 + RCs + 1}}_{\\text{ZSR}} + \\underbrace{\\frac{(Ls + R)C\\,v_c(0) + L\\,i_L(0)}{LCs^2 + RCs + 1}}_{\\text{ZIR}}" }
      ],
      steps: [
        {
          heading: "1. Top Matrix: Assemble the $2\\times 2$ Nodal System",
          body: "Copy the two boxed equations from Page 14 directly into matrix form $YV = I$. Notice the admittance matrix is **symmetric** (off-diagonals both equal $-\\frac{1}{Ls}$), a great sign-check whenever there are no dependent sources!",
          math: "\\begin{bmatrix}\\frac{1}{R} + \\frac{1}{Ls} & -\\frac{1}{Ls} \\\\ -\\frac{1}{Ls} & Cs + \\frac{1}{Ls}\\end{bmatrix}\\begin{bmatrix}V_A(s) \\\\ V_B(s)\\end{bmatrix} = \\begin{bmatrix}I_s(s) - \\frac{i_L(0)}{s} \\\\ Cv_c(0) + \\frac{i_L(0)}{s}\\end{bmatrix}"
        },
        {
          heading: "2. System Determinant $\\Delta(s)$ (Flagging One Tiny Typo!)",
          body: "Expand the determinant as main diagonal minus off-diagonal: $\\left(\\frac{1}{R} + \\frac{1}{Ls}\\right)\\left(sC + \\frac{1}{Ls}\\right) - \\left(-\\frac{1}{Ls}\\right)^2$. (On the expanded line, the photo accidentally writes `1/LC` instead of `1/Ls`, though the curved arrow correctly reports the simplified result!) The $+\\frac{1}{L^2s^2}$ and $-\\frac{1}{L^2s^2}$ cancel out, leaving $\\frac{sC}{R} + \\frac{C}{L} + \\frac{1}{RLs} = \\frac{LCs^2 + RCs + 1}{RLs}$.",
          math: "\\Delta(s) = \\frac{sC}{R} + \\frac{C}{L} + \\frac{1}{RLs} + \\cancel{\\frac{1}{L^2s^2}} - \\cancel{\\frac{1}{L^2s^2}} = \\frac{LCs^2 + RCs + 1}{RLs}"
        },
        {
          heading: "3. Cramer's Rule for $V_A(s) = \\Delta_A(s) / \\Delta(s)$",
          body: "Replace Column 1 of $Y$ with the right-hand-side vector to form $\\Delta_A(s)$. Expanding the $2\\times 2$ determinant and grouping by source vs. initial conditions: (a) the $I_s(s)$ term is $\\left(Cs + \\frac{1}{Ls}\\right)I_s(s) = \\frac{LCs^2 + 1}{Ls}I_s(s)$; (b) the $i_L(0)$ term is $-\\frac{i_L(0)}{s}\\left(Cs + \\frac{1}{Ls}\\right) + \\frac{i_L(0)}{Ls^2} = -Ci_L(0)$ (the $1/(Ls^2)$ cancels!); (c) the $v_c(0)$ term is $+\\frac{C}{Ls}v_c(0)$. Multiplying numerator and denominator by $RLs$ clears every fraction!",
          math: "V_A(s) = \\underbrace{\\frac{(LCs^2 + 1)R\\,I_s(s)}{LCs^2 + RCs + 1}}_{\\text{ZSR}} + \\underbrace{\\frac{-RLCs\\,i_L(0) + RC\\,v_c(0)}{LCs^2 + RCs + 1}}_{\\text{ZIR}}"
        },
        {
          heading: "4. Cramer's Rule for $V_B(s) = \\Delta_B(s) / \\Delta(s)$",
          body: "Now replace Column 2 of $Y$ with the RHS vector to form $\\Delta_B(s)$. Expanding and grouping: (a) the $I_s(s)$ term is $+\\frac{1}{Ls}I_s(s)$; (b) the $v_c(0)$ term is $\\left(\\frac{1}{R} + \\frac{1}{Ls}\\right)Cv_c(0) = \\frac{Ls + R}{RLs}Cv_c(0)$; (c) the $i_L(0)$ term is $\\left(\\frac{1}{R} + \\frac{1}{Ls}\\right)\\frac{i_L(0)}{s} - \\frac{i_L(0)}{Ls^2} = \\frac{i_L(0)}{Rs}$ (again $1/(Ls^2)$ cancels!). Multiplying top and bottom by $RLs$ clears every fraction cleanly.",
          math: "V_B(s) = \\underbrace{\\frac{R\\,I_s(s)}{LCs^2 + RCs + 1}}_{\\text{ZSR}} + \\underbrace{\\frac{(Ls + R)C\\,v_c(0) + L\\,i_L(0)}{LCs^2 + RCs + 1}}_{\\text{ZIR}}"
        },
        {
          heading: "5. Why Split Into ZSR & ZIR? (Setting Up Page 16)",
          body: "Under each answer, the photo labels the first fraction **ZSR** (Zero-State Response — depends only on input $I_s(s)$ when $i_L(0)=v_c(0)=0$) and the second fraction **ZIR** (Zero-Input Response — depends only on initial conditions when $I_s(s)=0$). Notice both parts share the exact same characteristic denominator $LCs^2 + RCs + 1$, meaning they share the same natural poles!",
          math: "V(s) = V_{\\text{ZSR}}(s) + V_{\\text{ZIR}}(s)"
        }
      ],
      arabicNotes: [
        { arabic: "المحدد (Δ(s))", english: "The system determinant $\\Delta(s)$." }
      ],
      watchOuts: [
        "**Handwriting Slip on p.15:** In the expanded $\\Delta(s)$ line, the TA accidentally wrote `(sC + 1/LC)` instead of `(sC + 1/Ls)`. The very next simplified result $\\Delta(s) = \\frac{LCs^2 + RCs + 1}{RLs}$ and ALL four ZSR/ZIR fractions below are **100% exact**!"
      ],
      selfCheck: {
        question: "Check $V_{B,\\text{ZSR}}(s)$ physically at DC ($s=0$): what should $V_{B,\\text{ZSR}}(s)/I_s(s)$ equal as $s\\to 0$?",
        answer: "At $s=0$, $L\\to\\text{short circuit}$ and $C\\to\\text{open circuit}$, so all current $I_s$ flows through $R$, making $V_B = V_A = R I_s \\implies \\frac{R}{0 + 0 + 1} = R$!"
      }
    },
    {
      pageNumber: 16,
      image: "assets/pages/sec7/page-16.jpg",
      title: "Sheet 4 p.2 ZSR/ZIR Problem (Part 3/3) — Numeric ZSR & Inverse Laplace",
      tag: "Sheet 4 p.2 (ZSR/ZIR)",
      sheetRef: { unitId: "sheet4", page: 2, label: "Open Sheet 4 p.2 (ZSR/ZIR)" },
      summary:
        "Evaluates the Zero-State Responses $v_{AZS}(t)$ and $v_{BZS}(t)$ by plugging the true metric-prefixed values ($R = 1\\text{ k}\\Omega, C = 0.2\\,\\mu\\text{F}, L = 500\\text{ mH}, i_s = 10u(t)\\text{ mA}$) into Page 15's ZSR formulas, completing the square, and inverting via partial fractions.",
      givens: "Part (b) ZSR only ($i_L(0) = 0, v_c(0) = 0$). True values used in the math: $R = 1\\text{ k}\\Omega = 10^3\\,\\Omega$, $C = 0.2\\,\\mu\\text{F} = 0.2\\times 10^{-6}\\text{ F}$, $L = 500\\text{ mH} = 0.5\\text{ H}$, $i_s(t) = 10u(t)\\text{ mA} \\Rightarrow I_s(s) = \\frac{10^{-2}}{s}$.",
      formulas: [
        { label: "Node A Zero-State Voltage", latex: "V_{AZS}(s) = \\frac{10(s^2 + 10^7)}{s\\big[(s+1000)^2 + 3000^2\\big]} \\;\\Longrightarrow\\; v_{AZS}(t) = \\left(10 - \\frac{20}{3}e^{-1000t}\\sin(3000t)\\right)u(t)\\text{ V}" },
        { label: "Node B Zero-State Voltage", latex: "V_{BZS}(s) = \\frac{10^8}{s\\big[(s+1000)^2 + 3000^2\\big]} \\;\\Longrightarrow\\; v_{BZS}(t) = \\left[10 - 10e^{-1000t}\\left(\\frac{1}{3}\\sin(3000t) + \\cos(3000t)\\right)\\right]u(t)\\text{ V}" }
      ],
      steps: [
        {
          heading: "1. Top Header & ZSR Condition",
          body: "Part `(b)` sets `ZSR only ⇒ i_L(0) = 0, v_c(0) = 0`, which deletes both ZIR fractions from Page 15. Notice that although the header omits the metric prefixes on `R, L, i_s`, the TA's substitutions immediately below use the true textbook values: $R = 1\\text{ k}\\Omega$, $C = 0.2\\,\\mu\\text{F}$, $L = 500\\text{ mH}$, and $i_s(t) = 10\\text{ mA}\\,u(t) \\Rightarrow I_s(s) = \\frac{10^{-2}}{s}$.",
          math: "LC = 0.5 \\times 0.2\\times 10^{-6} = 10^{-7}, \\quad \\frac{LC}{R} = 10^{-10}, \\quad \\frac{1}{R} = 10^{-3}"
        },
        {
          heading: "2. Plug Numbers into $V_{A,\\text{ZSR}}(s)$ (Divide Top & Bottom by $R$ First!)",
          body: "Divide numerator and denominator of Page 15's $V_{A,\\text{ZSR}}$ by $R$ so it becomes $\\frac{(LCs^2 + 1)I_s(s)}{(LC/R)s^2 + Cs + 1/R}$ — that matches the exact fraction written on the photo! Multiply top and bottom by $10^{10}$ (i.e., divide by $10^{-10}$) to make $s^2$'s coefficient equal $1$: numerator becomes $10^8(10^{-7}s^2 + 1) = 10(s^2 + 10^7)$, and denominator becomes $s(s^2 + 2000s + 10^7)$.",
          math: "V_{AZS}(s) = \\frac{(10^{-7}s^2 + 1)(10^{-2}/s)}{10^{-10}s^2 + 0.2\\times 10^{-6}s + 10^{-3}} = \\frac{10(s^2 + 10^7)}{s(s^2 + 2000s + 10^7)}"
        },
        {
          heading: "3. Complete the Square & Plug Numbers into $V_{B,\\text{ZSR}}(s)$",
          body: "Because the discriminant $2000^2 - 4(10^7) < 0$, the quadratic has complex conjugate poles (underdamped!). Complete the square: $s^2 + 2000s + 10^7 = (s^2 + 2000s + 10^6) + 9\\times 10^6 = (s + 1000)^2 + 3000^2$ (so $\\alpha = 1000$, $\\omega_d = 3000$). For $V_{B,\\text{ZSR}}$, dividing Page 15's formula by $R$ gives numerator $10^{-2}/s$, which after multiplying top & bottom by $10^{10}$ yields $10^8$.",
          math: "V_{BZS}(s) = \\frac{10^{-2}/s}{10^{-10}s^2 + 0.2\\times 10^{-6}s + 10^{-3}} = \\frac{10^8}{s\\big[(s+1000)^2 + 3000^2\\big]}"
        },
        {
          heading: "4. Partial Fractions for $V_{AZS}(s)$ (Showing the Skipped Algebra!)",
          body: "The photo jumps directly to the PFE result — here is why those exact numbers appear! Write $\\frac{10(s^2 + 10^7)}{s(s^2 + 2000s + 10^7)} = \\frac{A}{s} + \\frac{Bs + C}{s^2 + 2000s + 10^7}$. Cover-up at $s = 0$ gives $A = \\frac{10(10^7)}{10^7} = 10$. Cross-multiplying gives $10s^2 + 10^8 = (10+B)s^2 + (20000+C)s + 10^8$, so $B = 0$ (no cosine term!) and $C = -20000 = -\\frac{20}{3}(3000)$ to match the standard $\\sin(3000t)$ template $\\frac{\\omega_d}{(s+\\alpha)^2 + \\omega_d^2}$.",
          math: "V_{AZS}(s) = \\frac{10}{s} - \\frac{20}{3}\\frac{3000}{(s+1000)^2 + 3000^2}"
        },
        {
          heading: "5. Inverse Laplace for $v_{AZS}(t)$ & Partial Fractions for $V_{BZS}(s)$",
          body: "Inverting $V_{AZS}(s)$ immediately yields $v_{AZS}(t) = \\left(10 - \\frac{20}{3}e^{-1000t}\\sin(3000t)\\right)u(t)$ V. For $V_{BZS}(s)$, write $\\frac{10^8}{s(s^2 + 2000s + 10^7)} = \\frac{A}{s} + \\frac{Bs + C}{s^2 + 2000s + 10^7}$. Cover-up at $s = 0$ gives $A = \\frac{10^8}{10^7} = 10$. Matching $s^2$ and $s$ gives $B = -10$ and $C = -20000$. Split $-10s - 20000$ around $(s + 1000)$: $-10(s + 1000) - 10000 = -10(s + 1000) - \\frac{10}{3}(3000)$ so it cleanly matches the damped $\\cos$ and $\\sin$ templates!",
          math: "V_{BZS}(s) = \\frac{10}{s} - \\frac{10}{3}\\frac{3000}{(s+1000)^2 + 3000^2} - \\frac{10(s+1000)}{(s+1000)^2 + 3000^2}"
        },
        {
          heading: "6. Bottom Line: Final $v_{BZS}(t)$ & Physical Sanity Check at $t = 0^+, \\infty$",
          body: "Inverting each term and factoring out $-10e^{-1000t}$ yields $v_{BZS}(t) = \\left[10 - 10e^{-1000t}\\left(\\frac{1}{3}\\sin(3000t) + \\cos(3000t)\\right)\\right]u(t)$ V. Quick physical check: at $t = 0^+$, the uncharged inductor blocks current ($i_L(0^+)=0$), forcing all $10\\text{ mA}$ through $1\\text{ k}\\Omega \\Rightarrow v_{AZS}(0^+) = 10\\text{ V}$, while the uncharged capacitor holds $v_{BZS}(0^+) = 10 - 10(1) = 0\\text{ V}$. As $t \\to \\infty$, $L$ shorts and $C$ opens, so both settle at $10\\text{ V}$!",
          math: "v_{BZS}(t) = \\left(10 - 10e^{-1000t}\\left(\\frac{1}{3}\\sin(3000t) + \\cos(3000t)\\right)\\right)u(t)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "**CRITICAL SHEET 4 UNIT ERRATUM:** Sheet 4 p.2 misprints `R = 1 Ω, C = 0.2 μ, L = 500, i_S(t) = 10 u(t)` (missing `kΩ`, `F`, `mH`, `mA` and node labels $v_A, v_B$). Although the top line of this photo omits prefixes too, the TA's actual numbers ($LC = 10^{-7}$, $1/R = 10^{-3}$, $I_s = 10^{-2}/s$) use the true textbook values **$R = 1\\text{ k}\\Omega$, $C = 0.2\\,\\mu\\text{F}$, $L = 500\\text{ mH}$, $i_s(t) = 10\\text{ mA}\\,u(t)$** — so every final waveform on this page is 100% exact!"
      ],
      selfCheck: {
        question: "Why does $v_{AZS}(0^+) = 10\\text{ V}$ even though $v_{BZS}(0^+) = 0\\text{ V}$?",
        answer: "At $t = 0^+$, the uncharged inductor acts as an open circuit ($i_L(0^+)=0$), forcing the entire $10\\text{ mA}$ step current through $R = 1\\text{ k}\\Omega \\implies 10\\text{ V}$ immediately at Node $A$, while $C$ holds Node $B$ at $0\\text{ V}$."
      }
    }
  ]
};
