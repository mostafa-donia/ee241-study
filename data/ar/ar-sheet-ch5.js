window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["sheet-ch5"] = {
  1: {
    title: "مسائل 5.1 لـ 5.3 — Impedance (z) Parameters",
    summary: "تلات مسائل على two-port networks بتطلب نطلع الـ open-circuit impedance (z) parameters: شبكة مقاومات ladder (Fig. 1)، وشبكة RLC على شكل Pi-network (Fig. 2)، ودايرة فيها dependent current source (Fig. 3).",
    givens: "P5.1 (Fig. 1): مقاومة series 1 Ω، ومقاومة shunt 6 Ω، ومقاومة series 4 Ω، ومقاومة shunt 2 Ω. P5.2 (Fig. 2): shunt 12 Ω عند port 1، و series j10 Ω، و shunt -j5 Ω عند port 2. P5.3 (Fig. 3): series 10 Ω، ومصدر تيار معتمد لتحت 0.5V₂، و series 20 Ω، و shunt 30 Ω عند port 2.",
    steps: [
      {
        heading: "مسألة 5.1 (Fig. 1) — نعمل open-circuit عند port 2 (I₂ = 0)",
        body: "لما نفتح port 2، المقاومتين 4 Ω و 2 Ω بيبقوا series مع بعض (6 Ω)، وبعدين parallel مع الـ shunt 6 Ω فيدونا 3 Ω. نزود عليهم الـ 1 Ω اللي في البداية تطلع z₁₁ = 4 Ω. وبـ current division نص التيار I₁ هيمشي في فرع الـ 4 Ω و 2 Ω، فـ V₂ = 2(0.5 I₁) = I₁."
      },
      {
        heading: "مسألة 5.1 (Fig. 1) — نعمل open-circuit عند port 1 (I₁ = 0)",
        body: "لما نفتح port 1، مفيش تيار هيمشي في الـ 1 Ω. لو بصينا من port 2 هنشوف الـ 2 Ω parallel مع (4 + 6) = 10 Ω، فـ z₂₂ = 5/3 Ω. وبـ voltage division هتبقى V₁ = (6/10) V₂ = 0.6 V₂، ولما نعوض عن V₂ = z₂₂ I₂ تطلع z₁₂ = 1 Ω، وده يأكد الـ reciprocity (z₁₂ = z₂₁)."
      },
      {
        heading: "مسألة 5.2 (Fig. 2) — نعمل open-circuit عند port 2 (I₂ = 0)",
        body: "في الـ Pi-network دي، لما نفتح port 2 بيبقى (j10 - j5) = j5 Ω parallel مع الـ 12 Ω، ونطلع z₁₁. وبـ voltage division هتلاقي V₂ = (-j5 / j5) V₁ = -V₁، يعني z₂₁ = -z₁₁."
      },
      {
        heading: "مسألة 5.2 (Fig. 2) — نعمل open-circuit عند port 1 (I₁ = 0)",
        body: "لما نفتح port 1، الـ -j5 Ω بتبقى parallel مع (12 + j10) Ω. نضرب البسط والمقام في المرافق (12 - j5) عشان نبسط الكسر ونطلع z₂₂. وبما إن الدايرة passive RLC فهي reciprocal فـ z₁₂ = z₂₁."
      },
      {
        heading: "مسألة 5.3 (Fig. 3) — نكتب KCL عند node a عشان نجيب z₂₁ و z₂₂",
        body: "نسمي النقطة اللي فوق مصدر التيار المعتمد 0.5V₂ باسم node a. عند port 2 التيار اللي داخل ناحية الشمال في الـ 20 Ω هو I_← = I₂ - V₂/30. نعمل KCL عند node a: I₁ + I_← = 0.5V₂، ومنها نجيب V₂ بدلالة I₁ و I₂ على طول."
      },
      {
        heading: "مسألة 5.3 (Fig. 3) — نكتب KVL عشان نجيب V₁ (z₁₁ و z₁₂)",
        body: "بما إن I_← ماشي من port 2 لـ node a، يبقى Vₐ = V₂ - 20 I_← = (5/3)V₂ - 20I₂. نزود عليه فرق الجهد على مقاومة 10 Ω ونعوض عن V₂ = 1.875(I₁ + I₂) فتطلع z₁₁ و z₁₂."
      }
    ],
    watchOuts: [
      "في مسألة 5.2، مجموع j10 - j5 = +j5 Ω، فـ voltage divider يدي (-j5)/(+j5) = -1، وده يخلي z₂₁ = -z₁₁. خد بالك من الإشارة السالبة!",
      "في مسألة 5.3، ركز في إشارة Vₐ = V₂ - 20 I_← لما يكون I_← متجه من port 2 لـ node a. وعشان في dependent source 0.5V₂، الدايرة non-reciprocal يعني z₁₂ ≠ z₂₁.",
      "دايماً راجع شرط الـ reciprocity (z₁₂ = z₂₁) في الشبكات الـ passive زي 5.1 و 5.2 كـ sanity check سريع."
    ],
    selfCheck: {
      question: "ليه مسألة 5.3 مش بتحقق شرط الـ reciprocity (z₁₂ = z₂₁) بعكس 5.1 و 5.2؟",
      answer: "لأن 5.1 و 5.2 فيهم عناصر passive linear bilateral فقط (R, L, C) فلازم يبقوا reciprocal. أما 5.3 فيها dependent current source (0.5V₂) فبتبقى non-reciprocal."
    }
  },
  2: {
    title: "مسائل 5.4 لـ 5.6 — القدرة على load و Admittance (y) Parameters",
    summary: "مسألة 5.4 بتستخدم z parameters معطاة عشان تحسب الـ average power اللي واصلة لمقاومة 100 Ω. مسألة 5.5 بتحسب الـ short-circuit admittance (y) parameters لشبكة ladder. مسألة 5.6 بتجيب الـ y-parameter equivalent circuit لـ unilateral two-port.",
    givens: "P5.4 (Fig. 4): z₁₁ = 50 Ω, z₁₂ = 30 Ω, z₂₁ = 10 Ω, z₂₂ = 20 Ω؛ المصدر Vs = 120∠0° V rms، و Zs = 40 Ω، والـ load ZL = 100 Ω. P5.5 (Fig. 5): series 6 Ω, shunt 6 Ω, series 3 Ω, shunt 3 Ω. P5.6 (Fig. 6): shunt 5 Ω عند port 1، ومصدر تيار معتمد لليمين 0.2V₁، و shunt 10 Ω عند port 2.",
    steps: [
      {
        heading: "مسألة 5.4 (Fig. 4) — نكتب معادلات الـ two-port المتصلة بالمصدر والـ load",
        body: "نعوض بمعادلة المصدر V₁ = 120 - 40 I₁ ومعادلة الـ load V₂ = -100 I₂ جوه معادلتين الـ z parameters. خد بالك من الإشارة السالبة في V₂ = -100 I₂ لأن I₂ داخل port 2 بعكس اتجاه تيار الـ load."
      },
      {
        heading: "مسألة 5.4 (Fig. 4) — نحل المعادلات عشان نجيب I₂ والـ average power",
        body: "نعوض I₁ = -12 I₂ في المعادلة الأولى عشان نطلع I₂ = -4/35 A rms. وبما إن الجهد معطى بالـ rms (120∠0° V rms)، بنحسب القدرة بـ P = |I₂|² R_L من غير نص!"
      },
      {
        heading: "مسألة 5.5 (Fig. 5) — نعمل short-circuit عند port 2 (V₂ = 0)",
        body: "لما نقفل port 2 بـ short circuit، الـ shunt 3 Ω بيتلغي. من port 1 بنشوف 6 Ω + (6 || 3) = 8 Ω يعني y₁₁ = 1/8 S. وبـ current division التيار اللي خارج من port 2 هو (6/9)I₁، وبما إن I₂ داخل port 2 فـ I₂ = -(2/3)I₁."
      },
      {
        heading: "مسألة 5.5 (Fig. 5) — نعمل short-circuit عند port 1 (V₁ = 0)",
        body: "لما نقفل port 1، المقاومتين الـ 6 Ω بيبقوا parallel (3 Ω) وبعدين series مع الـ 3 Ω الفوقانية (6 Ω)، وبعدين parallel مع الـ shunt 3 Ω عند port 2 فـ Z_in,2 = 2 Ω يعني y₂₂ = 0.5 S. التيار في الـ 3 Ω الفوقانية V₂/6 ويتقسم بالنص بين الـ 6 Ω والـ 6 Ω فيبقى I₁ = -V₂/12."
      },
      {
        heading: "مسألة 5.6 (Fig. 6) — نكتب معادلات KCL لـ y parameters",
        body: "نطبق KCL مباشرة عند الطرفين اللي فوق. عند port 1: المقاومة 5 Ω بتسحب 0.2V₁ ومصدر التيار المعتمد بيسحب 0.2V₁ لليمين، فالمجموع I₁ = 0.4V₁. وعند port 2: المقاومة 10 Ω بتسحب 0.1V₂ وبيدخل من الشمال 0.2V₁ فـ I₂ = -0.2V₁ + 0.1V₂."
      },
      {
        heading: "مسألة 5.6 (Fig. 6) — نرسم الـ y-parameter equivalent circuit",
        body: "الموديل القياسي للـ y parameters عبارة عن (y₁₁ || y₁₂V₂) عند port 1 و (y₂₂ || y₂₁V₁) عند port 2. بما إن y₁₂ = 0 يبقى مصدر التيار عند port 1 مفتوح (يتلغي) ويفضل conductance 0.4 S (مقاومة 2.5 Ω). وعند port 2 نحط 0.1 S (10 Ω) parallel مع مصدر تيار معتمد 0.2V₁ باصص لفوق."
      }
    ],
    watchOuts: [
      "في مسألة 5.4 في غلطة مطبعية بسيطة في الورقة: مكتوب 'are =50, 30,10 and 20 Ω' (علامة = زيادة قبل 50). القيم هي z₁₁ = 50, z₁₂ = 30, z₂₁ = 10, z₂₂ = 20 Ω.",
      "بما إن المصدر في مسألة 5.4 معطى بالـ rms، قانون الـ average power هو P = |I₂|² R_L مش 0.5 |I₂|² R_L.",
      "في مسألة 5.6 مصدر التيار عند port 2 في الموديل القياسي باصص لتحت بقيمة y₂₁V₁ = -0.2V₁، وهو نفسه لو رسمته باصص لفوق بقيمة +0.2V₁."
    ],
    selfCheck: {
      question: "في مسألة 5.6، ليه مفيش dependent current source عند port 1 في الـ y-parameter equivalent circuit؟",
      answer: "لأن y₁₂ = 0، يعني جهد port 2 (V₂) ملوش أي تأثير على تيار port 1 (I₁)، وده معناها إن الدايرة unilateral."
    }
  },
  3: {
    title: "مسائل 5.7 لـ 5.9 — Hybrid (h) و Transmission (ABCD) Parameters",
    summary: "مسألة 5.7 بتجيب الـ hybrid (h) parameters لـ L-networks بسيطة. مسألة 5.8 بتحسب الـ h parameters لدائرة فيها current-controlled current source (4I₁). مسألة 5.9 بتستنتج الـ ABCD matrices لعنصر series Z وعنصر shunt Y.",
    givens: "P5.7 (Fig. 7): (a) shunt 60 Ω وبعدين series 40 Ω؛ (b) series 10 Ω وبعدين shunt 20 Ω. P5.8 (Fig. 8): series 1 Ω، و shunt 2 Ω، و series 2 Ω، ومصدر تيار معتمد لفوق 4I₁، و series 1 Ω. P5.9 (Fig. 9): (a) series Z؛ (b) shunt Y.",
    steps: [
      {
        heading: "مسألة 5.7(a) — Inverted-L network (shunt 60 Ω ثم series 40 Ω)",
        body: "لما نقفل port 2 بـ short circuit (V₂ = 0)، بنشوف 60 Ω || 40 Ω عند port 1 يعني h₁₁ = 24 Ω، والـ current gain هو h₂₁ = -60/100 = -0.6. ولما نفتح port 1 (I₁ = 0)، بـ voltage division تطلع h₁₂ = 60/100 = 0.6، والـ output admittance هي h₂₂ = 1/(40+60) = 0.01 S."
      },
      {
        heading: "مسألة 5.7(b) — L network (series 10 Ω ثم shunt 20 Ω)",
        body: "لما نقفل port 2 (V₂ = 0)، المقاومة الـ 20 Ω بتتلغي، فـ h₁₁ = 10 Ω و I₂ = -I₁ يعني h₂₁ = -1. ولما نفتح port 1 (I₁ = 0)، مفيش تيار في الـ 10 Ω فـ V₁ = V₂ يعني h₁₂ = 1، و h₂₂ = 1/20 = 0.05 S."
      },
      {
        heading: "مسألة 5.8 (Fig. 8) — نعمل short-circuit عند port 2 (V₂ = 0) لـ h₁₁ و h₂₁",
        body: "نسمي النقطة اللي فوق الـ shunt 2 Ω باسم Vₐ واللي فوق مصدر 4I₁ باسم V_b. من nodal analysis عند a و b مع V₂ = 0 بنطلع V_b = 3.6 I₁ و Vₐ = 2.8 I₁. بعدين V₁ = I₁ + Vₐ = 3.8 I₁ و I₂ = -V_b/1 = -3.6 I₁."
      },
      {
        heading: "مسألة 5.8 (Fig. 8) — نعمل open-circuit عند port 1 (I₁ = 0) لـ h₁₂ و h₂₂",
        body: "لما I₁ = 0، المصدر المعتمد 4I₁ بيبقى صفر (open circuit)! لو بصينا من port 2 هنشوف 1 + 2 + 2 = 5 Ω فـ h₂₂ = 0.2 S. ومفيش تيار في الـ 1 Ω الأولانية فبـ voltage division يطلع V₁ = Vₐ = (2/5)V₂ = 0.4 V₂."
      },
      {
        heading: "مسألة 5.9(a) — عنصر series impedance Z لوحده",
        body: "التيار هو نفسه من الناحيتين يعني I₁ = -I₂ (فـ C = 0 و D = 1)، ومن KVL يطلع V₁ = V₂ + Z I₁ = V₂ - Z I₂ (فـ A = 1 و B = Z)."
      },
      {
        heading: "مسألة 5.9(b) — عنصر shunt admittance Y لوحده",
        body: "الجهد هو نفسه من الناحيتين يعني V₁ = V₂ (فـ A = 1 و B = 0)، ومن KCL يطلع I₁ = Y V₁ - I₂ = Y V₂ - I₂ (فـ C = Y و D = 1)."
      }
    ],
    watchOuts: [
      "ركز في إشارة معادلات الـ ABCD: بما إن I₂ متعرف داخل port 2، فبنكتب -B I₂ و -D I₂ في الطرف اليمين (يعني B = -V₁/I₂ و D = -I₁/I₂ عند V₂ = 0).",
      "في مسألة 5.8، لما تحط I₁ = 0 المصدر المعتمد 4I₁ بيتلغي أوتوماتيك وده بيخلي حساب h₁₂ و h₂₂ سهل جداً!",
      "الـ matrices الأساسية بتاعة مسألة 5.9 تقدر تضربهم في بعض (cascade) عشان تجيب ABCD لأي ladder network."
    ],
    selfCheck: {
      question: "في مسألة 5.8، ليه h₁₂ = 0.4 بينما -h₂₁ = 3.6؟",
      answer: "لأن الدايرة فيها dependent current source بقيمة 4I₁، فبيكبر الـ forward current gain (-h₂₁ = 3.6) من غير ما يأثر على الـ reverse voltage ratio (h₁₂ = 0.4)، وده بيخليها non-reciprocal."
    }
  },
  4: {
    title: "مسألة 5.10 — Transmission (ABCD) Parameters مع Dependent Source",
    summary: "بتطلب نلاقي الـ transmission (ABCD) parameters لـ non-reciprocal T-network فيها مقاومة shunt 2 Ω بيمر فيها تيار تحكم Iₓ، ومصدر تيار معتمد لفوق بقيمة 4Iₓ عند port 2.",
    givens: "P5.10 (Fig. 10): مقاومة series 1 Ω على الشمال، ومقاومة shunt 2 Ω في النص وتيارها لتحت Iₓ، ومقاومة series 1 Ω على اليمين، ومصدر تيار معتمد لفوق 4Iₓ عند port 2.",
    steps: [
      {
        heading: "نكتب علاقات KCL و KVL بدلالة Iₓ",
        body: "نسمي جهد النقطة اللي فوق الـ 2 Ω باسم Vₐ = 2 Iₓ، والتيار اللي ماشي لليمين في الـ 1 Ω اليمين باسم I_R. من KCL عند port 2: I_R + 4Iₓ + I₂ = 0 يعني I_R = -I₂ - 4Iₓ. ومن KVL: Vₐ = V₂ + I_R."
      },
      {
        heading: "الاختبار الأول — نعمل open-circuit عند port 2 (I₂ = 0) عشان A و C",
        body: "لما I₂ = 0، يبقى I_R = -4Iₓ وبالتالي V₂ = 6Iₓ. ومن KCL عند node a يبقى I₁ = Iₓ + I_R = -3Iₓ، ومن KVL على الشمال يبقى V₁ = 2Iₓ + I₁ = -Iₓ."
      },
      {
        heading: "الاختبار الثاني — نعمل short-circuit عند port 2 (V₂ = 0) عشان B و D",
        body: "لما V₂ = 0، يبقى I_R = Vₐ/1 = 2Iₓ. ومن KCL عند port 2 يبقى -I₂ = I_R + 4Iₓ = 6Iₓ. ومن KCL عند node a يبقى I₁ = Iₓ + 2Iₓ = 3Iₓ، ومن KVL يبقى V₁ = 2Iₓ + 3Iₓ = 5Iₓ."
      },
      {
        heading: "نجمع المصفوفة ونراجع الـ determinant",
        body: "نحط قيم A و B و C و D في مصفوفة الـ transmission matrix T. وبما إن الدايرة فيها dependent current source (4Iₓ)، فقيمة AD - BC مش هتساوي 1."
      }
    ],
    watchOuts: [
      "تأكد من اتجاه سهم المصدر المعتمد في Fig. 10: السهم لفوق (4Iₓ داخل للطرف العلوي بتاع port 2)، بينما Iₓ لتحت في مقاومة الـ 2 Ω.",
      "خد بالك من الإشارات السالبة في A = -1/6 و C = -1/2 S؛ الاتنين ناتجين عن إن المصدر 4Iₓ بيدفع تيار بالعكس جوه الدايرة."
    ],
    selfCheck: {
      question: "ليه B و D طلعوا موجبين بينما A و C طلعوا سالبين؟",
      answer: "لما نقفل port 2 بـ short circuit (V₂ = 0)، الجهد Vₐ = 2Iₓ بيبقى موجب بالنسبة للتيار الخارج -I₂ = 6Iₓ فـ B و D بيطلعوا موجبين. أما لما نفتح port 2 (I₂ = 0)، المصدر 4Iₓ اللي لفوق بيدفع تيار بالعكس ناحية port 1 فبيعكس إشارة V₁ و I₁ بالنسبة لـ V₂."
    }
  }
};
