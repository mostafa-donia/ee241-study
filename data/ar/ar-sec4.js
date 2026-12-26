window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["sec4"] = {
  1: {
    title: "الـ Frequency Response والـ Transfer Function H(ω) وجدول العناصر",
    summary: "الصفحة بتعرّف يعني إيه frequency response وإيه تطبيقاته، وبترسم بلوك الـ transfer function $H(\\omega) = Y(\\omega)/X(\\omega)$، وبتحط جدول التحويل المباشر لـ $R$ و $L$ و $C$ بين الـ frequency domain والـ $s$-domain.",
    givens: "",
    steps: [
      {
        heading: "1. الملاحظتين العربي فوق — يعني إيه frequency response وبنستفيد منه في إيه؟",
        body: "أول سطر بيقول إن الـ frequency response هو إزاي سلوك الدايرة بيتغير لما نغير تردد الإشارة الداخلة (مش زي الـ DC اللي فيها $\\omega=0$ ثابت). السطر التاني بيوضح الاستخدام الأساسي: الاتصالات وأنظمة التحكم، وبالذات الـ **filters** عشان نعدّي ترددات إحنا عايزينها ونشيل ترددات مش عايزينها."
      },
      {
        heading: "2. الرسمة اللي في النص — الـ Transfer Function $H(\\omega)$",
        body: "بص على البلوك: داخل عليه $X(\\omega)$ وخارج منه $Y(\\omega)$. **ليه بنكتب $H(\\omega) = Y(\\omega)/X(\\omega)$؟** عشان لما نقسم الـ output على الـ input بنلغي تأثير قيمة مصدر الدخل، فيفضل معاك خاصية الدايرة نفسها بس — نسبة بتتغير مع التردد $\\omega$."
      },
      {
        heading: "3. الجدول اللي تحت — `element | Freq. Domain | S-Domain`",
        body: "الجدول بيحول كل عنصر من Laplace ($s$-domain) للـ sinusoidal steady-state ($j\\omega$-domain) بمجرد ما نحط $s = j\\omega$. **ليه الـ resistor ثابت بينما الـ inductor والـ capacitor بيتغيروا مع $\\omega$؟** لأن الـ resistor بيضيع طاقة ملهاش دعوة بالتردد، إنما الـ inductor بيقاوم التغير السريع ($j\\omega L$ بتكبر مع التردد) والـ capacitor بيعدّي التغير السريع أسهل ($1/(j\\omega C)$ بتصغر مع التردد)."
      }
    ],
    watchOuts: [
      "التعويض المباشر $s = j\\omega$ بيشتغل لما الـ initial conditions تكون بصفر وكل الـ poles في النص الشمال من الـ $s$-plane."
    ],
    selfCheck: {
      question: "إيه هما الـ 4 أنواع للـ transfer function $H(\\omega)$ اللي جم في المحاضرة (Slide 8)؟",
      answer: "Voltage gain $\\mathbf{V}_o/\\mathbf{V}_i$، Current gain $\\mathbf{I}_o/\\mathbf{I}_i$، Transfer impedance $\\mathbf{V}_o/\\mathbf{I}_i$، و Transfer admittance $\\mathbf{I}_o/\\mathbf{V}_i$."
    }
  },
  2: {
    title: "الـ Passive Filters — الأربعة أنواع (الـ Ideal قصاد الـ Actual)",
    summary: "بتعرّف الـ passive filters (مكونة من $R, L, C$ بس) وبترسم الأربع أنواع: Low-Pass و High-Pass (الـ ideal والـ actual مع مستوى $1/\\sqrt{2}$ عند $\\omega_c$)، وبعدهم الـ Band-Pass والـ Band-Stop الـ ideal.",
    givens: "عناصر passive فقط ($R, L, C$ — مفيش op-amps ولا مصدر طاقة خارجي، فـ $|H(\\omega)|_{\\max} \\le 1$).",
    steps: [
      {
        heading: "1. العنوان فوق — `Passive filters: Consists only of Passive element R, L, C`",
        body: "عشان مفيش أي عنصر active (زي op-amp) بيزود طاقة من بره، الـ passive filter عمره ما هيطلع gain أكبر من $1$ — وعشان كده أقصى ارتفاع في كل الرسومات مكتوب عنده $1$."
      },
      {
        heading: "2. رسمة [1] — Low Pass Filter (شمال: `Ideal`، يمين: `actual`)",
        body: "الرسمة المظللة على الشمال (الـ ideal) بتعدّي كل الترددات من $0$ لـ $\\omega_c$ بكسب $1$ وبتقطع فجأة لصفر بعد $\\omega_c$. في الحقيقة مفيش دايرة $RLC$ بتقطع عمودي كده، فعلى اليمين الـ **actual** بيبدأ من $1$ وينزل بنعومة وبيعدّي على **$\\frac{1}{\\sqrt{2}}$** عند $\\omega_c$. **ليه $\\frac{1}{\\sqrt{2}}$ بالذات؟** لأن الـ power متناسبة مع $|H|^2$، و $(1/\\sqrt{2})^2 = 1/2$ (يعني نص الـ power، أو $-3\\text{ dB}$)."
      },
      {
        heading: "3. رسمة [2] — High Pass Filter (شمال: `Ideal`، يمين: actual)",
        body: "عكس الـ LPF بالظبط: الـ **Ideal** بيمنع أي تردد تحت $\\omega_c$ وبيعدّي كل اللي فوق $\\omega_c$. والـ **actual** على اليمين بيبدأ من $0$ (بيقطع الـ DC)، وبيطلع بنعومة يعدّي على $\\frac{1}{\\sqrt{2}}$ عند $\\omega_c$، ويثبت ناحية الـ $1$ لما $\\omega \\to \\infty$."
      },
      {
        heading: "4. رسمتي [3] و [4] — Band Pass و Band Stop (Ideal)",
        body: "في **[3] Band Pass** الفلتر بيعدّي الترددات اللي جوّه الـ band المظلل $[\\omega_1, \\omega_2]$ بس (gain = $1$) وبيمنع اللي قبله واللي بعده. وفي **[4] Band Stop** (أو notch) العكس: بيمنع الترددات اللي جوّه $[\\omega_1, \\omega_2]$ (gain = $0$) وبيعدّي القليل جداً والعالي جداً."
      }
    ],
    watchOuts: [
      "الحتة الصغيرة المقطوعة فوق على اليمين `* Ser` دي مجرد طرف صفحة تانية ظهرت في الـ scan ومش تبع العنوان.",
      "صح إن $|H(\\omega)| \\le 1$ في الـ passive filter ككل، بس جوّه دايرة series RLC عند الـ resonance ممكن جهد $V_L$ أو $V_C$ لوحده يكبر عن جهد المصدر بمقدار $Q$!"
    ],
    selfCheck: {
      question: "ليه عند الـ cutoff frequency $\\omega_c$ القيمة $|H(\\omega_c)| = 1/\\sqrt{2}$ بتتسمى half-power point؟",
      answer: "عشان الـ power بتتناسب مع مربع الماجنتيود $|H|^2$، و $(1/\\sqrt{2})^2 = 1/2$ يعني نص أقصى power ($-3.01\\text{ dB}$)."
    }
  },
  3: {
    title: "جدول تصنيف الفلاتر السريع: $H(0)$ و $H(\\infty)$ و $H(\\omega_c\\text{ or }\\omega_0)$",
    summary: "أهم جدول للمراجعة السريعة في الامتحان: بيحدد نوع أي passive filter فوراً من قيمته عند $\\omega = 0$ وعند $\\omega \\to \\infty$ وعند التردد المميز ($\\omega_c$ أو $\\omega_0$).",
    givens: "",
    steps: [
      {
        heading: "1. ليه عمودين $H(0)$ و $H(\\infty)$ كفاية تعرف منهم نوع أي فلتر في ثواني؟",
        body: "بدل ما تقعد تفك معادلات كتير الأول، جرّب الدايرة عند الطرفين: عند الـ DC ($\\omega = 0$) أي **inductor** بيبقى **short circuit** وأي **capacitor** بيبقى **open circuit**. وعند $\\omega \\to \\infty$ العكس: الـ **inductor** بيبقى **open** والـ **capacitor** بيبقى **short**. كل نوع من الأربعة ليه زوج أرقام مميز لوحده!"
      },
      {
        heading: "2. أول صفين — Low Pass `(1, 0, 1/√2)` و High Pass `(0, 1, 1/√2)`",
        body: "بص في أول صف: الـ **Low Pass** بيدي $H(0)=1$ (يعدّي DC) و $H(\\infty)=0$ (يقطع العالي)، وعند الـ cutoff $\\omega_c$ بيكون $1/\\sqrt{2}$. والـ **High Pass** عكسه: $H(0)=0$ و $H(\\infty)=1$، وعند $\\omega_c$ بيكون $1/\\sqrt{2}$."
      },
      {
        heading: "3. آخر صفين — Band Pass `(0, 0, 1)` و Band Stop `(1, 1, 0)`",
        body: "الـ **Band Pass** بيقفل الطرفين ($0, 0$) وبيطلع **قمة** $H(\\omega_0) = 1$ عند التردد الأوسط $\\omega_0$. والـ **Band Stop** بيعدّي الطرفين ($1, 1$) وبينزل **لصفر** $H(\\omega_0) = 0$ عند $\\omega_0$. وعشان كده رأس العمود الأخير مكتوب فيه $H(\\omega_c)$ or $H(\\omega_0)$: $\\omega_c$ لـ LPF/HPF، و $\\omega_0$ لـ BPF/BSF."
      }
    ],
    watchOuts: [
      "الجدول ده على افتراض إن أقصى gain في الفلتر $1$. لو الدايرة فيها voltage divider ثابت، الـ `1` هتبقى النسبة دي $K < 1$ (والـ $1/\\sqrt{2}$ هتبقى $K/\\sqrt{2}$)."
    ],
    selfCheck: {
      question: "لو دايرة passive طلعت $|H(0)| = 1$ و $|H(\\infty)| = 1$، يبقى نوع الفلتر إيه وبيحصل إيه عند $\\omega_0$؟",
      answer: "Band-Stop (أو Notch) Filter، وفي الحالة الـ ideal بيكون $|H(\\omega_0)| = 0$ عند الـ resonance."
    }
  },
  4: {
    title: "Series Resonance — حساب الـ Impedance $Z(\\omega)$ والـ Resonant Frequency $\\omega_0$",
    summary: "بترسم دايرة series RLC بمصدر جهد $V_m\\angle\\phi$، وبتكتب $Z(\\omega)$ في الصورة المركبة، وبتحط شرط الـ resonance $\\text{Im}(Z)=0$ عشان تطلع $\\omega_0 = 1/\\sqrt{LC}$ و $f_0 = 1/(2\\pi\\sqrt{LC})$.",
    givens: "مصدر voltage متردد $V_m\\angle\\phi$ متوصل series مع $R$ و $L$ و $C$.",
    steps: [
      {
        heading: "1. الرسمة فوق على اليمين والملاحظة العربي (`يحدث الرنين عندما X_L = X_C`)",
        body: "التلات عناصر $R, L, C$ متوصلين في loop واحد (series). **ليه هنا بنجمع الـ impedance $Z$ مش الـ admittance $Y$؟** عشان العناصر المتوصلة series بيمشي فيها نفس التيار، فالـ $Z$ الكلية هي مجموعهم على طول. والملاحظة العربي بتلخّص الفكرة: لما $X_L = X_C$ بيلغوا بعض والدايرة بتتصرف كأنها $R$ بس."
      },
      {
        heading: "2. تاني سطر تحت `From the Circuit` — ليه الإشارة قلبت ناقص؟",
        body: "السطر الأول فيه $+\\frac{1}{j\\omega C}$، وتاني سطر بقى $j(\\omega L - \\frac{1}{\\omega C})$. **ليه الزائد قلبت ناقص؟** لأن $\\frac{1}{j} = -j$ (اضرب فوق وتحت في $-j$ هتلاقي $j^2 = -1$). لما جمعنا التخيليين جوه قوس واحد بان واضح إن الـ inductor والـ capacitor بيعاكسوا بعض في الـ phase."
      },
      {
        heading: "3. جزء `@ Resonance` — تصفير التخيلي وطلع $\\omega_0$ و $f_0$",
        body: "المربع المكتوب فيه `Img(Z) = 0` معناه إن $|X_L| = |X_C|$، يعني $\\omega_0 L = \\frac{1}{\\omega_0 C}$. اضرب الطرفين في $\\omega_0$ واقسم على $L$ تطلع $\\omega_0^2 = \\frac{1}{LC}$، وخد الجذر الموجب تطلع $\\omega_0 = \\frac{1}{\\sqrt{LC}}\\text{ rad/s}$. ولأن $\\omega_0 = 2\\pi f_0$، اقسم على $2\\pi$ تجيب $f_0$ بالـ Hz."
      }
    ],
    watchOuts: [
      "دايماً ركّز في السؤال هو طالب $\\omega_0$ (rad/s) ولا $f_0$ (Hz) — نسيان الـ $2\\pi$ غلطة متكررة جداً في الامتحان!"
    ],
    selfCheck: {
      question: "عند الـ resonance $\\omega = \\omega_0$، زاوية الـ phase بين جهد المصدر $\\mathbf{V}$ والتيار $\\mathbf{I}$ بتكون كام؟",
      answer: "$0^\\circ$ (يعني unity power factor $\\cos\\phi = 1$)، لأن $Z = R$ حقيقية بالكامل."
    }
  },
  5: {
    title: "منحنيات الـ Series Resonance ($|Z|, X, |I|$) والـ Bandwidth والـ Half-Power",
    summary: "بترسم $|Z|$ و $X_L, X_C$ مع التردد $\\omega$، وبعدين منحنى الجرس لتيار $|I|$، وبتحدد خصائص الدايرة عند $\\omega_0$، وبتعرّف الـ Bandwidth ونقطتين الـ half-power.",
    givens: "دايرة series RLC بمصدر peak voltage $V_m$ وأقصى تيار $I_m = V_m/R$.",
    steps: [
      {
        heading: "1. الرسمتين اللي فوق — $|Z|$ على الشمال و $X_L, X_C$ على اليمين",
        body: "بص في الرسمة اللي فوق يمين: خط $X_L = \\omega L$ طالع طردياً، ومنحنى $X_C = 1/(\\omega C)$ نازل عكسياً، وبيتقاطعوا عند $\\omega_0$ (`X_L = X_C`). عشان كده في الرسمة اللي فوق شمال، $|Z|$ بتنزل لأقل قيمة ليها $R$ عند $\\omega_0$. **ليه الجزء الشمال مكتوب Capacitive واليمين Inductive؟** لأن قبل $\\omega_0$ بتكون $X_C > X_L$ فالـ capacitor هو المسيطر، وبعد $\\omega_0$ بتكون $X_L > X_C$ فالـ inductor هو المسيطر."
      },
      {
        heading: "2. الخواص التلاتة `@ ω = ω_0` (① و ② و ③)",
        body: "طالما التخيلي اتلغى: ① $Z = R$ (أقل impedance ممكنة)، ② $I = V_m/R$ (وده **أقصى تيار** زي ما الملاحظة العربي كاتبة: `ويكون اقصى تيار لان المعاوقه قلت`)، ③ الـ power factor بيكون $\\cos\\phi = 1$ عشان الزاوية بصفر."
      },
      {
        heading: "3. الرسمة اللي تحت والملاحظة العربي — `Band width` ومستوى `I_m/√2`",
        body: "منحنى الجرس بتاع $|I|$ بيوصل لأقصى قيمة $I_m = V_m/R$ عند $\\omega_0$. الملاحظة العربي بتعرّف الـ BW إنه مدى الترددات اللي عندها قيمة الموجة بتساوي $\\text{Max}/\\sqrt{2}$ أو أعلى. النقطتين اللي بيقطعوا المستوى ده هما $\\omega_1$ و $\\omega_2$، ويبقى $BW = \\omega_2 - \\omega_1$ بالـ rad/s أو $f_2 - f_1$ بالـ Hz."
      },
      {
        heading: "4. آخر سطرين — نقط الـ half-power وليه فيه نص `1/2` في معادلة الـ Power؟",
        body: "عند $\\omega_1$ و $\\omega_2$ التيار بيقل لـ $I_m/\\sqrt{2}$ فالـ power بتقع للنص: $P_{\\omega_1,\\omega_2} = \\frac{1}{2}P_{\\omega_0}$. **ليه آخر سطر مكتوب $\\frac{1}{2}I_m^2 R$ مش $I_m^2 R$؟** لأن الـ average power بتتحسب بقيمة الـ **RMS** ($I_{\\text{rms}} = I_m/\\sqrt{2}$)، ولما نربع $1/\\sqrt{2}$ بتطلع لنا النص $\\frac{1}{2}$!"
      }
    ],
    watchOuts: [
      "خد بالك دايماً هل المصدر مدّيك الـ peak $V_m$ (زي $20\\sin\\omega t$) ولا الـ RMS! لو peak يبقى لازم تحط الـ $\\frac{1}{2}$ في معادلة الـ power."
    ],
    selfCheck: {
      question: "لو دايرة series RLC فيها $V_m = 20\\text{ V}$ و $R = 2\\,\\Omega$، الـ power عند $\\omega_0$ وعند $\\omega_1$ بكام؟",
      answer: "$P(\\omega_0) = \\frac{20^2}{2(2)} = 100\\text{ W}$؛ وعند $\\omega_1$ تبقى نصها: $P(\\omega_1) = 50\\text{ W}$."
    }
  },
  6: {
    title: "ترددات القطع $\\omega_1, \\omega_2$ في الـ Series ومعامل الجودة Quality Factor $Q$",
    summary: "بتوضح الـ $\\frac{1}{2}\\cdot\\frac{1}{2}$ بتاعة الـ half-power، وبتطلع القوانين المضبوطة لـ $\\omega_1$ و $\\omega_2$ من $Z=\\sqrt{2}R$، وبتقول إن $\\omega_0 = \\sqrt{\\omega_1\\omega_2}$، وبتعرّف الـ Quality Factor $Q$ وعلاقته العكسية بالـ $BW$.",
    givens: "عند $\\omega_1, \\omega_2$: $I = I_m/\\sqrt{2} \\iff |Z| = \\sqrt{2}R$.",
    steps: [
      {
        heading: "1. السطرين فوق — ليه فيه نصّين `1/2 × 1/2` عند $\\omega_1$ و $\\omega_2$؟",
        body: "الصفحة كاتبة $P = \\frac{1}{2}\\cdot\\frac{1}{2}I_m^2 R = \\frac{1}{2}\\cdot\\frac{1}{2}V_m^2/R$. أول نص عشان بنحول من peak لـ RMS ($I_{\\text{rms}}^2 = \\frac{1}{2}I_m^2$)، وتاني نص عشان إحنا عند نقطة **half-power** التيار فيها قل على $\\sqrt{2}$ (ومربع $1/\\sqrt{2}$ هو النص التاني)."
      },
      {
        heading: "2. المعادلة اللي في النص — من $Z = \\sqrt{2}R$ لحد $\\omega_1$ و $\\omega_2$",
        body: "**ليه حطينا $Z = \\sqrt{2}R$؟** عشان التيار يبقى $I_m/\\sqrt{2}$ لازم المعاوقة تزيد $\\sqrt{2}$ مرة. لما نربع الطرفين تطلع $\\omega L - \\frac{1}{\\omega C} = \\mp R$. حل المعادلتين التربيعيتين (وناخد الحلول الموجبة) بيدينا $\\omega_1$ (فيها **$-R/(2L)$**) و $\\omega_2$ (فيها **$+R/(2L)$**). لاحظ إن طرحهم بيطير الجذر ويطلع $BW = R/L$، وضربهم بيطلع إن $\\omega_0 = \\sqrt{\\omega_1\\omega_2}$ (geometric mean مش average عادي!)."
      },
      {
        heading: "3. الجزء اللي تحت — `Quality Factor (Q)` (`مقياس لمعامل جودة الإشارة`)",
        body: "الـ $Q$ بيقيس قد إيه قمة الـ resonance **حادّة** (selectivity). **ليه $Q \\propto 1/BW$؟** عشان $Q = \\omega_0/BW = \\omega_0 L/R$، فكل ما $R$ تصغر الـ $BW$ يضيق والـ $Q$ يعلى والمنحنى يبقى رفيع جداً ومحدد حوالين $\\omega_0$. (والصيغة التانية $1/(\\omega_0 RC)$ بتيجي لأن $\\omega_0 L = 1/(\\omega_0 C)$ عند الـ resonance.)"
      }
    ],
    watchOuts: [
      "**غلطة في سلايد المحاضرة (Slide 49):** السلايد بدّلت إشارات $\\frac{R}{2L}$ بالغلط بين $\\omega_1$ و $\\omega_2$. **صفحة 6 في السكشن هنا هي الصح**: السالب مع $\\omega_1$ والموجب مع $\\omega_2$!"
    ],
    selfCheck: {
      question: "في دايرة series RLC، لو ضاعفنا قيمة $R$ وثبّتنا $L$ و $C$، هيحصل إيه لـ $\\omega_0$ و $BW$ و $Q$؟",
      answer: "$\\omega_0 = 1/\\sqrt{LC}$ مش هتتغير، $BW = R/L$ هتتضاعف، و $Q = \\omega_0/BW$ هتقل للنص (المنحنى هيوسع)."
    }
  },
  7: {
    title: "تقريب الـ High-$Q$ ($Q \\ge 10$) ومقدمة الـ Parallel Resonance (الـ Admittance $Y$)",
    summary: "بتدّي القانون المختصر لـ $\\omega_1, \\omega_2$ لما $Q \\ge 10$، وبعدين بتدخل في الـ **Parallel Resonance**: دايرة $R \\parallel L \\parallel C$ متغذية بمصدر تيار، بتجمع الـ admittance $Y$ وبتصفر التخيلي عشان تطلع $\\omega_0 = 1/\\sqrt{LC}$.",
    givens: "فوق: أي دايرة RLC فيها $Q \\ge 10$. تحت: مصدر تيار $I_m\\angle\\phi$ بيغذي $R \\parallel L \\parallel C$.",
    steps: [
      {
        heading: "1. الجزء اللي فوق — قانون التقريب `if Q ≥ 10`",
        body: "بص على الجملة العربي جنب المعادلات: `لان الكيرف يكون متماثل حول ω_0`. لما $Q \\ge 10$، الحد $\\frac{R^2}{4L^2}$ جوه الجذر بيبقى صغير جداً مقارنة بـ $\\frac{1}{LC}$، فالجذر كله بيقرب لـ $\\omega_0$ وتبقى $\\omega_{1,2} \\approx \\omega_0 \\mp BW/2$ من غير ما تحتاج قانون الجذر الطويل!"
      },
      {
        heading: "2. الرسمة في النص و `Y_total` — ليه هنا جمعنا $Y$ مش $Z$؟",
        body: "هنا العناصر $R, L, C$ متوصلين **parallel** (بيشاركوا نفس الـ voltage). **ليه استخدمنا الـ admittance $Y = 1/Z$ بدل $Z$؟** عشان في الـ parallel بنجمع الـ $Y$ بتاعة كل فرع مباشرة من غير كسور معقدة: $Y_1 = 1/R$ و $Y_2 = 1/(j\\omega L)$ و $Y_3 = \\frac{1}{1/(j\\omega C)} = j\\omega C$."
      },
      {
        heading: "3. تجميع التخيلي و `@ Resonance: Img(Y) = 0`",
        body: "حولنا $1/(j\\omega L)$ لـ $-j/(\\omega L)$ وجمعنا التخيليين مع بعض: $j(\\omega C - \\frac{1}{\\omega L})$. لما نساوي التخيلي بالصفر تطلع $\\omega_0 C = \\frac{1}{\\omega_0 L}$، ومنها نفس $\\omega_0 = 1/\\sqrt{LC}$ و $f_0 = 1/(2\\pi\\sqrt{LC})$ بتاعة الـ series (ده بس لما يكونوا $R, L, C$ parallel صريح)."
      }
    ],
    watchOuts: [
      "احفظ التناظر (duality) بين الـ Series والـ Parallel: $R \\leftrightarrow 1/R$، $L \\leftrightarrow C$، $Z \\leftrightarrow Y$، و $V \\leftrightarrow I$.",
      "خلي بالك: $\\omega_0 = 1/\\sqrt{LC}$ متنفعش لو فيه مقاومة جوه فرع الملف أو المكثف (زي مسألة 3 و 4 في صفحة 11) — ساعتها لازم تكتب $Y(\\omega)$ كاملة وتصفر التخيلي!"
    ],
    selfCheck: {
      question: "عند الـ parallel resonance $\\omega = \\omega_0$، المعاوقة المكافئة للفرعين $L \\parallel C$ لوحدهم بتساوي كام؟",
      answer: "ما لا نهاية (open circuit)، عشان $Y_{LC}(\\omega_0) = 0$، فتيار المصدر $I_m$ كله بيعدّي في $R$ بس!"
    }
  },
  8: {
    title: "الـ Parallel Resonance: الـ $BW$ والـ $Q$ وتصحيح غلطة إشارة $\\omega_1$",
    summary: "بتكمّل خواص الـ parallel resonance ($Y=1/R, Z=R, \\cos\\phi=1$)، ومنحنى الجهد $|V|$، و $BW = 1/(RC)$، و $Q = \\omega_0 RC = R/(\\omega_0 L)$، مع تنبيه على **غلطة إشارة خطيرة** في $\\omega_1$ المكتوبة بالخط.",
    givens: "دايرة parallel $R \\parallel L \\parallel C$ متغذية بمصدر تيار $I_m\\angle\\phi$.",
    steps: [
      {
        heading: "1. السطور اللي فوق — `@ Resonance ω = ω_0`",
        body: "لما التخيلي في $Y$ يبقى بصفر، الـ admittance بتنزل لـ **أقل** قيمة $Y = 1/R$، وبالتالي الـ impedance بتطلع لـ **أعلى** قيمة $Z = 1/Y = R$ (عكس الـ series اللي فيها $Z$ كانت أقل ما يمكن!)، والـ power factor $\\cos\\phi = 1$."
      },
      {
        heading: "2. الرسمة في النص — منحنى `V` مع `ω` والـ Bandwidth",
        body: "عشان المصدر هنا مصدر تيار $I_m$، الجهد $V = I_m/|Y|$ بيوصل لأعلى قمة $V_m = I_m R$ عند $\\omega_0$. عند $\\omega_1$ و $\\omega_2$ الجهد بيقل لـ $V_m/\\sqrt{2}$، والـ power بتنزل لنص أقصى قيمة ($P_{\\omega_1,\\omega_2} = \\frac{1}{2}P(\\omega_0)$)."
      },
      {
        heading: "3. قوانين $\\omega_1$ و $\\omega_2$ المضبوطة (انتبه لغلطة إشارة $\\omega_1$!) و `BW = 1/(RC)`",
        body: "بالمقارنة مع الـ series، الفرق $\\omega_2 - \\omega_1$ بيدينا المربع المهم $BW = \\frac{1}{RC}$. **خد بالك جداً:** الصورة كاتبة $\\omega_1 = \\frac{1}{2RC} - \\sqrt{\\cdots}$ وده هيطلع رقم **سالب** مستحيل فيزيائياً! الصح السالب برّه قبل $\\frac{1}{2RC}$ والموجب قبل الجذر (زي ما في سلايد 64)."
      },
      {
        heading: "4. المربع اللي تحت `Quality factor` وتقريب `Q ≥ 10`",
        body: "اقسم $\\omega_0$ على $B = 1/(RC)$ تطلع $Q = \\omega_0 RC$، وباستخدام $\\omega_0^2 LC = 1$ بتطلع الصيغة التانية $Q = R/(\\omega_0 L)$. لاحظ هنا الـ **$R$ فوق في البسط** (عكس الـ series): كل ما المقاومة المتوازية تكبر بتسحب تيار أقل والـ resonance يبقى أحدّ. ولما $Q \\ge 10$ استخدم نفس التقريب $\\omega_{1,2} \\approx \\omega_0 \\mp BW/2$."
      }
    ],
    watchOuts: [
      "**غلطة خطيرة في صفحة 8 (إشارة $\\omega_1$):** الورق كاتب $\\omega_1 = \\frac{1}{2RC} - \\sqrt{\\frac{1}{4R^2C^2} + \\frac{1}{LC}}$. لأن الجذر أكبر من $\\frac{1}{2RC}$، الطرح ده هيخلي $\\omega_1 < 0$ وكمان $\\omega_2 - \\omega_1$ مش هتساوي $1/(RC)$! الصح زي ما في **Lecture Slide 64**: **$\\omega_1 = -\\frac{1}{2RC} + \\sqrt{\\frac{1}{4R^2C^2} + \\frac{1}{LC}}$**."
    ],
    selfCheck: {
      question: "قارن تأثير زيادة $R$ على $Q$ و $BW$ بين الـ Series RLC والـ Parallel RLC.",
      answer: "في الـ Series: $BW = R/L$ و $Q = \\omega_0 L/R$ (زيادة $R$ بتكبّر $BW$ وتقلل $Q$). في الـ Parallel: $BW = 1/(RC)$ و $Q = \\omega_0 RC$ (زيادة $R$ بتصغّر $BW$ وتعلي $Q$)."
    }
  },
  9: {
    title: "مسألة 1 — Series RLC Resonance ($2\\,\\Omega, 1\\text{ mH}, 0.4\\,\\mu\\text{F}$)",
    summary: "حل كامل لمسألة الشيت الأولى: بيحسب $\\omega_0 = 50\\text{ krad/s}$، وترددات القطع $\\omega_1 = 49$ و $\\omega_2 = 51\\text{ krad/s}$، و $BW = 2\\text{ krad/s}$، و $Q = 25$، وتيار القمة $10\\text{ A}$ وعند القطع $7.071\\text{ A}$.",
    givens: "دايرة series RLC: $v_s(t) = 20\\sin(\\omega t)\\text{ V}$، $R = 2\\,\\Omega$، $L = 1\\text{ mH} = 10^{-3}\\text{ H}$، $C = 0.4\\,\\mu\\text{F} = 0.4\\times 10^{-6}\\text{ F}$.",
    steps: [
      {
        heading: "1. مطلوب (a) أول سطر — حساب $\\omega_0$",
        body: "حوّل للوحدات الأساسية الأول ($10^{-3}$ و $10^{-6}$). ضربهم $LC = 0.4\\times 10^{-9} = 4\\times 10^{-10}$، جذره $2\\times 10^{-5}$، ومقلوبه يطلع $5\\times 10^4 = 50\\text{ krad/s}$."
      },
      {
        heading: "2. مطلوب (a) باقي السطور — حساب $\\omega_1$ و $\\omega_2$ بالقانون المضبوط",
        body: "نعوض في قانون الـ **series** (سالب مع $\\omega_1$ وموجب مع $\\omega_2$). احسب $\\frac{R}{2L} = \\frac{2}{2\\times 10^{-3}} = 10^3 = 1\\text{ krad/s}$، و $\\frac{1}{LC} = 2500\\times 10^6$. لما ناخد $10^3$ برّه الجذر كله بيبقى بوحدة **krad/s**: $\\sqrt{1+2500} \\approx 50.01$، فـ $\\omega_1 = -1 + 50.01 \\approx 49\\text{ krad/s}$ و $\\omega_2 = +1 + 50.01 \\approx 51\\text{ krad/s}$."
      },
      {
        heading: "3. مطلوب (b) — حساب $BW$ (بطريقتين) و $Q$ والملاحظة العربي",
        body: "سواء طرحت $\\omega_2 - \\omega_1 = 2$ أو قسمت $R/L = 2/10^{-3} = 2$، الاتنين بيدوا **$2\\text{ krad/s}$** (وده check ممتاز في الامتحان!). وبعدها $Q = \\omega_0/BW = 50/2 = 25$. وبما إن $Q = 25 \\ge 10$، الملاحظة العربي بتفكرك إنك كنت تقدر تستخدم التقريب $\\omega_0 \\mp BW/2 = 50 \\mp 1$ وتطلع نفس الـ $49$ والـ $51$!"
      },
      {
        heading: "4. مطلوب (c) — أقصى تيار عند $\\omega_0$ والتيار عند $\\omega_1, \\omega_2$",
        body: "عند $\\omega_0$ المعاوقة بتساوي $R = 2\\,\\Omega$ بس، فـ $I(\\omega_0) = V_m/R = 20/2 = 10\\text{ A}$. وعند $\\omega_1$ و $\\omega_2$ المعاوقة بتضرب في $\\sqrt{2}$، فالتيار بيتقسم على $\\sqrt{2}$: $10/\\sqrt{2} = 7.071\\text{ A}$."
      }
    ],
    watchOuts: [
      "بالظبط على الآلة الحاسبة $\\sqrt{2501} = 50.009999$، يعني $49.01$ و $51.01\\text{ krad/s}$ (قرّبناهم لـ $49$ و $51$).",
      "في آخر سطر مكتوب بالخط، المقام مزحوم شوية؛ افتكر إن المقصود $V_m/(\\sqrt{2}\\,R) = 20/(2\\sqrt{2}) = 7.071\\text{ A}$."
    ],
    selfCheck: {
      question: "لو المقاومة $R$ زادت من $2\\,\\Omega$ لـ $10\\,\\Omega$، هل شرط $Q \\ge 10$ هيفضل متحقق؟",
      answer: "لأ! $BW = R/L = 10/10^{-3} = 10\\text{ krad/s}$، فـ $Q = 50/10 = 5 < 10$ — ساعتها لازم تستخدم قانون الجذر المضبوط!"
    }
  },
  10: {
    title: "مسألة 2 — Parallel RLC Resonance ($8\\text{ k}\\Omega, 0.2\\text{ mH}, 8\\,\\mu\\text{F}$)",
    summary: "حل مسألة 2 لدايرة parallel RLC: بتحسب $\\omega_0 = 25\\text{ krad/s}$، و $Q = 1600$، و $BW = 15.625\\text{ rad/s}$، و $\\omega_1 = 24992$ و $\\omega_2 = 25008\\text{ rad/s}$، والـ power عند الـ resonance ($6.25\\text{ mW}$) وعند القطع ($3.125\\text{ mW}$).",
    givens: "$R = 8\\text{ k}\\Omega$، $L = 0.2\\text{ mH}$، $C = 8\\,\\mu\\text{F}$؛ الرسمة عليها `10 sin(ωt)` وسهم `i →` (بص على التنبيه المهم تحت!).",
    steps: [
      {
        heading: "1. مطلوب (a) — حساب $\\omega_0$ و $Q$ و $BW$ (بقوانين الـ parallel!)",
        body: "عشان العناصر **parallel**، استخدم قانون $Q = \\frac{R}{\\omega_0 L}$ (مش $\\omega_0 L/R$!). الأول $\\omega_0 = 1/\\sqrt{1.6\\times 10^{-9}} = 25\\text{ krad/s}$. بعدين $\\omega_0 L = 25000\\times 0.2\\times 10^{-3} = 5\\,\\Omega$، فـ $Q = 8000/5 = 1600$. وآخر حاجة $BW = 25000/1600 = 15.625\\text{ rad/s}$ (ركز: **rad/s** مش krad/s!)."
      },
      {
        heading: "2. مطلوب (b) — حساب $\\omega_1$ و $\\omega_2$ بتقريب الـ High-$Q$",
        body: "عشان $Q = 1600 \\gg 10$، استخدم $\\omega_0 \\mp BW/2$. **خلي بالك من توحيد الوحدات**: لازم تكتب $\\omega_0 = 25000\\text{ rad/s}$ قبل ما تطرح $BW/2 = 15.625/2 = 7.8125$ (مكتوبة $7.812$ بالتقريب)، فتطلع $24992\\text{ rad/s}$ و $25008\\text{ rad/s}$."
      },
      {
        heading: "3. مطلوب (c) — حساب الـ power عند $\\omega_0$ وعند $\\omega_1, \\omega_2$",
        body: "مع peak voltage $V_m = 10\\text{ V}$ على $R = 8\\text{ k}\\Omega$، الـ power عند الـ resonance هي $P(\\omega_0) = \\frac{1}{2}\\frac{V_m^2}{R} = \\frac{1}{2}\\frac{100}{8000} = 6.25\\text{ mW}$. وعند الـ half-power points بنضرب في نص كمان (عشان كده الصورة كاتبة $\\frac{1}{4}$)، فتطلع $3.125\\text{ mW}$."
      }
    ],
    watchOuts: [
      "**تنبيه مهم (الرسمة ضد القوانين):** الورق راسم مصدر **جهد** مثالي `10 sin(ωt)` parallel مباشرة مع $R, L, C$! فيزيائياً، لو المصدر مثالي كده هيثبت الجهد $|V_R| = 10\\text{ V}$ عند كل الترددات ومش هيحصل هبوط لنص الـ power أبداً! القوانين اللي اتحلت هنا مفترضة دايرة **current-driven** (زي الكتاب) بحيث $V_m = I_m R = 10\\text{ V}$ عند $\\omega_0$ (يعني $I_m = 1.25\\text{ mA}$)، وعشان كده الـ power بتنزل لـ $3.125\\text{ mW}$ عند $\\omega_1, \\omega_2$."
    ],
    selfCheck: {
      question: "راجع حساب $BW$ مباشرة من القانون $\\frac{1}{RC}$ على $R = 8\\text{ k}\\Omega$ و $C = 8\\,\\mu\\text{F}$.",
      answer: "$\\frac{1}{(8\\times 10^3)(8\\times 10^{-6})} = \\frac{1}{0.064} = 15.625\\text{ rad/s}$ — نفس ناتج $\\omega_0/Q$ بالظبط!"
    }
  },
  11: {
    title: "مسألة 3 (دايرة غير قياسية $\\omega_0$) ومسألة 4 (ضبط المكثف المتغير $C$)",
    summary: "بتطبّق شرط $\\text{Im}(Y)=0$ على دايرتين parallel فيهم مقاومة داخلية جوه فرع واحد: **مسألة 3** فوق (ملف معاه $2\\,\\Omega$) بتطلع $\\omega_0 = 2\\text{ rad/s}$، و**مسألة 4** تحت (ضبط $C$ عند $\\omega = 1$) بتطلع $C = 1\\text{ F}$.",
    givens: "فوق (P3): $I_m\\cos(\\omega t)$ مع $0.1\\text{ F} \\parallel 10\\,\\Omega \\parallel (2\\text{ H} + 2\\,\\Omega)$. تحت (P4): $i(t)=10\\sin(t)\\text{ A}$ ($\\omega=1$)، و $\\frac{2}{3}\\text{ H} \\parallel 1\\text{ F} \\parallel (1\\,\\Omega + C)$.",
    steps: [
      {
        heading: "1. مسألة 3 (الرسمة فوق) — كتابة $Y$ والضرب في المرافق (conjugate)",
        body: "عشان فيه مقاومة $2\\,\\Omega$ **series** مع الملف $2\\text{ H}$، ممنوع نستخدم $\\omega_0 = 1/\\sqrt{LC}$! جمعنا الـ $Y$ بتاعة التلات فروع: $j0.1\\omega + \\frac{1}{10} + \\frac{1}{2+j2\\omega}$. **ليه ضربنا فوق وتحت في $(2 - j2\\omega)$؟** عشان نطلع الـ $j$ من المقام (المرافق بيخلي المقام حقيقي: $4 + 4\\omega^2$) ونقدر نفصل الجزء التخيلي لوحده بسهولة."
      },
      {
        heading: "2. مسألة 3 (`@ Resonance img(Y) = 0`) — حساب $\\omega_0$",
        body: "خد الأجزاء التخيلية بس (سيبك من الـ $0.1$ والـ $\\frac{2}{4+4\\omega^2}$!): $0.1\\omega_0 - \\frac{2\\omega_0}{4+4\\omega_0^2} = 0$. اقسم على $\\omega_0$ تبقى $0.1 = \\frac{2}{4+4\\omega_0^2} \\Rightarrow 4+4\\omega_0^2 = 20 \\Rightarrow \\omega_0^2 = 4 \\Rightarrow \\omega_0 = 2\\text{ rad/s}$."
      },
      {
        heading: "3. مسألة 4 (الرسمة تحت) — كتابة $Y$ والتعويض عن المربع `ω = 1`",
        body: "من $i(t) = 10\\sin(1\\cdot t)$ يبقى التردد ثابت عند **$\\omega = 1\\text{ rad/s}$**. اجمع الـ $Y$ للتلات فروع: $\\frac{1}{j(2/3)} = -1.5j$، و $+j(1) = +j$، والفرع التالت $\\frac{1}{1 + 1/(jC)}$. لما نضرب فوق وتحت في $jC$ تصفى لـ $\\frac{jC}{1+jC}$، وبعدين نضرب في المرافق $\\frac{1-jC}{1-jC}$ عشان نطير $j$ من المقام."
      },
      {
        heading: "4. مسألة 4 — تجميع البسط وحل `img(Y) = 0` عشان نطلع $C$",
        body: "اضرب البسط بحذر: $jC(1 - jC) = jC - j^2 C^2 = C^2 + jC$ (عشان $j^2 = -1$). واجمع $-1.5j + j = -0.5j$. صفّر التخيلي: $-0.5 + \\frac{C}{1+C^2} = 0 \\Rightarrow \\frac{C}{1+C^2} = \\frac{1}{2} \\Rightarrow C^2 - 2C + 1 = (C-1)^2 = 0 \\Rightarrow C = 1\\text{ F}$."
      }
    ],
    watchOuts: [
      "**غلطة امتحان شهيرة:** أول ما تشوف مقاومة جوه فرع ملف أو مكثف، انسى قانون $\\omega_0 = 1/\\sqrt{LC}$ فوراً! لازم تحسب $Y(\\omega)$ كاملة وتضرب في المرافق وتصفر الـ imaginary part."
    ],
    selfCheck: {
      question: "في مسألة 3، كانت $\\omega_0$ هتطلع كام لو المقاومة الداخلية $2\\,\\Omega$ مش موجودة؟",
      answer: "$1/\\sqrt{LC} = 1/\\sqrt{2\\times 0.1} = \\sqrt{5} \\approx 2.236\\text{ rad/s}$ — المقاومة الداخلية نزّلتها شوية لـ $2\\text{ rad/s}$!"
    }
  },
  12: {
    title: "تكمِلة مسألة 4 ($v(t)$) وبداية مسألة 5 (تصميم $R, C, L$ و $BW$)",
    summary: "بتكمّل مسألة 4 بأخذ الجزء الحقيقي بس من $Y$ عشان تجيب $v(t) = 20\\sin(t)\\text{ V}$، وبعدين بتبدأ مسألة 5 لتصميم دايرة parallel RLC من $Y=25\\text{ mS}$ و $Q=80$ و $\\omega_0=200\\text{ krad/s}$.",
    givens: "تكمِلة P4: $C = 1\\text{ F}$ و $i(t) = 10\\sin(t)\\text{ A}$. P5: عند الـ resonance، $Y = 25\\times 10^{-3}\\text{ S}$، $Q = 80$، $\\omega_0 = 200\\text{ krad/s}$.",
    steps: [
      {
        heading: "1. أول الصفحة — تكمِلة مسألة 4 (`الجزء الحقيقي لان التخيلي = صفر`)",
        body: "بص على الملاحظة العربي فوق الكسر: إحنا أصلاً ظبطنا $C = 1\\text{ F}$ عشان التخيلي يبقى بصفر! فبيفضل الجزء الحقيقي بس: $Y = \\frac{C^2}{1+C^2} = \\frac{1}{2}\\text{ S}$. اقلبه عشان تجيب الـ impedance: $Z = 1/Y = 2\\,\\Omega$."
      },
      {
        heading: "2. السطور اللي بعده — حساب $v(t) = 20\\sin(t)\\text{ V}$",
        body: "بـ Ohm's law: $V = Z I = 2\\times 10 = 20\\text{ V}$. **ليه $v(t)$ طلعت بنفس الـ phase بتاعة $i(t)$ من غير زاوية؟** لأن عند الـ resonance الـ $Z = 2\\angle 0^\\circ\\,\\Omega$ مقاومة صرفة فالتيار والجهد in phase!"
      },
      {
        heading: "3. مسألة 5 (`@ Resonance`) — حساب $R$ و $C$ و $L$",
        body: "في الـ parallel resonance، $Y = 1/R \\Rightarrow R = \\frac{1}{25\\times 10^{-3}} = 40\\,\\Omega$. بعدين من قانون $Q = \\omega_0 RC$ هات $C = \\frac{80}{40\\times 200\\times 10^3} = 10\\,\\mu\\text{F}$. وبعدين من $\\omega_0 = 1/\\sqrt{LC}$ هات $L = \\frac{1}{(200\\times 10^3)^2 (10\\times 10^{-6})} = 2.5\\,\\mu\\text{H}$."
      },
      {
        heading: "4. الرسمة الصغيرة تحت وحساب $BW = 2.5\\text{ krad/s}$",
        body: "الرسمة بتوضح إن التلات عناصر $L, C, R$ متوصلين parallel. (لاحظ بس إن دايرة الـ `+`/`-` في الرسمة بتعبّر عن الـ port، لكن قياسياً بنغذي الـ parallel tank بمصدر تيار.) وفي آخر سطر: $BW = \\frac{\\omega_0}{Q} = \\frac{200\\times 10^3}{80} = 2.5\\text{ krad/s}$."
      }
    ],
    watchOuts: [
      "أول ما تشوف مسألة مدّيك فيها $Y$ بوحدة الـ siemens ($\\text{S}$)، ده معناه إنها **parallel** RLC — استخدم $Q = \\omega_0 RC$ على طول."
    ],
    selfCheck: {
      question: "اتأكد من قيمة $BW = 2.5\\text{ krad/s}$ في مسألة 5 باستخدام قانون $\\frac{1}{RC}$.",
      answer: "$\\frac{1}{40 \\times 10\\times 10^{-6}} = \\frac{1}{400\\times 10^{-6}} = 2500\\text{ rad/s} = 2.5\\text{ krad/s}$!"
    }
  },
  13: {
    title: "تكمِلة مسألة 5 (غلطة قسمة $BW$ على 2!) ومسألة 6 (2nd-Order LPF)",
    summary: "بتكمّل مسألة 5 مع تصحيح غلطة حسابية مهمة (الورق نسي يقسم $BW$ على $2$)، وبعدين بتحل الجزء الأول من مسألة 6: بتستنتج $H(s) = \\frac{R}{s^2 RLC + sL + R}$ وتحدد نوعه كـ 2nd-order Low-Pass Filter.",
    givens: "تكمِلة P5: $\\omega_0 = 200\\text{ krad/s}$، $BW = 2.5\\text{ krad/s}$، $Q = 80$. P6: $v_i(t)$ متوصل series مع $L = 2\\text{ H}$، وبعدين parallel ($R = 2\\text{ k}\\Omega \\parallel C = 2\\,\\mu\\text{F}$) وعليهم $v_o(t)$.",
    steps: [
      {
        heading: "1. فوق الصفحة — تكمِلة مسألة 5 (الورق نسي يقسم $BW$ على 2!)",
        body: "طالما $Q = 80 \\ge 10$ يبقى $\\omega_1 = \\omega_0 - BW/2$ و $\\omega_2 = \\omega_0 + BW/2$. **غلطة حسابية:** الورق كتب $200 - 2.5 = 197.5$ و $200 + 2.5 = 202.5$ (نسي يقسم الـ $2.5$ على $2$، فكده خلى الـ bandwidth بـ $5$ مش $2.5$!). الصح نطرح ونجمع $BW/2 = 1.25$ فتطلع **$198.75$** و **$201.25\\text{ krad/s}$**."
      },
      {
        heading: "2. مسألة 6 — تحويل الدايرة للـ $s$-domain ودمج $R \\parallel C$",
        body: "في الدايرة التانية على اليمين، حوّلنا $L$ لـ $sL$ و $C$ لـ $1/(sC)$. **ليه دمجنا $R \\parallel C$ الأول؟** عشان الـ output $v_o$ واقع عليهم هما الاتنين سوا! بقانون حاصل الضرب على المجموع اضرب فوق وتحت في $sC$ تطلع بلوك واحد قيمته $\\frac{R}{1 + sRC}$."
      },
      {
        heading: "3. المعادلة على الشمال — تطبيق voltage divider لـ $H(s)$",
        body: "كده بقى عندنا $sL$ توالي مع $\\frac{R}{1+sRC}$. اعمل voltage divider على التاني: $H(s) = \\frac{R/(1+sRC)}{sL + R/(1+sRC)}$. اضرب فوق وتحت في $(1+sRC)$ عشان تخلص من الكسر المزدوج، تطلع $H(s) = \\frac{R}{s^2 RLC + sL + R}$."
      },
      {
        heading: "4. التعويض بـ `s = jω` (انتبه لحرف `L` الناقص!) وتصنيف الفلتر",
        body: "لما نعوض $s = j\\omega$ بتبقى $(j\\omega)^2 = -\\omega^2$ والمقام $(R - \\omega^2 RLC) + j\\omega L$ (الورق نسي يكتب $L$ جنب $jω$!). اختبر الطرفين من جدول صفحة 3: $H(0) = R/R = 1$ و $H(\\infty) = 0$ $\\Rightarrow$ **Low-Pass Filter**. وزي ما الملاحظة العربي كاتبة (`معايا 2 عنصر يخزن الطاقة L و C`)، عشان فيه عنصرين تخزين (وأكبر أس $s^2$) ده **2nd-order**."
      }
    ],
    watchOuts: [
      "**غلطة حسابية خطيرة (أول صفحة 13):** الورق كتب $197.5$ و $202.5\\text{ krad/s}$ لأنه نسي يقسم $BW = 2.5$ على $2$! لو طرحتهم هتطلع $5$ مش $2.5$! الإجابات الصحيحة هي **$198.75$** و **$201.25\\text{ krad/s}$**.",
      "**غلطة نقل بسيطة (آخر صفحة 13):** في سطر $H(\\omega)$ الورق نسي حرف $L$ في `+ jωL`، لكن في صفحة 14 رجع كتب `(ωL)²` صح!"
    ],
    selfCheck: {
      question: "من رسمة الدايرة نفسها مباشرة، اتأكد إن $H(0)=1$ و $H(\\infty)=0$.",
      answer: "عند الـ DC ($\\omega=0$): الـ $L$ تبقى short والـ $C$ تبقى open، فـ $v_o = v_i$ ($H=1$). عند $\\omega\\to\\infty$: الـ $L$ تبقى open والـ $C$ تبقى short، فـ $v_o = 0$ ($H=0$)."
    }
  },
  14: {
    title: "تكمِلة مسألة 6 ($\\omega_c = 742\\text{ rad/s}$) ومسألة 7 (تصميم Band-Stop)",
    summary: "بتكمّل مسألة 6 وتحل $|H(\\omega_c)| = 1/\\sqrt{2}$ فتطلع $\\omega_c = 742\\text{ rad/s}$، وبعدين مسألة 7: تصميم دايرة series resonant **Band-Stop** ($v_o$ على $C+L$) بمقاومة $150\\,\\Omega$ و $B=100\\text{ Hz}$ و $f_0=200\\text{ Hz}$ فتطلع $L=0.2387\\text{ H}$ و $C=2.653\\,\\mu\\text{F}$.",
    givens: "P6: $R=2\\text{ k}\\Omega, L=2\\text{ H}, C=2\\,\\mu\\text{F}$. P7: series RLC والخرج $v_o$ على $(C+L)$، $R=150\\,\\Omega$، $B=100\\text{ Hz}$، $f_0=200\\text{ Hz}$.",
    steps: [
      {
        heading: "1. أول الصفحة (P6) — حساب الـ magnitude ومساواته بـ `1/√2`",
        body: "من الصيغة المضبوطة $H(\\omega) = \\frac{R}{(R - \\omega^2 RLC) + j\\omega L}$ خد الـ magnitude: $\\frac{R}{\\sqrt{(R-\\omega^2 RLC)^2 + (\\omega L)^2}}$ (لاحظ إن **`L` رجعت صح هنا**!). وعشان أقصى كسب للفلتر $1$، تردد القطع $\\omega_c$ بيتحقق عند $|H(\\omega_c)| = 1/\\sqrt{2}$."
      },
      {
        heading: "2. السطور اللي في النص (P6) — ليه `1/√2` بقت `2` والـ `R` راحت فين؟",
        body: "اقسم البسط والمقام في اليمين على $R$ (فالبسط يبقى $1$ وجوه الجذر يفضل $(1 - \\omega_c^2 LC)^2 + (\\omega_c L/R)^2$). اقلب الكسرين تطلع $\\sqrt{2} = \\sqrt{\\cdots}$، وبعدين **ربّع الطرفين** عشان تطير الجذور، فـ $(\\sqrt{2})^2$ بتبقى **$2$**! عوض بـ $LC = 4\\times 10^{-6}$ و $L/R = 10^{-3}$ تطلع المعادلة المكتوبة."
      },
      {
        heading: "3. الناتج النهائي لـ P6 — حل المعادلة التربيعية لـ $\\omega_c = 742\\text{ rad/s}$",
        body: "افرض $x = 10^{-6}\\omega_c^2$ عشان تتحول لمعادلة تربيعية سهلة: $(1-4x)^2 + x = 2 \\Rightarrow 16x^2 - 7x - 1 = 0$. الجذر الموجب هو $x = \\frac{7+\\sqrt{113}}{32} \\approx 0.5509$، خد جذره واضربه في $10^3$ تطلع $\\omega_c \\approx 742.25 \\approx 742\\text{ rad/s}$."
      },
      {
        heading: "4. مسألة 7 (`Series Resonant circuit`) — ليه الخرج على `C+L` يعمل Band-Stop وحساب `L, C`",
        body: "بص على الرسمة يمين: الـ output $v_o$ مأخوذ على **$C$ و $L$ مع بعض**. عند الـ resonance، الـ $X_L$ بتلغي الـ $X_C$ ($Z_{LC} = 0$) فـ $v_o = 0$؛ وعند الـ DC والعالي جداً $Z_{LC} \\to \\infty$ فـ $v_o = v_i$ — ده **Band-Stop (Notch) filter**! **ليه ضربنا في $2\\pi$؟** عشان قوانين $B = R/L$ و $\\omega_0 = 1/\\sqrt{LC}$ بتشتغل بوحدة **rad/s** مش Hz! فـ $B = 2\\pi(100) = 200\\pi$ يدينا $L = 150/(200\\pi) = 0.2387\\text{ H}$، و $\\omega_0 = 2\\pi(200) = 400\\pi$ يدينا $C = 1/((400\\pi)^2 \\cdot 0.2387) = 2.653\\,\\mu\\text{F}$."
      }
    ],
    watchOuts: [
      "فخ الوحدات في مسألة 7: لازم تحوّل $B$ و $f_0$ من Hz لـ rad/s بالضرب في $2\\pi$ قبل ما تعوض في $B = R/L$ و $\\omega_0 = 1/\\sqrt{LC}$!"
    ],
    selfCheck: {
      question: "في دايرة مسألة 7، الفلتر كان هيبقى نوعه إيه لو أخدنا الـ output $V_o$ على $R$ بدل $(C+L)$؟",
      answer: "Band-Pass Filter ($H(\\omega) = \\frac{R}{R + j(\\omega L - 1/\\omega C)}$، وبيوصل لقمته $1$ عند $\\omega = \\omega_0$)."
    }
  }
};
