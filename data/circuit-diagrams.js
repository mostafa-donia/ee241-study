window.STUDY_APP_DIAGRAMS = (function () {
  const S = 'stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const A = 'stroke="var(--accent)" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const G = 'stroke="var(--green)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const T = 'fill="currentColor" font-family="Segoe UI, Arial, sans-serif" font-size="12"';
  const TB = 'fill="var(--accent)" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700"';
  const TG = 'fill="var(--green)" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700"';

  const svgs = {
    "cl-elements": {
      title: "Capacitor & Inductor — Sign Convention & DC Steady-State",
      titleAr: "الـ Capacitor والـ Inductor — إشارة التيار وحالة الـ DC Steady-State",
      svg: `<svg viewBox="0 0 640 165" width="100%" class="inline-circuit-svg">
        <!-- Capacitor -->
        <text x="150" y="22" text-anchor="middle" ${TB}>Capacitor (C) — Stores Electric Field</text>
        <line x1="40" y1="75" x2="132" y2="75" ${S}/><line x1="132" y1="48" x2="132" y2="102" ${A}/>
        <line x1="148" y1="48" x2="148" y2="102" ${A}/><line x1="148" y1="75" x2="240" y2="75" ${S}/>
        <path d="M 65 62 L 100 62 M 92 56 L 100 62 L 92 68" ${G}/>
        <text x="76" y="54" ${TG}>i(t)</text>
        <text x="115" y="96" ${TB}>+</text><text x="160" y="96" ${TB}>−</text>
        <text x="140" y="122" text-anchor="middle" ${T}>i = C · dv/dt   |   W = ½Cv²</text>
        <text x="140" y="144" text-anchor="middle" ${TG}>DC steady-state → Open Circuit (i = 0)</text>
        <!-- Divider -->
        <line x1="320" y1="15" x2="320" y2="150" stroke="var(--border)" stroke-dasharray="4 4"/>
        <!-- Inductor -->
        <text x="485" y="22" text-anchor="middle" ${TB}>Inductor (L) — Stores Magnetic Field</text>
        <line x1="365" y1="75" x2="425" y2="75" ${S}/>
        <path d="M 425 75 Q 438 45 450 75 Q 463 45 475 75 Q 488 45 500 75 Q 513 45 525 75" ${A}/>
        <line x1="525" y1="75" x2="585" y2="75" ${S}/>
        <path d="M 385 62 L 418 62 M 410 56 L 418 62 L 410 68" ${G}/>
        <text x="394" y="54" ${TG}>i(t)</text>
        <text x="430" y="96" ${TB}>+</text><text x="515" y="96" ${TB}>−</text>
        <text x="475" y="122" text-anchor="middle" ${T}>v = L · di/dt   |   W = ½Li²</text>
        <text x="475" y="144" text-anchor="middle" ${TG}>DC steady-state → Short Circuit (v = 0)</text>
      </svg>`
    },
    "s-domain": {
      title: "s-Domain Equivalent Models (Laplace Circuit Analysis)",
      titleAr: "تحويل العناصر للـ s-Domain (مع الـ Initial Conditions)",
      svg: `<svg viewBox="0 0 640 165" width="100%" class="inline-circuit-svg">
        <!-- R -->
        <text x="95" y="24" text-anchor="middle" ${TB}>Resistor</text>
        <polyline points="20,75 45,75 55,60 68,90 82,60 95,90 108,60 120,75 160,75" ${S}/>
        <text x="90" y="116" text-anchor="middle" ${T}>Z_R(s) = R</text>
        <text x="90" y="138" text-anchor="middle" ${TG}>No initial condition</text>
        <!-- L -->
        <text x="315" y="24" text-anchor="middle" ${TB}>Inductor + IC</text>
        <line x1="200" y1="75" x2="232" y2="75" ${S}/>
        <path d="M 232 75 Q 242 50 252 75 Q 262 50 272 75 Q 282 50 292 75" ${A}/>
        <line x1="292" y1="75" x2="325" y2="75" ${S}/>
        <circle cx="345" cy="75" r="18" ${G}/>
        <text x="336" y="79" ${TG}>− +</text>
        <line x1="363" y1="75" x2="405" y2="75" ${S}/>
        <text x="262" y="110" text-anchor="middle" ${T}>sL</text>
        <text x="345" y="110" text-anchor="middle" ${TG}>L·i(0⁻)</text>
        <text x="305" y="138" text-anchor="middle" ${T}>Series source opposes drop</text>
        <!-- C -->
        <text x="530" y="24" text-anchor="middle" ${TB}>Capacitor + IC</text>
        <line x1="440" y1="75" x2="482" y2="75" ${S}/>
        <line x1="482" y1="53" x2="482" y2="97" ${A}/>
        <line x1="496" y1="53" x2="496" y2="97" ${A}/>
        <line x1="496" y1="75" x2="528" y2="75" ${S}/>
        <circle cx="548" cy="75" r="18" ${G}/>
        <text x="539" y="79" ${TG}>+ −</text>
        <line x1="566" y1="75" x2="610" y2="75" ${S}/>
        <text x="489" y="110" text-anchor="middle" ${T}>1 / (sC)</text>
        <text x="548" y="110" text-anchor="middle" ${TG}>v(0⁻) / s</text>
        <text x="530" y="138" text-anchor="middle" ${T}>Series voltage source</text>
      </svg>`
    },
    "filters-bode": {
      title: "Passive 1st-Order RC Filters & −3 dB Cutoff Frequency",
      titleAr: "الـ RC Low-Pass و High-Pass وتردد القطع −3 dB",
      svg: `<svg viewBox="0 0 640 165" width="100%" class="inline-circuit-svg">
        <!-- LPF -->
        <text x="150" y="22" text-anchor="middle" ${TB}>Low-Pass (LPF): ω_c = 1/(RC)</text>
        <polyline points="40,58 75,58 84,46 95,70 107,46 119,70 130,46 140,58 210,58" ${A}/>
        <text x="108" y="40" text-anchor="middle" ${T}>R</text>
        <line x1="175" y1="58" x2="175" y2="88" ${S}/>
        <line x1="157" y1="88" x2="193" y2="88" ${A}/><line x1="157" y1="98" x2="193" y2="98" ${A}/>
        <line x1="175" y1="98" x2="175" y2="128" ${S}/>
        <line x1="40" y1="128" x2="210" y2="128" ${S}/>
        <text x="35" y="96" text-anchor="middle" ${T}>V_in</text>
        <text x="225" y="96" ${TG}>V_out</text>
        <text x="148" y="114" ${T}>C</text>
        <text x="125" y="150" text-anchor="middle" ${TG}>Passes LOW ω, blocks HIGH ω</text>
        <!-- Divider -->
        <line x1="315" y1="15" x2="315" y2="152" stroke="var(--border)" stroke-dasharray="4 4"/>
        <!-- HPF -->
        <text x="480" y="22" text-anchor="middle" ${TB}>High-Pass (HPF): ω_c = 1/(RC)</text>
        <line x1="365" y1="58" x2="418" y2="58" ${S}/>
        <line x1="418" y1="40" x2="418" y2="76" ${A}/><line x1="428" y1="40" x2="428" y2="76" ${A}/>
        <line x1="428" y1="58" x2="535" y2="58" ${S}/>
        <text x="423" y="34" text-anchor="middle" ${T}>C</text>
        <polyline points="495,58 495,72 483,80 507,90 483,100 507,110 495,118 495,128" ${A}/>
        <line x1="365" y1="128" x2="535" y2="128" ${S}/>
        <text x="358" y="96" text-anchor="middle" ${T}>V_in</text>
        <text x="550" y="96" ${TG}>V_out</text>
        <text x="470" y="96" ${T}>R</text>
        <text x="460" y="150" text-anchor="middle" ${TG}>Passes HIGH ω, blocks DC</text>
      </svg>`
    },
    "opamp": {
      title: "Ideal Op-Amp Golden Rules (Inverting vs. Non-Inverting)",
      titleAr: "الـ Ideal Op-Amp — القاعدتين الذهبيتين (Inverting و Non-Inverting)",
      svg: `<svg viewBox="0 0 640 175" width="100%" class="inline-circuit-svg">
        <!-- Inverting -->
        <text x="155" y="22" text-anchor="middle" ${TB}>Inverting: Av = −R_f / R_in</text>
        <polygon points="120,65 120,125 188,95" ${A}/>
        <text x="128" y="84" ${T}>−</text><text x="128" y="116" ${T}>+</text>
        <line x1="30" y1="80" x2="52" y2="80" ${S}/>
        <polyline points="52,80 58,70 66,90 74,70 82,90 90,80 120,80" ${S}/>
        <text x="72" y="65" text-anchor="middle" ${T}>R_in</text>
        <polyline points="105,80 105,40 135,40 142,30 150,50 158,30 166,50 174,40 205,40 205,95" ${G}/>
        <text x="155" y="27" text-anchor="middle" font-size="11" fill="var(--green)">R_f</text>
        <line x1="188" y1="95" x2="235" y2="95" ${S}/>
        <text x="242" y="99" ${TG}>V_out</text>
        <line x1="95" y1="110" x2="120" y2="110" ${S}/><line x1="95" y1="110" x2="95" y2="132" ${S}/>
        <line x1="85" y1="132" x2="105" y2="132" ${S}/><line x1="89" y1="137" x2="101" y2="137" ${S}/>
        <text x="155" y="160" text-anchor="middle" ${TG}>Virtual Short: v+ = v−   |   i+ = i− = 0</text>
        <!-- Divider -->
        <line x1="320" y1="15" x2="320" y2="160" stroke="var(--border)" stroke-dasharray="4 4"/>
        <!-- Non-Inverting -->
        <text x="480" y="22" text-anchor="middle" ${TB}>Non-Inverting: Av = 1 + R_f / R_1</text>
        <polygon points="445,65 445,125 513,95" ${A}/>
        <text x="453" y="84" ${T}>−</text><text x="453" y="116" ${T}>+</text>
        <line x1="355" y1="110" x2="445" y2="110" ${S}/>
        <text x="350" y="102" ${T}>V_in</text>
        <polyline points="430,80 430,42 458,42 465,32 473,52 481,32 489,52 497,42 530,42 530,95" ${G}/>
        <text x="480" y="28" text-anchor="middle" font-size="11" fill="var(--green)">R_f</text>
        <polyline points="430,80 398,80 398,95 388,101 408,109 388,117 408,125 398,131 398,142" ${S}/>
        <line x1="388" y1="142" x2="408" y2="142" ${S}/>
        <text x="374" y="118" ${T}>R_1</text>
        <line x1="513" y1="95" x2="565" y2="95" ${S}/>
        <text x="572" y="99" ${TG}>V_out</text>
        <text x="485" y="160" text-anchor="middle" ${TG}>No phase flip (Gain ≥ 1)</text>
      </svg>`
    },
    "state-space": {
      title: "State-Space Model — Standard Form & Block Diagram",
      titleAr: "نموذج الـ State-Space — المعادلتين الأساسيتين والمخطط",
      svg: `<svg viewBox="0 0 640 160" width="100%" class="inline-circuit-svg">
        <text x="320" y="24" text-anchor="middle" ${TB}>ẋ = A·x + B·u        |        y = C·x + D·u</text>
        <rect x="45" y="65" width="70" height="40" rx="6" ${S}/><text x="80" y="89" text-anchor="middle" ${T}>u(t)</text>
        <line x1="115" y1="85" x2="155" y2="85" ${A}/>
        <rect x="155" y="65" width="55" height="40" rx="6" ${G}/><text x="182" y="89" text-anchor="middle" ${TG}>B</text>
        <line x1="210" y1="85" x2="248" y2="85" ${A}/>
        <circle cx="266" cy="85" r="18" ${S}/><text x="266" y="89" text-anchor="middle" ${TB}>Σ</text>
        <line x1="284" y1="85" x2="320" y2="85" ${A}/>
        <rect x="320" y="65" width="65" height="40" rx="6" ${A}/><text x="352" y="89" text-anchor="middle" ${TB}>∫ (1/s)</text>
        <line x1="385" y1="85" x2="435" y2="85" ${A}/>
        <text x="410" y="75" text-anchor="middle" ${TG}>x(t)</text>
        <rect x="435" y="65" width="55" height="40" rx="6" ${G}/><text x="462" y="89" text-anchor="middle" ${TG}>C</text>
        <line x1="490" y1="85" x2="530" y2="85" ${A}/>
        <rect x="530" y="65" width="65" height="40" rx="6" ${S}/><text x="562" y="89" text-anchor="middle" ${T}>y(t)</text>
        <!-- Feedback A -->
        <polyline points="410,85 410,132 365,132" ${S}/>
        <rect x="305" y="114" width="60" height="36" rx="6" ${G}/><text x="335" y="136" text-anchor="middle" ${TG}>A</text>
        <polyline points="305,132 266,132 266,103" ${S}/>
        <text x="300" y="74" text-anchor="middle" ${T}>ẋ</text>
      </svg>`
    },
    "twoport": {
      title: "Two-Port Network Standard Sign Convention (Both Currents INWARD!)",
      titleAr: "الـ Two-Port Network — قاعدة الإشارات (I₁ و I₂ داخلين لجوه!)",
      svg: `<svg viewBox="0 0 640 165" width="100%" class="inline-circuit-svg">
        <rect x="200" y="42" width="240" height="86" rx="10" ${A}/>
        <text x="320" y="80" text-anchor="middle" ${TB}>Linear Two-Port</text>
        <text x="320" y="100" text-anchor="middle" ${T}>(z, y, h, g, ABCD, t)</text>
        <!-- Port 1 -->
        <line x1="90" y1="62" x2="200" y2="62" ${S}/><line x1="90" y1="108" x2="200" y2="108" ${S}/>
        <circle cx="90" cy="62" r="4" fill="var(--accent)"/><circle cx="90" cy="108" r="4" fill="var(--accent)"/>
        <path d="M 122 50 L 165 50 M 157 44 L 165 50 L 157 56" ${G}/>
        <text x="142" y="43" text-anchor="middle" ${TG}>I₁ →</text>
        <text x="72" y="66" ${TB}>+</text><text x="72" y="90" ${T}>V₁</text><text x="72" y="114" ${TB}>−</text>
        <!-- Port 2 -->
        <line x1="440" y1="62" x2="550" y2="62" ${S}/><line x1="440" y1="108" x2="550" y2="108" ${S}/>
        <circle cx="550" cy="62" r="4" fill="var(--accent)"/><circle cx="550" cy="108" r="4" fill="var(--accent)"/>
        <path d="M 518 50 L 475 50 M 483 44 L 475 50 L 483 56" ${G}/>
        <text x="498" y="43" text-anchor="middle" ${TG}>← I₂</text>
        <text x="562" y="66" ${TB}>+</text><text x="560" y="90" ${T}>V₂</text><text x="562" y="114" ${TB}>−</text>
        <text x="320" y="150" text-anchor="middle" ${TG}>z-param: Open Circuit (I=0)   |   y-param: Short Circuit (V=0)   |   ABCD uses −I₂</text>
      </svg>`
    }
  };

  function getForUnit(unitId) {
    if (unitId === "sec1" || unitId === "sheet1") return svgs["cl-elements"];
    if (unitId === "sec2" || unitId === "sec3" || unitId === "sheet2") return svgs["s-domain"];
    if (unitId === "sec4" || unitId === "sec-freq") return svgs["filters-bode"];
    if (unitId === "sec-filters" || unitId === "sec-opamp" || unitId === "sheet-opamp" || unitId === "sec-activefilters") return svgs["opamp"];
    if (unitId === "sec7" || unitId === "sheet4") return svgs["state-space"];
    if (unitId === "lec-ch5" || unitId === "lec-ch5-p2" || unitId === "sheet-ch5" || unitId === "ans-ch5") return svgs["twoport"];
    return null;
  }

  return { svgs, getForUnit };
})();
