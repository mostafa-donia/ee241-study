window.STUDY_APP_CROPS = {
  sec2: {
    5: {
      label: "Sheet 2 — Q1 (Fig. 1)",
      image: "assets/crops/sheet2/q1.png",
      askedEn: "Given zero initial energy, find $v_o(t)$ across the $4\\,\\Omega$ resistor.",
      askedAr: "المطلوب: هات الجهد $v_o(t)$ اللي على المقاومة $4\\,\\Omega$ (باعتبار إن الطاقة الابتدائية = صفر).",
      whyStepsEn: [
        "**Why $1/sC = 4/s$ and $sL = s$?** Zero initial energy means no initial-condition sources — just swap $C \\to 1/(sC)$ and $L \\to sL$.",
        "**Why is $2.5u(t)$ a current source?** Look at the arrow inside the circle! Even though the sheet prints `V` by typo, the arrow means **current source** $\\to \\frac{2.5}{s}\\text{ A}$.",
        "**Why Source Transformation or Nodal?** The $\\frac{4}{s}\\,\\Omega$ capacitor is **parallel** to the current source (same 2 nodes!), so converting or writing KCL at the left node kills the branch immediately."
      ],
      whyStepsAr: [
        "**ليه حولنا $C$ لـ $4/s$ و $L$ لـ $s$؟** عشان السؤال قال zero initial conditions يعني مفيش مصادر ابتدائية، فبنبدل كل عنصر بالـ impedance بتاعته.",
        "**ليه اتعاملنا مع $2.5u(t)$ على إنه تيار مش جهد؟** بص على السهم جوه الدايرة في الرسمة! كلمة `V` غلطة مطبعية في الشيت.",
        "**ليه دي parallel وليه عملنا KCL/Source Transformation؟** لأن المكثف $\\frac{4}{s}$ والمصدر متوصلين بين **نفس النقطتين (nodes)**، فبنقدر نجمعهم أو نكتب KCL عند العقدة بسهولة."
      ]
    },
    6: {
      label: "Sheet 2 — Q1 (Fig. 1) — Part 2",
      image: "assets/crops/sheet2/q1.png",
      askedEn: "Continue Q1: split $V_o(s)$ using partial fractions and take the inverse Laplace to get $v_o(t)$.",
      askedAr: "تكملة Q1: فك $V_o(s)$ بالـ partial fractions واعمل inverse Laplace عشان تطلع $v_o(t)$.",
      whyStepsEn: [
        "**Why 3 terms ($A/s$, $B/(s+2)$, $C/(s+2)^2$)?** Because $(s+2)^2$ is a **repeated pole** — you MUST include both power 1 and power 2, otherwise the equation cannot match the numerator.",
        "**Why multiply by $(s+2)^2$ first?** Multiplying kills the denominator under $C$, so plugging $s=-2$ immediately gives $C$ in one line."
      ],
      whyStepsAr: [
        "**ليه فكينا لـ 3 ترمات ($A/s$, $B/(s+2)$, $C/(s+2)^2$)؟** لأن $(s+2)^2$ ده **repeated pole** (جذر متكرر مرتين)، ولازم تكتب الأس 1 والأس 2 وإلا الفك يبقى غلط.",
        "**ليه بنضرب المعادلة في $(s+2)^2$؟** عشان المقام تحت $C$ يطير، فلما تعوض $s=-2$ تطلع $C$ في خطوة واحدة."
      ]
    },
    7: {
      label: "Sheet 2 — Q2 (Fig. 2)",
      image: "assets/crops/sheet2/q2.png",
      askedEn: "Find $v_o(t)$ across the $2\\,\\Omega$ resistor for input $15e^{-2t}u(t)$ with $i_L(0)=0$.",
      askedAr: "المطلوب: هات الجهد $v_o(t)$ اللي على المقاومة $2\\,\\Omega$ مع مصدر $15e^{-2t}u(t)$ و $i_L(0)=0$.",
      whyStepsEn: [
        "**Why $\\mathcal{L}\\{15e^{-2t}u(t)\\} = \\frac{15}{s+2}$?** Standard exponential shift rule: $e^{-at} \\leftrightarrow \\frac{1}{s+a}$.",
        "**Why are $2s$ (inductor) and $2\\,\\Omega$ in parallel?** Both connect from the **same top node $V_o$** straight to ground — same voltage across both, so **Nodal (KCL)** is the fastest method!"
      ],
      whyStepsAr: [
        "**ليه حولنا $15e^{-2t}u(t)$ لـ $\\frac{15}{s+2}$؟** من قاعدة الأس: $e^{-at} \\leftrightarrow \\frac{1}{s+a}$.",
        "**ليه الملف $2s$ والمقاومة $2\\,\\Omega$ الاتنين parallel؟** لأن الاتنين واصلين بين **نفس النقطة ($V_o$)** والأرضي، يعني عليهم نفس الجهد، فعلشان كده **Nodal (KCL)** هي أسرع طريقة."
      ]
    },
    8: {
      label: "Sheet 2 — Q2 (Fig. 2) — Part 2",
      image: "assets/crops/sheet2/q2.png",
      askedEn: "Solve the nodal equation for $V_o(s)$, apply partial fractions, and find $v_o(t)$.",
      askedAr: "تكملة Q2: حل معادلة الـ Nodal عشان تجيب $V_o(s)$، واعمل partial fractions عشان تطلع $v_o(t)$.",
      whyStepsEn: [
        "**Why multiply numerator & denominator by $s$ (or clear fractions)?** To turn $V_o(s)$ into a clean ratio of polynomials before partial fractions.",
        "**Why is the $s=-2$ pole easy?** Plug $s=-2$ into the remaining factors (cover-up rule) to get its residue directly!"
      ],
      whyStepsAr: [
        "**ليه ضربنا فوق وتحت في $s$؟** عشان نضف الكسور اللي جوه المقام وتبقى دالة بسط ومقام عادية جاهزة للـ partial fractions.",
        "**ليه بنستخدم طريقة الغطي (cover-up)؟** عشان كل pole مختلف (مفيش تكرار)، فبتغطي القوس وتعوض بقيمته وتطلع الثابت في ثانية."
      ]
    },
    9: {
      label: "Sheet 2 — Q2 / Q3 (Fig. 3)",
      image: "assets/crops/sheet2/q3.png",
      askedEn: "Switch was at **b** for a long time, then moves to **a** at $t=0$. Find $v(t)$ for $t > 0$.",
      askedAr: "المطلوب في Q3: المفتاح كان عند **b** مدة طويلة، وعند $t=0$ راح لـ **a**. هات الجهد $v(t)$ لـ $t > 0$.",
      whyStepsEn: [
        "**Why check $t < 0$ (position b) first?** To find the initial voltage $v(0^-) = V_o$! At DC steady-state, the capacitor acts like an **open circuit**, so no current flows through $R$ and $v_C(0^-) = V_o$.",
        "**Why use the parallel model for $C$ in position a?** Because in position **a**, $I_o$, $R$, and $C$ are ALL **parallel** (same node $V(s)$)! So replacing $C$ with $sC$ in parallel with current source $CV_o$ lets us write **one single KCL line**."
      ],
      whyStepsAr: [
        "**ليه بصينا على وضع b ($t<0$) الأول؟** عشان نعرف شحنة المكثف قبل ما المفتاح يتحرك ($v(0^-)=V_o$). في الـ DC steady-state المكثف **open circuit**، فمفيش تيار في $R$ ويبقى $v_C(0^-)=V_o$.",
        "**ليه استخدمنا نموذج الـ parallel للمكثف في وضع a؟** لأن في وضع **a** كل العناصر ($I_o, R, C$) متوصلة **parallel**! فلما تحط $sC$ توازي مع مصدر تيار $CV_o$ بتحل الدايرة كلها بمعادلة **KCL واحدة**."
      ]
    },
    10: {
      label: "Sheet 2 — Q3 (Fig. 3) — Solution",
      image: "assets/crops/sheet2/q3.png",
      askedEn: "Solve for $V(s)$ at position **a** and transform back to $v(t)$.",
      askedAr: "تكملة Q3: هات $V(s)$ في وضع **a** ورجعه للـ time domain عشان تطلع $v(t)$.",
      whyStepsEn: [
        "**Why do $I_o/s$ and $CV_o$ add together?** Both current arrows point **into** the top node $V(s)$ (KCL: sum of currents entering = sum leaving).",
        "**Why divide by $sC + 1/R$?** Because parallel admittances **add** ($Y_{eq} = sC + 1/R$), and $V = I_{total} / Y_{eq}$!"
      ],
      whyStepsAr: [
        "**ليه جمعنا $I_o/s$ و $CV_o$؟** لأن السهمين داخلين لنفس العقدة اللي فوق (KCL).",
        "**ليه قسمنا على $sC + 1/R$؟** لأن في الـ **parallel** الـ **admittances** هي اللي بتتجمع ($Y_{eq} = sC + 1/R$)، وبعدين $V = I / Y_{eq}$."
      ]
    },
    11: {
      label: "Sheet 2 — Q3 (Fig. 3) — Final Form",
      image: "assets/crops/sheet2/q3.png",
      askedEn: "Finish Q3: verify the final time-domain expression $v(t)$ matches 1st-order intuition.",
      askedAr: "تكملة Q3: راجع الناتج النهائي $v(t)$ وتأكد إنه منطقي عند $t=0$ و $t\\to\\infty$.",
      whyStepsEn: [
        "**Quick check at $t=0^+$:** $e^0 = 1$, so $v(0^+) = I_o R + (V_o - I_o R) = V_o$ ✓ (matches initial voltage!).",
        "**Quick check at $t\\to\\infty$:** $e^{-\\infty} = 0$, so $v(\\infty) = I_o R$ ✓ (capacitor becomes OC so all $I_o$ flows through $R$!)."
      ],
      whyStepsAr: [
        "**اختبار سريع عند $t=0^+$:** حط $t=0$ ($e^0=1$) ← لازم يطلع $V_o$ (نفس الشحنة الابتدائية!).",
        "**اختبار سريع عند $t\\to\\infty$:** حط $t=\\infty$ ($e^{-\\infty}=0$) ← لازم يطلع $I_o R$ (لأن المكثف هيبقى OC فالتيار كله يمر في $R$!)."
      ]
    },
    12: {
      label: "Sheet 2 — Q4 (Fig. 4)",
      image: "assets/crops/sheet2/q4.png",
      askedEn: "Given $v_s(t)=10u(t)\\text{ V}$, $i_L(0)=-1\\text{ A}$, $v_C(0)=+5\\text{ V}$, find $i_L(t)$ and $v_C(t)$ for $t>0$.",
      askedAr: "المطلوب في Q4: هات تيار الملف $i_L(t)$ وجهد المكثف $v_C(t)$ لـ $t>0$ (مع $v_s=10u(t)$, $i_L(0)=-1\\text{ A}$, $v_C(0)=+5\\text{ V}$).",
      whyStepsEn: [
        "**Why watch the sign of $i_L(0)=-1\\text{ A}$?** Negative sign means the initial current flows **opposite** to the reference arrow! Flipping that sign is the #1 mistake in Q4.",
        "**Why Nodal at the right node $V_C(s)$?** Because the $\\frac{10}{3}\\,\\Omega$ resistor, $5\\text{ H}$ inductor, and $0.1\\text{ F}$ capacitor ALL meet at one single node $V_C(s)$ — parallel models give **one equation**!"
      ],
      whyStepsAr: [
        "**ليه لازم تخلي بالك من إشارة $i_L(0) = -1\\text{ A}$؟** السالب معناه إن التيار الابتدائي ماشي **عكس السهم**! دي أكتر غلطة بتوقع الطلاب في السؤال ده.",
        "**ليه عملنا Nodal عند عقدة $V_C(s)$؟** لأن المقاومة $\\frac{10}{3}\\,\\Omega$ والملف $5\\text{ H}$ والمكثف $0.1\\text{ F}$ كلهم متجمعين في **عقدة واحدة**! فـ parallel models بتطلع معادلة واحدة بس."
      ]
    },
    15: {
      label: "Sheet 2 — Q5 (Fig. 4, Superposition)",
      image: "assets/crops/sheet2/q5.png",
      askedEn: "Re-solve the SAME circuit (Fig. 4) using **Superposition** (turn ON one source at a time) to find $i_L(t)$ and $v_C(t)$.",
      askedAr: "المطلوب في Q5: حل نفس دايرة Q4 بس باستخدام **Superposition** (شغّل مصدر واحد بس كل مرة، وطفي الباقي) عشان تجيب $i_L(t)$ و $v_C(t)$.",
      whyStepsEn: [
        "**Why 3 separate sub-circuits?** Because there are **3 independent sources** in the s-domain: (1) $V_s(s)=10/s$, (2) inductor IC source $I_0/s$, and (3) capacitor IC source $CV_0$.",
        "**How to turn off each source:** Voltage source $\\to$ **Short Circuit (SC)**; Current source $\\to$ **Open Circuit (OC)**!"
      ],
      whyStepsAr: [
        "**ليه بنعمل 3 دواير صغيرة؟** لأن في الـ s-domain عندك **3 مصادر مستقلة**: (1) $V_s(s)=10/s$، (2) مصدر الملف الابتدائي، (3) مصدر المكثف الابتدائي.",
        "**إزاي بنطفي كل مصدر؟** مصدر الجهد (Voltage Source) نعمله **Short Circuit (SC)**، ومصدر التيار (Current Source) نعمله **Open Circuit (OC)**!"
      ]
    },
    21: {
      label: "Sheet 2 — Q6 (Fig. 5, Thevenin + Dependent Source)",
      image: "assets/crops/sheet2/q6.png",
      askedEn: "Zero initial energy, $v_s=360u(t)\\text{ V}$. (a) Find $V_o(s)$ using **Thevenin**; (b) find $v_o(0^+)$ & $v_o(\\infty)$ via IVT/FVT; (c) find $v_o(t)$.",
      askedAr: "المطلوب في Q6: (a) هات $V_o(s)$ بطريقة **Thevenin**؛ (b) هات $v_o(0^+)$ و $v_o(\\infty)$ بـ IVT/FVT؛ (c) هات $v_o(t)$.",
      whyStepsEn: [
        "**Why can't we just turn off the dependent source $4i_x$?** You **NEVER** turn off a dependent source when finding $Z_{th}$! Instead, keep $4i_x$ active and use a test source ($V_{test}/I_{test}$) or compute $V_{oc}/I_{sc}$.",
        "**Why remove the $2\\,\\Omega$ resistor?** Because $v_o$ is across the $2\\,\\Omega$ load — disconnecting it lets us replace everything else with one simple $V_{th}$ in series with $Z_{th}$!"
      ],
      whyStepsAr: [
        "**ليه ماينفعش نطفي المصدر التابع $4i_x$؟** قاعدة ذهبية: **المصدر التابع (dependent source) مايتطفيش أبداً** وإنت بتجيب $Z_{th}$! بنسيبه شغال وبنحسب $Z_{th} = V_{oc}/I_{sc}$ أو بـ test source.",
        "**ليه بنشيل المقاومة $2\\,\\Omega$؟** لأن الـ $v_o$ عليها — فلما نشيلها ونحسب Thevenin للباقي، بيبقى الحل في الآخر مجرد **voltage divider** سهل بين $Z_{th}$ و $2\\,\\Omega$!"
      ]
    },
    26: {
      label: "Sheet 2 — Q7 & Q9 (Transfer Function H(s))",
      image: "assets/crops/sheet2/q7.png",
      askedEn: "Q7: Given $H(s) = \\frac{2s}{s+6}$ and input $45e^{-3t}tu(t)$, find the output $y(t)$ (note: **multiply** $Y(s) = H(s)X(s)$!).",
      askedAr: "المطلوب في Q7: مديك $H(s) = \\frac{2s}{s+6}$ والدخل $45e^{-3t}tu(t)$، وهات الخرج $y(t)$.",
      whyStepsEn: [
        "**Why multiply $Y(s) = H(s) \\cdot X(s)$?** In the time domain, output is a hard convolution integral; in the **s-domain**, convolution becomes **simple multiplication**!",
        "**Why is $\\mathcal{L}\\{te^{-3t}u(t)\\} = \\frac{1}{(s+3)^2}$?** Because $\\mathcal{L}\\{t\\} = \\frac{1}{s^2}$, and multiplying by $e^{-3t}$ shifts every $s \\to (s+3)$."
      ],
      whyStepsAr: [
        "**ليه بنضرب $Y(s) = H(s) \\cdot X(s)$؟** لأن في الـ time domain الخرج بيحتاج تكامل convolution صعب، لكن في الـ **s-domain** بيتحول لـ **ضرب عادي**!",
        "**ليه تحويل $te^{-3t}$ طلع $\\frac{1}{(s+3)^2}$؟** لأن تحويل $t$ هو $\\frac{1}{s^2}$، والضرب في $e^{-3t}$ بيعمل shift لكل $s$ لـ $(s+3)$."
      ]
    },
    27: {
      label: "Sheet 2 — Q9 (Fig. 5 / Fig. 6.15)",
      image: "assets/crops/sheet2/q9.png",
      askedEn: "(a) Find $H(s)=V_o/V_i$; (b) impulse response $h(t)$; (c) step response ($u(t)$); (d) cosine response ($8\\cos 2t$).",
      askedAr: "المطلوب في Q9: (a) هات $H(s)=V_o/V_i$؛ (b) الـ impulse response؛ (c) لو الدخل $u(t)$؛ (d) لو الدخل $8\\cos 2t$.",
      whyStepsEn: [
        "**Why combine $1\\,\\Omega \\parallel \\frac{2}{s}$ first?** Because they share the exact same two nodes ($V_o$ and GND)! Once combined into $Z_p$, the circuit is just a **series voltage divider** with the left $1\\,\\Omega$ resistor.",
        "**Why is $h(t) = \\mathcal{L}^{-1}\\{H(s)\\}$?** Because the Laplace transform of an impulse $\\delta(t)$ is **$1$**, so $Y(s) = H(s) \\cdot 1 = H(s)$!"
      ],
      whyStepsAr: [
        "**ليه جمعنا $1\\,\\Omega \\parallel \\frac{2}{s}$ الأول؟** لأنهم بين نفس النقطتين ($V_o$ والأرضي)! بعد ما نجمعهم في $Z_p$، الدايرة تبقى مجرد **voltage divider** سهل مع المقاومة $1\\,\\Omega$ اللي على الشمال.",
        "**ليه الـ impulse response بيساوي $\\mathcal{L}^{-1}\\{H(s)\\}$؟** لأن لابلاس الـ impulse $\\delta(t)$ بيساوي **1** ← فيبقى $Y(s) = H(s) \\cdot 1 = H(s)$!"
      ]
    },
    28: {
      label: "Sheet 2 — Q9 (Fig. 5) — Step & Cosine",
      image: "assets/crops/sheet2/q9.png",
      askedEn: "Finish Q9 parts (c) step response and (d) sinusoidal response $8\\cos(2t)$.",
      askedAr: "تكملة Q9: هات الخرج لما الدخل يكون (c) $u(t)$ و (d) $8\\cos(2t)$.",
      whyStepsEn: [
        "**Why just multiply $H(s)$ by $1/s$ for part (c)?** Because $\\mathcal{L}\\{u(t)\\} = 1/s$.",
        "**Why is part (d) faster with Phasor ($s = j2$)?** For steady-state cosine $8\\cos(2t)$, plugging $s = j\\omega = j2$ into $H(s)$ immediately gives the steady-state magnitude and phase (while Laplace also gives the transient decaying term!)."
      ],
      whyStepsAr: [
        "**ليه ضربنا $H(s)$ في $1/s$ في (c)؟** لأن لابلاس الـ $u(t)$ هو $1/s$.",
        "**ليه بنستخدم $s = j2$ (Phasor) في الـ steady-state بتاع $\\cos(2t)$؟** لأن ده بيطلعلك قيمة الـ magnitude والـ phase النهائيين فوراً من غير partial fractions معقدة!"
      ]
    }
  }
};
