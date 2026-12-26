window.STUDY_APP_AR = window.STUDY_APP_AR || { units: {} };

window.STUDY_APP_AR.units["sheet-opamp"] = {
  "1": {
    "title": "Sheet (Op-Amp) — صفحة 1: الأسئلة من 1 لـ 3",
    "summary": "فيها Q1 (buffered 2-stage BPF — **محلول في Sec Op-Amp p.1–2**)، و Q2 (مقارنة unbuffered و buffered cascade)، و Q3 (زمن فصل الـ single-sided comparator — **محلول في Sec Op-Amp p.3**).",
    "givens": "بتتعمل علامة مكتمل أوتوماتيك لما تخلص Sec Op-Amp p.1–3.",
    "steps": [
      {
        "heading": "Q1 — Buffered LPF–HPF Band-Pass Filter (محلول في Sec Op-Amp p.1–2)",
        "body": "هات $H(s) = \\frac{sCR}{(1+sCR)^2}$ والـ zero-state $v_2(t)$ لـ $R=15\\text{ k}\\Omega, C=0.1\\,\\mu\\text{F}, v_s=6u(t)$."
      },
      {
        "heading": "Q2 — تدريب Two-Stage Cascade",
        "body": "قارن الـ natural response لما cascade inverting/non-inverting يعزل اتنين RC time constants متماثلين."
      },
      {
        "heading": "Q3 — زمن فصل الـ Single-Sided Comparator (محلول في Sec Op-Amp p.3)",
        "body": "جهد $10u(t)\\text{ V}$ بيشحن $0.5\\,\\mu\\text{F}$ عبر $200\\text{ k}\\Omega$ لحد ما يوصل لـ $V^- = 5\\text{ V}$ عند $t = 69.3\\text{ ms}$."
      }
    ],
    "selfCheck": {
      "question": "ليه Q1 بتطلع شكل $t e^{-\\alpha t}$ لدخل unit step؟",
      "answer": "عشان الـ zero $s$ في بسط الـ HPF بتطير مع الـ pole $1/s$ بتاعة الـ step، وبيتبقى double pole $1/(s+\\alpha)^2$."
    }
  },
  "2": {
    "title": "Sheet (Op-Amp) — صفحة 2: الأسئلة من 4 لـ 6",
    "summary": "فيها Q4 (follower بيغذي RC — **Q4a محلول في Sec Op-Amp p.4**)، و Q5 (inverting LPF بتعمل saturation — **Q5a–c محلول + معمل Simscape في Sec Op-Amp p.5–14**)، و Q6 (مقارنة دايرتين op-amp بتغذية sinusoidal).",
    "givens": "بتتعمل علامة مكتمل أوتوماتيك لما تخلص Sec Op-Amp p.4–7.",
    "steps": [
      {
        "heading": "Q4 — دايرة Follower ($v_s = 2u(t)$ محلول في Sec Op-Amp p.4)",
        "body": "الجزء (a) بيديك $2(1-e^{-5000t})u(t)\\text{ V}$؛ وللتدريب الإضافي الجزء (b) عند $v_s=2e^{-5000t}u(t)$ بيديك $10000t e^{-5000t}u(t)\\text{ V}$."
      },
      {
        "heading": "Q5 — Inverting LPF بتعمل Saturation ومعمل Simscape (Sec Op-Amp p.5–14)",
        "body": "حل تحليلي كامل + 7 صفحات محاكاة Simscape باستخدام Finite-Gain Op-Amp."
      }
    ],
    "selfCheck": {
      "question": "إيه سبب الـ saturation في Q5؟",
      "answer": "الهدف الخطي في الـ steady-state اللي هو $-\\frac{R_2}{R_1}V_s = -20\\text{ V}$ بيعدي الـ rail السالب $-15\\text{ V}$."
    }
  },
  "3": {
    "title": "Sheet (Op-Amp) — صفحة 3: سؤال 6(b–c) وسؤال 7",
    "summary": "بيكمل Q6 (مقارنة منحنيات الـ transfer لدايرتين op-amp filter) وبيعرض Q7 (الـ sinusoidal steady-state transfer function $T_v(j\\omega)$).",
    "givens": "دواير active op-amp في الـ steady-state sinusoidal ($s = j\\omega$).",
    "steps": [
      {
        "heading": "1. استخدم $Z_2(j\\omega)/Z_1(j\\omega)$ في الـ Steady State",
        "body": "قارن القيمة عند الـ DC ($\\omega=0$) مع الترددات العالية ($\\omega\\to\\infty$) عشان تحدد نوع كل filter (LPF, HPF, BPF) وتقارن تكلفة العناصر والـ loading."
      }
    ],
    "selfCheck": {
      "question": "في Q6(c)، إيه اللي يخلي تصميم filter أفضل من تصميم تاني ليه نفس الـ transfer function؟",
      "answer": "عدد op-amps أو capacitors أقل، أو input impedance أعلى (مفيش loading)، أو output impedance أقل، أو من غير inductors!"
    }
  },
  "4": {
    "title": "Sheet (Op-Amp) — صفحة 4: الأسئلة 8 لـ 10 (Sinusoidal و LPF و Cascade)",
    "summary": "بتغطي Q8 (خرج sinusoidal عند $\\omega = 2128\\text{ rad/s}$ وتردد نص الـ gain)، و Q9 (التأكد من active LPF)، و Q10 (zero-state cascade بـ buffer ومن غير buffer).",
    "givens": "أشكال 8–10.",
    "steps": [
      {
        "heading": "1. طريقة حل Q8–Q10",
        "body": "في Q8، هات $H(j\\omega)$ وعوض بـ $\\omega = 2128\\text{ rad/s}$ عشان تغير الـ amplitude والـ phase، وحل $|H(j\\omega)| = 0.5|H|_{\\max}$. وفي Q10، قارن أماكن الـ poles ($-10\\text{k}, -100\\text{k}$) بوجود buffer ومن غيره."
      }
    ],
    "selfCheck": {
      "question": "في Q8(b)، ليه نقطة الـ $0.5$ amplitude مش هي نفسها الـ $-3\\text{ dB}$ corner frequency؟",
      "answer": "عشان الـ $-3\\text{ dB}$ معناها $1/\\sqrt{2} \\approx 0.707$ amplitude (نص القدرة)، إنما $0.5$ amplitude معناها $-6\\text{ dB}$!"
    }
  },
  "5": {
    "title": "Sheet (Op-Amp) — صفحة 5: الأسئلة 10(d) و 11 و 12",
    "summary": "بيخلص Q10(d) pole placement ($-10\\text{ krad/s}, -100\\text{ krad/s}$)، وبعدها بيعرض Q11 و Q12 (تحليل node-voltage في الـ $s$-domain لدواير zero-state op-amp).",
    "givens": "أشكال 10 و 11 و 12.",
    "steps": [
      {
        "heading": "1. اكتب معادلات الـ Node عند النقط غير الخرج بس",
        "body": "اكتب KCL عند الـ passive nodes وعند $V^-$ (مع شرط $V^- = V^+$)، وبعدين حل لإيجاد $V_{\\text{out}}(s)/V_{\\text{in}}(s)$."
      }
    ],
    "selfCheck": {
      "question": "ليه بنكتب node KCL عند $V^-$ بدل طرف خرج الـ op-amp؟",
      "answer": "عشان خرج الـ ideal op-amp شغال كـ dependent voltage source تياره $I_{\\text{out}}$ مجهول."
    }
  },
  "6": {
    "title": "Sheet (Op-Amp) — صفحة 6: الأسئلة 13 و 14 (Audio BPF و Driving-Point $Z$)",
    "summary": "فيها Q13 (تصميم audio band-pass filter-amplifier: $f_1=80\\text{ Hz}, f_2=25{,}000\\text{ Hz}$ و gain كلي $= 100$) و Q14 (الـ driving-point impedance و $H_V(s)$ — قارنها بـ Thomas & Rosa Fig. 11–11!).",
    "givens": "Fig. 13 Audio BPF ($80\\text{ Hz–}25\\text{ kHz}$، $K=100$)؛ Fig. 14 Op-Amp network.",
    "steps": [
      {
        "heading": "1. صمم Q13 باستخدام Buffered HPF + LPF + Gain",
        "body": "خلي $\\frac{1}{R_1 C_1} = 2\\pi(80)\\text{ rad/s}$ للـ high-pass cutoff، و $\\frac{1}{R_2 C_2} = 2\\pi(25{,}000)\\text{ rad/s}$ للـ low-pass cutoff، واضرب الـ gains بتاعة الـ op-amps تساوي $100$. قارن مباشرة بـ Lec `Op-Amp (2)` سلايدات 17–24!"
      }
    ],
    "selfCheck": {
      "question": "ليه حاصل ضرب الـ op-amp stage gains لازم يكون أكبر شوية من الـ nominal passband gain لو $\\omega_1$ و $\\omega_2$ قريبين من بعض؟",
      "answer": "افتكر Lec `Op-Amp (2)` p.19: الـ midband gain بينزل بنسبة $\\frac{\\omega_2}{\\omega_1 + \\omega_2}$، مع إن في النطاقات الصوتية الواسعة ($25\\text{ kHz} \\gg 80\\text{ Hz}$) النسبة $\\frac{\\omega_1+\\omega_2}{\\omega_2} \\approx 1.003 \\approx 1$!"
    }
  },
  "7": {
    "title": "Sheet (Op-Amp) — صفحة 7: الأسئلة 15 لـ 17 ($Z_{\\text{DP}}$ و $H_V(s)$ والـ Poles)",
    "summary": "بتغطي Q15 (driving-point impedance و $H_V(s)$ مع pole عند $-10{,}000\\text{ rad/s}$ — نسخة قريبة جداً من Fig. 11–11 في Sec Filters p.11!)، و Q16 (استنتاج $H_V(s)$)، و Q17 ($H(s)$ بدلالة $R_F$).",
    "givens": "أشكال 15 و 16 و 17.",
    "steps": [
      {
        "heading": "1. هات $Z_{\\text{DP}}(s)$ و $H_V(s)$",
        "body": "افتكر إنه طالما طرف الـ inverting عند virtual ground ($V^- = 0$)، فـ input impedance اللي شايفها $V_1$ هي ببساطة فرع الدخل $Z_1(s)$، و $H_V(s) = -Z_2(s)/Z_1(s)$!"
      }
    ],
    "selfCheck": {
      "question": "هل تغيير مقاومة الـ feedback $R_F$ بيأثر على $Z_{\\text{DP}}(s)$ بتاعة الـ ideal inverting op-amp؟",
      "answer": "لأ! عشان $V^- = 0$ (virtual ground)، أي عناصر feedback ورا $V^-$ مبتغيرش التيار المسحوب من $V_1$."
    }
  },
  "8": {
    "title": "Sheet (Op-Amp) — صفحة 8: الأسئلة 18 و 19 (Step Check و Dual Realizations)",
    "summary": "فيها Q18 (التأكد هل Fig. 18 بتدي $v_2(t) = (1 - e^{-t/RC})u(t)$ ولا لأ) و Q19 (التأكد إن دايرتين مختلفتين بيحققوا نفس $H_V(s)$).",
    "givens": "أشكال 18 و 19.",
    "steps": [
      {
        "heading": "1. راجع الإشارة والـ Gain في Q18 و Q19",
        "body": "في Q18 احسب $H_V(s)$ لـ Fig. 18 (خلي بالك من أي إشارة سالب لو مرحلة inverting!) وشوف $V_2(s) = \\frac{1}{s}H_V(s)$. وفي Q19 احسب $-Z_2/Z_1$ أو nodal $V_2/V_1$ للدايرتين."
      }
    ],
    "selfCheck": {
      "question": "لو Fig. 18 هي *inverting* LPF بـ DC gain $-1$ وداخل عليها $+u(t)$، هل ممكن تطلع $+(1 - e^{-t/RC})u(t)$؟",
      "answer": "لأ — الـ inverting stage بتعكس الإشارة فتطلع $-(1 - e^{-t/RC})u(t)$، فخلي بالك من الإشارة!"
    }
  },
  "9": {
    "title": "Sheet (Op-Amp) — صفحة 9: الأسئلة 20 و 21 ($\\frac{\\pm 1000s}{(s+1000)(s+4000)}$)",
    "summary": "فيها Q20 (دايرتين بيحققوا $H_V(s) = \\frac{\\pm 1000s}{(s+1000)(s+4000)}$ واختيار الأنسب لتشغيل حمل $1\\text{ k}\\Omega$) و Q21 (توصيل 3 وحدات op-amp أساسية ببعض).",
    "givens": "أشكال 20 و 21؛ مطابقة لـ Lec `Op-Amp (2)` سلايدات 37–44 (`3000s/[(s+1000)(s+4000)]`)!",
    "steps": [
      {
        "heading": "1. اختيار الدايرة المناسبة للحمل (الجزء 20b)",
        "body": "لما الخرج لازم يغذي مقاومة حمل صغيرة ($1\\text{ k}\\Omega$)، اختار الدايرة اللي آخر مرحلة فيها هي **خرج op-amp** ($Z_{\\text{out}} \\approx 0$)، مش مقسم جهد RC passive من غير buffer!"
      }
    ],
    "selfCheck": {
      "question": "ليه توصيل حمل $1\\text{ k}\\Omega$ مباشرة على خرج RC passive بيبوظ الـ poles بتاعته؟",
      "answer": "عشان من غير op-amp output buffer، المقاومة $R_L = 1\\text{ k}\\Omega$ بتتوازى مع المرحلة الأخيرة، وده بيغير الـ gain وتردد الـ pole!"
    }
  },
  "10": {
    "title": "Sheet (Op-Amp) — صفحة 10: الأسئلة 22 و 23 (توصيل 3 وحدات ببعض)",
    "summary": "بيكمل Fig. 21، وبعدها Q22 (اختبار الـ loading وإيجاد $H(s)$ الكلية والـ poles/zeros و LHP stability لـ 3 وحدات متوصلة ببعض) و Q23 (استنتاج $H_V(s)$).",
    "givens": "أشكال 21 و 22 و 23.",
    "steps": [
      {
        "heading": "1. اتأكد من عزل الـ Op-Amp قبل ما تضرب البلوكات",
        "body": "في Q22، بص هل خرج كل وحدة طالع من op-amp (مفيش loading $\\implies H = H_1 H_2 H_3$) ولا من node RC passive (يبقى فيه loading)."
      }
    ],
    "selfCheck": {
      "question": "هل توصيل اتنين passive RC stages ورا بعض (من غير op-amps) ممكن يطلع RHP pole غير مستقر؟",
      "answer": "أبداً — دواير الـ passive RC بتطلع بس real negative poles في النص الشمال (LHP)!"
    }
  },
  "11": {
    "title": "Sheet (Op-Amp) — صفحة 11: الأسئلة 24 و 25 (Bode Gain ونوع الـ Filter)",
    "summary": "بتغطي Q24 و Q25: استنتاج $H_V(s)$، وإيجاد الـ DC gain $H_V(0)$ والـ infinite-frequency gain $H_V(\\infty)$، والـ cutoff frequency $\\omega_c$، وتحديد نوع الاستجابة ورسم الـ Bode magnitude plot.",
    "givens": "أشكال 24 و 25.",
    "steps": [
      {
        "heading": "1. حدد النوع من مقارنة $H_V(0)$ مع $H_V(\\infty)$",
        "body": "قارن الـ DC gain مع الـ HF gain: لو $K_{\\text{DC}} > K_{\\infty}$ يبقى شغال low-pass / lag shelving filter؛ ولو $K_{\\infty} > K_{\\text{DC}}$ يبقى high-pass / lead."
      }
    ],
    "selfCheck": {
      "question": "إيه الـ high-frequency asymptote لفلتر معادلته $H_V(s) = -\\frac{R_2 C s + 1}{R_1 C s + 1}$؟",
      "answer": "ده **shelving filter**: الـ DC gain بـ $-1$ ($0\\text{ dB}$) والـ HF gain بيثبت عند $-R_2/R_1$ بدل ما ينزل لـ $0$!"
    }
  },
  "12": {
    "title": "Sheet (Op-Amp) — صفحة 12: الأسئلة 26 و 27 و 28 (LPF و Active BPF)",
    "summary": "فيها Q26 (DC gain و HF gain و cutoff و Bode plot) و Q27–Q28 (تحليل وتصميم active op-amp band-pass filter).",
    "givens": "أشكال 26 و 27 و 28.",
    "steps": [
      {
        "heading": "1. حلل أو طابق الصورة القياسية للـ 2nd-Order BPF",
        "body": "طلع الـ center frequency $\\omega_0$ والـ bandwidth $BW = \\omega_2 - \\omega_1$، أو الـ real poles $-1/(R_1C_1), -1/(R_2C_2)$ حسب توبولوجي الدايرة."
      }
    ],
    "selfCheck": {
      "question": "ليه الـ op-amp RC BPF بتطلع بس real negative poles إلا لو استخدمنا positive/Sallen-Key feedback حوالين أكتر من مكثف؟",
      "answer": "عشان كل مرحلة 1st-order inverting RC معزولة بتدي pole حقيقي واحد بس عند $-1/(RC)$."
    }
  },
  "13": {
    "title": "Sheet (Op-Amp) — صفحة 13: الأسئلة 29 و 30 (Active Bandstop / Notch)",
    "summary": "فيها Q29 (active band-stop / notch filter transfer function واختيار الـ cutoffs — نسخة مباشرة من Lec `Op-Amp (2)` سلايدات 30–36!) و Q30 ($H_V(s)$ الكلية والاستجابة الـ sinusoidal).",
    "givens": "أشكال 29 و 30 (بتكمل في صفحة 14).",
    "steps": [
      {
        "heading": "1. حدد عناصر الـ Parallel HPF ($\\omega_1$) والـ LPF ($\\omega_2$)",
        "body": "اختار $\\omega_1 > \\omega_2$ عشان الـ summing op-amp يعدي الـ DC ($\\omega < \\omega_2$) والـ HF ($\\omega > \\omega_1$) ويكتم المنطقة اللي بينهم $[\\omega_2, \\omega_1]$."
      }
    ],
    "selfCheck": {
      "question": "في توبولوجي الـ band-stop المكون من parallel LPF + HPF + summer، ليه لازم تردد الـ HPF $\\omega_1$ يكون أعلى من تردد الـ LPF $\\omega_2$؟",
      "answer": "لو $\\omega_1 < \\omega_2$، الـ passbands بتاعتهم هتتداخل مع بعض وتعمل all-pass بدل stopband!"
    }
  },
  "14": {
    "title": "Sheet (Op-Amp) — صفحة 14: سؤال 30(b) (تكملة شكل 30)",
    "summary": "آخر صفحة في Sheet Op-Amp فيها شكل 30 والجزء 30(b): احسب قيمة الـ amplitude والـ phase الدقيقة في الـ sinusoidal steady-state عند 3 ترددات اختبار وقارنها بتقدير الـ asymptotic Bode.",
    "givens": "دايرة الـ active filter في شكل 30 متغذية بـ 3 ترددات sinusoidal.",
    "steps": [
      {
        "heading": "1. قارن تقدير الـ Asymptotic Bode مع القيمة الدقيقة للـ Phasor",
        "body": "احسب $|H_V(j\\omega)|$ بالـ dB ($10^{\\text{dB}/20}$) مقابل القسمة المركبة الدقيقة عند الترددات الواطية، والـ corner (أكبر فرق $-3\\text{ dB}$ على خطوط الـ Bode!)، والترددات العالية."
      }
    ],
    "watchOuts": [
      "**تذكير:** من الـ 30 سؤال في `Sheet- OP-AMP.pdf`، الأسئلة **1 و 3 و 4(a) و 5(a–c)** محلولة في `sec-opamp`، والأسئلة **6–30** متغطية بأمثلة شبهها مباشرة في `sec-filters` و `lec-opamp1` / `lec-opamp2`!"
    ],
    "selfCheck": {
      "question": "عند 1st-order real corner frequency $\\omega = \\omega_c$، خط الـ Bode المستقيم بيفرق كام dB عن المنحنى الدقيق؟",
      "answer": "بيفرق بمقدار $3.01\\text{ dB}$ ($20\\log_{10}(1/\\sqrt{2})$ في الـ LPF/HPF)!"
    }
  }
};
