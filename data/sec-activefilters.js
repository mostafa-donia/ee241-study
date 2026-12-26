window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.units["sec-activefilters"] = {
  id: "sec-activefilters",
  title: "Section Sheet — Active Filters (Handwritten Solutions)",
  totalPages: 8,
  imagePrefix: "assets/pages/sec-activefilters/",
  questionIndex: [
    { label: "Problem 20 — Active vs. Passive Bandpass Filter", pages: [1, 2], sheetRef: "Sheet 4, Q20" },
    { label: "Problem 25 — First-Order Active Low-Pass Filter", pages: [3], sheetRef: "Sheet 4, Q25" },
    { label: "Problem 27 — Cascaded Active Bandpass Filter Design", pages: [4], sheetRef: "Sheet 4, Q27" },
    { label: "Problem 30 — Non-Inverting Active Filter & Bode Verification", pages: [5, 6, 7, 8], sheetRef: "Sheet 4, Q30" }
  ],
  pages: [
    {
      pageNumber: 1,
      image: "assets/pages/sec-activefilters/page-01.jpg",
      title: "Problem 20(a) — Active Bandpass (ct1) & Passive Bandpass Setup (ct2)",
      tag: "Solution",
      summary: "Derives the voltage transfer function $T_v(s)$ for Circuit 1 (an inverting op-amp active bandpass filter) and sets up the voltage-divider transfer function for Circuit 2 (a passive RC bandpass filter).",
      givens: "Sheet 4, Q20(a). Circuit 1: $R = 10\\text{ k}\\Omega$, $C_1 = 0.025\\text{ }\\mu\\text{F}$ (series input impedance $Z_1$), $R = 10\\text{ k}\\Omega \\parallel C_2 = 0.1\\text{ }\\mu\\text{F}$ (feedback impedance $Z_F$). Circuit 2: $R_1 = 20\\text{ k}\\Omega$, $C_1 = 0.025\\text{ }\\mu\\text{F}$ ($Z_1$), $R_2 = 10\\text{ k}\\Omega \\parallel C_2 = 0.05\\text{ }\\mu\\text{F}$ ($Z_2$).",
      formulas: [
        { label: "Inverting Op-Amp Transfer Function", latex: "T_v(s) = -\\frac{Z_F}{Z_1}" },
        { label: "Circuit 1 Transfer Function", latex: "T_v(s) = \\frac{-1000s}{(s+4000)(s+1000)}" },
        { label: "Circuit 2 Voltage Divider", latex: "\\frac{V_2(s)}{V_1(s)} = \\frac{Z_2}{Z_1 + Z_2}" }
      ],
      steps: [
        {
          heading: "Identify Circuit 1 impedances",
          body: "Circuit 1 is an inverting op-amp configuration with input branch $Z_1$ (series $R$ and $C_1$) and feedback branch $Z_F$ (parallel $R$ and $C_2$).",
          math: "Z_1 = R + \\frac{1}{C_1 s}, \\qquad Z_F = R \\parallel \\frac{1}{C_2 s} = \\frac{R}{R C_2 s + 1}"
        },
        {
          heading: "Derive symbolic $T_v(s)$ for Circuit 1",
          body: "Substitute $Z_F$ and $Z_1$ into $-Z_F/Z_1$ and factor out the poles in monic form.",
          math: "T_v(s) = -\\frac{\\frac{R}{R C_2 s + 1}}{\\frac{R C_1 s + 1}{C_1 s}} = \\frac{-R C_1 s}{(R C_1 s + 1)(R C_2 s + 1)} = \\frac{-\\frac{s}{R C_2}}{\\left(s + \\frac{1}{R C_1}\\right)\\left(s + \\frac{1}{R C_2}\\right)}"
        },
        {
          heading: "Substitute numerical values for Circuit 1",
          body: "Compute the two corner frequencies using $R = 10\\text{ k}\\Omega$, $C_1 = 0.025\\text{ }\\mu\\text{F}$, and $C_2 = 0.1\\text{ }\\mu\\text{F}$.",
          math: "\\frac{1}{R C_1} = \\frac{1}{10^4 \\times 0.025\\times 10^{-6}} = 4000\\text{ rad/s}, \\quad \\frac{1}{R C_2} = \\frac{1}{10^4 \\times 0.1\\times 10^{-6}} = 1000\\text{ rad/s}"
        },
        {
          heading: "Final $T_v(s)$ for Circuit 1",
          body: "Plugging the pole frequencies into the transfer function yields a second-order inverting bandpass response.",
          math: "T_v(s) = \\frac{-1000s}{(s+4000)(s+1000)}"
        },
        {
          heading: "Set up Circuit 2 (passive RC bandpass)",
          body: "Treat Circuit 2 as a voltage divider between series branch $Z_1$ ($R_1 + 1/(C_1 s)$) and shunt branch $Z_2$ ($R_2 \\parallel 1/(C_2 s)$).",
          math: "\\frac{V_2(s)}{V_1(s)} = \\frac{Z_2}{Z_1 + Z_2} = \\frac{\\frac{R_2}{R_2 C_2 s + 1}}{\\frac{R_1 C_1 s + 1}{C_1 s} + \\frac{R_2}{R_2 C_2 s + 1}}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Minor notation slip on the handwritten sheet: inside the first complex fraction for ct2, the numerator is written as $R_2 | C_2 s$ instead of $R_2/(C_2 s)$ (meaning $R_2 \\parallel \\frac{1}{C_2 s}$). The very next equality simplifies it correctly to $\\frac{R_2}{R_2 C_2 s + 1}$.",
        "In the ct2 schematic, the shunt capacitor $0.05\\text{ }\\mu\\text{F}$ is mislabeled $C_1$ instead of $C_2$; the algebra correctly treats it as $C_2$."
      ],
      selfCheck: {
        question: "What are the pole frequencies (in rad/s) of Circuit 1?",
        answer: "$\\omega_1 = 1000\\text{ rad/s}$ and $\\omega_2 = 4000\\text{ rad/s}$."
      }
    },
    {
      pageNumber: 2,
      image: "assets/pages/sec-activefilters/page-02.jpg",
      title: "Problem 20(a)–(d) — Passive Bandpass Result, Loading & Cascading",
      tag: "Solution",
      summary: "Completes the transfer function derivation for Circuit 2—showing it matches Circuit 1 except for the sign inversion—and answers parts (b), (c), and (d) on load immunity, source loading/power, and cascading order.",
      givens: "Continuation of Q20: $R_1 = 20\\text{ k}\\Omega$, $C_1 = 0.025\\text{ }\\mu\\text{F}$, $R_2 = 10\\text{ k}\\Omega$, $C_2 = 0.05\\text{ }\\mu\\text{F}$; $1\\text{ k}\\Omega$ load in (b); $50\\text{ }\\Omega$ source in (c); cascading comparison in (d).",
      formulas: [
        { label: "Circuit 2 Symbolic T.F.", latex: "T_v(s) = \\frac{\\frac{1}{R_1 C_2} s}{s^2 + \\frac{R_1 C_1 + R_2 C_2 + R_2 C_1}{R_1 R_2 C_1 C_2} s + \\frac{1}{R_1 R_2 C_1 C_2}}" },
        { label: "Circuit 2 Final T.F.", latex: "T_v(s) = \\frac{1000s}{(s+1000)(s+4000)}" }
      ],
      steps: [
        {
          heading: "Simplify the Circuit 2 rational function",
          body: "Multiply numerator and denominator by $C_1 s (R_2 C_2 s + 1)$ and expand the denominator.",
          math: "T_v(s) = \\frac{R_2 C_1 s}{(R_1 C_1 s + 1)(R_2 C_2 s + 1) + R_2 C_1 s} = \\frac{R_2 C_1 s}{R_1 R_2 C_1 C_2 s^2 + (R_1 C_1 + R_2 C_2 + R_2 C_1)s + 1}"
        },
        {
          heading: "Normalize to monic form",
          body: "Divide both numerator and denominator by $R_1 R_2 C_1 C_2$.",
          math: "T_v(s) = \\frac{\\frac{1}{R_1 C_2} s}{s^2 + \\frac{R_1 C_1 + R_2 C_2 + R_2 C_1}{R_1 R_2 C_1 C_2} s + \\frac{1}{R_1 R_2 C_1 C_2}}"
        },
        {
          heading: "Evaluate coefficients and factor",
          body: "Compute the time constants: $R_1 C_1 = 0.5\\text{ ms}$, $R_2 C_2 = 0.5\\text{ ms}$, $R_2 C_1 = 0.25\\text{ ms}$, and $R_1 C_2 = 1\\text{ ms}$. This gives the same poles as Circuit 1 without the minus sign.",
          math: "T_v(s) = \\frac{1000s}{s^2 + 5000s + 4{,}000{,}000} = \\frac{1000s}{(s+1000)(s+4000)}"
        },
        {
          heading: "Part (b): Connecting a $1\\text{ k}\\Omega$ load",
          body: "Use Circuit 1 (active). An ideal op-amp has $Z_{\\text{out}} \\approx 0$, so connecting a $1\\text{ k}\\Omega$ load does not alter its transfer function."
        },
        {
          heading: "Part (c): Driving from a $50\\text{ }\\Omega$ source",
          body: "Either circuit works because $Z_{\\text{in}} \\gg 50\\text{ }\\Omega$ (minimum $10\\text{ k}\\Omega$ for Circuit 1 and $20\\text{ k}\\Omega$ for Circuit 2), making source loading negligible. If power consumption matters, Circuit 2 is better because it is passive."
        },
        {
          heading: "Part (d): Does cascade order matter?",
          body: "Disagree with the claim that order does not matter. Circuit 1 $\\to$ Circuit 2 lets the transfer functions multiply directly because the op-amp provides low $Z_{\\text{out}}$. Circuit 2 $\\to$ Circuit 1 causes loading on the passive stage, so the overall transfer function is NOT simply the product of individual transfer functions."
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Remember the extra cross-term $R_2 C_1 s$ in the denominator of passive Circuit 2—it is the loading term between the HP and LP sections, which is why the poles are at $1000$ and $4000\\text{ rad/s}$ rather than both at $2000\\text{ rad/s}$ ($1/(R_1 C_1) = 1/(R_2 C_2) = 2000\\text{ rad/s}$).",
        "Circuit 1 and Circuit 2 have identical magnitude responses, differing only by a $180^\\circ$ phase shift (minus sign)."
      ],
      selfCheck: {
        question: "Why do the transfer functions multiply when Circuit 1 feeds Circuit 2, but not when Circuit 2 feeds Circuit 1?",
        answer: "Because Circuit 1's op-amp output has $Z_{\\text{out}} \\approx 0$, preventing Circuit 2 from loading it; Circuit 2 has a non-zero passive output impedance that gets loaded by Circuit 1's input impedance $Z_1$."
      }
    },
    {
      pageNumber: 3,
      image: "assets/pages/sec-activefilters/page-03.jpg",
      title: "Problem 25 — First-Order Active Low-Pass Filter Design",
      tag: "Solution",
      summary: "Derives the transfer function of a non-inverting first-order active low-pass filter, identifies the response type and passband gain, designs $R_2$ and $C$ for gain $100$ and cutoff $800\\text{ kHz}$, and computes the minimum op-amp gain-bandwidth product.",
      givens: "Sheet 4, Q25. Passive RC low-pass ($R$, $C$) driving non-inverting amplifier ($R_1$, $R_2$). Design targets: passband gain $K = 100$, $R_1 = 1\\text{ k}\\Omega$, $R = 1\\text{ k}\\Omega$, cutoff frequency $f_c = 800\\text{ kHz}$.",
      formulas: [
        { label: "Transfer Function", latex: "H_v(s) = \\left(\\frac{R_1 + R_2}{R_1}\\right) \\cdot \\frac{\\frac{1}{RC}}{s + \\frac{1}{RC}}" },
        { label: "Passband Gain", latex: "K = 1 + \\frac{R_2}{R_1} = \\frac{R_1 + R_2}{R_1}" },
        { label: "Minimum Gain-Bandwidth Product", latex: "GB_{\\min} = K \\cdot f_c = 100 \\times 800\\text{ kHz} = 80\\text{ MHz}" }
      ],
      steps: [
        {
          heading: "Derive the transfer function $H_v(s)$",
          body: "Since the op-amp non-inverting input draws zero current, the passive RC low-pass filter is completely unloaded and multiplies directly by the non-inverting amplifier gain.",
          math: "H_v(s) = \\left(1 + \\frac{R_2}{R_1}\\right) \\cdot \\frac{\\frac{1}{sC}}{R + \\frac{1}{sC}} = \\left(\\frac{R_1 + R_2}{R_1}\\right)\\left(\\frac{1}{RCs + 1}\\right)"
        },
        {
          heading: "Parts (a) & (b): Filter type and passband gain",
          body: "This is a first-order low-pass filter response (part a). At DC ($s \\to 0$), the passband gain equals $(R_1 + R_2)/R_1$ (part b)."
        },
        {
          heading: "Part (c): Design $R_2$ and $C$",
          body: "With $R_1 = 1\\text{ k}\\Omega$ and gain $100$, solve for $R_2$ (standard value $100\\text{ k}\\Omega$). Then pick $C$ for cutoff frequency $f_c = 800\\text{ kHz}$ with $R = 1\\text{ k}\\Omega$.",
          math: "1 + \\frac{R_2}{1\\text{ k}\\Omega} = 100 \\Rightarrow R_2 = 99\\text{ k}\\Omega \\; (\\text{std. } 100\\text{ k}\\Omega), \\qquad C = \\frac{1}{2\\pi R f_c} = \\frac{1}{2\\pi(1\\text{ k}\\Omega)(800\\text{ kHz})} \\approx 200\\text{ pF}"
        },
        {
          heading: "Part (d): Minimum op-amp GB product",
          body: "To keep the closed-loop gain accurate up to the cutoff frequency $f_c = 800\\text{ kHz}$, the op-amp requires a gain-bandwidth product of at least $K \\times f_c$.",
          math: "GB_{\\min} = 100 \\times 800\\text{ kHz} = 80\\text{ MHz}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "ERRATUM on handwritten sheet: In part (c), the solution writes $\\frac{1}{RC} = 800\\text{k} \\Rightarrow C = 200\\text{ pF}$, omitting the factor of $2\\pi$. Using $\\omega_c = 800\\text{ krad/s}$ with $R = 1\\text{ k}\\Omega$ actually gives $C = 1.25\\text{ nF}$ ($1250\\text{ pF}$). The sheet's answer $C \\approx 200\\text{ pF}$ is only correct for $f_c = 800\\text{ kHz}$ ($\\omega_c = 2\\pi \\times 800\\text{ krad/s}$), which agrees with part (d) using $800\\text{ kHz}$."
      ],
      selfCheck: {
        question: "If $R = 1\\text{ k}\\Omega$ and $f_c = 800\\text{ kHz}$, why is $C \\approx 200\\text{ pF}$ instead of $1.25\\text{ nF}$?",
        answer: "Because $f_c = \\frac{1}{2\\pi RC}$ includes the $2\\pi$ factor converting Hz to rad/s: $1 / (2\\pi \\cdot 10^3 \\cdot 8\\times 10^5) \\approx 198.9\\text{ pF} \\approx 200\\text{ pF}$."
      }
    },
    {
      pageNumber: 4,
      image: "assets/pages/sec-activefilters/page-04.jpg",
      title: "Problem 27 — Cascaded Active Bandpass Filter Design",
      tag: "Solution",
      summary: "Designs a wideband active bandpass filter by cascading three independent stages: a passive RC low-pass filter (upper cutoff $\\omega_H$), a non-inverting op-amp gain stage (gain $100$), and a passive CR high-pass filter (lower cutoff $\\omega_L$).",
      givens: "Sheet 4, Q27. Design specs: $\\omega_H = 40\\text{ krad/s}$, passband gain $H_{\\text{op-amp}} = 100$, $\\omega_L = 1000\\text{ rad/s}$. Chosen resistor values: $R_1 = 25\\text{ k}\\Omega$, $R_4 = 10\\text{ k}\\Omega$, $R_2 = 10\\text{ k}\\Omega$.",
      formulas: [
        { label: "Stage 1 (LPF)", latex: "H_1(s) = \\frac{1/(R_1 C_1)}{s + 1/(R_1 C_1)}, \\quad \\omega_H = \\frac{1}{R_1 C_1}" },
        { label: "Stage 2 (Op-Amp Gain)", latex: "H_{\\text{op-amp}} = 1 + \\frac{R_3}{R_4}" },
        { label: "Stage 3 (HPF)", latex: "H_2(s) = \\frac{s}{s + 1/(R_2 C_2)}, \\quad \\omega_L = \\frac{1}{R_2 C_2}" }
      ],
      steps: [
        {
          heading: "Stage 1: Passive RC Low-Pass Filter (sets $\\omega_H$)",
          body: "Choose $R_1 = 25\\text{ k}\\Omega$ and solve for $C_1$ so that the upper cutoff frequency is $\\omega_H = 40\\text{ krad/s}$.",
          math: "\\omega_H = \\frac{1}{R_1 C_1} = 40\\text{ krad/s} \\Rightarrow C_1 = \\frac{1}{(25\\text{ k}\\Omega)(40\\text{ krad/s})} = 1\\text{ nF}"
        },
        {
          heading: "Stage 2: Non-Inverting Op-Amp Gain Stage (buffers & amplifies)",
          body: "The op-amp sits between the LPF and HPF to prevent loading while supplying a passband gain of $100$. Choose $R_4 = 10\\text{ k}\\Omega$ and solve for $R_3$.",
          math: "1 + \\frac{R_3}{R_4} = 100 \\Rightarrow \\frac{R_3}{10\\text{ k}\\Omega} = 99 \\Rightarrow R_3 = 990\\text{ k}\\Omega"
        },
        {
          heading: "Stage 3: Passive CR High-Pass Filter (sets $\\omega_L$)",
          body: "Because the op-amp has negligible output impedance, it drives the HPF without loading. Choose $R_2 = 10\\text{ k}\\Omega$ and solve for $C_2$ for $\\omega_L = 1000\\text{ rad/s}$.",
          math: "\\omega_L = \\frac{1}{R_2 C_2} = 1000\\text{ rad/s} \\Rightarrow C_2 = \\frac{1}{(10\\text{ k}\\Omega)(1000\\text{ rad/s})} = 0.1\\text{ }\\mu\\text{F}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Placing the op-amp buffer in the middle decouples the LPF and HPF so $H(s) = H_1(s)\\cdot H_{\\text{op-amp}}\\cdot H_2(s)$ holds cleanly—provided the output $v_2(t)$ is unloaded (a finite load resistor would load the final passive HPF).",
        "Because $\\omega_H / \\omega_L = 40 \\gg 1$, this is a wideband bandpass filter whose midband gain is very close to the ideal op-amp gain $100$."
      ],
      selfCheck: {
        question: "Why does the op-amp stage sit between the LPF and HPF instead of at the end?",
        answer: "To isolate (buffer) the passive LPF from the passive HPF so there is no inter-stage loading and each cutoff frequency can be designed independently."
      }
    },
    {
      pageNumber: 5,
      image: "assets/pages/sec-activefilters/page-05.jpg",
      title: "Problem 30(a)–(b1) — Transfer Function & Response at $\\omega = 10\\text{ rad/s}$",
      tag: "Solution",
      summary: "Derives the transfer function $H_v(s) = (s+1010)/(s+10)$ for a non-inverting active filter with a parallel RC feedback branch, then evaluates the steady-state sinusoidal output at $\\omega = 10\\text{ rad/s}$ assuming an input amplitude of $10\\text{ V}$.",
      givens: "Sheet 4, Q30. Non-inverting op-amp: $R_1 = 1\\text{ k}\\Omega$ ($Z_1$), $R_2 = 100\\text{ k}\\Omega \\parallel C = 1\\text{ }\\mu\\text{F}$ ($Z_F$). Input amplitude inferred from answer: $V_{1m} = 10\\text{ V}$. Test frequency (1): $\\omega = 10\\text{ rad/s}$.",
      formulas: [
        { label: "Feedback Impedance", latex: "Z_F = \\frac{R_2}{1 + s R_2 C} = \\frac{10^6}{s + 10}" },
        { label: "Transfer Function", latex: "H_v(s) = 1 + \\frac{Z_F}{Z_1} = \\frac{s + 1010}{s + 10}" }
      ],
      steps: [
        {
          heading: "Compute feedback impedance $Z_F$",
          body: "Calculate $R_2 \\parallel (1/sC)$ with $R_2 = 100\\text{ k}\\Omega$ and $C = 1\\text{ }\\mu\\text{F}$ ($R_2 C = 0.1\\text{ s}$).",
          math: "Z_F = \\frac{100\\times 10^3}{1 + s(100\\times 10^3)(1\\times 10^{-6})} = \\frac{10^5}{1 + 0.1s} = \\frac{10^6}{s + 10}"
        },
        {
          heading: "Derive the overall transfer function $H_v(s)$",
          body: "Substitute $Z_F$ and $Z_1 = 1\\text{ k}\\Omega$ into the non-inverting gain formula $1 + Z_F/Z_1$.",
          math: "H_v(s) = 1 + \\frac{\\frac{10^6}{s+10}}{1\\times 10^3} = 1 + \\frac{1000}{s+10} = \\frac{s + 1010}{s + 10}"
        },
        {
          heading: "Evaluate $H_v(j\\omega)$ at $\\omega = 10\\text{ rad/s}$",
          body: "Substitute $s = j10$ and compute magnitude and phase angle (using a calculator in complex mode or polar form).",
          math: "H_v(j10) = \\frac{1010 + j10}{10 + j10} \\Rightarrow |H_v| = \\frac{\\sqrt{10^2 + 1010^2}}{\\sqrt{10^2 + 10^2}} = 71.42"
        },
        {
          heading: "Compute phase and time-domain output $v_2(t)$",
          body: "Subtract the denominator angle from the numerator angle, then multiply the input amplitude ($10\\text{ V}$) by $|H_v|$ and shift phase by $\\angle H_v$.",
          math: "\\angle H_v = \\tan^{-1}\\left(\\frac{10}{1010}\\right) - \\tan^{-1}\\left(\\frac{10}{10}\\right) = -44.43^\\circ \\Rightarrow v_2(t) = 714.2\\cos(10t - 44.43^\\circ)\\text{ V}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Notice this circuit has a DC gain of $101$ ($\\approx 40.09\\text{ dB}$) and a high-frequency gain of $1$ ($0\\text{ dB}$)—it behaves as a low-frequency shelving (lag) filter rather than rolling off to $0$ at high frequency.",
        "The handwritten page does not explicitly restate $v_1(t) = 10\\cos(\\omega t)\\text{ V}$, though the output amplitudes confirm $V_{1m} = 10\\text{ V}$."
      ],
      selfCheck: {
        question: "What are the DC gain and high-frequency gain of $H_v(s) = \\frac{s+1010}{s+10}$?",
        answer: "At DC ($s = 0$), $|H_v| = 101$ ($\\approx 40.09\\text{ dB}$). As $s \\to \\infty$, $|H_v| \\to 1$ ($0\\text{ dB}$)."
      }
    },
    {
      pageNumber: 6,
      image: "assets/pages/sec-activefilters/page-06.jpg",
      title: "Problem 30(b2)–(b3) — Responses at $\\omega = 100$ & $1000\\text{ rad/s}$ + dB Note",
      tag: "Solution",
      summary: "Evaluates the steady-state output $v_2(t)$ of Problem 30 at $\\omega = 100\\text{ rad/s}$ and $\\omega = 1000\\text{ rad/s}$, and adds a reminder formula for converting MATLAB Bode magnitude in dB to linear magnitude.",
      givens: "Continuation of Q30: $H_v(j\\omega) = \\frac{1010 + j\\omega}{10 + j\\omega}$ with $V_{1m} = 10\\text{ V}$, evaluated at $\\omega = 100\\text{ rad/s}$ and $\\omega = 1000\\text{ rad/s}$.",
      formulas: [
        { label: "dB to Linear Magnitude Conversion", latex: "|H| = 10^{\\left(\\frac{\\text{mag}_{\\text{dB}}}{20}\\right)}" }
      ],
      steps: [
        {
          heading: "Case (2): $\\omega = 100\\text{ rad/s}$",
          body: "Substitute $s = j100$ into $H_v(s)$ and evaluate magnitude and phase.",
          math: "H_v(j100) = \\frac{1010 + j100}{10 + j100} \\Rightarrow |H_v| = 10.099, \\quad \\angle H_v = -78.63^\\circ"
        },
        {
          heading: "Output at $\\omega = 100\\text{ rad/s}$",
          body: "Multiply the magnitude by the $10\\text{ V}$ input amplitude and apply the phase shift.",
          math: "v_2(t) = 100.99\\cos(100t - 78.63^\\circ)\\text{ V}"
        },
        {
          heading: "Case (3): $\\omega = 1000\\text{ rad/s}$",
          body: "Substitute $s = j1000$ into $H_v(s)$ and evaluate magnitude and phase.",
          math: "H_v(j1000) = \\frac{1010 + j1000}{10 + j1000} \\Rightarrow |H_v| = 1.42, \\quad \\angle H_v = -44.71^\\circ"
        },
        {
          heading: "Output at $\\omega = 1000\\text{ rad/s}$",
          body: "Multiply the magnitude by $10\\text{ V}$ and apply the phase shift.",
          math: "v_2(t) = 14.2\\cos(1000t - 44.71^\\circ)\\text{ V}"
        },
        {
          heading: "MATLAB dB-to-linear conversion reminder",
          body: "The Bode plot displays magnitude in decibels (dB). To convert back to linear magnitude $|H|$ for finding $v_2(t)$, raise $10$ to the power $\\text{mag}_{\\text{dB}}/20$.",
          math: "|H| = 10^{\\left(\\frac{\\text{mag}_{\\text{dB}}}{20}\\right)}"
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "Note that the MATLAB function `[mag, phase] = bode(H, w_test)` returns linear magnitude directly (not dB), whereas reading the graphical Bode diagram gives magnitude in dB."
      ],
      selfCheck: {
        question: "If a Bode plot reads $20\\text{ dB}$ at $\\omega = 100\\text{ rad/s}$, what linear magnitude $|H|$ does that represent?",
        answer: "$|H| = 10^{20/20} = 10$ (exact value from transfer function is $10.099$, or $20.09\\text{ dB}$)."
      }
    },
    {
      pageNumber: 7,
      image: "assets/pages/sec-activefilters/page-07.jpg",
      title: "Problem 30 — MATLAB Verification Script & Output",
      tag: "Worked Example",
      summary: "MATLAB script and Command Window output verifying $H(s) = (s+1010)/(s+10)$ at $\\omega = [10, 100, 1000]\\text{ rad/s}$.",
      givens: "MATLAB script `pode.m` defining `num = [1 1010]`, `den = [1 10]`, and evaluating `bode(H, w_test)` for `w_test = [10, 100, 1000]`.",
      formulas: [
        { label: "Transfer Function in MATLAB", latex: "H(s) = \\frac{1\\cdot s + 1010}{1\\cdot s + 10}" }
      ],
      steps: [
        {
          heading: "Define the transfer function object",
          body: "Enter numerator and denominator polynomial coefficients in descending powers of $s$, then call `H = tf(num, den);`.",
          math: "\\text{num} = [1,\\ 1010], \\qquad \\text{den} = [1,\\ 10]"
        },
        {
          heading: "Plot Bode diagram and query test frequencies",
          body: "Call `bode(H); grid on;` to plot the response, then `[mag, phase] = bode(H, [10, 100, 1000])` to get exact linear magnitudes and phases in degrees."
        },
        {
          heading: "Compare MATLAB output to hand calculations",
          body: "Command Window returns: at $\\omega = 10$, `mag = 71.4213`, `phase = -44.4327°`; at $\\omega = 100$, `mag = 10.0990`, `phase = -78.6350°`; at $\\omega = 1000$, `mag = 1.4212`, `phase = -44.7121°` — all matching pages 5–6."
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "The script is saved as `pode.m` (a spelling typo for `bode.m`—actually a lucky choice, because naming a script `bode.m` would shadow MATLAB's built-in `bode()` function!)."
      ],
      selfCheck: {
        question: "Why does `[mag, phase] = bode(H, w_test)` output `71.4213` instead of `37.08`?",
        answer: "Because calling `bode()` with output arguments returns the linear magnitude ratio $|H(j\\omega)|$, not decibels."
      }
    },
    {
      pageNumber: 8,
      image: "assets/pages/sec-activefilters/page-08.jpg",
      title: "Problem 30 — MATLAB Bode Diagram Plot",
      tag: "Worked Example",
      summary: "Visualizes the magnitude (dB) and phase (deg) Bode diagram of $H(s) = (s+1010)/(s+10)$ from $10^{-1}$ to $10^5\\text{ rad/s}$, highlighting the data cursor at $\\omega = 100\\text{ rad/s}$.",
      givens: "MATLAB Bode Diagram for $H(s) = \\frac{s+1010}{s+10}$ with pole at $\\omega_p = 10\\text{ rad/s}$ and zero at $\\omega_z = 1010\\text{ rad/s}$.",
      formulas: [
        { label: "Geometric Mean (Minimum Phase Frequency)", latex: "\\omega_m = \\sqrt{\\omega_p \\omega_z} = \\sqrt{10 \\times 1010} \\approx 100.5\\text{ rad/s}" }
      ],
      steps: [
        {
          heading: "Read the magnitude plot (top panel)",
          body: "Starts flat at $\\approx 40\\text{ dB}$ ($20\\log_{10}(101) = 40.09\\text{ dB}$), breaks downward at $-20\\text{ dB/dec}$ at the pole $\\omega_p = 10\\text{ rad/s}$, passes through $20\\text{ dB}$ at $\\omega = 100\\text{ rad/s}$ (cursor), and levels back off toward $0\\text{ dB}$ after the zero $\\omega_z = 1010\\text{ rad/s}$."
        },
        {
          heading: "Read the phase plot (bottom panel)",
          body: "Starts near $0^\\circ$, drops toward a minimum near the geometric mean $\\omega_m \\approx 100.5\\text{ rad/s}$ (cursor shows $-78.6^\\circ$ at $\\omega = 100\\text{ rad/s}$), then rises back toward $0^\\circ$ at high frequencies."
        }
      ],
      arabicNotes: [],
      watchOuts: [
        "The MATLAB data cursor rounds `20.09 dB` to `20 dB` and `-78.635°` to `-78.6°`; always use the Command Window output or exact formula for exam precision."
      ],
      selfCheck: {
        question: "At approximately what frequency does the phase dip reach its lowest point?",
        answer: "At the geometric mean between the pole and zero: $\\omega_m = \\sqrt{10 \\times 1010} \\approx 100.5\\text{ rad/s}$."
      }
    }
  ]
};
