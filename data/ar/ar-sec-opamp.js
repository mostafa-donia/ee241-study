window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["sec-opamp"] = {
  1: {
    title: "Sheet 4 سؤال 1 (1/2) — توصيل LPF + Buffer + HPF وإثبات إنها Band-Pass Filter",
    summary: "الصفحة بترسم دايرة Sheet 4 سؤال 1 المتقسمة لـ 3 مراحل: low-pass filter وبعدها unity-gain buffer مكتوب عليه (للعزل) وبعدها high-pass filter، وبتستنتج $H_1(s)$ و $H_2(s)$ وتضربهم عشان تطلع $H(s) = \\frac{sCR}{(1+sCR)^2}$، وفي الآخر بتثبت إنها Band-Pass Filter بحساب $H(0)$ و $H(\\infty)$ بقاعدة لوبيتال.",
    givens: "عنوان الصفحة `Sheet 4`، سؤال `[1]` — هات $v_2(t)$ لما $v_s(t) = 6u(t)\\text{ V}$ و $R = 15\\text{ k}\\Omega$ و $C = 0.1\\,\\mu\\text{F}$.",
    steps: [
      {
        heading: "1. بص على الـ 3 دواير الحمر في الرسمة من الشمال لليمين",
        body: "الرسمة مقسومة 3 أجزاء واضحة: (1) `low pass filter` — مقاومة $R$ series ومكثف $C$ على الـ ground والنقطة بينهم اسمها $v_1$، (2) `buffer` (`volt gain = 1` ومكتوب تحته `للعزل`) — op-amp خرجه متوصل مباشرة على طرف `−`، و(3) `High pass filter` — مكثف $C$ series ومقاومة $R$ على الـ ground والخرج $v_2(t)$ على $R$. ليه حطينا buffer في النص؟ عشان الـ ideal op-amp تيار دخله $I^+ = 0$ ومقاومة خرجه صفر، فمرحلة الـ HPF متقدرش تسحب تيار من المكثف بتاع الـ LPF وبالتالي مبيحصلش loading!"
      },
      {
        heading: "2. سطر `H_1(s)` — voltage divider لمرحلة الـ Low-Pass اللي على الشمال",
        body: "بما إن $I^+ = 0$ فالتيار اللي ماشي في $R$ هو نفسه اللي نازل في $C$، فعشان كده عملنا voltage divider عادي. ليه حطينا $\\frac{1}{sC}$ في البسط مش $R$؟ لأن الجهد المطلوب $V_1(s)$ متاخد على المكثف $C$! بعدين ضربنا البسط والمقام في $sC$ عشان نتخلص من الكسر اللي جوه الكسر."
      },
      {
        heading: "3. سطر `H_2(s)` — voltage divider لمرحلة الـ High-Pass اللي على اليمين",
        body: "الـ buffer بيطلع نفس الجهد $V_1(s)$ بالظبط وبمقاومة خرج صفر، ويغذيه للـ $C$ الـ series والـ $R$ الـ shunt. ليه هنا حطينا $R$ في البسط؟ لأن الخرج $V_2(s)$ متاخد على المقاومة $R$! وبرضه ضربنا فوق وتحت في $sC$ عشان ننضف الشكل ويطلع $\\frac{sCR}{sCR+1}$."
      },
      {
        heading: "4. سطر `H(s) = H_1(s) · H_2(s)` — ضرب المرحلتين",
        body: "خد بالك إحنا مسموح لنا نضرب $H_1(s) \\cdot H_2(s)$ هنا بس عشان الـ buffer مانع الـ loading! لو الـ buffer مكانش موجود، المرحلة التانية كانت هتتحمل على المكثف الأولاني والمقام مكانش هيطلع $(1+sCR)^2$. هنا عشان نفس المقام $(1+sCR)$ اتضربوا في بعض وبقى تربيع."
      },
      {
        heading: "5. آخر سطرين `H(0)` و `H(∞)` — إثبات نوع الـ Filter",
        body: "عوضنا بـ $s = 0$ (عند الـ DC): البسط صفر والمقام $1$ فطلع $H(0) = 0$ (لأن المكثف الـ series في المرحلة التانية بيبقى open circuit عند الـ DC). بعدين فكينا المقام لـ $1 + s^2C^2R^2 + 2sCR$ وعوضنا بـ $s = \\infty$ فطلع $\\frac{\\infty}{1+\\infty}$؛ عشان كده الورقة كتبت `لوبيتال` وفاضلنا البسط والمقام بالنسبة لـ $s$ ففضل $s$ في المقام وخلى النهاية صفر (لأن المكثف الـ shunt في المرحلة الأولى بيبقى short circuit عند الترددات العالية). طالما مانع الترددات المنخفضة والعالية ومعدي الوسطى يبقى **Band-Pass Filter** (الكلمة مقطوعة شوية عند طرف الصفحة تحت شمال)."
      }
    ],
    watchOuts: [
      "آخر طرف الصفحة تحت قاطع جزء من جملة `Band Pass Filter` وجزء من `= 0` بتاعة قاعدة لوبيتال — والاتنين واضحين وكاملين في الصفحة التانية (`2nd order Band Pass filter`).",
      "سلايدات `lec-opamp2` من 11 لـ 18 بتقارن بالتفصيل بين وجود الـ **loading** (من غير buffer) وغيابه (**no-load cascading**)."
    ],
    selfCheck: {
      question: "إيه اللي هيحصل لو شيلنا الـ buffer ووصلنا الـ RC LPF مباشرة في الـ CR HPF؟",
      answer: "المقام هيتغير من $(RCs+1)^2 = R^2C^2s^2 + 2RCs + 1$ لـ $R^2C^2s^2 + \\mathbf{3}RCs + 1$ (الـ loading بيزود الـ damping وبيقلل أقصى gain في الوسط من $1/2$ لـ $1/3$)!"
    }
  },
  2: {
    title: "Sheet 4 سؤال 1 (2/2) — التعويض بالأرقام وإيجاد $v_2(t)$ + غلطة رموز",
    summary: "تكملة سؤال 1 بالأرقام ($R = 15\\text{ k}\\Omega$ و $C = 0.1\\,\\mu\\text{F}$ و $v_s(t) = 6u(t)$): بنحسب $\\alpha = 1/(RC) = 666.67$، بنحط $H(s)$ في الصورة القياسية، بنشطب $s$ مع $1/s$ بتاعة الـ step، وبنجيب الـ inverse Laplace عشان يطلع $v_2(t) = 4000t\\,e^{-666.67t}u(t)\\text{ V}$.",
    givens: "$R = 15\\text{ k}\\Omega$، $C = 0.1\\,\\mu\\text{F}$، $v_s(t) = 6u(t)\\text{ V}$ يعني $V_s(s) = \\frac{6}{s}$ (ومن غير شحنة ابتدائية).",
    steps: [
      {
        heading: "1. السطور اللي فوق — حساب $RC$ و $\\alpha$",
        body: "ضربنا $15\\times 10^3 \\times 0.1\\times 10^{-6}$ فطلع $RC = 1.5\\times 10^{-3}\\text{ s}$ (يعني $1.5\\text{ ms}$). ليه عرفنا $\\alpha = \\frac{1}{RC}$؟ عشان جداول الـ Laplace القياسية بتشتغل على قوس معامل $s$ فيه بـ $1$ زي $(s+\\alpha)^2$ مش $(1+sCR)^2$!"
      },
      {
        heading: "2. السطر اللي في النص — كتابة $H(s)$ في الصورة القياسية",
        body: "خدنا $H(s) = \\frac{sCR}{(1+sCR)^2}$ من صفحة 1 وقسمنا البسط والمقام على $(RC)^2$. فوق بقت $\\frac{s}{RC} = \\alpha s$، وتحت سحبنا $RC$ من جوه التربيع فبقت $(s + 1/RC)^2 = (s + \\alpha)^2$."
      },
      {
        heading: "3. سطور `V_2(s) = V_s(s) · H(s)` — شطب $s$ مع $1/s$",
        body: "بما إن الدخل $v_s(t) = 6u(t)$ فـ $V_s(s) = \\frac{6}{s}$. بص على الشطب المايل في الصورة: الـ $s$ اللي في مقام $\\frac{6}{s}$ طارت مع الـ $s$ اللي في بسط $\\alpha s$! ليه دي نعمة؟ لأنها وفّرت علينا الـ partial fractions تماماً وخلت الكسر جاهز على طول $\\frac{6\\alpha}{(s+\\alpha)^2}$. وبالتعويض بـ $\\alpha = \\frac{2000}{3}$ بالظبط بيطلع $6\\alpha = 4000$ صافي."
      },
      {
        heading: "4. آخر سطرين — الـ Inverse Laplace وتسمية الـ Filter",
        body: "استخدمنا قاعدة الجدول $\\mathcal{L}^{-1}\\left\\{\\frac{1}{(s+\\alpha)^2}\\right\\} = t\\,e^{-\\alpha t}u(t)$ فطلع $v_2(t) = 4000t\\,e^{-666.67t}u(t)\\text{ V}$. فيزيائياً الجهد بيبدأ من صفر ويطلع يعمل pulse واحدة ويرجع تاني لصفر لأن الـ BPF بيمنع الـ DC عند $t\\to\\infty$ والقفزة اللحظية عند $t=0^+$. وتحت مكتوب تصنيفها: `2nd order Band Pass filter`."
      }
    ],
    watchOuts: [
      "**غلطة كتابية في الصورة (صفحة 2):** السطر قبل الأخير كاتب على الشمال **`V_2(s)`** (`V_2(s) = 4000 t e^{-666.67t} u(t)`)، والصحيح إنه يتكتب **`v_2(t)`**! أما الحسابات اللي على اليمين فصح 100%.",
      "الحتة المطوية في الزاوية فوق يمين باين منها جزء من `[3]` وكلمة `مضخم عمليات (لا يوجد feedback)` من صفحة 3 اللي تحتها."
    ],
    selfCheck: {
      question: "إمتى $v_2(t) = 4000te^{-666.67t}$ بتوصل لأعلى قيمة ليها ($t_{\\max}$)؟",
      answer: "فاضل وساوي بالصفر: $\\frac{dv_2}{dt} = 4000(1 - 666.67t)e^{-666.67t} = 0 \\implies t_{\\max} = RC = 1.5\\text{ ms}$، وعندها القيمة $6/e \\approx 2.21\\text{ V}$."
    }
  },
  3: {
    title: "Sheet Op-Amp سؤال 3 — قاعدة الـ Comparator وزمن الـ Trip ($69.3\\text{ ms}$)",
    summary: "مفيش رسمة دايرة على الصفحة دي — بتبدأ بشرح بالعربي ليه سؤال 3 ده open-loop **Comparator** (مفيش feedback فمفيش $V^+ = V^-$)، وبتحدد شرط التبديل $V^+ = V^- = 5\\text{ V}$، وبعدين بتحل معادلة شحن المكثف وتطلع زمن التبديل $t = 0.0693\\text{ s}$ ($69.3\\text{ ms}$).",
    givens: "من رسمة Sheet Op-Amp ص1 سؤال 3 (`من الرسم`): single-sided comparator بأطراف تغذية $+5\\text{ V}/0\\text{ V}$، مرجع $V^- = 5\\text{ V}$، ودخل RC بيشحن نحو $V_f = 10\\text{ V}$ بـ $R = 200\\text{ k}\\Omega$ و $C = 0.5\\,\\mu\\text{F}$ ($v_c(0)=0$).",
    steps: [
      {
        heading: "1. الجزء العربي اللي فوق — ليه قاعدة $V^+ = V^-$ مش شغالة هنا؟",
        body: "الملاحظة في أول الصفحة بتقول: `ده (Comparator)، مش مضخم عمليات (لا يوجد Feedback)`. ليه ده مهم جداً؟ لأن مفيش negative feedback يرجّع الخرج للدخل، فالـ op-amp عمره ما هيخلي $V^+ = V^-$! هو كل شغلته يقارن الطرفين (`بيقارن الـ i/p`): لو $V^+ > V^-$ الخرج يروح High ($+V_{cc}$)، ولو $V^+ < V^-$ الخرج يروح Low ($-V_{cc}$ أو $0\\text{ V}$ حسب التغذية)."
      },
      {
        heading: "2. تحت الخط الأفقي — تحديد شرط التبديل",
        body: "الورقة بتقول `من الرسم V^- = 5` يعني الطرف السالب ثابت عند $5\\text{ V}$. وبالتالي لحظة ما جهد المكثف على الطرف الموجب يوصل لـ $V^+ = 5\\text{ V}$ الـ comparator هيغير حالته (`ده الشرط`)."
      },
      {
        heading: "3. حساب زمن شحن المكثف $t = 0.0693\\text{ s}$",
        body: "المكثف بادئ فاضي وبيشحن ناحية $V_f = 10\\text{ V}$، فاستخدمنا قانون الشحن $v_c(t) = V_f(1 - e^{-t/\\tau})$. حسبنا $\\tau = RC = 200\\times 10^3 \\times 0.5\\times 10^{-6} = 0.1\\text{ s}$. ساوينا $10(1 - e^{-t/0.1}) = 5$، فطلع $e^{-10t} = 0.5$ ومنها $t = 0.1\\ln 2 = 0.0693\\text{ s}$ (محطوط في مربع على الورقة)."
      },
      {
        heading: "4. آخر 3 سطور — حالة الخرج قبل وعند وبعد الـ Trip",
        body: "لأن تغذية سؤال 3 في الشيت هي $0\\text{ V}$ و $+5\\text{ V}$ (single-sided): قبل $69.3\\text{ ms}$ بيكون $V^+ < V^-$ فالخرج $V_{o/p} = 0\\text{ V}$. عند $t = 69.3\\text{ ms}$ بيحصل trip. وبعد $69.3\\text{ ms}$ بيكون $V^+ > V^-$ فالخرج يقفز لـ $V_{o/p} = 5\\text{ V}$!"
      }
    ],
    watchOuts: [
      "خد بالك القاعدة العامة فوق كاتبة `Low (-V_{cc})`، بس آخر 3 سطور لسؤال 3 في الشيت مستخدمة تغذية single-sided ($+5\\text{ V}$ و $0\\text{ V}$)، فعشان كده قبل $69.3\\text{ ms}$ الخرج $0\\text{ V}$ مش $-5\\text{ V}$!",
      "الدايرة مش مرسومة في الصفحة دي — افتح Sheet Op-Amp ص1 (Q3) جنبها عشان تشوف $V^- = 5\\text{ V}$ و $R = 200\\text{ k}\\Omega$ و $C = 0.5\\,\\mu\\text{F}$."
    ],
    selfCheck: {
      question: "هل الـ comparator بيحقق قاعدة الـ virtual short ($V^+ = V^-$)؟",
      answer: "**أبداً!** طول ما مفيش negative feedback، الطرفين $V^+$ و $V^-$ مستقلين تماماً والخرج بيلزق في واحد من طرفي التغذية."
    }
  },
  4: {
    title: "Sheet Op-Amp سؤال 4(a) — Voltage Follower بيغذي RC Low-Pass Filter",
    summary: "الصفحة بترسم سؤال 4: مقاومة دخل $R_1 = 50\\text{ k}\\Omega$ ورايحة على `buffer` (عليه دايرة حمرا) وبعده RC LPF ($R_2 = 2\\text{ k}\\Omega$ و $C = 0.1\\,\\mu\\text{F}$). بتستفيد من $I^+ = 0$ عشان تلغي تأثير $R_1$، وتعمل voltage divider في الـ $s$-domain لـ $v_s(t) = 2u(t)$ وتطلع $v_2(t) = 2u(t) - 2e^{-5000t}u(t)\\text{ V}$.",
    givens: "سؤال `[4]`، جزء `a) v_s(t) = 2u(t)` (zero-state)؛ $R_1 = 50\\text{ k}\\Omega$ على طرف `+`، buffer، وخرج $R_2 = 2\\text{ k}\\Omega$ و $C = 0.1\\,\\mu\\text{F}$.",
    steps: [
      {
        heading: "1. الرسمة فوق — ليه $R_1 = 50\\text{ k}\\Omega$ ملهاش أي تأثير؟",
        body: "بص على السهم اللي داخل على طرف `+` مكتوب جنبه **`I^+ = 0`**. لأن تيار دخل الـ ideal op-amp بصفر، فهبوط الجهد على $R_1 = 50\\text{ k}\\Omega$ يساوي $0 \\times 50\\text{k} = 0\\text{ V}$، يعني $V^+ = V_s(s)$! وفي نفس الوقت الـ **`buffer`** (اللي عليه دايرة حمرا) فيه سلك feedback مباشر بين الخرج والطرف `−`، فبيجبر خرجه يساوي $V^- = V^+ = V_s(s) = \\frac{2}{s}$. ليه حطينا buffer هنا؟ عشان لو شيلناه كانت $R_1$ هتتجمع مع $R_2$ وتبقى $52\\text{ k}\\Omega$ وتبطّأ الشحن جامد!"
      },
      {
        heading: "2. السطر 1 و 2 — Voltage Divider على خرج $R_2$ و $C$",
        body: "الـ buffer بيوصل $V_s(s) = \\frac{2}{s}$ مباشرة على $R_2$ series و $C$ shunt. بما إن $v_2(t)$ متاخد على المكثف $C$، حطينا $\\frac{1}{sC}$ في البسط، وبعدين ضربنا فوق وتحت في $sC$ عشان تبقى $\\frac{1}{R_2 C s + 1}$."
      },
      {
        heading: "3. السطر 3 و 4 — الصورة القياسية والتعويض بـ $R_2 C$",
        body: "قسمنا البسط والمقام على $R_2 C$ عشان نخلي معامل $s$ بواحد. وحسبنا $\\frac{1}{R_2 C} = \\frac{1}{(2\\times 10^3)(0.1\\times 10^{-6})} = 5000\\text{ rad/s}$."
      },
      {
        heading: "4. سطر الـ Partial Fractions (`Partail fraction`)",
        body: "فكينا الكسر لـ $\\frac{A}{s} + \\frac{B}{s+5000}$. بطريقة الـ cover-up: لما $s = 0$ بنجيب $A = \\frac{10000}{5000} = 2$، ولما $s = -5000$ بنجيب $B = \\frac{10000}{-5000} = -2$ (واضحين مكتوبين فوق `A` و `B` في الورقة!)."
      },
      {
        heading: "5. آخر سطر — الـ Inverse Laplace",
        body: "حولنا كل حد للـ time domain: $\\frac{2}{s} \\to 2u(t)$ و $\\frac{-2}{s+5000} \\to -2e^{-5000t}u(t)$. تشيك سريع: عند $t=0^+$ الجهد $2-2=0\\text{ V}$ (صح لأن المكثف فاضي)، وعند $t\\to\\infty$ الجهد بيستقر عند $2\\text{ V}$."
      }
    ],
    watchOuts: [
      "غلطة إملائية بسيطة على الورقة: `Partail fraction` والمقصود partial fraction.",
      "مطلوب Q4(b) في الشيت بيدي دخل exponential $v_s(t) = 2e^{-5000t}u(t)$: ولأن الـ pole عند $-5000$ مكرر، بيطلع $V_2(s) = \\frac{10000}{(s+5000)^2} \\implies v_2(t) = 10000t\\,e^{-5000t}u(t)\\text{ V}$!",
      "سلايدات `lec-opamp2` من 29 لـ 36 بتشرح **Active Band-Reject (Notch) Filters**."
    ],
    selfCheck: {
      question: "ليه $R_1 = 50\\text{ k}\\Omega$ مأثرتش خالص على الـ time constant $\\tau = 1/5000\\text{ s}$؟",
      answer: "عشان $I^+ = 0$ فمفيش أي voltage drop على $R_1$، والـ buffer عازلها تماماً عن فرع $R_2$–$C$ اللي بره!"
    }
  },
  5: {
    title: "Sheet Op-Amp سؤال 5(a) (1/2) — KCL في الـ $s$-domain مع شحنة ابتدائية $v_C(0) = 8\\text{ V}$",
    summary: "بترسم دايرة الـ inverting active LPF بتاعة سؤال 5 في الـ $s$-domain، وبتعوض عن المكثف المشحون ($V_0 = 8\\text{ V}$، السالب عند node ① والموجب عند $V_2$) بمكثف فاضي معاه parallel Norton source قيمته $CV_0$. بتكتب KCL عند الـ virtual ground node ①، وتقسم على $C$ (`نقسم الطرفين على C`) وتعوض بالأرقام.",
    givens: "$R_1 = 2\\text{ k}\\Omega$، $R_2 = 20\\text{ k}\\Omega$، $C = 0.1\\,\\mu\\text{F}$، $V_0 = v_C(0) = 8\\text{ V}$ (`−` عند node ①، `+` عند $V_2$)، $v_s(t) = 2u(t)\\text{ V}$ يعني $V_s(s) = \\frac{2}{s}$.",
    steps: [
      {
        heading: "1. الرسمة فوق — الـ Norton model واتجاه سهم $CV_0$",
        body: "طرف `+` متوصل على الـ ground، وطرف `−` مسمّينه node **`①`**. الدخل $V_s(s) = 2/s$ داخل من خلال $R_1 = 2\\text{ k}\\Omega$ على node ①. وفي الـ feedback عندك $R_2 = 20\\text{ k}\\Omega$ parallel مع المكثف، والمكثف مرسوم كممانعة $\\frac{1}{sC}$ parallel مع مصدر تيار **$CV_0$**. ليه سهم $CV_0$ باصص يمين (طالع من node ① ناحية $V_2$)؟ لأن تيار المكثف من `+` (يمين) لـ `−` (شمال) هو $sCV_2(s) - CV_0$، فلما تاخد اتجاهه من الشمال لليمين بيقلب إشارة ويبقى $-sCV_2(s) + CV_0$، يعني مصدر تيار $CV_0$ ماشي يمين!"
      },
      {
        heading: "2. قواعد الـ Ideal Op-Amp وكتابة KCL عند node ①",
        body: "بسبب الـ negative feedback: `V^+ = V^- = 0` (فـ node ① عبارة عن **virtual ground**) و `I^- = I^+ = 0`. بنطبق KCL (الداخل = الخارج) عند node ①: اللي داخل من $R_1$ هو $\\frac{V_s(s) - 0}{R_1}$. اللي خارج يمين في الـ 3 فروع هو: في $R_2$ بيبقى $\\frac{0 - V_2(s)}{R_2}$، وفي المكثف $\\frac{0 - V_2(s)}{1/(sC)}$، وفي مصدر التيار $+CV_0$. ليه $CV_0$ بالموجب والاتنين التانيين بالسالب؟ عشان سهم $CV_0$ خارج من node ① مباشرة!"
      },
      {
        heading: "3. تجميع حدود $V_2(s)$ والقسمة على $C$",
        body: "جمعنا حدود $V_2(s)$ على الشمال وبقت $V_2(s)\\left[\\frac{1}{R_2} + Cs\\right] = CV_0 - \\frac{V_s(s)}{R_1}$. وبعدين نفذنا الملاحظة اللي مكتوبة بالعربي **`نقسم الطرفين على C`**. ليه قسمنا على $C$؟ عشان نخلي معامل $s$ بـ $1$، ونتخلص من $C$ اللي جنب $V_0$، وتتحول كل الكسور لـ corner frequencies نضيفة $\\frac{1}{RC}$!"
      },
      {
        heading: "4. حساب $\\frac{1}{R_2 C}$ و $\\frac{1}{R_1 C}$",
        body: "عوضنا بالأرقام: بما إن $R_1 = 2\\text{ k}\\Omega$ أصغر 10 مرات من $R_2 = 20\\text{ k}\\Omega$، فطلعت $\\frac{1}{R_1 C} = 5000\\text{ rad/s}$ أكبر 10 مرات من $\\frac{1}{R_2 C} = 500\\text{ rad/s}$ (وده طبيعي لأن الـ DC gain بتاع الـ inverting amp هو $-R_2/R_1 = -10$!)."
      },
      {
        heading: "5. الجزء اللي تحت — التعويض بـ $V_0 = 8\\text{ V}$ و $V_s(s) = \\frac{2}{s}$",
        body: "عوضنا بالاثنين فطلع $V_2(s)[500 + s] = 8 - \\frac{2 \\times 5000}{s}$. قسمنا على $(s+500)$ فبقى الحد الأول $\\frac{8}{s+500}$ جاهز للتحويل، والحد التاني $\\frac{10000}{s(s+500)}$ اتحط في مربع وسهم مكتوب عليه `Partail Frac` عشان نفكه في الصفحة الجاية!"
      }
    ],
    watchOuts: [
      "**غلطة رموز في رسمة صفحة 5:** فرع المكثف مكتوب عليه `1/(sC) = 0.1 μ` — هنا خلط بين رمز الممانعة وقيمة السعة $C = 0.1\\,\\mu\\text{F}$. كل الحسابات اللي تحت صح باستخدام $C = 0.1\\times 10^{-6}\\text{ F}$.",
      "خد بالك من القطبية: السالب عند node ① والموجب عند $V_2$، فبيطلع $v_2(0^+) = +8\\text{ V}$ (نفس توصيل Simscape في صفحة 13!).",
      "سلايدات `lec-opamp2` من 37 لـ 48 بتشرح **Transfer Function Realization**."
    ],
    selfCheck: {
      question: "اتأكد من $v_2(0^+)$ من معادلة $V_2(s) = \\frac{8}{s+500} - \\frac{10000}{s(s+500)}$ بالـ Initial Value Theorem.",
      answer: "$\\lim_{s\\to\\infty} s V_2(s) = 8 - 0 = +8\\text{ V}$ (متطابق تماماً مع $v_C(0) = +8\\text{ V}$!)."
    }
  },
  6: {
    title: "Sheet Op-Amp سؤال 5(a) (2/2) — الـ Partial Fractions و $v_2(t)$ وتحذير الـ Saturation",
    summary: "بنكمل من صفحة 5 ونفك بس الكسر اللي في المربع $\\frac{10000}{s(s+500)}$ لـ $\\frac{20}{s} + \\frac{-20}{s+500}$، وبعدين نوزع إشارة السالب اللي برا بحذر عشان $8 - (-20) = 28$، ويطلع $v_2(t) = 28e^{-500t}u(t) - 20u(t)\\text{ V}$ مع تحذير إنه صالح بس قبل ما الـ op-amp يتشبع عند $-15\\text{ V}$.",
    givens: "$V_2(s) = \\frac{8}{s+500} - \\left[\\frac{10000}{s(s+500)}\\right]$ من صفحة 5؛ وأطراف التغذية $V_{CC} = \\pm 15\\text{ V}$.",
    steps: [
      {
        heading: "1. أول سطر — عزل الكسر اللي محتاج `Partial Fraction`",
        body: "نقلنا الناتج من صفحة 5 وحطينا مربع حوالين $\\frac{10000}{s(s+500)}$ بس. **حركة ذكية:** سيب إشارة السالب بره المربع لحد ما تخلص الـ PFE عشان متنساش توزعها أو تغلط فيها!"
      },
      {
        heading: "2. السطور اللي في النص — حساب $A = 20$ و $B = -20$",
        body: "سوّينا $\\frac{A}{s} + \\frac{B}{s+500} = \\frac{10000}{s(s+500)}$ وضربنا في المقام المشترك فبقت $A(s+500) + Bs = 10000$. عوضنا بـ $s = 0$ فطلع $500A = 10000 \\implies A = 20$، وعوضنا بـ $s = -500$ فطلع $-500B = 10000 \\implies B = -20$."
      },
      {
        heading: "3. توزيع إشارة السالب وتجميع الحدود المتشابهة",
        body: "رجعنا عوضنا بقيم $A$ و $B$ ورا إشارة السالب: $\\frac{8}{s+500} - \\frac{20}{s} - \\frac{-20}{s+500}$. **ركز في السالب في السالب!** بتقلب $+20$، فلما تتجمع على $8$ تدي $\\frac{28}{s+500} - \\frac{20}{s}$!"
      },
      {
        heading: "4. التحويل للـ time domain والتحذير العربي تحت",
        body: "حولناها على طول لـ $v_2(t) = 28e^{-500t}u(t) - 20u(t)\\text{ V}$. تشيك: عند $t=0^+$ الجهد $28 - 20 = +8\\text{ V}$ (صح!). وتحت مكتوب سطر مهم جداً ومسطّر: **`المعادلة دي صح طالما لم يتشبع المضخم`**، لأن لو سبناها تكمل لـ $t\\to\\infty$ هتحاول توصل لـ $v_2(\\infty) = -20\\text{ V}$ وده أقل من $-V_{cc} = -15\\text{ V}$!"
      }
    ],
    watchOuts: [
      "تقدر تتأكد من الـ steady-state فيزيائياً: عند الـ DC المكثف بيبقى open circuit فالدائرة inverting amplifier كسبها $-R_2/R_1 = -10$، يعني $v_2(\\infty) = -10 \\times 2 = -20\\text{ V}$ وده بره حدود الـ $-15\\text{ V}$!"
    ],
    selfCheck: {
      question: "ليه الـ op-amp ميقدرش فعلياً يوصل لـ $-20\\text{ V}$؟",
      answer: "عشان أطراف التغذية بتاعته $\\pm 15\\text{ V}$ بس، فبمجرد ما يوصل لـ $-15\\text{ V}$ بيثبت عليها وميقدرش ينزل أكتر!"
    }
  },
  7: {
    title: "Sheet Op-Amp سؤال 5(b) و (c) — التقاطع مع الصفر ($0.673\\text{ ms}$) والـ Saturation ($3.45\\text{ ms}$)",
    summary: "بنحل المطلوب (b) بمساواة $v_2(t) = 0$ عشان نجيب لحظة المرور بالصفر ($t = 0.673\\text{ ms}$)، والمطلوب (c) بإثبات إن الـ saturation هيحصل (لأن $-20 < -15\\text{ V}$) وبنساوي $v_2(t) = -15\\text{ V}$ عشان نطلع الزمن $t = 3.45\\text{ ms}$.",
    givens: "معادلة المنطقة الخطية من صفحة 6: $v_2(t) = 28e^{-500t} - 20\\text{ V}$؛ وأطراف التغذية $\\pm V_{cc} = \\pm 15\\text{ V}$.",
    steps: [
      {
        heading: "1. المطلوب `b)` — إمتى $v_2(t)$ بيعدي على الصفر؟",
        body: "بما إن الجهد بادئ موجب ($+8\\text{ V}$) ونازل ناحية $-20\\text{ V}$، لازم يعدي على الصفر الأول قبل ما يوصل لـ $-15\\text{ V}$. ساوينا $0 = 28e^{-500t} - 20$، فطلع $e^{-500t} = \\frac{20}{28} = \\frac{5}{7}$، خدنا $\\ln$ وقسمنا على $-500$ فطلع $t = 0.673\\text{ ms}$ (في مربع على الورقة). ولسه المعادلة صالحة هنا لأن $0\\text{ V}$ جوه $[-15, +15]\\text{ V}$!"
      },
      {
        heading: "2. المطلوب `c)` — هل الـ op-amp هيتشبع (saturate)؟",
        body: "الورقة مجاوبة **`yes, because v_2(∞) = -20 < -V_cc`** وعاملة سهم من تحت $V_{cc}$ كاتبة **`-15`**. ليه بصينا على $v_2(\\infty)$؟ لأن الـ exponential نازلة بشكل متواصل من $+8$ لـ $-20$، وبما إن $-20$ بره حدود التغذية $[-15, +15]$ يبقى أكيد هيخبط في الـ $-15\\text{ V}$!"
      },
      {
        heading: "3. `@ what time? => v_2(t) = -15` — حساب زمن الـ saturation",
        body: "حطينا $v_2(t) = -15$: بقت $-15 = 28e^{-500t} - 20$، ودّينا $-20$ الناحية التانية فبقت $5 = 28e^{-500t}$ ومنها $e^{-500t} = \\frac{5}{28}$، وبأخذ $\\ln$ والقسمة على $-500$ طلع $t = 3.45\\text{ ms}$. ليه ينفع نستخدم المعادلة الخطية لحد اللحظة دي؟ لأن الـ negative feedback لسه شغال طبيعي طول ما الخرج لسه ملمسش الـ $-15\\text{ V}$!"
      }
    ],
    watchOuts: [
      "بعد لحظة $t = 3.45\\text{ ms}$ بالظبط المعادلة $28e^{-500t} - 20$ بتبطل تنفع — الخرج بيفضل ثابت أفقي عند $-15\\text{ V}$ (زي ما هتشوف في Simscape في صفحات 13 و14!)."
    ],
    selfCheck: {
      question: "بعد ما الـ op-amp يتشبع عند $t = 3.45\\text{ ms}$، هل طرف `−` هيفضل virtual ground ($V^- = 0$)؟",
      answer: "لأ! بمجرد ما الخرج يثبت عند $-15\\text{ V}$ الـ negative feedback بينقطع، وجهد $V^-$ بيبدأ يطلع فوق الصفر."
    }
  },
  8: {
    title: "MATLAB / Simscape Lab (1/7) — المسار للوصول لـ Electrical Elements",
    summary: "3 لقطات شاشة فوق بعض من Simulink Library Browser بتوريك بداية محاكاة سؤال 5 على Simscape، وبتمشي في المسار `Simscape > Foundation Library > Electrical > Electrical Elements`.",
    givens: "Simulink / Simscape Library Browser.",
    steps: [
      {
        heading: "1. اللقطة اللي فوق (`Simscape`)",
        body: "في الشجرة اللي على الشمال افتح `Simscape`، ومن المربعات اللي على اليمين اختار **`Foundation Library`** (متظلل أزرق). ليه بنستخدم Simscape مش بلوكات Simulink العادية؟ لأن Simscape بيحل دوائر فيزيائية حقيقية بـ KVL و KCL مش مجرد إشارات رياضية!"
      },
      {
        heading: "2. اللقطة اللي في النص (`Simscape/Foundation Library`)",
        body: "من جوه `Foundation Library` افتح **`Electrical`** (متظلل أزرق) عشان ندخل على مكتبة الدوائر الكهربية."
      },
      {
        heading: "3. اللقطة اللي تحت (`Simscape/Foundation Library/Electrical`)",
        body: "هتلاقي 3 فولدرات: `Electrical Elements` و `Electrical Sensors` و `Electrical Sources`. افتح **`Electrical Elements`** (متظلل أزرق) عشان تجيب الـ `Resistor` والـ `Capacitor` والـ `Electrical Reference`."
      }
    ],
    watchOuts: [
      "خد بالك إن `Simscape > Electrical` (اللي هنشوفه في صفحة 11) فولدر مختلف عن `Simscape > Foundation Library > Electrical`. في سؤال 5 هنحتاج الاتنين: العناصر والـ sensors من Foundation، والـ `Finite-Gain Op-Amp` من `Integrated Circuits`!"
    ],
    selfCheck: {
      question: "ليه بنستخدم `Electrical Reference` بدل Simulink Ground العادي؟",
      answer: "عشان خطوط Simscape خطوط فيزيائية (conserving lines) فلازم أي نقطة مرجعية ($0\\text{ V}$) تكون مربوطة بـ `Electrical Reference` بتاع Simscape."
    }
  },
  9: {
    title: "MATLAB / Simscape Lab (2/7) — إضافة `Electrical Reference` وفتح `Electrical Sensors`",
    summary: "الصورة فوق بتعرض عناصر `Electrical Elements` ومظللة `Electrical Reference` (ومعاه `Capacitor` و `Resistor` و `Op-Amp` المثالي). والصورة تحت بترجع خطوة وتفتح `Electrical Sensors`.",
    givens: "Simscape `Foundation Library/Electrical/Electrical Elements`.",
    steps: [
      {
        heading: "1. اللقطة اللي فوق — هات العناصر والـ Ground (وسيب الـ `Op-Amp` المثالي!)",
        body: "من هنا اسحب **`Capacitor`** و **`Resistor`** و **`Electrical Reference`** (متظلل أزرق). ليه لازم `Electrical Reference`؟ عشان أي دايرة Simscape من غير ground مبتشتغلش خالص! وبالمناسبة فيه **`Op-Amp`** هنا برضه بس **مش هنستخدمه في سؤال 5** لأنه ideal ومفيهوش حدود تشبّع $\\pm 15\\text{ V}$!"
      },
      {
        heading: "2. اللقطة اللي تحت — روح لـ `Electrical Sensors`",
        body: "ارجع لمستوى `Simscape/Foundation Library/Electrical` واختار **`Electrical Sensors`** (متظلل أزرق) عشان نقيس الجهد."
      }
    ],
    watchOuts: [
      "لازم كمان تضيف بلوك `Solver Configuration` (صفحة 10) متوصل بأي سلك في الدايرة وإلا Simscape هيديك error ومش هيحل."
    ],
    selfCheck: {
      question: "ليه مينفعش توصل Simulink `Scope` مباشرة على سلك في Simscape؟",
      answer: "عشان سلك Simscape بيشيل متغيرات فيزيائية (جهد وتيار)، إنما الـ `Scope` بيقبل إشارات Simulink رقمية بس — فلازم `Voltage Sensor` ومعاه `PS-Simulink Converter` (صفحة 10)."
    }
  },
  10: {
    title: "MATLAB / Simscape Lab (3/7) — `Voltage Sensor` و `PS-Simulink Converter` و `Solver Configuration`",
    summary: "اللقطة اللي فوق بتختار `Voltage Sensor` من `Electrical Sensors`. واللقطة اللي تحت بتفتح `Simscape/Utilities` ومظللة `PS-Simulink Converter`، وجنبه `Simulink-PS Converter` و `Solver Configuration`.",
    givens: "Simscape `Electrical Sensors` و `Simscape/Utilities`.",
    steps: [
      {
        heading: "1. اللقطة اللي فوق (`Electrical Sensors`) — اختيار `Voltage Sensor`",
        body: "اسحب **`Voltage Sensor`** (متظلل أزرق)، ووصل طرف `+` بنقطة الخرج $v_2$ وطرف `−` بالـ ground (`Electrical Reference`). ليه `Voltage Sensor`؟ لأنه بيشتغل كفولتميتر مثالي مقاومته ما لا نهاية فمبيأثرش على الدايرة."
      },
      {
        heading: "2. اللقطة اللي تحت (`Simscape/Utilities`) — المحولات والـ Solver",
        body: "اسحب **`PS-Simulink Converter`** (متظلل أزرق) عشان يحول إشارة الخرج `V` بتاعة الـ sensor لإشارة Simulink تدخل على الـ `Scope`. وتحته على طول هتلاقي **`Solver Configuration`** (`f(x) = 0`) وده لازم يتوصل بأي خط في الدايرة عشان البرنامج يبني معادلات الحل! وكمان **`Simulink-PS Converter`** لو عايز تدخل إشارة `Step` من Simulink."
      }
    ],
    watchOuts: [
      "خد بالك متلخبطش بين الاتنين: `PS-Simulink Converter` للخروج (من الدايرة للـ Scope)، إنما `Simulink-PS Converter` للدخول (من بلوك Step للدايرة)."
    ],
    selfCheck: {
      question: "إيه البلوك الإجباري في `Simscape/Utilities` عشان أي دايرة تشتغل؟",
      answer: "`Solver Configuration` (`f(x) = 0`)، موجود تحت `PS-Simulink Converter` مباشرة في صفحة 10."
    }
  },
  11: {
    title: "MATLAB / Simscape Lab (4/7) — اختيار `Finite-Gain Op-Amp` (عشان حدود $\\pm 15\\text{ V}$)",
    summary: "اللقطة اللي فوق بتفتح مكتبة `Simscape/Electrical` المتخصصة وتختار `Integrated Circuits`. واللقطة اللي تحت بتظلل **`Finite-Gain Op-Amp`** عشان نقدر نظبط `Vmin = -15 V` و `Vmax = +15 V`.",
    givens: "مكتبة `Simscape/Electrical/Integrated Circuits` المتخصصة.",
    steps: [
      {
        heading: "1. اللقطة اللي فوق (`Simscape/Electrical`)",
        body: "ادخل على **`Simscape/Electrical`** (برة `Foundation Library`!) واختار **`Integrated Circuits`** عشان توصل لموديلات الـ op-amp الواقعية."
      },
      {
        heading: "2. اللقطة اللي تحت (`Integrated Circuits`) — اختيار `Finite-Gain Op-Amp`",
        body: "اختار **`Finite-Gain Op-Amp`** (المربع الأزرق). ليه ده بالذات مش الـ `Op-Amp` المثالي بتاع Foundation؟ لأن المثالي ملهوش سقف وبيكمل لـ $-20\\text{ V}$، إنما الـ `Finite-Gain Op-Amp` بيخليك تحدد الـ supply rails بالظبط: `Vmin = -15 V` و `Vmax = +15 V` (زي ما هنظبط في صفحة 13)!"
      }
    ],
    watchOuts: [
      "هتلاقي كمان بلوك `Comparator` و `Band-Limited Op-Amp` في نفس الفولدر لو حبيت تجرب محاكاة سؤال 3!"
    ],
    selfCheck: {
      question: "ليه بنحط `Gain A = 1e12` في إعدادات الـ `Finite-Gain Op-Amp` في صفحة 13؟",
      answer: "عشان الـ gain الكبير جداً ($10^{12}$) يخليه يتصرف كـ ideal op-amp في المنطقة الخطية (virtual short) مع الاحتفاظ بخاصية الـ saturation عند $\\pm 15\\text{ V}$."
    }
  },
  12: {
    title: "MATLAB / Simscape Lab (5/7) — إعدادات المكثف ($0.1\\,\\mu\\text{F}$ و $v_C(0) = 8\\text{ V}$)",
    summary: "لقطة شاشة لنافذة `Block Parameters: Capacitor` متظبطة على سؤال 5: سعة `0.1e-6 F`، ومقاومات طفيلية صفر، وتفعيل `Initial Targets -> Capacitor voltage` بقيمة `8 V` وأولوية `High`.",
    givens: "$C = 0.1\\,\\mu\\text{F}$، $v_C(0) = +8\\text{ V}$ (`Priority = High`).",
    steps: [
      {
        heading: "1. قسم `Main` — مكثف مثالي $0.1\\,\\mu\\text{F}$",
        body: "ظبط `Capacitance = 0.1e-6 F` واختار `Series resistance = 0 Ohm` و `Parallel conductance = 0 1/Ohm`. ليه صفر؟ عشان يطابق الحل النظري المثالي في صفحات 5–7 من غير أي damping زيادة!"
      },
      {
        heading: "2. قسم `Initial Targets` — إجبار الجهد الابتدائي على $8\\text{ V}$",
        body: "علم صح جنب **`Capacitor voltage`**، وحط **`Priority = High`** و **`Value = 8 V`**. ليه الخطوة دي أساسية؟ لأنك لو سبتها فاضية Simscape هيبدأ المكثف بـ $0\\text{ V}$ وهيطلع رسمة غلط تماماً! وتأكد في صفحة 13 إن طرف `+` للمكثف ناحية الخرج $v_2$ وطرف `−` ناحية node ①."
      }
    ],
    watchOuts: [
      "لو ركبت المكثف مقلوب (`+` عند node ① و `−` عند الخرج)، $v_2(0^+)$ هيبدأ من **`-8 V`** بدل **`+8 V`** وهيتشبع في لحظتها تقريباً!"
    ],
    selfCheck: {
      question: "ليه حطينا `Priority = High` للجهد الابتدائي بتاع المكثف؟",
      answer: "عشان نجبر الـ solver بتاع Simscape إنه يحقق $v_C(0) = 8\\text{ V}$ بدقة عند $t = 0$."
    }
  },
  13: {
    title: "MATLAB / Simscape Lab (6/7) — توصيل الدايرة وإعدادات الـ Op-Amp والرسمة الكاملة",
    summary: "فوق باين جزء من دايرة سؤال 5 المتوصلة وجنبها إعدادات `Finite-Gain Op-Amp` (`A = 1e12`، `Rin = 1e6 Ohm`، `Rout = 0 Ohm`، `Vmin = -15 V`، `Vmax = 15 V`). وتحت رسمة الـ Scope الكاملة من $0$ لـ $0.01\\text{ s}$ اللي بتأكد البداية من $+8\\text{ V}$ والقطع مع الصفر قرب $0.67\\text{ ms}$ والثبات عند $-15\\text{ V}$ قرب $3.45\\text{ ms}$.",
    givens: "`A = 1000000000000` ($10^{12}$)، `Rin = 1e6 Ohm`، `Rout = 0 Ohm`، `Vmin = -15 V`، `Vmax = 15 V`. زمن المحاكاة $t \\in [0,\\; 0.01]\\text{ s}$.",
    steps: [
      {
        heading: "1. الدايرة فوق شمال — اتأكد من الأطراف وقطبية المكثف",
        body: "المقاومة $R_1$ داخلة على الطرف `−` اللي فوق، وطرف `+` اللي تحت نازل على الـ ground (`Electrical Reference`). فوق الـ op-amp فيه فرعين feedback: تحت $R_2$ وفوق **`Capacitor`**، ولاحظ إن طرف **`−` بتاع المكثف على الشمال** (عند الـ inverting pin) وطرف **`+` على اليمين** (عند الخرج) عشان يحقق $v_C(0) = +8\\text{ V}$ عند الخرج!"
      },
      {
        heading: "2. نافذة `Block Parameters: Finite-Gain Op-Amp`",
        body: "الإعدادات الظاهرة: **`Gain, A = 1000000000000`** ($10^{12}$)، **`Input resistance, Rin = 1e6 Ohm`** ($1\\text{ M}\\Omega$ عالية جداً عشان $I^- \\approx 0$)، **`Output resistance, Rout = 0 Ohm`**، **`Minimum output, Vmin = -15 V`** و **`Maximum output, Vmax = 15 V`** (نفس الـ rails بتوع سؤال 5)."
      },
      {
        heading: "3. الـ Scope تحت — قراءة الـ 2 traces ($0$ لـ $0.01\\text{ s}$)",
        body: "الرسمة اللي فوق (**الخط الأحمر $v_2(t)$**) بادئة من **`+8 V`** عند $t=0$، بتهبط بشكل exponential، بتقطع محور `0` بعد `0.0005 s` بشوية (حوالي `0.67 ms`)، بتخبط في **`-15 V`** قبل `0.0035 s` بشوية (حوالي `3.45 ms`)، وبتفضل خط أفقي ميت عند **`-15 V`** بدل ما تكمل لـ $-20\\text{ V}$! والرسمة اللي تحت (**الخط الأزرق $v_s(t)$**) ثابتة عند **`+2 V`** طول الوقت."
      }
    ],
    watchOuts: [
      "قيمة `Rin = 1e6 Ohm` (مش $\\infty$ بالظبط) بتعمل فرق تافه جداً أقل من $0.3\\%$ في زمن الـ saturation — ده اللي هنشوفه بالظبط في قراءة المؤشر في صفحة 14!"
    ],
    selfCheck: {
      question: "ليه الخط الأزرق $v_s(t)$ ثابت تماماً عند $+2\\text{ V}$ طول الفترة $[0, 0.01]\\text{ s}$؟",
      answer: "عشان الدخل عبارة عن step $v_s(t) = 2u(t)$ بيفتح عند $t=0$ ويفضل ثابت $+2\\text{ V}$ بعد كده."
    }
  },
  14: {
    title: "MATLAB / Simscape Lab (7/7) — زووم على زاوية الـ Saturation وقراءة المؤشر (`X = 0.00343672`, `Y = -15`)",
    summary: "الصورة اللي فوق عاملة zoom بين $3$ و $3.6\\text{ ms}$ عشان تبين ركبة التشبع الحادة عند $-15\\text{ V}$. والصورة اللي تحت بتظهر الـ Scope الكامل وعليه cursor (Data Tip) مكتوب جواه **`X = 0.00343672` (`3.437 ms`) و `Y = -15`** — متطابق مع الحل النظري $3.4455\\text{ ms}$ بفرق $0.25\\%$ بس!",
    givens: "Zoom في الفترة $[3,\\; 3.6]\\text{ ms}$ وقراءة المؤشر `X 0.00343672` و `Y -15`.",
    steps: [
      {
        heading: "1. الزووم فوق ($t = 3$ لـ $3.6\\text{ ms}$)",
        body: "لما كبرنا المنطقة حوالين الـ saturation، باين بوضوح إن المنحنى الأحمر نازل مباشرة وبيخبط في خط الثبات الأفقي عند **`-15 V`** بعد `3.4 ms` بشوية (بين `3.4` و `3.6`) بزاوية حادة من غير أي تدوير — وده الـ hard clipping الكلاسيكي!"
      },
      {
        heading: "2. الـ Scope الكامل تحت — قراءة مربع المؤشر (Data Tip)",
        body: "بص على المربع الأبيض اللي على المنحنى الأحمر: مكتوب **`X 0.00343672`** ($3.437\\text{ ms}$) و **`Y -15`** ($-15\\text{ V}$). والرسمة الزرقاء تحت عاملة zoom رأسي بين `1` و `3` عشان تتأكد إن الدخل ثابت على **`2 V`** بالظبط. ليه $3.437\\text{ ms}$ بدري شوية عن النظري $3.4455\\text{ ms}$؟ بسبب `Rin = 1 MΩ` اللي حطيناه في صفحة 13 وخطوة الـ solver الرقمي — فرق أقل من $0.3\\%$!"
      }
    ],
    watchOuts: [
      "القراءة الحقيقية المطبوعة جوه مربع المؤشر في الصورة هي **`X = 0.00343672 s` (`3.437 ms`)** مش `3.445 ms` — الفرق البسيط ($8.8\\,\\mu\\text{s}$) جاي من `Rin = 1 MΩ` ودقة خطوة الحل."
    ],
    selfCheck: {
      question: "لو نزلنا `Vmin` لـ `-25 V` المنحنى كان هيعمل إيه بعد $3.44\\text{ ms}$؟",
      answer: "مكانش هيحصله saturation أصلاً — كان هيكمل نزول ناعم مع المعادلة $28e^{-500t} - 20$ لحد ما يستقر عند $V_2(\\infty) = -20\\text{ V}$!"
    }
  }
};
