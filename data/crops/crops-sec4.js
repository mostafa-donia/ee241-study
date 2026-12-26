window.STUDY_APP_CROPS = window.STUDY_APP_CROPS || {};

window.STUDY_APP_CROPS["sec4"] = {
  9: {
    label: "Section 4 — Problem 1 (Series RLC Resonance)",
    image: "assets/crops/sec4/p1.png",
    askedEn: "For the series RLC circuit driven by $v_s(t) = 20\\sin(\\omega t)\\text{ V}$ with $R = 2\\,\\Omega$, $L = 1\\text{ mH}$, and $C = 0.4\\,\\mu\\text{F}$, find: (a) $\\omega_0$, $\\omega_1$, and $\\omega_2$; (b) $BW$ and $Q$; (c) peak current amplitude at $\\omega_0$ and at $\\omega_1, \\omega_2$.",
    askedAr: "لدايرة الـ series RLC اللي متغذية بمصدر $v_s(t) = 20\\sin(\\omega t)\\text{ V}$ مع $R = 2\\,\\Omega$ و $L = 1\\text{ mH}$ و $C = 0.4\\,\\mu\\text{F}$، المطلوب: (a) $\\omega_0$ و $\\omega_1$ و $\\omega_2$؛ (b) $BW$ و $Q$؛ (c) أقصى تيار عند $\\omega_0$ وعند $\\omega_1, \\omega_2$.",
    whyStepsEn: [
      "**Why use $R/L$ for $BW$ and $-R/(2L)$ on $\\omega_1$?** Because $R, L, C$ are in **series** — in series RLC, $BW = R/L = 2\\text{ krad/s}$ and lower cutoff $\\omega_1$ gets the **minus** sign on $R/(2L)$ while $\\omega_2$ gets the **plus** sign.",
      "**Why convert to base SI before computing $\\omega_0$?** $1\\text{ mH} = 10^{-3}\\text{ H}$ and $0.4\\,\\mu\\text{F} = 0.4\\times 10^{-6}\\text{ F}$, giving $LC = 4\\times 10^{-10}$, whose square root is clean ($2\\times 10^{-5}$), so $\\omega_0 = 50\\text{ krad/s}$ immediately.",
      "**Why can we cross-check $\\omega_1, \\omega_2$ with $\\omega_0 \\mp BW/2$?** After finding $Q = 50/2 = 25 \\ge 10$, the resonance curve is symmetric enough that $50 \\mp 1$ matches the exact square-root answers ($49$ and $51\\text{ krad/s}$).",
      "**Why divide $I(\\omega_0) = 10\\text{ A}$ by $\\sqrt{2}$ for $\\omega_1, \\omega_2$?** At the half-power points, power drops by $\\frac{1}{2}$ so current (proportional to $\\sqrt{P}$) drops by $\\frac{1}{\\sqrt{2}}$, giving $7.071\\text{ A}$."
    ],
    whyStepsAr: [
      "**ليه استخدمنا $BW = R/L$ وحطينا السالب مع $R/(2L)$ في $\\omega_1$؟** عشان العناصر متوصلة **series** — في الـ series RLC الـ $BW = R/L = 2\\text{ krad/s}$ وتردد القطع الأقل $\\omega_1$ بياخد السالب و $\\omega_2$ بتاخد الموجب.",
      "**ليه نحوّل للوحدات الأساسية الأول؟** $10^{-3} \\times 0.4\\times 10^{-6} = 4\\times 10^{-10}$ جذرها نضيف جداً ($2\\times 10^{-5}$)، فـ $\\omega_0 = 50\\text{ krad/s}$ تطلع على طول من غير لخبطة.",
      "**ليه ينفع نتأكد من $\\omega_1, \\omega_2$ بـ $\\omega_0 \\mp BW/2$؟** لأن $Q = 50/2 = 25 \\ge 10$، فالكيرف متماثل و $50 \\mp 1$ بتدي نفس $49$ و $51\\text{ krad/s}$ بالظبط.",
      "**ليه قسمنا $10\\text{ A}$ على $\\sqrt{2}$ عند $\\omega_1, \\omega_2$؟** عشان عند الـ half-power points القدرة بتنزل للنص فالتيار (جذر القدرة) بينزل على $\\sqrt{2}$ ويطلع $7.071\\text{ A}$."
    ]
  },

  10: {
    label: "Section 4 — Problem 2 (Parallel RLC Resonance)",
    image: "assets/crops/sec4/p2.png",
    askedEn: "For the parallel RLC tank with $R = 8\\text{ k}\\Omega$, $L = 0.2\\text{ mH}$, $C = 8\\,\\mu\\text{F}$, and resonant peak voltage $V_m = 10\\text{ V}$ (note: photo draws `10 sin(ωt)` voltage source, solution treats it as current-driven $I_m R = 10\\text{ V}$), find: (a) $\\omega_0$, $Q$, $BW$; (b) $\\omega_1, \\omega_2$; (c) power at $\\omega_0$ and $\\omega_1, \\omega_2$.",
    askedAr: "لدايرة الـ parallel RLC مع $R = 8\\text{ k}\\Omega$ و $L = 0.2\\text{ mH}$ و $C = 8\\,\\mu\\text{F}$ وجهد قمة عند الـ resonance يساوي $V_m = 10\\text{ V}$ (ملحوظة: الصورة راسمة مصدر جهد والحل بيتعامل معاه كـ current-driven بحيث $I_m R = 10\\text{ V}$)، المطلوب: (a) $\\omega_0$ و $Q$ و $BW$؛ (b) $\\omega_1$ و $\\omega_2$؛ (c) الـ power عند $\\omega_0$ وعند $\\omega_1, \\omega_2$.",
    whyStepsEn: [
      "**Why use $Q = R/(\\omega_0 L)$ here instead of $\\omega_0 L/R$?** Because $R, L, C$ are in **parallel**! Putting $R$ in the numerator captures the physics that a larger parallel resistor wastes less current and produces a sharper peak ($Q = 1600$).",
      "**Why convert $\\omega_0 = 25\\text{ krad/s}$ into $25000\\text{ rad/s}$ before subtracting $BW/2$?** Because $BW = 15.625\\text{ rad/s}$ is in **rad/s**, NOT krad/s! Mixing units is a fatal exam error.",
      "**Why is $P(\\omega_0) = \\frac{1}{2}V_m^2/R$ and $P(\\omega_{1,2}) = \\frac{1}{4}V_m^2/R$?** Peak amplitude $V_m = 10\\text{ V}$ needs a $\\frac{1}{2}$ factor to convert to RMS power ($6.25\\text{ mW}$), and half-power points multiply by another $\\frac{1}{2}$ ($3.125\\text{ mW}$)."
    ],
    whyStepsAr: [
      "**ليه استخدمنا $Q = R/(\\omega_0 L)$ مش $\\omega_0 L/R$؟** لأن العناصر هنا **parallel**! وجود $R$ في البسط بيعبر عن إن المقاومة الكبيرة المتوازية بتقلل الفقد وبتخلي القمة أحدّ بكتير ($Q = 1600$).",
      "**ليه كتبنا $\\omega_0 = 25000\\text{ rad/s}$ قبل ما نطرح $BW/2$؟** عشان الـ $BW = 15.625\\text{ rad/s}$ بوحدة **rad/s** مش krad/s! مينفعش تطرح وحدات مختلفة.",
      "**ليه $P(\\omega_0) = \\frac{1}{2}V_m^2/R$ و $P(\\omega_{1,2}) = \\frac{1}{4}V_m^2/R$؟** أول $\\frac{1}{2}$ للتحويل من peak لـ RMS ($6.25\\text{ mW}$)، وتاني $\\frac{1}{2}$ عشان إحنا عند الـ half-power points ($3.125\\text{ mW}$)."
    ]
  },

  11: {
    label: "Section 4 — Problem 3 (Non-Ideal Parallel Tank ω₀) & P4 Setup",
    image: "assets/crops/sec4/p3.png",
    askedEn: "Top (P3): Find the resonant frequency $\\omega_0$ of the non-ideal parallel RLC circuit ($0.1\\text{ F} \\parallel 10\\,\\Omega \\parallel (2\\text{ H} + 2\\,\\Omega)$) driven by $I_m\\cos(\\omega t)$. (Bottom of page 11 also starts Problem 4: tune variable $C$ for resonance at $\\omega = 1\\text{ rad/s}$.)",
    askedAr: "فوق (P3): المطلوب إيجاد تردد الـ resonance $\\omega_0$ لدايرة الـ parallel RLC غير القياسية ($0.1\\text{ F} \\parallel 10\\,\\Omega \\parallel (2\\text{ H} + 2\\,\\Omega)$) المتغذية بـ $I_m\\cos(\\omega t)$. (وأسفل صفحة 11 بتبدأ مسألة 4: اضبط المكثف المتغير $C$ عشان يحصل resonance عند $\\omega = 1\\text{ rad/s}$.)",
    whyStepsEn: [
      "**Why can't we use $\\omega_0 = 1/\\sqrt{LC}$ here?** Because the $2\\,\\Omega$ coil resistance is in **series** with $L = 2\\text{ H}$ inside one branch! That shifts the phase of the inductive branch so the simple ideal tank formula fails.",
      "**Why write admittance $Y$ instead of impedance $Z$?** The three top-level branches are still in parallel, so total $Y = j0.1\\omega + \\frac{1}{10} + \\frac{1}{2+j2\\omega}$ is a single clean sum.",
      "**Why multiply $\\frac{1}{2+j2\\omega}$ by its conjugate $(2-j2\\omega)$?** To force the denominator to be purely real ($4 + 4\\omega^2$), separating the imaginary susceptance so we can set $\\text{Im}(Y) = 0$ and solve $\\omega_0 = 2\\text{ rad/s}$."
    ],
    whyStepsAr: [
      "**ليه مينفعش نستخدم $\\omega_0 = 1/\\sqrt{LC}$ هنا؟** لأن فيه مقاومة $2\\,\\Omega$ **series** مع الملف $2\\text{ H}$ جوه فرع واحد، وده بيغير زاوية الفرع فالقانون البسيط بتاع الدايرة المثالية بيبوظ.",
      "**ليه كتبنا الـ admittance $Y$ مش الـ impedance $Z$؟** لأن التلات فروع الرئيسية لسه parallel مع بعض، فجمع $Y = j0.1\\omega + \\frac{1}{10} + \\frac{1}{2+j2\\omega}$ بيكون سطر واحد سهل.",
      "**ليه ضربنا $\\frac{1}{2+j2\\omega}$ في المرافق $(2 - j2\\omega)$؟** عشان نخلي المقام حقيقي صرف ($4 + 4\\omega^2$) ونقدر نفصل الجزء التخيلي ونساويه بالصفر فنطلع $\\omega_0 = 2\\text{ rad/s}$."
    ]
  },

  12: {
    label: "Section 4 — Problem 4 (Variable-C Tuning) & Problem 5 Givens",
    image: "assets/crops/sec4/p4.png",
    askedEn: "Finish P4: With $C = 1\\text{ F}$ tuned for resonance at $\\omega = 1\\text{ rad/s}$ and $i(t) = 10\\sin(t)\\text{ A}$, find $v(t)$. Then solve P5: Design a parallel RLC circuit with $Y(\\omega_0) = 25\\times 10^{-3}\\text{ S}$, $Q = 80$, and $\\omega_0 = 200\\text{ krad/s}$ (find $R, C, L, BW$).",
    askedAr: "تكمِلة P4: بعد ما ضبطنا $C = 1\\text{ F}$ عند $\\omega = 1\\text{ rad/s}$ مع $i(t) = 10\\sin(t)\\text{ A}$، هات $v(t)$. وبعدين P5: صمّم دايرة parallel RLC فيها $Y(\\omega_0) = 25\\times 10^{-3}\\text{ S}$ و $Q = 80$ و $\\omega_0 = 200\\text{ krad/s}$ (المطلوب $R, C, L, BW$).",
    whyStepsEn: [
      "**Why keep ONLY the real part $Y = \\frac{C^2}{1+C^2}$ in P4?** Because we specifically solved for $C = 1\\text{ F}$ to force $\\text{Im}(Y) = 0$! So at resonance $Y = 0.5\\text{ S} \\Rightarrow Z = 2\\,\\Omega$ purely real, making $v(t) = 20\\sin(t)\\text{ V}$ exactly in phase with $i(t)$.",
      "**Why solve P5 using parallel formulas ($Y=1/R$, $Q=\\omega_0 RC$)?** Being given admittance $Y$ in siemens is the dead giveaway for a parallel RLC tank: $R = 1/Y = 40\\,\\Omega$, then $C = Q/(\\omega_0 R) = 10\\,\\mu\\text{F}$, then $L = 1/(\\omega_0^2 C) = 2.5\\,\\mu\\text{H}$, and $BW = \\omega_0/Q = 2.5\\text{ krad/s}$."
    ],
    whyStepsAr: [
      "**ليه أخدنا الجزء الحقيقي بس $Y = \\frac{C^2}{1+C^2}$ في P4؟** لأننا أصلاً ضبطنا $C = 1\\text{ F}$ عشان التخيلي يبقى بصفر! فالمقاومة بتكون حقيقية $Z = 2\\,\\Omega$ والجهد $v(t) = 20\\sin(t)\\text{ V}$ بنفس الـ phase بتاعة $i(t)$.",
      "**ليه استخدمنا قوانين الـ parallel في P5 ($Y=1/R$ و $Q=\\omega_0 RC$)؟** لأن المعطى $Y$ بالـ siemens دليل واضح إنها دايرة parallel RLC، فبنطلع $R=40\\,\\Omega$ ثم $C=10\\,\\mu\\text{F}$ ثم $L=2.5\\,\\mu\\text{H}$ و $BW=2.5\\text{ krad/s}$."
    ]
  },

  13: {
    label: "Section 4 — Problem 6 (2nd-Order Low-Pass Filter) + P5 Erratum",
    image: "assets/crops/sec4/p6.png",
    askedEn: "For the RLC filter with $L = 2\\text{ H}$ in series with $(R = 2\\text{ k}\\Omega \\parallel C = 2\\,\\mu\\text{F})$ across output $v_o(t)$, derive $H(s) = V_o(s)/V_i(s)$, classify the filter type and order, and find $H(\\omega)$. (Top of page 13 also finishes P5 cutoffs — watch the $BW/2$ erratum!)",
    askedAr: "للفلتر اللي فيه $L = 2\\text{ H}$ توالي مع $(R = 2\\text{ k}\\Omega \\parallel C = 2\\,\\mu\\text{F})$ والخرج $v_o(t)$ عليهم، استنتج $H(s) = V_o(s)/V_i(s)$ وحدد نوع الفلتر والـ order بتاعه وهات $H(\\omega)$. (وأعلى صفحة 13 بيكمّل ترددات قطع مسألة 5 — خلي بالك من غلطة $BW/2$!)",
    whyStepsEn: [
      "**Why combine $R \\parallel C$ into $\\frac{R}{1+sRC}$ first?** Because $v_o$ sits across both elements together; collapsing them into one impedance turns the whole circuit into a simple 2-element voltage divider with $sL$.",
      "**Why test $H(0) = 1$ and $H(\\infty) = 0$?** From Section 4's filter table (page 3), $(1, 0)$ uniquely identifies a **Low-Pass Filter**, and having two energy-storage elements ($L, C$) — giving $s^2$ in the denominator — makes it **2nd-order**.",
      "**Why catch the two errata on page 13?** At the top (P5), $BW = 2.5$ MUST be divided by $2$ ($198.75$ and $201.25\\text{ krad/s}$, not $197.5$ and $202.5$). At the bottom (P6), $H(\\omega)$ dropped $L$ in `+ jωL` (restored on page 14)."
    ],
    whyStepsAr: [
      "**ليه دمجنا $R \\parallel C$ في $\\frac{R}{1+sRC}$ الأول؟** عشان الـ $v_o$ واقع عليهم سوا، فاختصارهم بيحول الدايرة كلها لـ voltage divider بسيط بين عنصرين مع $sL$.",
      "**ليه اختبرنا $H(0) = 1$ و $H(\\infty) = 0$؟** من جدول صفحة 3، الزوج $(1, 0)$ معناه **Low-Pass Filter** على طول، ووجود عنصرين تخزين ($L$ و $C$) معناه **2nd-order**.",
      "**ليه لازم ناخد بالنا من الغلطتين في صفحة 13؟** فوق (P5) لازم تقسم $BW = 2.5$ على $2$ فتطلع $198.75$ و $201.25\\text{ krad/s}$. وتحت (P6) حرف $L$ سقط سهواً من `+ jωL` (ورجع صح في صفحة 14)."
    ]
  },

  14: {
    label: "Section 4 — Problem 7 (Series Band-Stop Filter Design)",
    image: "assets/crops/sec4/p7.png",
    askedEn: "For the series resonant Band-Stop filter (output $v_o$ across $C + L$) with $R = 150\\,\\Omega$, bandwidth $B = 100\\text{ Hz}$, and center frequency $f_0 = 200\\text{ Hz}$, find the required values of $L$ and $C$. (Top of page 14 also finishes P6 cutoff frequency $\\omega_c$.)",
    askedAr: "لدايرة الـ series resonant Band-Stop filter (الخرج $v_o$ مأخوذ على $C + L$) مع $R = 150\\,\\Omega$ و $B = 100\\text{ Hz}$ و $f_0 = 200\\text{ Hz}$، المطلوب حساب قيم $L$ و $C$. (وأعلى صفحة 14 بيكمّل حساب $\\omega_c$ لمسألة 6.)",
    whyStepsEn: [
      "**Why is taking $v_o$ across $(C + L)$ a Band-Stop (Notch) filter?** At resonance $\\omega_0$, $X_L$ cancels $X_C$ so $Z_{LC} = 0$ (shorting $v_o$ to $0$), while at DC and $\\omega \\to \\infty$, $Z_{LC} \\to \\infty$ so $v_o = v_i$ — rejecting only the band around $\\omega_0$.",
      "**Why multiply $B = 100\\text{ Hz}$ and $f_0 = 200\\text{ Hz}$ by $2\\pi$ first?** Because $B = R/L$ and $\\omega_0 = 1/\\sqrt{LC}$ are **angular frequency (rad/s)** formulas! Using Hz directly would give $L$ and $C$ off by factors of $2\\pi$ and $4\\pi^2$.",
      "**Why find $L$ before $C$?** $B = R/L$ depends only on $R$ (given) and $L$ (unknown), giving $L = 150/(200\\pi) = 0.2387\\text{ H}$ immediately; then plug $L$ into $\\omega_0 = 1/\\sqrt{LC}$ to get $C = 2.653\\,\\mu\\text{F}$."
    ],
    whyStepsAr: [
      "**ليه أخذ $v_o$ على $(C + L)$ يعمل Band-Stop (Notch) filter؟** عند الـ resonance، الـ $X_L$ بتلغي $X_C$ فـ $Z_{LC} = 0$ والخرج يبقى صفر، بينما عند DC و $\\omega \\to \\infty$ بتبقى open فـ $v_o = v_i$ — يعني بيمنع الـ band اللي حوالين $\\omega_0$ بس.",
      "**ليه ضربنا $B = 100\\text{ Hz}$ و $f_0 = 200\\text{ Hz}$ في $2\\pi$ الأول؟** لأن قوانين $B = R/L$ و $\\omega_0 = 1/\\sqrt{LC}$ بتشتغل بوحدة **rad/s** بس! لو عوضت بالـ Hz النواتج هتطلع غلط تماماً.",
      "**ليه جبنا $L$ قبل $C$؟** لأن $B = R/L$ فيها مجهول واحد هو $L$ ($150/(200\\pi) = 0.2387\\text{ H}$)، وبعدين بنعوض بيها في $\\omega_0 = 1/\\sqrt{LC}$ عشان نجيب $C = 2.653\\,\\mu\\text{F}$."
    ]
  }
};
