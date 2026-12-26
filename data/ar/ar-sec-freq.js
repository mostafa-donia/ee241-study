window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["sec-freq"] = {
  1: {
    title: "غلاف المحاضرة + الـ Bode Plots و Series RC Lead/Lag (من Lec Ch. 3 ص 10–20)",
    summary: "الصورة دي هي غلاف الـ PDF بتاع د. أمير (EE 241 — Electric Circuits 2). ومربوطة هنا بشرايح المحاضرة اللي ماكانتش متغطية قبل كده عن الـ **Bode plots والـ Series RC Lead/Lag** (`lec-ch3` ص 10–20) عشان يبقى Chapter 3 كامل 67/67.",
    givens: "شرايح المحاضرة المربوطة (`lec-ch3` ص 10–20): مقياس الـ dB هو $|H(j\\omega)|_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|$ والـ corner frequency للـ RC هي $\\omega_0 = \\frac{1}{RC}$.",
    steps: [
      {
        heading: "1. إيه اللي موجود في الصورة دي فعلاً؟",
        body: "الصورة نفسها هي غلاف عادي خالص: شعارين كلية الهندسة وقسم الكهربية بجامعة المنصورة على اليمين والشمال، وفي النص مكتوب **Electric Circuits (2)** و **Course Code: (EE 241)** و **Assoc. Prof. Amir Abdelmenaem** و **2026-2027**. مفيش معادلات على الصورة دي — الشرح اللي جاي كله بتاع الشرايح المربوطة (`lec-ch3` ص 10–20)."
      },
      {
        heading: "2. الشرايح المربوطة (ص 10–11): ليه الـ Bode plot بيستخدم dB و log frequency؟",
        body: "في الـ Bode plot بنرسم $20\\log_{10}|H(j\\omega)|$ قصاد $\\log_{10}\\omega$ عشان **الـ log بيحول الضرب لجمع**. فلو عندك دوائر متوصلة cascade ورا بعض والـ transfer functions بتتضرب، في الـ dB بنجمع المنحنيات وخلاص! وكمان أي حد زي $(\\omega/\\omega_0)^{\\pm 1}$ بيتحول لخط مستقيم ميله $\\pm 20\\text{ dB/decade}$ (يعني كل ما التردد يزيد 10 مرات، الكسب بيتغير بمقدار $20\\log_{10}(10) = 20\\text{ dB}$). ونقطة الـ $-3\\text{ dB}$ هي اللي عندها $|H| = 1/\\sqrt{2} \\approx 0.707$ لأن الباور بيتناسب مع $|H|^2 = 1/2$."
      },
      {
        heading: "3. الشرايح المربوطة (ص 12–17): Series RC Lead Network (High-Pass Filter)",
        body: "بص لو خدنا $V_{\\text{out}}$ على المقاومة $R$ في دائرة series $R$–$C$: ليه دي بتشتغل **High-Pass Filter (HPF)**؟ عند الترددات الواطية ($\\omega \\ll \\omega_0$)، الـ impedance بتاعت الـ capacitor ($1/(j\\omega C)$) بتبقى كبيرة جداً (كأنه open circuit)، فمفيش تيار تقريباً و $V_R \\approx 0$. لما نضرب بسط ومقام $\\frac{R}{R + 1/(j\\omega C)}$ في $j\\omega C$ بيطلع $\\frac{j\\omega/\\omega_0}{1 + j\\omega/\\omega_0}$ بحيث $\\omega_0 = 1/RC$. الـ **zero عند الأصل** ($j\\omega$) بيدي ميل طالع $+20\\text{ dB/dec}$ وزاوية $+90^\\circ$. عند الـ corner $\\omega = \\omega_0$، الـ **pole** $(1 + j\\omega/\\omega_0)$ بيكسر الميل لتحت بمقدار $-20\\text{ dB/dec}$ فيثبته على $0\\text{ dB}$ ($|H|=1$) لما $\\omega \\gg \\omega_0$. وطول ما الزاوية $\\theta = 90^\\circ - \\tan^{-1}(\\omega/\\omega_0)$ **موجبة** ($+90^\\circ \\to +45^\\circ \\to 0^\\circ$) يبقى الخرج سابق الدخل (**lead**)."
      },
      {
        heading: "4. الشرايح المربوطة (ص 18–20): Series RC Lag Network (Low-Pass Filter)",
        body: "لو بدلنا وخدنا $V_{\\text{out}}$ على الـ capacitor $C$: ليه دي بتشتغل **Low-Pass Filter (LPF)**؟ عند الـ DC ($\\omega = 0$) الـ capacitor بيبقى open circuit فمفيش تيار يمشي في $R$ ومفيش هبوط جهد عليها، والجهد كله يقع على $C$ ($|H(0)| = 1 = 0\\text{ dB}$). لما التردد يعلى فوق $\\omega_0 = 1/RC$، الـ capacitor بيقرب يبقى short circuit، فالـ **pole في المقام** $(1 + j\\omega/\\omega_0)$ بيكسر الميل لتحت بمقدار $-20\\text{ dB/dec}$ وبيخلي الزاوية سالبة: $\\theta = -\\tan^{-1}(\\omega/\\omega_0)$ ($0^\\circ \\to -45^\\circ \\to -90^\\circ$). الزاوية السالبة معناها الخرج متأخر عن الدخل (**lag**)."
      }
    ],
    watchOuts: [
      "شرايح 3–22 في `Freq response.pdf` فيها الـ 7 مسائل المحلولة بس (مفيهاش Bode plots). كل شرح الـ Bode والـ 1st-order RC/RL موجود في `lec-ch3` ص 10–31 ومربوط هنا في صفحتين 1 و 2.",
      "افتكر دايماً فرق التقريب عند الـ corner frequency $\\omega_0$: الخط المستقيم (asymptote) بيكون عند $0\\text{ dB}$، بس المنحنى **الحقيقي** تحتيه بـ **$3\\text{ dB}$** (عند $-3.01\\text{ dB}$) بسبب الـ pole."
    ],
    selfCheck: {
      question: "عند $\\omega = 10\\,\\omega_0$ في 1st-order RC Low-Pass Filter، قيمة الـ asymptotic magnitude بالـ dB بتساوي كام؟",
      answer: "بعد $\\omega_0$ بـ decade واحد، الكسب بينزل بمعدل $-20\\text{ dB/decade}$، يبقى $|H|_{\\text{dB}} \\approx -20\\text{ dB}$ (يعني $|H| \\approx 0.1$)."
    }
  },
  2: {
    title: "عنوان Chapter 3 + الـ RL والـ Parallel RC/RL Lead/Lag (من Lec Ch. 3 ص 21–31)",
    summary: "الصورة دي فيها عنوان الشابتر بس (**Chapter (3) Frequency Response**). ومربوطة هنا بشرايح المحاضرة `lec-ch3` ص 21–31 اللي فيها الـ Series RL والـ Parallel RC/RL وجدول استجابة الـ RC اللي جه بالحرف في Mid 2024 Model 1 Q1–Q4.",
    givens: "شرايح المحاضرة المربوطة (`lec-ch3` ص 21–31): دوائر 1st-order RL ($\\omega_0 = R/L$) و RC ($\\omega_0 = 1/RC$).",
    steps: [
      {
        heading: "1. إيه اللي موجود في الصورة دي؟",
        body: "الصورة فيها سطرين بس في النص: **Chapter (3)** بالأحمر و **Frequency Response** بالأزرق. وكل القوانين دي هي ملخص الشرايح المربوطة `lec-ch3` ص 21–31."
      },
      {
        heading: "2. الشريحة المربوطة (ص 21): Series RL Lead Network (HPF على $L$)",
        body: "لو خدنا $V_L$ على الـ inductor وهو series مع $R$: ليه دي **HPF**؟ عند الـ DC، الـ inductor بيكون short circuit ($j\\omega L = 0 \\implies V_L = 0$)؛ وعند الترددات العالية جداً بيكون open circuit فبياخد كل الجهد ($V_L \\approx V_s$). لو قسمنا بسط ومقام $\\frac{j\\omega L}{R + j\\omega L}$ على $R$ هنطلع الصورة القياسية $\\frac{j\\omega/\\omega_0}{1 + j\\omega/\\omega_0}$ بحيث $\\omega_0 = R/L$. وجود $j\\omega$ في البسط بيدي **زاوية lead موجبة** $90^\\circ - \\tan^{-1}(\\omega/\\omega_0)$."
      },
      {
        heading: "3. الشرايح المربوطة (ص 22–27): Parallel RC قصاد Parallel RL (باستخدام Current Divider!)",
        body: "لما **current source** $I_s$ يغذي عنصرين parallel، بنستخدم **current divider** (يعني بنحط العنصر التاني في البسط!). في **Parallel RL**، $I_L/I_s = \\frac{R}{R + j\\omega L} = \\frac{1}{1 + j\\omega L/R}$: عند الـ DC الـ inductor بيبقى short فكل التيار يمشي فيه ($|H|=1$)؛ وعند التردد العالي بيفتح فـ $I_L \\to 0$. يبقى $I_L$ عبارة عن **LPF (lag)** بزاوية $\\theta = -\\tan^{-1}(\\omega/\\omega_0)$ ($-45^\\circ$ عند $\\omega_0$). أما في **Parallel RC** (`lec-ch3` ص 22)، تيار الخرج متعرف على إنه **تيار المكثف $I_{\\text{out}} = I_C$**: يعني $I_C/I_s = \\frac{R}{R + 1/(j\\omega C)} = \\frac{j\\omega RC}{1 + j\\omega RC}$ وده **HPF (lead, $\\theta = 90^\\circ - \\tan^{-1}(\\omega/\\omega_0) > 0$)** لأن عند التردد العالي المكثف بيقفل فكل التيار يمشي فيه! إنما (`lec-ch3` ص 24) الجهد **$V_{\\text{out}}/I_s = V_C/I_s = \\frac{R}{1 + j\\omega RC}$** فهو **LPF (lag, $\\theta = -\\tan^{-1}(\\omega/\\omega_0) < 0$)** لأن عند DC كل التيار في $R$ ($V_C = I_s R$) وعند $\\infty$ المكثف بيقفل فـ $V_C \\to 0$."
      },
      {
        heading: "4. الشرايح المربوطة (ص 28–31): جدول استجابة الـ RC بالأرقام",
        body: "شرايح 28–31 بتعوض بقيم $\\omega/\\omega_0 = 0, 1, 2, 3, 10, 20, 100, \\infty$ في $|H| = 1/\\sqrt{1 + (\\omega/\\omega_0)^2}$ و $\\phi = -\\tan^{-1}(\\omega/\\omega_0)$ وده نفس الجدول اللي جه في Midterm 2024 Model 1 Q1. عند $0$: $(1, 0^\\circ)$؛ عند $\\omega_0$: $(0.707, -45^\\circ)$؛ عند $10\\omega_0$: $(0.0995, -84.3^\\circ)$؛ وعند $\\infty$: $(0, -90^\\circ)$."
      }
    ],
    watchOuts: [
      "**كنز امتحانات (Mid 2024 Model 1 Q1–Q4):** أول 4 أسئلة في ميد 2024 نموذج 1 جم مباشرة من `lec-ch3` ص 21–31.",
      "**طريقة سريعة عشان ما تتلغبطش في Parallel RC:** جرب $\\omega=0$ (capacitor open) و $\\omega=\\infty$ (capacitor short) على الرسمة: عند DC كل التيار في $R$ والجهد $V_C = I_s R$، وعند $\\infty$ كل التيار في $C$ و $V_C = 0$. في `lec-ch3` ص 22، $I_{\\text{out}}$ هو **$I_C$** (HPF، زاوية lead موجبة)، وفي ص 24 بيدرس $V_{\\text{out}}/I_s$ (LPF، زاوية lag سالبة)."
    ],
    selfCheck: {
      question: "عند الـ corner frequency $\\omega_0$، زاوية تيار الـ inductor ($I_L$) في Parallel RL current LPF بتكون كام؟",
      answer: "$-45^\\circ$ (يعني $I_{\\text{out}}$ متأخر عن $I_s$ بـ $45^\\circ$ عند $\\omega_0$ وبيقرب من $-90^\\circ$ عند الترددات العالية)."
    }
  },
  3: {
    title: "مثال 1 (المعطيات) — Series RLC Resonance ($2\\,\\Omega, 1\\text{ mH}, 0.4\\,\\mu\\text{F}$)",
    summary: "رأس سؤال لدائرة series RLC متوصلة بمصدر $20\\sin\\omega t\\text{ V}$ وفيها $R = 2\\,\\Omega$ و $L = 1\\text{ mH}$ و $C = 0.4\\,\\mu\\text{F}$. مطلوب (a) $\\omega_0, \\omega_1, \\omega_2$، و (b) $Q, B$، و (c) قيمة التيار عند الترددات التلاتة.",
    givens: "الرسمة فوق على اليمين: مصدر جهد $20\\sin\\omega t$ ($+$ فوق) series مع $R = 2\\,\\Omega$ و $L = 1\\text{ mH}$ و $C = 0.4\\,\\mu\\text{F}$.",
    steps: [
      {
        heading: "1. اقرأ الرسمة فوق على اليمين",
        body: "كل العناصر متوصلة **series** في loop واحدة، يعني نفس التيار $I$ ماشي فيهم كلهم. عشان كده في الـ series بنستخدم **total impedance** $\\mathbf{Z}(j\\omega) = R + j(\\omega L - \\frac{1}{\\omega C})$ (أسهل بكتير من الـ admittance $Y$)."
      },
      {
        heading: "2. افهم المطاليب التلاتة (a)–(c)",
        body: "(a) الـ resonant frequency $\\omega_0$ (اللي عندها $X_L = X_C$ فـ $|\\mathbf{Z}|$ أقل ما يمكن) والـ half-power frequencies $\\omega_1, \\omega_2$ (اللي عندها $|\\mathbf{Z}| = \\sqrt{2}R$ والباور بينزل للنص). (b) الـ quality factor $Q$ (مقياس حدة الـ resonance) والـ bandwidth $B = \\omega_2 - \\omega_1$. (c) الـ peak current $I_m$ عند $\\omega_0, \\omega_1, \\omega_2$."
      }
    ],
    watchOuts: [
      "نفس مسألة Sec 4 ص 9 (Sadiku Ex 14.5). خد بالك إن $V_m = 20\\text{ V}$ ده **peak** مش RMS، فلما تقسم $V_m/R$ بيطلعلك peak current مباشرة."
    ],
    selfCheck: {
      question: "عند الـ resonance $\\omega = \\omega_0$، محصلة الجزء التخيلي $j(\\omega_0 L - \\frac{1}{\\omega_0 C})$ بتساوي كام؟",
      answer: "$0\\,\\Omega$ ($X_L$ و $X_C$ بيلغوا بعض تماماً ويتبقى $Z = R = 2\\,\\Omega$ بس)."
    }
  },
  4: {
    title: "حل مثال 1(a) بطريقة 1 — حساب $\\omega_0 = 50\\text{ krad/s}$ و $\\omega_1 = 49, \\omega_2 = 51$",
    summary: "هنا بيحسب $\\omega_0 = 50\\text{ krad/s}$ وبعدين بيستخدم **Method 1** (القانون التربيعي الدقيق) عشان يجيب $\\omega_1 \\approx 49\\text{ krad/s}$ و $\\omega_2 \\approx 51\\text{ krad/s}$.",
    givens: "$R = 2\\,\\Omega$, $L = 1\\times 10^{-3}\\text{ H}$, $C = 0.4\\times 10^{-6}\\text{ F}$.",
    steps: [
      {
        heading: "1. السطر الأول — حساب $\\omega_0$",
        body: "اضرب $LC = (1\\times 10^{-3})(0.4\\times 10^{-6}) = 4\\times 10^{-10}$. جذرها $2\\times 10^{-5}$، ومقلوبها $50{,}000\\text{ rad/s} = 50\\text{ krad/s}$. ليه القانون ده؟ عشان عند الـ series resonance، $\\omega_0 L = 1/(\\omega_0 C) \\implies \\omega_0^2 = 1/(LC)$."
      },
      {
        heading: "2. Method 1 — حساب $\\omega_1$",
        body: "شرط الـ half-power هو $|\\mathbf{Z}| = \\sqrt{2}R$، وده بيحصل لما الجزء التخيلي يساوي $\\pm R$. حل المعادلة التربيعية بيدي $\\omega_1 = -\\frac{R}{2L} + \\sqrt{\\left(\\frac{R}{2L}\\right)^2 + \\frac{1}{LC}}$. السطر التاني بيعوض بـ $\\frac{R}{2L} = \\frac{2}{2\\times 10^{-3}} = 10^3$ و $\\frac{1}{LC} = (50\\times 10^3)^2$."
      },
      {
        heading: "3. السطر التالت — سحب $10^3$ بره (تحويل ضمني لـ krad/s)",
        body: "السلايد سحب $10^3$ عامل مشترك من كل الحدود (وحول الوحدات لـ krad/s من غير ما يكتب!) فكتب $-1 + \\sqrt{1 + 2500}$. وبما إن $\\sqrt{2501} \\approx 50.01$، يبقى $\\omega_1 = 49.01 \\approx 49\\text{ krad/s}$."
      },
      {
        heading: "4. آخر سطر — حساب $\\omega_2$",
        body: "نعكس إشارة $R/(2L)$ من $-$ لـ $+$ (ده بيمثل حالة $\\omega L - 1/(\\omega C) = +R$ فوق الـ resonance لما الدائرة تكون inductive): $\\omega_2 = 1 + \\sqrt{2501} = 51.01 \\approx 51\\text{ krad/s}$."
      }
    ],
    watchOuts: [
      "**غلطة كتابية بسيطة في السلايد:** بين السطر التاني والتالت شال عامل `× 10^3` وكتب `= -1 + sqrt(1 + 2500) = 49 krad/s` من غير ما ينبه إنها بالـ `krad/s`. حافظ دايماً على الـ `10³` في الامتحان!"
    ],
    selfCheck: {
      question: "اتأكد من شرط الوسط الهندسي $\\sqrt{\\omega_1\\omega_2} = \\omega_0$ بالقيم الدقيقة $49.01$ و $51.01$.",
      answer: "$\\sqrt{49.01 \\times 51.01} = \\sqrt{2500.00} = 50.00\\text{ krad/s}$ بالظبط!"
    }
  },
  5: {
    title: "حل مثال 1(b) — الـ Bandwidth $B = 2\\text{ krad/s}$ والـ Quality Factor $Q = 25$",
    summary: "بيحسب الـ bandwidth بطريقتين مختلفتين ($\\omega_2 - \\omega_1$ و $R/L$) عشان يطلع $B = 2\\text{ krad/s}$، وبعدين بيحسب $Q = \\omega_0/B = 25$.",
    givens: "$\\omega_0 = 50\\text{ krad/s}$, $\\omega_1 = 49\\text{ krad/s}$, $\\omega_2 = 51\\text{ krad/s}$, $R = 2\\,\\Omega$, $L = 10^{-3}\\text{ H}$.",
    steps: [
      {
        heading: "1. السطر الأول والتاني — حساب $B$ بطريقتين",
        body: "بطرح الترددين من السلايد اللي فات: $B = 51 - 49 = 2\\text{ krad/s}$. وبقانون الـ series RLC: $B = R/L = 2 / 10^{-3} = 2\\text{ krad/s}$. ليه الاتنين دايماً متساويين؟ لأنك لما تطرح جذرين المعادلة التربيعية، الجذر بيلغي الجذر ويتبقى $(+R/2L) - (-R/2L) = R/L$!"
      },
      {
        heading: "2. آخر سطر — حساب الـ Quality Factor $Q$",
        body: "بما إن $\\omega_0$ و $B$ الاتنين بالـ krad/s، حرف `k` بيطير في النسبة: $Q = \\omega_0/B = 50/2 = 25$ (من غير وحدة). الـ $Q$ ده بيقولك قد إيه القمة بتاعة الـ resonance حادة وضيقَة — كل ما $Q$ يكبر كل ما الانتقائية تزيد."
      }
    ],
    watchOuts: [],
    selfCheck: {
      question: "هل $Q = 25$ ينفع نطبق عليه تقريب الـ High-$Q$؟",
      answer: "آه طبعاً — أي $Q \\ge 10$ بيتعامل كـ High-$Q$."
    }
  },
  6: {
    title: "حل مثال 1 بطريقة 2 — اختصار الـ High-$Q$ ($Q = 25 > 10$)",
    summary: "بيعرض الطريقة الأسرع في الامتحان (**Method 2**): تحسب $Q = \\omega_0 L/R = 25$، وبعدين $B = \\omega_0/Q = 2\\text{ krad/s}$، وبما إن $Q > 10$ يبقى $\\omega_{1,2} \\approx \\omega_0 \\mp B/2$.",
    givens: "$\\omega_0 = 50\\times 10^3\\text{ rad/s}$, $L = 10^{-3}\\text{ H}$, $R = 2\\,\\Omega$.",
    steps: [
      {
        heading: "1. السطر الأول — احسب $Q$ مباشرة من العناصر",
        body: "بدل ما تحل جذر الأول، احسب $Q = \\frac{\\omega_0 L}{R} = \\frac{(50\\times 10^3)(10^{-3})}{2} = 25$. لاحظ إن $10^3$ طارت مع $10^{-3}$ بسهولة!"
      },
      {
        heading: "2. السطر التاني — احسب الـ Bandwidth $B$",
        body: "من قانون $Q = \\omega_0/B$ نطلع $B = \\omega_0/Q = (50\\times 10^3)/25 = 2\\text{ krad/s}$."
      },
      {
        heading: "3. آخر سطرين — اتأكد إن $Q > 10$ واقسم $B$ على 2",
        body: "ليه التقريب $\\omega_{1,2} \\approx \\omega_0 \\mp B/2$ صح هنا؟ ارجع لقانون السلايد 4: الجذر بيساوي $\\omega_0\\sqrt{1 + 1/(4Q^2)}$. ولما $Q > 10$، الكسر $1/(4Q^2)$ أصغر من $0.0025$ فالجذر تقريباً بيساوي $\\omega_0$، فيتبقى $\\omega_0 \\mp B/2$! هنا $B/2 = 1\\text{ krad/s}$، يعني $50 - 1 = 49$ و $50 + 1 = 51\\text{ krad/s}$."
      }
    ],
    watchOuts: [
      "إياك تنسى تتأكد إن $Q > 10$ قبل ما تستخدم $\\omega_0 \\mp B/2$! لو $Q < 10$، المنحنى بيكون مش متماثل ولازم ترجع للقانون التربيعي في السلايد 4."
    ],
    selfCheck: {
      question: "لو الـ $Q < 10$، مين أقرب لـ $\\omega_0$: $\\omega_1$ ولا $\\omega_2$؟",
      answer: "بسبب إن $\\omega_0 = \\sqrt{\\omega_1\\omega_2}$ (وسط هندسي)، دايماً $\\omega_0 - \\omega_1 < \\omega_2 - \\omega_0$ يعني $\\omega_1$ هي الأقرب!"
    }
  },
  7: {
    title: "حل مثال 1(c) — قيمة التيار عند $\\omega_0, \\omega_1, \\omega_2$",
    summary: "بيحسب الـ peak current عند الـ resonance ($10\\text{ A}$) وعند الترددين بتوع الـ half-power ($7.071\\text{ A}$).",
    givens: "جهد المصدر $V_m = 20\\text{ V}$، المقاومة $R = 2\\,\\Omega$.",
    steps: [
      {
        heading: "1. عند الـ Resonance ($\\omega = \\omega_0$)",
        body: "لما $X_L$ و $X_C$ يلغوا بعض، الـ impedance بتوصل أقل قيمة ليها ($Z = R = 2\\,\\Omega$). يبقى التيار بيوصل أقصى قيمة: $I = V_m/R = 20/2 = 10\\text{ A}$."
      },
      {
        heading: "2. عند $\\omega_1$ و $\\omega_2$ (Half-Power Frequencies)",
        body: "ليه قسمنا على $\\sqrt{2}$؟ لأن الباور في المقاومة $P = \\frac{1}{2}I^2 R$. عشان الباور ينزل لـ **النص**، لازم $I^2$ ينزل للنص، يعني $I$ يتقسم على $\\sqrt{2}$ (وكمان $|Z| = \\sqrt{R^2 + (\\pm R)^2} = \\sqrt{2}R$). فيطلع $10/\\sqrt{2} = 7.071\\text{ A}$."
      }
    ],
    watchOuts: [],
    selfCheck: {
      question: "جهد الـ capacitor عند الـ resonance $V_C(\\omega_0)$ في مثال 1 بيساوي كام؟",
      answer: "$V_C(\\omega_0) = Q V_m = 25 \\times 20 = 500\\text{ V}$ (تكبير جهد 25 مرة!)."
    }
  },
  8: {
    title: "مثال 2 (المعطيات) — Parallel RLC ($8\\text{ k}\\Omega, 0.2\\text{ mH}, 8\\,\\mu\\text{F}$) + فخ المصدر",
    summary: "رأس سؤال لدائرة parallel RLC ($R = 8\\text{ k}\\Omega$, $L = 0.2\\text{ mH}$, $C = 8\\,\\mu\\text{F}$) متوصلة بـ **voltage source** قيمته $10\\sin\\omega t$ (وفيه غلطة كتاب Sadiku الشهيرة اللي هنوضحها في سلايد 10!).",
    givens: "الرسمة تحت على اليمين: مصدر جهد $10\\sin\\omega t$ وتيار $i_o$ طالع منه يمين على $R = 8\\text{ k}\\Omega \\parallel L = 0.2\\text{ mH} \\parallel C = 8\\,\\mu\\text{F}$.",
    steps: [
      {
        heading: "1. اقرأ الرسمة تحت على اليمين",
        body: "كل التلات عناصر ($R, L, C$) متوصلين **parallel** (ليهم نفس الجهد)، وعشان كده بنشتغل بـ **admittance** $\\mathbf{Y}(j\\omega) = \\frac{1}{R} + j(\\omega C - \\frac{1}{\\omega L})$ لأنها بتتجمع مباشرة في الـ parallel. والسهم الأحمر $i_o$ ده التيار الكلي اللي طالع من المصدر."
      },
      {
        heading: "2. خد بالك من نوع المصدر من دلوقتي",
        body: "في المسائل القياسية للـ parallel resonance، المصدر المفروض يكون **current source** $I_m\\sin\\omega t$ عشان الجهد $V = I_m/|Y|$ يبقى أقصى قيمة عند $\\omega_0$ وينزل على $\\sqrt{2}$ عند $\\omega_{1,2}$. بس هنا السلايد راسم **voltage source** $10\\sin\\omega t$ — افتكر دي وإحنا بنحل مطلوب (c) في سلايد 10!"
      }
    ],
    watchOuts: [
      "دي نفس مسألة Sadiku Ex 14.6 الموجودة في Sec 4 ص 10 — ركز كويس في غلطة الباور في سلايد 10!"
    ],
    selfCheck: {
      question: "ليه قانون الـ $Q = R/(\\omega_0 L)$ في الـ Parallel RLC مقلوب بالنسبة لـ Series RLC ($Q = \\omega_0 L/R$)؟",
      answer: "لأن الـ parallel resonance هو الـ dual بتاع الـ series resonance: $R \\leftrightarrow G = 1/R$ و $L \\leftrightarrow C$!"
    }
  },
  9: {
    title: "حل مثال 2(a)–(b) — $\\omega_0 = 25\\text{ krad/s}$, $Q = 1600$, $B = 15.625\\text{ rad/s}$",
    summary: "بيحسب $\\omega_0 = 25\\text{ krad/s}$ و $Q = 1600$ (عالي جداً!) و $B = 15.625\\text{ rad/s}$ ضيق جداً، ويطلع $\\omega_1 = 24{,}992$ و $\\omega_2 = 25{,}008\\text{ rad/s}$.",
    givens: "$R = 8\\times 10^3\\,\\Omega$, $L = 0.2\\times 10^{-3}\\text{ H}$, $C = 8\\times 10^{-6}\\text{ F}$.",
    steps: [
      {
        heading: "1. مطلوب (a) السطر الأول — حساب $\\omega_0$",
        body: "جوه الجذر: $LC = (0.2\\times 10^{-3})(8\\times 10^{-6}) = 16\\times 10^{-10}$. جذرها $4\\times 10^{-5}$، ومقلوبها $10^5/4 = 25{,}000\\text{ rad/s} = 25\\text{ krad/s}$."
      },
      {
        heading: "2. مطلوب (a) السطر التاني — حساب الـ Quality Factor $Q$",
        body: "ليه الـ $R$ هنا **في البسط** مش في المقام زي الـ series؟ لأن في الـ parallel، كل ما $R$ تكبر، التيار اللي بيتسرب فيها بره الـ $L$–$C$ tank يقل، فالـ damping يقل والـ $Q$ يزيد! هنا $\\omega_0 L = (25\\times 10^3)(0.2\\times 10^{-3}) = 5\\,\\Omega$، يبقى $Q = 8000 / 5 = 1600$."
      },
      {
        heading: "3. مطلوب (a) السطر التالت — حساب الـ Bandwidth $B$",
        body: "$B = \\omega_0/Q = 25{,}000/1600 = 15.625\\text{ rad/s}$. وتقدر تتأكد بالقانون التاني $B = 1/(RC) = 1/(8000 \\times 8\\times 10^{-6}) = 15.625\\text{ rad/s}$ — نفس الرقم بالظبط!"
      },
      {
        heading: "4. مطلوب (b) — حساب $\\omega_1, \\omega_2$",
        body: "لأن $Q = 1600 \\gg 10$، تقريب $\\omega_0 \\mp B/2$ هنا دقيق جداً. نص الـ $15.625$ هو $7.8125$ (السلايد قرّبه لـ $7.812$). وبعد التقريب لأقرب عدد صحيح: $\\omega_1 = 24{,}992$ و $\\omega_2 = 25{,}008\\text{ rad/s}$."
      }
    ],
    watchOuts: [],
    selfCheck: {
      question: "ليه الـ bandwidth ($15.625\\text{ rad/s}$) صغير أوي مقارنة بـ $\\omega_0 = 25{,}000\\text{ rad/s}$؟",
      answer: "لأن الـ $Q = 1600$ ضخم ($B = \\omega_0/Q$)، وده بيخلي القمة بتاعة الـ resonance رفيعة جداً وحادة."
    }
  },
  10: {
    title: "حل مثال 2(c) — الباور ($6.25\\text{ mW}$) وغلطة Sadiku الشهيرة ($3.125\\text{ mW}$)",
    summary: "بيحسب التيار عند الـ resonance ($I_o = 1.25\\angle -90^\\circ\\text{ mA}$) والباور ($6.25\\text{ mW}$)، وبعدين بيقسم على 2 ويكتب $3.125\\text{ mW}$ عند $\\omega_1, \\omega_2$ — ودي **غلطة Sadiku الشهيرة** بسبب وجود ideal voltage source!",
    givens: "مصدر جهد مثالي $10\\sin\\omega t$ (يعني $V = 10\\angle -90^\\circ\\text{ V}$ بمرجع cos) على $R = 8\\text{ k}\\Omega \\parallel L \\parallel C$.",
    steps: [
      {
        heading: "1. السطر الأول والتاني — حساب $I_o$ عند الـ resonance",
        body: "عند $\\omega_0$، تأثير $L$ و $C$ بيلغوا بعض ($L\\parallel C$ كأنهم **open circuit**)، فيتبقى $Y = 1/R$ (يعني $Z = R = 8\\text{ k}\\Omega$). ليه السلايد كتب زاوية الجهد $-90^\\circ$؟ عشان الـ phasors مرجعها الـ cosine، يعني $10\\sin\\omega t = 10\\cos(\\omega t - 90^\\circ)$! لما تقسم على $8000\\,\\Omega$ يطلع $I_o = 1.25\\angle -90^\\circ\\text{ mA}$."
      },
      {
        heading: "2. السطر التالت والرابع — الباور $P(\\omega_0)$ بطريقتين",
        body: "التيار كله ماشي في المقاومة $R$ عند الـ resonance. وعشان إحنا شغالين بـ **peak** phasors (ده سبب وجود النص $\\frac{1}{2}$ في القانون!): $P = \\frac{1}{2}|I_o|^2 R = 6.25\\text{ mW}$، أو $P = \\frac{V_m^2}{2R} = \\frac{100}{16{,}000} = 6.25\\text{ mW}$."
      },
      {
        heading: "3. آخر سطر — السلايد كاتب $P(\\omega_1, \\omega_2) = 3.125\\text{ mW}$",
        body: "السلايد قسم الباور على 2 وكتب $P = V_m^2/(4R) = 3.125\\text{ mW}$ عند الـ half-power frequencies. بص على التنبيه المهم تحت عشان تفهم ليه الكلام ده مش دقيق مع الرسمة اللي في سلايد 8!"
      }
    ],
    watchOuts: [
      "**غلطة مفاهيمية من Sadiku (اعرف الاتنين للامتحان!):** في سلايد 8 المصدر *ideal voltage source* قيمته $10\\sin\\omega t$، يعني بيثبت الجهد على المقاومة $R$ عند $10\\text{ V}$ peak عند **أي** تردد! فالباور الحقيقي في المقاومة هيفضل $V_m^2/(2R) = 6.25\\text{ mW}$ حتى عند $\\omega_1$ و $\\omega_2$! إنما $P = 3.125\\text{ mW}$ بتتحقق بس لو المصدر **current source** (وقتها $|V|$ بينزل لـ $1/\\sqrt{2}$). خليك عارف رقم الكتاب ($3.125\\text{ mW}$) والسبب الفيزيائي الصح!"
    ],
    selfCheck: {
      question: "عند $\\omega_1$، إيه اللي بيحصل لقيمة التيار الكلي $|I_o|$ لما يكون $10\\sin\\omega t$ ideal voltage source؟",
      answer: "$|Y(\\omega_1)| = \\frac{\\sqrt{2}}{R}$، يعني $|I_o|$ actually *بيزيد* بمقدار $\\sqrt{2}$ ($1.768\\text{ mA}$) بزاوية $\\pm 45^\\circ$، فبيفضل $\\frac{1}{2}V_m|I_o|\\cos 45^\\circ = 6.25\\text{ mW}$!"
    }
  },
  11: {
    title: "مثال 3 — Non-Ideal Parallel Tank Resonance ($\\omega_0 = 2\\text{ rad/s}$)",
    summary: "بيحسب الـ resonant frequency الحقيقية لدائرة parallel فيها inductor معاه مقاومة داخلية series ($2\\text{ H} + 2\\,\\Omega$)، عن طريق جمع الـ admittances $\\mathbf{Y}$ ومساواة الجزء التخيلي بالصفر فتطلع $\\omega_0 = 2\\text{ rad/s}$.",
    givens: "الرسمة فوق على اليمين: current source $I_m\\cos\\omega t$ parallel مع $0.1\\text{ F}$ و $10\\,\\Omega$ وفرع coil عملي ($2\\text{ H}$ series مع $2\\,\\Omega$).",
    steps: [
      {
        heading: "1. ليه جمعنا الـ $\\mathbf{Y}$ مش الـ $\\mathbf{Z}$؟",
        body: "بص على الرسمة فوق على اليمين: عندنا 3 فروع متوصلة **parallel**. في الـ parallel، الـ admittances **بتتجمع** على طول ($\\mathbf{Y} = Y_C + Y_R + Y_{\\text{coil}}$) وده أسهل بكتير من كسور التوازي! الفرع الأول ($0.1\\text{ F}$) بيدي $j\\omega(0.1)$. الفرع التاني ($10\\,\\Omega$) بيدي $1/10 = 0.1$. الفرع التالت ($2\\,\\Omega$ series مع $2\\text{ H}$) الـ impedance بتاعته $2 + j2\\omega$، يبقى الـ admittance بتاعته $1/(2 + j2\\omega)$."
      },
      {
        heading: "2. ضربنا فوق وتحت في المرافق عشان نطلع الـ $j$ من المقام!",
        body: "عشان نفصل الجزء الحقيقي عن الجزء التخيلي في الكسر $\\frac{1}{2 + j2\\omega}$، بنضرب بسط ومقام في المرافق (conjugate) $(2 - j2\\omega)$: المقام بيبقى $(2)^2 + (2\\omega)^2 = 4 + 4\\omega^2$ (حقيقي تماماً!)، والبسط بيبقى $2 - j2\\omega$."
      },
      {
        heading: "3. ساوى $\\operatorname{Im}(\\mathbf{Y}) = 0$ وحل عشان $\\omega_0$",
        body: "عند الـ resonance (unity power factor)، الجزء التخيلي لـ $\\mathbf{Y}$ بصفر: $0.1\\omega_0 - \\frac{2\\omega_0}{4 + 4\\omega_0^2} = 0$. لأننا بندور على تردد AC غير صفري ($\\omega_0 \\ne 0$)، نقسم على $\\omega_0$: $0.1 = \\frac{2}{4 + 4\\omega_0^2}$. اضرب طرفين في وسطين: $0.4 + 0.4\\omega_0^2 = 2 \\implies 0.4\\omega_0^2 = 1.6 \\implies \\omega_0^2 = 4 \\implies \\omega_0 = 2\\text{ rad/s}$."
      }
    ],
    watchOuts: [
      "لما يكون الـ inductor معاه مقاومة series ($2\\,\\Omega$)، **إياك** تستخدم $1/\\sqrt{LC}$ على طول! لازم تكتب $\\mathbf{Y}$ وتحل $\\operatorname{Im}(\\mathbf{Y}) = 0$.",
      "ملحوظة رياضية: $\\omega_0 = 0$ كمان بتحقق المعادلة بس ده الـ DC التافه، عشان كده بنقسم على $\\omega_0$ ونسيبنا منها."
    ],
    selfCheck: {
      question: "قارن بين $1/\\sqrt{LC}$ والتردد الحقيقي $\\omega_0 = 2\\text{ rad/s}$ هنا.",
      answer: "$1/\\sqrt{(2)(0.1)} = \\sqrt{5} \\approx 2.236\\text{ rad/s}$، بس مقاومة الـ $2\\,\\Omega$ نزلت الـ resonance لـ $2.00\\text{ rad/s}$."
    }
  },
  12: {
    title: "مثال 4 (المعطيات) — ضبط المكثف المتغير $C$ + غلطة رسم في السلايد",
    summary: "مسألة ضبط قيمة capacitor متغير $C$ في دائرة parallel متغذية بـ $i(t) = 10\\sin t\\text{ A}$ ($\\omega = 1$) بحيث الجهد $v(t) = V_o\\sin t$ يبقى in phase مع $i(t)$، وبعدين حساب $V_o$.",
    givens: "الرسمة تحت: $i(t) = 10\\sin t\\text{ A}$ ($\\omega = 1$) parallel مع $\\frac{2}{3}\\text{ H}$ (مرسومة غلط كمقاومة!) و $1\\text{ F}$ وفرع $(1\\,\\Omega + C)$.",
    steps: [
      {
        heading: "1. اقرأ التردد المطلوب وشرط الـ in-phase",
        body: "من $i(t) = 10\\sin(1\\cdot t)$ بنعرف إن التردد ثابت عند $\\omega = 1\\text{ rad/s}$. ومعنى إن $v(t) = V_o\\sin t$ يكون **in phase** مع $i(t)$ إن زاوية الـ impedance $\\mathbf{Z}$ بصفر — يعني $\\mathbf{Z}$ (أو $1/\\mathbf{Z}$) **purely real** عند $\\omega = 1$."
      },
      {
        heading: "2. خد بالك من غلطة الرمز في الرسمة",
        body: "بص على أول عنصر على الشمال مكتوب جنبه $\\frac{2}{3}\\text{ H}$: اللي رسم السلايد غلط وحط رمز **مقاومة** (zigzag) بدل رمز inductor! وحدته (Henry) بتأكد إنه inductor، وفي سلايد 13 اتصلحت واتترسمت coil صح."
      }
    ],
    watchOuts: [
      "**غلطة رمز في الرسمة ص 12:** فرع $\\frac{2}{3}\\text{ H}$ مرسوم بالغلط كـ resistor بدل inductor coil. سلايد 13 صلحته ورسمته صح."
    ],
    selfCheck: {
      question: "معناها إيه في الدوائر إن $v(t) = V_o\\sin t$ يبقى in phase مع $i(t) = 10\\sin t$؟",
      answer: "يعني الـ driving-point impedance $\\mathbf{Z}(j1)$ زاويتها صفر (purely real) — يعني حالة unity power-factor resonance."
    }
  },
  13: {
    title: "حل مثال 4 (1/2) — حساب الـ Admittance $1/\\mathbf{Z}$ عند $\\omega = 1\\text{ rad/s}$",
    summary: "بيعوض الدائرة في الـ phasor domain (وبعد ما صلح رمز الـ $\\frac{2}{3}\\text{ H}$!) ويكتب مجموع الـ 3 admittances على التوازي، ويعوض $\\omega = 1$ ويفصل الحقيقي عن التخيلي.",
    givens: "الرسمة فوق: 3 فروع parallel هي $j\\omega(2/3)$ و $1/(j\\omega)$ و $(1 + 1/(j\\omega C))$ عند $\\omega = 1$.",
    steps: [
      {
        heading: "1. الرسمة فوق والسطر الأول — اجمع الـ 3 admittances",
        body: "لاحظ إن الـ coil اتصلحت واتترسمت صح $j\\omega(2/3)$. وبما إن الفروع parallel، اجمع مقلوب كل فرع: الـ inductor بيدي $\\frac{3}{j2\\omega}$، والـ capacitor الثابت بيدي $j\\omega$، وفرع الـ $R$–$C$ بيدي $\\frac{1}{1 + 1/(j\\omega C)}$."
      },
      {
        heading: "2. السطر التاني (أول نص) — عوض $\\omega = 1$",
        body: "استخدم $\\frac{1}{j} = -j$ فتطلع $\\frac{3}{j2} = -j1.5$، والتانية $+j$. وفي الكسر التالت اضرب بسط ومقام في $jC$ عشان تطير الكسر اللي جوه المقام: يطلع $\\frac{jC}{1 + jC}$."
      },
      {
        heading: "3. السطر التاني (تاني نص) — اجمع واضرب في المرافق",
        body: "اجمع $-j1.5 + j = -j0.5$. وبعدين اضرب $\\frac{jC}{1 + jC}$ فوق وتحت في المرافق $(1 - jC)$: البسط بيبقى $jC(1 - jC) = jC - j^2 C^2 = C^2 + jC$ (عشان $-j^2 = +1$!)، والمقام بيبقى $1 + C^2$."
      }
    ],
    watchOuts: [],
    selfCheck: {
      question: "ليه $-j1.5 + j1$ فضل سالب ($-j0.5$)؟",
      answer: "عشان عند $\\omega=1$، الـ inductor بيسحب reactive current أكتر من الـ $1\\text{ F}$ capacitor، ففرع $C$ المتغير لازم يعوضنا بـ $+j0.5$ عشان يلغيه!"
    }
  },
  14: {
    title: "حل مثال 4 (2/2) — حساب $C = 1\\text{ F}$ و $V_o = 20\\text{ V}$",
    summary: "بيساوي الجزء التخيلي بصفر فيطلع $(C - 1)^2 = 0 \\implies C = 1\\text{ F}$، وبعدين يعوض بيه عشان يطلع $\\mathbf{Z} = 2\\,\\Omega$ ومنها $V_o = 20\\text{ V}$.",
    givens: "معادلة $1/\\mathbf{Z}$ من سلايد 13 وتيار المصدر $I = 10\\text{ A}$.",
    steps: [
      {
        heading: "1. السطر الأول — ساوى الجزء التخيلي بالصفر عشان تجيب $C$",
        body: "عشان $v(t)$ و $i(t)$ يبقوا in phase: $0 = -0.5 + \\frac{C}{1 + C^2}$. اضرب الطرفين في $2(1 + C^2)$: $2C = 1 + C^2 \\implies C^2 - 2C + 1 = (C - 1)^2 = 0$، يعني حل وحيد مكرر هو $C = 1\\text{ F}$!"
      },
      {
        heading: "2. السطر التاني — احسب المقاومة الحقيقية $\\mathbf{Z}$",
        body: "بما إن الجزء التخيلي بقى صفر عند $C = 1$، هيتبقى الجزء الحقيقي بس: $\\frac{1}{\\mathbf{Z}} = \\frac{1^2}{1 + 1^2} = \\frac{1}{2}\\text{ S}$. اقلب الكسر تطلع $\\mathbf{Z} = 2\\,\\Omega$."
      },
      {
        heading: "3. آخر سطرين — احسب $V_o$",
        body: "بقانون أوم: $V = \\mathbf{Z}I = (2)(10) = 20\\text{ V}$. ولأن الزاوية صفر، $v(t) = 20\\sin(t)\\text{ V}$، يعني $V_o = 20\\text{ V}$."
      }
    ],
    watchOuts: [],
    selfCheck: {
      question: "بما إن $(C - 1)^2 = 0$ جذر مكرر عند $C = 1$، إيه أقصى قيمة موجبة للـ susceptance $\\frac{C}{1+C^2}$ ممكن يطلعها الفرع ده عند $\\omega=1$؟",
      answer: "بمتباينة AM-GM، دايماً $\\frac{C}{1+C^2} \\le \\frac{1}{2} = 0.5\\text{ S}$ وأقصى قيمة بتحصل عند $C = 1\\text{ F}$ بس!"
    }
  },
  15: {
    title: "مثال 5 (المعطيات) — تصميم Parallel RLC ($25\\text{ mS}, Q=80, \\omega_0=200\\text{ k}$)",
    summary: "مسألة تصميم عكسي: مديك لدائرة parallel RLC قيمة الـ resonant admittance ($25\\times 10^{-3}\\text{ S}$) و $Q = 80$ و $\\omega_0 = 200\\text{ krad/s}$، ومطلوب قيم $R, L, C$ و $B$ و $\\omega_1, \\omega_2$.",
    givens: "Parallel RLC: $Y(\\omega_0) = 25\\times 10^{-3}\\text{ S}$, $Q = 80$, $\\omega_0 = 200\\text{ krad/s}$.",
    steps: [
      {
        heading: "1. رتب خطوات الحل الصح",
        body: "عندنا 3 مجاهيل ($R, L, C$) و 3 معطيات. هنمشي بالترتيب: (1) من $Y_0$ نجيب $R$ على طول لأن $L$ و $C$ بيلغوا بعض عند الـ resonance؛ (2) من $Q = \\omega_0 RC$ نجيب $C$؛ (3) من $\\omega_0 = 1/\\sqrt{LC}$ نجيب $L$. وبعدين $B = \\omega_0/Q$ و $\\omega_{1,2}$."
      }
    ],
    watchOuts: [],
    selfCheck: {
      question: "ليه بنقدر نطلع $R$ مباشرة من $Y(\\omega_0)$؟",
      answer: "عشان عند الـ resonance في دائرة parallel RLC، $j\\omega_0 C + 1/(j\\omega_0 L) = 0$ ويتبقى $\\mathbf{Y}(\\omega_0) = 1/R$."
    }
  },
  16: {
    title: "حل مثال 5 (1/2) — حساب $R = 40\\,\\Omega$, $C = 10\\,\\mu\\text{F}$, $L = 2.5\\,\\mu\\text{H}$",
    summary: "بيحسب القيم التلاتة بالترتيب ($R = 40\\,\\Omega$, $C = 10\\,\\mu\\text{F}$, $L = 2.5\\,\\mu\\text{H}$) وبيرسم الدائرة تحت.",
    givens: "$Y(\\omega_0) = 25\\times 10^{-3}\\text{ S}$, $Q = 80$, $\\omega_0 = 200\\times 10^3\\text{ rad/s}$.",
    steps: [
      {
        heading: "1. السطر الأول — جيب $R$ من $Y$",
        body: "عند الـ resonance: $Y = 1/R$. اقلب القيمة تطلع $R = 1/(25\\times 10^{-3}) = 1000/25 = 40\\,\\Omega$."
      },
      {
        heading: "2. السطر التاني — جيب $C$ من $Q$",
        body: "استخدم صيغة المكثف في الـ parallel: $Q = \\omega_0 RC$ (مش صيغة الـ series!). يبقى $C = \\frac{Q}{\\omega_0 R} = \\frac{80}{(200\\times 10^3)(40)} = \\frac{80}{8\\times 10^6} = 10\\,\\mu\\text{F}$."
      },
      {
        heading: "3. السطر التالت — جيب $L$ من $\\omega_0$",
        body: "ربّع $\\omega_0 = 1/\\sqrt{LC}$ تبقى $L = 1/(\\omega_0^2 C)$. وبما إن $\\omega_0^2 = 4\\times 10^{10}$ و $C = 10\\times 10^{-6}$، المقام بيساوي $4\\times 10^5$ وتطلع $L = 2.5\\,\\mu\\text{H}$. اتأكد: $Q = R/(\\omega_0 L) = 40/0.5 = 80$ بالظبط!"
      }
    ],
    watchOuts: [
      "ملاحظة صغيرة على الرسمة تحت: راسمة voltage source بدل current source مع $R, L, C$. ده مش مأثر على قيم $Y, R, L, C$ بس لو هنحسب half-power يبقى المفروض current source."
    ],
    selfCheck: {
      question: "قيمة الـ bandwidth $B$ بوحدة rad/s بتساوي كام؟",
      answer: "$B = \\omega_0/Q = 200{,}000/80 = 2500\\text{ rad/s}$ ($2.5\\text{ krad/s}$)."
    }
  },
  17: {
    title: "حل مثال 5 (2/2) — $B = 2.5\\text{ krad/s}$ وغلطة خطيرة في $\\omega_1, \\omega_2$",
    summary: "بيحسب $B = 2.5\\text{ krad/s}$ صح، بس في السطر التاني والتالت بيعمل **غلطة خطيرة**: بينسى يقسم $B = 2.5$ على $2$ (فبيطلع $197.5$ و $202.5$ بدل الصح **$198.75$ و $201.25\\text{ krad/s}$**!) وكمان كاتب $\\omega_1$ مرتين!",
    givens: "$\\omega_0 = 200\\text{ krad/s}$, $Q = 80$.",
    steps: [
      {
        heading: "1. السطر الأول — حساب $B$ (صح)",
        body: "$B = \\omega_0/Q = (200\\times 10^3)/80 = 2.5\\text{ krad/s}$. وتأكد بـ $1/(RC) = 1/(40\\times 10\\mu) = 2500\\text{ rad/s}$ — مظبوط!"
      },
      {
        heading: "2. السطر التاني والتالت — اكتشف الغلطتين في السلايد",
        body: "بما إن $Q = 80 > 10$، بنطبق $\\omega_{1,2} = \\omega_0 \\mp B/2$. السلايد **كاتب** القانون صح ($B/2$)، **لكن** عوض بـ $B = 2.5$ بدل $B/2 = 1.25$! فطلع أرقام غلط: $197.5$ و $202.5$ (الفرق بينهم $5 = 2B$!). وكمان غلط في اسم السطر التالت فكتبه $\\omega_1$ بدل $\\omega_2$."
      },
      {
        heading: "3. القيم الصح لـ $\\omega_1$ و $\\omega_2$",
        body: "اقسم $B$ على 2 الأول: $B/2 = 2.5/2 = 1.25\\text{ krad/s}$. اطرح واجمع على $200$: تطلع $\\omega_1 = 198.75\\text{ krad/s}$ و $\\omega_2 = 201.25\\text{ krad/s}$. اتأكد: $201.25 - 198.75 = 2.5\\text{ krad/s} = B$!"
      }
    ],
    watchOuts: [
      "**غلطة خطيرة في السلايد (غلطتين حساب + غلطة اسم):** سلايد 17 عوضت بـ $B = 2.5$ بدل $B/2 = 1.25$ وسمت $\\omega_2$ باسم $\\omega_1$! وملحوظة مهمة: ورق Sec 4 ص 13 نقل نفس الغلطة دي بالحرف. في الامتحان دايماً اتأكد إن $\\omega_2 - \\omega_1 = B$ — الإجابات الصح هي **$198.75$ و $201.25\\text{ krad/s}$**!"
    ],
    selfCheck: {
      question: "ليه أول ما تشوف `197.5` و `202.5` تعرف فوراً إنهم غلط؟",
      answer: "عشان الفرق بينهم $202.5 - 197.5 = 5.0\\text{ krad/s}$، وده ضعف الـ bandwidth المحسوب ($B = 2.5\\text{ krad/s}$)!"
    }
  },
  18: {
    title: "مثال 6 (المعطيات) — 2nd-Order Passive Filter ($L=2\\text{ H}, R=2\\text{ k}\\Omega, C=2\\,\\mu\\text{F}$)",
    summary: "مطلوب تحدد نوع الـ filter وتحسب الـ corner frequency $\\omega_c$ لدائرة فيها $L = 2\\text{ H}$ series، وبعده $R = 2\\text{ k}\\Omega \\parallel C = 2\\,\\mu\\text{F}$ والخرج على التوازي.",
    givens: "الرسمة تحت على اليمين: $v_i(t)$ series مع $L = 2\\text{ H}$، والخرج $v_o(t)$ متاخد على $R = 2\\text{ k}\\Omega \\parallel C = 2\\,\\mu\\text{F}$.",
    steps: [
      {
        heading: "1. توقع نوع الـ filter بالمنطق قبل ما تحسب أي حاجة!",
        body: "شوف طرفين التردد على الرسمة: عند الـ **DC ($\\omega = 0$)**، الـ $L$ بيبقى short circuit والـ $C$ بيبقى open circuit، فـ $v_o = v_i$ ($H(0) = 1$). وعند التردد **العالي جداً ($\\omega \\to \\infty$)**، الـ $L$ بيبقى open والـ $C$ بيبقى short، فـ $v_o = 0$ ($H(\\infty) = 0$). وجود عنصرين بيخزنوا طاقة ($L, C$) يخليها **2nd-order Low-Pass Filter**!"
      }
    ],
    watchOuts: [],
    selfCheck: {
      question: "قارن الدائرة دي بدائرة Sheet 4 ص 2!",
      answer: "هي بالظبط نفس شكل الـ 2nd-order low-pass filter: series $L$ و shunt $(R\\parallel C)$!"
    }
  },
  19: {
    title: "حل مثال 6 (1/2) — استنتاج $H(s)$ و $H(\\omega)$ و $|H(\\omega)|$",
    summary: "بيستخدم voltage divider في الـ $s$-domain عشان يطلع Eq. (1)–(2): $H(\\omega) = \\frac{R}{-\\omega^2 RLC + j\\omega L + R}$، وبيأكد إنها 2nd-order LPF ويكتب معادلة الـ magnitude Eq. (3).",
    givens: "Series $sL$ وبعدها parallel $(R \\parallel \\frac{1}{sC})$.",
    steps: [
      {
        heading: "1. Eq. (1) — اعمل Voltage Divider في الـ $s$-Domain",
        body: "اعتبر $R\\parallel \\frac{1}{sC}$ بلوك واحد اسمه $Z_p(s)$ وهو series مع $sL$. يبقى $H(s) = \\frac{Z_p}{sL + Z_p}$. ليه بدأنا بـ $s$؟ عشان الشغل الجبري بـ $sL$ و $1/(sC)$ أنضف وبعدين في الآخر نعوض $s = j\\omega$."
      },
      {
        heading: "2. بسط $R \\parallel \\frac{1}{sC}$ وعوض تاني",
        body: "ضربهم على جمعهم بيدي $\\frac{R/sC}{R + 1/sC}$. اضرب بسط ومقام في $sC$ عشان تطير الكسور: $\\frac{R}{1 + sRC}$. عوض بيها في Eq. (1) واضرب بسط ومقام في $(1 + sRC)$ تطلع $H(s) = \\frac{R}{s^2 RLC + sL + R}$."
      },
      {
        heading: "3. Eq. (2) — عوض $s = j\\omega$ واتأكد من نوع الـ filter",
        body: "بما إن $(j\\omega)^2 = -\\omega^2$، المقام بيبقى $(R - \\omega^2 RLC) + j\\omega L$. شوف الأطراف: $H(0) = R/R = 1$ (بيعدي DC) و $H(\\infty) = 0$ (بيمنع الترددات العالية) — يبقى **2nd-order low-pass filter**!"
      },
      {
        heading: "4. Eq. (3) — خد الـ Magnitude $|H(\\omega)|$",
        body: "مقدار الكسر بيساوي مقدار البسط على مقدار المقام. البسط $R$ حقيقي وموجب. المقام حقيقي + تخيلي، يبقى مقداره $\\sqrt{\\text{Re}^2 + \\text{Im}^2}$."
      }
    ],
    watchOuts: [],
    selfCheck: {
      question: "شوف الـ damping factor $\\zeta$ بتاع الـ filter ده: overdamped ولا underdamped؟",
      answer: "$\\omega_n = 1/\\sqrt{LC} = 500\\text{ rad/s}$ و $2\\zeta\\omega_n = 1/(RC) = 250 \\implies \\zeta = 0.25$ (underdamped، يعني الكسب بيعلى شوية فوق $1$ قرب $468\\text{ rad/s}$ قبل ما ينزل تحت $-3\\text{ dB}$ من كسب الـ DC عند $742\\text{ rad/s}$)."
    }
  },
  20: {
    title: "حل مثال 6 (2/2) — حساب $\\omega_c = 742\\text{ rad/s}$",
    summary: "بيساوي $|H(\\omega_c)| = 1/\\sqrt{2}$ (نقطة الـ half-power بالنسبة للـ DC gain اللي بيساوي 1)، وبيربع المعادلة عشان يطير الجذر ويحلها كمعادلة تربيعية في $\\omega_c^2$ ويطلع $\\omega_c = 742\\text{ rad/s}$.",
    givens: "$R = 2\\text{ k}\\Omega$, $L = 2\\text{ H}$, $C = 2\\,\\mu\\text{F}$ $\\implies LC = 4\\times 10^{-6}$, $L/R = 10^{-3}$.",
    steps: [
      {
        heading: "1. ليه الـ $\\frac{1}{\\sqrt{2}}$ بقت $2$ لما ربّعنا؟",
        body: "ساوينا $|H(\\omega_c)| = 1/\\sqrt{2}$. لما **تربّع** الطرفين عشان تشيل الجذر: $\\frac{1}{2} = \\frac{R^2}{(R - \\omega_c^2 RLC)^2 + \\omega_c^2 L^2}$. بعد كده **اقسم بسط ومقام على $R^2$** وشقلب الكسر (اضرب طرفين في وسطين): الـ $\\frac{1}{2}$ بتتقلب وتبقى **$2$** على الشمال!"
      },
      {
        heading: "2. عوض بالأرقام وحول $\\omega_c$ لـ krad/s",
        body: "احسب $LC = 4\\times 10^{-6}$ و $L/R = 10^{-3}$. لما نفترض إن $\\omega_c$ بوحدة **krad/s**، بنعوض مكانها بـ $10^3\\omega_c$ فتطير $10^{-6}$ و $10^{-3}$ ونرتاح من الأصفار!"
      },
      {
        heading: "3. فك القوس وحل المعادلة التربيعية في $x = \\omega_c^2$",
        body: "فك $(1 - 4\\omega_c^2)^2 = 1 - 8\\omega_c^2 + 16\\omega_c^4$. اجمع $+\\omega_c^2$ يبقى $1 - 7\\omega_c^2 + 16\\omega_c^4 = 2$. هات الـ $2$ الناحية التانية: $16\\omega_c^4 - 7\\omega_c^2 - 1 = 0$. بالقانون العام: $\\omega_c^2 = \\frac{7 \\pm \\sqrt{49 + 64}}{32} = 0.5509$ أو $-0.1134$."
      },
      {
        heading: "4. ارفض الجذر السالب وخذ الجذر التربيعي",
        body: "التردد الفيزيائي $\\omega_c$ لازم يكون حقيقي وموجب، فمستحيل $\\omega_c^2$ تبقى سالبة — نلغي $-0.1134$. ناخد جذر $0.5509$ تطلع $\\omega_c = 0.742\\text{ krad/s} = 742\\text{ rad/s}$."
      }
    ],
    watchOuts: [],
    selfCheck: {
      question: "ليه رفضنا الجذر $\\omega_c^2 = -0.1134$؟",
      answer: "عشان التردد الفيزيائي $\\omega_c$ لازم يكون حقيقي وموجب، يبقى لازم $\\omega_c^2 > 0$."
    }
  },
  21: {
    title: "مثال 7 (المعطيات) — تصميم Series Band-Stop / Notch Filter ($200\\text{ Hz}, B=100\\text{ Hz}$)",
    summary: "مسألة تصميم: احسب $L$ و $C$ لدائرة series RLC band-stop (notch) filter مقاومتها $R = 150\\,\\Omega$ عشان ترفض تردد $200\\text{ Hz}$ و bandwidth قيمته $100\\text{ Hz}$.",
    givens: "الرسمة تحت على اليمين: $v_i(t)$ series مع $R = 150\\,\\Omega$ و $C$ و $L$، والخرج $v_o(t)$ متاخد على $C$ و $L$ مع بعض.",
    steps: [
      {
        heading: "1. ليه الخرج على $C$ و $L$ مع بعض بيعمل Band-Stop Filter؟",
        body: "بص على الرسمة تحت على اليمين: عند الـ **DC ($\\omega = 0$)**، المكثف $C$ open circuit $\\implies v_o = v_i$ (بيعدي). عند التردد **العالي جداً**، الـ inductor $L$ open circuit $\\implies v_o = v_i$ (بيعدي). أما عند الـ **resonance ($\\omega = \\omega_0$)**، مجموع $j\\omega_0 L + 1/(j\\omega_0 C) = 0$ (كأنهم **short circuit!**)، فبيخلي $v_o = 0$ — وبيرفض الـ $200\\text{ Hz}$!"
      },
      {
        heading: "2. خد بالك من الوحدات (Hz مش rad/s!)",
        body: "السؤال مديك $f_0 = 200\\text{ Hz}$ و bandwidth $100\\text{ Hz}$، لكن قوانين $R/L$ و $1/\\sqrt{LC}$ بتشتغل بـ **rad/s**. لازم تضرب الاتنين في $2\\pi$ الأول!"
      }
    ],
    watchOuts: [
      "غلطة كتابية بسيطة في السلايد: مكتوب `in the following filter` بدل `in the following figure`."
    ],
    selfCheck: {
      question: "ليه لما تاخد $v_o$ على $L$ و $C$ الـ series مع بعض بيتكون Band-Stop filter؟",
      answer: "عشان عند الـ resonance $\\omega_0$، $j\\omega_0 L + 1/(j\\omega_0 C) = 0$ (بيتصرفوا كـ short circuit)، فـ $v_o(\\omega_0) = 0$ مع إن الترددات الواطية أوي والعالية أوي بتعدي!"
    }
  },
  22: {
    title: "حل مثال 7 — $L = 0.2387\\text{ H}$ و $C = 2.653\\,\\mu\\text{F}$ (+ غلطة أقواس)",
    summary: "بيحول $B$ و $f_0$ من Hz لـ rad/s، ويطلع $L = R/B = 0.2387\\text{ H}$، وبعدين $C = 1/(\\omega_0^2 L) = 2.653\\,\\mu\\text{F}$ (مع غلطة مطبعية بسيطة في أقواس المقام).",
    givens: "$R = 150\\,\\Omega$, $B_f = 100\\text{ Hz}$, $f_0 = 200\\text{ Hz}$.",
    steps: [
      {
        heading: "1. السطر الأول والتاني — حوّل $B$ وجيب $L$",
        body: "حوّل الـ bandwidth: $B = 2\\pi(100) = 200\\pi\\text{ rad/s}$. لأن الدائرة **series** RLC، يبقى $B = R/L$. اعزل $L = R/B = 150/(200\\pi) = 0.2387\\text{ H}$. (ليه جبنا $L$ الأول؟ عشان $B$ معتمدة على $R$ و $L$ بس، مش على $C$!)"
      },
      {
        heading: "2. السطر التالت والرابع — حوّل $f_0$ وجيب $C$",
        body: "حوّل التردد: $\\omega_0 = 2\\pi(200) = 400\\pi\\text{ rad/s}$. ومن $\\omega_0 = 1/\\sqrt{LC}$ تطلع $C = 1/(\\omega_0^2 L) = \\frac{1}{(400\\pi)^2(0.2387)} = 2.653\\,\\mu\\text{F}$."
      }
    ],
    watchOuts: [
      "**غلطة مطبعية في سلايد 22:** مقام $C$ مكتوب `(400π²(0.2387))` بدل `((400π)²(0.2387))` — نسي يحط أقواس حوالين `400π` فباينة كأن التربيع على `π` بس! لكن الحساب الفعلي ربّع `400π` كلها صح وطلع $2.653\\,\\mu\\text{F}$."
    ],
    selfCheck: {
      question: "قيمة الـ quality factor $Q$ للـ notch filter ده كام؟",
      answer: "$Q = f_0 / B_f = 200 / 100 = 2$."
    }
  },
  23: {
    title: "الختام — نهاية Chapter 3 Frequency Response",
    summary: "سلايد الختام المكتوب عليها `Thank You And Any Question?` مع بوكيه ورد. وكده مع Section 4 نبقى غطينا كل شرايح Chapter 3 بالكامل (67/67).",
    givens: "",
    steps: [
      {
        heading: "1. إيه اللي موجود في الصورة دي؟",
        body: "سلايد ختامية ديكورية في آخر `Freq response.pdf` مكتوب فيها **Thank You And Any Question?** وتحتيها بوكيه ورد أحمر وبينك — مفيش أي محتوى علمي جديد."
      },
      {
        heading: "2. مراجعة سريعة (الـ 4 غلطات اللي لازم تفتكرهم)",
        body: "قبل ما تقفل Chapter 3، افتكر الـ 4 غلطات اللي في السلايدات: (1) ص 10 باور الـ voltage-source parallel RLC ثابت $6.25\\text{ mW}$ قصاد رقم Sadiku ($3.125\\text{ mW}$)؛ (2) ص 12 رمز inductor $\\frac{2}{3}\\text{ H}$ مرسوم كمقاومة؛ (3) **ص 17 مثال 5 نسي يقسم $B$ على 2** (الصح $198.75$ و $201.25$ مش $197.5$ و $202.5$)؛ (4) ص 22 نسي أقواس حوالين $(400\\pi)^2$."
      }
    ],
    watchOuts: [],
    selfCheck: {
      question: "قول الـ 4 غلطات اللي لقيناهم في سلايدات Chapter 3 عشان تتجنبهم في الامتحان.",
      answer: "(1) ص 10 باور parallel RLC مع voltage source؛ (2) ص 12 inductor مرسوم كمقاومة؛ (3) **ص 17 نسي يقسم $B/2$** ($198.75, 201.25$ مش $197.5, 202.5$)؛ (4) ص 22 أقواس $(400\\pi)^2$."
    }
  }
};
