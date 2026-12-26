window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["lec-ch5-p2"] = {
  id: "lec-ch5-p2",
  title: "Chapter 5 (Part II) — Two-Port Conversions, Gains & Interconnections",
  totalPages: 30,
  imagePrefix: "assets/pages/lec-ch5-p2/",
  questionIndex: [
    { label: "Parameter Review (z, y, h, g, ABCD, t)", pages: [3, 4, 5, 6, 7, 8], sheetRef: "Ch 5 Part II Slides 3–8" },
    { label: "Parameter Conversions & Conversion Table", pages: [9, 10, 11, 12, 13], sheetRef: "Ch 5 Part II Slides 9–13" },
    { label: "Voltage & Current Gains (H_V, H_I)", pages: [14, 15, 16], sheetRef: "Ch 5 Part II Slides 14–16" },
    { label: "Two-Port Interconnections (Series, Parallel, Cascade, Series-Parallel)", pages: [17, 18, 19, 20, 21, 22, 23], sheetRef: "Ch 5 Part II Slides 17–23" },
    { label: "Applications & LC Ladder / T / Pi Building Blocks", pages: [24, 25, 26, 27, 28, 29], sheetRef: "Ch 5 Part II Slides 24–29" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/lec-ch5-p2/page-01.jpg",
      title: "Title Slide — Electric Circuits (2) EE 241",
      tag: "Theory",
      summary: "Cover slide for Mansoura University, Faculty of Engineering, Electrical Engineering Department — Course EE 241 Electric Circuits (2), taught by Assoc. Prof. Amir Abdelmenaem (2026–2027).",
      givens: "Course: Electric Circuits (2), Code: EE 241, Academic Year: 2026–2027.",
      formulas: [],
      steps: [
        {
          heading: "What This Lecture Covers",
          body: "Part II of Chapter 5 builds on the six two-port parameter sets ($z, y, h, g, ABCD, t$) to cover inter-parameter conversions, open-circuit voltage gain and short-circuit current gain, two-port interconnections, and LC ladder / T / $\\Pi$ building blocks.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Make sure you are comfortable with the standard inward current convention ($I_1$ entering port 1, $I_2$ entering port 2) before diving into conversions and interconnections."
      ],
      selfCheck: {
        question: "Which four major topics make up Chapter 5 (Part II)?",
        answer: "Two-port parameter conversions, voltage and current gains ($H_V, H_I$), two-port interconnections (series, parallel, cascade, series-parallel, parallel-series), and applications to LC ladder / T / $\\Pi$ networks."
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/lec-ch5-p2/page-02.jpg",
      title: "Chapter 5 — Two-Port Networks",
      tag: "Theory",
      summary: "Introduces the standard two-port network block diagram with Port 1 variables $(V_1, I_1)$ and Port 2 variables $(V_2, I_2)$.",
      givens: "Port 1 voltage $V_1$ (+ top, − bottom) and current $I_1$ entering top terminal; Port 2 voltage $V_2$ (+ top, − bottom) and current $I_2$ entering top terminal.",
      formulas: [
        { label: "Standard Port Sign Convention", latex: "I_1 \\text{ enters Port 1 (+)}, \\quad I_2 \\text{ enters Port 2 (+)}" }
      ],
      steps: [
        {
          heading: "Sign Convention Check",
          body: "Every parameter matrix ($[z], [y], [h], [g], [T], [t]$) in this course assumes both $I_1$ and $I_2$ flow INTO the network at the positive terminal of their respective ports.",
          math: ""
        },
        {
          heading: "Why Transmission Parameters Use $-I_2$",
          body: "When we later define $ABCD$ parameters for cascading, the current leaving Port 2 ($-I_2$) becomes the current entering the next stage.",
          math: "I_{1b} = -I_{2a}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "If an external load draws current OUT of Port 2, that load current equals $-I_2$, not $+I_2$."
      ],
      selfCheck: {
        question: "In the standard two-port convention, which direction does $I_2$ point?",
        answer: "Into the network at the positive (+) terminal of Port 2."
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/lec-ch5-p2/page-03.jpg",
      title: "Review: Impedance ($z$) Parameters",
      tag: "Theory",
      summary: "Reviews the impedance ($z$) parameter equations expressing terminal voltages $(V_1, V_2)$ as linear functions of terminal currents $(I_1, I_2)$.",
      givens: "Linear two-port network with no independent internal sources; dependent variables: $V_1, V_2$; independent variables: $I_1, I_2$.",
      formulas: [
        { label: "z-Parameter Equations", latex: "V_1 = z_{11}I_1 + z_{12}I_2, \\quad V_2 = z_{21}I_1 + z_{22}I_2" },
        { label: "Matrix Form", latex: "\\begin{bmatrix} V_1 \\\\ V_2 \\end{bmatrix} = \\begin{bmatrix} z_{11} & z_{12} \\\\ z_{21} & z_{22} \\end{bmatrix} \\begin{bmatrix} I_1 \\\\ I_2 \\end{bmatrix} = [z] \\begin{bmatrix} I_1 \\\\ I_2 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Open-Circuit Meaning",
          body: "Each $z$-parameter is obtained by open-circuiting the opposite port ($I_1 = 0$ or $I_2 = 0$), so they are also called open-circuit impedance parameters.",
          math: "z_{11} = \\left.\\frac{V_1}{I_1}\\right|_{I_2=0}, \\quad z_{12} = \\left.\\frac{V_1}{I_2}\\right|_{I_1=0}, \\quad z_{21} = \\left.\\frac{V_2}{I_1}\\right|_{I_2=0}, \\quad z_{22} = \\left.\\frac{V_2}{I_2}\\right|_{I_1=0}"
        },
        {
          heading: "Units & Best Use",
          body: "All four $z$-parameters have units of ohms ($\\Omega$). They are the natural choice for analyzing series-series interconnections.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note the slide text says 'helping to understand how input voltages affect output currents' — strictly speaking, $z$-parameters express port voltages in terms of port currents (i.e., how currents produce voltages)."
      ],
      selfCheck: {
        question: "What units do all four $z$-parameters have, and which port condition defines them?",
        answer: "Ohms ($\\Omega$), defined under open-circuit conditions ($I_1 = 0$ or $I_2 = 0$)."
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/lec-ch5-p2/page-04.jpg",
      title: "Review: Admittance ($y$) Parameters",
      tag: "Theory",
      summary: "Reviews the admittance ($y$) parameter equations expressing terminal currents $(I_1, I_2)$ in terms of terminal voltages $(V_1, V_2)$.",
      givens: "Dependent variables: $I_1, I_2$; independent variables: $V_1, V_2$.",
      formulas: [
        { label: "y-Parameter Equations", latex: "I_1 = y_{11}V_1 + y_{12}V_2, \\quad I_2 = y_{21}V_1 + y_{22}V_2" },
        { label: "Matrix Form", latex: "\\begin{bmatrix} I_1 \\\\ I_2 \\end{bmatrix} = \\begin{bmatrix} y_{11} & y_{12} \\\\ y_{21} & y_{22} \\end{bmatrix} \\begin{bmatrix} V_1 \\\\ V_2 \\end{bmatrix} = [y] \\begin{bmatrix} V_1 \\\\ V_2 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Short-Circuit Meaning",
          body: "Setting $V_2 = 0$ or $V_1 = 0$ (short-circuiting one port) isolates each admittance parameter.",
          math: "y_{11} = \\left.\\frac{I_1}{V_1}\\right|_{V_2=0}, \\quad y_{12} = \\left.\\frac{I_1}{V_2}\\right|_{V_1=0}, \\quad y_{21} = \\left.\\frac{I_2}{V_1}\\right|_{V_2=0}, \\quad y_{22} = \\left.\\frac{I_2}{V_2}\\right|_{V_1=0}"
        },
        {
          heading: "Units & Best Use",
          body: "All four $y$-parameters have units of siemens (S). They are ideal for nodal analysis and parallel-parallel interconnections.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Off-diagonal terms $y_{12}$ and $y_{21}$ are typically negative for passive resistive networks, whereas $y_{11}$ and $y_{22}$ are positive."
      ],
      selfCheck: {
        question: "Why are $y$-parameters called short-circuit admittance parameters?",
        answer: "Because each parameter is measured or calculated with one of the ports short-circuited ($V_1 = 0$ or $V_2 = 0$)."
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/lec-ch5-p2/page-05.jpg",
      title: "Review: Hybrid ($h$) Parameters",
      tag: "Theory",
      summary: "Reviews the hybrid ($h$) parameters where $V_1$ and $I_2$ are the dependent variables expressed in terms of $I_1$ and $V_2$.",
      givens: "Dependent variables: $V_1, I_2$; independent variables: $I_1, V_2$.",
      formulas: [
        { label: "h-Parameter Equations", latex: "V_1 = h_{11}I_1 + h_{12}V_2, \\quad I_2 = h_{21}I_1 + h_{22}V_2" },
        { label: "Matrix Form", latex: "\\begin{bmatrix} V_1 \\\\ I_2 \\end{bmatrix} = \\begin{bmatrix} h_{11} & h_{12} \\\\ h_{21} & h_{22} \\end{bmatrix} \\begin{bmatrix} I_1 \\\\ V_2 \\end{bmatrix} = [h] \\begin{bmatrix} I_1 \\\\ V_2 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Why Hybrid Parameters Are Needed",
          body: "Certain networks (such as ideal transformers) do not have finite $z$- or $y$-parameters, so hybrid parameters provide an alternative representation widely used in transistor modeling.",
          math: ""
        },
        {
          heading: "Mixed Units",
          body: "$h_{11}$ is in ohms ($\\Omega$), $h_{22}$ is in siemens (S), and both $h_{12}$ (reverse voltage gain) and $h_{21}$ (forward current gain) are dimensionless.",
          math: "h_{11} = \\left.\\frac{V_1}{I_1}\\right|_{V_2=0}, \\quad h_{12} = \\left.\\frac{V_1}{V_2}\\right|_{I_1=0}, \\quad h_{21} = \\left.\\frac{I_2}{I_1}\\right|_{V_2=0}, \\quad h_{22} = \\left.\\frac{I_2}{V_2}\\right|_{I_1=0}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "For $h$-parameters, Port 2 is shorted ($V_2=0$) for the first column ($h_{11}, h_{21}$) and Port 1 is open ($I_1=0$) for the second column ($h_{12}, h_{22}$)."
      ],
      selfCheck: {
        question: "Which two variables are dependent in the $h$-parameter equations?",
        answer: "$V_1$ and $I_2$."
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/lec-ch5-p2/page-06.jpg",
      title: "Inverse Hybrid ($g$) Parameters",
      tag: "Theory",
      summary: "Defines the inverse hybrid ($g$) parameters, $[g] = [h]^{-1}$, expressing $I_1$ and $V_2$ in terms of $V_1$ and $I_2$, along with their equivalent circuit model.",
      givens: "Dependent variables: $I_1, V_2$; independent variables: $V_1, I_2$; relation $[g] = [h]^{-1}$.",
      formulas: [
        { label: "g-Parameter Equations", latex: "I_1 = g_{11}V_1 + g_{12}I_2, \\quad V_2 = g_{21}V_1 + g_{22}I_2" },
        { label: "Matrix Form", latex: "\\begin{bmatrix} I_1 \\\\ V_2 \\end{bmatrix} = \\begin{bmatrix} g_{11} & g_{12} \\\\ g_{21} & g_{22} \\end{bmatrix} \\begin{bmatrix} V_1 \\\\ I_2 \\end{bmatrix} = [g] \\begin{bmatrix} V_1 \\\\ I_2 \\end{bmatrix}" },
        { label: "Parameter Definitions", latex: "g_{11} = \\left.\\frac{I_1}{V_1}\\right|_{I_2=0}, \\quad g_{12} = \\left.\\frac{I_1}{I_2}\\right|_{V_1=0}, \\quad g_{21} = \\left.\\frac{V_2}{V_1}\\right|_{I_2=0}, \\quad g_{22} = \\left.\\frac{V_2}{I_2}\\right|_{V_1=0}" }
      ],
      steps: [
        {
          heading: "Relation to h-Parameters",
          body: "Since $[h]$ maps $[I_1, V_2]^T \\to [V_1, I_2]^T$, inverting the matrix directly maps $[V_1, I_2]^T \\to [I_1, V_2]^T$, giving $[g] = [h]^{-1}$.",
          math: "[g] = [h]^{-1} = \\frac{1}{\\Delta_h} \\begin{bmatrix} h_{22} & -h_{12} \\\\ -h_{21} & h_{11} \\end{bmatrix}"
        },
        {
          heading: "Physical Interpretation & Equivalent Circuit",
          body: "$g_{11}$ is open-circuit input admittance (S), $g_{12}$ is short-circuit reverse current gain (dimensionless), $g_{21}$ is open-circuit forward voltage gain (dimensionless), and $g_{22}$ is short-circuit output impedance ($\\Omega$). The equivalent circuit uses a shunt admittance $g_{11}$ in parallel with CCCS $g_{12}I_2$ at Port 1, and a VCVS $g_{21}V_1$ in series with impedance $g_{22}$ at Port 2.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note the label $g_{11}$ on the resistor symbol in the slide diagram: $g_{11}$ is an admittance (in siemens), so its resistance value is $1/g_{11}$ ohms.",
        "Unlike $[t] \\neq [T]^{-1}$, it really IS true that $[g] = [h]^{-1}$ because the port variable order swaps cleanly without changing current signs."
      ],
      selfCheck: {
        question: "Which interconnection type is naturally analyzed using $g$-parameters?",
        answer: "Parallel-series interconnections (inputs in parallel, outputs in series), where $[G_{\\text{total}}] = [G_a] + [G_b]$."
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/lec-ch5-p2/page-07.jpg",
      title: "Review: Transmission ($ABCD$ / $[T]$) Parameters",
      tag: "Theory",
      summary: "Reviews the transmission ($ABCD$) parameters relating input variables $(V_1, I_1)$ to output variables $(V_2, -I_2)$.",
      givens: "Dependent variables: $V_1, I_1$; independent variables: $V_2, -I_2$.",
      formulas: [
        { label: "ABCD Equations", latex: "V_1 = AV_2 - BI_2, \\quad I_1 = CV_2 - DI_2" },
        { label: "Matrix Form", latex: "\\begin{bmatrix} V_1 \\\\ I_1 \\end{bmatrix} = \\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} \\begin{bmatrix} V_2 \\\\ -I_2 \\end{bmatrix} = [T] \\begin{bmatrix} V_2 \\\\ -I_2 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Why the Minus Sign on $I_2$?",
          body: "In power transmission and cascaded networks, the output current flowing INTO the load $R_L$ is $-I_2$. Writing the vector as $[V_2, -I_2]^T$ ensures that cascading two networks corresponds directly to matrix multiplication.",
          math: ""
        },
        {
          heading: "Units",
          body: "$A$ and $D$ are dimensionless; $B$ has units of ohms ($\\Omega$); $C$ has units of siemens (S).",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Always keep the minus sign with $I_2$ in the defining equations! Forgetting it flips the signs of $B$ and $D$."
      ],
      selfCheck: {
        question: "What are the units of $A, B, C,$ and $D$?",
        answer: "$A$ and $D$ are dimensionless, $B$ is in ohms ($\\Omega$), and $C$ is in siemens (S)."
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/lec-ch5-p2/page-08.jpg",
      title: "Inverse Transmission ($t$ / $abcd$) Parameters",
      tag: "Theory",
      summary: "Defines the inverse transmission ($t$) parameters expressing output variables $(V_2, I_2)$ in terms of input variables $(V_1, -I_1)$, and states the reciprocity condition for both $[T]$ and $[t]$.",
      givens: "Dependent variables: $V_2, I_2$; independent variables: $V_1, -I_1$; note $[t] \\neq [T]^{-1}$.",
      formulas: [
        { label: "t-Parameter Equations", latex: "V_2 = aV_1 - bI_1, \\quad I_2 = cV_1 - dI_1" },
        { label: "Matrix Form", latex: "\\begin{bmatrix} V_2 \\\\ I_2 \\end{bmatrix} = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\begin{bmatrix} V_1 \\\\ -I_1 \\end{bmatrix} = [t] \\begin{bmatrix} V_1 \\\\ -I_1 \\end{bmatrix}" },
        { label: "Definitions", latex: "a = \\left.\\frac{V_2}{V_1}\\right|_{I_1=0}, \\quad b = -\\left.\\frac{V_2}{I_1}\\right|_{V_1=0}, \\quad c = \\left.\\frac{I_2}{V_1}\\right|_{I_1=0}, \\quad d = -\\left.\\frac{I_2}{I_1}\\right|_{V_1=0}" },
        { label: "Reciprocity Condition", latex: "AD - BC = 1, \\quad ad - bc = 1" }
      ],
      steps: [
        {
          heading: "Why $[t] \\neq [T]^{-1}$",
          body: "Inverting $[T]$ gives $[V_2, -I_2]^T = [T]^{-1}[V_1, I_1]^T$, not $[V_2, I_2]^T = [t][V_1, -I_1]^T$. Accounting for the sign flips on both $I_1$ and $I_2$ yields the exact relationship between $[t]$ and $[T]$.",
          math: "a = \\frac{D}{\\Delta_T}, \\quad b = \\frac{B}{\\Delta_T}, \\quad c = \\frac{C}{\\Delta_T}, \\quad d = \\frac{A}{\\Delta_T}, \\quad \\Delta_T = AD - BC"
        },
        {
          heading: "Units & Reciprocity",
          body: "$a$ and $d$ are dimensionless, $b$ is in ohms ($\\Omega$), and $c$ is in siemens (S). For any reciprocal network (passive, linear, no dependent sources), the determinant equals $+1$.",
          math: "\\det[T] = AD - BC = 1, \\quad \\det[t] = ad - bc = 1"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Exam trap: do NOT simply take the matrix inverse of $[T]$ to get $[t]$! Instead, swap $A$ and $D$, keep $B$ and $C$ positive, and divide by $\\Delta_T = AD - BC$."
      ],
      selfCheck: {
        question: "What is the reciprocity condition in terms of both $ABCD$ and $abcd$ parameters?",
        answer: "$AD - BC = 1$ and $ad - bc = 1$."
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/lec-ch5-p2/page-09.jpg",
      title: "Interrelationships Between Two-Port Parameters",
      tag: "Theory",
      summary: "Outlines the universal 3-step algebraic procedure for converting any set of two-port parameters into any other set.",
      givens: "Given defining equations of one parameter set (e.g., $z$), desired defining equations of another (e.g., $h$ or $ABCD$).",
      formulas: [],
      steps: [
        {
          heading: "Step 1 — Write the Given Equations",
          body: "Write down the two defining equations for the parameter set you already know.",
          math: ""
        },
        {
          heading: "Step 2 — Rearrange Variables",
          body: "Algebraically manipulate those two equations so the dependent variables of the desired set appear isolated on the left-hand side and the independent variables of the desired set appear on the right-hand side.",
          math: ""
        },
        {
          heading: "Step 3 — Match Coefficients",
          body: "Compare coefficients of $V_1, V_2, I_1, I_2$ term by term with the standard defining equations of the desired parameter set.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Be extra careful with minus signs on $I_2$ when converting to or from $ABCD$ parameters."
      ],
      selfCheck: {
        question: "Why is this 3-step method better than memorizing 12 conversion matrices?",
        answer: "Because you can reliably derive any conversion in 30 seconds during an exam without risking a sign or index memory error."
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/lec-ch5-p2/page-10.jpg",
      title: "Conversion: $z$-Parameters to $y$-Parameters",
      tag: "Worked Example",
      summary: "Derives the exact conversion $[y] = [z]^{-1}$ using $2 \\times 2$ matrix inversion and the determinant $\\Delta_z = z_{11}z_{22} - z_{12}z_{21}$.",
      givens: "$[V] = [z][I]$ and $[I] = [y][V]$, assuming $\\Delta_z \\neq 0$.",
      formulas: [
        { label: "Matrix Inverse Relation", latex: "[y] = [z]^{-1} = \\frac{\\text{adj}\\,[z]}{\\det[z]}" },
        { label: "Expanded Conversion", latex: "\\begin{bmatrix} y_{11} & y_{12} \\\\ y_{21} & y_{22} \\end{bmatrix} = \\begin{bmatrix} \\frac{z_{22}}{\\Delta_z} & -\\frac{z_{12}}{\\Delta_z} \\\\ -\\frac{z_{21}}{\\Delta_z} & \\frac{z_{11}}{\\Delta_z} \\end{bmatrix}, \\quad \\Delta_z = z_{11}z_{22} - z_{12}z_{21}" }
      ],
      steps: [
        {
          heading: "Multiply by $[z]^{-1}$",
          body: "Left-multiply $[V] = [z][I]$ by $[z]^{-1}$ to isolate the current vector $[I]$.",
          math: "[z]^{-1}\\begin{bmatrix} V_1 \\\\ V_2 \\end{bmatrix} = [z]^{-1}[z]\\begin{bmatrix} I_1 \\\\ I_2 \\end{bmatrix} = \\begin{bmatrix} I_1 \\\\ I_2 \\end{bmatrix}"
        },
        {
          heading: "Compare with $[y]$ Definition",
          body: "Comparing with $[I] = [y][V]$ immediately gives $[y] = [z]^{-1}$.",
          math: "\\begin{bmatrix} y_{11} & y_{12} \\\\ y_{21} & y_{22} \\end{bmatrix} = \\frac{1}{\\Delta_z}\\begin{bmatrix} z_{22} & -z_{12} \\\\ -z_{21} & z_{11} \\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "If $\\Delta_z = 0$ (singular matrix), the $y$-parameters do not exist for that network."
      ],
      selfCheck: {
        question: "What must be true about $\\Delta_z$ for $[y]$ to exist from $[z]$?",
        answer: "$\\Delta_z = z_{11}z_{22} - z_{12}z_{21} \\neq 0$."
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/lec-ch5-p2/page-11.jpg",
      title: "Conversion: $z$-Parameters to $h$-Parameters",
      tag: "Worked Example",
      summary: "Derives $[h]$ in terms of $[z]$ by isolating $I_2$ from the second $z$-equation and substituting into the first.",
      givens: "$V_1 = z_{11}I_1 + z_{12}I_2$, $V_2 = z_{21}I_1 + z_{22}I_2$, assuming $z_{22} \\neq 0$.",
      formulas: [
        { label: "Resulting [h] Matrix", latex: "\\begin{bmatrix} h_{11} & h_{12} \\\\ h_{21} & h_{22} \\end{bmatrix} = \\begin{bmatrix} \\frac{\\Delta_z}{z_{22}} & \\frac{z_{12}}{z_{22}} \\\\ -\\frac{z_{21}}{z_{22}} & \\frac{1}{z_{22}} \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Solve Second Equation for $I_2$",
          body: "Rearrange $V_2 = z_{21}I_1 + z_{22}I_2$ so $I_2$ is expressed in terms of $I_1$ and $V_2$.",
          math: "I_2 = -\\frac{z_{21}}{z_{22}}I_1 + \\frac{1}{z_{22}}V_2"
        },
        {
          heading: "Substitute into First Equation",
          body: "Eliminate $I_2$ from $V_1 = z_{11}I_1 + z_{12}I_2$ and group terms in $I_1$ and $V_2$.",
          math: "V_1 = z_{11}I_1 + z_{12}\\left(\\frac{1}{z_{22}}V_2 - \\frac{z_{21}}{z_{22}}I_1\\right) = \\frac{z_{11}z_{22} - z_{12}z_{21}}{z_{22}}I_1 + \\frac{z_{12}}{z_{22}}V_2 = \\frac{\\Delta_z}{z_{22}}I_1 + \\frac{z_{12}}{z_{22}}V_2"
        },
        {
          heading: "Read Off the h-Matrix",
          body: "Matching coefficients with $V_1 = h_{11}I_1 + h_{12}V_2$ and $I_2 = h_{21}I_1 + h_{22}V_2$ yields the matrix.",
          math: "h_{11} = \\frac{\\Delta_z}{z_{22}}, \\quad h_{12} = \\frac{z_{12}}{z_{22}}, \\quad h_{21} = -\\frac{z_{21}}{z_{22}}, \\quad h_{22} = \\frac{1}{z_{22}}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice the minus sign in $h_{21} = -z_{21}/z_{22}$ — a very common slip if you rush the substitution."
      ],
      selfCheck: {
        question: "If a network is reciprocal ($z_{12} = z_{21}$), what relation holds between $h_{12}$ and $h_{21}$?",
        answer: "$h_{12} = -h_{21}$."
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/lec-ch5-p2/page-12.jpg",
      title: "How to Use the Conversion Table ($y \\to t$ Example)",
      tag: "Worked Example",
      summary: "Explains how to read the two-port conversion table (column = given parameters, row = desired parameters) using $y$-to-$t$ ($ABCD$) as an example.",
      givens: "Given $[y]$ parameters; desired $[t]$ ($ABCD$) parameters.",
      formulas: [
        { label: "y-to-ABCD Conversion", latex: "\\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} = \\begin{bmatrix} -\\frac{y_{22}}{y_{21}} & -\\frac{1}{y_{21}} \\\\ -\\frac{\\Delta_y}{y_{21}} & -\\frac{y_{11}}{y_{21}} \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Locate the Entry",
          body: "In the conversion table on the next slide, enter the column for the GIVEN parameter set ($y$) and move down to the row for the DESIRED parameter set ($t$).",
          math: ""
        },
        {
          heading: "Quick Verification",
          body: "From $I_2 = y_{21}V_1 + y_{22}V_2$, solve for $V_1$: $V_1 = -\\frac{y_{22}}{y_{21}}V_2 - \\frac{1}{y_{21}}(-I_2)$, confirming $A = -y_{22}/y_{21}$ and $B = -1/y_{21}$.",
          math: "I_1 = y_{11}\\left(-\\frac{y_{22}}{y_{21}}V_2 + \\frac{1}{y_{21}}I_2\\right) + y_{12}V_2 = -\\frac{\\Delta_y}{y_{21}}V_2 - \\frac{y_{11}}{y_{21}}(-I_2)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "All four entries of $y \\to ABCD$ carry a negative sign and share the denominator $y_{21}$!"
      ],
      selfCheck: {
        question: "In the conversion table, do rows represent given parameters or desired parameters?",
        answer: "Rows represent DESIRED parameters; columns represent GIVEN parameters."
      }
    },
    {
      pageNumber: 13,
      image: "assets/pages/lec-ch5-p2/page-13.jpg",
      title: "Complete Two-Port Parameter Conversion Table",
      tag: "Summary",
      summary: "Master conversion table between $[z], [y], [h],$ and $[t]$ ($ABCD$) parameters, with determinant definitions on the left.",
      givens: "$\\Delta_z = z_{11}z_{22} - z_{12}z_{21}$, $\\Delta_y = y_{11}y_{22} - y_{12}y_{21}$, $\\Delta_h = h_{11}h_{22} - h_{12}h_{21}$, $\\Delta_t = AD - BC$.",
      formulas: [
        { label: "Row [z] (from y, h, t)", latex: "[z] = \\begin{bmatrix} y_{22}/\\Delta_y & -y_{12}/\\Delta_y \\\\ -y_{21}/\\Delta_y & y_{11}/\\Delta_y \\end{bmatrix} = \\begin{bmatrix} \\Delta_h/h_{22} & h_{12}/h_{22} \\\\ -h_{21}/h_{22} & 1/h_{22} \\end{bmatrix} = \\begin{bmatrix} A/C & \\Delta_t/C \\\\ 1/C & D/C \\end{bmatrix}" },
        { label: "Row [y] (from z, h, t)", latex: "[y] = \\begin{bmatrix} z_{22}/\\Delta_z & -z_{12}/\\Delta_z \\\\ -z_{21}/\\Delta_z & z_{11}/\\Delta_z \\end{bmatrix} = \\begin{bmatrix} 1/h_{11} & -h_{12}/h_{11} \\\\ h_{21}/h_{11} & \\Delta_h/h_{11} \\end{bmatrix} = \\begin{bmatrix} D/B & -\\Delta_t/B \\\\ -1/B & A/B \\end{bmatrix}" },
        { label: "Row [h] (from z, y, t)", latex: "[h] = \\begin{bmatrix} \\Delta_z/z_{22} & z_{12}/z_{22} \\\\ -z_{21}/z_{22} & 1/z_{22} \\end{bmatrix} = \\begin{bmatrix} 1/y_{11} & -y_{12}/y_{11} \\\\ y_{21}/y_{11} & \\Delta_y/y_{11} \\end{bmatrix} = \\begin{bmatrix} B/D & \\Delta_t/D \\\\ -1/D & C/D \\end{bmatrix}" },
        { label: "Row [t] (from z, y, h — unclipped)", latex: "[t] = \\begin{bmatrix} z_{11}/z_{21} & \\Delta_z/z_{21} \\\\ 1/z_{21} & z_{22}/z_{21} \\end{bmatrix} = \\begin{bmatrix} -y_{22}/y_{21} & -1/y_{21} \\\\ -\\Delta_y/y_{21} & -y_{11}/y_{21} \\end{bmatrix} = \\begin{bmatrix} -\\Delta_h/h_{21} & -h_{11}/h_{21} \\\\ -h_{22}/h_{21} & -1/h_{21} \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "How to Check Any Entry Fast",
          body: "Check units! For example, in $[z] \\leftarrow [t]$, $A/C$ has units of $1/\\text{S} = \\Omega$, $\\Delta_t/C$ has units $\\Omega$, $1/C$ has units $\\Omega$, and $D/C$ has units $\\Omega$.",
          math: ""
        },
        {
          heading: "Reciprocity Check Pattern",
          body: "For reciprocal networks, $z_{12}=z_{21}$, $y_{12}=y_{21}$, $h_{12}=-h_{21}$, and $\\Delta_t = AD - BC = 1$.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Slide cropping note: in the rendered PDF of slide 13, the bottom denominators of the $[t]$ row ($z_{21}, y_{21}, h_{21}$) are slightly clipped off the bottom edge. The complete unclipped formulas are given in the Formulas section above."
      ],
      selfCheck: {
        question: "Using the table, what is the $ABCD$ matrix in terms of $[z]$ parameters?",
        answer: "$A = z_{11}/z_{21}$, $B = \\Delta_z/z_{21}$, $C = 1/z_{21}$, $D = z_{22}/z_{21}$."
      }
    },
    {
      pageNumber: 14,
      image: "assets/pages/lec-ch5-p2/page-14.jpg",
      title: "Voltage and Current Gains of Two-Port Networks",
      tag: "Theory",
      summary: "Defines the open-circuit forward voltage gain $H_V$ and short-circuit forward current gain $H_I$ of a two-port network.",
      givens: "Input variables $V_1, I_1$; output variables $V_2, I_2$.",
      formulas: [
        { label: "Open-Circuit Voltage Gain", latex: "H_V = \\left.\\frac{V_2}{V_1}\\right|_{I_2=0}" },
        { label: "Short-Circuit Current Gain", latex: "H_I = \\left.\\frac{I_2}{I_1}\\right|_{V_2=0}" }
      ],
      steps: [
        {
          heading: "Prescribed Output Conditions",
          body: "Both $H_V$ and $H_I$ are forward (input-to-output) transfer functions evaluated with a specific output termination: open circuit ($I_2 = 0$) for $H_V$, and short circuit ($V_2 = 0$) for $H_I$.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Do NOT confuse $H_V$ and $H_I$ with loaded gains when a resistor $R_L$ is connected at Port 2. Those require substituting $V_2 = -I_2 R_L$ instead of $I_2=0$ or $V_2=0$."
      ],
      selfCheck: {
        question: "What output port condition is imposed when calculating $H_V$ vs. $H_I$?",
        answer: "$H_V$ uses an open-circuited output ($I_2 = 0$); $H_I$ uses a short-circuited output ($V_2 = 0$)."
      }
    },
    {
      pageNumber: 15,
      image: "assets/pages/lec-ch5-p2/page-15.jpg",
      title: "Deriving $H_V$ and $H_I$ from $z$- and $t$-Parameters",
      tag: "Worked Example",
      summary: "Applies the output boundary conditions ($I_2 = 0$ and $V_2 = 0$) to the defining $z$-parameter and $t$-parameter ($ABCD$) equations to derive $H_V$ and $H_I$.",
      givens: "Defining equations for $[z]$ and $[t]$ ($ABCD$) parameters.",
      formulas: [
        { label: "From z-Parameters", latex: "H_V = \\frac{z_{21}}{z_{11}}, \\quad H_I = -\\frac{z_{21}}{z_{22}}" },
        { label: "From t-Parameters", latex: "H_V = \\frac{1}{A}, \\quad H_I = -\\frac{1}{D}" }
      ],
      steps: [
        {
          heading: "Impedance Parameters ($I_2 = 0$)",
          body: "Setting $I_2 = 0$ reduces the equations to $V_1 = z_{11}I_1$ and $V_2 = z_{21}I_1$. Dividing gives $H_V$.",
          math: "H_V = \\frac{V_2}{V_1} = \\frac{z_{21}I_1}{z_{11}I_1} = \\frac{z_{21}}{z_{11}}"
        },
        {
          heading: "Impedance Parameters ($V_2 = 0$)",
          body: "Setting $V_2 = 0$ in the second equation yields $0 = z_{21}I_1 + z_{22}I_2$, so solve directly for $I_2/I_1$.",
          math: "H_I = \\frac{I_2}{I_1} = -\\frac{z_{21}}{z_{22}}"
        },
        {
          heading: "Transmission Parameters ($I_2 = 0$ and $V_2 = 0$)",
          body: "With $I_2 = 0$, $V_1 = AV_2 \\Rightarrow H_V = 1/A$. With $V_2 = 0$, $I_1 = -DI_2 \\Rightarrow H_I = -1/D$.",
          math: "H_V = \\frac{1}{A}, \\quad H_I = -\\frac{1}{D}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice the minus signs in $H_I = -z_{21}/z_{22}$ and $H_I = -1/D$ come directly from $I_2$ pointing INTO Port 2."
      ],
      selfCheck: {
        question: "If $A = 2$ and $D = 4$ for a two-port network, what are $H_V$ and $H_I$?",
        answer: "$H_V = 1/2 = 0.5$ and $H_I = -1/4 = -0.25$."
      }
    },
    {
      pageNumber: 16,
      image: "assets/pages/lec-ch5-p2/page-16.jpg",
      title: "Summary Table: Voltage and Current Gains",
      tag: "Summary",
      summary: "Compact reference table giving $H_V$ and $H_I$ in terms of $[z], [y], [h],$ and $[t]$ ($ABCD$) parameters.",
      givens: "Standard definitions $H_V = V_2/V_1|_{I_2=0}$ and $H_I = I_2/I_1|_{V_2=0}$.",
      formulas: [
        { label: "Voltage Gain H_V", latex: "H_V = \\frac{z_{21}}{z_{11}} = -\\frac{y_{21}}{y_{22}} = -\\frac{h_{21}}{\\Delta_h} = \\frac{1}{A}" },
        { label: "Current Gain H_I", latex: "H_I = -\\frac{z_{21}}{z_{22}} = \\frac{y_{21}}{y_{11}} = h_{21} = -\\frac{1}{D}" }
      ],
      steps: [
        {
          heading: "Quick Check for [y] Parameters",
          body: "With $I_2 = 0$, $0 = y_{21}V_1 + y_{22}V_2 \\Rightarrow H_V = -y_{21}/y_{22}$. With $V_2 = 0$, $I_1 = y_{11}V_1$ and $I_2 = y_{21}V_1 \\Rightarrow H_I = y_{21}/y_{11}$.",
          math: ""
        },
        {
          heading: "Quick Check for [h] Parameters",
          body: "With $V_2 = 0$, $I_2 = h_{21}I_1 \\Rightarrow H_I = h_{21}$. With $I_2 = 0$, $I_1 = -\\frac{h_{22}}{h_{21}}V_2 \\Rightarrow V_1 = -\\frac{\\Delta_h}{h_{21}}V_2 \\Rightarrow H_V = -\\frac{h_{21}}{\\Delta_h}$.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "All entries in the slide table are verified exact."
      ],
      selfCheck: {
        question: "Which parameter gives $H_I$ directly without any division?",
        answer: "$h_{21}$ (since $H_I = I_2/I_1|_{V_2=0} = h_{21}$)."
      }
    },
    {
      pageNumber: 17,
      image: "assets/pages/lec-ch5-p2/page-17.jpg",
      title: "Two-Port Connections Overview",
      tag: "Theory",
      summary: "Illustrates the four fundamental interconnections of two-port networks $N_a$ and $N_b$: Series, Parallel, Series-Parallel, and Cascade.",
      givens: "Two two-port networks $N_a$ and $N_b$ combined into a single composite two-port.",
      formulas: [],
      steps: [
        {
          heading: "Visual Recognition",
          body: "Series: input ports in series, output ports in series. Parallel: input ports in parallel, output ports in parallel. Series-Parallel: input ports in series, output ports in parallel. Cascade: output port of $N_a$ connected directly to input port of $N_b$.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "The dashed lines inside $N_a$ and $N_b$ indicate internal ground/reference connections that must be checked (Brune's test) before simply adding matrices."
      ],
      selfCheck: {
        question: "Which parameter set corresponds to each of the four connections shown on this slide?",
        answer: "Series $\\to [Z]$, Parallel $\\to [Y]$, Series-Parallel $\\to [H]$, Cascade $\\to [ABCD]$ ($[T]$)."
      }
    },
    {
      pageNumber: 18,
      image: "assets/pages/lec-ch5-p2/page-18.jpg",
      title: "Series Connections — Boundary Conditions",
      tag: "Theory",
      summary: "Establishes the equal-current and additive-voltage boundary conditions for two networks connected in series at both input and output ports.",
      givens: "Networks $N_a$ and $N_b$ connected in series-series with no circulating currents (ports remain isolated).",
      formulas: [
        { label: "Equal Port Currents", latex: "I_1 = I_{1a} = I_{1b}, \\quad I_2 = I_{2a} = I_{2b}" },
        { label: "Additive Port Voltages", latex: "V_1 = V_{1a} + V_{1b}, \\quad V_2 = V_{2a} + V_{2b}" }
      ],
      steps: [
        {
          heading: "Apply KVL and KCL",
          body: "Because the input ports are stacked in series, the same current $I_1$ flows through both and the total voltage $V_1$ is the sum of $V_{1a}$ and $V_{1b}$. The same holds at Port 2.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "The assumption 'no circulating currents are created by the interconnection' is essential; if connecting the two networks shorts out an internal branch, $[Z_a] + [Z_b]$ will be wrong."
      ],
      selfCheck: {
        question: "In a series-series connection, which quantities are equal and which are added?",
        answer: "Port currents are equal ($I_1=I_{1a}=I_{1b}, I_2=I_{2a}=I_{2b}$); port voltages add ($V_1=V_{1a}+V_{1b}, V_2=V_{2a}+V_{2b}$)."
      }
    },
    {
      pageNumber: 19,
      image: "assets/pages/lec-ch5-p2/page-19.jpg",
      title: "Series Connections — Matrix Addition",
      tag: "Theory",
      summary: "Completes the derivation showing that for $n$ networks connected in series, the overall $Z$-matrix is the sum of the individual $Z$-matrices.",
      givens: "Boundary conditions from page 18 and individual equations $[V_a] = [Z_a][I_a]$, $[V_b] = [Z_b][I_b]$.",
      formulas: [
        { label: "Series Connection Rule", latex: "[Z_{\\text{total}}] = [Z_1] + [Z_2] + \\cdots + [Z_n]" },
        { label: "Getting Y from Series Connection", latex: "[Y_{\\text{total}}] = [Z_{\\text{total}}]^{-1}" }
      ],
      steps: [
        {
          heading: "Substitute Individual Equations",
          body: "Plug the $z$-parameter expressions into $V_1 = V_{1a} + V_{1b}$ and $V_2 = V_{2a} + V_{2b}$.",
          math: "V_1 = (z_{11a}I_{1a} + z_{12a}I_{2a}) + (z_{11b}I_{1b} + z_{12b}I_{2b})"
        },
        {
          heading: "Apply Equal-Current Constraints",
          body: "Factor out $I_1$ and $I_2$ using $I_{1a}=I_{1b}=I_1$ and $I_{2a}=I_{2b}=I_2$.",
          math: "V_1 = (z_{11a} + z_{11b})I_1 + (z_{12a} + z_{12b})I_2, \\quad V_2 = (z_{21a} + z_{21b})I_1 + (z_{22a} + z_{22b})I_2"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Never add $[Y]$ matrices for a series connection! Add $[Z]$ matrices first, then invert to get $[Y_{\\text{total}}] = [Z_{\\text{total}}]^{-1}$."
      ],
      selfCheck: {
        question: "If you are given $[Y_a]$ and $[Y_b]$ for two networks in series, what are the steps to find $[Y_{\\text{total}}]$?",
        answer: "Invert each to get $[Z_a]=[Y_a]^{-1}$ and $[Z_b]=[Y_b]^{-1}$, add them ($[Z_{\\text{total}}]=[Z_a]+[Z_b]$), then invert back: $[Y_{\\text{total}}]=[Z_{\\text{total}}]^{-1}$."
      }
    },
    {
      pageNumber: 20,
      image: "assets/pages/lec-ch5-p2/page-20.jpg",
      title: "Parallel Connections",
      tag: "Theory",
      summary: "Derives the rule for parallel-parallel connected two-port networks: voltages are equal, currents add, and the overall admittance matrix is the sum of the individual $[Y]$ matrices.",
      givens: "Networks $N_a$ and $N_b$ connected in parallel at both Port 1 and Port 2.",
      formulas: [
        { label: "Boundary Conditions", latex: "V_1 = V_{1a} = V_{1b}, \\quad V_2 = V_{2a} = V_{2b}, \\quad I_1 = I_{1a} + I_{1b}, \\quad I_2 = I_{2a} + I_{2b}" },
        { label: "Parallel Connection Rule", latex: "[Y_{\\text{total}}] = [Y_1] + [Y_2] + \\cdots + [Y_n]" }
      ],
      steps: [
        {
          heading: "Apply KCL and Substitute",
          body: "Substitute $I_a = [Y_a]V_a$ and $I_b = [Y_b]V_b$ into $I_1 = I_{1a}+I_{1b}$ and $I_2 = I_{2a}+I_{2b}$.",
          math: "I_1 = (y_{11a}V_{1a} + y_{12a}V_{2a}) + (y_{11b}V_{1b} + y_{12b}V_{2b})"
        },
        {
          heading: "Apply Equal-Voltage Constraints",
          body: "Using $V_{1a}=V_{1b}=V_1$ and $V_{2a}=V_{2b}=V_2$, factor out the port voltages to get matrix addition.",
          math: "[Y_{\\text{total}}] = [Y_a] + [Y_b]"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "If the parallel connection shorts an internal element in one of the networks, Brune's test fails and $[Y_a] + [Y_b]$ is invalid."
      ],
      selfCheck: {
        question: "If you are given two bridged-T or twin-T networks in parallel, which parameter set makes the analysis easiest?",
        answer: "Admittance ($[Y]$) parameters, because $[Y_{\\text{total}}] = [Y_a] + [Y_b]$."
      }
    },
    {
      pageNumber: 21,
      image: "assets/pages/lec-ch5-p2/page-21.jpg",
      title: "Cascade Connections",
      tag: "Theory",
      summary: "Derives the cascade (chain) connection rule where the output of $N_a$ feeds the input of $N_b$, resulting in left-to-right matrix multiplication of $[T]$ ($ABCD$) matrices.",
      givens: "Input: $V_1=V_{1a}, I_1=I_{1a}$; junction: $V_{2a}=V_{1b}, -I_{2a}=I_{1b}$; output: $V_2=V_{2b}, I_2=I_{2b}$.",
      formulas: [
        { label: "Cascade Matrix Product", latex: "\\begin{bmatrix} V_1 \\\\ I_1 \\end{bmatrix} = \\begin{bmatrix} A_a & B_a \\\\ C_a & D_a \\end{bmatrix} \\begin{bmatrix} A_b & B_b \\\\ C_b & D_b \\end{bmatrix} \\begin{bmatrix} V_2 \\\\ -I_2 \\end{bmatrix}" },
        { label: "General Rule for n Stages", latex: "[T_{\\text{total}}] = [T_1] \\times [T_2] \\times \\cdots \\times [T_n]" }
      ],
      steps: [
        {
          heading: "Link the Intermediate Junction",
          body: "The vector leaving $N_a$ is $[V_{2a}, -I_{2a}]^T$, which equals the input vector $[V_{1b}, I_{1b}]^T$ entering $N_b$.",
          math: "\\begin{bmatrix} V_{2a} \\\\ -I_{2a} \\end{bmatrix} = \\begin{bmatrix} V_{1b} \\\\ I_{1b} \\end{bmatrix} = [T_b] \\begin{bmatrix} V_{2b} \\\\ -I_{2b} \\end{bmatrix}"
        },
        {
          heading: "Substitute into Stage A",
          body: "Replace $[V_{2a}, -I_{2a}]^T$ in Stage A's equation to obtain the product $[T_a][T_b]$.",
          math: "\\begin{bmatrix} V_1 \\\\ I_1 \\end{bmatrix} = [T_a][T_b]\\begin{bmatrix} V_2 \\\\ -I_2 \\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Order matters! Matrix multiplication is non-commutative: $[T_a][T_b] \\neq [T_b][T_a]$ unless the networks commute (e.g., identical networks). Always multiply in left-to-right physical order."
      ],
      selfCheck: {
        question: "Why does matrix multiplication order matter when cascading two networks?",
        answer: "Because matrix multiplication is non-commutative ($[T_a][T_b] \\neq [T_b][T_a]$); swapping the order models swapping the physical order of the two stages."
      }
    },
    {
      pageNumber: 22,
      image: "assets/pages/lec-ch5-p2/page-22.jpg",
      title: "Series-Parallel Connections",
      tag: "Theory",
      summary: "Derives the rule for series-parallel connections (inputs in series, outputs in parallel), where the overall hybrid matrix is the sum of the individual $[H]$ matrices.",
      givens: "Input series ($I_1=I_{1a}=I_{1b}, V_1=V_{1a}+V_{1b}$), output parallel ($V_2=V_{2a}=V_{2b}, I_2=I_{2a}+I_{2b}$), assuming Brune's test is satisfied.",
      formulas: [
        { label: "Series-Parallel Rule", latex: "[H_{\\text{total}}] = [H_1] + [H_2] + \\cdots + [H_n]" }
      ],
      steps: [
        {
          heading: "Substitute h-Parameter Equations",
          body: "Plug $V_{1a}, V_{1b}$ and $I_{2a}, I_{2b}$ into the additive boundary equations $V_1 = V_{1a}+V_{1b}$ and $I_2 = I_{2a}+I_{2b}$.",
          math: "V_1 = (h_{11a}I_{1a} + h_{12a}V_{2a}) + (h_{11b}I_{1b} + h_{12b}V_{2b}), \\quad I_2 = (h_{21a}I_{1a} + h_{22a}V_{2a}) + (h_{21b}I_{1b} + h_{22b}V_{2b})"
        },
        {
          heading: "Apply Equal Constraints",
          body: "Apply $I_{1a}=I_{1b}=I_1$ and $V_{2a}=V_{2b}=V_2$ to factor cleanly into $[H_a] + [H_b]$.",
          math: "V_1 = (h_{11a}+h_{11b})I_1 + (h_{12a}+h_{12b})V_2, \\quad I_2 = (h_{21a}+h_{21b})I_1 + (h_{22a}+h_{22b})V_2"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Do not confuse Series-Parallel ($[H]$ adds) with Parallel-Series ($[G]$ adds)."
      ],
      selfCheck: {
        question: "What test verifies that a series-parallel interconnection does not violate the individual two-port conditions?",
        answer: "Brune's test."
      }
    },
    {
      pageNumber: 23,
      image: "assets/pages/lec-ch5-p2/page-23.jpg",
      title: "Summary of Interconnection Rules",
      tag: "Summary",
      summary: "One-glance summary table linking all five two-port interconnection types to their preferred parameter matrices and combination rules.",
      givens: "Two valid interconnected two-port networks $N_a$ and $N_b$.",
      formulas: [
        { label: "Series–Series", latex: "[Z_{\\text{total}}] = [Z_a] + [Z_b]" },
        { label: "Parallel–Parallel", latex: "[Y_{\\text{total}}] = [Y_a] + [Y_b]" },
        { label: "Series–Parallel", latex: "[H_{\\text{total}}] = [H_a] + [H_b]" },
        { label: "Parallel–Series", latex: "[G_{\\text{total}}] = [G_a] + [G_b]" },
        { label: "Cascade (Chain)", latex: "[T_{\\text{total}}] = [T_a] \\times [T_b]" }
      ],
      steps: [
        {
          heading: "Memory Trick",
          body: "Match the input/output topology to the dependent variables: voltages add in series, currents add in parallel. If dependent variables are $(V_1, V_2) \\to [Z]$; $(I_1, I_2) \\to [Y]$; $(V_1, I_2) \\to [H]$; $(I_1, V_2) \\to [G]$.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Only Cascade uses matrix MULTIPLICATION; the other four use matrix ADDITION."
      ],
      selfCheck: {
        question: "Which interconnection uses $[G_{\\text{total}}] = [G_a] + [G_b]$?",
        answer: "Parallel–Series (inputs in parallel, outputs in series)."
      }
    },
    {
      pageNumber: 24,
      image: "assets/pages/lec-ch5-p2/page-24.jpg",
      title: "Applications of Two-Port Networks",
      tag: "Theory",
      summary: "Highlights the two primary engineering applications emphasized in this course: transistor circuit analysis and LC ladder network synthesis for passive low-pass filters.",
      givens: "Conceptual overview.",
      formulas: [],
      steps: [
        {
          heading: "Transistor Circuits",
          body: "Small-signal models of BJTs and MOSFETs are easily represented as two-port networks (most commonly using $h$-parameters or $y$-parameters).",
          math: ""
        },
        {
          heading: "LC Ladder Networks",
          body: "Passive low-pass LC ladder filters consist of alternating series inductors and shunt capacitors, resembling cascaded T or $\\Pi$ networks — best analyzed with $[ABCD]$ matrices.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "For passive LC filters, the entire cascade of reactive elements preserves reciprocity ($AD - BC = 1$)."
      ],
      selfCheck: {
        question: "Why are $ABCD$ parameters preferred over $z$ or $y$ parameters for analyzing LC ladder filters?",
        answer: "Because an LC ladder is a cascade of simple series and shunt elements whose total $[ABCD]$ matrix is found by multiplying simple $2 \\times 2$ matrices."
      }
    },
    {
      pageNumber: 25,
      image: "assets/pages/lec-ch5-p2/page-25.jpg",
      title: "LC Ladder Networks (Odd vs. Even Order)",
      tag: "Theory",
      summary: "Defines filter order and contrasts odd-order and even-order low-pass LC ladder topologies.",
      givens: "Low-pass LC ladder with series inductors $L_1, L_3, \\dots$ and shunt capacitors $C_2, C_4, \\dots$.",
      formulas: [],
      steps: [
        {
          heading: "Filter Order",
          body: "The order of the filter is the order of its characteristic equation — equal to the number of independent reactive elements ($L$ and $C$) that cannot be combined into single series/parallel equivalents.",
          math: ""
        },
        {
          heading: "Odd vs. Even Order Topologies",
          body: "An odd-order low-pass LC ladder starts with $L_1$ and ends with a series inductor $L_n$ ($n$ odd). An even-order ladder starts with $L_1$ and ends with a shunt capacitor $C_n$ ($n$ even).",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Two inductors directly in series with no shunt branch between them count as ONE reactive element, not two."
      ],
      selfCheck: {
        question: "If a low-pass LC ladder starts with series $L_1$ and ends with shunt $C_4$, is it even or odd order?",
        answer: "Even order (4th-order filter)."
      }
    },
    {
      pageNumber: 26,
      image: "assets/pages/lec-ch5-p2/page-26.jpg",
      title: "Elementary Building Blocks: Series $Z$ and Shunt $Y$",
      tag: "Theory",
      summary: "Derives the $[ABCD]$ matrices for the two elementary building blocks of any ladder network: a single series impedance $Z$ and a single shunt admittance $Y$.",
      givens: "Series impedance $Z$; shunt admittance $Y$.",
      formulas: [
        { label: "Single Series Impedance", latex: "[T_s] = \\begin{bmatrix} 1 & Z \\\\ 0 & 1 \\end{bmatrix}" },
        { label: "Single Shunt Admittance", latex: "[T_p] = \\begin{bmatrix} 1 & 0 \\\\ Y & 1 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Single Series Impedance ($Z$)",
          body: "By KVL, $V_1 = V_2 + Z(-I_2)$, and by KCL, $I_1 = -I_2$. Reading coefficients of $V_2$ and $(-I_2)$ gives $[T_s]$.",
          math: "V_1 = 1 \\cdot V_2 + Z(-I_2), \\quad I_1 = 0 \\cdot V_2 + 1(-I_2) \\Rightarrow [T_s] = \\begin{bmatrix} 1 & Z \\\\ 0 & 1 \\end{bmatrix}"
        },
        {
          heading: "Single Shunt Admittance ($Y$)",
          body: "Both ports share the same voltage ($V_1 = V_2$), and by KCL the input current equals the shunt current plus output current: $I_1 = YV_2 + (-I_2)$.",
          math: "V_1 = 1 \\cdot V_2 + 0(-I_2), \\quad I_1 = YV_2 + 1(-I_2) \\Rightarrow [T_p] = \\begin{bmatrix} 1 & 0 \\\\ Y & 1 \\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note the positions: series $Z$ goes in the TOP-RIGHT ($B$), while shunt $Y$ goes in the BOTTOM-LEFT ($C$)."
      ],
      selfCheck: {
        question: "What is the determinant $AD - BC$ of both $[T_s]$ and $[T_p]$?",
        answer: "$1 \\cdot 1 - 0 = 1$ (both are reciprocal)."
      }
    },
    {
      pageNumber: 27,
      image: "assets/pages/lec-ch5-p2/page-27.jpg",
      title: "T-Network $[ABCD]$ Matrix Derivation",
      tag: "Worked Example",
      summary: "Derives the $[ABCD]$ matrix of a T-network by cascading Series $Z_1 \\to$ Shunt $Y_2 \\to$ Series $Z_3$, and also expresses the entries in terms of shunt impedance $Z_2 = 1/Y_2$.",
      givens: "Cascade of series $Z_1$, shunt $Y_2 = 1/Z_2$, and series $Z_3$.",
      formulas: [
        { label: "T-Network ABCD (with Y_2)", latex: "[T_T] = \\begin{bmatrix} 1 + Z_1Y_2 & Z_1 + Z_3 + Z_1Z_3Y_2 \\\\ Y_2 & 1 + Z_3Y_2 \\end{bmatrix}" },
        { label: "T-Network ABCD (with Z_2 = 1/Y_2)", latex: "A = 1 + \\frac{Z_1}{Z_2}, \\quad B = Z_1 + Z_3 + \\frac{Z_1Z_3}{Z_2}, \\quad C = \\frac{1}{Z_2}, \\quad D = 1 + \\frac{Z_3}{Z_2}" }
      ],
      steps: [
        {
          heading: "Multiply First Two Matrices",
          body: "Cascade series $Z_1$ with shunt $Y_2$.",
          math: "\\begin{bmatrix} 1 & Z_1 \\\\ 0 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ Y_2 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 + Z_1Y_2 & Z_1 \\\\ Y_2 & 1 \\end{bmatrix}"
        },
        {
          heading: "Multiply by Third Matrix",
          body: "Post-multiply by series $Z_3$ to get $[T_T]$.",
          math: "\\begin{bmatrix} 1 + Z_1Y_2 & Z_1 \\\\ Y_2 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & Z_3 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 + Z_1Y_2 & Z_1 + Z_3 + Z_1Z_3Y_2 \\\\ Y_2 & 1 + Z_3Y_2 \\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "If the T-network is symmetrical ($Z_1 = Z_3$), then $A = D$. This is a great quick check."
      ],
      selfCheck: {
        question: "What is the parameter $C$ of a T-network with shunt impedance $Z_2$?",
        answer: "$C = Y_2 = 1/Z_2$."
      }
    },
    {
      pageNumber: 28,
      image: "assets/pages/lec-ch5-p2/page-28.jpg",
      title: "$\\Pi$-Network $[ABCD]$ Matrix Derivation",
      tag: "Worked Example",
      summary: "Derives the $[ABCD]$ matrix of a $\\Pi$-network by cascading Shunt $Y_1 \\to$ Series $Z_2 \\to$ Shunt $Y_3$.",
      givens: "Cascade of shunt $Y_1$, series $Z_2$, and shunt $Y_3$.",
      formulas: [
        { label: "Pi-Network ABCD Matrix", latex: "[T_\\Pi] = \\begin{bmatrix} 1 + Z_2Y_3 & Z_2 \\\\ Y_1 + Y_3 + Y_1Y_3Z_2 & 1 + Z_2Y_1 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Multiply First Two Matrices",
          body: "Cascade shunt $Y_1$ with series $Z_2$.",
          math: "\\begin{bmatrix} 1 & 0 \\\\ Y_1 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & Z_2 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & Z_2 \\\\ Y_1 & 1 + Y_1Z_2 \\end{bmatrix}"
        },
        {
          heading: "Multiply by Third Matrix",
          body: "Post-multiply by shunt $Y_3$ to get $[T_\\Pi]$.",
          math: "\\begin{bmatrix} 1 & Z_2 \\\\ Y_1 & 1 + Y_1Z_2 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ Y_3 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 + Z_2Y_3 & Z_2 \\\\ Y_1 + Y_3 + Y_1Y_3Z_2 & 1 + Z_2Y_1 \\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Pay attention to the indices in $A$ and $D$: $A = 1 + Z_2Y_3$ (uses output shunt $Y_3$) while $D = 1 + Z_2Y_1$ (uses input shunt $Y_1$)! They are opposite of the T-network where $A$ uses $Z_1$ and $D$ uses $Z_3$."
      ],
      selfCheck: {
        question: "In an asymmetrical $\\Pi$-network, does $A$ depend on $Y_1$ or $Y_3$?",
        answer: "$A = 1 + Z_2Y_3$ depends on $Y_3$ (the output shunt admittance)."
      }
    },
    {
      pageNumber: 29,
      image: "assets/pages/lec-ch5-p2/page-29.jpg",
      title: "Summary of Building Blocks",
      tag: "Summary",
      summary: "Final reference table summarizing the $[ABCD]$ matrix and reciprocity check ($AD - BC = 1$) for Series $Z$, Shunt $Y$, T-Network, and $\\Pi$-Network.",
      givens: "All four elementary building blocks are passive and reciprocal.",
      formulas: [
        { label: "Series Z", latex: "[T_s] = \\begin{bmatrix} 1 & Z \\\\ 0 & 1 \\end{bmatrix}, \\quad AD - BC = 1" },
        { label: "Shunt Y", latex: "[T_p] = \\begin{bmatrix} 1 & 0 \\\\ Y & 1 \\end{bmatrix}, \\quad AD - BC = 1" },
        { label: "T-Network (Z_1–Y_2–Z_3)", latex: "[T_T] = \\begin{bmatrix} 1 + Z_1Y_2 & Z_1 + Z_3 + Z_1Z_3Y_2 \\\\ Y_2 & 1 + Z_3Y_2 \\end{bmatrix}, \\quad AD - BC = 1" },
        { label: "Pi-Network (Y_1–Z_2–Y_3)", latex: "[T_\\Pi] = \\begin{bmatrix} 1 + Z_2Y_3 & Z_2 \\\\ Y_1 + Y_3 + Y_1Y_3Z_2 & 1 + Z_2Y_1 \\end{bmatrix}, \\quad AD - BC = 1" }
      ],
      steps: [
        {
          heading: "How to Check Reciprocity",
          body: "For any cascade of reciprocal building blocks, $\\det([T_1][T_2]\\cdots[T_n]) = \\det[T_1]\\det[T_2]\\cdots\\det[T_n] = 1$.",
          math: "AD - BC = 1"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Use this table to verify your ladder-network calculations during homework and exams."
      ],
      selfCheck: {
        question: "If you cascade a T-network and a $\\Pi$-network, what must $\\det[T_{\\text{total}}]$ equal?",
        answer: "$1$, because the determinant of a product equals the product of the determinants ($1 \\times 1 = 1$)."
      }
    },
    {
      pageNumber: 30,
      image: "assets/pages/lec-ch5-p2/page-30.jpg",
      title: "Closing Slide — End of Chapter 5 (Part II)",
      tag: "Summary",
      summary: "Closing slide ('Thank You And Any Question?') wrapping up Chapter 5 (Part II) on two-port conversions, gains, interconnections, and LC ladder building blocks.",
      givens: "End of lecture.",
      formulas: [],
      steps: [
        {
          heading: "Recommended Next Practice",
          body: "Practice converting between $[z], [y], [h], [ABCD]$ by hand without the table, computing $H_V$ and $H_I$, and building $[ABCD]$ matrices for 3-element and 4-element LC ladder networks.",
          math: ""
        }
      ],
      arabicNotes: [],
      watchOuts: [],
      selfCheck: {
        question: "Before moving on, can you write the combination rule for all 5 interconnection types from memory?",
        answer: "Series: $[Z_a]+[Z_b]$; Parallel: $[Y_a]+[Y_b]$; Series-Parallel: $[H_a]+[H_b]$; Parallel-Series: $[G_a]+[G_b]$; Cascade: $[T_a]\\times[T_b]$."
      }
    }
  ]
};
