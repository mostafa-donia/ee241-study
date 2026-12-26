window.STUDY_APP_INTUITION = {
  sec1: {
    en: "WHY before HOW: Resistors burn energy; **Capacitors** resist voltage jumps (think water tank — level can't teleport!) and **Inductors** resist current jumps (think heavy flywheel!). Under **DC steady-state**, nothing changes with time (d/dt = 0), so **C → Open Circuit** and **L → Short Circuit**.",
    ar: "افهم ليه قبل ما تحفظ: المقاومة بتضيع طاقة. لكن الـ **Capacitor** زي خزان مية (الجهد `v` مينفعش ينط فجأة!)، والـ **Inductor** زي عجلة تقيلة (التيار `i` مينفعش ينط فجأة!). في الـ **DC steady-state** مفيش تغير مع الزمن (`d/dt = 0`)، فالـ **C** بيتفتح (**Open Circuit**) والـ **L** بيتقفل (**Short Circuit**)."
  },
  sheet1: {
    en: "3-Step Sheet 1 Recipe: (1) Always check if you are going from `v → i` (differentiate for C, integrate for L) or `i → v` (integrate for C, differentiate for L). (2) Split piecewise graphs into straight-line intervals. (3) Never forget the initial value from the end of the previous interval!",
    ar: "خطة الحل في 3 خطوات: (1) شوف إنت رايح من `v → i` ولا `i → v` عشان تعرف هتفاضل ولا تكامل. (2) اقسم الرسمة لفترات مستقيمة بسيطة. (3) دايماً اجمع القيمة الابتدائية من آخر الفترة اللي فاتت!"
  },
  sec2: {
    en: "WHY Laplace? Differential equations in time are painful. Laplace turns **derivatives into multiplying by `s`**, and **integrals into dividing by `s`** — converting messy calculus into easy **KCL/KVL algebra**! Draw the `s`-domain circuit FIRST (with IC sources!), solve for `V(s)` or `I(s)`, do **Partial Fractions**, then invert back to time.",
    ar: "ليه بنستخدم **Laplace**؟ عشان المعادلات التفاضلية في الزمن رخمة. لابلاس بيحول التفاضل لضرب في `s` والتكامل لقسمة على `s` — فتبقى الدائرة كلها جبر عادي (**KCL / KVL**)! ارسم الدائرة في الـ `s`-domain الأول (بالـ Initial Conditions!)، احسب `V(s)` أو `I(s)`، اعمل **Partial Fractions**، وبعدين ارجع للزمن."
  },
  sec3: {
    en: "WHY Phasors vs. Laplace? Use **Phasors (`jω`)** when the circuit is in pure **AC steady-state** (no switch, running forever). Use **Laplace (`s`)** whenever there is a **switch (`u(t)`)** or **initial energy** (`v(0⁻)` / `i(0⁻)`).",
    ar: "إمتى **Phasor (`jω`)** وإمتى **Laplace (`s`)**؟ لو الدائرة شغالة **AC steady-state** من زمان من غير مفتاح استخدم **Phasor**. لو فيها **مفتاح (`u(t)`)** أو **طاقة ابتدائية** استخدم **Laplace**."
  },
  sec4: {
    en: "WHY Frequency Response & Resonance? Every capacitor/inductor changes impedance with frequency (`1/jωC` gets tiny at high `ω`; `jωL` gets huge at high `ω`). **Resonance (`ω₀ = 1/√LC`)** happens where `X_L` and `X_C` cancel each other completely — leaving a purely resistive circuit!",
    ar: "الفكرة كلها: الـ `C` بيعدّي التردد العالي وبيمنع الـ DC، والـ `L` العكس! لحظة **الرنين (`ω₀ = 1/√LC`)** تأثير `jωL` و `1/jωC` بيلغوا بعض تماماً والدائرة بتتصرف كأنها مقاومة صرفة!"
  },
  sec5: {
    en: "WHY Switching Analysis? Always freeze time at **3 snapshots**: (1) **`t = 0⁻`** (DC steady-state BEFORE switch → find `v_C(0⁻)` and `i_L(0⁻)`), (2) **`t = 0⁺`** (continuity! `v_C` and `i_L` do NOT jump), (3) **`t → ∞`** (new DC steady-state after switch). Then plug into `x(t) = x(∞) + [x(0) − x(∞)]e^(−t/τ)`!",
    ar: "في مسائل المفاتيح صور الدائرة في **3 لقطات**: (1) **`t = 0⁻`** قبل المفتاح عشان تجيب `v_C(0⁻)` و `i_L(0⁻)`. (2) **`t = 0⁺`** نفس القيم بالضبط (مبتنطش!). (3) **`t → ∞`** بعد المفتاح ما يستقر. وبعدين عوض في القانون الذهبي `x(t) = x(∞) + [x(0) − x(∞)]e^(−t/τ)`!"
  },
  sec6: {
    en: "WHY use `s`-domain for Transients? For 2nd-order RLC circuits, setting up differential equations gets messy fast. In Laplace (`s`-domain), you get `H(s)` and the poles immediately tell you the damping (**Overdamped** = 2 real poles, **Critical** = repeated real, **Underdamped** = complex conjugate).",
    ar: "في دوائر الدرجة التانية (**RLC**)، الحل بالـ **Laplace** أسرع وأضمن: أقطاب المقام (**poles**) بتقولك نوع الـ damping فوراً (**Overdamped** = جذرين حقيقيين، **Critical** = جذر مكرر، **Underdamped** = جذرين مركبين)."
  },
  sec7: {
    en: "WHY State-Space? Classic transfer functions only handle 1 input / 1 output and zero initial conditions. **State-Space (`ẋ = Ax + Bu, y = Cx + Du`)** picks capacitor voltages (`v_C`) and inductor currents (`i_L`) as states `x`, letting computers solve ANY giant circuit!",
    ar: "ليه **State-Space**؟ عشان الـ transfer function لوحدها مش بتوضح اللي بيحصل جوه الدائرة. هنا بنختار جهود المكثفات (`v_C`) وتيارات الملفات (`i_L`) كـ **states** ونحط الدائرة كلها في مصفوفات **`ẋ = Ax + Bu, y = Cx + Du`**."
  },
  "sec-freq": {
    en: "WHY Bode Plots? Multiplying transfer functions is slow, so engineers take **`20 log₁₀|H(jω)|` (dB)** — turning multiplication into **easy straight-line addition**! Remember: **Pole** = slope bends **−20 dB/dec** down; **Zero** = slope bends **+20 dB/dec** up.",
    ar: "ليه **Bode Plot**؟ عشان اللوغاريتم (`20 log₁₀|H|`) بيحول الضرب لجمع خطوط مستقيمة سهلة! احفظ القاعدة: كل **Pole** بتنزل الميل **−20 dB/dec**، وكل **Zero** بتطلع الميل **+20 dB/dec**."
  },
  "sec-filters": {
    en: "WHY Active Filters (Op-Amp)? Passive RC filters lose signal and suffer loading when you connect a load. Adding an **Op-Amp** gives **gain (`Av`)**, huge input impedance, and tiny output impedance — **always start with `v+ = v−` and `i+ = i− = 0`!**",
    ar: "ليه **Active Filters**؟ الفلتر الـ passive بيضعّف الإشارة ويتأثر بالـ load. لما نضيف **Op-Amp** بناخد **تكبير (gain)** ومنع للـ loading. مفتاح الحل في سطر واحد: **`v+ = v−`** و **`i+ = i− = 0`**!"
  },
  "sec-opamp": {
    en: "Op-Amp 5-Second Exam Check: Write **KCL ONLY at the inverting node (`−`)** (never at the output node — the op-amp output supplies whatever current is needed!). For frequency-domain circuits, just replace `R_f` and `R_in` by `Z_f(s)` and `Z_in(s)`!",
    ar: "أسرع طريقة تحل بيها أي **Op-Amp**: اعمل **KCL عند الـ node السالبة (`−`) بس** (متعملش عند الـ output!). ولو فيه مكثف، استبدل `R_f` بـ `Z_f(s)` و `R_in` بـ `Z_in(s)`!"
  },
  "sheet-opamp": {
    en: "Look at the **original scanned sheet page** first — identify if the input hits `−` (**Inverting: `−Z_f/Z_in`**) or `+` (**Non-Inverting: `1 + Z_f/Z_1`**), then plug in `Z_C = 1/(sC)`!",
    ar: "بص على رسمة الشيت الأول: شوف الإشارة داخلة على `−` (**Inverting**) ولا `+` (**Non-Inverting**)، وعوض بـ `Z_C = 1/(sC)`!"
  },
  "sec-activefilters": {
    en: "Active Filters Sheet Trick: Break cascaded stages apart ONLY if an **Op-Amp buffer** isolates them! Otherwise, loading changes the transfer function!",
    ar: "خدعة مهمة في شيت الـ Active Filters: متضربش دالة النقل `H₁(s)·H₂(s)` إلا لو بينهم **Op-Amp buffer** يمنع الـ loading!"
  },
  "lec-ch5": {
    en: "WHY Two-Port Parameters? Instead of re-solving a huge circuit every time you change the load, wrap it as a **black box with 4 numbers**: **`z`** = test with **Open Circuit (`I=0`)**; **`y`** = test with **Short Circuit (`V=0`)**; **`ABCD`** = chain **cascade** circuits by multiplying matrices! Watch out: **Part I uses `I₂` inward, while `ABCD` uses `−I₂` outward!**",
    ar: "ليه **Two-Port Networks**؟ عشان تلخص أي دائرة كبيرة في **4 أرقام بس**: **`z`** اختبر بـ **Open Circuit (`I=0`)** · **`y`** اختبر بـ **Short Circuit (`V=0`)** · **`ABCD`** ممتازة لما توصل دوائر **Cascade** (اضرب المصفوفات!). خلي بالك من الإشارة: **Part I بيستخدم `I₂` داخل، لكن `ABCD` بيستخدم `−I₂` خارج!**"
  },
  "lec-ch5-p2": {
    en: "Two-Port Interconnection Rule (Instant Exam Points!): **Series–Series → add `[Z]`** · **Parallel–Parallel → add `[Y]`** · **Cascade → multiply `[T_A][T_B]`** · **Series–Parallel → add `[H]`** · **Parallel–Series → add `[G]`**!",
    ar: "قاعدة التوصيل (درجات مضمونة في الامتحان!): **Series → اجمع `[Z]`** · **Parallel → اجمع `[Y]`** · **Cascade → اضرب `[T_A][T_B]`** · **Series–Parallel → اجمع `[H]`** · **Parallel–Series → اجمع `[G]`**!"
  },
  "sheet-ch5": {
    en: "Always open the circuit diagram right inside the card! Before calculating any parameter, **draw the exact test condition** (`I₂ = 0` = erase port 2 wire, `V₂ = 0` = put a short wire across port 2) — it kills 90% of silly mistakes!",
    ar: "قبل ما تحسب أي رقم في **Sheet Ch 5**، ارسم حالة الاختبار على الدائرة: **`I₂ = 0`** يعني امسح سلك الـ port 2 خالص، **`V₂ = 0`** يعني حط سلك قافل port 2!"
  },
  "ans-ch5": {
    en: "Compare each handwritten solution line-by-line with `sheet-ch5` (especially **5.7–5.10**). Pay attention to the **7 flagged handwritten errata** inside `Watch-Outs` so you don't copy typos into the exam!",
    ar: "قارن كل صفحة مكتوبة بالإيد مع `sheet-ch5` (مسائل **5.7–5.10**) وراجع الملاحظات في `Watch-Outs` عشان متقعش في الأخطاء المطبعية المكتوبة في الحل!"
  }
};
