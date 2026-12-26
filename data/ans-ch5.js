window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["ans-ch5"] = {
  id: "ans-ch5",
  title: "Answer Sheet Ch 5 — Handwritten Solutions",
  totalPages: 14,
  imagePrefix: "assets/pages/ans-ch5/",
  questionIndex: [
    { label: "Hybrid Parameters — Theory & Definitions", pages: [1], sheetRef: "Ch 5 Part 2 · Sec 3" },
    { label: "Example 17 (Two Simple L-Networks — h-parameters)", pages: [2, 3, 4], sheetRef: "Ex 17 · Sheet (Sh)" },
    { label: "Example 18 (Dependent Current Source — h-parameters)", pages: [5, 6, 7], sheetRef: "Ex 18 · Sheet (Sh)" },
    { label: "Transmission (ABCD) Parameters — Theory & Definitions", pages: [8], sheetRef: "Ch 5 Part 2 · Sec 4" },
    { label: "Example 21 (Series Z & Shunt Y — ABCD parameters)", pages: [9, 10, 11], sheetRef: "Ex 21 · Sheet (Sh)" },
    { label: "Example 22 (Dependent Current Source — ABCD parameters)", pages: [12, 13, 14], sheetRef: "Ex 22 · Sheet (Sh)" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/ans-ch5/page-01.jpg",
      title: "Hybrid (h) Parameters — Theory & Definitions",
      tag: "Theory",
      summary: "Introduces the hybrid ($h$) parameters for a linear two-port network, showing the defining equations, the short-circuit ($V_2 = 0$) and open-circuit ($I_1 = 0$) test setups, and the physical name of each parameter.",
      givens: "Linear two-port network with port variables $(V_1, I_1)$ at the input port and $(V_2, I_2)$ at the output port (both currents entering the network).",
      formulas: [
        { label: "Hybrid Parameter Equations", latex: "V_1 = h_{11} I_1 + h_{12} V_2, \\qquad I_2 = h_{21} I_1 + h_{22} V_2" },
        { label: "Short-Circuit Output Test (V2 = 0)", latex: "h_{11} = \\left.\\frac{V_1}{I_1}\\right|_{V_2=0}, \\qquad h_{21} = \\left.\\frac{I_2}{I_1}\\right|_{V_2=0}" },
        { label: "Open-Circuit Input Test (I1 = 0)", latex: "h_{12} = \\left.\\frac{V_1}{V_2}\\right|_{I_1=0}, \\qquad h_{22} = \\left.\\frac{I_2}{V_2}\\right|_{I_1=0}" }
      ],
      steps: [
        {
          heading: "Write the Defining Equations",
          body: "Hybrid parameters mix voltage and current as independent variables: $I_1$ and $V_2$ are independent, while $V_1$ and $I_2$ are dependent.",
          math: "V_1 = h_{11} I_1 + h_{12} V_2, \\quad I_2 = h_{21} I_1 + h_{22} V_2"
        },
        {
          heading: "Short-Circuit Output Test (V2 = 0)",
          body: "Shorting port 2 forces $V_2 = 0$, which eliminates the $V_2$ terms and directly yields the input impedance and forward current gain.",
          math: "h_{11} = \\frac{V_1}{I_1} \\; (\\Omega), \\quad h_{21} = \\frac{I_2}{I_1} \\; (\\text{dimensionless})"
        },
        {
          heading: "Open-Circuit Input Test (I1 = 0)",
          body: "Opening port 1 forces $I_1 = 0$, which eliminates the $I_1$ terms and directly yields the reverse voltage gain and output admittance.",
          math: "h_{12} = \\frac{V_1}{V_2} \\; (\\text{dimensionless}), \\quad h_{22} = \\frac{I_2}{V_2} \\; (\\text{S})"
        },
        {
          heading: "Parameter Names & Units",
          body: "Memorize the exact naming convention: $h_{11}$ is the short-circuit input impedance ($\\Omega$), $h_{12}$ is the open-circuit reverse voltage gain, $h_{21}$ is the short-circuit forward current gain, and $h_{22}$ is the open-circuit output admittance ($\\text{S}$ or $\\mho$).",
          math: "\\mathbf{h} = \\begin{bmatrix} h_{11} & h_{12} \\\\ h_{21} & h_{22} \\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note the port current convention: both $I_1$ and $I_2$ enter the upper terminals of the two-port network. This determines the sign of $h_{21}$ (often negative for passive networks)."
      ],
      selfCheck: {
        question: "Which test condition gives you $h_{11}$ and $h_{21}$?",
        answer: "Short-circuiting port 2 ($V_2 = 0$) gives $h_{11} = V_1/I_1$ and $h_{21} = I_2/I_1$."
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/ans-ch5/page-02.jpg",
      title: "Example 17 — Problem Statement & Part (a): Short-Circuit Test",
      tag: "Solution",
      summary: "Presents Example 17 (finding the $h$-parameters of two simple resistive L-networks) and solves the short-circuit output test ($V_2 = 0$) for circuit (a) to obtain $h_{11}$ and $h_{21}$.",
      givens: "Circuit (a): shunt $60\\,\\Omega$ resistor at port 1 and series $40\\,\\Omega$ resistor between the upper terminals of ports 1 and 2. Circuit (b): series $10\\,\\Omega$ resistor at the top and shunt $20\\,\\Omega$ resistor at port 2.",
      formulas: [
        { label: "Equivalent Input Impedance (V2 = 0)", latex: "Z_{\\text{eq}} = \\frac{40 \\times 60}{40 + 60} = 24\\,\\Omega" },
        { label: "Current Divider for I2", latex: "I_2 = -I_1 \\frac{60}{60 + 40} = -0.6 I_1" }
      ],
      steps: [
        {
          heading: "Write the h-Parameter Equations",
          body: "Start from the standard hybrid defining equations for circuit (a).",
          math: "V_1 = h_{11} I_1 + h_{12} V_2, \\quad I_2 = h_{21} I_1 + h_{22} V_2"
        },
        {
          heading: "Set V2 = 0 and Find h11",
          body: "Shorting port 2 puts the $40\\,\\Omega$ resistor in parallel with the $60\\,\\Omega$ resistor across port 1.",
          math: "Z_{\\text{eq}} = \\frac{40 \\times 60}{40 + 60} = 24\\,\\Omega \\Rightarrow h_{11} = \\frac{V_1}{I_1} = 24\\,\\Omega"
        },
        {
          heading: "Use Current Division to Find h21",
          body: "The current flowing right through the $40\\,\\Omega$ resistor leaves port 2, so it equals $-I_2$ (since $I_2$ is defined entering port 2).",
          math: "I_2 = -I_1 \\times \\frac{60}{60 + 40} = -0.6 I_1 \\Rightarrow h_{21} = \\frac{I_2}{I_1} = -0.6"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Always check the sign of $I_2$ when applying the current divider rule: here the divided current leaves the network, so $I_2 = -0.6 I_1$, giving $h_{21} = -0.6$."
      ],
      selfCheck: {
        question: "Why are the $40\\,\\Omega$ and $60\\,\\Omega$ resistors in parallel when $V_2 = 0$?",
        answer: "Because the short circuit connects the right end of the $40\\,\\Omega$ resistor directly to the bottom reference node, placing it across the same two nodes as the $60\\,\\Omega$ resistor."
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/ans-ch5/page-03.jpg",
      title: "Example 17 — Part (a) Finish & Part (b): h11",
      tag: "Solution",
      summary: "Completes circuit (a) using the open-circuit input test ($I_1 = 0$) to find $h_{22}$ and $h_{12}$, assembles the $[h]$ matrix for (a), and begins circuit (b) at $V_2 = 0$ to find $h_{11}$.",
      givens: "Circuit (a) with $I_1 = 0$; circuit (b) ($10\\,\\Omega$ series, $20\\,\\Omega$ shunt) with $V_2 = 0$.",
      formulas: [
        { label: "Part (a) Output Admittance & Reverse Voltage Gain", latex: "h_{22} = \\frac{I_2}{V_2} = \\frac{1}{40 + 60} = 0.01\\,\\text{S}, \\qquad h_{12} = \\frac{V_1}{V_2} = \\frac{60}{100} = 0.6" },
        { label: "Part (a) Hybrid Matrix", latex: "[h] = \\begin{bmatrix} 24 & 0.6 \\\\ -0.6 & 0.01 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Part (a) at I1 = 0: Find h22",
          body: "With port 1 open ($I_1 = 0$), the $40\\,\\Omega$ and $60\\,\\Omega$ resistors are in series as seen from port 2.",
          math: "Z_{\\text{eq}} = 40 + 60 = 100\\,\\Omega \\Rightarrow h_{22} = \\frac{I_2}{V_2} = \\frac{1}{100} = 0.01\\,\\text{S}"
        },
        {
          heading: "Part (a) at I1 = 0: Find h12",
          body: "The open-circuit voltage $V_1$ is the voltage across the $60\\,\\Omega$ resistor, while $V_2 = 100 I_2$.",
          math: "V_1 = 60 I_2 \\Rightarrow h_{12} = \\frac{V_1}{V_2} = \\frac{60 I_2}{100 I_2} = 0.6"
        },
        {
          heading: "Assemble [h] for Part (a)",
          body: "Combine all four parameters into the hybrid matrix. Since $h_{12} = -h_{21} = 0.6$, the network is reciprocal.",
          math: "[h] = \\begin{bmatrix} 24 & 0.6 \\\\ -0.6 & 0.01 \\end{bmatrix}"
        },
        {
          heading: "Part (b) at V2 = 0: Find h11",
          body: "As noted on the page, the $20\\,\\Omega$ shunt resistor is shorted out because it is in parallel with the short circuit ($V_2 = 0$). Only the $10\\,\\Omega$ resistor remains seen from port 1.",
          math: "V_1 = 10 I_1 \\Rightarrow h_{11} = \\frac{V_1}{I_1} = 10\\,\\Omega"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "For passive reciprocal networks, the hybrid parameters satisfy $h_{12} = -h_{21}$. Checking this is a fast way to catch sign mistakes."
      ],
      selfCheck: {
        question: "In circuit (b), what happens to the $20\\,\\Omega$ resistor when port 2 is shorted?",
        answer: "It is completely bypassed (shorted out) since it is directly in parallel with the short circuit, so zero current flows through it."
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/ans-ch5/page-04.jpg",
      title: "Example 17 — Part (b) Finish: h21, h22, h12 & Matrix",
      tag: "Solution",
      summary: "Finishes circuit (b) of Example 17 by finding $h_{21}$ from the short-circuit test, then $h_{22}$ and $h_{12}$ from the open-circuit test ($I_1 = 0$), and writes the final $[h]$ matrix.",
      givens: "Circuit (b): series $10\\,\\Omega$ resistor and shunt $20\\,\\Omega$ resistor at port 2.",
      formulas: [
        { label: "Part (b) Hybrid Matrix", latex: "[h] = \\begin{bmatrix} 10 & 1 \\\\ -1 & 0.05 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Find h21 (at V2 = 0)",
          body: "With the $20\\,\\Omega$ resistor shorted out, all of $I_1$ flows straight through the $10\\,\\Omega$ resistor and out of port 2, so $I_2 = -I_1$.",
          math: "I_2 = -I_1 \\Rightarrow h_{21} = \\frac{I_2}{I_1} = -1"
        },
        {
          heading: "Find h22 (at I1 = 0)",
          body: "When port 1 is open, no current flows through the $10\\,\\Omega$ resistor, so port 2 sees only the $20\\,\\Omega$ resistor.",
          math: "V_2 = 20 I_2 \\Rightarrow h_{22} = \\frac{I_2}{V_2} = \\frac{1}{20} = 0.05\\,\\text{S}"
        },
        {
          heading: "Find h12 (at I1 = 0)",
          body: "Because there is zero current and therefore zero voltage drop across the $10\\,\\Omega$ resistor, $V_1 = V_2$.",
          math: "V_1 = V_2 \\Rightarrow h_{12} = \\frac{V_1}{V_2} = 1"
        },
        {
          heading: "Write the Final [h] Matrix",
          body: "Again, check reciprocity: $h_{12} = -h_{21} = 1$, confirming the answer is consistent.",
          math: "[h] = \\begin{bmatrix} 10 & 1 \\\\ -1 & 0.05 \\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "When $I_1 = 0$, the series $10\\,\\Omega$ resistor carries zero current so it does NOT affect $h_{12}$ or $h_{22}$."
      ],
      selfCheck: {
        question: "Does the $10\\,\\Omega$ series resistor affect $h_{22}$?",
        answer: "No, because at $I_1 = 0$ port 1 is open, so the $10\\,\\Omega$ resistor is floating and carries no current."
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/ans-ch5/page-05.jpg",
      title: "Example 18 — Problem Statement & KCL Setup (V2 = 0)",
      tag: "Solution",
      summary: "States Example 18 (finding the $h$-parameters of a circuit containing a dependent current source $4I_1$), draws both test circuits (a) and (b), and sets up the nodal KCL equations for the short-circuit test ($V_2 = 0$).",
      givens: "Top branch: $1\\,\\Omega$ (port 1 to node $V_3$), $2\\,\\Omega$ ($V_3$ to node $V_4$), $1\\,\\Omega$ ($V_4$ to port 2). Shunt branch at $V_3$: $2\\,\\Omega$. Dependent current source at $V_4$: $4I_1$ directed upward into node $V_4$.",
      formulas: [
        { label: "Node (1) KCL (V3)", latex: "I_1 = \\frac{V_3}{2} + \\frac{V_3 - V_4}{2} \\Rightarrow 2I_1 = 2V_3 - V_4" },
        { label: "Node (2) KCL (V4)", latex: "\\frac{V_3 - V_4}{2} + 4I_1 + \\frac{0 - V_4}{1} = 0" }
      ],
      steps: [
        {
          heading: "Identify Both Test Circuits",
          body: "Circuit (a) sets $V_2 = 0$ with an input current source $I_1$ to find $h_{11}$ and $h_{21}$. Circuit (b) sets $I_1 = 0$ (which turns off the dependent source $4I_1 = 0$!) with an output source $V_2$ to find $h_{12}$ and $h_{22}$.",
          math: "V_1 = h_{11} I_1 + h_{12} V_2, \\quad I_2 = h_{21} I_1 + h_{22} V_2"
        },
        {
          heading: "Apply KCL at Node (1) (V3)",
          body: "Current $I_1$ entering node $V_3$ splits down through the $2\\,\\Omega$ shunt resistor and right through the $2\\,\\Omega$ series resistor.",
          math: "I_1 = \\frac{V_3}{2} + \\frac{V_3 - V_4}{2} \\Rightarrow 2I_1 = 2V_3 - V_4 \\quad (1)"
        },
        {
          heading: "Apply KCL at Node (2) (V4)",
          body: "Sum all currents entering node $V_4$ to zero: from $V_3$, from the dependent source $4I_1$, and from the shorted output branch ($V_2 = 0$).",
          math: "\\frac{V_3 - V_4}{2} + 4I_1 + \\frac{0 - V_4}{1} = 0"
        },
        {
          heading: "Substitute Equation (1) for 4I1",
          body: "Since $2I_1 = 2V_3 - V_4$, multiply by $2$ to get $4I_1 = 2(2V_3 - V_4)$ and substitute into Node (2)'s equation.",
          math: "\\frac{V_3 - V_4}{2} + 2(2V_3 - V_4) - V_4 = 0"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "When $I_1 = 0$ in test circuit (b), the dependent current source $4I_1$ becomes $0$ (an open circuit), making part (b) very simple!",
        "Notice the node label typo in diagram (b): the node at the top of the $2\\,\\Omega$ shunt resistor is labeled $V_1$ instead of a separate node voltage (it is really the internal node voltage, which equals $V_1$ only because $I_1 = 0$ causes zero drop across the left $1\\,\\Omega$ resistor!)."
      ],
      selfCheck: {
        question: "What happens to the dependent current source $4I_1$ during the open-circuit test ($I_1 = 0$)?",
        answer: "Its value becomes $4(0) = 0\\,\\text{A}$, so it acts as an open circuit and can be removed."
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/ans-ch5/page-06.jpg",
      title: "Example 18 — Solving for h21 (V2 = 0)",
      tag: "Solution",
      summary: "Solves the nodal equations from page 5 to relate $V_3$, $V_4$, $I_1$, and $I_2$, writes the input loop KVL equation for $V_1$, and computes $h_{21} = -3.6$.",
      givens: "Equations from page 5 at $V_2 = 0$: $2I_1 = 2V_3 - V_4$ and $\\frac{V_3 - V_4}{2} + 2(2V_3 - V_4) - V_4 = 0$.",
      formulas: [
        { label: "Node Voltage Ratio", latex: "4.5 V_3 = 3.5 V_4 \\Rightarrow V_3 = \\frac{7}{9} V_4" },
        { label: "Forward Current Gain", latex: "h_{21} = \\frac{I_2}{I_1} = -\\frac{18}{5} = -3.6" }
      ],
      steps: [
        {
          heading: "Solve for V3 in Terms of V4",
          body: "Expand and collect $V_3$ and $V_4$ terms from Node (2) KCL.",
          math: "\\frac{V_3}{2} - \\frac{V_4}{2} + 4V_3 - 2V_4 - V_4 = 0 \\Rightarrow 4.5 V_3 = 3.5 V_4 \\Rightarrow V_3 = \\frac{7}{9} V_4 \\quad (2)"
        },
        {
          heading: "Write Loop 1 KVL for V1",
          body: "Going around the input loop gives the voltage across port 1 in terms of $I_1$ and $V_3$.",
          math: "V_1 = I_1(1) + V_3 = I_1 + V_3 \\quad (3)"
        },
        {
          heading: "Express I1 and I2 in Terms of V4",
          body: "Substitute Eq. (2) into Eq. (1) to express $I_1$, and use Ohm's law on the output $1\\,\\Omega$ resistor to express $I_2$.",
          math: "2I_1 = 2\\left(\\frac{7}{9}V_4\\right) - V_4 = \\frac{5}{9}V_4 \\Rightarrow I_1 = \\frac{5}{18}V_4 \\quad (4), \\qquad I_2 = \\frac{-V_4}{1} \\quad (5)"
        },
        {
          heading: "Compute h21",
          body: "Combine Eqs. (4) and (5) to eliminate $V_4$ and obtain the short-circuit forward current gain.",
          math: "I_1 = -\\frac{5}{18} I_2 \\Rightarrow h_{21} = \\frac{I_2}{I_1} = -\\frac{18}{5} = -3.6"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Double-check the fraction arithmetic: $\\frac{14}{9} - 1 = \\frac{5}{9}$, then divide by $2$ to get $I_1 = \\frac{5}{18} V_4$."
      ],
      selfCheck: {
        question: "If $I_1 = \\frac{5}{18} V_4$ and $I_2 = -V_4$, what is the exact fraction for $h_{21}$?",
        answer: "$h_{21} = I_2/I_1 = -18/5 = -3.6$."
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/ans-ch5/page-07.jpg",
      title: "Example 18 — h11, Open-Circuit Test (I1 = 0) & Final Matrix",
      tag: "Solution",
      summary: "Completes Example 18 by computing $h_{11} = 3.8\\,\\Omega$ from Eq. (3), then solving the simplified open-circuit test ($I_1 = 0$) for $h_{22} = 0.2\\,\\text{S}$ and $h_{12} = 0.4$, and presenting the final $[h]$ matrix.",
      givens: "From page 6: $V_1 = I_1 + V_3$, $V_3 = \\frac{7}{9}V_4$, and $V_4 = \\frac{18}{5}I_1$. For $I_1 = 0$, the dependent source $4I_1 = 0$ is open-circuited.",
      formulas: [
        { label: "Short-Circuit Input Impedance", latex: "h_{11} = \\frac{V_1}{I_1} = 1 + \\frac{7}{9} \\times \\frac{18}{5} = \\frac{19}{5} = 3.8\\,\\Omega" },
        { label: "Final Hybrid Matrix", latex: "[h] = \\begin{bmatrix} 3.8 & 0.4 \\\\ -3.6 & 0.2 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Compute h11 from Eq. (3)",
          body: "Substitute $V_3 = \\frac{7}{9}V_4 = \\frac{7}{9} \\cdot \\frac{18}{5}I_1 = \\frac{14}{5}I_1$ into $V_1 = I_1 + V_3$.",
          math: "V_1 = I_1 + \\frac{14}{5}I_1 = \\frac{19}{5}I_1 \\Rightarrow h_{11} = \\frac{V_1}{I_1} = 3.8\\,\\Omega"
        },
        {
          heading: "At I1 = 0: Find h22",
          body: "With $I_1 = 0$, the dependent source $4I_1 = 0$ opens. Port 2 sees $1\\,\\Omega + 2\\,\\Omega + 2\\,\\Omega = 5\\,\\Omega$ in series.",
          math: "V_2 = I_2(1 + 2 + 2) = 5 I_2 \\Rightarrow h_{22} = \\frac{I_2}{V_2} = \\frac{1}{5} = 0.2\\,\\text{S}"
        },
        {
          heading: "At I1 = 0: Find h12",
          body: "Since no current flows through the left $1\\,\\Omega$ resistor, $V_1$ equals the voltage across the $2\\,\\Omega$ shunt resistor.",
          math: "V_1 = 2 I_2 \\Rightarrow h_{12} = \\frac{V_1}{V_2} = \\frac{2 I_2}{5 I_2} = 0.4"
        },
        {
          heading: "Assemble the Final [h] Matrix",
          body: "Notice $h_{12} = 0.4 \\neq -h_{21} = 3.6$. The network is non-reciprocal because it contains a dependent current source.",
          math: "[h] = \\begin{bmatrix} 3.8 & 0.4 \\\\ -3.6 & 0.2 \\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "ERRATUM (handwritten): In the circled equation for $h_{22}$, the denominator is written as $I_2 / V_1$ instead of $I_2 / V_2$. The line above ($V_2 = I_2(1+2+2)$) and the final value $0.2\\,\\text{S}$ are correct.",
        "ERRATUM (handwritten): In the circled equation for $h_{12}$, the fraction is written as $\\frac{2I_1}{5I_1}$ instead of $\\frac{2I_2}{5I_2}$. The canceled ratio and final value $0.4$ are correct."
      ],
      selfCheck: {
        question: "Why does $h_{12} \\neq -h_{21}$ in Example 18?",
        answer: "Because the circuit contains a dependent current source ($4I_1$), making it non-reciprocal."
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/ans-ch5/page-08.jpg",
      title: "Transmission (ABCD) Parameters — Theory & Definitions",
      tag: "Theory",
      summary: "Introduces the transmission ($ABCD$ / $t$) parameters for a linear two-port network, showing the matrix equation, the open-circuit ($I_2 = 0$) and short-circuit ($V_2 = 0$) test setups, and the physical meaning of each parameter.",
      givens: "Linear two-port network relating input variables $(V_1, I_1)$ to output variables $(V_2, -I_2)$, where $-I_2$ is the current leaving port 2.",
      formulas: [
        { label: "Transmission Parameter Equations", latex: "\\begin{bmatrix} V_1 \\\\ I_1 \\end{bmatrix} = \\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} \\begin{bmatrix} V_2 \\\\ -I_2 \\end{bmatrix}" },
        { label: "Open-Circuit Output Test (I2 = 0)", latex: "A = \\left.\\frac{V_1}{V_2}\\right|_{I_2=0}, \\qquad C = \\left.\\frac{I_1}{V_2}\\right|_{I_2=0}" },
        { label: "Short-Circuit Output Test (V2 = 0)", latex: "B = \\left.-\\frac{V_1}{I_2}\\right|_{V_2=0}, \\qquad D = \\left.-\\frac{I_1}{I_2}\\right|_{V_2=0}" }
      ],
      steps: [
        {
          heading: "Write the ABCD Matrix Equation",
          body: "Transmission parameters express the input port variables directly in terms of the output port variables using $-I_2$ (current leaving port 2).",
          math: "V_1 = A V_2 - B I_2, \\quad I_1 = C V_2 - D I_2"
        },
        {
          heading: "Open-Circuit Output Test (I2 = 0)",
          body: "Leave port 2 open so $I_2 = 0$, which directly yields $A$ (open-circuit voltage ratio) and $C$ (open-circuit transfer admittance).",
          math: "A = \\frac{V_1}{V_2}, \\quad C = \\frac{I_1}{V_2}"
        },
        {
          heading: "Short-Circuit Output Test (V2 = 0)",
          body: "Short port 2 so $V_2 = 0$, which directly yields $B$ (negative short-circuit transfer impedance) and $D$ (negative short-circuit current ratio).",
          math: "B = -\\frac{V_1}{I_2}, \\quad D = -\\frac{I_1}{I_2}"
        },
        {
          heading: "Reciprocity Condition",
          body: "For a reciprocal (e.g., purely passive) two-port network, the determinant of the transmission matrix equals unity.",
          math: "AD - BC = 1 \\; (\\text{reciprocal networks only})"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "ERRATUM (handwritten): Under 'at $V_2 = 0$' AND inside the bottom-right circuit diagram, the author wrote $B = -\\frac{V_1}{I_1}$ instead of the correct $B = -\\frac{V_1}{I_2}$. Always divide by $I_2$ (not $I_1$) for $B$!",
        "The circled condition $AD - BC = 1$ holds only for reciprocal networks. Circuits with dependent sources (such as Example 22) generally have $AD - BC \\neq 1$."
      ],
      selfCheck: {
        question: "What is the correct formula for transmission parameter $B$ when $V_2 = 0$?",
        answer: "$B = -V_1 / I_2$ (negative short-circuit transfer impedance), with unit $\\Omega$."
      }
    },
    {
      pageNumber: 9,
      image: "assets/pages/ans-ch5/page-09.jpg",
      title: "Example 21 — Series Z & Shunt Y: Part (a) at I2 = 0",
      tag: "Solution",
      summary: "Presents Example 21 (finding the $ABCD$ parameters of a single series impedance $Z$ and a single shunt admittance $Y$) and solves the open-circuit test ($I_2 = 0$) for circuit (a) to get $A = 1$ and $C = 0$.",
      givens: "Circuit (a): single series impedance $Z$. Circuit (b): single shunt admittance $Y$.",
      formulas: [
        { label: "Open-Circuit Parameters for Series Z", latex: "A = \\frac{V_1}{V_2} = 1, \\qquad C = \\frac{I_1}{V_2} = 0" }
      ],
      steps: [
        {
          heading: "Write the Defining Equations",
          body: "Use the standard $ABCD$ equations and draw all four test circuits (a)–(d) for both networks.",
          math: "V_1 = A V_2 - B I_2, \\quad I_1 = C V_2 - D I_2"
        },
        {
          heading: "Part (a) at I2 = 0: Currents & Voltages",
          body: "With port 2 open, no current can flow through the series impedance $Z$, so $I_1 = I_2 = 0$. The voltage drop across $Z$ is zero, so $V_1 - V_2 = 0 \\Rightarrow V_2 = V_1$.",
          math: "I_1 = I_2 = 0, \\quad V_1 - V_2 = I_1 Z = 0 \\Rightarrow V_2 = V_1"
        },
        {
          heading: "Compute A and C",
          body: "Substitute $V_2 = V_1$ and $I_1 = 0$ into the open-circuit definitions.",
          math: "A = \\frac{V_1}{V_2} = 1, \\quad C = \\frac{I_1}{V_2} = \\frac{0}{V_2} = 0"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "ERRATUM (handwritten): The line written as $V_1 = I_1 * Z = 0$ is sloppy notation—it actually means the voltage DROP across $Z$ is $V_1 - V_2 = I_1 Z = 0$, NOT that $V_1 = 0$! Two lines later, the author correctly states $V_2 = V_1$."
      ],
      selfCheck: {
        question: "Why is $C = 0$ for a series impedance $Z$?",
        answer: "Because when port 2 is open ($I_2 = 0$), the input current $I_1$ must also be zero, so $C = I_1/V_2 = 0$."
      }
    },
    {
      pageNumber: 10,
      image: "assets/pages/ans-ch5/page-10.jpg",
      title: "Example 21 — Part (a) Finish & Part (b) at I2 = 0",
      tag: "Solution",
      summary: "Completes circuit (a) by finding $B = Z$ and $D = 1$ at $V_2 = 0$ to assemble the series-$Z$ transmission matrix, then solves the open-circuit test ($I_2 = 0$) for circuit (b) (shunt $Y$) to obtain $A = 1$ and $C = Y$.",
      givens: "Circuit (a) at $V_2 = 0$; circuit (b) (shunt admittance $Y$) at $I_2 = 0$.",
      formulas: [
        { label: "Series Impedance ABCD Matrix", latex: "\\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} = \\begin{bmatrix} 1 & Z \\\\ 0 & 1 \\end{bmatrix}" },
        { label: "Part (b) Open-Circuit Parameters", latex: "A = 1, \\qquad C = Y" }
      ],
      steps: [
        {
          heading: "Part (a) at V2 = 0: Find B and D",
          body: "With port 2 shorted, $I_1 = -I_2$ and $V_1 = I_1 Z$. Substitute directly into the definitions of $B$ and $D$.",
          math: "B = -\\frac{V_1}{I_2} = -\\frac{I_1 Z}{-I_1} = Z, \\qquad D = -\\frac{I_1}{I_2} = 1"
        },
        {
          heading: "Assemble the Series-Z Matrix",
          body: "Check reciprocity: $AD - BC = (1)(1) - (Z)(0) = 1$.",
          math: "\\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} = \\begin{bmatrix} 1 & Z \\\\ 0 & 1 \\end{bmatrix}"
        },
        {
          heading: "Part (b) at I2 = 0: Find A",
          body: "Ports 1 and 2 are directly connected in parallel with the shunt admittance $Y$, so $V_1 = V_2$.",
          math: "V_1 = V_2 \\Rightarrow A = \\frac{V_1}{V_2} = 1"
        },
        {
          heading: "Part (b) at I2 = 0: Find C",
          body: "All of $I_1$ flows through $Y$, so $I_1 = Y V_1$ (equivalently $V_1 = I_1 Z = I_1 / Y$).",
          math: "C = \\frac{I_1}{V_2} = \\frac{V_1 Y}{V_1} = Y"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "ERRATUM (handwritten): Under part (b) the author wrote $V_1 = I_1 * YZ$ next to $Z = 1/Y$. That is a typo; the correct Ohm's law relation is $V_1 = I_1 Z = I_1 / Y$ (so $I_1 = V_1 Y$). The final circled result $C = Y$ is correct."
      ],
      selfCheck: {
        question: "What is the determinant $AD - BC$ for the series impedance matrix $\\begin{bmatrix}1 & Z \\\\ 0 & 1\\end{bmatrix}$?",
        answer: "$1(1) - Z(0) = 1$, so it is reciprocal."
      }
    },
    {
      pageNumber: 11,
      image: "assets/pages/ans-ch5/page-11.jpg",
      title: "Example 21 — Part (b) Finish: Shunt-Y ABCD Matrix",
      tag: "Solution",
      summary: "Completes circuit (b) of Example 21 using the short-circuit test ($V_2 = 0$) to find $B = 0$ and $D = 1$, and writes the final transmission matrix for a shunt admittance $Y$.",
      givens: "Circuit (b): single shunt admittance $Y$ with port 2 short-circuited ($V_2 = 0$).",
      formulas: [
        { label: "Shunt Admittance ABCD Matrix", latex: "\\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ Y & 1 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Apply the Short-Circuit Condition (V2 = 0)",
          body: "Because port 1 is in parallel with port 2, shorting port 2 forces $V_1 = V_2 = 0$ and shunts all current past $Y$, so $I_2 = -I_1$.",
          math: "V_1 = V_2 = 0, \\quad I_2 = -I_1"
        },
        {
          heading: "Compute B and D",
          body: "Substitute directly into the short-circuit transmission parameter definitions.",
          math: "B = -\\frac{V_1}{I_2} = 0, \\qquad D = -\\frac{I_1}{I_2} = 1"
        },
        {
          heading: "Write the Final Shunt-Y Matrix",
          body: "Check reciprocity: $AD - BC = (1)(1) - (0)(Y) = 1$. These two matrices (series $Z$ and shunt $Y$) are the fundamental building blocks for cascading ladder networks!",
          math: "\\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ Y & 1 \\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Memorize both building-block matrices: series $Z$ has $Z$ in the upper-right ($B$), while shunt $Y$ has $Y$ in the lower-left ($C$)."
      ],
      selfCheck: {
        question: "Why is $B = 0$ for a shunt admittance $Y$?",
        answer: "When port 2 is shorted ($V_2 = 0$), the shunt element is also shorted, forcing $V_1 = 0$ and hence $B = -V_1/I_2 = 0$."
      }
    },
    {
      pageNumber: 12,
      image: "assets/pages/ans-ch5/page-12.jpg",
      title: "Example 22 — Problem Statement & KCL Setup (I2 = 0)",
      tag: "Solution",
      summary: "States Example 22 (finding the $ABCD$ parameters of a T-network with a dependent current source $4I_x$), draws test circuits (a) and (b), and sets up the nodal KCL equations for the open-circuit test ($I_2 = 0$).",
      givens: "Series $1\\,\\Omega$ (port 1 to node 1), shunt $2\\,\\Omega$ at node 1 with $I_x$ flowing downward ($I_x = V_o/2$), series $1\\,\\Omega$ (node 1 to node 2), and dependent current source $4I_x$ flowing upward into node 2.",
      formulas: [
        { label: "Node (1) KCL (I2 = 0)", latex: "I_1 = \\frac{V_o}{2} + \\frac{V_o - V_2}{1} = \\frac{3}{2}V_o - V_2" },
        { label: "Node (2) KCL (I2 = 0)", latex: "\\frac{V_o - V_2}{1} = -4I_x, \\qquad I_x = \\frac{V_o}{2} \\Rightarrow V_o - V_2 = -2V_o" }
      ],
      steps: [
        {
          heading: "Write Defining Equations & Draw Test Circuits",
          body: "Set up test circuit (a) with $I_2 = 0$ to find $A$ and $C$, and test circuit (b) with $V_2 = 0$ to find $B$ and $D$.",
          math: "V_1 = A V_2 - B I_2, \\quad I_1 = C V_2 - D I_2"
        },
        {
          heading: "Apply KCL at Node (1) (at I2 = 0)",
          body: "Express the current $I_1$ leaving port 1 as the sum of currents through the $2\\,\\Omega$ shunt resistor and the right $1\\,\\Omega$ resistor.",
          math: "I_1 = \\frac{V_o}{2} + \\frac{V_o - V_2}{1} = \\frac{3}{2}V_o - V_2 \\quad (1)"
        },
        {
          heading: "Apply KCL at Node (2) (at I2 = 0)",
          body: "With $I_2 = 0$, the entire current $4I_x$ from the dependent source flows left through the $1\\,\\Omega$ resistor into node 1.",
          math: "\\frac{V_o - V_2}{1} = -4I_x, \\quad I_x = \\frac{V_o}{2} \\Rightarrow V_o - V_2 = -2V_o"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Ignore the faint crossed-out pencil scratch work at the bottom right of this page—it was an alternate attempt for $V_2 = 0$ that even had a wrong denominator ($B = -V_1/I_1$ instead of $-V_1/I_2$) and a sign correction on $I_2$. Follow the clean ink solution on pages 13–14 instead!"
      ],
      selfCheck: {
        question: "From $V_o - V_2 = -2V_o$, what is $V_2$ in terms of $V_o$?",
        answer: "$V_2 = V_o + 2V_o = 3V_o$."
      }
    },
    {
      pageNumber: 13,
      image: "assets/pages/ans-ch5/page-13.jpg",
      title: "Example 22 — Solving for A & C, Starting V2 = 0",
      tag: "Solution",
      summary: "Continues Example 22 to find $A = -1/6 \\approx -0.1667$ and $C = -0.5\\,\\text{S}$ from the open-circuit test, then starts the short-circuit test ($V_2 = 0$) with KCL at node (1).",
      givens: "From page 12 at $I_2 = 0$: $I_1 = \\frac{3}{2}V_o - V_2$ and $V_o - V_2 = -2V_o$.",
      formulas: [
        { label: "Open-Circuit Parameters (I2 = 0)", latex: "A = \\frac{V_1}{V_2} = -\\frac{1}{6} \\approx -0.1667, \\qquad C = \\frac{I_1}{V_2} = -0.5\\,\\text{S}" }
      ],
      steps: [
        {
          heading: "Solve for V2 and Relate I1 to V2",
          body: "From $V_o - V_2 = -2V_o$, we get $V_2 = 3V_o$ (Eq. 2). Substitute $V_o = V_2/3$ into Eq. (1).",
          math: "V_2 = 3V_o \\Rightarrow I_1 = \\frac{3}{2}\\left(\\frac{V_2}{3}\\right) - V_2 = -\\frac{V_2}{2} \\; (V_2 = -2I_1)"
        },
        {
          heading: "Apply Loop (1) KVL for V1",
          body: "Write KVL around the input loop and substitute $V_o = V_2/3 = (-2I_1)/3$.",
          math: "-V_1 + I_1(1) + V_o = 0 \\Rightarrow V_1 = I_1 + \\frac{1}{3}(-2I_1) = \\frac{1}{3}I_1"
        },
        {
          heading: "Compute A and C",
          body: "Divide $V_1$ and $I_1$ by $V_2 = -2I_1$.",
          math: "A = \\frac{V_1}{V_2} = \\frac{\\frac{1}{3}I_1}{-2I_1} = -\\frac{1}{6} \\approx -0.166, \\qquad C = \\frac{I_1}{V_2} = -0.5\\,\\text{S}"
        },
        {
          heading: "Start Short-Circuit Test (V2 = 0): Node (1) KCL",
          body: "With port 2 shorted ($V_2 = 0$), write KCL at node (1) leaving to the right and downward.",
          math: "I_1 = \\frac{V_o - 0}{1} + \\frac{V_o}{2}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note on rounding: the exact value of $A$ is $-1/6 = -0.1666\\ldots$; the handwritten solution truncates it to $-0.166$ instead of rounding to $-0.167$."
      ],
      selfCheck: {
        question: "Why is $A$ negative here ($-1/6$) when a purely passive ladder network normally has positive $A$?",
        answer: "Because the dependent current source $4I_x$ pushes current into node 2, reversing the voltage polarity ratio between $V_1$ and $V_2$."
      }
    },
    {
      pageNumber: 14,
      image: "assets/pages/ans-ch5/page-14.jpg",
      title: "Example 22 — Solving for B & D & Final ABCD Matrix",
      tag: "Solution",
      summary: "Completes Example 22 by finding $I_1$, $V_1$, and $I_2$ in terms of $V_o$ at $V_2 = 0$, computing $B = 5/6 \\approx 0.833\\,\\Omega$ and $D = 0.5$, and assembling the final transmission matrix.",
      givens: "Test circuit (b) at $V_2 = 0$, with $I_1 = \\frac{V_o}{1} + \\frac{V_o}{2}$ from page 13.",
      formulas: [
        { label: "Short-Circuit Parameters (V2 = 0)", latex: "B = -\\frac{V_1}{I_2} = \\frac{2.5}{3} = \\frac{5}{6} \\approx 0.833\\,\\Omega, \\qquad D = -\\frac{I_1}{I_2} = \\frac{3/2}{3} = 0.5" },
        { label: "Final ABCD Matrix", latex: "\\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} = \\begin{bmatrix} -0.166 & 0.833 \\\\ -0.5 & 0.5 \\end{bmatrix}" }
      ],
      steps: [
        {
          heading: "Express I1 and V1 in Terms of Vo",
          body: "Simplify Node (1) KCL to get Eq. (3), then apply Loop (1) KVL to get Eq. (4).",
          math: "I_1 = \\frac{3}{2}V_o \\; (3), \\qquad V_1 = I_1 + V_o = \\frac{3}{2}V_o + V_o = 2.5V_o \\; (4)"
        },
        {
          heading: "Apply KCL at Node (2) to Find I2",
          body: "With $V_2 = 0$ and $I_x = V_o/2$, sum the currents entering node (2) to zero.",
          math: "\\frac{V_o - 0}{1} + 4\\left(\\frac{V_o}{2}\\right) + I_2 = 0 \\Rightarrow I_2 = -3V_o \\; (5)"
        },
        {
          heading: "Compute B and D",
          body: "Use the negative-sign definitions of $B$ and $D$ and cancel $V_o$.",
          math: "B = -\\frac{V_1}{I_2} = -\\frac{2.5V_o}{-3V_o} = \\frac{5}{6} \\approx 0.833\\,\\Omega, \\qquad D = -\\frac{I_1}{I_2} = -\\frac{3/2}{-3} = 0.5"
        },
        {
          heading: "Assemble the Final Matrix & Check Reciprocity",
          body: "Using exact fractions, $AD - BC = (-\\frac{1}{6})(\\frac{1}{2}) - (\\frac{5}{6})(-\\frac{1}{2}) = \\frac{1}{3} \\neq 1$, confirming the network is non-reciprocal due to the dependent source $4I_x$.",
          math: "\\begin{bmatrix} A & B \\\\ C & D \\end{bmatrix} = \\begin{bmatrix} -0.166 & 0.833 \\\\ -0.5 & 0.5 \\end{bmatrix}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Always double-check whether $AD - BC = 1$ should hold: for Example 22, $AD - BC = 1/3 \\neq 1$ because of the dependent source $4I_x$. Do NOT assume $AD - BC = 1$ when dependent sources are present!"
      ],
      selfCheck: {
        question: "What is the exact value of $AD - BC$ for Example 22?",
        answer: "$(-1/6)(1/2) - (5/6)(-1/2) = -1/12 + 5/12 = 4/12 = 1/3$."
      }
    }
  ]
};
