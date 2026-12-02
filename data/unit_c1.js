(function () {
  const r = String.raw;

  window.FIS121_REGISTER_UNIT({
    id: 'unit-c1',
    examTag: 'C1',
    examLabel: 'Certamen 1',
    title: 'Sección 1: Electrostática y Ley de Gauss',
    subtitle: 'Clases 1 a 8 · Ayudantías 1–3 y Solidaria C1',
    accent: 'sky',
    concepts: [
      {
        id: 'c1-coulomb',
        title: 'Carga Eléctrica, Polarización y Ley de Coulomb',
        classes: 'Clases 1–2 · Ayudantía 1',
        summary: 'Cuantización y conservación de la carga, procesos de electrización y fuerza electrostática vectorial entre cargas puntuales.',
        theory: {
          formula: r`$$\vec{F}_{1\to 2} = k\,\frac{q_1 q_2}{r_{12}^2}\,\hat{r}_{1\to 2} = \frac{1}{4\pi\varepsilon_0}\,\frac{q_1 q_2}{|\vec{r}_2 - \vec{r}_1|^3}\,(\vec{r}_2 - \vec{r}_1)$$`,
          variables: [
            { sym: r`$\vec{F}_{1\to 2}$`, desc: r`Fuerza eléctrica que ejerce la carga $q_1$ sobre la carga $q_2$`, unit: r`$[\text{N}]$` },
            { sym: r`$k = \frac{1}{4\pi\varepsilon_0}$`, desc: r`Constante de Coulomb ($\approx 8{,}99\times 10^9 \approx 9\times 10^9$)`, unit: r`$[\text{N}\cdot\text{m}^2/\text{C}^2]$` },
            { sym: r`$\varepsilon_0$`, desc: r`Permitividad eléctrica del vacío ($\approx 8{,}85\times 10^{-12}$)`, unit: r`$[\text{C}^2/(\text{N}\cdot\text{m}^2)]$` },
            { sym: r`$q_1, q_2$`, desc: r`Cargas eléctricas con signo (múltiplos de $|e| = 1{,}6\times 10^{-19}\,\text{C}$)`, unit: r`$[\text{C}]$` },
            { sym: r`$\vec{r}_{1\to 2},\,\hat{r}_{1\to 2}$`, desc: r`Vector posición relativa desde $q_1$ hacia $q_2$ y su vector unitario $\vec{r}_{1\to 2}/r_{12}$`, unit: r`$[\text{m}]$, adimensional` }
          ],
          queEs: r`La **carga eléctrica** es una propiedad intrínseca de la materia que se **conserva** (no se crea ni se destruye) y está **cuantizada** ($q = \pm n|e|$). Los cuerpos se cargan por *fricción*, *contacto/transferencia* o *inducción* (con conexión a tierra); en un dieléctrico, un cuerpo cargado induce *polarización* (reorientación de dipolos sin flujo libre de electrones). La **Ley de Coulomb** cuantifica la fuerza de atracción (signos opuestos) o repulsión (igual signo) a lo largo de la recta que une dos **cargas puntuales en reposo** en el vacío.`,
          deDondeSale: r`Es una ley experimental fundamental (Charles-Augustin de Coulomb, 1785) análoga en estructura a la gravitación de Newton (ley del inverso del cuadrado $1/r^2$, fuerza central y conservativa). Cuando existen $N$ cargas fuente, las interacciones se combinan linealmente mediante el **Principio de Superposición**: $\vec{F}_{\text{neta}\to Q} = \sum_{i=1}^N \vec{F}_{i\to Q}$, ya que las ecuaciones del electromagnetismo en el vacío son lineales.`,
          comoOcuparlo: [
            r`Define un sistema de coordenadas claro $(x,y,z)$ y anota las coordenadas de cada carga fuente $q_i$ y de la carga objetivo $Q$.`,
            r`Construye cada vector de posición relativa **siempre desde la fuente hacia la carga que sufre la fuerza**: $\vec{r}_{i\to Q} = \vec{r}_Q - \vec{r}_i$.`,
            r`Calcula su módulo $r_{iQ} = |\vec{r}_{i\to Q}|$ y el unitario $\hat{r}_{i\to Q} = \vec{r}_{i\to Q}/r_{iQ}$ (o usa directamente $\vec{r}_{i\to Q}/r_{iQ}^3$).`,
            r`Sustituye $q_i$ y $Q$ **con su signo algebraico** dentro de $\vec{F}_{i\to Q} = k\frac{q_i Q}{r_{iQ}^2}\hat{r}_{i\to Q}$: el producto de signos orienta automáticamente atracción ($-$) o repulsión ($+$).`,
            r`Verifica si hay **ejes de simetría** antes de sumar componente a componente ($\hat{\imath}, \hat{\jmath}, \hat{k}$) para cancelar términos y detectar errores de signo.`
          ]
        },
        exercises: [
          {
            id: 'c1-coulomb-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clase 1–2',
            statement: r`Dos cargas puntuales se encuentran fijas en el plano $xy$: $q_1 = +3{,}0\,\mu\text{C}$ en el origen $(0,\,0)$ y $q_2 = -4{,}0\,\mu\text{C}$ en el punto $(0{,}30;\,0{,}40)\,\text{m}$.<br>a) Determine el vector posición relativa $\vec{r}_{1\to 2}$, su magnitud y el vector unitario $\hat{r}_{1\to 2}$.<br>b) Calcule el vector fuerza eléctrica $\vec{F}_{1\to 2}$ que ejerce $q_1$ sobre $q_2$ (use $k = 9\times 10^9\,\text{N}\cdot\text{m}^2/\text{C}^2$).`,
            hint: r`Recuerda que $\vec{r}_{1\to 2} = \vec{r}_2 - \vec{r}_1$ y que al incluir los signos de $q_1$ y $q_2$ en la fórmula vectorial, la fuerza debe resultar atractiva (apuntando hacia el origen).`,
            steps: [
              r`**Vector posición relativa y módulo:** Ubicamos $\vec{r}_1 = \vec{0}$ y $\vec{r}_2 = (0{,}30\,\hat{\imath} + 0{,}40\,\hat{\jmath})\,\text{m}$. Luego: $$\vec{r}_{1\to 2} = \vec{r}_2 - \vec{r}_1 = (0{,}30\,\hat{\imath} + 0{,}40\,\hat{\jmath})\,\text{m}$$ Su magnitud (triángulo $3$-$4$-$5$) es: $$r_{12} = \sqrt{(0{,}30)^2 + (0{,}40)^2} = 0{,}50\,\text{m}$$`,
              r`**Vector unitario:** Dividimos el vector por su módulo: $$\hat{r}_{1\to 2} = \frac{0{,}30\,\hat{\imath} + 0{,}40\,\hat{\jmath}}{0{,}50} = 0{,}60\,\hat{\imath} + 0{,}80\,\hat{\jmath}$$`,
              r`**Aplicación de la Ley de Coulomb:** Convertimos microcoulombs ($1\,\mu\text{C} = 10^{-6}\,\text{C}$) y evaluamos conservando signos: $$\vec{F}_{1\to 2} = k\,\frac{q_1 q_2}{r_{12}^2}\,\hat{r}_{1\to 2} = (9\times 10^9)\,\frac{(+3{,}0\times 10^{-6})(-4{,}0\times 10^{-6})}{(0{,}50)^2}\,(0{,}60\,\hat{\imath} + 0{,}80\,\hat{\jmath})$$`,
              r`**Simplificación numérica:** El factor escalar es: $$\frac{9\times 10^9 \cdot (-12\times 10^{-12})}{0{,}25} = \frac{-0{,}108}{0{,}25} = -0{,}432\,\text{N}$$ Multiplicando por $\hat{r}_{1\to 2}$: $$\vec{F}_{1\to 2} = -0{,}432\,(0{,}60\,\hat{\imath} + 0{,}80\,\hat{\jmath}) = (-0{,}259\,\hat{\imath} - 0{,}346\,\hat{\jmath})\,\text{N}$$ El signo negativo en ambas componentes confirma que $q_1$ atrae a $q_2$ hacia el origen.`
            ],
            finalAnswer: r`$\hat{r}_{1\to 2} = 0{,}60\,\hat{\imath} + 0{,}80\,\hat{\jmath}$ &nbsp;|&nbsp; $\vec{F}_{1\to 2} = (-0{,}259\,\hat{\imath} - 0{,}346\,\hat{\jmath})\,\text{N}$ (módulo $0{,}432\,\text{N}$)`
          },
          {
            id: 'c1-coulomb-2',
            difficulty: 'Medio',
            source: 'Nivel Ayudantía · Ayudantía 1',
            statement: r`Sobre el eje $x$ se fijan dos cargas puntuales: $q_1 = +q$ en $x = 0$ y $q_2 = +4q$ en $x = d$ (con $q > 0$, $d > 0$).<br>a) ¿En qué posición $x$ debe colocarse una tercera carga $q_0$ para que la fuerza eléctrica neta sobre ella sea nula? ¿Depende del signo o magnitud de $q_0$?<br>b) ¿Cómo cambia la posición de equilibrio si ahora $q_2 = -4q$?`,
            hint: r`Analiza cualitativamente el sentido de $\vec{F}_{1\to 0}$ y $\vec{F}_{2\to 0}$ en las tres regiones ($x < 0$, $0 < x < d$ y $x > d$) antes de igualar módulos: solo donde las fuerzas apuntan en sentidos opuestos puede existir equilibrio.`,
            steps: [
              r`**Análisis de regiones para $q_1 = +q$ y $q_2 = +4q$:** Como ambas cargas tienen el mismo signo, fuera del segmento ($x<0$ o $x>d$) las dos fuerzas sobre $q_0$ apuntan en el mismo sentido y nunca se anulan. Solo entre ambas cargas ($0 < x < d$) apuntan en sentidos opuestos.`,
              r`**Condición de equilibrio en $0 < x < d$:** Igualamos las magnitudes de ambas fuerzas: $$k\,\frac{q|q_0|}{x^2} = k\,\frac{4q|q_0|}{(d-x)^2}$$ Observa que $k$, $q$ y $|q_0|$ se cancelan completamente: la posición es independiente de la magnitud y del signo de $q_0$.`,
              r`**Resolución algebraica (parte a):** Sacando raíz cuadrada positiva (ya que $x>0$ y $d-x>0$): $$\frac{1}{x} = \frac{2}{d-x} \implies d - x = 2x \implies 3x = d \implies x = \frac{d}{3}$$`,
              r`**Caso b ($q_1 = +q$ y $q_2 = -4q$):** Con signos opuestos, entre $0$ y $d$ ambas fuerzas apuntan hacia el mismo lado. El equilibrio debe ubicarse fuera del segmento y **más cerca de la carga de menor magnitud** ($q_1$), es decir en $x < 0$. Sea $s = -x > 0$ la distancia a la izquierda de $q_1$: $$k\,\frac{q|q_0|}{s^2} = k\,\frac{4q|q_0|}{(s+d)^2} \implies \frac{1}{s} = \frac{2}{s+d} \implies s + d = 2s \implies s = d$$ Por tanto, la coordenada es $x = -d$.`
            ],
            finalAnswer: r`a) $x = \dfrac{d}{3}$ (independiente de $q_0$) &nbsp;|&nbsp; b) $x = -d$`
          },
          {
            id: 'c1-coulomb-3',
            difficulty: 'Difícil',
            source: 'Certamen 1 2026-1 · Problema 1 (UTFSM)',
            statement: r`Tres cargas puntuales están fijas en el plano $xy$: $q_1 = +e$ en $(a,0,0)$, $q_2 = +e$ en $(0,-a,0)$ y $q_3 = -2e$ en $(-a,a,0)$.<br>a) Una cuarta carga $Q = +e$ se ubica en el origen $O(0,0,0)$. Sin hacer cálculos, usando solo simetría, determine y fundamente la dirección de la fuerza neta sobre $Q$.<br>b) Se traslada $Q = +e$ al punto $C(a,a,0)$. Calcule los vectores posición relativa $\vec{r}_{i\to Q}$ y sus unitarios $\hat{r}_{i\to Q}$.<br>c) Calcule el vector fuerza neta $\vec{F}_{\text{neta}\to Q}$ cuando $Q$ está en $C(a,a,0)$.`,
            svg: `<svg viewBox="0 0 320 220" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200" aria-label="Configuración de cargas Certamen 1 2026-1">
              <defs><marker id="arr-c1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="currentColor"/></marker></defs>
              <line x1="30" y1="120" x2="290" y2="120" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#arr-c1)"/>
              <line x1="160" y1="205" x2="160" y2="20" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#arr-c1)"/>
              <text x="282" y="136" font-size="12" fill="currentColor">x</text>
              <text x="168" y="28" font-size="12" fill="currentColor">y</text>
              <line x1="80" y1="40" x2="220" y2="180" stroke="#0ea5e9" stroke-width="1" stroke-dasharray="4 3" opacity="0.7"/>
              <rect x="160" y="55" width="65" height="65" fill="none" stroke="currentColor" stroke-dasharray="3 3" opacity="0.35"/>
              <circle cx="225" cy="120" r="7" fill="#ef4444"/><text x="235" y="114" font-size="11" font-weight="600" fill="#ef4444">q₁ (+e)</text>
              <circle cx="160" cy="185" r="7" fill="#ef4444"/><text x="172" y="190" font-size="11" font-weight="600" fill="#ef4444">q₂ (+e)</text>
              <circle cx="95" cy="55" r="8" fill="#3b82f6"/><text x="34" y="50" font-size="11" font-weight="600" fill="#3b82f6">q₃ (-2e)</text>
              <circle cx="225" cy="55" r="7" fill="#f59e0b" stroke="currentColor" stroke-width="1.2"/><text x="236" y="52" font-size="11" font-weight="600" fill="#f59e0b">C(a,a): Q</text>
              <circle cx="160" cy="120" r="4" fill="#10b981"/><text x="144" y="135" font-size="11" fill="currentColor">O</text>
            </svg>`,
            hint: r`En (a), traza la diagonal $y = -x$: $q_1$ y $q_2$ son simétricas respecto a esa recta, y $q_3$ está justo sobre ella. En (b), aplica sistemáticamente $\vec{r}_{i\to Q} = \vec{r}_C - \vec{r}_i$ con $\vec{r}_C = a\hat{\imath} + a\hat{\jmath}$.`,
            steps: [
              r`**Parte a (Simetría en el origen):** Las cargas $q_1 = +e$ y $q_2 = +e$ tienen igual magnitud y están a igual distancia $a$ del origen. Como repelen a $Q=+e$, ejercen fuerzas de igual módulo: $\vec{F}_{1\to Q}$ apunta en $-\hat{\imath}$ y $\vec{F}_{2\to Q}$ apunta en $+\hat{\jmath}$. Su resultante $\vec{F}_{1\to Q}+\vec{F}_{2\to Q}$ apunta exactamente a lo largo de la bisectriz $-\hat{\imath}+\hat{\jmath}$. Por su parte, $q_3=-2e$ atrae a $Q$ en la dirección hacia $(-a,a,0)$, que también es $-\hat{\imath}+\hat{\jmath}$. Por lo tanto, la fuerza neta apunta en la dirección $\dfrac{-\hat{\imath}+\hat{\jmath}}{\sqrt{2}}$.`,
              r`**Parte b (Vectores posición relativa hacia $C(a,a,0)$):** Restamos $\vec{r}_C - \vec{r}_i$ para cada carga:
              $$\vec{r}_{1\to Q} = (a-a)\hat{\imath} + (a-0)\hat{\jmath} = a\hat{\jmath} \implies r_{1Q} = a,\quad \hat{r}_{1\to Q} = \hat{\jmath}$$
              $$\vec{r}_{2\to Q} = (a-0)\hat{\imath} + (a-(-a))\hat{\jmath} = a\hat{\imath} + 2a\hat{\jmath} \implies r_{2Q} = \sqrt{5}\,a,\quad \hat{r}_{2\to Q} = \frac{\hat{\imath} + 2\hat{\jmath}}{\sqrt{5}}$$
              $$\vec{r}_{3\to Q} = (a-(-a))\hat{\imath} + (a-a)\hat{\jmath} = 2a\hat{\imath} \implies r_{3Q} = 2a,\quad \hat{r}_{3\to Q} = \hat{\imath}$$`,
              r`**Parte c (Fuerzas individuales sobre $Q=+e$ en $C$):** Aplicamos Ley de Coulomb a cada par:
              $$\vec{F}_{1\to Q} = k\,\frac{e^2}{a^2}\,\hat{\jmath}$$
              $$\vec{F}_{2\to Q} = k\,\frac{e^2}{5a^2}\,\frac{\hat{\imath}+2\hat{\jmath}}{\sqrt{5}} = \frac{ke^2}{5\sqrt{5}\,a^2}\,(\hat{\imath} + 2\hat{\jmath})$$
              $$\vec{F}_{3\to Q} = k\,\frac{(-2e)(e)}{(2a)^2}\,\hat{\imath} = -\frac{ke^2}{2a^2}\,\hat{\imath}$$`,
              r`**Superposición vectorial:** Agrupamos las componentes en $\hat{\imath}$ y $\hat{\jmath}$ y racionalizamos $\frac{1}{5\sqrt{5}} = \frac{\sqrt{5}}{25}$:
              $$\vec{F}_{\text{neta}\to Q} = \frac{ke^2}{a^2}\left[\left(\frac{1}{5\sqrt{5}} - \frac{1}{2}\right)\hat{\imath} + \left(1 + \frac{2}{5\sqrt{5}}\right)\hat{\jmath}\right] = \frac{ke^2}{a^2}\left[\frac{2\sqrt{5}-25}{50}\,\hat{\imath} + \frac{25+2\sqrt{5}}{25}\,\hat{\jmath}\right]$$`
            ],
            finalAnswer: r`a) Dirección $-\hat{\imath}+\hat{\jmath}$ (unitario $\frac{-\hat{\imath}+\hat{\jmath}}{\sqrt{2}}$) &nbsp;|&nbsp; c) $\vec{F}_{\text{neta}\to Q} = \dfrac{ke^2}{a^2}\left[\dfrac{2\sqrt{5}-25}{50}\,\hat{\imath} + \dfrac{25+2\sqrt{5}}{25}\,\hat{\jmath}\right]$`
          }
        ]
      },
      {
        id: 'c1-campo-puntual',
        title: 'Campo Eléctrico de Cargas Puntuales y Superposición',
        classes: 'Clase 2 · Ayudantías 1–2',
        summary: 'Definición operacional del campo eléctrico, líneas de campo, dipolos eléctricos y superposición vectorial.',
        theory: {
          formula: r`$$\vec{E}(\vec{r}) = \frac{\vec{F}_{Q\to q_0}}{q_0} = k\,\sum_{i=1}^N \frac{q_i}{r_i^2}\,\hat{r}_i \qquad \Longleftrightarrow \qquad \vec{F} = q\,\vec{E}$$`,
          variables: [
            { sym: r`$\vec{E}(\vec{r})$`, desc: r`Vector campo eléctrico en el punto de observación $P$`, unit: r`$[\text{N/C}] = [\text{V/m}]$` },
            { sym: r`$q_i$`, desc: 'Cada carga puntual fuente que genera el campo (con signo)', unit: r`$[\text{C}]$` },
            { sym: r`$r_i,\,\hat{r}_i$`, desc: r`Distancia y vector unitario desde la carga fuente $q_i$ hacia el punto $P$`, unit: r`$[\text{m}]$, adimensional` },
            { sym: r`$q_0$`, desc: 'Carga de prueba positiva infinitesimal usada para definir el campo', unit: r`$[\text{C}]$` }
          ],
          queEs: r`El **campo eléctrico** es una perturbación vectorial que una distribución de cargas genera en todo el espacio que la rodea, **independientemente de si existe o no una carga de prueba** en el punto de observación. Sus líneas de campo salen de cargas positivas, entran a cargas negativas y nunca se cruzan. Si luego colocamos una carga $q$ en un punto donde existe $\vec{E}$, esta siente una fuerza $\vec{F} = q\vec{E}$ (paralela a $\vec{E}$ si $q>0$, antiparalela si $q<0$).`,
          deDondeSale: r`Nace al factorizar la carga de prueba $q_0$ de la Ley de Coulomb ($\vec{E} = \lim_{q_0\to 0}\vec{F}/q_0$), eliminando la idea de "acción instantánea a distancia" y preparando el terreno para la teoría de campos de Faraday y Maxwell. Por linealidad de la fuerza de Coulomb, el campo de un sistema discreto obedece el **principio de superposición vectorial**.`,
          comoOcuparlo: [
            r`Identifica claramente el **punto de evaluación $P$** (no hay carga ahí necesariamente) y todas las cargas fuente $q_i$.`,
            r`Traza cualitativamente cada vector $\vec{E}_i$ en $P$: **saliente** desde $q_i$ si $q_i > 0$, y **entrante** hacia $q_i$ si $q_i < 0$.`,
            r`Calcula $\vec{r}_i = \vec{r}_P - \vec{r}_{q_i}$ (siempre *punto menos fuente*), su módulo $r_i$ y su unitario $\hat{r}_i$.`,
            r`Suma vectorialmente $\vec{E}_{\text{total}} = \sum \vec{E}_i$ por componentes $(\hat{\imath}, \hat{\jmath}, \hat{k})$.`,
            r`Si además te piden la fuerza sobre una carga $q$ situada en $P$, basta multiplicar al final: $\vec{F} = q\vec{E}_{\text{total}}(P)$ (sin incluir el campo propio de $q$).`
          ]
        },
        exercises: [
          {
            id: 'c1-campo-puntual-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clase 2',
            statement: r`Una carga puntual $Q = -5{,}0\,\mu\text{C}$ está fija en el origen $(0,0)$.<br>a) Calcule el vector campo eléctrico $\vec{E}$ en el punto $P(3{,}0;\,4{,}0)\,\text{m}$.<br>b) Si se coloca un electrón ($q_e = -1{,}6\times 10^{-19}\,\text{C}$) en $P$, determine el vector fuerza eléctrica que experimenta.`,
            hint: r`Observa que el vector $\vec{r} = \vec{r}_P - \vec{r}_Q$ tiene módulo $5{,}0\,\text{m}$. Como $Q < 0$, el campo en $P$ debe apuntar hacia el origen, y sobre el electrón ($q_e < 0$) la fuerza apuntará en sentido opuesto al campo.`,
            steps: [
              r`**Vector posición y unitario:** Desde la fuente $O(0,0)$ hacia $P(3,4)\,\text{m}$: $$\vec{r} = (3{,}0\,\hat{\imath} + 4{,}0\,\hat{\jmath})\,\text{m}, \quad r = \sqrt{3^2 + 4^2} = 5{,}0\,\text{m}, \quad \hat{r} = 0{,}60\,\hat{\imath} + 0{,}80\,\hat{\jmath}$$`,
              r`**Cálculo del campo eléctrico en $P$:** Usando $k = 9\times 10^9\,\text{N}\cdot\text{m}^2/\text{C}^2$: $$\vec{E}(P) = k\,\frac{Q}{r^2}\,\hat{r} = (9\times 10^9)\,\frac{-5{,}0\times 10^{-6}}{25}\,(0{,}60\,\hat{\imath} + 0{,}80\,\hat{\jmath}) = -1800\,(0{,}60\,\hat{\imath} + 0{,}80\,\hat{\jmath})$$ $$\vec{E}(P) = (-1080\,\hat{\imath} - 1440\,\hat{\jmath})\,\text{N/C}$$`,
              r`**Fuerza sobre el electrón en $P$:** Multiplicamos por $q_e = -1{,}6\times 10^{-19}\,\text{C}$: $$\vec{F}_e = q_e\,\vec{E}(P) = (-1{,}6\times 10^{-19})(-1080\,\hat{\imath} - 1440\,\hat{\jmath}) = (1{,}73\,\hat{\imath} + 2{,}30\,\hat{\jmath})\times 10^{-16}\,\text{N}$$ Físicamente, dos cargas negativas se repelen, por lo que la fuerza aleja al electrón del origen.`
            ],
            finalAnswer: r`a) $\vec{E}(P) = (-1080\,\hat{\imath} - 1440\,\hat{\jmath})\,\text{N/C}$ &nbsp;|&nbsp; b) $\vec{F}_e = (1{,}73\,\hat{\imath} + 2{,}30\,\hat{\jmath})\times 10^{-16}\,\text{N}$`
          },
          {
            id: 'c1-campo-puntual-2',
            difficulty: 'Medio',
            source: 'Nivel Ayudantía · Dipolo Eléctrico',
            statement: r`Un dipolo eléctrico está formado por una carga $+q$ en $(0, +a)$ y una carga $-q$ en $(0, -a)$ ($q, a > 0$).<br>a) Encuentre el vector campo eléctrico $\vec{E}(x,0)$ en cualquier punto $P(x,0)$ sobre la mediatriz ($x > 0$).<br>b) Obtenga la expresión aproximada en el límite lejano $x \gg a$ en términos del momento dipolar eléctrico $p = 2qa$.`,
            hint: r`Por simetría, las distancias desde $+q$ y $-q$ hasta $P(x,0)$ son idénticas ($r = \sqrt{x^2+a^2}$). Descompón los campos en $\hat{\imath}$ y $\hat{\jmath}$: verás qué componente se cancela exactamente.`,
            steps: [
              r`**Vectores de posición relativa hacia $P(x,0)$:**
              $$\vec{r}_+ = x\hat{\imath} - a\hat{\jmath}, \qquad \vec{r}_- = x\hat{\imath} + a\hat{\jmath}$$
              Ambas tienen igual módulo $r = \sqrt{x^2 + a^2}$.`,
              r`**Superposición de ambos campos:** Usando $\vec{E}_i = k q_i \vec{r}_i / r^3$:
              $$\vec{E}(x,0) = \frac{kq}{(x^2+a^2)^{3/2}}(x\hat{\imath} - a\hat{\jmath}) + \frac{k(-q)}{(x^2+a^2)^{3/2}}(x\hat{\imath} + a\hat{\jmath})$$`,
              r`**Cancelación por simetría:** Las componentes horizontales $+x\hat{\imath}$ y $-x\hat{\imath}$ se anulan exactamente, mientras que las verticales se suman en dirección $-\hat{\jmath}$:
              $$\vec{E}(x,0) = -\frac{2kqa}{(x^2+a^2)^{3/2}}\,\hat{\jmath}$$`,
              r`**Límite lejano ($x \gg a$):** Cuando $x \gg a$, despreciamos $a^2$ frente a $x^2$, por lo que $(x^2+a^2)^{3/2} \approx x^3$. Sustituyendo $p = 2qa$:
              $$\vec{E}(x,0) \approx -\frac{kp}{x^3}\,\hat{\jmath}$$
              Notamos que el campo de un dipolo decae como $1/x^3$, mucho más rápido que el de una carga puntual ($1/x^2$).`
            ],
            finalAnswer: r`a) $\vec{E}(x,0) = -\dfrac{2kqa}{(x^2+a^2)^{3/2}}\,\hat{\jmath}$ &nbsp;|&nbsp; b) $\vec{E}(x,0) \approx -\dfrac{kp}{x^3}\,\hat{\jmath}$`
          },
          {
            id: 'c1-campo-puntual-3',
            difficulty: 'Difícil',
            source: 'Certamen 1 2025-2 · Problema 1 (UTFSM)',
            statement: r`Tres cargas puntuales se ubican en el plano $xy$ respecto a una circunferencia de radio $R$ centrada en el origen $O$: $q_1$ está en $(-R/2,\,0)$, $q_2$ está en $(+R/2,\,0)$ y $q_3$ se ubica sobre la circunferencia formando un ángulo de $\pi/6$ con el semieje $+y$ en el primer cuadrante, es decir en $\left(\frac{R}{2},\,\frac{\sqrt{3}}{2}R\right)$.<br>a) Encuentre el vector campo eléctrico $\vec{E}_{13}$ que produce $q_1$ en la posición de $q_3$.<br>b) Determine $q_2$ en función de $q_1$ para que la fuerza eléctrica total sobre $q_3$ tenga componente **solo en $\hat{\imath}$**.<br>c) ¿Existe otra posición para $q_3$ sobre la circunferencia donde el módulo de la fuerza total sea igual al original? Justifique.`,
            svg: `<svg viewBox="0 0 300 220" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200" aria-label="Cargas sobre circunferencia Certamen 1 2025-2">
              <defs><marker id="arr-c1b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="currentColor"/></marker></defs>
              <circle cx="150" cy="115" r="80" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.45"/>
              <line x1="40" y1="115" x2="265" y2="115" stroke="currentColor" stroke-width="1.1" opacity="0.5" marker-end="url(#arr-c1b)"/>
              <line x1="150" y1="210" x2="150" y2="18" stroke="currentColor" stroke-width="1.1" opacity="0.5" marker-end="url(#arr-c1b)"/>
              <line x1="150" y1="115" x2="190" y2="45.7" stroke="#0ea5e9" stroke-width="1.2" stroke-dasharray="3 2"/>
              <line x1="110" y1="115" x2="190" y2="45.7" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#arr-c1b)"/>
              <line x1="190" y1="115" x2="190" y2="45.7" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 2"/>
              <circle cx="110" cy="115" r="6" fill="#ef4444"/><text x="95" y="135" font-size="11" font-weight="600" fill="#ef4444">q₁ (-R/2)</text>
              <circle cx="190" cy="115" r="6" fill="#3b82f6"/><text x="180" y="135" font-size="11" font-weight="600" fill="#3b82f6">q₂ (R/2)</text>
              <circle cx="190" cy="45.7" r="6" fill="#f59e0b"/><text x="200" y="45" font-size="11" font-weight="600" fill="#f59e0b">q₃</text>
              <text x="155" y="72" font-size="10" fill="#0ea5e9">π/6</text>
              <text x="256" y="130" font-size="11" fill="currentColor">x</text>
              <text x="157" y="27" font-size="11" fill="currentColor">y</text>
            </svg>`,
            hint: r`Fíjate en la geometría clave: $q_3$ está justo encima de $q_2$ (ambas tienen $x = R/2$), por lo que la fuerza de $q_2$ sobre $q_3$ es puramente vertical ($\pm\hat{\jmath}$) y debe cancelar exactamente la componente vertical de la fuerza que ejerce $q_1$.`,
            steps: [
              r`**Parte a (Vector posición relativa $\vec{r}_{13}$ y campo $\vec{E}_{13}$):** Como $q_1$ está en $(-R/2,0)$ y $q_3$ en $(R/2,\,\frac{\sqrt{3}}{2}R)$:
              $$\vec{r}_{13} = \left(\frac{R}{2} - \left(-\frac{R}{2}\right)\right)\hat{\imath} + \frac{\sqrt{3}}{2}R\hat{\jmath} = R\hat{\imath} + \frac{\sqrt{3}}{2}R\hat{\jmath}$$
              Su módulo y vector unitario son:
              $$r_{13} = R\sqrt{1 + \frac{3}{4}} = \frac{\sqrt{7}}{2}\,R, \qquad \hat{r}_{13} = \frac{\vec{r}_{13}}{r_{13}} = \frac{2}{\sqrt{7}}\,\hat{\imath} + \sqrt{\frac{3}{7}}\,\hat{\jmath}$$
              Por tanto, el campo eléctrico producido por $q_1$ en $q_3$ es:
              $$\vec{E}_{13} = k\,\frac{q_1}{r_{13}^2}\,\hat{r}_{13} = \frac{4k q_1}{7R^2}\left(\frac{2}{\sqrt{7}}\,\hat{\imath} + \sqrt{\frac{3}{7}}\,\hat{\jmath}\right)$$`,
              r`**Parte b (Condición $F_{\text{total},y} = 0$):** Como $q_2$ está en $(R/2, 0)$, el vector desde $q_2$ hacia $q_3$ es estrictamente vertical: $\vec{r}_{23} = \frac{\sqrt{3}}{2}R\,\hat{\jmath}$, con $r_{23}^2 = \frac{3}{4}R^2$. La fuerza de $q_2$ sobre $q_3$ es:
              $$\vec{F}_{23} = k\,\frac{q_2 q_3}{\frac{3}{4}R^2}\,\hat{\jmath} = \frac{4k q_2 q_3}{3R^2}\,\hat{\jmath}$$
              Imponemos $F_{13,y} + F_{23,y} = 0$ (es decir, $q_3 E_{13,y} + F_{23,y} = 0$):
              $$\frac{4k q_1 q_3}{7R^2}\sqrt{\frac{3}{7}} + \frac{4k q_2 q_3}{3R^2} = 0$$`,
              r`**Despeje de $q_2$:** Cancelando $\frac{4k q_3}{R^2}$:
              $$\frac{q_2}{3} = -\frac{q_1}{7}\sqrt{\frac{3}{7}} \implies q_2 = -q_1\,\frac{3\sqrt{3}}{7\sqrt{7}} = -q_1\left(\frac{3}{7}\right)^{3/2}$$`,
              r`**Parte c (Simetría en la circunferencia):** Sí existe otra posición: el punto simétrico respecto al eje $x$, es decir $P' = \left(\frac{R}{2},\,-\frac{\sqrt{3}}{2}R\right)$ (ángulo $-\pi/3$ con el eje $+x$). Debido a que $q_1$ y $q_2$ están ambas sobre el eje $x$, reflejar $q_3$ respecto al eje $x$ preserva exactamente todas las distancias $r_{13}$ y $r_{23}$ y el ángulo entre las fuerzas; el vector fuerza neta se refleja respecto al eje $x$ (en este caso incluso coincide en dirección $+\hat{\imath}$) manteniendo exactamente el mismo módulo.`
            ],
            finalAnswer: r`a) $\vec{E}_{13} = \dfrac{4kq_1}{7R^2}\left(\dfrac{2}{\sqrt{7}}\hat{\imath} + \sqrt{\dfrac{3}{7}}\hat{\jmath}\right)$ &nbsp;|&nbsp; b) $q_2 = -q_1\left(\dfrac{3}{7}\right)^{3/2}$ &nbsp;|&nbsp; c) Sí, en $\left(\dfrac{R}{2},\,-\dfrac{\sqrt{3}}{2}R\right)$`
          }
        ]
      },
      {
        id: 'c1-campo-continuo',
        title: 'Distribuciones Continuas de Carga y Campo Eléctrico',
        classes: 'Clases 3–4 · Ayudantías 1–2',
        summary: 'Densidades de carga (λ, σ, ρ), integración directa del campo en varillas, arcos, anillos y discos con densidad uniforme o variable.',
        theory: {
          formula: r`$$\vec{E}(P) = k \int \frac{dq}{r^2}\,\hat{r} = k \int \frac{dq}{|\vec{r}|^3}\,\vec{r} \qquad \text{con } dq = \begin{cases} \lambda\,dl & \text{(1D)} \\ \sigma\,dA & \text{(2D)} \\ \rho\,dV & \text{(3D)} \end{cases}$$`,
          variables: [
            { sym: r`$\lambda$`, desc: r`Densidad lineal de carga ($dq/dl$)`, unit: r`$[\text{C/m}]$` },
            { sym: r`$\sigma$`, desc: r`Densidad superficial de carga ($dq/dA$)`, unit: r`$[\text{C/m}^2]$` },
            { sym: r`$\rho$`, desc: r`Densidad volumétrica de carga ($dq/dV$)`, unit: r`$[\text{C/m}^3]$` },
            { sym: r`$dl,\,dA,\,dV$`, desc: r`Elementos diferenciales: $dx$ o $R\,d\theta$; $dx\,dy$ o $r\,dr\,d\phi$; $r^2\sin\theta\,dr\,d\theta\,d\phi$`, unit: r`$[\text{m}], [\text{m}^2], [\text{m}^3]$` },
            { sym: r`$\vec{r}$`, desc: r`Vector posición relativa desde el diferencial $dq$ hasta el punto fijo $P$ ($\vec{r}_P - \vec{r}_{dq}$)`, unit: r`$[\text{m}]$` }
          ],
          queEs: r`Cuando una carga macroscópica se distribuye sobre una varilla, arco, disco o volumen continuo, ya no basta una suma finita: dividimos el objeto en infinitos trozos infinitesimales $dq$ que actúan como cargas puntuales y sumamos (integramos) sus aportes vectoriales $d\vec{E}$ en el punto $P$. Este método es indispensable cuando **no existe suficiente simetría para aplicar la Ley de Gauss** (por ejemplo, varillas finitas, semianillos o discos de radio finito).`,
          deDondeSale: r`Es el límite continuo del Principio de Superposición: $\sum_i k\frac{\Delta q_i}{r_i^2}\hat{r}_i \to \int k\frac{dq}{r^2}\hat{r}$. Al integrar un vector, **nunca** debes integrar vectores unitarios móviles (como $\hat{r}$ o $\hat{\theta}$) sin expresarlos primero en la base cartesiana fija $(\hat{\imath}, \hat{\jmath}, \hat{k})$.`,
          comoOcuparlo: [
            r`Elige el sistema de coordenadas que simplifique la geometría del cuerpo (cartesianas para varillas, polares $(r,\phi)$ para arcos y discos) y escribe el diferencial $dq$ en términos de la variable de integración.`,
            r`Escribe $\vec{r} = \vec{r}_P - \vec{r}_{dq}$ en la **base cartesiana fija** $(\hat{\imath}, \hat{\jmath}, \hat{k})$ y calcula su módulo $|\vec{r}|$.`,
            r`Plantea el integrando vectorial $d\vec{E} = k\,\frac{dq}{|\vec{r}|^3}\,\vec{r}$ y separa en integrales escalares para $E_x$, $E_y$ y $E_z$.`,
            r`Explota **simetrías** (pero ¡cuidado si $\lambda$ o $\sigma$ dependen del ángulo!: verifica si la densidad respeta la simetría antes de anular una componente).`,
            r`Evalúa las integrales usando el formulario oficial del certamen y **verifica límites físicos** (por ejemplo, $d \gg R$ debe parecerse a $kQ/d^2$ si $Q\neq 0$).`
          ]
        },
        exercises: [
          {
            id: 'c1-campo-continuo-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clase 3',
            statement: r`Una varilla delgada aislante de longitud $L$ está ubicada sobre el eje $x$ desde $x = 0$ hasta $x = L$, con densidad lineal uniforme $\lambda > 0$ (carga total $Q = \lambda L$).<br>a) Calcule el vector campo eléctrico $\vec{E}$ en un punto $P$ sobre el mismo eje en $x = L + d$ (con $d > 0$).<br>b) Verifique el resultado en el límite lejano $d \gg L$.`,
            hint: r`Para un elemento $dx$ ubicado en la coordenada $x$, la distancia hasta $P(L+d, 0)$ es $r = L + d - x$, y todos los diferenciales apuntan en la misma dirección $+\hat{\imath}$.`,
            steps: [
              r`**Elemento diferencial y vector posición:** Tomamos un elemento de largo $dx$ en la posición $x \in [0,L]$: $$dq = \lambda\,dx, \qquad \vec{r} = (L + d - x)\,\hat{\imath}, \qquad \hat{r} = +\hat{\imath}$$`,
              r`**Integral del campo eléctrico:** Como $\hat{r} = \hat{\imath}$ es constante, sale de la integral: $$\vec{E}(P) = k\lambda\,\hat{\imath}\int_0^L \frac{dx}{(L+d-x)^2}$$`,
              r`**Evaluación de la integral:** Con la sustitución $u = L + d - x$ ($du = -dx$; cuando $x=0, u=L+d$; cuando $x=L, u=d$): $$\int_0^L \frac{dx}{(L+d-x)^2} = \int_{L+d}^{d} \frac{-du}{u^2} = \left[\frac{1}{u}\right]_{L+d}^d = \frac{1}{d} - \frac{1}{L+d} = \frac{L}{d(L+d)}$$ Luego: $$\vec{E}(P) = \frac{k\lambda L}{d(L+d)}\,\hat{\imath} = \frac{kQ}{d(L+d)}\,\hat{\imath}$$`,
              r`**Verificación del límite lejano ($d \gg L$):** En el denominador $L + d \approx d$, por lo que $\vec{E}(P) \approx \frac{kQ}{d^2}\,\hat{\imath}$, recuperando exactamente el campo de una carga puntual $Q$.`
            ],
            finalAnswer: r`a) $\vec{E}(P) = \dfrac{k\lambda L}{d(L+d)}\,\hat{\imath} = \dfrac{kQ}{d(L+d)}\,\hat{\imath}$ &nbsp;|&nbsp; b) $\vec{E} \approx \dfrac{kQ}{d^2}\,\hat{\imath}$`
          },
          {
            id: 'c1-campo-continuo-2',
            difficulty: 'Medio',
            source: 'Desafío Clase 5 · Prof. Tamara Beltrán',
            statement: r`Un semianillo delgado de radio $R$ está ubicado en el plano $xy$ en el semiplano superior ($y \ge 0$, ángulo $0 \le \theta \le \pi$ medido desde el eje $+x$). Su densidad lineal de carga varía con el ángulo según $\lambda(\theta) = \lambda_0 \cos\theta$, con $\lambda_0 > 0$.<br>a) ¿Cuál es la carga neta total del semianillo?<br>b) Calcule el vector campo eléctrico $\vec{E}$ en el centro $O(0,0)$.`,
            svg: `<svg viewBox="0 0 280 165" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200" aria-label="Semianillo con densidad coseno">
              <defs><marker id="arr-c1c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="currentColor"/></marker></defs>
              <line x1="25" y1="130" x2="255" y2="130" stroke="currentColor" stroke-width="1.1" opacity="0.5" marker-end="url(#arr-c1c)"/>
              <line x1="140" y1="150" x2="140" y2="15" stroke="currentColor" stroke-width="1.1" opacity="0.5" marker-end="url(#arr-c1c)"/>
              <path d="M 220 130 A 80 80 0 0 0 140 50" fill="none" stroke="#ef4444" stroke-width="4.5"/>
              <path d="M 140 50 A 80 80 0 0 0 60 130" fill="none" stroke="#3b82f6" stroke-width="4.5"/>
              <line x1="140" y1="130" x2="196.6" y2="73.4" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 2"/>
              <text x="198" y="68" font-size="11" fill="#ef4444">+ (λ &gt; 0)</text>
              <text x="42" y="68" font-size="11" fill="#3b82f6">− (λ &lt; 0)</text>
              <text x="163" y="122" font-size="11" fill="#f59e0b">θ</text>
              <text x="175" y="106" font-size="11" fill="currentColor">R</text>
              <circle cx="140" cy="130" r="3.5" fill="currentColor"/><text x="145" y="146" font-size="11" fill="currentColor">O</text>
            </svg>`,
            hint: r`Observa los signos de $\cos\theta$: el primer cuadrante tiene carga positiva y el segundo tiene carga negativa simétrica. Por tanto, ambos cuadrantes empujan/atraen en dirección $-\hat{\imath}$, mientras sus aportes en $\hat{\jmath}$ se cancelan.`,
            steps: [
              r`**Carga total:** Con $dl = R\,d\theta$, integramos $\lambda(\theta)$ de $0$ a $\pi$: $$Q = \int_0^\pi \lambda_0\cos\theta\,R\,d\theta = \lambda_0 R\,[\sin\theta]_0^\pi = 0$$ Aunque la carga neta es cero, la separación de signos genera un campo no nulo en $O$.`,
              r`**Vectores para un elemento $dq$ en ángulo $\theta$:** El elemento está en $\vec{r}_{dq} = R\cos\theta\,\hat{\imath} + R\sin\theta\,\hat{\jmath}$, luego el vector hacia $O(0,0)$ es: $$\vec{r} = \vec{0} - \vec{r}_{dq} = -R\cos\theta\,\hat{\imath} - R\sin\theta\,\hat{\jmath}, \qquad r = R, \qquad \hat{r} = -\cos\theta\,\hat{\imath} - \sin\theta\,\hat{\jmath}$$`,
              r`**Integral vectorial del campo:** Sustituimos $dq = \lambda_0\cos\theta\,R\,d\theta$: $$\vec{E}(O) = k\int_0^\pi \frac{\lambda_0\cos\theta\,R\,d\theta}{R^2}\,(-\cos\theta\,\hat{\imath} - \sin\theta\,\hat{\jmath}) = -\frac{k\lambda_0}{R}\left[\left(\int_0^\pi \cos^2\theta\,d\theta\right)\hat{\imath} + \left(\int_0^\pi \cos\theta\sin\theta\,d\theta\right)\hat{\jmath}\right]$$`,
              r`**Evaluación de integrales trigonométricas:** Usando la tabla oficial del certamen: $$\int_0^\pi \cos^2\theta\,d\theta = \left[\frac{\theta}{2} + \frac{\sin 2\theta}{4}\right]_0^\pi = \frac{\pi}{2}, \qquad \int_0^\pi \cos\theta\sin\theta\,d\theta = \left[-\frac{1}{2}\cos^2\theta\right]_0^\pi = -\frac{1}{2}(1 - 1) = 0$$ Por lo tanto: $$\vec{E}(O) = -\frac{\pi k\lambda_0}{2R}\,\hat{\imath}$$`
            ],
            finalAnswer: r`a) $Q = 0$ &nbsp;|&nbsp; b) $\vec{E}(O) = -\dfrac{\pi k\lambda_0}{2R}\,\hat{\imath}$`
          },
          {
            id: 'c1-campo-continuo-3',
            difficulty: 'Difícil',
            source: 'Certamen 1 2026-1 · Problema 2 (UTFSM)',
            statement: r`Un disco plano de radio $R$, centrado en el origen y contenido en el plano $xy$, posee una densidad superficial de carga no uniforme dada por: $$\sigma(r) = \sigma_0\,\frac{r}{R}$$ donde $r$ es la coordenada radial polar y $\sigma_0 > 0$. Se desea hallar el campo eléctrico en un punto $P(0,0,d)$ sobre el eje $z$ ($d > 0$).<br>a) Escriba el vector posición relativa $\vec{r}$ y el unitario $\hat{r}$ desde un diferencial $dq$ arbitrario del disco hacia $P$.<br>b) Construya la integral doble completa para $\vec{E}(P)$.<br>c) Resuelva la integral y entregue la expresión simplificada de $\vec{E}(P)$.`,
            hint: r`Usa coordenadas polares en el disco ($dA = r\,dr\,d\phi$). Como $\sigma(r)$ no depende del ángulo $\phi$, las componentes $E_x$ y $E_y$ se anulan al integrar $\cos\phi$ y $\sin\phi$ entre $0$ y $2\pi$. Para la integral radial usa la fórmula de tabla $\int \frac{r^2\,dr}{(r^2+d^2)^{3/2}} = \ln(r+\sqrt{r^2+d^2}) - \frac{r}{\sqrt{r^2+d^2}}$.`,
            steps: [
              r`**Parte a (Vectores en polares):** Un elemento de área en el plano $xy$ está en $\vec{r}_{dq} = r\cos\phi\,\hat{\imath} + r\sin\phi\,\hat{\jmath}$. Desde $dq$ hacia $P(0,0,d)$: $$\vec{r} = \vec{r}_P - \vec{r}_{dq} = -r\cos\phi\,\hat{\imath} - r\sin\phi\,\hat{\jmath} + d\,\hat{k}$$ Su módulo y vector unitario son: $$|\vec{r}| = \sqrt{r^2 + d^2}, \qquad \hat{r} = \frac{-r\cos\phi\,\hat{\imath} - r\sin\phi\,\hat{\jmath} + d\,\hat{k}}{\sqrt{r^2 + d^2}}$$`,
              r`**Parte b (Construcción de la integral doble):** El elemento de carga en polares es $dq = \sigma(r)\,dA = \left(\sigma_0\frac{r}{R}\right)(r\,dr\,d\phi) = \frac{\sigma_0}{R}\,r^2\,dr\,d\phi$, con $0 \le r \le R$ y $0 \le \phi \le 2\pi$: $$\vec{E}(P) = k\int_0^{2\pi}\int_0^R \frac{\sigma_0}{R}\,\frac{r^2(-r\cos\phi\,\hat{\imath} - r\sin\phi\,\hat{\jmath} + d\,\hat{k})}{(r^2 + d^2)^{3/2}}\,dr\,d\phi$$`,
              r`**Parte c (Simetría azimutal y reducción):** Como $\int_0^{2\pi}\cos\phi\,d\phi = 0$ y $\int_0^{2\pi}\sin\phi\,d\phi = 0$, solo sobrevive la componente $\hat{k}$ (y $\int_0^{2\pi} d\phi = 2\pi$): $$\vec{E}(P) = \frac{2\pi k\sigma_0 d}{R}\,\hat{k}\int_0^R \frac{r^2\,dr}{(r^2 + d^2)^{3/2}}$$`,
              r`**Evaluación con integral de tabla:** Usando $\int \frac{x^2\,dx}{(x^2+d^2)^{3/2}} = \ln\!\left(x+\sqrt{x^2+d^2}\right) - \frac{x}{\sqrt{x^2+d^2}}$ entre $0$ y $R$: $$\left[\ln\!\left(r+\sqrt{r^2+d^2}\right) - \frac{r}{\sqrt{r^2+d^2}}\right]_0^R = \ln\!\left(R+\sqrt{R^2+d^2}\right) - \frac{R}{\sqrt{R^2+d^2}} - \ln(d)$$ Combinando los logaritmos: $$\vec{E}(P) = \frac{2\pi k\sigma_0 d}{R}\left[\ln\!\left(\frac{R+\sqrt{R^2+d^2}}{d}\right) - \frac{R}{\sqrt{R^2+d^2}}\right]\hat{k}$$`
            ],
            finalAnswer: r`$\vec{E}(P) = \dfrac{2\pi k\sigma_0 d}{R}\left[\ln\!\left(\dfrac{R+\sqrt{R^2+d^2}}{d}\right) - \dfrac{R}{\sqrt{R^2+d^2}}\right]\hat{k}$`
          }
        ]
      },
      {
        id: 'c1-gauss-simetria',
        title: 'Flujo Eléctrico y Ley de Gauss en Simetrías',
        classes: 'Clases 5–6 · Ayudantías 2–3',
        summary: 'Flujo eléctrico en superficies abiertas y cerradas; aplicación de la Ley de Gauss en simetría esférica, cilíndrica y planar.',
        theory: {
          formula: r`$$\Phi_E = \oint_S \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0} = \frac{1}{\varepsilon_0}\iiint_{V_{\text{enc}}} \rho\,dV$$`,
          variables: [
            { sym: r`$\Phi_E$`, desc: r`Flujo eléctrico neto saliente a través de la superficie cerrada $S$`, unit: r`$[\text{N}\cdot\text{m}^2/\text{C}] = [\text{V}\cdot\text{m}]$` },
            { sym: r`$d\vec{A} = \hat{n}\,dA$`, desc: r`Vector diferencial de área con normal $\hat{n}$ apuntando **hacia afuera**`, unit: r`$[\text{m}^2]$` },
            { sym: r`$Q_{\text{enc}}$`, desc: r`Carga eléctrica neta encerrada estrictamente dentro de la superficie gaussiana $S$`, unit: r`$[\text{C}]$` },
            { sym: r`$\varepsilon_0$`, desc: r`Permitividad del vacío ($8{,}85\times 10^{-12}$)`, unit: r`$[\text{C}^2/(\text{N}\cdot\text{m}^2)]$` }
          ],
          queEs: r`El **flujo eléctrico** mide cuántas líneas de campo atraviesan una superficie. La **Ley de Gauss** afirma que el flujo neto a través de cualquier superficie cerrada imaginaria (*superficie gaussiana*) depende **únicamente de la carga encerrada en su interior**, sin importar la forma de la superficie ni las cargas externas. Aunque la ley es siempre cierta, sirve para despejar $\vec{E}$ de forma inmediata cuando existe alta simetría (**esférica**, **cilíndrica infinita** o **planar infinita**).`,
          deDondeSale: r`Se deduce de la Ley de Coulomb ($E \propto 1/r^2$) combinada con que el área de una esfera crece como $4\pi r^2$: el producto $E \cdot 4\pi r^2 = q/\varepsilon_0$ se vuelve independiente del radio $r$. Por superposición y el Teorema de la Divergencia, equivale a la primera Ecuación de Maxwell ($\nabla\cdot\vec{E} = \rho/\varepsilon_0$).`,
          comoOcuparlo: [
            r`**Identifica la simetría** y elige la superficie gaussiana $S$ que pase por el punto $r$ donde buscas el campo: **esfera** ($A=4\pi r^2$) para simetría esférica, **cilindro coaxial** ($A_{\text{lat}}=2\pi r L$) para cilindros/hilos infinitos, o **caja/cilindro perpendicular** ($A_{\text{tapas}}=2A$) para planos infinitos.`,
            r`**Evalúa el lado izquierdo** $\oint \vec{E}\cdot d\vec{A}$ justificando por simetría dónde $\vec{E}\parallel d\vec{A}$ con $|\vec{E}|$ constante y dónde $\vec{E}\perp d\vec{A}$ (flujo nulo en tapas de un cilindro coaxial).`,
            r`**Calcula $Q_{\text{enc}}$** en cada región radial por separado. Si $\rho(r)$ varía con $r$, integra con el diferencial adecuado: $dV = 4\pi r'^2 dr'$ (esférica) o $dV = 2\pi r' L\,dr'$ (cilíndrica) usando una variable muda $r'$.`,
            r`**Iguala y despeja** $E(r)$, agrega el vector unitario radial ($\hat{r}$) y **comprueba continuidad** de $E(r)$ en las fronteras sin densidades superficiales $\sigma$.`
          ]
        },
        exercises: [
          {
            id: 'c1-gauss-simetria-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clase 5',
            statement: r`Una carga puntual $Q = +8{,}85\,\text{nC}$ se ubica exactamente en el centro de un cubo imaginario de arista $a = 20\,\text{cm}$.<br>a) Calcule el flujo eléctrico neto $\Phi_{\text{total}}$ a través de toda la superficie cerrada del cubo.<br>b) Usando simetría, determine el flujo eléctrico a través de una sola cara del cubo.<br>c) ¿Cambiarían las respuestas de (a) y (b) si la carga se desplazara un poco respecto del centro, pero permaneciendo dentro del cubo?`,
            hint: r`Para (a) no necesitas integrar nada: aplica directamente $\Phi = Q_{\text{enc}}/\varepsilon_0$. Para (c), distingue entre lo que garantiza la Ley de Gauss (flujo total) y lo que depende de la simetría geométrica (flujo por cara).`,
            steps: [
              r`**Parte a (Flujo neto total):** Por la Ley de Gauss, el flujo neto no depende del tamaño ni de la forma del cubo: $$\Phi_{\text{total}} = \frac{Q_{\text{enc}}}{\varepsilon_0} = \frac{8{,}85\times 10^{-9}\,\text{C}}{8{,}85\times 10^{-12}\,\text{C}^2/(\text{N}\cdot\text{m}^2)} = 1{,}00\times 10^3\,\text{N}\cdot\text{m}^2/\text{C}$$`,
              r`**Parte b (Flujo por una cara):** Al estar $Q$ exactamente en el centro geométrico del cubo, las 6 caras son completamente equivalentes por simetría, por lo que cada una recibe exactamente un sexto del flujo total: $$\Phi_{\text{cara}} = \frac{\Phi_{\text{total}}}{6} = \frac{1000}{6} \approx 166{,}7\,\text{N}\cdot\text{m}^2/\text{C}$$`,
              r`**Parte c (Efecto de descentrar la carga):** Si $Q$ se desplaza sin salir del cubo, $Q_{\text{enc}}$ no cambia, por lo que **$\Phi_{\text{total}}$ permanece idéntico ($1000\,\text{N}\cdot\text{m}^2/\text{C}$)**. En cambio, se rompe la simetría entre las 6 caras: la cara más cercana a $Q$ intercepta más líneas de campo (mayor flujo) y la más lejana menos, así que **$\Phi_{\text{cara}}$ sí cambia**.`
            ],
            finalAnswer: r`a) $\Phi_{\text{total}} = 1{,}00\times 10^3\,\text{N}\cdot\text{m}^2/\text{C}$ &nbsp;|&nbsp; b) $\Phi_{\text{cara}} \approx 166{,}7\,\text{N}\cdot\text{m}^2/\text{C}$ &nbsp;|&nbsp; c) Total no cambia; por cara sí cambia`
          },
          {
            id: 'c1-gauss-simetria-2',
            difficulty: 'Medio',
            source: 'Nivel Ayudantía · Clase 6',
            statement: r`Un cilindro aislante sólido muy largo de radio $R$ tiene una densidad volumétrica de carga no uniforme que crece linealmente con la distancia radial al eje: $\rho(r) = \rho_0\,\frac{r}{R}$ (con $\rho_0 > 0$).<br>a) Usando la Ley de Gauss, determine el vector campo eléctrico $\vec{E}(r)$ en el interior del cilindro ($r < R$).<br>b) Determine $\vec{E}(r)$ en el exterior del cilindro ($r > R$) y verifique la continuidad en $r = R$.`,
            hint: r`Elige una superficie gaussiana cilíndrica coaxial de radio $r$ y largo $L$. El flujo por las tapas planas es cero porque $\vec{E}$ es estrictamente radial. Usa $dV = 2\pi r' L\,dr'$ para integrar $\rho(r')$.`,
            steps: [
              r`**Flujo en la superficie gaussiana cilíndrica (radio $r$, largo $L$):** Por simetría cilíndrica infinita, $\vec{E} = E(r)\hat{r}$ es perpendicular a las tapas (flujo nulo ahí) y paralelo a $d\vec{A}$ en el manto lateral, donde $|\vec{E}|$ es constante: $$\oint \vec{E}\cdot d\vec{A} = E(r)\,(2\pi r L)$$`,
              r`**Región interior ($r < R$):** Calculamos la carga encerrada integrando en capas cilíndricas de espesor $dr'$: $$Q_{\text{enc}}(r) = \int_0^r \rho(r')\,2\pi r' L\,dr' = \frac{2\pi\rho_0 L}{R}\int_0^r r'^2\,dr' = \frac{2\pi\rho_0 L}{3R}\,r^3$$ Igualando por Ley de Gauss: $$E(r)\,(2\pi r L) = \frac{2\pi\rho_0 L r^3}{3\varepsilon_0 R} \implies \vec{E}(r) = \frac{\rho_0 r^2}{3\varepsilon_0 R}\,\hat{r}$$`,
              r`**Región exterior ($r > R$):** Ahora la superficie gaussiana encierra todo el cilindro de radio $R$ (integramos solo hasta $R$, pues fuera $\rho=0$): $$Q_{\text{enc}} = \frac{2\pi\rho_0 L}{3R}\,R^3 = \frac{2\pi\rho_0 L R^2}{3}$$ Aplicando Gauss: $$E(r)\,(2\pi r L) = \frac{2\pi\rho_0 L R^2}{3\varepsilon_0} \implies \vec{E}(r) = \frac{\rho_0 R^2}{3\varepsilon_0 r}\,\hat{r}$$`,
              r`**Verificación de continuidad en $r = R$:** Evaluando ambas expresiones en $r=R$: $E_{\text{int}}(R) = \frac{\rho_0 R}{3\varepsilon_0}$ y $E_{\text{ext}}(R) = \frac{\rho_0 R}{3\varepsilon_0}$. Coinciden exactamente, confirmando que no hay carga superficial en $r=R$.`
            ],
            finalAnswer: r`a) $\vec{E}(r<R) = \dfrac{\rho_0 r^2}{3\varepsilon_0 R}\,\hat{r}$ &nbsp;|&nbsp; b) $\vec{E}(r>R) = \dfrac{\rho_0 R^2}{3\varepsilon_0 r}\,\hat{r}$`
          },
          {
            id: 'c1-gauss-simetria-3',
            difficulty: 'Difícil',
            source: 'Desafío Clase 7 · Nivel Certamen UTFSM',
            statement: r`Una esfera aislante hueca de radio interior $R_1$ y radio exterior $R_2$ posee una densidad volumétrica de carga no uniforme $\rho(r) = \dfrac{A}{r}$ ($A > 0$). Adicionalmente, en el centro geométrico ($r = 0$) se coloca fija una carga puntual $+Q$ ($Q > 0$).<br>a) Encuentre el vector campo eléctrico $\vec{E}(r)$ en las tres regiones: $0 < r < R_1$, $R_1 < r < R_2$ y $r > R_2$.<br>b) Determine el valor de la constante $A$ para que la magnitud del campo eléctrico dentro del cascarón aislante ($R_1 < r < R_2$) sea **constante** (independiente de $r$), e indique dicho valor constante.`,
            hint: r`Usa $dV = 4\pi r'^2 dr'$ al integrar $\rho(r') = A/r'$ desde $R_1$ hasta $r$. Para (b), separa $E(r)$ en un término constante y un término proporcional a $1/r^2$, e impón que el coeficiente de $1/r^2$ sea cero.`,
            steps: [
              r`**Flujo en superficie gaussiana esférica de radio $r$:** Por simetría esférica completa, $\vec{E} = E(r)\hat{r}$ y $\oint \vec{E}\cdot d\vec{A} = E(r)\,4\pi r^2$ en todas las regiones.`,
              r`**Región 1 ($0 < r < R_1$):** Solo se encierra la carga puntual central $Q_{\text{enc}} = Q$: $$E(r)\,4\pi r^2 = \frac{Q}{\varepsilon_0} \implies \vec{E}(r) = \frac{Q}{4\pi\varepsilon_0 r^2}\,\hat{r}$$`,
              r`**Región 2 ($R_1 < r < R_2$):** Se encierra la carga puntual $Q$ más la porción del cascarón entre $R_1$ y $r$: $$Q_{\text{enc}}(r) = Q + \int_{R_1}^r \frac{A}{r'}\,4\pi r'^2\,dr' = Q + 4\pi A\int_{R_1}^r r'\,dr' = Q + 2\pi A(r^2 - R_1^2)$$ Aplicando la Ley de Gauss: $$\vec{E}(r) = \frac{Q + 2\pi A(r^2 - R_1^2)}{4\pi\varepsilon_0 r^2}\,\hat{r} = \left[\frac{Q - 2\pi A R_1^2}{4\pi\varepsilon_0 r^2} + \frac{A}{2\varepsilon_0}\right]\hat{r}$$`,
              r`**Región 3 ($r > R_2$):** Se encierra toda la carga del sistema (evaluando la integral hasta $R_2$): $$Q_{\text{total}} = Q + 2\pi A(R_2^2 - R_1^2) \implies \vec{E}(r) = \frac{Q + 2\pi A(R_2^2 - R_1^2)}{4\pi\varepsilon_0 r^2}\,\hat{r}$$`,
              r`**Parte b (Condición de campo constante en $R_1 < r < R_2$):** De la expresión reordenada en la Región 2, el campo no depende de $r$ si y solo si se anula el numerador del término $1/r^2$: $$Q - 2\pi A R_1^2 = 0 \implies A = \frac{Q}{2\pi R_1^2}$$ Sustituyendo $A$, el campo constante en todo el espesor del cascarón resulta: $$E_0 = \frac{A}{2\varepsilon_0} = \frac{Q}{4\pi\varepsilon_0 R_1^2}$$`
            ],
            finalAnswer: r`a) $r<R_1: \dfrac{Q}{4\pi\varepsilon_0 r^2}\hat{r}$ ; $R_1<r<R_2: \dfrac{Q+2\pi A(r^2-R_1^2)}{4\pi\varepsilon_0 r^2}\hat{r}$ ; $r>R_2: \dfrac{Q+2\pi A(R_2^2-R_1^2)}{4\pi\varepsilon_0 r^2}\hat{r}$ &nbsp;|&nbsp; b) $A = \dfrac{Q}{2\pi R_1^2}$, $E_0 = \dfrac{Q}{4\pi\varepsilon_0 R_1^2}$`
          }
        ]
      },
      {
        id: 'c1-gauss-conductores',
        title: 'Ley de Gauss en Conductores, Aislantes y Superposición',
        classes: 'Clase 7 · Ayudantía 3 y Solidaria C1',
        summary: 'Propiedades de conductores en equilibrio electrostático, cargas inducidas en cavidades/cascarones y sistemas mixtos conductor-dieléctrico.',
        theory: {
          formula: r`$$\vec{E}_{\text{int, cond}} = \vec{0} \;\Longrightarrow\; Q_{\text{enc}}\big|_{\text{en metal}} = 0 \qquad \text{y} \qquad \vec{E}_{\text{sup, cond}} = \frac{\sigma}{\varepsilon_0}\,\hat{n}$$`,
          variables: [
            { sym: r`$\vec{E}_{\text{int, cond}}$`, desc: 'Campo eléctrico dentro del volumen material de un conductor en equilibrio electrostático (siempre nulo)', unit: r`$[\text{N/C}]$` },
            { sym: r`$q_{\text{int}},\,q_{\text{ext}}$`, desc: 'Cargas inducidas en las superficies interna y externa de un cascarón conductor', unit: r`$[\text{C}]$` },
            { sym: r`$\sigma_{\text{int}},\,\sigma_{\text{ext}}$`, desc: r`Densidades superficiales en las caras de un conductor ($q/A$ si hay simetría)`, unit: r`$[\text{C/m}^2]$` },
            { sym: r`$Q_c$`, desc: r`Carga neta total del conductor, que se conserva: $q_{\text{int}} + q_{\text{ext}} = Q_c$`, unit: r`$[\text{C}]$` }
          ],
          queEs: r`En un **conductor en equilibrio electrostático**, los electrones libres se reordenan hasta que la fuerza sobre ellos se anula, logrando cuatro propiedades clave: (1) $\vec{E} = \vec{0}$ dentro del material conductor; (2) toda carga neta reside exclusivamente en sus **superficies**; (3) justo afuera, $\vec{E}$ es perpendicular a la superficie con módulo $\sigma/\varepsilon_0$; y (4) un cascarón conductor **apantalla** las cargas internas induciendo una carga opuesta $-Q_{\text{cav}}$ en su cara interna.`,
          deDondeSale: r`Si $\vec{E} \neq \vec{0}$ dentro de un conductor, habría fuerza $\vec{F}=q\vec{E}$ y corriente, contradiciendo el equilibrio estático. Al aplicar la Ley de Gauss a una superficie cerrada completamente contenida dentro del espesor metálico, $\oint \vec{E}\cdot d\vec{A} = 0$ obliga a que $Q_{\text{enc}} = 0$, de donde surge $q_{\text{int}} = -Q_{\text{cavidad}}$. Por conservación de carga en el conductor aislado, la cara externa queda con $q_{\text{ext}} = Q_c - q_{\text{int}}$.`,
          comoOcuparlo: [
            r`**Distingue estrictamente qué piezas son conductoras y cuáles aislantes (dieléctricas):** En los conductores, la carga se va a las superficies y $\vec{E}=\vec{0}$ en el metal; en los aislantes, la carga permanece fija en el volumen $\rho(r)$ y sí hay campo en su interior.`,
            r`Traza una **superficie gaussiana dentro del metal** del cascarón conductor ($R_{\text{int}} < r < R_{\text{ext}}$): impón $Q_{\text{enc}} = 0$ para despejar $q_{\text{int}}$ inmediatamente.`,
            r`Aplica **conservación de la carga** del cascarón conductor: $q_{\text{int}} + q_{\text{ext}} = Q_c \implies q_{\text{ext}} = Q_c - q_{\text{int}}$.`,
            r`Calcula densidades dividiendo por el área correspondiente ($\sigma_{\text{int}} = q_{\text{int}}/(4\pi R_{\text{int}}^2)$ y $\sigma_{\text{ext}} = q_{\text{ext}}/(4\pi R_{\text{ext}}^2)$) y verifica que en $r > R_{\text{ext}}$ la carga encerrada total es simplemente la suma de todas las cargas del sistema.`
          ]
        },
        exercises: [
          {
            id: 'c1-gauss-conductores-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clase 7',
            statement: r`Una esfera conductora sólida de radio $R$ tiene carga neta $Q = +6{,}0\,\mu\text{C}$ y está rodeada concéntricamente por un cascarón conductor inicialmente neutro ($Q_c = 0$) de radio interior $2R$ y exterior $3R$.<br>a) Determine las cargas inducidas $q_{\text{int}}$ (en $r=2R$) y $q_{\text{ext}}$ (en $r=3R$) sobre el cascarón.<br>b) Indique el vector campo eléctrico $\vec{E}(r)$ en las cuatro zonas radiales.`,
            hint: r`Ubica una esfera gaussiana en el espesor del cascarón ($2R < r < 3R$): como está dentro del metal en equilibrio, $\vec{E}=\vec{0}$ y $Q_{\text{enc}} = Q + q_{\text{int}} = 0$.`,
            steps: [
              r`**Carga en la cara interna del cascarón:** Tomamos una superficie gaussiana esférica con $2R < r < 3R$ (dentro del metal del cascarón). Como $\vec{E}=\vec{0}$ allí: $$Q_{\text{enc}} = Q + q_{\text{int}} = 0 \implies q_{\text{int}} = -Q = -6{,}0\,\mu\text{C}$$`,
              r`**Carga en la cara externa del cascarón:** Como el cascarón es neutro ($Q_c = 0$), por conservación de la carga: $$q_{\text{int}} + q_{\text{ext}} = 0 \implies q_{\text{ext}} = -q_{\text{int}} = +Q = +6{,}0\,\mu\text{C}$$`,
              r`**Campo eléctrico en las cuatro regiones:**
              - $0 \le r < R$ (interior esfera conductora): $\vec{E} = \vec{0}$.
              - $R < r < 2R$ (espacio vacío entre conductores, $Q_{\text{enc}} = Q$): $\vec{E}(r) = \dfrac{kQ}{r^2}\,\hat{r}$.
              - $2R < r < 3R$ (interior del cascarón conductor): $\vec{E} = \vec{0}$.
              - $r > 3R$ (exterior total, $Q_{\text{enc}} = Q + q_{\text{int}} + q_{\text{ext}} = Q$): $\vec{E}(r) = \dfrac{kQ}{r^2}\,\hat{r}$.`
            ],
            finalAnswer: r`a) $q_{\text{int}} = -6{,}0\,\mu\text{C}$, $q_{\text{ext}} = +6{,}0\,\mu\text{C}$ &nbsp;|&nbsp; b) $\vec{0}$ en metales; $\dfrac{kQ}{r^2}\hat{r}$ en $R<r<2R$ y $r>3R$`
          },
          {
            id: 'c1-gauss-conductores-2',
            difficulty: 'Medio',
            source: 'Certamen 1 2026-1 · Problema 3 (UTFSM)',
            statement: r`Considere un modelo de planeta compuesto por un **núcleo conductor sólido** de radio $R$ con carga total positiva $+Q$, rodeado por una **corteza aislante** de radio interior $R$ y radio exterior $2R$ con densidad volumétrica uniforme $\rho$.<br>a) Determine la densidad superficial de carga $\sigma$ del núcleo conductor.<br>b) Encuentre el valor de $\rho$ tal que la carga neta total del planeta sea cero.<br>c) Con el valor de $\rho$ hallado en (b), calcule el vector campo eléctrico $\vec{E}(r)$ en $0<r<R$, $R<r<2R$ y $r>2R$.`,
            hint: r`El volumen de la corteza esférica es $V_{\text{cort}} = \frac{4}{3}\pi[(2R)^3 - R^3] = \frac{28}{3}\pi R^3$. Para $R<r<2R$, suma la carga del núcleo $+Q$ más $\rho \cdot \frac{4}{3}\pi(r^3 - R^3)$.`,
            steps: [
              r`**Parte a (Densidad superficial del núcleo):** En equilibrio electrostático, toda la carga $+Q$ del núcleo conductor se distribuye uniformemente sobre su superficie $r = R$: $$\sigma = \frac{Q}{4\pi R^2}$$`,
              r`**Parte b (Condición de planeta neutro):** La carga de la corteza debe ser $-Q$. Su volumen es $V_{\text{cort}} = \frac{4}{3}\pi(8R^3 - R^3) = \frac{28}{3}\pi R^3$, luego: $$\rho = \frac{-Q}{\frac{28}{3}\pi R^3} = -\frac{3Q}{28\pi R^3}$$`,
              r`**Parte c — Región $0 < r < R$:** Dentro del núcleo conductor en equilibrio, $\vec{E} = \vec{0}$.`,
              r`**Parte c — Región $R < r < 2R$:** Con una esfera gaussiana de radio $r$, la carga encerrada es: $$Q_{\text{enc}}(r) = Q + \rho\cdot\frac{4}{3}\pi(r^3 - R^3) = Q - \frac{3Q}{28\pi R^3}\cdot\frac{4\pi}{3}(r^3 - R^3) = Q\left[1 - \frac{r^3 - R^3}{7R^3}\right] = \frac{Q}{7}\left(8 - \frac{r^3}{R^3}\right)$$ Aplicando Gauss $E(r)\,4\pi r^2 = Q_{\text{enc}}(r)/\varepsilon_0$: $$\vec{E}(r) = \frac{Q}{28\pi\varepsilon_0 r^2}\left(8 - \frac{r^3}{R^3}\right)\hat{r}$$`,
              r`**Parte c — Región $r > 2R$:** La carga neta encerrada total es cero ($Q + (-Q) = 0$), por lo tanto $\vec{E}(r) = \vec{0}$ (coherente con evaluar $r=2R$ en la expresión anterior: $8 - 8 = 0$).`
            ],
            finalAnswer: r`a) $\sigma = \dfrac{Q}{4\pi R^2}$ &nbsp;|&nbsp; b) $\rho = -\dfrac{3Q}{28\pi R^3}$ &nbsp;|&nbsp; c) $\vec{0}$ ($r<R$ y $r>2R$); $\vec{E} = \dfrac{Q}{28\pi\varepsilon_0 r^2}\left(8 - \dfrac{r^3}{R^3}\right)\hat{r}$ ($R<r<2R$)`
          },
          {
            id: 'c1-gauss-conductores-3',
            difficulty: 'Difícil',
            source: 'Certamen 1 2025-2 · Problema 3 (UTFSM)',
            statement: r`Una **esfera dieléctrica** de radio $R$ tiene densidad volumétrica de carga $\rho(r) = \rho_0\,\dfrac{r}{R}$ ($\rho_0 > 0$). Está rodeada concéntricamente por un **cascarón conductor** en equilibrio electrostático de radio interior $2R$, radio exterior $3R$ y carga neta $Q_c > 0$.<br>a) Encuentre la carga neta $Q_e$ de la esfera dieléctrica.<br>b) Calcule el campo eléctrico $\vec{E}(r)$ dentro de la esfera dieléctrica ($0 \le r \le R$).<br>c) Determine las densidades superficiales $\sigma_{\text{int}}$ (en $r=2R$) y $\sigma_{\text{ext}}$ (en $r=3R$) del cascarón conductor.<br>d) Encuentre $\vec{E}(r)$ en el exterior del sistema ($r > 3R$).`,
            svg: `<svg viewBox="0 0 260 210" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200" aria-label="Esfera dieléctrica y cascarón conductor">
              <circle cx="130" cy="105" r="88" fill="#64748b" fill-opacity="0.28" stroke="currentColor" stroke-width="1.6"/>
              <circle cx="130" cy="105" r="60" fill="#ffffff" class="dark:fill-slate-900" stroke="currentColor" stroke-width="1.4"/>
              <circle cx="130" cy="105" r="30" fill="#0ea5e9" fill-opacity="0.35" stroke="#0ea5e9" stroke-width="1.6"/>
              <line x1="130" y1="105" x2="160" y2="105" stroke="#0ea5e9" stroke-width="1.4"/>
              <text x="139" y="101" font-size="10" font-weight="600" fill="#0ea5e9">R</text>
              <line x1="130" y1="105" x2="172" y2="62" stroke="currentColor" stroke-width="1.2"/>
              <text x="160" y="68" font-size="10" fill="currentColor">2R</text>
              <line x1="130" y1="105" x2="80" y2="33" stroke="currentColor" stroke-width="1.2"/>
              <text x="86" y="42" font-size="10" fill="currentColor">3R</text>
              <text x="98" y="122" font-size="10" fill="#0ea5e9">ρ(r)</text>
              <text x="155" y="178" font-size="10" font-weight="600" fill="currentColor">Conductor (Qc)</text>
            </svg>`,
            hint: r`Integra $dV = 4\pi r'^2 dr'$ para obtener tanto $Q_e$ como $Q_{\text{enc}}(r)$ en $r \le R$. Luego aplica la condición $\vec{E} = \vec{0}$ en $2R < r < 3R$ para hallar $q_{\text{int}}$, y usa conservación de carga en el conductor para $q_{\text{ext}}$.`,
            steps: [
              r`**Parte a (Carga total $Q_e$ de la esfera dieléctrica):** Integramos $\rho(r)$ en coordenadas esféricas ($dV = 4\pi r^2 dr$): $$Q_e = \int_0^R \left(\rho_0\,\frac{r}{R}\right) 4\pi r^2\,dr = \frac{4\pi\rho_0}{R}\left[\frac{r^4}{4}\right]_0^R = \pi\rho_0 R^3$$`,
              r`**Parte b (Campo eléctrico en $0 \le r \le R$):** Para una esfera gaussiana de radio $r \le R$, la carga encerrada es: $$Q_{\text{enc}}(r) = \int_0^r \left(\rho_0\,\frac{r'}{R}\right) 4\pi r'^2\,dr' = \frac{\pi\rho_0}{R}\,r^4$$ Aplicando la Ley de Gauss $E(r)\,4\pi r^2 = Q_{\text{enc}}(r)/\varepsilon_0$: $$\vec{E}(r) = \frac{\pi\rho_0 r^4}{4\pi\varepsilon_0 R r^2}\,\hat{r} = \frac{\rho_0 r^2}{4\varepsilon_0 R}\,\hat{r}$$`,
              r`**Parte c (Densidades superficiales en el cascarón conductor):** En el espesor metálico ($2R < r < 3R$), el equilibrio electrostático garantiza $\vec{E} = \vec{0}$, luego una gaussiana allí encierra carga neta nula: $$Q_e + q_{\text{int}} = 0 \implies q_{\text{int}} = -Q_e = -\pi\rho_0 R^3$$ Por simetría esférica, se reparte uniformemente en el área $4\pi(2R)^2 = 16\pi R^2$: $$\sigma_{\text{int}} = \frac{-\pi\rho_0 R^3}{16\pi R^2} = -\frac{\rho_0 R}{16}$$ Por conservación de la carga total del cascarón ($q_{\text{int}} + q_{\text{ext}} = Q_c$): $$q_{\text{ext}} = Q_c - q_{\text{int}} = Q_c + \pi\rho_0 R^3 \implies \sigma_{\text{ext}} = \frac{Q_c + \pi\rho_0 R^3}{4\pi(3R)^2} = \frac{Q_c + \pi\rho_0 R^3}{36\pi R^2}$$`,
              r`**Parte d (Campo exterior $r > 3R$):** Una gaussiana con $r > 3R$ encierra toda la carga del sistema $Q_{\text{total}} = Q_e + Q_c = Q_c + \pi\rho_0 R^3$, luego: $$\vec{E}(r) = \frac{Q_c + \pi\rho_0 R^3}{4\pi\varepsilon_0 r^2}\,\hat{r}$$`
            ],
            finalAnswer: r`a) $Q_e = \pi\rho_0 R^3$ &nbsp;|&nbsp; b) $\vec{E} = \dfrac{\rho_0 r^2}{4\varepsilon_0 R}\hat{r}$ &nbsp;|&nbsp; c) $\sigma_{\text{int}} = -\dfrac{\rho_0 R}{16}$, $\sigma_{\text{ext}} = \dfrac{Q_c + \pi\rho_0 R^3}{36\pi R^2}$ &nbsp;|&nbsp; d) $\vec{E} = \dfrac{Q_c+\pi\rho_0 R^3}{4\pi\varepsilon_0 r^2}\hat{r}$`
          }
        ]
      }
    ]
  });
})();
