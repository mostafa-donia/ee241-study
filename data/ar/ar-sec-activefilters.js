window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["sec-activefilters"] = {
  1: {
    title: "سؤال 20(a) — Active Bandpass (ct1) وبداية Passive Bandpass (ct2)",
    summary: "هنا بنطلع الـ transfer function $T_v(s)$ لـ Circuit 1 (عبارة عن inverting op-amp active bandpass filter) وبنبدأ نجهز الـ voltage divider بتاع Circuit 2 (passive RC bandpass filter).",
    givens: "Sheet 4، سؤال 20(a). في Circuit 1: $R = 10\\text{ k}\\Omega$ و $C_1 = 0.025\\text{ }\\mu\\text{F}$ (series في $Z_1$)، و $R = 10\\text{ k}\\Omega \\parallel C_2 = 0.1\\text{ }\\mu\\text{F}$ (في $Z_F$). في Circuit 2: $R_1 = 20\\text{ k}\\Omega$ و $C_1 = 0.025\\text{ }\\mu\\text{F}$ ($Z_1$)، و $R_2 = 10\\text{ k}\\Omega \\parallel C_2 = 0.05\\text{ }\\mu\\text{F}$ ($Z_2$).",
    steps: [
      {
        heading: "حدد الـ impedances بتوع Circuit 1",
        body: "Circuit 1 عبارة عن inverting op-amp: فرع الدخل $Z_1$ فيه $R$ و $C_1$ على الـ series، وفرع الـ feedback $Z_F$ فيه $R$ و $C_2$ على الـ parallel."
      },
      {
        heading: "استنتج $T_v(s)$ بالرموز لـ Circuit 1",
        body: "عوض بـ $Z_F$ و $Z_1$ في قانون $-Z_F/Z_1$، وبعدين طلع المعاملات برا عشان تخلي الـ poles في الصورة القياسية (monic form)."
      },
      {
        heading: "عوض بالأرقام في Circuit 1",
        body: "احسب الـ corner frequencies باستخدام $R = 10\\text{ k}\\Omega$ و $C_1 = 0.025\\text{ }\\mu\\text{F}$ و $C_2 = 0.1\\text{ }\\mu\\text{F}$."
      },
      {
        heading: "الشكل النهائي لـ $T_v(s)$ في Circuit 1",
        body: "لما تعوض بقيم الـ poles، هيطلع لك second-order inverting bandpass response."
      },
      {
        heading: "ابدأ في Circuit 2 (passive RC bandpass)",
        body: "اتعامل مع Circuit 2 كـ voltage divider عادي بين الفرع الـ series $Z_1$ ($R_1 + 1/(C_1 s)$) والفرع الـ shunt $Z_2$ ($R_2 \\parallel 1/(C_2 s)$)."
      }
    ],
    watchOuts: [
      "غلطة كتابية بسيطة في الورقة: في البسط بتاع الكسر المركب لـ ct2 مكتوب $R_2 | C_2 s$ بدل $R_2/(C_2 s)$ (المقصود $R_2 \\parallel \\frac{1}{C_2 s}$). بس في الخطوة اللي بعدها على طول اتبسطت صح لـ $\\frac{R_2}{R_2 C_2 s + 1}$.",
      "في رسمة ct2، المكثف الـ shunt اللي قيمته $0.05\\text{ }\\mu\\text{F}$ مكتوب جنبه $C_1$ بالغلط بدل $C_2$؛ إنما في الحل اتعامل معاه صح على إنه $C_2$."
    ],
    selfCheck: {
      question: "إيه هما الـ pole frequencies (بوحدة rad/s) بتوع Circuit 1؟",
      answer: "$\\omega_1 = 1000\\text{ rad/s}$ و $\\omega_2 = 4000\\text{ rad/s}$."
    }
  },
  2: {
    title: "سؤال 20(a)–(d) — تكملة Passive Bandpass والـ Loading والـ Cascading",
    summary: "بنكمل استنتاج الـ transfer function لـ Circuit 2—وبيطلع نفس Circuit 1 بالظبط بس من غير إشارة السالب—وبنجاوب على (b) و (c) و (d) عن الـ load والـ source loading واستهلاك الباور وترتيب الـ cascade.",
    givens: "تكملة سؤال 20: $R_1 = 20\\text{ k}\\Omega$, $C_1 = 0.025\\text{ }\\mu\\text{F}$, $R_2 = 10\\text{ k}\\Omega$, $C_2 = 0.05\\text{ }\\mu\\text{F}$؛ load قيمته $1\\text{ k}\\Omega$ في (b)؛ source مقاومته $50\\text{ }\\Omega$ في (c)؛ ومقارنة ترتيب الـ cascade في (d).",
    steps: [
      {
        heading: "بسط الـ transfer function بتاعة Circuit 2",
        body: "اضرب البسط والمقام في $C_1 s (R_2 C_2 s + 1)$ وفك القوس اللي في المقام."
      },
      {
        heading: "خلي المقام في الصورة القياسية (monic)",
        body: "اقسم البسط والمقام على $R_1 R_2 C_1 C_2$."
      },
      {
        heading: "عوض بالأرقام وحلل المقام",
        body: "احسب الـ time constants: $R_1 C_1 = 0.5\\text{ ms}$ و $R_2 C_2 = 0.5\\text{ ms}$ و $R_2 C_1 = 0.25\\text{ ms}$ و $R_1 C_2 = 1\\text{ ms}$. هيطلعلك نفس الـ poles بتوع Circuit 1 بس من غير إشارة السالب."
      },
      {
        heading: "مطلوب (b): لو وصلنا load قيمته $1\\text{ k}\\Omega$",
        body: "استخدم Circuit 1 (active)؛ لأن الـ ideal op-amp الـ $Z_{\\text{out}}$ بتاعته $\\approx 0$، فلو وصلت load بـ $1\\text{ k}\\Omega$ مش هيأثر على الـ transfer function بتاعتها خالص."
      },
      {
        heading: "مطلوب (c): لو دخلنا source مقاومته $50\\text{ }\\Omega$",
        body: "أي دايرة من الاتنين تنفع لأن $Z_{\\text{in}} \\gg 50\\text{ }\\Omega$ (أقل حاجة $10\\text{ k}\\Omega$ في Circuit 1 و $20\\text{ k}\\Omega$ في Circuit 2)، فالـ loading effect على الـ source يكاد يكون معدوم. بس لو الباور مهم بالنسبة لك، Circuit 2 أحسن لأنها passive."
      },
      {
        heading: "مطلوب (d): هل ترتيب الـ cascade بيفرق؟",
        body: "لأ طبعاً، مش موافق على الكلام ده. لو وصلت Circuit 1 $\\to$ Circuit 2، الـ transfer functions هتتضرب في بعض عادي لأن الـ op-amp بيدي $Z_{\\text{out}}$ قليلة جداً. لكن لو وصلت Circuit 2 $\\to$ Circuit 1، هيحصل loading على الدائرة الـ passive، فالـ overall transfer function مش هتساوي حاصل ضربهم."
      }
    ],
    watchOuts: [
      "خد بالك من الحد الإضافي $R_2 C_1 s$ في مقام Circuit 2 الـ passive—ده بيمثل الـ loading بين مرحلة الـ HP ومرحلة الـ LP، وعلشان كده الـ poles طلعوا عند $1000$ و $4000\\text{ rad/s}$ مش الاتنين عند $2000\\text{ rad/s}$.",
      "الـ magnitude response لـ Circuit 1 و Circuit 2 متطابق تماماً؛ الفرق الوحيد هو $180^\\circ$ phase shift (إشارة السالب)."
    ],
    selfCheck: {
      question: "ليه الـ transfer functions بتتضرب لما Circuit 1 تغذي Circuit 2، لكن لأ لو عكسنا الترتيب؟",
      answer: "لأن خرج الـ op-amp في Circuit 1 مقاومته $Z_{\\text{out}} \\approx 0$ فمش بيحصل عليه loading؛ أما Circuit 2 فهي passive ومقاومة خرجها مش صفر، فبتتأثر بالـ input impedance $Z_1$ بتاعة Circuit 1."
    }
  },
  3: {
    title: "سؤال 25 — تصميم First-Order Active Low-Pass Filter",
    summary: "بنستنتج الـ transfer function لـ non-inverting first-order active low-pass filter، وبنحدد نوع الـ filter والـ passband gain، وبنصمم $R_2$ و $C$ عشان نجيب gain = $100$ و cutoff = $800\\text{ kHz}$، وبنحسب أقل gain-bandwidth product مطلوب للـ op-amp.",
    givens: "Sheet 4، سؤال 25. Passive RC low-pass ($R$, $C$) متوصل على الطرف الـ non-inverting للـ op-amp ($R_1$, $R_2$). المطلوب: passband gain $K = 100$، $R_1 = 1\\text{ k}\\Omega$، $R = 1\\text{ k}\\Omega$، و cutoff frequency $f_c = 800\\text{ kHz}$.",
    steps: [
      {
        heading: "استنتج الـ transfer function $H_v(s)$",
        body: "بما إن الطرف الـ non-inverting للـ op-amp مش بيسحب تيار، يبقى الـ passive RC low-pass filter مش عليه أي loading، فالناتج هو حاصل ضربه في الـ gain بتاع الـ non-inverting amp."
      },
      {
        heading: "مطلوب (a) و (b): نوع الـ filter والـ passband gain",
        body: "الاستجابة دي low-pass filter من الدرجة الأولى (first-order) — ده (a). وعند الـ DC ($s \\to 0$)، الـ passband gain بيساوي $(R_1 + R_2)/R_1$ — ده (b)."
      },
      {
        heading: "مطلوب (c): صمم قيم $R_2$ و $C$",
        body: "بفرض $R_1 = 1\\text{ k}\\Omega$ و gain = $100$، هتطلع $R_2 = 99\\text{ k}\\Omega$ (أقرب standard value ليها $100\\text{ k}\\Omega$). وبعدين احسب $C$ عشان تدي $f_c = 800\\text{ kHz}$ مع $R = 1\\text{ k}\\Omega$."
      },
      {
        heading: "مطلوب (d): أقل gain-bandwidth product ($GB_{\\min}$)",
        body: "عشان الـ op-amp يحافظ على الـ closed-loop gain مظبوط لحد الـ cutoff frequency $f_c = 800\\text{ kHz}$، لازم الـ GB product يكون على الأقل $K \\times f_c$."
      }
    ],
    watchOuts: [
      "غلطة مهمة في الورقة! في مطلوب (c)، الحل كاتب $\\frac{1}{RC} = 800\\text{k} \\Rightarrow C = 200\\text{ pF}$ ونسي يحط $2\\pi$. لو فعلاً $\\omega_c = 800\\text{ krad/s}$ و $R = 1\\text{ k}\\Omega$، المفروض $C$ تطلع $1.25\\text{ nF}$ ($1250\\text{ pF}$). الإجابة $C \\approx 200\\text{ pF}$ صح فقط لو $f_c = 800\\text{ kHz}$ (وده اللي ماشي مع مطلوب (d) اللي استخدم $800\\text{ kHz}$)."
    ],
    selfCheck: {
      question: "لو $R = 1\\text{ k}\\Omega$ و $f_c = 800\\text{ kHz}$، ليه $C \\approx 200\\text{ pF}$ مش $1.25\\text{ nF}$؟",
      answer: "لأن قانون $f_c = \\frac{1}{2\\pi RC}$ فيه $2\\pi$ عشان التحويل من Hz لـ rad/s: يعني $1 / (2\\pi \\cdot 10^3 \\cdot 8\\times 10^5) \\approx 198.9\\text{ pF} \\approx 200\\text{ pF}$."
    }
  },
  4: {
    title: "سؤال 27 — تصميم Cascaded Active Bandpass Filter",
    summary: "بنصمم wideband active bandpass filter عن طريق عمل cascade لتلات مراحل مستقلين: passive RC low-pass filter (للـ upper cutoff $\\omega_H$)، و non-inverting op-amp stage (لـ gain = $100$ وبتعمل buffer)، و passive CR high-pass filter (للـ lower cutoff $\\omega_L$).",
    givens: "Sheet 4، سؤال 27. المواصفات: $\\omega_H = 40\\text{ krad/s}$، الـ passband gain = $100$، و $\\omega_L = 1000\\text{ rad/s}$. المقاومات المختارة: $R_1 = 25\\text{ k}\\Omega$، $R_4 = 10\\text{ k}\\Omega$، $R_2 = 10\\text{ k}\\Omega$.",
    steps: [
      {
        heading: "المرحلة الأولى: Passive RC Low-Pass Filter (بتتحكم في $\\omega_H$)",
        body: "اختار $R_1 = 25\\text{ k}\\Omega$ وطلع $C_1$ عشان الـ upper cutoff frequency تبقى $\\omega_H = 40\\text{ krad/s}$."
      },
      {
        heading: "المرحلة التانية: Non-Inverting Op-Amp Gain Stage (buffer + تكبير)",
        body: "الـ op-amp محطوطة في النص بين الـ LPF والـ HPF عشان تمنع الـ loading وتدي gain = $100$. اختار $R_4 = 10\\text{ k}\\Omega$ وطلع $R_3 = 990\\text{ k}\\Omega$."
      },
      {
        heading: "المرحلة التالتة: Passive CR High-Pass Filter (بتتحكم في $\\omega_L$)",
        body: "بما إن خرج الـ op-amp مقاومته تقريباً صفر، بيشغل الـ HPF من غير loading. اختار $R_2 = 10\\text{ k}\\Omega$ وطلع $C_2$ عشان $\\omega_L = 1000\\text{ rad/s}$."
      }
    ],
    watchOuts: [
      "وجود الـ op-amp كـ buffer في النص بيفصل الـ LPF عن الـ HPF فالمعادلة $H(s) = H_1(s)\\cdot H_{\\text{op-amp}}\\cdot H_2(s)$ بتشتغل بدقة—بس ده بشرط إن الخرج $v_2(t)$ يكون مفتوح (unloaded)، لأن لو فيه load resistor هيحمل على الـ passive HPF الأخيرة.",
      "بما إن $\\omega_H / \\omega_L = 40 \\gg 1$، فده wideband bandpass filter والـ midband gain بتاعه قريب جداً من $100$."
    ],
    selfCheck: {
      question: "ليه حطينا مرحلة الـ op-amp في النص بين الـ LPF والـ HPF مش في الآخر؟",
      answer: "عشان تعمل buffer وتعزل الـ passive LPF عن الـ passive HPF، فمايحصلش inter-stage loading ونقدر نصمم كل cutoff frequency لوحدها."
    }
  },
  5: {
    title: "سؤال 30(a)–(b1) — الـ Transfer Function والخرج عند $\\omega = 10\\text{ rad/s}$",
    summary: "بنستنتج الـ transfer function $H_v(s) = (s+1010)/(s+10)$ لدايرة non-inverting active filter فيها parallel RC في الـ feedback، وبعدين بنحسب الخرج في الـ steady-state عند $\\omega = 10\\text{ rad/s}$ على أساس إن amplitude الدخل $10\\text{ V}$.",
    givens: "Sheet 4، سؤال 30. Non-inverting op-amp: $R_1 = 1\\text{ k}\\Omega$ ($Z_1$)، و $R_2 = 100\\text{ k}\\Omega \\parallel C = 1\\text{ }\\mu\\text{F}$ ($Z_F$). الـ amplitude بتاع الدخل (المستنتج من الناتج): $V_{1m} = 10\\text{ V}$. أول تردد: $\\omega = 10\\text{ rad/s}$.",
    steps: [
      {
        heading: "احسب الـ feedback impedance $Z_F$",
        body: "احسب $R_2 \\parallel (1/sC)$ باستخدام $R_2 = 100\\text{ k}\\Omega$ و $C = 1\\text{ }\\mu\\text{F}$ (يعني $R_2 C = 0.1\\text{ s}$)."
      },
      {
        heading: "استنتج الـ transfer function الكلية $H_v(s)$",
        body: "عوض بـ $Z_F$ و $Z_1 = 1\\text{ k}\\Omega$ في قانون الـ non-inverting gain وهو $1 + Z_F/Z_1$."
      },
      {
        heading: "عوض بـ $\\omega = 10\\text{ rad/s}$ في $H_v(j\\omega)$",
        body: "حط $s = j10$ واحسب الـ magnitude والـ phase angle (تقدر تحسبها على طول على الآلة الحاسبة في وضع Complex)."
      },
      {
        heading: "احسب الـ phase والخرج في الـ time domain $v_2(t)$",
        body: "اطرح زاوية المقام من زاوية البسط، وبعدين اضرب amplitude الدخل ($10\\text{ V}$) في $|H_v|$ وزود الـ phase shift."
      }
    ],
    watchOuts: [
      "خد بالك إن الدايرة دي عند الـ DC الـ gain بتاعها $101$ ($\\approx 40.09\\text{ dB}$)، وعند الترددات العالية جداً الـ gain بيقف عند $1$ ($0\\text{ dB}$)—يعني شغالة كـ low-frequency shelving (lag) filter مش بتنزل للصفر.",
      "الورقة مش كاتبة صراحة إن $v_1(t) = 10\\cos(\\omega t)\\text{ V}$، لكن قيم $v_2(t)$ النهائية بتأكد إن $V_{1m} = 10\\text{ V}$."
    ],
    selfCheck: {
      question: "كام الـ DC gain والـ high-frequency gain لـ $H_v(s) = \\frac{s+1010}{s+10}$؟",
      answer: "عند الـ DC ($s = 0$): $|H_v| = 101$ ($\\approx 40.09\\text{ dB}$). وعند $s \\to \\infty$: $|H_v| \\to 1$ ($0\\text{ dB}$)."
    }
  },
  6: {
    title: "سؤال 30(b2)–(b3) — الخرج عند $\\omega = 100$ و $1000\\text{ rad/s}$ + ملاحظة الـ dB",
    summary: "بنكمل حساب الخرج $v_2(t)$ لسؤال 30 عند الترددين $\\omega = 100\\text{ rad/s}$ و $\\omega = 1000\\text{ rad/s}$، مع ملاحظة للتحويل من dB (اللي بتطلع من رسمة الـ Bode في MATLAB) لـ linear magnitude.",
    givens: "تكملة سؤال 30: $H_v(j\\omega) = \\frac{1010 + j\\omega}{10 + j\\omega}$ مع $V_{1m} = 10\\text{ V}$، عند $\\omega = 100\\text{ rad/s}$ و $\\omega = 1000\\text{ rad/s}$.",
    steps: [
      {
        heading: "الحالة (2): $\\omega = 100\\text{ rad/s}$",
        body: "عوض بـ $s = j100$ في $H_v(s)$ واحسب الـ magnitude والـ phase."
      },
      {
        heading: "الخرج عند $\\omega = 100\\text{ rad/s}$",
        body: "اضرب الـ magnitude في $10\\text{ V}$ وحط الـ phase shift جوه الـ cosine."
      },
      {
        heading: "الحالة (3): $\\omega = 1000\\text{ rad/s}$",
        body: "عوض بـ $s = j1000$ في $H_v(s)$ واحسب الـ magnitude والـ phase."
      },
      {
        heading: "الخرج عند $\\omega = 1000\\text{ rad/s}$",
        body: "اضرب الـ magnitude في $10\\text{ V}$ وحط الـ phase shift جوه الـ cosine."
      },
      {
        heading: "تذكرة التحويل من dB لـ linear magnitude",
        body: "رسمة الـ Bode plot بتعرض الـ magnitude بالـ decibels (dB). عشان ترجعها لـ linear magnitude $|H|$ وتجيب منها $v_2(t)$، استخدم قانون $10^{(\\text{mag}_{\\text{dB}}/20)}$."
      }
    ],
    watchOuts: [
      "خد بالك إن دالة الماتلاب `[mag, phase] = bode(H, w_test)` بترجع الـ linear magnitude على طول (مش بالـ dB)، إنما قراءة الرسمة البيانية هي اللي بتكون بالـ dB."
    ],
    selfCheck: {
      question: "لو قريت من رسمة الـ Bode إن الـ magnitude = $20\\text{ dB}$ عند $\\omega = 100\\text{ rad/s}$، يبقى الـ linear magnitude $|H|$ كام؟",
      answer: "$|H| = 10^{20/20} = 10$ (والقيمة الدقيقة من المعادلة $10.099$، يعني $20.09\\text{ dB}$)."
    }
  },
  7: {
    title: "سؤال 30 — كود MATLAB ونتائج الـ Command Window",
    summary: "اسكرين شوت لكود MATLAB ونتائج الـ Command Window عشان نتأكد من حسابات $H(s) = (s+1010)/(s+10)$ عند $\\omega = [10, 100, 1000]\\text{ rad/s}$.",
    givens: "ملف MATLAB اسمه `pode.m` بيعرف `num = [1 1010]` و `den = [1 10]`، وبيحسب `bode(H, w_test)` عند `w_test = [10, 100, 1000]`.",
    steps: [
      {
        heading: "تعريف الـ transfer function في MATLAB",
        body: "دخل معاملات البسط والمقام بالترتيب التنازلي لقوى $s$، وبعدين اكتب `H = tf(num, den);`."
      },
      {
        heading: "رسم الـ Bode diagram وحساب القيم عند الترددات المطلوبة",
        body: "اكتب `bode(H); grid on;` عشان يرسم الرسمة، وبعدين `[mag, phase] = bode(H, [10, 100, 1000])` عشان يطلعلك الـ linear magnitude والـ phase بالـ degrees."
      },
      {
        heading: "مطابقة نواتج MATLAB بالحل اليدوي",
        body: "الـ Command Window طلع: عند $\\omega = 10$: `mag = 71.4213` و `phase = -44.4327°`؛ عند $\\omega = 100$: `mag = 10.0990` و `phase = -78.6350°`؛ عند $\\omega = 1000$: `mag = 1.4212` و `phase = -44.7121°` — وكلهم مطابقين لصفحتي 5 و 6."
      }
    ],
    watchOuts: [
      "الملف متسيف باسم `pode.m` (غلط إملائي بدل `bode.m`—وبصراحة ده كويس، لأن لو سميته `bode.m` كان هيعمل تعارض مع دالة `bode()` الأساسية في MATLAB!)."
    ],
    selfCheck: {
      question: "ليه الأمر `[mag, phase] = bode(H, w_test)` طلع `71.4213` مش `37.08`؟",
      answer: "لأن لما بتنادي `bode()` وتاخد منها outputs في متغيرات، بترجع الـ linear magnitude $|H(j\\omega)|$ مش قيمة الـ dB."
    }
  },
  8: {
    title: "سؤال 30 — رسمة MATLAB Bode Diagram",
    summary: "رسمة الـ magnitude (dB) والـ phase (deg) للـ transfer function $H(s) = (s+1010)/(s+10)$ من $10^{-1}$ لـ $10^5\\text{ rad/s}$، مع توضيح الـ data cursor عند $\\omega = 100\\text{ rad/s}$.",
    givens: "رسمة MATLAB Bode Diagram لـ $H(s) = \\frac{s+1010}{s+10}$ وعندها pole عند $\\omega_p = 10\\text{ rad/s}$ و zero عند $\\omega_z = 1010\\text{ rad/s}$.",
    steps: [
      {
        heading: "قراءة رسمة الـ magnitude (الرسمة اللي فوق)",
        body: "بتبدأ ثابتة عند $\\approx 40\\text{ dB}$ ($20\\log_{10}(101) = 40.09\\text{ dB}$)، وبتبدأ تنزل بميل $-20\\text{ dB/dec}$ من عند الـ pole $\\omega_p = 10\\text{ rad/s}$، وبتعدي على $20\\text{ dB}$ عند $\\omega = 100\\text{ rad/s}$ (مكان الـ cursor)، وبعدين تثبت تاني عند $0\\text{ dB}$ بعد الـ zero $\\omega_z = 1010\\text{ rad/s}$."
      },
      {
        heading: "قراءة رسمة الـ phase (الرسمة اللي تحت)",
        body: "بتبدأ قريبة من $0^\\circ$، وتنزل لأقل قيمة لها قريب من المتوسط الهندسي $\\omega_m \\approx 100.5\\text{ rad/s}$ (الـ cursor قاري $-78.6^\\circ$ عند $\\omega = 100\\text{ rad/s}$)، وبعدين بترجع تطلع ناحية $0^\\circ$ عند الترددات العالية."
      }
    ],
    watchOuts: [
      "الـ data cursor بتاع MATLAB بيقرب `20.09 dB` لـ `20 dB` و `-78.635°` لـ `-78.6°`؛ في الامتحان خليك دقيق واستخدم الحساب المباشر أو ناتج الـ Command Window."
    ],
    selfCheck: {
      question: "تقريباً عند أنهي تردد الـ phase بيوصل لأقل قيمة ليه؟",
      answer: "عند المتوسط الهندسي بين الـ pole والـ zero: $\\omega_m = \\sqrt{10 \\times 1010} \\approx 100.5\\text{ rad/s}$."
    }
  }
};
