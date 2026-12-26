window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["sec-filters"] = {
  1: {
    title: "[1] أساسيات الـ Op-Amp: الرمز والأطراف والـ Rails وقانون الـ Open-Loop",
    summary: "أول صفحة مكتوب في البرواز فوق `Active fiters` (غلطة إملائية بدل `filters`)، وبتشرح رمز مثلث الـ op-amp، وطرفين الدخل ($V^+, V^-$)، والخرج ($V_o$)، وخطوط التغذية ($+V_{CC}, -V_{EE}$ أو $-V_{CC}$)، وقانون الـ open-loop: $V_o = A_o(V^+ - V^-)$.",
    givens: "الطرف الـ non-inverting $V^+$، الطرف الـ inverting $V^-$، التغذية الموجبة $+V_{CC}$، التغذية السالبة $-V_{EE}$ (أو $-V_{CC}$)، الـ open-loop gain $A_o$.",
    steps: [
      {
        heading: "1. العنوان فوق ورسمة رمز الـ Op-Amp",
        body: "البرواز اللي فوق مكتوب فيه `Active fiters` (غلطة إملائية بسيطة). تحته `[1] Operational amplifier (OP-Amp)` راسم المثلث المعروف: طرف $+$ فوق ($V^+$)، طرف $-$ تحت ($V^-$)، مكتوب جوه $A_o$، الخرج $V_o$ طالع يمين، وفوق خط التغذية $+V_{CC}$ وتحت $-V_{EE}$."
      },
      {
        heading: "2. التعريفات تحت الرسمة سطر بسطر",
        body: "اقرأ بالترتيب: $V^+$ هو الـ **non-inverting input terminal** (يعني الخرج بيتحرك معاه في نفس الاتجاه)؛ $V^-$ هو الـ **inverting input terminal** (يعني الخرج بيتحرك عكسه)؛ $+V_{CC}$ التغذية الموجبة؛ $-V_{EE}$ (مكتوب جنبها في دايرة `or -V_CC` لما التغذية تكون متماثلة) التغذية السالبة؛ $V_o$ جهد الخرج؛ و $A_o$ هو الـ **open-loop gain** (رقم ضخم جداً، عادة $10^4\\text{–}10^6$، طول ما مفيش feedback)."
      },
      {
        heading: "3. القانون اللي في آخر الصفحة",
        body: "ليه الخرج بيتناسب مع $(V^+ - V^-)$ مش مع طرف واحد بس؟ لأن الـ op-amp أصلاً **differential amplifier** — بيتجاهل الجهد المشترك بين الطرفين وبيكبر **الفرق** بينهم بس مضروباً في $A_o$."
      }
    ],
    watchOuts: [
      "رغم إن الغلاف مكتوب عليه `Active filters`، الصفحات 1–8 بتغطي أساسيات الـ op-amp (المطابقة لـ `Op-Amp (1)` ص 1–19)، وصفحات 9–13 بتحل 3 مسائل active LPF/BPF بس (مفيش Sallen-Key أو BSF في الملف ده — دول في Sec Op-Amp و Lec Op-Amp (2)!).",
      "غلطة إملائية بسيطة في العنوان: `Active fiters` بدل `Active filters`."
    ],
    selfCheck: {
      question: "ليه $V_o$ ماينفعش يعدي $+V_{CC}$ حتى لو حسبت $A_o(V^+ - V^-)$ وطلعت $10{,}000\\text{ V}$؟",
      answer: "عشان الـ transistors اللي جوه مرحلة الخرج بتعمل clip/saturation عند حدود التغذية $+V_{CC}$ و $-V_{EE}$."
    }
  },
  2: {
    title: "منحنى الـ Transfer Characteristics (Linear قصاد Saturation) + مثال محلول",
    summary: "بترسم العلاقة بين $V_o$ و $(V_p - V_n)$ وتفصل منطقة الـ **linear** الحادة عن منطقتين الـ **saturation** المسطحين ($\\pm V_{CC}$)، وتكتب التلات شروط، وتحل مثال جوه برواز (`مثال`) بيبين إن الخرج بيقف عند $+15\\text{ V}$ (`+ve Sat.`).",
    givens: "المثال (`مثال`): $V_{CC} = +15\\text{ V}$, $V_{EE} = -15\\text{ V}$, $A_o = 10{,}000$, $V^+ = 2\\text{ V}$, $V^- = 1\\text{ V}$.",
    steps: [
      {
        heading: "1. الرسمة فوق — Transfer C/Cs ($V_o$ قصاد $V_p - V_n$)",
        body: "المحور الأفقي هو فرق الدخل $(V_p - V_n)$ (نفسه $V^+ - V^-$)، والرأسي هو الخرج $V_o$ ومكتوب فوق على اليمين $-V_{CC} \\le V_o \\le V_{CC}$. في النص، شريحة ضيقة جداً بيطلع فيها $V_o$ خط مستقيم بميل ضخم $A_o$. بعد الخطين المتقطعين ($\\pm V_{CC}/A_o$)، المنحنى بيثبت تماماً عند **`+ve Sat.`** (فوق يمين) و **`-ve Sat.`** (تحت شمال) لأن الـ op-amp مستحيل يطلع جهد أعلى من مصدر التغذية بتاعه!"
      },
      {
        heading: "2. القواعد التلاتة في نص الصفحة",
        body: "الأسهم بتشاور على التلات حالات: (1) `+ve Sat.` لما $A_o(V_p - V_n) > V_{CC} \\Rightarrow V_o = V_{CC}$؛ (2) `-ve Sat.` لما $A_o(V_p - V_n) < -V_{CC} \\Rightarrow V_o = -V_{CC}$؛ (3) `linear` لما $A_o|V_p - V_n| < V_{CC} \\Rightarrow V_o = A_o(V_p - V_n)$."
      },
      {
        heading: "3. المثال تحت (`مثال`) — اتأكد من الـ Saturation!",
        body: "أول حاجة احسب الناتج الخام: $V_o = A(V^+ - V^-) = 10{,}000(2 - 1) = 10{,}000\\text{ V}$. بعدين قارنه بأقصى جهد للتغذية: **`but` max value $V_{CC} = 15$**. وبما إن $10{,}000 > 15$، الخرج بيحصل له clipping عند $V_o = 15\\text{ V}$ (**`+ve Sat.`**)."
      }
    ],
    watchOuts: [
      "من غير negative feedback، عرض منطقة الـ linear صغير جداً ($|V^+ - V^-| < 15/10{,}000 = 1.5\\text{ mV}$)! عشان كده من غير feedback الـ op-amp بيدخل saturation بسهولة (comparator)، إنما الـ amplifiers والـ active filters لازم تستخدم **negative feedback**."
    ],
    selfCheck: {
      question: "لو $V^+ = 2\\text{ V}$ و $V^- = 2.001\\text{ V}$ مع $A_o = 10{,}000$ و rails $\\pm 15\\text{ V}$، يبقى $V_o$ بكام؟",
      answer: "$V_o = 10{,}000(-0.001) = -10\\text{ V}$، وده جوه $[-15, +15]\\text{ V}$ (**Linear region**)."
    }
  },
  3: {
    title: "قواعد الـ Ideal Op-Amp و [1] Inverting Amplifier ($V_o = -\\frac{R_2}{R_1}V_{\\text{in}}$)",
    summary: "النص الفوقاني بيكتب الـ 4 قواعد بتوع الـ **Ideal Op-Amp** ($V^+ = V^-$ و $I^+ = I^- = 0$ و $Z_{\\text{in}} = \\infty$ و $Z_{o/p} = 0$). والنص التحتاني بيستنتج **`[1] Inverting Amplifier`** بـ KCL عند نود `①` (virtual ground).",
    givens: "الطرف $+$ متأرض؛ $V_{\\text{in}}$ داخل عن طريق $R_1$ على نود `①` ($V^-$)؛ مقاومة الـ feedback هي $R_2$ بين نود `①` والخرج $V_o$.",
    steps: [
      {
        heading: "1. النص الفوقاني — ليه قواعد الـ Ideal Op-Amp بتسلم بعض؟",
        body: "أولاً: **$A_o = \\infty$** $\\implies$ بما إن الخرج $V_o$ محدود في الـ linear region، يبقى $V^+ - V^- = V_o/\\infty = 0$، فبنطلع قاعدة الـ **virtual short**: $V^+ = V^-$ (بشرط وجود negative feedback!). ثانياً: **$Z_{\\text{in}} = \\infty$** (مرسومة بين $+$ و $-$ في الرمز الصغير على اليمين) $\\implies$ مفيش تيار يدخل جوه الأطراف: $I^+ = I^- = 0$. ثالثاً: **$Z_{o/p} = 0$** (الخرج كأنه voltage source مثالي فالـ load مش بيهبط جهده)."
      },
      {
        heading: "2. الرسمة تحت — حدد نود ① (Virtual Ground)",
        body: "بما إن الطرف $+$ متوصل بالأرض مباشرة ($V^+ = 0$)، يبقى قاعدة الـ virtual short بتجبر $V^+ = V^- = 0\\text{ V}$ (نود `①` اسمها **virtual ground** — جهدها صفر من غير ما تكون متوصلة بسلك بالأرض!)."
      },
      {
        heading: "3. KCL عند نود ① — استنتاج $V_o = -\\frac{R_2}{R_1}V_{\\text{in}}$",
        body: "امشي مع الأسهم اللي على الرسمة: $I_1$ داخل على نود `①` من الشمال عبر $R_1$، بينما $I^-$ (داخل للـ op-amp) و $I_2$ (ماشي يمين عبر $R_2$) طالعين من نود `①`. يبقى $I_1 = I^- + I_2$. عوض بقانون أوم واشطب $V^- = 0$ (زي الأصفار الصغيرة اللي فوق الشطب في الورقة!): $\\frac{V_{\\text{in}} - 0}{R_1} = 0 + \\frac{0 - V_o}{R_2} \\implies \\frac{V_{\\text{in}}}{R_1} = -\\frac{V_o}{R_2}$. اضرب في $-R_2$ تطلع $V_o = -\\frac{R_2}{R_1}V_{\\text{in}}$."
      }
    ],
    watchOuts: [
      "**إياك** تكتب KCL عند نود الخرج $V_o$! تيار الخرج مجهول لأنه جاي من الـ power rails. دايماً اكتب KCL عند أطراف الدخل ($V^-, V^+$)!"
    ],
    selfCheck: {
      question: "مقاومة الدخل $R_{\\text{in}}$ اللي بيشوفها المصدر $V_{\\text{in}}$ في الـ inverting amplifier بتساوي كام؟",
      answer: "عشان نود $V^-$ هي virtual ground ($0\\text{ V}$)، يبقى $R_{\\text{in}} = R_1$ (مش $\\infty$ — يعني بتعمل loading على المصدر!)."
    }
  },
  4: {
    title: "انقلاب الـ Inverting بزاوية $180^\\circ$ و [2] Non-Inverting Amplifier ($1 + \\frac{R_2}{R_1}$)",
    summary: "النص الفوقاني بيرسم موجة الـ sine المقلوبة $180^\\circ$ بتاعة الـ inverting amp (أقصى قيمة $-V_{\\max}\\frac{R_2}{R_1}$). والنص التحتاني بيشرح **`[2] Non inverting amplifier`** ويستنتج الكسب الموجب $1 + \\frac{R_2}{R_1}$ بـ KCL عند نود `①`.",
    givens: "$V_{\\text{in}}$ داخل مباشرة على $V^+$؛ $R_1$ بين نود `①` ($V^-$) والأرض؛ feedback $R_2$ بين $V_{\\text{out}}$ ونود `①`.",
    steps: [
      {
        heading: "1. الموجتين فوق — ليه علامة السالب معناها $180^\\circ$ phase shift؟",
        body: "لما $V_{\\text{in}}$ تطلع **موجبة** لـ $+V_{\\max}$، علامة السالب في $V_o = -\\frac{R_2}{R_1}V_{\\text{in}}$ بتقلب $V_{\\text{out}}$ **سالبة** لـ $-V_{\\max}\\frac{R_2}{R_1}$ والعكس صحيح. والملاحظة المكتوبة تحتيها: `there is a phase shift of 180° between i/p & o/p`."
      },
      {
        heading: "2. الرسمة تحت — طبق قواعد الـ Ideal على `[2] Non inverting amplifier`",
        body: "هنا $V_{\\text{in}}$ متوصل مباشرة بـ $+$، يبقى $V^+ = V_{\\text{in}}$، وبالـ virtual short **$V^+ = V^- = V_{\\text{in}}$** (مش صفر هنا!). وكمان $I^+ = I^- = 0$ — يعني المصدر مش بيسحب أي تيار ($R_{\\text{in}} = \\infty$!)."
      },
      {
        heading: "3. KCL عند نود ① — لاحظ إن كل الأسهم داخلة!",
        body: "اتبع الأسهم التلاتة على الرسمة: $I_1$ داخل من الأرض عبر $R_1$، و $I_2$ داخل من $V_o$ عبر $R_2$، و $I^-$ داخل على النود (بيساوي $0$). اجمعهم: $I_1 + I_2 + I^- = 0 \\implies \\frac{0 - V^-}{R_1} + \\frac{V_o - V^-}{R_2} + 0 = 0$. عوض $V^- = V_{\\text{in}}$ وفك الكسر: $-\\frac{V_{\\text{in}}}{R_1} + \\frac{V_o}{R_2} - \\frac{V_{\\text{in}}}{R_2} = 0$. هات حدود $V_{\\text{in}}$ يمين واضرب في $R_2$: تطلع **$V_o = V_{\\text{in}}(1 + \\frac{R_2}{R_1})$**."
      }
    ],
    watchOuts: [
      "بعكس الـ inverting amp ($R_{\\text{in}} = R_1$)، الـ non-inverting amplifier مقاومته الداخلية مثالية ($R_{\\text{in}} = \\infty$)، فمبيعملش أي loading على المصدر أو على passive filter قبله!"
    ],
    selfCheck: {
      question: "هل ينفع ideal non-inverting amplifier الكسب بتاعه يبقى أقل من $1$؟",
      answer: "لأ — بما إن $R_1, R_2 \\ge 0$، الكسب $1 + R_2/R_1 \\ge 1$ دايماً (ويساوي $1$ لما تكون buffer: $R_2=0, R_1=\\infty$)."
    }
  },
  5: {
    title: "موجة الـ Non-Inverting، و [3] Buffer، وبداية [4] Summer Amplifier",
    summary: "فوق بيكمل موجة الـ non-inverting المتفقة في الطور. في النص بيشرح **`[3] Buffer / Volt. follower / unity gain amp.`** ($A_v = 1$). وتحت بيجهز معادلة KCL عند نود `①` للـ **`[4] Summer amplifier`** (بـ 3 مداخل).",
    givens: "Buffer: $V_{\\text{in}}$ على $+$ و $V_{\\text{out}}$ مقفول بسلك على $-$. Summer: $V_1, V_2, V_3$ عبر $R_1, R_2, R_3$ لنود `①` ($V^-$)، و feedback $R_F$ لـ $V_{\\text{out}}$، و $+$ متأرض.",
    steps: [
      {
        heading: "1. الموجتين فوق — $0^\\circ$ phase shift في الـ Non-Inverting",
        body: "تكملة الصفحة اللي فاتت: لما $V_{\\text{in}}$ توصل قمة موجبة $V_m$، $V_{o/p}$ بتوصل قمة موجبة في نفس اللحظة بارتفاع $V_m(1 + \\frac{R_2}{R_1})$ — يعني **مفيش انقلاب طور ($0^\\circ$)**."
      },
      {
        heading: "2. في النص — [3] Buffer (Voltage Follower / Unity Gain Amp)",
        body: "لما نقفل $V_{\\text{out}}$ مباشرة على $V^-$ يبقى $V_{\\text{out}} = V^-$. ومع $I^- = I^+ = 0$ و $V^- = V^+ = V_{\\text{in}}$، تطلع $V_{\\text{out}} = V_{\\text{in}}$، يعني الكسب $A_v = 1$. **طب بنستخدمه ليه مادام مبيكبرش؟** عشان **العزل (isolation)**! مقاومته الداخلية $Z_{\\text{in}} = \\infty$ (مبيسحبش تيار من المرحلة الأولى) ومقاومة خرجه $Z_{\\text{out}} = 0$ (فبيغذي المرحلة التانية من غير ما الجهد يقع)، فبنقدر نضرب $H_1(s)\\cdot H_2(s)$ على طول!"
      },
      {
        heading: "3. تحت — إعداد KCL لـ [4] Summer Amplifier",
        body: "التلات فروع ($V_1/R_1, V_2/R_2, V_3/R_3$) بيتجمعوا عند نود `①` ($V^-$). وبما إن $+$ متأرض، يبقى $V^+ = V^- = 0$ و $I^- = I^+ = 0$. KCL (اللي داخل من الشمال = اللي طالع يمين في $R_F$): $\\frac{V_1 - V^-}{R_1} + \\frac{V_2 - V^-}{R_2} + \\frac{V_3 - V^-}{R_3} = \\frac{V^- - V_{\\text{out}}}{R_F}$. (لاحظ علامة `0` الصغيرة اللي جنب $V_1$ دي زحزحة بسيطة والمقصود بيها شطب $V^-$!). التكملة في صفحة 6."
      }
    ],
    watchOuts: [
      "افتكر إن Sheet Op-Amp Q1 (`sec-opamp ص 1`) بيحط نفس الـ `[3] Buffer` (`للعزل`) بين RC LPF و CR HPF عشان التاني مايعملش loading على الأول!",
      "زحزحة قلم بسيطة في السطر الأخير: علامة `0` مرسومة قريبة من $V_1$ والمقصود شطب **$V^-$** مش $V_1$!"
    ],
    selfCheck: {
      question: "ليه لما نغير $V_2$ في الـ inverting summer، التيار اللي جاي من $V_1$ مش بيتأثر؟",
      answer: "عشان نود الـ inverting ثابتة عند virtual ground ($0\\text{ V}$)، وده بيعزل فروع الدخل كلها عن بعض!"
    }
  },
  6: {
    title: "النتيجة النهائية للـ Summer و [5] Difference Amplifier بالـ Superposition",
    summary: "أول سطر بيخلص `[4] Summer`. والباقي بيستنتج **`[5] differente amplifier`** (غلطة إملائية بدل `difference`) باستخدام **Superposition** ($V_1$ لوحده، وبعدين $V_2$ لوحده) ويجمع الاتنين.",
    givens: "Difference amp: $V_1$ عبر $R_1$ على $-$ و feedback $R_F$؛ $V_2$ عبر $R_2$ على $+$ و $R_3$ بين $+$ والأرض.",
    steps: [
      {
        heading: "1. أول سطر فوق — إنهاء الـ Summing Amplifier",
        body: "لما تضرب معادلة KCL بتاعة صفحة 5 في $-R_F$ يطلع مجموع معكوس وموزون: $V_o = -\\left(\\frac{R_F}{R_1}V_1 + \\frac{R_F}{R_2}V_2 + \\frac{R_F}{R_3}V_3\\right)$. ولو المقاومات كلها متساوية بيطلع $-(V_1 + V_2 + V_3)$."
      },
      {
        heading: "2. ليه استخدمنا Superposition في `[5] Difference Amplifier`؟",
        body: "عشان الـ op-amp شغال في الـ **linear** region! لما تطفي مصدر واحد (تأرضه)، الدائرة بتتحول لبلوك **إحنا حليناه خلاص** في صفحتين 3 و 4 — أسرع بكتير من إننا نحل KCL من الأول."
      },
      {
        heading: "3. العمود الشمال — الحالة الأولى: $V_1$ لوحده ($V_2 = 0$)",
        body: "أرض $V_2$. لأن $I^+ = 0$، مفيش تيار هيمشي في $R_2$ أو $R_3$، يبقى $V^+ = 0\\text{ V}$. الدائرة بقت **inverting amp** عادي (صفحة 3)، فـ $V_{\\text{out}_1} = -\\frac{R_F}{R_1}V_1$. (خد بالك: في الورقة مكتوبة بالغلط $V_{\\text{in}}$ بدل $V_1$، بس اتصلحت صح في السطر الأخير!)"
      },
      {
        heading: "4. العمود اليمين — الحالة التانية: $V_2$ لوحده ($V_1 = 0$)",
        body: "أرض $V_1$. دلوقتي الدائرة **non-inverting amp** (صفحة 4) دخله هو $V^+$، يعني $V_{\\text{out}_2} = V^+\\left(1 + \\frac{R_F}{R_1}\\right)$. وبما إن $I^+ = 0$، المقاومتين $R_2$ و $R_3$ بيعملوا **voltage divider** نضيف: $V^+ = V_2\\frac{R_3}{R_3 + R_2}$."
      },
      {
        heading: "5. آخر سطر تحت — اجمع النتيجتين",
        body: "اجمع $V_{\\text{out}_1} + V_{\\text{out}_2}$ (لاحظ الشطب الصغير فوق الحد التاني لكلمة `V_out2`). ولو اتظبطت النسب بحيث $\\frac{R_F}{R_1} = \\frac{R_3}{R_2}$، المعادلة بتتبسط لطرح نقي: $V_{\\text{out}} = \\frac{R_F}{R_1}(V_2 - V_1)$!"
      }
    ],
    watchOuts: [
      "**غلطات كتابية في ص 6:** العنوان مكتوب `differente amplifier`، وفي العمود الشمال كتب $V_{\\text{in}}$ بدل $V_1$ (واتصلحت لـ $V_1$ صح في السطر الأخير تحت!)."
    ],
    selfCheck: {
      question: "إيه شرط المقاومات عشان الـ difference amplifier يشتغل كطرح نقي $K(V_2 - V_1)$؟",
      answer: "نخلي $\\frac{R_F}{R_1} = \\frac{R_3}{R_2}$ (عشان الـ common-mode gain يبقى صفر)."
    }
  },
  7: {
    title: "تأثير الـ Finite Op-Amp Gain ($A$) والـ Output Resistance ($R_o$)",
    summary: "بتحط نموذج غير مثالي جوه non-inverting amp (مصدر تابع $A(V_p - V_n)$ series مع مقاومة خرج $R_o$)، وتستنتج $V_o$ الدقيق، وبعدين تهمل $R_o$ (`بإهمال R_o`) عشان تطلع $V_o = \\frac{K}{1 + K/A}V_s$ حيث $K = 1 + R_1/R_2$.",
    givens: "جوه المثلث: $A(V_p - V_n)$ series مع $R_o$؛ $V_s$ على $+$؛ مقاومة الـ feedback هي $R_1$ ومقاومة الأرض هي $R_2$. خد بالك: $R_1$ و $R_2$ متبدلين مقارنة بصفحة 4!",
    steps: [
      {
        heading: "1. السطر الأول — Voltage Divider للخرج (بوجود $R_o$)",
        body: "بص جوه المثلث: المصدر $A(V_p - V_n)$ بيغذي 3 مقاومات series: $R_o$ و $R_1$ و $R_2$ — عشان $I^- = 0$ مفيش تيار بيتفرع على الطرف $-$! يبقى $V_o$ (اللي على $R_1 + R_2$) هو voltage divider بسيط: $V_o = A(V_p - V_n)\\cdot\\frac{R_1 + R_2}{R_1 + R_2 + R_o}$."
      },
      {
        heading: "2. السطر التاني — عوض $V_p = V_s$ و $V_n = V_o\\frac{R_2}{R_1 + R_2}$",
        body: "لأن $I^- = 0$، $R_1$ و $R_2$ كمان بيعملوا voltage divider من $V_o$ للأرض، يعني $V_n = V_o\\frac{R_2}{R_1 + R_2}$. وخد بالك: **هنا ماينفعش نقول $V_p = V_n$** لأن $A$ مش لا نهائي!"
      },
      {
        heading: "3. السطر التالت — لم كل حدود $V_o$ في الشمال",
        body: "اضرب في $(R_1 + R_2 + R_o)$: $V_o(R_o + R_1 + R_2) = A(R_1 + R_2)V_s - AR_2 V_o$ (لاحظ إن $(R_1 + R_2)$ طارت مع بعضها في حد $V_o$!). هات $-AR_2 V_o$ شمال واقسم عشان تعزل $V_o$: تطلع $V_o = \\frac{A(R_1 + R_2)}{R_o + (R_1 + R_2) + AR_2}V_s$."
      },
      {
        heading: "4. آخر سطرين — `بإهمال R_o` وتعريف $K$",
        body: "حط $R_o = 0$، وبعدين **اقسم البسط والمقام على $AR_2$**. ليه قسمنا على $AR_2$؟ عشان يظهر الكسب المثالي $K = \\frac{R_1 + R_2}{R_2} = 1 + \\frac{R_1}{R_2}$ فوق وتظهر $+1$ تحت: $V_o = \\frac{K}{1 + K/A}V_s$. لما $A \\to \\infty$، $K/A \\to 0$ وبنرجع للقانون المثالي $K$!"
      }
    ],
    watchOuts: [
      "**تحذير تبديل أسماء المقاومات!** في ص 7 (زي `Op-Amp (1)` سلايد 10 / Thomas & Rosa)، مقاومة الـ **feedback** اسمها **$R_1$** ومقاومة الأرض اسمها **$R_2$**، فالكسب المثالي $K = 1 + R_1/R_2$ — عكس تسمية ص 4 ($1 + R_2/R_1$)! دايماً بص على الرسمة قبل ما تعوض."
    ],
    selfCheck: {
      question: "لو الكسب المثالي $K = 100$ والـ open-loop gain $A = 10^4$، يبقى الكسب الفعلي كام؟",
      answer: "$\\frac{100}{1 + 100/10000} = \\frac{100}{1.01} \\approx 99.01$ (خطأ حوالي $1\\%$)."
    }
  },
  8: {
    title: "الـ Transfer Functions العامة للـ Op-Amp في الـ $s$-Domain ($-Z_2/Z_1$ و $1 + Z_2/Z_1$)",
    summary: "بتعمم قوانين المقاومات اللي في ص 3 و 4 لأي بلوكات impedances في الـ $s$-domain ($Z_1(s), Z_2(s)$) عشان نصمم بيها active filters: الـ `[1] inverting` بيدي $-Z_2(s)/Z_1(s)$ والـ `[2] non inverting` بيدي $1 + Z_2(s)/Z_1(s)$.",
    givens: "بلوكات $Z_1(s)$ و $Z_2(s)$ مع **zero initial conditions** حول ideal op-amp.",
    steps: [
      {
        heading: "1. [1] Inverting — بدل $R_1, R_2$ بـ $Z_1(s), Z_2(s)$",
        body: "في الـ Laplace ($s$) domain ومع **zero initial conditions**، المكثفات ($1/sC$) والملفات ($sL$) بتتعامل زي المقاومات بالظبط ($V(s) = Z(s)I(s)$). فنفس إثبات KCL بتاع ص 3 بيدي القانون الذهبي: $T_v = H_v(s) = \\frac{V_2(s)}{V_1(s)} = -\\frac{Z_2(s)}{Z_1(s)}$."
      },
      {
        heading: "2. [2] Non-Inverting — نفس التبديل",
        body: "وبالمثل، لما تحط $Z_1(s)$ بين $-$ والأرض و $Z_2(s)$ كـ feedback (والدخل $V_1$ على $+$)، يطلع $\\frac{V_2}{V_1} = 1 + \\frac{Z_2(s)}{Z_1(s)}$. خلي بالك: لو محتاج **كسب أقل من $1$** (زي تضعيف إشارة في stopband)، استخدم الـ **inverting** لأن $1 + Z_2/Z_1$ عمره ما يقل عن $1$ بمقاومات!"
      }
    ],
    watchOuts: [
      "الاختصارات دي ($-Z_2/Z_1$ و $1 + Z_2/Z_1$) **بتنفع بس لو الـ initial energy بصفر** ($v_C(0)=0, i_L(0)=0$). لو المكثف مشحون في البداية، لازم ترسم مصدر الـ initial condition وتحل KCL عند $V^-$!"
    ],
    selfCheck: {
      question: "لو $Z_1(s) = R_1$ و $Z_2(s) = R_2 \\parallel \\frac{1}{sC}$، قانون $-Z_2/Z_1$ بيطلع نوع filter إيه؟",
      answer: "عند الـ DC ($s=0$)، $Z_2 = R_2$؛ وعند $s\\to\\infty$، $Z_2 \\to 0$ $\\implies$ **Active 1st-Order Inverting Low-Pass Filter**!"
    }
  },
  9: {
    title: "Fig. 10–38 (1/2) — 1st-Order Inverting Active LPF: استنتاج $V_O(s)$",
    summary: "بتحل مطلوب **(a)** من Thomas & Rosa Fig. 10–38 (`Transfer function & node volt. analysis`): بتحسب $Z_F = R_2 \\parallel \\frac{1}{sC}$ وبتحط $V_o(s)$ في الصورة القياسية $\\frac{-1/(R_1C)}{s + 1/(R_2C)}V_s(s)$، وبعدين بتبدأ **(b)** لـ step input $V_s(s) = V_A/s$.",
    givens: "رسمة Fig. 10–38 المطبوعة (ومعادة رسمها على اليمين): inverting op-amp فيه $Z_1 = R_1$ و feedback $Z_F = R_2 \\parallel \\frac{1}{sC}$ بـ zero initial state.",
    steps: [
      {
        heading: "1. مطلوب (a) — حساب $Z_F$ و $Z_1$",
        body: "في الرسمة اللي على اليمين، توازي $R_2$ مع $1/(sC)$ متسمي $Z_F$. ضربهم على جمعهم بيدي $\\frac{R_2/(sC)}{R_2 + 1/(sC)}$، ولما تضرب بسط ومقام في $sC$ تطير الكسور وتبقى $Z_F = \\frac{R_2}{1 + R_2 s C}$. ودخل الدايرة $Z_1 = R_1$."
      },
      {
        heading: "2. مطلوب (a) — عوض في $-Z_F/R_1$ وظبط المقام على $(s + a)$",
        body: "بقانون الـ inverting من ص 8: $H_v(s) = -\\frac{Z_F}{R_1} = \\frac{-R_2}{R_1(1 + R_2 s C)}$. **ليه قسمنا بسط ومقام على $R_2 C$؟** عشان معامل $s$ يبقى **$1$** (الصورة القياسية للـ Laplace $\\frac{K}{s + a}$ عشان تقرا الـ pole $s = -1/(R_2 C)$ مباشرة وتعمل inverse Laplace بسهولة!). وفي البسط $R_2$ بتطير مع $R_2$ فيتبقى $-1/(R_1 C)$."
      },
      {
        heading: "3. مطلوب (b) — عوض بالـ Step Input $v_s(t) = V_A u(t)$",
        body: "تحويل Laplace للـ step قيمته $V_s(s) = \\frac{V_A}{s}$. عوض بيه في مطلوب (a) يطلع $V_o(s) = \\frac{-V_A}{s}\\cdot\\frac{1/(R_1 C)}{s + 1/(R_2 C)}$ — جاهز للـ partial fractions في صفحة 10!"
      }
    ],
    watchOuts: [
      "**أثر مسح بسيط تحت:** الشريط اللي في آخر `page-09.jpg` من تحت ظاهر فيه آخر سطر من صفحة 6 (`V_out = V_out1 + V_out2 = ...`) من تحت الورقة! تجاهله — مسألة Fig. 10–38 بتخلص عند $V_o(s) = \\frac{-V_A}{s}\\frac{1/(R_1 C)}{s + 1/(R_2 C)}$."
    ],
    selfCheck: {
      question: "الـ DC gain بتاع الدائرة دي بدلالة $R_1, R_2$ بيساوي كام؟",
      answer: "عوض $s = 0$: $H_v(0) = -\\frac{1/(R_1 C)}{1/(R_2 C)} = -\\frac{R_2}{R_1}$."
    }
  },
  10: {
    title: "Fig. 10–38 (2/2) — الـ Partial Fractions و $v_o(t)$ وتصميم القيم",
    summary: "بتحط $a = 1/(R_2 C)$ وتعمل partial fractions لـ $\\frac{1}{s(s+a)}$ عشان تطلع $v_o(t) = -\\frac{V_A R_2}{R_1}(1 - e^{-t/(R_2 C)})u(t)$، وبعدين تخلص **(c)** باختيار $R_2 = 100\\text{ k}\\Omega$, $R_1 = 1\\text{ k}\\Omega$, $C = 0.001\\,\\mu\\text{F}$ ($1\\text{ nF}$).",
    givens: "شروط (c): أقصى كسب (DC) $= -100$، والـ pole عند $s = -10\\text{ krad/s}$ ($10^4\\text{ rad/s}$).",
    steps: [
      {
        heading: "1. أول 3 سطور — عرّف $a = 1/(R_2 C)$ واعمل Partial Fractions",
        body: "تسمية $a = \\frac{1}{R_2 C}$ بتبسط الكتابة: $V_o(s) = -\\frac{V_A}{R_1 C}\\left(\\frac{1}{s(s+a)}\\right)$. الكسر اللي جوه الدايرة بيتفك بالـ partial fractions لـ $\\frac{1/a}{s} - \\frac{1/a}{s+a}$."
      },
      {
        heading: "2. السطر 4 و 5 — اختصر $C$ واعمل Inverse Laplace",
        body: "عوض $1/a = R_2 C$: حرف $C$ اللي في البسط **بيطير** مع الـ $C$ اللي في $R_1 C$ (مشطوبين على الورقة!)، ويتبقى الكسب $-\\frac{V_A R_2}{R_1}$. اعمل inverse Laplace: $v_o(t) = -\\frac{V_A R_2}{R_1}\\left(1 - e^{-t/(R_2 C)}\\right)u(t)$. اتأكد بالمنطق: عند $t = 0$ الخرج صفر؛ وعند $t \\to \\infty$ الخرج $-\\frac{V_A R_2}{R_1}$ (كسب الـ DC في $V_A$!)."
      },
      {
        heading: "3. مطلوب (c) — شرط الكسب الأول وبعدين شرط الـ Pole",
        body: "ليه بدأنا بـ **شرط الكسب**؟ لأن $R_2$ موجودة في **الشرطين** (الكسب والـ pole)، بينما $C$ موجودة في الـ pole **بس**! نختار $R_2 = 100\\text{ k}\\Omega \\implies R_1 = 1\\text{ k}\\Omega$ (عشان الكسب $-100$). وبعدين من شرط الـ pole: $C = \\frac{1}{10^5 \\cdot 10^4} = 10^{-9}\\text{ F} = 0.001\\,\\mu\\text{F}$ ($1\\text{ nF}$)."
      }
    ],
    watchOuts: [
      "شرايح المحاضرة 29–33 (`Op-Amp (1)`) فيها مسألتين تصميم زيادة: تصميم $v_2(t) = (1 - e^{-1000t})u(t)$ و non-inverting amp متوصل مع RC divider!"
    ],
    selfCheck: {
      question: "ليه $R_2$ بتتحكم في الكسب الـ DC وكمان في الـ cutoff frequency $\\omega_c = 1/(R_2 C)$ مع بعض؟",
      answer: "عشان في الـ inverting LPF ده، مقاومة الـ feedback $R_2$ بتحدد الكسب ($-R_2/R_1$) وكمان ثابت الزمن ($R_2 C$): فبنختار نسبة $R_2/R_1$ الأول، وبعدين $C$ بتظبط $\\omega_c$!"
    }
  },
  11: {
    title: "Fig. 11–11 — 2nd-Order Inverting Band-Pass Filter ($Z_{\\text{DP}}$ و $T_V(s)$)",
    summary: "بتحل Thomas & Rosa Fig. 11–11: بتحسب $Z_1(s)$ (وهي نفسها الـ driving-point impedance $Z_{\\text{DP}}$!) و $Z_2(s)$ بالـ admittance، وتطلع $T_V(s) = \\frac{-R_2 C_1 s}{(R_1 C_1 s + 1)(R_2 C_2 s + 1)}$، وتجيب $C_1 = 0.05\\,\\mu\\text{F}$ و $C_2 = 0.01\\,\\mu\\text{F}$.",
    givens: "رسمة Fig. 11–11: الدخل series $R_1 + \\frac{1}{C_1 s}$؛ الـ feedback parallel $R_2 \\parallel \\frac{1}{C_2 s}$؛ الـ poles: $p_1 = -1000, p_2 = -5000\\text{ rad/s}$؛ $R_1 = R_2 = 20\\text{ k}\\Omega$.",
    steps: [
      {
        heading: "1. احسب $Z_1(s)$ (وهي نفسها $Z_{\\text{DP}}(s)$!) و $Z_2(s)$",
        body: "فرع الدخل series: $Z_1(s) = R_1 + \\frac{1}{C_1 s} = \\frac{R_1 C_1 s + 1}{C_1 s}$. ولأن نود الـ inverting هي **virtual ground ($0\\text{ V}$)**، المصدر $V_1(s)$ مش بيشوف غير $Z_1(s)$ — يعني $Z_{\\text{DP}}(s) = Z_1(s)$! وفي الـ feedback ($Z_2$) استخدمت الورقة حيلة الـ admittance السريعة: $Z_2 = \\frac{1}{1/R_2 + C_2 s} = \\frac{R_2}{R_2 C_2 s + 1}$."
      },
      {
        heading: "2. كوّن $T_V(s) = -Z_2/Z_1$ (ليه دي Band-Pass Filter؟)",
        body: "اقلب $Z_1$ واضرب في $-Z_2$: $T_V(s) = \\frac{-R_2 C_1 s}{(R_1 C_1 s + 1)(R_2 C_2 s + 1)}$. جرب الأطراف: عند الـ DC ($s=0$)، البسط فيه $s$ فالناتج $0$ ($C_1$ بتمنع الـ DC!)؛ عند $s \\to \\infty$، المقام $s^2$ والبسط $s$ فالناتج $0$ ($C_2$ بتقفل الـ feedback!). يعني بتعدي الترددات **اللي في النص بس** — **Band-Pass Filter**!"
      },
      {
        heading: "3. ساوى الـ poles بـ $-1000$ و $-5000$ وطلع $C_1, C_2$",
        body: "تصفير كل قوس في المقام بيدي الـ poles: $p_1 = -\\frac{1}{R_1 C_1} = -1000$ و $p_2 = -\\frac{1}{R_2 C_2} = -5000$. عوض بـ $R_1 = R_2 = 20\\times 10^3\\,\\Omega$ (الموضحة بالأسهم الصغيرة في الورقة): $C_1 = 0.05\\,\\mu\\text{F}$ و $C_2 = 0.01\\,\\mu\\text{F}$."
      }
    ],
    watchOuts: [
      "**حاجة ناقصة في الورقة ص 11:** السؤال طالب صراحة *'Find the driving-point impedance seen by the voltage source'*. المعيد حسب $Z_1(s) = R_1 + \\frac{1}{C_1 s}$ صح، **بس نسي يكتب عليها إنها $Z_{\\text{DP}}(s) = Z_1(s)$**! إنت ماتنساهاش في الامتحان."
    ],
    selfCheck: {
      question: "لو بدلنا وخلينا $C_1 = 0.01\\,\\mu\\text{F}$ و $C_2 = 0.05\\,\\mu\\text{F}$، هل أماكن الـ poles ($-1000, -5000$) هتفضل زي ما هي؟",
      answer: "آه، الـ poles في المقام مش هتتغير — اللي هيتغير بس هو معامل البسط $-R_2 C_1$ (الـ midband gain هيقل 5 مرات)!"
    }
  },
  12: {
    title: "Fig. 12–7 (1/2) — إثبات إن الدائرة Active Inverting Low-Pass Filter",
    summary: "بتحل مطلوب **(a)** من Thomas & Rosa Fig. 12–7: بتستنتج $T(s) = -\\frac{R_2}{R_1}\\cdot\\frac{1}{R_2 C_2 s + 1}$ وبتختبر $T(0)$ و $T(\\infty)$ عشان تثبت إنها **low-pass filter** (مكتوبة `low pass fitelr` بالغلط!).",
    givens: "رسمة Fig. 12–7: inverting op-amp فيه $Z_1 = R_1$ و feedback $Z_2 = R_2 \\parallel \\frac{1}{C_2 s}$. ومطلوب (b) فوق مقطوع شوية: passband gain $-4$ و cutoff $100\\text{ rad/s}$.",
    steps: [
      {
        heading: "1. حدد نوع الدائرة واكتب $Z_1, Z_2$",
        body: "الدائرة عبارة عن **inverting op-amp** (`* inverting amp.`)، يبقى $T(s) = -\\frac{Z_2}{Z_1}$. الدخل $Z_1 = R_1$. والـ feedback $Z_2$ توازي $R_2$ مع $1/(C_2 s)$ — بالجمع المباشر للـ admittance: $Z_2 = \\frac{1}{1/R_2 + C_2 s} = \\frac{R_2}{R_2 C_2 s + 1}$."
      },
      {
        heading: "2. افصل كسب الـ DC ($-\\frac{R_2}{R_1}$) لوحده",
        body: "اقسم $-Z_2$ على $Z_1$ واسحب $-\\frac{R_2}{R_1}$ بره عشان تفصل **الـ passband gain** ($-R_2/R_1$) عن **جزء التردد** $\\frac{1}{R_2 C_2 s + 1}$ (ومنه بتقرا الـ cutoff frequency فوراً: $\\omega_c = \\frac{1}{R_2 C_2}$!)."
      },
      {
        heading: "3. اختبر $T(0)$ و $T(\\infty)$ عشان تثبت إنها LPF",
        body: "عوض $s = 0$ (DC): $T(0) = -\\frac{R_2}{R_1}$ (الكسب الكامل، عشان $C_2$ open circuit!). عوض $s \\to \\infty$: $T(\\infty) = 0$ (لأن $C_2$ بتعمل short على الـ feedback!). ده بيثبت إنها **1st-order Active Low-Pass Filter**."
      }
    ],
    watchOuts: [
      "غلطة إملائية بسيطة في آخر الصفحة: مكتوب `low pass fitelr` بدل `low pass filter`."
    ],
    selfCheck: {
      question: "ليه الـ active filters بتتجنب استخدام الـ inductors مقارنة بالـ passive RLC filters (Lecture Slide 35)؟",
      answer: "عشان الـ inductors حجمها كبير وتقيلة وغالية وغير مثالية في الترددات المنخفضة (الصوتية)؛ إنما الـ active RC op-amp filters بتديك نفس الـ poles بحجم صغير وكسب $> 1$!"
    }
  },
  13: {
    title: "Fig. 12–7 (2/2) — تصميم LPF ($-4, \\omega_c=100$) + شرايح الـ Active HPF",
    summary: "بتخلص مطلوب **(b)** من Fig. 12–7 (`gain const.`): بتحقق $|T(0)| = R_2/R_1 = 4$ و $\\omega_c = 1/(R_2 C_2) = 100\\text{ rad/s}$، بتختار $R_1 = 10\\text{ k}\\Omega$، وتطلع $R_2 = 40\\text{ k}\\Omega$ و $C_2 = 0.25\\,\\mu\\text{F}$. ومربوطة بشرايح المحاضرة عن **LPF بكسب موجب ($+4$)** و **Active High-Pass Filters**!",
    givens: "$|T(0)| = R_2/R_1 = 4$ (كسب $-4$)، و $\\omega_c = \\frac{1}{R_2 C_2} = 100\\text{ rad/s}$.",
    steps: [
      {
        heading: "1. أول سطرين — اكتب شرطين التصميم",
        body: "من الـ transfer function في ص 12: (1) شرط الكسب $|T(0)| = \\frac{R_2}{R_1} = 4$؛ (2) شرط الـ cutoff frequency: $\\omega_c = \\frac{1}{R_2 C_2} = 100\\text{ rad/s}$ (دي النقطة اللي المقام فيها بيوصل $\\sqrt{2}$، يعني $-3\\text{ dB}$!)."
      },
      {
        heading: "2. آخر سطرين — اختار $R_1$ واحسب $R_2$ و $C_2$",
        body: "عندنا 3 مجاهيل ($R_1, R_2, C_2$) ومعادلتين بس — يبقى **لينا حرية اختيار قيمة واحدة**! بنختار قيمة عملية في النص $R_1 = 10\\text{ k}\\Omega$ عشان ما تسحبش تيار عالي (لو صغيرة) ولا تعمل noise/bias errors (لو كبيرة أوي). يطلع $R_2 = 4(10\\text{ k}) = 40\\text{ k}\\Omega$، وبعدين $C_2 = \\frac{1}{100 \\cdot 40\\times 10^3} = 0.25\\,\\mu\\text{F}$."
      },
      {
        heading: "3. شرايح المحاضرة الإضافية (ص 40–48): Non-Inverting LPF و Active HPF",
        body: "شرايح 40–42 بتشرح إزاي تجيب **كسب موجب $+4$** ($0^\\circ$ phase shift و $R_{\\text{in}} = \\infty$): وصل passive RC LPF على دخل non-inverting op-amp كسبه $1 + R_2/R_1 = 4$. وشرايح 46–48 بتنقل المكثف لفرع **الدخل** ($Z_1 = R_1 + 1/(sC), Z_2 = R_2$) عشان تعمل **Inverting Active High-Pass Filter** بمعادلة $T(s) = -\\frac{R_2}{R_1}\\frac{s}{s + 1/(R_1 C)}$ — لاحظ عند الـ DC المكثف بيقفل الدخل ($T(0) = 0$) وعند التردد العالي بيقصر فيثبت الكسب عند $-R_2/R_1$!"
      }
    ],
    watchOuts: [
      "**تجاهل البقع الخفيفة تحت:** الخطوط الخفيفة جداً في النص التحتاني من `page-13.jpg` دي مجرد طبع خفيف من ضهر الورقة — الحل بيخلص عند $C_2 = 0.25\\,\\mu\\text{F}$.",
      "**شرايح المحاضرة الإضافية (ص 40–48):** قارن بين الـ inverting LPF ($-4$, انقلاب $180^\\circ$) والـ non-inverting LPF ($+4$, $0^\\circ$ و $R_{\\text{in}}$ عالية)، وتدرب على تصميم Active HPF لـ $T(s) = \\frac{-200s}{s + 5000}$!"
    ],
    selfCheck: {
      question: "بقانون الـ Active HPF ($T(s) = -\\frac{R_2}{R_1}\\frac{s}{s + 1/(R_1 C)}$)، لو عايزين نحقق $T(s) = -\\frac{200s}{s + 5000}$ واختارنا $R_1 = 1\\text{ k}\\Omega$، تبقى $R_2$ و $C$ بكام؟",
      answer: "$R_2/R_1 = 200 \\implies R_2 = 200\\text{ k}\\Omega$، ومن $\\frac{1}{R_1 C} = 5000$ تطلع $C = \\frac{1}{(1000)(5000)} = 0.2\\,\\mu\\text{F}$!"
    }
  }
};
