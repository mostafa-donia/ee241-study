window.STUDY_APP_WHY = {
  sec1: {
    en: "Why these laws? Capacitors fight sudden **voltage** changes ($i=C\\,dv/dt$) and inductors fight sudden **current** changes ($v=L\\,di/dt$). So at DC ($d/dt=0$), C becomes an **open circuit** ($i=0$) and L becomes a **short circuit** ($v=0$). Multiply $P=v\\cdot i$ when you want instantaneous power; integrate $P$ (giving $\\frac{1}{2}Cv^2$ or $\\frac{1}{2}Li^2$) for stored energy.",
    ar: "ليه القوانين دي؟ الـ **capacitor** بيقاوم أي تغير مفاجئ في الـ **voltage** ($i=C\\,dv/dt$)، والـ **inductor** بيقاوم أي تغير مفاجئ في الـ **current** ($v=L\\,di/dt$). علشان كده في الـ DC ($d/dt=0$) الـ C بيبقى **OC** والـ L بيبقى **SC**. بنضرب $P=v\\cdot i$ علشان نجيب الـ power اللحظية، وبنكاملها علشان نجيب الطاقة المخزنة."
  },
  sheet1: {
    en: "Why differentiate vs. integrate? If the problem **gives** $v_c(t)$ and asks for $i_c(t)$, you **differentiate** (slope of waveform!). If it **gives** $i_c(t)$ and asks for $v_c(t)$, you **integrate** (area under curve + initial value $v_c(0)$!). Always check the passive sign convention before choosing $+$ or $-$.",
    ar: "إمتى تفاضل وإمتى تكامل؟ لو السؤال **مديك** $v_c(t)$ وعايز $i_c(t)$ ← اعمل **تفاضل** (ميل الخط!). لو **مديك** $i_c(t)$ وعايز $v_c(t)$ ← اعمل **تكامل** (المساحة تحت المنحنى + القيمة الابتدائية $v_c(0)$!)."
  },
  sec2: {
    en: "Why Laplace? In time domain, capacitors and inductors give derivatives and integrals. Transforming to the **s-domain** multiplies by $s$ for derivatives and divides by $s$ for integrals — turning the whole circuit into plain Ohm's Law & Nodal/Mesh algebra with $Z_L = sL$ and $Z_C = 1/(sC)$!",
    ar: "ليه بنستخدم **Laplace**؟ علشان في الـ time domain الـ C و L بيعملوا تفاضل وتكامل صعب. لما نحول للـ **s-domain** التفاضل بيبقى ضرب في $s$ والتكامل قسمة على $s$ — فالدائرة كلها تتحول لقانون أوم وجبر بسيط بـ $Z_L=sL$ و $Z_C=1/(sC)$!"
  },
  sec3: {
    en: "Why Phasor vs. Laplace? Use **Phasor ($j\\omega$)** when the input is pure steady-state sinusoidal AC and you ignore transients. Use **Laplace ($s$)** when there is a **switch**, a step $u(t)$, or **initial energy** ($v_C(0), i_L(0)$)!",
    ar: "إمتى **Phasor** وإمتى **Laplace**؟ استخدم **Phasor ($j\\omega$)** لو الدائرة **AC steady-state** صافي من غير switches. استخدم **Laplace ($s$)** لو فيه **switch** أو $u(t)$ أو طاقة ابتدائية ($v_C(0), i_L(0)$)!"
  },
  sheet2: {
    en: "Why combine impedances first? Series elements share the **same current** so add $Z_1+Z_2$. Parallel elements share the **same voltage** so add admittances $Y_1+Y_2$ (or product-over-sum $\\frac{Z_1Z_2}{Z_1+Z_2}$ for two branches).",
    ar: "ليه بنجمع الـ impedances الأول؟ لأن اللي في **series** بيمر فيهم نفس التيار فنجمع $Z_1+Z_2$، واللي في **parallel** عليهم نفس الجهد فنجمع الـ admittances $Y_1+Y_2$ (أو حاصل ضربهم على مجموعهم لو فرعين)."
  },
  sec4: {
    en: "Why does Series RLC vs. Parallel RLC swap BW & Q formulas? In **series**, $R$ adds to $Z$ (low $R$ = sharper resonance). In **parallel**, $R$ is in the denominator of $Y=1/R$ (HIGH $R$ = sharper resonance!). That's why $BW_{ser}=R/L$ while $BW_{par}=1/(RC)$.",
    ar: "ليه قوانين الـ BW و Q بتتعكس بين **series** و **parallel**؟ لأن في الـ **series** كل ما $R$ تقل الرنين يبقى أحدّ ($BW=R/L$)، أما في الـ **parallel** كل ما $R$ تكبر الرنين يبقى أحدّ ($BW=1/(RC)$) لأنها في المقام $1/R$!"
  },
  "sec-freq": {
    en: "Why use Bode plots in dB? Because multiplying transfer functions $H_1(j\\omega)\\cdot H_2(j\\omega)$ becomes **simple addition** on a dB log scale ($20\\log|H_1| + 20\\log|H_2|$), and you can sketch slopes ($\pm 20\\text{ dB/decade}$ per pole/zero) by hand in seconds!",
    ar: "ليه بنرسم الـ **Bode plot** بالـ dB؟ علشان ضرب الدوال $H_1\\cdot H_2$ بيتحول لـ **جمع بسيط** ($20\\log|H_1| + 20\\log|H_2|$)، فتقدر ترسم الميل ($\\pm 20\\text{ dB/decade}$) بسرعة باليد!"
  },
  sec5: {
    en: "Why does the universal 1st-order formula $x(t)=x(\\infty)+[x(0^+)-x(\\infty)]e^{-t/\\tau}$ work every single time? Because $x(t)$ starts at $x(0^+)$ (when $e^0=1$) and decays exponentially toward its final steady-state $x(\\infty)$ (when $e^{-\\infty}=0$) at speed set by $\\tau$!",
    ar: "ليه قانون $x(t)=x(\\infty)+[x(0^+)-x(\\infty)]e^{-t/\\tau}$ شغال دايماً؟ لأنه بيبدأ عند $x(0^+)$ (لما $e^0=1$) ويقرب تدريجياً من القيمة النهائية $x(\\infty)$ (لما $e^{-\\infty}=0$) بسرعة بيحددها $\\tau$!"
  },
  sec6: {
    en: "Why check $\\alpha$ vs. $\\omega_0$ in 2nd-order RLC? Because $\\alpha$ measures **damping (energy loss in $R$)** while $\\omega_0$ measures **oscillation tendency (energy swap between $L$ and $C$)**. If $\\alpha < \\omega_0$ (underdamped), energy bounces back and forth — you get sines/cosines!",
    ar: "ليه بنقارن $\\alpha$ بـ $\\omega_0$؟ لأن $\\alpha$ بتقيس **التخميد (ضياع الطاقة في $R$)** و $\\omega_0$ بتقيس **التذبذب بين $L$ و $C$**. لو $\\alpha < \\omega_0$ (underdamped) الطاقة بتتبادل ذهاب وإياب فتظهر $\\sin/\\cos$!"
  },
  sheet3: {
    en: "Why solve Sheet 3 using both time-domain (Sec 5) and Laplace (Sec 6)? Time-domain gives fast intuition for simple 1st/2nd-order switches; **Laplace** handles complicated multi-element circuits and initial conditions automatically without guessing the response shape!",
    ar: "ليه بنحل Sheet 3 بطريقتين؟ الـ **time-domain** أسرع وأوضح مع الدوائر البسيطة، أما الـ **Laplace** فبتحل الدوائر الكبيرة والمعقدة والـ initial conditions أوتوماتيك من غير ما تخمن شكل الحل!"
  },
  sec7: {
    en: "Why use State-Space ($\\dot{x}=Ax+Bu$)? For circuits with many $L$'s and $C$'s, a single high-order differential equation is painful. Writing one 1st-order equation for each energy storage element ($v_C, i_L$) puts it in clean matrix form for computers and stability checks!",
    ar: "ليه **State-Space**؟ لما يكون عندك $L$ و $C$ كتير، المعادلة الواحدة بتبقى ضخمة جداً. إنك تكتب معادلة درجة أولى لكل عنصر تخزين ($v_C, i_L$) بيخليها في شكل مصفوفة نظيف وسهل للتحليل والـ stability!"
  },
  sheet4: {
    en: "Why check poles in the Left Half-Plane (Re(s) < 0)? Because each pole $s_p = \\sigma + j\\omega$ produces $e^{\\sigma t}$ in time domain. If $\\sigma < 0$, the term decays safely to zero (stable). If $\\sigma > 0$, it explodes to infinity (unstable)!",
    ar: "ليه لازم الـ **poles** تكون في النص الشمال ($\\text{Re}(s)<0$)؟ لأن كل pole بيعمل ترم $e^{\\sigma t}$ — لو $\\sigma < 0$ الترم بيقل لصفر (stable)، لو $\\sigma > 0$ بينفجر لمالانهاية (unstable)!"
  },
  "sec-opamp": {
    en: "Why multiply inverting stages by $-Z_F/Z_1$? With negative feedback, $V_- = V_+ = 0$ (virtual ground), so input current is $I_1 = V_{in}/Z_1$. Since zero current enters the op-amp, ALL of $I_1$ flows through $Z_F$, pulling output voltage to $V_o = 0 - I_1 Z_F = -(Z_F/Z_1)V_{in}$.",
    ar: "ليه الـ **inverting gain** بيساوي $-Z_F/Z_1$؟ علشان الـ virtual ground ($V_- = 0$)، فالتيار $I_1 = V_{in}/Z_1$ كله بيعدي في $Z_F$ (مفيش تيار بيدخل الـ op-amp)، فيبقى $V_o = 0 - I_1 Z_F = -(Z_F/Z_1)V_{in}$!"
  },
  "sec-filters": {
    en: "Why do capacitors in feedback vs. input create LPF vs. HPF? At **high frequency**, $Z_C = 1/(j\\omega C) \\to 0$ (short!). So a capacitor in **feedback** ($Z_F$) shorts high frequencies to zero output (**Low-Pass**); a capacitor in **input** ($Z_1$) blocks low frequencies and passes high frequencies (**High-Pass**).",
    ar: "ليه مكان الـ capacitor بيحدد نوع الـ filter؟ عند التردد العالي $Z_C \\to 0$ (كأنه SC). لو الـ capacitor في الـ **feedback** بيصفّر الترددات العالية (**Low-Pass**)، ولو في الـ **input** بيمنع الترددات المنخفضة ويعدي العالية (**High-Pass**)!"
  },
  "sec-activefilters": {
    en: "Why multiply $H_1(s)\\cdot H_2(s)$ in Q20/Q27? Because the op-amp stage has $Z_{out} \\approx 0$ (acts as an ideal voltage source), so the next stage **does not load it down**! In passive→active order, loading breaks simple multiplication.",
    ar: "ليه بنضرب $H_1(s)\\cdot H_2(s)$ في Q20/Q27؟ لأن الـ op-amp عنده $Z_{out}\\approx 0$ فما بيحصلش **loading** على المرحلة اللي بعده. لو عكست الترتيب (Passive ← Active) الـ loading بيبوظ الضرب المباشر!"
  },
  "sheet-opamp": {
    en: "Why verify $GB_{\\min} = |K|\\cdot f_c$? Every real op-amp has a fixed Gain–Bandwidth Product. If you ask for **more gain**, you get **less bandwidth** — so multiply desired gain times cutoff frequency to make sure the chip can keep up!",
    ar: "ليه بنحسب $GB_{\\min} = |K|\\cdot f_c$؟ لأن أي op-amp حقيقي عنده حاصل ضرب (gain × bandwidth) ثابت. لو عايز **gain أعلى** هتخسر **bandwidth**، فعلشان كده بنضربهم في بعض للتأكد!"
  },
  "lec-ch5": {
    en: "Why 6 different two-port matrices ($z,y,h,g,ABCD,t$)? Each one matches a specific real circuit connection or device: $z$ for series, $y$ for parallel, $h$ for transistors, and $ABCD$ ($[T]$) for cascading power lines!",
    ar: "ليه عندنا 6 أنواع من الـ **two-port parameters**؟ كل نوع معمول علشان يسهل توصيلة أو جهاز معين: $z$ للـ **series**، $y$ للـ **parallel**، $h$ للـ **transistors**، و $ABCD$ ($[T]$) للـ **cascade**!"
  },
  "lec-ch5-p2": {
    en: "Why multiply $[T_1][T_2]$ in Cascade instead of adding? Because in a cascade, Port 2 of Network A feeds straight into Port 1 of Network B ($V_{2A}=V_{1B}, -I_{2A}=I_{1B}$), and matrix multiplication chains the input→output relation directly!",
    ar: "ليه بنضرب **$[T_1][T_2]$** في الـ **cascade** مش بنجمع؟ لأن خرج الشبكة الأولى بيدخل مباشرة على دخل التانية، وضرب المصفوفات بيربط الدخل الأول بالخرج الأخير مباشرة!"
  },
  "sheet-ch5": {
    en: "Why pick Nodal vs. Mesh for a two-port problem? If you need **$y$-parameters** (given $V_1, V_2$), **Nodal analysis** solves directly for $I_1, I_2$! If you need **$z$-parameters** (given $I_1, I_2$), **Mesh analysis / KVL** solves directly for $V_1, V_2$!",
    ar: "تختار **Nodal** ولا **Mesh**؟ لو عايز **$y$-parameters** (عندك $V_1, V_2$) استخدم **Nodal**. لو عايز **$z$-parameters** (عندك $I_1, I_2$) استخدم **Mesh / KVL** علشان تطلع $V_1, V_2$ مباشرة!"
  },
  "ans-ch5": {
    en: "Why check reciprocity ($h_{12}=-h_{21}$ or $AD-BC=1$) at the end of every problem? It's a **free 5-second exam sanity check**! Any circuit with only $R, L, C$ (no dependent sources!) MUST be reciprocal — if not, you dropped a minus sign!",
    ar: "ليه تراجع شرط الـ **reciprocity** ($h_{12}=-h_{21}$ أو $AD-BC=1$) في آخر كل مسألة؟ ده **اختبار مجاني في 5 ثواني** في الامتحان! أي دائرة فيها $R, L, C$ بس (من غير dependent sources) لازم تكون reciprocal — لو مطلعتش كده يبقى نسيت إشارة سالب!"
  }
};
