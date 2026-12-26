window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["ans-ch5"] = {
  1: {
    title: "Hybrid (h) Parameters — القوانين والتعريفات",
    summary: "الصفحة دي بتشرح الـ hybrid ($h$) parameters لـ linear two-port network: المعادلات الأساسية، وتجربة الـ short circuit ($V_2 = 0$) والـ open circuit ($I_1 = 0$)، واسم كل parameter والـ unit بتاعته.",
    givens: "Linear two-port network فيها $(V_1, I_1)$ عند port 1 و$(V_2, I_2)$ عند port 2 (والتيارين داخلين للـ network).",
    steps: [
      {
        heading: "اكتب المعادلات الأساسية",
        body: "الـ hybrid parameters بتخلط بين voltage وcurrent كمتغيرات مستقلة: هنا $I_1$ و$V_2$ هما المستقلين، بينما $V_1$ و$I_2$ هما المعتمدين."
      },
      {
        heading: "تجربة الـ Short-Circuit Output ($V_2 = 0$)",
        body: "لما تعمل short circuit على port 2، بيبقى $V_2 = 0$، فبتتخلص من حدود $V_2$ وتطلع $h_{11}$ (input impedance) و$h_{21}$ (forward current gain) مباشرة."
      },
      {
        heading: "تجربة الـ Open-Circuit Input ($I_1 = 0$)",
        body: "لما تعمل open circuit على port 1، بيبقى $I_1 = 0$، فبتتخلص من حدود $I_1$ وتطلع $h_{12}$ (reverse voltage gain) و$h_{22}$ (output admittance) مباشرة."
      },
      {
        heading: "أسماء الـ Parameters والـ Units",
        body: "احفظ الأسماء كويس: $h_{11}$ هو s.c. input impedance بالـ $\\Omega$، و$h_{12}$ هو o.c. reverse voltage gain (بدون unit)، و$h_{21}$ هو s.c. forward current gain (بدون unit)، و$h_{22}$ هو o.c. output admittance بالـ $\\text{S}$ أو $\\mho$."
      }
    ],
    watchOuts: [
      "خلي بالك من اتجاه التيارات: $I_1$ و$I_2$ الاتنين داخلين للـ network من الطرف اللي فوق، وده اللي بيخلي إشارة $h_{21}$ سالبة في أغلب الـ passive networks."
    ],
    selfCheck: {
      question: "أنهي تجربة بتجيب منها $h_{11}$ و$h_{21}$؟",
      answer: "تجربة الـ short circuit على port 2 ($V_2 = 0$) بتديك $h_{11} = V_1/I_1$ و$h_{21} = I_2/I_1$."
    }
  },
  2: {
    title: "Example 17 — رأس المسألة وPart (a): تجربة الـ Short Circuit",
    summary: "هنا بيعرض Example 17 (حساب الـ $h$-parameters لـ L-networks مقاومتين)، وبيحل تجربة الـ short circuit ($V_2 = 0$) للدايرة (a) علشان يجيب $h_{11}$ و$h_{21}$.",
    givens: "Circuit (a): مقاومة shunt $60\\,\\Omega$ عند port 1 ومقاومة series $40\\,\\Omega$ فوق. Circuit (b): مقاومة series $10\\,\\Omega$ فوق ومقاومة shunt $20\\,\\Omega$ عند port 2.",
    steps: [
      {
        heading: "اكتب معادلات الـ h-Parameters",
        body: "ابدأ بكتابة معادلات الـ hybrid الأساسية للدايرة (a)."
      },
      {
        heading: "حط $V_2 = 0$ وهات $h_{11}$",
        body: "لما تعمل short circuit على port 2، المقاومة $40\\,\\Omega$ بتبقى parallel مع المقاومة $60\\,\\Omega$ من ناحية port 1، فالمقاومة المكافئة بتساوي $24\\,\\Omega$."
      },
      {
        heading: "استخدم Current Divider علشان تجيب $h_{21}$",
        body: "التيار اللي ماشي يمين في المقاومة $40\\,\\Omega$ طالع بره port 2، فعشان كده بيساوي $-I_2$ (لأن $I_2$ متعرف داخل للـ network)، وبالتالي $h_{21} = -0.6$."
      }
    ],
    watchOuts: [
      "دايمًا راجع إشارة $I_2$ لما تطبق الـ current divider: هنا التيار المتقسم طالع من الـ port فبنحط سالب، وبيطلع $h_{21} = -0.6$."
    ],
    selfCheck: {
      question: "ليه المقاومتين $40\\,\\Omega$ و$60\\,\\Omega$ بقوا parallel لما $V_2 = 0$؟",
      answer: "لأن الـ short circuit وصّلت الطرف اليمين بتاع الـ $40\\,\\Omega$ مباشرة بالـ reference node اللي تحت، فالاتنين بقوا بين نفس الـ two nodes."
    }
  },
  3: {
    title: "Example 17 — تكملة Part (a) وبداية Part (b): حساب $h_{11}$",
    summary: "بيكمل الدايرة (a) بتجربة الـ open circuit ($I_1 = 0$) علشان يجيب $h_{22}$ و$h_{12}$ ويكتب الـ $[h]$ matrix، وبعدها بيبدأ في الدايرة (b) عند $V_2 = 0$ ويحسب $h_{11}$.",
    givens: "Circuit (a) عند $I_1 = 0$، وبعدين Circuit (b) عند $V_2 = 0$.",
    steps: [
      {
        heading: "Part (a) عند $I_1 = 0$: احسب $h_{22}$",
        body: "لما port 1 يبقى open ($I_1 = 0$)، المقاومتين $40\\,\\Omega$ و$60\\,\\Omega$ بيكونوا series من ناحية port 2، فالمقاومة المكافئة $100\\,\\Omega$ و$h_{22} = 0.01\\,\\text{S}$."
      },
      {
        heading: "Part (a) عند $I_1 = 0$: احسب $h_{12}$",
        body: "الجهد $V_1$ عند الـ open circuit هو نفسه الجهد على المقاومة $60\\,\\Omega$، بينما $V_2 = 100 I_2$، فبيطلع $h_{12} = 0.6$."
      },
      {
        heading: "اجمع الـ $[h]$ Matrix للدايرة (a)",
        body: "لاحظ إن $h_{12} = -h_{21} = 0.6$، وده بيأكد إن الـ network reciprocal."
      },
      {
        heading: "Part (b) عند $V_2 = 0$: احسب $h_{11}$",
        body: "زي الملاحظة المكتوبة في الورقة، المقاومة $20\\,\\Omega$ بتتلغي لأنها parallel مع الـ short circuit ($V_2 = 0$)، ومش بيتبقى غير الـ $10\\,\\Omega$."
      }
    ],
    watchOuts: [
      "في أي passive reciprocal network لازم $h_{12} = -h_{21}$. دي أسرع طريقة تتأكد بيها إن إشاراتك صح."
    ],
    selfCheck: {
      question: "في الدايرة (b)، إيه اللي بيحصل للمقاومة $20\\,\\Omega$ لما نعمل short circuit على port 2؟",
      answer: "بتتلغي تمامًا (shorted out) لأنها parallel مباشرة مع الـ short circuit، فمفيش تيار بيمشي فيها."
    }
  },
  4: {
    title: "Example 17 — تكملة Part (b): حساب $h_{21}$ و$h_{22}$ و$h_{12}$ والـ Matrix",
    summary: "بيخلص الدايرة (b) في Example 17: بيجيب $h_{21}$ من الـ short circuit، و$h_{22}$ و$h_{12}$ من الـ open circuit ($I_1 = 0$)، وبيكتب الـ $[h]$ matrix النهائية.",
    givens: "Circuit (b): مقاومة series $10\\,\\Omega$ ومقاومة shunt $20\\,\\Omega$ عند port 2.",
    steps: [
      {
        heading: "احسب $h_{21}$ (عند $V_2 = 0$)",
        body: "بما إن المقاومة $20\\,\\Omega$ اتلغت، كل التيار $I_1$ بيمشي في الـ $10\\,\\Omega$ ويطلع من port 2، فبيبقى $I_2 = -I_1$ و$h_{21} = -1$."
      },
      {
        heading: "احسب $h_{22}$ (عند $I_1 = 0$)",
        body: "لما port 1 يبقى open، مفيش تيار بيمشي في المقاومة $10\\,\\Omega$، فـ port 2 مش شايف غير الـ $20\\,\\Omega$."
      },
      {
        heading: "احسب $h_{12}$ (عند $I_1 = 0$)",
        body: "بما إن مفيش تيار ولا voltage drop على المقاومة $10\\,\\Omega$، بيبقى $V_1 = V_2$ وبالتالي $h_{12} = 1$."
      },
      {
        heading: "اكتب الـ $[h]$ Matrix النهائية",
        body: "هنا برضه $h_{12} = -h_{21} = 1$، يعني الـ network reciprocal وحلك مظبوط."
      }
    ],
    watchOuts: [
      "عند $I_1 = 0$، المقاومة الـ series $10\\,\\Omega$ مش ماشي فيها تيار فمش بتأثر على $h_{12}$ ولا $h_{22}$."
    ],
    selfCheck: {
      question: "هل المقاومة الـ series $10\\,\\Omega$ بتأثر على قيمة $h_{22}$؟",
      answer: "لأ، لأن عند $I_1 = 0$ بيكون port 1 مفتوح، فالمقاومة $10\\,\\Omega$ مش ماشي فيها تيار."
    }
  },
  5: {
    title: "Example 18 — رأس المسألة ومعادلات الـ KCL عند $V_2 = 0$",
    summary: "بيعرض Example 18 (حساب الـ $h$-parameters لدايرة فيها dependent current source قيمته $4I_1$)، وبيرسم دايرتي الاختبار (a) و(b)، وبيكتب معادلات الـ nodal KCL عند $V_2 = 0$.",
    givens: "الفرع اللي فوق: $1\\,\\Omega$ ثم $2\\,\\Omega$ ثم $1\\,\\Omega$. مقاومة shunt $2\\,\\Omega$ عند node $V_3$. Dependent current source قيمته $4I_1$ طالع لفوق داخل node $V_4$.",
    steps: [
      {
        heading: "حدّد دايرتي الاختبار",
        body: "الدايرة (a) بتحط $V_2 = 0$ مع مصدر تيار $I_1$ علشان تجيب $h_{11}$ و$h_{21}$. الدايرة (b) بتحط $I_1 = 0$ (وده بيطفي الـ dependent source $4I_1 = 0$!) علشان تجيب $h_{12}$ و$h_{22}$."
      },
      {
        heading: "طبق KCL عند Node (1) ($V_3$)",
        body: "التيار $I_1$ الداخل لـ node $V_3$ بيتقسم لتحت في مقاومة $2\\,\\Omega$ وليمين في مقاومة $2\\,\\Omega$، وبنطلع المعادلة (1): $2I_1 = 2V_3 - V_4$."
      },
      {
        heading: "طبق KCL عند Node (2) ($V_4$)",
        body: "مجموع التيارات الداخلة لـ node $V_4$ بيساوي صفر: اللي جاي من $V_3$، والـ dependent source $4I_1$، واللي جاي من فرع الـ short circuit عند $V_2 = 0$."
      },
      {
        heading: "عوّض عن $4I_1$ من المعادلة (1)",
        body: "بما إن $2I_1 = 2V_3 - V_4$، اضرب في $2$ يبقى $4I_1 = 2(2V_3 - V_4)$ وعوّض بيه في معادلة Node (2)."
      }
    ],
    watchOuts: [
      "لما $I_1 = 0$ في التجربة (b)، الـ dependent current source $4I_1$ بيبقى $0$ (open circuit)، وده بيخلي حل الجزء التاني سهل جدًا!",
      "في رسمة (b)، الـ node اللي فوق مقاومة الـ $2\\,\\Omega$ مكتوبة $V_1$ مباشرة، وهي فعلاً بتساوي $V_1$ فقط لأن $I_1 = 0$ فمفيش drop على المقاومة $1\\,\\Omega$ اللي على الشمال."
    ],
    selfCheck: {
      question: "إيه اللي بيحصل للـ dependent current source $4I_1$ لما نعمل تجربة الـ open circuit ($I_1 = 0$)؟",
      answer: "قيمته بتبقى $4(0) = 0\\,\\text{A}$، يعني بيبقى open circuit ونقدر نشيله."
    }
  },
  6: {
    title: "Example 18 — حل المعادلات وإيجاد $h_{21}$ ($V_2 = 0$)",
    summary: "بيحل معادلات الـ nodal اللي في صفحة 5 علشان يربط $V_3$ و$V_4$ و$I_1$ و$I_2$ ببعض، وبيكتب معادلة الـ KVL لـ $V_1$، وفي الآخر بيطلع $h_{21} = -3.6$.",
    givens: "معادلات صفحة 5 عند $V_2 = 0$: $2I_1 = 2V_3 - V_4$ ومعادلة Node (2).",
    steps: [
      {
        heading: "هات $V_3$ بدلالة $V_4$",
        body: "فُك الأقواس وجمّع حدود $V_3$ وحدود $V_4$، هتطلع المعادلة (2): $V_3 = \\frac{7}{9}V_4$."
      },
      {
        heading: "اكتب KVL على Loop 1 علشان $V_1$",
        body: "من الـ input loop، الجهد $V_1$ بيساوي الهبوط على المقاومة $1\\,\\Omega$ زائد $V_3$."
      },
      {
        heading: "اكتب $I_1$ و$I_2$ بدلالة $V_4$",
        body: "عوّض بمعادلة (2) في (1) علشان تجيب $I_1 = \\frac{5}{18}V_4$، ومن قانون أوم على مقاومة الخرج $1\\,\\Omega$ بيطلع $I_2 = -V_4$."
      },
      {
        heading: "احسب $h_{21}$",
        body: "من المعادلتين (4) و(5) بنختصر $V_4$، وبيطلع $h_{21} = -\\frac{18}{5} = -3.6$."
      }
    ],
    watchOuts: [
      "راجع حساب الكسور كويس: $\\frac{14}{9} - 1 = \\frac{5}{9}$، وبعد القسمة على $2$ بتطلع $I_1 = \\frac{5}{18}V_4$."
    ],
    selfCheck: {
      question: "لو $I_1 = \\frac{5}{18}V_4$ و$I_2 = -V_4$، قيمة $h_{21}$ ككسر بتساوي كام؟",
      answer: "$h_{21} = I_2/I_1 = -18/5 = -3.6$."
    }
  },
  7: {
    title: "Example 18 — حساب $h_{11}$ وتجربة الـ Open Circuit والـ Matrix النهائية",
    summary: "بيخلص Example 18 بحساب $h_{11} = 3.8\\,\\Omega$، وبعدين بيحل تجربة الـ open circuit ($I_1 = 0$) السهلة علشان يطلع $h_{22} = 0.2\\,\\text{S}$ و$h_{12} = 0.4$، وبيكتب الـ $[h]$ matrix النهائية.",
    givens: "من صفحة 6: $V_1 = I_1 + V_3$ و$V_3 = \\frac{7}{9}V_4$ و$V_4 = \\frac{18}{5}I_1$. وعند $I_1 = 0$ المصدر المعتمد بيبقى open circuit.",
    steps: [
      {
        heading: "احسب $h_{11}$ من المعادلة (3)",
        body: "عوّض عن $V_3$ بدلالة $I_1$ جوه $V_1 = I_1 + V_3$، هتطلع $V_1 = \\frac{19}{5}I_1$ يعني $h_{11} = 3.8\\,\\Omega$."
      },
      {
        heading: "عند $I_1 = 0$: احسب $h_{22}$",
        body: "المصدر $4I_1 = 0$ اتفتح، فـ port 2 شايف تلات مقاومات series مجموعهم $1 + 2 + 2 = 5\\,\\Omega$، وبالتالي $h_{22} = 1/5 = 0.2\\,\\text{S}$."
      },
      {
        heading: "عند $I_1 = 0$: احسب $h_{12}$",
        body: "بما إن مفيش تيار في المقاومة $1\\,\\Omega$ اللي على الشمال، $V_1$ بيساوي الجهد على المقاومة $2\\,\\Omega$ ($2I_2$)، فبيطلع $h_{12} = 2/5 = 0.4$."
      },
      {
        heading: "اكتب الـ $[h]$ Matrix النهائية",
        body: "لاحظ إن $h_{12} = 0.4 \\neq -h_{21} = 3.6$، وده طبيعي لأن الدايرة non-reciprocal بسبب وجود الـ dependent current source."
      }
    ],
    watchOuts: [
      "غلط كتابي في الحل (ERRATUM): في المعادلة المدورة بتاعة $h_{22}$ مكتوب المقام $I_2/V_1$ بدل $I_2/V_2$. السطر اللي فوقها ($V_2 = I_2(1+2+2)$) والناتج $0.2\\,\\text{S}$ صح.",
      "غلط كتابي في الحل (ERRATUM): في المعادلة المدورة بتاعة $h_{12}$ مكتوب $\\frac{2I_1}{5I_1}$ بدل $\\frac{2I_2}{5I_2}$. الناتج النهائي $0.4$ صح."
    ],
    selfCheck: {
      question: "ليه $h_{12} \\neq -h_{21}$ في Example 18؟",
      answer: "علشان الدايرة فيها dependent current source ($4I_1$)، فبتكون non-reciprocal."
    }
  },
  8: {
    title: "Transmission (ABCD) Parameters — القوانين والتعريفات",
    summary: "الصفحة دي بتشرح الـ transmission ($ABCD$) parameters لـ linear two-port network: معادلة الـ matrix، وتجربة الـ open circuit ($I_2 = 0$) والـ short circuit ($V_2 = 0$)، ومعنى كل parameter.",
    givens: "Linear two-port network بتربط متغيرات الدخل $(V_1, I_1)$ بمتغيرات الخرج $(V_2, -I_2)$.",
    steps: [
      {
        heading: "اكتب معادلة الـ ABCD Matrix",
        body: "الـ transmission parameters بتكتب $(V_1, I_1)$ بدلالة $(V_2, -I_2)$، حيث $-I_2$ هو التيار اللي طالع من port 2."
      },
      {
        heading: "تجربة الـ Open-Circuit Output ($I_2 = 0$)",
        body: "لما تسيب port 2 مفتوح ($I_2 = 0$)، بتطلع $A = V_1/V_2$ (o.c. voltage ratio) و$C = I_1/V_2$ (o.c. transfer admittance)."
      },
      {
        heading: "تجربة الـ Short-Circuit Output ($V_2 = 0$)",
        body: "لما تعمل short circuit على port 2 ($V_2 = 0$)، بتطلع $B = -V_1/I_2$ (negative s.c. transfer impedance) و$D = -I_1/I_2$ (negative s.c. current ratio)."
      },
      {
        heading: "شرط الـ Reciprocity",
        body: "في الـ reciprocal networks فقط (زي الدواير الـ passive)، بيكون محدد الـ matrix بيساوي واحد: $AD - BC = 1$."
      }
    ],
    watchOuts: [
      "غلط كتابي في الحل (ERRATUM): تحت عنوان `at V2 = 0` وجوه رسمة الدايرة اللي تحت على اليمين، مكتوب $B = -\\frac{V_1}{I_1}$ وده غلط! الصح إن $B = -\\frac{V_1}{I_2}$ (بتقسم على $I_2$ مش $I_1$).",
      "الشرط $AD - BC = 1$ بيطبق فقط على الـ reciprocal networks، مش على الدواير اللي فيها dependent sources زي Example 22."
    ],
    selfCheck: {
      question: "إيه القانون الصح للـ parameter $B$ عند $V_2 = 0$؟",
      answer: "$B = -V_1 / I_2$ (negative s.c. transfer impedance) والـ unit بتاعته $\\Omega$."
    }
  },
  9: {
    title: "Example 21 — Series Z وShunt Y: الجزء (a) عند $I_2 = 0$",
    summary: "بيعرض Example 21 (حساب الـ $ABCD$ parameters لعنصر series $Z$ وعنصر shunt $Y$)، وبيحل تجربة الـ open circuit ($I_2 = 0$) للدايرة (a) علشان يطلع $A = 1$ و$C = 0$.",
    givens: "Circuit (a): series impedance $Z$. Circuit (b): shunt admittance $Y$.",
    steps: [
      {
        heading: "اكتب المعادلات الأساسية",
        body: "اكتب معادلات الـ $ABCD$ وارسم دواير الاختبار الأربعة (a)–(d) للدايرتين."
      },
      {
        heading: "Part (a) عند $I_2 = 0$: التيارات والجهود",
        body: "لما port 2 يكون مفتوح، مفيش تيار بيمشي في $Z$، فـ $I_1 = I_2 = 0$. والهبوط في الجهد على $Z$ بيساوي صفر ($V_1 - V_2 = 0$)، يعني $V_2 = V_1$."
      },
      {
        heading: "احسب $A$ و$C$",
        body: "عوّض بـ $V_2 = V_1$ و$I_1 = 0$ في التعريفات علشان يطلع $A = 1$ و$C = 0$."
      }
    ],
    watchOuts: [
      "غلط كتابي في الحل (ERRATUM): السطر المكتوب $V_1 = I_1 * Z = 0$ مش دقيق—المقصود هو فرق الجهد على $Z$ ($V_1 - V_2 = I_1 Z = 0$)، مش إن $V_1$ نفسه بصفر! وبعد سطرين كاتب صح $V_2 = V_1$."
    ],
    selfCheck: {
      question: "ليه $C = 0$ لما يكون العنصر series impedance $Z$؟",
      answer: "لأن لما port 2 يبقى مفتوح ($I_2 = 0$)، التيار $I_1$ كمان بيبقى صفر، فـ $C = I_1/V_2 = 0$."
    }
  },
  10: {
    title: "Example 21 — تكملة Part (a) وبداية Part (b) عند $I_2 = 0$",
    summary: "بيكمل الدايرة (a) عند $V_2 = 0$ علشان يطلع $B = Z$ و$D = 1$ ويكتب matrix الـ series $Z$، وبعدين بيحل تجربة الـ open circuit ($I_2 = 0$) للدايرة (b) (shunt $Y$) وبيطلع $A = 1$ و$C = Y$.",
    givens: "Circuit (a) عند $V_2 = 0$، وCircuit (b) (shunt admittance $Y$) عند $I_2 = 0$.",
    steps: [
      {
        heading: "Part (a) عند $V_2 = 0$: احسب $B$ و$D$",
        body: "لما port 2 يتقفل، $I_1 = -I_2$ و$V_1 = I_1 Z$، فبيطلع $B = Z$ و$D = 1$."
      },
      {
        heading: "اجمع Matrix الـ Series Z",
        body: "اتأكد من الـ reciprocity: $AD - BC = (1)(1) - (Z)(0) = 1$."
      },
      {
        heading: "Part (b) عند $I_2 = 0$: احسب $A$",
        body: "هنا port 1 وport 2 متوصلين parallel مباشرة مع $Y$، فـ $V_1 = V_2$ وبالتالي $A = 1$."
      },
      {
        heading: "Part (b) عند $I_2 = 0$: احسب $C$",
        body: "كل التيار $I_1$ بيمشي في الـ admittance $Y$، فبيبقى $I_1 = Y V_1$ وبالتالي $C = Y$."
      }
    ],
    watchOuts: [
      "غلط كتابي في الحل (ERRATUM): في Part (b) مكتوب $V_1 = I_1 * YZ$ جنب $Z = 1/Y$. دي غلطة كتابية؛ الصح هو $V_1 = I_1 Z = I_1 / Y$ (يعني $I_1 = V_1 Y$). والناتج النهائي $C = Y$ صح."
    ],
    selfCheck: {
      question: "قيمة الـ determinant $AD - BC$ لمصفوفة الـ series impedance بتساوي كام؟",
      answer: "$1(1) - Z(0) = 1$، يعني الدايرة reciprocal."
    }
  },
  11: {
    title: "Example 21 — تكملة Part (b): Matrix الـ Shunt Y",
    summary: "بيخلص الدايرة (b) من Example 21 بتجربة الـ short circuit ($V_2 = 0$) علشان يطلع $B = 0$ و$D = 1$، وبيكتب الـ $ABCD$ matrix النهائية لـ shunt admittance $Y$.",
    givens: "Circuit (b): عنصر shunt admittance $Y$ مع عمل short circuit على port 2 ($V_2 = 0$).",
    steps: [
      {
        heading: "طبق شرط الـ Short Circuit ($V_2 = 0$)",
        body: "بما إن port 1 parallel مع port 2، لما تعمل short circuit على port 2 بيبقى $V_1 = V_2 = 0$ وكل التيار بيمر في الـ short circuit، يعني $I_2 = -I_1$."
      },
      {
        heading: "احسب $B$ و$D$",
        body: "عوّض مباشرة في تعريفات الـ short-circuit parameters: $B = 0$ و$D = 1$."
      },
      {
        heading: "اكتب Matrix الـ Shunt Y النهائية",
        body: "اتأكد من الـ reciprocity: $AD - BC = 1$. المصفوفتين دول (series $Z$ وshunt $Y$) هما الأساس في حل أي ladder network بالـ cascade!"
      }
    ],
    watchOuts: [
      "احفظ المصفوفتين دول صم: الـ series $Z$ بيبقى فيها $Z$ فوق يمين ($B$)، والـ shunt $Y$ بيبقى فيها $Y$ تحت شمال ($C$)."
    ],
    selfCheck: {
      question: "ليه $B = 0$ لعنصر shunt admittance $Y$؟",
      answer: "لأن لما port 2 يتقفل ($V_2 = 0$)، العنصر الـ shunt نفسه بيتعمله short circuit، فبيبقى $V_1 = 0$ وبالتالي $B = -V_1/I_2 = 0$."
    }
  },
  12: {
    title: "Example 22 — رأس المسألة ومعادلات الـ KCL عند $I_2 = 0$",
    summary: "بيعرض Example 22 (حساب الـ $ABCD$ parameters لـ T-network فيها dependent current source قيمته $4I_x$)، بيرسم دايرتي الاختبار (a) و(b)، وبيكتب معادلات الـ nodal KCL عند $I_2 = 0$.",
    givens: "مقاومة series $1\\,\\Omega$، ومقاومة shunt $2\\,\\Omega$ ماشي فيها $I_x = V_o/2$ لتحت، ومقاومة series $1\\,\\Omega$، وdependent current source $4I_x$ طالع لفوق عند node 2.",
    steps: [
      {
        heading: "اكتب المعادلات وارسم دايرتي الاختبار",
        body: "جهّز الدايرة (a) عند $I_2 = 0$ علشان تجيب $A$ و$C$، والدايرة (b) عند $V_2 = 0$ علشان تجيب $B$ و$D$."
      },
      {
        heading: "طبق KCL عند Node (1) (عند $I_2 = 0$)",
        body: "التيار $I_1$ بيتوزع في المقاومة $2\\,\\Omega$ والمقاومة $1\\,\\Omega$ اللي على اليمين، فبتطلع المعادلة (1): $I_1 = \\frac{3}{2}V_o - V_2$."
      },
      {
        heading: "طبق KCL عند Node (2) (عند $I_2 = 0$)",
        body: "لما $I_2 = 0$، كل التيار $4I_x$ بيرجع شمال في المقاومة $1\\,\\Omega$، وبالتعويض بـ $I_x = V_o/2$ بنوصل إلى $V_o - V_2 = -2V_o$."
      }
    ],
    watchOuts: [
      "تجاهل الشخبطة اللي بالرصاص تحت على اليمين في الصفحة دي—دي كانت محاولة بديلة لحساب $V_2 = 0$ وكان فيها غلط في مقام $B$ (كاتب $I_1$ بدل $I_2$). امشي ورا الحل النظيف اللي بالجاف في صفحات 13 و14!"
    ],
    selfCheck: {
      question: "من $V_o - V_2 = -2V_o$، قيمة $V_2$ بدلالة $V_o$ بتساوي كام؟",
      answer: "$V_2 = V_o + 2V_o = 3V_o$."
    }
  },
  13: {
    title: "Example 22 — حساب $A$ و$C$ وبداية تجربة $V_2 = 0$",
    summary: "بيكمل Example 22 ويطلع $A = -1/6 \\approx -0.1667$ و$C = -0.5\\,\\text{S}$ من تجربة الـ open circuit، وبعدها بيبدأ تجربة الـ short circuit ($V_2 = 0$) بـ KCL عند node (1).",
    givens: "من صفحة 12 عند $I_2 = 0$: $I_1 = \\frac{3}{2}V_o - V_2$ و$V_o - V_2 = -2V_o$.",
    steps: [
      {
        heading: "هات $V_2$ واربط $I_1$ بـ $V_2$",
        body: "من $V_o - V_2 = -2V_o$ بيطلع $V_2 = 3V_o$. عوّض بـ $V_o = V_2/3$ في المعادلة (1) علشان يطلع $I_1 = -V_2/2$."
      },
      {
        heading: "طبق KVL على Loop (1) علشان $V_1$",
        body: "من الـ input loop وبعد التعويض عن $V_o = (-2I_1)/3$، بيطلع $V_1 = \\frac{1}{3}I_1$."
      },
      {
        heading: "احسب $A$ و$C$",
        body: "اقسم $V_1$ و$I_1$ على $V_2 = -2I_1$، هتطلع $A = -1/6 \\approx -0.166$ و$C = -0.5\\,\\text{S}$."
      },
      {
        heading: "ابدأ تجربة الـ Short Circuit ($V_2 = 0$): KCL عند Node (1)",
        body: "لما port 2 يتقفل ($V_2 = 0$)، اكتب معادلة التيارات الخارجة من node (1) يمين وتحت."
      }
    ],
    watchOuts: [
      "ملحوظة تقريب: القيمة الدقيقة لـ $A$ هي $-1/6 = -0.1666\\ldots$، والحل المكتوب قطعها عند $-0.166$ بدل ما يقربها لـ $-0.167$."
    ],
    selfCheck: {
      question: "ليه $A$ طلعت سالبة هنا ($-1/6$) مع إن الـ passive ladder networks عادةً بتكون موجبة؟",
      answer: "بسبب الـ dependent current source $4I_x$ اللي بيدفع تيار جوه node 2 فبيقلب نسبة الجهد بين $V_1$ و$V_2$."
    }
  },
  14: {
    title: "Example 22 — حساب $B$ و$D$ والـ ABCD Matrix النهائية",
    summary: "بيخلص Example 22 بحساب $I_1$ و$V_1$ و$I_2$ بدلالة $V_o$ عند $V_2 = 0$، وبيطلع $B = 5/6 \\approx 0.833\\,\\Omega$ و$D = 0.5$، وبيكتب الـ matrix النهائية.",
    givens: "دايرة الاختبار (b) عند $V_2 = 0$، ومعادلة $I_1 = V_o/1 + V_o/2$ من صفحة 13.",
    steps: [
      {
        heading: "اكتب $I_1$ و$V_1$ بدلالة $V_o$",
        body: "بسّط معادلة node (1) تطلع $I_1 = \\frac{3}{2}V_o$، وبعدين من loop (1) KVL بيطلع $V_1 = 2.5V_o$."
      },
      {
        heading: "طبق KCL عند Node (2) علشان تجيب $I_2$",
        body: "مع $V_2 = 0$ و$I_x = V_o/2$، اجمع التيارات الداخلة لـ node (2) وساويها بصفر، هيطلع $I_2 = -3V_o$."
      },
      {
        heading: "احسب $B$ و$D$",
        body: "استخدم التعريفات اللي فيها إشارة سالب واختصر $V_o$، هتطلع $B = 5/6 \\approx 0.833\\,\\Omega$ و$D = 0.5$."
      },
      {
        heading: "اجمع الـ Matrix النهائية واتأكد من الـ Reciprocity",
        body: "بالكسور الدقيقة: $AD - BC = (-\\frac{1}{6})(\\frac{1}{2}) - (\\frac{5}{6})(-\\frac{1}{2}) = \\frac{1}{3} \\neq 1$، وده بيأكد إن الدايرة non-reciprocal بسبب المصدر المعتمد $4I_x$."
      }
    ],
    watchOuts: [
      "دايمًا اتأكد هل مفروض $AD - BC = 1$ ولا لأ: في Example 22 القيمة طلعت $1/3 \\neq 1$ بسبب الـ dependent source $4I_x$. أوعى تفترض إن $AD - BC = 1$ لو الدايرة فيها dependent sources!"
    ],
    selfCheck: {
      question: "القيمة الدقيقة لـ $AD - BC$ في Example 22 بتساوي كام؟",
      answer: "$(-1/6)(1/2) - (5/6)(-1/2) = -1/12 + 5/12 = 4/12 = 1/3$."
    }
  }
};
