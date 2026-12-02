(function () {
  const r = String.raw;

  window.FIS121_REGISTER_UNIT({
    id: 'unit-c3',
    examTag: 'C3',
    examLabel: 'Certamen 3',
    title: 'Sección 3: Ley de Ampère, Inducción y Maxwell',
    subtitle: 'Clases 17, 19 a 23 · Ayudantías 9–11',
    accent: 'emerald',
    concepts: [
      {
        id: 'c3-ampere',
        title: 'Ley de Ampère y Densidad de Corriente J',
        classes: 'Clases 17 y 19 · Ayudantía 9',
        summary: 'Circulación magnética en loops amperianos, cables cilíndricos, coaxiales, solenoides, toroides y densidades de corriente J(r) no uniformes.',
        theory: {
          formula: r`$$\Lambda_B = \oint_\Gamma \vec{B}\cdot d\vec{l} = \mu_0\,I_{\text{enc}} \qquad \text{con} \qquad I_{\text{enc}} = \iint_S \vec{J}\cdot d\vec{A}$$`,
          variables: [
            { sym: r`$\Lambda_B$`, desc: r`Circulación del campo magnético a lo largo de la curva cerrada imaginaria $\Gamma$ (*loop amperiano*)`, unit: r`$[\text{T}\cdot\text{m}]$` },
            { sym: r`$I_{\text{enc}}$`, desc: r`Corriente eléctrica neta (con signo según regla mano derecha) que atraviesa la superficie bordeada por $\Gamma$`, unit: r`$[\text{A}]$` },
            { sym: r`$\vec{J}$`, desc: 'Vector densidad de corriente eléctrica (corriente por unidad de área transversal)', unit: r`$[\text{A/m}^2]$` },
            { sym: r`$B_{\text{sol}},\,B_{\text{tor}}$`, desc: r`Solenoide ideal largo: $B = \mu_0 n I$; toroide ($N$ vueltas): $B(r) = \frac{\mu_0 N I}{2\pi r}$`, unit: r`$[\text{T}]$` }
          ],
          queEs: r`La **Ley de Ampère** es el equivalente magnético de la Ley de Gauss: relaciona la circulación de $\vec{B}$ a lo largo de una curva cerrada (*loop amperiano*) con la corriente neta que la atraviesa. Cuando existe alta simetría (**cables cilíndricos infinitos**, **cables coaxiales**, **solenoides ideales**, **toroides** y **láminas infinitas de corriente**), permite despejar $\vec{B}(r)$ en unas pocas líneas, incluso si la densidad de corriente $\vec{J}(r)$ depende del radio.`,
          deDondeSale: r`Fue establecida por André-Marie Ampère (1826) para corrientes estacionarias y equivale (vía Teorema de Stokes) a la forma diferencial $\nabla\times\vec{B} = \mu_0\vec{J}$. Más adelante Maxwell descubrió que para campos eléctricos variables en el tiempo requiere sumar la corriente de desplazamiento $I_d = \varepsilon_0 \frac{d\Phi_E}{dt}$.`,
          comoOcuparlo: [
            r`**Paso 1 — Elige el loop amperiano $\Gamma$:** Debe pasar por el punto $r$ de interés y coincidir con una línea de campo $\vec{B}$ (círculo concéntrico de perímetro $2\pi r$ en simetría cilíndrica; rectángulo en un solenoide).`,
            r`**Paso 2 — Evalúa el lado izquierdo:** Justifica por simetría que $|\vec{B}|$ es constante a lo largo del loop y paralelo a $d\vec{l}$, obteniendo $\oint \vec{B}\cdot d\vec{l} = B(r)\cdot 2\pi r$ (o $B\cdot L$ en el solenoide).`,
            r`**Paso 3 — Calcula $I_{\text{enc}}$ por regiones:**
              - Si $\vec{J}$ es uniforme: $I_{\text{enc}} = J\cdot A_{\text{enc}}$ (¡resta áreas huecas si es un cilindro hueco!).
              - Si $\vec{J}(r)$ varía con $r$: integra en anillos $dA = 2\pi r'\,dr'$, es decir $I_{\text{enc}}(r) = \int_{r_{\text{min}}}^r J(r')\,2\pi r'\,dr'$.
              - Si hay corrientes en sentidos opuestos (ej. cable coaxial), **restan** en $I_{\text{enc}}$.`,
            r`**Paso 4 — Despeja $\vec{B}(r)$ y verifica continuidad:** Orienta $\hat{\theta}$ con la regla de la mano derecha respecto al sentido de $I_{\text{enc}}$ y verifica que $B(r)$ sea continuo en las fronteras (salvo si hay láminas superficiales de corriente).`
          ]
        },
        exercises: [
          {
            id: 'c3-ampere-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clases 17 y 23',
            statement: r`a) Deduzca usando un loop amperiano rectangular que el campo magnético al interior de un solenoide ideal muy largo de $n$ vueltas por unidad de longitud y corriente $I$ es $B = \mu_0 n I$, y evalúelo para $n = 2000\,\text{vueltas/m}$ e $I = 3{,}0\,\text{A}$.<br>b) Para un cable cilíndrico sólido muy largo de radio $R$ con corriente $I$ uniformemente distribuida en toda su sección, encuentre $B(r)$ para $r < R$ y $r > R$.`,
            hint: r`En el solenoide ideal, el campo exterior es nulo ($B_{\text{ext}} \approx 0$) y en los lados perpendiculares al eje $\vec{B}\perp d\vec{l}$. En el cable sólido uniforme, $I_{\text{enc}}(r<R) = I\,(r^2/R^2)$.`,
            steps: [
              r`**Parte a (Solenoide ideal):** Tomamos un loop rectangular $ABCD$ de largo $L$ paralelo al eje: el lado $AB$ está dentro del solenoide (paralelo a $\vec{B}$), $CD$ está afuera ($B\approx 0$), y $BC, DA$ son perpendiculares a $\vec{B}$ ($\vec{B}\cdot d\vec{l} = 0$). Luego:
              $$\oint \vec{B}\cdot d\vec{l} = B\cdot L$$
              En un tramo de largo $L$ hay $N = nL$ espiras, cada una cruzando el rectángulo con corriente $I$, luego $I_{\text{enc}} = nLI$:
              $$B L = \mu_0 n L I \implies B = \mu_0 n I$$
              Evaluando numéricamente:
              $$B = (4\pi\times 10^{-7})(2000)(3{,}0) = 2{,}4\pi\times 10^{-3}\,\text{T} \approx 7{,}54\,\text{mT}$$`,
              r`**Parte b (Cable cilíndrico uniforme de radio $R$):** Con un loop circular concéntrico de radio $r$, $\oint \vec{B}\cdot d\vec{l} = B(r)\,2\pi r$:
              - **Interior ($r < R$):** La densidad uniforme es $J = \frac{I}{\pi R^2}$, por lo que $I_{\text{enc}} = J(\pi r^2) = I\,\frac{r^2}{R^2}$:
              $$B(r)\,2\pi r = \mu_0 I\,\frac{r^2}{R^2} \implies B(r) = \frac{\mu_0 I r}{2\pi R^2}$$
              - **Exterior ($r > R$):** Se encierra toda la corriente $I_{\text{enc}} = I$:
              $$B(r) = \frac{\mu_0 I}{2\pi r}$$`
            ],
            finalAnswer: r`a) $B = \mu_0 n I \approx 7{,}54\,\text{mT}$ &nbsp;|&nbsp; b) $r<R: \dfrac{\mu_0 I r}{2\pi R^2}$ ; $r>R: \dfrac{\mu_0 I}{2\pi r}$`
          },
          {
            id: 'c3-ampere-2',
            difficulty: 'Medio',
            source: 'Ayudantía 9 · Problema 2 (UTFSM)',
            statement: r`Un cable cilíndrico muy largo alineado con el eje $z$, de radio $a$, conduce una corriente no uniforme cuya densidad radial está dada por: $$\vec{J}(r) = 2J_0\left(1 - \frac{r^2}{a^2}\right)\hat{k}$$ donde $J_0 > 0$ es una constante.<br>a) Calcule la corriente total $I_T$ que circula por el cable.<br>b) Determine el vector campo magnético $\vec{B}(r)$ tanto en el interior ($r < a$) como en el exterior ($r > a$) y verifique la continuidad en $r = a$.`,
            hint: r`Integra $I_{\text{enc}}(r) = \int_0^r J(r')\,2\pi r'\,dr'$ expandiendo el producto $r'(1 - r'^2/a^2) = r' - r'^3/a^2$.`,
            steps: [
              r`**Corriente encerrada hasta un radio genérico $r \le a$:** Usamos el diferencial de área anular $d\vec{A} = 2\pi r'\,dr'\,\hat{k}$:
              $$I_{\text{enc}}(r) = \int_0^r 2J_0\left(1 - \frac{r'^2}{a^2}\right)2\pi r'\,dr' = 4\pi J_0\int_0^r \left(r' - \frac{r'^3}{a^2}\right)dr'$$
              $$I_{\text{enc}}(r) = 4\pi J_0\left[\frac{r'^2}{2} - \frac{r'^4}{4a^2}\right]_0^r = 2\pi J_0 r^2\left(1 - \frac{r^2}{2a^2}\right)$$`,
              r`**Parte a (Corriente total $I_T$):** Evaluamos $I_{\text{enc}}(r)$ en $r = a$:
              $$I_T = 2\pi J_0 a^2\left(1 - \frac{1}{2}\right) = \pi J_0 a^2$$`,
              r`**Parte b — Interior ($r < a$):** Por regla de la mano derecha (corriente en $+\hat{k}$), el campo apunta en $+\hat{\theta}$. Aplicando Ley de Ampère $B(r)\,2\pi r = \mu_0 I_{\text{enc}}(r)$:
              $$B(r)\,2\pi r = \mu_0 \cdot 2\pi J_0 r^2\left(1 - \frac{r^2}{2a^2}\right) \implies \vec{B}(r) = \mu_0 J_0 r\left(1 - \frac{r^2}{2a^2}\right)\hat{\theta}$$`,
              r`**Parte b — Exterior ($r > a$) y continuidad:** Se encierra $I_T = \pi J_0 a^2$:
              $$B(r)\,2\pi r = \mu_0 (\pi J_0 a^2) \implies \vec{B}(r) = \frac{\mu_0 J_0 a^2}{2r}\,\hat{\theta} = \frac{\mu_0 I_T}{2\pi r}\,\hat{\theta}$$
              En $r = a$: ambas expresiones dan exactamente $\frac{1}{2}\mu_0 J_0 a\,\hat{\theta}$. ¡Continuo!`
            ],
            finalAnswer: r`a) $I_T = \pi J_0 a^2$ &nbsp;|&nbsp; b) $r<a: \mu_0 J_0 r\!\left(1-\dfrac{r^2}{2a^2}\right)\hat{\theta}$ ; $r>a: \dfrac{\mu_0 J_0 a^2}{2r}\hat{\theta}$`
          },
          {
            id: 'c3-ampere-3',
            difficulty: 'Difícil',
            source: 'Certamen 3 2026-1 · Problema 1 (UTFSM)',
            statement: r`Para modelar el "efecto pelicular" en un cable cilíndrico muy largo de radio $R$ que transporta una corriente total $I$ saliendo del plano ($+\hat{k}$), se usa una densidad de corriente escalonada: $$J(r) = \begin{cases} J_0, & 0 \le r \le R/2 \\ 3J_0, & R/2 < r \le R \end{cases}$$ a) Determine $J_0$ en función de $I$ y $R$.<br>b) Obtenga el vector campo magnético $\vec{B}(r)$ en las tres regiones ($r \le R/2$, $R/2 < r \le R$ y $r > R$) en términos de $J_0$ (e $I$ en el exterior).<br>c) Compare en $r = 3R/4$ la magnitud de este campo escalonado $B_{\text{esc}}$ con el campo $B_{\text{unif}}$ de un cable con densidad uniforme que lleva la **misma corriente total $I$** (ambos en términos de $J_0$ y $R$). ¿Cuál es mayor y por qué?`,
            svg: `<svg viewBox="0 0 240 190" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200" aria-label="Cable con densidad escalonada Certamen 3 2026-1">
              <circle cx="120" cy="95" r="76" fill="#0ea5e9" fill-opacity="0.28" stroke="#0ea5e9" stroke-width="1.8"/>
              <circle cx="120" cy="95" r="38" fill="#f59e0b" fill-opacity="0.32" stroke="#f59e0b" stroke-width="1.6"/>
              <circle cx="120" cy="95" r="57" fill="none" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="4 3"/>
              <text x="110" y="99" font-size="11" font-weight="700" fill="#f59e0b">J₀ ⊙</text>
              <text x="148" y="64" font-size="11" font-weight="700" fill="#0ea5e9">3J₀ ⊙</text>
              <line x1="120" y1="95" x2="158" y2="95" stroke="currentColor" stroke-width="1"/>
              <text x="131" y="91" font-size="9" fill="currentColor">R/2</text>
              <line x1="120" y1="95" x2="120" y2="171" stroke="currentColor" stroke-width="1"/>
              <text x="124" y="160" font-size="9" fill="currentColor">R</text>
              <text x="20" y="182" font-size="10" fill="#ef4444">Loop rojo: r = 3R/4</text>
            </svg>`,
            hint: r`Al integrar en $R/2 < r \le R$, recuerda sumar **toda** la corriente del núcleo interno ($0 \le r' \le R/2$) más la del anillo externo entre $R/2$ y $r$.`,
            steps: [
              r`**Parte a (Expresión de $J_0$):** La corriente total es la suma de los flujos de $J$ en el disco interno (área $\pi(R/2)^2 = \frac{1}{4}\pi R^2$) y el anillo externo (área $\pi R^2 - \frac{1}{4}\pi R^2 = \frac{3}{4}\pi R^2$):
              $$I = J_0\left(\frac{\pi R^2}{4}\right) + 3J_0\left(\frac{3\pi R^2}{4}\right) = \frac{10\pi J_0 R^2}{4} = \frac{5\pi J_0 R^2}{2} \implies J_0 = \frac{2I}{5\pi R^2}$$`,
              r`**Parte b (Ley de Ampère en las tres regiones):** Usamos loops circulares con orientación $+\hat{\theta}$ ($\oint \vec{B}\cdot d\vec{l} = B(r)\,2\pi r$):
              - **Región 1 ($0 \le r \le R/2$):** $I_{\text{enc}} = J_0\pi r^2$:
              $$\vec{B}(r) = \frac{\mu_0 J_0 r}{2}\,\hat{\theta}$$
              - **Región 2 ($R/2 < r \le R$):** $I_{\text{enc}} = J_0\pi\left(\frac{R}{2}\right)^2 + 3J_0\pi\left(r^2 - \frac{R^2}{4}\right) = \pi J_0\left(3r^2 - \frac{R^2}{2}\right)$:
              $$\vec{B}(r) = \frac{\mu_0 J_0}{2r}\left(3r^2 - \frac{R^2}{2}\right)\hat{\theta}$$
              - **Región 3 ($r > R$):** Se encierra toda la corriente $I$:
              $$\vec{B}(r) = \frac{\mu_0 I}{2\pi r}\,\hat{\theta}$$`,
              r`**Parte c (Comparación en $r = 3R/4$):**
              - **Campo escalonado** (evaluando Región 2 en $r = 3R/4$):
              $$B_{\text{esc}} = \frac{\mu_0 J_0}{2(3R/4)}\left(3\cdot\frac{9R^2}{16} - \frac{8R^2}{16}\right) = \frac{2\mu_0 J_0}{3R}\cdot\frac{19R^2}{16} = \frac{19}{24}\,\mu_0 J_0 R \approx 0{,}792\,\mu_0 J_0 R$$
              - **Campo uniforme equivalente** (misma corriente $I = \frac{5}{2}\pi J_0 R^2$, densidad $J' = I/(\pi R^2)$):
              $$B_{\text{unif}} = \frac{\mu_0 I (3R/4)}{2\pi R^2} = \frac{3\mu_0 I}{8\pi R} = \frac{3\mu_0}{8\pi R}\left(\frac{5\pi J_0 R^2}{2}\right) = \frac{15}{16}\,\mu_0 J_0 R \approx 0{,}938\,\mu_0 J_0 R$$
              **Conclusión:** $B_{\text{esc}} < B_{\text{unif}}$ en $r=3R/4$. Físicamente, el efecto pelicular concentra mayor proporción de corriente cerca del borde exterior ($r > 3R/4$), por lo que a radio $3R/4$ el loop encierra *menos* corriente que en el caso uniforme.`
            ],
            finalAnswer: r`a) $J_0 = \dfrac{2I}{5\pi R^2}$ &nbsp;|&nbsp; b) $\frac{\mu_0 J_0 r}{2}\hat{\theta}$; $\frac{\mu_0 J_0}{2r}(3r^2-\frac{R^2}{2})\hat{\theta}$; $\frac{\mu_0 I}{2\pi r}\hat{\theta}$ &nbsp;|&nbsp; c) $B_{\text{esc}} = \frac{19}{24}\mu_0 J_0 R < B_{\text{unif}} = \frac{15}{16}\mu_0 J_0 R$`
          }
        ]
      },
      {
        id: 'c3-faraday',
        title: 'Flujo Magnético, Ley de Faraday-Lenz y FEM de Movimiento',
        classes: 'Clase 20 · Ayudantías 10–11',
        summary: 'Flujo magnético en campos uniformes y variables, fem inducida por variación de B, área o ángulo, determinación de sentido por Ley de Lenz y barras deslizantes en rieles.',
        theory: {
          formula: r`$$\Phi_B = \iint_S \vec{B}\cdot d\vec{A} \qquad \varepsilon_{\text{ind}} = \oint \vec{E}_{\text{ind}}\cdot d\vec{l} = -N\,\frac{d\Phi_B}{dt} \qquad \varepsilon_{\text{barra}} = B L v$$`,
          variables: [
            { sym: r`$\Phi_B$`, desc: 'Flujo magnético a través de la superficie limitada por la espira', unit: r`$[\text{Wb}] = [\text{T}\cdot\text{m}^2]$` },
            { sym: r`$\varepsilon_{\text{ind}}$`, desc: r`Fuerza electromotriz (fem) inducida en la espira/bobina de $N$ vueltas`, unit: r`$[\text{V}]$` },
            { sym: r`$I_{\text{ind}} = |\varepsilon_{\text{ind}}|/R$`, desc: r`Corriente inducida en una espira cerrada de resistencia total $R$`, unit: r`$[\text{A}]$` },
            { sym: r`$\varepsilon_{\text{barra}} = BLv$`, desc: r`FEM de movimiento en una barra de largo $L$ deslizándose a rapidez $v$ perpendicular a $\vec{B}$`, unit: r`$[\text{V}]$` }
          ],
          queEs: r`La **Ley de Faraday** establece que **todo cambio temporal del flujo magnético** $\Phi_B(t)$ a través de una espira induce una fem $\varepsilon_{\text{ind}}$ (un campo eléctrico no conservativo). El flujo puede variar porque cambia la magnitud de $\vec{B}(t)$, porque cambia el área $A(t)$ (ej. barra deslizante en rieles), o porque cambia el ángulo $\theta(t)$ entre $\vec{B}$ y $\hat{n}$ (ej. generador rotatorio). La **Ley de Lenz** (el signo menos) indica que la corriente inducida genera un campo magnético propio $\vec{B}_{\text{ind}}$ que **se opone al cambio de flujo** (no al flujo mismo).`,
          deDondeSale: r`Fue descubierta experimentalmente por Michael Faraday (1831) y unifica magnetismo con electricidad dinámica. El signo menos de Lenz es una consecuencia obligatoria de la **conservación de la energía**: si la corriente inducida reforzara el cambio de flujo, una barra deslizante se aceleraría infinitamente creando energía de la nada.`,
          comoOcuparlo: [
            r`**Paso 1 — Calcula $\Phi_B(t)$:** Elige una normal fija $\hat{n}$ a la espira. Si $\vec{B}$ es uniforme sobre la espira, $\Phi_B = B A \cos\theta$. Si $\vec{B}$ depende de la posición (ej. $B(y,t)$ o cable cercano), **integra espacialmente primero**: $\Phi_B(t) = \iint \vec{B}(\vec{r},t)\cdot d\vec{A}$.`,
            r`**Paso 2 — Deriva respecto al tiempo $t$:** Obtén $|\varepsilon_{\text{ind}}| = N\left|\frac{d\Phi_B}{dt}\right|$ (y si tiene resistencia $R$, $I_{\text{ind}} = |\varepsilon_{\text{ind}}|/R$).`,
            r`**Paso 3 — Sentido físico con Ley de Lenz (infalible):**
              1. ¿Hacia dónde apunta $\vec{B}_{\text{ext}}$?
              2. ¿El flujo está **aumentando** o **disminuyendo**?
              3. Si **aumenta**, $\vec{B}_{\text{ind}}$ apunta **en contra** de $\vec{B}_{\text{ext}}$; si **disminuye**, $\vec{B}_{\text{ind}}$ apunta **a favor** de $\vec{B}_{\text{ext}}$ para compensar la pérdida.
              4. Usa la regla de la mano derecha (pulgar en $\vec{B}_{\text{ind}}$) para leer el sentido horario/antihorario de $I_{\text{ind}}$.`,
            r`**Paso 4 — Barras deslizantes en rieles:** Combina Faraday ($\varepsilon_{\text{ind}} = BLv$), Kirchhoff (si hay una batería $\varepsilon$ en el circuito, verifica si $\varepsilon_{\text{ind}}$ se suma o se resta a $\varepsilon$), fuerza magnética $\vec{F}_B = I\vec{L}\times\vec{B}$ y Segunda Ley de Newton ($a = 0$ para velocidad terminal).`
          ]
        },
        exercises: [
          {
            id: 'c3-faraday-1',
            difficulty: 'Fácil',
            source: 'Ayudantía 10 · Problema 1 (UTFSM)',
            statement: r`Una espira cuadrada fija de lado $a$ está situada en el plano $xy$. Se encuentra inmersa en un campo magnético uniforme de magnitud constante $B_0$, cuya dirección forma un ángulo de elevación $\phi(t) = k + \omega t$ respecto al plano $xy$ (con $k, \omega > 0$).<br>a) Determine el flujo magnético $\Phi_B(t)$ a través de la espira para $t > 0$.<br>b) Calcule la fem inducida $\varepsilon_{\text{ind}}(t)$.<br>c) ¿Cuál es la magnitud máxima $|\varepsilon_{\text{ind}}|_{\text{máx}}$?`,
            hint: r`¡Cuidado con el ángulo!: $\phi(t)$ está medido respecto al **plano** de la espira (eje $x$), NO respecto a la normal $\hat{k}$. Por tanto, la componente perpendicular al plano es $B_z = B_0\sin\phi(t)$.`,
            steps: [
              r`**Parte a (Flujo magnético $\Phi_B(t)$):** Elegimos la normal $\hat{n} = +\hat{k}$. El campo en el plano $xz$ es $\vec{B}(t) = B_0\cos\phi(t)\,\hat{\imath} + B_0\sin\phi(t)\,\hat{k}$, por lo que:
              $$\Phi_B(t) = \vec{B}(t)\cdot(a^2\,\hat{k}) = B_0 a^2 \sin(k + \omega t)$$`,
              r`**Parte b (FEM inducida por Faraday):** Derivamos respecto al tiempo aplicando regla de la cadena:
              $$\varepsilon_{\text{ind}}(t) = -\frac{d\Phi_B}{dt} = -B_0 a^2 \omega\cos(k + \omega t)$$
              Su magnitud es $|\varepsilon_{\text{ind}}(t)| = B_0 a^2 \omega\,|\cos(k+\omega t)|$.`,
              r`**Parte c (Valor máximo):** Como el máximo de $|\cos(k+\omega t)|$ es $1$:
              $$|\varepsilon_{\text{ind}}|_{\text{máx}} = B_0 a^2 \omega$$`
            ],
            finalAnswer: r`a) $\Phi_B(t) = B_0 a^2\sin(k+\omega t)$ &nbsp;|&nbsp; b) $\varepsilon_{\text{ind}}(t) = -B_0 a^2\omega\cos(k+\omega t)$ &nbsp;|&nbsp; c) $|\varepsilon_{\text{ind}}|_{\text{máx}} = B_0 a^2\omega$`
          },
          {
            id: 'c3-faraday-2',
            difficulty: 'Medio',
            source: 'Ayudantía 11 · Problema 3 (UTFSM)',
            statement: r`En una región del espacio existe un campo magnético no uniforme y variable en el tiempo dado por $\vec{B}(y,t) = \alpha y^2 e^{-\beta t}\,\hat{k}$ (con $\alpha, \beta > 0$). Una espira rectangular fija de ancho $L$ (a lo largo de $x \in [0,L]$), altura $H$ (a lo largo de $y \in [C,\,C+H]$) y resistencia $R$ se ubica sobre el plano $xy$.<br>a) Encuentre el flujo magnético $\Phi_B(t)$ a través del rectángulo.<br>b) Calcule la magnitud de la fem inducida $|\varepsilon_{\text{ind}}(t)|$.<br>c) Determine la corriente inducida $I_{\text{ind}}(t)$ y justifique su sentido (horario o antihorario) usando la Ley de Lenz.`,
            hint: r`Integra primero en el espacio ($dx\,dy$) manteniendo $t$ fijo, y luego deriva el resultado respecto a $t$. Como $e^{-\beta t}$ decrece, el flujo saliente ($+\hat{k}$) está disminuyendo.`,
            steps: [
              r`**Parte a (Integración espacial del flujo):** Con $d\vec{A} = dx\,dy\,\hat{k}$:
              $$\Phi_B(t) = \int_0^L \int_C^{C+H} \alpha y^2 e^{-\beta t}\,dy\,dx = \alpha L e^{-\beta t}\left[\frac{y^3}{3}\right]_C^{C+H} = \frac{\alpha L}{3}\big[(C+H)^3 - C^3\big]e^{-\beta t}$$`,
              r`**Parte b (FEM inducida):** Aplicamos la Ley de Faraday derivando $e^{-\beta t}$:
              $$\varepsilon_{\text{ind}}(t) = -\frac{d\Phi_B}{dt} = -\frac{\alpha L}{3}\big[(C+H)^3 - C^3\big](-\beta e^{-\beta t}) = \frac{\alpha\beta L}{3}\big[(C+H)^3 - C^3\big]e^{-\beta t}$$`,
              r`**Parte c (Corriente inducida y Ley de Lenz):** Por Ley de Ohm:
              $$I_{\text{ind}}(t) = \frac{|\varepsilon_{\text{ind}}(t)|}{R} = \frac{\alpha\beta L}{3R}\big[(C+H)^3 - C^3\big]e^{-\beta t}$$
              **Sentido por Lenz:** El campo externo apunta saliendo de la página ($+\hat{k}$) y su magnitud **disminuye** exponencialmente ($e^{-\beta t}$). Para oponerse a esta disminución de flujo saliente, la espira debe generar un campo magnético inducido $\vec{B}_{\text{ind}}$ también en $+\hat{k}$. Por regla de la mano derecha (pulgar en $+\hat{k}$), la corriente circula en sentido **antihorario**.`
            ],
            finalAnswer: r`a) $\Phi_B = \dfrac{\alpha L}{3}[(C+H)^3-C^3]e^{-\beta t}$ &nbsp;|&nbsp; b) $|\varepsilon_{\text{ind}}| = \dfrac{\alpha\beta L}{3}[(C+H)^3-C^3]e^{-\beta t}$ &nbsp;|&nbsp; c) $I_{\text{ind}} = \dfrac{|\varepsilon_{\text{ind}}|}{R}$, **antihorario**`
          },
          {
            id: 'c3-faraday-3',
            difficulty: 'Difícil',
            source: 'Certamen 3 2025-2 · Problema 2 (UTFSM)',
            statement: r`Una barra conductora horizontal de largo $L$, masa $m$ y resistencia $R$ desliza sin roce hacia abajo por dos rieles verticales paralelos (sin resistencia) conectados en su base inferior a una batería de fem $\varepsilon$ (cuya polaridad impulsa corriente hacia la derecha $+\hat{\imath}$ a través de la barra). En toda la región existe un campo magnético uniforme saliente $\vec{B} = B\,\hat{k}$.<br>a) Encuentre la fem inducida $\varepsilon_{\text{ind}}$ en función de la rapidez de caída $v$ de la barra.<br>b) Determine el vector fuerza magnética $\vec{F}_B$ sobre la barra en función de $R, L, \varepsilon, B$ y $v$.<br>c) Calcule la resistencia $R$ necesaria para que la barra alcance una velocidad terminal de caída $v_T = 1{,}00\,\text{m/s}$, dados $m = 0{,}800\,\text{kg}$, $L = 0{,}400\,\text{m}$, $\varepsilon = 120\,\text{V}$, $B = 5{,}00\,\text{T}$ (use $g = 10\,\text{m/s}^2$, indicando también el resultado con $g=9{,}8\,\text{m/s}^2$).`,
            svg: `<svg viewBox="0 0 260 190" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200" aria-label="Barra cayendo por rieles verticales Certamen 3 2025-2">
              <defs><marker id="arr-c3f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="currentColor"/></marker></defs>
              <line x1="65" y1="20" x2="65" y2="160" stroke="currentColor" stroke-width="2.2"/>
              <line x1="195" y1="20" x2="195" y2="160" stroke="currentColor" stroke-width="2.2"/>
              <line x1="65" y1="160" x2="118" y2="160" stroke="currentColor" stroke-width="2.2"/>
              <line x1="142" y1="160" x2="195" y2="160" stroke="currentColor" stroke-width="2.2"/>
              <line x1="118" y1="148" x2="118" y2="172" stroke="#10b981" stroke-width="2.5"/>
              <line x1="142" y1="154" x2="142" y2="166" stroke="#10b981" stroke-width="3.5"/>
              <text x="125" y="182" font-size="11" font-weight="600" fill="#10b981">ε</text>
              <rect x="61" y="68" width="138" height="10" rx="2" fill="#f59e0b" stroke="currentColor" stroke-width="1.2"/>
              <text x="86" y="61" font-size="10" font-weight="600" fill="#f59e0b">Barra (L, m, R)</text>
              <line x1="130" y1="78" x2="130" y2="114" stroke="#ef4444" stroke-width="2" marker-end="url(#arr-c3f)"/>
              <text x="136" y="108" font-size="10" font-weight="600" fill="#ef4444">v, mg</text>
              <line x1="130" y1="68" x2="130" y2="33" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c3f)"/>
              <text x="136" y="42" font-size="10" font-weight="600" fill="#10b981">F_B</text>
              <text x="78" y="135" font-size="12" opacity="0.55" fill="#0ea5e9">⊙   ⊙   ⊙   ⊙</text>
              <text x="206" y="92" font-size="10" fill="#0ea5e9">B (+k̂)</text>
            </svg>`,
            hint: r`Al caer la barra, la altura $y(t)$ del rectángulo **disminuye** ($\frac{dy}{dt} = -v$), reduciendo el flujo saliente $+\hat{k}$. Por Lenz, la corriente inducida debe ser **antihoraria** (hacia $+\hat{\imath}$ en la barra), ¡sumándose a la corriente de la batería $\varepsilon$!`,
            steps: [
              r`**Parte a (FEM inducida):** Si $y(t)$ es la altura de la barra sobre la base, el flujo saliente a través del lazo cerrado es $\Phi_B(t) = B L y(t)$. Como la barra cae, $\frac{dy}{dt} = -v$:
              $$\varepsilon_{\text{ind}} = -\frac{d\Phi_B}{dt} = -BL\,\frac{dy}{dt} = +BLv$$
              Por la Ley de Lenz, al disminuir el flujo saliente ($+\hat{k}$), la fem inducida impulsa corriente en sentido **antihorario** (en $+\hat{\imath}$ a lo largo de la barra).`,
              r`**Parte b (Corriente total y fuerza magnética sobre la barra):** Tanto la batería $\varepsilon$ como la fem inducida $\varepsilon_{\text{ind}} = BLv$ empujan corriente en el mismo sentido ($+\hat{\imath}$ en la barra), luego por LVK:
              $$I = \frac{\varepsilon + \varepsilon_{\text{ind}}}{R} = \frac{\varepsilon + BLv}{R}$$
              La fuerza magnética sobre la barra ($\vec{L} = L\,\hat{\imath}$, $\vec{B} = B\,\hat{k}$) es:
              $$\vec{F}_B = I\vec{L}\times\vec{B} = \left(\frac{\varepsilon + BLv}{R}\right)(L\,\hat{\imath})\times(B\,\hat{k}) \quad \text{(¡verifiquemos orientación de ejes!)}$$
              *¡Nota vital sobre ejes!* Si $x$ va a la derecha ($+\hat{\imath}$), $y$ hacia arriba ($+\hat{\jmath}$) y $z$ saliente ($+\hat{k}$), para que $\vec{F}_B$ apunte hacia arriba ($+\hat{\jmath}$) y frene la caída, la corriente antihoraria en la barra superior debe ir hacia **la izquierda** ($-\hat{\imath}$): en efecto, $(-\hat{\imath})\times(+\hat{k}) = +\hat{\jmath}$! La batería tiene su terminal positivo en el riel derecho para impulsar corriente antihoraria ($-\hat{\imath}$ en la barra), obteniendo:
              $$\vec{F}_B = \frac{BL}{R}(\varepsilon + BLv)\,\hat{\jmath}$$`,
              r`**Parte c (Velocidad terminal y despeje de $R$):** Por la Segunda Ley de Newton en el eje vertical:
              $$F_B - mg = m\,\frac{dv}{dt}$$
              Al alcanzarse la velocidad terminal $v = v_T$, la aceleración se anula ($dv/dt = 0$), por lo que $F_B = mg$:
              $$\frac{BL}{R}(\varepsilon + BLv_T) = mg \implies R = \frac{BL}{mg}(\varepsilon + BLv_T)$$
              Evaluando con $BL = (5{,}00)(0{,}400) = 2{,}00\,\text{T}\cdot\text{m}$ y $\varepsilon + BLv_T = 120 + 2{,}00(1{,}00) = 122\,\text{V}$:
              - Con $g = 10\,\text{m/s}^2$ (como en la pauta oficial): $R = \dfrac{2{,}00\cdot 122}{0{,}800\cdot 10} = \dfrac{244}{8} = 30{,}5\,\Omega$.
              - Con $g = 9{,}8\,\text{m/s}^2$: $R = \dfrac{244}{7{,}84} \approx 31{,}1\,\Omega$.`
            ],
            finalAnswer: r`a) $\varepsilon_{\text{ind}} = BLv$ &nbsp;|&nbsp; b) $\vec{F}_B = \dfrac{BL}{R}(\varepsilon + BLv)\,\hat{\jmath}$ &nbsp;|&nbsp; c) $R = 30{,}5\,\Omega$ (con $g=10\,\text{m/s}^2$) ó $31{,}1\,\Omega$ (con $g=9{,}8\,\text{m/s}^2$)`
          }
        ]
      },
      {
        id: 'c3-inductancia',
        title: 'Autoinductancia (L) e Inductancia Mutua (M)',
        classes: 'Clase 21 · Ayudantía 11',
        summary: 'Cálculo geométrico de autoinductancia L (solenoide, toroide), energía magnética almacenada e inductancia mutua M entre bobinas/circuitos acoplados.',
        theory: {
          formula: r`$$L = \frac{N\Phi_B}{I} \qquad \varepsilon_L = -L\,\frac{dI}{dt} \qquad U_L = \frac{1}{2}LI^2 \qquad M = \frac{N_2\Phi_{12}}{I_1} = \frac{N_1\Phi_{21}}{I_2}, \quad \varepsilon_2 = -M\,\frac{dI_1}{dt}$$`,
          variables: [
            { sym: r`$L$`, desc: 'Autoinductancia de una bobina/inductor (depende únicamente de su geometría y del medio)', unit: r`$[\text{H}] = [\text{Wb/A}] = [\text{V}\cdot\text{s/A}]$` },
            { sym: r`$M$`, desc: r`Inductancia mutua entre dos circuitos acoplados magnéticamente ($M_{12} = M_{21} = M$)`, unit: r`$[\text{H}]$` },
            { sym: r`$\Phi_{12}$`, desc: r`Flujo magnético a través de **una vuelta** del circuito 2 generado por la corriente $I_1$ del circuito 1`, unit: r`$[\text{Wb}] = [\text{T}\cdot\text{m}^2]$` },
            { sym: r`$U_L$`, desc: 'Energía potencial magnética almacenada en el campo magnético del inductor', unit: r`$[\text{J}]$` }
          ],
          queEs: r`La **autoinductancia $L$** mide la "inercia electromagnética" de una bobina frente a cambios en su propia corriente: si $I$ cambia, cambia su propio flujo magnético y se autoinduce una fem $\varepsilon_L = -L\,dI/dt$ que se opone a dicho cambio (por eso en un inductor la corriente no puede cambiar instantáneamente). La **inductancia mutua $M$** cuantifica el acoplamiento magnético entre dos circuitos distintos: variar la corriente $I_1(t)$ en el circuito 1 induce una fem $\varepsilon_2 = -M\,dI_1/dt$ en el circuito 2.`,
          deDondeSale: r`Como $\vec{B}$ es linealmente proporcional a la corriente $I$ (por Biot-Savart o Ampère), el flujo concatenado $N\Phi_B$ también es proporcional a $I$. Al definir las constantes geométricas $L = N\Phi_B/I$ y $M = N_2\Phi_{12}/I_1$ y sustituirlas en la Ley de Faraday ($\varepsilon = -N\,d\Phi_B/dt$), aparecen directamente $\varepsilon_L = -L\,dI/dt$ y $\varepsilon_2 = -M\,dI_1/dt$. El Teorema de Reciprocidad ($M_{12}=M_{21}$) permite elegir el circuito más fácil para calcular el flujo.`,
          comoOcuparlo: [
            r`**Receta para hallar $L$:** (1) Supón una corriente $I$; (2) halla $\vec{B}$ interno (por Ampère: $B=\mu_0 n I$ para solenoide, $B=\frac{\mu_0 NI}{2\pi r}$ para toroide); (3) calcula el flujo $\Phi_B$ en una vuelta; (4) evalúa $L = N\Phi_B/I$ (verifica que $I$ se cancele).`,
            r`**Receta de oro para $M$ (¡usa $M_{12} = M_{21}$!):** Elige siempre poner la corriente en el circuito que genere el **campo magnético más simple** (por ejemplo, en el solenoide largo o en el cable infinito, o en la bobina grande si la chica tiene $r\ll R$ para asumir $B$ uniforme sobre la chica).`,
            r`**Cuidado con el área efectiva de flujo:** Si un solenoide interno de radio $R$ está rodeado por una bobina externa de radio $3R$, el campo del solenoide solo existe en $r < R$, por lo que el área de integración del flujo es $\pi R^2$ (¡NO $\pi(3R)^2$!).`,
            r`**Para hallar $\varepsilon_2(t)$:** Una vez hallado $M$, deriva la corriente $I_1(t)$ y usa $\varepsilon_2 = -M\,dI_1/dt$; luego confirma el sentido físico con la Ley de Lenz.`
          ]
        },
        exercises: [
          {
            id: 'c3-inductancia-1',
            difficulty: 'Fácil',
            source: 'Desafío Clase 22 · Prof. Tamara Beltrán',
            statement: r`Un toroide de radio medio $R$ y sección transversal pequeña de área $A$ (tal que $R \gg \sqrt{A}$) está enrollado uniformemente con $N$ vueltas de alambre.<br>a) Demuestre que su autoinductancia es aproximadamente $L \approx \dfrac{\mu_0 N^2 A}{2\pi R}$.<br>b) Calcule numéricamente $L$ y la energía magnética almacenada $U_L$ cuando $R = 10\,\text{cm}$, $A = 4{,}0\,\text{cm}^2$, $N = 500$ vueltas e $I = 2{,}0\,\text{A}$.`,
            hint: r`Por Ley de Ampère, el campo dentro del toroide a radio $R$ es $B \approx \frac{\mu_0 N I}{2\pi R}$ (prácticamente uniforme sobre la sección pequeña $A$). Recuerda convertir $\text{cm}^2$ a $\text{m}^2$ ($1\,\text{cm}^2 = 10^{-4}\,\text{m}^2$).`,
            steps: [
              r`**Parte a (Demostración de $L$):** Aplicamos la Ley de Ampère a un loop circular de radio medio $R$ dentro del núcleo del toroide, que enlaza las $N$ vueltas ($I_{\text{enc}} = NI$):
              $$B(R)\,(2\pi R) = \mu_0 N I \implies B \approx \frac{\mu_0 N I}{2\pi R}$$
              Como $R \gg \sqrt{A}$, consideramos $B$ uniforme en toda la sección $A$. El flujo por cada vuelta es $\Phi_B = B A = \frac{\mu_0 N I A}{2\pi R}$. Por definición de autoinductancia:
              $$L = \frac{N\Phi_B}{I} = \frac{\mu_0 N^2 A}{2\pi R}$$`,
              r`**Parte b (Evaluación numérica de $L$ y $U_L$):** Con $R = 0{,}10\,\text{m}$ y $A = 4{,}0\times 10^{-4}\,\text{m}^2$:
              $$L = \frac{(4\pi\times 10^{-7})(500)^2(4{,}0\times 10^{-4})}{2\pi(0{,}10)} = \frac{(2\times 10^{-7})(2{,}5\times 10^5)(4{,}0\times 10^{-4})}{0{,}10} = 2{,}0\times 10^{-4}\,\text{H} = 0{,}20\,\text{mH}$$
              La energía almacenada con $I = 2{,}0\,\text{A}$ es:
              $$U_L = \frac{1}{2}LI^2 = \frac{1}{2}(2{,}0\times 10^{-4}\,\text{H})(2{,}0\,\text{A})^2 = 4{,}0\times 10^{-4}\,\text{J} = 0{,}40\,\text{mJ}$$`
            ],
            finalAnswer: r`a) $L \approx \dfrac{\mu_0 N^2 A}{2\pi R}$ &nbsp;|&nbsp; b) $L = 0{,}20\,\text{mH}$, $U_L = 0{,}40\,\text{mJ}$`
          },
          {
            id: 'c3-inductancia-2',
            difficulty: 'Medio',
            source: 'Ayudantía 11 · Problema 2 (UTFSM)',
            statement: r`Un alambre conductor recto muy largo sobre el eje $y$ transporta una corriente decreciente hacia $+\hat{\jmath}$ dada por $I(t) = I_0 e^{-t/\tau}$ ($t \ge 0$, $I_0, \tau > 0$). Coplanar con él (en el plano $xy$), a una distancia $a$ a su derecha, se fija una espira rectangular de ancho $a$ (desde $x=a$ hasta $x=2a$) y altura $b$.<br>a) Obtenga el flujo magnético $\Phi_{12}(t)$ a través de la espira rectangular.<br>b) Determine la inductancia mutua $M$ entre el alambre y la espira.<br>c) Calcule la magnitud de la fem inducida $|\varepsilon_2(t)|$ e indique el sentido de la corriente inducida por Ley de Lenz.`,
            hint: r`El campo del cable infinito a distancia $x$ es $B(x,t) = \frac{\mu_0 I(t)}{2\pi x}$ entrando al plano ($-\hat{k}$). Integra $1/x$ entre $x=a$ y $x=2a$ para obtener $\ln(2)$.`,
            steps: [
              r`**Parte a (Flujo magnético $\Phi_{12}(t)$):** Por regla de la mano derecha (corriente en $+\hat{\jmath}$), en $x > 0$ el campo entra a la página ($-\hat{k}$):
              $$\vec{B}(x,t) = \frac{\mu_0 I(t)}{2\pi x}\,(-\hat{k})$$
              Elegimos $d\vec{A} = b\,dx\,(-\hat{k})$ (tiras verticales paralelas al cable) e integramos desde $x = a$ hasta $x = 2a$:
              $$\Phi_{12}(t) = \int_a^{2a} \frac{\mu_0 I(t)}{2\pi x}\,b\,dx = \frac{\mu_0 I(t)\,b}{2\pi}\big[\ln x\big]_a^{2a} = \frac{\mu_0 I_0 b \ln 2}{2\pi}\,e^{-t/\tau}$$`,
              r`**Parte b (Inductancia mutua $M$):** Con $N_2 = 1$ espira, dividimos $\Phi_{12}(t)$ por $I(t) = I_0 e^{-t/\tau}$:
              $$M = \frac{\Phi_{12}(t)}{I(t)} = \frac{\mu_0 b}{2\pi}\ln(2)$$
              (Observa que $M$ depende únicamente de la geometría, nunca del tiempo ni de $I_0$).`,
              r`**Parte c (FEM inducida y Ley de Lenz):**
              $$\varepsilon_2(t) = -M\,\frac{dI}{dt} = -\left(\frac{\mu_0 b \ln 2}{2\pi}\right)\left(-\frac{I_0}{\tau}e^{-t/\tau}\right) = \frac{\mu_0 I_0 b \ln 2}{2\pi\tau}\,e^{-t/\tau}$$
              **Sentido por Lenz:** El flujo magnético entra a la página ($-\hat{k}$) y está **disminuyendo** exponencialmente. Para oponerse a la pérdida, la corriente inducida genera un campo también entrante ($-\hat{k}$), por lo que circula en sentido **horario**.`
            ],
            finalAnswer: r`a) $\Phi_{12}(t) = \dfrac{\mu_0 I_0 b\ln 2}{2\pi}e^{-t/\tau}$ &nbsp;|&nbsp; b) $M = \dfrac{\mu_0 b}{2\pi}\ln 2$ &nbsp;|&nbsp; c) $|\varepsilon_2(t)| = \dfrac{\mu_0 I_0 b\ln 2}{2\pi\tau}e^{-t/\tau}$, **horario**`
          },
          {
            id: 'c3-inductancia-3',
            difficulty: 'Difícil',
            source: 'Certamen 3 2026-1 · Problema 2 (UTFSM)',
            statement: r`Con un conductor aislado se fabrica un rollo circular plano de $N$ vueltas y radio $R$ apoyado sobre una mesa horizontal. En su centro se ubica una pequeña espira circular de radio $r \ll R$ (de 1 vuelta), inicialmente coplanar con el rollo. Por el rollo circula en sentido antihorario una corriente:
            $$I(t) = \begin{cases} I_0, & t < 0 \\ I_0 e^{-t/\tau}, & t \ge 0 \end{cases}$$
            a) Aprovechando que $r \ll R$, calcule la inductancia mutua $M$ del sistema rollo–espira (y mencione cómo cambia si la espira pequeña se inclinara un ángulo $\alpha$ respecto a la mesa).<br>b) Determine la fem inducida $\varepsilon_{\text{ind}}(t)$ en la pequeña espira para $t < 0$ y para $t \ge 0$.<br>c) Indique y justifique mediante la Ley de Lenz el sentido de la fem inducida en ambos intervalos.`,
            hint: r`El campo magnético en el centro de un rollo de $N$ espiras de radio $R$ es $B = \frac{\mu_0 N I}{2R}$. Como $r \ll R$, este campo es prácticamente uniforme en toda el área $\pi r^2$ de la espira central.`,
            steps: [
              r`**Parte a (Inductancia mutua $M$):** El campo magnético en el centro del rollo de $N$ vueltas es:
              $$B_{\text{centro}}(t) = \frac{\mu_0 N I(t)}{2R}$$
              Como $r \ll R$, asumimos $B$ constante en todo el disco pequeño de área $A_2 = \pi r^2$. Cuando ambos son coplanares ($\vec{B}\parallel\hat{n}_2$):
              $$\Phi_{12}(t) \approx B_{\text{centro}}(t)\cdot \pi r^2 = \frac{\mu_0 N \pi r^2}{2R}\,I(t)$$
              Con $N_2 = 1$:
              $$M = \frac{1\cdot\Phi_{12}}{I} = \frac{\mu_0 N \pi r^2}{2R}$$
              *(Si la espira pequeña se inclinara un ángulo $\alpha$ respecto al plano de la mesa, el ángulo entre $\vec{B}$ y $\hat{n}_2$ sería $\alpha$, apareciendo un factor $\cos\alpha$: $M(\alpha) = \frac{\mu_0 N \pi r^2}{2R}\cos\alpha$).*`,
              r`**Parte b (FEM inducida $\varepsilon_{\text{ind}}(t)$):** Aplicamos $\varepsilon_{\text{ind}}(t) = -M\,\frac{dI}{dt}$:
              - Para $t < 0$: $I(t) = I_0$ es constante $\implies \frac{dI}{dt} = 0 \implies \varepsilon_{\text{ind}}(t) = 0$.
              - Para $t \ge 0$: $\frac{dI}{dt} = -\frac{I_0}{\tau}e^{-t/\tau}$, luego:
              $$\varepsilon_{\text{ind}}(t) = -M\left(-\frac{I_0}{\tau}e^{-t/\tau}\right) = \frac{\mu_0 N \pi r^2 I_0}{2R\tau}\,e^{-t/\tau}$$`,
              r`**Parte c (Sentido por Ley de Lenz):**
              - Para $t < 0$: no hay cambio de flujo, por lo que **no se induce fem ni corriente**.
              - Para $t \ge 0$: la corriente antihoraria en el rollo produce un campo saliente ($+\hat{k}$) que está **disminuyendo**. Por la Ley de Lenz, la pequeña espira se opone a la caída del flujo generando un campo inducido en la **misma dirección inicial ($+\hat{k}$)**, lo que requiere una fem inducida en sentido **antihorario**.`
            ],
            finalAnswer: r`a) $M = \dfrac{\mu_0 N \pi r^2}{2R}$ ($\cdot\cos\alpha$ si inclinada) &nbsp;|&nbsp; b) $0$ ($t<0$); $\dfrac{\mu_0 N\pi r^2 I_0}{2R\tau}e^{-t/\tau}$ ($t\ge 0$) &nbsp;|&nbsp; c) Nula ($t<0$); **antihorario** ($t\ge 0$)`
          }
        ]
      },
      {
        id: 'c3-maxwell',
        title: 'Transformadores y Ecuaciones de Maxwell',
        classes: 'Clase 22 · Ayudantía 11 y Repaso C3',
        summary: 'Principio del transformador ideal, transmisión en alta tensión, corriente de desplazamiento y las 4 Ecuaciones de Maxwell en formas integral y diferencial.',
        theory: {
          formula: r`$$\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s} \qquad\qquad I_d = \varepsilon_0\,\frac{d\Phi_E}{dt} \qquad\qquad \oint \vec{B}\cdot d\vec{l} = \mu_0\!\left(I_{\text{enc}} + \varepsilon_0\frac{d\Phi_E}{dt}\right)$$`,
          variables: [
            { sym: r`$V_p, V_s, N_p, N_s$`, desc: 'Voltajes y números de vueltas de las bobinas primaria y secundaria de un transformador ideal (solo AC)', unit: r`$[\text{V}]$, adimensional` },
            { sym: r`$I_d = \varepsilon_0\frac{d\Phi_E}{dt}$`, desc: r`Corriente de desplazamiento de Maxwell (campo eléctrico variable que genera $\vec{B}$)`, unit: r`$[\text{A}]$` },
            { sym: r`$\nabla\cdot\vec{E} = \frac{\rho}{\varepsilon_0},\;\nabla\cdot\vec{B}=0$`, desc: 'Leyes de Gauss eléctrica y magnética en forma diferencial (Teorema de la Divergencia)', unit: r`SI` },
            { sym: r`$\nabla\times\vec{E} = -\frac{\partial\vec{B}}{\partial t},\;\nabla\times\vec{B} = \mu_0\vec{J} + \mu_0\varepsilon_0\frac{\partial\vec{E}}{\partial t}$`, desc: 'Leyes de Faraday y Ampère-Maxwell en forma diferencial (Teorema de Stokes)', unit: r`SI` }
          ],
          queEs: r`Un **transformador ideal** usa un núcleo ferromagnético compartido para que dos bobinas experimenten el mismo flujo alterno $\Phi_B(t)$, elevando o reduciendo voltaje alterno (AC) conservando la potencia ($P_p = P_s \implies V_p I_p = V_s I_s$). Las **4 Ecuaciones de Maxwell** sintetizan todo el curso: (1) cargas crean $\vec{E}$, (2) no existen monopolos magnéticos ($\oint \vec{B}\cdot d\vec{A}=0$), (3) un $\vec{B}$ variable induce $\vec{E}$, y (4) tanto corrientes $\vec{J}$ como un **$\vec{E}$ variable** (*corriente de desplazamiento*) generan $\vec{B}$, prediciendo la existencia de **ondas electromagnéticas** que viajan a $c = 1/\sqrt{\mu_0\varepsilon_0}$.`,
          deDondeSale: r`Al aplicar la Ley de Ampère a un capacitor cargándose, un disco plano atravesado por el cable da $\mu_0 I$, pero una superficie "en bolsa" que pasa entre las placas da $0$ (¡contradicción!). Maxwell resolvió esta paradoja añadiendo $I_d = \varepsilon_0 \frac{d\Phi_E}{dt}$ (que entre las placas vale exactamente $I$), haciendo continua la corriente total $I + I_d$. Luego, los Teoremas de la **Divergencia** ($\oint \vec{F}\cdot d\vec{S} = \iiint \nabla\cdot\vec{F}\,dV$) y de **Stokes** ($\oint \vec{F}\cdot d\vec{l} = \iint (\nabla\times\vec{F})\cdot d\vec{S}$) convierten las 4 leyes integrales en forma diferencial.`,
          comoOcuparlo: [
            r`**En transformadores ideales:** Verifica primero que la fuente sea **AC** (en DC $d\Phi_B/dt = 0$ y $V_s = 0$). Aplica $V_s/V_p = N_s/N_p$ ($N_s > N_p$ elevador, $N_s < N_p$ reductor) y $V_p I_p = V_s I_s$ (conservación de potencia).`,
            r`**En capacitores cargándose (corriente de desplazamiento):** Recuerda que $I_d$ total entre placas es igual a la corriente de conducción $I$ en los cables; para un radio $r < R$ entre placas circulares, la corriente de desplazamiento encerrada es proporcional al área: $I_{d,\text{enc}}(r) = I\,(r^2/R^2)$.`,
            r`**Para pasar de forma integral a diferencial:** Memoriza la dupla: integrales de **superficie cerrada** ($\oint \cdot d\vec{A}$) usan **Divergencia** ($\nabla\cdot$); integrales de **curva cerrada** ($\oint \cdot d\vec{l}$) usan **Stokes** ($\nabla\times$).`,
            r`**En ondas planas $\vec{E}(x,t), \vec{B}(x,t)$:** Aplica $\nabla\times\vec{E} = -\partial\vec{B}/\partial t$ y $\nabla\times\vec{B} = \mu_0\varepsilon_0\,\partial\vec{E}/\partial t$ para enlazar amplitudes ($E_0 = c B_0$) y rapidez ($c = \omega/k = 1/\sqrt{\mu_0\varepsilon_0}$).`
          ]
        },
        exercises: [
          {
            id: 'c3-maxwell-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clase 22',
            statement: r`Un transformador ideal de poste eléctrico recibe en su bobina primaria ($N_p = 5000$ vueltas) un voltaje alterno de $V_p = 11{,}0\,\text{kV}$ y alimenta una vivienda con $V_s = 220\,\text{V}$ y potencia de consumo $P = 2{,}20\,\text{kW}$.<br>a) Calcule el número de vueltas $N_s$ de la bobina secundaria e indique si es elevador o reductor.<br>b) Determine las corrientes $I_s$ (secundario) e $I_p$ (primario).<br>c) Explique brevemente por qué las líneas de transmisión largas operan en alta tensión.`,
            hint: r`Usa $\frac{V_s}{V_p} = \frac{N_s}{N_p}$ y la conservación de potencia $P = V_p I_p = V_s I_s$.`,
            steps: [
              r`**Parte a (Vueltas del secundario):** Despejamos $N_s$ de la relación de transformación:
              $$N_s = N_p\,\frac{V_s}{V_p} = 5000\cdot\frac{220\,\text{V}}{11\,000\,\text{V}} = 5000\cdot\frac{1}{50} = 100\;\text{vueltas}$$
              Como $N_s < N_p$ ($V_s < V_p$), es un **transformador reductor** de voltaje.`,
              r`**Parte b (Corrientes en ambas bobinas):** En un transformador ideal no hay pérdidas ($P_p = P_s = 2200\,\text{W}$):
              $$I_s = \frac{P}{V_s} = \frac{2200\,\text{W}}{220\,\text{V}} = 10{,}0\,\text{A}, \qquad I_p = \frac{P}{V_p} = \frac{2200\,\text{W}}{11\,000\,\text{V}} = 0{,}20\,\text{A}$$
              (Verificación: $I_s/I_p = 10/0{,}20 = 50 = N_p/N_s$. ¡Exacto!).`,
              r`**Parte c (Por qué se transmite en alta tensión):** Para transportar una potencia fija $P = VI$, elevar el voltaje $V$ disminuye proporcionalmente la corriente $I = P/V$. Como las pérdidas térmicas en los cables de resistencia $R_{\text{línea}}$ crecen cuadráticamente con la corriente ($P_{\text{Joule}} = I^2 R_{\text{línea}}$), reducir $I$ en un factor $50$ reduce las pérdidas por calor en un factor $50^2 = 2500$.`
            ],
            finalAnswer: r`a) $N_s = 100$ vueltas (reductor) &nbsp;|&nbsp; b) $I_s = 10{,}0\,\text{A}$, $I_p = 0{,}20\,\text{A}$ &nbsp;|&nbsp; c) Menor $I \implies$ pérdidas $I^2 R$ drásticamente menores`
          },
          {
            id: 'c3-maxwell-2',
            difficulty: 'Medio',
            source: 'Desafío Clases 22–23 · Prof. Tamara Beltrán',
            statement: r`Un capacitor de placas paralelas circulares de radio $R = 10\,\text{cm}$ (con vacío entre ellas) se está cargando mediante una corriente constante $I = 2{,}0\,\text{A}$.<br>a) Determine la corriente de desplazamiento total $I_d$ entre las placas y la razón de cambio del campo eléctrico $dE/dt$.<br>b) Aplicando la Ley de Ampère-Maxwell, obtenga la magnitud del campo magnético $B(r)$ en el espacio entre las placas para $r < R$ y para $r \ge R$.<br>c) Evalúe $B$ en $r = R/2$ y en el borde $r = R$.`,
            hint: r`Entre las placas no hay corriente de conducción ($I_{\text{enc}} = 0$), solo corriente de desplazamiento $I_{d,\text{enc}} = \varepsilon_0 \frac{d\Phi_E}{dt}$. Como $E$ es uniforme en el área $\pi R^2$, para $r<R$ el flujo encerrado es $\Phi_E(r) = E\,\pi r^2$.`,
            steps: [
              r`**Parte a (Corriente de desplazamiento y $dE/dt$):** El campo eléctrico uniforme entre las placas es $E = \frac{\sigma}{\varepsilon_0} = \frac{q}{\varepsilon_0 \pi R^2}$, por lo que el flujo eléctrico total es $\Phi_{E,\text{tot}} = E\pi R^2 = q/\varepsilon_0$. Derivando respecto al tiempo:
              $$I_d = \varepsilon_0\,\frac{d\Phi_{E,\text{tot}}}{dt} = \frac{dq}{dt} = I = 2{,}0\,\text{A}$$
              La tasa de cambio del campo eléctrico es:
              $$\frac{dE}{dt} = \frac{I}{\varepsilon_0 \pi R^2} = \frac{2{,}0}{(8{,}85\times 10^{-12})\pi(0{,}10)^2} \approx 7{,}19\times 10^{12}\,\text{V/(m}\cdot\text{s)}$$`,
              r`**Parte b (Campo magnético por Ampère-Maxwell):** Tomamos un loop circular concéntrico de radio $r$ entre las placas ($I_{\text{enc}} = 0$):
              - **Para $r < R$:** El flujo eléctrico encerrado es $\Phi_E(r) = E\,\pi r^2 = \frac{q}{\varepsilon_0}\frac{r^2}{R^2}$, por lo que $I_{d,\text{enc}}(r) = \varepsilon_0\frac{d\Phi_E}{dt} = I\,\frac{r^2}{R^2}$. Luego:
              $$B(r)\,2\pi r = \mu_0 I\,\frac{r^2}{R^2} \implies B(r) = \frac{\mu_0 I r}{2\pi R^2}$$
              - **Para $r \ge R$:** Se encierra todo el flujo eléctrico ($I_{d,\text{enc}} = I$), dando:
              $$B(r) = \frac{\mu_0 I}{2\pi r}$$`,
              r`**Parte c (Evaluación en $r = R$ y $r = R/2$):**
              $$B(R) = \frac{(4\pi\times 10^{-7})(2{,}0)}{2\pi(0{,}10)} = 4{,}0\times 10^{-6}\,\text{T} = 4{,}0\,\mu\text{T}$$
              Como $B(r)$ crece linealmente para $r \le R$:
              $$B(R/2) = \frac{1}{2}B(R) = 2{,}0\,\mu\text{T}$$`
            ],
            finalAnswer: r`a) $I_d = 2{,}0\,\text{A}$, $\frac{dE}{dt} \approx 7{,}19\times 10^{12}\,\text{V/(m}\cdot\text{s)}$ &nbsp;|&nbsp; b) $r<R: \frac{\mu_0 Ir}{2\pi R^2}$; $r\ge R: \frac{\mu_0 I}{2\pi r}$ &nbsp;|&nbsp; c) $B(R/2)=2{,}0\,\mu\text{T}$, $B(R)=4{,}0\,\mu\text{T}$`
          },
          {
            id: 'c3-maxwell-3',
            difficulty: 'Difícil',
            source: 'Clases 22–23 · Síntesis Ecuaciones de Maxwell',
            statement: r`a) A partir de las cuatro Ecuaciones de Maxwell en forma integral, deduzca sus respectivas **formas diferenciales** indicando explícitamente qué teorema vectorial (Divergencia o Stokes) utiliza en cada una.<br>b) En el vacío ($\rho = 0, \vec{J} = \vec{0}$), considere una onda plana de campo eléctrico $\vec{E}(x,t) = E_0\sin(kx - \omega t)\,\hat{\jmath}$. Utilice las ecuaciones diferenciales de Faraday y Ampère-Maxwell para encontrar el campo magnético $\vec{B}(x,t)$ y demostrar que la rapidez de propagación es $c = \dfrac{\omega}{k} = \dfrac{1}{\sqrt{\mu_0\varepsilon_0}} \approx 3{,}00\times 10^8\,\text{m/s}$.`,
            hint: r`Para un campo $\vec{E} = E_y(x,t)\hat{\jmath}$, el rotor se reduce a $\nabla\times\vec{E} = \frac{\partial E_y}{\partial x}\hat{k}$. Integrando $-\partial B_z/\partial t$ obtendrás $B_z(x,t)$, y al meterlo en $\nabla\times\vec{B} = -\frac{\partial B_z}{\partial x}\hat{\jmath} = \mu_0\varepsilon_0\frac{\partial E_y}{\partial t}\hat{\jmath}$ aparecerá $c = \omega/k$.`,
            steps: [
              r`**Parte a (De forma integral a diferencial):**
              1. **Ley de Gauss eléctrica** (Teorema de la Divergencia $\oint \vec{E}\cdot d\vec{S} = \iiint \nabla\cdot\vec{E}\,dV$):
              $$\iiint \nabla\cdot\vec{E}\,dV = \iiint \frac{\rho}{\varepsilon_0}\,dV \implies \nabla\cdot\vec{E} = \frac{\rho}{\varepsilon_0}$$
              2. **Ley de Gauss magnética** (Teorema de la Divergencia):
              $$\oint \vec{B}\cdot d\vec{S} = 0 \implies \iiint \nabla\cdot\vec{B}\,dV = 0 \implies \nabla\cdot\vec{B} = 0$$
              3. **Ley de Faraday-Lenz** (Teorema de Stokes $\oint \vec{E}\cdot d\vec{l} = \iint (\nabla\times\vec{E})\cdot d\vec{S}$):
              $$\iint (\nabla\times\vec{E})\cdot d\vec{S} = -\iint \frac{\partial\vec{B}}{\partial t}\cdot d\vec{S} \implies \nabla\times\vec{E} = -\frac{\partial\vec{B}}{\partial t}$$
              4. **Ley de Ampère-Maxwell** (Teorema de Stokes):
              $$\iint (\nabla\times\vec{B})\cdot d\vec{S} = \iint \left(\mu_0\vec{J} + \mu_0\varepsilon_0\frac{\partial\vec{E}}{\partial t}\right)\cdot d\vec{S} \implies \nabla\times\vec{B} = \mu_0\vec{J} + \mu_0\varepsilon_0\frac{\partial\vec{E}}{\partial t}$$`,
              r`**Parte b — Obtención de $\vec{B}(x,t)$ vía Faraday:** Como $\vec{E} = E_0\sin(kx-\omega t)\,\hat{\jmath}$ solo depende de $x$ y $t$:
              $$\nabla\times\vec{E} = \begin{vmatrix}\hat{\imath} & \hat{\jmath} & \hat{k} \\ \partial_x & 0 & 0 \\ 0 & E_y & 0\end{vmatrix} = \frac{\partial E_y}{\partial x}\,\hat{k} = k E_0\cos(kx - \omega t)\,\hat{k}$$
              Igualando a $-\frac{\partial\vec{B}}{\partial t}$:
              $$\frac{\partial B_z}{\partial t} = -k E_0\cos(kx-\omega t) \implies B_z(x,t) = \frac{k}{\omega}E_0\sin(kx - \omega t)$$
              Es decir, $\vec{B}(x,t) = \dfrac{k}{\omega}E_0\sin(kx-\omega t)\,\hat{k}$ (en fase con $\vec{E}$ y perpendicular a $\vec{E}$ y a la propagación $\hat{\imath}$).`,
              r`**Demostración de la velocidad de la luz $c$ vía Ampère-Maxwell en el vacío ($\vec{J}=\vec{0}$):**
              Calculamos el rotor de $\vec{B} = B_z(x,t)\,\hat{k}$ y la derivada temporal de $\vec{E}$:
              $$\nabla\times\vec{B} = -\frac{\partial B_z}{\partial x}\,\hat{\jmath} = -\frac{k^2}{\omega}E_0\cos(kx-\omega t)\,\hat{\jmath}$$
              $$\mu_0\varepsilon_0\,\frac{\partial\vec{E}}{\partial t} = -\mu_0\varepsilon_0\,\omega E_0\cos(kx-\omega t)\,\hat{\jmath}$$
              Igualando ambos miembros y simplificando $-E_0\cos(kx-\omega t)\,\hat{\jmath}$:
              $$\frac{k^2}{\omega} = \mu_0\varepsilon_0\,\omega \implies \frac{\omega^2}{k^2} = \frac{1}{\mu_0\varepsilon_0} \implies c = \frac{\omega}{k} = \frac{1}{\sqrt{\mu_0\varepsilon_0}}$$
              Numéricamente: $c = \frac{1}{\sqrt{(4\pi\times 10^{-7})(8{,}854\times 10^{-12})}} \approx 3{,}00\times 10^8\,\text{m/s}$.`
            ],
            finalAnswer: r`b) $\vec{B}(x,t) = \dfrac{k}{\omega}E_0\sin(kx-\omega t)\,\hat{k}$ y $c = \dfrac{\omega}{k} = \dfrac{1}{\sqrt{\mu_0\varepsilon_0}} \approx 3{,}00\times 10^8\,\text{m/s}$`
          }
        ]
      }
    ]
  });
})();
