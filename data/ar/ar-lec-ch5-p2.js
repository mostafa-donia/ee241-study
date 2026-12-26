window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["lec-ch5-p2"] = {
  1: {
    title: "غلاف المحاضرة — Electric Circuits (2) EE 241",
    summary: "سلايد البداية لمادة Electric Circuits (2) كود EE 241، جامعة المنصورة، كلية الهندسة، قسم الهندسة الكهربائية، د. أمير عبد المنعم (2026–2027).",
    givens: "المادة: Electric Circuits (2)، الكود: EE 241، العام الدراسي: 2026–2027.",
    steps: [
      {
        heading: "المحاضرة دي بتغطي إيه؟",
        body: "الجزء التاني من Chapter 5 بيكمل على الـ two-port parameters الستة ($z, y, h, g, ABCD, t$)، وبيشرح التحويلات بينهم (conversions)، والـ voltage gain والـ current gain ($H_V, H_I$)، وطرق توصيل الـ two-port networks، وتطبيقاتها في الـ LC ladder و T و $\\Pi$ networks."
      }
    ],
    watchOuts: [
      "لازم تكون ثابت على الـ sign convention الأساسي ($I_1$ داخل على Port 1 و $I_2$ داخل على Port 2) قبل ما تبدأ في التحويلات والتوصيلات."
    ],
    selfCheck: {
      question: "إيه الأربع موضوعات الأساسية في Chapter 5 (Part II)؟",
      answer: "تحويلات الـ two-port parameters، الـ voltage/current gains ($H_V, H_I$)، توصيلات الـ two-port networks (series, parallel, cascade, series-parallel, parallel-series)، وتطبيقات الـ LC ladder و T و $\\Pi$ networks."
    }
  },
  2: {
    title: "Chapter 5 — Two-Port Networks",
    summary: "مراجعة سريعة للـ block diagram الأساسي بتاع أي two-port network بمتغيرات Port 1 $(V_1, I_1)$ وPort 2 $(V_2, I_2)$.",
    givens: "جهد Port 1 هو $V_1$ (+ فوق، − تحت) وتيار $I_1$ داخل؛ جهد Port 2 هو $V_2$ (+ فوق، − تحت) وتيار $I_2$ داخل.",
    steps: [
      {
        heading: "مراجعة الـ Sign Convention",
        body: "كل مصفوفات الـ parameters ($[z], [y], [h], [g], [T], [t]$) في المنهج بتفترض إن $I_1$ و $I_2$ الاتنين داخلين جوه الـ network من الطرف الموجب."
      },
      {
        heading: "ليه الـ Transmission Parameters بتستخدم $-I_2$؟",
        body: "لما نيجي نوصل مرحلتين cascade، التيار اللي خارج من Port 2 هو $-I_2$ وهو نفسه اللي بيدخل على الـ stage اللي بعدها."
      }
    ],
    watchOuts: [
      "لو فيه load موصل على Port 2 وبيسحب تيار لبره، التيار اللي داخل الـ load هو $-I_2$ مش $+I_2$."
    ],
    selfCheck: {
      question: "في الـ standard convention، تيار $I_2$ بيشاور فين؟",
      answer: "داخل جوه الـ network من الطرف الموجب (+) بتاع Port 2."
    }
  },
  3: {
    title: "مراجعة: Impedance ($z$) Parameters",
    summary: "مراجعة معادلات الـ impedance ($z$) parameters اللي بتعبر عن الجهود $(V_1, V_2)$ بدلالة التيارات $(I_1, I_2)$.",
    givens: "Linear two-port network من غير مصادر مستقلة داخلية؛ المتغيرات التابعة: $V_1, V_2$؛ المستقلة: $I_1, I_2$.",
    steps: [
      {
        heading: "المعنى بتاع Open-Circuit",
        body: "كل parameter من الـ $z$-parameters بيتحسب لما نعمل open circuit على الـ port التاني ($I_1 = 0$ أو $I_2 = 0$)، عشان كده اسمهم open-circuit impedance parameters."
      },
      {
        heading: "الوحدات والاستخدام الأمثل",
        body: "الأربعة $z$-parameters وحدتهم ohms ($\\Omega$). وهم أنسب اختيار في تحليل توصيلة series-series."
      }
    ],
    watchOuts: [
      "لاحظ إن نص السلايد بيقول 'how input voltages affect output currents'، لكن الأدق إن الـ $z$-parameters بتوصف الجهود بدلالة التيارات."
    ],
    selfCheck: {
      question: "إيه وحدة الـ $z$-parameters، وتحت أي شرط بيتعرفوا؟",
      answer: "وحدتهم ohms ($\\Omega$)، وبيتعرفوا تحت شرط open circuit ($I_1 = 0$ أو $I_2 = 0$)."
    }
  },
  4: {
    title: "مراجعة: Admittance ($y$) Parameters",
    summary: "مراجعة معادلات الـ admittance ($y$) parameters اللي بتعبر عن التيارات $(I_1, I_2)$ بدلالة الجهود $(V_1, V_2)$.",
    givens: "المتغيرات التابعة: $I_1, I_2$؛ المتغيرات المستقلة: $V_1, V_2$.",
    steps: [
      {
        heading: "المعنى بتاع Short-Circuit",
        body: "لما نخلي $V_2 = 0$ أو $V_1 = 0$ (نعمل short circuit على port واحد) بنعزل كل parameter من الـ $y$-parameters."
      },
      {
        heading: "الوحدات والاستخدام الأمثل",
        body: "الأربعة $y$-parameters وحدتهم siemens (S). وهم ممتازين في الـ nodal analysis وفي توصيلة parallel-parallel."
      }
    ],
    watchOuts: [
      "العناصر اللي بره القطر $y_{12}$ و $y_{21}$ غالباً بتطلع سالبة في الشبكات الـ passive resistive، لكن $y_{11}$ و $y_{22}$ بيكونوا موجبين."
    ],
    selfCheck: {
      question: "ليه الـ $y$-parameters اسمهم short-circuit admittance parameters؟",
      answer: "لأن كل parameter بيتحسب لما نعمل short circuit على واحد من الـ ports ($V_1 = 0$ أو $V_2 = 0$)."
    }
  },
  5: {
    title: "مراجعة: Hybrid ($h$) Parameters",
    summary: "مراجعة الـ hybrid ($h$) parameters اللي بتخلي $V_1$ و $I_2$ هم المتغيرات التابعة بدلالة $I_1$ و $V_2$.",
    givens: "المتغيرات التابعة: $V_1, I_2$؛ المستقلة: $I_1, V_2$.",
    steps: [
      {
        heading: "ليه بنحتاج الـ Hybrid Parameters؟",
        body: "بعض الدوائر زي الـ ideal transformer ملهاش $z$- أو $y$-parameters محدودة، فالـ $h$-parameters بتوفر بديل عملي ومهم جداً في موديل الترانزستور."
      },
      {
        heading: "الوحدات المختلطة",
        body: "$h_{11}$ بوحدة ohms ($\\Omega$)، و$h_{22}$ بوحدة siemens (S)، أما $h_{12}$ و$h_{21}$ فهما بدون وحدات (dimensionless)."
      }
    ],
    watchOuts: [
      "في الـ $h$-parameters، بنعمل short على Port 2 ($V_2=0$) للعمود الأول ($h_{11}, h_{21}$) وopen على Port 1 ($I_1=0$) للعمود التاني ($h_{12}, h_{22}$)."
    ],
    selfCheck: {
      question: "مين المتغيرين التابعين في معادلات الـ $h$-parameters؟",
      answer: "$V_1$ و $I_2$."
    }
  },
  6: {
    title: "Inverse Hybrid ($g$) Parameters",
    summary: "تعريف الـ inverse hybrid ($g$) parameters، واللي بتساوي $[g] = [h]^{-1}$، مع شرح الـ equivalent circuit الخاصة بيها.",
    givens: "المتغيرات التابعة: $I_1, V_2$؛ المستقلة: $V_1, I_2$؛ العلاقة $[g] = [h]^{-1}$.",
    steps: [
      {
        heading: "العلاقة مع الـ h-Parameters",
        body: "بما إن $[h]$ بتحول $[I_1, V_2]^T \\to [V_1, I_2]^T$، فمعكوس المصفوفة بيحول العكس مباشرةً $[V_1, I_2]^T \\to [I_1, V_2]^T$، يعني $[g] = [h]^{-1}$."
      },
      {
        heading: "المعنى الفيزيائي والـ Equivalent Circuit",
        body: "$g_{11}$ هو open-circuit input admittance (S)، $g_{12}$ هو short-circuit reverse current gain، $g_{21}$ هو open-circuit forward voltage gain، و$g_{22}$ هو short-circuit output impedance ($\\Omega$). الدائرة المكافئة فيها $g_{11}$ توازي مع CCCS قيمته $g_{12}I_2$ عند Port 1، وVCVS قيمته $g_{21}V_1$ توالي مع $g_{22}$ عند Port 2."
      }
    ],
    watchOuts: [
      "لاحظ إن $g_{11}$ مكتوب على رمز مقاومة في السلايد، لكن قيمته admittance (بوحدة siemens)، يعني مقاومته الفعلية $1/g_{11}$ أوم.",
      "على عكس $[t] \\neq [T]^{-1}$، هنا فعلاً $[g] = [h]^{-1}$ صح 100% من غير أي تغيير إشارات."
    ],
    selfCheck: {
      question: "أي نوع توصيل بنحله بسهولة باستخدام الـ $g$-parameters؟",
      answer: "توصيلة Parallel–Series (الـ inputs parallel والـ outputs series)، حيث $[G_{\\text{total}}] = [G_a] + [G_b]$."
    }
  },
  7: {
    title: "مراجعة: Transmission ($ABCD$ / $[T]$) Parameters",
    summary: "مراجعة معادلات الـ transmission ($ABCD$) parameters اللي بتربط الـ input $(V_1, I_1)$ بالـ output $(V_2, -I_2)$.",
    givens: "المتغيرات التابعة: $V_1, I_1$؛ المستقلة: $V_2, -I_2$.",
    steps: [
      {
        heading: "ليه فيه إشارة سالب مع $I_2$؟",
        body: "في خطوط النقل والـ cascade networks، التيار اللي ماشي رايح للـ load $R_L$ هو $-I_2$. كتابة المتجه بالشكل $[V_2, -I_2]^T$ بتخلي توصيل الـ cascade عبارة عن ضرب مصفوفات مباشر."
      },
      {
        heading: "الوحدات",
        body: "$A$ و $D$ بدون وحدات؛ $B$ بوحدة ohms ($\\Omega$)؛ $C$ بوحدة siemens (S)."
      }
    ],
    watchOuts: [
      "أوعى تنسى الإشارة السالبة مع $I_2$ في المعادلات! لو نسيتها هتعكس إشارات $B$ و $D$."
    ],
    selfCheck: {
      question: "إيه وحدات $A, B, C, D$؟",
      answer: "$A$ و $D$ بدون وحدات، $B$ بالـ ohms ($\\Omega$)، و $C$ بالـ siemens (S)."
    }
  },
  8: {
    title: "Inverse Transmission ($t$ / $abcd$) Parameters",
    summary: "تعريف الـ inverse transmission ($t$) parameters اللي بتعبر عن $(V_2, I_2)$ بدلالة $(V_1, -I_1)$، مع شرط الـ reciprocity لكلاً من $[T]$ و $[t]$.",
    givens: "المتغيرات التابعة: $V_2, I_2$؛ المستقلة: $V_1, -I_1$؛ ملحوظة مهمة: $[t] \\neq [T]^{-1}$.",
    steps: [
      {
        heading: "ليه $[t] \\neq [T]^{-1}$؟",
        body: "لما تعكس مصفوفة $[T]$ بتطلع $[V_2, -I_2]^T = [T]^{-1}[V_1, I_1]^T$ مش $[V_2, I_2]^T = [t][V_1, -I_1]^T$. عشان كده لازم نظبط إشارات التيارين $I_1$ و $I_2$، فبتطلع العلاقة بتبديل $A$ و $D$ وإبقاء $B$ و $C$ موجبين ثم القسمة على $\\Delta_T$."
      },
      {
        heading: "الوحدات وشرط الـ Reciprocity",
        body: "$a$ و $d$ بدون وحدات، $b$ بالـ ohms ($\\Omega$)، و $c$ بالـ siemens (S). لأي شبكة reciprocal بيكون الـ determinant بيساوي $+1$."
      }
    ],
    watchOuts: [
      "فخ مشهور في الامتحان: أوعى تاخد matrix inverse عادي لـ $[T]$ وتقول ده $[t]$! الصح إنك تبدل $A$ و $D$ وتخلي $B$ و $C$ موجبين وتقسم على $\\Delta_T = AD - BC$."
    ],
    selfCheck: {
      question: "إيه شرط الـ reciprocity بدلالة $ABCD$ و $abcd$؟",
      answer: "$AD - BC = 1$ و $ad - bc = 1$."
    }
  },
  9: {
    title: "العلاقات والتحويلات بين الـ Parameters",
    summary: "الخطوات التلاتة العامة اللي تقدر بيها تحول أي set من الـ two-port parameters لأي set تاني.",
    givens: "معادلات الـ parameter set المعطى ومعادلات الـ set المطلوب.",
    steps: [
      {
        heading: "الخطوة 1 — اكتب المعادلات المعطاة",
        body: "اكتب المعادلتين الأساسيتين بتوع الـ parameter set اللي معاك أصلاً."
      },
      {
        heading: "الخطوة 2 — رتب المتغيرات",
        body: "عدّل المعادلتين جبرياً بحيث تخلي المتغيرات التابعة للـ set المطلوب لوحدها على الشمال، والمستقلة على اليمين."
      },
      {
        heading: "الخطوة 3 — قارن المعاملات",
        body: "قارن معاملات $V_1, V_2, I_1, I_2$ مع الصورة القياسية للـ set المطلوب وهتطلع المصفوفة فوراً."
      }
    ],
    watchOuts: [
      "خد بالك جداً من الإشارة السالبة مع $I_2$ لما تحول من أو إلى $ABCD$."
    ],
    selfCheck: {
      question: "ليه الطريقة دي أحسن من حفظ 12 مصفوفة تحويل؟",
      answer: "عشان تقدر تستنتج أي تحويل في 30 ثانية في الامتحان بثقة ومن غير ما تتلخبط في إشارة أو index."
    }
  },
  10: {
    title: "تحويل من $z$-Parameters إلى $y$-Parameters",
    summary: "استنتاج العلاقة $[y] = [z]^{-1}$ باستخدام معكوس مصفوفة $2 \\times 2$ والـ determinant $\\Delta_z$.",
    givens: "$[V] = [z][I]$ و $[I] = [y][V]$ بشرط $\\Delta_z \\neq 0$.",
    steps: [
      {
        heading: "اضرب في $[z]^{-1}$",
        body: "اضرب طرفين $[V] = [z][I]$ من الشمال في $[z]^{-1}$ عشان تفصل متجه التيارات $[I]$."
      },
      {
        heading: "قارن مع تعريف $[y]$",
        body: "بالمقارنة مع $[I] = [y][V]$ بنستنتج فوراً إن $[y] = [z]^{-1}$."
      }
    ],
    watchOuts: [
      "لو طلع $\\Delta_z = 0$ (مصفوفة singular)، يبقى الشبكة دي ملهاش $y$-parameters."
    ],
    selfCheck: {
      question: "إيه الشرط اللازم في $\\Delta_z$ عشان نقدر نحسب $[y]$ من $[z]$؟",
      answer: "لازم $\\Delta_z = z_{11}z_{22} - z_{12}z_{21} \\neq 0$."
    }
  },
  11: {
    title: "تحويل من $z$-Parameters إلى $h$-Parameters",
    summary: "استنتاج $[h]$ بدلالة $[z]$ عن طريق فصل $I_2$ من المعادلة التانية وتعويضها في الأولى.",
    givens: "معادلات الـ $z$-parameters بشرط $z_{22} \\neq 0$.",
    steps: [
      {
        heading: "افصل $I_2$ من المعادلة التانية",
        body: "رتب معادلة $V_2 = z_{21}I_1 + z_{22}I_2$ عشان تطلع $I_2$ بدلالة $I_1$ و $V_2$."
      },
      {
        heading: "عوض في المعادلة الأولى",
        body: "شيل $I_2$ من معادلة $V_1$ وجمع معاملات $I_1$ ومعاملات $V_2$."
      },
      {
        heading: "اقرأ مصفوفة $[h]$",
        body: "بمقارنة المعاملات مع تعريف الـ $h$-parameters بتطلع المصفوفة مباشرةً."
      }
    ],
    watchOuts: [
      "ركز في الإشارة السالبة في $h_{21} = -z_{21}/z_{22}$ — غلطة شائعة جداً مع الاستعجال."
    ],
    selfCheck: {
      question: "لو الشبكة reciprocal ($z_{12} = z_{21}$)، إيه العلاقة بين $h_{12}$ و $h_{21}$؟",
      answer: "$h_{12} = -h_{21}$."
    }
  },
  12: {
    title: "إزاي تستخدم جدول التحويلات (مثال $y \\to t$)",
    summary: "شرح طريقة قراءة جدول التحويلات (العمود = المعطى، الصف = المطلوب) بمثال التحويل من $y$ إلى $t$ ($ABCD$).",
    givens: "معطى $[y]$ والمطلوب $[t]$ ($ABCD$).",
    steps: [
      {
        heading: "حدد مكان الخانة في الجدول",
        body: "في الجدول اللي في السلايد الجاية، ادخل من عمود المعطى ($y$) وانزل لحد صف المطلوب ($t$)."
      },
      {
        heading: "تأكيد سريع بالمعادلات",
        body: "من معادلة $I_2 = y_{21}V_1 + y_{22}V_2$ بنفصل $V_1$ وبنعوض في معادلة $I_1$، فبتتأكد إن الأربعة عناصر سالبين ومقسومين على $y_{21}$."
      }
    ],
    watchOuts: [
      "كل عناصر مصفوفة $ABCD$ لما تحولها من $y$ فيها إشارة سالب ومقامها $y_{21}$!"
    ],
    selfCheck: {
      question: "في جدول التحويلات، الصفوف بتعبر عن المعطى ولا المطلوب؟",
      answer: "الصفوف بتعبر عن المطلوب (desired)، والأعمدة بتعبر عن المعطى (given)."
    }
  },
  13: {
    title: "جدول التحويلات الكامل بين الـ Two-Port Parameters",
    summary: "الجدول الشامل للتحويل بين $[z], [y], [h],$ و $[t]$ ($ABCD$) مع تعريف كل determinant.",
    givens: "$\\Delta_z, \\Delta_y, \\Delta_h, \\Delta_t = AD - BC$.",
    steps: [
      {
        heading: "إزاي تتأكد من أي خانة بسرعة",
        body: "راجع الوحدات! مثلاً في $[z] \\leftarrow [t]$ كل عنصر لازم يطلع بوحدة $\\Omega$، زي $A/C$ اللي هي $1/\\text{S} = \\Omega$."
      },
      {
        heading: "مراجعة شرط الـ Reciprocity",
        body: "في الشبكات الـ reciprocal: $z_{12}=z_{21}$ و $y_{12}=y_{21}$ و $h_{12}=-h_{21}$ و $\\Delta_t = AD - BC = 1$."
      }
    ],
    watchOuts: [
      "ملاحظة على السلايد: في صورة PDF بتاعة سلايد 13، مقامات الصف الأخير ($[t]$) مقطوعة شوية من تحت ($z_{21}, y_{21}, h_{21}$). المعادلات الكاملة الصحيحة مكتوبة في قسم Formulas فوق."
    ],
    selfCheck: {
      question: "من الجدول، إيه مصفوفة $ABCD$ بدلالة $[z]$؟",
      answer: "$A = z_{11}/z_{21}$, $B = \\Delta_z/z_{21}$, $C = 1/z_{21}$, $D = z_{22}/z_{21}$."
    }
  },
  14: {
    title: "الـ Voltage Gain و Current Gain في الـ Two-Port Networks",
    summary: "تعريف الـ open-circuit forward voltage gain $H_V$ والـ short-circuit forward current gain $H_I$.",
    givens: "متغيرات الدخل $V_1, I_1$؛ متغيرات الخرج $V_2, I_2$.",
    steps: [
      {
        heading: "شروط الخرج المحددة",
        body: "الـ $H_V$ والـ $H_I$ الاتنين forward transfer functions محسوبين عند شروط محددة للخرج: open circuit ($I_2 = 0$) للـ $H_V$، وshort circuit ($V_2 = 0$) للـ $H_I$."
      }
    ],
    watchOuts: [
      "أوعى تخلط بين $H_V, H_I$ وبين الـ gain لما يكون فيه مقاومة حمل $R_L$ على الخرج (وقتها بنعوض $V_2 = -I_2 R_L$)."
    ],
    selfCheck: {
      question: "إيه شرط الخرج في حساب $H_V$ مقارنة بـ $H_I$؟",
      answer: "$H_V$ عند open circuit ($I_2 = 0$)، و$H_I$ عند short circuit ($V_2 = 0$)."
    }
  },
  15: {
    title: "استنتاج $H_V$ و $H_I$ من الـ $z$- و $t$-Parameters",
    summary: "تطبيق شروط الخرج ($I_2 = 0$ و $V_2 = 0$) على معادلات الـ $z$-parameters والـ $t$-parameters ($ABCD$).",
    givens: "المعادلات الأساسية لـ $[z]$ و $[t]$.",
    steps: [
      {
        heading: "Impedance Parameters عند $I_2 = 0$",
        body: "لما نحط $I_2 = 0$ المعادلتين بيبقوا $V_1 = z_{11}I_1$ و $V_2 = z_{21}I_1$، وبالقسمة بتطلع $H_V = z_{21}/z_{11}$."
      },
      {
        heading: "Impedance Parameters عند $V_2 = 0$",
        body: "المعادلة التانية بتبقى $0 = z_{21}I_1 + z_{22}I_2$، فنطلع $H_I = I_2/I_1 = -z_{21}/z_{22}$."
      },
      {
        heading: "Transmission Parameters",
        body: "عند $I_2 = 0$ يبقى $V_1 = AV_2 \\Rightarrow H_V = 1/A$، وعند $V_2 = 0$ يبقى $I_1 = -DI_2 \\Rightarrow H_I = -1/D$."
      }
    ],
    watchOuts: [
      "الإشارة السالبة في $H_I = -z_{21}/z_{22}$ وفي $H_I = -1/D$ سببها إن $I_2$ داخل جوه Port 2."
    ],
    selfCheck: {
      question: "لو $A = 2$ و $D = 4$، بكام $H_V$ و $H_I$؟",
      answer: "$H_V = 1/2 = 0.5$ و $H_I = -1/4 = -0.25$."
    }
  },
  16: {
    title: "جدول ملخص الـ Voltage و Current Gains",
    summary: "جدول مرجعي سريع بيديك $H_V$ و $H_I$ بدلالة $[z], [y], [h],$ و $[t]$ ($ABCD$).",
    givens: "التعريفات القياسية لـ $H_V$ و $H_I$.",
    steps: [
      {
        heading: "مراجعة سريعة لـ [y]",
        body: "عند $I_2 = 0$: $H_V = -y_{21}/y_{22}$؛ عند $V_2 = 0$: $H_I = y_{21}/y_{11}$."
      },
      {
        heading: "مراجعة سريعة لـ [h]",
        body: "عند $V_2 = 0$: $H_I = h_{21}$ مباشرةً؛ عند $I_2 = 0$: $H_V = -h_{21}/\\Delta_h$."
      }
    ],
    watchOuts: [
      "كل المعادلات في جدول السلايد اتراجعت وصحيحة 100%."
    ],
    selfCheck: {
      question: "أنهي parameter بيساوي $H_I$ مباشرة من غير أي قسمة؟",
      answer: "$h_{21}$."
    }
  },
  17: {
    title: "نظرة عامة على توصيلات الـ Two-Port Networks",
    summary: "عرض الأربع توصيلات الأساسية بين شبكتين $N_a$ و $N_b$: Series، Parallel، Series-Parallel، و Cascade.",
    givens: "شبكتين $N_a$ و $N_b$ متوصلين مع بعض لتكوين شبكة واحدة مكافئة.",
    steps: [
      {
        heading: "إزاي تميزهم بالنظر",
        body: "Series: الـ input والـ output الاتنين توالي. Parallel: الاتنين توازي. Series-Parallel: الـ input توالي والـ output توازي. Cascade: خرج $N_a$ متوصل مباشرة بدخل $N_b$."
      }
    ],
    watchOuts: [
      "الخطوط المنقطة جوه $N_a$ و $N_b$ بتوضح إن لازم تتأكد من عدم وجود circulating currents (Brune's test) قبل ما تجمع المصفوفات."
    ],
    selfCheck: {
      question: "أنهي مصفوفة مناسبة لكل توصيلة من الأربعة في السلايد؟",
      answer: "Series $\\to [Z]$، Parallel $\\to [Y]$، Series-Parallel $\\to [H]$، Cascade $\\to [ABCD]$ ($[T]$)."
    }
  },
  18: {
    title: "توصيلة Series — الشروط الحدية",
    summary: "استنتاج شروط تساوي التيارات وجمع الجهود عند توصيل شبكتين series من ناحية الدخل والخرج.",
    givens: "الشبكتين $N_a$ و $N_b$ متوصلين series-series بدون circulating currents.",
    steps: [
      {
        heading: "تطبيق KVL و KCL",
        body: "لأن الـ ports متوصلة توالي، نفس التيار بيمر في الاتنين ($I_1=I_{1a}=I_{1b}, I_2=I_{2a}=I_{2b}$)، والجهد الكلي بيساوي مجموع الجهدين ($V_1=V_{1a}+V_{1b}, V_2=V_{2a}+V_{2b}$)."
      }
    ],
    watchOuts: [
      "شرط عدم وجود circulating currents أساسي؛ لو التوصيلة عملت قصر على عنصر داخلي يبقى $[Z_a]+[Z_b]$ مش صح."
    ],
    selfCheck: {
      question: "في توصيلة series-series، إيه اللي بيتساوى وإيه اللي بيتجمع؟",
      answer: "التيارات بتتساوى، والجهود بتتجمع."
    }
  },
  19: {
    title: "توصيلة Series — جمع مصفوفات $[Z]$",
    summary: "تكملة الإثبات إن لتوصيلة $n$ شبكات series، المصفوفة الكلية $[Z_{\\text{total}}]$ بتساوي مجموع المصفوفات الفردية.",
    givens: "شروط السلايد اللي فاتت مع $[V_a]=[Z_a][I_a]$ و $[V_b]=[Z_b][I_b]$.",
    steps: [
      {
        heading: "عوض بالمعادلات الفردية",
        body: "حط تعبيرات الجهود بدلالة الـ $z$-parameters جوه معادلات $V_1 = V_{1a}+V_{1b}$ و $V_2 = V_{2a}+V_{2b}$."
      },
      {
        heading: "طبق شرط تساوي التيارات",
        body: "خد $I_1$ و $I_2$ عامل مشترك وهيطلعلك مجموع مصفوفات $[Z]$."
      }
    ],
    watchOuts: [
      "أوعى تجمع مصفوفات $[Y]$ في توصيلة series! الصح تجمع $[Z]$ الأول وبعدين تجيب المعكوس $[Y_{\\text{total}}] = [Z_{\\text{total}}]^{-1}$."
    ],
    selfCheck: {
      question: "لو مديك $[Y_a]$ و $[Y_b]$ لشبكتين series، إزاي تجيب $[Y_{\\text{total}}]$؟",
      answer: "تعكس كل واحدة عشان تجيب $[Z_a]$ و $[Z_b]$، تجمعهم، وبعدين تعكس الناتج عشان تجيب $[Y_{\\text{total}}]$."
    }
  },
  20: {
    title: "توصيلة Parallel",
    summary: "إثبات قاعدة توصيل شبكات parallel-parallel: الجهود بتتساوى، التيارات بتتجمع، و $[Y_{\\text{total}}] = [Y_1] + \\cdots + [Y_n]$.",
    givens: "الشبكتين $N_a$ و $N_b$ متوصلين parallel عند Port 1 و Port 2.",
    steps: [
      {
        heading: "تطبيق KCL والتعويض",
        body: "عوض بمعادلات $[Y_a]$ و $[Y_b]$ في $I_1 = I_{1a}+I_{1b}$ و $I_2 = I_{2a}+I_{2b}$."
      },
      {
        heading: "تطبيق شرط تساوي الجهود",
        body: "بما إن $V_{1a}=V_{1b}=V_1$ و $V_{2a}=V_{2b}=V_2$، خد الجهود عامل مشترك تطلعلك $[Y_{\\text{total}}] = [Y_a] + [Y_b]$."
      }
    ],
    watchOuts: [
      "لو التوصيلة التوازي عملت short على عنصر داخلي في إحدى الشبكتين، يبقى Brune's test فشل وجمع $[Y]$ مش صحيح."
    ],
    selfCheck: {
      question: "أنهي parameter set أسهل لو عندك شبكتين متوصلين parallel؟",
      answer: "الـ admittance ($[Y]$) parameters لأن $[Y_{\\text{total}}] = [Y_a] + [Y_b]$."
    }
  },
  21: {
    title: "توصيلة Cascade",
    summary: "إثبات قاعدة توصيلة الـ cascade (chain) حيث خرج $N_a$ بيدخل على دخل $N_b$، والناتج هو ضرب مصفوفات $[T]$ ($ABCD$) من الشمال لليمين.",
    givens: "الدخل: $V_1=V_{1a}, I_1=I_{1a}$؛ الوصلة الوسطى: $V_{2a}=V_{1b}, -I_{2a}=I_{1b}$؛ الخرج: $V_2=V_{2b}, I_2=I_{2b}$.",
    steps: [
      {
        heading: "ربط الوصلة الوسطى",
        body: "المتجه الخارج من $N_a$ هو $[V_{2a}, -I_{2a}]^T$ وهو نفسه متجه الدخل $[V_{1b}, I_{1b}]^T$ لـ $N_b$."
      },
      {
        heading: "التعويض في المرحلة الأولى",
        body: "عوض في معادلة $N_a$ فهيطلعلك ضرب المصفوفتين $[T_a][T_b]$."
      }
    ],
    watchOuts: [
      "الترتيب مهم جداً! ضرب المصفوفات مش إبدالي ($[T_a][T_b] \\neq [T_b][T_a]$)، فلازم تضرب بنفس ترتيب المراحل من الشمال لليمين."
    ],
    selfCheck: {
      question: "ليه ترتيب الضرب مهم في الـ cascade؟",
      answer: "لأن ضرب المصفوفات مش إبدالي، وتبديل الترتيب معناه تبديل مكان المرحلتين في الدائرة."
    }
  },
  22: {
    title: "توصيلة Series-Parallel",
    summary: "إثبات قاعدة توصيلة series-parallel (الـ input توالي والـ output توازي)، واللي فيها بنجمع مصفوفات $[H]$.",
    givens: "دخل توالي ($I_1=I_{1a}=I_{1b}, V_1=V_{1a}+V_{1b}$) وخرج توازي ($V_2=V_{2a}=V_{2b}, I_2=I_{2a}+I_{2b}$).",
    steps: [
      {
        heading: "التعويض بمعادلات الـ h-parameters",
        body: "عوض بـ $V_{1a}, V_{1b}$ و $I_{2a}, I_{2b}$ في معادلات الجمع بتاعة $V_1$ و $I_2$."
      },
      {
        heading: "تطبيق شروط التساوي",
        body: "استخدم $I_{1a}=I_{1b}=I_1$ و $V_{2a}=V_{2b}=V_2$ عشان تطلع $[H_{\\text{total}}] = [H_a] + [H_b]$."
      }
    ],
    watchOuts: [
      "متتلخبطش بين Series-Parallel (نجمع $[H]$) و Parallel-Series (نجمع $[G]$)."
    ],
    selfCheck: {
      question: "إيه الاختبار اللي بيتأكد إن توصيلة series-parallel سليمة؟",
      answer: "Brune's test."
    }
  },
  23: {
    title: "ملخص قواعد توصيل الـ Two-Port Networks",
    summary: "جدول ملخص واحد بيجمع الـ 5 توصيلات مع الـ parameter المناسب وقاعدة الدمج لكل واحدة.",
    givens: "شبكتين $N_a$ و $N_b$ متوصلين بطريقة صالحة.",
    steps: [
      {
        heading: "طريقة سهلة للحفظ",
        body: "اربط نوع التوصيلة بالمتغيرات التابعة: الجهود بتتجمع في series والتيارات في parallel. يبقى $(V_1, V_2) \\to [Z]$، $(I_1, I_2) \\to [Y]$، $(V_1, I_2) \\to [H]$، $(I_1, V_2) \\to [G]$."
      }
    ],
    watchOuts: [
      "الـ Cascade هي الوحيدة اللي فيها ضرب مصفوفات؛ الأربع توصيلات التانيين كلهم جمع."
    ],
    selfCheck: {
      question: "أنهي توصيلة بنستخدم فيها $[G_{\\text{total}}] = [G_a] + [G_b]$؟",
      answer: "Parallel–Series (دخل توازي وخرج توالي)."
    }
  },
  24: {
    title: "تطبيقات الـ Two-Port Networks",
    summary: "أهم تطبيقين في المادة: تحليل دوائر الترانزستور وتصميم الـ LC ladder networks المستخدمة في الـ passive low-pass filters.",
    givens: "نظرة عامة تطبيقية.",
    steps: [
      {
        heading: "دوائر الترانزستور",
        body: "الـ small-signal models بتاعة الـ BJT والـ MOSFET بتتمثل بسهولة كـ two-port networks (غالباً بـ $h$- أو $y$-parameters)."
      },
      {
        heading: "الـ LC Ladder Networks",
        body: "فلاتر الـ low-pass من نوع LC ladder بتتكون من inductors توالي وcapacitors توازي بالتبادل، وبتتمثل كـ cascade من T أو $\\Pi$ networks باستخدام مصفوفات $[ABCD]$."
      }
    ],
    watchOuts: [
      "في فلاتر الـ LC السلبية، السلسلة كلها بتحافظ على الـ reciprocity ($AD - BC = 1$)."
    ],
    selfCheck: {
      question: "ليه بنفضل $ABCD$ parameters في تحليل الـ LC ladder filters؟",
      answer: "لأنها عبارة عن cascade من عناصر بسيطة توالي وتوازي، فبتتحل بضرب مصفوفات $2 \\times 2$ بسيطة."
    }
  },
  25: {
    title: "شبكات الـ LC Ladder (الدرجة الفردية والزوجية)",
    summary: "تعريف الـ order بتاع الفلتر والفرق بين تصميم الـ odd-order والـ even-order low-pass LC ladder.",
    givens: "LC ladder بملفات توالي $L_1, L_3, \\dots$ ومكثفات توازي $C_2, C_4, \\dots$.",
    steps: [
      {
        heading: "تعريف الـ Filter Order",
        body: "درجة الفلتر هي درجة المعادلة المميزة، وبتساوي عدد العناصر الـ reactive ($L$ و $C$) المستقلة اللي مينفعش تتدمج توالي أو توازي."
      },
      {
        heading: "Odd vs. Even Order",
        body: "الفلتر الـ odd-order بيبدأ بـ $L_1$ وينتهي بـ inductor توالي $L_n$. أما الـ even-order فبيبدأ بـ $L_1$ وينتهي بـ capacitor توازي $C_n$."
      }
    ],
    watchOuts: [
      "لو ملفين متوصلين توالي مباشرة من غير فرع توازي بينهم بيتحسبوا عنصر واحد مش اتنين."
    ],
    selfCheck: {
      question: "لو فلتر LC ladder بيبدأ بـ $L_1$ توالي وينتهي بـ $C_4$ توازي، هل هو even ولا odd order؟",
      answer: "Even order (فلتر من الدرجة الرابعة)."
    }
  },
  26: {
    title: "الوحدات الأساسية: Series $Z$ و Shunt $Y$",
    summary: "استنتاج مصفوفة $[ABCD]$ لأبسط عنصرين في أي ladder network: مقاومة/معاوقة توالي $Z$ ومسار توازي $Y$.",
    givens: "Series impedance $Z$؛ shunt admittance $Y$.",
    steps: [
      {
        heading: "عنصر توالي ($Z$)",
        body: "بـ KVL: $V_1 = V_2 + Z(-I_2)$، وبـ KCL: $I_1 = -I_2$، فتطلع $[T_s] = \\begin{bmatrix} 1 & Z \\\\ 0 & 1 \\end{bmatrix}$."
      },
      {
        heading: "عنصر توازي ($Y$)",
        body: "نفس الجهد ($V_1 = V_2$)، وبـ KCL: $I_1 = YV_2 + (-I_2)$، فتطلع $[T_p] = \\begin{bmatrix} 1 & 0 \\\\ Y & 1 \\end{bmatrix}$."
      }
    ],
    watchOuts: [
      "احفظ أماكنهم كويس: الـ series $Z$ فوق يمين ($B$)، والـ shunt $Y$ تحت شمال ($C$)."
    ],
    selfCheck: {
      question: "بكام الـ determinant $AD - BC$ لكل من $[T_s]$ و $[T_p]$؟",
      answer: "$1 \\cdot 1 - 0 = 1$ (الاتنين reciprocal)."
    }
  },
  27: {
    title: "استنتاج مصفوفة $[ABCD]$ لـ T-Network",
    summary: "استنتاج $[T_T]$ بضرب تلات مصفوفات cascade: Series $Z_1 \\to$ Shunt $Y_2 \\to$ Series $Z_3$، وصياغتها أيضاً بدلالة $Z_2 = 1/Y_2$.",
    givens: "Series $Z_1$ ثم shunt $Y_2 = 1/Z_2$ ثم series $Z_3$.",
    steps: [
      {
        heading: "اضرب أول مصفوفتين",
        body: "ادمج series $Z_1$ مع shunt $Y_2$."
      },
      {
        heading: "اضرب في المصفوفة التالتة",
        body: "اضرب الناتج من اليمين في series $Z_3$ عشان تطلع $[T_T]$."
      }
    ],
    watchOuts: [
      "لو الـ T-network متماثلة ($Z_1 = Z_3$)، لازم يطلع $A = D$. دي مراجعة سريعة ممتازة."
    ],
    selfCheck: {
      question: "إيه قيمة العنصر $C$ في الـ T-network بدلالة $Z_2$؟",
      answer: "$C = Y_2 = 1/Z_2$."
    }
  },
  28: {
    title: "استنتاج مصفوفة $[ABCD]$ لـ $\\Pi$-Network",
    summary: "استنتاج $[T_\\Pi]$ بضرب تلات مصفوفات cascade: Shunt $Y_1 \\to$ Series $Z_2 \\to$ Shunt $Y_3$.",
    givens: "Shunt $Y_1$ ثم series $Z_2$ ثم shunt $Y_3$.",
    steps: [
      {
        heading: "اضرب أول مصفوفتين",
        body: "ادمج shunt $Y_1$ مع series $Z_2$."
      },
      {
        heading: "اضرب في المصفوفة التالتة",
        body: "اضرب الناتج من اليمين في shunt $Y_3$ عشان تطلع $[T_\\Pi]$."
      }
    ],
    watchOuts: [
      "خد بالك من الترتيب في $A$ و $D$: هنا $A = 1 + Z_2Y_3$ (فيها $Y_3$ بتاعة الخرج) و $D = 1 + Z_2Y_1$ (فيها $Y_1$ بتاعة الدخل) — عكس الـ T-network!"
    ],
    selfCheck: {
      question: "في الـ $\\Pi$-network غير المتماثلة، هل $A$ بتعتمد على $Y_1$ ولا $Y_3$؟",
      answer: "بتعتمد على $Y_3$ لأن $A = 1 + Z_2Y_3$."
    }
  },
  29: {
    title: "ملخص الوحدات الأساسية (Building Blocks)",
    summary: "الجدول النهائي لمصفوفة $[ABCD]$ وشرط الـ reciprocity ($AD - BC = 1$) لكل من Series $Z$ و Shunt $Y$ و T-Network و $\\Pi$-Network.",
    givens: "الأربع وحدات الأساسية كلها passive و reciprocal.",
    steps: [
      {
        heading: "إزاي تراجع الـ Reciprocity",
        body: "لأي cascade من شبكات reciprocal، بيكون $\\det([T_1][T_2]\\cdots[T_n]) = \\det[T_1]\\det[T_2]\\cdots\\det[T_n] = 1$."
      }
    ],
    watchOuts: [
      "استخدم الجدول ده لمراجعة حلولك في مسائل الـ ladder networks."
    ],
    selfCheck: {
      question: "لو عملت cascade بين T-network و $\\Pi$-network، بكام $\\det[T_{\\text{total}}]$؟",
      answer: "بـ $1$، لأن محدد حاصل الضرب بيساوي حاصل ضرب المحددات ($1 \\times 1 = 1$)."
    }
  },
  30: {
    title: "سلايد الختام — نهاية Chapter 5 (Part II)",
    summary: "سلايد النهاية ('Thank You And Any Question?') بعد ما غطينا التحويلات، الـ gains، التوصيلات، وتطبيقات الـ LC ladder.",
    givens: "نهاية المحاضرة.",
    steps: [
      {
        heading: "الخطوة الجاية للمذاكرة",
        body: "اتمرن على التحويل بين $[z], [y], [h], [ABCD]$ بإيدك من غير الجدول، وحساب $H_V$ و $H_I$، وبناء مصفوفات $[ABCD]$ لفلاتر LC ladder من 3 و4 عناصر."
      }
    ],
    watchOuts: [],
    selfCheck: {
      question: "قبل ما تقفل، تقدر تكتب قاعدة الدمج لكل توصيلة من الـ 5 من دماغك؟",
      answer: "Series: $[Z_a]+[Z_b]$؛ Parallel: $[Y_a]+[Y_b]$؛ Series-Parallel: $[H_a]+[H_b]$؛ Parallel-Series: $[G_a]+[G_b]$؛ Cascade: $[T_a]\\times[T_b]$."
    }
  }
};
