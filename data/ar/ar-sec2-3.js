window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["sec2"] = {
  1: {
    title: "تعريف الـ Laplace Transform وجدول التحويلات الأساسية",
    summary:
      "هنا بنفهم ليه الـ Laplace transform بيحوّل معادلات الـ differential والـ integral في الـ time domain لمعادلات جبرية بسيطة في الـ s-domain، مع الـ 9 تحويلات الأساسية اللي لازم تحفظهم.",
    givens: "إشارة في الـ time domain هي $f(t)$ ($t \\ge 0$) بنحوّلها لدالة في الـ complex frequency اسمها $F(s)$.",
    steps: [
      {
        heading: "1. الهدف من الـ Laplace Transform",
        body: "بيحوّل $f(t)$ من الـ time domain للـ s-domain عشان معادلات الدوائر اللي فيها $L\\,di/dt$ و $\\frac{1}{C}\\int i\\,dt$ تتحوّل لمعادلات جبرية سهلة في $s$."
      },
      {
        heading: "2. الـ 9 صفوف الأساسية في صفحة 1",
        body: "احفظهم زي اسمك: $\\delta(t)\\to 1$, $u(t)\\to 1/s$, $e^{-at}u(t)\\to 1/(s+a)$, $t u(t)\\to 1/s^2$, $t^n u(t)\\to n!/s^{n+1}$, $te^{-at}\\to 1/(s+a)^2$, $t^n e^{-at}\\to n!/(s+a)^{n+1}$, $\\sin(\\omega t)\\to \\omega/(s^2+\\omega^2)$, و $\\cos(\\omega t)\\to s/(s^2+\\omega^2)$."
      }
    ],
    watchOuts: [
      "خلي بالك في صفحة 1 صف 6 و 7: $te^{-at}$ و $t^n e^{-at}$ مضروبين ضمنياً في $u(t)$ (يعني شغالين لـ $t \\ge 0$ بس)."
    ],
    selfCheck: {
      question: "إيه هو الـ Laplace transform لـ $5t^2 e^{-3t} u(t)$؟",
      answer: "$5 \\cdot \\frac{2!}{(s+3)^3} = \\frac{10}{(s+3)^3}$."
    }
  },
  2: {
    title: "عناصر الدائرة في الـ s-Domain (مع الـ Initial Conditions)",
    summary:
      "هنا بنشوف الـ s-domain equivalent models سواء series أو parallel للـ resistor، والـ inductor اللي فيه initial current $I_0$، والـ capacitor اللي عليه initial voltage $V_0$.",
    givens: "حسب الـ passive sign convention: الـ $i(t)$ داخل في الطرف الـ $+$ بتاع $v(t)$، وعندنا $i_L(0^-) = I_0$ و $v_C(0^-) = V_0$.",
    steps: [
      {
        heading: "1. الـ Resistor $R$ (لا تتغير)",
        body: "الـ resistor مبيتغيرش في الـ s-domain، الـ impedance بتاعته هي $R$ ومفيش معاه أي initial-condition source."
      },
      {
        heading: "2. الـ Inductor $L$ مع initial current $I_0$",
        body: "عندك اختيارين: يا تحط impedance قيمتها $sL$ في series مع voltage source قيمته $LI_0$ بيساعد التيار (الـ $-$ فوق والـ $+$ تحت لو $I(s)$ نازل)، يا تحطه في parallel مع current source نازل لتحت قيمته $\\frac{I_0}{s}$."
      },
      {
        heading: "3. الـ Capacitor $C$ مع initial voltage $V_0$",
        body: "برضه اختيارين: يا تحط impedance قيمتها $\\frac{1}{sC}$ في series مع voltage source قيمته $\\frac{V_0}{s}$ (الـ $+$ فوق بيعاكس $I(s)$ النازل)، يا تحطه في parallel مع current source طالع لفوق قيمته $C V_0$."
      }
    ],
    watchOuts: [
      "استخدم الـ **series** model ($LI_0$ أو $V_0/s$) لما تحل بـ mesh analysis، والـ **parallel** model ($I_0/s$ أو $CV_0$) لما تحل بـ nodal analysis — الاتنين أصلاً source transformation لبعض!",
      "**ملحوظة البورد:** الصفحة دي متزامنة مع **Lecture 2 Board Notes (p.1–3)** اللي بتقارن بين الـ Time والـ Phasor والـ s-Domain جنب بعض."
    ],
    selfCheck: {
      question: "تأكد من الـ source transformation: لو ضربت الـ parallel current source بتاع الـ capacitor ($CV_0$) في الـ impedance بتاعته ($\\frac{1}{sC}$) هتطلع إيه؟",
      answer: "$(CV_0)\\left(\\frac{1}{sC}\\right) = \\frac{V_0}{s}$، وهو بالظبط نفس الـ series voltage source!"
    }
  },
  3: {
    title: "نظريات الـ Initial & Final Value (IVT / FVT) والـ Transfer Function H(s)",
    summary:
      "بنشوف هنا الـ Initial Value Theorem والـ Final Value Theorem (بشرط وجودها) وتعريف الـ Transfer Function $H(s) = Y(s)/X(s)$، والـ impulse response $h(t)$، والـ 4 أنواع بتوع الـ network gains.",
    givens: "Linear system ليه input في الـ s-domain هو $X(s)$ و zero-state output هو $Y(s)$.",
    steps: [
      {
        heading: "1. نظريتي الـ Initial & Final Value",
        body: "تجيب $f(0^+)$ من غير ما تعمل inverse Laplace عن طريق $\\lim_{s\\to\\infty} sF(s)$ (بشرط إن $f(t)$ و $f'(t)$ ليهم Laplace transform). وتجيب $f(\\infty)$ عن طريق $\\lim_{s\\to 0} sF(s)$."
      },
      {
        heading: "2. الـ Transfer Function $H(s)$ والـ 4 أنواع للـ Gain",
        body: "هي الـ Output مقسوم على الـ Input (وكل الـ initial conditions بصفر): Voltage gain $V_o/V_i$، Current gain $I_o/I_i$، Transfer impedance $V_o/I_i$، و Transfer admittance $I_o/V_i$."
      }
    ],
    watchOuts: [
      "**شرط مهم جداً للـ FVT:** متطبقش الـ FVT غير لو كل الـ poles بتاعة $sF(s)$ موجودة strictly في الـ **left-half s-plane** ($\\text{Re}(p) < 0$). إياك تطبقها على sinusoids زي $\\frac{\\omega}{s^2+\\omega^2}$ (الـ poles على الـ $j\\omega$-axis) أو unstable RHP poles!"
    ],
    selfCheck: {
      question: "لو $F(s) = \\frac{s}{s^2 + 4}$ (يعني $\\cos 2t$)، ليه $\\lim_{s\\to 0} sF(s) = 0$ مش هو الـ final value لـ $\\cos 2t$؟",
      answer: "عشان $sF(s) = \\frac{s^2}{s^2+4}$ ليها poles على الـ imaginary axis ($s = \\pm j2$)، وده بيخالف شرط الـ FVT؛ الـ $\\cos(2t)$ بتفضل تتذبذب للأبد ومالهاش limit."
    }
  },
  4: {
    title: "موديل العناصر مع Zero Initial Conditions وخطوات الحل في الـ s-Domain",
    summary:
      "هنا بنبسط موديل العناصر لما يكون $i_L(0)=0$ و $v_c(0)=0$ ($L\\to sL$, $C\\to \\frac{1}{sC}$) ونلخّص خطوات حل أي دايرة في الـ s-domain في 3 خطوات.",
    givens: "Zero initial conditions: يعني $i_L(0) = 0$ و $v_c(0) = 0$.",
    steps: [
      {
        heading: "خطوة 1 — حوّل الدايرة للـ s-domain",
        body: "حوّل كل الـ independent/dependent sources من جدول الـ Laplace، وحط بدل $R, L, C$ الـ impedances بتاعتهم $R, sL, \\frac{1}{sC}$ (وزوّد الـ IC sources لو مش بصفر)."
      },
      {
        heading: "خطوة 2 — حل جبرياً عشان تجيب الـ $X(s)$ المطلوبة",
        body: "استخدم nodal analysis، mesh analysis، voltage/current division، superposition، أو Thevenin كأنك شغال في دايرة مقاومات عادية."
      },
      {
        heading: "خطوة 3 — خد الـ Inverse Laplace Transform",
        body: "فك $X(s)$ باستخدام الـ partial fractions ورجّع كل حد للـ time domain عشان تجيب $x(t)$ لـ $t \\ge 0$."
      }
    ],
    selfCheck: {
      question: "إيه هما الـ poles والـ zeros بتوع دالة كسرية $F(s) = \\frac{N(s)}{D(s)}$؟",
      answer: "الـ Zeros هي جذور البسط $N(s)=0$، والـ Poles هي جذور المقام $D(s)=0$ (وهي اللي بتحدد شكل الـ natural response في $f(t)$)."
    }
  },
  5: {
    title: "Sheet 2 — مسألة 1 (جزء 1): تجهيز الـ s-Domain وإيجاد $V_o(s)$",
    summary:
      "بنحوّل دايرة Q1 اللي فيها zero IC ($2.5u(t)\\text{ A}$, $\\frac{1}{4}\\text{ F}$, $1\\text{ H}$, $4\\,\\Omega$) للـ s-domain وبنطبق current division عشان نجيب $V_o(s) = \\frac{40}{s(s+2)^2}$.",
    givens: "المصدر $i_s(t) = 2.5u(t)\\text{ A}$، $C = \\frac{1}{4}\\text{ F}$، $L = 1\\text{ H}$، $R = 4\\,\\Omega$، و zero initial conditions.",
    steps: [
      {
        heading: "1. حوّل الدايرة للـ s-domain",
        body: "غيّر $2.5u(t) \\to 2.5/s$، و $1\\text{ H} \\to s$، و $\\frac{1}{4}\\text{ F} \\to 4/s$، و $4\\,\\Omega \\to 4$."
      },
      {
        heading: "2. هات $I_2(s)$ باستخدام الـ Current Division",
        body: "التيار $\\frac{2.5}{s}$ بيتقسم بين الفرع $\\frac{4}{s}$ والفرع $(s+4)$."
      },
      {
        heading: "3. اضرب في $4\\,\\Omega$ عشان تجيب $V_o(s)$",
        body: "طبّق Ohm's law على المقاومة $4\\,\\Omega$ اللي عليها الـ output voltage."
      }
    ],
    watchOuts: [
      "**غلطة طباعة في Sheet 2:** في Figure 1 مكتوب جنب الـ current source `2.5u(t) V`؛ بس الرمز بتاعه current source فالمقصود وحدة **Amperes (`A`)** زي ما اتحل هنا."
    ],
    selfCheck: {
      question: "ليه وجود $(s+2)^2$ معناه إن عندنا critically damped natural pole في Q1؟",
      answer: "عشان ده repeated real pole عند $s = -2$، وده بيطلع حدود $e^{-2t}$ و $t\\,e^{-2t}$ لما نعمل partial fractions."
    }
  },
  6: {
    title: "Sheet 2 — مسألة 1 (جزء 2): الـ Repeated-Pole Partial Fractions وإيجاد $v_o(t)$",
    summary:
      "بنعمل partial fraction expansion لـ $V_o(s) = \\frac{40}{s(s+2)^2}$ بالتعويض بـ $s=0$ و $s=-2$ ومقارنة المعاملات عشان نوصل لـ $v_o(t) = (10 - 10e^{-2t} - 20te^{-2t})u(t)\\text{ V}$.",
    givens: "من صفحة 5: $V_o(s) = \\frac{40}{s(s+2)^2} = \\frac{A}{s} + \\frac{B}{s+2} + \\frac{C}{(s+2)^2}$.",
    steps: [
      {
        heading: "1. اضرب في المقام وهات $A$ و $C$",
        body: "لما تضرب الطرفين في $s(s+2)^2$ يطلع $40 = A(s+2)^2 + Bs(s+2) + Cs$. عوّض مرة بـ $s=0$ ومرة بـ $s=-2$."
      },
      {
        heading: "2. قارن معاملات الـ $s$ (تم مقارنة معاملات)",
        body: "خلي بالك: معامل $s^2$ في الشمال بـ $0$ وفي اليمين بـ $A+B=0$ يعني $B=-10$. وفي صفحة 6 قارن معاملات $s^1$: $0 = 4A + 2B + C$ وبتدينا نفس النتيجة $40 + 2B - 20 = 0 \\Rightarrow B = -10$!"
      },
      {
        heading: "3. خد الـ Inverse Laplace Transform",
        body: "رجّع كل حد باستخدام $u(t) \\leftrightarrow 1/s$، $e^{-2t}u(t) \\leftrightarrow 1/(s+2)$، و $te^{-2t}u(t) \\leftrightarrow 1/(s+2)^2$."
      }
    ],
    watchOuts: [
      "دايماً راجع الناتج النهائي بـ IVT و FVT! عند $t=0^+$: $10 - 10 - 0 = 0\\text{ V}$ (صح لأن الـ inductor بيمنع القفزة المفاجئة في $I_2$). وعند $t\\to\\infty$: $10\\text{ V} = (2.5\\text{ A})(4\\,\\Omega)$ (الـ capacitor بقى OC والـ inductor بقى SC)!"
    ],
    selfCheck: {
      question: "اتأكد إن $v_o(\\infty) = 10\\text{ V}$ بمجرد النظر في حالة الـ DC steady-state في Figure 1.",
      answer: "في الـ DC steady-state، الـ capacitor ($\\frac{1}{4}\\text{ F}$) بيبقى open circuit والـ inductor ($1\\text{ H}$) بيبقى short circuit، فكل التيار $2.5\\text{ A}$ بيمشي في $4\\,\\Omega \\Rightarrow v_o(\\infty) = 2.5 \\times 4 = 10\\text{ V}$."
    }
  },
  7: {
    title: "Sheet 2 — مسألة 2 (جزء 1): Exponential Source وحل بـ Nodal Analysis",
    summary:
      "بنحوّل دايرة Q2 ($15e^{-2t}u(t)\\text{ V}$, $1\\,\\Omega$, $2\\text{ H}$, $2\\,\\Omega$) للـ s-domain وبنكتب KCL عند الـ output node $V_o(s)$ عشان نجيب $V_o(s) = \\frac{30s}{(s+2)(3s+1)}$.",
    givens: "المصدر $v_s(t) = 15e^{-2t}u(t)\\text{ V}$، مقاومة series قيمتها $1\\,\\Omega$، وفرعين parallel هما $2\\text{ H}$ و $2\\,\\Omega$، مع $i_L(0)=0$.",
    steps: [
      {
        heading: "1. حوّل المصدر والعناصر للـ s-domain",
        body: "حوّل $15e^{-2t}u(t) \\to \\frac{15}{s+2}$ و $2\\text{ H} \\to 2s$."
      },
      {
        heading: "2. اكتب KCL عند الـ node اللي فوق $V_o$",
        body: "التيار اللي داخل من المصدر بيساوي مجموع التيارين اللي خارجين في $2s$ و $2\\,\\Omega$."
      },
      {
        heading: "3. حل جبرياً عشان تجيب $V_o(s)$",
        body: "جمّع حدود $V_o$: هتلاقي $V_o\\left(1 + \\frac{1}{2} + \\frac{1}{2s}\\right) = V_o\\left(\\frac{3s+1}{2s}\\right) = \\frac{15}{s+2}$. اضرب الطرفين في $\\frac{2s}{3s+1}$."
      }
    ],
    watchOuts: [
      "**غلطة كتابة في الرسم:** في الرسمة فوق شمال مكتوب `5e^{-2t}u(t)` (ناقص `1` من الـ `15`)، إنما مصدر الـ s-domain جنبها وفي Sheet 2 p.1 مكتوب صح $\\frac{15}{s+2}$."
    ],
    selfCheck: {
      question: "إيه هو الـ time constant $\\tau$ بتاع الـ natural pole اللي في $3s + 1 = 0$؟",
      answer: "الـ pole عند $s = -1/3 \\Rightarrow \\tau = 3\\text{ s}$ (وبرضه بيساوي $L / R_{\\text{th}} = 2 / (1\\parallel 2) = 2 / (2/3) = 3\\text{ s}$!)."
    }
  },
  8: {
    title: "Sheet 2 — مسألة 2 (جزء 2): الـ Partial Fraction Expansion",
    summary:
      "بنفك $V_o(s) = \\frac{30s}{(s+2)(3s+1)}$ إلى poles بسيطة ($A=12$, $B=-6$) وبنظبط شكل $\\frac{6}{3s+1}$ عشان تبقى $\\frac{2}{s + 1/3}$.",
    givens: "من صفحة 7: $V_o(s) = \\frac{30s}{(s+2)(3s+1)} = \\frac{A}{s+2} + \\frac{B}{3s+1}$.",
    steps: [
      {
        heading: "1. احسب $A$ و $B$",
        body: "من $30s = A(3s+1) + B(s+2)$: عوّض بـ $s = -2$ يطلع $-60 = -5A \\Rightarrow A = 12$؛ وعوّض بـ $s = -\\frac{1}{3}$ يطلع $-10 = B(\\frac{5}{3}) \\Rightarrow B = -6$."
      },
      {
        heading: "2. خد الـ $3$ عامل مشترك من $3s+1$ قبل الـ Inverse Laplace",
        body: "عشان تطابق الصورة القياسية $\\frac{1}{s+a}$، اقسم البسط والمقام بتوع $\\frac{-6}{3s+1}$ على $3$."
      }
    ],
    watchOuts: [
      "إياك تعكس $\\frac{6}{3s+1}$ وتكتبها $6e^{-t/3}$ — لازم تخلي معامل الـ $s$ بيساوي $1$ الأول!"
    ],
    selfCheck: {
      question: "هل $v_o(0^+)$ بتساوي $10\\text{ V}$؟ اتأكد بالـ Voltage Division عند $t=0^+$.",
      answer: "عند $t=0^+$، الـ $i_L(0^+)=0$ (فالـ inductor لحظياً بيبقى OC)، والـ $15\\text{ V}$ بتتقسم بين $1\\,\\Omega$ و $2\\,\\Omega$: يعني $v_o(0^+) = 15\\times\\frac{2}{1+2} = 10\\text{ V} = 12 - 2$!"
    }
  },
  9: {
    title: "Sheet 2 — نهاية مسألة 2 وبداية مسألة 3 (جزء 1): Switched RC Circuit",
    summary:
      "بنخلص Q2 ($v_o(t)=(12e^{-2t}-2e^{-t/3})u(t)\\text{ V}$) وبنبدأ Q3: نحلل عند $t < 0$ عشان نجيب $v_C(0) = V_o$، وبعدين نحوّل دايرة الـ $t > 0$ الـ parallel ($I_o$-$R$-$C$) للـ s-domain.",
    givens: "في Q3: قبل $t < 0$ الـ switch عند $b$ موصّل $V_o$ على $R \\parallel C$. عند $t=0$ الـ switch بينقل عند $a$ ويوصل $I_o$ على $R \\parallel C$.",
    steps: [
      {
        heading: "1. خلّص Q2 بالـ Inverse Laplace",
        body: "لما تعمل inverse Laplace لـ $\\frac{12}{s+2} - \\frac{2}{s+1/3}$ يطلع الناتج النهائي."
      },
      {
        heading: "2. في Q3 عند $t < 0$: هات الـ initial capacitor voltage",
        body: "في الـ DC steady-state والـ switch عند $b$، الـ capacitor بيبقى open circuit ومتوصل directly على المصدر $V_o$."
      },
      {
        heading: "3. في Q3 عند $t > 0$: ارسم الـ s-domain equivalent",
        body: "الـ current source $I_o \\to \\frac{I_o}{s}$، والـ resistor $R \\to R$، والـ capacitor $C$ مع $v_c(0)=V_o$ بنمثّله بـ $\\frac{1}{sC}$ في parallel مع current source طالع لفوق قيمته $C v_c(0) = CV_o$."
      }
    ],
    selfCheck: {
      question: "ليه صفحة 9 اختارت الـ parallel current-source model ($CV_o$ مع $1/sC$) بدل الـ series voltage-source model؟",
      answer: "عشان $I_o$ و $R$ و $C$ كلهم parallel — فمعادلة KCL واحدة بتحل الدايرة كلها في سطر!"
    }
  },
  10: {
    title: "Sheet 2 — مسألة 3 (جزء 2): معادلة KCL واحدة وتجهيز الـ Partial Fractions",
    summary:
      "بنحل معادلة KCL للـ node الوحيدة عشان نجيب $V(s)$ بالرموز بدلالة $\\tau = RC$، ونفصل الـ forced step response عن الـ natural initial-voltage response.",
    givens: "جهد الـ node هو $V(s)$ على العناصر الـ parallel: $I_o/s$ و $R$ و $1/(Cs)$ و $CV_o$.",
    steps: [
      {
        heading: "1. اكتب KCL وطلّع $V(s)$ عامل مشترك",
        body: "ساوِ التيارات اللي داخلة ($I_o/s$ و $CV_o$) بالتيارات اللي خارجة في $R$ و $C$."
      },
      {
        heading: "2. اكتب المعادلة بدلالة الـ time constant $\\tau = RC$",
        body: "اضرب الطرفين في $\\frac{R}{1+sRC} = \\frac{R}{1+s\\tau}$، وبعدين اقسم البسط والمقام على $\\tau$ عشان تخلي القوس $(s + 1/\\tau)$."
      },
      {
        heading: "3. جهّز الـ Partial Fractions للحد الأول",
        body: "اكتب $\\frac{(R/\\tau)I_o}{s(s+1/\\tau)} = \\frac{A}{s} + \\frac{B}{s+1/\\tau}$ ومنها $\\frac{R}{\\tau}I_o = A(s + 1/\\tau) + Bs$."
      }
    ],
    watchOuts: [
      "خد بالك قد إيه القسمة على $\\tau$ مريحة: $CV_o \\cdot R = V_o\\tau$، فـ $\\frac{V_o\\tau}{1+s\\tau}$ بتبقى علطول $\\frac{V_o}{s + 1/\\tau}$!"
    ],
    selfCheck: {
      question: "أنهي حد في $V(s)$ هو الـ zero-state response وأنهي هو الـ zero-input response؟",
      answer: "الحد الأول $\\frac{(R/\\tau)I_o}{s(s+1/\\tau)}$ هو الـ zero-state (بسبب $I_o$)؛ والحد التاني $\\frac{V_o}{s+1/\\tau}$ هو الـ zero-input (بسبب الجهد الابتدائي $V_o$)."
    }
  },
  11: {
    title: "Sheet 2 — مسألة 3 (النهائي) + مثال الـ Dual Switching RL من المحاضرة",
    summary:
      "بنكمل Q3 ($v(t) = (V_o - I_o R)e^{-t/RC} + I_o R$) وبنربطها بالـ **Lecture-Only Dual Switching RL Example** من Chapter 2 Slides 48–51.",
    givens: "من صفحة 10: $\\frac{R}{\\tau}I_o = A(s+1/\\tau) + Bs$.",
    steps: [
      {
        heading: "1. احسب $A$ و $B$ ورجّع للـ time domain",
        body: "عوّض بـ $s=0 \\Rightarrow A = R I_o$؛ وعوّض بـ $s=-1/\\tau \\Rightarrow B = -R I_o$. اجمعها مع $\\frac{V_o}{s+1/\\tau}$ واعمل inverse Laplace."
      }
    ],
    watchOuts: [
      "لاحظ إن ده بيطابق القانون العام للـ 1st-order complete response: $x(t) = [x(0) - x(\\infty)]e^{-t/\\tau} + x(\\infty)$!"
    ],
    selfCheck: {
      question: "إيه هو الـ dual inductor problem اللي في Lec Ch. 2 Slides 48–50 لما series $R$-$L$ تنقل من $I_o$ لـ $V_o$؟",
      answer: "$i(t) = \\left(I_o - \\frac{V_o}{R}\\right)e^{-t/\\tau} + \\frac{V_o}{R}$، ومعاه time constant $\\tau = L/R$."
    }
  },
  12: {
    title: "Sheet 2 — مسألة 4 (جزء 1): Non-Zero ICs وتجهيز معادلة KCL",
    summary:
      "بنجهز دايرة الـ parallel $R$-$L$-$C$ بتاعة Q4 وفيها التلات مصادر شغالين مع بعض: $10u(t)\\text{ V}$، و $i_L(0)=-1\\text{ A}$، و $v_C(0)=+5\\text{ V}$، وبنكتب الـ nodal equation عند $V_1(s)$.",
    givens: "$v_s(t) = 10u(t)\\text{ V} \\to \\frac{10}{s}$، $R = \\frac{10}{3}\\,\\Omega$، $L = 5\\text{ H} \\to 5s$ مع $i_L(0) = -1\\text{ A}$، و $C = 0.1\\text{ F} \\to \\frac{10}{s}$ مع $v_C(0) = +5\\text{ V}$.",
    steps: [
      {
        heading: "1. حوّل كل العناصر والـ initial conditions للـ s-domain",
        body: "استخدم الـ parallel IC model $\\frac{i(0)}{s}$ لتحت على الـ inductor $5s$، والـ series IC model $\\frac{v(0)}{s}$ (الـ $+$ فوق) مع الـ capacitor $\\frac{10}{s}$."
      },
      {
        heading: "2. جمّع حدود الـ KCL عند $V_1$",
        body: "خلّي حدود $V_1$ على الشمال والمصادر المعلومة ($3/s + 1/s + 0.5 = 4/s + 0.5$) على اليمين."
      }
    ],
    watchOuts: [
      "خد بالك إن استخدام **series** model للـ $C$ و **parallel** model للـ $L$ شغال تمام طول ما إنت كاتب تيار كل فرع صح في معادلة الـ KCL!"
    ],
    selfCheck: {
      question: "في $I_L(s) = \\frac{V_1}{5s} + \\frac{i_L(0)}{s}$، ليه $+\\frac{i_L(0)}{s}$ بقت $-\\frac{1}{s}$؟",
      answer: "عشان الـ initial inductor current المعطى في المسألة نازل لتحت وقيمته $i_L(0) = -1\\text{ A}$."
    }
  },
  13: {
    title: "Sheet 2 — مسألة 4 (جزء 2): جهد الـ Capacitor $v_C(t)$",
    summary:
      "بنحل عشان نجيب جهد الـ capacitor $V_1(s) = \\frac{40 + 5s}{(s+1)(s+2)}$، ونعمل partial fractions ($A=35, B=-30$)، ونطلع $v_C(t) = (35e^{-t} - 30e^{-2t})u(t)\\text{ V}$.",
    givens: "من صفحة 12: $\\frac{V_1}{10}(s^2+3s+2) = 4 + 0.5s$.",
    steps: [
      {
        heading: "1. حلل المقام $s^2+3s+2 = (s+1)(s+2)$",
        body: "اضرب $(4 + 0.5s)$ في $10$ يديك $40 + 5s$، وطيّر الـ $s$ من الطرفين."
      },
      {
        heading: "2. احسب $A$ و $B$ واعمل inverse Laplace",
        body: "عوّض في $40 + 5s = A(s+2) + B(s+1)$ بـ $s=-1 \\Rightarrow A = 35$، وبـ $s=-2 \\Rightarrow -B = 30 \\Rightarrow B = -30$."
      }
    ],
    watchOuts: [
      "تشييك سريع عند $t=0^+$: $v_C(0^+) = 35 - 30 = +5\\text{ V}$، بالظبط زي الـ initial voltage المعطى!"
    ],
    selfCheck: {
      question: "كام قيمة $v_C(\\infty)$ من المعادلة $35e^{-t}-30e^{-2t}$، وليه فيزيائياً؟",
      answer: "$v_C(\\infty) = 0\\text{ V}$، لأن في الـ DC steady-state الـ inductor ($5\\text{ H}$) بيبقى short circuit على الـ capacitor ($0.1\\text{ F}$)!"
    }
  },
  14: {
    title: "Sheet 2 — مسألة 4 (جزء 3): تيار الـ Inductor $I(s)$ بالـ Partial Fractions",
    summary:
      "بنستخدم $I_L(s) = \\frac{V_1(s)}{5s} - \\frac{1}{s}$ عشان نحسب $I(s) = \\frac{3}{s} - \\frac{7}{s+1} + \\frac{3}{s+2}$ لتيار الـ inductor في Q4.",
    givens: "من صفحة 12–13: $V_1(s) = \\frac{40+5s}{(s+1)(s+2)}$، و $I_L(s) = I_1(s) + I_2(s) = \\frac{V_1}{5s} - \\frac{1}{s}$.",
    steps: [
      {
        heading: "1. بسّط $I_1(s) = V_1(s) / (5s)$",
        body: "لما تقسم $40+5s$ على $5$ يديك $8+s$."
      },
      {
        heading: "2. احسب $A, B, C$ واطرح $\\frac{1}{s}$",
        body: "عند $s=0$: $8=2A\\Rightarrow A=4$؛ عند $s=-1$: $7=-B\\Rightarrow B=-7$؛ عند $s=-2$: $6=2C\\Rightarrow C=3$. اجمع $\\frac{4}{s} - \\frac{1}{s} = \\frac{3}{s}$ عشان تجيب $I(s)$."
      }
    ],
    watchOuts: [
      "**غلطة قاتلة:** أوعى تنسى الفرع بتاع $-\\frac{1}{s}$ ($= i_L(0)/s$) وإنت بتحسب تيار الـ inductor $i_L(t)$! الـ $V_1/(5s)$ لوحدها ده تيار فرع الـ impedance بس، مش التيار الكلي للـ inductor."
    ],
    selfCheck: {
      question: "تأكد من $i_L(0^+)$ و $i_L(\\infty)$ من $I(s) = \\frac{3}{s} - \\frac{7}{s+1} + \\frac{3}{s+2}$.",
      answer: "$i_L(0^+) = 3 - 7 + 3 = -1\\text{ A}$ (مطابق للـ IC المعطى!)؛ و $i_L(\\infty) = 3\\text{ A}$ (بيساوي $\\frac{10\\text{ V}}{10/3\\,\\Omega}$ لأن الـ $L$ بيبقى DC short!)."
    }
  },
  15: {
    title: "Sheet 2 — نهاية Q4 وبداية Q5 (جزء 1): Superposition Source 1 ($10/s$)",
    summary:
      "بنكتب التيار النهائي لـ Q4 وهو $i_L(t) = (3 - 7e^{-t} + 3e^{-2t})u(t)\\text{ A}$، وبعدين بنبدأ Q5 ونحل دايرة Q4 بس والمصدر $10u(t)$ لوحده هو اللي شغال ($i_L(0)=0, v_C(0)=0$).",
    givens: "Source 1 شغال لوحده: $V_s = \\frac{10}{s}$، وطافيين $i_L(0)=0$ و $v_C(0)=0$.",
    steps: [
      {
        heading: "1. اكتب KCL والمصدر $10/s$ بس اللي شغال",
        body: "لما تصفر $i_L(0)=0$ و $v_C(0)=0$، الـ nodal analysis عند $V_1$ بتدي المعادلة دي."
      },
      {
        heading: "2. بسّط عشان تجيب $V_1(s) = \\frac{30}{(s+1)(s+2)}$",
        body: "اضرب الطرفين في $10s$."
      }
    ],
    selfCheck: {
      question: "كام sub-circuit هنحلهم لما نطبق superposition على Sheet 2 Q5؟",
      answer: "تلاتة sub-circuits: (1) $v_s = 10/s$ لوحده، (2) الـ initial current $i_L(0)/s = 1/s$ لوحده، و (3) الـ initial voltage $v_C(0)/s = 5/s$ لوحده."
    }
  },
  16: {
    title: "Sheet 2 — مسألة 5 (جزء 2): تكملة Source 1 ($V_1, I_1$)",
    summary:
      "بنفك $V_1(s) = \\frac{30}{(s+1)(s+2)}$ لـ $\\frac{30}{s+1} - \\frac{30}{s+2}$، فنجيب $v_1(t) = (30e^{-t} - 30e^{-2t})u(t)\\text{ V}$ والتيار $I_1(s) = \\frac{1}{5s}(\\frac{30}{s+1}-\\frac{30}{s+2})$.",
    givens: "من صفحة 15: $V_1(s) = \\frac{30}{(s+1)(s+2)}$.",
    steps: [
      {
        heading: "1. الـ Partial fractions لـ $V_1(s)$",
        body: "من $30 = A(s+2) + B(s+1)$: عند $s=-1 \\Rightarrow A=30$، وعند $s=-2 \\Rightarrow B=-30$."
      },
      {
        heading: "2. خلّي $I_1(s)$ متظبطة عشان الجمع النهائي",
        body: "بما إن $i_L(0)=0$ في Sub-circuit 1، فتيار الـ inductor ببساطة $I_1(s) = V_1(s)/(5s)$. (أجّل فك الـ $1/s$ لحد ما تجمع التلات تيارات في صفحة 19–20 — حركة ذكية بتوفر وقت!)"
      }
    ],
    watchOuts: [
      "خد بالك إن الرسمة المشطوبة في النص كانت مرسومة لـ Source 2 واتكتب عليها $V_2$ بالغلط جوه صفحة Source 1 — Source 2 بيبدأ نضيف من أول صفحة 17!"
    ],
    selfCheck: {
      question: "ليه نسيب $I_1(s)$ متحللة كـ $\\frac{1}{5s}(\\dots)$ بدل ما نجيب $\\mathcal{L}^{-1}\\{I_1(s)\\}$ علطول؟",
      answer: "عشان لما تجمع $I_1(s)+I_2(s)+I_3(s)$ في الـ s-domain الأول هتضم البسط كله فوق $(s+1)$ و $(s+2)$ وتعمل Partial Fractions مرة واحدة بس على $I(s)$!"
    }
  },
  17: {
    title: "Sheet 2 — مسألة 5 (جزء 3): Source 2 ($i_L(0)/s$ لوحده)",
    summary:
      "بنطفي $v_s$ (short circuit) و $v_C(0)$ (short circuit)، وبنسيب بس الـ initial inductor current $i_L(0)/s = -1/s$ عشان نجيب $v_2(t) = (10e^{-t} - 10e^{-2t})u(t)\\text{ V}$.",
    givens: "الـ voltage source $v_s = 0$ (short)، والـ $v_C(0) = 0$ (مفيش IC source)، وفاضل بس $\\frac{i_L(0)}{s} = -\\frac{1}{s}$ نازل لتحت.",
    steps: [
      {
        heading: "1. حل KCL عشان تجيب $V_2(s)$",
        body: "ودّي $-1/s$ الناحية التانية كـ $+1/s$ واضرب الطرفين في $10s$."
      },
      {
        heading: "2. الـ Partial fractions وإيجاد $v_2(t)$",
        body: "عند $s=-1 \\Rightarrow A=10$؛ وعند $s=-2 \\Rightarrow B=-10$."
      }
    ],
    watchOuts: [
      "الرقم `[13]` اللي تحت في صفحة 17 ده ترقيم الصفحة الأصلي بخط اليد؛ الناتج هو `v_2(t) = (10e^{-t} - 10e^{-2t})u(t)`."
    ],
    selfCheck: {
      question: "ليه لما نطفي المصدر $10/s$ بيحصل short circuit للـ ground على شمال المقاومة $10/3\\,\\Omega$؟",
      answer: "عشان أي independent voltage source قيمته صفر ($0\\text{ V}$) بيتحول لـ short circuit (سلك)."
    }
  },
  18: {
    title: "Sheet 2 — مسألة 5 (جزء 4): Source 3 ($v_C(0)/s$ لوحده)",
    summary:
      "بنطفي $v_s = 0$ و $i_L(0) = 0$، وبنسيب بس مصدر الـ capacitor initial voltage اللي هو $V_0/s = 5/s$، عشان نجيب $V_3(s) = \\frac{5s}{(s+1)(s+2)} = \\frac{10}{s+2} - \\frac{5}{s+1}$.",
    givens: "المصدر الشغال بس هو $v_C(0)/s = 5/s$؛ والـ $v_s=0$ (SC) و $i_L(0)=0$ (OC).",
    steps: [
      {
        heading: "1. اكتب تيار الـ inductor بتاع Source 2 $I_2(s)$ في أول الصفحة",
        body: "من صفحة 17، اوعى تنسى الفرع الشغال $-1/s$ بتاع Source 2 وإنت بتكتب $I_2(s)$."
      },
      {
        heading: "2. حل KCL بتاع Source 3 عشان تجيب $V_3(s)$",
        body: "لما تبسط KCL هيطلع $V_3(s^2+3s+2) = 5s \\Rightarrow V_3(s) = \\frac{5s}{(s+1)(s+2)}$. بالـ partial fractions: $A=10$ (عند $s=-2$) و $B=-5$ (عند $s=-1$)."
      }
    ],
    selfCheck: {
      question: "ليه $I_3(s) = \\frac{V_3(s)}{5s}$ مفيهوش حد $-1/s$ بعكس $I_2(s)$؟",
      answer: "عشان في Sub-circuit 3، الـ initial inductor current $i_L(0)/s$ مطفي ($=0$)."
    }
  },
  19: {
    title: "Sheet 2 — مسألة 5 (جزء 5): جمع الجهود وجمع $I(s)$",
    summary:
      "بنجمع $v_1(t)+v_2(t)+v_3(t)$ عشان نتأكد إن $v(t) = (35e^{-t}-30e^{-2t})u(t)\\text{ V}$ وبنضم $I_1(s)+I_2(s)+I_3(s)$ في كسر واحد عشان نجيب $I(s)$.",
    givens: "$v_3(t) = (10e^{-2t} - 5e^{-t})u(t)$ مع $v_1(t)$ و $v_2(t)$ من صفحتي 16 و 17.",
    steps: [
      {
        heading: "1. خلّص $v_3(t)$ واجمع $v_1 + v_2 + v_3$",
        body: "مجموع معاملات $e^{-t}$: $30+10-5 = 35$؛ ومجموع معاملات $e^{-2t}$: $-30-10+10 = -30$ — بالظبط زي Q4!"
      },
      {
        heading: "2. اجمع $I_1(s) + I_2(s) + I_3(s)$",
        body: "جمّع الكسور اللي فيها $\\frac{1}{5s}$ واكتب $-\\frac{1}{s}$ كـ $\\frac{1}{5s}(-5)$ جوه القوس."
      }
    ],
    selfCheck: {
      question: "خد $5$ عامل مشترك من $[-5(s+1)(s+2) + 35(s+2) - 30(s+1)]$ — إيه اللي هيطير؟",
      answer: "الـ $5$ هتطير مع الـ $5$ اللي في $\\frac{1}{5s}$، ويتبقى $I(s) = \\frac{1}{s}\\left[\\frac{-(s+1)(s+2) + 7(s+2) - 6(s+1)}{(s+1)(s+2)}\\right]$!"
    }
  },
  20: {
    title: "Sheet 2 — مسألة 5 (النهائي): التأكد من التيار الكلي $i(t)$",
    summary:
      "بنحسب الـ partial fractions لـ $I(s) = \\frac{A}{s} + \\frac{B}{s+1} + \\frac{C}{s+2}$ ($A=3, B=-7, C=3$) عشان نوصل لـ $i(t) = (3 - 7e^{-t} + 3e^{-2t})u(t)\\text{ A}$، مطابق تماماً لـ Q4.",
    givens: "البسط بتاع $I(s)$: $-(s+1)(s+2) + 7(s+2) - 6(s+1)$.",
    steps: [
      {
        heading: "1. هات $A$ و $B$ و $C$ بالتعويض عند الـ poles",
        body: "ساوِ $-(s+1)(s+2) + 7(s+2) - 6(s+1) = A(s+1)(s+2) + Bs(s+2) + Cs(s+1)$ وعوّض بـ $s=0, -1, -2$."
      },
      {
        heading: "2. الـ Inverse Laplace والمقارنة مع Q4",
        body: "كده كل من $v_C(t)$ و $i_L(t)$ مطابقين لـ Q4 صفحة 13 وصفحة 15 بالملي."
      }
    ],
    selfCheck: {
      question: "لو قارنّا بين Q4 (معادلة nodal واحدة) و Q5 (superposition لـ 3 مصادر)، إمتى طريقة Q5 بتبقى مفيدة فعلاً؟",
      answer: "لما تكون عايز تفصل الـ **zero-state response** (بسبب المصدر الخارجي $v_s$) عن الـ **zero-input response** (بسبب الطاقة المتخزنة في $L$ و $C$)، أو لما الـ initial conditions بتتغير في التصميم."
    }
  },
  21: {
    title: "Sheet 2 — مسألة 6 (جزء a-1): s-Domain Thevenin وإيجاد $V_{\\text{th}}$",
    summary:
      "بنبدأ Sheet 2 Q6 (فيها dependent CCVS $4i_x$ و $360u(t)\\text{ V}$ و $1\\,\\Omega$ و $1\\text{ F}$ و load $2\\,\\Omega$) بإننا نشيل الـ load $2\\,\\Omega$ عشان نجيب $I_x(s)$ و $V_{\\text{th}}(s)$.",
    givens: "$v_s = 360u(t)\\text{ V} \\to \\frac{360}{s}$، $R_1 = 1\\,\\Omega$، $C = 1\\text{ F} \\to \\frac{1}{s}$، dependent voltage source $4I_x$ (الـ $+$ فوق)، load $R_L = 2\\,\\Omega$، و zero initial energy.",
    steps: [
      {
        heading: "1. افصل الـ load resistor $2\\,\\Omega$",
        body: "لما أطراف الـ load تبقى open-circuit، نفس التيار $I_x$ بيمشي في $1\\,\\Omega$ و $\\frac{1}{s}$ و $4I_x$."
      },
      {
        heading: "2. اكتب KVL في الـ loop الشمال عشان تجيب $V_{\\text{th}}$",
        body: "لو مشينا مع عقارب الساعة من تحت شمال: $-\\frac{360}{s} + 1\\cdot I_x + V_{\\text{th}} = 0$، والتكملة في أول صفحة 22."
      }
    ],
    watchOuts: [
      "**قاعدة مهمة للـ Dependent Source:** مينفعش تعمل short للمصدر $360/s$ وتجمع الـ impedances series/parallel عشان تجيب $Z_{\\text{th}}$ لأن $4I_x$ بيعتمد على $I_x$! لازم يا إما تجيب $Z_{\\text{th}} = V_{\\text{th}}/I_{\\text{sc}}$ (زي ما عملنا في p.22) أو تحط test source $V_{\\text{test}}/I_{\\text{test}}$ وتطفي المصدر الـ independent."
    ],
    selfCheck: {
      question: "ليه ظهر $5 + 1/s$ بدل $1 + 1/s$ في معادلة الـ KVL للـ loop الخارجية؟",
      answer: "عشان الـ dependent voltage source $4I_x$ بيضيف $4\\,I_x$ series مع $1\\cdot I_x$، فبيتصرّف كأنه مقاومة زيادة $4\\,\\Omega$ ($1 + 4 = 5$)."
    }
  },
  22: {
    title: "Sheet 2 — مسألة 6 (جزء a-2): إيجاد $I_{\\text{sc}}$ و $Z_{\\text{th}}$",
    summary:
      "بنبسط $V_{\\text{th}} = \\frac{360(4s+1)}{s(5s+1)}$، وبنعمل short circuit على أطراف الـ output عشان نجيب $I_{\\text{sc}} = \\frac{360(1+4s)}{s}$، ونقسمهم عشان نجيب $Z_{\\text{th}} = \\frac{1}{5s+1}$.",
    givens: "من صفحة 21: $V_{\\text{th}} = \\frac{360}{s} - \\frac{360}{5s+1}$.",
    steps: [
      {
        heading: "1. وحّد المقامات لـ $V_{\\text{th}}(s)$",
        body: "$V_{\\text{th}} = \\frac{360(5s+1) - 360s}{s(5s+1)} = \\frac{360(4s+1)}{s(5s+1)}$."
      },
      {
        heading: "2. حط short circuit على الـ load port وهات $I_{\\text{sc}}$",
        body: "لما جهد الـ port يبقى $0$، تيار الـ loop الشمال بيبقى $I_x = \\frac{360/s}{1} = \\frac{360}{s}$، وتيار الـ loop اليمين اللي نازل في الـ short بيبقى $I_2 = \\frac{4I_x}{1/s} = 4\\left(\\frac{360}{s}\\right)s = 1440$."
      },
      {
        heading: "3. اقسم $V_{\\text{th}} / I_{\\text{sc}}$ عشان تجيب $Z_{\\text{th}}(s)$",
        body: "هتلاقي $360(4s+1)$ و $s$ طاروا مع بعض بكل نظافة!"
      }
    ],
    watchOuts: [
      "لاحظ إن $Z_{\\text{th}} = \\frac{1}{5s+1}$ عبارة عن resistor $1\\,\\Omega$ في parallel مع capacitor $5\\text{ F}$ — يعني الـ dependent source ضاعف الـ capacitance ($1\\text{ F}$) خمس مرات!"
    ],
    selfCheck: {
      question: "ليه $I_{\\text{sc}} = I_x + I_2$ فيها علامة $+$ في صفحة 22؟",
      answer: "حسب KCL عند الـ node العليا بتاعة الـ short circuit، الـ $I_x$ داخل على الـ short، والـ $I_2$ (ماشي عكس عقارب الساعة من $4I_x$ ناحية الـ short) هو كمان نازل في الـ short!"
    }
  },
  23: {
    title: "Sheet 2 — مسألة 6 (جزء a-3): توصيل الـ Load $2\\,\\Omega$ وإيجاد $V_o(s)$",
    summary:
      "بنرجّع نوصّل الـ load $2\\,\\Omega$ على الـ Thevenin equivalent circuit ($V_{\\text{th}}, Z_{\\text{th}}$) ونعمل voltage division عشان نجيب $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)}$.",
    givens: "$V_{\\text{th}} = \\frac{360(4s+1)}{s(5s+1)}$، $Z_{\\text{th}} = \\frac{1}{5s+1}$، و $R_L = 2\\,\\Omega$.",
    steps: [
      {
        heading: "1. عوّض بـ $V_{\\text{th}}$ و $Z_{\\text{th}}$ في قانون الـ voltage divider",
        body: "بسّط $2 + \\frac{1}{5s+1} = \\frac{10s+3}{5s+1}$ فـ $(5s+1)$ هتطير بين $V_{\\text{th}}$ والمقام."
      },
      {
        heading: "2. خلّي البسط والمقام في الصورة الـ monic",
        body: "خد $4$ عامل مشترك من $(4s+1)$ ($720\\times 4 = 2880$) و $10$ من $(10s+3)$ ($2880/10 = 288$)."
      }
    ],
    selfCheck: {
      question: "من $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)}$، إيه المعنى الفيزيائي للـ pole عند $s = -0.3$؟",
      answer: "لأن $Z_{\\text{th}} \\parallel 2\\,\\Omega = \\frac{1}{5s+1} \\parallel 2 = \\frac{2}{10s+3}$، فالـ natural pole مكانه عند $s = -0.3\\text{ rad/s}$ (يعني $\\tau = 1/0.3 = 10/3\\text{ s}$)."
    }
  },
  24: {
    title: "Sheet 2 — مسألة 6 (جزء b): التأكد بـ IVT و FVT",
    summary:
      "بنطبّق الـ Initial Value Theorem ($s\\to\\infty$) والـ Final Value Theorem ($s\\to 0$) مباشرة على $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)}$، ونطلع $v_o(0^+) = 288\\text{ V}$ و $v_o(\\infty) = 240\\text{ V}$.",
    givens: "من صفحة 23: $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)}$.",
    steps: [
      {
        heading: "1. احسب $v_o(0^+)$ (حاول توصل لشكل $1/s$ لـ $s\\to\\infty$)",
        body: "اضرب في $s$ (تطير الـ $s$ في المقام)، وبعدين اقسم البسط والمقام على $s$ عشان أي حد $1/s$ يروح لصفر لما $s\\to\\infty$."
      },
      {
        heading: "2. احسب $v_o(\\infty)$ (حاول توصل لشكل $s + \\dots$ لـ $s\\to 0$)",
        body: "بعد ما تطيّر الـ $s$، عوّض مباشرة بـ $s=0$ (ومسموح نعمل كده لأن الـ pole التاني $s=-0.3$ جوه الـ LHP!)."
      }
    ],
    watchOuts: [
      "**غلطة ترقيم في Sheet 2:** في Sheet 2 p.2 مكتوب `(a) Use Thevenin... (a) Determine vo(0)... (c) Acquire vo(t)` (اتنين `(a)`؛ التانية هي Part `(b)`).",
      "تشييك فيزيائي سريع: عند $t=0^+$ الـ capacitor الفاضي ($1\\text{ F}$) بيبقى short ($v_C=0$)، فـ $i_x = \\frac{360-v_o}{1}$ و $v_o = 4i_x \\Rightarrow 5v_o = 1440 \\Rightarrow v_o(0^+) = 288\\text{ V}$! وعند $t\\to\\infty$ الـ cap بيبقى OC ($i_x = v_o/2$)، ومن KVL: $360 - i_x - 2i_x = 0 \\Rightarrow i_x = 120\\text{ A} \\Rightarrow v_o(\\infty) = 240\\text{ V}$!"
    ],
    selfCheck: {
      question: "ليه بنقسم البسط والمقام على $s$ قبل ما ناخد $\\lim_{s\\to\\infty}$ بدل ما نعوّض بـ $\\infty$ علطول؟",
      answer: "عشان التعويض المباشر بيدي $\\infty / \\infty$ (كمية غير معيّنة)؛ القسمة على أعلى أس لـ $s$ بتحوّل الحدود لـ $c/s \\to 0$ بنظافة."
    }
  },
  25: {
    title: "Sheet 2 — مسألة 6 (جزء c): الـ Inverse Laplace وإيجاد $v_o(t)$",
    summary:
      "بنكمل Sheet 2 Q6 بعمل partial fractions لـ $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)}$ ($A=240, B=48$)، ونطلع $v_o(t) = (240 + 48e^{-0.3t})u(t)\\text{ V}$.",
    givens: "من صفحة 23: $V_o(s) = \\frac{288(s+0.25)}{s(s+0.3)} = \\frac{A}{s} + \\frac{B}{s+0.3}$.",
    steps: [
      {
        heading: "1. هات $A$ و $B$",
        body: "من $288(s+0.25) = A(s+0.3) + Bs$: عند $s=0$ يطلع $288(0.25) = 0.3A \\Rightarrow A = 240$؛ وعند $s=-0.3$ يطلع $288(-0.05) = -0.3B \\Rightarrow B = 48$."
      },
      {
        heading: "2. اعمل inverse Laplace وقارن مع Part (b)",
        body: "بعد الـ inverse Laplace بيطلع $v_o(t) = (240 + 48e^{-0.3t})u(t)\\text{ V}$. لاحظ إن $v_o(0^+) = 240+48 = 288\\text{ V}$ و $v_o(\\infty) = 240\\text{ V}$، مطابق لـ IVT و FVT 100%!"
      }
    ],
    selfCheck: {
      question: "قارن $A$ اللي في الـ partial fractions ($\\frac{A}{s}$) بقيمة $v_o(\\infty)$ من الـ FVT.",
      answer: "دايماً متساويين ($A = 240 = v_o(\\infty)$) طول ما باقي الـ poles موجودة في الـ open left-half plane!"
    }
  },
  26: {
    title: "Sheet 2 — مسألة 7 ($H(s)=\\frac{2s}{s+6}$) ومسألة 9/8 (جزء a)",
    summary:
      "بنحل Q7 (قسمة مطوّلة للـ improper $H(s) = \\frac{2s}{s+6}$ عشان نجيب $h(t)$ و $y(t)$ للـ input $x(t)=45e^{-3t}u(t)$) وبنبدأ Sheet 2 Q9 (مكتوبة `[8]` في Sec 2) ونطلع $H(s) = \\frac{2}{s+4}$.",
    givens: "Q7: $H(s)=\\frac{2s}{s+6}$ و $X(s)=\\frac{45}{s+3}$. أما Q9 (`[8]`): $V_i$ داخل على $1\\,\\Omega$ series مع فرع parallel $(1\\,\\Omega \\parallel \\frac{2}{s})$.",
    steps: [
      {
        heading: "1. في Q7: قسمة مطوّلة للـ improper $H(s) = \\frac{2s}{s+6}$",
        body: "عشان درجة البسط بتساوي درجة المقام ($1$)، اقسم $(2s) \\div (s+6)$ يطلع ناتج $2$ وباقي $-12$، وده بيدينا حد impulse قيمته $2\\delta(t)$ في $h(t)$."
      },
      {
        heading: "2. في Q7: احسب $Y(s) = X(s)H(s)$",
        body: "اضرب $\\frac{45}{s+3}\\cdot\\frac{2s}{s+6} = \\frac{90s}{(s+3)(s+6)}$ وفكها: عند $s=-3 \\Rightarrow A = -270/3 = -90$؛ وعند $s=-6 \\Rightarrow B = -540/(-3) = 180$."
      },
      {
        heading: "3. في Q9 (`[8]`) Part (a): استنتج $H(s) = V_o/V_i$",
        body: "جمّع الفرع اليمين $1 \\parallel \\frac{2}{s} = \\frac{2/s}{1+2/s} = \\frac{2}{s+2}$، وبعدين طبّق voltage divider مع المقاومة $1\\,\\Omega$ الـ series."
      }
    ],
    watchOuts: [
      "**غلطة طباعة في Sheet 2 (Q7):** مكتوب `H(s) = 2s s + 6`، و `impulse response of the output y(t)`، و `45e^{-3t} t u(t)` — هنا بنحل المقصود الصح: $H(s)=\\frac{2s}{s+6}$ عشان نجيب $h(t)$ و $y(t)$ للـ input $45e^{-3t}u(t)$.",
      "**ملاحظة ترقيم:** Sheet 2 مرقّم المسألة الأخيرة **`9-`** (نطّ فوق 8)، بينما Sec 2 p.26 مرقّمها **`[8]`**."
    ],
    selfCheck: {
      question: "ليه $H(s)$ في Q7 طلّعت حد impulse $\\delta(t)$ بينما $H(s)$ في Q9(a) مطلّعتش؟",
      answer: "عشان في Q7 الـ $\\deg(N) = \\deg(D) = 1$ (improper)؛ إنما في Q9(a) الـ $H(s) = \\frac{2}{s+4}$ هي strictly proper ($\\deg(N) < \\deg(D)$)."
    }
  },
  27: {
    title: "Sheet 2 — مسألة 9 (`[8]`، جزئي b و c): الـ Impulse & Step Response",
    summary:
      "بنجيب الـ impulse response $h(t) = 2e^{-4t}u(t)$ (Part b) والـ unit-step response $v_o(t) = \\frac{1}{2}(1 - e^{-4t})u(t)\\text{ V}$ (Part c) من $H(s) = \\frac{2}{s+4}$.",
    givens: "من صفحة 26: $H(s) = \\frac{2}{s+4}$. وفي Part (c) الـ $v_i(t) = u(t) \\implies V_i(s) = \\frac{1}{s}$.",
    steps: [
      {
        heading: "1. Part (b): خد الـ Inverse Laplace لـ $H(s)$",
        body: "بما إن $H(s) = \\frac{2}{s+4}$ أصلاً في الصورة القياسية، فـ $h(t)$ بتطلع علطول."
      },
      {
        heading: "2. Part (c): اضرب في $V_i(s) = \\frac{1}{s}$ وفكها",
        body: "اكتب $V_o(s) = \\frac{2}{s(s+4)} = \\frac{A}{s} + \\frac{B}{s+4}$: عند $s=0$ يطلع $A=\\frac{1}{2}$؛ وعند $s=-4$ يطلع $B=-\\frac{1}{2}$."
      }
    ],
    selfCheck: {
      question: "اتأكد من العلاقة بين الـ step response $s(t)$ والـ impulse response $h(t)$ في الجزئين (b) و (c).",
      answer: "لو فاضلت $v_o(t) = \\frac{1}{2}(1-e^{-4t})u(t)$ هتطلع $\\frac{dv_o}{dt} = 2e^{-4t}u(t) = h(t)$!"
    }
  },
  28: {
    title: "Sheet 2 — مسألة 9 (`[8]`، جزء d): الـ Response لـ $8\\cos(2t)$",
    summary:
      "بنحسب الـ complete response $v_o(t)$ لما يكون $v_i(t) = 8\\cos(2t)\\,u(t)$ باستخدام partial fractions لـ quadratic factor (مقارنة معاملات)، ونوصل لـ $v_o(t) = \\frac{16}{5}(-e^{-4t} + \\cos 2t + \\frac{1}{2}\\sin 2t)u(t)\\text{ V}$.",
    givens: "$H(s) = \\frac{2}{s+4}$، و $v_i(t) = 8\\cos(2t)\\,u(t) \\implies V_i(s) = \\frac{8s}{s^2+4}$.",
    steps: [
      {
        heading: "1. اضرب $H(s)V_i(s)$ وجهّز الـ quadratic partial fractions",
        body: "اكتب $\\frac{16s}{(s+4)(s^2+4)} = \\frac{A}{s+4} + \\frac{Bs+C}{s^2+4}$، ومنها $16s = A(s^2+4) + (Bs+C)(s+4)$."
      },
      {
        heading: "2. قارن المعاملات (مقارنة معاملات) عشان تجيب $B$ و $C$",
        body: "من $16s = (A+B)s^2 + (4B+C)s + (4A+4C)$: لمعامل $s^0$: $0 = 4A+4C \\Rightarrow C = -A = \\frac{16}{5}$. ولمعامل $s^1$: $16 = 4B+C \\Rightarrow 4B = 16 - 3.2 = 12.8 \\Rightarrow B = \\frac{16}{5}$! (ومعامل $s^2$: $A+B = -16/5 + 16/5 = 0$ مظبوط!)"
      },
      {
        heading: "3. اقسم $\\frac{16/5}{s^2+4}$ كـ $\\frac{16}{5}\\cdot\\frac{1}{2}\\cdot\\frac{2}{s^2+4}$ واعمل inverse Laplace",
        body: "خد $\\frac{16}{5}$ عامل مشترك وافتكر إن $\\mathcal{L}^{-1}\\{\\frac{2}{s^2+4}\\} = \\sin(2t)$ (يعني $\\frac{1}{s^2+4} \\to \\frac{1}{2}\\sin(2t)$)."
      }
    ],
    watchOuts: [
      "تشييك سريع للـ initial value: $v_o(0^+) = \\frac{16}{5}(-1 + 1 + 0) = 0\\text{ V}$، لأن الـ capacitor ($0.5\\text{ F}$) لحظياً بيتصرف كـ short!"
    ],
    selfCheck: {
      question: "في آخر سطر في صفحة 28، ليه ظهر $\\frac{1}{2}$ قدام $\\sin(2t)$ رغم إننا خدنا $\\frac{16}{5}$ عامل مشترك؟",
      answer: "عشان البسط الثابت هو $C = \\frac{16}{5}$، والـ $\\mathcal{L}^{-1}\\left\\{\\frac{1}{s^2+2^2}\\right\\} = \\frac{1}{2}\\sin(2t)$."
    }
  }
};

window.STUDY_APP_AR.units["sec3"] = {
  1: {
    title: "نصوص المسائل المطبوعة — Examples 1 إلى 4",
    summary:
      "هنا فيه الرسومات المطبوعة ونصوص المسائل بتاعة أمثلة محاضرة Chapter 2 (Examples 1, 2, 3, 4)، والحل الكامل بتاعهم موجود في صفحات 3–9 من Section 3.",
    givens: "أربع أمثلة محلولة من المحاضرة بتغطي: impulse sources + initial conditions، الـ underdamped mesh response، الـ sinusoidal forced RLC بالـ complex residues، والـ switching RC متراجع بـ IVT و FVT.",
    steps: [
      {
        heading: "الدايرة الأولى فوق (محلولة كـ Example 1 في صفحات 3–4)",
        body: "المطلوب $v_o(t)$ في دايرة الـ parallel/nodal اللي فيها $10e^{-t}u(t)\\text{ V}$ و $2\\delta(t)\\text{ A}$، ومعاها $V_o(0) = 5\\text{ V}$ على الـ capacitor $0.1\\text{ F}$."
      },
      {
        heading: "الدايرة التانية (محلولة كـ Example 2 في صفحات 5–6)",
        body: "المطلوب $v_o(t)$ على الـ inductor $1\\text{ H}$ بفرض zero initial conditions و step input $u(t)\\text{ V}$."
      },
      {
        heading: "الدايرة التالتة والرابعة (Examples 3 & 4 في صفحات 6–9)",
        body: "التالتة: zero-IC series RLC بتتوصّل عند $t=0$ على $15\\cos(40000t)\\text{ V}$. والرابعة (جت في **Midterm ECE 2026 Q2.2**): دايرة switching RC بتنقل من $100\\text{ V}$ لـ resistive load."
      }
    ],
    watchOuts: [
      "**غلطة طباعة في المسألة اللي فوق (Ex 1):** مكتوب `assuming zero initial conditions. Assume V_o(0) = 5V` (غلطة copy-paste من المرجع). زي ما اتحلت في Slide 26 وصفحة 3، لازم تدخّل $V_o(0) = 5\\text{ V}$ في الحل (كمصدر تيار $CV_o(0) = 0.5\\text{ A}$)!"
    ],
    selfCheck: {
      question: "ليه أول مسألة فيها current source إضافي $0.5\\text{ A}$ في الـ s-domain في صفحة 3 مع إن النص بيقول 'zero initial conditions'؟",
      answer: "عشان النص فيه تناقض مطبعي؛ $V_o(0)=5\\text{ V}$ هي الصح وبتعمل مصدر تيار parallel قيمته $CV_o(0)=0.1\\times 5=0.5\\text{ A}$."
    }
  },
  2: {
    title: "نص المسألة المطبوعة — Example 5 (Midterm ECE 2026 Q2.1)",
    summary:
      "هنا نص مسألة الـ sinusoidal steady-state للـ series RLC بالـ phasors (Lecture Example 5، وهي بالظبط **Midterm ECE 2026 Q2.1**)، ومحلولة في صفحات 9–10.",
    givens: "$R = 90\\,\\Omega$، $L = 32\\text{ mH}$، $C = 5\\,\\mu\\text{F}$ متوصلين series مع $v_s(t) = 750\\cos(5000t + 30^\\circ)\\text{ V}$. الـ output $v(t)$ على الـ capacitor.",
    steps: [
      {
        heading: "المطاليب (a) و (b) و (c)",
        body: "(a) ارسم الـ frequency-domain (phasor) equivalent circuit. (b) استخدم voltage division عشان تجيب الـ capacitor phasor voltage $\\mathbf{V}$. (c) رجّعها للـ time domain عشان تجيب الـ steady-state $v(t)$."
      }
    ],
    watchOuts: [
      "**تنبيه امتحان:** الدايرة دي بنفس الأرقام بالظبط جت في **Midterm ECE 2026 Question #2 Part 1**!"
    ],
    selfCheck: {
      question: "هل المسألة طالبة الـ transient + steady-state response كامل، ولا الـ steady-state بس؟",
      answer: "الـ steady-state بس $v(t)$ (عشان كده بنستخدم phasors علطول من غير Laplace)."
    }
  },
  3: {
    title: "Example 1 (جزء 1) — التحويل للـ s-Domain ومعادلة KCL",
    summary:
      "بنحوّل أول دايرة (فيها exponential voltage source و impulse current source و initial capacitor voltage $V_o(0)=5\\text{ V}$) للـ s-domain وبنكتب KCL عند الـ node اللي فوق $V_o(s)$.",
    givens: "$v_s = 10e^{-t}u(t)\\text{ V}$، $R_1 = 10\\,\\Omega$، $R_2 = 10\\,\\Omega$، $C = 0.1\\text{ F}$ مع $V_o(0) = 5\\text{ V}$، و impulse source $2\\delta(t)\\text{ A}$.",
    steps: [
      {
        heading: "1. حوّل كل عنصر للـ s-domain",
        body: "مثّل الـ capacitor بـ impedance قيمتها $\\frac{10}{s}$ في parallel مع current source طالع لفوق قيمته $CV_o(0) = 0.5\\text{ A}$. وزوّد عليه مصدر الـ impulse اللي اتحوّل لـ $2\\text{ A}$ في parallel."
      },
      {
        heading: "2. طبّق KCL عند الـ node اللي فوق $V_o(s)$",
        body: "مجموع التيارات الخارجة = التيارات الداخلة: $\\frac{V_o - 10/(s+1)}{10} + \\frac{V_o}{10} + \\frac{V_o}{10/s} = 2.5$. وبعدين بسّط القوس."
      }
    ],
    watchOuts: [
      "خد بالك إن $\\mathcal{L}\\{2\\delta(t)\\} = 2$ مش $2/s$! الـ impulse بيتحوّل لثابت في الـ s-domain."
    ],
    selfCheck: {
      question: "ليه الـ parallel current source $0.5\\text{ A}$ السهم بتاعه طالع لفوق ناحية $V_o$؟",
      answer: "عشان $V_o(0) = +5\\text{ V}$ طرفه الـ $+$ فوق، ومن $I_C(s) = sCV(s) - CV(0)$ بنطرح $CV(0)$ من التيار الخارج (يعني كأننا بندخل $CV(0)$ للـ node)."
    }
  },
  4: {
    title: "Example 1 (جزء 2) — الـ Partial Fractions وإيجاد $v_o(t)$",
    summary:
      "بنحل عشان نجيب $V_o(s)$، ونفك $\\frac{10}{(s+1)(s+2)}$ بالـ partial fractions، ونجمع الحدود المتشابهة مع $\\frac{25}{s+2}$، ونطلع $v_o(t)$.",
    givens: "من صفحة 3: $\\frac{V_o}{10}(s+2) = 2.5 + \\frac{1}{s+1} \\implies V_o(s+2) = \\frac{10}{s+1} + 25$.",
    steps: [
      {
        heading: "1. فك $\\frac{10}{(s+1)(s+2)}$",
        body: "اكتب $\\frac{10}{(s+1)(s+2)} = \\frac{A}{s+1} + \\frac{B}{s+2}$، يعني $10 = A(s+2)+B(s+1)$."
      },
      {
        heading: "2. جمّع الحدود وخد الـ Inverse Laplace",
        body: "اجمع $-\\frac{10}{s+2}$ مع $+\\frac{25}{s+2}$ يديك $+\\frac{15}{s+2}$، وبعدين ارجع للـ time domain."
      }
    ],
    watchOuts: [
      "شوف القيمة الابتدائية عند $t=0^+$! $v_o(0^+) = 10 + 15 = 25\\text{ V}$ مع إن $v_o(0^-)=5\\text{ V}$! ليه $v_o$ نطّت $+20\\text{ V}$ عند $t=0$؟ لأن الـ impulse current $2\\delta(t)\\text{ A}$ شحنت الـ capacitor بـ $\\Delta q = 2\\text{ C}$ في لحظة، فعملت قفزة جهد $\\Delta q/C = 2/0.1 = +20\\text{ V}$!"
    ],
    selfCheck: {
      question: "ليه جهد الـ capacitor نطّ من $5\\text{ V}$ عند $t=0^-$ لـ $25\\text{ V}$ عند $t=0^+$؟",
      answer: "مصدر الـ impulse $2\\delta(t)\\text{ A}$ أدى شحنة لحظية $2\\text{ C}$ عند $t=0$، فعمِلت فرق جهد $\\Delta v = \\Delta q/C = 2/0.1 = +20\\text{ V}$ (والـ IVT بيأكدها: $\\lim_{s\\to\\infty} sV_o(s) = 10+15 = 25\\text{ V}$)."
    }
  },
  5: {
    title: "Example 2 (جزء 1) — Two-Mesh s-Domain Analysis",
    summary:
      "بنحوّل دايرة الـ RLC ذات الـ zero IC والـ step input للـ s-domain، ونكتب معادلتين Mesh 1 و Mesh 2، ونطلع $I_2(s)$ و $V_o(s)$، ونعمل إكمال مربع للـ complex poles.",
    givens: "الدخل $u(t)\\text{ V} \\to \\frac{1}{s}$؛ $R_1=1\\,\\Omega$، $C=\\frac{1}{3}\\text{ F} \\to \\frac{3}{s}$، $R_2=5\\,\\Omega$، $L=1\\text{ H} \\to s$؛ والـ output $v_o(t)$ على الـ inductor $1\\text{ H}$.",
    steps: [
      {
        heading: "1. اكتب معادلات Mesh 1 و Mesh 2",
        body: "في Mesh 1: $-\\frac{1}{s} + I_1 + \\frac{3}{s}(I_1 - I_2) = 0$. وفي Mesh 2: $5I_2 + sI_2 + \\frac{3}{s}(I_2 - I_1) = 0$."
      },
      {
        heading: "2. عوّض بـ $I_1$ في Mesh 1 عشان تجيب $I_2(s)$ و $V_o(s)$",
        body: "عوّض في $\\frac{1}{s} = I_1(1 + \\frac{3}{s}) - \\frac{3}{s}I_2$ وبسّط عشان تجيب $I_2(s)$، وبعدين اضرب في $Z_L = s$ عشان تجيب $V_o(s)$."
      },
      {
        heading: "3. اعمل إكمال مربع واضبط البسط لشكل $\\sin(\\omega t)$",
        body: "بما إن $s^2 + 8s + 18 = (s+4)^2 + 2 = (s+4)^2 + (\\sqrt{2})^2$، اضرب واقسم على $\\sqrt{2}$ عشان البسط يطابق $\\omega = \\sqrt{2}$."
      }
    ],
    watchOuts: [
      "لما الـ quadratic denominator يبقى له complex conjugate roots ($b^2 - 4ac = 64 - 72 < 0$)، أوعى تحلله لـ real partial fractions — اعمل إكمال مربع علطول!"
    ],
    selfCheck: {
      question: "ليه الـ $s$ طارت بنظافة في $V_o(s) = sI_2(s)$؟",
      answer: "عشان $I_2(s)$ فيها step pole ($1/s$)، والـ impedance بتاعة الـ inductor هي $sL = s$؛ وفي الـ DC steady-state الـ inductor بيبقى short circuit يعني $v_o(\\infty) = 0\\text{ V}$."
    }
  },
  6: {
    title: "Example 2 (النهائي) و Example 3 (جزء 1) — Sinusoidal RLC في الـ s-Domain",
    summary:
      "بنخلص Example 2 بنتيجة $v_o(t) = \\frac{3}{\\sqrt{2}}e^{-4t}\\sin(\\sqrt{2}t)\\text{ V}$، وبعدين بنبدأ Example 3: نحوّل دايرة الـ series RLC اللي شغالة بـ cosine تردده $40000\\text{ rad/s}$ لـ $I(s)$ ونطلع الـ 4 poles.",
    givens: "Example 3: $v_s(t) = 15\\cos(40000t)\\text{ V}$، $C = 10\\text{ nF} \\to \\frac{10^8}{s}$، $R = 4\\text{ k}\\Omega$، $L = 62.5\\text{ mH} = \\frac{1}{16}\\text{ H} \\to \\frac{s}{16}$، و zero initial energy.",
    steps: [
      {
        heading: "1. الـ Inverse Laplace لـ Example 2",
        body: "من صفحة 5، باستخدام $\\mathcal{L}^{-1}\\{\\frac{\\omega}{(s+a)^2+\\omega^2}\\} = e^{-at}\\sin(\\omega t)$ بيطلع الناتج النهائي."
      },
      {
        heading: "2. في Ex 3: الـ total impedance والتيار $I(s)$ في الـ s-domain",
        body: "حوّل $15\\cos(40000t) \\rightarrow \\frac{15s}{s^2 + 40000^2}$ واقسم على الـ series impedance الكلية $\\frac{s}{16} + 4000 + \\frac{10^8}{s}$. اضرب البسط والمقام في $16s$."
      },
      {
        heading: "3. حلّل الـ quadratic denominator (تحليل ده)",
        body: "لما تحل $s^2 + 64000s + 1.6\\times 10^9 = 0$ هيطلعلك complex conjugate poles عند $-32000 \\pm j24000$."
      }
    ],
    watchOuts: [
      "**شطب في آخر صفحة 6:** السطر المشطوب كان محتفظ بـ `240 s^2` مع $(s+32000)^2 + 24000^2$ — صفحة 7 بتحلله نضيف لـ complex conjugate first-order poles عشان تحل بالـ complex-residue PFE!",
      "**غلطة صغيرة في الرسم:** على شمال المصدر في صفحة 6 مكتوب `15 cos(4000t)` (ناقص صفر)، بس في الحل جنبها مكتوب صح $40000^2$!"
    ],
    selfCheck: {
      question: "أنهي جوز poles في Example 3 بيطلع الـ steady-state response، وأنهي بيطلع الـ transient response اللي بيموت؟",
      answer: "الـ poles اللي على الـ $j\\omega$-axis ($\\pm j40000$) بتطلع الـ steady-state cosine عند $40000\\text{ rad/s}$؛ والـ poles اللي في الـ LHP ($-32000 \\pm j24000$) بتطلع الـ damped transient اللي بيموت بـ $e^{-32000t}$."
    }
  },
  7: {
    title: "Example 3 (جزء 2) — Complex Residues والتيار الكلي $i(t)$",
    summary:
      "بنحسب الـ complex residues $K_1$ و $K_2$ عند الـ imaginary والـ complex poles وبنحوّل كل جوز conjugate لـ cosine باستخدام الـ conjugate-pair identity.",
    givens: "$I(s) = \\frac{K_1}{s - j40000} + \\frac{K_1^*}{s + j40000} + \\frac{K_2}{s + 32000 - j24000} + \\frac{K_2^*}{s + 32000 + j24000}$.",
    steps: [
      {
        heading: "1. احسب الـ residue $K_1$ عند $s = +j40000$",
        body: "خبّي $(s - j40000)$ في $I(s)$ وعوّض بـ $s = j40000$."
      },
      {
        heading: "2. احسب الـ residue $K_2$ عند $s = -32000 + j24000$",
        body: "خبّي $(s + 32000 - j24000)$ وعوّض بـ $s = -32000 + j24000$."
      },
      {
        heading: "3. حوّل الـ conjugate pairs لـ real sinusoids",
        body: "طبّق $2|K|e^{\\alpha t}\\cos(\\beta t + \\theta)$ (حيث $\\alpha_1=0, \\theta_1=0^\\circ$ لـ $K_1$، و $\\alpha_2=-32000, \\theta_2=-126.87^\\circ$ لـ $K_2$)."
      }
    ],
    watchOuts: [
      "شوف قد إيه $K_1$ طلعت نضيفة عند الـ resonance: $\\omega = 40000 = 1/\\sqrt{LC} = 1/\\sqrt{0.0625 \\times 10^{-8}}$، فـ $X_L = X_C$ والتيار الـ steady-state في نفس الـ phase مع المصدر: $15\\text{ V} / 4\\text{ k}\\Omega = 3.75\\text{ mA}\\angle 0^\\circ$!",
      "اتأكد من $i(0^+)$: $3.75 + 6.25\\cos(-126.87^\\circ) = 3.75 + 6.25(-0.6) = 3.75 - 3.75 = 0\\text{ A}$، مطابق لاستمرارية تيار الـ inductor!"
    ],
    selfCheck: {
      question: "ليه لازم $i(0^+) = 0\\text{ mA}$ في الدايرة دي؟",
      answer: "عشان الـ series inductor ($62.5\\text{ mH}$) كان بادئ بتيار صفر عند $t=0^-$، وفعلاً $3.75 + 6.25(-0.6) = 0$."
    }
  },
  8: {
    title: "Example 4 [Midterm ECE 2026 Q2.2] — دايرة Switching RC بالـ Laplace",
    summary:
      "بنحلل دايرة switching RC بوضعين (عند $t<0$ DC steady-state عشان نجيب $v_C(0)=100\\text{ V}$، وبعدين عند $t\\ge 0$ تفريغ في resistive divider) عشان نجيب $V_o(s)$ و $v_o(t)$.",
    givens: "قبل $t<0$، الـ switch موصّل capacitor $0.5\\,\\mu\\text{F}$ على $100\\text{ V}$ عن طريق $10\\text{ k}\\Omega$. عند $t=0$، الـ switch بينقل الـ capacitor على $32\\text{ k}\\Omega$ بتغذّي $240\\text{ k}\\Omega \\parallel 60\\text{ k}\\Omega$.",
    steps: [
      {
        heading: "1. عند $t < 0$: هات الـ initial capacitor voltage $v_C(0)$",
        body: "والـ switch عند $x$ من زمان، الـ capacitor بيبقى open circuit فمفيش تيار في الـ $10\\text{ k}\\Omega$ وبيطلع $v_C(0) = 100\\text{ V}$."
      },
      {
        heading: "2. عند $t \\ge 0$: حوّل للـ s-domain وجمّع المقاومتين الـ parallel",
        body: "مثّل الـ capacitor بـ $Z_C = \\frac{1}{0.5\\times 10^{-6}s} = \\frac{2\\times 10^6}{s}$ في series مع $\\frac{100}{s}$ (الـ $+$ فوق). واختصر $60\\text{ k}\\Omega \\parallel 240\\text{ k}\\Omega = 48\\text{ k}\\Omega$."
      },
      {
        heading: "3. اعمل voltage divider عشان تجيب $V_o(s)$ والـ Inverse Laplace",
        body: "طبّق الـ voltage division على الـ $48\\text{ k}\\Omega$."
      }
    ],
    watchOuts: [
      "**تطابق تام مع الميدترم:** الدايرة دي بالظبط بكل خطواتها جت في **Midterm ECE 2026 Question #2 Part 2**!"
    ],
    selfCheck: {
      question: "ليه $v_o(0^+) = 60\\text{ V}$ مش $100\\text{ V}$؟",
      answer: "عند $t=0^+$، جهد الـ capacitor ($100\\text{ V}$) بيتقسم بين $32\\text{ k}\\Omega$ و $48\\text{ k}\\Omega$: يعني $100\\times \\frac{48}{32+48} = 60\\text{ V}$."
    }
  },
  9: {
    title: "تشييك IVT/FVT لـ Example 4 وبداية Example 5 (جزء 1) — Phasor Circuit",
    summary:
      "بنتأكد من Example 4 باستخدام الـ Initial & Final Value Theorems، وبعدين بنحوّل Example 5 (**Midterm ECE 2026 Q2.1**) للـ sinusoidal frequency (phasor) domain.",
    givens: "Example 5: $v_s(t) = 750\\cos(5000t + 30^\\circ)\\text{ V}$ ($\\omega = 5000\\text{ rad/s}$)، $R = 90\\,\\Omega$، $L = 32\\text{ mH}$، و $C = 5\\,\\mu\\text{F}$.",
    steps: [
      {
        heading: "1. خلّص Example 4: اتأكد بـ IVT و FVT",
        body: "احسب $v_o(0^+)$ و $v_o(\\infty)$ من $V_o(s) = \\frac{60}{s+25}$."
      },
      {
        heading: "2. ابدأ Example 5 (a): حوّل الدايرة للـ phasor domain",
        body: "حوّل مصدر الـ cosine لـ phasor قيمته $\\mathbf{V}_s = 750\\angle 30^\\circ\\text{ V}$ واحسب الـ impedances عند $\\omega = 5000\\text{ rad/s}$."
      }
    ],
    watchOuts: [
      "**غلطة كتابة في رسم Ex 5:** جوه رسم المصدر في صفحة 9 مكتوب `500t` (ناقص صفر من `5000t`). الحسابات اللي تحت صح واستخدمت `5000` ($\\omega = 5000\\text{ rad/s}$ بتدي $Z_L = j160\\,\\Omega$ و $Z_C = -j40\\,\\Omega$)."
    ],
    selfCheck: {
      question: "إشارة الـ imaginary impedance للـ capacitor والـ inductor إيه عند $\\omega = 5000\\text{ rad/s}$؟",
      answer: "الـ Inductor: $+j\\omega L = +j160\\,\\Omega$. والـ Capacitor: $\\frac{1}{j\\omega C} = \\frac{-j}{\\omega C} = -j40\\,\\Omega$."
    }
  },
  10: {
    title: "Example 5 (جزء 2) [Midterm ECE 2026 Q2.1] — Voltage Divider وإيجاد $v(t)$",
    summary:
      "بنطبّق phasor voltage division على الـ series RLC عشان نجيب $\\mathbf{V} = 200\\angle -113.13^\\circ\\text{ V}$ وبنرجّعها للـ time domain كـ $v(t) = 200\\cos(5000t - 113.13^\\circ)\\text{ V}$.",
    givens: "$\\mathbf{V}_s = 750\\angle 30^\\circ\\text{ V}$، $Z_R = 90\\,\\Omega$، $Z_L = j160\\,\\Omega$، و $Z_C = -j40\\,\\Omega$.",
    steps: [
      {
        heading: "1. احسب الـ total series impedance بالصورة الـ polar",
        body: "اجمع الأجزاء الـ reactive: $j160 - j40 = j120\\,\\Omega$. ده مثلث $3\\text{-}4\\text{-}5$ مضروب في $30$!"
      },
      {
        heading: "2. طبّق phasor voltage division (Part b)",
        body: "اضرب الـ magnitudes واجمع/اطرح الزوايا: $750 \\times 40 / 150 = 200\\text{ V}$ والزاوية $30^\\circ + (-90^\\circ) - 53.13^\\circ = -113.13^\\circ$."
      },
      {
        heading: "3. اعمل inverse phasor transform للـ time domain (Part c)",
        body: "حوّل الـ magnitude والزاوية تاني لـ cosine عند $\\omega = 5000\\text{ rad/s}$."
      }
    ],
    watchOuts: [
      "خلي بالك إن المقام $(90 + j120)$ في الربع الأول ($+53.13^\\circ$)، والبسط $Z_C = -j40$ زاويته $-90^\\circ$. ركّز في الإشارات: $30^\\circ - 90^\\circ - 53.13^\\circ = -113.13^\\circ$."
    ],
    selfCheck: {
      question: "عند $\\omega = 5000\\text{ rad/s}$، هل دايرة الـ series RLC شغالة فوق ولا تحت الـ resonant frequency؟",
      answer: "فوق الـ resonance، لأن $|X_L| = 160\\,\\Omega > |X_C| = 40\\,\\Omega$ (المحصّلة inductive بـ $+j120\\,\\Omega$)."
    }
  }
};

window.STUDY_APP_AR.units["sheet2"] = {
  1: {
    title: "Sheet (2) — صفحة 1: المسائل من 1 إلى 4",
    summary:
      "بتغطي 4 مسائل أساسية في Laplace circuit analysis: مصادر مع zero initial conditions، و repeated poles، و 1st-order switching في الـ s-domain، و non-zero initial conditions كاملة.",
    givens: "المسائل 1–4 محلولة بالتفصيل الممل في Section 2 صفحات 5 لـ 15 (و Figure 4 مرسوم في Sheet 2 Page 2).",
    steps: [
      {
        heading: "مسألة 1 — دايرة Zero-IC مع Current Source (Figure 1)",
        body: "بفرض zero initial conditions، هات $v_o(t)$ في Figure 1 (مصدر تيار $2.5u(t)\\text{ A}$ parallel مع capacitor $\\frac{1}{4}\\text{ F}$، بيغذّي $1\\text{ H}$ series مع $4\\,\\Omega$)."
      },
      {
        heading: "مسألة 2 — Exponential Source ودايرة RL (Figure 2)",
        body: "هات $v_o(t)$ على المقاومة $2\\,\\Omega$ في Figure 2 ($15e^{-2t}u(t)\\text{ V}$، مقاومة $1\\,\\Omega$ series، و $2\\text{ H} \\parallel 2\\,\\Omega$، مع $i_L(0)=0$)."
      },
      {
        heading: "مسألة 3 — دايرة Switched RC ($b \\rightarrow a$ عند $t=0$, Figure 3)",
        body: "الـ switch كان عند $b$ (مصدر $V_o$) من زمان ونقل عند $a$ (مصدر تيار $I_o$) عند $t=0$. هات $v(t)$ على $R \\parallel C$ لـ $t > 0$."
      },
      {
        heading: "مسألة 4 — Non-Zero Initial Conditions (Figure 4 في p.2)",
        body: "مدّيك $v_s(t)=10u(t)\\text{ V}$، $R=10/3\\,\\Omega$، $L=5\\text{ H}$ مع $i_L(0)=-1\\text{ A}$، و $C=0.1\\text{ F}$ مع $v_C(0)=+5\\text{ V}$، والمطلوب $i_L(t)$ و $v_C(t)$ لـ $t>0$."
      }
    ],
    watchOuts: [
      "**غلطة طباعة في Q1 (Figure 1):** السهم جوه الـ current source مكتوب عليه `2.5u(t) V` — حرف `V` ده غلطة مطبعية والمقصود **Amperes (`A`)** لأنه current source (اتحلت صح في Sec 2 p.5 كـ $2.5/s$).",
      "**غلطة طباعة في Q2:** مكتوب `voltage input is amplified by u(t)` — المقصود **مضروب في $u(t)$**."
    ],
    selfCheck: {
      question: "في Q4، إزاي الـ initial inductor current السالب $i_L(0) = -1\\text{ A}$ بيأثر على الـ current-source s-domain equivalent؟",
      answer: "في الـ parallel s-domain model اللي هو $I_L(s) = V(s)/(5s) + i_L(0)/s$، بيبقى فيه current source نازل لتحت قيمته $i_L(0)/s = -1/s$ (أو نفسه طالع لفوق وقيمته $+1/s$)."
    }
  },
  2: {
    title: "Sheet (2) — صفحة 2: المسائل 5 و 6 و 7 و 9",
    summary:
      "بتغطي الـ superposition في الـ s-domain، و Thevenin في الـ s-domain مع dependent sources، و IVT/FVT، والـ transfer function $H(s)$ مع الـ impulse والـ step والـ exponential والـ cosine inputs.",
    givens: "الأربع مسائل (Q5, Q6, Q7, Q9) محلولين في Section 2 صفحات 15 لـ 28 (و Q4–Q6 و Q9 موجودين كمان في Lec Ch. 2 slides 27–38).",
    steps: [
      {
        heading: "مسألة 5 — Superposition على Figure 4 (3 مصادر في الـ s-Domain)",
        body: "حل Q4 تاني عن طريق تشغيل مصدر واحد بس في كل مرة ($10/s$ لوحده، $i_L(0)/s$ لوحده، $v_C(0)/s$ لوحده) واجمع $v_1+v_2+v_3$ و $i_1+i_2+i_3$."
      },
      {
        heading: "مسألة 6 — Thevenin مع Dependent Source و IVT/FVT (Figure 5 فوق)",
        body: "مع $v_s = 360u(t)\\text{ V}$ و zero initial energy: (a) استخدم s-domain Thevenin ($V_{\\text{th}}, Z_{\\text{th}}=V_{\\text{th}}/I_{\\text{sc}}$) عشان تجيب $V_o(s)$؛ (b) هات $v_o(0^+)$ و $v_o(\\infty)$ بـ IVT/FVT؛ (c) هات $v_o(t)$."
      },
      {
        heading: "مسألة 7 — Transfer Function $H(s) = \\frac{2s}{s+6}$",
        body: "هات الـ impulse response $h(t)$ (بالقسمة المطوّلة لأنها improper!) والخرج $y(t)$ للـ input $x(t) = 45e^{-3t}u(t)$."
      },
      {
        heading: "مسألة 9 (مكتوبة Q8 في Sec 2) — Transfer Function والـ Responses (Figure 5 تحت)",
        body: "لدايرة الـ RC ($1\\,\\Omega$ series مع $1\\,\\Omega \\parallel \\frac{2}{s}$): هات (a) $H(s)=V_o/V_i$، (b) $h(t)$، (c) الـ step response لـ $v_i=u(t)$، و (d) الـ sinusoidal response لـ $v_i=8\\cos(2t)\\,u(t)$."
      }
    ],
    watchOuts: [
      "**الترقيم ناطط Q8 في الشيت المطبوع:** Sheet 2 بينط من `7-` لـ `9-` علطول (ومسمّي رسمتي Q6 و Q9 الاتنين `Figure 5`، وكاتب أجزاء Q6 `(a) ... (a) ... (c)`). في Section 2 صفحات 26–28 اتحلت `9-` تحت رقم **`[8]`**.",
      "**غلطتين مطبعيتين في Q7:** مكتوب `H(s) = 2s s + 6` (شرطة الكسر واقعة)، و `impulse response of the output y(t)` (يعني هات $h(t)$ وكمان $y(t)$)، وفيه `t` زيادة في `45e^{-3t} t u(t)` — في Sec 2 p.26 اتحلت على الصح $45e^{-3t}u(t)$."
    ],
    selfCheck: {
      question: "ليه لازم تعمل قسمة مطوّلة (polynomial long division) لـ $H(s) = \\frac{2s}{s+6}$ في Q7 قبل ما تاخد $\\mathcal{L}^{-1}$؟",
      answer: "عشان $\\deg(\\text{num}) = \\deg(\\text{den}) = 1$ (improper rational function)؛ القسمة بتطلع الثابت $2$ (اللي بيتحوّل لـ $2\\delta(t)$) زائد كسر strictly proper وهو $-12/(s+6)$."
    }
  }
};
