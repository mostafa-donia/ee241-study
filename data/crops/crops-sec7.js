window.STUDY_APP_CROPS = window.STUDY_APP_CROPS || {};
window.STUDY_APP_CROPS["sec7"] = {
  4: {
    label: "Sheet 4 — Ex 16.10 (Part 1/4: KCL for $\\dot{v}_c$)",
    image: "assets/crops/sheet4/ex16_10.png",
    askedEn:
      "Find the state-space representation ($A, B, C, D$) of the RLC circuit in Fig. 16.22 with input $v_s$ and output $i_x$, then compute the transfer function $H(s) = I_x(s)/V_s(s)$ for $R = 1\\,\\Omega$, $C = 0.25\\text{ F}$, and $L = 0.5\\text{ H}$. (This page derives the first state equation $\\dot{v}_c$.)",
    askedAr:
      "المطلوب تجيب الـ state-space representation ($A, B, C, D$) لدائرة الـ RLC في Fig. 16.22 والـ input هو $v_s$ والـ output هو $i_x$، وبعدين تحسب الـ transfer function $H(s) = I_x(s)/V_s(s)$ عند $R = 1\\,\\Omega$ و $C = 0.25\\text{ F}$ و $L = 0.5\\text{ H}$. (الصفحة دي بتطلع أول معادلة state لـ $\\dot{v}_c$.)",
    whyStepsEn: [
      "**Why pick $i_L$ and $v_c$ as state variables (and ignore $R$)?** Because only the `inductor` ($i_L$) and `capacitor` ($v_c$) store energy and appear differentiated in $v_L = L\\dot{i}_L$ and $i_C = C\\dot{v}_c$. The `resistor` stores no energy, so $n = 2$.",
      "**Why apply KCL at Node 1 specifically to find $\\dot{v}_c$?** Because the `capacitor` is connected in `parallel` with $R$ from Node 1 to ground, so $i_C = C\\dot{v}_c$ is a branch current leaving Node 1. KCL directly links $\\dot{v}_c$ to the other state variable $i_L$ and the `resistor` current $i_x = v_c/R$.",
      "**Why does $v_s$ NOT appear in the $\\dot{v}_c$ equation?** Because the `inductor` $L$ sits between $v_s$ and Node 1, blocking any direct algebraic link from $v_s$ to Node 1 — so only $i_L$ feeds Node 1 ($B_{11} = 0$).",
      "**Why divide the entire KCL equation by $C$?** Because standard state-space form $\\dot{X} = AX + BZ$ requires each derivative to have coefficient $1$ on the left-hand side: $\\dot{v}_c = -\\frac{1}{RC}v_c + \\frac{1}{C}i_L$."
    ],
    whyStepsAr: [
      "**ليه اخترنا $i_L$ و $v_c$ كـ state variables وتجاهلنا الـ `resistor`؟** عشان الـ `inductor` ($i_L$) والـ `capacitor` ($v_c$) بس هما اللي بيخزنوا طاقة وبيظهروا متفاضلين في $v_L = L\\dot{i}_L$ و $i_C = C\\dot{v}_c$. الـ `resistor` مش بيخزن طاقة فعددهم $n = 2$.",
      "**ليه طبقنا `KCL` عند Node 1 بالذات عشان نجيب $\\dot{v}_c$؟** لأن الـ `capacitor` متوصل `parallel` مع $R$ بين Node 1 والأرضي، فتياره $i_C = C\\dot{v}_c$ فرع خارج من Node 1. فـ `KCL` بيربط $\\dot{v}_c$ مباشرة بالـ state variable التاني $i_L$ وتيار المقاومة $i_x = v_c/R$.",
      "**ليه $v_s$ ما ظهرش في معادلة $\\dot{v}_c$؟** عشان الـ `inductor` $L$ واقف فاصل بين $v_s$ و Node 1، فمفيش علاقة جبرية مباشرة من $v_s$ للنقطة دي، واللي بيغذيها بس هو $i_L$ (فـ $B_{11} = 0$).",
      "**ليه قسمنا المعادلة كلها على $C$؟** لأن صورة الـ state-space القياسية $\\dot{X} = AX + BZ$ بتحتاج المشتقة تكون لوحدها بمعامل $1$ على الشمال: $\\dot{v}_c = -\\frac{1}{RC}v_c + \\frac{1}{C}i_L$."
    ]
  },
  5: {
    label: "Sheet 4 — Ex 16.10 (Part 2/4: KVL for $\\dot{i}_L$)",
    image: "assets/crops/sheet4/ex16_10.png",
    askedEn:
      "Continue Example 16.10 (Fig. 16.22): derive the second state equation $\\dot{i}_L$ and align both state equations in the exact ordering $[v_c,\\; i_L]^T$.",
    askedAr:
      "كمّل Example 16.10 (Fig. 16.22): استنتج معادلة الـ state التانية $\\dot{i}_L$ ورتّب المعادلتين على نفس ترتيب الـ state vector $[v_c,\\; i_L]^T$.",
    whyStepsEn: [
      "**Why apply KVL around the left loop (instead of KCL) to find $\\dot{i}_L$?** Because an `inductor`'s derivative appears in its *voltage* ($v_L = L\\dot{i}_L$), and the left loop goes through $v_s$, $L$, and the `parallel` node voltage $v_c$, expressing $v_L$ immediately as $v_s - v_c$.",
      "**Why write the missing terms explicitly as $+ 0\\,v_s$ and $+ 0\\,i_L$?** Because it prevents column-shifting mistakes when reading off matrices $A$ and $B$: the coefficient of $v_c$ always sits in column 1, $i_L$ in column 2, and $v_s$ in $B$.",
      "**Why does state ordering ($[v_c, i_L]^T$ vs. $[i_L, v_c]^T$) NOT change $H(s)$?** Swapping the two rows simply permutes the rows/columns of $A, B, C$ identically, which leaves the characteristic polynomial $\\det(sI - A)$ and the input-output transfer function $H(s)$ 100% unchanged."
    ],
    whyStepsAr: [
      "**ليه طبقنا `KVL` في اللوب الشمال بدل `KCL` عشان نجيب $\\dot{i}_L$؟** لأن مشتقة الـ `inductor` بتظهر في *جهده* ($v_L = L\\dot{i}_L$)، واللوب الشمال بيعدّي على $v_s$ و $L$ وجهد التوازي $v_c$، فبنكتب $v_L = v_s - v_c$ فوراً.",
      "**ليه نكتب الحدود الناقصة صراحةً كـ $+ 0\\,v_s$ و $+ 0\\,i_L$؟** عشان ما نتلخبطش ونرحّل الأعمدة وإحنا بنقرأ المصفوفات $A$ و $B$: معامل $v_c$ دايماً في العمود الأول، و $i_L$ في التاني، و $v_s$ في $B$.",
      "**ليه ترتيب الـ state vector ($[v_c, i_L]^T$ ولا $[i_L, v_c]^T$) مش بيغيّر $H(s)$؟** تبديل الصفين بس بيعمل تبديل متناظر في صفوف وأعمدة $A, B, C$، لكن المحدد $\\det(sI - A)$ والـ transfer function النهائية $H(s)$ بيفضلوا زي ما هما بالظبط."
    ]
  },
  6: {
    label: "Sheet 4 — Ex 16.10 (Part 3/4: Matrices $A, B, C, D$)",
    image: "assets/crops/sheet4/ex16_10.png",
    askedEn:
      "Write the symbolic and numeric state-space matrices $A, B, C, D$ for Example 16.10 using $R = 1\\,\\Omega$, $C = 0.25\\text{ F}$, $L = 0.5\\text{ H}$, and output $y = i_x$.",
    askedAr:
      "اكتب مصفوفات الـ state-space الرمزية والرقمية $A, B, C, D$ لمثال Example 16.10 بالتعويض عن $R = 1\\,\\Omega$ و $C = 0.25\\text{ F}$ و $L = 0.5\\text{ H}$ والـ output هو $y = i_x$.",
    whyStepsEn: [
      "**Why rewrite the output $i_x$ as $\\frac{1}{R}v_c + 0\\,i_L + 0\\,v_s$?** Because the output equation $y = CX + DZ$ only allows state variables and inputs — since $i_x$ is the current through $R$ which shares voltage $v_c$ with $C$, Ohm's law directly yields $C = [1/R,\\; 0]$.",
      "**Why is the direct feedthrough matrix $D = [0]$?** Because there is no purely resistive path from $v_s$ to $i_x$; the `inductor` $L$ sits in `series` with $v_s$, so $v_s$ cannot instantaneously jump $i_x$ without acting through the state variable $v_c$.",
      "**Why substitute the numbers ($R=1, C=0.25, L=0.5$) BEFORE inverting $(sI - A)$?** Because substituting first turns symbolic fractions into clean integers ($A = \\begin{bmatrix}-4 & 4\\\\-2 & 0\\end{bmatrix}$), making the $2\\times 2$ determinant and matrix multiplication much faster and less error-prone."
    ],
    whyStepsAr: [
      "**ليه كتبنا الـ output $i_x$ على صورة $\\frac{1}{R}v_c + 0\\,i_L + 0\\,v_s$؟** عشان معادلة الـ output ($y = CX + DZ$) ما ينفعش يكون فيها غير state variables و inputs — وبما إن $i_x$ تيار المقاومة $R$ المشتركة مع $C$ في الجهد $v_c$، قانون أوم يدّينا $C = [1/R,\\; 0]$ مباشرة.",
      "**ليه مصفوفة الـ feedthrough المباشرة $D = [0]$؟** عشان مفيش مسار مقاومات صِرف من $v_s$ لـ $i_x$؛ الـ `inductor` $L$ متوصل `series` مع $v_s$، فـ $v_s$ ما يقدرش يغيّر $i_x$ لحظياً من غير ما يعدّي على الـ state variable $v_c$.",
      "**ليه نعوض بالأرقام ($R=1, C=0.25, L=0.5$) قبل ما نجيب معكوس $(sI - A)$؟** لأن التعويض بدري بيحوّل الكسور الرمزية لأرقام صحيحة سهلة ($A = \\begin{bmatrix}-4 & 4\\\\-2 & 0\\end{bmatrix}$)، فحساب المحدد وضرب المصفوفات بيبقى أسرع وأضمن بكتير."
    ]
  },
  7: {
    label: "Sheet 4 — Ex 16.10 (Part 4/4: Final $H(s)$)",
    image: "assets/crops/sheet4/ex16_10.png",
    askedEn:
      "Compute the transfer function $H(s) = I_x(s)/V_s(s) = C(sI - A)^{-1}B + D$ for Example 16.10 using the numeric matrices from Part 3.",
    askedAr:
      "احسب الـ transfer function النهائية $H(s) = I_x(s)/V_s(s) = C(sI - A)^{-1}B + D$ لمثال Example 16.10 باستخدام المصفوفات الرقمية من الجزء اللي فات.",
    whyStepsEn: [
      "**Why compute $(sI - A)$ using the identity matrix $I$?** Because $s$ is a scalar and $A$ is a $2\\times 2$ matrix; you cannot subtract a matrix from a number until you write $sI = \\begin{bmatrix}s & 0\\\\0 & s\\end{bmatrix}$.",
      "**Why swap the main diagonal and negate the off-diagonals for the adjoint?** For any $2\\times 2$ matrix $\\begin{bmatrix}a & b\\\\c & d\\end{bmatrix}$, its inverse is $\\frac{1}{ad - bc}\\begin{bmatrix}d & -b\\\\-c & a\\end{bmatrix}$. Here $\\det(sI - A) = s(s+4) - (-4)(2) = s^2 + 4s + 8$.",
      "**Why multiply from right to left (or carefully respect matrix order) for $C\\,\\text{adj}(sI - A)\\,B$?** Matrix multiplication is NOT commutative! Checking dimensions confirms $(1\\times 2)(2\\times 2)(2\\times 1) = (1\\times 1)$ scalar: multiplying $\\text{adj}(sI-A)B$ gives $[8,\\; 2s+8]^T$, and $C = [1,\\; 0]$ simply selects the top entry $8$.",
      "**Why check DC value $H(0) = 8/8 = 1\\text{ S}$?** Physically at DC ($s = 0$), the `inductor` is a short circuit and the `capacitor` is an open circuit, so $i_x = v_s/R = v_s/1\\,\\Omega \\Rightarrow I_x/V_s = 1\\text{ S}$, confirming our algebra."
    ],
    whyStepsAr: [
      "**ليه استخدمنا مصفوفة الوحدة $I$ في $(sI - A)$؟** عشان $s$ رقم عادي (scalar) و $A$ مصفوفة $2\\times 2$؛ ما ينفعش تطرح مصفوفة من رقم غير لما تكتب $sI = \\begin{bmatrix}s & 0\\\\0 & s\\end{bmatrix}$.",
      "**ليه بدّلنا عناصر القطر الرئيسي وغيّرنا إشارة القطر الفرعي في الـ adjoint؟** لأي مصفوفة $2\\times 2$ $\\begin{bmatrix}a & b\\\\c & d\\end{bmatrix}$، معكوسها بيكون $\\frac{1}{ad - bc}\\begin{bmatrix}d & -b\\\\-c & a\\end{bmatrix}$. هنا $\\det(sI - A) = s(s+4) - (-4)(2) = s^2 + 4s + 8$.",
      "**ليه لازم نحترم ترتيب الضرب في $C\\,\\text{adj}(sI - A)\\,B$؟** لأن ضرب المصفوفات مش إبدالي! لو شيكنا الأبعاد: $(1\\times 2)(2\\times 2)(2\\times 1) = (1\\times 1)$ رقم واحد. ضرب $\\text{adj}(sI-A)B$ بيدي $[8,\\; 2s+8]^T$، و $C = [1,\\; 0]$ بتسحب أول عنصر بس وهو $8$.",
      "**ليه نعمل check عند DC ($H(0) = 8/8 = 1\\text{ S}$)؟** فيزيائياً عند DC ($s=0$)، الـ `inductor` بيبقى short circuit والـ `capacitor` بيبقى open circuit، فـ $i_x = v_s/R = v_s/1\\,\\Omega \\Rightarrow I_x/V_s = 1\\text{ S}$، وده بيأكد إن الحل صح 100%."
    ]
  },
  8: {
    label: "Sheet 4 — Ex 16.11 (Part 1/3: Eliminate $i_1$ for $\\dot{i}$)",
    image: "assets/crops/sheet4/ex16_11.png",
    askedEn:
      "For the two-input ($v_s, v_i$), two-output ($v_o, i_o$) RLC circuit in Fig. 16.24, determine the state variable model ($A, B, C, D$) and transfer function matrix. (This page isolates the first state equation $\\dot{i}$.)",
    askedAr:
      "لدائرة الـ RLC اللي فيها two inputs ($v_s, v_i$) و two outputs ($v_o, i_o$) في Fig. 16.24، هات الـ state variable model ($A, B, C, D$) ومصفوفة الـ transfer function. (الصفحة دي بتطلع أول معادلة state لـ $\\dot{i}$.)",
    whyStepsEn: [
      "**Why must we eliminate the intermediate current $i_1$?** Because $i_1$ flows through the $1\\,\\Omega$ `resistor` — it is neither a state variable ($i, v$) nor an input ($v_s, v_i$). Every state equation $\\dot{X} = AX + BZ$ must contain ONLY state and input variables.",
      "**Why write Loop 1 KVL first ($v_s = i_1 + \\frac{1}{6}\\dot{i}$)?** Because it immediately isolates $\\dot{i} = 6v_s - 6i_1$, showing us that finding $i_1$ in terms of $\\{i, v, v_s\\}$ is the only remaining step.",
      "**Why combine Node 1 KCL ($v_o = 2(i_1 - i)$) with Loop 2 KVL ($v_s = i_1 + v_o + v$)?** Because Node 1 couples $i_1$ into the $2\\,\\Omega$ `resistor` voltage $v_o$, and substituting $v_o$ into the middle loop yields a single linear equation for $i_1$: $i_1 = \\frac{v_s + 2i - v}{3}$.",
      "**Why multiply $i_1$ by $-6$ when plugging into $\\dot{i} = 6v_s - 6i_1$?** Because $-6 \\times \\frac{1}{3} = -2$, cleanly cancelling the denominator and yielding integer coefficients: $\\dot{i} = 4v_s - 4i + 2v$."
    ],
    whyStepsAr: [
      "**ليه لازم نتخلص من التيار المساعد $i_1$؟** لأن $i_1$ تيار المقاومة $1\\,\\Omega$ — يعني لا هو state variable ($i, v$) ولا هو input ($v_s, v_i$). وأي معادلة state ($\\dot{X} = AX + BZ$) لازم تكون بدلالة الـ state والـ input فقط.",
      "**ليه بدأنا بـ `KVL` في اللوب الأول ($v_s = i_1 + \\frac{1}{6}\\dot{i}$)؟** عشان بتعزل $\\dot{i} = 6v_s - 6i_1$ فوراً، وتوضّح لنا إن المطلوب الوحيد دلوقتي هو نجيب $i_1$ بدلالة $\\{i, v, v_s\\}$.",
      "**ليه دمجنا `KCL` عند Node 1 ($v_o = 2(i_1 - i)$) مع `KVL` في اللوب الأوسط ($v_s = i_1 + v_o + v$)؟** عشان Node 1 بتربط $i_1$ بجهد المقاومة $2\\,\\Omega$ ($v_o$)، ولما نعوّض بـ $v_o$ بتطلع معادلة واحدة نحل منها $i_1 = \\frac{v_s + 2i - v}{3}$.",
      "**ليه لما عوّضنا بـ $i_1$ في $\\dot{i} = 6v_s - 6i_1$ اختفت الكسور؟** لأن $-6 \\times \\frac{1}{3} = -2$، فالمقام اتلغى وطلعت المعادلة بأرقام صحيحة نضيفة: $\\dot{i} = 4v_s - 4i + 2v$."
    ]
  },
  9: {
    label: "Sheet 4 — Ex 16.11 (Part 2/3: Outputs $v_o, i_o$ & $\\dot{v}$)",
    image: "assets/crops/sheet4/ex16_11.png",
    askedEn:
      "Continue Example 16.11 (Fig. 16.24): express both outputs ($v_o, i_o$) strictly in terms of $(v, i, v_s, v_i)$ and derive the second state equation $\\dot{v}$.",
    askedAr:
      "كمّل Example 16.11 (Fig. 16.24): عبّر عن الـ two outputs ($v_o, i_o$) بدلالة $(v, i, v_s, v_i)$ فقط واستنتج معادلة الـ state التانية $\\dot{v}$.",
    whyStepsEn: [
      "**Why solve for $i_o$ and $v_o$ BEFORE finishing $\\dot{v}$?** Because Node 2 KCL is $\\frac{v_o}{2} = i_o + \\frac{1}{3}\\dot{v}$, which needs *both* $v_o$ and $i_o$ eliminated anyway — and those exact expressions double as the required output equations $y = CX + DZ$!",
      "**Why is $i_o = \\frac{v - v_i}{3}$ while $v_o$ needs $i_1$ from Part 1?** Because the right $3\\,\\Omega$ branch sits directly between the `capacitor` voltage $v$ and source $v_i$ (pure Ohm's law), whereas $v_o = 2(i_1 - i)$ depends on the already-eliminated current $i_1$.",
      "**Why substitute carefully into $\\dot{v} = \\frac{3}{2}v_o - 3i_o$?** Because multiplying $v_o = -\\frac{2}{3}(v+i-v_s)$ by $\\frac{3}{2}$ cancels both $2$ and $3$, and multiplying $i_o = \\frac{v-v_i}{3}$ by $-3$ cancels the $3$ (watch the negative sign distributing to $-(-v_i) = +v_i$!).",
      "**Why does $D \\neq 0$ appear here (unlike Ex 16.10)?** Because purely resistive paths connect $v_s \\to v_o$ (via $1\\,\\Omega, 2\\,\\Omega$) and $v_i \\to i_o$ (via $3\\,\\Omega$), allowing inputs to affect outputs directly without passing through $L$ or $C$."
    ],
    whyStepsAr: [
      "**ليه جبنا $i_o$ و $v_o$ قبل ما نكمّل $\\dot{v}$؟** لأن `KCL` عند Node 2 هي $\\frac{v_o}{2} = i_o + \\frac{1}{3}\\dot{v}$، فكده كده لازم نشيل $v_o$ و $i_o$ — وفي نفس الوقت هما دول معادلات الـ output المطلوبة $y = CX + DZ$!",
      "**ليه $i_o = \\frac{v - v_i}{3}$ مباشرة بينما $v_o$ احتاجت $i_1$ من الجزء الأول؟** لأن المقاومة $3\\,\\Omega$ متوصلة مباشرة بين جهد الـ `capacitor` ($v$) والمصدر $v_i$ (قانون أوم مباشر)، لكن $v_o = 2(i_1 - i)$ بتعتمد على $i_1$ اللي جبناه في الصفحة اللي فاتت.",
      "**ليه خلي بالك من الإشارة السالبة وإنت بتعوّض في $\\dot{v} = \\frac{3}{2}v_o - 3i_o$؟** ضرب $v_o$ في $\\frac{3}{2}$ بيطيّر $\\frac{2}{3}$، وضرب $i_o$ في $-3$ بيطيّر المقام $3$ — وخلّي بالك إن السالب بتتوزّع على $-v_i$ فبتقلب $+v_i$.",
      "**ليه هنا ظهر $D \\neq 0$ عكس Example 16.10؟** لأن فيه مسارات مقاومات صِرف بتربط $v_s$ بـ $v_o$ (عبر $1\\,\\Omega, 2\\,\\Omega$) و $v_i$ بـ $i_o$ (عبر $3\\,\\Omega$) من غير ما تعدّي على $L$ أو $C$ بس."
    ]
  },
  10: {
    label: "Sheet 4 — Ex 16.11 (Part 3/3: $2\\times 2$ Matrices $A, B, C, D$)",
    image: "assets/crops/sheet4/ex16_11.png",
    askedEn:
      "Assemble the complete $2\\times 2$ state-space matrices $A, B, C, D$ for Example 16.11 (Fig. 16.24) using state order $[v,\\; i]^T$ and output order $[v_o,\\; i_o]^T$.",
    askedAr:
      "جمّع مصفوفات الـ state-space الكاملة $A, B, C, D$ (كلها $2\\times 2$) لمثال Example 16.11 (Fig. 16.24) بترتيب state vector $[v,\\; i]^T$ و output vector $[v_o,\\; i_o]^T$.",
    whyStepsEn: [
      "**Why double-check every row order when reading $\\dot{v}$ and $\\dot{i}$ into $A$ and $B$?** Because the state vector is ordered $[v,\\; i]^T$: row 1 MUST come from $\\dot{v} = -2v - i + v_s + v_i$ and row 2 from $\\dot{i} = 2v - 4i + 4v_s + 0\\,v_i$ — swapping coefficients of $v$ and $i$ ruins the eigenvalues!",
      "**Why check $\\det(sI - A) = (s+2)(s+4) - (-1)(2) = s^2 + 6s + 10$?** To verify the circuit is physically stable: all `poles` ($s = -3 \\pm j1$) lie strictly in the left half-plane (`LHP`), as every passive RLC circuit with positive $R, L, C$ must.",
      "**Why check high-frequency limit $H(\\infty) = D$?** At $s \\to \\infty$, the `capacitor` becomes a short ($v = 0$) and the `inductor` becomes an open ($i = 0$). Then voltage division gives $v_o = \\frac{2}{1+2}v_s = \\frac{2}{3}v_s$ and Ohm's law gives $i_o = -\\frac{1}{3}v_i$, matching $D = \\begin{bmatrix}2/3 & 0\\\\0 & -1/3\\end{bmatrix}$ exactly!"
    ],
    whyStepsAr: [
      "**ليه نراجع ترتيب كل صف وعمود وإحنا بنقرأ $A$ و $B$ من $\\dot{v}$ و $\\dot{i}$؟** لأن الـ state vector ترتيبه $[v,\\; i]^T$: الصف الأول لازم ييجي من $\\dot{v} = -2v - i + v_s + v_i$ والصف التاني من $\\dot{i} = 2v - 4i + 4v_s + 0\\,v_i$ — أي تبديل بين معاملات $v$ و $i$ يبوّظ الـ eigenvalues!",
      "**ليه نحسب $\\det(sI - A) = (s+2)(s+4) - (-1)(2) = s^2 + 6s + 10$؟** عشان نتأكد من استقرار الدائرة: كل الـ `poles` ($s = -3 \\pm j1$) موجودة في النصف الشمال (`LHP`)، وده طبيعي لأي دائرة RLC passive بمقاومات موجبة.",
      "**ليه نراجع قيمة $H(\\infty) = D$ عند التردد العالي؟** لما $s \\to \\infty$، الـ `capacitor` بيبقى short ($v=0$) والـ `inductor` بيبقى open ($i=0$). ساعتها voltage divider بيدّي $v_o = \\frac{2}{1+2}v_s = \\frac{2}{3}v_s$ وقانون أوم بيدّي $i_o = -\\frac{1}{3}v_i$، وده مطابق تماماً للمصفوفة $D = \\begin{bmatrix}2/3 & 0\\\\0 & -1/3\\end{bmatrix}$!"
    ]
  },
  11: {
    label: "Sheet 4 — Ex 16.13 (Part 1/2: Mesh Determinant)",
    image: "assets/crops/sheet4/ex16_13.png",
    askedEn:
      "Determine the range of values of the dependent-source gain $k$ for which the first-order active RC circuit in Fig. 16.28 is stable. (This page sets up the $s$-domain `Mesh` equations and finds $\\Delta(s) = 0$.)",
    askedAr:
      "أوجد مدى قيم معامل المصدر المعتمد $k$ اللي تخلي دائرة الـ RC النشطة في Fig. 16.28 مستقرة (stable). (الصفحة دي بتكتب معادلات الـ `Mesh` في الـ $s$-domain وبتجيب المحدد $\\Delta(s) = 0$.)",
    whyStepsEn: [
      "**Why can we find stability from $\\Delta(s) = 0$ instead of solving for a full transfer function?** Because the denominator of *every* mesh current ($I_1 = \\Delta_1/\\Delta$, $I_2 = \\Delta_2/\\Delta$) and transfer function shares the same system determinant $\\Delta(s)$, so $\\Delta(s) = 0$ directly gives all natural `poles`.",
      "**Why use `Mesh` analysis instead of `Nodal` here?** Because the circuit has two simple loops with voltage sources ($V_i$ and the `CCVS` $kI_1$) and the controlling variable is already the mesh current $I_1$, keeping it a $2\\times 2$ system with zero extra constraint equations.",
      "**Why is the `(2,1)` entry of the mesh matrix $-\\left(k + \\frac{1}{sC}\\right)$?** Moving clockwise in Mesh 2, the shared `capacitor` contributes $-\\frac{1}{sC}I_1$, and going *down* through the `CCVS` passes from `−` to `+` (a voltage rise of $+kI_1$, i.e. $-kI_1$ on the voltage-drop side of KVL).",
      "**Why do the $\\frac{1}{s^2 C^2}$ terms cancel in $\\Delta(s)$?** Expanding $\\left(R + \\frac{1}{sC}\\right)^2 - \\frac{1}{sC}\\left(k + \\frac{1}{sC}\\right)$ cancels $\\frac{1}{s^2C^2} - \\frac{1}{s^2C^2} = 0$, leaving a *first-order* numerator $sCR^2 + 2R - k$ — matching the single `capacitor` in the circuit!"
    ],
    whyStepsAr: [
      "**ليه بنجيب الاستقرار من المحدد $\\Delta(s) = 0$ على طول من غير ما نحسب الـ transfer function كاملة؟** لأن مقام أي تيار mesh ($I_1 = \\Delta_1/\\Delta$, $I_2 = \\Delta_2/\\Delta$) وأي transfer function هو نفسه محدد النظام $\\Delta(s)$، فـ $\\Delta(s) = 0$ بتطلع الـ `poles` الطبيعية مباشرة.",
      "**ليه استخدمنا `Mesh` بدل `Nodal` في المسألة دي؟** لأن الدائرة فيها اتنين loops بس ومعاهم مصادر جهد ($V_i$ والـ `CCVS` $kI_1$)، وكمان المتغير اللي بيتحكم في المصدر هو تيار الـ mesh الأول $I_1$ نفسه، فالمسألة بتفضل $2\\times 2$ مباشرة.",
      "**ليه العنصر `(2,1)` في المصفوفة طلع $-\\left(k + \\frac{1}{sC}\\right)$؟** وإنت ماشي مع عقارب الساعة في Mesh 2، الـ `capacitor` المشترك بيدي $-\\frac{1}{sC}I_1$، ونزولك في الـ `CCVS` بيمر من `−` لـ `+` (يعني زيادة جهد $+kI_1$، فتتكتب $-kI_1$ في طرف هبوط الجهد).",
      "**ليه حدود $\\frac{1}{s^2 C^2}$ اتلغت في $\\Delta(s)$؟** لما نفك $\\left(R + \\frac{1}{sC}\\right)^2 - \\frac{1}{sC}\\left(k + \\frac{1}{sC}\\right)$ بيطير $\\frac{1}{s^2C^2} - \\frac{1}{s^2C^2} = 0$، ويفضل بسط من الدرجة الأولى $sCR^2 + 2R - k$ — وده متفق مع إن الدائرة فيها `capacitor` واحد بس!"
    ]
  },
  12: {
    label: "Sheet 4 — Ex 16.13 (Part 2/2: Condition $k < 2R$)",
    image: "assets/crops/sheet4/ex16_13.png",
    askedEn:
      "Solve the characteristic equation from Part 1 ($sCR^2 + 2R - k = 0$) to find the exact stability condition on $k$ for Fig. 16.28.",
    askedAr:
      "حل المعادلة المميزة من الجزء الأول ($sCR^2 + 2R - k = 0$) عشان تطلع شرط الاستقرار بالظبط على قيمة $k$ في Fig. 16.28.",
    whyStepsEn: [
      "**Why set ONLY the numerator $sCR^2 + 2R - k = 0$ (ignoring $sC$ in the denominator of $\\Delta$)?** Because the `poles` of $H(s) = \\Delta_k/\\Delta$ occur where $\\Delta(s) = 0$; the $1/(sC)$ factor comes from capacitor impedance and cancels against the same factor in the numerators $\\Delta_1, \\Delta_2$.",
      "**Why require $P < 0$ for stability?** Because a natural response term $e^{Pt}$ decays to zero as $t \\to \\infty$ ONLY when the real part of the pole is strictly negative (left half-plane, `LHP`). If $P > 0$, it blows up exponentially!",
      "**Why does $P = \\frac{k - 2R}{CR^2} < 0$ simplify directly to $k < 2R$?** Because physical components have $C > 0$ and $R^2 > 0$, so the denominator $CR^2$ is strictly positive — we can multiply both sides by $CR^2$ without flipping the inequality sign.",
      "**Why is $k = 2R$ NOT included in the stable range?** At $k = 2R$, the pole sits directly at the origin $s = 0$ (marginally unstable / boundary between decay and blow-up)."
    ],
    whyStepsAr: [
      "**ليه ساونا البسط بس بالصفر ($sCR^2 + 2R - k = 0$) وتجاهلنا $sC$ في مقام $\\Delta$؟** لأن الـ `poles` بتاعة $H(s) = \\Delta_k/\\Delta$ بتحصل لما $\\Delta(s) = 0$؛ وعامل $1/(sC)$ بييجي من معاوقة الـ `capacitor` وبيختصر مع نفس العامل في البسط $\\Delta_1, \\Delta_2$.",
      "**ليه اشترطنا $P < 0$ عشان الاستقرار؟** لأن الاستجابة الطبيعية $e^{Pt}$ بتضمحل للصفر مع الوقت ($t \\to \\infty$) بس لو الجزء الحقيقي للـ pole سالب (في الـ `LHP`). لو $P > 0$ الإشارة بتنفجر أسياً!",
      "**ليه $P = \\frac{k - 2R}{CR^2} < 0$ بتتبسط مباشرة لـ $k < 2R$؟** عشان القيم الفيزيائية $C > 0$ و $R^2 > 0$، فالمقام $CR^2$ موجب دايماً — فبنضرب الطرفين فيه من غير ما نعكس علامة المتباينة.",
      "**ليه $k = 2R$ مش داخلة في مدى الاستقرار؟** لأن عند $k = 2R$ الـ pole بيقع على نقطة الأصل $s = 0$ بالظبط (حد الاستقرار/marginally unstable)."
    ]
  },
  13: {
    label: "Sheet 4 — PP 16.15 (Network Synthesis)",
    image: "assets/crops/sheet4/pp16_15.png",
    askedEn:
      "Realize the bandpass transfer function $G(s) = \\frac{V_o(s)}{V_i(s)} = \\frac{4s}{s^2 + 4s + 20}$ using the series RLC circuit in Fig. 16.31. Select $R = 2\\,\\Omega$ and determine $L$ and $C$.",
    askedAr:
      "اعمل realization (synthesis) للـ transfer function $G(s) = \\frac{V_o(s)}{V_i(s)} = \\frac{4s}{s^2 + 4s + 20}$ باستخدام دائرة الـ series RLC في Fig. 16.31. اختار $R = 2\\,\\Omega$ وهات قيم $L$ و $C$.",
    whyStepsEn: [
      "**Why use a voltage divider in the $s$-domain?** Because $C$, $L$, and $R$ are all in `series` across $v_i$, and the output $v_o$ is taken solely across $R$: $G(s) = \\frac{R}{R + sL + 1/(sC)}$.",
      "**Why multiply numerator and denominator by $\\frac{s}{L}$?** To clear the fraction $\\frac{1}{sC}$ AND make the denominator *monic* (coefficient of $s^2$ equal to $1$), so we can compare every single coefficient one-to-one against $\\frac{4s}{s^2 + 4s + 20}$.",
      "**Why check BOTH the numerator $s$-term and the denominator $s$-term?** In the symbolic form $\\frac{(R/L)s}{s^2 + (R/L)s + 1/(LC)}$, the coefficient $R/L$ appears in both places — noticing both equal $4$ confirms the chosen topology truly realizes the given $G(s)$!",
      "**Why solve for $L$ first, then $C$?** Because $\\frac{R}{L} = 4$ has only one unknown once $R = 2\\,\\Omega$ is chosen ($L = 0.5\\text{ H} = 500\\text{ mH}$), and then $\\frac{1}{LC} = 20$ immediately yields $C = \\frac{1}{20(0.5)} = 0.1\\text{ F} = 100\\text{ mF}$."
    ],
    whyStepsAr: [
      "**ليه استخدمنا voltage divider في الـ $s$-domain؟** لأن $C$ و $L$ و $R$ كلهم متوصلين `series` مع $v_i$، والـ output $v_o$ متاخد على $R$ لوحدها: $G(s) = \\frac{R}{R + sL + 1/(sC)}$.",
      "**ليه ضربنا البسط والمقام في $\\frac{s}{L}$؟** عشان نتخلص من الكسر $\\frac{1}{sC}$ وكمان نخلي معامل $s^2$ في المقام يساوي $1$ (monic form)، فنقدر نقارن كل معامل بنظيره في $\\frac{4s}{s^2 + 4s + 20}$ مباشرة.",
      "**ليه لازم نشيّك معامل $s$ في البسط والمقام مع بعض؟** في الصورة الرمزية $\\frac{(R/L)s}{s^2 + (R/L)s + 1/(LC)}$، المعامل $R/L$ ظاهر في الاتنين — وكون الاتنين بيساووا $4$ بيأكد إن شكل الدائرة ده مناسب فعلاً لتحقيق $G(s)$!",
      "**ليه بنجيب $L$ الأول وبعدين $C$؟** لأن $\\frac{R}{L} = 4$ فيها مجهول واحد بس بعد اختيار $R = 2\\,\\Omega$ ($L = 0.5\\text{ H} = 500\\text{ mH}$)، وبعدين $\\frac{1}{LC} = 20$ بتجيب $C = \\frac{1}{20(0.5)} = 0.1\\text{ F} = 100\\text{ mF}$ فوراً."
    ]
  },
  14: {
    label: "Sheet 4 p.2 — ZSR/ZIR (Part 1/3: Norton & KCL)",
    image: "assets/crops/sheet4/p2_zsr_zir.png",
    askedEn:
      "(a) Identify the zero-state response (ZSR) and zero-input response (ZIR) of the circuit ($v_A$ at the top-left node, $v_B$ at the $L$–$C$ node). (b) Find the zero-state waveforms $v_A(t)$ and $v_B(t)$ for $R = 1\\text{ k}\\Omega$, $C = 0.2\\,\\mu\\text{F}$, $L = 500\\text{ mH}$, $i_S(t) = 10u(t)\\text{ mA}$ (correcting missing Sheet 4 metric prefixes). (This page writes the $s$-domain `Nodal` KCL equations.)",
    askedAr:
      "(a) حدد الـ zero-state response (ZSR) والـ zero-input response (ZIR) للدائرة ($v_A$ عند النقطة اللي فوق شمال، و $v_B$ بين $L$ و $C$). (b) أوجد موجات الـ zero-state ($v_A(t)$ و $v_B(t)$) عند $R = 1\\text{ k}\\Omega$ و $C = 0.2\\,\\mu\\text{F}$ و $L = 500\\text{ mH}$ و $i_S(t) = 10u(t)\\text{ mA}$ (بعد تصحيح الوحدات الناقصة في الشيت). (الصفحة دي بتكتب معادلات `Nodal` `KCL` في الـ $s$-domain.)",
    whyStepsEn: [
      "**Why use `Nodal` analysis with `parallel` `Norton` initial-condition models?** Because the circuit has only 2 non-reference nodes ($V_A, V_B$) and is driven by a current source $i_S(t)$. Converting both $L$ and $C$ to parallel current sources keeps it a compact $2\\times 2$ nodal system.",
      "**Why does $\\frac{i_L(0)}{s}$ have a MINUS sign at Node A and a PLUS sign at Node B?** Because with $i_L(0)$ flowing from Node A toward Node B, the `inductor`'s Norton current source leaves Node A ($-\\frac{i_L(0)}{s}$ entering) and enters Node B ($+\\frac{i_L(0)}{s}$ entering).",
      "**Why is the `capacitor` initial-condition source $+C v_c(0)$ entering Node B?** From $I_C(s) = sC V_C(s) - C v_c(0)$, moving $-C v_c(0)$ to the right-hand side of KCL at Node B turns it into $+C v_c(0)$ entering the node."
    ],
    whyStepsAr: [
      "**ليه استخدمنا `Nodal` مع موديلات `Norton` الـ `parallel` للـ initial conditions؟** لأن الدائرة فيها نقطتين بس ($V_A, V_B$) غير الأرضي والمصدر مصدر تيار $i_S(t)$. تحويل $L$ و $C$ لمصادر تيار توازي بيخليها سيستم $2\\times 2$ سهل جداً.",
      "**ليه $\\frac{i_L(0)}{s}$ واخدة إشارة سالب عند Node A وموجب عند Node B؟** لأن اتجاه $i_L(0)$ المفروض من Node A لـ Node B، فمصدر تيار `Norton` بتاع الـ `inductor` خارج من Node A ($-\\frac{i_L(0)}{s}$) وداخل على Node B ($+\\frac{i_L(0)}{s}$).",
      "**ليه مصدر الـ initial condition بتاع الـ `capacitor` هو $+C v_c(0)$ داخل Node B؟** لأن $I_C(s) = sC V_C(s) - C v_c(0)$، ولما تنقل $-C v_c(0)$ للطرف التاني في معادلة `KCL` عند Node B بتقلب $+C v_c(0)$ داخلة للنقطة."
    ]
  },
  15: {
    label: "Sheet 4 p.2 — ZSR/ZIR (Part 2/3: Cramer's Rule)",
    image: "assets/crops/sheet4/p2_zsr_zir.png",
    askedEn:
      "Use `Cramer's Rule` on the 2-node system from Part 1 to separate $V_A(s)$ and $V_B(s)$ explicitly into their Zero-State Response (ZSR) and Zero-Input Response (ZIR) parts.",
    askedAr:
      "استخدم `Cramer's Rule` على معادلات النقطتين من الجزء الأول عشان تفصل $V_A(s)$ و $V_B(s)$ صراحةً لجزء Zero-State Response (ZSR) وجزء Zero-Input Response (ZIR).",
    whyStepsEn: [
      "**Why use `Cramer's Rule` instead of substitution?** Because it cleanly exposes the shared denominator $\\Delta(s)$ once, and lets you collect the source terms ($I_s(s)$) and initial-condition terms ($i_L(0), v_c(0)$) directly without messy back-substitution.",
      "**Why do the $\\frac{1}{L^2 s^2}$ terms cancel in $\\Delta(s)$?** Expanding $\\left(\\frac{1}{R}+\\frac{1}{Ls}\\right)\\left(\\frac{1}{Ls}+Cs\\right) - \\left(\\frac{1}{Ls}\\right)^2$ cancels $\\frac{1}{L^2s^2}$ cleanly, leaving the second-order characteristic denominator $LCs^2 + RCs + 1$ divided by $RLs$.",
      "**Why group terms by $I_s(s)$ vs. $(i_L(0), v_c(0))$?** By definition, **ZSR** is the response when all initial conditions are zero ($i_L(0) = v_c(0) = 0$, proportional only to $I_s(s)$), and **ZIR** is the response when all external inputs are zero ($I_s(s) = 0$, proportional only to the initial energy in $L$ and $C$).",
      "**Why check DC intuition for $V_{B,\\text{ZSR}}(s)/I_s(s)$ at $s = 0$?** At DC, $L$ is a short and $C$ is open, so all of $I_s$ flows through $R$, giving $V_B = R I_s$. Indeed plugging $s = 0$ into $\\frac{R}{LCs^2 + RCs + 1}$ yields $R$!"
    ],
    whyStepsAr: [
      "**ليه استخدمنا `Cramer's Rule` بدل التعويض العادي؟** عشان بتطلع المقام المشترك $\\Delta(s)$ مرة واحدة بس، وبتسمحلك تجمع حدود المصدر ($I_s(s)$) لوحدها وحدود الـ initial conditions ($i_L(0), v_c(0)$) لوحدها من غير تعويض عكسي ملخبط.",
      "**ليه حدود $\\frac{1}{L^2 s^2}$ اتلغت في $\\Delta(s)$؟** لما تفك $\\left(\\frac{1}{R}+\\frac{1}{Ls}\\right)\\left(\\frac{1}{Ls}+Cs\\right) - \\left(\\frac{1}{Ls}\\right)^2$ بيطير $\\frac{1}{L^2s^2}$ ويفضل المقام التربيعي النضيف $\\frac{LCs^2 + RCs + 1}{RLs}$.",
      "**ليه فصلنا حدود $I_s(s)$ لوحدها وحدود $(i_L(0), v_c(0))$ لوحدها؟** بالتعريف، **ZSR** هي الاستجابة لما نصفر الـ initial conditions ($i_L(0)=v_c(0)=0$) وتعتمد على $I_s(s)$ بس، و **ZIR** هي الاستجابة لما نصفر المصادر الخارجية ($I_s(s)=0$) وتعتمد على الطاقة المخزنة في $L, C$ بس.",
      "**ليه نشيّك $V_{B,\\text{ZSR}}(s)/I_s(s)$ عند DC ($s=0$)؟** عند DC الـ `inductor` بيبقى short والـ `capacitor` open، فتيار $I_s$ كله بيمشي في $R$ ويدي $V_B = R I_s$. وفعلاً لو عوضنا $s=0$ في $\\frac{R}{LCs^2 + RCs + 1}$ بيطلع $R$!"
    ]
  },
  16: {
    label: "Sheet 4 p.2 — ZSR/ZIR (Part 3/3: Time-Domain ZSR)",
    image: "assets/crops/sheet4/p2_zsr_zir.png",
    askedEn:
      "Evaluate the time-domain zero-state waveforms $v_{AZS}(t)$ and $v_{BZS}(t)$ using the corrected textbook values $R = 1\\text{ k}\\Omega$, $C = 0.2\\,\\mu\\text{F}$, $L = 500\\text{ mH}$, and $i_S(t) = 10u(t)\\text{ mA}$.",
    askedAr:
      "احسب موجات الـ zero-state في الـ time-domain ($v_{AZS}(t)$ و $v_{BZS}(t)$) باستخدام القيم الصحيحة من المرجع: $R = 1\\text{ k}\\Omega$ و $C = 0.2\\,\\mu\\text{F}$ و $L = 500\\text{ mH}$ و $i_S(t) = 10u(t)\\text{ mA}$.",
    whyStepsEn: [
      "**Why must we reconcile the Sheet 4 units (`kΩ, μF, mH, mA`)?** Because Sheet 4 misprints `R = 1 Ω, C = 0.2 μ, L = 500, i_S = 10 u(t)` dropping the metric prefixes; using the true textbook prefixes produces clean engineering poles at $s = -1000 \\pm j3000\\text{ rad/s}$.",
      "**Why divide numerator and denominator by $LC = 10^{-7}$ (or $LC/R = 10^{-10}$)?** To make the quadratic factor monic ($s^2 + 2000s + 10^7$), so completing the square immediately exposes the damping factor $\\alpha = 1000$ and damped frequency $\\omega_d = 3000$: $(s + 1000)^2 + 3000^2$.",
      "**Why do we use partial fractions and complete the square before inverse `Laplace`?** Because the complex-conjugate `poles` produce real damped sinusoids directly from the standard table pairs $\\frac{\\omega_d}{(s+\\alpha)^2+\\omega_d^2} \\leftrightarrow e^{-\\alpha t}\\sin(\\omega_d t)$ and $\\frac{s+\\alpha}{(s+\\alpha)^2+\\omega_d^2} \\leftrightarrow e^{-\\alpha t}\\cos(\\omega_d t)$.",
      "**Why check $t = 0^+$ and $t \\to \\infty$ physically?** At $t = 0^+$, $i_L(0^+) = 0$ so all $10\\text{ mA}$ flows through $1\\text{ k}\\Omega$ giving $v_A(0^+) = 10\\text{ V}$, while $v_B(0^+) = v_C(0^+) = 0\\text{ V}$. At $t \\to \\infty$, $L$ shorts and $C$ opens so both settle at $10\\text{ V}$ — matching our waveforms exactly!"
    ],
    whyStepsAr: [
      "**ليه لازم نصلّح الوحدات الناقصة في الشيت (`kΩ, μF, mH, mA`)؟** لأن الشيت طبع `R = 1 Ω, C = 0.2 μ, L = 500, i_S = 10 u(t)` من غير البادئات؛ بالقيم الحقيقية من الكتاب بتطلع الـ `poles` أرقام هندسية نضيفة جداً: $s = -1000 \\pm j3000\\text{ rad/s}$.",
      "**ليه نقسم البسط والمقام على $LC = 10^{-7}$ (أو $LC/R = 10^{-10}$)?** عشان نخلي المعادلة التربيعية monic ($s^2 + 2000s + 10^7$)، وإكمال المربع يطلّع الـ damping factor $\\alpha = 1000$ والـ damped frequency $\\omega_d = 3000$ فوراً: $(s + 1000)^2 + 3000^2$.",
      "**ليه بنعمل partial fractions وإكمال مربع قبل inverse `Laplace`؟** لأن الـ complex `poles` بتتحوّل مباشرة لدوال جيبية مضمحلة من الجدول القياسي: $\\frac{\\omega_d}{(s+\\alpha)^2+\\omega_d^2} \\leftrightarrow e^{-\\alpha t}\\sin(\\omega_d t)$ و $\\frac{s+\\alpha}{(s+\\alpha)^2+\\omega_d^2} \\leftrightarrow e^{-\\alpha t}\\cos(\\omega_d t)$.",
      "**ليه نعمل sanity check عند $t = 0^+$ و $t \\to \\infty$؟** عند $t = 0^+$ تيار الملف $i_L(0^+) = 0$ فكل الـ $10\\text{ mA}$ بيمشوا في $1\\text{ k}\\Omega$ ويدّوا $v_A(0^+) = 10\\text{ V}$، بينما $v_B(0^+) = v_C(0^+) = 0\\text{ V}$. وعند $t \\to \\infty$ الاتنين بيستقروا عند $10\\text{ V}$ — مطابق للمعادلات بالملّي!"
    ]
  }
};
