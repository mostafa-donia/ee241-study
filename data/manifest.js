window.STUDY_APP_DATA = window.STUDY_APP_DATA || { units: {} };

window.STUDY_APP_DATA.manifest = {
  courseTitle: "Electric Circuits 2 (EE 241)",
  instructor: "Assoc. Prof. Amir Abdelmenaem — Mansoura University (2026–2027)",
  sourceRoot: "d:/Downloads/electric",
  categories: [
    { id: "sections", label: "Sections (Paper)", order: 1 },
    { id: "sheets", label: "Problem Sheets", order: 2 },
    { id: "lectures", label: "Lecture Slides & Boards", order: 3 },
    { id: "exams", label: "Past Exams (Mid & Final)", order: 4 }
  ],
  units: [
    // Sections (11 units, 178 pages)
    {
      id: "sec1",
      category: "sections",
      title: "Section 1 — Capacitors, Inductors & Sheet 1",
      pages: 14,
      status: "ready",
      sourceFile: "Sections/Paper/Sec1.pdf",
      linkedUnits: ["sheet1", "lec-ch1"],
      pairedRanges: [
        {
          unitId: "lec-ch1",
          label: "Lec Ch. 1 (p.1–11)",
          pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          note: "Intro & Grading (p.1–5) + Capacitors & Inductors (p.6–11)"
        },
        {
          unitId: "sheet1",
          label: "Sheet 1 (p.1–2)",
          pages: [1, 2],
          note: "All 8 problems solved in Sec 1 p.3–14"
        }
      ]
    },
    {
      id: "sec2",
      category: "sections",
      title: "Section 2 — Laplace Transform & Sheet 2",
      pages: 28,
      status: "ready",
      sourceFile: "Sections/Paper/Sec2_.pdf",
      linkedUnits: ["sheet2", "lec-ch2", "lec-board2", "sec3"],
      pairedRanges: [
        {
          unitId: "lec-ch2",
          label: "Lec Ch. 2 (p.1–21, 27–38, 41, 48–51)",
          pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 41, 48, 49, 50, 51],
          note: "Laplace Theory (p.7–21), Sheet 2 Examples (p.27–38), IVT/FVT (p.41), Extra RL Dual (p.48–50)"
        },
        {
          unitId: "sheet2",
          label: "Sheet 2 (p.1–2)",
          pages: [1, 2],
          note: "All 8 problems (Q1–Q7, Q9) solved in Sec 2 p.5–28"
        },
        {
          unitId: "lec-board2",
          label: "Lec 2 Boards (p.1–3)",
          pages: [1, 2, 3],
          note: "Time vs Phasor vs s-Domain board summary"
        }
      ]
    },
    {
      id: "sec3",
      category: "sections",
      title: "Section 3 — Laplace & Phasor Lecture Examples",
      pages: 10,
      status: "ready",
      sourceFile: "Sections/Paper/Sec3.pdf",
      linkedUnits: ["lec-ch2", "lec-board2", "sec2", "mid-2026-ece"],
      pairedRanges: [
        {
          unitId: "lec-ch2",
          label: "Lec Ch. 2 Examples (p.22–26, 39–47)",
          pages: [22, 23, 24, 25, 26, 39, 40, 42, 43, 44, 45, 46, 47],
          note: "5 Lecture Examples solved step-by-step (Ex 4 & 5 match Mid ECE 2026 Q2!)"
        }
      ]
    },
    {
      id: "sec4",
      category: "sections",
      title: "Section 4 — Frequency Response, Passive Filters & Resonance",
      pages: 14,
      status: "ready",
      sourceFile: "Sections/Paper/Sec4.pdf",
      linkedUnits: ["lec-ch3", "sec-freq", "mid-2026-ece", "final-2025-ccse"],
      pairedRanges: [
        {
          unitId: "lec-ch3",
          label: "Lec Ch. 3 (p.1–9, 32–67)",
          pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67],
          note: "Freq Response Intro (p.1–9), 4 Filter Types (p.32–35), Series Resonance (p.36–56), Parallel Resonance (p.57–67)"
        }
      ]
    },
    {
      id: "sec5",
      category: "sections",
      title: "Section 5 — 1st- & 2nd-Order Transients (Time Domain) & Sheet 3",
      pages: 26,
      status: "ready",
      sourceFile: "Sections/Paper/Sec5.pdf",
      linkedUnits: ["sheet3", "lec-ch4", "sec6", "mid-2025-ccse", "final-2025-ccse"],
      pairedRanges: [
        {
          unitId: "lec-ch4",
          label: "Lec Ch. 4 (p.1–40)",
          pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
          note: "1st-Order RC/RL (p.1–28, incl. Sinusoidal RC Extra p.24–28) & 2nd-Order RLC Damping, Poles & Stability (p.29–40)"
        },
        {
          unitId: "sheet3",
          label: "Sheet 3 (p.1, 3, 5, 6)",
          pages: [1, 3, 5, 6],
          note: "Q2, Q9, Q20, Q22, Q24 solved step-by-step in Sec 5 p.17–26"
        }
      ]
    },
    {
      id: "sec6",
      category: "sections",
      title: "Section 6 — Transients via Laplace s-Domain & Sheet 3",
      pages: 12,
      status: "ready",
      sourceFile: "Sections/Paper/Sec6.pdf",
      linkedUnits: ["sheet3", "lec-ch4", "sec5", "mid-2025-ccse", "final-2025-ccse"],
      pairedRanges: [
        {
          unitId: "lec-ch4",
          label: "Lec Ch. 4 (p.41–49)",
          pages: [41, 42, 43, 44, 45, 46, 47, 48, 49],
          note: "Transfer Functions H(s), Effect of Q on RLC Stability, Network Stability & Prototype (p.41–49)"
        },
        {
          unitId: "sheet3",
          label: "Sheet 3 (p.2, 4, 7)",
          pages: [2, 4, 7],
          note: "Q4, Q5, Q12, Q25 (a–c), Q27 solved via Laplace s-domain in Sec 6 p.2–12"
        }
      ]
    },
    {
      id: "sec7",
      category: "sections",
      title: "Section 7 — State-Space, Stability, Synthesis & Sheet 4",
      pages: 16,
      status: "ready",
      sourceFile: "Sections/Paper/Sec7.pdf",
      linkedUnits: ["sheet4", "lec-review1"],
      pairedRanges: [
        {
          unitId: "sheet4",
          label: "Sheet 4 (p.1–2)",
          pages: [1, 2],
          note: "Ex 16.10, Ex 16.11, Ex 16.13, PP 16.15 & ZSR/ZIR solved in Sec 7 p.4–16"
        },
        {
          unitId: "lec-review1",
          label: "Review 1 (p.1–49)",
          pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49],
          note: "Network Functions, Stability, Driving-Point Impedance, ZSR Poles & Synthesis"
        }
      ]
    },
    {
      id: "sec-opamp",
      category: "sections",
      title: "Section — Op-Amp Sheet Solutions & Simscape Lab",
      pages: 14,
      status: "ready",
      sourceFile: "Sections/Paper/sec-sheet-OPAMP.pdf",
      linkedUnits: ["sheet-opamp", "lec-opamp2", "sec-filters"],
      pairedRanges: [
        {
          unitId: "sheet-opamp",
          label: "Sheet Op-Amp (p.1–2)",
          pages: [1, 2],
          note: "Q1, Q3, Q4(a), Q5(a–c) + Simscape saturation lab (p.8–14)"
        },
        {
          unitId: "lec-opamp2",
          label: "Lec Op-Amp (2) (p.1–49)",
          pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49],
          note: "Loading/Buffering, Cascaded Active BPF, Band-Reject Notch & Transfer Function Realization"
        }
      ]
    },
    {
      id: "sec-freq",
      category: "sections",
      title: "Section — Frequency Response (Ch. 3 Examples + Bode Slides)",
      pages: 23,
      status: "ready",
      sourceFile: "Sections/Paper/Freq response.pdf",
      linkedUnits: ["lec-ch3", "sec4", "mid-2024-m1"],
      pairedRanges: [
        {
          unitId: "lec-ch3",
          label: "Lec Ch. 3 Bode & Lead/Lag (p.10–31)",
          pages: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31],
          note: "Bode Plots (dB & Phase) + Series/Parallel RC & RL Lead/Lag Networks (completes 67/67 of Ch. 3!)"
        },
        {
          unitId: "sec4",
          label: "Sec 4 Handwritten Twins (p.9–14)",
          pages: [9, 10, 11, 12, 13, 14],
          note: "Exact same 7 RLC Resonance & Passive Filter problems solved in Sec 4 p.9–14"
        }
      ]
    },
    {
      id: "sec-filters",
      category: "sections",
      title: "Section — Op-Amp Fundamentals & Active Filters",
      pages: 13,
      status: "ready",
      sourceFile: "Sections/Paper/Active filters.pdf",
      linkedUnits: ["lec-opamp1", "sec-opamp", "sheet-opamp", "sec-activefilters", "examples-only"],
      pairedRanges: [
        {
          unitId: "lec-opamp1",
          label: "Lec Op-Amp (1) (p.1–49)",
          pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49],
          note: "Ideal/Finite-Gain Op-Amp, Basic Amps, s-Domain H(s), Active LPF/HPF/BPF Design"
        }
      ]
    },
    {
      id: "sec-activefilters",
      category: "sections",
      title: "Section Sheet — Active Filters (Handwritten Q20, Q25, Q27, Q30)",
      pages: 8,
      status: "ready",
      sourceFile: "Sections/Paper/sec-sheet-Activefilters.pdf",
      linkedUnits: ["sec-filters", "sheet-opamp", "sec-opamp", "lec-opamp1", "lec-opamp2"],
      pairedRanges: [
        {
          unitId: "sheet-opamp",
          label: "Sheet Op-Amp (Q20, Q25, Q27, Q30)",
          pages: [9, 11, 12, 14],
          note: "Handwritten worked solutions + MATLAB Bode verification for Active Filters sheet problems"
        }
      ]
    },

    // Problem Sheets (8 units, 122 pages)
    {
      id: "sheet1",
      category: "sheets",
      title: "Sheet 1 — Energy Storage Elements",
      pages: 2,
      status: "ready",
      sourceFile: "Sections/Sheets/Sheet 1.pdf",
      linkedUnits: ["sec1"],
      pairedRanges: [
        {
          unitId: "sec1",
          label: "Sec 1 Solutions (p.3–14)",
          pages: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
        }
      ]
    },
    {
      id: "sheet2",
      category: "sheets",
      title: "Sheet 2 — Laplace Circuit Analysis",
      pages: 2,
      status: "ready",
      sourceFile: "Sections/Sheets/Sheet 2.pdf",
      linkedUnits: ["sec2", "lec-ch2"],
      pairedRanges: [
        {
          unitId: "sec2",
          label: "Sec 2 Solutions (p.5–28)",
          pages: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28]
        }
      ]
    },
    {
      id: "sheet3",
      category: "sheets",
      title: "Sheet 3 — Transient Switching Circuits",
      pages: 7,
      status: "ready",
      sourceFile: "Sections/Sheets/Sheet 3.pdf",
      linkedUnits: ["sec5", "sec6", "lec-ch4"],
      pairedRanges: [
        {
          unitId: "sec5",
          label: "Sec 5 Time-Domain Solutions (p.17–26)",
          pages: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26]
        },
        {
          unitId: "sec6",
          label: "Sec 6 Laplace s-Domain Solutions (p.2–12)",
          pages: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
        }
      ]
    },
    {
      id: "sheet4",
      category: "sheets",
      title: "Sheet 4 — State-Space, Stability & Network Synthesis",
      pages: 2,
      status: "ready",
      sourceFile: "Sections/Sheets/Sheet 4.pdf",
      linkedUnits: ["sec7", "lec-review1"],
      pairedRanges: [
        {
          unitId: "sec7",
          label: "Sec 7 Solutions (p.4–16)",
          pages: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
        }
      ]
    },
    {
      id: "sheet-opamp",
      category: "sheets",
      title: "Sheet — Op-Amp & Active Filters",
      pages: 14,
      status: "ready",
      sourceFile: "Sections/Sheets/Sheet- OP-AMP.pdf",
      linkedUnits: ["sec-opamp", "sec-filters", "sec-activefilters", "lec-opamp1", "lec-opamp2"],
      pairedRanges: [
        {
          unitId: "sec-opamp",
          label: "Sec Op-Amp Solutions (p.1–14)",
          pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
        },
        {
          unitId: "sec-activefilters",
          label: "Active Filters Handwritten Solutions (p.1–8)",
          pages: [1, 2, 3, 4, 5, 6, 7, 8]
        }
      ]
    },
    {
      id: "sheet-ch5",
      category: "sheets",
      title: "Sheet Ch 5 — Two-Port Networks (Problems 5.1–5.10)",
      pages: 4,
      status: "ready",
      sourceFile: "Sections/Sheets/Sheet Ch 5.pdf",
      linkedUnits: ["ans-ch5", "lec-ch5", "lec-ch5-p2", "examples-only"],
      pairedRanges: [
        {
          unitId: "ans-ch5",
          label: "Answer Sheet Ch 5 (p.1–14)",
          pages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
          note: "Handwritten worked solutions for Hybrid (5.7–5.8) & Transmission (5.9–5.10)"
        }
      ]
    },
    {
      id: "ans-ch5",
      category: "sheets",
      title: "Answer Sheet Ch 5 — Handwritten Solutions (h & ABCD)",
      pages: 14,
      status: "ready",
      sourceFile: "Sections/Sheets/Answer Sheet Chapter_5-2.pdf",
      linkedUnits: ["sheet-ch5", "lec-ch5", "lec-ch5-p2"],
      pairedRanges: [
        {
          unitId: "sheet-ch5",
          label: "Sheet Ch 5 (Problems 5.7–5.10, p.3–4)",
          pages: [3, 4]
        }
      ]
    },
    {
      id: "examples-only",
      category: "sheets",
      title: "EE 241 Examples Workbook — 42 Compiled Lecture Examples",
      pages: 77,
      status: "template",
      sourceFile: "Sections/Sheets/EE241-Examples-Only.pdf",
      linkedUnits: ["sec1", "sec2", "sec3", "sec-freq", "sec-filters", "lec-ch5", "lec-ch5-p2", "lec-review1"]
    },

    // Lectures (10 units, 462 pages)
    {
      id: "lec-ch1",
      category: "lectures",
      title: "Chapter 1 — Energy Storage Elements",
      pages: 56,
      status: "template",
      sourceFile: "Lectures/Slides/Chapter (1)-2027 -.pdf",
      linkedUnits: ["sec1", "sheet1"],
      slideSegments: [
        {
          label: "Course Info, Syllabus & Grading",
          start: 1,
          end: 5,
          pairedUnitId: "sec1",
          pairedPage: 1,
          renderedPrefix: "assets/pages/lec-ch1/",
          renderedExt: "jpg"
        },
        {
          label: "Energy Storage Elements: Capacitors & Inductors (Paired with Section 1)",
          start: 6,
          end: 11,
          pairedUnitId: "sec1",
          pairedPage: 1,
          renderedPrefix: "assets/pages/lec-ch1/",
          renderedExt: "jpg"
        },
        {
          label: "Steady-State Sinusoidal Circuit Analysis (Upcoming Section)",
          start: 12,
          end: 56,
          pairedUnitId: null
        }
      ]
    },
    {
      id: "lec-ch2",
      category: "lectures",
      title: "Chapter 2 — Laplace Transform in Circuit Analysis",
      pages: 51,
      status: "template",
      sourceFile: "Lectures/Slides/Chapter (2)-2027.pdf",
      linkedUnits: ["sec2", "sec3", "sheet2"],
      slideSegments: [
        {
          label: "Title & Chapter 1 Steady-State Recap",
          start: 1,
          end: 6,
          pairedUnitId: "sec2",
          pairedPage: 1,
          renderedPrefix: "assets/pages/lec-ch2/",
          renderedExt: "jpg"
        },
        {
          label: "Laplace Transform, Table, PFE, Poles/Zeros & s-Domain Elements",
          start: 7,
          end: 21,
          pairedUnitId: "sec2",
          pairedPage: 1,
          renderedPrefix: "assets/pages/lec-ch2/",
          renderedExt: "jpg"
        },
        {
          label: "Lecture Examples 1 & 2 (Mesh & Nodal with Impulse/IC)",
          start: 22,
          end: 26,
          pairedUnitId: "sec3",
          pairedPage: 3,
          renderedPrefix: "assets/pages/lec-ch2/",
          renderedExt: "jpg"
        },
        {
          label: "Sheet 2 Examples (Q4, Q5 Superposition, Thevenin/IVT/FVT, Q9 H(s))",
          start: 27,
          end: 38,
          pairedUnitId: "sec2",
          pairedPage: 12,
          renderedPrefix: "assets/pages/lec-ch2/",
          renderedExt: "jpg"
        },
        {
          label: "Lecture Example 3 (Sinusoidal RLC via Laplace) & IVT/FVT",
          start: 39,
          end: 41,
          pairedUnitId: "sec3",
          pairedPage: 6,
          renderedPrefix: "assets/pages/lec-ch2/",
          renderedExt: "jpg"
        },
        {
          label: "Lecture Example 5 (AC Phasor Series RLC — Mid 2026 Q2.1)",
          start: 42,
          end: 44,
          pairedUnitId: "sec3",
          pairedPage: 9,
          renderedPrefix: "assets/pages/lec-ch2/",
          renderedExt: "jpg"
        },
        {
          label: "Lecture Example 4 (Switching RC via Laplace — Mid 2026 Q2.2)",
          start: 45,
          end: 47,
          pairedUnitId: "sec3",
          pairedPage: 8,
          renderedPrefix: "assets/pages/lec-ch2/",
          renderedExt: "jpg"
        },
        {
          label: "Lecture-Only Extra: Switching RL Dual Example (p.48–50) & Closing",
          start: 48,
          end: 51,
          pairedUnitId: "sec2",
          pairedPage: 11,
          renderedPrefix: "assets/pages/lec-ch2/",
          renderedExt: "jpg"
        }
      ]
    },
    {
      id: "lec-ch3",
      category: "lectures",
      title: "Chapter 3 — Frequency Response",
      pages: 67,
      status: "template",
      sourceFile: "Lectures/Slides/Chapter (3)-2027.pdf",
      linkedUnits: ["sec4", "sec-freq"],
      slideSegments: [
        {
          label: "Intro, Frequency Response & Transfer Function H(ω)",
          start: 1,
          end: 9,
          pairedUnitId: "sec4",
          pairedPage: 1,
          renderedPrefix: "assets/pages/lec-ch3/",
          renderedExt: "jpg"
        },
        {
          label: "Bode Plots & 1st-Order RC/RL Lead-Lag Networks (Paired with Freq response.pdf)",
          start: 10,
          end: 31,
          pairedUnitId: "sec-freq",
          pairedPage: 1,
          renderedPrefix: "assets/pages/lec-ch3/",
          renderedExt: "jpg"
        },
        {
          label: "Second-Order Frequency Response & Four Passive Filter Types",
          start: 32,
          end: 35,
          pairedUnitId: "sec4",
          pairedPage: 2,
          renderedPrefix: "assets/pages/lec-ch3/",
          renderedExt: "jpg"
        },
        {
          label: "Series RLC Resonance, BW, Q, Band-Pass & Band-Stop Filters",
          start: 36,
          end: 56,
          pairedUnitId: "sec4",
          pairedPage: 4,
          renderedPrefix: "assets/pages/lec-ch3/",
          renderedExt: "jpg"
        },
        {
          label: "Parallel RLC Resonance, Half-Power Frequencies, Q & Summary Table",
          start: 57,
          end: 67,
          pairedUnitId: "sec4",
          pairedPage: 7,
          renderedPrefix: "assets/pages/lec-ch3/",
          renderedExt: "jpg"
        }
      ]
    },
    {
      id: "lec-ch4",
      category: "lectures",
      title: "Chapter 4 — Applications of Laplace Transform",
      pages: 49,
      status: "template",
      sourceFile: "Lectures/Slides/Chapter (4)-2027.pdf",
      linkedUnits: ["sec5", "sec6", "sheet3"],
      slideSegments: [
        {
          label: "Intro & Overview: 1st-Order & 2nd-Order Circuits via Laplace",
          start: 1,
          end: 5,
          pairedUnitId: "sec5",
          pairedPage: 1,
          renderedPrefix: "assets/pages/lec-ch4/",
          renderedExt: "jpg"
        },
        {
          label: "Source-Free RC & RL Circuits & Time Constant τ",
          start: 6,
          end: 13,
          pairedUnitId: "sec5",
          pairedPage: 2,
          renderedPrefix: "assets/pages/lec-ch4/",
          renderedExt: "jpg"
        },
        {
          label: "Step Response of RC & RL Circuits (Zero-Input + Zero-State & Procedure)",
          start: 14,
          end: 23,
          pairedUnitId: "sec5",
          pairedPage: 7,
          renderedPrefix: "assets/pages/lec-ch4/",
          renderedExt: "jpg"
        },
        {
          label: "Lecture-Only Extra: Series RC with Sinusoidal Input V_A cos(ωt) u(t)",
          start: 24,
          end: 28,
          pairedUnitId: "sec5",
          pairedPage: 7,
          renderedPrefix: "assets/pages/lec-ch4/",
          renderedExt: "jpg"
        },
        {
          label: "Series RLC Natural Response, Damping Cases, s-Plane Poles & Stability",
          start: 29,
          end: 38,
          pairedUnitId: "sec5",
          pairedPage: 9,
          renderedPrefix: "assets/pages/lec-ch4/",
          renderedExt: "jpg"
        },
        {
          label: "Source-Free Parallel RLC & s-Domain to Time-Domain Transform",
          start: 39,
          end: 40,
          pairedUnitId: "sec5",
          pairedPage: 13,
          renderedPrefix: "assets/pages/lec-ch4/",
          renderedExt: "jpg"
        },
        {
          label: "Transfer Function H(s), Effect of Q, Network Stability & Prototype",
          start: 41,
          end: 49,
          pairedUnitId: "sec6",
          pairedPage: 1,
          renderedPrefix: "assets/pages/lec-ch4/",
          renderedExt: "jpg"
        }
      ]
    },
    {
      id: "lec-ch5",
      category: "lectures",
      title: "Chapter 5 — Two-Port Networks (z, y, h, g, ABCD & t)",
      pages: 59,
      status: "ready",
      sourceFile: "Lectures/Slides/chapter 5-2027.pdf",
      linkedUnits: ["lec-ch5-p2", "sheet-ch5", "ans-ch5", "examples-only", "final-2022-ccse", "final-general"]
    },
    {
      id: "lec-ch5-p2",
      category: "lectures",
      title: "Chapter 5 (Part II) — Conversions, Gains & Interconnections",
      pages: 30,
      status: "ready",
      sourceFile: "Lectures/Slides/chapter 5-2027 part II.pdf",
      linkedUnits: ["lec-ch5", "sheet-ch5", "ans-ch5", "final-2022-ccse", "final-general"]
    },
    {
      id: "lec-opamp1",
      category: "lectures",
      title: "Chapter 4 — Active Circuits: Op-Amp (1)",
      pages: 49,
      status: "template",
      sourceFile: "Lectures/Slides/opAmp (1).pdf",
      linkedUnits: ["sec-filters", "sheet-opamp"],
      slideSegments: [
        {
          label: "Op-Amp Basics, Transfer Curve & Ideal Model",
          start: 1,
          end: 7,
          pairedUnitId: "sec-filters",
          pairedPage: 1,
          renderedPrefix: "assets/pages/lec-opamp1/",
          renderedExt: "jpg"
        },
        {
          label: "Non-Inverting, Finite Gain Effect, Inverting, Summer & Difference Amps",
          start: 8,
          end: 16,
          pairedUnitId: "sec-filters",
          pairedPage: 3,
          renderedPrefix: "assets/pages/lec-opamp1/",
          renderedExt: "jpg"
        },
        {
          label: "General s-Domain Inverting & Non-Inverting Transfer Functions",
          start: 17,
          end: 19,
          pairedUnitId: "sec-filters",
          pairedPage: 8,
          renderedPrefix: "assets/pages/lec-opamp1/",
          renderedExt: "jpg"
        },
        {
          label: "1st-Order Inverting LPF & Step Response (Fig. 10–38)",
          start: 20,
          end: 23,
          pairedUnitId: "sec-filters",
          pairedPage: 9,
          renderedPrefix: "assets/pages/lec-opamp1/",
          renderedExt: "jpg"
        },
        {
          label: "2nd-Order Inverting BPF & Driving-Point Impedance (Fig. 11–11)",
          start: 24,
          end: 28,
          pairedUnitId: "sec-filters",
          pairedPage: 11,
          renderedPrefix: "assets/pages/lec-opamp1/",
          renderedExt: "jpg"
        },
        {
          label: "Design Exercise & Non-Inverting Divider Step Response",
          start: 29,
          end: 33,
          pairedUnitId: "sec-filters",
          pairedPage: 10,
          renderedPrefix: "assets/pages/lec-opamp1/",
          renderedExt: "jpg"
        },
        {
          label: "Active LPF, Non-Inverting LPF (+4) & Active HPF Design + Closing",
          start: 34,
          end: 49,
          pairedUnitId: "sec-filters",
          pairedPage: 12,
          renderedPrefix: "assets/pages/lec-opamp1/",
          renderedExt: "jpg"
        }
      ]
    },
    {
      id: "lec-opamp2",
      category: "lectures",
      title: "Chapter 4 — Active Circuits: Op-Amp (2)",
      pages: 49,
      status: "template",
      sourceFile: "Lectures/Slides/opAmp (2).pdf",
      linkedUnits: ["sec-opamp", "sheet-opamp"],
      slideSegments: [
        {
          label: "Op-Amp Active Filters, Loading/Buffering & Cascaded BPF Design",
          start: 1,
          end: 18,
          pairedUnitId: "sec-opamp",
          pairedPage: 1,
          renderedPrefix: "assets/pages/lec-opamp2/",
          renderedExt: "jpg"
        },
        {
          label: "Audio Pre-Amp BPF (20 Hz–20 kHz) & Series RLC Comparison",
          start: 19,
          end: 28,
          pairedUnitId: "sec-opamp",
          pairedPage: 3,
          renderedPrefix: "assets/pages/lec-opamp2/",
          renderedExt: "jpg"
        },
        {
          label: "Active Band-Reject (Notch) Filter via Parallel LPF + HPF + Summer",
          start: 29,
          end: 36,
          pairedUnitId: "sec-opamp",
          pairedPage: 4,
          renderedPrefix: "assets/pages/lec-opamp2/",
          renderedExt: "jpg"
        },
        {
          label: "Transfer Function Realization with RC + Op-Amps & Closing",
          start: 37,
          end: 49,
          pairedUnitId: "sec-opamp",
          pairedPage: 5,
          renderedPrefix: "assets/pages/lec-opamp2/",
          renderedExt: "jpg"
        }
      ]
    },
    {
      id: "lec-review1",
      category: "lectures",
      title: "Review 1 — Network Functions",
      pages: 49,
      status: "template",
      sourceFile: "Lectures/Slides/Review 1.pdf",
      linkedUnits: ["sec7", "sheet4"],
      slideSegments: [
        {
          label: "Intro, Driving-Point Impedance, Transfer Functions & Stability",
          start: 1,
          end: 9,
          pairedUnitId: "sec7",
          pairedPage: 1,
          renderedPrefix: "assets/pages/lec-review1/",
          renderedExt: "jpg"
        },
        {
          label: "1st-Order HPF/LPF, Cascade Chain Rule & Divider Functions",
          start: 10,
          end: 25,
          pairedUnitId: "sec7",
          pairedPage: 11,
          renderedPrefix: "assets/pages/lec-review1/",
          renderedExt: "jpg"
        },
        {
          label: "ZSR Forced Poles vs. Natural Poles (Charging Exponential Example)",
          start: 26,
          end: 29,
          pairedUnitId: "sec7",
          pairedPage: 14,
          renderedPrefix: "assets/pages/lec-review1/",
          renderedExt: "jpg"
        },
        {
          label: "2nd-Order Passive RLC Filters Summary Table",
          start: 30,
          end: 37,
          pairedUnitId: "sec7",
          pairedPage: 11,
          renderedPrefix: "assets/pages/lec-review1/",
          renderedExt: "jpg"
        },
        {
          label: "Poles of Z(s) vs. H(s), Network Synthesis & Critical Damping Ringing Fix",
          start: 38,
          end: 49,
          pairedUnitId: "sec7",
          pairedPage: 13,
          renderedPrefix: "assets/pages/lec-review1/",
          renderedExt: "jpg"
        }
      ]
    },
    {
      id: "lec-board2",
      category: "lectures",
      title: "Lecture 2 — Board Notes",
      pages: 3,
      status: "template",
      sourceFile: "Lectures/Boards/Lec 2.pdf",
      linkedUnits: ["sec2", "sec3"],
      slideSegments: [
        {
          label: "Lecture 2 Board Notes (Time vs. Phasor vs. s-Domain)",
          start: 1,
          end: 3,
          pairedUnitId: "sec2",
          pairedPage: 2,
          renderedPrefix: "assets/pages/lec-board2/",
          renderedExt: "jpg"
        }
      ]
    },

    // Past Exams (12 units, 71 pages)
    {
      id: "mid-2026-ece",
      category: "exams",
      title: "Midterm — ECE 2026",
      pages: 3,
      status: "template",
      sourceFile: "Exams/MID/Circuits-ECE-2026-MID.pdf"
    },
    {
      id: "mid-2025-ccse",
      category: "exams",
      title: "Midterm — CCSE 2025 (Dr. Ameer)",
      pages: 1,
      status: "template",
      sourceFile: "Exams/MID/CCSE-2025-Dr_Ameer.jpg"
    },
    {
      id: "mid-2024-m1",
      category: "exams",
      title: "Midterm — CCSE 2024 Model 1",
      pages: 4,
      status: "template",
      sourceFile: "Exams/MID/CCSE-2024-Dr_Ameer/circuit_2 model1.pdf"
    },
    {
      id: "mid-2024-m2",
      category: "exams",
      title: "Midterm — CCSE 2024 Model 2",
      pages: 4,
      status: "template",
      sourceFile: "Exams/MID/CCSE-2024-Dr_Ameer/Circuit_2 model2 .pdf"
    },
    {
      id: "mid-2024-sol1",
      category: "exams",
      title: "Midterm — CCSE 2024 Solution",
      pages: 6,
      status: "template",
      sourceFile: "Exams/MID/CCSE-2024-Dr_Ameer/Circuits 2 Midterm Solution.pdf"
    },
    {
      id: "mid-2024-sol2",
      category: "exams",
      title: "Midterm — CCSE 2024 Handwritten Solution",
      pages: 6,
      status: "template",
      sourceFile: "Exams/MID/CCSE-2024-Dr_Ameer/__حل ميد السيركتس_.pdf"
    },
    {
      id: "mid-2024-ece",
      category: "exams",
      title: "Midterm — ECE 2024 Solution (Dr. Beshoy)",
      pages: 4,
      status: "template",
      sourceFile: "Exams/MID/ECE-2024-Dr_Beshoy/Midterm Circuits2 2024(solution).pdf"
    },
    {
      id: "mid-2022-cse",
      category: "exams",
      title: "Midterm — CSE 2022 Solved",
      pages: 6,
      status: "template",
      sourceFile: "Exams/MID/CSE-2022-Dr_Ameer/Circuits midterm 2022 solved.pdf"
    },
    {
      id: "final-2025-ccse",
      category: "exams",
      title: "Final — CCSE 2025 (Dr. Ameer)",
      pages: 4,
      status: "template",
      sourceFile: "Exams/Final/CCSE-2025-Dr_Ameer/Copy of Circuits-2.pdf"
    },
    {
      id: "final-2022-ccse",
      category: "exams",
      title: "Final — CCSE 2022 (Dr. Ameer)",
      pages: 12,
      status: "template",
      sourceFile: "Exams/Final/CCSE-2022-Dr_Ameer/circuits 2 final 2022.pdf"
    },
    {
      id: "final-2022-sol",
      category: "exams",
      title: "Final — CCSE 2022 Annotated Solution",
      pages: 11,
      status: "template",
      sourceFile: "Exams/Final/CCSE-2022-Dr_Ameer/Copy of circuits final exam solution_annotated-1.pdf"
    },
    {
      id: "final-general",
      category: "exams",
      title: "Final — Circuits 2 Exam Pack",
      pages: 10,
      status: "template",
      sourceFile: "Exams/Final/circuit2 .pdf"
    }
  ]
};
