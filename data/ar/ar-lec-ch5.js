window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["lec-ch5"] = {
  1: {
    title: "غلاف المحاضرة — EE 241 Electric Circuits (2)",
    summary: "سلايد الغلاف الخاص بالكورس: جامعة المنصورة، كلية الهندسة، قسم الهندسة الكهربائية، مادة EE 241 (2026–2027)، د. أمير عبد المنعم.",
    givens: "سلايدات محاضرة Chapter 5 (`chapter 5-2027.pdf`، إجمالي 59 صفحة).",
    steps: [
      {
        heading: "1. خريطة مذاكرة الشابتر",
        body: "امشي سلايد ورا التانية عشان تفهم نظرية الـ Two-Port Networks، وتحويلات الـ parameters، والـ 7 مسائل المحلولة كلها."
      }
    ],
    selfCheck: {
      question: "إيه هما الـ 6 عائلات بتوع الـ parameters اللي هنغطيهم في Chapter 5؟",
      answer: "الـ Impedance ($z$)، والـ Admittance ($y$)، والـ Hybrid ($h$)، والـ Inverse Hybrid ($g$)، والـ Transmission ($ABCD$ / $T$)، والـ Inverse Transmission ($a,b,c,d$)."
    }
  },
  2: {
    title: "Chapter 5 — الـ Standard Reference Conventions في الـ Two-Port Networks",
    summary: "السلايد بتعرفك اتجاهات الـ voltage والـ current القياسية في أي two-port network: الـ Port 1 فيه $(V_1, I_1)$ على الشمال، والـ Port 2 فيه $(V_2, I_2)$ على اليمين، والاتنين $I_1$ و $I_2$ **داخلين** للـ positive upper terminals.",
    givens: "Two-port black box بالاتجاهات القياسية (standard convention).",
    steps: [
      {
        heading: "1. خلي بالك من اتجاه $I_2$ للداخل",
        body: "عكس دوائر الـ output العادية، تعريفات الـ two-port بتعامل الـ Port 1 والـ Port 2 بشكل متماثل وبتفترض إن $I_2$ **داخل** للـ Port 2، وعلشان كده لما توصل load resistor $R_L$ على الـ Port 2 بتطلع المعادلة $V_2 = -I_2 R_L$!"
      }
    ],
    watchOuts: [
      "دايمًا راجع سهم $I_2$! طالما $I_2$ داخل للـ network، فأي load resistor $R_L$ على Port 2 بيجبرك تكتب $V_2 = -I_2 R_L$."
    ],
    selfCheck: {
      question: "لو وصلنا load resistor $R_L = 10\\,\\Omega$ على Port 2 ومعانا الـ standard inward $I_2$، إيه العلاقة بين $V_2$ و $I_2$؟",
      answer: "$V_2 = -10 I_2$ (إشارة سالب عشان $I_2$ طالع من طرف الـ $+$ بتاع الـ $R_L$)."
    }
  },
  3: {
    title: "مقارنة بين One-Port و Two-Port Elements (أمثلة الـ Transistor والـ Transformer)",
    summary: "بتعرف يعني إيه *port* (زوج terminals بحيث الـ current اللي داخل من طرف يساوي اللي خارج من الطرف التاني) وبتقارن بين one-port و two-port networks زي الـ BJT common-emitter والـ $1:n$ ideal transformer.",
    givens: "أجهزة one-port مقابل two-port ليها أربع أطراف متقسمة زوجين.",
    steps: [
      {
        heading: "1. أشهر أجهزة Two-Port",
        body: "الـ transistor (في وضع common emitter/base) والـ transformer ($1:n$) كل واحد فيهم بيتعامل مع أربع أطراف متقسمة لـ input port و output port."
      }
    ],
    selfCheck: {
      question: "ممكن الـ two-port network يبقى ليها كام independent accessible terminal لو الطرف الأرضي اللي تحت مشترك (3-terminal network)؟",
      answer: "تلات أطراف (زي الـ BJT common-emitter أو دايرة T / $\\pi$)، متقسمين (1–3) كـ input port و (2–3) كـ output port!"
    }
  },
  4: {
    title: "افتراضات الـ Two-Port وأهم عائلات الـ Parameters",
    summary: "بتلخص الأربع شروط الأساسية (linear elements، مفيش independent sources جوه الصندوق، zero initial energy storage، وصافي الـ current في كل port يساوي صفر) وبتديك نبذة عن $z, y, h, ABCD$ parameters.",
    givens: "اتنين dependent variables متعرفين بدلالة اتنين independent variables من المجموعة $\\{V_1, V_2, I_1, I_2\\}$.",
    steps: [
      {
        heading: "1. ليه معادلتين بس كفاية؟",
        body: "في أي linear source-free network فيها 2 external ports، لو ثبتّ أي 2 independent terminal variables ده بيحددلك الاتنين التانيين بشكل وحيد عن طريق $2\\times 2$ matrix."
      }
    ],
    watchOuts: [
      "مسموح بوجود *dependent* sources بس جوه الـ two-port box؛ وجود *independent* sources بيكسر الـ homogeneity إلا لو فصلتهم وعالجتهم لوحدهم."
    ],
    selfCheck: {
      question: "ليه الـ $z$- والـ $y$-parameters مهمين جدًا في تصميم الـ passive filters؟",
      answer: "عشان $z_{ij}(s)$ و $y_{ij}(s)$ بيدوك الـ driving-point والـ transfer rational functions مباشرة."
    }
  },
  5: {
    title: "ليه بندرس الـ Two-Ports؟ (فكرة الـ 'Black Box' Modularity)",
    summary: "بتوضح الهدفين الأساسيين: (1) تمثيل الـ transistor، والـ control، وخطوط النقل power-lines، والـ filters، و(2) التعامل مع أي دايرة معقدة كأنها 'black box' بيتوصف بـ 4 parameters بس جوه سيستم أكبر.",
    givens: "بلوك linear two-port متركب جوه دايرة أكبر.",
    steps: [
      {
        heading: "1. قوة الـ Black-Box Abstraction",
        body: "بمجرد ما تجيب الـ $2\\times 2$ matrix بتاعة الدايرة، مش هتحتاج ترجع تحل الـ nodes والـ meshes اللي جواها تاني مهما غيرت الـ external sources أو الـ loads!"
      }
    ],
    selfCheck: {
      question: "لو غيرت الـ load $R_L$ المتوصل على Port 2، هل الـ $[z]$ أو $[y]$ matrix بتاعة الـ two-port بتتغير؟",
      answer: "لأ طبعًا! الـ two-port parameters بتعتمد **فقط** على العناصر اللي جوه الـ network نفسها."
    }
  },
  6: {
    title: "اختبار الـ Two-Port (Voltage-Driven مقابل Current-Driven + Erratum)",
    summary: "بتشرح إزاي نعمل characterization لـ two-port عن طريق توصيل excitation عند port ونعمل open أو short circuit للـ port التاني، مع رسومات الـ voltage-driven والـ current-driven tests.",
    givens: "طرق عمل excitation للـ two-port.",
    steps: [
      {
        heading: "1. مبدأ الـ Test Setup",
        body: "في الـ open-circuit test بنجبر $I = 0$ (عشان نجيب الـ impedances أو الـ OC gains)؛ وفي الـ short-circuit test بنجبر $V = 0$ (عشان نجيب الـ admittances أو الـ SC gains)."
      }
    ],
    watchOuts: [
      "**تنبيه مهم جدًا (عكس عناوين في السلايد p.6):** العناوين الحمراء حاطة `Impedance parameters` تحت رسمة *voltage-driven* و `Admittance parameters` تحت رسمة *current-driven* — لكن رياضيًا، $[V]=[z][I]$ بتاخد الـ currents $(I_1, I_2)$ كـ independent inputs (`current-driven`)، بينما $[I]=[y][V]$ بتاخد الـ voltages $(V_1, V_2)$ كـ independent inputs (`voltage-driven`)!"
    ],
    selfCheck: {
      question: "ليه Sadiku رسم voltage source كمان تحت اختبارات الـ impedance؟",
      answer: "عشان عمليًا تقدر تقيس $z_{11} = V_1/I_1|_{I_2=0}$ سواء وصلت $V_1$ أو $I_1$ طالما الـ Port 2 مفتوح ($I_2=0$)."
    }
  },
  7: {
    title: "تعريف الـ Impedance Parameters ($z$-Parameters)",
    summary: "بتعرف معادلات الـ $z$-parameters في صورة matrix وهي $[V] = [z][I]$ ووحدتها الـ ohm ($\\Omega$).",
    givens: "الـ independent variables هما $I_1, I_2$؛ والـ dependent variables هما $V_1, V_2$.",
    steps: [
      {
        heading: "1. الوحدات وشكل الـ Matrix",
        body: "كل العناصر الأربعة $z_{11}, z_{12}, z_{21}, z_{22}$ وحدتها هي الـ impedance ($\\Omega$)."
      }
    ],
    watchOuts: [
      "غلط صياغة بسيط في السلايد p.7: كاتبة `'how input voltages affect output currents'` — وده عكس $[V]=[z][I]$ اللي بتطلع الـ port voltages بدلالة الـ port currents."
    ],
    selfCheck: {
      question: "إيه الشرط اللي بيصفر ترمات $I_2$ في معادلتين $V_1$ و $V_2$؟",
      answer: "إننا نعمل open-circuit عند Port 2 (يعني $I_2 = 0$)."
    }
  },
  8: {
    title: "حساب الـ $z$-Parameters عن طريق الـ Open-Circuit Tests",
    summary: "بتديك الأربع قوانين بتوع الـ open-circuit test ($I_2=0$ عشان $z_{11}, z_{21}$؛ و $I_1=0$ عشان $z_{12}, z_{22}$) وبتعرف الـ open-circuit driving-point impedance.",
    givens: "Port 2 مفتوح ($I_2 = 0$) أو Port 1 مفتوح ($I_1 = 0$).",
    steps: [
      {
        heading: "1. الفرق بين Driving-Point و Transfer Impedance",
        body: "$z_{11}$ و $z_{22}$ بيقيسوا نسبة الـ voltage على الـ current عند *نفس* الـ port (driving-point)، أما $z_{21}$ و $z_{12}$ فبيربطوا بين الـ portين (transfer)."
      }
    ],
    selfCheck: {
      question: "لو فيه shunt resistor $R$ لوحده واصل بين Port 1 و Port 2 (مفيش series elements)، هل نقدر نعرف $z_{11}, z_{12}$؟",
      answer: "أيوه، هيطلع $z_{11}=z_{12}=z_{21}=z_{22}=R$، لكن $\\det(z)=0$ فبالتالي $[y]=[z]^{-1}$ مش موجود!"
    }
  },
  9: {
    title: "أسماء الـ Open-Circuit Impedance Parameters ورسومات الاختبار",
    summary: "بتربط أسماء الـ 4 parameters ($z_{11}$ OC input، $z_{21}$ OC forward transfer، $z_{12}$ OC reverse transfer، $z_{22}$ OC output impedance) برسومات الـ open-circuit tests مباشرة.",
    givens: "رسومات اختبارات الـ open-circuit.",
    steps: [
      {
        heading: "1. افتكر ترتيب الـ Subscript: $z_{\\text{out},\\text{in}}$",
        body: "لاحظ إن $z_{\\mathbf{21}} = V_{\\mathbf{2}}/I_{\\mathbf{1}}$ بيروح من الـ input port $1$ للـ output port $2$ (**forward** transfer impedance)، بينما $z_{12} = V_1/I_2$ هو **reverse** transfer impedance."
      }
    ],
    selfCheck: {
      question: "ليه الـ $z$-parameters بتتسمى open-circuit impedance parameters؟",
      answer: "عشان في كل اختبار بنسيب الـ port اللي مش عليه excitation في حالة open-circuit ($I=0$)."
    }
  },
  10: {
    title: "الـ General Equivalent والـ Reciprocal T-Equivalent Network للـ $z$-Parameters",
    summary: "بترسم الـ general $z$-model (بـ 2 dependent sources) وبتبسط الـ reciprocal networks ($z_{12}=z_{21}$) لدايرة T من 3 مقاومات ($z_{11}-z_{12}$، و shunt $z_{12}$، و $z_{22}-z_{12}$)؛ وبتذكر شرط الـ symmetry وهو $z_{11}=z_{22}$.",
    givens: "أي $z$-parameter matrix $[z]$.",
    steps: [
      {
        heading: "1. التأكد من الـ T-Equivalent بالـ KVL",
        body: "لو طبقت KVL على Loop 1 هتلاقي $V_1 = (z_{11}-z_{12})I_1 + z_{12}(I_1+I_2) = z_{11}I_1 + z_{12}I_2$، مظبوطة بالملي!"
      }
    ],
    watchOuts: [
      "بالظبط رياضيًا، الـ symmetry الكاملة (إنك تبدل الـ ports بدون فرق) بتحتاج $z_{11}=z_{22}$ وكمان $z_{12}=z_{21}$ (وده بيحصل تلقائي في أي passive RLC network)."
    ],
    selfCheck: {
      question: "في الـ symmetrical passive two-port ($z_{11}=z_{22}$)، إيه اللي بيحصل للذراعين اليمين والشمال في الـ T-equivalent؟",
      answer: "الاتنين series arms بيتساووا: $z_{11}-z_{12} = z_{22}-z_{12}$."
    }
  },
  11: {
    title: "المفهوم الأساسي: الفرق بين Reciprocity و Symmetry",
    summary: "بتعرف **Reciprocal** (نسبة الـ output للـ input بتفضل زي ما هي لو بدلت مكان الـ source والـ response) و **Symmetrical** (الـ $V$ والـ $I$ عند الـ ports بيفضلوا زي ما هما لو بدلت Port 1 و Port 2).",
    givens: "Linear two-port network.",
    steps: [
      {
        heading: "1. الفرق الجوهري بين الاتنين",
        body: "أي passive network فيها $R, L, C$ بس (مفيش dependent sources) بتكون تلقائيًا **reciprocal**، أما الـ **symmetry** فمحتاجة كمان توازن كهربائي بين الشمال واليمين."
      }
    ],
    selfCheck: {
      question: "هل ممكن دايرة two-port تكون reciprocal ومش symmetrical في نفس الوقت؟",
      answer: "أيوه جدًا! دايرة الـ resistive T-network غير المتماثلة ($20\\,\\Omega, 40\\,\\Omega, 30\\,\\Omega$ في Ex 1) فيها $z_{12}=z_{21}=40\\,\\Omega$ (reciprocal) رغم إن $z_{11}=60 \\ne z_{22}=70$!"
    }
  },
  12: {
    title: "خطوات اختبار الـ Reciprocity ($I_2/V_1 = I_1/V_2$) والـ Symmetry",
    summary: "بتعرض خطوات الاختبار بالترتيب: تبديل الـ excitation مع short-circuit للـ Reciprocity، ومقارنة الـ open-circuit input/output impedance للـ Symmetry.",
    givens: "Short-circuit test ($V=0$) للـ reciprocity؛ و open-circuit test ($I=0$) للـ symmetry.",
    steps: [
      {
        heading: "1. فحصين بساط جدًا",
        body: "ساوي النسب المتبادلة في الـ SC tests عشان تتأكد من الـ reciprocity، وساوي الـ driving-point ratios في الـ OC tests عشان تتأكد من الـ symmetry."
      }
    ],
    selfCheck: {
      question: "أنهي test (OC ولا SC) اللي مستخدم في خطوات فحص الـ symmetry في صفحة 12؟",
      answer: "الـ open-circuit tests ($I_2=0$ و $I_1=0$) عشان نطابق $z_{11} = z_{22}$."
    }
  },
  13: {
    title: "إثبات شرط الـ Reciprocity ($z_{12} = z_{21}$) + تنبيه على الإشارات",
    summary: "بتثبت إن $z_{12} = z_{21}$ عن طريق مساواة نسب الـ short-circuit transfer current وهي $\\frac{I_2}{V_1}|_{V_2=0}$ و $\\frac{I_1}{V_2}|_{V_1=0}$.",
    givens: "معادلات الـ $z$-parameters عند $V_2=0$ وعند $V_1=0$.",
    steps: [
      {
        heading: "1. ساوي النسبتين ببعض",
        body: "لما تطير المقام المشترك $\\Delta_z$ هيطلعلك فورًا $z_{12} = z_{21}$."
      }
    ],
    watchOuts: [
      "**لخبطة في إشارات السلايد p.13:** الرسمتين حاطين $I_1, I_2$ **داخلين** للـ network، لكن المعادلات اللي فوق عاكسة إشارة $I_2$ ($V_1 = Z_{11}I_1 - Z_{12}I_2$) واللي تحت عاكسة إشارة $I_1$ ($0 = -Z_{11}I_1 + Z_{12}I_2$). ولأن تيار الـ response اتعكس في الحالتين (اعتبروه للخارج موجب)، السالبين بيطيروا مع بعض والنتيجة النهائية $z_{12} = z_{21}$ بتفضل صح!"
    ],
    selfCheck: {
      question: "لو التزمنا باتجاه $I_1, I_2$ للداخل بالظبط، إيه هي القيمة الصح وإشارة $I_2/V_1|_{V_2=0}$؟",
      answer: "بتساوي $y_{21} = -\\frac{z_{21}}{z_{11}z_{22} - z_{12}z_{21}}$ (سالبة في الـ passive resistive networks لأن $I_2$ بيطلع *لبره*)."
    }
  },
  14: {
    title: "خاصية تبديل الـ Ammeter في الـ Reciprocal Networks + خطأ خطير في السلايد!",
    summary: "بتوضح المعنى الفيزيائي للـ reciprocity: لو بدلت مكان ideal voltage source $V$ و ideal ammeter $A$ بين الـ portين، قراءة الـ ammeter $I$ بتفضل نفسها بالظبط. والسلايد دي فيها غلطة معادلات خطيرة تحت الرسمتين.",
    givens: "Linear passive network (بدون dependent sources) واصل عليها ideal voltage source $V$ و ideal ammeter $A$.",
    steps: [
      {
        heading: "1. المعنى الفيزيائي لتبديل الـ Ammeter",
        body: "في أي reciprocal network، لو حطيت $V$ عند Port 1 وعملت short على Port 2 بـ ammeter، هتقرا نفس الـ current $I$ بالظبط لو حطيت $V$ عند Port 2 والـ ammeter عند Port 1."
      }
    ],
    watchOuts: [
      "**غلط فادح في السلايد p.14:** تحت رسمتي الـ ammeter، السلايد كاتبة `$V = z_{12}I$` (شمال) و `$V = z_{21}I$` (يمين). **المعادلتين دول غلط تمامًا!** الـ ideal ammeter بيشتغل كـ **short circuit** ($V_2=0$، و $I_2 \\ne 0$)، مش open circuit ($I_2=0$) — وكمان الـ subscripts `12` و `21` متبدلين! العلاقة الصح هي $I_{\\text{meter}} = |y_{21}|V = \\frac{z_{21}}{\\Delta_z}V$."
    ],
    selfCheck: {
      question: "اختبر بنفسك ليه $V = z_{12}I$ غلط على T-network مقاوماتها $10\\,\\Omega$ ($z_{11}=z_{22}=20\\,\\Omega, z_{12}=z_{21}=10\\,\\Omega$): الـ ammeter هيقرا كام لو $V = 30\\text{ V}$؟",
      answer: "الـ load عند Port 2 معموله short: إذن $R_{\\text{in}} = 10 + (10\\parallel 10) = 15\\,\\Omega \\implies I_1 = 2\\text{ A}$، بتتوزع بالتساوي عشان الـ ammeter يقرا $I_{\\text{meter}} = 1\\text{ A}$ (يعني $V/I = 30\\,\\Omega = \\Delta_z/z_{21} = 300/10$، مش $z_{12} = 10\\,\\Omega$!)."
    }
  },
  15: {
    title: "إثبات شرط الـ Symmetrical Two-Port ($z_{11} = z_{22}$)",
    summary: "بتساوي الـ open-circuit input والـ output impedances ببعض $V_1/I_1|_{I_2=0} = V_2/I_2|_{I_1=0}$ مباشرة من $[V]=[z][I]$ عشان تثبت $z_{11} = z_{22}$.",
    givens: "$[V]=[z][I]$ مرة مع $I_2=0$، ومرة مع $I_1=0$.",
    steps: [
      {
        heading: "1. الإثبات المباشر من الـ Open-Circuit",
        body: "لما تحط $I_2=0$ بيطلعلك $Z_{11}=V_1/I_1$؛ ولما تحط $I_1=0$ بيطلعلك $Z_{22}=V_2/I_2$."
      }
    ],
    selfCheck: {
      question: "إيه هو شرط الـ symmetry في الـ ABCD parameters اللي بيقابل $z_{11}=z_{22}$؟",
      answer: "$A = D$ (هتلاقيه في سلايد 50 — Final Exam Pack Q4!)."
    }
  },
  16: {
    title: "مسألة محلولة 1 (جزء 1/2) — حساب $z_{11}$ و $z_{21}$ لـ T-Network",
    summary: "بتجيب العمود الأول $(z_{11}, z_{21})$ لدايرة resistive T-network ($20\\,\\Omega$ series شمال، $40\\,\\Omega$ shunt، $30\\,\\Omega$ series يمين) بعمل open-circuit على Port 2 ($I_2 = 0$).",
    givens: "T-network: $20\\,\\Omega$، $40\\,\\Omega$، $30\\,\\Omega$.",
    steps: [
      {
        heading: "1. وصل excitation على Port 1 وسيب Port 2 مفتوح ($I_2=0$)",
        body: "مفيش أي current هيمر في الـ $30\\,\\Omega$، وبالتالي $V_1 = (20+40)I_1$ و $V_2 = 40I_1$."
      }
    ],
    selfCheck: {
      question: "ليه الـ resistor الـ $30\\,\\Omega$ عليها zero voltage لما $I_2 = 0$؟",
      answer: "عشان Port 2 مفتوح (open-circuited) يعني $I_2=0$، فمن قانون أوم $30\\,I_2 = 0\\text{ V}$."
    }
  },
  17: {
    title: "مسألة محلولة 1 (جزء 2/2) — حساب $z_{12}, z_{22}$ والـ $[z]$ Matrix النهائية",
    summary: "بتكمل Example 1 بعمل open-circuit على Port 1 ($I_1=0$) عشان تطلع $z_{12}=40\\,\\Omega$، و $z_{22}=70\\,\\Omega$، وتجمع $[z] = \\begin{bmatrix} 60 & 40 \\\\ 40 & 70 \\end{bmatrix}\\,\\Omega$.",
    givens: "T-network: $20\\,\\Omega, 40\\,\\Omega, 30\\,\\Omega$ مع $I_1 = 0$.",
    steps: [
      {
        heading: "1. وصل excitation على Port 2 وسيب Port 1 مفتوح ($I_1=0$)",
        body: "$V_2 = (30+40)I_2 = 70I_2$ و $V_1 = 40I_2$. لاحظ إن $z_{12}=z_{21}=40\\,\\Omega$ (reciprocal) لكن $z_{11} \\ne z_{22}$ (مش symmetrical)."
      }
    ],
    selfCheck: {
      question: "بالملاحظة السريعة: لو عندك أي T-network $(R_1, R_c, R_2)$، إزاي تقرا $[z]$ بمجرد النظر من غير ما تحل tests؟",
      answer: "$z_{11} = R_1+R_c$، و $z_{22} = R_2+R_c$، و $z_{12}=z_{21}=R_c$!"
    }
  },
  18: {
    title: "مسألة محلولة 2 (جزء 1/2) — تجهيز معادلات Loaded Two-Port",
    summary: "مديك two-port فيها $z_{11}=40\\,\\Omega, z_{12}=j20\\,\\Omega, z_{21}=j30\\,\\Omega, z_{22}=50\\,\\Omega$، متوصلة بـ $V_1 = 100\\angle 0^\\circ\\text{ V}$ و load $R_L = 10\\,\\Omega$: بنجهز معادلات $[V]=[z][I]$.",
    givens: "$[z]=\\begin{bmatrix}40 & j20\\\\ j30 & 50\\end{bmatrix}\\,\\Omega$، و $V_1 = 100\\angle 0^\\circ\\text{ V}$، و load $10\\,\\Omega$ على Port 2.",
    steps: [
      {
        heading: "1. اكتب معادلات الـ terminals والـ load constraint",
        body: "لاحظ إن الدايرة دي NON-reciprocal ($z_{12} = j20 \\ne z_{21} = j30$). وتوصيل $10\\,\\Omega$ على Port 2 بيجبرك تكتب $V_2 = -10I_2$."
      }
    ],
    selfCheck: {
      question: "ليه كتبنا $V_2 = -10I_2$ بدل $+10I_2$؟",
      answer: "عشان $I_2$ الداخل لطرف الـ $+$ في Port 2 بيلف ويطلع *لفوق* جوه الـ $10\\,\\Omega$ load من الـ $-$ للـ $+$!"
    }
  },
  19: {
    title: "مسألة محلولة 2 (جزء 2/2) — إيجاد $I_1 = 2\\angle 0^\\circ\\text{ A}$ و $I_2 = 1\\angle -90^\\circ\\text{ A}$",
    summary: "بتعوض بـ $V_2 = -10I_2$ عشان تجيب $I_1 = j2 I_2$، وبعدها تحل معادلة Port 1 وتطلع $I_2 = -j = 1\\angle -90^\\circ\\text{ A}$، ومنها $I_1 = 2\\angle 0^\\circ\\text{ A}$.",
    givens: "$V_1 = 100\\angle 0^\\circ\\text{ V}$، و $V_2 = -10I_2$.",
    steps: [
      {
        heading: "1. اتخلص من $I_1$ من معادلة Port 2",
        body: "$-10I_2 = j30I_1 + 50I_2 \\implies -60I_2 = j30I_1 \\implies I_1 = -\\frac{2}{j}I_2 = j2I_2$."
      },
      {
        heading: "2. حل معادلة Port 1 وتأكد من الناتج",
        body: "$100 = 40(j2I_2) + j20I_2 = j100I_2 \\implies I_2 = -j\\text{ A},\\; I_1 = 2\\text{ A}$. لو راجعنا: $40(2)+j20(-j)=100$ مظبوط بالظبط!"
      }
    ],
    selfCheck: {
      question: "احسب الـ input impedance $Z_{\\text{in}} = V_1/I_1$ اللي بيشوفها مصدر الـ $100\\text{ V}$.",
      answer: "$Z_{\\text{in}} = 100/2 = 50\\,\\Omega$ (أو بالقانون $z_{11} - \\frac{z_{12}z_{21}}{z_{22}+R_L} = 40 - \\frac{(j20)(j30)}{60} = 40 + 10 = 50\\,\\Omega$!)."
    }
  },
  20: {
    title: "تعريف الـ Admittance Parameters ($y$-Parameters)",
    summary: "بتعرف مصفوفة الـ $y$-parameters وهي $[I] = [y][V]$ واللي بتعبر عن الـ port currents بدلالة الـ port voltages.",
    givens: "الـ independent port voltages هما $V_1, V_2$؛ والـ dependent currents هما $I_1, I_2$.",
    steps: [
      {
        heading: "1. صياغة Voltage-Driven",
        body: "دي الـ dual بتاعة $[z]$: ممتازة جدًا مع الدوائر المتوصلة parallel أو اللي شكلها $\\pi$-topology."
      }
    ],
    selfCheck: {
      question: "إيه هي وحدة القياس العالمية (SI unit) لكل الـ $y$-parameters؟",
      answer: "Siemens ($\\text{S}$ أو $\\Omega^{-1}$)."
    }
  },
  21: {
    title: "حساب الـ $y$-Parameters عن طريق الـ Short-Circuit Tests",
    summary: "بتديك الأربع قوانين بتوع الـ short-circuit test ($V_2=0$ عشان $y_{11}, y_{21}$؛ و $V_1=0$ عشان $y_{12}, y_{22}$) بوحدة siemens (S) مع رسمتي الاختبار.",
    givens: "Short-circuit عند Port 2 ($V_2=0$) أو عند Port 1 ($V_1=0$).",
    steps: [
      {
        heading: "1. فرق الـ Short-Circuit عن الـ Open-Circuit",
        body: "لما تعمل short على الـ port التاني بتجبر $V=0$ عليه، وده بيسهل الـ nodal analysis جدًا."
      }
    ],
    selfCheck: {
      question: "في Final Exam Pack Q7، الـ Port 1 معموله short ($V_1=0$)، و $I_1=4I_2$، و $V_2=0.25I_2$. أنهي parameter بيساوي $16\\text{ S}$؟",
      answer: "$y_{12} = I_1/V_2|_{V_1=0} = 4I_2 / (0.25I_2) = 16\\text{ S}$!"
    }
  },
  22: {
    title: "أسماء الـ Short-Circuit Admittance Parameters",
    summary: "بتحط الأسماء الرسمية: $y_{11}$ SC input admittance، و $y_{21}$ SC forward transfer admittance، و $y_{12}$ SC reverse transfer admittance، و $y_{22}$ SC output admittance.",
    givens: "معادلات اختبار الـ $y$-parameters.",
    steps: [
      {
        heading: "1. مطابقة الأسماء والاتجاه",
        body: "راجع ترتيب الـ subscripts: $y_{21} = I_2/V_1$ هو forward ($1 \\to 2$)؛ أما $y_{12} = I_1/V_2$ فهو reverse ($2 \\to 1$)."
      }
    ],
    watchOuts: [
      "خطأ إملائي بسيط في السلايد: كاتبة `Foward` (ناقصة حرف `r`) في عنوان $y_{21}$."
    ],
    selfCheck: {
      question: "إيه هو شرط الـ reciprocity في الـ $y$-parameters؟",
      answer: "$y_{12} = y_{21}$."
    }
  },
  23: {
    title: "الـ General Equivalent والـ Reciprocal $\\pi$-Equivalent Network للـ $y$-Parameters",
    summary: "بتعرض الـ general VCCS $y$-equivalent وكمان الـ 3-element $\\pi$-equivalent للـ reciprocal networks ($y_{12}=y_{21}$): الـ series admittance قيمتها $-y_{12}$، والـ left shunt قيمتها $y_{11}+y_{12}$، والـ right shunt قيمتها $y_{22}+y_{12}$.",
    givens: "Reciprocal $[y]$ matrix ($y_{12} = y_{21}$).",
    steps: [
      {
        heading: "1. قاعدة بمجرد النظر لأي $\\pi$-Network",
        body: "بما إن $Y_a, Y_c$ متوصلين عند Port 1 و $Y_c$ واصل بين الـ portين: يبقى $y_{11} = Y_a + Y_c$، و $y_{22} = Y_b + Y_c$، و $y_{12} = y_{21} = -Y_c$!"
      }
    ],
    watchOuts: [
      "خلي بالك من الإشارة السالبة: العنصر $y_{12}$ في أي passive $\\pi$-network دايمًا سالب ($-Y_{\\text{series}}$)!"
    ],
    selfCheck: {
      question: "بمجرد النظر، اكتب $[y]$ لـ $\\pi$-network فيها $Y_a = 0.25\\text{ S}$، و $Y_c = 0.5\\text{ S}$، و $Y_b = 0.125\\text{ S}$.",
      answer: "$y_{11}=0.75\\text{ S}$، و $y_{12}=y_{21}=-0.5\\text{ S}$، و $y_{22}=0.625\\text{ S}$ (ودي نفس أرقام Example 3 اللي جاي!)."
    }
  },
  24: {
    title: "تحويل الـ Matrices: $[y] = [z]^{-1}$ و $[z] = [y]^{-1}$",
    summary: "بتستنتج $[y] = [z]^{-1}$ باستخدام معكوس الـ $2\\times 2$ matrix والـ determinant وهو $\\Delta_z = z_{11}z_{22} - z_{12}z_{21}$.",
    givens: "مصفوفة $[z]$ قابلة للانعكاس ($\\Delta_z \\ne 0$).",
    steps: [
      {
        heading: "1. تذكير سريع بمعكوس $2\\times 2$ Matrix",
        body: "بدل القطر الرئيسي ($z_{11} \\leftrightarrow z_{22}$)، واعكس إشارات القطر التاني ($-z_{12}, -z_{21}$)، واقسم كله على $\\Delta_z$."
      }
    ],
    watchOuts: [
      "انتبه إن $y_{11} \\ne 1/z_{11}$ عمومًا! لازم تقسم $z_{22}/\\Delta_z$ (لأن $y_{11}$ بتتجاب و Port 2 short إنما $z_{11}$ و Port 2 open)."
    ],
    selfCheck: {
      question: "ليه مش بنقدر نحول series resistor $R$ لوحده (من غير shunt path) لـ $[z]$؟",
      answer: "لما Port 2 يبقى open ($I_2=0$)، Port 1 كمان بيبقى مفتوح فـ $I_1=0$ (يعني متقدرش تتحكم في $I_1$ وتقريبًا $z_{11}=z_{12}=\\infty$)، إنما $[y]$ موجودة وبسهولة: $\\begin{bmatrix}1/R & -1/R\\\\ -1/R & 1/R\\end{bmatrix}$ ($\\Delta_y=0$)."
    }
  },
  25: {
    title: "مسألة محلولة 3 (رأس السؤال) — الـ $y$-Parameters لـ $\\pi$-Network",
    summary: "رأس مسألة Example 3: هات الـ $y$-parameters للـ resistive $\\pi$-network اللي فيها left shunt $4\\,\\Omega$، و series $2\\,\\Omega$، و right shunt $8\\,\\Omega$.",
    givens: "$\\pi$-network: $4\\,\\Omega$ (Port 1 shunt)، و $2\\,\\Omega$ (series bridge)، و $8\\,\\Omega$ (Port 2 shunt).",
    steps: [
      {
        heading: "1. خطة الحل بالـ Short-Circuit",
        body: "اعمل short على Port 2 ($V_2=0$) عشان تجيب $y_{11}, y_{21}$، وبعدين اعمل short على Port 1 ($V_1=0$) عشان تجيب $y_{12}, y_{22}$."
      }
    ],
    selfCheck: {
      question: "أنهي resistor هيتلغي (shorted out) لما نحط $V_2 = 0$؟",
      answer: "مقاومة الـ $8\\,\\Omega$ اللي على اليمين لأنها متوصلة parallel مع الـ short فمش بيمر فيها أي current!"
    }
  },
  26: {
    title: "مسألة محلولة 3 (جزء 1/2) — حساب $y_{11} = 0.75\\text{ S}$ و $y_{21} = -0.5\\text{ S}$",
    summary: "لما بنعمل short على Port 2 ($V_2=0$)، بنجمع $4\\,\\Omega \\parallel 2\\,\\Omega = \\frac{4}{3}\\,\\Omega$ عشان نطلع $y_{11} = 0.75\\text{ S}$، وبنستخدم current division عشان نطلع $y_{21} = -0.5\\text{ S}$.",
    givens: "$V_2 = 0$ (الـ $8\\,\\Omega$ ملغية)؛ و current source $I_1$ عند Port 1.",
    steps: [
      {
        heading: "1. خلي بالك من إشارة $I_2$ في الـ Current Divider",
        body: "الـ current اللي ماشي يمين في الـ $2\\,\\Omega$ طالع **لبره** من Port 2، فده بيساوي $-I_2$ لأن $I_2$ متعرف **للداخل**!"
      }
    ],
    watchOuts: [
      "تداخل بصري بسيط في سلايد 26: نقطة الـ bullet داخلة على كلمة `'To'`، وصورة المعادلة قاصة كلمة `'resistor.'` في آخر السطر الأزرق."
    ],
    selfCheck: {
      question: "جرب طريقة الملاحظة السريعة للـ $\\pi$-network عشان تشيك على $y_{11}$ و $y_{21}$: عندك $Y_a=1/4$ و $Y_c=1/2$.",
      answer: "$y_{11} = 0.25 + 0.5 = 0.75\\text{ S}$ و $y_{21} = -0.5\\text{ S}$ — مطابقة فورية!"
    }
  },
  27: {
    title: "مسألة محلولة 3 (جزء 2/2) — حساب $y_{12} = -0.5\\text{ S}$ و $y_{22} = 0.625\\text{ S}$",
    summary: "بتكمل Example 3 بعمل short على Port 1 ($V_1=0$) فتلغي الـ $4\\,\\Omega$، وتطلع $y_{22} = 5/8 = 0.625\\text{ S}$ و $y_{12} = -0.5\\text{ S}$.",
    givens: "$V_1 = 0$ (الـ $4\\,\\Omega$ ملغية)؛ و current source $I_2$ عند Port 2 بيغذي $8\\,\\Omega \\parallel 2\\,\\Omega$.",
    steps: [
      {
        heading: "1. اعمل Short على Port 1 ($V_1=0$)",
        body: "$V_2 = I_2(8\\parallel 2) = \\frac{8}{5}I_2 \\implies y_{22} = \\frac{5}{8} = 0.625\\text{ S}$، و $-I_1 = \\frac{8}{8+2}I_2 = \\frac{4}{5}I_2 \\implies y_{12} = -\\frac{4/5}{8/5} = -0.5\\text{ S}$."
      }
    ],
    selfCheck: {
      question: "لاحظ إن $y_{12} = y_{21} = -0.5\\text{ S}$: هل الدايرة دي reciprocal و/أو symmetrical؟",
      answer: "هي reciprocal ($y_{12}=y_{21}$) لكن مش symmetrical ($y_{11}=0.75 \\ne y_{22}=0.625$)."
    }
  },
  28: {
    title: "مسألة محلولة 4 (رأس السؤال) — $[y]$ لـ Non-Reciprocal Active Network",
    summary: "رأس مسألة Example 4: هات $[y]$ لـ T-network ($8\\,\\Omega$ series شمال وماشي فيها $i=I_1$، و $2\\,\\Omega$ shunt في النص، و $4\\,\\Omega$ series يمين) وفيها CCCS قيمته $2i = 2I_1$ parallel مع الـ $4\\,\\Omega$.",
    givens: "شمال $8\\,\\Omega$، وفي النص $2\\,\\Omega$، ويمين $4\\,\\Omega$ $\\parallel$ CCCS $2I_1$ بيشاور يمين.",
    steps: [
      {
        heading: "1. ليه الـ Nodal Analysis أسهل هنا من التبسيط؟",
        body: "عشان فيه dependent source قيمته $2I_1$، الأسهل نحط جهد $V_o$ عند الـ node اللي في النص ونحل KCL مباشرة في اختبارات الـ SC."
      }
    ],
    watchOuts: [
      "طالما فيه dependent source ($2I_1$) جوه الدايرة، توقع إن $y_{12} \\ne y_{21}$ (يعني الدايرة non-reciprocal)!"
    ],
    selfCheck: {
      question: "إيه هو الـ controlling current $i$ بدلالة الـ port current $I_1$؟",
      answer: "$i = I_1$ (داخل من Port 1 وبيمر في مقاومة الـ $8\\,\\Omega$)."
    }
  },
  29: {
    title: "مسألة محلولة 4 (جزء 1/4) — KCL عند الـ node اللي في النص لحساب $y_{11} = 0.15\\text{ S}$",
    summary: "لما بنعمل short على Port 2 ($V_2=0$)، بنطبق KCL عند الـ middle node $V_o$ عشان نجيب $V_1 = -5 V_o$ و $I_1 = -0.75 V_o$، ويطلع $y_{11} = 0.15\\text{ S}$.",
    givens: "$V_2 = 0$، و $I_1 = (V_1 - V_o)/8$.",
    steps: [
      {
        heading: "1. اكتب $V_1$ بدلالة $V_o$",
        body: "خلي كل حاجة بدلالة $V_o$ عشان تطير في البسط والمقام لما تقسم $I_1 / V_1$!"
      }
    ],
    selfCheck: {
      question: "ليه $V_1$ طلعت $-5V_o$ (قيمة سالبة مضروبة في $V_o$)؟",
      answer: "عشان الـ dependent source $2I_1$ بيضخ تيار لقدام ناحية Port 2، فده بيخلي إشارة $V_o$ عكس إشارة $V_1$."
    }
  },
  30: {
    title: "مسألة محلولة 4 (جزء 2/4) — KCL عند Port 2 لحساب $y_{21} = -0.25\\text{ S}$",
    summary: "بنكمل Example 4 ($V_2=0$): بنطبق KCL عند output node 2 عشان نلاقي $I_2 = 1.25 V_o$، ومنها $y_{21} = \\frac{1.25V_o}{-5V_o} = -0.25\\text{ S}$.",
    givens: "من صفحة 29: $V_1 = -5V_o$، و $I_1 = -0.75V_o$، و $V_2 = 0$.",
    steps: [
      {
        heading: "1. تابع التيارات اللي داخلة لـ Port 2",
        body: "الاتنين $\\frac{V_o}{4}$ وكمان الـ CCCS $2I_1$ داخلين للـ output node 2 مع الـ $I_2$ الداخل!"
      }
    ],
    selfCheck: {
      question: "ليه لازم ندخل $2I_1$ جوه معادلة الـ KCL عند Port 2؟",
      answer: "عشان الـ CCCS $2I_1$ متوصل مباشرة بين الـ middle node $V_o$ و Port 2 parallel مع الـ $4\\,\\Omega$."
    }
  },
  31: {
    title: "مسألة محلولة 4 (جزء 3/4) — Short على Port 1 ($V_1=0$) لحساب $y_{12} = -0.05\\text{ S}$",
    summary: "بنعمل short على Port 1 ($V_1 = 0$) ونحط excitation $V_2$ عند Port 2: معادلة KCL عند $V_o$ بتدي $V_2 = 2.5V_o$، ومنها $y_{12} = \\frac{-V_o/8}{2.5V_o} = -0.05\\text{ S}$.",
    givens: "$V_1 = 0$، و $I_1 = -V_o/8$.",
    steps: [
      {
        heading: "1. سيب الـ CCCS شغال ($I_1 = -V_o/8 \\ne 0$!)",
        body: "حتى لو $V_1=0$ (short circuit)، الـ current $I_1 = -V_o/8$ مش بيساوي صفر، فبالتالي الـ dependent source $2I_1$ لسه شغال!"
      }
    ],
    watchOuts: [
      "حتى مع عمل short على Port 1 ($V_1=0$)، التيار $I_1 = -V_o/8$ مش بصفر! أوعى تلغي current-controlled source إلا لو الـ current نفسه طلع صفر."
    ],
    selfCheck: {
      question: "قارن بين $y_{12} = -0.05\\text{ S}$ و $y_{21} = -0.25\\text{ S}$: ليه مختلفين؟",
      answer: "بيختلفوا 5 مرات عشان الدايرة active و non-reciprocal بسبب الـ $2I_1$!"
    }
  },
  32: {
    title: "مسألة محلولة 4 (جزء 4/4) — حساب $y_{22} = 0.25\\text{ S}$ والـ $[y]$ Matrix كاملة",
    summary: "بتكمل Example 4 بعمل KCL عند Port 2 ($V_1=0$) عشان نلاقي $I_2 = 0.625 V_o \\implies y_{22} = 0.25\\text{ S}$، وده بيأكد إن $y_{12} \\ne y_{21}$.",
    givens: "$V_2 = 2.5V_o$ و $I_1 = -V_o/8$ من صفحة 31.",
    steps: [
      {
        heading: "1. KCL عند Port 2 وتأكد من الناتج",
        body: "$\\frac{V_o - 2.5V_o}{4} + 2(-\\frac{V_o}{8}) + I_2 = 0 \\implies I_2 = (0.375 + 0.25)V_o = 0.625V_o \\implies y_{22} = \\frac{0.625}{2.5} = 0.25\\text{ S}$."
      }
    ],
    selfCheck: {
      question: "كام قيمة الـ determinant $\\Delta_y = y_{11}y_{22} - y_{12}y_{21}$ في Example 4؟",
      answer: "$(0.15)(0.25) - (-0.05)(-0.25) = 0.0375 - 0.0125 = 0.025\\text{ S}^2 \\ne 0$، يعني $[z] = [y]^{-1}$ موجود عادي!"
    }
  },
  33: {
    title: "مقدمة في الـ Hybrid Parameters ($h$-Parameters)",
    summary: "بتشرح أهمية الـ $h$-parameters (خصوصًا لما $[z]$ أو $[y]$ مايكونوش موجودين زي الـ ideal transformer أو موديلات الـ BJT) بالـ independent variables $(I_1, V_2)$ والـ dependent variables $(V_1, I_2)$.",
    givens: "الـ independent هما $(I_1, V_2)$؛ والـ dependent هما $(V_1, I_2)$.",
    steps: [
      {
        heading: "1. وحدات مختلفة (Mixed Units) جوه $[h]$",
        body: "لاحظ إن `[h]` بتخلط الوحدات: $h_{11}$ بالـ ($\\Omega$)، و $h_{12}$ بدون وحدة (dimensionless)، و $h_{21}$ بدون وحدة (dimensionless)، و $h_{22}$ بالـ ($\\text{S}$)."
      }
    ],
    watchOuts: [
      "قص بصري بسيط في سلايد 33: طرف المربع قاصص `'dependent variab'` وحرف $I_1$ اللي فوق في الفيكتور اللي على اليمين."
    ],
    selfCheck: {
      question: "ليه الـ ideal transformer ($V_1 = \\frac{1}{n}V_2,\\; I_2 = -\\frac{1}{n}I_1$) بينفع يتمثل بـ $[h]$ أو $[T]$ مع إن لا $[z]$ ولا $[y]$ موجودين؟",
      answer: "عشان $[h] = \\begin{bmatrix}0 & 1/n \\\\ -1/n & 0\\end{bmatrix}$ بتمثله بوضوح من غير ما نقسم على صفر!"
    }
  },
  34: {
    title: "حساب $h_{11}$ و $h_{21}$ (الـ Output Short-Circuited، يعني $V_2=0$)",
    summary: "بتعرف $h_{11}$ (short-circuit input impedance بالـ $\\Omega$) و $h_{21}$ (short-circuit forward current gain، بدون وحدة) مع عمل short على Port 2 ($V_2 = 0$).",
    givens: "Port 2 معموله short ($V_2 = 0$)، و Port 1 واصل عليه تيار $I_1$.",
    steps: [
      {
        heading: "1. في الإلكترونيات: $h_{ie}$ و $h_{fe}$",
        body: "في موديلات الـ BJT، الـ $h_{11}$ هي الـ input impedance ($h_{ie}$) والـ $h_{21}$ هي الـ AC current gain ($\\beta = h_{fe}$)!"
      }
    ],
    selfCheck: {
      question: "إيه العلاقة بين $h_{11}$ و $y_{11}$؟",
      answer: "الاتنين بيتحسبوا عند $V_2=0$، يبقى $h_{11} = 1/y_{11}$!"
    }
  },
  35: {
    title: "حساب $h_{12}$ و $h_{22}$ (الـ Input Open-Circuited، يعني $I_1=0$)",
    summary: "بتعرف $h_{12}$ (open-circuit reverse voltage gain) و $h_{22}$ (open-circuit output admittance بوحدة S) مع فتح Port 1 ($I_1 = 0$).",
    givens: "Port 1 مفتوح ($I_1 = 0$)، و Port 2 واصل عليه جهد $V_2$.",
    steps: [
      {
        heading: "1. قارن $h_{22}$ بـ $z_{22}$",
        body: "الاتنين بيتقاسوا و Port 1 مفتوح ($I_1 = 0$)، يبقى $h_{22} = 1/z_{22}$!"
      }
    ],
    selfCheck: {
      question: "قول الأربع اختبارات بتوع $[h]$: أنهي port بنعمله short وأنهي بنعمله open؟",
      answer: "الـ output بيتعمله **short** ($V_2=0$) عشان $h_{11}, h_{21}$؛ والـ input بيتعمله **open** ($I_1=0$) عشان $h_{12}, h_{22}$."
    }
  },
  36: {
    title: "الـ Hybrid Equivalent Circuit وتطبيقات الـ Transistor وشرط الـ Reciprocity",
    summary: "بترسم الـ hybrid equivalent network (Port 1: مقاومة series $h_{11}$ + VCVS قيمته $h_{12}V_2$؛ و Port 2: CCCS قيمته $h_{21}I_1$ $\\parallel$ admittance $h_{22}$) وبتحدد شرط الـ reciprocity وهو $h_{12} = -h_{21}$.",
    givens: "Two-port $[h]$ equivalent model.",
    steps: [
      {
        heading: "1. خلي بالك من الإشارة السالبة في $h_{12} = -h_{21}$!",
        body: "عكس $z_{12}=+z_{21}$ و $y_{12}=+y_{21}$، الـ hybrid reciprocity فيها **إشارة عكسية** عشان $h_{12}$ نسبة voltages إنما $h_{21}$ نسبة currents!"
      }
    ],
    watchOuts: [
      "سؤال امتحان مشهور جدًا (Final Exam Pack Q3): شرط الـ reciprocity في الـ hybrid parameters هو $h_{12} = \\mathbf{-}h_{21}$ (مش $+h_{21}$!)."
    ],
    selfCheck: {
      question: "بالنسبة للـ ideal transformer ($[h] = [0, 1/n; -1/n, 0]$)، هل الشرط $h_{12} = -h_{21}$ بيتحقق؟",
      answer: "أيوه: $1/n = -(-1/n)$، وده بيأكد إن الـ ideal transformer جهاز reciprocal!"
    }
  },
  37: {
    title: "استنتاج $[h]$ مباشرة من $[z]$ ($[z] \\to [h]$)",
    summary: "بترتب معادلات $V_1 = z_{11}I_1 + z_{12}I_2$ و $V_2 = z_{21}I_1 + z_{22}I_2$ جبريًا عشان توصل لـ $[h] = \\begin{bmatrix} \\Delta_z/z_{22} & z_{12}/z_{22} \\\\ -z_{21}/z_{22} & 1/z_{22} \\end{bmatrix}$.",
    givens: "معادلات الـ $z$-parameters بشرط $z_{22} \\ne 0$.",
    steps: [
      {
        heading: "1. استنتاج في سطرين بس",
        body: "هات $I_2$ من معادلة Port 2: $I_2 = -\\frac{z_{21}}{z_{22}}I_1 + \\frac{1}{z_{22}}V_2$، وبعدها عوض بيها في معادلة $V_1$ عشان تطلع $\\frac{\\Delta_z}{z_{22}}I_1 + \\frac{z_{12}}{z_{22}}V_2$."
      }
    ],
    watchOuts: [
      "تداخل حروف بسيط في سلايد 37 (`ivrelationship`, `I_2yields`, `I_2from`)."
    ],
    selfCheck: {
      question: "من قانون التحويل ده، إثبت ليه $z_{12} = z_{21}$ بتعني $h_{12} = -h_{21}$.",
      answer: "$h_{12} = z_{12}/z_{22}$ و $h_{21} = -z_{21}/z_{22}$، يبقى $z_{12}=z_{21} \\iff h_{12}=-h_{21}$!"
    }
  },
  38: {
    title: "الـ Inverse Hybrid Parameters ($g$-Parameters)",
    summary: "بتعرف $[g] = [h]^{-1}$ بالـ independent variables $(V_1, I_2)$ والـ dependent variables $(I_1, V_2)$، وبترسم الـ equivalent circuit ($g_{11} \\parallel g_{12}I_2$ عند Port 1؛ و series $g_{22} + g_{21}V_1$ عند Port 2)، مع الأربع قوانين بتوع الـ OC/SC tests.",
    givens: "مصفوفة $[g] = [h]^{-1}$.",
    steps: [
      {
        heading: "1. اختبارات عكس $[h]$",
        body: "لاحظ إن الـ $g$-parameters بتبدل أماكن الـ open والـ short مقارنة بـ $[h]$: Port 1 بيتعمله **short** ($V_1=0$) عشان $g_{12}, g_{22}$، و Port 2 بيتعمله **open** ($I_2=0$) عشان $g_{11}, g_{21}$."
      }
    ],
    selfCheck: {
      question: "إيه هو شرط الـ reciprocity للـ $g$-parameters؟",
      answer: "بما إن $[g]=[h]^{-1}$، شرط الـ reciprocity $h_{12}=-h_{21}$ بيتنقل زي ما هو لـ $g_{12} = -g_{21}$!"
    }
  },
  39: {
    title: "مسألة محلولة 5 (جزء 1/3) — T-Network $[h]$: حساب $h_{11} = 4\\,\\Omega$",
    summary: "بداية Example 5 (هات $[h]$ لـ T-network مقاومتها $2\\,\\Omega, 6\\,\\Omega, 3\\,\\Omega$): بنعمل short على Port 2 ($V_2=0$) ونحسب $h_{11} = 2 + (3\\parallel 6) = 4\\,\\Omega$.",
    givens: "T-network: $2\\,\\Omega$ (شمال)، و $6\\,\\Omega$ (shunt)، و $3\\,\\Omega$ (يمين).",
    steps: [
      {
        heading: "1. اعمل Short على Port 2 وجمع المقاومات الـ Parallel",
        body: "لما $V_2=0$، الـ $3\\,\\Omega$ والـ $6\\,\\Omega$ بيبقوا parallel ($3\\parallel 6 = 2\\,\\Omega$) و series مع الـ $2\\,\\Omega$."
      }
    ],
    selfCheck: {
      question: "كام قيمة $y_{11}$ لنفس الـ T-network دي؟",
      answer: "$y_{11} = 1/h_{11} = 0.25\\text{ S}$."
    }
  },
  40: {
    title: "مسألة محلولة 5 (جزء 2/3) — حساب $h_{21} = -2/3$",
    summary: "بنستخدم current division على الـ output اللي معموله short ($V_2=0$) عشان نلاقي $-I_2 = \\frac{6}{6+3}I_1 = \\frac{2}{3}I_1$، ومنها $h_{21} = -2/3$.",
    givens: "T-network ($2\\,\\Omega, 6\\,\\Omega, 3\\,\\Omega$) مع $V_2=0$.",
    steps: [
      {
        heading: "1. طبق الـ Current Division",
        body: "التيار اللي طالع من الـ output ($-I_2$) بياخد نسبة $6/(6+3)$ من $I_1$، يبقى التيار الداخل $I_2 = -\\frac{2}{3}I_1$."
      }
    ],
    selfCheck: {
      question: "عشان الـ T-network دي مقاومات بس (purely resistive)، المفروض $h_{12}$ تطلع كام من قبل ما نحل صفحة 41؟",
      answer: "$h_{12} = -h_{21} = +2/3$!"
    }
  },
  41: {
    title: "مسألة محلولة 5 (جزء 3/3) — حساب $h_{12}=2/3$ و $h_{22}=1/9\\text{ S}$",
    summary: "بنفتح Port 1 ($I_1=0$) ونحط $V_2$: بالـ voltage division بنطلع $h_{12} = \\frac{6}{6+3} = \\frac{2}{3}$، ومن المقاومات الـ series بنطلع $h_{22} = \\frac{1}{9}\\text{ S}$.",
    givens: "T-network ($2\\,\\Omega, 6\\,\\Omega, 3\\,\\Omega$) مع $I_1=0$.",
    steps: [
      {
        heading: "1. افتح الـ Input ($I_1=0$) واتأكد من الـ Reciprocity",
        body: "مفيش تيار في الـ $2\\,\\Omega$ يعني $V_1$ بيساوي الجهد على الـ $6\\,\\Omega$: $V_1 = \\frac{6}{9}V_2 = \\frac{2}{3}V_2$، و $V_2 = (3+6)I_2 \\implies h_{22} = 1/9\\text{ S}$. لاحظ إن $h_{12} = -h_{21}$!"
      }
    ],
    selfCheck: {
      question: "اتأكد بتحويل $[z] \\to [h]$ (صفحة 37): $[z] = [8, 6; 6, 9]$. هل $\\Delta_z/z_{22}$ بتدي $4\\,\\Omega$؟",
      answer: "$\\Delta_z = 72 - 36 = 36 \\implies h_{11} = 36/9 = 4\\,\\Omega$ — مطابقة 100%!"
    }
  },
  42: {
    title: "مقدمة في الـ Transmission Parameters ($ABCD$ / $[T]$)",
    summary: "بتعرف الـ Transmission ($ABCD$) parameters اللي بتربط الـ input $(V_1, I_1)$ بالـ output $(V_2, -I_2)$، ومهمة جدًا في خطوط نقل الطاقة والـ cascaded stages.",
    givens: "الـ input vector هو $[V_1, I_1]^T$؛ والـ output vector هو $[V_2, -I_2]^T$ (خلي بالك من السالب مع $I_2$ عشان يحولها لـ **outward** load current!).",
    steps: [
      {
        heading: "1. لاحظ الإشارة السالبة مع $I_2$",
        body: "عشان $-I_2$ هو التيار اللي *خارج* من Port 2 وداخل للمرحلة اللي بعدها أو الـ load، ففكرة توصيل اتنين two-ports cascade بتبقى مجرد ضرب matrices!"
      }
    ],
    watchOuts: [
      "افتكر الإشارتين السالبتين في $V_1 = AV_2 \\mathbf{-} BI_2$ و $I_1 = CV_2 \\mathbf{-} DI_2$ طول ما $I_2$ مرسوم داخل للـ network!"
    ],
    selfCheck: {
      question: "إيه هي وحدات القياس بتاعة $A, B, C, D$؟",
      answer: "$A$ (dimensionless)، و $B$ ($\\Omega$)، و $C$ ($\\text{S}$)، و $D$ (dimensionless)."
    }
  },
  43: {
    title: "حساب $A$ و $C$ (الـ Output Open-Circuited، يعني $I_2=0$)",
    summary: "بتعرف $A = V_1/V_2|_{I_2=0}$ (الـ open-circuit reverse voltage ratio، ومقلوبها $1/A = V_2/V_1$ هو الـ forward voltage gain!) و $C = I_1/V_2|_{I_2=0}$ و Port 2 مفتوح.",
    givens: "Port 2 مفتوح ($I_2 = 0$)، و Port 1 عليه $V_1$.",
    steps: [
      {
        heading: "1. تنبيه مهم للامتحان النهائي (Exam Pack Q1!)",
        body: "ركز كويس: $A = V_1/V_2$ هي **reverse** voltage ratio، إنما $1/A = V_2/V_1|_{I_2=0}$ هي open-circuit **forward** voltage gain (شوف صفحة 44)!"
      }
    ],
    selfCheck: {
      question: "شوف ليه $A = 1/H_V$ (من سلايد 48).",
      answer: "عشان $H_V = V_2/V_1|_{I_2=0}$ (forward) و $A = V_1/V_2|_{I_2=0}$ (reverse)!"
    }
  },
  44: {
    title: "حساب $B$ و $D$ ($V_2=0$) والأسماء الفيزيائية للمقلوبات",
    summary: "بتعرف $B = -V_1/I_2|_{V_2=0}$ و $D = -I_1/I_2|_{V_2=0}$ مع عمل short على Port 2 ($V_2=0$)، وكمان الأسماء الرسمية لـ $1/A, 1/B, 1/C, 1/D$.",
    givens: "Port 2 معموله short ($V_2 = 0$).",
    steps: [
      {
        heading: "1. معنى المقلوبات ($1/A, 1/B, 1/C, 1/D$)",
        body: "$1/A$: OC voltage transfer function ($V_2/V_1$)؛ و $1/B$: سالب SC transfer admittance ($I_2/V_1$)؛ و $1/C$: OC transfer impedance ($V_2/I_1$)؛ و $1/D$: سالب SC current transfer function ($I_2/I_1$)."
      }
    ],
    selfCheck: {
      question: "في **Final Exam Pack Q1** (`In two-port networks, the transmission parameter A is called...`)، ليه الإجابة المتعلم عليها بالقلم `(c) open circuit forward voltage gain` غلط؟",
      answer: "عشان $1/A$ هي open-circuit forward voltage gain ($V_2/V_1$)؛ أما $A$ نفسها فهي **(d) open-circuit reverse voltage gain** ($V_1/V_2$)! قارن بسلايد 44 مباشرة."
    }
  },
  45: {
    title: "توصيل الـ Cascade للـ Two-Port Networks ($[T] = [T_a][T_b]$)",
    summary: "بتثبت إن لما توصل $N_a$ cascade مباشرة مع $N_b$ فالمصفوفة الكلية بتطلع $[T] = [T_a][T_b]$ (ضرب matrices بالترتيب من الشمال لليمين!).",
    givens: "بلوكين متوصلين cascade هما $N_a$ و $N_b$ ($V_2, -I_2$ مشتركة بينهم).",
    steps: [
      {
        heading: "1. ليه $[T_a][T_b]$ (الترتيب مهم جدًا!)",
        body: "الـ output بتاع $N_a$ هو $[V_2, -I_2]^T$، وده نفسه الـ input بتاع $N_b$ ($[T_b][V_3, -I_3]^T$). وضرب الـ matrices مش إبدالي: $[T_a][T_b] \\ne [T_b][T_a]$!"
      }
    ],
    watchOuts: [
      "ملحوظة مفيدة: في توصيل Series بنجمع $[z] = [z_a]+[z_b]$ وفي توصيل Parallel بنجمع $[y] = [y_a]+[y_b]$ (مش مكتوبة في السلايد بس مهمة جنب الـ Cascade!)."
    ],
    selfCheck: {
      question: "أنهي عائلة parameters هي الأسهل في التوصيلات: (a) series، (b) parallel، (c) cascade؟",
      answer: "(a) في الـ series بنجمع $[z]$، (b) في الـ parallel بنجمع $[y]$، (c) في الـ cascade بنضرب $[T]$!"
    }
  },
  46: {
    title: "دليل التحويل بين الـ Two-Port Parameters (مثال $[y] \\to [t]$)",
    summary: "بتشرح إزاي تقرا جدول التحويلات اللي في صفحة 47 (الصف = المطلوب، العمود = المعطى) وبتديك مثال إزاي تستخرج $[t] = [ABCD]$ من $[y]$.",
    givens: "في صفحات 46–49 الجدول بيستخدم حرف `[t]` الصغير للدلالة على مصفوفة الـ forward $ABCD$.",
    steps: [
      {
        heading: "1. تنبيه على تعارض رمز `[t]`",
        body: "لاحظ إن صفحات 46–49 (من جدول Sadiku Table 19.1) بتكتب `[t]` للـ **forward** $[A,B;C,D]$، إنما صفحة 51 بتستخدم `[t]` الصغير للـ **inverse** transmission $[a,b;c,d]$!"
      }
    ],
    watchOuts: [
      "شوف السياق قبل ما تقرا `[t]`: في جدول التحويلات (p.46–49)، `[t]` معناها forward $ABCD$؛ إنما في p.51، `[t]` معناها inverse $(a,b,c,d)$!"
    ],
    selfCheck: {
      question: "في تحويل $[y]\\to ABCD$، أنهي عنصر بيدي $-1/y_{21}$؟",
      answer: "$B = -1/y_{21}$."
    }
  },
  47: {
    title: "جدول التحويلات الكامل 4×4 (بعد تصليح الصف اللي تحت المقصوص!)",
    summary: "جدول التحويلات الكامل 4×4 بين $[z], [y], [h], [t]=ABCD$. هنا رجّعنالك المقامات اللي تحت (`z_{21}`, `y_{21}`, `h_{21}`) اللي كانت مقصوصة في آخر صورة سلايد 47!",
    givens: "$\\Delta_z=z_{11}z_{22}-z_{12}z_{21}$، و $\\Delta_y=y_{11}y_{22}-y_{12}y_{21}$، و $\\Delta_h=h_{11}h_{22}-h_{12}h_{21}$، و $\\Delta_t=AD-BC$.",
    steps: [
      {
        heading: "1. المقامات اللي كانت مقصوصة رجعت كاملة",
        body: "لاحظ إن آخر سلايد 47 بيقص المقامات `z_{21}, y_{21}, h_{21}` اللي تحت قيم `C, D` في صف `[t]`. اعتمد على المعادلات الكاملة اللي فوق!"
      }
    ],
    watchOuts: [
      "**تصليح عيب القص في السلايد:** سلايد 47 قاصة المقامات السفلية في صف `[t]` (`1/z_{21}, z_{22}/z_{21}`, `-Δ_y/y_{21}, -y_{11}/y_{21}`, `-h_{22}/h_{21}, -1/h_{21}`)؛ كل الـ 64 عنصر اللي فوق متراجعين وصح 100%!"
    ],
    selfCheck: {
      question: "من الصف الأول والعمود `t`، اكتب $z_{12}$ بدلالة الـ $ABCD$ parameters.",
      answer: "$z_{12} = \\frac{\\Delta_t}{C} = \\frac{AD - BC}{C}$!"
    }
  },
  48: {
    title: "الـ Open-Circuit Voltage Gain $H_V$ والـ Short-Circuit Current Gain $H_I$",
    summary: "بتلخص قوانين الـ open-circuit forward voltage gain ($H_V = V_2/V_1|_{I_2=0}$) والـ short-circuit forward current gain ($H_I = I_2/I_1|_{V_2=0}$) بدلالة $[z], [y], [h], [t]$.",
    givens: "$H_V = V_2/V_1|_{I_2=0}$، و $H_I = I_2/I_1|_{V_2=0}$.",
    steps: [
      {
        heading: "1. خلي بالك من غلط عنوان السلايد",
        body: "سلايد 48 لسه واخدة عنوان سلايد 45 بالغلط (`Relations of Interconnected two port Networks`)، مع إن محتواها فعليًا هو قوانين $H_V$ و $H_I$."
      }
    ],
    watchOuts: [
      "غلطة في عنوان p.48 + كتابة `||` المزدوجة؛ لكن كل الـ 8 قوانين اللي في الجدول صح 100%."
    ],
    selfCheck: {
      question: "أنهي parameter واحد بيساوي $H_I$ مباشرة من غير أي قسمة؟",
      answer: "$H_I = h_{21}$!"
    }
  },
  49: {
    title: "استنتاج $H_V$ و $H_I$ لـ $z$- و $t$-Parameters",
    summary: "بتثبت $H_V = z_{21}/z_{11}$، و $H_I = -z_{21}/z_{22}$، و $H_V = 1/A$، و $H_I = -1/D$ مباشرة من المعادلات عند $I_2=0$ و $V_2=0$.",
    givens: "تعريفات $[z]$ و $[t]=ABCD$.",
    steps: [
      {
        heading: "1. الإثبات بالتعويض المباشر",
        body: "لما $I_2=0$، يبقى $V_2/V_1 = z_{21}I_1/(z_{11}I_1) = z_{21}/z_{11}$ وبرضه $1/A$؛ ولما $V_2=0$، يبقى $0 = z_{21}I_1 + z_{22}I_2 \\implies H_I = -z_{21}/z_{22}$ وكمان $I_1 = -D I_2 \\implies H_I = -1/D$."
      }
    ],
    watchOuts: [
      "غلطة كتابة بسيطة في p.49: كاتبة `$T_V, T_I$` مرة في الكلام بينما المعادلات كاتبة `$H_V, H_I$`."
    ],
    selfCheck: {
      question: "اتأكد من قيمة $H_I$ لمثال 5 ($h_{21} = -2/3$، و $[z]=[8,6;6,9]$) باستخدام القانون $-z_{21}/z_{22}$!",
      answer: "$-6/9 = -2/3 = h_{21}$ مظبوط بالظبط!"
    }
  },
  50: {
    title: "الجدول الذهبي: شروط الـ Reciprocity والـ Symmetry",
    summary: "جدول حفظ إجباري لشروط الـ Reciprocity والـ Symmetry في $[Z], [Y], [T], [h]$ — جه عليه أسئلة مباشرة في **Final Exam Pack Q3 & Q4**!",
    givens: "كل الأربع تمثيلات الأساسية للـ parameters.",
    steps: [
      {
        heading: "1. احذر من أشهر فخ في الامتحان ($AD-BC=1$ مقابل $A=D$!)",
        body: "ركز أوي: $AD - BC = 1$ (أو $BC - AD = -1$) ده شرط الـ **Reciprocity** في الـ $ABCD$، إنما **$A = D$** ده شرط الـ **Symmetry**! (وفي الـ Hybrid parameters، $\\Delta_h = 1$ هي الـ Symmetry عشان $\\Delta_h = z_{11}/z_{22}$.)"
      }
    ],
    watchOuts: [
      "**فخ Exam Pack Q4:** فيه طالب معلم بالقلم غلط على `BC - AD = 1` على إنها Symmetry؛ الصح إن الـ Symmetry هي **(a) $A = D$**، والـ Reciprocity هي **$h_{12} = -h_{21}$** (Q3)!"
    ],
    selfCheck: {
      question: "ليه الشرط $\\Delta_h = 1$ بيختبر الـ Symmetry؟",
      answer: "من تحويلات سلايد 37/47، $\\Delta_h = h_{11}h_{22} - h_{12}h_{21} = \\frac{z_{11}}{z_{22}}$، يبقى $\\Delta_h = 1 \\iff z_{11} = z_{22}$!"
    }
  },
  51: {
    title: "الـ Inverse Transmission Parameters ($a, b, c, d$ / $[t]$)",
    summary: "بتعرف مصفوفة الـ inverse transmission وهي $[t] = \\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix}$ اللي بتكتب الـ output $(V_2, I_2)$ بدلالة $(V_1, -I_1)$، وبتأكد إن $[t] \\ne [T]^{-1}$!",
    givens: "الـ dependent هما $(V_2, I_2)$ مقابل الـ independent $(V_1, -I_1)$.",
    steps: [
      {
        heading: "1. ليه $[t] \\ne [T]^{-1}$",
        body: "لما تعكس المعادلة $[V_1; I_1] = [T][V_2; -I_2]$ بتسيب $-I_2$ ناحية الـ output و $+I_1$ ناحية الـ input (فبتعكس إشارات القطر التاني)، وده بيديك $[t] = \\frac{1}{\\Delta_T}\\begin{bmatrix}D & B\\\\ C & A\\end{bmatrix}$ بينما $[T]^{-1} = \\frac{1}{\\Delta_T}\\begin{bmatrix}D & -B\\\\ -C & A\\end{bmatrix}$!"
      }
    ],
    watchOuts: [
      "افتكر تغيير الرموز: سلايدات 46–49 استخدمت `[t]` للـ forward $ABCD$، إنما سلايد 51 سمت الـ inverse transmission هو اللي `[t]` ($a,b,c,d$) والـ forward هو `[T]` ($A,B,C,D$)."
    ],
    selfCheck: {
      question: "إيه هي وحدات $a, b, c, d$؟",
      answer: "$a, d$ بدون وحدة (dimensionless)؛ و $b$ بالـ $\\Omega$؛ و $c$ بالـ $\\text{S}$."
    }
  },
  52: {
    title: "مسألة محلولة 6 (جزء 1/3) — الـ $ABCD$ لـ Active CCVS Network (تجهيز $I_2=0$)",
    summary: "بداية Example 6 (هات الـ $ABCD$ parameters لدايرة فيها series $10\\,\\Omega$، و shunt $20\\,\\Omega$ عند node $a$، و series CCVS قيمته $3I_1$): بنحط $I_2 = 0$ عشان نطلع $V_1 = 30I_1$ و $V_2 = 17I_1$.",
    givens: "Series $10\\,\\Omega$، و shunt $20\\,\\Omega$ عند $V_a$، و series CCVS $3I_1$ (`+` ناحية node $a$، و `−` ناحية Port 2).",
    steps: [
      {
        heading: "1. امشي بـ KVL لحد Port 2 ($I_2=0$)",
        body: "طالما $I_2=0$، التيار $I_1$ كله بينزل في الـ $20\\,\\Omega$ (يعني $V_a = 20I_1$)، وبعدين وأنت معدي على الـ CCVS من $+ \\to -$ بتطرح $3I_1$، فتطلع $V_2 = 20I_1 - 3I_1 = 17I_1$."
      }
    ],
    selfCheck: {
      question: "من $V_1=30I_1$ و $V_2=17I_1$، قيم $A$ و $C$ تطلع كام فورًا؟",
      answer: "$A = 30/17$ و $C = 1/17\\text{ S}$!"
    }
  },
  53: {
    title: "مسألة محلولة 6 (جزء 2/3) — $A=1.765, C=0.0588\\text{ S}$ وتجهيز Short-Circuit لـ $B,D$",
    summary: "بتحسب $A = 30/17 = 1.765$ و $C = 1/17 = 0.0588\\text{ S}$، وبعدها بتعمل short على Port 2 ($V_2 = 0$) وبتكتب معادلة KCL عند node $a$ مع $V_a = 3I_1$.",
    givens: "Port 2 معموله short ($V_2 = 0$) $\\implies$ جهد الـ node هو $V_a = 3I_1$.",
    steps: [
      {
        heading: "1. استغل شرط الـ Short-Circuit ($V_2=0$)",
        body: "لما Port 2 تتأرض، KVL على الـ CCVS بتثبت جهد node $a$ عند $V_a = +3I_1$."
      }
    ],
    selfCheck: {
      question: "اكتب $V_1$ بدلالة $I_1$ لما $V_a = 3I_1$.",
      answer: "$V_1 = 10 I_1 + V_a = 13 I_1$!"
    }
  },
  54: {
    title: "مسألة محلولة 6 (جزء 3/3) — حساب $B = 15.29\\,\\Omega$ و $D = 1.176$",
    summary: "بتكمل Example 6: بتعوض بـ $V_a = 3I_1$ عشان تطلع $V_1 = 13I_1$ و $\\frac{17}{20}I_1 = -I_2$، ومنها $B = 260/17 = 15.29\\,\\Omega$ و $D = 20/17 = 1.176$.",
    givens: "$V_a = 3I_1$، و $V_1 = 13I_1$، ومعادلة KCL هي $I_1 - \\frac{3I_1}{20} + I_2 = 0$.",
    steps: [
      {
        heading: "1. احسب $D$ و $B$ وراجع $AD - BC$",
        body: "$D = -I_1/I_2 = 20/17 = 1.176$، و $B = -V_1/I_2 = 13(20/17) = 260/17 = 15.29\\,\\Omega$. لو حسبت الـ determinant هتلاقي $\\det(T) = (30\\cdot 20 - 260\\cdot 1)/17^2 = 340/289 = 20/17 \\ne 1$ (non-reciprocal بسبب الـ CCVS!)."
      }
    ],
    selfCheck: {
      question: "ليه طبيعي جدًا يطلع $AD - BC = 20/17 \\ne 1$ هنا؟",
      answer: "عشان الدايرة فيها active dependent source (CCVS $3I_1$)، فبالتالي مش reciprocal!"
    }
  },
  55: {
    title: "مسألة محلولة 7 (رأس السؤال) — الـ Max Power Transfer من $[T]$",
    summary: "رأس مسألة Example 7: two-port ليها $[T] = \\begin{bmatrix}4 & 20\\,\\Omega \\\\ 0.1\\text{ S} & 2\\end{bmatrix}$ متوصل عليها عند Port 1 مصدر $50\\text{ V}$ series مع $10\\,\\Omega$؛ مطلوب $R_L$ و $P_{\\max}$ عند Port 2.",
    givens: "$V_s = 50\\text{ V}$، و $R_s = 10\\,\\Omega$، و $[T] = [4, 20; 0.1, 2]$.",
    steps: [
      {
        heading: "1. خطة الحل: هات الـ Thevenin Equivalent عند Port 2",
        body: "احسب $Z_{\\text{Th}} = V_2/I_2$ (ومصدر الـ $50\\text{ V}$ معموله short) وبعدين $V_{\\text{Th}} = V_2|_{I_2=0}$ (ومصدر الـ $50\\text{ V}$ شغال)."
      }
    ],
    selfCheck: {
      question: "لما تعمل short على $V_s$ ($V_s=0$)، إيه المعادلة اللي بتربط $V_1$ و $I_1$ عند Port 1؟",
      answer: "$V_1 = -10 I_1$ (عشان $I_1$ داخل لـ Port 1 من مقاومة المصدر $10\\,\\Omega$)."
    }
  },
  56: {
    title: "مسألة محلولة 7 (جزء 1/3) — تجهيز الـ Thevenin Impedance $Z_{\\text{Th}}$",
    summary: "بتلغي مصدر الـ $50\\text{ V}$ ($V_1 = -10I_1$) وبتعوض بيها في معادلات $[T]$ عشان تربط $I_1, V_2, I_2$ وتطلع $Z_{\\text{Th}} = V_2/I_2$.",
    givens: "$V_1 = 4V_2 - 20I_2$، و $I_1 = 0.1V_2 - 2I_2$، و $V_1 = -10I_1$.",
    steps: [
      {
        heading: "1. ساوي معادلتين $I_1$ ببعض",
        body: "حط $I_1 = 0.1V_2 - 2I_2 = -0.4V_2 + 2I_2$ عشان تطير $I_1$ وتحسب $V_2/I_2$ (في السلايد الجاية)."
      }
    ],
    selfCheck: {
      question: "ليه تقدر تشيك على $Z_{\\text{Th}}$ فورًا بالقانون $\\frac{B + D R_s}{A + C R_s}$؟",
      answer: "عشان التعويض بـ $V_1 = -R_s I_1$ في معادلات $V_1 = AV_2 - BI_2$ و $I_1 = CV_2 - DI_2$ دايمًا بيطلع $Z_{\\text{Th}} = \\frac{B + D R_s}{A + C R_s}$!"
    }
  },
  57: {
    title: "مسألة محلولة 7 (جزء 2/3) — حساب $Z_{\\text{Th}} = 8\\,\\Omega$ وتجهيز $V_{\\text{Th}}$",
    summary: "بتحل $0.5V_2 = 4I_2 \\implies Z_{\\text{Th}} = 8\\,\\Omega$، وبعدها بتحط $I_2 = 0$ وترجّع $V_1 = 50 - 10I_1$ عشان تجيب $V_{\\text{Th}}$.",
    givens: "معادلة Port 1 هي $V_1 = 50 - 10I_1$ مع $I_2 = 0$.",
    steps: [
      {
        heading: "1. احسب $Z_{\\text{Th}}$ وجهز معادلة $V_{\\text{Th}}$",
        body: "اتأكد بالقانون المختصر: $\\frac{20 + 2(10)}{4 + 0.1(10)} = \\frac{40}{5} = 8\\,\\Omega$. بعد كده حط $I_2 = 0$ عشان تحسب $V_{\\text{Th}} = V_2$."
      }
    ],
    selfCheck: {
      question: "ليه $V_1$ اتغيرت من $-10I_1$ لـ $50 - 10I_1$ لما جينا نجيب $V_{\\text{Th}}$؟",
      answer: "عشان بنرجّع نفعّل الـ independent source $50\\text{ V}$ تاني وإحنا بنحسب $V_{\\text{Th}}$!"
    }
  },
  58: {
    title: "مسألة محلولة 7 (جزء 3/3) — $V_{\\text{Th}} = 10\\text{ V}$ و $R_L = 8\\,\\Omega$ و $P_{\\max} = 3.125\\text{ W}$",
    summary: "بتكمل Example 7: بتطلع $V_{\\text{Th}} = 10\\text{ V}$، وتختار $R_L = Z_{\\text{Th}} = 8\\,\\Omega$، وتحسب أقصى قدرة توصل للـ load وهي $P_{\\max} = 3.125\\text{ W}$.",
    givens: "$50 - 10(0.1V_2) = 4V_2$، و $Z_{\\text{Th}} = 8\\,\\Omega$.",
    steps: [
      {
        heading: "1. عوض واحسب الـ Maximum Power",
        body: "لما نعوض بـ $I_1 = 0.1V_2$ هتطلع $50 - V_2 = 4V_2 \\implies 5V_2 = 50 \\implies V_{\\text{Th}} = 10\\text{ V}$. ومع load متطابق $R_L = 8\\,\\Omega$، بتبقى $P_{\\max} = 100/32 = 3.125\\text{ W}$."
      }
    ],
    selfCheck: {
      question: "إيه القانون العام المختصر لـ $V_{\\text{Th}}$ لـ two-port $[T]$ متغذية بمصدر $V_s$ مع مقاومة $R_s$؟",
      answer: "$V_{\\text{Th}} = \\frac{V_s}{A + C R_s}$ (هنا $50 / (4 + 0.1\\times 10) = 10\\text{ V}$!)."
    }
  },
  59: {
    title: "نهاية Chapter 5 — Two-Port Networks",
    summary: "آخر سلايد في Chapter 5. راجع كروت الامتحان النهائي المربوطة جوه `lec-ch5` (سلايدات 21–22، 26–27، 42–44، 50) وبنك الأسئلة (`two-port-networks`) عشان تثبت كل القوانين!",
    givens: "كل الـ 59 سلايد في Chapter 5 خلصوا.",
    steps: [
      {
        heading: "1. أهم قايمة مراجعة لامتحان الـ Two-Port Networks",
        body: "درب إيدك على: (1) تعريفات اختبارات $[z],[y],[h],[ABCD]$ وإشارة $I_2$ للداخل؛ (2) جدول الـ Reciprocity مقابل الـ Symmetry في p.50 ($h_{12}=-h_{21}, A=D, AD-BC=1$)؛ (3) جدول التحويلات الكامل (p.47)؛ و(4) مسائل الـ loaded two-port والـ max-power."
      }
    ],
    selfCheck: {
      question: "إيه هما الغلطتين الكبار اللي مسكناهم في سلايدات Chapter 5 عشان متقعش فيهم في الفاينال؟",
      answer: "(1) **p.14:** معادلات الـ ammeter المطبوعة `$V = z_{12}I$` و `$V = z_{21}I$` غلط (الـ ammeter عبارة عن short circuit $V_2=0$ مش OC!)؛ و(2) **p.47:** الصف اللي تحت في جدول التحويلات قاصص المقامات `z_{21}, y_{21}, h_{21}` (ورجعناهم كاملين في سلايد 47 فوق!)."
    }
  }
};
