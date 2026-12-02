(function () {
  const r = String.raw;

  window.FIS121_REGISTER_UNIT({
    id: 'unit-s4',
    examTag: 'S4',
    examLabel: 'Sección 4: Conceptual',
    title: 'Sección 4: Preguntas Conceptuales (Global)',
    subtitle: 'Certámenes 2025–2026 y Ayudantías · Razonamiento Físico sin Cálculo Pesado',
    accent: 'amber',
    concepts: [
      {
        id: 's4-conc-c1',
        title: 'Razonamiento Conceptual: Electrostática y Ley de Gauss (C1)',
        classes: 'Certámenes C1 2025–2026 · Sección 4',
        summary: 'Diferencia entre campo y fuerza, superposición de planos infinitos y apantallamiento electrostático en conductores (jaula de Faraday).',
        theory: {
          formula: r`$$\vec{E} = \frac{\vec{F}}{q_0} \qquad\qquad \vec{E}_{\text{plano}} = \frac{\sigma}{2\varepsilon_0}\,\hat{n} \qquad\qquad \vec{E}_{\text{metal}} = \vec{0} \;\Longrightarrow\; q_{\text{int}} = -Q_{\text{cav}}$$`,
          variables: [
            { sym: r`$\vec{E}$ vs $\vec{F}$`, desc: r`El campo existe en todo punto del espacio; la fuerza solo existe donde hay una carga $q_0$ que interactúe con él`, unit: r`$[\text{N/C}]$ vs $[\text{N}]$` },
            { sym: r`$\vec{E}_{\text{plano}}$`, desc: r`Campo de un plano infinito: **uniforme**, independiente de la distancia al plano, saliente si $\sigma>0$ y entrante si $\sigma<0$`, unit: r`$[\text{N/C}]$` },
            { sym: r`Apantallamiento`, desc: r`En equilibrio electrostático, $\vec{E}=\vec{0}$ en el espesor del metal corta las líneas de campo entre cavidad interna y exterior`, unit: 'Principio físico' }
          ],
          queEs: r`En la **Sección 4 del Certamen Global/Recuperativo**, la pregunta conceptual evalúa tu comprensión física profunda: no basta con escribir "sí/no" ni recitar una fórmula memorizada, sino **explicar el mecanismo físico** (qué ocurre con las cargas, qué ley lo impone y por qué no puede ser de otra manera). En Electrostática, los pilares favoritos de la UTFSM son la independencia del campo respecto a $q_0$, la superposición rápida de planos infinitos y el comportamiento asimétrico/simétrico de conductores huecos.`,
          deDondeSale: r`Todas estas propiedades derivan directamente de la definición de campo ($\vec{E}=\vec{F}/q_0$), la linealidad de las ecuaciones de Maxwell (principio de superposición) y la unicidad/equilibrio electrostático en conductores ($\vec{E}=\vec{0}$ en el volumen metálico + Ley de Gauss).`,
          comoOcuparlo: [
            r`**Estructura tu respuesta en 3 frases claras:** (1) Conclusión directa sin ambigüedad; (2) Ley o principio físico que la sustenta (Gauss, equilibrio electrostático, superposición); (3) Conexión causal paso a paso con el escenario de la pregunta.`,
            r`**Para planos infinitos:** Dibuja flechas de cada plano en **cada zona** (saliendo del plano si $\sigma>0$, entrando hacia el plano si $\sigma<0$) y suma algebraicamente los múltiplos de $\sigma_0/(2\varepsilon_0)$.`,
            r`**Para cavidades en conductores:** Recuerda la regla de oro: una carga descentrada induce densidad **no uniforme** en la cara *interna* (para cancelar su campo en el metal), pero la cara *externa* es **completamente ciega** a la posición interna y distribuye su carga de forma **uniforme** (si la superficie externa es esférica).`
          ]
        },
        exercises: [
          {
            id: 's4-conc-c1-1',
            difficulty: 'Fácil',
            source: 'Certamen 1 2026-1 · Pregunta Conceptual (UTFSM)',
            statement: r`El campo eléctrico generado por una carga puntual $Q$ es una cantidad física presente en todo el espacio.<br>a) ¿Significa esto que la **fuerza eléctrica** también está presente en todo el espacio?<br>b) ¿Por qué se considera al campo eléctrico una propiedad **independiente de la carga de prueba** $q_0$?`,
            hint: r`Piensa en qué requiere una *fuerza* para existir (interacción entre dos cuerpos) frente a qué representa un *campo*, y escribe la definición operacional $\vec{E} = \vec{F}/q_0$.`,
            steps: [
              r`**Parte a (Campo presente vs. fuerza eléctrica):** **No.** Aunque el campo eléctrico $\vec{E}$ generado por $Q$ existe en todo punto del espacio como una propiedad del entorno, la **fuerza eléctrica** $\vec{F} = q_0\vec{E}$ es una interacción que solo aparece en los puntos donde efectivamente existe otra partícula cargada $q_0$ que interactúe con dicho campo. En el espacio vacío donde no hay otras cargas, hay campo eléctrico pero **no hay fuerza eléctrica**.`,
              r`**Parte b (Independencia de la carga de prueba):** Por definición, el campo eléctrico se obtiene dividiendo la fuerza eléctrica por la propia carga de prueba $q_0$:
              $$\vec{E} = \frac{\vec{F}_{Q\to q_0}}{q_0} = \frac{k\frac{Q q_0}{r^2}\hat{r}}{q_0} = k\,\frac{Q}{r^2}\,\hat{r}$$
              Al cancelarse $q_0$, el resultado depende **exclusivamente** de la carga fuente $Q$ y de la posición relativa $\vec{r}$. Por eso $\vec{E}$ es una propiedad intrínseca creada por la fuente $Q$, independiente de qué carga de prueba se use (o incluso de si se coloca alguna).`
            ],
            finalAnswer: r`a) **No**: la fuerza solo existe donde hay otra carga que interactúe con $\vec{E}$. &nbsp;|&nbsp; b) Al dividir $\vec{F}/q_0$, la carga de prueba $q_0$ se cancela y $\vec{E}$ depende solo de la fuente $Q$ y la posición.`
          },
          {
            id: 's4-conc-c1-2',
            difficulty: 'Medio',
            source: 'Certamen 1 2025-2 · Pregunta Conceptual (UTFSM)',
            statement: r`Un plano infinito con densidad superficial uniforme $\sigma$ genera un campo eléctrico uniforme de módulo $E = \dfrac{|\sigma|}{2\varepsilon_0}$ normal al plano. Considere tres planos infinitos paralelos al plano $yz$ (ordenados de izquierda a derecha a lo largo del eje $x$: $A$, $B$ y $C$) con densidades: $$\sigma_A = +2\sigma_0, \qquad \sigma_B = -4\sigma_0, \qquad \sigma_C = -2\sigma_0 \qquad (\sigma_0 > 0)$$ Determine el vector campo eléctrico neto $\vec{E}$ en función de $\sigma_0$ y $\varepsilon_0$ en las cuatro regiones: **Zona I** (izquierda de $A$), **Zona II** (entre $A$ y $B$), **Zona III** (entre $B$ y $C$) y **Zona IV** (derecha de $C$).`,
            svg: `<svg viewBox="0 0 330 145" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200" aria-label="Tres planos infinitos paralelos">
              <line x1="85" y1="22" x2="85" y2="115" stroke="#ef4444" stroke-width="3.5"/>
              <line x1="165" y1="22" x2="165" y2="115" stroke="#3b82f6" stroke-width="3.5"/>
              <line x1="245" y1="22" x2="245" y2="115" stroke="#3b82f6" stroke-width="3.5"/>
              <text x="64" y="16" font-size="10" font-weight="700" fill="#ef4444">A (+2σ₀)</text>
              <text x="142" y="16" font-size="10" font-weight="700" fill="#3b82f6">B (−4σ₀)</text>
              <text x="223" y="16" font-size="10" font-weight="700" fill="#3b82f6">C (−2σ₀)</text>
              <text x="28" y="74" font-size="10" font-weight="600" fill="currentColor">Zona I</text>
              <text x="108" y="74" font-size="10" font-weight="600" fill="currentColor">Zona II</text>
              <text x="187" y="74" font-size="10" font-weight="600" fill="currentColor">Zona III</text>
              <text x="266" y="74" font-size="10" font-weight="600" fill="currentColor">Zona IV</text>
              <line x1="18" y1="130" x2="312" y2="130" stroke="currentColor" stroke-width="1" opacity="0.5"/>
              <text x="302" y="125" font-size="10" fill="currentColor">+x</text>
            </svg>`,
            hint: r`Calcula primero el módulo de cada plano: $E_A = \sigma_0/\varepsilon_0$, $E_B = 2\sigma_0/\varepsilon_0$, $E_C = \sigma_0/\varepsilon_0$. Recuerda: el campo **sale** de $A$ ($\sigma_A>0$) y **entra** hacia $B$ y $C$ ($\sigma_B,\sigma_C < 0$).`,
            steps: [
              r`**Módulos y signos de cada plano individual:**
              - **Plano $A$ ($\sigma_A = +2\sigma_0 > 0$, campo saliente):** módulo $E_A = \frac{2\sigma_0}{2\varepsilon_0} = \frac{\sigma_0}{\varepsilon_0}$. Apunta en $-\hat{\imath}$ en Zona I, y en $+\hat{\imath}$ en Zonas II, III y IV.
              - **Plano $B$ ($\sigma_B = -4\sigma_0 < 0$, campo entrante hacia $B$):** módulo $E_B = \frac{4\sigma_0}{2\varepsilon_0} = \frac{2\sigma_0}{\varepsilon_0}$. Apunta en $+\hat{\imath}$ en Zonas I y II (hacia $B$), y en $-\hat{\imath}$ en Zonas III y IV (hacia $B$).
              - **Plano $C$ ($\sigma_C = -2\sigma_0 < 0$, campo entrante hacia $C$):** módulo $E_C = \frac{2\sigma_0}{2\varepsilon_0} = \frac{\sigma_0}{\varepsilon_0}$. Apunta en $+\hat{\imath}$ en Zonas I, II y III (hacia $C$), y en $-\hat{\imath}$ en Zona IV.`,
              r`**Superposición por zona (en unidades de $\dfrac{\sigma_0}{\varepsilon_0}\,\hat{\imath}$):**
              - **Zona I:** $(-1 + 2 + 1)\dfrac{\sigma_0}{\varepsilon_0}\,\hat{\imath} = +\dfrac{2\sigma_0}{\varepsilon_0}\,\hat{\imath}$
              - **Zona II:** $(+1 + 2 + 1)\dfrac{\sigma_0}{\varepsilon_0}\,\hat{\imath} = +\dfrac{4\sigma_0}{\varepsilon_0}\,\hat{\imath}$
              - **Zona III:** $(+1 - 2 + 1)\dfrac{\sigma_0}{\varepsilon_0}\,\hat{\imath} = \vec{0}$
              - **Zona IV:** $(+1 - 2 - 1)\dfrac{\sigma_0}{\varepsilon_0}\,\hat{\imath} = -\dfrac{2\sigma_0}{\varepsilon_0}\,\hat{\imath}$
              *(Chequeo de salto en cada plano: al cruzar $A$ salta en $+\sigma_A/\varepsilon_0 = +2$; al cruzar $B$ salta en $-4$; al cruzar $C$ salta en $-2$. ¡$2 \to 4 \to 0 \to -2$, perfecto!)*`
            ],
            finalAnswer: r`Zona I: $+\dfrac{2\sigma_0}{\varepsilon_0}\hat{\imath}$ &nbsp;|&nbsp; Zona II: $+\dfrac{4\sigma_0}{\varepsilon_0}\hat{\imath}$ &nbsp;|&nbsp; Zona III: $\vec{0}$ &nbsp;|&nbsp; Zona IV: $-\dfrac{2\sigma_0}{\varepsilon_0}\hat{\imath}$`
          },
          {
            id: 's4-conc-c1-3',
            difficulty: 'Difícil',
            source: 'Certamen 1 2025-1 · Pregunta Conceptual (UTFSM)',
            statement: r`Una carga puntual libre $+q$ se encierra dentro de la cavidad esférica de un cascarón conductor esférico de espesor finito (inicialmente neutro), pero **ubicada fuera del centro** de la cavidad. Al medir el campo eléctrico en el exterior del cascarón, se observa que coincide exactamente con el campo de una carga $+q$ ubicada en el **centro** del cascarón, perdiéndose toda información sobre la posición real de $q$ adentro.<br>a) ¿Es uniforme o no uniforme la distribución de carga en la **superficie interna** del cascarón?<br>b) ¿Es uniforme o no uniforme la distribución de carga en la **superficie externa** del cascarón?<br>Justifique ambos puntos con argumentos físicos rigurosos.`,
            hint: r`Usa la condición clave del equilibrio electrostático: $\vec{E} = \vec{0}$ en todo el espesor metálico del cascarón. Eso obliga a las cargas internas a "neutralizar" el campo asimétrico de $+q$, y a su vez desconecta electrostáticamente el interior del exterior.`,
            steps: [
              r`**Parte a — Superficie interna (NO uniforme):** La carga total inducida en la cara interna debe ser $q_{\text{int}} = -q$ (por Ley de Gauss aplicada dentro del metal, donde $\vec{E}=\vec{0}$). Como la carga $+q$ está descentrada, atrae con mayor intensidad a los electrones libres del metal hacia la zona de la pared interna más cercana a ella. Para que el campo combinado de $+q$ y de la pared interna sea **exactamente cero en cada punto del espesor metálico**, la densidad superficial interna $\sigma_{\text{int}}$ debe ser **no uniforme** (más concentrada frente a $+q$).`,
              r`**Parte b — Superficie externa (UNIFORME):** Como en todo el espesor del conductor $\vec{E} = \vec{0}$, ninguna línea de campo eléctrico atraviesa el metal: la región interna queda completamente **apantallada** (efecto Jaula de Faraday). Por conservación de la carga, queda un exceso $+q$ libre en la superficie externa; al no recibir ninguna influencia asimétrica desde el interior, las cargas en la cara externa solo se repelen mutuamente buscando minimizar su energía sobre la geometría esférica exterior, distribuyéndose de manera **completamente uniforme** ($\sigma_{\text{ext}} = q/(4\pi R_{\text{ext}}^2)$). En consecuencia, el campo exterior es idéntico al de una carga puntual centrada en el origen.`
            ],
            finalAnswer: r`a) Superficie interna: **no uniforme** (se concentra frente a $q$ para apantallarla) &nbsp;|&nbsp; b) Superficie externa: **uniforme** (el metal con $\vec{E}=\vec{0}$ aísla el exterior de la asimetría interna)`
          }
        ]
      },
      {
        id: 's4-conc-c2',
        title: 'Razonamiento Conceptual: Potencial, Circuitos y Magnetismo (C2)',
        classes: 'Certámenes C2 2025–2026 y Ayudantía 7 · Sección 4',
        summary: 'Interpretación física de voltaje y corriente, polaridad de capacitores, diagnóstico de carga/descarga por LVK y trayectorias en campos magnéticos.',
        theory: {
          formula: r`$$\Delta V = \frac{\Delta U_E}{q} \qquad I = \frac{dq}{dt} \qquad \sum_{\text{malla}} \Delta V_j = 0 \qquad \vec{F}_B = q\,\vec{v}\times\vec{B}, \quad \vec{F}_{\text{espira}} = \oint I\,d\vec{l}\times\vec{B}$$`,
          variables: [
            { sym: r`$\Delta V$`, desc: 'Diferencia de energía potencial eléctrica por unidad de carga entre dos puntos del circuito', unit: r`$[\text{V}] = [\text{J/C}]$` },
            { sym: r`$I$`, desc: 'Rapidez de flujo neto de carga eléctrica a través de la sección de un conductor', unit: r`$[\text{A}] = [\text{C/s}]$` },
            { sym: r`$\Delta V_{\text{cap}} = -|E|d$`, desc: r`En un capacitor plano ideal, el potencial varía linealmente con la distancia $x$ entre placas`, unit: r`$[\text{V}]$` },
            { sym: r`$\vec{F}_B \perp \vec{v}$`, desc: 'Condición clave de la fuerza magnética: solo curva, nunca acelera tangencialmente', unit: r`$[\text{N}]$` }
          ],
          queEs: r`Las preguntas conceptuales de la Sección 2 ponen a prueba si realmente entiendes **qué significa cada magnitud en un circuito** (diferencia entre voltaje y corriente, suma de voltajes con polaridad en serie vs paralelo, sentido real de corriente deducido por LVK) y si evitas los **errores típicos de magnetostática** (creer que toda trayectoria en $\vec{B}$ es un círculo o que la fuerza sobre una espira siempre es cero aunque $\vec{B}$ no sea uniforme).`,
          deDondeSale: r`Se sustentan en la conservación de la energía en circuitos (LVK), la linealidad del potencial en campos uniformes ($|\Delta V| = E\cdot\Delta x$) y las propiedades geométricas del producto cruz ($\vec{v}\times\vec{B}$ y $\oint d\vec{l}\times\vec{B}$).`,
          comoOcuparlo: [
            r`**Nunca confundas voltaje con corriente:** El voltaje ($\Delta V$) es la "causa energética" (diferencia de energía por coulomb entre dos puntos); la corriente ($I$) es el "flujo" resultante (coulombs por segundo que pasan por una sección).`,
            r`**Para preguntas Verdadero/Falso en magnetismo:** Busca inmediatamente el **contraejemplo** (ej. ¿qué pasa si $\vec{v}$ tiene componente paralela a $\vec{B}$? ¿qué pasa si $\vec{B}$ NO es uniforme sobre una espira?).`,
            r`**Para saber si un capacitor se carga o se descarga en una malla:** Calcula su voltaje total (con polaridad de placa $+$ y $-$), aplica LVK suponiendo un sentido de corriente $I$, y mira el signo de $I$: si la corriente **entra** por la placa $+$, se está cargando; si **sale** de la placa $+$, está entregando carga (descargándose).`
          ]
        },
        exercises: [
          {
            id: 's4-conc-c2-1',
            difficulty: 'Fácil',
            source: 'Certamen 2 2026-1 · Pregunta Conceptual (UTFSM)',
            statement: r`Explique con fundamento físico preciso (sin limitarse a una definición de memoria):<br>a) ¿Qué significa que exista una **diferencia de potencial $\Delta V$** entre dos puntos de un circuito, qué ocurre con las cargas y qué información entrega?<br>b) ¿Qué es la **corriente eléctrica $I$** en un circuito y qué información entrega sobre el movimiento de las cargas?`,
            hint: r`Conecta $\Delta V$ con energía por unidad de carga ($\Delta U_E/q$) y campo eléctrico impulsor; conecta $I$ con tasa de paso de carga ($dq/dt$) por una sección transversal.`,
            steps: [
              r`**Parte a (Diferencia de potencial $\Delta V$):**
              Que exista $\Delta V = \Delta U_E / q$ entre dos puntos significa que existe una **diferencia de energía potencial eléctrica por unidad de carga** entre ellos. Físicamente, esto implica presencia de un campo eléctrico a lo largo del conductor ($\Delta V = -\int \vec{E}\cdot d\vec{l}$) que ejerce fuerza sobre los portadores libres y los impulsa a moverse (si hay un camino cerrado). Informa cuánta energía gana una carga (al pasar por una fuente) o cede/disipa (al pasar por una resistencia) por cada coulomb que transita entre esos dos puntos.`,
              r`**Parte b (Corriente eléctrica $I$):**
              La corriente eléctrica $I = dq/dt$ representa el **flujo neto de carga eléctrica** que atraviesa una sección transversal del conductor por unidad de tiempo. En conductores metálicos se debe al desplazamiento colectivo (velocidad de deriva) de electrones libres impulsados por la diferencia de potencial, aunque por convención se asigna el sentido en que se moverían cargas positivas. Informa **cuánta carga circula por segundo** en esa rama del circuito (a mayor corriente, mayor número de portadores cruzando cada segundo).`
            ],
            finalAnswer: r`a) $\Delta V = \Delta U_E/q$: energía eléctrica por unidad de carga que impulsa/recibe o disipa cada carga entre dos puntos. &nbsp;|&nbsp; b) $I = dq/dt$: cantidad neta de carga que atraviesa una sección del circuito por unidad de tiempo.`
          },
          {
            id: 's4-conc-c2-2',
            difficulty: 'Medio',
            source: 'Certamen 2 2025-1 y Ayudantía 7 · Conceptuales (UTFSM)',
            statement: r`Responda y justifique físicamente ambos planteamientos:<br>a) Se dispone de tres capacitores idénticos de capacitancia $C$, cada uno cargado previamente con carga $Q$ (con sus placas $+$ y $-$ identificadas). Para lograr la **mayor diferencia de potencial inicial** sobre una resistencia $R$ al cerrar el circuito, ¿conviene conectarlos todos en serie o todos en paralelo? ¿Qué cuidado debe tener con la polaridad?<br>b) Indique si son **Verdaderas o Falsas** y justifique: (i) Una carga en movimiento en un campo magnético uniforme siempre sigue una trayectoria circular; (ii) La fuerza magnética neta sobre una espira cerrada con corriente es siempre nula.`,
            hint: r`En (a), compara $\Delta V_{\text{total}}$ en paralelo (igual al de uno solo) frente a serie (se suman voltajes). En (b), busca los casos generales donde falla el caso particular ($\vec{v}$ oblicua a $\vec{B}$, o $\vec{B}$ no uniforme).`,
            steps: [
              r`**Parte a (Tres capacitores cargados sobre $R$):**
              Cada capacitor cargado tiene voltaje individual $V_0 = Q/C$.
              - Si se conectan en **paralelo**, todos comparten los mismos dos nodos, por lo que el voltaje sobre $R$ es solo $V_0$.
              - Si se conectan en **serie**, los voltajes se **suman**, alcanzando $V_{\text{máx}} = 3V_0 = 3Q/C$ sobre $R$.
              **Cuidado con la polaridad:** deben conectarse en serie aditiva, uniendo la placa **positiva ($+$) de uno con la placa negativa ($-$) del siguiente** (si uno se conecta invertido, su voltaje se resta y queda solo $V_0$).`,
              r`**Parte b — Afirmación (i): FALSA.** Una carga en un campo magnético uniforme describe una circunferencia **solo si su velocidad es estrictamente perpendicular** a $\vec{B}$ ($\vec{v}\perp\vec{B}$). Si $\vec{v}\parallel\vec{B}$, $\vec{F}_B = \vec{0}$ y sigue en **línea recta**; si forma un ángulo oblicuo ($0^\circ < \theta < 90^\circ$), la componente perpendicular curva el movimiento mientras la componente paralela avanza constante, describiendo una **hélice**.`,
              r`**Parte b — Afirmación (ii): FALSA.** La fuerza magnética neta sobre una espira cerrada es $\vec{F}_{\text{neta}} = \oint I\,d\vec{l}\times\vec{B}$. Solo cuando **$\vec{B}$ es espacialmente uniforme** puede salir de la integral dejando $I\left(\oint d\vec{l}\right)\times\vec{B} = \vec{0}$. Si el campo magnético es **no uniforme** (por ejemplo, una espira cerca de un cable recto infinito o de un imán), los lados expuestos a campo más intenso sienten mayor fuerza y la fuerza neta **no es nula**.`
            ],
            finalAnswer: r`a) En **serie** ($V = 3Q/C$), conectando $+$ con $-$ consecutivamente &nbsp;|&nbsp; b) (i) **Falsa** (puede ser recta o hélice); (ii) **Falsa** (solo es nula si $\vec{B}$ es uniforme)`
          },
          {
            id: 's4-conc-c2-3',
            difficulty: 'Difícil',
            source: 'Certamen 2 2025-2 · Pregunta Conceptual (UTFSM)',
            statement: r`En cierto instante, una malla cerrada contiene una fuente ideal de $\varepsilon = 2000\,\text{V}$, una resistencia $R$ cuya caída de potencial medida tiene magnitud $|IR| = 400\,\text{V}$, y un capacitor de placas paralelas de separación $d$ previamente cargado (placas $a$ y $c$, con la placa $a$ conectada al terminal positivo de la fuente a través de $R$). Entre un punto $b$ ubicado a distancia $\frac{3}{4}d$ desde la placa $a$ y la placa $a$ se mide $\Delta V_{ab} = V(b) - V(a) = -1800\,\text{V}$.<br>En ese instante, ¿el capacitor está **recibiendo carga** (cargándose) o **entregando carga** (descargándose) al circuito? Justifique usando campo uniforme y la Ley de Kirchhoff de Voltajes.`,
            hint: r`Dentro de un capacitor de placas paralelas el campo eléctrico es uniforme, así que la caída de potencial es estrictamente proporcional a la distancia recorrida: si en $\frac{3}{4}d$ cae $1800\,\text{V}$, ¿cuánto cae en la distancia completa $d$?`,
            steps: [
              r`**Potencial total y polaridad del capacitor:** En un capacitor plano el campo eléctrico $\vec{E}$ es uniforme entre las placas, por lo que $\Delta V = -|\vec{E}|\,\Delta x$ es lineal en la distancia. Como en tres cuartos de la separación ($\frac{3}{4}d$) el potencial baja en $1800\,\text{V}$ ($V(b) - V(a) = -1800\,\text{V}$), en el cuarto restante ($\frac{1}{4}d$) baja un tercio adicional ($-600\,\text{V}$):
              $$\Delta V_{ac} = V(c) - V(a) = \frac{4}{3}(-1800\,\text{V}) = -2400\,\text{V}$$
              El signo negativo ($V(a) > V(c)$) demuestra que la **placa positiva** del capacitor es la placa $a$, con una diferencia de potencial total de $V_C = 2400\,\text{V}$.`,
              r`**Aplicación de LVK a la malla cerrada:** Supongamos que la corriente $I$ sale del terminal positivo de la fuente $\varepsilon$ hacia la placa positiva $a$ del capacitor (sentido de carga del capacitor). Recorriendo la malla en ese sentido:
              $$+\varepsilon - IR - V_C = 0 \implies 2000\,\text{V} - IR - 2400\,\text{V} = 0 \implies IR = -400\,\text{V}$$`,
              r`**Interpretación física del signo negativo:** El resultado $IR = -400\,\text{V}$ (cuyo módulo $400\,\text{V}$ coincide exactamente con el dato del enunciado) demuestra que la corriente real circula en **sentido contrario al supuesto**: sale de la placa positiva $a$ del capacitor (que está a $2400\,\text{V} > 2000\,\text{V}$) y fluye hacia la fuente $\varepsilon$. Por lo tanto, el capacitor está **entregando carga (descargándose)** al circuito.`
            ],
            finalAnswer: r`El capacitor tiene $V_C = 2400\,\text{V} > \varepsilon = 2000\,\text{V}$ (placa $+$ en $a$), por lo que la corriente sale de su placa positiva: está **entregando carga (descargándose)**.`
          }
        ]
      },
      {
        id: 's4-conc-c3',
        title: 'Razonamiento Conceptual: Inducción, Transformadores y Maxwell (C3)',
        classes: 'Certámenes C3 2025–2026, Ayudantía 11 y Clase 22 · Sección 4',
        summary: 'Funcionamiento AC de transformadores, cocinas de inducción (corrientes parásitas), geometría óptima de flujo en generadores y simetría de Maxwell.',
        theory: {
          formula: r`$$\varepsilon_{\text{ind}} = -N\,\frac{d}{dt}\iint \vec{B}\cdot d\vec{A} \qquad P_{\text{Joule}} = I_{\text{ind}}^2 R \qquad \nabla\cdot\vec{B} = 0 \;\text{(sin monopolos magnéticos)}$$`,
          variables: [
            { sym: r`$\frac{d\Phi_B}{dt} \neq 0$`, desc: 'Condición indispensable para inducir fem: **si el flujo no cambia en el tiempo, no hay inducción**', unit: r`$[\text{V}]$` },
            { sym: r`$\vec{B}\cdot\hat{n} = B\cos\theta$`, desc: r`Acoplamiento geométrico máximo cuando $\vec{B}\parallel\hat{n}$ ($\theta=0^\circ$) y nulo cuando $\vec{B}\perp\hat{n}$ ($\theta=90^\circ$)`, unit: r`$[\text{T}]$` },
            { sym: r`Corrientes parásitas`, desc: 'Corrientes inducidas en conductores macizos por campos magnéticos variables (calentamiento Joule en cocinas de inducción)', unit: r`$[\text{A}]$` }
          ],
          queEs: r`Las preguntas conceptuales de la Sección 3 aterrizan la Ley de Faraday-Lenz y las Ecuaciones de Maxwell a tecnología real (transformadores, cocinas de inducción, generadores eólicos Vortex, desconexión de inductores). Casi todas se resuelven identificando: (1) si existe o no **cambio temporal de flujo magnético**, (2) cuál es el **ángulo entre $\vec{B}$ y el vector normal $\vec{A}$**, y (3) si el material es **conductor o aislante** para permitir corrientes inducidas y efecto Joule.`,
          deDondeSale: r`Deriva de las dos leyes dinámicas de Maxwell (Faraday-Lenz y Ampère-Maxwell) y de la ausencia experimental de monopolos magnéticos ($\oint \vec{B}\cdot d\vec{A} = 0$), que explica la asimetría entre los términos de las ecuaciones de Faraday y Ampère-Maxwell.`,
          comoOcuparlo: [
            r`**Chequea siempre la condición temporal:** Un campo magnético **constante y estático** NO induce fem en un circuito en reposo (por eso los transformadores y las cocinas de inducción exigen corriente alterna / campo variable).`,
            r`**Chequea la conductividad del material:** Para que la fem inducida genere corriente real y calor ($P = I^2 R$), el objeto debe ser **conductor** (en un aislante como la greda o el vidrio, la resistencia tiende a infinito y $I_{\text{ind}}\approx 0$).`,
            r`**Chequea la geometría $\vec{B}\cdot\vec{A}$:** Al comparar orientaciones de imanes y bobinas, maximiza la componente de $\vec{B}$ **paralela** al eje normal de la bobina (y que su intensidad varíe fuertemente con el movimiento).`
          ]
        },
        exercises: [
          {
            id: 's4-conc-c3-1',
            difficulty: 'Fácil',
            source: 'Ayudantía 11 · Problema Conceptual 1 (UTFSM)',
            statement: r`Un transformador ideal consta de dos bobinas enrolladas en un núcleo ferromagnético común: la bobina primaria tiene $N_p$ vueltas y la secundaria tiene $N_s$ vueltas, de modo que todo el flujo magnético $\Phi_B(t)$ generado por el primario atraviesa cada espira del secundario.<br>a) Deduzca a partir de la Ley de Faraday cómo se relacionan los voltajes primario y secundario.<br>b) ¿Puede un transformador funcionar conectado a una fuente de **corriente continua (DC)** constante? Justifique.`,
            hint: r`Escribe $\varepsilon_p = -N_p \frac{d\Phi_B}{dt}$ y $\varepsilon_s = -N_s \frac{d\Phi_B}{dt}$ con el mismo flujo $\Phi_B(t)$, y analiza cuánto vale $\frac{d\Phi_B}{dt}$ en régimen DC.`,
            steps: [
              r`**Parte a (Relación de voltajes):** Como el núcleo ferromagnético confina las líneas de campo, cada vuelta de ambas bobinas comparte el mismo flujo magnético instantáneo $\Phi_B(t)$. Aplicando la Ley de Faraday a cada bobina:
              $$\varepsilon_p = -N_p\,\frac{d\Phi_B}{dt}, \qquad \varepsilon_s = -N_s\,\frac{d\Phi_B}{dt}$$
              Dividiendo ambas ecuaciones (para $d\Phi_B/dt \neq 0$):
              $$\frac{\varepsilon_s}{\varepsilon_p} = \frac{V_s}{V_p} = \frac{N_s}{N_p}$$`,
              r`**Parte b (¿Funciona con DC?):** **No.** En corriente continua constante (DC), el campo magnético y el flujo $\Phi_B$ en el núcleo son constantes en el tiempo, por lo que:
              $$\frac{d\Phi_B}{dt} = 0 \implies \varepsilon_s = -N_s\,\frac{d\Phi_B}{dt} = 0$$
              No se induce voltaje ni se transfiere potencia hacia el secundario. El transformador requiere obligatoriamente corriente variable en el tiempo (como corriente alterna AC).`
            ],
            finalAnswer: r`a) $\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p}$ &nbsp;|&nbsp; b) **No funciona en DC**, porque $\Phi_B$ es constante y $\varepsilon_s = -N_s\frac{d\Phi_B}{dt} = 0$.`
          },
          {
            id: 's4-conc-c3-2',
            difficulty: 'Medio',
            source: 'Certamen 3 2026-1 · Pregunta Conceptual (UTFSM)',
            statement: r`Una cocina de inducción calienta recipientes mediante un campo magnético generado por una bobina bajo la cubierta vitrocerámica. Si se colocan dos ollas de igual tamaño y con la misma cantidad de agua a igual temperatura inicial: una **olla de acero** y una **olla de greda tradicional**:<br>a) ¿Qué condición física indispensable debe cumplir el campo magnético generado por la cocina?<br>b) ¿Cuál de las dos ollas calentará el agua de forma mucho más eficiente y mediante qué mecanismo físico?`,
            hint: r`Combina dos principios: (1) Ley de Faraday (¿qué tipo de campo induce fem?) y (2) efecto Joule en corrientes inducidas según la conductividad eléctrica del acero frente a la greda.`,
            steps: [
              r`**Parte a (Condición del campo magnético):** El campo magnético debe ser **variable en el tiempo** (típicamente un campo alterno de alta frecuencia producido por corriente alterna en la bobina). Por la Ley de Faraday-Lenz ($\varepsilon_{\text{ind}} = -d\Phi_B/dt$), un campo magnético constante no genera cambio de flujo y no induciría ninguna fem en la base de la olla.`,
              r`**Parte b (Olla más eficiente y mecanismo físico):** La **olla de acero** calienta el agua de forma muchísimo más eficiente. Al ser el acero un material **conductor eléctrico** (y además ferromagnético, lo que refuerza el flujo magnético en la base), el flujo magnético variable induce en su fondo **corrientes eléctricas cerradas** (*corrientes de Foucault o parásitas*). Debido a la resistencia eléctrica finita del acero, estas corrientes disipan energía térmica directamente en el metal por **efecto Joule** ($P = I_{\text{ind}}^2 R$), transfiriendo calor rápidamente al agua. En cambio, la **greda es un aislante** (muy mal conductor eléctrico), por lo que en ella prácticamente no circulan corrientes inducidas apreciables ni se disipa calor por efecto Joule.`
            ],
            finalAnswer: r`a) El campo magnético debe ser **variable en el tiempo**. &nbsp;|&nbsp; b) La **olla de acero** (conductora/ferromagnética), donde se inducen corrientes parásitas que disipan calor por efecto Joule; la greda es aislante y casi no conduce corriente.`
          },
          {
            id: 's4-conc-c3-3',
            difficulty: 'Difícil',
            source: 'Certamen 3 2025-2 y Clase 22 · Conceptuales (UTFSM)',
            statement: r`Responda y justifique ambas preguntas de síntesis del curso:<br>a) En un generador eólico sin aspas (*Vortex*), un imán en forma de anillo vibra acercándose y alejándose horizontalmente respecto a una bobina fija ubicada en su eje central (cuyo vector normal $\hat{n}$ apunta a lo largo del eje del anillo). Si dispones de dos imanes en anillo: uno con magnetización **axial** (polos N y S en las caras opuestas a lo largo del eje) y otro **radial** (polo N en el borde interno y S en el borde externo), ¿cuál genera corriente inducida de manera más eficiente?<br>b) Compare la Ley de Faraday ($\oint \vec{E}\cdot d\vec{l} = -\frac{d\Phi_B}{dt}$) con la Ley de Ampère-Maxwell ($\oint \vec{B}\cdot d\vec{l} = \mu_0 I + \mu_0\varepsilon_0\frac{d\Phi_E}{dt}$): ¿por qué Faraday tiene solo **1 término** a la derecha y Ampère-Maxwell tiene **2 términos**?`,
            hint: r`En (a), compara el ángulo entre $\vec{B}$ y el vector área $\vec{A}$ de la bobina en ambos imanes ($\Phi_B = \iint \vec{B}\cdot d\vec{A}$). En (b), relaciona el término faltante con la segunda Ecuación de Maxwell ($\oint \vec{B}\cdot d\vec{A} = 0$).`,
            steps: [
              r`**Parte a (Generador Vortex — Imán axial vs. radial):**
              El flujo magnético en la bobina es $\Phi_B = \iint \vec{B}\cdot d\vec{A} = \iint B\cos\theta\,dA$. Al vibrar el imán acercándose y alejándose, la intensidad del campo varía con la distancia, generando $\varepsilon_{\text{ind}} = -N\,d\Phi_B/dt$.
              - Con el **imán axial**, las líneas de $\vec{B}$ en la región central son aproximadamente **paralelas** al vector normal $\hat{n}$ de la bobina ($\theta \approx 0^\circ \implies \cos\theta \approx 1$), logrando un flujo magnético grande que cambia intensamente en cada oscilación. Es el **más eficiente**.
              - Con el **imán radial**, las líneas de $\vec{B}$ salen radialmente, siendo prácticamente **perpendiculares** al vector normal $\hat{n}$ de la bobina ($\theta \approx 90^\circ \implies \cos\theta \approx 0$), por lo que el flujo neto y su variación $d\Phi_B/dt$ son casi nulos. Es el **menos eficiente**.`,
              r`**Parte b (Simetría en las Ecuaciones de Maxwell):**
              En la Ley de Ampère-Maxwell existen dos fuentes de circulación magnética: una **corriente de cargas eléctricas** ($I_{\text{enc}}$) y un **flujo eléctrico variable** ($\varepsilon_0\frac{d\Phi_E}{dt}$). Por simetría, el término faltante en la Ley de Faraday correspondería a una "corriente de cargas magnéticas" ($I_m$). Sin embargo, de acuerdo con la Ley de Gauss magnética ($\oint \vec{B}\cdot d\vec{A} = 0$ o $\nabla\cdot\vec{B} = 0$), **en la naturaleza no se han observado monopolos magnéticos aislados**; por tanto, no existen corrientes de cargas magnéticas ($I_m = 0$) y la Ley de Faraday queda únicamente con el término de variación de flujo magnético $-\frac{d\Phi_B}{dt}$.`
            ],
            finalAnswer: r`a) **Imán axial** ($\vec{B}\parallel\hat{n}$ maximiza $\Phi_B$ y $|d\Phi_B/dt|$; el radial tiene $\vec{B}\perp\hat{n}$). &nbsp;|&nbsp; b) Porque **no existen monopolos magnéticos** ($\nabla\cdot\vec{B}=0$), por lo que no existe una "corriente magnética" análoga a $I_{\text{enc}}$.`
          }
        ]
      }
    ]
  });
})();
