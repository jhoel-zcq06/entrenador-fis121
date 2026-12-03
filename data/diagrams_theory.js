(function () {
  const r = String.raw;
  window.FIS121_DIAGRAMS = window.FIS121_DIAGRAMS || { theory: {}, exercises: {}, solutions: {} };

  const T = window.FIS121_DIAGRAMS.theory;

  // ==================== SECCIÓN 1: CERTAMEN 1 ====================
  T['c1-coulomb'] = {
    caption: r`Izquierda: definición vectorial de $\vec{r}_{1\to 2} = \vec{r}_2 - \vec{r}_1$ y $\hat{r}_{1\to 2}$. Derecha: signos opuestos se atraen, iguales se repelen.`,
    svg: `<svg viewBox="0 0 460 155" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Esquema Ley de Coulomb">
      <!-- Left: Vector setup -->
      <line x1="25" y1="130" x2="215" y2="130" stroke="currentColor" stroke-width="1.1" opacity="0.45" marker-end="url(#m-curr)"/>
      <line x1="35" y1="140" x2="35" y2="18" stroke="currentColor" stroke-width="1.1" opacity="0.45" marker-end="url(#m-curr)"/>
      <text x="206" y="144" font-size="10" fill="currentColor">x</text>
      <text x="22" y="25" font-size="10" fill="currentColor">y</text>
      <line x1="35" y1="130" x2="82" y2="95" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#m-curr)"/>
      <line x1="35" y1="130" x2="164" y2="52" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#m-curr)"/>
      <line x1="88" y1="90" x2="160" y2="55" stroke="#0ea5e9" stroke-width="2" marker-end="url(#m-sky)"/>
      <line x1="168" y1="50" x2="208" y2="31" stroke="#ef4444" stroke-width="2.2" marker-end="url(#m-red)"/>
      <circle cx="85" cy="92" r="9" fill="#ef4444"/><text x="81" y="96" font-size="11" font-weight="700" fill="#fff">+</text>
      <circle cx="166" cy="51" r="9" fill="#ef4444"/><text x="162" y="55" font-size="11" font-weight="700" fill="#fff">+</text>
      <text x="68" y="114" font-size="10" font-weight="600" fill="#ef4444">q₁</text>
      <text x="162" y="74" font-size="10" font-weight="600" fill="#ef4444">q₂</text>
      <text x="106" y="65" font-size="10" font-weight="700" fill="#0ea5e9">r₁→₂ , r̂₁→₂</text>
      <text x="174" y="25" font-size="10" font-weight="700" fill="#ef4444">F₁→₂</text>
      <!-- Divider -->
      <line x1="235" y1="18" x2="235" y2="140" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <!-- Right: Attraction vs Repulsion -->
      <text x="290" y="24" font-size="10" font-weight="700" fill="currentColor">Repulsión (q₁q₂ &gt; 0)</text>
      <line x1="295" y1="52" x2="260" y2="52" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <line x1="395" y1="52" x2="430" y2="52" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <circle cx="305" cy="52" r="9" fill="#ef4444"/><text x="301" y="56" font-size="11" font-weight="700" fill="#fff">+</text>
      <circle cx="385" cy="52" r="9" fill="#ef4444"/><text x="381" y="56" font-size="11" font-weight="700" fill="#fff">+</text>
      <text x="290" y="92" font-size="10" font-weight="700" fill="currentColor">Atracción (q₁q₂ &lt; 0)</text>
      <line x1="315" y1="118" x2="342" y2="118" stroke="#10b981" stroke-width="2" marker-end="url(#m-green)"/>
      <line x1="375" y1="118" x2="348" y2="118" stroke="#10b981" stroke-width="2" marker-end="url(#m-green)"/>
      <circle cx="305" cy="118" r="9" fill="#ef4444"/><text x="301" y="122" font-size="11" font-weight="700" fill="#fff">+</text>
      <circle cx="385" cy="118" r="9" fill="#3b82f6"/><text x="382" y="122" font-size="12" font-weight="700" fill="#fff">−</text>
    </svg>`
  };

  T['c1-campo-puntual'] = {
    caption: r`Las líneas de $\vec{E}$ salen de cargas positivas y entran a negativas. Sobre $q>0$, $\vec{F}\parallel\vec{E}$; sobre $q<0$, $\vec{F}$ es antiparalela a $\vec{E}$.`,
    svg: `<svg viewBox="0 0 460 150" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Líneas de campo eléctrico y fuerza">
      <!-- +Q radial out -->
      <circle cx="80" cy="75" r="11" fill="#ef4444"/><text x="76" y="79" font-size="12" font-weight="700" fill="#fff">+</text>
      <line x1="94" y1="75" x2="128" y2="75" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <line x1="66" y1="75" x2="32" y2="75" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <line x1="80" y1="61" x2="80" y2="27" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <line x1="80" y1="89" x2="80" y2="123" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <line x1="90" y1="65" x2="114" y2="41" stroke="#0ea5e9" stroke-width="1.4" marker-end="url(#m-sky)"/>
      <line x1="70" y1="85" x2="46" y2="109" stroke="#0ea5e9" stroke-width="1.4" marker-end="url(#m-sky)"/>
      <line x1="70" y1="65" x2="46" y2="41" stroke="#0ea5e9" stroke-width="1.4" marker-end="url(#m-sky)"/>
      <line x1="90" y1="85" x2="114" y2="109" stroke="#0ea5e9" stroke-width="1.4" marker-end="url(#m-sky)"/>
      <text x="52" y="142" font-size="10" font-weight="600" fill="#ef4444">Q &gt; 0 (saliente)</text>
      <!-- -Q radial in -->
      <circle cx="215" cy="75" r="11" fill="#3b82f6"/><text x="211" y="79" font-size="13" font-weight="700" fill="#fff">−</text>
      <line x1="263" y1="75" x2="230" y2="75" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <line x1="167" y1="75" x2="200" y2="75" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <line x1="215" y1="27" x2="215" y2="60" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <line x1="215" y1="123" x2="215" y2="90" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <line x1="249" y1="41" x2="226" y2="64" stroke="#0ea5e9" stroke-width="1.4" marker-end="url(#m-sky)"/>
      <line x1="181" y1="109" x2="204" y2="86" stroke="#0ea5e9" stroke-width="1.4" marker-end="url(#m-sky)"/>
      <line x1="181" y1="41" x2="204" y2="64" stroke="#0ea5e9" stroke-width="1.4" marker-end="url(#m-sky)"/>
      <line x1="249" y1="109" x2="226" y2="86" stroke="#0ea5e9" stroke-width="1.4" marker-end="url(#m-sky)"/>
      <text x="184" y="142" font-size="10" font-weight="600" fill="#3b82f6">Q &lt; 0 (entrante)</text>
      <!-- Right: F = qE -->
      <line x1="286" y1="15" x2="286" y2="138" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <line x1="305" y1="30" x2="438" y2="30" stroke="#0ea5e9" stroke-width="1.4" opacity="0.55" marker-end="url(#m-sky)"/>
      <line x1="305" y1="75" x2="438" y2="75" stroke="#0ea5e9" stroke-width="1.4" opacity="0.55" marker-end="url(#m-sky)"/>
      <line x1="305" y1="120" x2="438" y2="120" stroke="#0ea5e9" stroke-width="1.4" opacity="0.55" marker-end="url(#m-sky)"/>
      <text x="418" y="22" font-size="10" font-weight="700" fill="#0ea5e9">E</text>
      <circle cx="348" cy="52" r="8" fill="#ef4444"/><text x="344" y="56" font-size="11" font-weight="700" fill="#fff">+</text>
      <line x1="357" y1="52" x2="405" y2="52" stroke="#ef4444" stroke-width="2.2" marker-end="url(#m-red)"/>
      <text x="364" y="45" font-size="9.5" font-weight="700" fill="#ef4444">F = +|q|E</text>
      <circle cx="390" cy="98" r="8" fill="#3b82f6"/><text x="387" y="102" font-size="11" font-weight="700" fill="#fff">−</text>
      <line x1="381" y1="98" x2="332" y2="98" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#m-amber)"/>
      <text x="325" y="91" font-size="9.5" font-weight="700" fill="#f59e0b">F = −|q|E</text>
    </svg>`
  };

  T['c1-campo-continuo'] = {
    caption: r`Descomposición en elementos $dq$: trazamos $\vec{r} = \vec{r}_P - \vec{r}_{dq}$ en base cartesiana fija e integramos $d\vec{E}$ sobre toda la geometría.`,
    svg: `<svg viewBox="0 0 460 155" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Integración de distribuciones continuas">
      <!-- 1D Rod -->
      <rect x="28" y="108" width="125" height="10" rx="3" fill="#0ea5e9" fill-opacity="0.25" stroke="#0ea5e9" stroke-width="1.5"/>
      <rect x="78" y="106" width="12" height="14" fill="#ef4444"/>
      <text x="72" y="135" font-size="9.5" font-weight="700" fill="#ef4444">dq = λdx</text>
      <circle cx="132" cy="44" r="4" fill="#f59e0b"/>
      <line x1="84" y1="106" x2="129" y2="48" stroke="#0ea5e9" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#m-sky)"/>
      <line x1="132" y1="44" x2="160" y2="14" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <text x="114" y="42" font-size="10" font-weight="700" fill="#f59e0b">P</text>
      <text x="90" y="72" font-size="10" font-weight="700" fill="#0ea5e9">r</text>
      <text x="155" y="34" font-size="10" font-weight="700" fill="#ef4444">dE</text>
      <text x="44" y="150" font-size="9.5" opacity="0.8" fill="currentColor">1D: Línea (dq = λ dl)</text>
      <!-- 2D Ring/Disk -->
      <line x1="195" y1="15" x2="195" y2="145" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <ellipse cx="320" cy="110" rx="75" ry="22" fill="#0ea5e9" fill-opacity="0.16" stroke="#0ea5e9" stroke-width="1.8"/>
      <ellipse cx="320" cy="110" rx="45" ry="13" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 2"/>
      <line x1="320" y1="136" x2="320" y2="16" stroke="currentColor" stroke-width="1.1" opacity="0.5" marker-end="url(#m-curr)"/>
      <text x="326" y="23" font-size="10" fill="currentColor">z</text>
      <circle cx="364" cy="112" r="4.5" fill="#ef4444"/>
      <circle cx="320" cy="42" r="4" fill="#f59e0b"/>
      <line x1="362" y1="109" x2="323" y2="46" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <line x1="320" y1="42" x2="320" y2="18" stroke="#10b981" stroke-width="2.2" marker-end="url(#m-green)"/>
      <text x="352" y="78" font-size="10" font-weight="700" fill="#0ea5e9">r = √(r'²+d²)</text>
      <text x="275" y="42" font-size="10" font-weight="700" fill="#10b981">E neto (ẑ)</text>
      <text x="370" y="118" font-size="9.5" font-weight="700" fill="#ef4444">dq = σ r dr dφ</text>
      <text x="260" y="150" font-size="9.5" opacity="0.8" fill="currentColor">2D: Disco / Anillo (simetría cancela x, y)</text>
    </svg>`
  };

  T['c1-gauss-simetria'] = {
    caption: r`Las tres superficies gaussianas (en verde punteado) donde $\vec{E}\parallel d\vec{A}$ con $|\vec{E}|$ constante: esfera ($4\pi r^2$), cilindro coaxial ($2\pi r L$) y caja perpendicular ($2A$).`,
    svg: `<svg viewBox="0 0 470 155" class="w-full max-w-xl mx-auto text-slate-700 dark:text-slate-200" aria-label="Tres simetrías de la Ley de Gauss">
      <!-- Spherical -->
      <circle cx="72" cy="70" r="22" fill="#0ea5e9" fill-opacity="0.3" stroke="#0ea5e9" stroke-width="1.6"/>
      <circle cx="72" cy="70" r="44" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="72" y1="70" x2="116" y2="70" stroke="#10b981" stroke-width="1.2"/>
      <line x1="116" y1="70" x2="136" y2="70" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m-red)"/>
      <text x="90" y="64" font-size="9.5" fill="#10b981">r</text>
      <text x="122" y="62" font-size="9.5" font-weight="700" fill="#ef4444">E, dA</text>
      <text x="28" y="132" font-size="10" font-weight="700" fill="currentColor">1. Esférica</text>
      <text x="24" y="146" font-size="9.5" fill="#10b981">Φ = E · 4πr²</text>
      <!-- Cylindrical -->
      <rect x="218" y="22" width="14" height="92" rx="4" fill="#0ea5e9" fill-opacity="0.35" stroke="#0ea5e9" stroke-width="1.5"/>
      <ellipse cx="225" cy="38" rx="34" ry="8" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
      <ellipse cx="225" cy="96" rx="34" ry="8" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
      <line x1="191" y1="38" x2="191" y2="96" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
      <line x1="259" y1="38" x2="259" y2="96" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
      <line x1="259" y1="68" x2="282" y2="68" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m-red)"/>
      <text x="268" y="60" font-size="9.5" font-weight="700" fill="#ef4444">E</text>
      <text x="176" y="72" font-size="9.5" fill="#10b981">L</text>
      <text x="184" y="132" font-size="10" font-weight="700" fill="currentColor">2. Cilíndrica</text>
      <text x="180" y="146" font-size="9.5" fill="#10b981">Φ = E · 2πrL</text>
      <!-- Planar -->
      <polygon points="376,22 406,36 406,112 376,98" fill="#0ea5e9" fill-opacity="0.28" stroke="#0ea5e9" stroke-width="1.6"/>
      <rect x="342" y="54" width="96" height="28" rx="4" fill="none" stroke="#10b981" stroke-width="1.7" stroke-dasharray="4 3"/>
      <line x1="342" y1="68" x2="318" y2="68" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m-red)"/>
      <line x1="438" y1="68" x2="462" y2="68" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m-red)"/>
      <text x="317" y="59" font-size="9.5" font-weight="700" fill="#ef4444">E</text>
      <text x="448" y="59" font-size="9.5" font-weight="700" fill="#ef4444">E</text>
      <text x="355" y="132" font-size="10" font-weight="700" fill="currentColor">3. Planar</text>
      <text x="350" y="146" font-size="9.5" fill="#10b981">Φ = E · 2A</text>
    </svg>`
  };

  T['c1-gauss-conductores'] = {
    caption: r`En el espesor metálico $\vec{E}=\vec{0}$ (superficie gaussiana verde), forzando $q_{\text{int}} = -Q_{\text{cav}}$ y por conservación $q_{\text{ext}} = Q_c + Q_{\text{cav}}$.`,
    svg: `<svg viewBox="0 0 420 170" class="w-full max-w-md mx-auto text-slate-700 dark:text-slate-200" aria-label="Conductor hueco en equilibrio electrostático">
      <circle cx="135" cy="85" r="72" fill="#64748b" fill-opacity="0.28" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="135" cy="85" r="56" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5 3"/>
      <circle cx="135" cy="85" r="40" fill="#ffffff" class="dark:fill-slate-900" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="135" cy="85" r="10" fill="#ef4444"/><text x="128" y="89" font-size="10" font-weight="700" fill="#fff">+Q</text>
      <!-- induced signs -->
      <text x="131" y="53" font-size="10" font-weight="700" fill="#3b82f6">−</text>
      <text x="131" y="124" font-size="10" font-weight="700" fill="#3b82f6">−</text>
      <text x="98" y="89" font-size="10" font-weight="700" fill="#3b82f6">−</text>
      <text x="165" y="89" font-size="10" font-weight="700" fill="#3b82f6">−</text>
      <text x="131" y="10" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <text x="131" y="167" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <text x="53" y="89" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <text x="210" y="89" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <!-- Callouts -->
      <line x1="175" y1="68" x2="232" y2="38" stroke="#3b82f6" stroke-width="1.2"/>
      <text x="236" y="42" font-size="10.5" font-weight="700" fill="#3b82f6">Cara interna: q_int = −Q</text>
      <line x1="191" y1="85" x2="232" y2="85" stroke="#10b981" stroke-width="1.2"/>
      <text x="236" y="83" font-size="10.5" font-weight="700" fill="#10b981">Dentro del metal:</text>
      <text x="236" y="97" font-size="10" fill="#10b981">E = 0 ⇒ Q_enc = 0</text>
      <line x1="201" y1="115" x2="232" y2="132" stroke="#ef4444" stroke-width="1.2"/>
      <text x="236" y="136" font-size="10.5" font-weight="700" fill="#ef4444">Cara externa: q_ext = Q_c + Q</text>
    </svg>`
  };

  // ==================== SECCIÓN 2: CERTAMEN 2 ====================
  T['c2-potencial'] = {
    caption: r`Como $\vec{E}$ es conservativo, el trabajo $W_{E,\,A\to B} = -q(V_B - V_A)$ es idéntico por la trayectoria 1 o la trayectoria 2.`,
    svg: `<svg viewBox="0 0 430 140" class="w-full max-w-md mx-auto text-slate-700 dark:text-slate-200" aria-label="Independencia de trayectoria del potencial eléctrico">
      <circle cx="52" cy="75" r="11" fill="#ef4444"/><text x="45" y="79" font-size="10" font-weight="700" fill="#fff">+Q</text>
      <circle cx="52" cy="75" r="46" fill="none" stroke="#0ea5e9" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.6"/>
      <circle cx="52" cy="75" r="102" fill="none" stroke="#0ea5e9" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.4"/>
      <circle cx="98" cy="75" r="5" fill="#10b981"/>
      <circle cx="154" cy="75" r="5" fill="#f59e0b"/>
      <path d="M 98 75 Q 126 20 154 75" fill="none" stroke="#10b981" stroke-width="2" marker-end="url(#m-green)"/>
      <path d="M 98 75 Q 126 128 154 75" fill="none" stroke="#f59e0b" stroke-width="2" marker-end="url(#m-amber)"/>
      <text x="90" y="96" font-size="10" font-weight="700" fill="#10b981">A (V_A)</text>
      <text x="150" y="96" font-size="10" font-weight="700" fill="#f59e0b">B (V_B)</text>
      <text x="112" y="34" font-size="9.5" fill="#10b981">Camino 1</text>
      <text x="112" y="122" font-size="9.5" fill="#f59e0b">Camino 2</text>
      <line x1="210" y1="16" x2="210" y2="128" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <text x="228" y="42" font-size="10.5" font-weight="700" fill="currentColor">Regla de signos rápida:</text>
      <text x="228" y="64" font-size="10" fill="#10b981">• W_campo = −q (V_B − V_A)</text>
      <text x="228" y="84" font-size="10" fill="#f59e0b">• W_ext (ΔK=0) = +q (V_B − V_A)</text>
      <text x="228" y="104" font-size="10" fill="#0ea5e9">• Energía: K_A + qV_A = K_B + qV_B</text>
    </svg>`
  };

  T['c2-campo-potencial'] = {
    caption: r`Las líneas de $\vec{E} = -\nabla V$ cruzan siempre **perpendicularmente** las superficies equipotenciales apuntando desde mayor a menor potencial.`,
    svg: `<svg viewBox="0 0 430 140" class="w-full max-w-md mx-auto text-slate-700 dark:text-slate-200" aria-label="Superficies equipotenciales y gradiente">
      <!-- Equipotential curves -->
      <path d="M 65 20 Q 82 70 65 125" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="5 3"/>
      <path d="M 135 20 Q 152 70 135 125" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="5 3"/>
      <path d="M 205 20 Q 222 70 205 125" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="45" y="16" font-size="10" font-weight="700" fill="#8b5cf6">V = 30 V</text>
      <text x="115" y="16" font-size="10" font-weight="700" fill="#8b5cf6">V = 20 V</text>
      <text x="185" y="16" font-size="10" font-weight="700" fill="#8b5cf6">V = 10 V</text>
      <!-- E field lines perpendicular -->
      <line x1="40" y1="45" x2="238" y2="45" stroke="#0ea5e9" stroke-width="2" marker-end="url(#m-sky)"/>
      <line x1="40" y1="75" x2="238" y2="75" stroke="#0ea5e9" stroke-width="2" marker-end="url(#m-sky)"/>
      <line x1="40" y1="105" x2="238" y2="105" stroke="#0ea5e9" stroke-width="2" marker-end="url(#m-sky)"/>
      <!-- right angle square -->
      <rect x="142" y="67" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1"/>
      <text x="242" y="79" font-size="11" font-weight="700" fill="#0ea5e9">E = −∇V</text>
      <text x="295" y="45" font-size="10" font-weight="600" fill="currentColor">• E ⊥ equipotenciales</text>
      <text x="295" y="66" font-size="10" fill="currentColor">• E apunta hacia V menor</text>
      <text x="295" y="88" font-size="10" fill="#10b981">• En metal (E=0):</text>
      <text x="303" y="104" font-size="10" fill="#10b981">V = constante</text>
    </svg>`
  };

  T['c2-capacitores'] = {
    caption: r`Un dieléctrico $\kappa$ polariza sus dipolos oponiéndose al campo externo ($E = E_0/\kappa$), aumentando $C = \kappa C_0$.`,
    svg: `<svg viewBox="0 0 460 150" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Capacitor con dieléctrico y asociaciones">
      <!-- Parallel plate capacitor with dielectric -->
      <rect x="35" y="24" width="10" height="102" fill="#ef4444"/>
      <rect x="165" y="24" width="10" height="102" fill="#3b82f6"/>
      <rect x="49" y="26" width="112" height="98" fill="#0ea5e9" fill-opacity="0.18" stroke="#0ea5e9" stroke-width="1.4" stroke-dasharray="4 2"/>
      <text x="36" y="18" font-size="10" font-weight="700" fill="#ef4444">+Q</text>
      <text x="163" y="18" font-size="10" font-weight="700" fill="#3b82f6">−Q</text>
      <!-- dipoles -->
      <ellipse cx="105" cy="48" rx="22" ry="9" fill="#ffffff" class="dark:fill-slate-900" stroke="#f59e0b" stroke-width="1.3"/>
      <text x="90" y="52" font-size="10" font-weight="700" fill="#3b82f6">−</text><text x="112" y="52" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <ellipse cx="105" cy="76" rx="22" ry="9" fill="#ffffff" class="dark:fill-slate-900" stroke="#f59e0b" stroke-width="1.3"/>
      <text x="90" y="80" font-size="10" font-weight="700" fill="#3b82f6">−</text><text x="112" y="80" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <ellipse cx="105" cy="104" rx="22" ry="9" fill="#ffffff" class="dark:fill-slate-900" stroke="#f59e0b" stroke-width="1.3"/>
      <text x="90" y="108" font-size="10" font-weight="700" fill="#3b82f6">−</text><text x="112" y="108" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <line x1="56" y1="138" x2="156" y2="138" stroke="currentColor" stroke-width="1.1" marker-start="url(#m-curr)" marker-end="url(#m-curr)"/>
      <text x="98" y="149" font-size="10" fill="currentColor">d (κ)</text>
      <!-- Right: Series vs Parallel -->
      <line x1="210" y1="16" x2="210" y2="140" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <text x="232" y="28" font-size="10.5" font-weight="700" fill="#0ea5e9">Serie (misma Q): 1/C_eq = 1/C₁ + 1/C₂</text>
      <line x1="232" y1="50" x2="275" y2="50" stroke="currentColor" stroke-width="1.6"/>
      <line x1="275" y1="40" x2="275" y2="60" stroke="#0ea5e9" stroke-width="2.5"/>
      <line x1="283" y1="40" x2="283" y2="60" stroke="#0ea5e9" stroke-width="2.5"/>
      <line x1="283" y1="50" x2="345" y2="50" stroke="currentColor" stroke-width="1.6"/>
      <line x1="345" y1="40" x2="345" y2="60" stroke="#0ea5e9" stroke-width="2.5"/>
      <line x1="353" y1="40" x2="353" y2="60" stroke="#0ea5e9" stroke-width="2.5"/>
      <line x1="353" y1="50" x2="400" y2="50" stroke="currentColor" stroke-width="1.6"/>
      <text x="232" y="88" font-size="10.5" font-weight="700" fill="#10b981">Paralelo (mismo ΔV): C_eq = C₁ + C₂</text>
      <line x1="232" y1="115" x2="265" y2="115" stroke="currentColor" stroke-width="1.6"/>
      <path d="M 265 115 L 265 98 L 308 98 M 316 98 L 365 98 L 365 115" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M 265 115 L 265 132 L 308 132 M 316 132 L 365 132 L 365 115" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="308" y1="90" x2="308" y2="106" stroke="#10b981" stroke-width="2.5"/><line x1="316" y1="90" x2="316" y2="106" stroke="#10b981" stroke-width="2.5"/>
      <line x1="308" y1="124" x2="308" y2="140" stroke="#10b981" stroke-width="2.5"/><line x1="316" y1="124" x2="316" y2="140" stroke="#10b981" stroke-width="2.5"/>
      <line x1="365" y1="115" x2="400" y2="115" stroke="currentColor" stroke-width="1.6"/>
    </svg>`
  };

  T['c2-circuitos-r'] = {
    caption: r`Izquierda: LCK en un nodo ($I_1 = I_2 + I_3$). Derecha: convención de signos de LVK al recorrer una malla (cruce de fuente y resistencia).`,
    svg: `<svg viewBox="0 0 460 150" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Leyes de Kirchhoff LCK y LVK">
      <!-- LCK Node -->
      <text x="58" y="20" font-size="10.5" font-weight="700" fill="#0ea5e9">LCK (Nodo)</text>
      <line x1="25" y1="78" x2="88" y2="78" stroke="#10b981" stroke-width="2.2" marker-end="url(#m-green)"/>
      <line x1="98" y1="78" x2="155" y2="42" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#m-amber)"/>
      <line x1="98" y1="78" x2="155" y2="114" stroke="#ef4444" stroke-width="2.2" marker-end="url(#m-red)"/>
      <circle cx="96" cy="78" r="6" fill="currentColor"/>
      <text x="38" y="69" font-size="10.5" font-weight="700" fill="#10b981">I₁</text>
      <text x="130" y="42" font-size="10.5" font-weight="700" fill="#f59e0b">I₂</text>
      <text x="130" y="122" font-size="10.5" font-weight="700" fill="#ef4444">I₃</text>
      <text x="45" y="138" font-size="10.5" font-weight="700" fill="currentColor">I₁ = I₂ + I₃</text>
      <!-- Divider -->
      <line x1="186" y1="16" x2="186" y2="140" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <!-- LVK Sign conventions -->
      <text x="230" y="20" font-size="10.5" font-weight="700" fill="#0ea5e9">LVK (Convención de recorrido)</text>
      <!-- Battery - to + -->
      <line x1="210" y1="54" x2="255" y2="54" stroke="currentColor" stroke-width="1.6"/>
      <line x1="255" y1="46" x2="255" y2="62" stroke="currentColor" stroke-width="3.2"/>
      <line x1="267" y1="38" x2="267" y2="70" stroke="#10b981" stroke-width="2.4"/>
      <line x1="267" y1="54" x2="310" y2="54" stroke="currentColor" stroke-width="1.6"/>
      <text x="244" y="43" font-size="10" fill="currentColor">−</text><text x="272" y="43" font-size="10" font-weight="700" fill="#10b981">+</text>
      <line x1="224" y1="74" x2="296" y2="74" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <text x="322" y="58" font-size="10.5" font-weight="700" fill="#10b981">ΔV = +ε</text>
      <!-- Resistor with current -->
      <line x1="210" y1="110" x2="236" y2="110" stroke="currentColor" stroke-width="1.6"/>
      <rect x="236" y="100" width="48" height="20" rx="4" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-width="1.6"/>
      <text x="255" y="114" font-size="10.5" font-weight="700" fill="#f59e0b">R</text>
      <line x1="284" y1="110" x2="310" y2="110" stroke="currentColor" stroke-width="1.6"/>
      <line x1="215" y1="95" x2="242" y2="95" stroke="#ef4444" stroke-width="1.6" marker-end="url(#m-red)"/>
      <text x="218" y="90" font-size="9.5" font-weight="700" fill="#ef4444">I →</text>
      <line x1="224" y1="132" x2="296" y2="132" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <text x="242" y="144" font-size="9" fill="#0ea5e9">recorrido</text>
      <text x="322" y="114" font-size="10.5" font-weight="700" fill="#ef4444">ΔV = −IR</text>
      <text x="322" y="130" font-size="9.5" opacity="0.8" fill="currentColor">(+IR si vas contra I)</text>
    </svg>`
  };

  T['c2-lorentz'] = {
    caption: r`Izquierda: trayectoria circular de radio $R = mv/(|q|B)$ cuando $\vec{v}\perp\vec{B}$. Derecha: selector de velocidades con $\vec{F}_E + \vec{F}_B = \vec{0} \Rightarrow v = E/B$.`,
    svg: `<svg viewBox="0 0 460 155" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Movimiento circular en campo magnético y selector">
      <!-- Circular motion -->
      <rect x="20" y="14" width="185" height="128" rx="10" fill="#0ea5e9" fill-opacity="0.08" stroke="#0ea5e9" stroke-width="1" stroke-dasharray="3 3"/>
      <text x="28" y="32" font-size="11" opacity="0.45" fill="#0ea5e9">⊗  ⊗  ⊗  ⊗  ⊗</text>
      <text x="28" y="132" font-size="11" opacity="0.45" fill="#0ea5e9">⊗  ⊗  ⊗  ⊗  ⊗</text>
      <circle cx="112" cy="78" r="42" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="6 3"/>
      <circle cx="112" cy="78" r="2.5" fill="currentColor"/>
      <circle cx="112" cy="120" r="7" fill="#ef4444"/><text x="108" y="124" font-size="10" font-weight="700" fill="#fff">+</text>
      <line x1="119" y1="120" x2="158" y2="120" stroke="#10b981" stroke-width="2" marker-end="url(#m-green)"/>
      <line x1="112" y1="112" x2="112" y2="82" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <text x="148" y="114" font-size="10" font-weight="700" fill="#10b981">v</text>
      <text x="118" y="96" font-size="10" font-weight="700" fill="#ef4444">F_B</text>
      <text x="72" y="75" font-size="10" font-weight="700" fill="currentColor">R = mv/qB</text>
      <text x="152" y="34" font-size="9.5" font-weight="700" fill="#0ea5e9">B (−k̂)</text>
      <!-- Velocity selector -->
      <line x1="226" y1="16" x2="226" y2="142" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <rect x="255" y="24" width="175" height="6" fill="#ef4444"/>
      <rect x="255" y="124" width="175" height="6" fill="#3b82f6"/>
      <text x="262" y="20" font-size="9.5" font-weight="700" fill="#ef4444">Placa + (E ↓)</text>
      <text x="342" y="144" font-size="9.5" font-weight="700" fill="#3b82f6">Placa −</text>
      <text x="268" y="54" font-size="11" opacity="0.4" fill="#0ea5e9">⊗   ⊗   ⊗   ⊗</text>
      <line x1="242" y1="77" x2="432" y2="77" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#m-green)"/>
      <circle cx="332" cy="77" r="7" fill="#ef4444"/><text x="328" y="81" font-size="10" font-weight="700" fill="#fff">+</text>
      <line x1="332" y1="69" x2="332" y2="40" stroke="#0ea5e9" stroke-width="2" marker-end="url(#m-sky)"/>
      <line x1="332" y1="85" x2="332" y2="114" stroke="#f59e0b" stroke-width="2" marker-end="url(#m-amber)"/>
      <text x="340" y="48" font-size="10" font-weight="700" fill="#0ea5e9">F_B = qvB</text>
      <text x="340" y="112" font-size="10" font-weight="700" fill="#f59e0b">F_E = qE</text>
      <text x="380" y="70" font-size="10" font-weight="700" fill="#10b981">v = E/B</text>
    </svg>`
  };

  T['c2-fuerza-corriente'] = {
    caption: r`Izquierda: cables con corriente en igual sentido se atraen; opuestos se repelen. Derecha: torque $\vec{\tau} = \vec{\mu}\times\vec{B}$ tiende a alinear $\vec{\mu} = NIA\hat{n}$ con $\vec{B}$.`,
    svg: `<svg viewBox="0 0 460 150" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Fuerza entre corrientes y torque magnético">
      <!-- Parallel wires -->
      <line x1="48" y1="125" x2="48" y2="25" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#m-sky)"/>
      <line x1="112" y1="125" x2="112" y2="25" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#m-sky)"/>
      <line x1="50" y1="75" x2="74" y2="75" stroke="#10b981" stroke-width="2" marker-end="url(#m-green)"/>
      <line x1="110" y1="75" x2="86" y2="75" stroke="#10b981" stroke-width="2" marker-end="url(#m-green)"/>
      <text x="32" y="34" font-size="10" font-weight="700" fill="#0ea5e9">I₁</text>
      <text x="118" y="34" font-size="10" font-weight="700" fill="#0ea5e9">I₂</text>
      <text x="45" y="142" font-size="9.5" font-weight="700" fill="#10b981">Igual sentido: Atraen</text>
      <!-- Antiparallel -->
      <line x1="176" y1="125" x2="176" y2="25" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#m-sky)"/>
      <line x1="224" y1="25" x2="224" y2="125" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#m-sky)"/>
      <line x1="174" y1="75" x2="152" y2="75" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <line x1="226" y1="75" x2="248" y2="75" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <text x="155" y="142" font-size="9.5" font-weight="700" fill="#ef4444">Opuestos: Repelen</text>
      <!-- Torque loop -->
      <line x1="268" y1="15" x2="268" y2="140" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <line x1="286" y1="75" x2="438" y2="75" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#m-sky)"/>
      <text x="424" y="68" font-size="10.5" font-weight="700" fill="#0ea5e9">B</text>
      <!-- tilted loop edge view -->
      <line x1="335" y1="115" x2="385" y2="35" stroke="#f59e0b" stroke-width="3.2"/>
      <circle cx="385" cy="35" r="5" fill="#f59e0b"/>
      <circle cx="335" cy="115" r="5" fill="#f59e0b"/>
      <line x1="360" y1="75" x2="320" y2="48" stroke="#10b981" stroke-width="2.2" marker-end="url(#m-green)"/>
      <text x="292" y="44" font-size="10.5" font-weight="700" fill="#10b981">μ = NIA n̂</text>
      <text x="302" y="138" font-size="10" font-weight="700" fill="#f59e0b">τ = μ × B (alinea μ con B)</text>
    </svg>`
  };

  T['c2-biot-savart'] = {
    caption: r`Elemento de corriente $I\,d\vec{l}$ produce $d\vec{B}\propto d\vec{l}\times\hat{r}$ perpendicular a ambos. Tramos que apuntan directo a $P$ aportan cero.`,
    svg: `<svg viewBox="0 0 460 150" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Ley de Biot-Savart">
      <path d="M 30 120 Q 95 42 185 88" fill="none" stroke="currentColor" stroke-width="2.6"/>
      <line x1="94" y1="75" x2="128" y2="67" stroke="#f59e0b" stroke-width="3" marker-end="url(#m-amber)"/>
      <line x1="110" y1="71" x2="195" y2="34" stroke="#0ea5e9" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#m-sky)"/>
      <circle cx="198" cy="33" r="8" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="1.6"/>
      <circle cx="198" cy="33" r="2.5" fill="#10b981"/>
      <text x="92" y="56" font-size="10" font-weight="700" fill="#f59e0b">I dl</text>
      <text x="155" y="64" font-size="10" font-weight="700" fill="#0ea5e9">r , r̂</text>
      <text x="210" y="36" font-size="10" font-weight="700" fill="#10b981">P: dB (⊙)</text>
      <text x="34" y="138" font-size="9.5" opacity="0.8" fill="currentColor">Regla mano derecha: dl × r̂</text>
      <!-- Right: Quick formulas -->
      <line x1="274" y1="15" x2="274" y2="140" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <text x="290" y="32" font-size="10" font-weight="700" fill="#0ea5e9">Resultados clave:</text>
      <text x="290" y="56" font-size="10" fill="currentColor">• Cable ∞: B = μ₀I / (2πr)</text>
      <text x="290" y="80" font-size="10" fill="currentColor">• Arco ángulo α: B = μ₀Iα / (4πR)</text>
      <text x="290" y="104" font-size="10" fill="currentColor">• Espira centro: B = μ₀I / (2R)</text>
      <text x="290" y="128" font-size="10" fill="#ef4444">• Tramo colineal a P: B = 0</text>
    </svg>`
  };

  // ==================== SECCIÓN 3: CERTAMEN 3 ====================
  T['c3-ampere'] = {
    caption: r`Izquierda: loop amperiano circular concéntrico en un cable cilíndrico ($B\cdot 2\pi r = \mu_0 I_{\text{enc}}$). Derecha: loop rectangular en un solenoide ideal ($B = \mu_0 n I$).`,
    svg: `<svg viewBox="0 0 460 150" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Ley de Ampère en cable y solenoide">
      <!-- Wire cross-section -->
      <circle cx="98" cy="75" r="28" fill="#0ea5e9" fill-opacity="0.25" stroke="#0ea5e9" stroke-width="1.6"/>
      <circle cx="98" cy="75" r="50" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="5 3"/>
      <circle cx="98" cy="75" r="3" fill="#0ea5e9"/>
      <line x1="148" y1="75" x2="148" y2="48" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <text x="155" y="54" font-size="10" font-weight="700" fill="#ef4444">B, dl (θ̂)</text>
      <text x="86" y="92" font-size="10" font-weight="700" fill="#0ea5e9">I (⊙)</text>
      <text x="45" y="142" font-size="9.5" font-weight="700" fill="#10b981">Loop circular: B·2πr = μ₀I_enc</text>
      <!-- Solenoid -->
      <line x1="224" y1="15" x2="224" y2="140" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <text x="248" y="45" font-size="12" fill="#0ea5e9">⊙  ⊙  ⊙  ⊙  ⊙  ⊙</text>
      <text x="248" y="106" font-size="12" fill="#0ea5e9">⊗  ⊗  ⊗  ⊗  ⊗  ⊗</text>
      <line x1="252" y1="74" x2="420" y2="74" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <text x="424" y="78" font-size="10" font-weight="700" fill="#ef4444">B</text>
      <rect x="280" y="20" width="102" height="54" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="310" y="14" font-size="9.5" fill="currentColor">B_ext ≈ 0</text>
      <text x="322" y="69" font-size="9.5" font-weight="700" fill="#10b981">L</text>
      <text x="266" y="142" font-size="9.5" font-weight="700" fill="#10b981">Solenoide: B·L = μ₀(nLI)</text>
    </svg>`
  };

  T['c3-faraday'] = {
    caption: r`Al moverse la barra hacia la derecha aumenta el área con $\vec{B}$ saliente ($+\hat{k}$); por Lenz, $I_{\text{ind}}$ es horaria para crear $\vec{B}_{\text{ind}}$ entrante ($-\hat{k}$) y oponerse al aumento.`,
    svg: `<svg viewBox="0 0 460 150" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Ley de Faraday-Lenz en barra deslizante">
      <!-- Rails U-shape -->
      <polyline points="235,30 50,30 50,120 235,120" fill="none" stroke="currentColor" stroke-width="2.4"/>
      <rect x="42" y="56" width="16" height="36" rx="3" fill="#f59e0b" fill-opacity="0.28" stroke="#f59e0b" stroke-width="1.6"/>
      <text x="26" y="78" font-size="10" font-weight="700" fill="#f59e0b">R</text>
      <text x="72" y="55" font-size="12" opacity="0.5" fill="#0ea5e9">⊙   ⊙   ⊙   ⊙</text>
      <text x="72" y="104" font-size="12" opacity="0.5" fill="#0ea5e9">⊙   ⊙   ⊙   ⊙</text>
      <!-- Moving bar -->
      <rect x="172" y="24" width="10" height="102" rx="2" fill="#0ea5e9" stroke="currentColor" stroke-width="1.2"/>
      <line x1="184" y1="75" x2="226" y2="75" stroke="#10b981" stroke-width="2.2" marker-end="url(#m-green)"/>
      <text x="206" y="67" font-size="10.5" font-weight="700" fill="#10b981">v</text>
      <!-- Induced current clockwise -->
      <line x1="100" y1="22" x2="140" y2="22" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m-red)"/>
      <text x="95" y="15" font-size="9.5" font-weight="700" fill="#ef4444">I_ind (horaria)</text>
      <text x="148" y="80" font-size="10" font-weight="700" fill="currentColor">L</text>
      <!-- Right: Lenz 3-step summary -->
      <line x1="256" y1="15" x2="256" y2="140" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <text x="272" y="34" font-size="10.5" font-weight="700" fill="#ef4444">Regla de Lenz en 3 pasos:</text>
      <text x="272" y="58" font-size="10" fill="currentColor">1. Flujo saliente (+k̂) AUMENTA</text>
      <text x="272" y="80" font-size="10" fill="#0ea5e9">2. B_ind se opone → entrante (−k̂)</text>
      <text x="272" y="102" font-size="10" fill="#ef4444">3. Mano derecha → I_ind horaria</text>
      <text x="272" y="128" font-size="10" font-weight="700" fill="#10b981">|ε_ind| = BLv</text>
    </svg>`
  };

  T['c3-inductancia'] = {
    caption: r`Izquierda: autoinductancia $L = N\Phi_B/I$ de una bobina. Derecha: inductancia mutua $M = N_2\Phi_{12}/I_1 = N_1\Phi_{21}/I_2$ entre dos bobinas que comparten flujo.`,
    svg: `<svg viewBox="0 0 460 145" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Autoinductancia e inductancia mutua">
      <!-- Self inductance coil -->
      <path d="M 35 72 C 45 40, 65 40, 72 72 C 80 40, 100 40, 108 72 C 116 40, 136 40, 144 72 C 152 40, 172 40, 180 72" fill="none" stroke="#0ea5e9" stroke-width="2.6"/>
      <line x1="20" y1="72" x2="35" y2="72" stroke="#0ea5e9" stroke-width="2.2"/>
      <line x1="180" y1="72" x2="198" y2="72" stroke="#0ea5e9" stroke-width="2.2"/>
      <line x1="55" y1="62" x2="165" y2="62" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 2" marker-end="url(#m-green)"/>
      <text x="86" y="34" font-size="10.5" font-weight="700" fill="#0ea5e9">Inductor L</text>
      <text x="58" y="96" font-size="10" fill="currentColor">ε_L = −L dI/dt</text>
      <text x="64" y="116" font-size="10" fill="#10b981">U_L = ½ L I²</text>
      <!-- Mutual inductance -->
      <line x1="222" y1="15" x2="222" y2="132" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <rect x="252" y="42" width="54" height="58" rx="8" fill="#0ea5e9" fill-opacity="0.16" stroke="#0ea5e9" stroke-width="2"/>
      <rect x="364" y="42" width="54" height="58" rx="8" fill="#f59e0b" fill-opacity="0.16" stroke="#f59e0b" stroke-width="2"/>
      <path d="M 278 58 Q 335 30 390 58" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#m-green)"/>
      <path d="M 278 84 Q 335 112 390 84" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#m-green)"/>
      <text x="260" y="75" font-size="10" font-weight="700" fill="#0ea5e9">N₁, I₁(t)</text>
      <text x="372" y="75" font-size="10" font-weight="700" fill="#f59e0b">N₂, ε₂</text>
      <text x="322" y="38" font-size="10" font-weight="700" fill="#10b981">Φ₁₂</text>
      <text x="275" y="128" font-size="10" font-weight="700" fill="currentColor">M = N₂Φ₁₂/I₁  |  ε₂ = −M dI₁/dt</text>
    </svg>`
  };

  T['c3-maxwell'] = {
    caption: r`Izquierda: transformador ideal con flujo alterno compartido ($\frac{V_s}{V_p}=\frac{N_s}{N_p}$). Derecha: paradoja de Ampère resuelta por la corriente de desplazamiento $I_d = \varepsilon_0\frac{d\Phi_E}{dt}$.`,
    svg: `<svg viewBox="0 0 470 155" class="w-full max-w-xl mx-auto text-slate-700 dark:text-slate-200" aria-label="Transformador y corriente de desplazamiento de Maxwell">
      <!-- Transformer -->
      <rect x="52" y="26" width="120" height="92" rx="6" fill="none" stroke="#64748b" stroke-width="12" opacity="0.45"/>
      <rect x="52" y="26" width="120" height="92" rx="6" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>
      <rect x="38" y="42" width="28" height="60" rx="4" fill="#0ea5e9" fill-opacity="0.3" stroke="#0ea5e9" stroke-width="1.8"/>
      <rect x="158" y="48" width="28" height="48" rx="4" fill="#f59e0b" fill-opacity="0.3" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="15" y="76" font-size="10" font-weight="700" fill="#0ea5e9">V_p</text>
      <text x="44" y="76" font-size="9.5" font-weight="700" fill="#0ea5e9">N_p</text>
      <text x="165" y="76" font-size="9.5" font-weight="700" fill="#f59e0b">N_s</text>
      <text x="192" y="76" font-size="10" font-weight="700" fill="#f59e0b">V_s</text>
      <text x="90" y="42" font-size="9.5" font-weight="700" fill="#10b981">Φ_B(t) AC</text>
      <text x="48" y="142" font-size="9.5" font-weight="700" fill="currentColor">V_s / V_p = N_s / N_p (solo AC)</text>
      <!-- Displacement current -->
      <line x1="230" y1="15" x2="230" y2="142" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <line x1="246" y1="74" x2="316" y2="74" stroke="#0ea5e9" stroke-width="2.4" marker-end="url(#m-sky)"/>
      <line x1="382" y1="74" x2="452" y2="74" stroke="#0ea5e9" stroke-width="2.4" marker-end="url(#m-sky)"/>
      <rect x="316" y="34" width="8" height="80" fill="#ef4444"/>
      <rect x="374" y="34" width="8" height="80" fill="#3b82f6"/>
      <line x1="328" y1="54" x2="368" y2="54" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#m-amber)"/>
      <line x1="328" y1="74" x2="368" y2="74" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#m-amber)"/>
      <line x1="328" y1="94" x2="368" y2="94" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#m-amber)"/>
      <!-- Loop & bag -->
      <ellipse cx="282" cy="74" rx="10" ry="38" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 2"/>
      <path d="M 282 36 C 350 18, 355 18, 355 74 C 355 130, 350 130, 282 112" fill="none" stroke="#8b5cf6" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="252" y="66" font-size="9.5" font-weight="700" fill="#0ea5e9">I</text>
      <text x="334" y="132" font-size="9.5" font-weight="700" fill="#f59e0b">E(t) ⇒ I_d = I</text>
      <text x="394" y="66" font-size="9.5" font-weight="700" fill="#0ea5e9">I</text>
    </svg>`
  };

  // ==================== SECCIÓN 4: CONCEPTUAL ====================
  T['s4-conc-c1'] = {
    caption: r`Clave conceptual C1: $\vec{E}$ existe sin carga de prueba; un plano infinito produce $\sigma/(2\varepsilon_0)$ uniforme; y un metal con $\vec{E}=\vec{0}$ apantalla toda asimetría interna.`,
    svg: `<svg viewBox="0 0 460 125" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Síntesis visual conceptual C1">
      <rect x="12" y="16" width="135" height="92" rx="10" fill="#0ea5e9" fill-opacity="0.1" stroke="#0ea5e9" stroke-width="1.4"/>
      <text x="24" y="38" font-size="10.5" font-weight="700" fill="#0ea5e9">1. Campo vs Fuerza</text>
      <text x="24" y="60" font-size="9.5" fill="currentColor">• E existe en todo punto</text>
      <text x="24" y="78" font-size="9.5" fill="currentColor">• F solo donde hay q₀</text>
      <text x="24" y="96" font-size="9.5" fill="#10b981">• E = F/q₀ (indep. de q₀)</text>
      <rect x="162" y="16" width="136" height="92" rx="10" fill="#f59e0b" fill-opacity="0.1" stroke="#f59e0b" stroke-width="1.4"/>
      <text x="174" y="38" font-size="10.5" font-weight="700" fill="#f59e0b">2. Planos Infinitos</text>
      <text x="174" y="60" font-size="9.5" fill="currentColor">• E = |σ| / (2ε₀)</text>
      <text x="174" y="78" font-size="9.5" fill="currentColor">• σ&gt;0 sale, σ&lt;0 entra</text>
      <text x="174" y="96" font-size="9.5" fill="currentColor">• Sumar flechas por zona</text>
      <rect x="312" y="16" width="136" height="92" rx="10" fill="#10b981" fill-opacity="0.1" stroke="#10b981" stroke-width="1.4"/>
      <text x="322" y="38" font-size="10.5" font-weight="700" fill="#10b981">3. Jaula de Faraday</text>
      <text x="322" y="60" font-size="9.5" fill="currentColor">• q descentrada adentro</text>
      <text x="322" y="78" font-size="9.5" fill="#ef4444">• Cara int: NO uniforme</text>
      <text x="322" y="96" font-size="9.5" fill="#10b981">• Cara ext: UNIFORME</text>
    </svg>`
  };

  T['s4-conc-c2'] = {
    caption: r`Clave conceptual C2: distinguir voltaje ($\Delta U_E/q$) vs corriente ($dq/dt$), polaridad en capacitores y contraejemplos de magnetostática.`,
    svg: `<svg viewBox="0 0 460 125" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Síntesis visual conceptual C2">
      <rect x="12" y="16" width="138" height="92" rx="10" fill="#6366f1" fill-opacity="0.1" stroke="#6366f1" stroke-width="1.4"/>
      <text x="24" y="38" font-size="10.5" font-weight="700" fill="#6366f1">1. Voltaje vs Corriente</text>
      <text x="24" y="60" font-size="9.5" fill="currentColor">• ΔV = ΔU_E/q (energía)</text>
      <text x="24" y="78" font-size="9.5" fill="currentColor">• I = dq/dt (flujo carga)</text>
      <text x="24" y="96" font-size="9.5" fill="#10b981">• ΔV impulsa a las cargas</text>
      <rect x="162" y="16" width="138" height="92" rx="10" fill="#f59e0b" fill-opacity="0.1" stroke="#f59e0b" stroke-width="1.4"/>
      <text x="172" y="38" font-size="10.5" font-weight="700" fill="#f59e0b">2. Capacitores + LVK</text>
      <text x="172" y="60" font-size="9.5" fill="currentColor">• Serie (+ − + −) suma V</text>
      <text x="172" y="78" font-size="9.5" fill="currentColor">• ΔV lineal con distancia</text>
      <text x="172" y="96" font-size="9.5" fill="currentColor">• Signo I dice carga/desc.</text>
      <rect x="312" y="16" width="136" height="92" rx="10" fill="#0ea5e9" fill-opacity="0.1" stroke="#0ea5e9" stroke-width="1.4"/>
      <text x="322" y="38" font-size="10.5" font-weight="700" fill="#0ea5e9">3. Trampas de F_B</text>
      <text x="322" y="60" font-size="9.5" fill="currentColor">• v oblicua → hélice</text>
      <text x="322" y="78" font-size="9.5" fill="currentColor">• v ∥ B → línea recta</text>
      <text x="322" y="96" font-size="9.5" fill="#ef4444">• B no unif → F_esp ≠ 0</text>
    </svg>`
  };

  T['s4-conc-c3'] = {
    caption: r`Clave conceptual C3: sin variación de flujo ($d\Phi_B/dt = 0$) no hay inducción; la orientación $\vec{B}\cdot\hat{n}$ define la eficiencia; y $\nabla\cdot\vec{B}=0$ explica las 4 Ecuaciones de Maxwell.`,
    svg: `<svg viewBox="0 0 460 125" class="w-full max-w-lg mx-auto text-slate-700 dark:text-slate-200" aria-label="Síntesis visual conceptual C3">
      <rect x="12" y="16" width="138" height="92" rx="10" fill="#10b981" fill-opacity="0.1" stroke="#10b981" stroke-width="1.4"/>
      <text x="24" y="38" font-size="10.5" font-weight="700" fill="#10b981">1. Inducción y DC</text>
      <text x="24" y="60" font-size="9.5" fill="currentColor">• Exige dΦ_B/dt ≠ 0</text>
      <text x="24" y="78" font-size="9.5" fill="#ef4444">• En DC: ε_s = 0</text>
      <text x="24" y="96" font-size="9.5" fill="currentColor">• Calor: metal + Joule</text>
      <rect x="162" y="16" width="138" height="92" rx="10" fill="#0ea5e9" fill-opacity="0.1" stroke="#0ea5e9" stroke-width="1.4"/>
      <text x="172" y="38" font-size="10.5" font-weight="700" fill="#0ea5e9">2. Orientación B·n̂</text>
      <text x="172" y="60" font-size="9.5" fill="#10b981">• Axial: B ∥ n̂ (máx Φ)</text>
      <text x="172" y="78" font-size="9.5" fill="#ef4444">• Radial: B ⊥ n̂ (Φ ≈ 0)</text>
      <text x="172" y="96" font-size="9.5" fill="currentColor">• Maximiza |dΦ_B/dt|</text>
      <rect x="312" y="16" width="136" height="92" rx="10" fill="#8b5cf6" fill-opacity="0.1" stroke="#8b5cf6" stroke-width="1.4"/>
      <text x="322" y="38" font-size="10.5" font-weight="700" fill="#8b5cf6">3. Simetría Maxwell</text>
      <text x="322" y="60" font-size="9.5" fill="currentColor">• Ampère: I + I_d (2)</text>
      <text x="322" y="78" font-size="9.5" fill="currentColor">• Faraday: −dΦ_B/dt (1)</text>
      <text x="322" y="96" font-size="9.5" fill="#8b5cf6">• No hay monopolos B</text>
    </svg>`
  };
})();
