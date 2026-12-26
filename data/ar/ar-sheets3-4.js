window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["sheet3"] = {
  "1": {
    "title": "Sheet (3) — صفحة 1: مسائل 1 لحد 3 (1st-Order RL Switching)",
    "summary": "هنا مسائل الـ 1st-order RL switching من Q1 لـ Q3: Q2 محلولة بالتفصيل في Sec 5 p.17، و Q3 فيها make-before-break switch ودي نفس فكرة Final 2025 Q1.1 بالظبط!",
    "givens": "دواير RL switching (Figures 1–3)؛ الصفحة بتتعلم خلصت تلقائي أول ما تخلص Sec 5 p.17 (Q2).",
    "steps": [
      {
        "heading": "Question 1 — الـ Switch بيقفل عند $t = 0$ (Figure 1)",
        "body": "تمرين إضافي: هات $i_L(0^-)$ والـ switch مفتوح، وبعد ما يقفل عند $t \\ge 0$ احسب $i_o(t), v_o(t), v_1(t), v_2(t)$ والزمن اللي عنده $i_o = 100\\text{ mA}$."
      },
      {
        "heading": "Question 2 — الـ Switch بيفتح عند $t = 0$ (Figure 2 — محلولة في Sec 5 p.17)",
        "body": "المطلوب $i_o(t)$ و $v_o(t)$ عند $t \\ge 0$: هتلاقي $i_o(0^-)=0.6\\text{ A}$، و $R_{\\text{eq}} = 3 + (60\\parallel 15) = 15\\,\\Omega$، و $\\tau = 1/750\\text{ s}$."
      },
      {
        "heading": "Question 3 — Make-Before-Break Switch (Figure 3)",
        "body": "تمرين إضافي (سؤال امتحان مشهور — قارنه بـ **Final 2025 Q1.1**!): الـ make-before-break switch بيضمن استمرارية تيار الـ inductor وهو بيتنقل من $a \\to b$ عند $t=0$ من غير ما يفتح الدايرة على الـ $L$."
      }
    ],
    "watchOuts": [
      "**رابط امتحان:** فكرة الـ make-before-break RL switch في Q3 جت بالنص في Final — CCSE 2025 Q1.1!"
    ],
    "selfCheck": {
      "question": "ليه أي switch متوصل بـ inductor لازم يكون 'make-before-break' مش 'break-before-make'؟",
      "answer": "علشان لو فتحت مسار الـ inductor فجأة ده بيخلي $di_L/dt \\to -\\infty$، وده بيعمل voltage spike ضخم ($v_L = L\\frac{di_L}{dt}$) ممكن يعمل شرارة أو يحرق الدايرة."
    }
  },
  "2": {
    "title": "Sheet (3) — صفحة 2: مسائل 4 لحد 7 (RL % Energy و Two-Switch RL)",
    "summary": "هنا Figure 3 و Figures 4–6 وفيهم Q4 و Q5 (محلولين بالـ Laplace في Sec 6 p.2–3)، و Q6 (two-switch RL)، و Q7 (إيجاد $L$ من زمن نص الـ voltage ونسبة الـ energy المفقودة).",
    "givens": "Q4 و Q5 محلولين بالكامل في Sec 6 p.2–3.",
    "steps": [
      {
        "heading": "Questions 4 & 5 — Figure 4 (من pos 1 عند $t < 0$ إلى pos 2 عند $t \\ge 0$ — Sec 6 p.2–3)",
        "body": "هات $v_o(t)$ على المقاومة $6\\,\\Omega$ عند $t \\ge 0$ (Q4)، ونسبة الـ initial inductor energy ($W_0 = 0.1125\\text{ J}$) اللي بتتصرف في المقاومة $6\\,\\Omega$ في الآخر (Q5)."
      },
      {
        "heading": "Questions 6 & 7 — Synchronized & Timing Energy Drills (Figures 5–6)",
        "body": "تمارين إضافية: Q6 فيها اتنين switch متزامنين؛ و Q7 طالب قيمة $L$ اللي تخلي $v_o(1\\text{ ms}) = 0.5\\,v_o(0^+)$ (يعني $e^{-t/\\tau} = 0.5 \\implies \\tau = 1\\text{ ms}/\\ln 2$)."
      }
    ],
    "watchOuts": [
      "لاحظ إن Q4 و Q5 في Sec 6 شبه Final 2025 Q1.2 بالظبط (نسبة الـ initial inductor energy اللي بتضيع في مقاومة معينة)!"
    ],
    "selfCheck": {
      "question": "في Q7(a)، لو $v_o(1\\text{ ms}) = 0.5\\,v_o(0^+)$، تبقى $1/\\tau$ بكام؟",
      "answer": "$e^{-0.001/\\tau} = 0.5 \\implies \\frac{1}{\\tau} = 1000\\ln 2 \\approx 693.15\\text{ s}^{-1}$، ومنها $L = R_{\\text{eq}}/693.15$."
    }
  },
  "3": {
    "title": "Sheet (3) — صفحة 3: مسائل 8 و 9 (Parallel RLC Natural Response)",
    "summary": "تكملة Q7 (a–b)، ومعانا Q8 (استخراج $R, L, C, i_L(0^+)$ من المعادلة $v(t) = -11e^{-100t} + 20e^{-400t}\\text{ V}$)، و Q9 (دايرة parallel RLC باتنين switch متزامنين، محلولة في Sec 5 p.22–23).",
    "givens": "Q9 محلولة بالكامل في Sec 5 p.22–23.",
    "steps": [
      {
        "heading": "Question 8 — استخراج قيم العناصر من الـ Response المعطى (Figure 7)",
        "body": "تمرين إضافي (سؤال امتحان مشهور — قارنه بـ **Mid 2025 Q4**!): مديك $v(t) = -11e^{-100t} + 20e^{-400t}\\text{ V}$، تطلع منها $s_1 = -100, s_2 = -400 \\implies 2\\alpha = 500, \\omega_0^2 = 40{,}000$، و $v(0^+) = +9\\text{ V}$، و $v'(0^+) = +1100 - 8000 = -6900\\text{ V/s}$."
      },
      {
        "heading": "Question 9 — Synchronized 2-Switch Parallel RLC (Figure 8 — محلولة في Sec 5 p.22–23)",
        "body": "عندنا $R = 50\\,\\Omega, L = 160\\text{ mH}, C = 25\\,\\mu\\text{F}$، بنجيب $i_L(0)=5\\text{ A}, v_C(0)=100\\text{ V}$، و $\\alpha=400, \\omega_0=500, \\omega_d=300$ (Underdamped)، وبنطلع $v_o(t)$."
      }
    ],
    "watchOuts": [
      "تدرب على Q8 مع Mid 2025 Q4: الاتنين بيقلبوا السؤال، يدوك الـ final waveform ويطلبوا $R, L, C$ والـ initial conditions!"
    ],
    "selfCheck": {
      "question": "في Q8، معاك $s_1 = -100, s_2 = -400$ في parallel RLC وقيمة $C$ معروفة من Fig. 7، تجيب $R$ و $L$ إزاي؟",
      "answer": "$2\\alpha = \\frac{1}{RC} = -(s_1+s_2) = 500 \\implies R = \\frac{1}{500C}$، و $\\omega_0^2 = \\frac{1}{LC} = s_1 s_2 = 40{,}000 \\implies L = \\frac{1}{40000C}$."
    }
  },
  "4": {
    "title": "Sheet (3) — صفحة 4: مسائل 10 لحد 17 (حالات الـ Damping و Q12)",
    "summary": "فيها تغييرات على Q9 بتغيير $R$ (Q10–Q11)، ومسألة **Q12** (parallel RLC مع dependent source $10i_\\phi$، محلولة في Sec 6 p.7–8)، و Q13–Q14 (زيادة $L$ لـ $80\\text{ mH}, 125\\text{ mH}$)، و Q15–Q17 تمارين على Figure 7.",
    "givens": "Q12 محلولة بالكامل بالـ Laplace في Sec 6 p.7–8.",
    "steps": [
      {
        "heading": "Questions 10 & 11 — تغيير المقاومة في Figure 8 ($R = 32\\,\\Omega,\\; 40\\,\\Omega$)",
        "body": "نفس معطيات Q9 ($I_0 = 5\\text{ A}, V_0 = 100\\text{ V}, \\omega_0 = 500$)، بس عند $R=40\\,\\Omega \\implies \\alpha = 500$ (Critically Damped) وعند $R=32\\,\\Omega \\implies \\alpha = 625$ (Overdamped و $s = -250, -1000$!)."
      },
      {
        "heading": "Question 12 — Dependent-Source Parallel RLC (Figure 9 — محلولة في Sec 6 p.7–8)",
        "body": "بنثبت إن $150\\,\\Omega, 60\\,\\Omega, 10i_\\phi$ بتتختزل لـ $R_{\\text{eq}} = 50\\,\\Omega$، وبعدين بنحل الـ underdamped parallel tank عن طريق $V_o(s)$."
      },
      {
        "heading": "Questions 13–17 — تغيير الـ Inductance وتمارين إضافية",
        "body": "Q13 ($L=80\\text{ mH} \\implies$ critical damping $\\alpha=\\omega_0=1250$) و Q14 ($L=125\\text{ mH} \\implies$ overdamped $s=-500, -2000$)؛ و Q15–Q17 تدريب على حالات overdamped و lossless ($R\\to\\infty$) و underdamped."
      }
    ],
    "watchOuts": [
      "خد بالك من الأرقام النظيفة اللي بيختارها الكتاب: Q10 ($s=-250, -1000$)، Q11 (double $-500$)، Q12 ($-1250\\pm j937.5$)، Q13 (double $-1250$)، Q14 ($-500, -2000$)!"
    ],
    "selfCheck": {
      "question": "في Q16، لو شلنا المقاومة $R$ ($R \\to \\infty$) من دايرة parallel RLC، إيه اللي هيحصل لـ $\\alpha$؟",
      "answer": "$\\alpha = \\frac{1}{2RC} \\to 0$، يعني الدايرة بتفضل تعمل pure undamped oscillation بتردد $\\omega_0 = \\frac{1}{\\sqrt{LC}}$!"
    }
  },
  "5": {
    "title": "Sheet (3) — صفحة 5: مسائل 18 لحد 21 (تصميم Critically Damped و Q20)",
    "summary": "هنا Q18 (تصميم parallel RLC تكون critically damped)، و Q19 (1st-order RL step)، و **Q20** (two-switch RL محلولة بالتفصيل في Sec 5 p.19–21)، و Q21 (Figure 12).",
    "givens": "Q20 محلولة في Sec 5 p.19–21.",
    "steps": [
      {
        "heading": "Questions 18 & 19 — تصميم Critically Damped و RL Step",
        "body": "تمارين إضافية: Q18 طالب تختار $L, C$ بحيث $\\omega_0 = 5000\\text{ rad/s}$ وتظبط $R = \\frac{1}{2}\\sqrt{L/C}$ عشان $s_1 = s_2 = -5000$؛ و Q19 طالب $i(t)$ في Figure 10 عند $t > 0$."
      },
      {
        "heading": "Question 20 — Two-Switch RL عند $t=0$ و $t=4\\text{ s}$ (Figure 11 — Sec 5 p.19–21)",
        "body": "بنحل الفترة $0 \\le t \\le 4\\text{ s}$ ($i(2)=3.927\\text{ A}, i(4)=3.998\\text{ A}$) وبعدين $t \\ge 4\\text{ s}$ بالـ nodal analysis ($i(\\infty)=2.727\\text{ A}, i(5)=3.021\\text{ A}$)، مع رسم الـ waveform."
      }
    ],
    "watchOuts": [
      "رسمة Figure 12 (الخاصة بـ Q21) مطبوعة في أول صفحة 6 من Sheet 3 فوق Q22 مباشرة."
    ],
    "selfCheck": {
      "question": "في Q18، لو اخترت $L = 1\\text{ mH}$ علشان $\\omega_0 = 5000\\text{ rad/s}$، تجيب $C$ و $R$ بكام عشان critical damping؟",
      "answer": "$C = \\frac{1}{\\omega_0^2 L} = \\frac{1}{(2.5\\times 10^7)(10^{-3})} = 40\\,\\mu\\text{F}$، و $R = \\frac{1}{2\\alpha C} = \\frac{1}{2(5000)(40\\mu)} = 2.5\\,\\Omega$."
    }
  },
  "6": {
    "title": "Sheet (3) — صفحة 6: مسائل 22 لحد 24 (Switched RC و Series RLC)",
    "summary": "فيها **Q22** (محلولة في Sec 5 p.18)، و Q23 (1st-order opening switch)، و **Q24** (Series RLC step response محلولة عند $R = 5\\,\\Omega$ في Sec 5 p.24–26).",
    "givens": "Q22 (Sec 5 p.18) و Q24 (Sec 5 p.24–26) بيعملوا auto-sync للصفحة دي أول ما يخلصوا.",
    "steps": [
      {
        "heading": "Question 22 — Switched RC عند $t=0$ (Figure 13 — محلولة في Sec 5 p.18)",
        "body": "عند A الـ divider بيدي $v(0^-)=15\\text{ V}$؛ وعند B الـ capacitor بيتشحن لحد $30\\text{ V}$ بـ $\\tau = 2\\text{ s}$."
      },
      {
        "heading": "Question 23 — Opening Switch (Figure 14)",
        "body": "تمرين إضافي: الـ switch كان مقفول لفترة طويلة (steady state) وبيفتح عند $t = 0$؛ هات $i(t)$ و $v(t)$ لكل $t$."
      },
      {
        "heading": "Question 24 — Series RLC Step Response (Figure 15 — محلولة في Sec 5 p.24–26)",
        "body": "حل كامل للـ 2nd-order step response عند $R = 5\\,\\Omega$ (Overdamped؛ وخلي بالك إن Sheet 3 طالب كذا قيمة لـ $R$ — راجع ملحوظة $\\omega_0^2$ في Sec 5 p.26!)."
      }
    ],
    "watchOuts": [
      "شوف الـ Watch-Outs في Section 5 p.25–26 علشان تعرف غلطة التقريب/الأس وقيمة الـ capacitor في Figure 15."
    ],
    "selfCheck": {
      "question": "في Q22، لو الـ switch في Figure 13 قعد عند A ثانية واحدة بس بدل 'a long time'، هل ينفع ناخد $v(0^-)=15\\text{ V}$؟",
      "answer": "لأ طبعًا — كلمة 'a long time' ($t \\gg 5\\tau_A$) هي اللي بتضمن إن $v_C$ وصل لـ DC steady-state divider voltage وهو $15\\text{ V}$!"
    }
  },
  "7": {
    "title": "Sheet (3) — صفحة 7: مسائل 25 لحد 27 (2nd-Order Laplace وتصحيح Q25)",
    "summary": "آخر صفحة في Sheet 3: **Q25 (a–c)** ($R=1.923, 5, 6.25\\,\\Omega$ parallel RLC محلولة في Sec 6 p.9–12، مع تصحيح مهم جدًا في Case a!)، و Q26 (تمرين إضافي)، و **Q27** (two-loop RLC محلولة في Sec 6 p.4–6).",
    "givens": "Q25 و Q27 محلولين بالكامل في Sec 6 p.4–6 و p.9–12.",
    "steps": [
      {
        "heading": "Question 25 (a, b, c) — Parallel RLC ($v(0)=5\\text{ V}, i(0)=0, L=1\\text{ H}, C=10\\text{ mF}$)",
        "body": "بنستنتج $V(s) = \\frac{5s}{s^2 + (100/R)s + 100}$ ونحل حالات Overdamped ($1.923\\,\\Omega$) و Critically Damped ($5\\,\\Omega$) و Underdamped ($6.25\\,\\Omega$). **ملحوظة:** Sec 6 p.10 فيه غلطة قسمة بالمقلوب (`-4.8` بدل الصح `-0.2083`) — خد الناتج المتصحح فوق!"
      },
      {
        "heading": "Question 26 — Figure 17 (تمرين إضافي)",
        "body": "اتدرب على حل Figure 17 باستخدام $s$-domain nodal/mesh analysis مع الـ initial conditions $v_C(0), i_L(0)$."
      },
      {
        "heading": "Question 27 — Complete Response $v(t)$ و $i(t)$ (Figure 18 — محلولة في Sec 6 p.4–6)",
        "body": "بتحل دايرة الـ two-loop RLC في الـ $s$-domain، وبتوضح إزاي $\\pm\\frac{12}{s+1}$ بيطيروا مع بعض في $V(s)$."
      }
    ],
    "watchOuts": [
      "مسألة Q25 اتكررت بنفس الفكرة في **Final — CCSE 2025 Q2.1** ($R=400, 500, 625\\,\\Omega$ مع $25\\text{ nF} \\parallel 25\\text{ mH}$ — نفس الـ 3 damping regimes بس بتردد أعلى $\\omega_0 = 40{,}000$ بدل $10$!)."
    ],
    "selfCheck": {
      "question": "قارن نسب المقاومات في Q25 $(1.923, 5, 6.25)$ بنسب Final 2025 Q2.1 $(400, 500, 625)$!",
      "answer": "لاحظ إن $5 / 6.25 = 0.8$ و $500 / 625 = 0.8$ (الاتنين بيدوا $\\alpha/\\omega_0 = 0.8$ ونفس مثلث $3\\text{–}4\\text{–}5$ بـ $\\omega_d = 0.6\\omega_0$!)، و $400/500 = 0.8$ بيدي roots عند $-0.5\\omega_0, -2\\omega_0$."
    }
  }
};

window.STUDY_APP_AR.units["sheet4"] = {
  "1": {
    "title": "Sheet (4) — صفحة 1: Ex 16.10 و Ex 16.11 و Ex 16.13 و PP 16.15",
    "summary": "فيها أربع مسائل مشهورة من Ch. 16 (كلهم محلولين في Section 7 p.4–13): single-input state-space و $H(s)$ (Ex 16.10)، و MIMO state model (Ex 16.11)، وشرط الـ stability لدايرة active (Ex 16.13)، وتصميم series RLC (PP 16.15).",
    "givens": "الصفحة بتتعلم خلصت تلقائي أول ما تخلص Section 7 صفحات 4–13.",
    "steps": [
      {
        "heading": "Example 16.10 — Series-Parallel RLC (Fig. 16.22 — محلولة في Sec 7 p.4–7)",
        "body": "عند $R=1\\,\\Omega, C=0.25\\text{ F}, L=0.5\\text{ H}$، هات $A, B, C, D$ واحسب $H(s) = I_x(s)/V_s(s)$."
      },
      {
        "heading": "Example 16.11 — Two-Input, Two-Output System (Fig. 16.24 — محلولة في Sec 7 p.8–10)",
        "body": "هات الـ $2\\times 2$ state-space model $(A, B, C, D)$ للـ inputs $(v_s, v_i)$ والـ outputs $(v_o, i_o)$. *(ملحوظة: Sec 7 p.10 وقف عند الـ matrices؛ لو طلب $H(s)$ كاملة احسب $C(sI-A)^{-1}B+D$.)*"
      },
      {
        "heading": "Example 16.13 — Stability of Active CCVS Circuit (Fig. 16.28 — محلولة في Sec 7 p.11–12)",
        "body": "محدد الـ mesh بيدي pole عند $P = \\frac{k-2R}{CR^2}$، واللي بيفضل في الـ LHP لو وفقط لو $k < 2R$."
      },
      {
        "heading": "Practice Problem 16.15 — Series RLC Realization (Fig. 16.31 — محلولة في Sec 7 p.13)",
        "body": "صمم دايرة تحقق $G(s) = \\frac{4s}{s^2 + 4s + 20}$ باختيار $R = 2\\,\\Omega$: هيطلعلك $L = 500\\text{ mH}$ و $C = 100\\text{ mF}$."
      }
    ],
    "watchOuts": [
      "مسألة Ex 16.13 بتعتمد جدًا على إشارة الـ CCVS ($-$ فوق و $+$ تحت). دايمًا راجع الإشارات في Mesh 2!"
    ],
    "selfCheck": {
      "question": "في Ex 16.10، الـ natural damping frequency $\\omega_d$ للدالة $H(s) = \\frac{8}{s^2+4s+8}$ كام؟",
      "answer": "$s^2+4s+8 = (s+2)^2 + 2^2 \\implies \\omega_d = 2\\text{ rad/s}$ ($\\alpha=2$، يعني underdamped)."
    }
  },
  "2": {
    "title": "Sheet (4) — صفحة 2: مسألة ZSR/ZIR ومثال Network Synthesis",
    "summary": "بتغطي مسألة فصل الـ ZSR/ZIR (محلولة في Sec 7 p.14–16 مع تصحيح الوحدات الناقصة `kΩ, mH, mA`) وكمان فيها الحل الكامل لمثال الـ Network Synthesis اللي تحت ($H(s) = \\frac{10}{s^2+3s+10}$) واللي مش موجود في Section 7.",
    "givens": "فوق: ZSR/ZIR $i_S \\parallel R \\to L \\to C$. تحت: Series $L$ متوصلة بـ $C \\parallel R$، والـ $v_o$ على $R$.",
    "steps": [
      {
        "heading": "Problem 1 (فوق) — تحديد ZSR و ZIR وحساب $v_A(t), v_B(t)$ (محلولة في Sec 7 p.14–16)",
        "body": "بنفصل $V_A(s)$ و $V_B(s)$ بـ Cramer's Rule وبنحسب الـ time-domain ZSR waveforms بالقيم الصح: $R=1\\text{ k}\\Omega, C=0.2\\,\\mu\\text{F}, L=500\\text{ mH}, i_S=10u(t)\\text{ mA}$."
      },
      {
        "heading": "Problem 2 (تحت — محلولة هنا): حقّق $H(s) = \\frac{10}{s^2 + 3s + 10}$",
        "body": "الـ voltage division على $Z_p = R \\parallel \\frac{1}{sC} = \\frac{R}{1 + RCs}$ بيدي $H(s) = \\frac{Z_p}{sL + Z_p} = \\frac{R}{LC R s^2 + Ls + R} = \\frac{1/(LC)}{s^2 + \\frac{1}{RC}s + \\frac{1}{LC}}$. بمقارنة المعاملات مع $H(s) = \\frac{10}{s^2+3s+10}$ بيطلع $\\frac{1}{RC} = 3$ و $\\frac{1}{LC} = 10$."
      }
    ],
    "watchOuts": [
      "**أخطاء طباعة مهمة فوق في ص 2:** Sheet 4 طابع `R = 1 Ω, C = 0.2 μ, L = 500, i_S(t) = 10 u(t)` من غير `kΩ` و `F` و `mH` و `mA`، وناسي يحط أسماء الـ nodes $v_A$ (شمال) و $v_B$ (يمين). اعتمد على الوحدات الصح في Sec 7 p.14–16!"
    ],
    "selfCheck": {
      "question": "في مثال الـ Synthesis اللي تحت، ليه لما صغرنا $R$ من $5\\,\\Omega$ لـ $1\\,\\Omega$، الـ $L$ قلت 5 مرات والـ $C$ زادت 5 مرات؟",
      "answer": "علشان $1/(RC) = 3 \\implies C \\propto 1/R$، و $1/(LC) = 10 \\implies L \\propto 1/C \\propto R$!"
    }
  }
};
