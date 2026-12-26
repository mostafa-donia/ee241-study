window.STUDY_APP_CROPS = window.STUDY_APP_CROPS || {};

window.STUDY_APP_CROPS["sec5"] = {
  17: {
    label: "Sheet 3 — Q2 (Source-Free RL Switching)",
    image: "assets/crops/sheet3/q2.png",
    askedEn: "Given a DC circuit where the switch opens at $t = 0$ after being closed for a long time, find the inductor current $i_o(t)$ and the voltage $v_o(t)$ across the $60\\,\\Omega \\parallel 15\\,\\Omega$ load for $t \\ge 0$.",
    askedAr: "عندك دايرة DC الـ switch فيها كان مقفول لفترة طويلة واتفتح عند $t = 0$. المطلوب تجيب تيار الـ inductor $i_o(t)$ والـ voltage $v_o(t)$ على الفرع $60\\,\\Omega \\parallel 15\\,\\Omega$ لكل $t \\ge 0$.",
    whyStepsEn: [
      "**Why treat $L$ as a short circuit at $t < 0$?** Because the switch was closed for a long time (DC steady state), so $di/dt = 0$ and $v_L = L\\frac{di}{dt} = 0$, letting us find $i_o(0^-) = 0.6\\text{ A}$ by simple Ohm's law and current division.",
      "**Why drop the entire left side for $t \\ge 0$?** Opening the switch isolates the $50\\text{ V}$ source, $20\\,\\Omega$, $75\\,\\Omega$, and $50\\,\\Omega$ resistors from the inductor loop, leaving a pure source-free RL circuit where $L = 0.02\\text{ H}$ discharges into $R_{\\text{eq}} = 3 + (60 \\parallel 15) = 15\\,\\Omega$.",
      "**Why use $\\tau = L/R_{\\text{eq}}$ instead of $R_{\\text{eq}}C$?** Because an inductor stores magnetic energy $\\frac{1}{2}Li^2$; larger resistance dissipates energy faster (smaller $\\tau = \\frac{0.02}{15} = \\frac{1}{750}\\text{ s}$), so $i_o(t) = 0.6\\,e^{-750t}\\text{ A}$.",
      "**Why is there a negative sign in $v_o(t) = -i_o(t) \\cdot 12$?** The arrow for $i_o$ runs downward through $L$ and returns upward through the $60\\,\\Omega \\parallel 15\\,\\Omega = 12\\,\\Omega$ pair, entering the **minus** terminal of $v_o$ (passive sign convention violated), so $v_o(t) = -7.2\\,e^{-750t}\\text{ V}$."
    ],
    whyStepsAr: [
      "**ليه اعتبرنا الـ inductor كأنه short circuit قبل $t = 0$؟** عشان الـ switch كان مقفول لفترة طويلة (DC steady state)، فالتيار ثابت ومفيش تغير ($di/dt = 0 \\Rightarrow v_L = 0$). ساعتها نجيب $i_o(0^-) = 0.6\\text{ A}$ بـ Ohm's law و current divider عادي جداً.",
      "**ليه رمينا الجزء الشمال كله عند $t \\ge 0$؟** أول ما الـ switch اتفتح فصل الـ $50\\text{ V}$ وباقي المقاومات الشمال عن الـ inductor، فبقت دايرة source-free RL بسيطة: الـ $L = 0.02\\text{ H}$ بتفرّغ في $R_{\\text{eq}} = 3 + (60 \\parallel 15) = 15\\,\\Omega$.",
      "**ليه $\\tau = L/R_{\\text{eq}}$ مش $R_{\\text{eq}}C$؟** لأن الـ inductor بيخزن طاقة مغناطيسية $\\frac{1}{2}Li^2$؛ كل ما المقاومة تكبر الطاقة تخلص أسرع، يعني $\\tau = \\frac{0.02}{15} = \\frac{1}{750}\\text{ s}$ يصغر، فيطلع $i_o(t) = 0.6\\,e^{-750t}\\text{ A}$.",
      "**ليه في سالب في $v_o(t) = -i_o(t) \\cdot 12$؟** لأن اتجاه $i_o$ نازل في الـ inductor وبيلف يطلع في المقاومة المكافئة $60 \\parallel 15 = 12\\,\\Omega$، يعني بيدخل من الطرف **السالب** بتاع $v_o$ (عكس الـ passive sign convention)، عشان كده $v_o(t) = -7.2\\,e^{-750t}\\text{ V}$."
    ]
  },

  18: {
    label: "Sheet 3 — Q22 (Switched RC Step Response)",
    image: "assets/crops/sheet3/q22.png",
    askedEn: "Find the capacitor voltage $v(t)$ for $t > 0$ after the switch flips from position A to position B at $t = 0$, and evaluate $v(1\\text{ s})$ and $v(4\\text{ s})$.",
    askedAr: "المطلوب تجيب الـ capacitor voltage $v(t)$ لكل $t > 0$ بعد ما الـ switch يتحرك من position A لـ position B عند $t = 0$، وتحسب قيمته عند $t = 1\\text{ s}$ و $t = 4\\text{ s}$.",
    whyStepsEn: [
      "**Why use a voltage divider at position A ($t < 0$)?** In DC steady state the capacitor acts as an open circuit, drawing zero current, so $v(0^-)$ equals the exact voltage across the $5\\text{ k}\\Omega$ resistor: $24 \\cdot \\frac{5}{3+5} = 15\\text{ V}$.",
      "**Why can $v(0^+) = v(0^-)$ while current jumps?** A capacitor cannot change its voltage instantaneously without an infinite current impulse ($i_C = C\\frac{dv}{dt}$), so the voltage immediately after switching at B stays $15\\text{ V}$.",
      "**Why is $R_{\\text{eq}} = 4\\text{ k}\\Omega$ and $v(\\infty) = 30\\text{ V}$ at position B?** Flipping to B completely disconnects the left $24\\text{ V}$ network; only the $30\\text{ V}$ source in series with $4\\text{ k}\\Omega$ charges $C = 0.5\\text{ mF}$, giving $\\tau = RC = 2\\text{ s}$.",
      "**Why use the universal formula $v(t) = v(\\infty) + [v(0^+) - v(\\infty)]e^{-t/\\tau}$?** It guarantees both boundary conditions automatically: at $t = 0$ it gives $v(0^+) = 15\\text{ V}$, and as $t \\to \\infty$ the exponential dies out to leave $v(\\infty) = 30\\text{ V}$."
    ],
    whyStepsAr: [
      "**ليه استخدمنا voltage divider عند position A قبل $t = 0$؟** لأن في الـ DC steady state الـ capacitor بيبقى open circuit مبيسحبش تيار، فجهده $v(0^-)$ هو نفس الجهد على مقاومة الـ $5\\text{ k}\\Omega$: $24 \\times \\frac{5}{3+5} = 15\\text{ V}$.",
      "**ليه $v(0^+) = v(0^-)$؟** لأن الـ capacitor مستحيل يغير جهده فجأة في لحظة (ده محتاج تيار لا نهائي من $i_C = C\\frac{dv}{dt}$)، فبيحافظ على الـ $15\\text{ V}$ لحظة النقل لـ B.",
      "**ليه عند position B خدنا $R_{\\text{eq}} = 4\\text{ k}\\Omega$ و $v(\\infty) = 30\\text{ V}$؟** أول ما نقلنا لـ B، الجزء الشمال اتفصل تماماً، وفضل مصدر الـ $30\\text{ V}$ ومقاومة الـ $4\\text{ k}\\Omega$ هما اللي بيشحنوا الـ $C = 0.5\\text{ mF}$، يعني $\\tau = RC = 2\\text{ s}$.",
      "**ليه القانون العام $v(t) = v(\\infty) + [v(0^+) - v(\\infty)]e^{-t/\\tau}$؟** لأنه بيضمن الشرطين أوتوماتيك: عند $t = 0$ يرجّع $15\\text{ V}$، وعند $t \\to \\infty$ الـ exponential يروح بصفر ويفضل $30\\text{ V}$."
    ]
  },

  19: {
    label: "Sheet 3 — Q20 Part 1/3 (Two-Switch RL: 0 ≤ t < 4 s)",
    image: "assets/crops/sheet3/q20.png",
    askedEn: "Switch $S_1$ closes at $t = 0$ and switch $S_2$ closes $4\\text{ s}$ later. Find the inductor current $i(t)$ for all $t > 0$, plus its values at $t = 2\\text{ s}$ and $t = 5\\text{ s}$. (Part 1: first interval $0 \\le t < 4\\text{ s}$.)",
    askedAr: "الـ switch $S_1$ بيقفل عند $t = 0$ و $S_2$ بيقفل بعدها بـ $4\\text{ s}$. المطلوب تيار الـ inductor $i(t)$ لكل $t > 0$ وقيمته عند $t = 2\\text{ s}$ و $t = 5\\text{ s}$. (الجزء الأول: الفترة $0 \\le t < 4\\text{ s}$.)",
    whyStepsEn: [
      "**Why split the problem into two separate time intervals?** Because the circuit topology changes at $t = 4\\text{ s}$ when $S_2$ closes, so the differential equation's $R_{\\text{eq}}$, $\\tau$, and target $i(\\infty)$ are completely different before and after $t = 4\\text{ s}$.",
      "**Why pretend $S_2$ never closes during $0 \\le t < 4\\text{ s}$?** Causality: the inductor cannot 'know' $S_2$ will close at $t = 4\\text{ s}$, so during $[0, 4)$ it evolves purely toward the first circuit's virtual steady-state $i(\\infty) = \\frac{40}{4+6} = 4\\text{ A}$ with $\\tau_1 = \\frac{5}{10} = 0.5\\text{ s}$.",
      "**Why is $i(0^+) = 0$?** Before $t = 0$, $S_1$ is open so no source drives the $5\\text{ H}$ inductor; continuity of inductor current forces $i(0^+) = i(0^-) = 0$."
    ],
    whyStepsAr: [
      "**ليه قسمنا المسألة لفترتين زمنيتين؟** لأن شكل الدايرة بيتغير عند $t = 4\\text{ s}$ لما $S_2$ يقفل، فبالتالي الـ $R_{\\text{eq}}$ و $\\tau$ و $i(\\infty)$ كلهم بيتغيروا بعد $t = 4\\text{ s}$.",
      "**ليه اتعاملنا في الفترة $0 \\le t < 4\\text{ s}$ كأن $S_2$ عمره ما هيقفل؟** لأن الدايرة لسه متعرفش إن $S_2$ هيقفل بعدين (causality)، فالـ inductor بيتحرك ناحية القيمة المستقرة الافتراضية للدايرة الأولى: $i(\\infty) = \\frac{40}{4+6} = 4\\text{ A}$ مع $\\tau_1 = \\frac{5}{10} = 0.5\\text{ s}$.",
      "**ليه $i(0^+) = 0$؟** قبل $t = 0$ الـ $S_1$ كان مفتوح ومفيش تيار في الـ inductor، وبسبب استمرارية تيار الملف يبقى $i(0^+) = i(0^-) = 0$."
    ]
  },

  20: {
    label: "Sheet 3 — Q20 Part 2/3 (Transition at t = 4 s & Nodal)",
    image: "assets/crops/sheet3/q20.png",
    askedEn: "Find the new initial condition $i(4^+)$, the final steady-state current $i(\\infty)$, and the new time constant $\\tau_2$ after $S_2$ closes at $t = 4\\text{ s}$.",
    askedAr: "المطلوب تجيب الشرط الابتدائي الجديد $i(4^+)$، والتيار النهائي $i(\\infty)$، والـ time constant الجديد $\\tau_2$ بعد ما $S_2$ يقفل عند $t = 4\\text{ s}$.",
    whyStepsEn: [
      "**Why evaluate $i(4^-)$ from the first interval's formula?** By inductor current continuity, the starting current for interval 2 must equal the ending current of interval 1: $i(4^+) = i(4^-) = 4(1 - e^{-8}) \\approx 3.998\\text{ A}$.",
      "**Why use Nodal Analysis at $t \\to \\infty$ instead of a single loop?** With both $S_1$ and $S_2$ closed, two voltage sources ($40\\text{ V}$ and $10\\text{ V}$) feed node $P$ simultaneously through three branches; KCL at $P$ (with $L$ shorted) gives one linear equation for $V_P$, then $i(\\infty) = V_P / 6$.",
      "**Why deactivate both voltage sources to find $\\tau_2$?** The time constant depends only on the natural (homogeneous) circuit: shorting the $40\\text{ V}$ and $10\\text{ V}$ sources puts $4\\,\\Omega \\parallel 2\\,\\Omega$ in series with $6\\,\\Omega$, giving $R_{\\text{eq}} = \\frac{22}{3}\\,\\Omega$ and $\\tau_2 = \\frac{L}{R_{\\text{eq}}}$."
    ],
    whyStepsAr: [
      "**ليه عوضنا $t = 4$ في معادلة الفترة الأولى عشان نجيب $i(4^+)$؟** لأن تيار الـ inductor مابينطش لحظياً، فبداية الفترة التانية هي بالضبط نهاية الفترة الأولى: $i(4^+) = i(4^-) = 4(1 - e^{-8}) \\approx 3.998\\text{ A}$.",
      "**ليه استخدمنا Nodal Analysis عند $t \\to \\infty$ بدل loop واحد؟** لأن لما $S_1$ و $S_2$ الاتنين يقفلوا بيبقى فيه مصدرين ($40\\text{ V}$ و $10\\text{ V}$) متوصلين بنفس الـ node $P$ من 3 فروع. معادلة KCL واحدة (والملف short circuit) بتجيب $V_P$ وبعدها $i(\\infty) = V_P / 6$.",
      "**ليه طفّينا المصدرين واحنا بنحسب $\\tau_2$؟** لأن الـ time constant خاص بالاستجابة الطبيعية بس، فلما نعمل short circuit للمصدرين بنشوف المقاومة المكافئة اللي شايفها الملف: $R_{\\text{eq}} = 6 + (4 \\parallel 2) = \\frac{22}{3}\\,\\Omega$."
    ]
  },

  21: {
    label: "Sheet 3 — Q20 Part 3/3 (Piecewise Formula & Sketch)",
    image: "assets/crops/sheet3/q20.png",
    askedEn: "Assemble the shifted exponential formula for $t \\ge 4\\text{ s}$, compute $i(5\\text{ s})$, and sketch the continuous waveform $i(t)$ across both switching intervals.",
    askedAr: "اجمع معادلة الـ exponential المتشفتة للفترة $t \\ge 4\\text{ s}$، واحسب $i(5\\text{ s})$، وارسم شكل التيار $i(t)$ المتصل عبر الفترتين.",
    whyStepsEn: [
      "**Why write $e^{-(t-4)/\\tau_2}$ instead of $e^{-t/\\tau_2}$?** Because the second switching event starts at $t_0 = 4\\text{ s}$, NOT $t = 0$; shifting $t \\to t - 4$ guarantees the exponential equals $1$ at $t = 4$ so the formula reproduces $i(4^+) \\approx 3.998\\text{ A}$ exactly.",
      "**Why must the sketched curve be continuous with a sharp corner at $t = 4\\text{ s}$?** Inductor current $i(t)$ cannot jump (continuous), but its slope $di/dt = v_L/L$ CAN jump instantaneously when $S_2$ closes and abruptly changes $v_L$."
    ],
    whyStepsAr: [
      "**ليه كتبنا $e^{-(t-4)/\\tau_2}$ مش $e^{-t/\\tau_2}$؟** لأن الفترة التانية بتبدأ عند $t_0 = 4\\text{ s}$ مش عند الصفر؛ لما نعوّض $t = 4$ لازم الأس يبقى صفر عشان يدينا $i(4^+) \\approx 3.998\\text{ A}$ بالظبط.",
      "**ليه الرسمة بتبقى متصلة عند $t = 4\\text{ s}$ بس فيها كسرة (زاوية حادة)؟** لأن تيار الملف مستمر ومينفعش ينط، لكن ميله $di/dt = v_L/L$ يقدر يتغير فجأة لحظة ما $S_2$ يقفل ويغير الجهد $v_L$."
    ]
  },

  22: {
    label: "Sheet 3 — Q9 Part 1/2 (Synchronized Parallel RLC Setup)",
    image: "assets/crops/sheet3/q9.png",
    askedEn: "Two synchronized switches move at $t = 0$ (switch 1: $a \\to b$, switch 2: $d \\to c$). Find the capacitor/tank voltage $v_o(t)$ for $t \\ge 0$. (Part 1: initial conditions and damping parameters.)",
    askedAr: "عندك اتنين switch بيتحركوا سوا عند $t = 0$ (الأول من $a$ لـ $b$، والتاني من $d$ لـ $c$). المطلوب $v_o(t)$ لكل $t \\ge 0$. (الجزء الأول: الشروط الابتدائية وحساب نوع الـ damping.)",
    whyStepsEn: [
      "**Why does ALL $5\\text{ A}$ flow through the inductor at $t < 0$?** In DC steady state with switch 1 at $a$, the $160\\text{ mH}$ inductor is a short circuit directly in parallel with the $250\\,\\Omega$ resistor, so it diverts $100\\%$ of the $5\\text{ A}$ source ($i_L(0^-) = 5\\text{ A}$).",
      "**Why is $v_C(0^-) = 100\\text{ V}$ even though there is a $75\\,\\Omega$ resistor?** With switch 2 at $d$ for a long time, the $25\\,\\mu\\text{F}$ capacitor is an open circuit, so zero current flows through $75\\,\\Omega$ and zero voltage drops across it—all $100\\text{ V}$ sits across $C$.",
      "**Why compare $\\alpha = \\frac{1}{2RC}$ with $\\omega_0 = \\frac{1}{\\sqrt{LC}}$?** After $t = 0$, $R = 50\\,\\Omega$, $L = 160\\text{ mH}$, and $C = 25\\,\\mu\\text{F}$ form a source-free **parallel** RLC tank (not series!). Since $\\alpha = 400 < \\omega_0 = 500$, the response is underdamped and oscillates at $\\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2} = 300\\text{ rad/s}$."
    ],
    whyStepsAr: [
      "**ليه كل الـ $5\\text{ A}$ بتعدي في الـ inductor قبل $t = 0$؟** لأن في الـ DC steady state والـ switch عند $a$، الملف عامل short circuit بالتوازي مع مقاومة الـ $250\\,\\Omega$، فبيسحب التيار كله ($i_L(0^-) = 5\\text{ A}$).",
      "**ليه $v_C(0^-) = 100\\text{ V}$ رغم إن في مقاومة $75\\,\\Omega$؟** لأن الـ capacitor بيبقى open circuit عند وضع $d$، فمفيش تيار ماشي في الـ $75\\,\\Omega$ ومفيش عليها أي voltage drop، فالـ $100\\text{ V}$ كلها بتقف على الـ capacitor.",
      "**ليه قارنّا $\\alpha = \\frac{1}{2RC}$ مع $\\omega_0 = \\frac{1}{\\sqrt{LC}}$؟** لأن بعد $t = 0$ العناصر $R, L, C$ بقت **parallel** مع بعض (مش series!). وبما إن $\\alpha = 400 < \\omega_0 = 500$، فالدايرة underdamped وبتتذبذب بتردد $\\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2} = 300\\text{ rad/s}$."
    ]
  },

  23: {
    label: "Sheet 3 — Q9 Part 2/2 (t = 0+ KCL & Final v_o(t))",
    image: "assets/crops/sheet3/q9.png",
    askedEn: "Use KCL at $t = 0^+$ to find $\\frac{dv_o(0^+)}{dt}$ and solve for the underdamped constants $B_1, B_2$ in $v_o(t)$.",
    askedAr: "استخدم KCL عند $t = 0^+$ عشان تجيب $\\frac{dv_o(0^+)}{dt}$ ومنها تحسب الثوابت $B_1, B_2$ في معادلة $v_o(t)$.",
    whyStepsEn: [
      "**Why use KCL at $t = 0^+$ instead of KVL?** Because the three elements are in parallel sharing the single node voltage $v_o(t)$; KCL directly relates the capacitor current $i_C(0^+) = C\\frac{dv_o(0^+)}{dt}$ to the two known currents $i_L(0^+) = 5\\text{ A}$ and $i_R(0^+) = \\frac{v_o(0^+)}{R} = 2\\text{ A}$.",
      "**Why is $i_C(0^+) = -7\\text{ A}$ negative?** Both $i_L(0^+) = 5\\text{ A}$ and $i_R(0^+) = 2\\text{ A}$ leave the top node downward, so by KCL the capacitor must supply $7\\text{ A}$ upward (opposite the downward passive reference direction of $i_C$), making $\\frac{dv_o(0^+)}{dt} = \\frac{-7}{25\\times 10^{-6}} = -280{,}000\\text{ V/s}$.",
      "**Why differentiate $v_o(t) = e^{-\\alpha t}(B_1\\cos\\omega_d t + B_2\\sin\\omega_d t)$ and plug $t = 0$?** The first condition $v_o(0^+) = B_1 = 100$ pins down $B_1$, while the derivative at $t = 0$ yields $-\\alpha B_1 + \\omega_d B_2 = -280{,}000$, isolating $B_2$ cleanly."
    ],
    whyStepsAr: [
      "**ليه استخدمنا KCL عند $t = 0^+$ مش KVL؟** لأن الـ $R, L, C$ التلاتة parallel وبيشاركوا نفس الـ node voltage $v_o(t)$؛ فمعادلة KCL بتربط تيار المكثف $i_C(0^+) = C\\frac{dv_o(0^+)}{dt}$ مباشرة بالتيارين المعروفين $i_L(0^+) = 5\\text{ A}$ و $i_R(0^+) = \\frac{100}{50} = 2\\text{ A}$.",
      "**ليه $i_C(0^+) = -7\\text{ A}$ بالسالب؟** لأن تيار الملف ($5\\text{ A}$) وتيار المقاومة ($2\\text{ A}$) الاتنين خارجين لتحت، فبالـ KCL لازم المكثف يطلع $7\\text{ A}$ لفوق (عكس اتجاه $i_C$ النازل)، فيطلع $\\frac{dv_o(0^+)}{dt} = \\frac{-7}{25\\times 10^{-6}} = -280{,}000\\text{ V/s}$.",
      "**ليه فاضلنا $v_o(t)$ وعوّضنا $t = 0$؟** لأن $v_o(0^+) = B_1 = 100$ جابت $B_1$ على طول، والتفاضل عند الصفر بيدينا $-\\alpha B_1 + \\omega_d B_2 = -280{,}000$ عشان نطلع $B_2$ بسهولة."
    ]
  },

  24: {
    label: "Sheet 3 — Q24 Part 1/3 (Series RLC R = 5 Ω Setup)",
    image: "assets/crops/sheet3/q24.png",
    askedEn: "For the switched RLC circuit in Figure 15 with $R = 5\\,\\Omega$, find the capacitor voltage $v(t)$ and inductor current $i(t)$ for $t > 0$. (Part 1: initial conditions at $t = 0^-$ and $t = 0^+$.)",
    askedAr: "لـ دايرة RLC في Figure 15 لما $R = 5\\,\\Omega$، المطلوب تجيب جهد المكثف $v(t)$ وتيار الملف $i(t)$ لكل $t > 0$. (الجزء الأول: الشروط الابتدائية عند $t = 0^-$ و $t = 0^+$.)",
    whyStepsEn: [
      "**Why find $I_0$ and $V_0$ from a simple series divider before $t = 0$?** With the switch closed, $L$ is a short circuit and $C$ is an open circuit, so the $24\\text{ V}$ source drives $R = 5\\,\\Omega$ in series with the $1\\,\\Omega$ resistor: $i(0^-) = \\frac{24}{5+1} = 4\\text{ A}$ and $v(0^-) = 4 \\times 1 = 4\\text{ V}$.",
      "**Why does $i_C(0^+)$ immediately jump from $0$ to $4\\text{ A}$ when the switch opens?** Opening the switch disconnects the $1\\,\\Omega$ path, so the continuous inductor current $i(0^+) = 4\\text{ A}$ has nowhere to go except straight into the capacitor! That gives $\\frac{dv(0^+)}{dt} = \\frac{i_C(0^+)}{C} = \\frac{4}{0.25} = 16\\text{ V/s}$."
    ],
    whyStepsAr: [
      "**ليه جبنا $I_0$ و $V_0$ بـ voltage divider بسيط قبل $t = 0$؟** لأن الـ switch مقفول، فالملف short circuit والمكثف open circuit، ومصدر الـ $24\\text{ V}$ بيشغّل $5\\,\\Omega$ توالي مع $1\\,\\Omega$: يعني $i(0^-) = \\frac{24}{6} = 4\\text{ A}$ و $v(0^-) = 4 \\times 1 = 4\\text{ V}$.",
      "**ليه تيار المكثف $i_C(0^+)$ نط من $0$ لـ $4\\text{ A}$ أول ما الـ switch اتفتح؟** لأن فرع الـ $1\\,\\Omega$ اتفصل، وتيار الملف المستمر ($4\\text{ A}$) ملقاش سكة غير إنه يدخل كله في المكثف! فبالتالي $\\frac{dv(0^+)}{dt} = \\frac{i_C(0^+)}{C} = \\frac{4}{0.25} = 16\\text{ V/s}$."
    ]
  },

  25: {
    label: "Sheet 3 — Q24 Part 2/3 (Overdamped Roots)",
    image: "assets/crops/sheet3/q24.png",
    askedEn: "Determine the steady-state value $v(\\infty)$, classify the damping case for $R = 5\\,\\Omega$, compute the characteristic roots $s_1, s_2$, and set up the two equations for $A_1, A_2$.",
    askedAr: "حدد قيمة الاستقرار $v(\\infty)$، ونوع الـ damping لما $R = 5\\,\\Omega$، واحسب جذور المعادلة المميزة $s_1, s_2$، واكتب المعادلتين بتوع $A_1, A_2$.",
    whyStepsEn: [
      "**Why is $v(\\infty) = 24\\text{ V}$?** After the switch opens, the $1\\,\\Omega$ resistor is permanently gone. As $t \\to \\infty$, $L$ shorts and $C$ opens, leaving zero current (no drop across $R$) so the entire $24\\text{ V}$ appears across $C$.",
      "**Why use $\\alpha = \\frac{R}{2L}$ here instead of $\\frac{1}{2RC}$?** Because for $t > 0$ the $R, L, C$ elements are connected in a single **series** loop. With $\\alpha = \\frac{5}{2} = 2.5 > \\omega_0 = \\frac{1}{\\sqrt{1\\cdot 0.25}} = 2$, the circuit is **overdamped** with two distinct real roots $s_1 = -4.56, s_2 = -0.438$."
    ],
    whyStepsAr: [
      "**ليه $v(\\infty) = 24\\text{ V}$؟** لأن مقاومة الـ $1\\,\\Omega$ اتفصلت خلاص؛ وفي الـ steady state ($t \\to \\infty$) الملف short والمكثف open، يعني مفيش تيار ومفيش هبوط جهد على $R$، فالـ $24\\text{ V}$ كلها بتقف على المكثف.",
      "**ليه هنا $\\alpha = \\frac{R}{2L}$ مش $\\frac{1}{2RC}$؟** لأن بعد $t = 0$ العناصر $R, L, C$ بقت في loop واحد **series**. وبما إن $\\alpha = 2.5 > \\omega_0 = 2$، فالدايرة **overdamped** وليها جذرين حقيقيين مختلفين: $s_1 = -4.56$ و $s_2 = -0.438$."
    ]
  },

  26: {
    label: "Sheet 3 — Q24 Part 3/3 (Solving A₁, A₂ & i(t))",
    image: "assets/crops/sheet3/q24.png",
    askedEn: "Solve the $2\\times 2$ linear system for $(A_1, A_2)$ to write $v(t)$, then differentiate to obtain $i(t)$ and verify the initial condition.",
    askedAr: "حل معادلتين المجهولين $(A_1, A_2)$ عشان تكتب $v(t)$، وبعدها فاضل عشان تجيب $i(t)$ وتتأكد من الشرط الابتدائي.",
    whyStepsEn: [
      "**Why solve $A_1 + A_2 = -20$ (not $+4$)?** Because the complete response includes the steady-state term $v(\\infty) = 24\\text{ V}$: $v(0^+) = 24 + A_1 + A_2 = 4 \\Rightarrow A_1 + A_2 = -20$. Forgetting the $24$ is the #1 exam trap in step-response RLC problems.",
      "**Why differentiate $v(t)$ to get $i(t)$ instead of re-solving a whole RLC equation?** In the single series loop for $t > 0$, $i(t) = i_C(t) = C\\frac{dv}{dt}$ identically—so multiplying the derivative by $C = 0.25$ gives $i(t)$ in one line, and checking $i(0^+) \\approx 4\\text{ A}$ confirms our $(A_1, A_2)$ arithmetic."
    ],
    whyStepsAr: [
      "**ليه المعادلة الأولى $A_1 + A_2 = -20$ مش $+4$؟** لأن الـ complete response جواه الـ steady state $v(\\infty) = 24\\text{ V}$: فبنقول $24 + A_1 + A_2 = 4 \\Rightarrow A_1 + A_2 = -20$. نسيان الـ $24$ ده أشهر غلطة في الامتحان.",
      "**ليه فاضلنا $v(t)$ عشان نجيب $i(t)$ بدل ما نحل معادلة RLC تانية؟** لأن في الـ series loop الواحد عند $t > 0$، تيار الملف هو نفسه تيار المكثف $i(t) = C\\frac{dv}{dt}$؛ فضربنا التفاضل في $C = 0.25$ في سطر واحد، وكمان لما نعوّض $t = 0$ يطلع $i(0^+) \\approx 4\\text{ A}$ كـ check على حساباتنا."
    ]
  }
};

window.STUDY_APP_CROPS["sec6"] = {
  2: {
    label: "Sheet 3 — Q4 & Q5 Part 1/2 (s-Domain RL Model)",
    image: "assets/crops/sheet3/q4_q5.png",
    askedEn: "The switch moves from position 1 to 2 at $t = 0$ after being at 1 for a long time. Using Laplace ($s$-domain), find $v_o(t)$ for $t \\ge 0$ (Q4) and the percentage of initial inductor energy eventually dissipated in the $6\\,\\Omega$ resistor (Q5).",
    askedAr: "الـ switch بيتنقل من وضع 1 لوضع 2 عند $t = 0$ بعد ما كان في وضع 1 لفترة طويلة. باستخدام Laplace ($s$-domain)، هات $v_o(t)$ لكل $t \\ge 0$ (سؤال Q4) ونسبة الطاقة الابتدائية اللي هتتبدد في مقاومة الـ $6\\,\\Omega$ في النهاية (سؤال Q5).",
    whyStepsEn: [
      "**Why compute $i_L(0^-) = 4\\text{ A}$ before transforming to the $s$-domain?** Laplace transforms of inductors require the initial condition $L i_L(0^-)$ to build the $s$-domain series voltage source (or parallel current source).",
      "**Why reduce the left resistor network at position 2 to $R_{\\text{eq}} = 12\\,\\Omega$?** At position 2, the $90\\text{ V}$ source is disconnected, leaving $12\\,\\Omega + 8\\,\\Omega = 20\\,\\Omega$ in parallel with $30\\,\\Omega$, which simplifies to $20 \\parallel 30 = 12\\,\\Omega$ in series with $L$ and $6\\,\\Omega$—cutting the circuit down to a single loop.",
      "**Why put the initial-condition source $L i_L(0^-) = 0.144\\text{ V}\\cdot\\text{s}$ in series with $sL$?** In a single-loop (KVL) circuit, the Thevenin/series inductor model $sL$ + voltage source $Li_L(0^-)$ keeps the equation down to one simple algebraic division for $I(s)$."
    ],
    whyStepsAr: [
      "**ليه حسبنا $i_L(0^-) = 4\\text{ A}$ قبل ما نحول للـ $s$-domain؟** لأن تحويل Laplace للملف محتاج الشرط الابتدائي $Li_L(0^-)$ عشان نحطه كمصدر جهد أو تيار في الدايرة المكافئة.",
      "**ليه اختصرنا المقاومات الشمال في وضع 2 لـ $12\\,\\Omega$؟** لما الـ switch راح لوضع 2 فصل الـ $90\\text{ V}$، ففضل $(12 + 8)\\,\\Omega = 20\\,\\Omega$ بالتوازي مع $30\\,\\Omega$، ومكافئهم $12\\,\\Omega$ توالي مع الملف و الـ $6\\,\\Omega$ — يعني دايرة loop واحد سهلة.",
      "**ليه استخدمنا مصدر الجهد المتسلسل $Li_L(0^-) = 0.144$ مع $sL$؟** عشان في دايرة loop واحد (KVL)، نموذج الـ series بيدينا معادلة جبرية واحدة نقسم فيها عشان نطلع $I(s)$ مباشرة."
    ]
  },

  3: {
    label: "Sheet 3 — Q4 & Q5 Part 2/2 (v_o(t) & Energy %)",
    image: "assets/crops/sheet3/q4_q5.png",
    askedEn: "Invert $V_o(s)$ to find $v_o(t)$ for Q4, then compute the energy dissipated in the $6\\,\\Omega$ resistor as a percentage of $W_L(0)$ for Q5.",
    askedAr: "اعمل Inverse Laplace لـ $V_o(s)$ عشان تجيب $v_o(t)$ (سؤال Q4)، وبعدين احسب نسبة الطاقة المتبددة في مقاومة الـ $6\\,\\Omega$ من الطاقة الابتدائية للملف $W_L(0)$ (سؤال Q5).",
    whyStepsEn: [
      "**Why multiply $I(s)$ by $6$ instead of doing a separate nodal analysis?** Because for $t \\ge 0$ the $6\\,\\Omega$ resistor is in series with the inductor, carrying the exact same current $I(s)$, so Ohm's law gives $V_o(s) = 6I(s)$ immediately.",
      "**Why does the $6\\,\\Omega$ resistor dissipate exactly $33.3\\%$ of the initial energy?** The total loop resistance is $12 + 6 = 18\\,\\Omega$. Since the same current flows through both resistors at every instant, energy splits in direct proportion to resistance: $\\frac{6}{18} = \\frac{1}{3} = 33.3\\%$ (confirmed by integrating $p = \\frac{v_o^2}{6}$ from $0$ to $\\infty$)."
    ],
    whyStepsAr: [
      "**ليه ضربنا $I(s)$ في $6$ من غير ما نعمل Nodal تاني؟** لأن في الفترة $t \\ge 0$ مقاومة الـ $6\\,\\Omega$ توالي مع الملف فبيعدي فيها نفس التيار $I(s)$، يعني $V_o(s) = 6I(s)$ على طول.",
      "**ليه مقاومة الـ $6\\,\\Omega$ بتستنفد $33.3\\%$ بالضبط من الطاقة؟** لأن المقاومة الكلية في الـ loop هي $12 + 6 = 18\\,\\Omega$ ونفس التيار بيعدي في الاتنين في كل لحظة، فالطاقة بتتقسم بنسبة المقاومات: $\\frac{6}{18} = \\frac{1}{3} = 33.3\\%$ (وده نفس الناتج لو كاملنا $p = v_o^2/6$ من $0$ لـ $\\infty$)."
    ]
  },

  4: {
    label: "Sheet 3 — Q27 Part 1/3 (Two-Loop RLC & s-Domain KCL)",
    image: "assets/crops/sheet3/q27.png",
    askedEn: "Find the complete response $v(t)$ and then $i(t)$ for $t \\ge 0$ using Laplace transforms after the switch closes at $t = 0$. (Part 1: initial conditions and $s$-domain KCL.)",
    askedAr: "هات الاستجابة الكاملة $v(t)$ وبعدين $i(t)$ لكل $t \\ge 0$ باستخدام Laplace بعد ما الـ switch يقفل عند $t = 0$. (الجزء الأول: الشروط الابتدائية ومعادلة KCL في الـ $s$-domain.)",
    whyStepsEn: [
      "**Why is $v_C(0^-) = 12\\text{ V}$ and $i_L(0^-) = 0$?** Before $t = 0$, the switch is open so the $2\\,\\Omega$ branch is disconnected; the $12\\text{ V}$ source sits in series with $L$ and $C$. In DC steady state $C$ blocks current ($i_L = 0$) and takes the full $12\\text{ V}$ across its plates.",
      "**Why use the parallel initial-condition source $C v_C(0) = 6\\text{ A}\\cdot\\text{s}$ at the top node?** Because for $t \\ge 0$, the $2\\,\\Omega$ branch closes in parallel with $C = \\frac{1}{2}\\text{ F}$, creating a node $V(s)$ where KCL writes cleanly with admittances: $V(s)\\left(\\frac{s}{2} + \\frac{1}{2}\\right) - 6 = I(s)$."
    ],
    whyStepsAr: [
      "**ليه $v_C(0^-) = 12\\text{ V}$ و $i_L(0^-) = 0$؟** لأن قبل $t = 0$ الـ switch مفتوح وفرع الـ $2\\,\\Omega$ مفصول، والمصدر $12\\text{ V}$ توالي مع $L$ و $C$. في الـ steady state المكثف بيمنع التيار ($i_L = 0$) وبياخد الـ $12\\text{ V}$ كلهم.",
      "**ليه استخدمنا مصدر تيار متوازي $Cv_C(0) = 6$ عند الـ node اللي فوق؟** لأن لما الـ switch يقفل، فرع الـ $2\\,\\Omega$ بيبقى parallel مع المكثف $C = \\frac{1}{2}\\text{ F}$، فمعادلة KCL عند $V(s)$ بتطلع نضيفة جداً بالـ admittances: $V(s)\\left(\\frac{s}{2} + \\frac{1}{2}\\right) - 6 = I(s)$."
    ]
  },

  5: {
    label: "Sheet 3 — Q27 Part 2/3 (Solving I(s) & i(t))",
    image: "assets/crops/sheet3/q27.png",
    askedEn: "Substitute $V(s)$ into the left-loop KVL equation to solve for $I(s)$, run partial fractions, and invert to get $i(t)$.",
    askedAr: "عوّض بـ $V(s)$ في معادلة KVL للـ loop الشمال عشان تطلع $I(s)$، واعمل partial fractions و Inverse Laplace عشان تجيب $i(t)$.",
    whyStepsEn: [
      "**Why move $\\frac{12}{s+1}$ to the LHS before combining $I(s)$?** Isolating the known source terms on one side reveals $\\frac{12}{s} - \\frac{12}{s+1} = \\frac{12}{s(s+1)}$, and the $(s+1)$ factor cancels neatly against the RHS coefficient $\\frac{s^2+5s+6}{s+1}$—turning a messy fraction into $\\frac{12}{s(s+2)(s+3)}$.",
      "**Why use cover-up residues here?** All three poles ($s = 0, -2, -3$) are distinct and real, so the Heaviside cover-up method finds $A = 2$, $B = -6$, $C = 4$ in seconds with a built-in check: $i(0^+) = 2 - 6 + 4 = 0\\text{ A}$."
    ],
    whyStepsAr: [
      "**ليه ودينا $\\frac{12}{s+1}$ للناحية التانية قبل ما نجمع $I(s)$؟** عشان نفصل المصادر المعلومة عن المجهول، فلما نوحد المقامات تطلع $\\frac{12}{s(s+1)}$ والـ $(s+1)$ بتتكنسل مع مقام اليمين، فالمعادلة تصفى لـ $\\frac{12}{s(s+2)(s+3)}$.",
      "**ليه استخدمنا طريقة الـ cover-up؟** لأن الجذور التلاتة ($0, -2, -3$) حقيقية ومختلفة، فبتطلع $A = 2, B = -6, C = 4$ بسرعة جداً، وتقدر تتأكد فوراً: $i(0^+) = 2 - 6 + 4 = 0\\text{ A}$."
    ]
  },

  6: {
    label: "Sheet 3 — Q27 Part 3/3 (V(s) & Pole Cancellation)",
    image: "assets/crops/sheet3/q27.png",
    askedEn: "Substitute $I(s)$ back into the $V(s)$ expression, expand by partial fractions, watch the $\\pm\\frac{12}{s+1}$ pole cancel, and invert to find $v(t)$.",
    askedAr: "عوّض بـ $I(s)$ في معادلة $V(s)$، واعمل partial fractions، ولاحظ إلغاء الـ pole بتاع $\\pm\\frac{12}{s+1}$ عشان تجيب $v(t)$.",
    whyStepsEn: [
      "**Why does the $\\frac{12}{s+1}$ pole cancel out completely?** The $s = -1$ pole was only an algebraic artifact introduced when solving for $V(s)$ in terms of $I(s)$; physically this is a **2nd-order** RLC circuit (only 2 energy-storage elements), so $v(t)$ can only contain the two natural modes $e^{-2t}$ and $e^{-3t}$ plus the DC forced term.",
      "**Why verify $v(0^+) = 4 + 12 - 4 = 12\\text{ V}$ and $v(\\infty) = 4\\text{ V}$?** At $t = 0^+$, continuity demands $v(0^+) = 12\\text{ V}$. At $t \\to \\infty$, the $4\\,\\Omega$ and $2\\,\\Omega$ resistors form a simple voltage divider across $12\\text{ V}$ giving $v(\\infty) = 12 \\cdot \\frac{2}{4+2} = 4\\text{ V}$—both match!"
    ],
    whyStepsAr: [
      "**ليه الـ pole بتاع $\\frac{12}{s+1}$ اتكنسل تماماً؟** لأن الـ $s = -1$ ظهر بس كأثر جبري وإحنا بنعوض؛ لكن فيزيائياً الدايرة **2nd-order** (فيها ملف واحد ومكثف واحد بس)، فمستحيل يكون فيها 3 natural modes! بتفضل $e^{-2t}$ و $e^{-3t}$ والـ DC term بس.",
      "**ليه نتأكد من $v(0^+) = 12\\text{ V}$ و $v(\\infty) = 4\\text{ V}$؟** لأن عند البداية الجهد لازم يستمر ($12\\text{ V}$)، وفي النهاية الدايرة بتبقى voltage divider بين $4\\,\\Omega$ و $2\\,\\Omega$ يعني $v(\\infty) = 12 \\times \\frac{2}{6} = 4\\text{ V}$ — والاتنين مطابقين!"
    ]
  },

  7: {
    label: "Sheet 3 — Q12 Part 1/2 (Dependent Source 10i_φ → R_eq)",
    image: "assets/crops/sheet3/q12.png",
    askedEn: "The switch moves from $a$ to $b$ at $t = 0$. Find $v_o(t)$ for $t \\ge 0$ in the circuit containing the dependent source $10i_\\phi$. (Part 1: initial conditions and $R_{\\text{eq}}$.)",
    askedAr: "الـ switch بيتنقل من $a$ لـ $b$ عند $t = 0$. المطلوب $v_o(t)$ لكل $t \\ge 0$ في دايرة فيها dependent source قيمته $10i_\\phi$. (الجزء الأول: الشروط الابتدائية واختصار الـ $R_{\\text{eq}}$.)",
    whyStepsEn: [
      "**Why find $R_{\\text{eq}}$ of the dependent-source network using a test voltage $V_x$?** Because you CANNOT combine a dependent source $10i_\\phi$ using ordinary series/parallel rules. Applying a test voltage $V_x$ across the right port and computing $I_x$ collapses the entire right-hand network (CCVS + $150\\,\\Omega$ + $60\\,\\Omega$) into one exact Thevenin resistance $R_{\\text{eq}} = 50\\,\\Omega$.",
      "**Why is $i_\\phi = -V_x / 60$ negative?** Look at Figure 9: the arrow for $i_\\phi$ points **left** (from the $60\\,\\Omega$ top node back toward the dependent source), opposite the downward current through the $60\\,\\Omega$ resistor driven by $+V_x$ at the top node."
    ],
    whyStepsAr: [
      "**ليه جبنا $R_{\\text{eq}}$ بتاعة الجزء اليمين بـ test voltage $V_x$؟** لأن مينفعش تختصر dependent source $10i_\\phi$ بقوانين الـ series/parallel العادية. لما تحط $V_x$ وتجيب $I_x$ بتقدر تلخّص الجزء اليمين كله (المصدر التابع و $150\\,\\Omega$ و $60\\,\\Omega$) في مقاومة واحدة $R_{\\text{eq}} = 50\\,\\Omega$.",
      "**ليه $i_\\phi = -V_x / 60$ بالسالب؟** بص في Figure 9: سهم $i_\\phi$ رايح **شمال** (خارج من مقاومة الـ $60\\,\\Omega$ لفوق)، عكس اتجاه التيار اللي المفروض ينزل من الجهد الموجب $V_x$ لتحت في المقاومة."
    ]
  },

  8: {
    label: "Sheet 3 — Q12 Part 2/2 (Nodal V_o(s) & Complete Square)",
    image: "assets/crops/sheet3/q12.png",
    askedEn: "With the right network reduced to $R_{\\text{eq}} = 50\\,\\Omega$, write Nodal KCL in the $s$-domain for $V_o(s)$, complete the square, and invert to get $v_o(t)$.",
    askedAr: "بعد ما اختصرنا الجزء اليمين لـ $R_{\\text{eq}} = 50\\,\\Omega$، اكتب معادلة Nodal KCL في الـ $s$-domain عشان تطلع $V_o(s)$، واعمل إكمال مربع و Inverse Laplace عشان تجيب $v_o(t)$.",
    whyStepsEn: [
      "**Why is $C V_0$ the only initial-condition source in the tank?** At $t < 0$, the $51.2\\text{ mH}$ inductor was completely disconnected from the $50\\text{ V}$ source (switch at $a$), so $i_L(0^-) = 0$. Only the capacitor was charged to $V_0 = 20\\text{ V}$ via the $4\\text{ k}\\Omega / (6\\text{ k}\\Omega + 4\\text{ k}\\Omega)$ divider.",
      "**Why complete the square instead of factoring?** The discriminant of $s^2 + 2500s + 1562.5^2$ is negative (underdamped: $\\alpha = 1250 < \\omega_0 = 1562.5$), so real linear factors do not exist. Completing the square reveals $(s + 1250)^2 + 937.5^2$, matching the standard damped cosine/sine Laplace pairs directly."
    ],
    whyStepsAr: [
      "**ليه $CV_0$ هو مصدر الشرط الابتدائي الوحيد في الدايرة؟** لأن قبل $t = 0$ الملف $51.2\\text{ mH}$ كان مفصول تماماً عن الـ $50\\text{ V}$ فتياره $i_L(0^-) = 0$. المكثف بس هو اللي اتشحن لـ $V_0 = 20\\text{ V}$ عن طريق الـ voltage divider.",
      "**ليه عملنا إكمال مربع بدل التحليل؟** لأن المميز (discriminant) سالب (الدايرة underdamped: $\\alpha = 1250 < \\omega_0 = 1562.5$)، فمفيش جذور حقيقية. إكمال المربع بيحولها لـ $(s + 1250)^2 + 937.5^2$ فتطابق جداول الـ cosine و الـ sine المخمدين مباشرة."
    ]
  },

  9: {
    label: "Sheet 3 — Q25 Intro (General Parallel RLC V(s))",
    image: "assets/crops/sheet3/q25.png",
    askedEn: "For the parallel RLC circuit in Figure 16 with $v(0) = 5\\text{ V}$, $i(0) = 0$, $L = 1\\text{ H}$, and $C = 10\\text{ mF}$, derive the general $V(s)$ in terms of $R$ so we can evaluate cases (a) $1.923\\,\\Omega$, (b) $5\\,\\Omega$, and (c) $6.25\\,\\Omega$.",
    askedAr: "لـ دايرة RLC المتوازية في Figure 16 لما $v(0) = 5\\text{ V}, i(0) = 0, L = 1\\text{ H}, C = 10\\text{ mF}$، استنتج الصيغة العامة لـ $V(s)$ بدلالة $R$ عشان نحل الحالات التلاتة: (a) $1.923\\,\\Omega$، (b) $5\\,\\Omega$، (c) $6.25\\,\\Omega$.",
    whyStepsEn: [
      "**Why derive $V(s)$ symbolically in terms of $R$ first?** All three sub-parts share the exact same $L$, $C$, and initial conditions—only $R$ changes. Solving once symbolically ($V(s) = \\frac{5s}{s^2 + \\frac{100}{R}s + 100}$) saves doing nodal analysis three times and makes the damping transition crystal clear.",
      "**Why multiply numerator and denominator by $s/C$?** The $s$-domain KCL has $1/(sL)$ in the denominator; multiplying by $s$ clears the nested fraction, and dividing by $C = 0.01$ makes the leading $s^2$ coefficient $1$ (monic), which is required for standard factoring, coefficient matching, and completing the square."
    ],
    whyStepsAr: [
      "**ليه استنتجنا $V(s)$ بدلالة $R$ الأول؟** لأن المطاليب التلاتة عندهم نفس $L$ و $C$ ونفس الشروط الابتدائية، التغيير الوحيد في $R$. كده نحل الـ Nodal مرة واحدة ونطلع $\\frac{5s}{s^2 + \\frac{100}{R}s + 100}$ ونعوض في الحالات التلاتة.",
      "**ليه ضربنا فوق وتحت في $s/C$؟** عشان نخلص من الكسر $1/(sL)$ في المقام ونخلي معامل $s^2$ يساوي $1$ (monic)، وده الشرط الأساسي عشان نقدر نحلل أو نكمل المربع بسهولة."
    ]
  },

  10: {
    label: "Sheet 3 — Q25 Case (a): Overdamped + ERRATUM",
    image: "assets/crops/sheet3/q25.png",
    askedEn: "Solve Q25 Case (a) with $R = 1.923\\,\\Omega$ (overdamped) and catch the critical residue erratum in the original handwritten notes.",
    askedAr: "حل حالة (a) من Q25 لما $R = 1.923\\,\\Omega$ (overdamped) ولاحظ تصحيح الغلطة المهمة في حساب الـ residue اللي كانت في الورق الأصلي.",
    whyStepsEn: [
      "**Why factor $s^2 + 52s + 100 = (s+2)(s+50)$?** For $R = 1.923\\,\\Omega$, $\\frac{100}{R} \\approx 52$, giving $\\alpha = 26 > \\omega_0 = 10$ (overdamped). Factoring into two distinct real poles gives a clean partial fraction expansion $\\frac{A}{s+2} + \\frac{B}{s+50}$.",
      "**Why is the original note's $A = -4.8$ wrong (and why is $A = -0.2083, B = 5.2083$ right)?** In the cover-up rule for $A = \\left.\\frac{5s}{s+50}\\right|_{s=-2}$, the numerator is $5(-2) = -10$ and the denominator is $48$, so $A = -10/48 = -0.2083$ (the note inverted the fraction!). Instant sanity check: $v(0^+) = A + B$ **must equal $5\\text{ V}$**, and $-0.2083 + 5.2083 = 5.000\\text{ V}$!"
    ],
    whyStepsAr: [
      "**ليه حللنا المقام لـ $(s+2)(s+50)$؟** لأن مع $R = 1.923\\,\\Omega$ قيمة $\\frac{100}{R} \\approx 52$، يعني $\\alpha = 26 > \\omega_0 = 10$ (overdamped)، فليها جذرين حقيقيين مختلفين تتحلل بيهم بسهولة.",
      "**ليه رقم $-4.8$ في الورق الأصلي غلط، والصح $A = -0.2083, B = 5.2083$؟** لأن بالـ cover-up عند $s = -2$ البسط $5(-2) = -10$ والمقام $48$، فالناتج $-10/48 = -0.2083$ (الورق قلب الكسر!). والأسهل إنك تتأكد بالـ initial value: لازم $A + B = v(0^+) = 5\\text{ V}$، وفعلاً $-0.2083 + 5.2083 = 5\\text{ V}$!"
    ]
  },

  11: {
    label: "Sheet 3 — Q25 Case (b): Critically Damped",
    image: "assets/crops/sheet3/q25.png",
    askedEn: "Solve Q25 Case (b) with $R = 5\\,\\Omega$ (critically damped) and invert the repeated-root expression to obtain $v(t)$.",
    askedAr: "حل حالة (b) من Q25 لما $R = 5\\,\\Omega$ (critically damped) واعمل Inverse Laplace للجذر المكرر عشان تجيب $v(t)$.",
    whyStepsEn: [
      "**Why can't we use the simple cover-up rule for BOTH terms here?** Because $s^2 + 20s + 100 = (s+10)^2$ has a **repeated** pole at $s = -10$ ($\\alpha = \\omega_0 = 10$, critically damped). Setting up $\\frac{A}{s+10} + \\frac{B}{(s+10)^2}$ and equating coefficients ($5s = A(s+10) + B$) immediately gives $A = 5$ and $B = -50$.",
      "**Why does the second term produce $t e^{-10t}$ in the time domain?** By the Laplace transform pair $\\mathcal{L}\\{t e^{-at}\\} = \\frac{1}{(s+a)^2}$, the squared denominator creates the characteristic linear-$t$ growth factor that pulls the response back toward zero faster than overdamped without oscillating."
    ],
    whyStepsAr: [
      "**ليه مينفعش نستخدم الـ cover-up العادي للمجهولين هنا؟** لأن المقام $(s+10)^2$ فيه جذر **مكرر** عند $s = -10$ ($\\alpha = \\omega_0 = 10$, critically damped). فبنعمل مقارنة معاملات لـ $5s = A(s+10) + B$ وتطلع $A = 5$ و $B = -50$ بسرعة.",
      "**ليه الترم التاني بيطلع $t e^{-10t}$؟** من جدول Laplace: $\\mathcal{L}\\{t e^{-at}\\} = \\frac{1}{(s+a)^2}$، ده اللي بيدي العامل $t$ المميز لحالة الـ critically damped، واللي بيرجّع الجهد للصفر أسرع من غير ما يتذبذب."
    ]
  },

  12: {
    label: "Sheet 3 — Q25 Case (c): Underdamped",
    image: "assets/crops/sheet3/q25.png",
    askedEn: "Solve Q25 Case (c) with $R = 6.25\\,\\Omega$ (underdamped) by completing the square and inverting to obtain the damped oscillatory voltage $v(t)$.",
    askedAr: "حل حالة (c) من Q25 لما $R = 6.25\\,\\Omega$ (underdamped) بإكمال المربع و Inverse Laplace عشان تجيب الجهد المتذبذب $v(t)$.",
    whyStepsEn: [
      "**Why rewrite $5s$ as $5(s+8) - 40$?** Completing the square turns $s^2 + 16s + 100$ into $(s+8)^2 + 6^2$ (a clean $6\\text{–}8\\text{–}10$ triangle). To match the standard damped cosine $\\frac{s+8}{(s+8)^2+6^2}$ and damped sine $\\frac{6}{(s+8)^2+6^2}$, the numerator MUST be split around $(s+8)$, leaving the remainder $-40 = -\\frac{40}{6} \\cdot 6$.",
      "**Why check $v(0^+) = 5\\text{ V}$ after inverting?** At $t = 0$, $\\sin(0) = 0$ and $\\cos(0) = 1$, so $v(0^+) = 5e^0(1) - 6.67(0) = 5\\text{ V}$—confirming the cosine coefficient immediately."
    ],
    whyStepsAr: [
      "**ليه كتبنا البسط $5s$ على صورة $5(s+8) - 40$؟** لأن إكمال المربع حوّل المقام لـ $(s+8)^2 + 6^2$ (مثلث $6\\text{–}8\\text{–}10$). وعشان نطابق جداول الـ damped cosine و damped sine لازم البسط يبقى فيه $(s+8)$، والباقي $-40$ نقسمه على $6$ عشان يطابق معامل الـ sine.",
      "**ليه بنراجع $v(0^+) = 5\\text{ V}$؟** لأن عند $t = 0$ الـ $\\sin$ بصفر والـ $\\cos$ بواحد، فيرجعلنا $5\\text{ V}$ فوراً كـ sanity check إن حساباتنا مظبوطة."
    ]
  }
};
