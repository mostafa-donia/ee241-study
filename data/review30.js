window.STUDY_APP_REVIEW30 = {
  titleEn: "Last 30-Min Rapid Review — EE 241",
  titleAr: "مراجعة آخر 30 دقيقة قبل الامتحان — EE 241",
  subtitleEn: "Every must-know formula, WHY each equation works, top exam traps, and exact page-by-page exam distribution.",
  subtitleAr: "كل قانون لازم تحفظه، وليه بنستخدمه (مش حفظ وخلاص)، وأخطر فخاخ الامتحانات، وتوزيعة الأسئلة على كل Unit.",
  whyCheatSheet: [
    {
      titleEn: "Why Series vs. Parallel?",
      titleAr: "ليه بنقول Series ولا Parallel؟",
      bodyEn: "Series = **one single path** → the **SAME current** $I$ flows through every element, and **voltages add** ($V = V_1 + V_2$), so **impedances add** ($Z_{eq} = Z_1 + Z_2$). Parallel = **same two nodes** → the **SAME voltage** $V$ is across every element, and **currents add** ($I = I_1 + I_2$), so **admittances add** ($Y_{eq} = Y_1 + Y_2$).",
      bodyAr: "لو العناصر في **مسار واحد** بدون تفرع = **Series** ← يعني نفس الـ **current** $I$ بيمر فيهم، والـ **voltage** بيتجمع ($V = V_1 + V_2$)، علشان كده الـ **impedance** بتتجمع ($Z_{eq} = Z_1 + Z_2$). لو متوصلين بين **نفس النقطتين (nodes)** = **Parallel** ← يعني نفس الـ **voltage** $V$ عليهم، والـ **current** بيتجمع ($I = I_1 + I_2$)، علشان كده الـ **admittance** بتتجمع ($Y_{eq} = Y_1 + Y_2$)."
    },
    {
      titleEn: "Why Multiply vs. Divide?",
      titleAr: "ليه بنضرب هنا وبنقسم هناك؟",
      bodyEn: "Use $V = I \\cdot Z$ (multiply) when you **know the current** and want the voltage drop across $Z$. Use $I = V / Z$ (divide) when you **know the voltage** across a branch and want its current. For cascaded stages $H_{total}(s) = H_1(s) \\cdot H_2(s)$ we **multiply** gains ONLY when there is **no loading** (e.g., op-amp output buffer with $Z_{out} \\approx 0$).",
      bodyAr: "بنضرب $V = I \\cdot Z$ لما تكون **عارف الـ current** وعايز تحسب الـ **voltage drop**. بنقسم $I = V / Z$ لما تكون **عارف الـ voltage** وعايز تحسب الـ **current**. وفي الـ cascade بنضرب $H_{total} = H_1 \\cdot H_2$ **فقط** لو مفيش **loading effect** (زي إن المرحلة الأولى تكون op-amp عندها $Z_{out} \\approx 0$)."
    },
    {
      titleEn: "Voltage Divider vs. Current Divider (Which One Goes on Top?)",
      titleAr: "الـ Voltage Divider ولا Current Divider (مين فوق ومين تحت؟)",
      bodyEn: "Voltage divider (series): **target** $Z$ on top → $V_x = V_s \\cdot \\frac{Z_x}{Z_1 + Z_2}$ because the **bigger** impedance takes the **bigger** share of voltage. Current divider (parallel): **other** $Z$ on top → $I_1 = I_s \\cdot \\frac{Z_2}{Z_1 + Z_2}$ because current prefers the **smaller** resistance (easier path)!",
      bodyAr: "في الـ **Voltage Divider** (مع Series): المقاومة **اللي عايز عليها الجهد** هي اللي فوق ← $V_x = V_s \\cdot \\frac{Z_x}{Z_1 + Z_2}$ لأن الـ impedance الأكبر بتاخد voltage أكبر. أما في الـ **Current Divider** (مع Parallel): المقاومة **التانية** هي اللي فوق ← $I_1 = I_s \\cdot \\frac{Z_2}{Z_1 + Z_2}$ لأن الـ current بيمشي أكتر في الطريق الأسهل (المقاومة الأصغر)!"
    },
    {
      titleEn: "Why Derivative vs. Integral for C & L?",
      titleAr: "ليه تفاضل مرة وتكامل مرة مع الـ Capacitor و الـ Inductor؟",
      bodyEn: "A **capacitor** stores energy in electric field ($q = Cv$) so $v_c$ **cannot jump** instantaneously → $i_c = C\\frac{dv_c}{dt}$. An **inductor** stores energy in magnetic field ($\\lambda = Li$) so $i_L$ **cannot jump** instantaneously → $v_L = L\\frac{di_L}{dt}$. You **differentiate** when given the smooth variable ($v_c$ or $i_L$); you **integrate** to find it!",
      bodyAr: "الـ **capacitor** بيخزن طاقة في مجال كهربي علشان كده الـ $v_c$ **ماينفعش ينط فجأة** ← $i_c = C\\frac{dv_c}{dt}$. والـ **inductor** بيخزن طاقة في مجال مغناطيسي علشان كده الـ $i_L$ **ماينفعش ينط فجأة** ← $v_L = L\\frac{di_L}{dt}$. بنعمل **تفاضل** لو مديك الحاجة الناعمة ($v_c$ أو $i_L$)، وبنعمل **تكامل** لو عايز تجيبها!"
    },
    {
      titleEn: "Why Open Circuit (OC) vs. Short Circuit (SC) in Two-Ports?",
      titleAr: "ليه بنعمل Open Circuit و Short Circuit في الـ Two-Port؟",
      bodyEn: "Every two-port equation has **two terms** (e.g. $V_1 = z_{11}I_1 + z_{12}I_2$). To isolate **one parameter** without solving simultaneous equations, you zero one independent variable: **OC ($I = 0$)** kills the current term (used for $z$, $h_{11}/h_{21}$ reverse, $ABCD$ $A/C$); **SC ($V = 0$)** kills the voltage term (used for $y$, $h_{11}/h_{21}$ forward, $ABCD$ $B/D$).",
      bodyAr: "كل معادلة في الـ **two-port** فيها **ترمين** (زي $V_1 = z_{11}I_1 + z_{12}I_2$). علشان تجيب parameter واحد بس من غير ما تحل معادلتين في مجهولين، بنصفّر واحد من المتغيرات المستقلة: الـ **Open Circuit (OC)** بيخلّي $I=0$ فيطير ترم التيار، والـ **Short Circuit (SC)** بيخلّي $V=0$ فيطير ترم الجهد!"
    },
    {
      titleEn: "Why Virtual Short Works in Op-Amps (and When It Fails!)",
      titleAr: "ليه بنقول $V_+ = V_-$ في الـ Op-Amp؟ وإمتى تبقى غلط؟",
      bodyEn: "With **negative feedback** (output connected back to the **−** terminal) and huge open-loop gain $A \\to \\infty$, a finite output $V_o = A(V_+ - V_-)$ forces $V_+ - V_- = V_o/A \\to 0$, so **$V_+ \\approx V_-$**. Because input impedance is huge, **$I_+ = I_- = 0$**. That's why inverting gain is $-Z_F/Z_1$ and non-inverting gain is $1 + Z_2/Z_1$.",
      bodyAr: "لما يكون فيه **negative feedback** (الخرج راجع للطرف السالب `−`) والـ open-loop gain كبير جداً $A \\to \\infty$، فعلشان $V_o = A(V_+ - V_-)$ يفضل رقم محدود لازم $(V_+ - V_-) \\to 0$ يعني **$V_+ \\approx V_-$**! وبما إن مقاومة الدخل ضخمة فـ **$I_+ = I_- = 0$**. علشان كده الـ inverting gain بيساوي $-Z_F/Z_1$ والـ non-inverting بيساوي $1 + Z_2/Z_1$."
    }
  ],
  blocks: [
    {
      id: "r1",
      time: "0–4 min",
      unitId: "sec1",
      page: 1,
      qbankTopic: "sec1",
      titleEn: "1. Energy Storage (C & L, DC Steady-State & Continuity)",
      titleAr: "1. عناصر التخزين (Capacitor & Inductor و DC Steady-State)",
      formulas: [
        { label: "Capacitor V–I & Energy", latex: "i_c = C\\frac{dv_c}{dt},\\quad W_C = \\frac{1}{2}Cv^2 = \\frac{QV}{2} = \\frac{Q^2}{2C}" },
        { label: "Inductor V–I & Energy", latex: "v_L = L\\frac{di_L}{dt},\\quad W_L = \\frac{1}{2}Li^2" },
        { label: "DC Steady-State", latex: "C \\to \\text{Open Circuit } (i_c=0),\\quad L \\to \\text{Short Circuit } (v_L=0)" }
      ],
      whyEn: "At DC, nothing changes with time ($d/dt = 0$). So $i_c = C(0) = 0$ (acts like OC) and $v_L = L(0) = 0$ (acts like SC). Energy has the $\\frac{1}{2}$ factor because charging from $0$ to $v$ integrates a triangle: $\\int_0^v Cv\\,dv = \\frac{1}{2}Cv^2$.",
      whyAr: "في الـ **DC steady-state** مفيش تغير مع الزمن ($d/dt = 0$) ← فـ $i_c = 0$ (الـ capacitor كأنه **OC**) و $v_L = 0$ (الـ inductor كأنه **SC**). وسبب الـ $\\frac{1}{2}$ في الطاقة إنك بتكامل مثلث الشحن من $0$ لـ $v$: $\\int_0^v Cv\\,dv = \\frac{1}{2}Cv^2$.",
      trapsEn: [
        "Continuity rule: $v_c(0^+) = v_c(0^-)$ and $i_L(0^+) = i_L(0^-)$ (only for finite $i_c$ / $v_L$).",
        "Don't forget passive sign convention: $P = v \\cdot i$ (+ absorbs, − delivers).",
        "Series $C$ adds reciprocally (like parallel $R$); parallel $C$ adds directly!"
      ],
      trapsAr: [
        "قاعدة الـ continuity: **$v_c(0^+) = v_c(0^-)$** و **$i_L(0^+) = i_L(0^-)$**.",
        "راجع الـ passive sign convention: لو التيار داخل الموجب يبقى $P = vi > 0$ (بيمتص طاقة).",
        "الـ Capacitors في الـ **series** بتتجمع بالمقلوب (زي parallel resistors)، وفي الـ **parallel** بتتجمع عادي!"
      ]
    },
    {
      id: "r2",
      time: "4–9 min",
      unitId: "sec2",
      page: 1,
      qbankTopic: "laplace-s-domain",
      titleEn: "2. Laplace Transform & s-Domain Circuit Models",
      titleAr: "2. الـ Laplace Transform والـ s-Domain",
      formulas: [
        { label: "s-Domain Impedances", latex: "Z_R = R,\\quad Z_L = sL,\\quad Z_C = \\frac{1}{sC}" },
        { label: "Initial Value / Final Value", latex: "f(0^+) = \\lim_{s\\to\\infty} sF(s),\\quad f(\\infty) = \\lim_{s\\to 0} sF(s)" },
        { label: "Common Pairs", latex: "\\mathcal{L}\\{e^{-at}u(t)\\} = \\frac{1}{s+a},\\quad \\mathcal{L}\\{\\cos\\omega t\\} = \\frac{s}{s^2+\\omega^2}" }
      ],
      whyEn: "Why leave time domain? Because $d/dt$ becomes **multiply by $s$**, and $\\int dt$ becomes **divide by $s$**! So nasty differential equations turn into simple Ohm's Law algebra with $Z_L = sL$ and $Z_C = 1/(sC)$.",
      whyAr: "ليه بنحوّل للـ **s-domain**؟ علشان التفاضل $d/dt$ بيتحول لـ **ضرب في $s$** والتكامل $\\int dt$ بيتحول لـ **قسمة على $s$**! فالمعادلات التفاضلية الصعبة بتتحول لقانون أوم عادي وجبر بسيط!",
      trapsEn: [
        "Only apply FVT ($s \\to 0$) if ALL poles of $sF(s)$ lie strictly in the Left Half-Plane (Re(s) < 0).",
        "Do NOT forget initial condition sources: $sL$ gets $Li(0^-)$ series voltage source; $1/(sC)$ gets $v(0^-)/s$ series voltage source.",
        "In partial fractions for repeated pole $(s+a)^2$, you MUST include BOTH $\\frac{A}{s+a} + \\frac{B}{(s+a)^2}$."
      ],
      trapsAr: [
        "ممنوع تطبق **FVT** ($s\\to 0$) إلا لو كل الـ poles بتاعة $sF(s)$ في النص الشمال (LHP).",
        "متنساش مصادر الـ **initial conditions**: الـ inductor بياخد $Li(0^-)$ والـ capacitor بياخد $v(0^-)/s$.",
        "في الـ partial fractions مع pole متكرر $(s+a)^2$ لازم تكتب **الترمين** $\\frac{A}{s+a} + \\frac{B}{(s+a)^2}$!"
      ]
    },
    {
      id: "r3",
      time: "9–14 min",
      unitId: "sec4",
      page: 1,
      qbankTopic: "frequency-response-filters",
      titleEn: "3. Frequency Response, Bode Plots & RLC Resonance",
      titleAr: "3. الـ Frequency Response والـ Bode Plots والـ Resonance",
      formulas: [
        { label: "Decibel Gain", latex: "|H|_{dB} = 20\\log_{10}|H(j\\omega)|\\quad (\\text{half-power } = -3\\text{ dB} = 0.707|H|_{max})" },
        { label: "Resonant Frequency & BW", latex: "\\omega_0 = \\frac{1}{\\sqrt{LC}},\\quad BW = \\omega_2 - \\omega_1 = \\frac{\\omega_0}{Q}" },
        { label: "Series vs. Parallel RLC", latex: "\\text{Series: } BW=\\frac{R}{L},\\; Q=\\frac{\\omega_0 L}{R} \\quad|\\quad \\text{Parallel: } BW=\\frac{1}{RC},\\; Q=\\omega_0 RC" }
      ],
      whyEn: "Resonance happens when inductive and capacitive reactances cancel ($X_L = X_C \\Rightarrow \\omega_0 L = \\frac{1}{\\omega_0 C} \\Rightarrow \\omega_0 = \\frac{1}{\\sqrt{LC}}$). In **series RLC**, total $Z$ drops to its **minimum** ($R$), so current peaks! In **parallel RLC**, total $Y$ drops to its **minimum** ($1/R$), so $Z$ and voltage peak!",
      whyAr: "الـ **resonance** بيحصل لما تأثير الـ $L$ والـ $C$ يلغي بعضه ($X_L = X_C \\Rightarrow \\omega_0 = 1/\\sqrt{LC}$). في الـ **series RLC** الـ impedance بتقل لأصغر قيمة ($R$) فالتيار بيكون أقصى ما يمكن. في الـ **parallel RLC** الـ admittance بتقل لأصغر قيمة ($1/R$) فالجهد والـ $Z$ بيكونوا أقصى ما يمكن!",
      trapsEn: [
        "Use $20\\log_{10}$ for voltage/current ratios ($H_v, H_i$), NOT $10\\log_{10}$ (which is for power).",
        "When $Q \\ge 10$, approximate $\\omega_{1,2} \\approx \\omega_0 \\mp BW/2$; otherwise solve the exact quadratic!",
        "Check whether the question gives $f$ (Hz) or $\\omega = 2\\pi f$ (rad/s)!"
      ],
      trapsAr: [
        "استخدم **$20\\log_{10}$** مع الجهد والتيار، مش $10\\log_{10}$ (دي للـ power بس).",
        "لو $Q \\ge 10$ تقدر تقرب $\\omega_{1,2} \\approx \\omega_0 \\mp BW/2$، غير كده حل المعادلة التربيعية!",
        "خد بالك جداً هل السؤال مديك **$f$ (Hz)** ولا **$\\omega = 2\\pi f$ (rad/s)**!"
      ]
    },
    {
      id: "r4",
      time: "14–19 min",
      unitId: "sec5",
      page: 1,
      qbankTopic: "first-order-rc-rl",
      titleEn: "4. 1st-Order & 2nd-Order Transients (RC, RL, RLC)",
      titleAr: "4. دوائر الـ Transient من الدرجة الأولى والتانية (RC, RL, RLC)",
      formulas: [
        { label: "Universal 1st-Order Formula", latex: "x(t) = x(\\infty) + [x(0^+) - x(\\infty)]\\,e^{-t/\\tau},\\quad \\tau_{RC}=R_{th}C,\\; \\tau_{RL}=\\frac{L}{R_{th}}" },
        { label: "2nd-Order Damping", latex: "\\alpha_{\\text{ser}} = \\frac{R}{2L},\\quad \\alpha_{\\text{par}} = \\frac{1}{2RC},\\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}" },
        { label: "Damping Cases", latex: "\\alpha > \\omega_0\\;(\\text{Over}),\\quad \\alpha = \\omega_0\\;(\\text{Critical}),\\quad \\alpha < \\omega_0\\;(\\text{Under: }\\omega_d=\\sqrt{\\omega_0^2-\\alpha^2})" }
      ],
      whyEn: "Why $R_{th}$? Because to find how fast energy drains after switching ($t > 0$), you kill independent sources and look into the capacitor/inductor terminals — the resistance it *sees* determines the decay speed $\\tau$!",
      whyAr: "ليه بنستخدم **$R_{th}$**؟ علشان نعرف الطاقة بتتفرغ بسرعة أد إيه بعد ما الـ switch يتحرك ($t>0$)، بنطفي المصادر المستقلة ونبص من أطراف الـ $C$ أو الـ $L$ — المقاومة اللي شايفها هي اللي بتحدد زمن التفريغ $\\tau$!",
      trapsEn: [
        "Always find $x(0^-)$ from the circuit **before** switching, then transfer ONLY $v_C$ or $i_L$ to $0^+$!",
        "Check if the switch **stays** in position B forever ($t\\to\\infty$) or switches a second time.",
        "In 2nd-order, verify series vs. parallel before picking $\\alpha = R/(2L)$ vs. $\\alpha = 1/(2RC)$!"
      ],
      trapsAr: [
        "هات **$x(0^-)$** قبل الـ switch ما يتحرك، وبعدين انقل **بس** $v_C$ أو $i_L$ لـ $0^+$ (مش أي متغير تاني!).",
        "راجع هل الدائرة **series** ولا **parallel** قبل ما تختار $\\alpha = R/(2L)$ ولا $\\alpha = 1/(2RC)$."
      ]
    },
    {
      id: "r5",
      time: "19–23 min",
      unitId: "sec7",
      page: 1,
      qbankTopic: "state-space-realization",
      titleEn: "5. State-Space, Stability & Network Synthesis",
      titleAr: "5. الـ State-Space والـ Stability",
      formulas: [
        { label: "State Equations", latex: "\\dot{\\mathbf{x}} = \\mathbf{A}\\mathbf{x} + \\mathbf{B}\\mathbf{u},\\quad \\mathbf{y} = \\mathbf{C}\\mathbf{x} + \\mathbf{D}\\mathbf{u}" },
        { label: "Transfer Function from State-Space", latex: "H(s) = \\mathbf{C}(s\\mathbf{I}-\\mathbf{A})^{-1}\\mathbf{B} + \\mathbf{D}" }
      ],
      whyEn: "Why pick capacitor voltages ($v_C$) and inductor currents ($i_L$) as **state variables**? Because knowing those exact numbers at $t=0$ completely predicts the entire future of the circuit (they represent the stored energy!).",
      whyAr: "ليه بنختار **$v_C$** و **$i_L$** هما الـ **state variables**؟ لأنهم هما المتغيرات اللي بتخزن الطاقة في الدائرة — لو عرفت قيمتهم عند $t=0$ تقدر تحدد مستقبل الدائرة كله!",
      trapsEn: [
        "Eigenvalues of $\\mathbf{A}$ = roots of $\\det(s\\mathbf{I}-\\mathbf{A})=0$ = poles of $H(s)$!",
        "System is strictly stable iff ALL poles have $\\text{Re}(s) < 0$ (Left Half-Plane)."
      ],
      trapsAr: [
        "الـ eigenvalues بتاعة المصفوفة $\\mathbf{A}$ هي نفسها الـ **poles** بتاعة الـ transfer function $H(s)$!",
        "النظام **stable** بس لو كل الـ poles في النص الشمال ($\\text{Re}(s) < 0$)."
      ]
    },
    {
      id: "r6",
      time: "23–26 min",
      unitId: "sec-activefilters",
      page: 1,
      qbankTopic: "opamp-active-filters",
      titleEn: "6. Op-Amps & Active Filters",
      titleAr: "6. الـ Op-Amps والـ Active Filters",
      formulas: [
        { label: "Inverting & Non-Inverting", latex: "H_{\\text{inv}}(s) = -\\frac{Z_F}{Z_1},\\quad H_{\\text{non-inv}}(s) = 1 + \\frac{Z_2}{Z_1}" },
        { label: "Cutoff & GBW", latex: "f_c = \\frac{1}{2\\pi RC},\\quad GB_{\\min} = |K|\\cdot f_c" }
      ],
      whyEn: "Why cascade **Active → Passive** and NOT Passive → Active? An ideal op-amp has $Z_{out} \\approx 0$, so driving a passive stage causes **no loading** and total gain is simply $H_1 \\cdot H_2$. In reverse, the passive stage gets loaded down!",
      whyAr: "ليه بنوصل **Active ← Passive** ومش العكس؟ لأن الـ op-amp عنده $Z_{out} \\approx 0$ فما بيحصلش **loading effect** على المرحلة اللي بعده، فنضرب الـ gains عادي ($H_1 \\cdot H_2$).",
      trapsEn: [
        "Watch the $2\\pi$ trap: $\\omega_c = 1/(RC)$ (rad/s) vs. $f_c = 1/(2\\pi RC)$ (Hz) — Q25(c) handwritten sheet omits $2\\pi$!",
        "Non-inverting gain is $1 + R_2/R_1$ (NOT $R_2/R_1$): for $K=100, R_1=1\\text{k}\\Omega \\Rightarrow R_2 = 99\\text{k}\\Omega$!"
      ],
      trapsAr: [
        "فخ الـ **$2\\pi$**: فرّق بين $\\omega_c = 1/(RC)$ (rad/s) و $f_c = 1/(2\\pi RC)$ (Hz) — موجود غلط مطبعي في ورقة Q25(c)!",
        "في الـ non-inverting القانون **$1 + R_2/R_1$** مش $R_2/R_1$ (لو $K=100$ و $R_1=1\\text{k}\\Omega$ يبقى $R_2=99\\text{k}\\Omega$)."
      ]
    },
    {
      id: "r7",
      time: "26–30 min",
      unitId: "lec-ch5",
      page: 1,
      qbankTopic: "two-port-networks",
      titleEn: "7. Two-Port Networks (z, y, h, g, ABCD, t)",
      titleAr: "7. الـ Two-Port Networks (كل الـ Parameters والتوصيلات)",
      formulas: [
        { label: "Interconnection Rules", latex: "\\text{Series: }\\mathbf{Z}_1+\\mathbf{Z}_2,\\;\\text{Parallel: }\\mathbf{Y}_1+\\mathbf{Y}_2,\\;\\text{Cascade: }\\mathbf{T}_1\\mathbf{T}_2,\\;\\text{S-P: }\\mathbf{H}_1+\\mathbf{H}_2,\\;\\text{P-S: }\\mathbf{G}_1+\\mathbf{G}_2" },
        { label: "Reciprocity / Symmetry", latex: "z_{12}=z_{21},\\; y_{12}=y_{21},\\; h_{12}=-h_{21},\\; AD-BC=1 \\quad|\\quad \\text{Sym: } z_{11}=z_{22},\\; A=D" }
      ],
      whyEn: "Why do different interconnections add different matrices? Because Series shares $I$ and **adds $V$** (that's $[Z]$!). Parallel shares $V$ and **adds $I$** (that's $[Y]$!). Cascade feeds output straight into next input (**multiplies $[T]$!**).",
      whyAr: "ليه كل توصيلة بتجمع matrix معينة؟ الـ **Series** بيجمع الجهود $V$ ← فنجمع **$[Z]$**! الـ **Parallel** بيجمع التيارات $I$ ← فنجمع **$[Y]$**! الـ **Cascade** بيدخل خرج الأول على دخل التاني ← فنضرب **$[T]$**!",
      trapsEn: [
        "CRITICAL: $[t] \\neq [T]^{-1}$! Inverse transmission uses $a=D/\\Delta_T, b=B/\\Delta_T, c=C/\\Delta_T, d=A/\\Delta_T$.",
        "Exam Pack p.1 student pen marks are WRONG on Q1 (ans: d, OC reverse) and Q4 (ans: a, $A=D$ for symmetry)!",
        "Lecture Slide 14 (Ch.5 Part I) has wrong ammeter equations ($V=z_{12}I$) — ammeter shorts output ($V_2=0$) so it measures $|y_{21}|V$!"
      ],
      trapsAr: [
        "فخ خطير: **$[t] \\neq [T]^{-1}$**! استخدم $a=D/\\Delta_T, b=B/\\Delta_T, c=C/\\Delta_T, d=A/\\Delta_T$.",
        "في ورق الامتحان (Final Pack p.1) إجابة الطالب بالقلم **غلط** في Q1 (الصح d) و Q4 (الصح a: $A=D$).",
        "سلايد 14 في Ch.5 Part I فيه غلط في معادلة الأميتر — الأميتر بيعمل short circuit ($V_2=0$) فبيقيس $|y_{21}|V$ مش $z_{12}$!"
      ]
    }
  ]
};
