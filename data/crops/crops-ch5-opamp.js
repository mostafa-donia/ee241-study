window.STUDY_APP_CROPS = window.STUDY_APP_CROPS || {};

window.STUDY_APP_CROPS["ans-ch5"] = {
  2: {
    label: "Sheet Ch 5 — Q5.7(a) (h-parameters, SC test)",
    image: "assets/crops/sheet-ch5/q5-7.png",
    askedEn: "Find all four hybrid ($h$) parameters for the two simple resistive L-networks in Fig. 7(a) and Fig. 7(b). This page starts Part (a) with the short-circuit output test ($V_2 = 0$).",
    askedAr: "المطلوب نجيب الأربعة hybrid ($h$) parameters للدايرتين البسيطتين L-networks في Fig. 7(a) و Fig. 7(b). الصفحة دي بتبدأ Part (a) بعمل short-circuit على الـ output ($V_2 = 0$).",
    whyStepsEn: [
      "**Why set $V_2 = 0$ first?** Because $V_1 = h_{11}I_1 + h_{12}V_2$ and $I_2 = h_{21}I_1 + h_{22}V_2$: shorting port 2 kills the $V_2$ terms in both equations so $h_{11} = V_1/I_1$ and $h_{21} = I_2/I_1$ drop out directly.",
      "**Why is $h_{11} = 60\\,\\Omega \\parallel 40\\,\\Omega$?** With port 2 shorted, the right end of the $40\\,\\Omega$ resistor connects straight to the bottom return rail, placing $60\\,\\Omega$ and $40\\,\\Omega$ directly in parallel across port 1.",
      "**Why use current division with a negative sign for $h_{21}$?** $I_1$ splits between the $60\\,\\Omega$ shunt and $40\\,\\Omega$ series branch; the branch current flows *out* of port 2, opposite the standard entering reference for $I_2$, so $I_2 = -I_1 \\cdot \\frac{60}{60+40}$."
    ],
    whyStepsAr: [
      "**ليه بنخلي $V_2 = 0$ الأول؟** لأن معادلات $h$ هي $V_1 = h_{11}I_1 + h_{12}V_2$ و $I_2 = h_{21}I_1 + h_{22}V_2$؛ لما تعمل short على port 2 بتصفر حدود $V_2$ وتطلع $h_{11} = V_1/I_1$ و $h_{21} = I_2/I_1$ على طول.",
      "**ليه $h_{11} = 60\\,\\Omega \\parallel 40\\,\\Omega$؟** لأن الـ short على port 2 بيربط طرف الـ $40\\,\\Omega$ بالأرضي تحت، فبتبقى الـ $60\\,\\Omega$ و الـ $40\\,\\Omega$ في parallel مع بعض على مدخل port 1.",
      "**ليه current division بإشارة سالبة لـ $h_{21}$؟** لأن التيار $I_1$ بيتقسم بين $60\\,\\Omega$ و $40\\,\\Omega$، والتيار اللي رايح للـ port 2 خارج منه، عكس الاتجاه القياسي لـ $I_2$ (داخل جوه الدايرة)، فلازم نحط سالب: $I_2 = -I_1 \\frac{60}{60+40}$."
    ]
  },
  3: {
    label: "Sheet Ch 5 — Q5.7(a) finish & Q5.7(b) h₁₁",
    image: "assets/crops/sheet-ch5/q5-7.png",
    askedEn: "Complete the $h$-parameter matrix for Fig. 7(a) using the open-circuit input test ($I_1 = 0$), then begin Fig. 7(b) by computing $h_{11}$ at $V_2 = 0$.",
    askedAr: "تكملة الـ $h$-parameter matrix لدايرة Fig. 7(a) باستخدام open-circuit على الـ input ($I_1 = 0$)، وبعدها نبدأ Fig. 7(b) بحساب $h_{11}$ عند $V_2 = 0$.",
    whyStepsEn: [
      "**Why set $I_1 = 0$ for $h_{22}$ and $h_{12}$?** Opening port 1 removes the $I_1$ terms from the defining equations, isolating $h_{22} = I_2/V_2$ and $h_{12} = V_1/V_2$.",
      "**Why are the $40\\,\\Omega$ and $60\\,\\Omega$ resistors in series for Fig. 7(a) when $I_1 = 0$?** With no current leaving port 1, all of $I_2$ flows through $40\\,\\Omega$ and straight down through $60\\,\\Omega$, so $R_{\\text{out}} = 40 + 60 = 100\\,\\Omega$ ($h_{22} = 1/100\\,\\text{S}$) and $V_1$ is simply a voltage divider across the $60\\,\\Omega$ resistor.",
      "**Why does Fig. 7(b) give $h_{11} = 10\\,\\Omega$ directly?** When port 2 is shorted ($V_2 = 0$), the shunt $20\\,\\Omega$ resistor is shorted out and carries zero current, leaving only the series $10\\,\\Omega$ resistor between port 1 terminals."
    ],
    whyStepsAr: [
      "**ليه بنخلي $I_1 = 0$ عشان $h_{22}$ و $h_{12}$؟** فتح port 1 بيصفر حدود $I_1$ في المعادلات، فبنطلع $h_{22} = I_2/V_2$ و $h_{12} = V_1/V_2$ مباشرة.",
      "**ليه الـ $40\\,\\Omega$ و الـ $60\\,\\Omega$ في series في Fig. 7(a) عند $I_1 = 0$؟** طالما مفيش تيار خارج من port 1، فكل تيار $I_2$ هيمشي في $40\\,\\Omega$ وينزل في $60\\,\\Omega$، فالمقاومة الكلية $100\\,\\Omega$ ($h_{22} = 1/100\\,\\text{S}$)، و $V_1$ تتحسب بـ voltage divider على الـ $60\\,\\Omega$.",
      "**ليه Fig. 7(b) بتدي $h_{11} = 10\\,\\Omega$ على طول؟** لأن الـ short على port 2 ($V_2 = 0$) بيلغي الـ $20\\,\\Omega$ الـ shunt تمامًا، ومش بيفضل في وش port 1 غير الـ $10\\,\\Omega$ بس."
    ]
  },
  4: {
    label: "Sheet Ch 5 — Q5.7(b) finish ([h] matrix)",
    image: "assets/crops/sheet-ch5/q5-7.png",
    askedEn: "Finish computing $h_{21}$, $h_{22}$, and $h_{12}$ for the L-network in Fig. 7(b) and assemble its complete $[h]$ matrix.",
    askedAr: "تكملة حساب $h_{21}$ و $h_{22}$ و $h_{12}$ لدايرة Fig. 7(b) وتجميع مصفوفة $[h]$ النهائية.",
    whyStepsEn: [
      "**Why is $h_{21} = -1$ at $V_2 = 0$?** Because the $20\\,\\Omega$ resistor is completely shorted out, 100% of $I_1$ passes through the $10\\,\\Omega$ resistor and exits port 2 — opposite the entering reference for $I_2$, so $I_2 = -I_1$.",
      "**Why does $h_{22} = 1/20\\,\\text{S}$ at $I_1 = 0$?** With port 1 open, zero current flows through the $10\\,\\Omega$ series resistor, so port 2 only sees the $20\\,\\Omega$ shunt resistor.",
      "**Why is $h_{12} = 1$ at $I_1 = 0$?** Zero current through the $10\\,\\Omega$ resistor means zero voltage drop across it, so $V_1 = V_2$ identically."
    ],
    whyStepsAr: [
      "**ليه $h_{21} = -1$ عند $V_2 = 0$؟** لأن الـ short لغى الـ $20\\,\\Omega$، فكل تيار $I_1$ بيمشي في $10\\,\\Omega$ ويخرج من port 2 عكس اتجاه $I_2$ القياسي، يعني $I_2 = -I_1$.",
      "**ليه $h_{22} = 1/20\\,\\text{S}$ عند $I_1 = 0$؟** لأن port 1 مفتوح فمفيش تيار في الـ $10\\,\\Omega$، فـ port 2 مش شايف غير الـ $20\\,\\Omega$ بس.",
      "**ليه $h_{12} = 1$ عند $I_1 = 0$؟** طالما مفيش تيار في الـ $10\\,\\Omega$، فمفيش عليها voltage drop، وبالتالي $V_1 = V_2$ بالظبط."
    ]
  },
  5: {
    label: "Sheet Ch 5 — Q5.8 (Dependent source, KCL setup)",
    image: "assets/crops/sheet-ch5/q5-8.png",
    askedEn: "Determine the hybrid ($h$) parameters for the two-port network in Fig. 8 containing the dependent current source $4I_1$. This page sets up the short-circuit test ($V_2 = 0$) using Nodal KCL.",
    askedAr: "المطلوب حساب الـ hybrid ($h$) parameters للدايرة في Fig. 8 اللي فيها dependent current source قيمته $4I_1$. الصفحة دي بتجهز معادلات Nodal KCL عند $V_2 = 0$.",
    whyStepsEn: [
      "**Why use Nodal KCL instead of simple series/parallel reduction?** Because of the dependent source $4I_1$ injected into the middle-right node — you cannot collapse the network into passive combinations.",
      "**Why label two node voltages ($V_3$ and $V_4$) at $V_2 = 0$?** With the right port shorted to ground, the $1\\,\\Omega$ resistor goes straight to ground, leaving exactly two unknown essential nodes inside the network.",
      "**Why substitute $I_1 = (V_3 - V_4)/2 + V_3/2$ for $4I_1$?** A dependent source introduces a controlling variable ($I_1$); expressing $I_1$ in terms of $V_3$ and $V_4$ eliminates $I_1$ so the KCL system only contains node voltages."
    ],
    whyStepsAr: [
      "**ليه استخدمنا Nodal KCL مش تبسيط series/parallel؟** بسبب وجود الـ dependent source اللي قيمته $4I_1$؛ مينفعش نجمع المقاومات مع بعض وخلاص.",
      "**ليه فرضنا نقطتين بس ($V_3$ و $V_4$) عند $V_2 = 0$؟** لما عملنا short على port 2، طرف المقاومة الـ $1\\,\\Omega$ اليمين بقى ground، فمفيش غير عقدتين (nodes) أساسيتين جوه الدايرة.",
      "**ليه عوضنا عن $I_1$ بدلالة $V_3$ و $V_4$ جوه $4I_1$؟** عشان نتخلص من المتغير الإضافي $I_1$ وتبقى كل معادلات الـ KCL بدلالة الـ node voltages بس."
    ]
  },
  6: {
    label: "Sheet Ch 5 — Q5.8 (Solving for h₂₁ at V₂ = 0)",
    image: "assets/crops/sheet-ch5/q5-8.png",
    askedEn: "Solve the short-circuit ($V_2 = 0$) nodal equations for Fig. 8 to express $V_1$, $I_1$, and $I_2$ in terms of $V_4$ and compute $h_{21}$.",
    askedAr: "حل معادلات الـ Nodal عند $V_2 = 0$ لدايرة Fig. 8 عشان نعبر عن $V_1$ و $I_1$ و $I_2$ بدلالة $V_4$ ونحسب $h_{21}$.",
    whyStepsEn: [
      "**Why solve for $V_3$ in terms of $V_4$ instead of picking a numerical test source?** Because both $h_{11} = V_1/I_1$ and $h_{21} = I_2/I_1$ are ratios, so keeping $V_4$ symbolic makes it cancel out cleanly in every division.",
      "**Why apply KVL at Loop 1 for $V_1$?** Since $I_1$ enters through the $1\\,\\Omega$ input resistor to node $V_3$, KVL gives $V_1 = 1\\cdot I_1 + V_3$ immediately without solving another nodal equation.",
      "**Why is $I_2 = V_4 / 1$?** Wait — check the current direction! $I_2$ enters port 2 and flows *left* through the $1\\,\\Omega$ resistor from $0\\,\\text{V}$ to $V_4$, so $I_2 = (0 - V_4)/1 = -V_4$."
    ],
    whyStepsAr: [
      "**ليه حلينا $V_3$ بدلالة $V_4$ من غير ما نفرض مصدر رقمي؟** لأن $h_{11} = V_1/I_1$ و $h_{21} = I_2/I_1$ نسب (ratios)، فـ $V_4$ هتختصر في الآخر لوحدها.",
      "**ليه عملنا KVL على Loop 1 عشان $V_1$؟** لأن $I_1$ داخل من المقاومة الـ $1\\,\\Omega$ على نقطة $V_3$، فـ $V_1 = 1\\cdot I_1 + V_3$ بتتحسب في خطوة واحدة.",
      "**ليه لازم تركز في إشارة $I_2$؟** لأن $I_2$ داخل من port 2 (اللي جهده $0\\,\\text{V}$) رايح ناحية $V_4$، يبقى $I_2 = (0 - V_4)/1 = -V_4$."
    ]
  },
  7: {
    label: "Sheet Ch 5 — Q5.8 (h₁₁, OC test & final [h])",
    image: "assets/crops/sheet-ch5/q5-8.png",
    askedEn: "Finish Fig. 8 by computing $h_{11}$ from the short-circuit test, then open port 1 ($I_1 = 0$) to find $h_{22}$ and $h_{12}$ and assemble $[h]$.",
    askedAr: "تكملة Fig. 8 بحساب $h_{11}$ من تجربة الـ short-circuit، وبعدها نفتح port 1 ($I_1 = 0$) عشان نحسب $h_{22}$ و $h_{12}$ ونكتب مصفوفة $[h]$.",
    whyStepsEn: [
      "**Why does the dependent source $4I_1$ vanish in the open-circuit test?** Because the controlling variable *is* $I_1$, and opening port 1 forces $I_1 = 0 \\Rightarrow 4I_1 = 0$, turning the dependent current source into an open circuit!",
      "**Why do the remaining resistors collapse to $1 + 2 + 2 = 5\\,\\Omega$?** With both port 1 and the $4I_1$ source open, $I_2$ flows through a single series loop: $1\\,\\Omega$ (right), $2\\,\\Omega$ (middle), and $2\\,\\Omega$ (vertical shunt), giving $h_{22} = 1/5 = 0.2\\,\\text{S}$.",
      "**Why is $h_{12}$ a simple voltage divider across the $2\\,\\Omega$ shunt?** Zero current flows in the left $1\\,\\Omega$ resistor, so $V_1$ equals the voltage across the vertical $2\\,\\Omega$ resistor: $V_1/V_2 = 2/(1+2+2) = 2/5 = 0.4$."
    ],
    whyStepsAr: [
      "**ليه الـ dependent source اللي قيمته $4I_1$ بيختفي في تجربة الـ open-circuit؟** لأن المتحكم فيه هو $I_1$ نفسه، وفتح port 1 بيخلي $I_1 = 0$ يعني $4I_1 = 0$ (كأنه open circuit)!",
      "**ليه المقاومات الباقية بتبقى series مجموعها $1 + 2 + 2 = 5\\,\\Omega$؟** لما port 1 والـ current source يفتحوا، تيار $I_2$ هيمشي في مسار واحد بس: $1\\,\\Omega$ ثم $2\\,\\Omega$ ثم $2\\,\\Omega$، فـ $h_{22} = 1/5 = 0.2\\,\\text{S}$.",
      "**ليه $h_{12}$ بيتحسب بـ voltage divider على الـ $2\\,\\Omega$؟** لأن مفيش تيار في المقاومة الـ $1\\,\\Omega$ الشمال، فـ $V_1$ هو نفسه الجهد على الـ $2\\,\\Omega$ الرأسية: $2/(1+2+2) = 0.4$."
    ]
  },
  9: {
    label: "Sheet Ch 5 — Q5.9(a) (Series Z, ABCD at I₂ = 0)",
    image: "assets/crops/sheet-ch5/q5-9.png",
    askedEn: "Find the transmission ($ABCD$) parameters for the two fundamental two-port building blocks in Fig. 9: (a) a single series impedance $Z$, and (b) a single shunt admittance $Y$. This page starts Part (a) at $I_2 = 0$.",
    askedAr: "المطلوب حساب الـ transmission ($ABCD$) parameters للوحدتين الأساسيتين في Fig. 9: (a) impedance واحدة $Z$ في series، و (b) admittance واحدة $Y$ في shunt. الصفحة دي بتبدأ Part (a) عند $I_2 = 0$.",
    whyStepsEn: [
      "**Why define $I_2$ *leaving* the port in ABCD equations?** Transmission parameters ($V_1 = AV_2 - BI_2$, $I_1 = CV_2 - DI_2$) are built for cascading networks end-to-end where output current of Stage 1 equals input current of Stage 2. With standard entering $I_2$, that introduces the minus signs ($-BI_2$, $-DI_2$).",
      "**Why set $I_2 = 0$ first?** Opening port 2 kills the $I_2$ terms directly, giving $A = V_1/V_2$ and $C = I_1/V_2$.",
      "**Why are $A = 1$ and $C = 0$ for the series impedance $Z$?** With port 2 open, no current flows through $Z$ ($I_1 = 0 \\Rightarrow C = 0$), so there is zero voltage drop across $Z$ ($V_1 = V_2 \\Rightarrow A = 1$)."
    ],
    whyStepsAr: [
      "**ليه في ABCD بيبقى فيه سالب مع $I_2$؟** معادلات ABCD معمولة عشان توصيل الدايرتين ورا بعض (cascading): $V_1 = AV_2 - BI_2$ و $I_1 = CV_2 - DI_2$. ولأن $I_2$ القياسي داخل جوه الدايرة مش خارج منها، لازم نحط إشارة سالب.",
      "**ليه بنخلي $I_2 = 0$ الأول؟** فتح port 2 بيلغي حدود $I_2$ وبيطلع $A = V_1/V_2$ و $C = I_1/V_2$ مباشرة.",
      "**ليه $A = 1$ و $C = 0$ للمقاومة الـ series $Z$؟** لما port 2 يفتح، مفيش تيار هيمر في $Z$ ($I_1 = 0 \\Rightarrow C = 0$)، وبالتالي مفيش voltage drop عليها ($V_1 = V_2 \\Rightarrow A = 1$)."
    ]
  },
  10: {
    label: "Sheet Ch 5 — Q5.9(a) finish & Q5.9(b) at I₂ = 0",
    image: "assets/crops/sheet-ch5/q5-9.png",
    askedEn: "Finish Part (a) of Fig. 9 using the short-circuit test ($V_2 = 0$) to get $B$ and $D$, then start Part (b) (shunt $Y$) at $I_2 = 0$ to find $A$ and $C$.",
    askedAr: "تكملة Part (a) من Fig. 9 بتجربة $V_2 = 0$ عشان نحسب $B$ و $D$، وبعدين نبدأ Part (b) (الـ shunt $Y$) عند $I_2 = 0$ لحساب $A$ و $C$.",
    whyStepsEn: [
      "**Why does $V_2 = 0$ give $B = Z$ and $D = 1$ for Part (a)?** Shorting port 2 places $Z$ directly across port 1 so $V_1 = I_1 Z$, and all of $I_1$ exits port 2 ($I_1 = -I_2$). Substituting into $V_1 = -BI_2$ and $I_1 = -DI_2$ gives $B = Z$ and $D = 1$.",
      "**Why check reciprocity $AD - BC = 1$?** A passive linear network with no dependent sources must satisfy $\\det(T) = AD - BC = 1$. Here $(1)(1) - (Z)(0) = 1$ confirms our signs are right!",
      "**Why does Part (b) give $A = 1$ and $C = Y$ at $I_2 = 0$?** The shunt admittance sits directly between the top and bottom rails, so $V_1 = V_2$ always ($A = 1$). With port 2 open, all input current enters $Y$: $I_1 = Y V_2 \\Rightarrow C = Y$."
    ],
    whyStepsAr: [
      "**ليه $V_2 = 0$ بيدي $B = Z$ و $D = 1$ في Part (a)؟** الـ short بيخلي $Z$ مباشرة على port 1 يعني $V_1 = I_1 Z$، وكل التيار $I_1$ بيخرج من port 2 يعني $I_1 = -I_2$، فبالمقارنة مع $V_1 = -BI_2$ و $I_1 = -DI_2$ تطلع $B = Z$ و $D = 1$.",
      "**ليه بنشيك على شرط $AD - BC = 1$؟** أي دايرة passive من غير dependent sources لازم تحقق $\\det(T) = AD - BC = 1$؛ وهنا $(1)(1) - (Z)(0) = 1$ وده بيأكد إن الإشارات صح!",
      "**ليه Part (b) بتدي $A = 1$ و $C = Y$ عند $I_2 = 0$؟** لأن $Y$ موصلة مباشرة بين السلكين، فدايمًا $V_1 = V_2$ ($A = 1$). وعند $I_2 = 0$ كل التيار بيمر في $Y$: $I_1 = Y V_2 \\Rightarrow C = Y$."
    ]
  },
  11: {
    label: "Sheet Ch 5 — Q5.9(b) finish (Shunt Y ABCD)",
    image: "assets/crops/sheet-ch5/q5-9.png",
    askedEn: "Complete the transmission ($ABCD$) matrix for the shunt admittance $Y$ in Fig. 9(b) using the short-circuit test ($V_2 = 0$).",
    askedAr: "تكملة مصفوفة الـ transmission ($ABCD$) للـ shunt admittance $Y$ في Fig. 9(b) باستخدام تجربة الـ short-circuit ($V_2 = 0$).",
    whyStepsEn: [
      "**Why is $V_1 = 0$ when port 2 is shorted ($V_2 = 0$)?** Because the top and bottom wires connect straight across $Y$ with zero series impedance in between, shorting port 2 also shorts port 1 and bypasses $Y$ completely!",
      "**Why does that give $B = 0$ and $D = 1$?** With $V_1 = 0$ and finite current $-I_2$, $B = -V_1/I_2 = 0$. Since zero current enters the shorted $Y$, $I_1 = -I_2 \\Rightarrow D = -I_1/I_2 = 1$.",
      "**Why confirm $AD - BC = 1$?** $(1)(1) - (0)(Y) = 1$, confirming the classic shunt-element ABCD matrix."
    ],
    whyStepsAr: [
      "**ليه $V_1 = 0$ لما عملنا short على port 2 ($V_2 = 0$)؟** لأن مفيش أي عنصر series بين port 1 و port 2، فـ short على port 2 بيعمل short على port 1 ويلغي الـ $Y$ تمامًا!",
      "**ليه ده بيدي $B = 0$ و $D = 1$؟** طالما $V_1 = 0$ يبقى $B = -V_1/I_2 = 0$. وطالما مفيش تيار في $Y$، فـ $I_1 = -I_2$ وده بيدي $D = 1$.",
      "**ليه نتأكد من $AD - BC = 1$؟** $(1)(1) - (0)(Y) = 1$، وده بيأكد إن مصفوفة الـ shunt $Y$ مظبوطة 100%."
    ]
  },
  12: {
    label: "Sheet Ch 5 — Q5.10 (ABCD, I₂ = 0 KCL setup)",
    image: "assets/crops/sheet-ch5/q5-10.png",
    askedEn: "Find the transmission ($ABCD$) parameters for the circuit in Fig. 10 containing the dependent current source $4I_x$. This page sets up KCL at $I_2 = 0$.",
    askedAr: "المطلوب حساب الـ transmission ($ABCD$) parameters للدايرة في Fig. 10 اللي فيها dependent current source قيمته $4I_x$. الصفحة دي بتجهز معادلات KCL عند $I_2 = 0$.",
    whyStepsEn: [
      "**Why keep $I_x = V_x / 2$ symbolic in the KCL equations?** Because the dependent source $4I_x$ depends on the current through the $2\\,\\Omega$ vertical resistor; replacing $I_x$ with $V_1'/2$ (or node voltage divided by 2) removes the extra unknown right away.",
      "**Why use $I_2 = 0$ first for ABCD?** Because $I_2 = 0$ removes both $-BI_2$ and $-DI_2$ terms simultaneously, isolating $A = V_1/V_2$ and $C = I_1/V_2$.",
      "**Why write KCL at the right node (above $4I_x$)?** With $I_2 = 0$, the entire $4I_x$ current is forced to travel left through the $1\\,\\Omega$ resistor, giving an instant relation between the middle node voltage and $V_2$."
    ],
    whyStepsAr: [
      "**ليه بنعبر عن $I_x$ بجهد النقطة مقسوم على $2\\,\\Omega$؟** لأن الـ dependent source اللي قيمته $4I_x$ معتمد على التيار اللي ماشي في الـ $2\\,\\Omega$؛ فالتعويض بيقلل عدد المجاهيل فورًا.",
      "**ليه بنبدأ بـ $I_2 = 0$ في مسائل ABCD؟** عشان نصفر حدود $-BI_2$ و $-DI_2$ مرة واحدة ونطلع $A = V_1/V_2$ و $C = I_1/V_2$.",
      "**ليه KCL عند النقطة اليمين (فوق $4I_x$) مهمة؟** لأن عند $I_2 = 0$، كل تيار $4I_x$ مجبر يمشي شمال في المقاومة الـ $1\\,\\Omega$، وده بيربط جهد النقطة اللي في النص بـ $V_2$ مباشرة."
    ]
  },
  13: {
    label: "Sheet Ch 5 — Q5.10 (A & C, start V₂ = 0)",
    image: "assets/crops/sheet-ch5/q5-10.png",
    askedEn: "Solve the open-circuit ($I_2 = 0$) equations to get $A$ and $C$, then begin the short-circuit test ($V_2 = 0$) for Fig. 10.",
    askedAr: "حل معادلات الـ open-circuit ($I_2 = 0$) لحساب $A$ و $C$، وبعدين نبدأ تجربة الـ short-circuit ($V_2 = 0$) لدايرة Fig. 10.",
    whyStepsEn: [
      "**Why can $V_2$ be negative relative to $V_1$ or give a negative $A$?** Because the dependent source $4I_x$ injects *more* current into the output node than a passive resistor would, which can raise $V_2$ above the middle node voltage (and even flip the sign of $I_1$ or $A$). Always trust the KCL signs!",
      "**Why use Loop 1 KVL to get $V_1$?** Once you know $I_1$ and the middle node voltage in terms of $V_2$, KVL around the left port gives $V_1 = 1\\cdot I_1 + V_{\\text{mid}}$ directly.",
      "**Why does $V_2 = 0$ simplify the right side so much?** Shorting port 2 grounds the right node, so the $4I_x$ dependent source does *not* force current through the middle $1\\,\\Omega$ resistor anymore — you just sum currents at the shorted output node to get $I_2$."
    ],
    whyStepsAr: [
      "**ليه ممكن تطلع إشارة سالبة بسبب $4I_x$؟** لأن الـ dependent source بيضخ تيار زيادة عند الـ output وممكن يغير اتجاه التيار أو يرفع $V_2$ فوق جهد النقطة اللي في النص؛ فامشي مع إشارات الـ KCL بثقة.",
      "**ليه بنستخدم KVL على Loop 1 عشان $V_1$؟** بعد ما تجيب $I_1$ وجهد النقطة اللي في النص بدلالة $V_2$، الـ KVL بيدي $V_1 = 1\\cdot I_1 + V_{\\text{mid}}$ في خطوة واحدة.",
      "**ليه $V_2 = 0$ بيسهل الجانب اليمين؟** لأن الـ short بيخلي النقطة اليمين ground، فبنجمع التيارات عند النقطة اليمين مباشرة عشان نطلع $I_2$."
    ]
  },
  14: {
    label: "Sheet Ch 5 — Q5.10 (B & D, final ABCD matrix)",
    image: "assets/crops/sheet-ch5/q5-10.png",
    askedEn: "Complete the short-circuit test ($V_2 = 0$) for Fig. 10 to find $B$ and $D$, assemble the final ABCD matrix, and check the determinant $AD - BC$.",
    askedAr: "تكملة تجربة $V_2 = 0$ لدايرة Fig. 10 لحساب $B$ و $D$، وتجميع مصفوفة ABCD النهائية، ومراجعة شرط $AD - BC$.",
    whyStepsEn: [
      "**Why express $I_1$, $V_1$, and $I_2$ in terms of $V_o$ (the middle node voltage)?** With $V_2 = 0$, the single middle node voltage $V_o$ determines every branch current by Ohm's law ($I_x = V_o/2$, middle resistor current $= V_o/1$), so $B = -V_1/I_2$ and $D = -I_1/I_2$ cancel $V_o$ effortlessly.",
      "**Why carefully include the $-I_2$ sign in $B$ and $D$?** Because the sheet uses $I_2$ entering port 2, while the ABCD definition uses $-I_2$ (leaving). Forgetting the minus sign flips both $B$ and $D$.",
      "**Why is $AD - BC \\ne 1$ here?** Reciprocity ($AD - BC = 1$) only holds for passive networks *without* dependent sources. Because Fig. 10 contains the active dependent source $4I_x$, $AD - BC \\ne 1$ is completely expected!"
    ],
    whyStepsAr: [
      "**ليه عبرنا عن $I_1$ و $V_1$ و $I_2$ بدلالة $V_o$ (جهد النقطة اللي في النص)؟** لأن عند $V_2 = 0$، جهد النقطة الواحدة دي بيحدد كل تيارات الدايرة بقانون أوم ($I_x = V_o/2$ والتيار في $1\\,\\Omega$ هو $V_o/1$)، فـ $V_o$ بتختصر لما نقسم.",
      "**ليه لازم نحط السالب في $B = -V_1/I_2$ و $D = -I_1/I_2$؟** لأن $I_2$ في الرسمة داخل جوه الدايرة، بينما معادلات ABCD بتاخد $-I_2$؛ لو نسيت السالب إشارة $B$ و $D$ هتطلع مقلوبة.",
      "**ليه $AD - BC \\ne 1$ هنا؟** شرط الـ reciprocity ($AD - BC = 1$) بيتحقق بس في الدواير الـ passive اللي مفيهاش dependent sources. بما إن هنا فيه $4I_x$، فطبيعي جدًا إن $AD - BC \\ne 1$!"
    ]
  }
};

window.STUDY_APP_CROPS["sec-activefilters"] = {
  1: {
    label: "Sheet Op-Amp — Q20(a) (Active ct1 & Passive ct2 setup)",
    image: "assets/crops/sheet-opamp/q20.png",
    askedEn: "Verify that both Circuit 1 (inverting op-amp active bandpass) and Circuit 2 (passive RC bandpass) realize $H_V(s) = \\frac{\\pm 1000s}{(s+1000)(s+4000)}$. This page solves Circuit 1 and sets up Circuit 2.",
    askedAr: "المطلوب نثبت إن الدايرتين Circuit 1 (active bandpass بـ op-amp) و Circuit 2 (passive RC bandpass) بيحققوا نفس الـ transfer function: $H_V(s) = \\frac{\\pm 1000s}{(s+1000)(s+4000)}$. الصفحة دي بتحل Circuit 1 وبتجهز Circuit 2.",
    whyStepsEn: [
      "**Why use $T_v(s) = -Z_F/Z_1$ for Circuit 1?** Because Circuit 1 is an ideal inverting op-amp configuration (virtual ground at the $-$ terminal, zero input current into the op-amp), so the gain is strictly minus feedback impedance over input impedance.",
      "**Why put $R$ and $C_1$ in series for $Z_1$, and $R \\parallel C_2$ for $Z_F$?** Following the schematic literally: the input branch passes through $10\\,\\text{k}\\Omega$ then $0.025\\,\\mu\\text{F}$ (series), while the feedback branch splits between $10\\,\\text{k}\\Omega$ and $0.1\\,\\mu\\text{F}$ (parallel).",
      "**Why use a voltage divider for Circuit 2?** Circuit 2 is purely passive with no feedback loop and an open-circuit output, so $V_2/V_1 = Z_2/(Z_1 + Z_2)$ is exact."
    ],
    whyStepsAr: [
      "**ليه استخدمنا $T_v(s) = -Z_F/Z_1$ في Circuit 1؟** لأنها دايرة inverting op-amp مثالية (virtual ground عند طرف $-$ والتيار داخل الـ op-amp بصفر)، فالكسب بيبقى سالب الـ feedback impedance على الـ input impedance.",
      "**ليه $Z_1$ عبارة عن $R$ و $C_1$ في series، و $Z_F$ عبارة عن $R \\parallel C_2$؟** على حسب الرسمة: فرع الـ input فيه $10\\,\\text{k}\\Omega$ وراها $0.025\\,\\mu\\text{F}$ (series)، وفرع الـ feedback فيه $10\\,\\text{k}\\Omega$ متوازي مع $0.1\\,\\mu\\text{F}$ (parallel).",
      "**ليه استخدمنا voltage divider في Circuit 2؟** لأن Circuit 2 دايرة passive مفيهاش op-amp ولا حمل على الـ output، فـ $V_2/V_1 = Z_2/(Z_1+Z_2)$ مباشرة."
    ]
  },
  2: {
    label: "Sheet Op-Amp — Q20(a–d) (Loading & Cascading)",
    image: "assets/crops/sheet-opamp/q20.png",
    askedEn: "Finish Circuit 2's $H_V(s)$ and answer parts (b)–(d): choosing the best circuit for a $1\\,\\text{k}\\Omega$ load, a $50\\,\\Omega$ source, and whether cascading order matters.",
    askedAr: "تكملة $H_V(s)$ لدايرة Circuit 2 وحل الأجزاء (b)–(d): أنهي دايرة نختارها مع حمل $1\\,\\text{k}\\Omega$، ومع مصدر $50\\,\\Omega$، وهل ترتيب التوصيل (cascade order) بيفرق؟",
    whyStepsEn: [
      "**Why normalize the denominator to monic form ($s^2 + as + b$)?** Because the target $H_V(s)$ has leading coefficient $1$ in front of $s^2$; dividing numerator and denominator by the $s^2$ coefficient lets you compare poles and gain directly.",
      "**Why choose Circuit 1 (active) for a $1\\,\\text{k}\\Omega$ load?** An ideal op-amp has output impedance $Z_o \\approx 0$, so connecting a heavy $1\\,\\text{k}\\Omega$ load does *not* change its transfer function. A passive RC filter gets loaded down heavily.",
      "**Why does cascade order matter (disagree with part d)?** Putting passive Circuit 2 *first* and active Circuit 1 *second* causes Circuit 1's input impedance ($Z_1$) to load Circuit 2's output, destroying $[H_V(s)]^2$. Putting active Circuit 1 *first* isolates the stages because its $Z_o = 0$ drives Circuit 2 without loading!"
    ],
    whyStepsAr: [
      "**ليه بنخلي معامل $s^2$ في المقام يساوي 1 (monic form)؟** عشان الصيغة المطلوبة $(s+1000)(s+4000)$ فيها معامل $s^2$ بـ 1؛ فالقسمة بتخلينا نقارن الـ poles والكسب مباشرة.",
      "**ليه نختار Circuit 1 (الـ active) لو هنوصل حمل $1\\,\\text{k}\\Omega$؟** لأن الـ op-amp المثالي مقاومته الخارجة $Z_o = 0$، فالحمل مش هيأثر على الـ transfer function. لكن الـ passive RC بيتحمل (loading) وشكله بيتغير.",
      "**ليه ترتيب الـ cascade بيفرق؟** لو حطينا الـ passive الأول والـ active التاني، مقاومة مدخل Circuit 1 هتحمل على مخرج Circuit 2 وتبوظ النتيجة. لكن لو حطينا Circuit 1 الأول، مقاومته الخارجة $Z_o = 0$ فمش هيحصل loading وتطلع $[H_V(s)]^2$ بالظبط!"
    ]
  },
  3: {
    label: "Sheet Op-Amp — Q25 (Non-inverting Active LPF)",
    image: "assets/crops/sheet-opamp/q25.png",
    askedEn: "Find $H_V(s) = V_2(s)/V_1(s)$ for Fig. 25, identify the filter type and passband gain, design standard $R, C$ values for $f_c = 800\\,\\text{kHz} \\pm 5\\%$ and gain $= 100$, and find the minimum required op-amp GB product.",
    askedAr: "المطلوب نحسب $H_V(s)$ لدايرة Fig. 25، ونحدد نوع الفلتر والـ passband gain، ونصمم قيم عملية لـ $R$ و $C$ عشان $f_c = 800\\,\\text{kHz} \\pm 5\\%$ وكسب 100، ونحسب أقل GB product للـ op-amp.",
    whyStepsEn: [
      "**Why multiply the RC divider by $(1 + R_2/R_1)$?** Because the op-amp's $+$ terminal draws zero current, it does *not* load the passive RC low-pass filter! So $H_V(s)$ is strictly the product of the passive LPF and the non-inverting amplifier gain.",
      "**Why convert $f_c = 800\\,\\text{kHz}$ to $\\omega_c = 2\\pi f_c$?** Because the transfer function pole $\\omega_c = 1/(RC)$ is in $\\text{rad/s}$, not $\\text{Hz}$.",
      "**Why is $\\text{GB} \\ge |K| \\cdot f_c = 100 \\times 800\\,\\text{kHz} = 80\\,\\text{MHz}$?** A real op-amp's open-loop gain rolls off so that Gain $\\times$ Bandwidth $\\le \\text{GB}$. To sustain a closed-loop gain of $100$ all the way up to $800\\,\\text{kHz}$, the op-amp needs at least $80\\,\\text{MHz}$ of GB product."
    ],
    whyStepsAr: [
      "**ليه ضربنا الـ RC voltage divider في $(1 + R_2/R_1)$؟** لأن مدخل $+$ بتاع الـ op-amp تياره صفر، فمش بيحمل على فلتر الـ RC اللي قبله! وبالتالي $H_V(s)$ بيساوي حاصل ضرب المرحلتين مباشرة.",
      "**ليه حولنا $f_c = 800\\,\\text{kHz}$ لـ $\\omega_c = 2\\pi f_c$؟** لأن الـ pole في الـ transfer function هو $\\omega_c = 1/(RC)$ بوحدة $\\text{rad/s}$ مش $\\text{Hz}$.",
      "**ليه أقل $\\text{GB} = 100 \\times 800\\,\\text{kHz} = 80\\,\\text{MHz}$؟** لأن الـ op-amp الحقيقي ثابت حاصل ضرب الكسب في التردد (Gain-Bandwidth product)؛ فعشان يحافظ على كسب 100 لحد $800\\,\\text{kHz}$ محتاج على الأقل $80\\,\\text{MHz}$."
    ]
  },
  4: {
    label: "Sheet Op-Amp — Q27 (Cascaded Active BPF Design)",
    image: "assets/crops/sheet-opamp/q27.png",
    askedEn: "Identify which elements control the two cutoff frequencies in Fig. 27, then select practical values ($R \\ge 10\\,\\text{k}\\Omega$, $C \\le 1\\,\\mu\\text{F}$) for a passband gain of $100$ and cutoff frequencies $1000\\,\\text{rad/s}$ and $40\\,\\text{krad/s}$.",
    askedAr: "المطلوب نحدد العناصر اللي بتتحكم في ترددي القطع (cutoff frequencies) في Fig. 27، ونختار قيم عملية ($R \\ge 10\\,\\text{k}\\Omega$ و $C \\le 1\\,\\mu\\text{F}$) لكسب passband gain = 100 وترددي قطع $1000\\,\\text{rad/s}$ و $40\\,\\text{krad/s}$.",
    whyStepsEn: [
      "**Why can all three stages be multiplied with zero loading?** The middle non-inverting op-amp has $Z_{\\text{in}} = \\infty$ (so it doesn't load Stage 1's RC LPF) and $Z_{\\text{out}} = 0$ (so it drives Stage 3's CR HPF as an ideal voltage source).",
      "**Why does $R_1 C_1$ set $\\omega_H$ while $R_2 C_2$ set $\\omega_L$?** Stage 1 ($R_1$ series, $C_1$ shunt) shorts high frequencies to ground (LPF $\\Rightarrow \\omega_H = 40\\,\\text{krad/s}$). Stage 3 ($C_2$ series, $R_2$ shunt) blocks low frequencies/DC (HPF $\\Rightarrow \\omega_L = 1000\\,\\text{rad/s}$).",
      "**Why pick $R_3/R_4 = 99$ (not $100$)?** Because the non-inverting gain formula is $K = 1 + R_3/R_4$, so for $K = 100$ we need $R_3/R_4 = 99$."
    ],
    whyStepsAr: [
      "**ليه نقدر نضرب الـ 3 مراحل في بعض من غير loading؟** لأن الـ op-amp اللي في النص مدخله $Z_{\\text{in}} = \\infty$ (فمش بيحمل على الـ LPF اللي قبله) ومخرجه $Z_{\\text{out}} = 0$ (فبيغذي الـ HPF اللي بعده كمصدر مثالي).",
      "**ليه $R_1 C_1$ بيتحكم في $\\omega_H$ و $R_2 C_2$ بيتحكم في $\\omega_L$؟** المرحلة الأولى ($R_1, C_1$) بتصفي الترددات العالية (LPF) فتحدد $\\omega_H = 40\\,\\text{krad/s}$. والمرحلة التالتة ($C_2, R_2$) بتمنع الترددات الواطية والـ DC (HPF) فتحدد $\\omega_L = 1000\\,\\text{rad/s}$.",
      "**ليه اخترنا $R_3/R_4 = 99$ مش 100؟** لأن قانون الكسب للـ non-inverting op-amp هو $K = 1 + R_3/R_4$، فعشان $K = 100$ لازم $R_3/R_4 = 99$."
    ]
  },
  5: {
    label: "Sheet Op-Amp — Q30(a–b1) (H_V(s) & ω = 10 rad/s)",
    image: "assets/crops/sheet-opamp/q30.png",
    askedEn: "Find $H_V(s) = V_2(s)/V_1(s)$ for the non-inverting active filter in Fig. 30, generate a Bode plot (MATLAB), and calculate the steady-state output amplitude and phase for $v_1(t) = 10\\cos(\\omega t)$ at $\\omega = 10, 100, 1000\\,\\text{rad/s}$. This page computes $H_V(s)$ and evaluates $\\omega = 10\\,\\text{rad/s}$.",
    askedAr: "المطلوب حساب $H_V(s)$ للفلتر في Fig. 30، وحساب الـ amplitude والـ phase في الـ steady-state عند $\\omega = 10, 100, 1000\\,\\text{rad/s}$. الصفحة دي بتحسب $H_V(s)$ وتحل حالة $\\omega = 10\\,\\text{rad/s}$.",
    whyStepsEn: [
      "**Why compute $Z_F = R_2 \\parallel (1/sC)$ first?** Because the circuit is a non-inverting op-amp where the feedback branch is $100\\,\\text{k}\\Omega$ in parallel with $1\\,\\mu\\text{F}$, so $H_V(s) = 1 + Z_F/R_1$.",
      "**Why does the numerator have a zero at $s = -1010$ while the pole is at $s = -10$?** Adding $1 + Z_F/R_1$ puts both terms over the common denominator $(s + 10)$; the $1$ adds an extra $s + 10$ to the numerator, creating a zero at $s = -(10 + 1000) = -1010\\,\\text{rad/s}$ — a *high-shelf* attenuation down to unity gain at high $\\omega$!",
      "**Why plug in $s = j\\omega = j10$ instead of taking inverse Laplace?** Because we only want the sinusoidal *steady-state* response ($v_1(t) = 10\\cos(10t)$), so evaluating the magnitude $|H_V(j10)|$ and angle $\\angle H_V(j10)$ gives the output directly."
    ],
    whyStepsAr: [
      "**ليه حسبنا $Z_F = R_2 \\parallel (1/sC)$ الأول؟** لأن الدايرة non-inverting op-amp وفرع الـ feedback عبارة عن $100\\,\\text{k}\\Omega$ متوازي مع $1\\,\\mu\\text{F}$، فـ $H_V(s) = 1 + Z_F/R_1$.",
      "**ليه ظهر zero عند $s = -1010$ مع الـ pole عند $s = -10$؟** لما جمعنا $1 + Z_F/R_1$ ووحدنا المقامات، الـ $1$ زودت $(s+10)$ في البسط فعملت zero عند $-1010\\,\\text{rad/s}$ — وده بيخلي الكسب يبدأ عالي وينزل لـ 1 في الترددات العالية.",
      "**ليه عوضنا بـ $s = j10$ بدل ما نعمل inverse Laplace؟** لأن المطلوب هو الـ sinusoidal steady-state بس؛ فمقدار وزاوية $H_V(j10)$ بيدوك الـ amplitude والـ phase على طول."
    ]
  },
  6: {
    label: "Sheet Op-Amp — Q30(b2–b3) (ω = 100 & 1000 rad/s)",
    image: "assets/crops/sheet-opamp/q30.png",
    askedEn: "Evaluate the steady-state output amplitude and phase of Fig. 30 at $\\omega = 100\\,\\text{rad/s}$ and $\\omega = 1000\\,\\text{rad/s}$, and convert Bode dB values back to linear magnitude.",
    askedAr: "حساب الـ amplitude والـ phase لدايرة Fig. 30 عند $\\omega = 100\\,\\text{rad/s}$ و $\\omega = 1000\\,\\text{rad/s}$، وتوضيح إزاي نحول من dB لقيمة خطية.",
    whyStepsEn: [
      "**Why is the phase negative ($\\approx -80^\\circ$ at $\\omega = 100$) and then recovers toward $-45^\\circ$ at $\\omega = 1000$?** Because the pole at $10\\,\\text{rad/s}$ pulls phase down toward $-90^\\circ$, and as $\\omega$ approaches the zero at $1010\\,\\text{rad/s}$, the zero starts pulling phase *back up* by $+45^\\circ$!",
      "**Why divide by $20$ (not $10$) in $|H| = 10^{\\text{dB}/20}$?** Voltage transfer functions use *amplitude* decibels: $\\text{dB} = 20\\log_{10}|H_V|$. Dividing by $10$ is only for power ratios.",
      "**Why multiply $|H_V(j\\omega)|$ by $10\\,\\text{V}$?** Because the input cosine amplitude is $10\\,\\text{V}$, and a linear time-invariant filter scales input amplitude by $|H_V(j\\omega)|$ and shifts phase by $\\angle H_V(j\\omega)$."
    ],
    whyStepsAr: [
      "**ليه الـ phase سالب (حوالي $-80^\\circ$ عند 100) وبعدين يرجع يطلع ناحية $-45^\\circ$ عند 1000؟** لأن الـ pole عند $10\\,\\text{rad/s}$ بينزل الـ phase ناحية $-90^\\circ$، ولما نقرب من الـ zero عند $1010\\,\\text{rad/s}$ بيبدأ يرفع الـ phase تاني بـ $+45^\\circ$!",
      "**ليه بنقسم على 20 مش 10 في $|H| = 10^{\\text{dB}/20}$؟** لأن دي نسبة جهد (voltage) مش قدرة (power)، فالقاعدة هي $20\\log_{10}|H_V|$.",
      "**ليه بنضرب $|H_V(j\\omega)|$ في $10\\,\\text{V}$؟** لأن الـ amplitude بتاع إشارة الدخل $v_1(t) = 10\\cos(\\omega t)$ هو $10\\,\\text{V}$، والفلتر بيضرب الـ amplitude في $|H|$ ويضيف الـ phase."
    ]
  }
};

window.STUDY_APP_CROPS["sec-opamp"] = {
  1: {
    label: "Sheet Op-Amp — Q1 (Part 1/2: Buffered LPF+HPF → BPF)",
    image: "assets/crops/sheet-opamp/q1.png",
    askedEn: "Prove that the buffered RC low-pass + CR high-pass cascade in Fig. (1) acts as a second-order band-pass filter and find its transfer function $H(s)$.",
    askedAr: "المطلوب نثبت إن الدايرة في Fig. (1) (مرحلة RC LPF وراها buffer وراها CR HPF) بتشتغل كـ 2nd-order band-pass filter ونحسب $H(s)$.",
    whyStepsEn: [
      "**Why is $H(s) = H_1(s) \\cdot H_2(s)$ exact here?** Because the middle unity-gain voltage follower (buffer) draws zero current from Stage 1 ($I^+ = 0$) and presents zero output impedance to Stage 2 ($Z_o = 0$), completely eliminating inter-stage loading.",
      "**Why check $H(0)$ and $\\lim_{s\\to\\infty} H(s)$?** A band-pass filter must block both DC ($s = 0$) and infinite frequencies ($s \\to \\infty$). Here $H(0) = 0$ (blocked by series $C$ in HPF) and $H(\\infty) = 0$ (shorted by shunt $C$ in LPF).",
      "**Why use L'Hôpital's rule for $s \\to \\infty$?** Direct substitution gives $\\infty/\\infty$; differentiating numerator and denominator (or dividing both by $s^2$) shows the denominator grows faster ($s^2$ vs. $s$), proving the limit is $0$."
    ],
    whyStepsAr: [
      "**ليه $H(s) = H_1(s) \\cdot H_2(s)$ صحيحة بالظبط هنا؟** لأن الـ voltage follower (الـ buffer) اللي في النص تيار دخله صفر ومقاومة خرجه صفر، فبيمنع أي loading بين المرحلتين.",
      "**ليه اختبرنا $H(0)$ و $\\lim_{s\\to\\infty} H(s)$؟** عشان نثبت إنه band-pass filter لازم يطلع صفر عند الـ DC ($s=0$) وعند الترددات اللانهائية ($s\\to\\infty$). هنا الـ HPF بيقطع $s=0$ والـ LPF بيقطع $s\\to\\infty$.",
      "**ليه استخدمنا قاعدة لوبيتال عند $s \\to \\infty$؟** لأن التعويض المباشر بيدي $\\infty/\\infty$، فبنشتق البسط والمقام (أو نقسم على $s^2$) عشان نثبت إن النهاية بصفر."
    ]
  },
  2: {
    label: "Sheet Op-Amp — Q1 (Part 2/2: Step Response v₂(t))",
    image: "assets/crops/sheet-opamp/q1.png",
    askedEn: "Find the zero-state step response $v_2(t)$ for Fig. (1) when $v_S(t) = 6u(t)$, $R = 15\\,\\text{k}\\Omega$, and $C = 0.1\\,\\mu\\text{F}$.",
    askedAr: "المطلوب نحسب الـ zero-state step response $v_2(t)$ لدايرة Fig. (1) لما $v_S(t) = 6u(t)$ و $R = 15\\,\\text{k}\\Omega$ و $C = 0.1\\,\\mu\\text{F}$.",
    whyStepsEn: [
      "**Why does the $1/s$ step input cancel the numerator $s$?** Multiplying $V_2(s) = H(s) \\cdot \\frac{6}{s} = \\frac{sCR}{(1+sCR)^2} \\cdot \\frac{6}{s}$ cancels $s$ cleanly, leaving a pure repeated real pole $\\frac{6/(RC)}{(s + 1/(RC))^2}$!",
      "**Why does $\\mathcal{L}^{-1}\\{1/(s+\\alpha)^2\\}$ give $t e^{-\\alpha t}$?** Because the circuit is critically damped (both stages share the exact same $R$ and $C$, so $\\alpha = 1/(RC) = 666.7\\,\\text{s}^{-1}$ is a double pole), matching the critically damped natural form $K_2 t e^{-\\alpha t}$.",
      "**Why is $v_2(0) = 0$ and $v_2(\\infty) = 0$?** At $t = 0$, the first capacitor starts uncharged so the buffer sees $0\\,\\text{V}$; as $t \\to \\infty$, the second series capacitor blocks DC so the output decays back to $0\\,\\text{V}$."
    ],
    whyStepsAr: [
      "**ليه الـ $1/s$ بتاعت الـ step input بتختصر مع الـ $s$ في البسط؟** لما نضرب $V_2(s) = \\frac{sCR}{(1+sCR)^2} \\cdot \\frac{6}{s}$، الـ $s$ بتروح مع بعضها وبيفضل repeated pole بسيط جدًا: $\\frac{6/(RC)}{(s+1/(RC))^2}$.",
      "**ليه التحويل العكسي بيدي $t e^{-\\alpha t}$؟** لأن المرحلتين ليهم نفس $R$ و $C$، يعني الـ pole مكرر (critically damped)، فالتحويل العكسي لـ $1/(s+\\alpha)^2$ هو $t e^{-\\alpha t}$.",
      "**ليه $v_2(0)=0$ و $v_2(\\infty)=0$؟** عند $t=0$ المكثف الأول لسه مشحنش، وعند $t\\to\\infty$ المكثف التاني بيمنع الـ DC، فالناتج بيبدأ من صفر ويعلى وبعدين يرجع صفر."
    ]
  },
  3: {
    label: "Sheet Op-Amp — Q3 (Comparator Trip Time)",
    image: "assets/crops/sheet-opamp/q3.png",
    askedEn: "With the $0.5\\,\\mu\\text{F}$ capacitor initially at $0\\,\\text{V}$, a $10\\,u(t)$ step excites Fig. (3). At what time $t$ will the single-sided ($0\\,\\text{V}$ to $5\\,\\text{V}$) comparator trip?",
    askedAr: "المكثف $0.5\\,\\mu\\text{F}$ في Fig. (3) بيبدأ من $0\\,\\text{V}$ وفجأة بتدخل إشارة $10\\,u(t)$. امتى بالظبط هيقلب الـ comparator (Single-sided من $0\\,\\text{V}$ لـ $5\\,\\text{V}$)؟",
    whyStepsEn: [
      "**Why does the comparator not load the RC charging circuit?** Its $+$ input terminal draws zero current, so the capacitor charges freely as a textbook first-order RC circuit with $\\tau = RC = 200\\,\\text{k}\\Omega \\times 0.5\\,\\mu\\text{F} = 0.1\\,\\text{s}$.",
      "**Why set $v_C(t) = 5\\,\\text{V}$?** The comparator trips the instant $V^+$ crosses $V^-$. Since $V^-$ is tied to a fixed $5\\,\\text{V}$ DC reference and $v_C(t)$ climbs from $0\\,\\text{V}$ toward $10\\,\\text{V}$, it flips high ($5\\,\\text{V}$) at $10(1 - e^{-t/0.1}) = 5$.",
      "**Why does that give $\\tau \\ln 2 = 69.3\\,\\text{ms}$?** Solving $1 - e^{-t/\\tau} = 0.5 \\Rightarrow e^{-t/\\tau} = 0.5 \\Rightarrow t = \\tau \\ln 2 = 0.1 \\times 0.693 = 69.3\\,\\text{ms}$ — the exact half-way charging time of any RC step response."
    ],
    whyStepsAr: [
      "**ليه الـ comparator مش بيأثر على شحن المكثف؟** لأن مدخله $+$ تياره صفر، فالمكثف بيشحن كدايرة RC عادية بثابت زمني $\\tau = RC = 200\\,\\text{k}\\Omega \\times 0.5\\,\\mu\\text{F} = 0.1\\,\\text{s}$.",
      "**ليه سوينا $v_C(t) = 5\\,\\text{V}$؟** لأن الـ comparator بيقلب أول ما $V^+$ يعدي $V^- = 5\\,\\text{V}$. وبما إن المكثف بيشحن من $0$ لـ $10\\,\\text{V}$، هيعبر الـ $5\\,\\text{V}$ عند $10(1 - e^{-t/0.1}) = 5$.",
      "**ليه الناتج $69.3\\,\\text{ms}$؟** لأن $1 - e^{-t/\\tau} = 0.5 \\Rightarrow t = \\tau \\ln 2 = 0.1 \\times 0.693 = 69.3\\,\\text{ms}$."
    ]
  },
  4: {
    label: "Sheet Op-Amp — Q4(a) (Zero-State Follower RC Step)",
    image: "assets/crops/sheet-opamp/q4.png",
    askedEn: "For the zero-state follower circuit in Fig. (4) with $R_1 = 50\\,\\text{k}\\Omega$, $R_2 = 2\\,\\text{k}\\Omega$, and $C = 0.1\\,\\mu\\text{F}$, find $v_2(t)$ for $t \\ge 0$ when $v_S(t) = 2u(t)$.",
    askedAr: "في دايرة الـ voltage follower في Fig. (4) عند zero state ($R_1 = 50\\,\\text{k}\\Omega$, $R_2 = 2\\,\\text{k}\\Omega$, $C = 0.1\\,\\mu\\text{F}$)، احسب $v_2(t)$ عند $t \\ge 0$ لو $v_S(t) = 2u(t)$.",
    whyStepsEn: [
      "**Why can we completely ignore the huge $R_1 = 50\\,\\text{k}\\Omega$ resistor?** An ideal op-amp draws $I^+ = 0$ through $R_1$, so the voltage drop $I^+ R_1 = 0\\,\\text{V}$! That makes $V^+ = V_S(s)$ directly regardless of how large $R_1$ is.",
      "**Why is the time constant set only by $R_2$ and $C$?** The unity-gain follower forces its output node to equal $V_S(s)$ with zero output impedance, so the downstream RC stage sees an ideal $2u(t)$ step through $R_2 = 2\\,\\text{k}\\Omega$ ($\\tau = R_2 C = 0.2\\,\\text{ms}$, pole at $5000\\,\\text{s}^{-1}$).",
      "**Why does $V_2(s) = \\frac{2}{s} \\cdot \\frac{5000}{s + 5000}$ invert to $2(1 - e^{-5000t})u(t)$?** Using partial fractions ($\\frac{2}{s} - \\frac{2}{s+5000}$), the capacitor starts at $0\\,\\text{V}$ and charges smoothly to $2\\,\\text{V}$."
    ],
    whyStepsAr: [
      "**ليه تجاهلنا المقاومة الكبيرة $R_1 = 50\\,\\text{k}\\Omega$ تمامًا؟** لأن الـ op-amp المثالي بيسحب تيار $I^+ = 0$، فمفيش أي voltage drop على $R_1$! وبالتالي $V^+ = V_S(s)$ مهما كانت قيمة $R_1$.",
      "**ليه الـ time constant بيعتمد على $R_2 C$ بس؟** لأن الـ buffer بيطلع جهد $V_S(s)$ بمقاومة خرج صفر، فالمكثف بيشحن عبر $R_2 = 2\\,\\text{k}\\Omega$ بس ($\\tau = R_2 C = 0.2\\,\\text{ms}$ والـ pole عند $5000\\,\\text{s}^{-1}$).",
      "**ليه الحل $2(1 - e^{-5000t})u(t)$؟** بالـ partial fractions ($\\frac{2}{s} - \\frac{2}{s+5000}$)، المكثف بيبدأ من صفر ويشحن لحد ما يوصل لـ $2\\,\\text{V}$."
    ]
  },
  5: {
    label: "Sheet Op-Amp — Q5(a) (Part 1/2: s-domain KCL)",
    image: "assets/crops/sheet-opamp/q5.png",
    askedEn: "The inverting op-amp in Fig. (5) is driven by $v_S(t) = 2u(t)$ with $R_1 = 2\\,\\text{k}\\Omega$, $R_2 = 20\\,\\text{k}\\Omega$, $C = 0.1\\,\\mu\\text{F}$, and initial capacitor voltage $v_C(0) = 8\\,\\text{V}$ (positive on the right). Set up the $s$-domain KCL equation to find $v_2(t)$.",
    askedAr: "دايرة inverting op-amp في Fig. (5) مدفوعة بـ $v_S(t) = 2u(t)$ مع $R_1 = 2\\,\\text{k}\\Omega$, $R_2 = 20\\,\\text{k}\\Omega$, $C = 0.1\\,\\mu\\text{F}$، وجهد ابتدائي على المكثف $v_C(0) = 8\\,\\text{V}$ (الموجب ناحية اليمين). المطلوب نكتب معادلة الـ KCL في الـ $s$-domain.",
    whyStepsEn: [
      "**Why represent $v_C(0) = 8\\,\\text{V}$ as a Norton current source $C v_C(0)$ in parallel with $1/(sC)$?** Because the capacitor is already in parallel with $R_2$ and connects to the inverting virtual-ground node; a Norton source adds directly as one extra current term in KCL!",
      "**Why does the polarity of $C v_C(0)$ matter so much?** Since the $+$ sign of $v_C(0)$ is on the *right* (at $v_2$), at $t = 0^+$ the capacitor *forces* $v_2(0^+) = +8\\,\\text{V}$ right before it starts dropping toward the negative DC target ($-20\\,\\text{V}$). Getting that arrow backward flips the initial output to $-8\\,\\text{V}$!",
      "**Why divide the whole KCL equation by $C$?** Dividing by $C$ puts the denominator cleanly in monic form $(s + \\frac{1}{R_2 C}) = (s + 500)$, ready for instant partial-fraction expansion."
    ],
    whyStepsAr: [
      "**ليه مثلنا $v_C(0) = 8\\,\\text{V}$ بـ Norton current source قيمته $C v_C(0)$؟** لأن المكثف متوازي أصلًا مع $R_2$ ومتوصل بعقدة الـ virtual ground، فالمصدر ده بيدخل كحد زيادة واحد بس في معادلة KCL!",
      "**ليه اتجاه إشارة $v_C(0)$ حاسم جدًا هنا؟** لأن الموجب بتاع $v_C(0)$ ناحية اليمين (عند $v_2$)، فده بيخلي الخرج يبدأ من $v_2(0^+) = +8\\,\\text{V}$ قبل ما ينزل ناحية القيمة السالبة ($-20\\,\\text{V}$). لو عكست السهم هتبدأ من $-8\\,\\text{V}$ وغلط!",
      "**ليه قسمنا المعادلة كلها على $C$؟** عشان نخلي المقام في صورة $(s + 1/(R_2 C)) = (s + 500)$ جاهز على طول للـ partial fractions."
    ]
  },
  6: {
    label: "Sheet Op-Amp — Q5(a) (Part 2/2: PFE & v₂(t))",
    image: "assets/crops/sheet-opamp/q5.png",
    askedEn: "Finish Q5(a) by applying partial-fraction expansion (PFE) and inverse Laplace transform to obtain the linear (unsaturated) expression for $v_2(t)$.",
    askedAr: "تكملة Q5(a) باستخدام الـ partial-fraction expansion (PFE) والـ inverse Laplace لإيجاد معادلة $v_2(t)$ الخطية (قبل التشبع).",
    whyStepsEn: [
      "**Why split $V_2(s)$ into $\\frac{8}{s+500}$ and $\\frac{-10000}{s(s+500)}$?** The first term is purely the zero-input (natural) response starting at $+8\\,\\text{V}$; the second term is the zero-state step response heading toward $-20\\,\\text{V}$. Keeping them visible makes sanity checks trivial.",
      "**Why check $v_2(0^+)$ and $v_2(\\infty)$?** Plugging $t = 0$ into $v_2(t) = -20 + 28 e^{-500t}$ gives $-20 + 28 = +8\\,\\text{V}$ (matches $v_C(0)$!). Letting $t \\to \\infty$ gives $-20\\,\\text{V}$ (matches DC inverting gain $-R_2/R_1 \\times 2\\,\\text{V} = -10 \\times 2 = -20\\,\\text{V}$).",
      "**Why add the saturation caveat?** Although the ideal math predicts $-20\\,\\text{V}$, the op-amp rails are $V_{CC} = \\pm 15\\,\\text{V}$, so the real output gets clamped at $-15\\,\\text{V}$!"
    ],
    whyStepsAr: [
      "**ليه قسمنا $V_2(s)$ لجزئين: $\\frac{8}{s+500}$ و $\\frac{-10000}{s(s+500)}$؟** الجزء الأول هو تأثير الشحنة الابتدائية ($+8\\,\\text{V}$)، والتاني هو تأثير الـ step input اللي رايح لـ $-20\\,\\text{V}$. كده بتسهل المراجعة جدًا.",
      "**ليه نتأكد من $v_2(0^+)$ و $v_2(\\infty)$؟** عند $t=0$: $-20 + 28 = +8\\,\\text{V}$ (مطابق لـ $v_C(0)$!). وعند $t\\to\\infty$: $-20\\,\\text{V}$ (مطابق للـ DC gain: $-20/2 \\times 2 = -20\\,\\text{V}$).",
      "**ليه نبهنا لموضوع الـ saturation؟** لأن المعادلة النظرية رايحة لـ $-20\\,\\text{V}$، بس تغذية الـ op-amp هي $\\pm 15\\,\\text{V}$، فالحقيقي هيتقطع (clamp) عند $-15\\,\\text{V}$!"
    ]
  },
  7: {
    label: "Sheet Op-Amp — Q5(b–c) (Zero Cross & Saturation)",
    image: "assets/crops/sheet-opamp/q5.png",
    askedEn: "Using $v_2(t) = (-20 + 28 e^{-500t})u(t)\\,\\text{V}$, find (b) the time when $v_2(t) = 0\\,\\text{V}$, and (c) whether the op-amp saturates at $V_{CC} = \\pm 15\\,\\text{V}$ and at what exact time $t$.",
    askedAr: "باستخدام $v_2(t) = -20 + 28 e^{-500t}$، احسب (b) الزمن اللي عنده $v_2(t) = 0\\,\\text{V}$، و (c) هل الـ op-amp هيوصل للـ saturation عند $\\pm 15\\,\\text{V}$ وامتى بالظبط؟",
    whyStepsEn: [
      "**Why set $-20 + 28 e^{-500t} = 0$ for part (b)?** Because the output starts at $+8\\,\\text{V}$ and decays monotonically toward $-20\\,\\text{V}$, it crosses $0\\,\\text{V}$ once: $e^{-500t} = 20/28 = 5/7 \\Rightarrow t = \\frac{-\\ln(5/7)}{500} = 0.673\\,\\text{ms}$.",
      "**Why test against $-15\\,\\text{V}$ (not $+15\\,\\text{V}$) for saturation?** Since $v_2(t)$ stays below $+8\\,\\text{V}$ forever, it can never hit the $+15\\,\\text{V}$ positive rail — it only hits the $-15\\,\\text{V}$ negative rail because its steady-state target is $-20\\,\\text{V}$.",
      "**Why solve $-20 + 28 e^{-500t} = -15$?** That gives $e^{-500t} = 5/28 \\Rightarrow t_{\\text{sat}} = \\frac{-\\ln(5/28)}{500} = 3.45\\,\\text{ms}$. For all $t \\ge 3.45\\,\\text{ms}$, the linear formula is invalid and $v_2(t)$ is clipped flat at $-15\\,\\text{V}$."
    ],
    whyStepsAr: [
      "**ليه سوينا $-20 + 28 e^{-500t} = 0$ في (b)؟** لأن الجهد بيبدأ من $+8\\,\\text{V}$ وبينزل بالتدريج ناحية $-20\\,\\text{V}$، فبيقطع الصفر مرة واحدة عند $t = \\frac{-\\ln(20/28)}{500} = 0.673\\,\\text{ms}$.",
      "**ليه قارنا بـ $-15\\,\\text{V}$ مش $+15\\,\\text{V}$؟** لأن أعلى قيمة هي $+8\\,\\text{V}$ فمستحيل يخبط في $+15\\,\\text{V}$؛ لكنه رايح لـ $-20\\,\\text{V}$ فغصب عنه هيخبط في الـ negative rail ($-15\\,\\text{V}$).",
      "**ليه $t_{\\text{sat}} = 3.45\\,\\text{ms}$؟** من حل $-20 + 28 e^{-500t} = -15 \\Rightarrow e^{-500t} = 5/28 \\Rightarrow t = \\frac{-\\ln(5/28)}{500} = 3.45\\,\\text{ms}$، وبعد الزمن ده الخرج بيفضل ثابت عند $-15\\,\\text{V}$."
    ]
  }
};
