(function () {
  const r = String.raw;
  window.FIS121_DIAGRAMS = window.FIS121_DIAGRAMS || { theory: {}, exercises: {}, solutions: {} };

  const E = window.FIS121_DIAGRAMS.exercises;
  const S = window.FIS121_DIAGRAMS.solutions;

  // =========================================================================
  // SECCIÓN 1: CERTAMEN 1 — FIGURAS DE EJERCICIOS
  // =========================================================================
  E['c1-coulomb-1'] = {
    caption: r`Posición de $q_1$ en $(0,0)$ y $q_2$ en $(0{,}30;\,0{,}40)\,\text{m}$ formando triángulo $3$-$4$-$5$.`,
    svg: `<svg viewBox="0 0 280 170" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="35" y1="138" x2="250" y2="138" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="55" y1="152" x2="55" y2="18" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="55" y1="138" x2="172" y2="50" stroke="#0ea5e9" stroke-width="2" marker-end="url(#m-sky)"/>
      <line x1="175" y1="48" x2="175" y2="138" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
      <line x1="55" y1="48" x2="175" y2="48" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
      <circle cx="55" cy="138" r="8" fill="#ef4444"/><text x="51" y="142" font-size="11" font-weight="700" fill="#fff">+</text>
      <circle cx="175" cy="48" r="8" fill="#3b82f6"/><text x="171" y="52" font-size="12" font-weight="700" fill="#fff">−</text>
      <text x="64" y="153" font-size="10" font-weight="600" fill="#ef4444">q₁ (+3 μC)</text>
      <text x="188" y="48" font-size="10" font-weight="600" fill="#3b82f6">q₂ (−4 μC)</text>
      <text x="155" y="152" font-size="9.5" fill="currentColor">0,30 m</text>
      <text x="12" y="52" font-size="9.5" fill="currentColor">0,40 m</text>
      <text x="95" y="88" font-size="10" font-weight="700" fill="#0ea5e9">r = 0,50 m</text>
    </svg>`
  };

  E['c1-coulomb-2'] = {
    caption: r`Cargas fijas sobre el eje $x$: analiza en qué región ($x<0$, $0<x<d$ o $x>d$) las fuerzas se oponen.`,
    svg: `<svg viewBox="0 0 340 105" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <line x1="20" y1="58" x2="322" y2="58" stroke="currentColor" stroke-width="1.3" opacity="0.55" marker-end="url(#m-curr)"/>
      <circle cx="105" cy="58" r="9" fill="#ef4444"/><text x="101" y="62" font-size="11" font-weight="700" fill="#fff">+</text>
      <circle cx="245" cy="58" r="11" fill="#ef4444"/><text x="241" y="62" font-size="11" font-weight="700" fill="#fff">+</text>
      <circle cx="152" cy="58" r="6" fill="#f59e0b" stroke="currentColor" stroke-width="1"/>
      <text x="90" y="38" font-size="10" font-weight="700" fill="#ef4444">q₁ = +q</text>
      <text x="220" y="38" font-size="10" font-weight="700" fill="#ef4444">q₂ = ±4q</text>
      <text x="145" y="42" font-size="10" font-weight="700" fill="#f59e0b">q₀</text>
      <text x="95" y="80" font-size="9.5" fill="currentColor">x = 0</text>
      <text x="144" y="80" font-size="9.5" fill="#f59e0b">x</text>
      <text x="234" y="80" font-size="9.5" fill="currentColor">x = d</text>
      <text x="166" y="96" font-size="9.5" opacity="0.8" fill="currentColor">← d − x →</text>
    </svg>`
  };

  E['c1-campo-puntual-1'] = {
    caption: r`Carga negativa $Q = -5\,\mu\text{C}$ en el origen: $\vec{E}(P)$ entra hacia $O$ y la fuerza sobre el electrón apunta saliendo.`,
    svg: `<svg viewBox="0 0 290 165" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="35" y1="132" x2="265" y2="132" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="55" y1="148" x2="55" y2="16" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="55" y1="132" x2="180" y2="52" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.55"/>
      <line x1="180" y1="52" x2="132" y2="82" stroke="#0ea5e9" stroke-width="2.3" marker-end="url(#m-sky)"/>
      <line x1="180" y1="52" x2="225" y2="23" stroke="#10b981" stroke-width="2.3" marker-end="url(#m-green)"/>
      <circle cx="55" cy="132" r="9" fill="#3b82f6"/><text x="51" y="136" font-size="12" font-weight="700" fill="#fff">−</text>
      <circle cx="180" cy="52" r="5" fill="#f59e0b"/>
      <text x="68" y="148" font-size="10" font-weight="700" fill="#3b82f6">Q (−5 μC)</text>
      <text x="188" y="64" font-size="10" font-weight="700" fill="#f59e0b">P(3, 4)</text>
      <text x="115" y="70" font-size="10" font-weight="700" fill="#0ea5e9">E(P)</text>
      <text x="226" y="34" font-size="10" font-weight="700" fill="#10b981">F_e</text>
    </svg>`
  };

  E['c1-campo-puntual-2'] = {
    caption: r`Dipolo sobre el eje $y$: en la mediatriz $P(x,0)$, las componentes $E_x$ se anulan y las $E_y$ se suman hacia $-\hat{\jmath}$.`,
    svg: `<svg viewBox="0 0 300 175" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="35" y1="90" x2="275" y2="90" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="80" y1="164" x2="80" y2="16" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="80" y1="38" x2="208" y2="90" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="3 2"/>
      <line x1="80" y1="142" x2="208" y2="90" stroke="#3b82f6" stroke-width="1.3" stroke-dasharray="3 2"/>
      <line x1="208" y1="90" x2="255" y2="109" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m-red)"/>
      <line x1="208" y1="90" x2="164" y2="109" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#m-blue)"/>
      <line x1="208" y1="90" x2="208" y2="132" stroke="#10b981" stroke-width="2.4" marker-end="url(#m-green)"/>
      <circle cx="80" cy="38" r="8" fill="#ef4444"/><text x="76" y="42" font-size="11" font-weight="700" fill="#fff">+</text>
      <circle cx="80" cy="142" r="8" fill="#3b82f6"/><text x="76" y="146" font-size="12" font-weight="700" fill="#fff">−</text>
      <circle cx="208" cy="90" r="4" fill="#f59e0b"/>
      <text x="42" y="42" font-size="10" font-weight="700" fill="#ef4444">+q (a)</text>
      <text x="36" y="146" font-size="10" font-weight="700" fill="#3b82f6">−q (−a)</text>
      <text x="206" y="80" font-size="10" font-weight="700" fill="#f59e0b">P(x, 0)</text>
      <text x="215" y="138" font-size="10" font-weight="700" fill="#10b981">E_neto (−ĵ)</text>
    </svg>`
  };

  E['c1-campo-continuo-1'] = {
    caption: r`Varilla cargada en $[0, L]$ y punto de evaluación colineal $P$ en $x = L + d$.`,
    svg: `<svg viewBox="0 0 350 110" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <line x1="20" y1="56" x2="330" y2="56" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <rect x="45" y="49" width="145" height="14" rx="3" fill="#0ea5e9" fill-opacity="0.28" stroke="#0ea5e9" stroke-width="1.6"/>
      <rect x="115" y="47" width="12" height="18" fill="#ef4444"/>
      <circle cx="268" cy="56" r="4.5" fill="#f59e0b"/>
      <line x1="274" y1="56" x2="316" y2="56" stroke="#10b981" stroke-width="2.2" marker-end="url(#m-green)"/>
      <line x1="121" y1="36" x2="264" y2="36" stroke="#0ea5e9" stroke-width="1.4" marker-start="url(#m-sky)" marker-end="url(#m-sky)"/>
      <text x="165" y="29" font-size="10" font-weight="700" fill="#0ea5e9">r = L + d − x</text>
      <text x="40" y="82" font-size="9.5" fill="currentColor">0</text>
      <text x="108" y="82" font-size="9.5" font-weight="700" fill="#ef4444">x (dx)</text>
      <text x="186" y="82" font-size="9.5" fill="currentColor">L</text>
      <text x="255" y="82" font-size="10" font-weight="700" fill="#f59e0b">P (L+d)</text>
      <text x="288" y="46" font-size="10" font-weight="700" fill="#10b981">E (+î)</text>
    </svg>`
  };

  E['c1-campo-continuo-3'] = {
    caption: r`Disco en el plano $xy$ con densidad $\sigma(r) = \sigma_0 r/R$ y punto $P(0,0,d)$ sobre el eje $z$.`,
    svg: `<svg viewBox="0 0 300 185" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <ellipse cx="150" cy="135" rx="95" ry="28" fill="#0ea5e9" fill-opacity="0.2" stroke="#0ea5e9" stroke-width="1.8"/>
      <ellipse cx="150" cy="135" rx="56" ry="16" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 2"/>
      <line x1="150" y1="168" x2="150" y2="18" stroke="currentColor" stroke-width="1.2" opacity="0.55" marker-end="url(#m-curr)"/>
      <line x1="150" y1="135" x2="205" y2="138" stroke="#ef4444" stroke-width="1.4"/>
      <circle cx="205" cy="138" r="4" fill="#ef4444"/>
      <line x1="204" y1="135" x2="153" y2="52" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#m-amber)"/>
      <circle cx="150" cy="48" r="4.5" fill="#10b981"/>
      <line x1="150" y1="48" x2="150" y2="22" stroke="#10b981" stroke-width="2.2" marker-end="url(#m-green)"/>
      <text x="158" y="24" font-size="10" font-weight="700" fill="#10b981">E (k̂)</text>
      <text x="112" y="52" font-size="10" font-weight="700" fill="#10b981">P(0,0,d)</text>
      <text x="184" y="92" font-size="10" font-weight="700" fill="#f59e0b">√(r²+d²)</text>
      <text x="174" y="133" font-size="9.5" fill="#ef4444">r</text>
      <text x="214" y="142" font-size="9.5" font-weight="700" fill="#ef4444">dq</text>
      <text x="230" y="160" font-size="10" fill="#0ea5e9">R</text>
    </svg>`
  };

  E['c1-gauss-simetria-1'] = {
    caption: r`Carga puntual $Q$ centrada dentro de un cubo de arista $a$: las 6 caras son equivalentes por simetría.`,
    svg: `<svg viewBox="0 0 240 165" class="w-full max-w-[240px] mx-auto text-slate-700 dark:text-slate-200">
      <rect x="48" y="54" width="96" height="96" fill="#0ea5e9" fill-opacity="0.08" stroke="currentColor" stroke-width="1.5"/>
      <polygon points="48,54 88,24 184,24 144,54" fill="#0ea5e9" fill-opacity="0.14" stroke="currentColor" stroke-width="1.5"/>
      <polygon points="144,54 184,24 184,120 144,150" fill="#0ea5e9" fill-opacity="0.18" stroke="currentColor" stroke-width="1.5"/>
      <line x1="88" y1="24" x2="88" y2="120" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.4"/>
      <line x1="48" y1="150" x2="88" y2="120" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.4"/>
      <line x1="88" y1="120" x2="184" y2="120" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.4"/>
      <circle cx="116" cy="87" r="8" fill="#ef4444"/><text x="109" y="91" font-size="10" font-weight="700" fill="#fff">+Q</text>
      <line x1="164" y1="87" x2="212" y2="87" stroke="#10b981" stroke-width="2" marker-end="url(#m-green)"/>
      <text x="190" y="79" font-size="10" font-weight="700" fill="#10b981">Φ_cara</text>
      <text x="90" y="162" font-size="10" fill="currentColor">a = 20 cm</text>
    </svg>`
  };

  E['c1-gauss-simetria-2'] = {
    caption: r`Cilindro aislante muy largo de radio $R$ con $\rho(r)=\rho_0 r/R$ y superficies gaussianas cilíndricas ($r<R$ y $r>R$).`,
    svg: `<svg viewBox="0 0 280 175" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="120" cy="88" r="56" fill="#0ea5e9" fill-opacity="0.22" stroke="#0ea5e9" stroke-width="1.8"/>
      <circle cx="120" cy="88" r="32" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 3"/>
      <circle cx="120" cy="88" r="76" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="120" y1="88" x2="152" y2="88" stroke="#10b981" stroke-width="1.3"/>
      <line x1="120" y1="88" x2="120" y2="32" stroke="#0ea5e9" stroke-width="1.3"/>
      <line x1="120" y1="88" x2="174" y2="142" stroke="#f59e0b" stroke-width="1.3"/>
      <text x="128" y="83" font-size="9.5" font-weight="700" fill="#10b981">r&lt;R</text>
      <text x="125" y="54" font-size="10" font-weight="700" fill="#0ea5e9">R</text>
      <text x="180" y="150" font-size="9.5" font-weight="700" fill="#f59e0b">r&gt;R</text>
      <text x="206" y="42" font-size="10" font-weight="700" fill="#0ea5e9">Corte transversal</text>
      <text x="206" y="60" font-size="9.5" fill="currentColor">ρ(r) = ρ₀ (r/R)</text>
      <text x="206" y="78" font-size="9.5" fill="#10b981">dV = 2πr'L dr'</text>
    </svg>`
  };

  E['c1-gauss-simetria-3'] = {
    caption: r`Cascarón aislante ($R_1 \le r \le R_2$) con $\rho(r) = A/r$ y carga puntual $+Q$ en el centro.`,
    svg: `<svg viewBox="0 0 260 185" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="130" cy="92" r="76" fill="#0ea5e9" fill-opacity="0.25" stroke="#0ea5e9" stroke-width="1.8"/>
      <circle cx="130" cy="92" r="42" fill="#ffffff" class="dark:fill-slate-900" stroke="#0ea5e9" stroke-width="1.5"/>
      <circle cx="130" cy="92" r="59" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
      <circle cx="130" cy="92" r="8" fill="#ef4444"/><text x="123" y="96" font-size="9.5" font-weight="700" fill="#fff">+Q</text>
      <line x1="130" y1="92" x2="172" y2="92" stroke="currentColor" stroke-width="1.2"/>
      <text x="148" y="88" font-size="9.5" fill="currentColor">R₁</text>
      <line x1="130" y1="92" x2="184" y2="38" stroke="#0ea5e9" stroke-width="1.2"/>
      <text x="176" y="34" font-size="9.5" font-weight="700" fill="#0ea5e9">R₂</text>
      <text x="86" y="42" font-size="10" font-weight="700" fill="#0ea5e9">ρ(r) = A/r</text>
      <text x="178" y="168" font-size="9.5" font-weight="700" fill="#10b981">Gaussiana r</text>
    </svg>`
  };

  E['c1-gauss-conductores-1'] = {
    caption: r`Esfera conductora ($R$, $+6\,\mu\text{C}$) dentro de cascarón conductor neutro ($2R$ a $3R$).`,
    svg: `<svg viewBox="0 0 260 190" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="130" cy="95" r="78" fill="#64748b" fill-opacity="0.3" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="130" cy="95" r="54" fill="#ffffff" class="dark:fill-slate-900" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="130" cy="95" r="26" fill="#ef4444" fill-opacity="0.32" stroke="#ef4444" stroke-width="1.6"/>
      <circle cx="130" cy="95" r="66" fill="none" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="119" y="99" font-size="10" font-weight="700" fill="#ef4444">+Q</text>
      <text x="157" y="99" font-size="9" fill="currentColor">R</text>
      <text x="176" y="64" font-size="9.5" fill="currentColor">2R</text>
      <text x="198" y="44" font-size="9.5" fill="currentColor">3R</text>
      <text x="64" y="184" font-size="9.5" font-weight="700" fill="#10b981">Gaussiana en metal (E=0)</text>
    </svg>`
  };

  E['c1-gauss-conductores-2'] = {
    caption: r`Planeta: núcleo conductor sólido de radio $R$ (carga $+Q$) rodeado por corteza aislante uniforme $\rho$ entre $R$ y $2R$.`,
    svg: `<svg viewBox="0 0 280 185" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="120" cy="92" r="74" fill="#0ea5e9" fill-opacity="0.24" stroke="#0ea5e9" stroke-width="1.8"/>
      <circle cx="120" cy="92" r="37" fill="#64748b" fill-opacity="0.45" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="120" cy="92" r="56" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
      <line x1="120" y1="92" x2="157" y2="92" stroke="currentColor" stroke-width="1.2"/>
      <text x="133" y="88" font-size="9.5" font-weight="700" fill="currentColor">R</text>
      <line x1="120" y1="92" x2="172" y2="39" stroke="#0ea5e9" stroke-width="1.2"/>
      <text x="166" y="34" font-size="10" font-weight="700" fill="#0ea5e9">2R</text>
      <text x="98" y="109" font-size="9.5" font-weight="700" fill="#ef4444">Núcleo +Q</text>
      <text x="200" y="66" font-size="9.5" font-weight="700" fill="#0ea5e9">Corteza aislante</text>
      <text x="200" y="81" font-size="9.5" fill="currentColor">ρ uniforme</text>
      <text x="200" y="105" font-size="9.5" font-weight="700" fill="#10b981">Gaussiana</text>
      <text x="200" y="119" font-size="9.5" fill="#10b981">R &lt; r &lt; 2R</text>
    </svg>`
  };

  S['c1-gauss-conductores-2'] = {
    caption: r`Perfil cualitativo de $E(r)$: nulo en el núcleo metálico ($r<R$), salta a $\frac{Q}{4\pi\varepsilon_0 R^2}$ en $r=R$, decrece hasta $0$ en $r=2R$ y permanece nulo en $r>2R$.`,
    svg: `<svg viewBox="0 0 320 130" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="35" y1="105" x2="295" y2="105" stroke="currentColor" stroke-width="1.2" marker-end="url(#m-curr)"/>
      <line x1="40" y1="112" x2="40" y2="14" stroke="currentColor" stroke-width="1.2" marker-end="url(#m-curr)"/>
      <line x1="40" y1="105" x2="115" y2="105" stroke="#10b981" stroke-width="3"/>
      <line x1="115" y1="105" x2="115" y2="30" stroke="#10b981" stroke-width="1.4" stroke-dasharray="3 2"/>
      <path d="M 115 30 Q 150 84 195 105" fill="none" stroke="#0ea5e9" stroke-width="2.6"/>
      <line x1="195" y1="105" x2="282" y2="105" stroke="#10b981" stroke-width="3"/>
      <circle cx="115" cy="30" r="3.5" fill="#0ea5e9"/>
      <circle cx="195" cy="105" r="3.5" fill="#0ea5e9"/>
      <text x="28" y="22" font-size="10" font-weight="700" fill="currentColor">E</text>
      <text x="288" y="118" font-size="10" fill="currentColor">r</text>
      <text x="110" y="120" font-size="9.5" font-weight="700" fill="currentColor">R</text>
      <text x="188" y="120" font-size="9.5" font-weight="700" fill="currentColor">2R</text>
      <text x="58" y="96" font-size="9" fill="#10b981">E = 0</text>
      <text x="218" y="96" font-size="9" fill="#10b981">E = 0 (Q_tot=0)</text>
      <text x="122" y="34" font-size="9" font-weight="700" fill="#0ea5e9">kQ/R²</text>
    </svg>`
  };

  // =========================================================================
  // SECCIÓN 2: CERTAMEN 2 — FIGURAS DE EJERCICIOS Y DESARROLLO
  // =========================================================================
  E['c2-potencial-1'] = {
    caption: r`Cargas $q_1$ en $(0,\,3\,\text{m})$ y $q_2$ en $(2\,\text{m},\,0)$ generando potencial escalar en el origen $O$.`,
    svg: `<svg viewBox="0 0 260 160" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="35" y1="125" x2="240" y2="125" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="65" y1="145" x2="65" y2="16" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <circle cx="65" cy="40" r="8" fill="#ef4444"/><text x="61" y="44" font-size="11" font-weight="700" fill="#fff">+</text>
      <circle cx="165" cy="125" r="8" fill="#3b82f6"/><text x="161" y="129" font-size="12" font-weight="700" fill="#fff">−</text>
      <circle cx="65" cy="125" r="5" fill="#10b981"/>
      <text x="78" y="42" font-size="10" font-weight="700" fill="#ef4444">q₁ = +4 μC (3 m)</text>
      <text x="148" y="148" font-size="10" font-weight="700" fill="#3b82f6">q₂ = −2 μC (2 m)</text>
      <text x="38" y="142" font-size="10" font-weight="700" fill="#10b981">O(0,0)</text>
    </svg>`
  };

  E['c2-potencial-2'] = {
    caption: r`Varilla cargada de largo $2L$ en $[0, 2L]$ y puntos de evaluación $A(3L,0)$ y $B(L,L)$.`,
    svg: `<svg viewBox="0 0 340 155" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <line x1="25" y1="122" x2="320" y2="122" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="45" y1="140" x2="45" y2="16" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <rect x="45" y="116" width="140" height="12" rx="3" fill="#0ea5e9" fill-opacity="0.3" stroke="#0ea5e9" stroke-width="1.6"/>
      <line x1="115" y1="116" x2="115" y2="48" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.55"/>
      <line x1="88" y1="116" x2="115" y2="48" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="3 2"/>
      <circle cx="115" cy="48" r="5" fill="#10b981"/>
      <circle cx="255" cy="122" r="5" fill="#ef4444"/>
      <text x="123" y="48" font-size="10.5" font-weight="700" fill="#10b981">B (L, L)</text>
      <text x="242" y="109" font-size="10.5" font-weight="700" fill="#ef4444">A (3L, 0)</text>
      <text x="41" y="140" font-size="9.5" fill="currentColor">0</text>
      <text x="111" y="140" font-size="9.5" fill="currentColor">L</text>
      <text x="178" y="140" font-size="9.5" fill="currentColor">2L</text>
      <text x="122" y="88" font-size="9.5" fill="currentColor">L</text>
      <text x="215" y="138" font-size="9.5" fill="currentColor">← L →</text>
    </svg>`
  };

  E['c2-potencial-3'] = {
    caption: r`Anillo de radio $R$ en el plano $yz$ con $\lambda(\theta)=\lambda_0\sin^2\theta$: todo elemento $dq$ está a distancia $r=\sqrt{R^2+x^2}$ de $P(x,0,0)$.`,
    svg: `<svg viewBox="0 0 300 165" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="35" y1="88" x2="278" y2="88" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="95" y1="155" x2="95" y2="16" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <ellipse cx="95" cy="88" rx="22" ry="56" fill="none" stroke="#0ea5e9" stroke-width="3"/>
      <circle cx="107" cy="40" r="4.5" fill="#ef4444"/>
      <line x1="107" y1="40" x2="225" y2="88" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#m-amber)"/>
      <circle cx="228" cy="88" r="5" fill="#10b981"/>
      <text x="266" y="102" font-size="10" fill="currentColor">x</text>
      <text x="102" y="24" font-size="10" fill="currentColor">y</text>
      <text x="58" y="56" font-size="10" font-weight="700" fill="#0ea5e9">R</text>
      <text x="115" y="38" font-size="9.5" font-weight="700" fill="#ef4444">dq</text>
      <text x="152" y="56" font-size="10" font-weight="700" fill="#f59e0b">r = √(R²+x²)</text>
      <text x="218" y="106" font-size="10" font-weight="700" fill="#10b981">P(x)</text>
    </svg>`
  };

  E['c2-campo-potencial-1'] = {
    caption: r`Evaluación del gradiente negativo $\vec{E} = -\nabla V$ en el punto $P(1,\,-2,\,1)$.`,
    svg: `<svg viewBox="0 0 280 120" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <rect x="14" y="16" width="112" height="86" rx="10" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-width="1.5"/>
      <text x="28" y="42" font-size="10.5" font-weight="700" fill="#8b5cf6">V(x, y, z)</text>
      <text x="24" y="64" font-size="9.5" fill="currentColor">3x²y − 4yz² + 5x</text>
      <text x="28" y="84" font-size="9.5" opacity="0.8" fill="currentColor">Escalar [V]</text>
      <line x1="128" y1="59" x2="162" y2="59" stroke="#0ea5e9" stroke-width="2.2" marker-end="url(#m-sky)"/>
      <text x="130" y="50" font-size="9.5" font-weight="700" fill="#0ea5e9">−∇</text>
      <rect x="166" y="16" width="102" height="86" rx="10" fill="#0ea5e9" fill-opacity="0.12" stroke="#0ea5e9" stroke-width="1.5"/>
      <text x="180" y="42" font-size="10.5" font-weight="700" fill="#0ea5e9">E(x, y, z)</text>
      <text x="176" y="64" font-size="9.5" fill="currentColor">Vector [V/m]</text>
      <text x="176" y="84" font-size="9.5" font-weight="700" fill="#10b981">P(1, −2, 1)</text>
    </svg>`
  };

  E['c2-campo-potencial-2'] = {
    caption: r`Esfera dieléctrica uniforme de radio $R$: se integra $\vec{E}(r)$ desde $\infty$ hasta $R$ y luego desde $R$ hasta $r<R$.`,
    svg: `<svg viewBox="0 0 340 140" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="80" cy="72" r="46" fill="#0ea5e9" fill-opacity="0.22" stroke="#0ea5e9" stroke-width="1.8"/>
      <line x1="80" y1="72" x2="126" y2="72" stroke="currentColor" stroke-width="1.2"/>
      <text x="98" y="67" font-size="9.5" font-weight="700" fill="currentColor">R</text>
      <!-- Graph V(r) on right -->
      <line x1="168" y1="115" x2="325" y2="115" stroke="currentColor" stroke-width="1.2" marker-end="url(#m-curr)"/>
      <line x1="175" y1="122" x2="175" y2="18" stroke="currentColor" stroke-width="1.2" marker-end="url(#m-curr)"/>
      <path d="M 175 28 Q 204 28 228 56" fill="none" stroke="#10b981" stroke-width="2.4"/>
      <path d="M 228 56 Q 262 96 315 106" fill="none" stroke="#0ea5e9" stroke-width="2.4"/>
      <line x1="228" y1="56" x2="228" y2="115" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
      <text x="148" y="32" font-size="9" font-weight="700" fill="#10b981">1,5V_R</text>
      <text x="154" y="60" font-size="9" fill="#0ea5e9">V_R</text>
      <text x="224" y="128" font-size="9.5" font-weight="700" fill="currentColor">R</text>
      <text x="312" y="128" font-size="9.5" fill="currentColor">r</text>
      <text x="182" y="22" font-size="9.5" font-weight="700" fill="currentColor">V(r)</text>
    </svg>`
  };

  E['c2-campo-potencial-3'] = {
    caption: r`Dipolo de dos anillos de radio $R$ en $z=+d/2$ ($+\lambda_0$) y $z=-d/2$ ($-\lambda_0$). En $z=0$, $\vec{E}$ apunta hacia $-\hat{k}$.`,
    svg: `<svg viewBox="0 0 280 185" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="140" y1="175" x2="140" y2="14" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <ellipse cx="140" cy="62" rx="68" ry="16" fill="none" stroke="#ef4444" stroke-width="2.8"/>
      <ellipse cx="140" cy="132" rx="68" ry="16" fill="none" stroke="#3b82f6" stroke-width="2.8"/>
      <line x1="140" y1="84" x2="140" y2="114" stroke="#10b981" stroke-width="2.4" marker-end="url(#m-green)"/>
      <circle cx="140" cy="97" r="3.5" fill="currentColor"/>
      <text x="148" y="22" font-size="10" fill="currentColor">z</text>
      <text x="212" y="66" font-size="10" font-weight="700" fill="#ef4444">+λ₀ (z=+d/2)</text>
      <text x="212" y="136" font-size="10" font-weight="700" fill="#3b82f6">−λ₀ (z=−d/2)</text>
      <text x="150" y="102" font-size="9.5" font-weight="700" fill="#10b981">E(0) ↓</text>
      <text x="86" y="66" font-size="9.5" fill="#ef4444">R</text>
    </svg>`
  };

  E['c2-capacitores-1'] = {
    caption: r`Capacitor plano conectado permanentemente a batería de $100\,\text{V}$ ($\Delta V = \text{cte}$) al insertar dieléctrico $\kappa = 4$.`,
    svg: `<svg viewBox="0 0 300 135" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <polyline points="55,68 55,28 145,28" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <polyline points="55,82 55,112 145,112" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="42" y1="68" x2="68" y2="68" stroke="#10b981" stroke-width="2.4"/>
      <line x1="48" y1="82" x2="62" y2="82" stroke="currentColor" stroke-width="3.2"/>
      <text x="14" y="79" font-size="10" font-weight="700" fill="#10b981">100 V</text>
      <rect x="145" y="24" width="110" height="8" fill="#ef4444"/>
      <rect x="145" y="108" width="110" height="8" fill="#3b82f6"/>
      <rect x="150" y="34" width="100" height="72" fill="#0ea5e9" fill-opacity="0.22" stroke="#0ea5e9" stroke-width="1.4" stroke-dasharray="4 2"/>
      <text x="176" y="74" font-size="11" font-weight="700" fill="#0ea5e9">κ = 4</text>
      <text x="262" y="74" font-size="9.5" fill="currentColor">d = 2 mm</text>
    </svg>`
  };

  E['c2-capacitores-2'] = {
    caption: r`Capacitor esférico de radios $a$ ($+Q$) y $b$ ($-Q$) relleno con dieléctrico $\kappa$.`,
    svg: `<svg viewBox="0 0 250 175" class="w-full max-w-[250px] mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="125" cy="88" r="70" fill="#0ea5e9" fill-opacity="0.22" stroke="#3b82f6" stroke-width="2.6"/>
      <circle cx="125" cy="88" r="34" fill="#ef4444" fill-opacity="0.28" stroke="#ef4444" stroke-width="2.4"/>
      <line x1="125" y1="88" x2="159" y2="88" stroke="#ef4444" stroke-width="1.3"/>
      <line x1="125" y1="88" x2="174" y2="38" stroke="#3b82f6" stroke-width="1.3"/>
      <text x="139" y="84" font-size="10" font-weight="700" fill="#ef4444">a</text>
      <text x="172" y="34" font-size="10" font-weight="700" fill="#3b82f6">b (−Q)</text>
      <text x="114" y="92" font-size="10" font-weight="700" fill="#ef4444">+Q</text>
      <text x="80" y="48" font-size="11" font-weight="700" fill="#0ea5e9">κ</text>
    </svg>`
  };

  E['c2-circuitos-r-1'] = {
    caption: r`Conductor cilíndrico de cobre ($L=10\,\text{m}$, $A=1\,\text{mm}^2$): los electrones derivan en sentido opuesto a $I$ y $\vec{E}$.`,
    svg: `<svg viewBox="0 0 340 115" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <rect x="45" y="36" width="250" height="44" rx="8" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b" stroke-width="1.8"/>
      <ellipse cx="45" cy="58" rx="10" ry="22" fill="#f59e0b" fill-opacity="0.3" stroke="#f59e0b" stroke-width="1.6"/>
      <line x1="95" y1="50" x2="245" y2="50" stroke="#0ea5e9" stroke-width="2" marker-end="url(#m-sky)"/>
      <line x1="215" y1="68" x2="145" y2="68" stroke="#3b82f6" stroke-width="2" marker-end="url(#m-blue)"/>
      <circle cx="222" cy="68" r="5" fill="#3b82f6"/>
      <text x="148" y="44" font-size="10" font-weight="700" fill="#0ea5e9">I = 20 A , E →</text>
      <text x="144" y="96" font-size="10" font-weight="700" fill="#3b82f6">← v_d (electrones e⁻)</text>
      <text x="20" y="25" font-size="9.5" fill="currentColor">A = 1 mm²</text>
      <text x="142" y="22" font-size="9.5" fill="currentColor">L = 10 m, ΔV = 3,4 V</text>
    </svg>`
  };

  E['c2-circuitos-r-2'] = {
    caption: r`Circuito de dos mallas con voltímetros ideales (Certamen 2 2025-2): en la rama central $V_{R_2} = 90\,\text{V}$.`,
    svg: `<svg viewBox="0 0 360 185" class="w-full max-w-md mx-auto text-slate-700 dark:text-slate-200">
      <rect x="42" y="24" width="276" height="66" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <rect x="42" y="90" width="276" height="68" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <!-- Top branch: 75V, R1(V1), 20Ω(10V) -->
      <circle cx="42" cy="57" r="13" fill="#ffffff" class="dark:fill-slate-900" stroke="#10b981" stroke-width="1.6"/>
      <text x="31" y="61" font-size="9.5" font-weight="700" fill="#10b981">75V</text>
      <rect x="92" y="14" width="54" height="20" rx="4" fill="#ffffff" class="dark:fill-slate-900"/><rect x="92" y="14" width="54" height="20" rx="4" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-width="1.4"/>
      <text x="103" y="28" font-size="10" font-weight="700" fill="#f59e0b">R₁(V₁)</text>
      <rect x="195" y="14" width="76" height="20" rx="4" fill="#ffffff" class="dark:fill-slate-900"/><rect x="195" y="14" width="76" height="20" rx="4" fill="#0ea5e9" fill-opacity="0.22" stroke="#0ea5e9" stroke-width="1.4"/>
      <text x="202" y="28" font-size="9.5" font-weight="700" fill="#0ea5e9">20Ω (10V)</text>
      <!-- Middle branch: R2 (90V) -->
      <rect x="142" y="80" width="84" height="20" rx="4" fill="#ffffff" class="dark:fill-slate-900"/><rect x="142" y="80" width="84" height="20" rx="4" fill="#8b5cf6" fill-opacity="0.22" stroke="#8b5cf6" stroke-width="1.4"/>
      <text x="152" y="94" font-size="10" font-weight="700" fill="#8b5cf6">R₂ (90V)</text>
      <!-- Bottom branch: 10Ω(30V), 130V, R3(V3) -->
      <rect x="76" y="148" width="76" height="20" rx="4" fill="#ffffff" class="dark:fill-slate-900"/><rect x="76" y="148" width="76" height="20" rx="4" fill="#0ea5e9" fill-opacity="0.22" stroke="#0ea5e9" stroke-width="1.4"/>
      <text x="83" y="162" font-size="9.5" font-weight="700" fill="#0ea5e9">10Ω (30V)</text>
      <circle cx="192" cy="158" r="14" fill="#ffffff" class="dark:fill-slate-900" stroke="#10b981" stroke-width="1.6"/>
      <text x="179" y="162" font-size="9" font-weight="700" fill="#10b981">130V</text>
      <rect x="234" y="148" width="54" height="20" rx="4" fill="#ffffff" class="dark:fill-slate-900"/><rect x="234" y="148" width="54" height="20" rx="4" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-width="1.4"/>
      <text x="245" y="162" font-size="10" font-weight="700" fill="#f59e0b">R₃(V₃)</text>
      <text x="26" y="94" font-size="10" font-weight="700" fill="currentColor">F</text>
      <text x="325" y="94" font-size="10" font-weight="700" fill="currentColor">C</text>
      <text x="155" y="48" font-size="9.5" font-weight="700" fill="#ef4444">i₁ →</text>
      <text x="172" y="114" font-size="9.5" font-weight="700" fill="#8b5cf6">i₂ →</text>
      <text x="48" y="132" font-size="9.5" font-weight="700" fill="#10b981">↑ i₃</text>
    </svg>`
  };

  E['c2-lorentz-1'] = {
    caption: r`Partícula alfa ($\vec{v}_0 = v_0\hat{\imath}$) en $\vec{B} = 0{,}5(\hat{\imath}+\hat{k})$: solo la componente $B_z\hat{k}$ genera $\vec{F}_B$ en $-\hat{\jmath}$.`,
    svg: `<svg viewBox="0 0 280 155" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="40" y1="88" x2="250" y2="88" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="120" y1="145" x2="120" y2="16" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="120" y1="88" x2="190" y2="88" stroke="#10b981" stroke-width="2.4" marker-end="url(#m-green)"/>
      <line x1="120" y1="88" x2="178" y2="35" stroke="#0ea5e9" stroke-width="2.2" marker-end="url(#m-sky)"/>
      <line x1="120" y1="88" x2="120" y2="136" stroke="#ef4444" stroke-width="2.4" marker-end="url(#m-red)"/>
      <line x1="120" y1="88" x2="120" y2="38" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="4 2" marker-end="url(#m-amber)"/>
      <circle cx="120" cy="88" r="6" fill="#ef4444"/>
      <text x="196" y="84" font-size="10" font-weight="700" fill="#10b981">v₀ (+î)</text>
      <text x="182" y="38" font-size="10" font-weight="700" fill="#0ea5e9">B = 0,5(î+k̂)</text>
      <text x="128" y="138" font-size="10" font-weight="700" fill="#ef4444">F_B (−ĵ)</text>
      <text x="128" y="42" font-size="10" font-weight="700" fill="#f59e0b">E_sel (+ĵ)</text>
    </svg>`
  };

  E['c2-lorentz-2'] = {
    caption: r`Espectrómetro de masas ($\vec{B} = B_0\hat{k}$ saliente): iones positivos curvan a la derecha ($R_1, R_2$) y negativos a la izquierda ($R_3$).`,
    svg: `<svg viewBox="0 0 320 150" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <line x1="20" y1="118" x2="300" y2="118" stroke="currentColor" stroke-width="2.5"/>
      <text x="26" y="32" font-size="11" opacity="0.45" fill="#0ea5e9">⊙    ⊙    ⊙    ⊙    ⊙    ⊙</text>
      <path d="M 160 118 A 32 32 0 0 1 224 118" fill="none" stroke="#ef4444" stroke-width="2"/>
      <path d="M 160 118 A 58 58 0 0 1 276 118" fill="none" stroke="#f59e0b" stroke-width="2"/>
      <path d="M 160 118 A 48 48 0 0 0 64 118" fill="none" stroke="#3b82f6" stroke-width="2"/>
      <line x1="160" y1="142" x2="160" y2="104" stroke="#10b981" stroke-width="2.2" marker-end="url(#m-green)"/>
      <text x="166" y="142" font-size="10" font-weight="700" fill="#10b981">v₀ (+ĵ)</text>
      <text x="218" y="135" font-size="9.5" font-weight="700" fill="#ef4444">q₁ (+)</text>
      <text x="266" y="135" font-size="9.5" font-weight="700" fill="#f59e0b">q₂ (+)</text>
      <text x="52" y="135" font-size="9.5" font-weight="700" fill="#3b82f6">q₃ (−)</text>
      <text x="252" y="45" font-size="9.5" font-weight="700" fill="#0ea5e9">B (+k̂)</text>
    </svg>`
  };

  E['c2-fuerza-corriente-1'] = {
    caption: r`Dos cables paralelos muy largos separados $d = 2{,}0\,\text{mm}$ que se atraen mutuamente.`,
    svg: `<svg viewBox="0 0 260 140" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="82" y1="124" x2="82" y2="20" stroke="#0ea5e9" stroke-width="2.8" marker-end="url(#m-sky)"/>
      <line x1="178" y1="124" x2="178" y2="20" stroke="#0ea5e9" stroke-width="2.8" marker-end="url(#m-sky)"/>
      <line x1="84" y1="74" x2="118" y2="74" stroke="#10b981" stroke-width="2.2" marker-end="url(#m-green)"/>
      <line x1="176" y1="74" x2="142" y2="74" stroke="#10b981" stroke-width="2.2" marker-end="url(#m-green)"/>
      <text x="42" y="34" font-size="10" font-weight="700" fill="#0ea5e9">I₁=0,5A</text>
      <text x="184" y="34" font-size="10" font-weight="700" fill="#0ea5e9">I₂=0,9A</text>
      <text x="90" y="66" font-size="9.5" font-weight="700" fill="#10b981">F₂→₁</text>
      <text x="148" y="66" font-size="9.5" font-weight="700" fill="#10b981">F₁→₂</text>
      <text x="114" y="114" font-size="9.5" fill="currentColor">← d = 2 mm →</text>
    </svg>`
  };

  E['c2-fuerza-corriente-2'] = {
    caption: r`Espira semicircular de radio $R$ con corriente $I$ antihoraria: $\vec{F}_{\text{recto}}$ y $\vec{F}_{\text{arco}}$ son opuestas y suman $\vec{0}$.`,
    svg: `<svg viewBox="0 0 280 155" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="30" y1="112" x2="255" y2="112" stroke="currentColor" stroke-width="1" opacity="0.45" marker-end="url(#m-curr)"/>
      <line x1="140" y1="145" x2="140" y2="14" stroke="currentColor" stroke-width="1" opacity="0.45" marker-end="url(#m-curr)"/>
      <path d="M 210 112 A 70 70 0 0 0 70 112 Z" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9" stroke-width="2.6"/>
      <line x1="140" y1="42" x2="140" y2="16" stroke="#10b981" stroke-width="2.2" marker-end="url(#m-green)"/>
      <line x1="140" y1="112" x2="140" y2="140" stroke="#ef4444" stroke-width="2.2" marker-end="url(#m-red)"/>
      <text x="148" y="25" font-size="10" font-weight="700" fill="#10b981">F_arco (+2IRB₀)</text>
      <text x="148" y="140" font-size="10" font-weight="700" fill="#ef4444">F_recto (−2IRB₀)</text>
      <text x="176" y="64" font-size="10" font-weight="700" fill="#0ea5e9">I (antihor.)</text>
      <text x="206" y="128" font-size="9.5" fill="currentColor">+R</text>
      <text x="60" y="128" font-size="9.5" fill="currentColor">−R</text>
    </svg>`
  };

  E['c2-biot-savart-1'] = {
    caption: r`Espira circular de radio $R$ en el plano $xy$: por Biot-Savart, $\vec{B}(z)$ apunta en $+\hat{k}$ sobre el eje de simetría.`,
    svg: `<svg viewBox="0 0 280 175" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <ellipse cx="140" cy="124" rx="74" ry="20" fill="none" stroke="#0ea5e9" stroke-width="2.8"/>
      <line x1="140" y1="158" x2="140" y2="16" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="212" y1="122" x2="144" y2="48" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4 2" marker-end="url(#m-amber)"/>
      <line x1="140" y1="45" x2="140" y2="18" stroke="#10b981" stroke-width="2.5" marker-end="url(#m-green)"/>
      <circle cx="140" cy="45" r="4" fill="#10b981"/>
      <text x="150" y="26" font-size="10" font-weight="700" fill="#10b981">B(z) (+k̂)</text>
      <text x="102" y="48" font-size="10" font-weight="700" fill="#10b981">P(0,0,z)</text>
      <text x="184" y="84" font-size="10" font-weight="700" fill="#f59e0b">r = √(R²+z²)</text>
      <text x="165" y="154" font-size="10" font-weight="700" fill="#0ea5e9">I antihoraria (R)</text>
    </svg>`
  };

  E['c2-biot-savart-2'] = {
    caption: r`Alambre infinito sobre el eje $x$ tangente a una espira circular de radio $R$ centrada en $O(0, R)$.`,
    svg: `<svg viewBox="0 0 290 155" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="25" y1="124" x2="265" y2="124" stroke="#0ea5e9" stroke-width="2.6" marker-end="url(#m-sky)"/>
      <circle cx="145" cy="72" r="52" fill="#0ea5e9" fill-opacity="0.1" stroke="#0ea5e9" stroke-width="2.6"/>
      <circle cx="145" cy="72" r="7" fill="#10b981" fill-opacity="0.25" stroke="#10b981" stroke-width="1.5"/>
      <circle cx="145" cy="72" r="2.2" fill="#10b981"/>
      <line x1="145" y1="72" x2="197" y2="72" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 2"/>
      <text x="164" y="67" font-size="10" fill="currentColor">R</text>
      <text x="128" y="92" font-size="10" font-weight="700" fill="#10b981">O: B_neto ⊙</text>
      <text x="42" y="116" font-size="10" font-weight="700" fill="#0ea5e9">I →</text>
      <text x="234" y="116" font-size="10" font-weight="700" fill="#0ea5e9">I →</text>
    </svg>`
  };

  E['c2-biot-savart-3'] = {
    caption: r`Espira cuadrada de lado $a$ en el plano $xy$ (Certamen 2 2025-2): se calcula primero $\vec{B}_{AB}(z)$ y por simetría el total en $z=3a$ es $4 B_{AB,z}\,\hat{k}$.`,
    svg: `<svg viewBox="0 0 300 175" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <polygon points="80,148 190,148 228,112 118,112" fill="#0ea5e9" fill-opacity="0.14" stroke="#0ea5e9" stroke-width="2.4"/>
      <line x1="190" y1="148" x2="228" y2="112" stroke="#ef4444" stroke-width="3.2"/>
      <line x1="154" y1="162" x2="154" y2="16" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <circle cx="154" cy="44" r="4.5" fill="#10b981"/>
      <line x1="209" y1="130" x2="157" y2="48" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#m-amber)"/>
      <line x1="154" y1="44" x2="154" y2="18" stroke="#10b981" stroke-width="2.4" marker-end="url(#m-green)"/>
      <text x="196" y="158" font-size="10" font-weight="700" fill="#ef4444">A</text>
      <text x="232" y="114" font-size="10" font-weight="700" fill="#ef4444">B (x=+a/2)</text>
      <text x="162" y="46" font-size="10" font-weight="700" fill="#10b981">P(0,0,z) · B_tot (+k̂)</text>
      <text x="128" y="142" font-size="10" fill="#0ea5e9">a × a</text>
    </svg>`
  };

  // =========================================================================
  // SECCIÓN 3: CERTAMEN 3 — FIGURAS DE EJERCICIOS Y DESARROLLO
  // =========================================================================
  E['c3-ampere-1'] = {
    caption: r`Solenoide ideal con loop amperiano rectangular (izq.) y cable sólido uniforme con loops $r<R$ y $r>R$ (der.).`,
    svg: `<svg viewBox="0 0 360 135" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <text x="24" y="42" font-size="11" fill="#0ea5e9">⊙  ⊙  ⊙  ⊙  ⊙</text>
      <text x="24" y="96" font-size="11" fill="#0ea5e9">⊗  ⊗  ⊗  ⊗  ⊗</text>
      <rect x="44" y="20" width="84" height="48" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 2"/>
      <line x1="28" y1="68" x2="154" y2="68" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <text x="78" y="122" font-size="9.5" font-weight="700" fill="#10b981">B = μ₀nI</text>
      <circle cx="272" cy="68" r="34" fill="#0ea5e9" fill-opacity="0.22" stroke="#0ea5e9" stroke-width="1.8"/>
      <circle cx="272" cy="68" r="20" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="3 2"/>
      <circle cx="272" cy="68" r="48" fill="none" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3 2"/>
      <text x="266" y="72" font-size="10" font-weight="700" fill="#0ea5e9">I</text>
      <text x="234" y="128" font-size="9.5" fill="currentColor">Cable sólido (R)</text>
    </svg>`
  };

  E['c3-ampere-2'] = {
    caption: r`Cable cilíndrico de radio $a$ con densidad radial decreciente $\vec{J}(r) = 2J_0(1 - r^2/a^2)\hat{k}$.`,
    svg: `<svg viewBox="0 0 280 155" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="95" cy="78" r="56" fill="#0ea5e9" fill-opacity="0.16" stroke="#0ea5e9" stroke-width="1.8"/>
      <circle cx="95" cy="78" r="34" fill="#0ea5e9" fill-opacity="0.2" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4 3"/>
      <circle cx="95" cy="78" r="14" fill="#0ea5e9" fill-opacity="0.32"/>
      <line x1="95" y1="78" x2="129" y2="78" stroke="#10b981" stroke-width="1.3"/>
      <line x1="95" y1="78" x2="95" y2="22" stroke="#0ea5e9" stroke-width="1.3"/>
      <text x="108" y="74" font-size="9.5" font-weight="700" fill="#10b981">r</text>
      <text x="100" y="42" font-size="10" font-weight="700" fill="#0ea5e9">a</text>
      <text x="166" y="54" font-size="10" font-weight="700" fill="#0ea5e9">J(r) máxima en r=0</text>
      <text x="166" y="74" font-size="9.5" fill="currentColor">J(a) = 0 en borde</text>
      <text x="166" y="96" font-size="9.5" font-weight="700" fill="#10b981">dA = 2πr' dr'</text>
    </svg>`
  };

  E['c3-faraday-1'] = {
    caption: r`Vista lateral: $\vec{B}$ forma un ángulo de elevación $\phi(t) = k+\omega t$ con el plano de la espira, luego $B_\perp = B_0\sin\phi(t)$.`,
    svg: `<svg viewBox="0 0 280 140" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="35" y1="108" x2="245" y2="108" stroke="currentColor" stroke-width="3"/>
      <line x1="140" y1="108" x2="140" y2="24" stroke="#10b981" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#m-green)"/>
      <line x1="140" y1="108" x2="218" y2="44" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#m-sky)"/>
      <path d="M 182 108 A 42 42 0 0 0 173 81" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="186" y="96" font-size="10" font-weight="700" fill="#f59e0b">φ(t)</text>
      <text x="218" y="40" font-size="10.5" font-weight="700" fill="#0ea5e9">B₀</text>
      <text x="148" y="34" font-size="10" font-weight="700" fill="#10b981">n̂ (+k̂)</text>
      <text x="95" y="126" font-size="9.5" fill="currentColor">Espira cuadrada (a × a)</text>
    </svg>`
  };

  E['c3-faraday-2'] = {
    caption: r`Espira fija de ancho $L$ y altura $H$ (desde $y=C$ hasta $y=C+H$) en campo decreciente $\vec{B}(y,t) = \alpha y^2 e^{-\beta t}\hat{k}$.`,
    svg: `<svg viewBox="0 0 280 165" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="35" y1="142" x2="255" y2="142" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <line x1="55" y1="152" x2="55" y2="14" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#m-curr)"/>
      <rect x="55" y="36" width="145" height="72" fill="#0ea5e9" fill-opacity="0.16" stroke="#0ea5e9" stroke-width="2.4"/>
      <text x="82" y="76" font-size="12" opacity="0.6" fill="#0ea5e9">⊙   ⊙   ⊙   ⊙</text>
      <line x1="108" y1="30" x2="150" y2="30" stroke="#ef4444" stroke-width="1.8" marker-end="url(#m-red)"/>
      <text x="22" y="112" font-size="9.5" fill="currentColor">C</text>
      <text x="10" y="42" font-size="9.5" fill="currentColor">C+H</text>
      <text x="206" y="76" font-size="10" font-weight="700" fill="currentColor">H</text>
      <text x="122" y="126" font-size="10" font-weight="700" fill="currentColor">L</text>
      <text x="90" y="22" font-size="9.5" font-weight="700" fill="#ef4444">← I_ind (antihor.)</text>
    </svg>`
  };

  E['c3-inductancia-1'] = {
    caption: r`Toroide de radio medio $R$, sección transversal $A$ ($R \gg \sqrt{A}$) y $N$ vueltas.`,
    svg: `<svg viewBox="0 0 250 160" class="w-full max-w-[250px] mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="125" cy="80" r="60" fill="none" stroke="#0ea5e9" stroke-width="22" opacity="0.22"/>
      <circle cx="125" cy="80" r="71" fill="none" stroke="#0ea5e9" stroke-width="1.8"/>
      <circle cx="125" cy="80" r="49" fill="none" stroke="#0ea5e9" stroke-width="1.8"/>
      <circle cx="125" cy="80" r="60" fill="none" stroke="#10b981" stroke-width="1.6" stroke-dasharray="4 3"/>
      <line x1="125" y1="80" x2="185" y2="80" stroke="currentColor" stroke-width="1.3"/>
      <text x="148" y="75" font-size="10" font-weight="700" fill="currentColor">R</text>
      <text x="92" y="154" font-size="9.5" font-weight="700" fill="#10b981">N vueltas · Área A</text>
    </svg>`
  };

  E['c3-inductancia-2'] = {
    caption: r`Alambre infinito con $I(t)=I_0 e^{-t/\tau}$ junto a una espira rectangular desde $x=a$ hasta $x=2a$ de altura $b$.`,
    svg: `<svg viewBox="0 0 290 155" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="65" y1="142" x2="65" y2="16" stroke="#0ea5e9" stroke-width="3" marker-end="url(#m-sky)"/>
      <rect x="135" y="34" width="76" height="84" fill="#f59e0b" fill-opacity="0.14" stroke="#f59e0b" stroke-width="2.2"/>
      <rect x="164" y="34" width="12" height="84" fill="#10b981" fill-opacity="0.35"/>
      <text x="150" y="78" font-size="11" opacity="0.55" fill="#0ea5e9">⊗  ⊗</text>
      <text x="20" y="36" font-size="10" font-weight="700" fill="#0ea5e9">I(t) ↑</text>
      <text x="92" y="132" font-size="9.5" fill="currentColor">← a →</text>
      <text x="156" y="132" font-size="9.5" fill="currentColor">← a →</text>
      <text x="220" y="80" font-size="10" font-weight="700" fill="#f59e0b">b</text>
      <text x="155" y="25" font-size="9.5" font-weight="700" fill="#10b981">dx (x)</text>
    </svg>`
  };

  E['c3-inductancia-3'] = {
    caption: r`Rollo plano de $N$ vueltas y radio $R$ con pequeña espira concéntrica de radio $r \ll R$ en su centro (Certamen 3 2026-1).`,
    svg: `<svg viewBox="0 0 260 170" class="w-full max-w-[260px] mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="130" cy="85" r="68" fill="none" stroke="#0ea5e9" stroke-width="4"/>
      <circle cx="130" cy="85" r="62" fill="none" stroke="#0ea5e9" stroke-width="1.2" opacity="0.5"/>
      <circle cx="130" cy="85" r="18" fill="#f59e0b" fill-opacity="0.2" stroke="#f59e0b" stroke-width="2.2"/>
      <circle cx="130" cy="85" r="2.5" fill="#10b981"/>
      <line x1="130" y1="85" x2="198" y2="85" stroke="#0ea5e9" stroke-width="1.2" stroke-dasharray="3 2"/>
      <text x="164" y="80" font-size="10" font-weight="700" fill="#0ea5e9">R (N)</text>
      <text x="120" y="61" font-size="9.5" font-weight="700" fill="#f59e0b">r ≪ R</text>
      <text x="72" y="166" font-size="9.5" font-weight="700" fill="#10b981">B_centro = μ₀NI/(2R) ⊙</text>
    </svg>`
  };

  E['c3-maxwell-1'] = {
    caption: r`Transformador reductor ideal de poste: $11\,\text{kV}$ ($N_p = 5000$) a $220\,\text{V}$ ($N_s = 100$), conservando $P = 2{,}2\,\text{kW}$.`,
    svg: `<svg viewBox="0 0 320 130" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <rect x="85" y="22" width="150" height="86" rx="6" fill="none" stroke="#64748b" stroke-width="10" opacity="0.4"/>
      <rect x="70" y="34" width="30" height="62" rx="4" fill="#0ea5e9" fill-opacity="0.28" stroke="#0ea5e9" stroke-width="1.8"/>
      <rect x="220" y="44" width="30" height="42" rx="4" fill="#10b981" fill-opacity="0.28" stroke="#10b981" stroke-width="1.8"/>
      <text x="10" y="56" font-size="10" font-weight="700" fill="#0ea5e9">11 kV AC</text>
      <text x="16" y="74" font-size="9.5" fill="currentColor">N_p=5000</text>
      <text x="256" y="56" font-size="10" font-weight="700" fill="#10b981">220 V</text>
      <text x="256" y="74" font-size="9.5" fill="currentColor">2,2 kW</text>
      <text x="134" y="68" font-size="9.5" font-weight="700" fill="#f59e0b">Núcleo Fe</text>
    </svg>`
  };

  E['c3-maxwell-2'] = {
    caption: r`Capacitor circular de radio $R=10\,\text{cm}$ cargándose con $I=2{,}0\,\text{A}$: entre placas el campo $\vec{B}$ lo genera $I_d$.`,
    svg: `<svg viewBox="0 0 300 140" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <line x1="18" y1="70" x2="105" y2="70" stroke="#0ea5e9" stroke-width="2.6" marker-end="url(#m-sky)"/>
      <line x1="195" y1="70" x2="282" y2="70" stroke="#0ea5e9" stroke-width="2.6" marker-end="url(#m-sky)"/>
      <ellipse cx="108" cy="70" rx="8" ry="44" fill="#ef4444" fill-opacity="0.28" stroke="#ef4444" stroke-width="2"/>
      <ellipse cx="192" cy="70" rx="8" ry="44" fill="#3b82f6" fill-opacity="0.28" stroke="#3b82f6" stroke-width="2"/>
      <ellipse cx="150" cy="70" rx="6" ry="26" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4 2"/>
      <line x1="120" y1="54" x2="178" y2="54" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#m-amber)"/>
      <line x1="120" y1="86" x2="178" y2="86" stroke="#f59e0b" stroke-width="1.6" marker-end="url(#m-amber)"/>
      <text x="36" y="60" font-size="10" font-weight="700" fill="#0ea5e9">I = 2 A</text>
      <text x="128" y="128" font-size="9.5" font-weight="700" fill="#10b981">Loop r &lt; R</text>
      <text x="135" y="45" font-size="9.5" font-weight="700" fill="#f59e0b">E(t)</text>
    </svg>`
  };

  E['c3-maxwell-3'] = {
    caption: r`Onda electromagnética plana propagándose en $+\hat{\imath}$: $\vec{E}$ oscila en $\hat{\jmath}$, $\vec{B}$ oscila en fase en $\hat{k}$, con $c = \omega/k = 1/\sqrt{\mu_0\varepsilon_0}$.`,
    svg: `<svg viewBox="0 0 340 150" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <line x1="30" y1="78" x2="322" y2="78" stroke="currentColor" stroke-width="1.3" opacity="0.55" marker-end="url(#m-curr)"/>
      <line x1="48" y1="138" x2="48" y2="16" stroke="currentColor" stroke-width="1.2" opacity="0.45" marker-end="url(#m-curr)"/>
      <path d="M 48 78 Q 92 14 136 78 T 224 78 T 308 78" fill="none" stroke="#ef4444" stroke-width="2.4"/>
      <path d="M 48 78 Q 92 110 136 78 T 224 78 T 308 78" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-dasharray="5 3"/>
      <line x1="92" y1="78" x2="92" y2="48" stroke="#ef4444" stroke-width="1.6" marker-end="url(#m-red)"/>
      <line x1="92" y1="78" x2="92" y2="96" stroke="#0ea5e9" stroke-width="1.6" marker-end="url(#m-sky)"/>
      <text x="312" y="94" font-size="10" font-weight="700" fill="currentColor">x (c)</text>
      <text x="54" y="22" font-size="10" font-weight="700" fill="#ef4444">E (ĵ)</text>
      <text x="100" y="112" font-size="10" font-weight="700" fill="#0ea5e9">B (k̂)</text>
    </svg>`
  };

  // =========================================================================
  // SECCIÓN 4: CONCEPTUAL — FIGURAS DE EJERCICIOS
  // =========================================================================
  E['s4-conc-c1-1'] = {
    caption: r`El campo $\vec{E}$ de $Q$ existe en todo punto vacío; la fuerza $\vec{F}=q_0\vec{E}$ solo aparece donde se coloca una carga de prueba $q_0$.`,
    svg: `<svg viewBox="0 0 320 110" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="48" cy="56" r="11" fill="#ef4444"/><text x="41" y="60" font-size="10" font-weight="700" fill="#fff">+Q</text>
      <line x1="64" y1="56" x2="146" y2="56" stroke="#0ea5e9" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#m-sky)"/>
      <circle cx="152" cy="56" r="4" fill="none" stroke="#0ea5e9" stroke-width="1.8"/>
      <text x="108" y="42" font-size="9.5" font-weight="700" fill="#0ea5e9">Vacío: E ≠ 0, F = 0</text>
      <line x1="162" y1="56" x2="236" y2="56" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#m-sky)"/>
      <circle cx="246" cy="56" r="8" fill="#10b981"/><text x="239" y="60" font-size="9.5" font-weight="700" fill="#fff">q₀</text>
      <line x1="255" y1="56" x2="302" y2="56" stroke="#ef4444" stroke-width="2.4" marker-end="url(#m-red)"/>
      <text x="230" y="38" font-size="9.5" font-weight="700" fill="#ef4444">Con q₀: F = q₀E</text>
    </svg>`
  };

  E['s4-conc-c1-3'] = {
    caption: r`Carga $+q$ descentrada dentro de un cascarón conductor (Certamen 1 2025-1): cara interna no uniforme (apantalla), cara externa completamente uniforme.`,
    svg: `<svg viewBox="0 0 260 185" class="w-full max-w-[260px] mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="130" cy="92" r="76" fill="#64748b" fill-opacity="0.28" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="130" cy="92" r="48" fill="#ffffff" class="dark:fill-slate-900" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="154" cy="84" r="8" fill="#ef4444"/><text x="148" y="88" font-size="9.5" font-weight="700" fill="#fff">+q</text>
      <!-- concentrated minus on right inner wall -->
      <text x="172" y="76" font-size="11" font-weight="700" fill="#3b82f6">−</text>
      <text x="174" y="90" font-size="11" font-weight="700" fill="#3b82f6">−</text>
      <text x="170" y="104" font-size="11" font-weight="700" fill="#3b82f6">−</text>
      <text x="88" y="96" font-size="10" opacity="0.65" fill="#3b82f6">−</text>
      <!-- uniform plus on outer wall -->
      <text x="126" y="12" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <text x="126" y="179" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <text x="44" y="96" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <text x="208" y="96" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <text x="68" y="34" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <text x="186" y="34" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <text x="68" y="156" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <text x="186" y="156" font-size="10" font-weight="700" fill="#ef4444">+</text>
      <text x="90" y="114" font-size="8.5" fill="currentColor">E=0 en metal</text>
    </svg>`
  };

  E['s4-conc-c2-1'] = {
    caption: r`Analogía física en circuito: $\Delta V$ es el desnivel energético por unidad de carga que impulsa el flujo neto de carga $I = dq/dt$.`,
    svg: `<svg viewBox="0 0 320 115" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <rect x="42" y="22" width="236" height="72" rx="10" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="42" cy="58" r="14" fill="#ffffff" class="dark:fill-slate-900" stroke="#10b981" stroke-width="1.8"/>
      <text x="31" y="62" font-size="10" font-weight="700" fill="#10b981">ΔV</text>
      <rect x="135" y="12" width="52" height="20" rx="4" fill="#f59e0b" fill-opacity="0.25" stroke="#f59e0b" stroke-width="1.6"/>
      <text x="156" y="26" font-size="10" font-weight="700" fill="#f59e0b">R</text>
      <line x1="90" y1="84" x2="220" y2="84" stroke="#0ea5e9" stroke-width="2" marker-end="url(#m-sky)"/>
      <text x="122" y="78" font-size="10" font-weight="700" fill="#0ea5e9">I = dq/dt →</text>
    </svg>`
  };

  E['s4-conc-c2-2'] = {
    caption: r`Conexión en serie aditiva (+ con −) de tres capacitores cargados sobre $R$ para sumar $V_{\text{máx}} = 3Q/C$.`,
    svg: `<svg viewBox="0 0 340 120" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <polyline points="26,56 58,56" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="58" y1="38" x2="58" y2="74" stroke="#ef4444" stroke-width="2.6"/><line x1="68" y1="38" x2="68" y2="74" stroke="#3b82f6" stroke-width="2.6"/>
      <line x1="68" y1="56" x2="112" y2="56" stroke="currentColor" stroke-width="1.8"/>
      <line x1="112" y1="38" x2="112" y2="74" stroke="#ef4444" stroke-width="2.6"/><line x1="122" y1="38" x2="122" y2="74" stroke="#3b82f6" stroke-width="2.6"/>
      <line x1="122" y1="56" x2="166" y2="56" stroke="currentColor" stroke-width="1.8"/>
      <line x1="166" y1="38" x2="166" y2="74" stroke="#ef4444" stroke-width="2.6"/><line x1="176" y1="38" x2="176" y2="74" stroke="#3b82f6" stroke-width="2.6"/>
      <polyline points="176,56 232,56 232,96 26,96 26,56" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <rect x="218" y="64" width="28" height="22" rx="4" fill="#f59e0b" fill-opacity="0.25" stroke="#f59e0b" stroke-width="1.6"/>
      <text x="228" y="79" font-size="10" font-weight="700" fill="#f59e0b">R</text>
      <text x="50" y="32" font-size="9.5" font-weight="700" fill="#ef4444">+ −</text>
      <text x="104" y="32" font-size="9.5" font-weight="700" fill="#ef4444">+ −</text>
      <text x="158" y="32" font-size="9.5" font-weight="700" fill="#ef4444">+ −</text>
      <text x="258" y="76" font-size="10" font-weight="700" fill="#10b981">V_R = 3V₀</text>
    </svg>`
  };

  E['s4-conc-c2-3'] = {
    caption: r`Malla con $\varepsilon = 2000\,\text{V}$ y capacitor medido a $\frac{3}{4}d$ ($\Delta V_{ab} = -1800\,\text{V} \Rightarrow V_{\text{total}} = 2400\,\text{V}$).`,
    svg: `<svg viewBox="0 0 330 140" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <polyline points="42,42 42,115 268,115 268,42 195,42" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="42" y1="42" x2="122" y2="42" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="42" cy="78" r="16" fill="#ffffff" class="dark:fill-slate-900" stroke="#10b981" stroke-width="1.8"/>
      <text x="29" y="82" font-size="8.5" font-weight="700" fill="#10b981">2000V</text>
      <rect x="132" y="104" width="66" height="22" rx="4" fill="#f59e0b" fill-opacity="0.25" stroke="#f59e0b" stroke-width="1.6"/>
      <text x="142" y="119" font-size="9.5" font-weight="700" fill="#f59e0b">IR=400V</text>
      <line x1="122" y1="18" x2="122" y2="66" stroke="#ef4444" stroke-width="3"/>
      <line x1="195" y1="18" x2="195" y2="66" stroke="#3b82f6" stroke-width="3"/>
      <circle cx="177" cy="42" r="4" fill="#f59e0b"/>
      <text x="116" y="13" font-size="10" font-weight="700" fill="#ef4444">a (+)</text>
      <text x="172" y="34" font-size="10" font-weight="700" fill="#f59e0b">b</text>
      <text x="192" y="13" font-size="10" font-weight="700" fill="#3b82f6">c (−)</text>
      <text x="135" y="78" font-size="9.5" fill="currentColor">← 3d/4 →</text>
      <line x1="112" y1="30" x2="72" y2="30" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <text x="64" y="23" font-size="9.5" font-weight="700" fill="#ef4444">I real (descarga)</text>
    </svg>`
  };

  E['s4-conc-c3-1'] = {
    caption: r`Transformador ideal: el núcleo ferromagnético lleva el mismo $\Phi_B(t)$ a las $N_p$ vueltas del primario y las $N_s$ del secundario.`,
    svg: `<svg viewBox="0 0 280 120" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <rect x="65" y="18" width="150" height="84" rx="6" fill="none" stroke="#64748b" stroke-width="10" opacity="0.4"/>
      <rect x="52" y="34" width="26" height="52" rx="4" fill="#0ea5e9" fill-opacity="0.3" stroke="#0ea5e9" stroke-width="1.8"/>
      <rect x="202" y="34" width="26" height="52" rx="4" fill="#f59e0b" fill-opacity="0.3" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="12" y="64" font-size="10" font-weight="700" fill="#0ea5e9">ε_p (N_p)</text>
      <text x="234" y="64" font-size="10" font-weight="700" fill="#f59e0b">ε_s (N_s)</text>
      <text x="108" y="64" font-size="9.5" font-weight="700" fill="#10b981">dΦ_B/dt ≠ 0</text>
    </svg>`
  };

  E['s4-conc-c3-2'] = {
    caption: r`Cocina de inducción: el campo alterno $\vec{B}(t)$ induce corrientes parásitas y calor Joule ($I^2 R$) en el acero conductor, pero no en la greda aislante.`,
    svg: `<svg viewBox="0 0 340 130" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <!-- Steel pot -->
      <rect x="35" y="28" width="100" height="56" rx="5" fill="#64748b" fill-opacity="0.35" stroke="#0ea5e9" stroke-width="2"/>
      <ellipse cx="85" cy="74" rx="34" ry="8" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 2"/>
      <line x1="85" y1="112" x2="85" y2="86" stroke="#10b981" stroke-width="2" marker-end="url(#m-green)"/>
      <text x="48" y="50" font-size="10" font-weight="700" fill="#0ea5e9">Olla Acero</text>
      <text x="45" y="104" font-size="9" font-weight="700" fill="#ef4444">I_ind → Calor ✓</text>
      <!-- Clay pot -->
      <rect x="200" y="28" width="100" height="56" rx="5" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-width="2"/>
      <line x1="250" y1="112" x2="250" y2="86" stroke="#10b981" stroke-width="2" marker-end="url(#m-green)"/>
      <text x="215" y="50" font-size="10" font-weight="700" fill="#f59e0b">Olla Greda</text>
      <text x="206" y="104" font-size="9" fill="currentColor">Aislante: I ≈ 0 ✗</text>
      <text x="128" y="124" font-size="9.5" font-weight="700" fill="#10b981">Bobina AC → B(t) variable</text>
    </svg>`
  };

  E['s4-conc-c3-3'] = {
    caption: r`Generador Vortex (Certamen 3 2025-2): el imán axial alinea $\vec{B}\parallel\hat{n}$ de la bobina (máximo $\Phi_B$); el radial deja $\vec{B}\perp\hat{n}$ ($\Phi_B\approx 0$).`,
    svg: `<svg viewBox="0 0 360 135" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <!-- Axial magnet -->
      <rect x="22" y="26" width="54" height="72" fill="#ef4444" fill-opacity="0.28" stroke="#ef4444" stroke-width="1.6"/>
      <rect x="76" y="26" width="54" height="72" fill="#3b82f6" fill-opacity="0.28" stroke="#3b82f6" stroke-width="1.6"/>
      <rect x="64" y="42" width="24" height="40" rx="3" fill="#10b981" fill-opacity="0.35" stroke="#10b981" stroke-width="1.8"/>
      <line x1="34" y1="62" x2="122" y2="62" stroke="#0ea5e9" stroke-width="2" marker-end="url(#m-sky)"/>
      <text x="38" y="42" font-size="10" font-weight="700" fill="#ef4444">N</text>
      <text x="104" y="42" font-size="10" font-weight="700" fill="#3b82f6">S</text>
      <text x="26" y="118" font-size="9.5" font-weight="700" fill="#10b981">Axial: B ∥ n̂ (Eficiente ✓)</text>
      <!-- Radial magnet -->
      <circle cx="268" cy="62" r="42" fill="#3b82f6" fill-opacity="0.2" stroke="#3b82f6" stroke-width="1.6"/>
      <circle cx="268" cy="62" r="24" fill="#ef4444" fill-opacity="0.22" stroke="#ef4444" stroke-width="1.6"/>
      <circle cx="268" cy="62" r="10" fill="#10b981" fill-opacity="0.4" stroke="#10b981" stroke-width="1.6"/>
      <line x1="268" y1="36" x2="268" y2="18" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#m-sky)"/>
      <line x1="268" y1="88" x2="268" y2="106" stroke="#0ea5e9" stroke-width="1.8" marker-end="url(#m-sky)"/>
      <text x="200" y="122" font-size="9.5" font-weight="700" fill="#ef4444">Radial: B ⊥ n̂ (Ineficiente ✗)</text>
    </svg>`
  };

  // =========================================================================
  // ESQUEMAS DE DESARROLLO / SOLUCIONARIO PARA PROBLEMAS CLAVE
  // =========================================================================
  S['c1-coulomb-3'] = {
    caption: r`Descomposición en el origen $O$ (eje de simetría $y=-x$) y fuerzas individuales sobre $Q$ en $C(a,a,0)$.`,
    svg: `<svg viewBox="0 0 340 130" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="90" cy="72" r="5" fill="#f59e0b"/>
      <line x1="90" y1="72" x2="45" y2="72" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <line x1="90" y1="72" x2="90" y2="27" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <line x1="90" y1="72" x2="45" y2="27" stroke="#10b981" stroke-width="2.4" marker-end="url(#m-green)"/>
      <text x="22" y="24" font-size="9.5" font-weight="700" fill="#10b981">F_neta (−î+ĵ)</text>
      <text x="48" y="114" font-size="9.5" fill="currentColor">En origen O(0,0)</text>
      <line x1="168" y1="15" x2="168" y2="120" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.25"/>
      <circle cx="248" cy="72" r="5" fill="#f59e0b"/>
      <line x1="248" y1="72" x2="248" y2="22" stroke="#ef4444" stroke-width="2" marker-end="url(#m-red)"/>
      <line x1="248" y1="72" x2="202" y2="72" stroke="#3b82f6" stroke-width="2" marker-end="url(#m-blue)"/>
      <line x1="248" y1="72" x2="274" y2="38" stroke="#0ea5e9" stroke-width="2" marker-end="url(#m-sky)"/>
      <text x="254" y="26" font-size="9" font-weight="700" fill="#ef4444">F₁ (+ĵ)</text>
      <text x="180" y="65" font-size="9" font-weight="700" fill="#3b82f6">F₃ (−î)</text>
      <text x="278" y="42" font-size="9" font-weight="700" fill="#0ea5e9">F₂</text>
      <text x="218" y="114" font-size="9.5" fill="currentColor">En C(a, a)</text>
    </svg>`
  };

  S['c2-circuitos-r-3'] = {
    caption: r`Secuencia de reducción en la red $(a,b)$: $20\parallel 60 = 15\to +5 = 20\to \parallel 60 = 15\to +5 = 20\,\Omega$.`,
    svg: `<svg viewBox="0 0 380 86" class="w-full max-w-md mx-auto text-slate-700 dark:text-slate-200">
      <rect x="8" y="20" width="76" height="44" rx="8" fill="#0ea5e9" fill-opacity="0.16" stroke="#0ea5e9" stroke-width="1.4"/>
      <text x="16" y="39" font-size="9.5" font-weight="700" fill="#0ea5e9">20Ω ∥ 60Ω</text>
      <text x="24" y="55" font-size="9.5" fill="currentColor">= 15 Ω</text>
      <line x1="86" y1="42" x2="104" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#m-curr)"/>
      <rect x="108" y="20" width="72" height="44" rx="8" fill="#f59e0b" fill-opacity="0.16" stroke="#f59e0b" stroke-width="1.4"/>
      <text x="116" y="39" font-size="9.5" font-weight="700" fill="#f59e0b">15Ω + 5Ω</text>
      <text x="124" y="55" font-size="9.5" fill="currentColor">= 20 Ω</text>
      <line x1="182" y1="42" x2="200" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#m-curr)"/>
      <rect x="204" y="20" width="76" height="44" rx="8" fill="#0ea5e9" fill-opacity="0.16" stroke="#0ea5e9" stroke-width="1.4"/>
      <text x="212" y="39" font-size="9.5" font-weight="700" fill="#0ea5e9">20Ω ∥ 60Ω</text>
      <text x="220" y="55" font-size="9.5" fill="currentColor">= 15 Ω</text>
      <line x1="282" y1="42" x2="300" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#m-curr)"/>
      <rect x="304" y="20" width="68" height="44" rx="8" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="1.6"/>
      <text x="312" y="39" font-size="9.5" font-weight="700" fill="#10b981">+ 5Ω</text>
      <text x="312" y="55" font-size="9.5" font-weight="700" fill="#10b981">R_ab=20Ω</text>
    </svg>`
  };

  S['c2-lorentz-3'] = {
    caption: r`Triángulo rectángulo clave para el impacto en $(l, -d/2)$: $(R - d/2)^2 + l^2 = R^2 \Rightarrow R = \frac{d}{4} + \frac{l^2}{d}$.`,
    svg: `<svg viewBox="0 0 280 155" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200">
      <circle cx="65" cy="135" r="4" fill="#10b981"/>
      <polygon points="65,135 65,45 215,45" fill="#0ea5e9" fill-opacity="0.1" stroke="#0ea5e9" stroke-width="1.6"/>
      <line x1="65" y1="45" x2="65" y2="20" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3 2"/>
      <path d="M 65 20 A 150 150 0 0 1 215 45" fill="none" stroke="#ef4444" stroke-width="2.2"/>
      <rect x="65" y="45" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1"/>
      <text x="132" y="38" font-size="10" font-weight="700" fill="#0ea5e9">l</text>
      <text x="142" y="102" font-size="10" font-weight="700" fill="#0ea5e9">R</text>
      <text x="8" y="96" font-size="10" font-weight="700" fill="currentColor">R−d/2</text>
      <text x="26" y="35" font-size="9.5" font-weight="700" fill="#f59e0b">d/2</text>
      <text x="74" y="140" font-size="9.5" font-weight="700" fill="#10b981">Centro (0, −R)</text>
    </svg>`
  };

  S['c3-ampere-3'] = {
    caption: r`Comparación en $r = 3R/4$: la densidad escalonada concentra más corriente en la capa externa, encerrando menos corriente dentro de $3R/4$ que la uniforme.`,
    svg: `<svg viewBox="0 0 320 110" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200">
      <text x="16" y="28" font-size="10" font-weight="700" fill="#0ea5e9">Escalonada (efecto pelicular): 19/24 ≈ 0,792</text>
      <rect x="16" y="36" width="215" height="14" rx="4" fill="#0ea5e9"/>
      <text x="16" y="74" font-size="10" font-weight="700" fill="#10b981">Uniforme (misma I total): 15/16 ≈ 0,938</text>
      <rect x="16" y="82" width="256" height="14" rx="4" fill="#10b981"/>
    </svg>`
  };
})();
