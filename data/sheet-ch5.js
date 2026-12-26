window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sheet-ch5"] = {
  id: "sheet-ch5",
  title: "Sheet Ch 5 — Two-Port Networks (Problems 5.1–5.10)",
  totalPages: 4,
  imagePrefix: "assets/pages/sheet-ch5/",
  questionIndex: [
    { label: "Problem 5.1 — z parameters (Fig. 1 resistive ladder)", pages: [1], sheetRef: "Sheet Ch 5, p. 160" },
    { label: "Problem 5.2 — z parameters (Fig. 2 RLC Pi-network)", pages: [1], sheetRef: "Sheet Ch 5, p. 160" },
    { label: "Problem 5.3 — z parameters (Fig. 3 dependent source)", pages: [1], sheetRef: "Sheet Ch 5, p. 160" },
    { label: "Problem 5.4 — Average power in loaded two-port (Fig. 4)", pages: [2], sheetRef: "Sheet Ch 5, p. 161" },
    { label: "Problem 5.5 — y parameters (Fig. 5 resistive ladder)", pages: [2], sheetRef: "Sheet Ch 5, p. 161" },
    { label: "Problem 5.6 — y-parameter equivalent circuit (Fig. 6)", pages: [2], sheetRef: "Sheet Ch 5, p. 161" },
    { label: "Problem 5.7 — h parameters (Fig. 7a & 7b L-networks)", pages: [3], sheetRef: "Sheet Ch 5, p. 162" },
    { label: "Problem 5.8 — h parameters (Fig. 8 dependent source)", pages: [3], sheetRef: "Sheet Ch 5, p. 162" },
    { label: "Problem 5.9 — ABCD parameters (Fig. 9a series Z & 9b shunt Y)", pages: [3], sheetRef: "Sheet Ch 5, p. 162" },
    { label: "Problem 5.10 — ABCD parameters (Fig. 10 dependent source)", pages: [4], sheetRef: "Sheet Ch 5, p. 163" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sheet-ch5/page-01.jpg",
      title: "Problems 5.1–5.3 — Impedance (z) Parameters",
      tag: "Problem Set",
      summary: "Three two-port network problems focused on finding open-circuit impedance (z) parameters: a passive resistive ladder (Fig. 1), a complex RLC Pi-network (Fig. 2), and a non-reciprocal circuit with a voltage-controlled current source (Fig. 3).",
      givens: "P5.1 (Fig. 1): Series 1 Ω, shunt 6 Ω, series 4 Ω, shunt 2 Ω. P5.2 (Fig. 2): Shunt 12 Ω at port 1, series j10 Ω, shunt -j5 Ω at port 2. P5.3 (Fig. 3): Series 10 Ω, downward VCCS 0.5V₂, series 20 Ω, shunt 30 Ω at port 2.",
      formulas: [
        { label: "z-parameter defining equations", latex: "V_1 = z_{11} I_1 + z_{12} I_2, \\quad V_2 = z_{21} I_1 + z_{22} I_2" },
        { label: "Open-circuit port 2 (I₂ = 0)", latex: "z_{11} = \\left.\\frac{V_1}{I_1}\\right|_{I_2=0}, \\quad z_{21} = \\left.\\frac{V_2}{I_1}\\right|_{I_2=0}" },
        { label: "Open-circuit port 1 (I₁ = 0)", latex: "z_{12} = \\left.\\frac{V_1}{I_2}\\right|_{I_1=0}, \\quad z_{22} = \\left.\\frac{V_2}{I_2}\\right|_{I_1=0}" },
        { label: "Reciprocity check (passive networks)", latex: "z_{12} = z_{21}" }
      ],
      steps: [
        {
          heading: "Problem 5.1 (Fig. 1) — Open-circuit port 2 (I₂ = 0)",
          body: "With port 2 open-circuited, the 4 Ω and 2 Ω resistors are in series (6 Ω), in parallel with the 6 Ω shunt resistor (6 || 6 = 3 Ω). Adding the input 1 Ω gives z₁₁. By current division, half of I₁ flows through the 4 Ω and 2 Ω branch, producing V₂ = 2(0.5 I₁) = I₁.",
          math: "z_{11} = 1 + (6 \\parallel (4 + 2)) = 1 + 3 = 4\\ \\Omega, \\quad z_{21} = \\frac{V_2}{I_1} = 2 \\cdot \\frac{6}{6 + 6} = 1\\ \\Omega"
        },
        {
          heading: "Problem 5.1 (Fig. 1) — Open-circuit port 1 (I₁ = 0)",
          body: "With port 1 open-circuited, the 1 Ω resistor carries zero current. Looking into port 2, the 2 Ω shunt is in parallel with (4 + 6) = 10 Ω. By voltage division, V₁ = (6/10) V₂ = 0.6 V₂. Substituting V₂ = z₂₂ I₂ gives z₁₂ = 1 Ω, confirming reciprocity (z₁₂ = z₂₁).",
          math: "z_{22} = 2 \\parallel (4 + 6) = \\frac{20}{12} = \\frac{5}{3}\\ \\Omega, \\quad z_{12} = \\frac{6}{10} z_{22} = \\frac{3}{5} \\cdot \\frac{5}{3} = 1\\ \\Omega \\implies \\mathbf{Z} = \\begin{bmatrix} 4 & 1 \\\\ 1 & 5/3 \\end{bmatrix}\\ \\Omega"
        },
        {
          heading: "Problem 5.2 (Fig. 2) — Open-circuit port 2 (I₂ = 0)",
          body: "For the Pi-network with Zₐ = 12 Ω, Z_b = j10 Ω, and Z_c = -j5 Ω, open-circuiting port 2 places (j10 - j5) = j5 Ω in parallel with 12 Ω. By voltage division, V₂ = (-j5 / j5) V₁ = -V₁, so z₂₁ = -z₁₁.",
          math: "z_{11} = 12 \\parallel (j10 - j5) = \\frac{j60}{12 + j5} = \\frac{300 + j720}{169} \\approx 1.775 + j4.260\\ \\Omega, \\quad z_{21} = -z_{11} \\approx -1.775 - j4.260\\ \\Omega"
        },
        {
          heading: "Problem 5.2 (Fig. 2) — Open-circuit port 1 (I₁ = 0)",
          body: "With port 1 open-circuited, -j5 Ω is in parallel with (12 + j10) Ω. Rationalize the denominator by multiplying top and bottom by (12 - j5). By reciprocity of this passive RLC network, z₁₂ = z₂₁.",
          math: "z_{22} = (-j5) \\parallel (12 + j10) = \\frac{50 - j60}{12 + j5} = \\frac{300 - j970}{169} \\approx 1.775 - j5.740\\ \\Omega, \\quad z_{12} = z_{21} = -\\frac{300 + j720}{169}\\ \\Omega"
        },
        {
          heading: "Problem 5.3 (Fig. 3) — KCL at node a for V₂ (z₂₁ and z₂₂)",
          body: "Let Vₐ be the node above the 0.5V₂ dependent current source. At port 2, the current flowing left through the 20 Ω resistor is I_← = I₂ - V₂/30. Writing KCL at node a gives I₁ + I_← = 0.5V₂, which solves directly for V₂ in terms of I₁ and I₂.",
          math: "I_1 + I_2 - \\frac{V_2}{30} = 0.5 V_2 \\implies I_1 + I_2 = \\frac{8}{15} V_2 \\implies V_2 = 1.875 I_1 + 1.875 I_2 \\quad (z_{21} = z_{22} = 1.875\\ \\Omega)"
        },
        {
          heading: "Problem 5.3 (Fig. 3) — KVL for V₁ (z₁₁ and z₁₂)",
          body: "Since I_← flows from port 2 to node a, the node voltage is Vₐ = V₂ - 20 I_← = V₂ - 20(I₂ - V₂/30) = (5/3)V₂ - 20I₂. Adding the drop across the 10 Ω resistor gives V₁. Substituting V₂ = 1.875(I₁ + I₂) yields z₁₁ and z₁₂.",
          math: "V_1 = 10 I_1 - 20 I_2 + \\frac{5}{3} V_2 = 13.125 I_1 - 16.875 I_2 \\implies \\mathbf{Z} = \\begin{bmatrix} 13.125 & -16.875 \\\\ 1.875 & 1.875 \\end{bmatrix}\\ \\Omega"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "In Problem 5.2, Z_b + Z_c = j10 - j5 = +j5 Ω, so the voltage divider ratio (-j5)/(+j5) = -1 makes z₂₁ = -z₁₁. Double-check the negative sign!",
        "In Problem 5.3, watch the sign of Vₐ = V₂ - 20 I_← when I_← is defined from port 2 toward node a. Because of the dependent source 0.5V₂, z₁₂ ≠ z₂₁ (non-reciprocal).",
        "Always check reciprocity (z₁₂ = z₂₁) as a quick sanity check on passive networks like Problems 5.1 and 5.2."
      ],
      selfCheck: {
        question: "Why does Problem 5.3 fail the reciprocity condition z₁₂ = z₂₁, while Problems 5.1 and 5.2 satisfy it?",
        answer: "Problems 5.1 and 5.2 contain only passive linear bilateral elements (R, L, C), so they must be reciprocal (z₁₂ = z₂₁). Problem 5.3 contains a dependent current source (0.5V₂), making the network non-reciprocal."
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sheet-ch5/page-02.jpg",
      title: "Problems 5.4–5.6 — Loaded Two-Port Power & Admittance (y) Parameters",
      tag: "Problem Set",
      summary: "Problem 5.4 applies given z parameters to find the average power delivered to a 100 Ω load from an rms source. Problem 5.5 computes short-circuit admittance (y) parameters of a resistive ladder. Problem 5.6 derives the y-parameter equivalent circuit of a unilateral two-port.",
      givens: "P5.4 (Fig. 4): z₁₁ = 50 Ω, z₁₂ = 30 Ω, z₂₁ = 10 Ω, z₂₂ = 20 Ω; Vs = 120∠0° V rms, Zs = 40 Ω, ZL = 100 Ω. P5.5 (Fig. 5): Series 6 Ω, shunt 6 Ω, series 3 Ω, shunt 3 Ω. P5.6 (Fig. 6): Shunt 5 Ω at port 1, rightward VCCS 0.2V₁, shunt 10 Ω at port 2.",
      formulas: [
        { label: "Terminated two-port KVL equations", latex: "V_1 = V_s - Z_s I_1, \\quad V_2 = -Z_L I_2" },
        { label: "Average power (rms phasors)", latex: "P_L = |I_2|^2 R_L = \\frac{|V_2|^2}{R_L}" },
        { label: "y-parameter defining equations", latex: "I_1 = y_{11} V_1 + y_{12} V_2, \\quad I_2 = y_{21} V_1 + y_{22} V_2" },
        { label: "Short-circuit definitions", latex: "y_{11} = \\left.\\frac{I_1}{V_1}\\right|_{V_2=0}, \\ y_{21} = \\left.\\frac{I_2}{V_1}\\right|_{V_2=0}, \\ y_{12} = \\left.\\frac{I_1}{V_2}\\right|_{V_1=0}, \\ y_{22} = \\left.\\frac{I_2}{V_2}\\right|_{V_1=0}" }
      ],
      steps: [
        {
          heading: "Problem 5.4 (Fig. 4) — Set up terminated two-port equations",
          body: "Substitute the source constraint V₁ = 120 - 40 I₁ and the load constraint V₂ = -100 I₂ into the two z-parameter equations. Notice the negative sign on I₂ because I₂ enters port 2 while load current flows down through the 100 Ω resistor.",
          math: "120 - 40 I_1 = 50 I_1 + 30 I_2 \\implies 3 I_1 + I_2 = 4; \\quad -100 I_2 = 10 I_1 + 20 I_2 \\implies I_1 = -12 I_2"
        },
        {
          heading: "Problem 5.4 (Fig. 4) — Solve for I₂ and average power P",
          body: "Substitute I₁ = -12 I₂ into 3I₁ + I₂ = 4 to obtain I₂ = -4/35 A rms. Since the given source voltage is already in rms (120∠0° V rms), do NOT include a factor of 1/2 in the average power formula.",
          math: "I_2 = -\\frac{4}{35}\\ \\text{A rms} \\approx -0.1143\\ \\text{A rms} \\implies P = |I_2|^2 (100) = \\frac{1600}{1225} = \\frac{64}{49}\\ \\text{W} \\approx 1.306\\ \\text{W}"
        },
        {
          heading: "Problem 5.5 (Fig. 5) — Short-circuit port 2 (V₂ = 0)",
          body: "Shorting port 2 shorts out the rightmost 3 Ω shunt resistor. Looking into port 1, we see 6 Ω + (6 || 3) = 8 Ω, so y₁₁ = 1/8 S. By current division, the current leaving port 2 through the top 3 Ω resistor is (6/9)I₁ = (2/3)I₁; since I₂ enters port 2, I₂ = -(2/3)I₁.",
          math: "y_{11} = \\frac{1}{6 + (6 \\parallel 3)} = \\frac{1}{8}\\ \\text{S}, \\quad y_{21} = -\\frac{6}{6 + 3} y_{11} = -\\frac{2}{3} \\cdot \\frac{1}{8} = -\\frac{1}{12}\\ \\text{S}"
        },
        {
          heading: "Problem 5.5 (Fig. 5) — Short-circuit port 1 (V₁ = 0)",
          body: "Shorting port 1 places the two 6 Ω resistors in parallel (3 Ω), in series with the top 3 Ω (total 6 Ω). In parallel with the port 2 shunt 3 Ω gives Z_in,2 = 3 || 6 = 2 Ω, so y₂₂ = 0.5 S. Current in the top 3 Ω is V₂/6, splitting equally between the two 6 Ω resistors to give I₁ = -V₂/12.",
          math: "y_{22} = \\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}\\ \\text{S}, \\quad y_{12} = -\\frac{1}{12}\\ \\text{S} \\implies \\mathbf{Y} = \\begin{bmatrix} 1/8 & -1/12 \\\\ -1/12 & 1/2 \\end{bmatrix}\\ \\text{S}"
        },
        {
          heading: "Problem 5.6 (Fig. 6) — Write KCL equations for y parameters",
          body: "Apply KCL directly at both top port terminals. At port 1, the 5 Ω shunt draws V₁/5 = 0.2V₁ and the dependent source draws 0.2V₁ to the right, summing to 0.4V₁. At port 2, the 10 Ω shunt draws 0.1V₂ while 0.2V₁ enters from the left.",
          math: "I_1 = 0.2 V_1 + 0.2 V_1 = 0.4 V_1 + 0 V_2, \\quad I_2 = -0.2 V_1 + 0.1 V_2 \\implies \\mathbf{Y} = \\begin{bmatrix} 0.4 & 0 \\\\ -0.2 & 0.1 \\end{bmatrix}\\ \\text{S}"
        },
        {
          heading: "Problem 5.6 (Fig. 6) — Draw the y-parameter equivalent circuit",
          body: "The standard two-port y-parameter model has (y₁₁ || y₁₂V₂) at port 1 and (y₂₂ || y₂₁V₁) at port 2. Since y₁₂ = 0, the port 1 dependent source is an open circuit (omitted), leaving a single 0.4 S (2.5 Ω) conductance. At port 2, place a 0.1 S (10 Ω) conductance in parallel with a dependent current source of 0.2V₁ pointing UP (or -0.2V₁ pointing down).",
          math: "\\text{Port 1: } y_{11} = 0.4\\ \\text{S}\\ (2.5\\ \\Omega), \\quad \\text{Port 2: } y_{22} = 0.1\\ \\text{S}\\ (10\\ \\Omega) \\parallel (0.2 V_1\\ \\uparrow)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Problem 5.4 has a minor print typo: 'are =50, 30,10 and 20 Ω' (stray '=' sign before 50). The values are z₁₁ = 50, z₁₂ = 30, z₂₁ = 10, z₂₂ = 20 Ω.",
        "Because the source in Problem 5.4 is specified as 120∠0° V rms, average power is P = |I₂|² R_L (NOT 0.5 |I₂|² R_L).",
        "In Problem 5.6, the dependent current source direction in the standard y-parameter model points DOWN with value y₂₁V₁ = -0.2V₁, which is identical to pointing UP with value +0.2V₁."
      ],
      selfCheck: {
        question: "In Problem 5.6, why is there no dependent source at port 1 in the y-parameter equivalent circuit?",
        answer: "Because y₁₂ = 0: the port 2 voltage V₂ has no effect on port 1 current I₁ (the two-port is unilateral)."
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sheet-ch5/page-03.jpg",
      title: "Problems 5.7–5.9 — Hybrid (h) & Transmission (ABCD) Parameters",
      tag: "Problem Set",
      summary: "Problem 5.7 finds the hybrid (h) parameters of two simple passive L-networks. Problem 5.8 determines the h parameters of a T-ladder containing a current-controlled current source (4I₁). Problem 5.9 derives the ABCD transmission matrices of a single series impedance Z and a single shunt admittance Y.",
      givens: "P5.7 (Fig. 7): (a) shunt 60 Ω then series 40 Ω; (b) series 10 Ω then shunt 20 Ω. P5.8 (Fig. 8): series 1 Ω, shunt 2 Ω, series 2 Ω, upward CCCS 4I₁, series 1 Ω. P5.9 (Fig. 9): (a) series Z; (b) shunt Y.",
      formulas: [
        { label: "h-parameter defining equations", latex: "V_1 = h_{11} I_1 + h_{12} V_2, \\quad I_2 = h_{21} I_1 + h_{22} V_2" },
        { label: "Hybrid reciprocity condition", latex: "h_{12} = -h_{21}" },
        { label: "Transmission (ABCD) equations", latex: "V_1 = A V_2 - B I_2, \\quad I_1 = C V_2 - D I_2" },
        { label: "ABCD reciprocity condition", latex: "AD - BC = 1" }
      ],
      steps: [
        {
          heading: "Problem 5.7(a) — Inverted-L network (60 Ω shunt, 40 Ω series)",
          body: "Shorting port 2 (V₂ = 0) places 60 Ω || 40 Ω across port 1, giving h₁₁ = 24 Ω and current gain h₂₁ = -60/(60+40) = -0.6. Opening port 1 (I₁ = 0) gives voltage divider h₁₂ = 60/100 = 0.6 and output admittance h₂₂ = 1/(40+60) = 0.01 S.",
          math: "\\mathbf{H}_a = \\begin{bmatrix} 24\\ \\Omega & 0.6 \\\\ -0.6 & 0.01\\ \\text{S} \\end{bmatrix} \\quad (h_{12} = -h_{21}\\ \\checkmark)"
        },
        {
          heading: "Problem 5.7(b) — L network (10 Ω series, 20 Ω shunt)",
          body: "Shorting port 2 (V₂ = 0) shorts out the 20 Ω resistor, leaving h₁₁ = 10 Ω and I₂ = -I₁ (h₂₁ = -1). Opening port 1 (I₁ = 0) means zero drop across 10 Ω, so V₁ = V₂ (h₁₂ = 1) and h₂₂ = 1/20 = 0.05 S.",
          math: "\\mathbf{H}_b = \\begin{bmatrix} 10\\ \\Omega & 1 \\\\ -1 & 0.05\\ \\text{S} \\end{bmatrix} \\quad (h_{12} = -h_{21}\\ \\checkmark)"
        },
        {
          heading: "Problem 5.8 (Fig. 8) — Short-circuit port 2 (V₂ = 0) for h₁₁ and h₂₁",
          body: "Let Vₐ be the node above the 2 Ω shunt resistor and V_b the node above the 4I₁ upward current source. Nodal analysis at a and b with V₂ = 0 yields V_b = 3.6 I₁ and Vₐ = 2.8 I₁. Then V₁ = I₁ + Vₐ = 3.8 I₁ and I₂ = (0 - V_b)/1 = -3.6 I₁.",
          math: "V_a - 0.5 V_b = I_1, \\quad -0.5 V_a + 1.5 V_b = 4 I_1 \\implies V_b = 3.6 I_1,\\ V_a = 2.8 I_1 \\implies h_{11} = 3.8\\ \\Omega, \\quad h_{21} = -3.6"
        },
        {
          heading: "Problem 5.8 (Fig. 8) — Open-circuit port 1 (I₁ = 0) for h₁₂ and h₂₂",
          body: "When I₁ = 0, the dependent source 4I₁ vanishes (becomes an open circuit). Looking into port 2 sees 1 Ω + 2 Ω + 2 Ω = 5 Ω, so h₂₂ = 0.2 S. Since no current flows in the leftmost 1 Ω, voltage division gives V₁ = Vₐ = (2/5)V₂ = 0.4 V₂.",
          math: "h_{22} = \\frac{1}{1 + 2 + 2} = 0.2\\ \\text{S}, \\quad h_{12} = \\frac{2}{5} = 0.4 \\implies \\mathbf{H} = \\begin{bmatrix} 3.8\\ \\Omega & 0.4 \\\\ -3.6 & 0.2\\ \\text{S} \\end{bmatrix}"
        },
        {
          heading: "Problem 5.9(a) — Single series impedance Z",
          body: "For a single series element, current is unchanged across the network (I₁ = -I₂, so C = 0 and D = 1), and KVL gives V₁ = V₂ + Z I₁ = V₂ - Z I₂ (so A = 1 and B = Z).",
          math: "\\mathbf{T}_a = \\begin{bmatrix} 1 & Z \\\\ 0 & 1 \\end{bmatrix} \\quad (AD - BC = 1\\ \\checkmark)"
        },
        {
          heading: "Problem 5.9(b) — Single shunt admittance Y",
          body: "For a single shunt element, voltage is unchanged across the network (V₁ = V₂, so A = 1 and B = 0), and KCL gives I₁ = Y V₁ - I₂ = Y V₂ - I₂ (so C = Y and D = 1).",
          math: "\\mathbf{T}_b = \\begin{bmatrix} 1 & 0 \\\\ Y & 1 \\end{bmatrix} \\quad (AD - BC = 1\\ \\checkmark)"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice the sign convention in ABCD equations: I₂ is defined entering port 2, so the right-hand side always has -B I₂ and -D I₂ (equivalently B = -V₁/I₂ and D = -I₁/I₂ at V₂ = 0).",
        "In Problem 5.8, setting I₁ = 0 simultaneously turns off the dependent source 4I₁ — making the second test trivial!",
        "The two fundamental building blocks in Problem 5.9 can be multiplied (cascaded) together to find the ABCD matrix of any ladder network."
      ],
      selfCheck: {
        question: "In Problem 5.8, why is h₁₂ = 0.4 while -h₂₁ = 3.6?",
        answer: "The circuit contains the dependent current source 4I₁, which boosts the forward current gain (-h₂₁ = 3.6) without affecting the reverse voltage ratio (h₁₂ = 0.4), making it non-reciprocal."
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sheet-ch5/page-04.jpg",
      title: "Problem 5.10 — Transmission (ABCD) Parameters with Dependent Source",
      tag: "Problem Set",
      summary: "Determines the transmission (ABCD) parameters of a non-reciprocal T-network with a shunt 2 Ω resistor carrying control current Iₓ and an upward dependent current source 4Iₓ across port 2.",
      givens: "P5.10 (Fig. 10): Series 1 Ω on the left, shunt 2 Ω in the middle with downward current Iₓ, series 1 Ω on the right, upward CCCS 4Iₓ across port 2.",
      formulas: [
        { label: "ABCD defining equations", latex: "V_1 = A V_2 - B I_2, \\quad I_1 = C V_2 - D I_2" },
        { label: "Open-circuit port 2 (I₂ = 0)", latex: "A = \\left.\\frac{V_1}{V_2}\\right|_{I_2=0}, \\quad C = \\left.\\frac{I_1}{V_2}\\right|_{I_2=0}" },
        { label: "Short-circuit port 2 (V₂ = 0)", latex: "B = \\left.-\\frac{V_1}{I_2}\\right|_{V_2=0}, \\quad D = \\left.-\\frac{I_1}{I_2}\\right|_{V_2=0}" }
      ],
      steps: [
        {
          heading: "Write KCL/KVL relations in terms of Iₓ",
          body: "Let Vₐ = 2 Iₓ be the middle node voltage above the 2 Ω resistor, and let I_R be the current flowing right through the right 1 Ω resistor. By KCL at port 2, I_R + 4Iₓ + I₂ = 0, so I_R = -I₂ - 4Iₓ. KVL gives Vₐ = V₂ + I_R.",
          math: "2 I_x = V_2 - I_2 - 4 I_x \\implies 6 I_x = V_2 - I_2 \\implies I_x = \\frac{1}{6}(V_2 - I_2)"
        },
        {
          heading: "Test 1 — Open-circuit port 2 (I₂ = 0) for A and C",
          body: "With I₂ = 0, we have I_R = -4Iₓ, so V₂ = 6Iₓ. KCL at node a gives I₁ = Iₓ + I_R = -3Iₓ, and KVL on the left gives V₁ = 2Iₓ + I₁ = -Iₓ.",
          math: "A = \\frac{V_1}{V_2} = \\frac{-I_x}{6 I_x} = -\\frac{1}{6}, \\quad C = \\frac{I_1}{V_2} = \\frac{-3 I_x}{6 I_x} = -\\frac{1}{2}\\ \\text{S}"
        },
        {
          heading: "Test 2 — Short-circuit port 2 (V₂ = 0) for B and D",
          body: "With V₂ = 0, I_R = Vₐ/1 = 2Iₓ. KCL at port 2 gives -I₂ = I_R + 4Iₓ = 6Iₓ. KCL at node a gives I₁ = Iₓ + 2Iₓ = 3Iₓ, and KVL gives V₁ = 2Iₓ + 3Iₓ = 5Iₓ.",
          math: "B = \\frac{V_1}{-I_2} = \\frac{5 I_x}{6 I_x} = \\frac{5}{6}\\ \\Omega, \\quad D = \\frac{I_1}{-I_2} = \\frac{3 I_x}{6 I_x} = \\frac{1}{2}"
        },
        {
          heading: "Assemble matrix and check determinant",
          body: "Combine A, B, C, and D into the transmission matrix T. Because the circuit contains a dependent current source (4Iₓ), AD - BC does not equal 1.",
          math: "\\mathbf{T} = \\begin{bmatrix} -1/6 & 5/6\\ \\Omega \\\\ -1/2\\ \\text{S} & 1/2 \\end{bmatrix}, \\quad AD - BC = -\\frac{1}{12} + \\frac{5}{12} = \\frac{1}{3} \\neq 1"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Verify the direction of the dependent source arrow: in Fig. 10 it points UP (4Iₓ into the top port-2 terminal), and Iₓ points DOWN through the 2 Ω resistor.",
        "Keep careful track of the negative signs in A = -1/6 and C = -1/2 S; both come directly from the upward 4Iₓ source driving current backward through the network."
      ],
      selfCheck: {
        question: "If you cascade this two-port with a load, why do B and D come out positive while A and C are negative?",
        answer: "When port 2 is shorted (V₂ = 0), the control voltage Vₐ = 2Iₓ stays positive relative to the outgoing current -I₂ = 6Iₓ, so B = V₁/(-I₂) and D = I₁/(-I₂) are positive. When port 2 is open (I₂ = 0), the upward 4Iₓ source forces current backward into node a and port 1, flipping the signs of V₁ and I₁ relative to V₂."
      }
    }
  ]
};
