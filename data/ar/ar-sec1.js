window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["sec1"] = {
  1: {
    title: "[1] Capacitors — التركيب، قانون V–I، الـ Power والـ Energy",
    summary: "هنا بنتعرف على الـ capacitor كـ energy-storage element بيخزن طاقة في الـ electric field، وبنشوف تركيبه الفيزيائي، قوانين التفاضل والتكامل بين الـ voltage والـ current، معادلات الـ power والـ energy، وتصرفه في الـ DC steady-state.",
    givens: "التركيب الفيزيائي: لوحين موصلين متوازيين (parallel conducting plates) مساحتهم $A$ وبينهم مسافة $d$ ومادة عازلة (dielectric) في النص. الموصلات المذكورة: $\\text{Al, Cu, Fe}$. العوازل المذكورة: $\\text{air, plastic, glass}$.",
    steps: [
      {
        heading: "1. التركيب الفيزيائي وتخزين الطاقة في الـ Electric Field",
        body: "الـ capacitor عبارة عن لوحين من مادة موصلة (`موصل`) بينهم مادة عازلة (`عازل` / dielectric). لما بنوصل عليه voltage، بتتراكم شحنات متساوية وعكس بعض في الإشارة ($q^+$ و $q^-$) على اللوحين، وده بيخزن energy في الـ electric field اللي بينهم."
      },
      {
        heading: "2. الـ Passive Sign Convention وعلاقة V–I",
        body: "طالما الـ current $i$ داخل في الطرف الموجب للـ voltage، يبقى الـ current بيتناسب طردياً مع معدل تغير الـ voltage على الـ capacitor بالنسبة للزمن."
      },
      {
        heading: "3. صورة التكامل والـ Initial Condition",
        body: "لما بنكامل من $t_0$ لحد $t$ بنطلع الـ voltage مضاف ليه القيمة الابتدائية $v_c(t_0)$. ولو حطينا $t_0 = 0$ بنحصل على الصيغة الأساسية اللي بنحل بيها أغلب المسائل."
      },
      {
        heading: "4. الـ Power والـ Energy وملاحظتين مهمين جداً",
        body: "الـ power $P = vi$ بتكون موجبة لما الـ capacitor بيمتص (يخزن) energy وسالبة لما بيرجعها للدائرة (deliver). خلي بالك من الملاحظتين اللي على اليمين: (1) في حالة الـ DC steady-state، الـ voltage ثابت يعني $dv/dt = 0 \\Rightarrow i_c = 0$، فالـ capacitor بيتصرف كأنه Open Circuit (OC). (2) الـ voltage على الـ capacitor دالة متصلة (continuous function) — ما ينفعش ينط فجأة (طالما الـ current محدود)."
      }
    ],
    watchOuts: [
      "خلي بالك دايماً من الـ passive sign convention: لازم الـ $i$ يكون داخل في الطرف $+$ بتاع $v_c$.",
      "الـ voltage على الـ capacitor ما ينفعش ينط لحظياً غير لو فيه impulse current قيمته ما لا نهاية."
    ],
    selfCheck: {
      question: "ليه الـ capacitor بيتصرف كـ open circuit في الـ DC steady state، وإيه الكمية اللي لازم تفضل continuous عند $t=0$؟",
      answer: "في الـ DC steady state، الـ voltage ثابت فـ $dv_c/dt = 0 \\Rightarrow i_c = C\\,dv_c/dt = 0$ (يعني open circuit). والكمية اللي لازم تفضل continuous هي الـ capacitor voltage $v_c(t)$."
    }
  },
  2: {
    title: "[2] Inductors — الـ Magnetic Field، قانون V–I، الـ Power والـ Energy",
    summary: "هنا بنتعرف على الـ inductor كملف (coil) بيخزن طاقة في الـ magnetic field، قوانين التفاضل والتكامل بين الـ voltage والـ current، معادلات الـ power والـ energy، وتصرفه كـ short circuit في الـ DC واستمرارية الـ current.",
    givens: "التركيب الفيزيائي: سلك ملفوف (coil) بيمر فيه current $i$ وحواليه خطوط magnetic flux. بيخزن الـ energy في الـ magnetic field.",
    steps: [
      {
        heading: "1. التخزين في الـ Magnetic Field",
        body: "لما يمر current جوه الـ coil بيعمل magnetic field حوالين اللفات. على عكس الـ resistor اللي بتضيع الـ energy على شكل حرارة، الـ ideal inductor بيخزنها في الـ magnetic field ده."
      },
      {
        heading: "2. علاقات V–I التفاضلية والتكاملية",
        body: "الـ inductor voltage بيتناسب مع تفاضل الـ current بالنسبة للزمن. والعكس، الـ current بيساوي قيمته الابتدائية $i_L(t_0)$ زائد تكامل الـ voltage مقسوم على $L$."
      },
      {
        heading: "3. الـ Power وملاحظتين مهمين جداً",
        body: "الـ power $P = v\\cdot i$ موجبة لما الـ inductor بيخزن energy وسالبة لما بيطلعها للدائرة. الملاحظتين اللي على اليمين: (1) لو الـ current ثابت (DC)، يبقى $di/dt = 0 \\Rightarrow v_L = 0$، فالـ inductor بيتصرف كأنه Short Circuit (SC). (2) الـ current اللي ماشي في الـ inductor دالة متصلة (continuous) — ما ينفعش ينط فجأة."
      }
    ],
    watchOuts: [
      "افتكر الـ duality: الـ Capacitor بيرفض أي نطة مفاجئة في $v_c$ (في الـ DC = OC)؛ والـ Inductor بيرفض أي نطة مفاجئة في $i_L$ (في الـ DC = SC)."
    ],
    selfCheck: {
      question: "لو فيه DC current ثابت قيمته $5\\text{ A}$ ماشي في inductor قيمته $10\\text{ mH}$، يبقى $v_L$ و الـ stored energy $W_L$ بكام؟",
      answer: "$v_L = L\\frac{di}{dt} = 0\\text{ V}$ (لأنه short circuit)، والـ stored energy هتكون $W_L = \\frac{1}{2}(10\\times 10^{-3})(5^2) = 0.125\\text{ J}$."
    }
  },
  3: {
    title: "Sheet 1 — Problem 1(a): رسمة الـ Capacitor Current من Piecewise Voltage",
    summary: "بنحسب الـ capacitor current $i_c(t)$ من موجة voltage خطية على فترات (piecewise-linear) على capacitor قيمته $0.5\\,\\mu\\text{F}$ عن طريق حساب الـ slope في كل فترة زمنية.",
    givens: "$C = 0.5\\,\\mu\\text{F} = 0.5\\times 10^{-6}\\text{ F}$. من Figure (1): الـ $v_c(t)$ بيطلع بخط مستقيم من $0$ لـ $10\\text{ V}$ في الفترة $t\\in[0,2]\\text{ ms}$، وبينزل بخط مستقيم من $10\\text{ V}$ لـ $5\\text{ V}$ في الفترة $t\\in(2,3]\\text{ ms}$، وبيثبت عند $5\\text{ V}$ لـ $t > 3\\text{ ms}$.",
    steps: [
      {
        heading: "1. الفترة $t \\in [0, 2]\\text{ ms}$",
        body: "احسب الـ slope الثابت $\\Delta v / \\Delta t$ من النقطة $(0, 0)$ للنقطة $(2\\text{ ms}, 10\\text{ V})$، وبعدين اضربه في $C$."
      },
      {
        heading: "2. الفترة $t \\in (2, 3]\\text{ ms}$",
        body: "الـ voltage بينزل من $10\\text{ V}$ لـ $5\\text{ V}$ خلال $1\\text{ ms}$، فده بيدينا slope سالب."
      },
      {
        heading: "3. الفترة $t > 3\\text{ ms}$",
        body: "الـ voltage ثابت عند $5\\text{ V}$ يعني الـ slope بصفر، فالتيار بينزل لصفر. كده رسمة $i_c(t)$ عبارة عن pulse قيمتها $+2.5\\text{ mA}$ في $[0,2]\\text{ ms}$، و pulse قيمتها $-2.5\\text{ mA}$ في $(2,3]\\text{ ms}$، وصفر بعد $3\\text{ ms}$."
      }
    ],
    watchOuts: [
      "لازم تحول الـ milliseconds ($\\times 10^{-3}\\text{ s}$) قبل ما تحسب $\\text{V/s}$ علشان ما تغلطش بـ factor $1000$."
    ],
    selfCheck: {
      question: "ليه الـ $i_c(t)$ بينط فجأة عند $t = 2\\text{ ms}$ و $t = 3\\text{ ms}$ مع إن الـ $v_c(t)$ متصل (continuous)؟",
      answer: "علشان $v_c(t)$ فيه زوايا حادة (خطوط مستقيمة بميول مختلفة). وتفاضل أي إشارة piecewise-linear متصلة بيطلع step/pulse signal غير متصلة."
    }
  },
  4: {
    title: "Sheet 1 — Problem 1(b): رسم الـ Power والـ Energy للـ Capacitor",
    summary: "بنضرب $v(t)$ في $i(t)$ علشان نرسم الـ instantaneous power $P(t)$ ونحدد فترات الـ absorb والـ deliver، وبنحسب ونرسم الـ stored energy $W_c(t) = \\frac{1}{2}Cv^2(t)$.",
    givens: "الـ $v(t)$ والـ $i(t)$ من صفحة 3 مع $C = 0.5\\,\\mu\\text{F}$.",
    steps: [
      {
        heading: "1. الـ Power في الفترة $[0, 2]\\text{ ms}$ (Absorbing)",
        body: "بما إن $i(t) = +2.5\\text{ mA}$ ثابت و $v(t)$ بيطلع خطياً من $0$ لـ $10\\text{ V}$، الـ $P(t)$ هتطلع خطياً من $0$ لـ $10\\text{ V} \\times 2.5\\text{ mA} = +25\\text{ mW}$. بما إنها موجبة فالـ capacitor بيمتص power."
      },
      {
        heading: "2. الـ Power في الفترة $(2, 3]\\text{ ms}$ (Delivering) و $t > 3\\text{ ms}$",
        body: "عند $t = 2^+\\text{ ms}$، التيار بينط لـ $-2.5\\text{ mA}$ بينما $v(2) = 10\\text{ V}$، فـ $P(2^+) = -25\\text{ mW}$. ولما الـ $v(t)$ بينزل خطياً لـ $5\\text{ V}$ عند $t = 3^-\\text{ ms}$، الـ $P(3^-) = 5\\text{ V} \\times (-2.5\\text{ mA}) = -12.5\\text{ mW}$. الإشارة السالبة معناها إن الـ capacitor بيعمل deliver للـ power. وبعد $3\\text{ ms}$ التيار بصفر فـ $P(t) = 0$."
      },
      {
        heading: "3. الـ Energy $W_c(t) = \\frac{1}{2}C v^2(t)$",
        body: "طالما $v(t)$ خطي في الفترتين $[0,2]$ و $(2,3]$، فـ $W_c(t)$ هتكون منحنى تربيعي (parabolic) في الفترتين، بتوصل لأعلى قيمة عند $t=2\\text{ ms}$ وبعدها بتثبت عند قيمة stored energy ثابتة لما $t \\ge 3\\text{ ms}$."
      }
    ],
    watchOuts: [
      "غلط مطبعي في خط الإيد على الصفحة: محور $P(t)$ مكتوب عليه `P(t) W` بدل `P(t) mW`! لأن $v$ بـ $\\text{V}$ و $i$ بـ $\\text{mA}$، فالقيم هي $+25\\text{ mW}$ و $-25\\text{ mW}$ و $-12.5\\text{ mW}$ (بالملي وات مش الوات).",
      "للتأكد من حلك: المساحة تحت منحنى $P(t)$ في $[0,2]\\text{ ms}$ هي $\\frac{1}{2}(2\\text{ ms})(25\\text{ mW}) = +25\\,\\mu\\text{J}$؛ والمساحة في $(2,3]\\text{ ms}$ هي $-\\frac{1}{2}(25+12.5)\\text{ mW}(1\\text{ ms}) = -18.75\\,\\mu\\text{J}$؛ الصافي $= 25 - 18.75 = 6.25\\,\\mu\\text{J}$، وهو بالظبط $W(3\\text{ ms})$."
    ],
    selfCheck: {
      question: "ليه $W_c(t)$ منحنى (parabolic) بينما $v(t)$ و $P(t)$ خطوط مستقيمة في $[0,2]\\text{ ms}$؟",
      answer: "لأن $v(t) \\propto t$ في $[0,2]\\text{ ms}$، فبالتالي $W_c(t) = \\frac{1}{2}Cv^2(t) \\propto t^2$ (parabola)، إنما $i$ ثابت فـ $P = vi \\propto t$ (خط مستقيم)."
    }
  },
  5: {
    title: "Sheet 1 — Problem 2: من Exponential Voltage لـ Capacitor Current",
    summary: "هنا بنجيب الـ current $i_c(t)$ لـ $t > 0$ في capacitor قيمته $0.01\\,\\mu\\text{F}$ لما نطبق عليه voltage بيتلاشى أسياً $v(t) = 100e^{-100t}u(t)\\text{ V}$.",
    givens: "$C = 0.01\\,\\mu\\text{F} = 0.01\\times 10^{-6}\\text{ F}$, $\\;v(t) = 100e^{-100t}u(t)\\text{ V}$. المطلوب $i_c(t)$ لـ $t > 0$.",
    steps: [
      {
        heading: "1. بسط $u(t)$ في الفترة $t > 0$",
        body: "بما إن السؤال طالب الحل عند $t > 0$ (يعني مستثني $t = 0$)، فدالة الـ unit step هتكون $u(t) = 1$، ويتبقى $v(t) = 100e^{-100t}\\text{ V}$."
      },
      {
        heading: "2. فاضل واضرب في $C$",
        body: "طبق القانون $i_c(t) = C\\,dv/dt$ وحول الناتج من Amperes لـ milliamperes."
      }
    ],
    watchOuts: [
      "خد بالك ليه السؤال اشترط $t > 0$: عند $t = 0$، الـ $v(t)$ بينط من $0$ لـ $100\\text{ V}$، وده رياضياً بيطلع impulse قيمته $C\\cdot 100\\,\\delta(t)$ وبنستثنيه لما نكتب $t>0$."
    ],
    selfCheck: {
      question: "كام قيمة $i_c(0^+)$ بوحدة الـ $\\mu\\text{A}$؟",
      answer: "$i_c(0^+) = -0.1\\,e^{0}\\text{ mA} = -0.1\\text{ mA} = -100\\,\\mu\\text{A}$."
    }
  },
  6: {
    title: "Sheet 1 — Problem 3 (جزء 1): Rectangular Current Pulse → Voltage",
    summary: "بنرسم الـ rectangular current pulse $i_c(t) = 10[u(t)-u(t-10^{-4})]\\,\\mu\\text{A}$ وبنكاملها علشان نطلع $v(t)$ في فترة وجود الـ pulse $0 < t < 10^{-4}\\text{ s}$.",
    givens: "$C = 100\\text{ pF} = 100\\times 10^{-12}\\text{ F}$, $\\;v_c(0) = -5\\text{ V}$, $\\;i_c(t) = 10[u(t)-u(t-10^{-4})]\\,\\mu\\text{A}$. المطلوب $v_c(t)$ لـ $t > 0$.",
    steps: [
      {
        heading: "1. ارسم شكل موجة التيار (`شكل موجة التيار`)",
        body: "الفرق $u(t) - u(t-10^{-4})$ بيساوي $1$ جوه الفترة $[0, 10^{-4})$ وصفر بره الفترة دي. يبقى $i_c(t)$ عبارة عن rectangular pulse ارتفاعها $10\\,\\mu\\text{A}$ من $t=0$ لـ $t=10^{-4}\\text{ s}$."
      },
      {
        heading: "2. كامل في الفترة الأولى ($0 < t < 10^{-4}\\text{ s}$)",
        body: "عوض بـ $v(0) = -5\\text{ V}$، و $C = 100\\times 10^{-12}\\text{ F}$، و $i_c(\\tau) = 10\\times 10^{-6}\\text{ A}$ في قانون تكامل الـ voltage."
      }
    ],
    watchOuts: [
      "ركز جداً في الأسس بتاعة 10: $\\frac{10\\times 10^{-6}}{100\\times 10^{-12}} = \\frac{10^{-5}}{10^{-10}} = 10^{5}\\text{ V/s}$."
    ],
    selfCheck: {
      question: "كام الـ slope بتاع $v(t)$ أثناء الـ current pulse، وامتى الـ $v(t)$ بيقطع الصفر؟",
      answer: "الـ slope هو $10^{5}\\text{ V/s}$. ولما نساوي $-5 + 10^5 t = 0$ بيطلع $t = 5\\times 10^{-5}\\text{ s} = 50\\,\\mu\\text{s}$."
    }
  },
  7: {
    title: "Sheet 1 — Problem 3 (جزء 2): ثبات الـ Voltage عند $t \\ge 10^{-4}\\text{ s}$",
    summary: "بنحسب الـ voltage اللي وصله الـ capacitor في آخر الـ current pulse ($t = 10^{-4}\\text{ s}$) وبنشرح ليه $v(t)$ بيفضل ثابت عند $5\\text{ V}$ لما $t \\ge 10^{-4}\\text{ s}$.",
    givens: "من صفحة 6: $v(t) = -5 + 10^5 t\\text{ V}$ في الفترة $0 < t < 10^{-4}\\text{ s}$، و $i_c(t) = 0$ لما $t \\ge 10^{-4}\\text{ s}$.",
    steps: [
      {
        heading: "1. تيار بصفر يعني voltage ثابت",
        body: "لما $t \\ge 10^{-4}\\text{ s}$، التيار بصفر فبالتالي $dv/dt = i_c/C = 0$. عشان كده الـ voltage بيفضل ثابت عند آخر قيمة وصلها عند $t = 10^{-4}\\text{ s}$."
      },
      {
        heading: "2. الإجابة النهائية الـ piecewise لـ $t > 0$",
        body: "اجمع الفترتين مع بعض في معادلة piecewise واحدة لـ $v(t)$."
      }
    ],
    watchOuts: [
      "أوعى تعوض بـ $i_c = 0$ جوه $v(0) + \\frac{1}{C}\\int_0^t 0\\,d\\tau$ وتكتب بالغط $-5\\text{ V}$ عند $t \\ge 10^{-4}$؛ لازم تبدأ التكامل من $t_0 = 10^{-4}\\text{ s}$ وتستخدم $v(10^{-4}) = +5\\text{ V}$!"
    ],
    selfCheck: {
      question: "ليه الـ capacitor voltage ما بيرجعش لصفر بعد ما الـ current pulse تخلص عند $t = 10^{-4}\\text{ s}$؟",
      answer: "لأن الـ ideal capacitor لما $i_c = 0$ (open circuit) ما عندوش مسار يفرغ فيه، فبيحافظ على شحنته ويفضل ثابت عند $5\\text{ V}$."
    }
  },
  8: {
    title: "Sheet 1 — Problem 4 (a, b, c): الـ Charge والـ Current وإشارة الـ Power",
    summary: "بنحسب الـ stored charge عند $t=0$ و $t\\to\\infty$، وبنجيب الـ capacitor current $i(t)$، وبنحدد هل الـ capacitor بيعمل absorb ولا deliver للـ power عند $t > 0$.",
    givens: "لـ $t \\ge 0$: $\\;v_c(t) = 5e^{-4000t}\\text{ V}$, $\\;C = 200\\text{ pF} = 200\\times 10^{-12}\\text{ F}$.",
    steps: [
      {
        heading: "Part (a): الـ Charge $q(t)$ عند $t = 0$ و $t \\to \\infty$",
        body: "اضرب $C$ في $v_c(t)$، وبعدين عوض باللحظتين المطلوبتين."
      },
      {
        heading: "Part (b): الـ Current $i(t)$ لـ $t \\ge 0$",
        body: "فاضل $v_c(t)$ بالنسبة لـ $t$ واضرب في $C$."
      },
      {
        heading: "Part (c): هل بيعمل Absorb ولا Deliver للـ Power عند $t > 0$؟",
        body: "اضرب $v(t)$ في $i(t)$. بما إن الـ exponential دايماً موجب والمعامل $-20\\times 10^{-6}$ سالب، فـ $P(t) < 0$ لكل $t > 0$، وده معناه إن الـ capacitor بيعمل deliver للـ power للدائرة."
      }
    ],
    watchOuts: [
      "خد بالك إن الأس بيتضاعف لما نحسب الـ power: $e^{-4000t}\\cdot e^{-4000t} = e^{-8000t}$."
    ],
    selfCheck: {
      question: "إجمالي الـ energy اللي الـ capacitor بيديها للدائرة من $t = 0$ لـ $t = \\infty$ كام؟",
      answer: "في البداية $W(0) = \\frac{1}{2}Cv(0)^2 = \\frac{1}{2}(200\\times 10^{-12})(25) = 2.5\\text{ nJ}$، و $W(\\infty) = 0$، فبيفرغ كل الـ $2.5\\text{ nJ}$ (ودي نفسها قيمة $\\int_0^\\infty 20\\times 10^{-6}e^{-8000t}\\,dt = 2.5\\text{ nJ}$)."
    }
  },
  9: {
    title: "Sheet 1 — Problem 5 & Problem 6(a): قوانين V–I للـ Inductor",
    summary: "هنا بنحل Problem 5 (تفاضل sinusoidal current فيها ترددين علشان نجيب $v_L$) و Problem 6(a) (تكامل exponential voltage على inductor مع $i_L(0)=0$).",
    givens: "Q5: $L = 2\\text{ mH} = 2\\times 10^{-3}\\text{ H}$, $\\;i_L(t) = 4\\sin(1000t) + \\sin(3000t)\\text{ A}$.\nQ6: $L = 4\\text{ mH} = 4\\times 10^{-3}\\text{ H}$, $\\;v_L(t) = 20e^{-2000t}\\text{ V}$ لـ $t>0$, $\\;i_L(0)=0$.",
    steps: [
      {
        heading: "Problem 5: الـ Inductor Voltage الناتج",
        body: "فاضل كل ترم sine بقاعدة السلسلة (chain rule)، وبعدين اضرب في $L = 2\\times 10^{-3}\\text{ H}$."
      },
      {
        heading: "Problem 6(a): الـ Inductor Current (تكامل غير محدود + $k$)",
        body: "اقسم $v_L(t)$ على $L = 4\\times 10^{-3}\\text{ H}$ يطلعلك $5000e^{-2000t}$، كامل مع ثابت $k$، وبعدين هات $k$ باستخدام $i_L(0)=0$."
      },
      {
        heading: "تطبيق الـ Initial Condition $i_L(0) = 0$",
        body: "عوض بـ $t = 0$ و $i_L(0) = 0$ علشان تطلع $k = 2.5\\text{ A}$."
      }
    ],
    watchOuts: [
      "سهو بسيط في خط الإيد في Q6: مكتوب `v_L = 20 e^{2000t}` وناقص إشارة السالب في الأس، لكن سطر التكامل اللي تحتها مباشرة صح وبيستخدم `e^{-2000t}` زي ما هو في Sheet 1 ($20e^{-2000t}\\text{ V}$)."
    ],
    selfCheck: {
      question: "كام قيمة الـ steady-state current $\\lim_{t\\to\\infty} i_L(t)$ في Problem 6(a)؟",
      answer: "لما $t \\to \\infty$، الـ $e^{-2000t} \\to 0$، فبالتالي $i_L(\\infty) = 2.5\\text{ A}$."
    }
  },
  10: {
    title: "Sheet 1 — Problem 6(b) & 6(c): الـ Power والـ Energy للـ Inductor",
    summary: "بنكمل Problem 6 وبنجيب الـ instantaneous power $P(t)$ والـ stored energy $W(t)$ في الـ inductor لـ $t > 0$.",
    givens: "من صفحة 9: $L = 4\\times 10^{-3}\\text{ H}$, $\\;v(t) = 20e^{-2000t}\\text{ V}$, $\\;i(t) = 2.5 - 2.5e^{-2000t}\\text{ A}$.",
    steps: [
      {
        heading: "Part (b): الـ Instantaneous Power $P(t)$",
        body: "اضرب $v(t)$ في $i(t)$ وخد $50$ عامل مشترك. لاحظ إن $e^{-2000t} > e^{-4000t}$ لكل $t > 0$، يعني $P(t) > 0$ (الـ inductor بيمتص/بيخزن energy)."
      },
      {
        heading: "Part (c): الـ Stored Energy $W(t)$",
        body: "خد $2.5$ عامل مشترك من $i(t) = 2.5(1 - e^{-2000t})$ قبل ما تربع، وبعدين فك القوس $(1 - e^{-2000t})^2$."
      }
    ],
    watchOuts: [
      "راجع الحساب: $\\frac{1}{2}(4\\times 10^{-3})(6.25) = 2\\times 10^{-3}\\times 6.25 = 0.0125\\text{ J} = 12.5\\text{ mJ}$."
    ],
    selfCheck: {
      question: "اتأكد إن $\\frac{dW}{dt}$ بتساوي $P(t)$ اللي جبناها في part (b).",
      answer: "$\\frac{dW}{dt} = 0.0125\\left(4000e^{-2000t} - 4000e^{-4000t}\\right) = 50(e^{-2000t} - e^{-4000t}) = P(t)$."
    }
  },
  11: {
    title: "Sheet 1 — Problem 7(a) & 7(b): تحديد نوع العنصر المجهول",
    summary: "بنقارن رسمتي الـ current والـ voltage علشان نحدد إن العنصر المجهول هو inductor، ونحسب قيمته $L = 10\\text{ mH}$، والـ energy المتخزنة عند $t = 1\\text{ s}$.",
    givens: "من Figure (2): الـ $i(t)$ بيطلع خطياً من $0$ لـ $10\\text{ A}$ في $[0, 1]\\text{ s}$ وبيثبت عند $10\\text{ A}$ لـ $t \\ge 1\\text{ s}$. وفي نفس الوقت $v(t) = 0.1\\text{ V}$ في $[0, 1)\\text{ s}$ و $0\\text{ V}$ لما $t > 1\\text{ s}$. الـ energy عند $t=0$ بتساوي $0$.",
    steps: [
      {
        heading: "Part (a): قارن الرسمتين وحدد العنصر",
        body: "في الفترة $0 < t < 1\\text{ s}$، ميل التيار $\\frac{di}{dt} = 10\\text{ A/s}$ بينما $v(t) = 0.1\\text{ V}$ (ثابت). وفي $t \\ge 1\\text{ s}$، الـ $\\frac{di}{dt} = 0$ و $v(t) = 0$. بما إن الـ voltage بيتناسب مع تفاضل الـ current، يبقى العنصر ده **inductor**."
      },
      {
        heading: "Part (b): الـ Stored Energy عند $t = 1\\text{ s}$",
        body: "عند $t = 1\\text{ s}$، التيار $i(1) = 10\\text{ A}$. عوض بـ $L = 10\\times 10^{-3}\\text{ H}$ و $i(1) = 10\\text{ A}$ في $\\frac{1}{2}Li^2$."
      }
    ],
    watchOuts: [
      "دايماً شوف الأول هل $v \\propto di/dt$ (inductor) ولا $i \\propto dv/dt$ (capacitor) ولا $v \\propto i$ (resistor) قبل ما تختار القانون."
    ],
    selfCheck: {
      question: "كام الـ energy المتخزنة في العنصر عند $t = 1.5\\text{ s}$؟",
      answer: "عند $t = 1.5\\text{ s}$، الـ $i(1.5) = 10\\text{ A}$ (ما تغيرش)، والـ $v = 0$ فـ $P = 0$؛ إذن $W_L(1.5) = 0.5\\text{ J}$."
    }
  },
  12: {
    title: "Sheet 1 — Problem 8(a) & 8(b): الـ Voltage وزمن الـ Zero-Crossing",
    summary: "بنحول $i_L(t)$ من $\\text{mA}$ لـ $\\text{A}$، وبنجيب الـ inductor voltage $v_L(t)$ لـ $t > 0$، وبنحل $v_L(t) = 0$ علشان نجيب لحظة تقاطعه مع الصفر.",
    givens: "$L = 100\\text{ mH} = 0.1\\text{ H}$; لـ $t \\ge 0$, $\\;i_L(t) = 20e^{-2000t} - 20e^{-4000t}\\text{ mA} = 20\\times 10^{-3}e^{-2000t} - 20\\times 10^{-3}e^{-4000t}\\text{ A}$.",
    steps: [
      {
        heading: "Part (a): هات معادلة $v_L(t)$ لـ $t > 0$",
        body: "الأول حول $i_L$ لـ Amperes ($20\\times 10^{-3}\\text{ A}$)، فاضل كل exponential term، واضرب في $L = 0.1\\text{ H}$."
      },
      {
        heading: "Part (b): الزمن $t > 0$ لما $v_L(t) = 0$",
        body: "ساوي $v_L(t) = 0$، واقسم الطرفين على $4e^{-2000t}$، وبعدين خد اللوغاريتم الطبيعي (ln)."
      }
    ],
    watchOuts: [
      "ملاحظة تقريب: الصفحة كاتبة $t = 3.467\\times 10^{-4}\\text{ s}$ (غالباً باستخدام $\\ln(0.5)\\approx -0.6934$)؛ القيمة الدقيقة هي $\\frac{\\ln 2}{2000} \\approx 3.4657\\times 10^{-4}\\text{ s} \\approx 0.3466\\text{ ms}$. الاتنين صح لحد 3 أرقام معنوية ($0.347\\text{ ms}$)."
    ],
    selfCheck: {
      question: "كام قيمة الـ inductor voltage المبدئية $v_L(0^+)$ بعد $t = 0$ مباشرة؟",
      answer: "$v_L(0^+) = -4e^0 + 8e^0 = +4\\text{ V}$."
    }
  },
  13: {
    title: "Sheet 1 — Problem 8(c) & 8(d) جزء 1: الـ Power وإشارة الـ Current",
    summary: "بنفك $P(t) = v_L(t)\\,i_L(t)$ لتلات حدود exponential، وبنبدأ part (d) بإننا نثبت إن $i_L(t) > 0$ لكل $t > 0$، فبالتالي إشارة الـ $P(t)$ بتعتمد بس على إشارة $v_L(t)$.",
    givens: "من صفحة 12: $v_L(t) = -4e^{-2000t} + 8e^{-4000t}\\text{ V}$ و $i_L(t) = 0.02\\left(e^{-2000t} - e^{-4000t}\\right)\\text{ A}$.",
    steps: [
      {
        heading: "Part (c): هات معادلة $P(t)$ لـ $t > 0$",
        body: "خد $0.02$ عامل مشترك من $i_L(t)$ واضرب القوسين حد بحد، وجمع الحدين اللي فيهم $e^{-6000t}$ ($+4 + 8 = +12$)."
      },
      {
        heading: "Part (d) الخطوة 1: افحص إشارة $i_L(t)$ لـ $t > 0$",
        body: "لأي $t > 0$، هيكون $-2000t > -4000t$، وده معناه إن $e^{-2000t} > e^{-4000t}$. عشان كده $i_L(t) = 0.02(e^{-2000t} - e^{-4000t}) > 0$ لكل $t > 0$. وبما إن $P = v\\cdot i$ و $i > 0$ دايماً، فإحنا محتاجين بس نبص على إشارة $v_L(t)$ (`نبص ع الجهد`)."
      }
    ],
    watchOuts: [
      "استخدام التحليل $P(t) = v_L(t)\\,i_L(t)$ بدل ما تحاول تحل $-0.08e^{-4000t} + 0.24e^{-6000t} - 0.16e^{-8000t} = 0$ بيخلي تحديد فترات الـ absorb والـ deliver أسرع وأضمن بكتير!"
    ],
    selfCheck: {
      question: "ليه $P(0^+) = 0$ مع إن $v_L(0^+) = 4\\text{ V} \\ne 0$؟",
      answer: "علشان $i_L(0) = 0.02(1 - 1) = 0\\text{ A}$، فـ $P(0^+) = 4 \\times 0 = 0\\text{ W}$ (وكمان $-0.08 + 0.24 - 0.16 = 0$)."
    }
  },
  14: {
    title: "Sheet 1 — Problem 8(d) جزء 2: فترات الـ Absorb والـ Deliver",
    summary: "بنستخدم لحظة تقاطع الـ voltage مع الصفر $t_0 = 3.467\\times 10^{-4}\\text{ s}$ كنقطة تحول، وبنعوض برقم قبلها ورقم بعدها علشان نعرف امتى الـ inductor بيعمل absorb وامتى بيعمل deliver.",
    givens: "من صفحة 12 و 13: $i_L(t) > 0$ لكل $t > 0$؛ $v_L(t) = 8e^{-4000t} - 4e^{-2000t}$؛ و $v_L(t) = 0$ عند $t_0 \\approx 3.467\\times 10^{-4}\\text{ s}$.",
    steps: [
      {
        heading: "1. حدد نقطة التحول في الإشارة (`نقطة التحول`)",
        body: "طالما $i_L(t) > 0$ دايماً لـ $t > 0$، فإشارة $P(t)$ بتعتمد كلياً على إشارة $v_L(t)$. من part (b)، الـ $v_L = 0$ عند $t_0 = 3.467\\times 10^{-4}\\text{ s}$، ودي نقطة التحول الوحيدة من $+$ لـ $-$ (أو العكس)."
      },
      {
        heading: "2. اختبر قبل $t_0$ ($t = 2\\times 10^{-4}\\text{ s}$)",
        body: "عوض بقيمة أصغر من $3.467\\times 10^{-4}\\text{ s}$، زي $t = 2\\times 10^{-4}\\text{ s}$، في معادلة $v_L(t)$."
      },
      {
        heading: "3. اختبر بعد $t_0$ ($t = 4\\times 10^{-4}\\text{ s}$)",
        body: "عوض بقيمة أكبر من $3.467\\times 10^{-4}\\text{ s}$، زي $t = 4\\times 10^{-4}\\text{ s}$، في معادلة $v_L(t)$."
      }
    ],
    watchOuts: [
      "سهو بسيط في خط الإيد: الصفحة كاتبة `من فقرة (c)` وهي تقصد زمن الـ zero-crossing $3.467\\times 10^{-4}\\text{ s}$ اللي جبناه في **part (b)**.",
      "فهم فيزيائي سريع: الـ $i_L(t)$ بيبدأ من $0$، وبيطلع لأعلى قيمة عند $t = 3.467\\times 10^{-4}\\text{ s}$ (عندها $di_L/dt = 0 \\Rightarrow v_L = 0$)، وبعدين بيرجع ينزل للصفر. طول ما $i_L$ بيزيد فالطاقة $W_L = \\frac{1}{2}Li_L^2$ بتزيد (absorbing)؛ ولما $i_L$ يقل فالطاقة بتقل (delivering)."
    ],
    selfCheck: {
      question: "عند اللحظة $t = 3.467\\times 10^{-4}\\text{ s}$ بالظبط، إيه اللي بيحصل لـ $i_L(t)$ و $W_L(t)$؟",
      answer: "بما إن $v_L = L\\frac{di_L}{dt} = 0$، فالـ $i_L(t)$ بيوصل لأعلى قيمة ليه ($5\\text{ mA}$) والـ stored energy $W_L(t)$ بتوصل لأعلى قيمة ($1.25\\,\\mu\\text{J}$) قبل ما تبدأ تفرغ."
    }
  }
};

window.STUDY_APP_AR.units["sheet1"] = {
  1: {
    title: "Sheet (1) — صفحة 1: الأسئلة من 1 لـ 6",
    summary: "الصفحة دي فيها 6 مسائل بتغطي التفاضل والتكامل للـ capacitor، والـ charge والـ energy والـ power، وكمان التفاضل والتكامل للـ inductor.",
    givens: "كل الـ 6 مسائل اللي في الصفحة دي محلولة بالكامل في Section 1 من صفحة 3 لحد صفحة 10.",
    steps: [
      {
        heading: "Question 1 — Piecewise Capacitor Waveform",
        body: "الـ voltage اللي في Figure (1) ($0\\to 10\\text{ V}$ في $[0,2]\\text{ ms}$، و $10\\to 5\\text{ V}$ في $[2,3]\\text{ ms}$، و $5\\text{ V}$ لـ $t\\ge 3\\text{ ms}$) متوصل على capacitor قيمته $0.5\\,\\mu\\text{F}$. (a) هات الـ current في الـ capacitor. (b) هات الـ energy والـ power للـ capacitor."
      },
      {
        heading: "Question 2 — Exponential Capacitor Voltage",
        body: "capacitor قيمته $0.01\\,\\mu\\text{F}$ عليه $v(t) = 100e^{-100t}u(t)\\text{ V}$. هات الـ current اللي ماشي في الـ capacitor لـ $t > 0$."
      },
      {
        heading: "Question 3 — Rectangular Current Pulse",
        body: "عند $t = 0$، كان $v_c(0) = -5\\text{ V}$ على capacitor قيمته $100\\text{ pF}$، وتياره $i_c(t) = 10[u(t)-u(t-10^{-4})]\\,\\mu\\text{A}$. كام الـ voltage على الـ capacitor لـ $t > 0$؟"
      },
      {
        heading: "Question 4 — Charge, Current & Power Sign",
        body: "لـ $t \\ge 0$، $v_c(t) = 5e^{-4000t}\\text{ V}$ على capacitor قيمته $200\\text{ pF}$. (a) الـ charge عند $t=0$ و $t=+\\infty$. (b) الـ current لـ $t\\ge 0$. (c) هل بيعمل absorb ولا deliver للـ power عند $t>0$؟"
      },
      {
        heading: "Question 5 — Sinusoidal Inductor Voltage",
        body: "الـ current في inductor قيمته $2\\text{ mH}$ هو $i_L(t) = 4\\sin(1000t) + \\sin(3000t)\\text{ A}$. هات الـ inductor voltage الناتج."
      },
      {
        heading: "Question 6 — Exponential Inductor Voltage",
        body: "لـ $t > 0$، $v_L(t) = 20e^{-2000t}\\text{ V}$ على inductor قيمته $4\\text{ mH}$ مع $i_L(0) = 0$. هات (a) الـ current، (b) الـ power، و (c) الـ energy لـ $t > 0$."
      }
    ],
    watchOuts: [
      "غلط مطبعي في Q1: ملف الـ PDF مكتوب فيه `0 5-μF` (ناقص النقطة العشرية)؛ والمقصود **$0.5\\,\\mu\\text{F}$** زي ما اتحل في Sec 1 صفحة 3."
    ],
    selfCheck: {
      question: "قبل ما تبص على الحل في Sec 1، أنهي مسائل في صفحة 1 محتاجة تفاضل وأنهي محتاجة تكامل؟",
      answer: "تفاضل: Q1(a), Q2, Q4(b), Q5. تكامل: Q3, Q6(a)."
    }
  },
  2: {
    title: "Sheet (1) — صفحة 2: السؤالين 7 و 8",
    summary: "الصفحة فيها مسألتين أعمق شوية على الـ inductor: تحديد نوع عنصر مجهول من رسومات $i(t)$ و $v(t)$، وتحليل double-exponential current pulse علشان نجيب لحظة الصفر وفترات الـ absorb والـ deliver.",
    givens: "المسألتين في الصفحة دي محلولين بالكامل في Section 1 من صفحة 11 لحد صفحة 14.",
    steps: [
      {
        heading: "Question 7 — Unknown Energy Storage Element",
        body: "Figure (2) بيوضح $i(t)$ طالع من $0$ لـ $10\\text{ A}$ خلال $[0,1]\\text{ s}$ وبعدين ثابت عند $10\\text{ A}$، و $v(t) = 0.1\\text{ V}$ في $[0,1]\\text{ s}$ وبعدين $0\\text{ V}$. (a) إيه هو العنصر وقيمته كام؟ (b) لو الـ energy عند $t=0$ بصفر، كام الـ energy المتخزنة عند $t=1\\text{ s}$؟"
      },
      {
        heading: "Question 8 — Double-Exponential Inductor Current",
        body: "لـ $t < 0$، $i_L = 0$ في inductor قيمته $100\\text{ mH}$؛ ولـ $t \\ge 0$، $i_L(t) = 20e^{-2000t} - 20e^{-4000t}\\text{ mA}$. (a) هات معادلة $v_L(t)$ لـ $t>0$. (b) امتى $v_L(t)$ بيقطع الصفر؟ (c) هات $P(t)$ لـ $t>0$. (d) حدد الفترات اللي الـ inductor بيعمل فيها absorb و deliver للـ power."
      }
    ],
    watchOuts: [
      "في Q8، الـ $i_L(t)$ مديهولك بـ **mA** بينما $L$ بـ **mH**. دايماً حول الاتنين للوحدات الأساسية ($\\text{A}$ و $\\text{H}$) قبل ما تحسب $v_L = L\\,di_L/dt$ و $P = v_L i_L$."
    ],
    selfCheck: {
      question: "في Q8، ليه زمن قطع الـ voltage للصفر $t_0$ هو بالظبط الحد الفاصل بين الـ absorbing والـ delivering؟",
      answer: "علشان $i_L(t) > 0$ لكل $t > 0$، فـ $P(t) = v_L(t)\\,i_L(t)$ بتغير إشارتها بس لما $v_L(t)$ يغير إشارته."
    }
  }
};
