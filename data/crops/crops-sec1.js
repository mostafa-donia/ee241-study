window.STUDY_APP_CROPS = window.STUDY_APP_CROPS || {};
window.STUDY_APP_CROPS["sec1"] = {
  3: {
    label: "Sheet 1 — Q1(a) (Piecewise Capacitor Current)",
    image: "assets/crops/sheet1/q1.png",
    askedEn: "Given the piecewise-linear voltage waveform $v_C(t)$ across a $0.5\\,\\mu\\text{F}$ capacitor (printed as `0 5-µF` on the sheet), find the capacitor current $i_C(t)$ on every time interval.",
    askedAr: "عندك شكل الجهد $v_C(t)$ المتقطع الخطي (piecewise-linear) على capacitor قيمته $0.5\\,\\mu\\text{F}$ (مطبوعة `0 5-µF` في الـ sheet)، والمطلوب تجيب التيار $i_C(t)$ في كل فترة زمنية.",
    whyStepsEn: [
      "**Why differentiate instead of integrate?** Because the capacitor voltage $v_C(t)$ is given and the current $i_C(t)$ is asked, so we use $i_C(t) = C\\,\\frac{dv_C}{dt}$.",
      "**Why compute the slope $\\frac{\\Delta v}{\\Delta t}$ on each segment?** Each piece of Figure (1) is a straight line, so its derivative is literally its constant slope (rise over run). A straight line gives a constant current step.",
      "**Why convert `ms` to seconds ($\\times 10^{-3}$)?** The slope must be in $\\text{V/s}$ to match Farads ($\\text{F} = \\text{A}\\cdot\\text{s/V}$). Dividing by $2\\times 10^{-3}$ instead of $2$ keeps you from being off by a factor of $1000$.",
      "**Why is $i_C(t)$ negative on $(2, 3]\\text{ ms}$?** Voltage is dropping from $10\\text{ V}$ to $5\\text{ V}$, so $\\Delta v = 5 - 10 = -5\\text{ V} < 0$. That negative slope flips current to $-2.5\\text{ mA}$ (discharging).",
      "**Why does $i_C(t)$ jump to $0$ for $t > 3\\text{ ms}$?** The voltage stays flat at $5\\text{ V}$, so $\\frac{dv_C}{dt} = 0$. Under constant DC voltage, a capacitor behaves like an open circuit ($i_C = 0$)."
    ],
    whyStepsAr: [
      "**ليه فاضلنا بدل ما نكامل؟** لأن الجهد $v_C(t)$ هو اللي معطى والمطلوب التيار $i_C(t)$، فبنستخدم القانون $i_C(t) = C\\,\\frac{dv_C}{dt}$.",
      "**ليه حسبنا الـ slope $\\frac{\\Delta v}{\\Delta t}$ في كل جزء؟** لأن كل قطعة في Figure (1) عبارة عن خط مستقيم، ومشتقة الخط المستقيم هي ميله الثابت، فبتطلع التيار قيمة ثابتة في كل فترة.",
      "**ليه حولنا الـ `ms` لـ seconds ($\\times 10^{-3}$)؟** لازم الـ slope يكون بوحدة $\\text{V/s}$ عشان يتوافق مع الفاراد ($\\text{F}$). لو قسمت على $2$ بدل $2\\times 10^{-3}$ الناتج هيغلط في $1000$.",
      "**ليه التيار سالب في الفترة $(2, 3]\\text{ ms}$؟** لأن الجهد بيقل من $10\\text{ V}$ لـ $5\\text{ V}$، فـ $\\Delta v = 5 - 10 = -5\\text{ V}$، وده معناه إن الـ capacitor بيفرّغ ($-2.5\\text{ mA}$).",
      "**ليه التيار بقى صفر عند $t > 3\\text{ ms}$؟** لأن الجهد ثبت عند $5\\text{ V}$ (خط أفقي)، فـ $\\frac{dv_C}{dt} = 0$. تحت جهد DC ثابت، الـ capacitor بيشتغل كـ open circuit."
    ]
  },
  4: {
    label: "Sheet 1 — Q1(b) (Capacitor Power & Energy)",
    image: "assets/crops/sheet1/q1.png",
    askedEn: "Using $v_C(t)$ from Figure (1) and $i_C(t)$ from part (a), find and sketch the capacitor's instantaneous power $P(t)$ and stored energy $W_C(t)$.",
    askedAr: "باستخدام $v_C(t)$ من الرسمة و $i_C(t)$ من جزء (a)، احسب وارسم الـ power اللحظية $P(t)$ والـ stored energy $W_C(t)$ في الـ capacitor.",
    whyStepsEn: [
      "**Why multiply $v(t)\\cdot i(t)$ for $P(t)$?** Instantaneous power at any moment is $P(t) = v_C(t)\\,i_C(t)$. Because $i_C$ is constant on each segment and $v_C$ is linear, $P(t)$ is also linear on each segment.",
      "**Why does $P(t)$ jump from $+25\\text{ mW}$ to $-25\\text{ mW}$ at $t = 2\\text{ ms}$?** Voltage $v_C(2) = 10\\text{ V}$ is continuous (no jump), while $i_C$ jumps from $+2.5\\text{ mA}$ to $-2.5\\text{ mA}$. Multiplying them flips power from absorbing ($+$) to delivering ($-$).",
      "**Why is $P(t)$ in `mW` and not `W`?** You are multiplying $\\text{V} \\times \\text{mA} = \\text{mW}$ (the handwritten axis label says `W` by slip, so always check units).",
      "**Why is $W_C(t)$ parabolic while $v_C(t)$ and $P(t)$ are straight lines?** Because $W_C(t) = \\frac{1}{2}C\\,v_C^2(t)$ squares the linear voltage ($t \\to t^2$), producing curved parabolas that peak at $t = 2\\text{ ms}$ ($25\\,\\mu\\text{J}$).",
      "**Why check the area under $P(t)$?** Energy change equals $\\int P(t)\\,dt$. Area on $[0, 2]\\text{ ms}$ ($+25\\,\\mu\\text{J}$) minus area on $(2, 3]\\text{ ms}$ ($-18.75\\,\\mu\\text{J}$) equals $6.25\\,\\mu\\text{J}$, confirming $W_C(3\\text{ ms}) = \\frac{1}{2}(0.5\\,\\mu\\text{F})(5^2) = 6.25\\,\\mu\\text{J}$."
    ],
    whyStepsAr: [
      "**ليه بنضرب $v(t)\\cdot i(t)$ عشان نجيب $P(t)$؟** الـ instantaneous power دايمًا حاصل ضرب الجهد في التيار، وطالما $i_C$ ثابت و $v_C$ خطي في كل فترة، فالـ power بتطلع خط مستقيم برضو.",
      "**ليه الـ power نطّت من $+25\\text{ mW}$ لـ $-25\\text{ mW}$ عند $t = 2\\text{ ms}$؟** لأن الجهد متصل (continuous) عند $10\\text{ V}$، لكن التيار نط من $+2.5\\text{ mA}$ لـ $-2.5\\text{ mA}$، فإشارة الـ power قلبت من absorb ($+$) لـ deliver ($-$).",
      "**ليه الوحدة `mW` مش `W`؟** لأننا بنضرب $\\text{V} \\times \\text{mA} = \\text{mW}$ (المكتوب بخط اليد على المحور `W` ده سهو بسيط، فلازم تراجع الوحدات دايمًا).",
      "**ليه $W_C(t)$ طالعة منحنى (parabola) مع إن $v$ و $P$ خطوط مستقيمة؟** لأن قانون الطاقة $W_C = \\frac{1}{2}C\\,v_C^2$ بيربّع الجهد الخطي ($t \\to t^2$)، فبيعمل parabola بتوصل لأقصى قيمة عند $t = 2\\text{ ms}$ ($25\\,\\mu\\text{J}$).",
      "**ليه بنراجع المساحة تحت منحنى $P(t)$؟** لأن التغير في الطاقة يساوي $\\int P(t)\\,dt$: مساحة $[0,2]$ ($+25\\,\\mu\\text{J}$) ناقص مساحة $(2,3]$ ($-18.75\\,\\mu\\text{J}$) بتساوي $6.25\\,\\mu\\text{J}$، وده بيطابق $W_C(3\\text{ ms})$."
    ]
  },
  5: {
    label: "Sheet 1 — Q2 (Exponential Voltage → Current)",
    image: "assets/crops/sheet1/q2.png",
    askedEn: "A $0.01\\,\\mu\\text{F}$ capacitor has $v(t) = 100e^{-100t}u(t)\\text{ V}$ across it. Find the current $i_C(t)$ strictly for $t > 0$.",
    askedAr: "عندك capacitor قيمته $0.01\\,\\mu\\text{F}$ وعليه جهد $v(t) = 100e^{-100t}u(t)\\text{ V}$. المطلوب تجيب التيار $i_C(t)$ للفترة $t > 0$.",
    whyStepsEn: [
      "**Why replace $u(t)$ with $1$ before differentiating?** The question specifically asks for $t > 0$. For all strictly positive time, the unit step is simply $u(t) = 1$, which drops the step discontinuity at $t = 0$ (where a jump in $v$ would create an impulse $\\delta(t)$).",
      "**Why differentiate $v(t)$ with the chain rule?** Because $i_C(t) = C\\,\\frac{dv}{dt}$, and $\\frac{d}{dt}(e^{-100t}) = -100e^{-100t}$. Bringing down $-100$ is why the current turns negative.",
      "**Why multiply $C = 0.01\\times 10^{-6}$ by $100 \\times (-100)$?** Watch the powers of 10: $0.01\\times 10^{-6} = 10^{-8}$, times $-10^4 = -10^{-4}\\text{ A}$. Converting to $\\text{mA}$ ($\\times 10^3$) gives the cleaner $-0.1e^{-100t}\\text{ mA}$."
    ],
    whyStepsAr: [
      "**ليه شلنا $u(t)$ وحطينا مكانها $1$ قبل التفاضل؟** لأن السؤال طالب الحل عند $t > 0$ فقط. لكل وقت موجب، دالة الـ step قيمتها $1$، وده بيبعدنا عن لحظة $t = 0$ اللي الجهد فيها نط من $0$ لـ $100$ (اللي كانت هتطلع impulse $\\delta(t)$).",
      "**ليه استخدمنا الـ chain rule في تفاضل $v(t)$؟** لأن $i_C(t) = C\\,\\frac{dv}{dt}$ ومشتقة $e^{-100t}$ بتنزل $-100$ قدامها، وده سبب الإشارة السالبة في التيار.",
      "**ليه حوّلنا الناتج من $\\text{A}$ لـ $\\text{mA}$؟** لأن $(0.01\\times 10^{-6})(100)(-100) = -10^{-4}\\text{ A}$، فلما نضرب في $10^3$ بتبقى $-0.1e^{-100t}\\text{ mA}$ وأسهل في القراءة."
    ]
  },
  6: {
    label: "Sheet 1 — Q3 Part 1 (Current Pulse → Voltage)",
    image: "assets/crops/sheet1/q3.png",
    askedEn: "Given $C = 100\\text{ pF}$, initial voltage $v_C(0) = -5\\text{ V}$, and rectangular current pulse $i_C(t) = 10[u(t) - u(t - 10^{-4})]\\,\\mu\\text{A}$, find $v_C(t)$ for $t > 0$ (starting with the active pulse interval).",
    askedAr: "معاك capacitor قيمته $100\\text{ pF}$ وجهده الابتدائي $v_C(0) = -5\\text{ V}$، والتيار عبارة عن pulse مستطيلة $i_C(t) = 10[u(t) - u(t - 10^{-4})]\\,\\mu\\text{A}$. المطلوب $v_C(t)$ لـ $t > 0$ (هنبدأ بالفترة الأولى).",
    whyStepsEn: [
      "**Why sketch $u(t) - u(t - 10^{-4})$ first?** Subtracting a delayed step from $u(t)$ turns the signal ON at $t = 0$ and OFF at $t = 10^{-4}\\text{ s}$. Sketching it immediately reveals two distinct intervals: $0 < t < 10^{-4}$ (constant $10\\,\\mu\\text{A}$) and $t \\ge 10^{-4}$ (zero current).",
      "**Why integrate instead of differentiate?** Current $i_C(t)$ is given and voltage $v_C(t)$ is asked, so we use the capacitor integral law $v_C(t) = v_C(0) + \\frac{1}{C}\\int_0^t i_C(\\tau)\\,d\\tau$.",
      "**Why MUST we include $v_C(0) = -5\\text{ V}$?** A capacitor remembers its past charge! The integral only gives the *change* in voltage $\\Delta v$ starting from $t = 0$, so adding $v_C(0) = -5\\text{ V}$ shifts the ramp to start at $-5\\text{ V}$ instead of $0\\text{ V}$.",
      "**Why check the powers of 10 in $\\frac{10\\times 10^{-6}}{100\\times 10^{-12}}$?** Simplifying $\\frac{10^{-5}}{10^{-10}} = 10^5\\text{ V/s}$ gives the exact rising slope during the pulse."
    ],
    whyStepsAr: [
      "**ليه رسمنا $u(t) - u(t - 10^{-4})$ الأول؟** لأن طرح step متأخرة من $u(t)$ بيخلي التيار يشتغل عند $t = 0$ ويقف عند $t = 10^{-4}\\text{ s}$. الرسمة بتقسّم السؤال فورًا لفترتين: $0 < t < 10^{-4}$ ($10\\,\\mu\\text{A}$) و $t \\ge 10^{-4}$ (صفر).",
      "**ليه كاملنا بدل ما نفاضل؟** لأن التيار $i_C(t)$ هو المعطى والجهد $v_C(t)$ هو المطلوب، فبنستخدم قانون التكامل $v_C(t) = v_C(0) + \\frac{1}{C}\\int_0^t i_C(\\tau)\\,d\\tau$.",
      "**ليه لازم نجمع $v_C(0) = -5\\text{ V}$؟** لأن الـ capacitor بيحتفظ بالشحنة اللي قبل $t = 0$. التكامل بيحسب التغير في الجهد بس، فلازم نضيف القيمة الابتدائية $-5\\text{ V}$.",
      "**ليه نركّز في الأسس $\\frac{10\\times 10^{-6}}{100\\times 10^{-12}}$؟** بتصفّي $\\frac{10^{-5}}{10^{-10}} = 10^5\\text{ V/s}$، وده ميل الزيادة في الجهد أثناء الـ pulse."
    ]
  },
  7: {
    label: "Sheet 1 — Q3 Part 2 (Hold Voltage for t ≥ 10⁻⁴ s)",
    image: "assets/crops/sheet1/q3.png",
    askedEn: "Finish Q3 by finding the capacitor voltage $v_C(t)$ for $t \\ge 10^{-4}\\text{ s}$ after the current pulse ends, and write the complete piecewise expression for $t > 0$.",
    askedAr: "تكملة Q3: احسب جهد الـ capacitor للفترة $t \\ge 10^{-4}\\text{ s}$ بعد ما الـ current pulse تخلص، واكتب المعادلة الكاملة لـ $t > 0$.",
    whyStepsEn: [
      "**Why evaluate $v(10^{-4})$ as the new starting point?** Because capacitor voltage is continuous (it cannot jump instantaneously), the voltage at the start of the second interval MUST equal the voltage reached at the end of the first interval: $-5 + 10^5(10^{-4}) = +5\\text{ V}$.",
      "**Why NOT use $v(0) = -5\\text{ V}$ for the second interval?** Integrating from $t_0 = 0$ with $i = 0$ would ignore the charge injected during $(0, 10^{-4})$. You must start the second integral at $t_0 = 10^{-4}\\text{ s}$ with $v(10^{-4}) = 5\\text{ V}$.",
      "**Why does $v_C(t)$ stay flat at $+5\\text{ V}$ forever when $i_C = 0$?** With zero current, $\\frac{dv_C}{dt} = 0$ and an ideal capacitor has no discharge path (open circuit), so it holds its final charge and voltage indefinitely."
    ],
    whyStepsAr: [
      "**ليه حسبنا $v(10^{-4})$ كبداية للفترة التانية؟** لأن جهد الـ capacitor لازم يكون متصل (continuous) ومينفعش ينط فجأة، فبداية الفترة التانية لازم تساوي نهاية الأولى: $-5 + 10^5(10^{-4}) = +5\\text{ V}$.",
      "**ليه مينفعش نرجع لـ $v(0) = -5\\text{ V}$ في الفترة التانية؟** لأنك لو عملت كده هتتجاهل الشحنة اللي دخلت في الفترة $(0, 10^{-4})$. لازم تبدأ التكامل الجديد من $t_0 = 10^{-4}\\text{ s}$ بالقيمة $v(10^{-4}) = 5\\text{ V}$.",
      "**ليه الجهد بيثبت عند $+5\\text{ V}$ لما التيار يبقى صفر؟** لأن طالما $i_C = 0$ يبقى $\\frac{dv_C}{dt} = 0$، والـ capacitor المثالي ملوش مسار تفريغ (open circuit) فبيحتفظ بجهده وشحنته."
    ]
  },
  8: {
    label: "Sheet 1 — Q4 (Charge, Current & Power Sign)",
    image: "assets/crops/sheet1/q4.png",
    askedEn: "For $t \\ge 0$, a $200\\text{-pF}$ capacitor has voltage $v_C(t) = 5e^{-4000t}\\text{ V}$. Find: (a) charge at $t=0$ and $t=\\infty$, (b) current $i_C(t)$ for $t\\ge 0$, and (c) whether it absorbs or delivers power for $t > 0$.",
    askedAr: "للفترة $t \\ge 0$، عندك capacitor قيمته $200\\text{ pF}$ وجهده $v_C(t) = 5e^{-4000t}\\text{ V}$. المطلوب: (a) الشحنة عند $t=0$ و $t=\\infty$، (b) التيار $i_C(t)$، (c) هل الـ capacitor بيعمل absorb ولا deliver للـ power عند $t > 0$؟",
    whyStepsEn: [
      "**Why use $q(t) = C\\,v(t)$ in part (a)?** Charge is directly proportional to voltage. Evaluating $e^{-4000t}$ at $t = 0$ gives $e^0 = 1 \\Rightarrow q(0) = 1\\text{ nC}$, and at $t \\to \\infty$ gives $e^{-\\infty} = 0 \\Rightarrow q(\\infty) = 0\\text{ C}$ (fully discharged).",
      "**Why differentiate in part (b) to get a negative current?** Since $i_C = C\\,\\frac{dv}{dt}$ and $v$ is decaying exponentially, the derivative brings down $-4000$, giving $i_C(t) = -4e^{-4000t}\\,\\mu\\text{A}$. Negative current confirms charge is leaving the positive plate.",
      "**Why add the exponents in $P(t) = v(t)\\,i(t)$ for part (c)?** Multiplying $e^{-4000t}\\cdot e^{-4000t}$ gives $e^{-8000t}$ (you add exponents, not keep $-4000t$). Because $e^{-8000t} > 0$ always and the coefficient $-20\\times 10^{-6}$ is negative, $P(t) < 0$ for all $t > 0$, meaning the capacitor is **delivering** power."
    ],
    whyStepsAr: [
      "**ليه استخدمنا $q(t) = C\\,v(t)$ في (a)؟** لأن الشحنة طردية مع الجهد: عند $t = 0$ بتبقى $e^0 = 1 \\Rightarrow 1\\text{ nC}$، وعند $t \\to \\infty$ بتبقى $e^{-\\infty} = 0 \\Rightarrow 0\\text{ C}$ (اتفرّغ تمامًا).",
      "**ليه التيار طلع سالب في (b)؟** لأن $v$ بيقل مع الوقت (decaying)، فالمشتقة بتنزل $-4000$ وتدي $i_C(t) = -4e^{-4000t}\\,\\mu\\text{A}$، وده معناه إن الشحنة بتخرج من الطرف الموجب.",
      "**ليه جمعنا الأسس في $P(t) = v\\,i$ في (c)؟** ضرب $e^{-4000t}\\cdot e^{-4000t} = e^{-8000t}$ (الأسس بتتجمع!). وبما إن الأسّي دايمًا موجب والمعامل سالب ($-20\\times 10^{-6}$)، فالـ power دايمًا سالبة ($P < 0$) يعني الـ capacitor بيعمل **deliver** للطاقة."
    ]
  },
  9: {
    label: "Sheet 1 — Q5 & Q6(a) (Inductor V–I Laws)",
    image: "assets/crops/sheet1/q5_q6.png",
    askedEn: "Q5: Find $v_L(t)$ across a $2\\text{-mH}$ inductor carrying $i_L(t) = 4\\sin(1000t) + \\sin(3000t)\\text{ A}$.\nQ6(a): Find $i_L(t)$ for $t > 0$ through a $4\\text{-mH}$ inductor with $v_L(t) = 20e^{-2000t}\\text{ V}$ and $i_L(0) = 0$.",
    askedAr: "Q5: احسب $v_L(t)$ على inductor قيمته $2\\text{ mH}$ والتيار $i_L(t) = 4\\sin(1000t) + \\sin(3000t)\\text{ A}$.\nQ6(a): احسب $i_L(t)$ لـ $t > 0$ لـ inductor قيمته $4\\text{ mH}$ وجهده $v_L(t) = 20e^{-2000t}\\text{ V}$ مع $i_L(0) = 0$.",
    whyStepsEn: [
      "**Q5 — Why differentiate and apply the chain rule to each sine term?** For an inductor, $v_L = L\\,\\frac{di_L}{dt}$. Differentiating $\\sin(\\omega t)$ gives $\\omega\\cos(\\omega t)$, so the $3000\\text{ rad/s}$ term gets multiplied by $3\\times$ larger frequency than the $1000\\text{ rad/s}$ term before scaling by $L = 2\\times 10^{-3}\\text{ H}$.",
      "**Q6(a) — Why divide by $L$ and integrate?** Here $v_L$ is given and $i_L$ is asked, so we invert $v_L = L\\,\\frac{di_L}{dt}$ into $i_L(t) = \\frac{1}{L}\\int v_L(t)\\,dt$. Dividing $20$ by $4\\times 10^{-3}$ gives $5000$ before integrating $e^{-2000t}$ (which divides by $-2000$, yielding $-2.5$).",
      "**Q6(a) — Why solve for the constant $+k$ using $i_L(0) = 0$?** Because an indefinite integral leaves an unknown offset $k$. Setting $i_L(0) = 0$ forces $-2.5e^0 + k = 0 \\Rightarrow k = +2.5\\text{ A}$, ensuring current starts continuously at $0$ instead of jumping to $-2.5\\text{ A}$!"
    ],
    whyStepsAr: [
      "**Q5 — ليه فاضلنا وطبقنا الـ chain rule لكل حد sine؟** لأن قانون الـ inductor هو $v_L = L\\,\\frac{di_L}{dt}$. تفاضل $\\sin(\\omega t)$ بينزل $\\omega\\cos(\\omega t)$، فالتردد $3000$ بيتضرب في $3$ أضعاف التردد $1000$ قبل ما نضرب في $L = 2\\times 10^{-3}\\text{ H}$.",
      "**Q6(a) — ليه قسمنا على $L$ وكاملنا؟** لأن الجهد $v_L$ هو المعطى والتيار $i_L$ هو المطلوب، فبنعكس القانون لـ $i_L = \\frac{1}{L}\\int v_L\\,dt$. قسمة $20$ على $4\\times 10^{-3}$ بتدي $5000$، وتكامل $e^{-2000t}$ بيقسم على $-2000$ فيطلع $-2.5$.",
      "**Q6(a) — ليه جبنا الثابت $+k$ من الشرط الابتدائي $i_L(0) = 0$؟** لأن التكامل غير المحدود بيسيب ثابت $k$. التعويض بـ $i_L(0) = 0$ بيجبر $-2.5 + k = 0 \\Rightarrow k = +2.5\\text{ A}$، عشان التيار يبدأ من صفر بشكل متصل ومينطش لـ $-2.5\\text{ A}$!"
    ]
  },
  10: {
    label: "Sheet 1 — Q6(b, c) (Inductor Power & Energy)",
    image: "assets/crops/sheet1/q6.png",
    askedEn: "Complete Q6 by deriving the inductor's instantaneous power $P(t)$ and stored energy $W(t)$ for $t > 0$ using $L = 4\\text{ mH}$, $v_L(t) = 20e^{-2000t}\\text{ V}$, and $i_L(t) = 2.5(1 - e^{-2000t})\\text{ A}$.",
    askedAr: "تكملة Q6: احسب الـ power اللحظية $P(t)$ والـ stored energy $W(t)$ في الـ inductor لـ $t > 0$ باستخدام $L = 4\\text{ mH}$ و $v_L$ و $i_L$ اللي جبناهم.",
    whyStepsEn: [
      "**Why multiply $v_L(t)\\cdot i_L(t)$ term-by-term in part (b)?** Distributing $20e^{-2000t}$ across $(2.5 - 2.5e^{-2000t})$ produces $50e^{-2000t} - 50e^{-4000t}\\text{ W}$ (remembering to add exponents: $-2000t + (-2000t) = -4000t$). Notice $e^{-2000t} > e^{-4000t}$ for all $t > 0$, so $P(t) > 0$ (absorbing).",
      "**Why factor out $2.5$ before squaring in part (c)?** Pulling $2.5$ out of $i_L(t) = 2.5(1 - e^{-2000t})$ makes $W(t) = \\frac{1}{2}L(2.5)^2(1 - e^{-2000t})^2$ much cleaner and reduces algebra mistakes when expanding $(1 - e^{-2000t})^2 = 1 - 2e^{-2000t} + e^{-4000t}$.",
      "**Why differentiate $W(t)$ as a quick sanity check?** Because power is the rate of change of energy ($P = \\frac{dW}{dt}$), differentiating $0.0125(1 - 2e^{-2000t} + e^{-4000t})$ yields $50(e^{-2000t} - e^{-4000t})$, matching part (b) identically!"
    ],
    whyStepsAr: [
      "**ليه وزعنا ضرب $v_L\\cdot i_L$ في جزء (b)؟** توزيع $20e^{-2000t}$ على $(2.5 - 2.5e^{-2000t})$ بيدي $50(e^{-2000t} - e^{-4000t})\\text{ W}$ (بنجمع الأسس في الضرب). ولأن $e^{-2000t} > e^{-4000t}$ لكل $t > 0$، فالـ power دايمًا موجبة (absorbing).",
      "**ليه أخدنا $2.5$ عامل مشترك قبل التربيع في (c)؟** ده بيخلّي $W(t) = \\frac{1}{2}L(2.5)^2(1 - e^{-2000t})^2$ أبسط بكتير وبيقلل أخطاء فك القوس $(1 - 2e^{-2000t} + e^{-4000t})$.",
      "**ليه فاضلنا $W(t)$ كـ sanity check؟** لأن الـ power هي معدل تغير الطاقة ($P = \\frac{dW}{dt}$)، ولو فاضلت $W(t)$ هتطلع معاك نفس معادلة $P(t)$ بالظبط!"
    ]
  },
  11: {
    label: "Sheet 1 — Q7 (Identify Unknown Element from Plots)",
    image: "assets/crops/sheet1/q7.png",
    askedEn: "Figure (2) shows $i(t)$ and $v(t)$ of an unknown energy-storage element. (a) Identify the element and its value. (b) Given zero initial energy at $t = 0$, find the stored energy at $t = 1\\text{ s}$.",
    askedAr: "Figure (2) بيبينلك $i(t)$ و $v(t)$ لعنصر تخزين طاقة مجهول. (a) إيه هو العنصر وقيمته كام؟ (b) لو الطاقة الابتدائية صفر عند $t=0$، كام الطاقة المخزونة عند $t = 1\\text{ s}$؟",
    whyStepsEn: [
      "**Why conclude the element is an inductor (not a capacitor or resistor)?** Compare the *shape* of $v(t)$ with the *slope* of $i(t)$: on $[0, 1]\\text{ s}$, $i(t)$ ramps linearly (constant slope $10\\text{ A/s}$) while $v(t)$ is constant ($0.1\\text{ V}$); for $t \\ge 1\\text{ s}$, $i(t)$ is flat (slope $0$) and $v(t) = 0$. Therefore $v \\propto \\frac{di}{dt}$, which is the defining law of an **inductor** (if it were a resistor, $v$ would ramp just like $i$).",
      "**Why divide $v_L$ by $\\frac{di}{dt}$ to get $L$?** From $v_L = L\\,\\frac{di}{dt}$, rearranging gives $L = \\frac{v_L}{di/dt} = \\frac{0.1\\text{ V}}{10\\text{ A/s}} = 0.01\\text{ H} = 10\\text{ mH}$.",
      "**Why use $W_L(1) = \\frac{1}{2}L\\,i^2(1)$ in part (b)?** With zero initial energy, the energy stored at $t = 1\\text{ s}$ depends only on the current at that instant ($i(1) = 10\\text{ A}$), giving $W_L(1) = \\frac{1}{2}(10\\times 10^{-3})(10^2) = 0.5\\text{ J}$."
    ],
    whyStepsAr: [
      "**ليه عرفنا إن العنصر inductor مش capacitor ولا resistor؟** قارن شكل $v(t)$ بميل $i(t)$: في $[0,1]\\text{ s}$ التيار بيزيد خطي (slope ثابت $= 10\\text{ A/s}$) والجهد ثابت ($0.1\\text{ V}$)، وبعد $t=1$ التيار ثبت (slope $= 0$) والجهد بقى صفر. يعني $v \\propto \\frac{di}{dt}$ وده قانون الـ **inductor** (لو resistor كان الجهد هيزيد خطي زي التيار).",
      "**ليه قسمنا $v_L$ على $\\frac{di}{dt}$؟** من القانون $v_L = L\\,\\frac{di}{dt}$ نقدر نجيب $L = \\frac{0.1}{10} = 0.01\\text{ H} = 10\\text{ mH}$.",
      "**ليه استخدمنا $W_L(1) = \\frac{1}{2}L\\,i^2(1)$ في (b)؟** لأن الطاقة الابتدائية صفر، والطاقة المخزونة في الـ inductor بتعتمد على التيار اللحظي عند $t = 1\\text{ s}$ ($10\\text{ A}$)، فتطلع $0.5\\text{ J}$."
    ]
  },
  12: {
    label: "Sheet 1 — Q8(a, b) (Voltage & Zero-Crossing Time)",
    image: "assets/crops/sheet1/q8.png",
    askedEn: "For $t \\ge 0$, a $100\\text{-mH}$ inductor carries $i_L(t) = 20e^{-2000t} - 20e^{-4000t}\\text{ mA}$ (with $i_L = 0$ for $t < 0$). (a) Derive $v_L(t)$ for $t > 0$. (b) Find the time $t > 0$ when $v_L(t) = 0$.",
    askedAr: "عندك inductor قيمته $100\\text{ mH}$ تياره $i_L(t) = 20e^{-2000t} - 20e^{-4000t}\\text{ mA}$ لـ $t \\ge 0$ (وصفر لـ $t < 0$). (a) استنتج معادلة الجهد $v_L(t)$ لـ $t > 0$. (b) هات الوقت $t > 0$ اللي الجهد فيه بيساوي صفر.",
    whyStepsEn: [
      "**Why convert `mA` to `A` ($20\\times 10^{-3}$) first?** Because $L = 100\\text{ mH} = 0.1\\text{ H}$ is in SI Henries; mixing `mA` with `H` would make $v_L$ off by a factor of $1000$ (`mV` instead of `V`).",
      "**Why does the second term become positive when differentiating?** Differentiating $-20\\times 10^{-3}e^{-4000t}$ brings down $-4000$; minus times minus gives $+80e^{-4000t}$, and multiplying by $L = 0.1$ yields $v_L(t) = -4e^{-2000t} + 8e^{-4000t}\\text{ V}$.",
      "**Why divide both sides of $4e^{-2000t} = 8e^{-4000t}$ by $e^{-2000t}$ in part (b)?** You cannot take $\\ln$ of a sum/difference directly. Isolating one exponential term first gives $0.5 = e^{-2000t}$, allowing you to take $\\ln(0.5) = -2000t \\Rightarrow t = \\frac{\\ln 2}{2000} \\approx 3.466\\times 10^{-4}\\text{ s}$ (written as $3.467\\times 10^{-4}\\text{ s}$ on the sheet)."
    ],
    whyStepsAr: [
      "**ليه حولنا الـ `mA` لـ `A` ($20\\times 10^{-3}$) الأول؟** لأن $L = 0.1\\text{ H}$ بوحدة الهنري الأساسية، ولو سبت التيار بـ `mA` الناتج هيغلط في $1000$ (`mV` بدل `V`).",
      "**ليه الحد التاني بقى موجب بعد التفاضل؟** تفاضل $-20\\times 10^{-3}e^{-4000t}$ بينزل $-4000$، وسالب في سالب بموجب ($+80e^{-4000t}$)، ولما تضرب في $0.1$ تطلع $v_L(t) = -4e^{-2000t} + 8e^{-4000t}\\text{ V}$.",
      "**ليه قسمنا الطرفين على $e^{-2000t}$ في (b)؟** لأن مينفعش تاخد $\\ln$ لمجموع أو طرح حدود. لازم تفصل أسّ واحد لوحده الأول: $0.5 = e^{-2000t}$، وبعدها تاخد $\\ln$ فتطلع $t \\approx 3.466\\times 10^{-4}\\text{ s}$ (مكتوبة $3.467\\times 10^{-4}$ تقريبًا)."
    ]
  },
  13: {
    label: "Sheet 1 — Q8(c) & (d1) (Power & Current Sign Proof)",
    image: "assets/crops/sheet1/q8.png",
    askedEn: "Part (c): Derive the inductor power $P(t)$ for $t > 0$. Part (d) step 1: Simplify finding when $P(t) > 0$ vs. $P(t) < 0$ by first proving the sign of $i_L(t)$.",
    askedAr: "جزء (c): استنتج معادلة الـ power $P(t)$ لـ $t > 0$. جزء (d) الخطوة الأولى: نبسط إيجاد إشارة الـ power بإننا نثبت إشارة التيار $i_L(t)$ الأول.",
    whyStepsEn: [
      "**Why expand $P(t) = v_L(t)\\,i_L(t)$ and combine the $e^{-6000t}$ terms?** Part (c) asks for an explicit expression for $P(t)$. Multiplying the two binomials yields two cross terms ($+4e^{-6000t} + 8e^{-6000t} = +12e^{-6000t}$), giving $P(t) = -0.08e^{-4000t} + 0.24e^{-6000t} - 0.16e^{-8000t}\\text{ W}$.",
      "**Why NOT set that 3-term $P(t)$ equation to zero in part (d)?** Setting a 3-term exponential sum to zero is unnecessarily messy. Since $P(t) = v_L(t)\\,i_L(t)$, its sign depends ONLY on the signs of the two factors $v_L$ and $i_L$.",
      "**Why is $i_L(t) > 0$ strictly for ALL $t > 0$?** For any $t > 0$, $-2000t > -4000t$, so $e^{-2000t} > e^{-4000t}$ (the slower decay always stays larger than the faster decay). Therefore $i_L(t) = 0.02(e^{-2000t} - e^{-4000t}) > 0$ everywhere, so the sign of $P(t)$ depends solely on $v_L(t)$!"
    ],
    whyStepsAr: [
      "**ليه فكّينا $P(t) = v_L\\,i_L$ وجمعنا حدود $e^{-6000t}$؟** لأن (c) طالب المعادلة الصريحة لـ $P(t)$، وضرب القوسين بيطلع حدّين متشابهين ($+4 + 8 = +12$) فتبقى $-0.08e^{-4000t} + 0.24e^{-6000t} - 0.16e^{-8000t}\\text{ W}$.",
      "**ليه محاولناش نساوي معادلة الـ 3 حدود بالصفر في (d)؟** ده تطويل ملوش لازمة! بما إن $P = v\\,i$، فإشارة الـ power بتعتمد بس على إشارة العاملين $v_L$ و $i_L$.",
      "**ليه التيار $i_L(t)$ دايمًا موجب لكل $t > 0$؟** لأن لكل $t > 0$، الأسّ $-2000t$ أكبر من $-4000t$، فـ $e^{-2000t} > e^{-4000t}$ دايمًا. يبقى $i_L > 0$ طول الوقت، وعشان نعرف إشارة $P$ **نبص على الجهد بس**!"
    ]
  },
  14: {
    label: "Sheet 1 — Q8(d2) (Absorb & Deliver Intervals)",
    image: "assets/crops/sheet1/q8.png",
    askedEn: "Complete Q8(d) by finding the exact time interval over which the inductor absorbs power ($P > 0$) and the interval over which it delivers power ($P < 0$).",
    askedAr: "تكملة Q8(d): حدد الفترة الزمنية اللي الـ inductor بيعمل فيها absorb للـ power ($P > 0$)، والفترة اللي بيعمل فيها deliver ($P < 0$).",
    whyStepsEn: [
      "**Why use $t_0 = 3.467\\times 10^{-4}\\text{ s}$ from part (b) as the transition point?** Since $i_L(t) > 0$ always, $P(t)$ can only flip sign where $v_L(t)$ crosses zero — which is uniquely at $t_0$ (note the handwritten page says 'from part c' by slip, when it was actually solved in part b).",
      "**Why test one sample point before $t_0$ and one after $t_0$?** Because $v_L(t)$ is continuous and has NO other zeros for $t > 0$, its sign cannot change anywhere else. Testing $t = 2\\times 10^{-4}\\text{ s}$ gives $v_L > 0 \\Rightarrow P > 0$ (absorbing on $0 < t < 3.467\\times 10^{-4}\\text{ s}$); testing $t = 4\\times 10^{-4}\\text{ s}$ gives $v_L < 0 \\Rightarrow P < 0$ (delivering on $t > 3.467\\times 10^{-4}\\text{ s}$).",
      "**Why does this match the physics of the current?** At $t = t_0$, $v_L = L\\frac{di_L}{dt} = 0$, which means $i_L(t)$ hits its peak! While current is rising ($t < t_0$), magnetic energy $\\frac{1}{2}Li^2$ increases (absorbing); once current starts falling ($t > t_0$), energy decreases (delivering)."
    ],
    whyStepsAr: [
      "**ليه استخدمنا $t_0 = 3.467\\times 10^{-4}\\text{ s}$ من جزء (b) كنقطة تحوّل؟** لأن طالما $i_L > 0$ دايمًا، الـ power مش هتقلب إشارتها غير عند المكان اللي $v_L = 0$ فيه (ملاحظة: الورقة كاتبة 'من فقرة c' بالخطأ وهي في الحقيقة من فقرة b).",
      "**ليه اختبرنا رقم أصغر من $t_0$ ورقم أكبر من $t_0$؟** لأن $v_L(t)$ دالة متصلة ومفيش غير صفر واحد بس، فإشارتها مبتتغيرش في أي حتة تانية. عند $2\\times 10^{-4}$ الجهد موجب (absorb)، وعند $4\\times 10^{-4}$ الجهد سالب (deliver).",
      "**ليه ده منطقي فيزيائيًا مع التيار؟** عند $t = t_0$ الجهد صفر يعني $\\frac{di_L}{dt} = 0$، يعني التيار وصل لأقصى قيمة (peak)! وهو بيزيد ($t < t_0$) الـ inductor بيخزن طاقة (absorb)، وبعد ما يبدأ ينزل ($t > t_0$) بيفرّغ طاقة (deliver)."
    ]
  }
};
