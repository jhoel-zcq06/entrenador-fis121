(function () {
  const r = String.raw;

  window.FIS121_REGISTER_UNIT({
    id: 'unit-c2',
    examTag: 'C2',
    examLabel: 'Certamen 2',
    title: 'Sección 2: Potencial, Circuitos y Magnetostática',
    subtitle: 'Clases 9 a 18 + Apunte Circuitos · Ayudantías 4–8 y Solidaria C2',
    accent: 'indigo',
    concepts: [
      {
        id: 'c2-potencial',
        title: 'Trabajo Eléctrico, Energía Potencial y Potencial Eléctrico',
        classes: 'Clases 9–10 · Ayudantías 4–5',
        summary: 'Carácter conservativo del campo eléctrico, energía potencial, diferencia de potencial y cálculo escalar de V para cargas puntuales y continuas.',
        theory: {
          formula: r`$$V(P) = k\sum_i \frac{q_i}{r_i} \quad\text{(discreto)} \qquad V(P) = k\int \frac{dq}{r} \quad\text{(continuo)} \qquad \Delta U_E = q\,\Delta V = -W_E = W_{\text{ext}}^{\Delta K=0}$$`,
          variables: [
            { sym: r`$V(P)$`, desc: r`Potencial eléctrico escalar en $P$ respecto a una referencia ($V(\infty)=0$)`, unit: r`$[\text{V}] = [\text{J/C}]$` },
            { sym: r`$\Delta V = V_B - V_A$`, desc: r`Diferencia de potencial entre los puntos $B$ y $A$`, unit: r`$[\text{V}]$` },
            { sym: r`$U_E,\,\Delta U_E$`, desc: r`Energía potencial eléctrica de una carga $q$ en un potencial $V$`, unit: r`$[\text{J}]$` },
            { sym: r`$W_E,\,W_{\text{ext}}$`, desc: r`Trabajo realizado por la fuerza eléctrica ($W_E = -\Delta U_E$) y por un agente externo sin cambio de energía cinética ($W_{\text{ext}} = +\Delta U_E$)`, unit: r`$[\text{J}]$` },
            { sym: r`$r = |\vec{r}_P - \vec{r}_{dq}|$`, desc: r`Distancia escalar positiva desde el elemento $dq$ hasta el punto $P$`, unit: r`$[\text{m}]$` }
          ],
          queEs: r`El **potencial eléctrico $V$** es un campo **escalar** (sin dirección ni componentes vectoriales) que mide la energía potencial eléctrica por unidad de carga en cada punto del espacio. Que entre dos puntos exista una diferencia de potencial $\Delta V$ significa que una carga $q$ cambia su energía potencial en $q\Delta V$ al desplazarse entre ellos. Como la fuerza electrostática es conservativa, el trabajo $W_E$ solo depende de los puntos inicial y final, **no de la trayectoria**.`,
          deDondeSale: r`Al ser $\vec{E}$ un campo conservativo ($\oint \vec{E}\cdot d\vec{l} = 0$), existe una función escalar $V$ tal que $W_{E,\,A\to B} = q\int_A^B \vec{E}\cdot d\vec{l} = -q(V_B - V_A)$. Integrando el campo de una carga puntual desde $r_{\text{ref}}=\infty$ ($V(\infty)=0$) hasta $r$ resulta $V(r) = kQ/r$, y el principio de superposición escalar extiende el resultado a cualquier distribución continua.`,
          comoOcuparlo: [
            r`**Aprovecha que $V$ es escalar:** No necesitas descomponer en $\hat{\imath}, \hat{\jmath}, \hat{k}$ ni preocuparte por vectores unitarios; solo importa la **distancia escalar $r$** y el **signo de $q_i$ o $dq$**.`,
            r`Para distribuciones continuas **finitas**, elige $V(\infty)=0$, escribe $dq$ ($\lambda\,dl$, $\sigma\,dA$, $\rho\,dV$), expresa $r = |\vec{r}_P - \vec{r}_{dq}|$ e integra $V = k\int \frac{dq}{r}$.`,
            r`**¡Cuidado con las convenciones de signos de trabajo!** El campo hace $W_E = -q(V_f - V_i)$; un agente externo moviendo la carga en reposo inicial y final ($\Delta K=0$) hace $W_{\text{ext}} = -W_E = +q(V_f - V_i)$.`,
            r`Si la carga se suelta libremente en un campo eléctrico, usa conservación de la energía mecánica: $K_i + qV_i = K_f + qV_f$.`
          ]
        },
        exercises: [
          {
            id: 'c2-potencial-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clases 10 y 18',
            statement: r`Dos cargas puntuales fijas se ubican en el plano $xy$: $q_1 = +4{,}0\,\mu\text{C}$ en $(0;\,3{,}0\,\text{m})$ y $q_2 = -2{,}0\,\mu\text{C}$ en $(2{,}0\,\text{m};\,0)$. Asumiendo $V(\infty) = 0$ y $k = 9\times 10^9\,\text{N}\cdot\text{m}^2/\text{C}^2$:<br>a) Calcule el potencial eléctrico neto $V(O)$ en el origen $(0,0)$.<br>b) ¿Qué trabajo debe realizar un agente externo para traer una carga $q_0 = +3{,}0\,\mu\text{C}$ desde el infinito hasta el origen, dejándola en reposo?`,
            hint: r`El potencial es escalar: suma directamente $V_1 + V_2$ respetando el signo de cada carga, y usa $W_{\text{ext}} = q_0\,(V_O - V_\infty)$.`,
            steps: [
              r`**Potenciales individuales en el origen $O(0,0)$:** Las distancias son $r_1 = 3{,}0\,\text{m}$ y $r_2 = 2{,}0\,\text{m}$:
              $$V_1 = k\,\frac{q_1}{r_1} = (9\times 10^9)\,\frac{+4{,}0\times 10^{-6}}{3{,}0} = +12{,}0\times 10^3\,\text{V} = +12{,}0\,\text{kV}$$
              $$V_2 = k\,\frac{q_2}{r_2} = (9\times 10^9)\,\frac{-2{,}0\times 10^{-6}}{2{,}0} = -9{,}0\times 10^3\,\text{V} = -9{,}0\,\text{kV}$$`,
              r`**Superposición escalar:** Sumamos algebraicamente ambos aportes:
              $$V(O) = V_1 + V_2 = 12{,}0\,\text{kV} - 9{,}0\,\text{kV} = +3{,}0\,\text{kV} = +3{,}0\times 10^3\,\text{V}$$`,
              r`**Trabajo del agente externo:** Como $q_0$ parte y termina en reposo ($\Delta K = 0$) y $V(\infty) = 0$:
              $$W_{\text{ext}} = \Delta U_E = q_0\,[V(O) - V(\infty)] = (3{,}0\times 10^{-6}\,\text{C})(3{,}0\times 10^3\,\text{V}) = +9{,}0\times 10^{-3}\,\text{J} = +9{,}0\,\text{mJ}$$
              El signo positivo indica que el agente externo debió empujar la carga positiva contra un potencial creciente.`
            ],
            finalAnswer: r`a) $V(O) = +3{,}0\,\text{kV}$ &nbsp;|&nbsp; b) $W_{\text{ext}} = +9{,}0\,\text{mJ}$`
          },
          {
            id: 'c2-potencial-2',
            difficulty: 'Medio',
            source: 'Ayudantía Solidaria C2 · Problema 1 (UTFSM)',
            statement: r`Una varilla delgada recta de largo $2L$ y carga total uniforme $Q > 0$ está situada sobre el eje $x$ desde $x = 0$ hasta $x = 2L$.<br>a) Determine el potencial eléctrico $V(A)$ en el punto $A(3L,\,0)$ ubicado a distancia $L$ frente al extremo derecho.<br>b) Determine el potencial eléctrico $V(B)$ en el punto $B(L,\,L)$ ubicado sobre la mediatriz de la varilla a altura $L$.<br>c) Calcule el trabajo realizado por el campo eléctrico $W_{E,\,A\to B}$ al mover una carga $q_0 > 0$ desde $A$ hasta $B$.`,
            hint: r`La densidad lineal es $\lambda = Q/(2L)$. Para el punto $B$, centra la variable de integración $u = x - L \in [-L, L]$ para usar la integral de tabla $\int \frac{du}{\sqrt{u^2+L^2}} = \ln(u+\sqrt{u^2+L^2})$.`,
            steps: [
              r`**Densidad lineal y potencial en $A(3L,0)$:** Tenemos $\lambda = \frac{Q}{2L}$ y $dq = \lambda\,dx$. La distancia desde un elemento en $x \in [0, 2L]$ hasta $A(3L,0)$ es $r_A = 3L - x$:
              $$V(A) = k\lambda\int_0^{2L} \frac{dx}{3L-x} = \frac{kQ}{2L}\Big[-\ln(3L-x)\Big]_0^{2L} = \frac{kQ}{2L}\big(-\ln L + \ln(3L)\big) = \frac{kQ}{2L}\ln(3)$$`,
              r`**Potencial en $B(L,L)$:** La distancia desde $(x,0)$ hasta $(L,L)$ es $r_B = \sqrt{(x-L)^2 + L^2}$. Con el cambio $u = x - L$ ($du = dx$, $u \in [-L, L]$):
              $$V(B) = \frac{kQ}{2L}\int_{-L}^{L} \frac{du}{\sqrt{u^2+L^2}} = \frac{kQ}{2L}\Big[\ln\big(u + \sqrt{u^2+L^2}\big)\Big]_{-L}^{L}$$
              $$V(B) = \frac{kQ}{2L}\ln\!\left(\frac{L + \sqrt{2}\,L}{-L + \sqrt{2}\,L}\right) = \frac{kQ}{2L}\ln\!\left(\frac{\sqrt{2}+1}{\sqrt{2}-1}\right)$$
              Racionalizando $\frac{\sqrt{2}+1}{\sqrt{2}-1} = (\sqrt{2}+1)^2$:
              $$V(B) = \frac{kQ}{2L}\cdot 2\ln(1+\sqrt{2}) = \frac{kQ}{L}\ln(1+\sqrt{2})$$`,
              r`**Trabajo del campo eléctrico de $A$ a $B$:** Usamos $W_{E,\,A\to B} = -q_0\,[V(B) - V(A)] = q_0\,[V(A) - V(B)]$:
              $$W_{E,\,A\to B} = \frac{kq_0 Q}{2L}\Big[\ln(3) - 2\ln(1+\sqrt{2})\Big] = \frac{kq_0 Q}{2L}\ln\!\left(\frac{3}{(1+\sqrt{2})^2}\right) = \frac{kq_0 Q}{2L}\ln\!\left(\frac{3}{3+2\sqrt{2}}\right) < 0$$
              Como $B$ está en promedio más cerca de la carga positiva que $A$, $V(B) > V(A)$ y el campo realiza trabajo negativo (frena a $q_0 > 0$).`
            ],
            finalAnswer: r`a) $V(A) = \dfrac{kQ}{2L}\ln 3$ &nbsp;|&nbsp; b) $V(B) = \dfrac{kQ}{L}\ln(1+\sqrt{2})$ &nbsp;|&nbsp; c) $W_{E,\,A\to B} = \dfrac{kq_0 Q}{2L}\ln\!\left(\dfrac{3}{3+2\sqrt{2}}\right)$`
          },
          {
            id: 'c2-potencial-3',
            difficulty: 'Difícil',
            source: 'Certamen 2 2025-2 · Problema 1 (UTFSM)',
            statement: r`Un anillo circular de radio $R$, contenido en el plano $yz$ y centrado en el origen, tiene una densidad lineal de carga variable $\lambda(\theta) = \lambda_0\sin^2\theta$ ($\lambda_0 > 0$). Sea $P(x,0,0)$ un punto arbitrario sobre el eje $x$.<br>a) Encuentre una expresión para el potencial eléctrico $V(x)$ en el punto $P$.<br>b) Determine el vector campo eléctrico $\vec{E}(x)$ en $P$ mediante el gradiente.<br>c) Calcule el trabajo que debe realizar un agente externo para mover una carga $q > 0$ en reposo desde el centro del anillo ($x=0$) y dejarla nuevamente en reposo en $x = 2R$. Interprete el signo.`,
            hint: r`Cada elemento $dq = \lambda(\theta)R\,d\theta$ del anillo está a exactamente la misma distancia $r = \sqrt{R^2 + x^2}$ del punto $P(x,0,0)$, por lo que $1/r$ sale de la integral en $\theta$. Recuerda que $\int_0^{2\pi}\sin^2\theta\,d\theta = \pi$.`,
            steps: [
              r`**Parte a (Potencial en el eje del anillo):** Con $dq = \lambda_0\sin^2\theta\,R\,d\theta$ y $r = \sqrt{R^2 + x^2}$ (independiente de $\theta$):
              $$V(x) = \frac{1}{4\pi\varepsilon_0}\int_0^{2\pi} \frac{\lambda_0\sin^2\theta\,R\,d\theta}{\sqrt{R^2+x^2}} = \frac{\lambda_0 R}{4\pi\varepsilon_0\sqrt{R^2+x^2}}\int_0^{2\pi}\sin^2\theta\,d\theta$$
              Usando $\int_0^{2\pi}\sin^2\theta\,d\theta = \left[\frac{\theta}{2} - \frac{\sin 2\theta}{4}\right]_0^{2\pi} = \pi$:
              $$V(x) = \frac{\lambda_0 R}{4\varepsilon_0\sqrt{R^2+x^2}}$$`,
              r`**Parte b (Campo eléctrico por gradiente):** Sobre el eje $x$ de simetría, la componente relevante es $E_x = -\frac{\partial V}{\partial x}$:
              $$\vec{E}(x) = -\frac{\partial}{\partial x}\left[\frac{\lambda_0 R}{4\varepsilon_0}(R^2+x^2)^{-1/2}\right]\hat{\imath} = -\frac{\lambda_0 R}{4\varepsilon_0}\left(-\frac{1}{2}\right)(R^2+x^2)^{-3/2}(2x)\,\hat{\imath}$$
              $$\vec{E}(x) = \frac{\lambda_0 R\,x}{4\varepsilon_0(R^2+x^2)^{3/2}}\,\hat{\imath}$$`,
              r`**Parte c (Trabajo del agente externo de $x=0$ a $x=2R$):** Como la carga parte y llega en reposo ($\Delta K = 0$):
              $$W_{\text{ext}} = q\,\big[V(2R) - V(0)\big] = q\left(\frac{\lambda_0 R}{4\varepsilon_0\sqrt{R^2 + 4R^2}} - \frac{\lambda_0 R}{4\varepsilon_0\sqrt{R^2}}\right) = \frac{q\lambda_0}{4\varepsilon_0}\left(\frac{1}{\sqrt{5}} - 1\right) < 0$$
              **Interpretación física:** Como $\lambda(\theta) \ge 0$, el anillo repele a la carga $q > 0$ hacia afuera; para que llegue en reposo a $x=2R$, el agente externo debe ejercer una fuerza de frenado opuesta al desplazamiento, haciendo trabajo negativo.`
            ],
            finalAnswer: r`a) $V(x) = \dfrac{\lambda_0 R}{4\varepsilon_0\sqrt{R^2+x^2}}$ &nbsp;|&nbsp; b) $\vec{E}(x) = \dfrac{\lambda_0 Rx}{4\varepsilon_0(R^2+x^2)^{3/2}}\hat{\imath}$ &nbsp;|&nbsp; c) $W_{\text{ext}} = \dfrac{q\lambda_0}{4\varepsilon_0}\left(\dfrac{1}{\sqrt{5}}-1\right) < 0$`
          }
        ]
      },
      {
        id: 'c2-campo-potencial',
        title: 'Relación Campo–Potencial y Superficies Equipotenciales',
        classes: 'Clase 11 · Ayudantías 5–6',
        summary: 'Cálculo de ΔV integrando el campo eléctrico, obtención de E mediante el gradiente negativo y potencial en conductores/dieléctricos.',
        theory: {
          formula: r`$$\Delta V = V_B - V_A = -\int_A^B \vec{E}\cdot d\vec{l} \qquad \Longleftrightarrow \qquad \vec{E} = -\nabla V = -\left(\frac{\partial V}{\partial x}\hat{\imath} + \frac{\partial V}{\partial y}\hat{\jmath} + \frac{\partial V}{\partial z}\hat{k}\right)$$`,
          variables: [
            { sym: r`$\nabla V$`, desc: r`Gradiente del potencial eléctrico (apunta en la dirección de máximo crecimiento de $V$)`, unit: r`$[\text{V/m}]$` },
            { sym: r`$d\vec{l}$`, desc: r`Vector diferencial de desplazamiento a lo largo de la trayectoria de integración de $A$ a $B$`, unit: r`$[\text{m}]$` },
            { sym: r`$\vec{E}$`, desc: r`Campo eléctrico (siempre perpendicular a las equipotenciales, hacia $V$ decreciente)`, unit: r`$[\text{V/m}] = [\text{N/C}]$` }
          ],
          queEs: r`Estas dos ecuaciones son operaciones inversas entre sí: si conoces $\vec{E}$ en cada región (por ejemplo, tras aplicar la **Ley de Gauss**), integras $-\int \vec{E}\cdot d\vec{l}$ para encontrar $V(r)$; recíprocamente, si primero calculaste $V(x,y,z)$ (mucho más fácil por ser escalar), derivas parcialmente con signo menos para obtener $\vec{E}$. Las **superficies equipotenciales** ($V = \text{cte}$) son siempre **perpendiculares** a las líneas de $\vec{E}$, y todo conductor en equilibrio electrostático es un **volumen equipotencial**.`,
          deDondeSale: r`El diferencial total de potencial a lo largo de $d\vec{l}$ es $dV = \nabla V \cdot d\vec{l}$. Comparándolo con la definición física $dV = -\vec{E}\cdot d\vec{l}$ (que viene de $dW_E = q\vec{E}\cdot d\vec{l} = -q\,dV$) para cualquier $d\vec{l}$ arbitrario, se concluye inevitablemente $\vec{E} = -\nabla V$.`,
          comoOcuparlo: [
            r`**De $\vec{E}$ a $V$ (en simetría esférica/cilíndrica):** Primero halla $\vec{E}(r)$ por Gauss en todas las zonas. Luego integra **de afuera hacia adentro** partiendo desde el punto de referencia ($V(\infty)=0$ o $V(R_{\text{ref}})=0$).`,
            r`**Tramos continuos:** Cuando cruzas una frontera (ej. $r = R$), **divide la integral por regiones**: $V(r) - V(\infty) = -\int_\infty^R E_{\text{ext}}\,dr' - \int_R^r E_{\text{int}}\,dr'$. Nunca uses una misma fórmula de $E$ en dos regiones distintas.`,
            r`**Dentro de conductores:** Como $\vec{E} = \vec{0}$ en el metal, la integral vale cero y **$V$ permanece constante** e igual al potencial de su superficie externa.`,
            r`**De $V$ a $\vec{E}$:** Aplica $\vec{E} = -\nabla V$ derivando con extremo cuidado los signos; **siempre verifica la dirección física de $\vec{E}$** en puntos obvios (ej. en $z=0$ entre una carga $+$ y una $-$).`
          ]
        },
        exercises: [
          {
            id: 'c2-campo-potencial-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clase 11',
            statement: r`En cierta región del espacio el potencial eléctrico está dado por $V(x,y,z) = 3x^2 y - 4y z^2 + 5x$ (en voltios, con $x,y,z$ en metros).<br>a) Determine el vector campo eléctrico $\vec{E}(x,y,z)$ en todo el espacio.<br>b) Evalúe $\vec{E}$ y su magnitud en el punto $P(1;\,-2;\,1)\,\text{m}$.`,
            hint: r`Calcula cada derivada parcial manteniendo las otras dos variables fijas, y no olvides el signo menos global de $\vec{E} = -\nabla V$.`,
            steps: [
              r`**Cálculo de derivadas parciales:**
              $$\frac{\partial V}{\partial x} = 6xy + 5, \qquad \frac{\partial V}{\partial y} = 3x^2 - 4z^2, \qquad \frac{\partial V}{\partial z} = -8yz$$`,
              r`**Aplicación de $\vec{E} = -\nabla V$:** Cambiamos el signo de cada componente:
              $$\vec{E}(x,y,z) = -(6xy + 5)\,\hat{\imath} - (3x^2 - 4z^2)\,\hat{\jmath} + 8yz\,\hat{k}\;[\text{V/m}]$$`,
              r`**Evaluación en $P(1, -2, 1)$:**
              $$E_x = -[6(1)(-2) + 5] = -(-7) = +7\,\text{V/m}$$
              $$E_y = -[3(1)^2 - 4(1)^2] = -(-1) = +1\,\text{V/m}$$
              $$E_z = 8(-2)(1) = -16\,\text{V/m}$$
              El módulo resulta $|\vec{E}(P)| = \sqrt{7^2 + 1^2 + (-16)^2} = \sqrt{49 + 1 + 256} = \sqrt{306} \approx 17{,}5\,\text{V/m}$.`
            ],
            finalAnswer: r`a) $\vec{E} = -(6xy+5)\hat{\imath} - (3x^2-4z^2)\hat{\jmath} + 8yz\hat{k}$ &nbsp;|&nbsp; b) $\vec{E}(P) = (7\hat{\imath} + \hat{\jmath} - 16\hat{k})\,\text{V/m}$, $|\vec{E}| \approx 17{,}5\,\text{V/m}$`
          },
          {
            id: 'c2-campo-potencial-2',
            difficulty: 'Medio',
            source: 'Ejemplo Clase 18 · Prof. Tamara Beltrán',
            statement: r`Una esfera dieléctrica sólida de radio $R$ tiene carga total $+Q$ distribuida uniformemente en todo su volumen. Tomando la referencia $V(\infty) = 0$:<br>a) Encuentre el potencial eléctrico $V(r)$ para el exterior ($r \ge R$).<br>b) Encuentre $V(r)$ para el interior ($0 \le r < R$) integrando el campo eléctrico por tramos.<br>c) Evalúe $V(R)$ y $V(0)$ (centro de la esfera) y explique por qué $V(0) > V(R)$ aunque $E(0) = 0$.`,
            hint: r`Por Ley de Gauss, $E(r\ge R) = kQ/r^2$ y $E(r<R) = kQr/R^3$. Para $r<R$, calcula $V(r) = V(R) - \int_R^r E_{\text{int}}(r')\,dr'$.`,
            steps: [
              r`**Campo eléctrico en ambas regiones (por Gauss):**
              $$\vec{E}(r \ge R) = \frac{kQ}{r^2}\,\hat{r}, \qquad \vec{E}(r < R) = \frac{kQr}{R^3}\,\hat{r}$$`,
              r`**Parte a (Potencial exterior $r \ge R$):** Integramos desde el infinito ($V(\infty)=0$) hasta $r$:
              $$V(r) = -\int_\infty^r \frac{kQ}{r'^2}\,dr' = kQ\left[\frac{1}{r'}\right]_\infty^r = \frac{kQ}{r}$$
              En particular, sobre la superficie de la esfera: $V(R) = \dfrac{kQ}{R}$.`,
              r`**Parte b (Potencial interior $0 \le r < R$):** Dividimos la integral en $r' = R$:
              $$V(r) = V(R) - \int_R^r \frac{kQr'}{R^3}\,dr' = \frac{kQ}{R} - \frac{kQ}{R^3}\left[\frac{r'^2}{2}\right]_R^r = \frac{kQ}{R} - \frac{kQ}{2R^3}(r^2 - R^2)$$
              Simplificando términos:
              $$V(r) = \frac{kQ}{R} + \frac{kQ}{2R} - \frac{kQr^2}{2R^3} = \frac{kQ}{2R}\left(3 - \frac{r^2}{R^2}\right)$$`,
              r`**Parte c (Valores notables e interpretación):** En $r=R$, $V(R) = \frac{kQ}{R}$ (continuo). En el centro $r=0$, $V(0) = \frac{3kQ}{2R} = 1{,}5\,V(R)$. Aunque $E(0)=0$ (el gradiente/pendiente es cero porque $V$ alcanza un máximo), $V(0)$ es mayor que $V(R)$ porque acercar una carga positiva desde la superficie hasta el centro requiere vencer el campo saliente existente en todo $0 < r < R$.`
            ],
            finalAnswer: r`a) $V(r\ge R) = \dfrac{kQ}{r}$ &nbsp;|&nbsp; b) $V(r<R) = \dfrac{kQ}{2R}\left(3 - \dfrac{r^2}{R^2}\right)$ &nbsp;|&nbsp; c) $V(0) = \dfrac{3kQ}{2R}$`
          },
          {
            id: 'c2-campo-potencial-3',
            difficulty: 'Difícil',
            source: 'Certamen 2 2026-1 · Problema 1 (UTFSM)',
            statement: r`Considere un dipolo construido por dos anillos circulares delgados de radio $R$, paralelos al plano $xy$ y centrados sobre el eje $z$. El primer anillo se ubica en $z = -d/2$ con densidad lineal uniforme $\lambda = -\lambda_0$, y el segundo en $z = +d/2$ con $\lambda = +\lambda_0$ ($\lambda_0 > 0$).<br>a) Usando solo el anillo superior, obtenga el potencial eléctrico $V_+(z)$ sobre el eje $z$.<br>b) Determine el potencial eléctrico total $V(z)$ producido por ambos anillos sobre el eje $z$.<br>c) Usando $\vec{E} = -\nabla V$, encuentre el vector campo eléctrico $\vec{E}(z)$ sobre el eje $z$ y verifique físicamente su dirección en $z = 0$ y para $z \gg d, R$.`,
            hint: r`Para cada anillo, toda su carga está a la misma distancia del punto $(0,0,z)$: $r_+ = \sqrt{R^2+(z-d/2)^2}$ y $r_- = \sqrt{R^2+(z+d/2)^2}$. Al derivar $-(R^2+(z\pm d/2)^2)^{-1/2}$, controla muy bien los dos signos menos (el de la derivada y el de $-\partial V/\partial z$).`,
            steps: [
              r`**Parte a (Potencial del anillo positivo en $z = +d/2$):** Con $dq = \lambda_0 R\,d\theta$ y distancia constante $r_+ = \sqrt{R^2 + (z - d/2)^2}$:
              $$V_+(z) = \int_0^{2\pi} \frac{k\lambda_0 R\,d\theta}{\sqrt{R^2 + (z - d/2)^2}} = \frac{2\pi k R\lambda_0}{\sqrt{R^2 + (z - d/2)^2}}$$`,
              r`**Parte b (Potencial total por superposición):** El anillo inferior tiene carga total $-2\pi R\lambda_0$ a distancia $r_- = \sqrt{R^2 + (z + d/2)^2}$, por lo que:
              $$V(z) = V_+(z) + V_-(z) = 2\pi k R\lambda_0\left[\frac{1}{\sqrt{R^2 + \left(z - \frac{d}{2}\right)^2}} - \frac{1}{\sqrt{R^2 + \left(z + \frac{d}{2}\right)^2}}\right]$$`,
              r`**Parte c (Campo eléctrico $\vec{E}(z) = -\frac{\partial V}{\partial z}\hat{k}$):** Recordamos que $\frac{d}{dz}\left(R^2+(z-a)^2\right)^{-1/2} = -\frac{z-a}{(R^2+(z-a)^2)^{3/2}}$. Aplicando esto a ambos términos:
              $$\frac{\partial V}{\partial z} = 2\pi k R\lambda_0\left[-\frac{z - \frac{d}{2}}{\left(R^2 + \left(z - \frac{d}{2}\right)^2\right)^{3/2}} + \frac{z + \frac{d}{2}}{\left(R^2 + \left(z + \frac{d}{2}\right)^2\right)^{3/2}}\right]$$
              Multiplicando por $-1$ para obtener $\vec{E}(z) = -\frac{\partial V}{\partial z}\hat{k}$:
              $$\vec{E}(z) = 2\pi k R\lambda_0\left[\frac{z - \frac{d}{2}}{\left(R^2 + \left(z - \frac{d}{2}\right)^2\right)^{3/2}} - \frac{z + \frac{d}{2}}{\left(R^2 + \left(z + \frac{d}{2}\right)^2\right)^{3/2}}\right]\hat{k}$$`,
              r`**Verificación física de signos (clave en certamen):**
              - En $z = 0$ (justo entre ambos anillos): el corchete vale $\frac{-d/2}{(R^2+d^2/4)^{3/2}} - \frac{+d/2}{(R^2+d^2/4)^{3/2}} = -\frac{d}{(R^2+d^2/4)^{3/2}} < 0$, luego $\vec{E}(0)$ apunta en $-\hat{k}$ (del anillo positivo arriba hacia el negativo abajo). ¡Correcto!
              - Para $z \gg R, d$: predomina el anillo positivo más cercano ($z-d/2 < z+d/2$), y efectivamente $\frac{1}{(z-d/2)^2} - \frac{1}{(z+d/2)^2} > 0$, por lo que $\vec{E}$ apunta en $+\hat{k}$ (alejándose del anillo positivo). ¡Correcto!`
            ],
            finalAnswer: r`b) $V(z) = 2\pi kR\lambda_0\!\left[\dfrac{1}{\sqrt{R^2+(z-d/2)^2}} - \dfrac{1}{\sqrt{R^2+(z+d/2)^2}}\right]$ &nbsp;|&nbsp; c) $\vec{E}(z) = 2\pi kR\lambda_0\!\left[\dfrac{z-d/2}{\left(R^2+(z-d/2)^2\right)^{3/2}} - \dfrac{z+d/2}{\left(R^2+(z+d/2)^2\right)^{3/2}}\right]\hat{k}$`
          }
        ]
      },
      {
        id: 'c2-capacitores',
        title: 'Capacitancia, Asociación, Energía y Dieléctricos',
        classes: 'Clase 12 · Ayudantía 6',
        summary: 'Cálculo geométrico de C (placas paralelas, cilíndrico, esférico), arreglos serie/paralelo, energía eléctrica y efecto de dieléctricos y conductores insertados.',
        theory: {
          formula: r`$$C = \frac{|Q|}{|\Delta V|} \qquad C_{\text{placas}} = \kappa\,\frac{\varepsilon_0 A}{d} \qquad U_C = \frac{1}{2}C(\Delta V)^2 = \frac{Q^2}{2C} = \frac{1}{2}Q\Delta V$$`,
          variables: [
            { sym: r`$C$`, desc: r`Capacitancia (depende solo de la geometría y del medio dieléctrico $\kappa$)`, unit: r`$[\text{F}] = [\text{C/V}]$` },
            { sym: r`$\kappa \ge 1$`, desc: r`Constante dieléctrica del material aislante ($\kappa = 1$ en el vacío)`, unit: 'Adimensional' },
            { sym: r`$U_C$`, desc: 'Energía potencial electrostática almacenada en el campo eléctrico del capacitor', unit: r`$[\text{J}]$` },
            { sym: r`$C_{\text{eq}}$`, desc: r`En paralelo: $\sum C_i$ (mismo $\Delta V$); en serie: $\left(\sum 1/C_i\right)^{-1}$ (misma carga $Q$)`, unit: r`$[\text{F}]$` }
          ],
          queEs: r`Un **capacitor (condensador)** está formado por dos conductores separados por vacío o un dieléctrico que almacenan cargas opuestas $+Q$ y $-Q$ y acumulan energía en su campo eléctrico interno. Al insertar un **dieléctrico** de constante $\kappa$, sus dipolos se polarizan y reducen el campo interno en un factor $\kappa$, multiplicando la capacitancia por $\kappa$ ($C = \kappa C_0$). En cambio, insertar una lámina **conductora** de espesor $t$ anula el campo en ese espesor y equivale a acercar las placas reduciendo la separación efectiva a $d - t$.`,
          deDondeSale: r`Como $\vec{E}$ y $\Delta V = -\int \vec{E}\cdot d\vec{l}$ son estrictamente proporcionales a $Q$, la razón $C = |Q|/|\Delta V|$ cancela $Q$ y depende únicamente de la geometría y de $\varepsilon = \kappa\varepsilon_0$. La energía se obtiene integrando el trabajo infinitesimal $dW = V(q)\,dq = \frac{q}{C}\,dq$ desde $0$ hasta $Q$: $U = \frac{Q^2}{2C}$.`,
          comoOcuparlo: [
            r`**Receta geométrica para deducir $C$:** (1) Supón cargas $+Q$ y $-Q$ en los conductores; (2) halla $\vec{E}$ entre ellos usando Ley de Gauss; (3) integra $|\Delta V| = \left|\int \vec{E}\cdot d\vec{l}\right|$; (4) divide $C = |Q|/|\Delta V|$ (verifica que $Q$ se cancele).`,
            r`**Insertar un dieléctrico — distingue SIEMPRE el régimen:**
              - **Conectado a batería ($\Delta V = \text{cte}$):** $C \to \kappa C_0$, $Q \to \kappa Q_0$, $U \to \kappa U_0$ (la batería entrega carga y energía).
              - **Aislado / desconectado ($Q = \text{cte}$):** $C \to \kappa C_0$, $\Delta V \to \Delta V_0/\kappa$, $U \to U_0/\kappa$ (el campo atrae al dieléctrico).`,
            r`**Capacitores compuestos con bloques de dieléctricos/conductores:** Si dos materiales se apilan *a lo largo de las líneas de campo* (comparten área, se reparten el espesor), están en **serie**. Si están *lado a lado* (comparten $\Delta V$, se reparten el área), están en **paralelo**. Una lámina metálica intermedia simplemente resta su espesor de la serie (no aporta $1/C$).`
          ]
        },
        exercises: [
          {
            id: 'c2-capacitores-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clase 12',
            statement: r`Un capacitor de placas paralelas de área $A = 0{,}040\,\text{m}^2$ y separación $d = 2{,}0\,\text{mm}$ con vacío entre sus placas se conecta a una batería de $\Delta V = 100\,\text{V}$.<br>a) Calcule su capacitancia $C_0$, carga almacenada $Q_0$ y energía $U_0$.<br>b) Manteniendo la batería conectada, se rellena completamente el espacio entre placas con un dieléctrico de constante $\kappa = 4$. Determine los nuevos valores $C$, $Q$ y $U$.`,
            hint: r`Convierte $d$ a metros ($2{,}0\times 10^{-3}\,\text{m}$). Al permanecer conectada la batería, $\Delta V$ se mantiene constante en $100\,\text{V}$, por lo que conviene usar $U = \frac{1}{2}C(\Delta V)^2$.`,
            steps: [
              r`**Parte a (Capacitor en el vacío):** Con $\varepsilon_0 = 8{,}85\times 10^{-12}\,\text{F/m}$:
              $$C_0 = \frac{\varepsilon_0 A}{d} = \frac{(8{,}85\times 10^{-12})(0{,}040)}{2{,}0\times 10^{-3}} = 1{,}77\times 10^{-10}\,\text{F} = 177\,\text{pF}$$
              $$Q_0 = C_0\,\Delta V = (1{,}77\times 10^{-10})(100) = 1{,}77\times 10^{-8}\,\text{C} = 17{,}7\,\text{nC}$$
              $$U_0 = \frac{1}{2}C_0(\Delta V)^2 = \frac{1}{2}(1{,}77\times 10^{-10})(100)^2 = 8{,}85\times 10^{-7}\,\text{J} = 0{,}885\,\mu\text{J}$$`,
              r`**Parte b (Con dieléctrico $\kappa = 4$ y $\Delta V$ constante):** La capacitancia se cuadruplica:
              $$C = \kappa C_0 = 4(177\,\text{pF}) = 708\,\text{pF}$$
              Como la fuente mantiene $\Delta V = 100\,\text{V}$, fluye carga adicional hacia las placas:
              $$Q = C\,\Delta V = 4 Q_0 = 70{,}8\,\text{nC}$$
              $$U = \frac{1}{2}C(\Delta V)^2 = 4 U_0 = 3{,}54\,\mu\text{J}$$`
            ],
            finalAnswer: r`a) $C_0 = 177\,\text{pF}$, $Q_0 = 17{,}7\,\text{nC}$, $U_0 = 0{,}885\,\mu\text{J}$ &nbsp;|&nbsp; b) $C = 708\,\text{pF}$, $Q = 70{,}8\,\text{nC}$, $U = 3{,}54\,\mu\text{J}$`
          },
          {
            id: 'c2-capacitores-2',
            difficulty: 'Medio',
            source: 'Ayudantía 6 · Problema 2 (UTFSM)',
            statement: r`Un capacitor esférico está formado por dos cascarones conductores concéntricos de radio interno $a$ (carga $+Q$) y radio externo $b$ (carga $-Q$).<br>a) Con vacío entre ambos cascarones, calcule la diferencia de potencial $\Delta V = V(a) - V(b)$ usando la Ley de Gauss.<br>b) Demuestre que su capacitancia en el vacío es $C_0 = \dfrac{1}{k}\dfrac{ab}{b-a} = \dfrac{4\pi\varepsilon_0 ab}{b-a}$.<br>c) Si ahora el capacitor está **aislado** ($Q$ constante) y se rellena el espacio entre $a$ y $b$ con un dieléctrico de constante $\kappa$, encuentre la nueva capacitancia $C$ y la energía almacenada $U$.`,
            hint: r`En la región $a < r < b$, solo la esfera interna está encerrada por una superficie gaussiana esférica, así que $E(r) = kQ/r^2$. Para (c), como $Q$ es constante, usa $U = Q^2/(2C)$.`,
            steps: [
              r`**Parte a (Campo por Gauss y diferencia de potencial):** En $a < r < b$, una esfera gaussiana encierra $Q_{\text{enc}} = +Q$, luego $\vec{E}(r) = \frac{kQ}{r^2}\,\hat{r}$. Integramos desde $b$ hasta $a$:
              $$V(a) - V(b) = -\int_b^a \frac{kQ}{r^2}\,dr = kQ\left[\frac{1}{r}\right]_b^a = kQ\left(\frac{1}{a} - \frac{1}{b}\right) = kQ\,\frac{b - a}{ab}$$`,
              r`**Parte b (Capacitancia en el vacío):** Aplicamos $C_0 = |Q|/|\Delta V|$:
              $$C_0 = \frac{Q}{kQ\,\frac{b-a}{ab}} = \frac{1}{k}\,\frac{ab}{b-a} = \frac{4\pi\varepsilon_0\,ab}{b-a}$$`,
              r`**Parte c (Con dieléctrico $\kappa$ a carga $Q$ constante):** Al llenar todo el volumen entre placas con dieléctrico $\kappa$:
              $$C = \kappa C_0 = \frac{\kappa}{k}\,\frac{ab}{b-a} = \frac{4\pi\varepsilon_0\kappa\,ab}{b-a}$$
              La energía almacenada con $Q$ fija es:
              $$U = \frac{Q^2}{2C} = \frac{kQ^2(b-a)}{2\kappa\,ab} = \frac{U_0}{\kappa}$$
              La energía disminuye por un factor $1/\kappa$ (esa diferencia de energía corresponde al trabajo positivo que realiza el campo eléctrico al "succionar" el dieléctrico hacia adentro).`
            ],
            finalAnswer: r`a) $\Delta V = kQ\dfrac{b-a}{ab}$ &nbsp;|&nbsp; b) $C_0 = \dfrac{4\pi\varepsilon_0 ab}{b-a}$ &nbsp;|&nbsp; c) $C = \dfrac{4\pi\varepsilon_0 \kappa ab}{b-a}$, $U = \dfrac{kQ^2(b-a)}{2\kappa ab}$`
          },
          {
            id: 'c2-capacitores-3',
            difficulty: 'Difícil',
            source: 'Ayudantía 6 · Problema 3 (UTFSM)',
            statement: r`Un capacitor de placas paralelas de área total $A$ y separación total $2a$ está conectado a una fuente de voltaje $\Delta V$. Su interior se divide verticalmente en dos mitades de área $A/2$ cada una:
            <ul class="list-disc pl-5 mt-1 space-y-0.5"><li><strong>Mitad izquierda ($A/2$):</strong> de arriba a abajo contiene vacío ($a/2$), un dieléctrico $\kappa_1$ ($a/2$), una lámina <strong>conductora</strong> ($a/2$) y vacío ($a/2$).</li><li><strong>Mitad derecha ($A/2$):</strong> de arriba a abajo contiene vacío ($a/2$), un dieléctrico $\kappa_2$ ($a$) y vacío ($a/2$).</li></ul>
            a) Calcule la capacitancia equivalente $C_{\text{eq}}$ de todo el arreglo.<br>b) Calcule la energía total $U$ acumulada por el capacitor en términos de $\varepsilon_0, A, a, \kappa_1, \kappa_2$ y $\Delta V$.`,
            svg: `<svg viewBox="0 0 300 185" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200" aria-label="Capacitor compuesto con dieléctricos y conductor">
              <rect x="45" y="18" width="210" height="7" fill="currentColor"/>
              <rect x="45" y="160" width="210" height="7" fill="currentColor"/>
              <line x1="150" y1="25" x2="150" y2="160" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
              <rect x="47" y="59" width="102" height="33" fill="#0ea5e9" fill-opacity="0.3" stroke="#0ea5e9" stroke-width="1.2"/>
              <text x="89" y="80" font-size="11" font-weight="600" fill="#0ea5e9">κ₁</text>
              <rect x="47" y="92" width="102" height="34" fill="#64748b" fill-opacity="0.45" stroke="currentColor" stroke-width="1.2"/>
              <text x="68" y="113" font-size="10" font-weight="600" fill="currentColor">Conductor</text>
              <rect x="151" y="59" width="102" height="67" fill="#f59e0b" fill-opacity="0.28" stroke="#f59e0b" stroke-width="1.2"/>
              <text x="195" y="96" font-size="11" font-weight="600" fill="#f59e0b">κ₂</text>
              <text x="82" y="46" font-size="9" opacity="0.7" fill="currentColor">vacío (a/2)</text>
              <text x="82" y="147" font-size="9" opacity="0.7" fill="currentColor">vacío (a/2)</text>
              <text x="180" y="46" font-size="9" opacity="0.7" fill="currentColor">vacío (a/2)</text>
              <text x="180" y="147" font-size="9" opacity="0.7" fill="currentColor">vacío (a/2)</text>
              <text x="14" y="46" font-size="9" fill="currentColor">a/2</text>
              <text x="14" y="79" font-size="9" fill="currentColor">a/2</text>
              <text x="14" y="113" font-size="9" fill="currentColor">a/2</text>
              <text x="14" y="147" font-size="9" fill="currentColor">a/2</text>
              <text x="135" y="14" font-size="10" font-weight="600" fill="currentColor">+ ΔV</text>
            </svg>`,
            hint: r`Modela el sistema como dos ramas en **paralelo** (mitad izquierda y mitad derecha, cada una de área $A/2$), donde cada rama es una asociación en **serie** de capas. La lámina conductora tiene $\vec{E}=\vec{0}$ en su interior, así que no produce caída de potencial y no agrega capacitancia en serie (solo reduce el espesor de vacío).`,
            steps: [
              r`**Capacitancias de la mitad izquierda (área $A/2$, capas en serie):**
              La placa conductora de espesor $a/2$ es equipotencial ($\Delta V_{\text{cond}} = 0$), por lo que solo quedan tres capas dieléctricas/vacío en serie:
              - Vacío superior ($a/2$): $C_{v1} = \dfrac{\varepsilon_0 (A/2)}{a/2} = \dfrac{\varepsilon_0 A}{a}$
              - Dieléctrico $\kappa_1$ ($a/2$): $C_{\kappa_1} = \dfrac{\kappa_1 \varepsilon_0 (A/2)}{a/2} = \kappa_1\dfrac{\varepsilon_0 A}{a}$
              - Vacío inferior ($a/2$): $C_{v2} = \dfrac{\varepsilon_0 (A/2)}{a/2} = \dfrac{\varepsilon_0 A}{a}$
              Combinando en serie:
              $$\frac{1}{C_{\text{izq}}} = \frac{1}{C_{v1}} + \frac{1}{C_{\kappa_1}} + \frac{1}{C_{v2}} = \frac{a}{\varepsilon_0 A}\left(1 + \frac{1}{\kappa_1} + 1\right) = \frac{a}{\varepsilon_0 A}\,\frac{2\kappa_1 + 1}{\kappa_1} \implies C_{\text{izq}} = \frac{\varepsilon_0 A}{a}\,\frac{\kappa_1}{2\kappa_1 + 1}$$`,
              r`**Capacitancias de la mitad derecha (área $A/2$, capas en serie):**
              - Vacío superior ($a/2$): $C_{v3} = \dfrac{\varepsilon_0 A}{a}$
              - Dieléctrico $\kappa_2$ (espesor $a$): $C_{\kappa_2} = \dfrac{\kappa_2\varepsilon_0 (A/2)}{a} = \dfrac{\kappa_2\varepsilon_0 A}{2a}$
              - Vacío inferior ($a/2$): $C_{v4} = \dfrac{\varepsilon_0 A}{a}$
              Combinando en serie:
              $$\frac{1}{C_{\text{der}}} = \frac{a}{\varepsilon_0 A}\left(1 + \frac{2}{\kappa_2} + 1\right) = \frac{a}{\varepsilon_0 A}\,\frac{2(\kappa_2 + 1)}{\kappa_2} \implies C_{\text{der}} = \frac{\varepsilon_0 A}{2a}\,\frac{\kappa_2}{\kappa_2 + 1}$$`,
              r`**Parte a (Asociación en paralelo de ambas mitades):** Ambas columnas están sometidas al mismo voltaje $\Delta V$, luego se suman directamente:
              $$C_{\text{eq}} = C_{\text{izq}} + C_{\text{der}} = \frac{\varepsilon_0 A}{a}\left(\frac{\kappa_1}{2\kappa_1 + 1} + \frac{\kappa_2}{2(\kappa_2 + 1)}\right)$$`,
              r`**Parte b (Energía total acumulada):** Usamos $U = \frac{1}{2}C_{\text{eq}}(\Delta V)^2$:
              $$U = \frac{\varepsilon_0 A(\Delta V)^2}{2a}\left(\frac{\kappa_1}{2\kappa_1 + 1} + \frac{\kappa_2}{2(\kappa_2 + 1)}\right)$$
              *Chequeo rápido:* si $\kappa_1 = \kappa_2 = 1$, $C_{\text{izq}} = \frac{\varepsilon_0 (A/2)}{3a/2} = \frac{\varepsilon_0 A}{3a}$ y $C_{\text{der}} = \frac{\varepsilon_0(A/2)}{2a} = \frac{\varepsilon_0 A}{4a}$, coincidiendo con $\frac{1}{3} + \frac{1}{4}$ en la fórmula.`
            ],
            finalAnswer: r`a) $C_{\text{eq}} = \dfrac{\varepsilon_0 A}{a}\left(\dfrac{\kappa_1}{2\kappa_1+1} + \dfrac{\kappa_2}{2(\kappa_2+1)}\right)$ &nbsp;|&nbsp; b) $U = \dfrac{\varepsilon_0 A(\Delta V)^2}{2a}\left(\dfrac{\kappa_1}{2\kappa_1+1} + \dfrac{\kappa_2}{2(\kappa_2+1)}\right)$`
          }
        ]
      },
      {
        id: 'c2-circuitos-r',
        title: 'Corriente Eléctrica, Ley de Ohm, Potencia y Leyes de Kirchhoff',
        classes: 'Clase 13 + Apunte Circuitos · Certámenes C2',
        summary: 'Modelo microscópico de corriente, resistencia y resistividad, potencia eléctrica, asociación de resistencias y análisis de mallas/nodos (LCK y LVK).',
        theory: {
          formula: r`$$I = \frac{dq}{dt} = n|e|v_d A \qquad R = \rho\,\frac{L}{A} \qquad \Delta V = IR \qquad P = I\Delta V = I^2 R = \frac{(\Delta V)^2}{R}$$`,
          variables: [
            { sym: r`$I,\,v_d$`, desc: 'Corriente eléctrica convencional y rapidez de deriva electrónica', unit: r`$[\text{A}]$, $[\text{m/s}]$` },
            { sym: r`$R,\,\rho$`, desc: r`Resistencia eléctrica y resistividad del material ($\sigma = 1/\rho$ conductividad)`, unit: r`$[\Omega]$, $[\Omega\cdot\text{m}]$` },
            { sym: r`$P$`, desc: 'Potencia eléctrica entregada por una fuente o disipada por efecto Joule', unit: r`$[\text{W}] = [\text{J/s}]$` },
            { sym: r`$\sum I_{\text{ent}} = \sum I_{\text{sal}}$`, desc: 'Ley de Kirchhoff de Corrientes (LCK) en cada nodo (conservación de carga)', unit: r`$[\text{A}]$` },
            { sym: r`$\sum_{\text{malla}} \Delta V_j = 0$`, desc: 'Ley de Kirchhoff de Voltajes (LVK) en cada lazo cerrado (conservación de energía)', unit: r`$[\text{V}]$` }
          ],
          queEs: r`La **corriente eléctrica** es el flujo neto de carga por unidad de tiempo a través de una sección del conductor (por convención, en el sentido en que se moverían cargas positivas, opuesto al movimiento real de los electrones). La **Ley de Ohm** ($\Delta V = IR$) describe materiales óhmicos donde la resistencia $R$ es constante. Para circuitos complejos con múltiples fuentes y ramas donde no todo se reduce a serie/paralelo, las **Leyes de Kirchhoff** (LCK en nodos y LVK en mallas) permiten hallar exactamente todas las corrientes, voltajes y potencias.`,
          deDondeSale: r`En el modelo de Drude, el campo eléctrico interno acelera electrones entre colisiones logrando una velocidad media $v_d$ proporcional a $E$, lo que da la forma microscópica $\vec{J} = \sigma\vec{E}$ y al integrar produce $\Delta V = IR$. La **LCK** proviene de la **conservación de la carga** (en un nodo no se acumula carga), y la **LVK** proviene de la **conservación de la energía** (en circuitos estacionarios, el potencial es unívoco: al dar una vuelta completa se vuelve al mismo potencial).`,
          comoOcuparlo: [
            r`**Simplifica primero lo evidente:** Reduce bloques puramente en serie ($R_{\text{eq}} = \sum R_i$) o paralelo ($1/R_{\text{eq}} = \sum 1/R_i$), recordando que un **voltímetro ideal** tiene $R_V \to \infty$ (circuito abierto, no pasa corriente) y un **amperímetro ideal** tiene $R_A \to 0$ (cable ideal, sin caída de voltaje).`,
            r`**Asigna sentidos arbitrarios** a las corrientes de cada rama (si al resolver sale negativa, simplemente circula en sentido opuesto).`,
            r`**Aplica LCK** en nodos independientes para reducir el número de incógnitas desde el inicio.`,
            r`**Recorre mallas cerradas con LVK** respetando estrictamente signos:
              - Al cruzar una fuente de $-$ a $+$: $+\varepsilon$ (subida); de $+$ a $-$: $-\varepsilon$ (caída).
              - Al cruzar una resistencia **a favor** de la corriente supuesta: $-IR$; **en contra**: $+IR$.`,
            r`Calcula la potencia de una fuente como $P = \varepsilon I$ (entregada si $I$ sale del terminal $+$) y la disipada en un resistor como $P_R = I^2 R$.`
          ]
        },
        exercises: [
          {
            id: 'c2-circuitos-r-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clase 13',
            statement: r`Un alambre cilíndrico de cobre (resistividad $\rho = 1{,}7\times 10^{-8}\,\Omega\cdot\text{m}$, densidad de electrones libres $n = 8{,}5\times 10^{28}\,\text{m}^{-3}$) de longitud $L = 10\,\text{m}$ y área transversal $A = 1{,}0\,\text{mm}^2$ se conecta a una diferencia de potencial $\Delta V = 3{,}4\,\text{V}$.<br>a) Calcule la resistencia $R$, la corriente $I$ y la potencia disipada $P$.<br>b) Determine la rapidez de deriva $v_d$ de los electrones en el alambre.`,
            hint: r`¡Cuidado con el área!: $1{,}0\,\text{mm}^2 = 1{,}0\times 10^{-6}\,\text{m}^2$ (no $10^{-3}$). Luego usa $v_d = I / (n|e|A)$.`,
            steps: [
              r`**Parte a (Resistencia, corriente y potencia):** Convertimos $A = 1{,}0\,\text{mm}^2 = 1{,}0\times 10^{-6}\,\text{m}^2$:
              $$R = \rho\,\frac{L}{A} = (1{,}7\times 10^{-8})\,\frac{10}{1{,}0\times 10^{-6}} = 0{,}17\,\Omega$$
              Por la Ley de Ohm:
              $$I = \frac{\Delta V}{R} = \frac{3{,}4\,\text{V}}{0{,}17\,\Omega} = 20\,\text{A}$$
              La potencia disipada por efecto Joule es:
              $$P = I\,\Delta V = (20\,\text{A})(3{,}4\,\text{V}) = 68\,\text{W}$$`,
              r`**Parte b (Rapidez de deriva):** Despejamos $v_d$ de $I = n|e|v_d A$:
              $$v_d = \frac{I}{n|e|A} = \frac{20}{(8{,}5\times 10^{28})(1{,}6\times 10^{-19})(1{,}0\times 10^{-6})} = \frac{20}{1{,}36\times 10^4} \approx 1{,}47\times 10^{-3}\,\text{m/s} = 1{,}47\,\text{mm/s}$$
              Aunque el campo eléctrico se propaga casi a la velocidad de la luz, cada electrón se desplaza muy lentamente debido a las colisiones constantes con la red cristalina.`
            ],
            finalAnswer: r`a) $R = 0{,}17\,\Omega$, $I = 20\,\text{A}$, $P = 68\,\text{W}$ &nbsp;|&nbsp; b) $v_d \approx 1{,}47\,\text{mm/s}$`
          },
          {
            id: 'c2-circuitos-r-2',
            difficulty: 'Medio',
            source: 'Certamen 2 2025-2 · Problema 2 (UTFSM)',
            statement: r`Considere un circuito de dos mallas con un nodo izquierdo $F$ y un nodo derecho $C$:
            <ul class="list-disc pl-5 mt-1 space-y-0.5"><li><strong>Rama superior ($F \to A \to B \to C$):</strong> fuente de $75\,\text{V}$ (con $+$ hacia $A$), resistencia $R_1$ (con voltímetro $V_1$) y resistencia de $20\,\Omega$ cuyo voltímetro mide $10\,\text{V}$, con corriente $i_1$ hacia la derecha.</li><li><strong>Rama central ($F \to C$):</strong> resistencia $R_2$ cuyo voltímetro mide $90\,\text{V}$, con corriente $i_2$ hacia la derecha.</li><li><strong>Rama inferior ($C \to D \to E \to F$):</strong> resistencia $R_3$ (voltímetro $V_3$), fuente de $130\,\text{V}$ (con $+$ hacia $E$ impulsando $i_3$ hacia la izquierda/arriba hacia $F$) y resistencia de $10\,\Omega$ cuyo voltímetro mide $30\,\text{V}$.</li></ul>
            a) Calcule las corrientes $i_1$, $i_2$ e $i_3$.<br>b) Calcule las lecturas de los voltímetros $V_1$ y $V_3$.<br>c) Si se quema $R_2$ (circuito abierto en la rama central) y se sabe que $R_1 + R_3 = 13{,}3\,\Omega$, calcule la nueva potencia entregada por la fuente de $130\,\text{V}$.`,
            hint: r`Los voltímetros sobre resistencias conocidas ($20\,\Omega$ y $10\,\Omega$) te dan directamente $i_1$ e $i_3$ por Ley de Ohm. Luego LCK en el nodo $F$ entrega $i_2$, y LVK en cada malla entrega $V_1$ y $V_3$.`,
            steps: [
              r`**Parte a (Corrientes $i_1$, $i_3$ e $i_2$):** Usando Ley de Ohm en las dos resistencias de valor y voltaje conocidos:
              $$i_1 = \frac{10\,\text{V}}{20\,\Omega} = 0{,}50\,\text{A}, \qquad i_3 = \frac{30\,\text{V}}{10\,\Omega} = 3{,}0\,\text{A}$$
              Aplicando LCK en el nodo $F$ (entra $i_3$ desde la rama inferior y salen $i_1$ e $i_2$):
              $$i_3 = i_1 + i_2 \implies i_2 = 3{,}0 - 0{,}50 = 2{,}5\,\text{A}$$`,
              r`**Parte b (Voltajes $V_1$ y $V_3$ por LVK):**
              - Malla superior ($F \to A \to B \to C \to F$, subiendo por $75\,\text{V}$, cayendo en $R_1$ y $20\,\Omega$, y regresando por $R_2$ en contra de $i_2$):
              $$+75\,\text{V} - V_1 - 10\,\text{V} + 90\,\text{V} \quad\text{(¡cuidado con la polaridad de la fuente de }75\,\text{V!)}$$
              Observa la pauta oficial: la fuente de $75\,\text{V}$ se opone al potencial de $90\,\text{V}$ entre $F$ y $C$ ($V_F - V_C = 90\,\text{V}$), por lo que en la malla superior $A\to B\to C\to F\to A$:
              $$-V_1 - 10\,\text{V} + 90\,\text{V} - 75\,\text{V} = 0 \implies V_1 = 5{,}0\,\text{V}$$
              - Malla inferior ($C \to D \to E \to F \to C$):
              $$-V_3 + 130\,\text{V} - 30\,\text{V} - 90\,\text{V} = 0 \implies V_3 = 10\,\text{V}$$`,
              r`**Parte c (Al quemarse $R_2$):** Desaparece la rama central y queda una **única malla serie** con resistencia equivalente:
              $$R_{\text{eq}} = 20\,\Omega + 10\,\Omega + (R_1 + R_3) = 30 + 13{,}3 = 43{,}3\,\Omega$$
              Las dos fuentes quedan en oposición ($130\,\text{V}$ vs $75\,\text{V}$):
              $$130 - 75 - I\,R_{\text{eq}} = 0 \implies I = \frac{55\,\text{V}}{43{,}3\,\Omega} \approx 1{,}27\,\text{A}$$
              La potencia entregada por la fuente de $130\,\text{V}$ es:
              $$P_{130} = (130\,\text{V})(1{,}27\,\text{A}) \approx 165\,\text{W}$$`
            ],
            finalAnswer: r`a) $i_1 = 0{,}50\,\text{A}$, $i_2 = 2{,}5\,\text{A}$, $i_3 = 3{,}0\,\text{A}$ &nbsp;|&nbsp; b) $V_1 = 5{,}0\,\text{V}$, $V_3 = 10\,\text{V}$ &nbsp;|&nbsp; c) $P_{130} \approx 165\,\text{W}$`
          },
          {
            id: 'c2-circuitos-r-3',
            difficulty: 'Difícil',
            source: 'Certamen 2 2026-1 · Problema 2 (UTFSM)',
            statement: r`En un circuito con instrumentos ideales:
            <ul class="list-disc pl-5 mt-1 space-y-0.5"><li>Entre los terminales $a$ y $b$ se conecta una red escalera de resistencias: partiendo desde el extremo libre, $20\,\Omega \parallel 60\,\Omega$, luego en serie con $5\,\Omega$, ese conjunto en paralelo con otra rama de $60\,\Omega$ (donde hay un amperímetro ideal $A$), y finalmente todo en serie con $5\,\Omega$ hacia $b$.</li><li>La red $(a,b)$ se conecta en la malla superior izquierda con una fuente de $5\,\text{V}$ (positivo hacia $a$) y una rama central horizontal con resistencia de $10\,\Omega$ (corriente $I_3$ hacia la derecha).</li><li>En la malla inferior, debajo de la rama de $10\,\Omega$, hay una fuente de $10\,\text{V}$ (positivo a la izquierda) en serie con una resistencia desconocida $R$ sobre la cual un voltímetro ideal mide $3\,\text{V}$.</li></ul>
            a) Calcule la resistencia equivalente $R_{ab}$ del arreglo entre $a$ y $b$.<br>b) Determine el valor de la resistencia $R$.<br>c) Calcule la lectura $I_A$ del amperímetro ideal ubicado en la rama de $60\,\Omega$.`,
            svg: `<svg viewBox="0 0 360 195" class="w-full max-w-md mx-auto text-slate-700 dark:text-slate-200" aria-label="Circuito equivalente Certamen 2 2026-1">
              <rect x="45" y="25" width="270" height="75" fill="none" stroke="currentColor" stroke-width="1.5"/>
              <rect x="45" y="100" width="270" height="70" fill="none" stroke="currentColor" stroke-width="1.5"/>
              <rect x="135" y="14" width="88" height="22" rx="4" fill="#ffffff" class="dark:fill-slate-900"/><rect x="135" y="14" width="88" height="22" rx="4" fill="#0ea5e9" fill-opacity="0.2" stroke="#0ea5e9" stroke-width="1.4"/>
              <text x="143" y="29" font-size="11" font-weight="600" fill="#0ea5e9">Red ab (20Ω)</text>
              <rect x="148" y="89" width="62" height="22" rx="4" fill="#ffffff" class="dark:fill-slate-900"/><rect x="148" y="89" width="62" height="22" rx="4" fill="#f59e0b" fill-opacity="0.2" stroke="#f59e0b" stroke-width="1.4"/>
              <text x="163" y="104" font-size="11" font-weight="600" fill="#f59e0b">10 Ω</text>
              <rect x="200" y="159" width="60" height="22" rx="4" fill="#ffffff" class="dark:fill-slate-900"/><rect x="200" y="159" width="60" height="22" rx="4" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="1.4"/>
              <text x="208" y="174" font-size="11" font-weight="600" fill="#ef4444">R (3 V)</text>
              <circle cx="45" cy="62" r="13" fill="#ffffff" class="dark:fill-slate-900" stroke="#10b981" stroke-width="1.5"/>
              <text x="35" y="66" font-size="10" font-weight="700" fill="#10b981">5V</text>
              <circle cx="115" cy="170" r="13" fill="#ffffff" class="dark:fill-slate-900" stroke="#10b981" stroke-width="1.5"/>
              <text x="103" y="174" font-size="10" font-weight="700" fill="#10b981">10V</text>
              <text x="115" y="21" font-size="10" fill="currentColor">a</text>
              <text x="234" y="21" font-size="10" fill="currentColor">b</text>
              <text x="165" y="126" font-size="10" fill="#f59e0b">I₃ →</text>
              <text x="250" y="55" font-size="10" fill="#0ea5e9">← I₂</text>
              <text x="64" y="155" font-size="10" fill="#ef4444">I₁ ↑</text>
            </svg>`,
            hint: r`Reduce la red $(a,b)$ de afuera hacia adentro paso a paso (notarás que $20 \parallel 60 = 15\,\Omega$ se repite dos veces). Una vez hallado $R_{ab} = 20\,\Omega$, aplica LVK en la malla inferior primero: ¡ahí solo falta $I_3$!`,
            steps: [
              r`**Parte a (Reducción paso a paso entre $a$ y $b$):**
              1. Paralelo exterior $20\,\Omega \parallel 60\,\Omega$: $R_{1} = \dfrac{20\cdot 60}{20+60} = 15\,\Omega$.
              2. Serie con $5\,\Omega$: $R_{2} = 15 + 5 = 20\,\Omega$.
              3. Paralelo con la rama del amperímetro ($60\,\Omega$): $R_{3} = \dfrac{20\cdot 60}{20+60} = 15\,\Omega$.
              4. Serie con la última resistencia de $5\,\Omega$: $R_{ab} = 15 + 5 = 20\,\Omega$.`,
              r`**Parte b (Kirchhoff en el circuito equivalente y cálculo de $R$):**
              Definimos $I_3$ hacia la derecha por la resistencia central de $10\,\Omega$, $I_1$ saliendo de la fuente de $10\,\text{V}$ (hacia arriba) e $I_2$ entrando por la rama superior hacia el nodo izquierdo, de modo que por LCK: $I_3 = I_1 + I_2$.
              - **LVK en la malla inferior** (donde el voltímetro ya fija $I_1 R = 3\,\text{V}$):
              $$10\,\text{V} - I_3(10\,\Omega) - 3\,\text{V} = 0 \implies 10\,I_3 = 7 \implies I_3 = 0{,}70\,\text{A}$$
              - **LVK en la malla superior:**
              $$I_3(10\,\Omega) + I_2(20\,\Omega) - 5\,\text{V} = 0 \implies 7 + 20\,I_2 - 5 = 0 \implies I_2 = -0{,}10\,\text{A}$$
              (El signo menos indica que circulan $0{,}10\,\text{A}$ en sentido contrario, ingresando de $a$ hacia $b$ por la red de $20\,\Omega$).
              - **Despeje de $I_1$ y $R$:** De $I_3 = I_1 + I_2$:
              $$I_1 = I_3 - I_2 = 0{,}70 - (-0{,}10) = 0{,}80\,\text{A} \implies R = \frac{3\,\text{V}}{0{,}80\,\text{A}} = 3{,}75\,\Omega$$`,
              r`**Parte c (Lectura del amperímetro $I_A$ en la rama de $60\,\Omega$):**
              La corriente total que atraviesa la red $(a,b)$ es $|I_2| = 0{,}10\,\text{A}$. Esta pasa primero por la resistencia de $5\,\Omega$ en serie con el bloque paralelo $R_3 = (60\,\Omega \parallel 20\,\Omega) = 15\,\Omega$. Por tanto, el voltaje sobre la rama de $60\,\Omega$ es:
              $$V_{60} = |I_2|\cdot R_3 = (0{,}10\,\text{A})(15\,\Omega) = 1{,}5\,\text{V}$$
              Y por Ley de Ohm en esa rama:
              $$I_A = \frac{V_{60}}{60\,\Omega} = \frac{1{,}5\,\text{V}}{60\,\Omega} = 0{,}025\,\text{A} = 25\,\text{mA}$$`
            ],
            finalAnswer: r`a) $R_{ab} = 20\,\Omega$ &nbsp;|&nbsp; b) $R = 3{,}75\,\Omega$ &nbsp;|&nbsp; c) $I_A = 25\,\text{mA}$`
          }
        ]
      },
      {
        id: 'c2-lorentz',
        title: 'Campo Magnético y Fuerza de Lorentz sobre Cargas',
        classes: 'Clase 14 · Ayudantía 7',
        summary: 'Fuerza magnética sobre cargas puntuales en movimiento, fuerza de Lorentz, movimiento circular/helicoidal, selector de velocidades y espectrómetro de masas.',
        theory: {
          formula: r`$$\vec{F} = q\big(\vec{E} + \vec{v}\times\vec{B}\big) \qquad R = \frac{m v_\perp}{|q|B} \qquad \omega_c = \frac{|q|B}{m} \qquad v_{\text{sel}} = \frac{E}{B}$$`,
          variables: [
            { sym: r`$\vec{B}$`, desc: 'Vector campo magnético (o inducción magnética)', unit: r`$[\text{T}] = [\text{N}/(\text{A}\cdot\text{m})]$` },
            { sym: r`$\vec{F}_B = q\,\vec{v}\times\vec{B}$`, desc: r`Fuerza magnética, siempre perpendicular a $\vec{v}$ y a $\vec{B}$ ($W_B = 0$)`, unit: r`$[\text{N}]$` },
            { sym: r`$R,\,\omega_c$`, desc: r`Radio de giro (radio de ciclotrón) y frecuencia angular de giro cuando $\vec{v}\perp\vec{B}$`, unit: r`$[\text{m}]$, $[\text{rad/s}]$` },
            { sym: r`$v_{\text{sel}}$`, desc: r`Rapidez que atraviesa sin desviarse un selector de velocidades con $\vec{E}\perp\vec{B}$`, unit: r`$[\text{m/s}]$` }
          ],
          queEs: r`Un campo magnético **solo ejerce fuerza sobre cargas en movimiento** que no se desplacen paralelas a $\vec{B}$. Como $\vec{F}_B = q\vec{v}\times\vec{B}$ es siempre perpendicular a $\vec{v}$, **el campo magnético jamás realiza trabajo** ni cambia la rapidez (ni la energía cinética) de la partícula: únicamente curva su trayectoria. Si $\vec{v}\perp\vec{B}$ (campo uniforme), la trayectoria es un **círculo**; si $\vec{v}$ tiene componente paralela y perpendicular a $\vec{B}$, describe una **hélice**; si $\vec{v}\parallel\vec{B}$, sigue en **línea recta**.`,
          deDondeSale: r`La expresión de Lorentz unifica la acción eléctrica y magnética observada experimentalmente. Para $\vec{v}\perp\vec{B}$ en un campo uniforme, la Segunda Ley de Newton en la dirección radial da $|q|vB = m\frac{v^2}{R}$, de donde salen inmediatamente $R = \frac{mv}{|q|B}$ y el período $T = \frac{2\pi m}{|q|B}$ (independiente de la rapidez $v$). En un selector de velocidades, imponer $\vec{F} = \vec{0}$ conduce a $\vec{E} = -\vec{v}\times\vec{B}$.`,
          comoOcuparlo: [
            r`**Calcula el producto cruz con rigor:** Usa el determinante cartesiano o la regla cíclica ($\hat{\imath}\times\hat{\jmath}=\hat{k}$, $\hat{\jmath}\times\hat{k}=\hat{\imath}$, $\hat{k}\times\hat{\imath}=\hat{\jmath}$) y multiplica al final por el **signo de la carga $q$** (para electrones $q=-e$, el sentido se invierte).`,
            r`**Identifica el tipo de trayectoria:** Separa $\vec{v} = \vec{v}_\parallel + \vec{v}_\perp$ respecto a $\vec{B}$. Solo $v_\perp$ entra en $R = m v_\perp/(|q|B)$.`,
            r`**Problemas geométricos con placas o rendijas:** Dibuja el arco circular y ubica su centro $O_c$ (en la dirección inicial de $\vec{F}_B$ a distancia $R$ del punto de entrada); luego aplica el Teorema de Pitágoras para relacionar $R$ con las dimensiones $d$ y $l$.`,
            r`**Selector de velocidades:** Impón $\vec{E} + \vec{v}\times\vec{B} = \vec{0} \implies \vec{E} = -\vec{v}\times\vec{B}$.`
          ]
        },
        exercises: [
          {
            id: 'c2-lorentz-1',
            difficulty: 'Fácil',
            source: 'Ayudantía 7 · Problema 1 (UTFSM)',
            statement: r`Una partícula alfa ($q = +2e = +3{,}2\times 10^{-19}\,\text{C}$, $m = 6{,}7\times 10^{-27}\,\text{kg}$) entra en una región con campo magnético uniforme $\vec{B} = 0{,}50(\hat{\imath}+\hat{k})\,\text{T}$ con velocidad inicial $\vec{v}_0 = 2{,}0\times 10^6\,\hat{\imath}\,\text{m/s}$.<br>a) Calcule el vector fuerza magnética $\vec{F}_B$ en ese instante.<br>b) Determine la aceleración centrípeta instantánea $a_c$.<br>c) Encuentre el vector campo eléctrico $\vec{E}$ necesario para que la partícula continúe moviéndose en línea recta paralela al eje $+x$.`,
            hint: r`Al hacer $\hat{\imath}\times(\hat{\imath}+\hat{k})$, recuerda que $\hat{\imath}\times\hat{\imath} = \vec{0}$ y $\hat{\imath}\times\hat{k} = -\hat{\jmath}$.`,
            steps: [
              r`**Parte a (Fuerza magnética):** Aplicamos $\vec{F}_B = q\,\vec{v}_0\times\vec{B}$:
              $$\vec{v}_0\times\vec{B} = (2{,}0\times 10^6\,\hat{\imath})\times(0{,}50\,\hat{\imath} + 0{,}50\,\hat{k}) = 1{,}0\times 10^6\,(\hat{\imath}\times\hat{k}) = -1{,}0\times 10^6\,\hat{\jmath}\;\text{V/m}$$
              Multiplicando por $q = +3{,}2\times 10^{-19}\,\text{C}$:
              $$\vec{F}_B = (3{,}2\times 10^{-19})(-1{,}0\times 10^6\,\hat{\jmath}) = -3{,}2\times 10^{-13}\,\hat{\jmath}\;\text{N}$$`,
              r`**Parte b (Aceleración centrípeta):** Como $\vec{F}_B \perp \vec{v}_0$, toda la fuerza magnética es centrípeta:
              $$a_c = \frac{|\vec{F}_B|}{m} = \frac{3{,}2\times 10^{-13}\,\text{N}}{6{,}7\times 10^{-27}\,\text{kg}} \approx 4{,}78\times 10^{13}\,\text{m/s}^2$$`,
              r`**Parte c (Selector de velocidades):** Para mantener trayectoria rectilínea uniforme, la fuerza de Lorentz debe ser nula:
              $$\vec{F} = q(\vec{E} + \vec{v}_0\times\vec{B}) = \vec{0} \implies \vec{E} = -(\vec{v}_0\times\vec{B}) = +1{,}0\times 10^6\,\hat{\jmath}\;\text{N/C}$$`
            ],
            finalAnswer: r`a) $\vec{F}_B = -3{,}2\times 10^{-13}\,\hat{\jmath}\,\text{N}$ &nbsp;|&nbsp; b) $a_c \approx 4{,}78\times 10^{13}\,\text{m/s}^2$ &nbsp;|&nbsp; c) $\vec{E} = +1{,}0\times 10^6\,\hat{\jmath}\,\text{N/C}$`
          },
          {
            id: 'c2-lorentz-2',
            difficulty: 'Medio',
            source: 'Ayudantía 7 · Problema 2 (UTFSM)',
            statement: r`En un espectrómetro de masas existe un campo magnético uniforme $\vec{B} = B_0\hat{k}$ (saliente). Tres iones ingresan por la misma rendija en $(0,0)$ con idéntica velocidad $\vec{v}_0 = v_0\hat{\jmath}$ y describen semicírculos hasta impactar una placa fotográfica sobre el eje $x$: los iones $1$ y $2$ impactan en $x > 0$ con radios $R_1$ y $R_2$, mientras el ion $3$ impacta en $x < 0$ con radio $R_3$. Se sabe que $|q_2| = |q_1|/2$ y $|q_3| = 4|q_1|$.<br>a) Determine el signo de la carga de cada ion.<br>b) Calcule la razón de masas $m_1/m_3$.<br>c) Determine el vector velocidad $\vec{v}_f$ de los iones justo antes de impactar la placa.`,
            hint: r`Evalúa primero $\vec{v}_0\times\vec{B} = v_0 B_0(\hat{\jmath}\times\hat{k}) = +v_0 B_0\hat{\imath}$. Luego despeja la masa $m$ desde la ecuación del radio de ciclotrón $R = mv_0/(|q|B_0)$.`,
            steps: [
              r`**Parte a (Signo de las cargas):** En el instante de ingreso:
              $$\vec{F}_B = q(\vec{v}_0\times\vec{B}) = q(v_0\hat{\jmath})\times(B_0\hat{k}) = q v_0 B_0\,\hat{\imath}$$
              - Si $q > 0$, la fuerza apunta hacia $+\hat{\imath}$ (desvío a la derecha, $x > 0$): por tanto **$q_1 > 0$ y $q_2 > 0$**.
              - Si $q < 0$, la fuerza apunta hacia $-\hat{\imath}$ (desvío a la izquierda, $x < 0$): por tanto **$q_3 < 0$**.`,
              r`**Parte b (Razón de masas $m_1/m_3$):** Igualando fuerza magnética y fuerza centrípeta:
              $$|q|v_0 B_0 = m\,\frac{v_0^2}{R} \implies m = \frac{|q|B_0 R}{v_0}$$
              Como $B_0$ y $v_0$ son iguales para todos los iones:
              $$\frac{m_1}{m_3} = \frac{|q_1|\,R_1}{|q_3|\,R_3} = \frac{|q_1|\,R_1}{4|q_1|\,R_3} = \frac{R_1}{4R_3}$$`,
              r`**Parte c (Velocidad de impacto):** Como el campo magnético no realiza trabajo ($W_B = 0$), la rapidez $v_0$ se conserva constante durante todo el semicírculo. Al completar $180^\circ$, la dirección se invierte exactamente:
              $$\vec{v}_f = -v_0\,\hat{\jmath}$$`
            ],
            finalAnswer: r`a) $q_1, q_2 > 0$; $q_3 < 0$ &nbsp;|&nbsp; b) $\dfrac{m_1}{m_3} = \dfrac{R_1}{4R_3}$ &nbsp;|&nbsp; c) $\vec{v}_f = -v_0\,\hat{\jmath}$`
          },
          {
            id: 'c2-lorentz-3',
            difficulty: 'Difícil',
            source: 'Ayudantía 7 · Problema 3 (UTFSM)',
            statement: r`Un electrón de masa $m$ y carga $q = -e$ se lanza con velocidad horizontal $\vec{v} = v_0\,\hat{\imath}$ exactamente por el punto medio entre dos placas horizontales paralelas de longitud $l$ separadas por una distancia $d$. Entre las placas existe un campo magnético uniforme $\vec{B} = -B_0\,\hat{k}$ (entrante).<br>a) Determine hacia qué placa (superior o inferior) se desvía el electrón.<br>b) Calcule la rapidez exacta $v_0$ que debe tener el electrón para impactar justo en el borde final de dicha placa, en términos de $e, B_0, m, d$ y $l$.`,
            svg: `<svg viewBox="0 0 320 175" class="w-full max-w-sm mx-auto text-slate-700 dark:text-slate-200" aria-label="Electrón entre placas con campo magnético">
              <defs><marker id="arr-c2l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="currentColor"/></marker></defs>
              <line x1="60" y1="28" x2="260" y2="28" stroke="currentColor" stroke-width="3"/>
              <line x1="60" y1="128" x2="260" y2="128" stroke="currentColor" stroke-width="3"/>
              <text x="148" y="18" font-size="11" fill="currentColor">l</text>
              <text x="270" y="82" font-size="11" fill="currentColor">d</text>
              <text x="88" y="55" font-size="11" opacity="0.45" fill="#0ea5e9">⊗   ⊗   ⊗   ⊗   ⊗</text>
              <text x="88" y="108" font-size="11" opacity="0.45" fill="#0ea5e9">⊗   ⊗   ⊗   ⊗   ⊗</text>
              <path d="M 60 78 A 425 425 0 0 1 260 128" fill="none" stroke="#ef4444" stroke-width="2.2"/>
              <circle cx="60" cy="78" r="5" fill="#3b82f6"/>
              <line x1="60" y1="78" x2="108" y2="78" stroke="#3b82f6" stroke-width="1.6" marker-end="url(#arr-c2l)"/>
              <text x="22" y="82" font-size="11" font-weight="600" fill="#3b82f6">−e</text>
              <text x="80" y="72" font-size="10" fill="#3b82f6">v₀</text>
              <circle cx="260" cy="128" r="4" fill="#ef4444"/>
              <text x="200" y="152" font-size="10" fill="#ef4444">Impacto (l, -d/2)</text>
              <text x="15" y="45" font-size="10" fill="#0ea5e9">B = -B₀ k̂</text>
            </svg>`,
            hint: r`Dibuja el arco circular desde el punto de entrada $(0, 0)$ hasta el borde $(l, -d/2)$. El centro de la circunferencia está en $(0, -R)$, formando un triángulo rectángulo de catetos $l$ y $(R - d/2)$ e hipotenusa $R$.`,
            steps: [
              r`**Parte a (Sentido de deflexión):** Evaluamos la fuerza magnética inicial:
              $$\vec{F}_B = (-e)(v_0\,\hat{\imath})\times(-B_0\,\hat{k}) = e v_0 B_0\,(\hat{\imath}\times\hat{k}) = -e v_0 B_0\,\hat{\jmath}$$
              Como $\vec{F}_B$ apunta en $-\hat{\jmath}$, el electrón se desvía hacia la **placa inferior**.`,
              r`**Relación dinámica del radio de giro $R$:** Igualando fuerza magnética y centrípeta:
              $$e v_0 B_0 = m\,\frac{v_0^2}{R} \implies v_0 = \frac{e B_0 R}{m}$$`,
              r`**Geometría del arco circular (Pitágoras):** Ponemos el origen en el punto de ingreso del electrón (a altura $d/2$ sobre la placa inferior). Como $\vec{v}_0$ es horizontal y $\vec{F}_B$ es vertical hacia abajo, el centro de giro está en $(0, -R)$. El borde final de la placa inferior está en $(l, -d/2)$. La distancia desde el centro $(0,-R)$ hasta el punto de impacto $(l,-d/2)$ debe ser igual a $R$:
              $$l^2 + \left(R - \frac{d}{2}\right)^2 = R^2$$
              Expandiendo el binomio:
              $$l^2 + R^2 - Rd + \frac{d^2}{4} = R^2 \implies Rd = l^2 + \frac{d^2}{4} \implies R = \frac{d}{4} + \frac{l^2}{d}$$`,
              r`**Parte b (Rapidez exacta $v_0$):** Sustituimos $R$ en la ecuación dinámica:
              $$v_0 = \frac{e B_0}{m}\left(\frac{d}{4} + \frac{l^2}{d}\right)$$
              (Si $v > v_0$, el radio es mayor y el electrón logra escapar sin chocar con la placa).`
            ],
            finalAnswer: r`a) Placa inferior ($-\hat{\jmath}$) &nbsp;|&nbsp; b) $v_0 = \dfrac{e B_0}{m}\left(\dfrac{d}{4} + \dfrac{l^2}{d}\right)$`
          }
        ]
      },
      {
        id: 'c2-fuerza-corriente',
        title: 'Fuerza Magnética sobre Corrientes y Torque Magnético',
        classes: 'Clase 15 · Ayudantías 7–8',
        summary: 'Fuerza magnética sobre conductores rectos y curvos, interacción entre cables paralelos, momento dipolar magnético y torque sobre espiras.',
        theory: {
          formula: r`$$\vec{F}_B = \int I\,d\vec{l}\times\vec{B} \xrightarrow{\vec{B}\text{ unif.}} I\,\vec{L}\times\vec{B} \qquad \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d} \qquad \vec{\mu} = N I \vec{A}, \quad \vec{\tau} = \vec{\mu}\times\vec{B}$$`,
          variables: [
            { sym: r`$d\vec{l},\,\vec{L}$`, desc: r`Vector desplazamiento siguiendo el **sentido de la corriente $I$** (en $\vec{B}$ uniforme, $\vec{L}$ va directo del inicio al fin)`, unit: r`$[\text{m}]$` },
            { sym: r`$\mu_0$`, desc: r`Permeabilidad magnética del vacío ($4\pi\times 10^{-7}$)`, unit: r`$[\text{T}\cdot\text{m/A}] = [\text{H/m}]$` },
            { sym: r`$\vec{\mu} = N I \vec{A}$`, desc: r`Momento dipolar magnético de una espira de $N$ vueltas y vector área $\vec{A} = A\hat{n}$ (regla mano derecha)`, unit: r`$[\text{A}\cdot\text{m}^2]$` },
            { sym: r`$\vec{\tau}$`, desc: r`Torque magnético sobre la espira (tiende a alinear $\vec{\mu}$ con $\vec{B}$)`, unit: r`$[\text{N}\cdot\text{m}]$` }
          ],
          queEs: r`Como una corriente eléctrica es un conjunto ordenado de cargas en movimiento, un cable con corriente en un campo magnético experimenta una fuerza macroscópica. Un resultado fundamental en **campos uniformes** es que la fuerza sobre cualquier alambre curvo depende **solo del vector recto $\vec{L}_{\text{ef}}$ entre sus extremos**, por lo que la fuerza neta sobre toda **espira cerrada en $\vec{B}$ uniforme es cero**. Sin embargo, los pares de fuerzas opuestas producen un **torque $\vec{\tau} = \vec{\mu}\times\vec{B}$** (principio de los motores eléctricos DC). Además, dos cables paralelos **se atraen si sus corrientes van en igual sentido** y **se repelen si van en sentidos opuestos**.`,
          deDondeSale: r`Sumando la fuerza de Lorentz sobre todos los portadores en un segmento de largo $d\vec{l}$: $d\vec{F} = (n A\,dl\,q)\,\vec{v}_d\times\vec{B} = (n q v_d A)\,d\vec{l}\times\vec{B} = I\,d\vec{l}\times\vec{B}$. Al calcular $\vec{r}\times d\vec{F}$ alrededor del centro de una espira plana cerrada en $\vec{B}$ uniforme, se obtiene $\vec{\tau} = (NI\vec{A})\times\vec{B}$.`,
          comoOcuparlo: [
            r`**Para un tramo en $\vec{B}$ uniforme:** Traza el vector recto $\vec{L}$ desde donde **entra** la corriente hasta donde **sale**, y calcula $I\vec{L}\times\vec{B}$. Si el campo varía espacialmente, integra $\int I\,d\vec{l}\times\vec{B}$.`,
            r`**Para dos o más cables paralelos:** Usa la regla de memoria rápida para verificar signos: *corrientes paralelas (igual sentido) se atraen; antiparalelas se repelen*, pero en certamen demuestra siempre $\vec{B}_1$ y $\vec{F}_{1\to 2} = I_2\vec{L}_2\times\vec{B}_1$.`,
            r`**Para torque en espiras:** Determina $\hat{n}$ enrollando los dedos de la mano derecha en el sentido de la corriente $I$ (el pulgar indica $\vec{\mu} = NI A\hat{n}$), luego evalúa $\vec{\tau} = \vec{\mu}\times\vec{B}$. Recuerda que el equilibrio estable ocurre cuando $\vec{\mu}\parallel\vec{B}$ ($\theta = 0$).`
          ]
        },
        exercises: [
          {
            id: 'c2-fuerza-corriente-1',
            difficulty: 'Fácil',
            source: 'Ayudantía 7 · Problema 4 (UTFSM)',
            statement: r`Dos alambres conductores rectos muy largos, paralelos al eje $y$ y separados por una distancia $d = 2{,}0\,\text{mm}$, transportan corrientes $I_1 = 0{,}50\,\text{A}$ e $I_2 = 0{,}90\,\text{A}$. Se observa experimentalmente que los alambres **se atraen** entre sí.<br>a) Explique mediante producto cruz qué sentido relativo deben tener las corrientes $I_1$ e $I_2$.<br>b) Calcule la magnitud de la fuerza magnética por unidad de longitud $F/L$ que ejerce cada alambre sobre el otro.`,
            hint: r`Supón $I_1$ en $+\hat{\jmath}$ (en $x=0$); halla la dirección de $\vec{B}_1$ sobre el cable 2 (en $x=d$) por regla de la mano derecha y prueba $\vec{F}_{1\to 2} = I_2 \vec{L}_2 \times \vec{B}_1$.`,
            steps: [
              r`**Parte a (Sentido relativo de las corrientes):** Ubiquemos el alambre 1 en $x=0$ con corriente $I_1$ en $+\hat{\jmath}$, y el alambre 2 en $x = d$. Por regla de la mano derecha, el campo que genera $I_1$ sobre el alambre 2 apunta entrando a la página ($-\hat{k}$):
              $$\vec{B}_1(d) = \frac{\mu_0 I_1}{2\pi d}\,(-\hat{k})$$
              Si $I_2$ también circula en $+\hat{\jmath}$ ($\vec{L}_2 = L\hat{\jmath}$):
              $$\vec{F}_{1\to 2} = I_2(L\hat{\jmath})\times\left(-\frac{\mu_0 I_1}{2\pi d}\hat{k}\right) = -\frac{\mu_0 I_1 I_2 L}{2\pi d}\,\hat{\imath}$$
              La fuerza apunta hacia $-\hat{\imath}$ (hacia el cable 1, **atractiva**). Si fueran en sentidos opuestos, el signo cambiaría a $+\hat{\imath}$ (repulsiva). Por tanto, ambas corrientes circulan en el **mismo sentido**.`,
              r`**Parte b (Fuerza por unidad de longitud):** Evaluando con $\mu_0 = 4\pi\times 10^{-7}\,\text{T}\cdot\text{m/A}$ y $d = 2{,}0\times 10^{-3}\,\text{m}$:
              $$\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d} = \frac{(4\pi\times 10^{-7})(0{,}50)(0{,}90)}{2\pi(2{,}0\times 10^{-3})} = \frac{2\times 10^{-7}\cdot 0{,}45}{2{,}0\times 10^{-3}} = 4{,}5\times 10^{-5}\,\text{N/m}$$`
            ],
            finalAnswer: r`a) Ambas corrientes circulan en el mismo sentido &nbsp;|&nbsp; b) $F/L = 4{,}5\times 10^{-5}\,\text{N/m}$`
          },
          {
            id: 'c2-fuerza-corriente-2',
            difficulty: 'Medio',
            source: 'Ayudantía 8 · Problemas 2 y 6 (UTFSM)',
            statement: r`Una espira cerrada en el plano $xy$ está formada por un tramo recto de longitud $2R$ sobre el eje $x$ (desde $x=-R$ hasta $x=+R$) y un arco semicircular de radio $R$ en el semiplano $y \ge 0$, transportando una corriente $I$ en sentido **antihorario**.<br>a) Si existe un campo uniforme $\vec{B} = B_0\,\hat{k}$, calcule la fuerza magnética sobre el tramo recto, sobre el tramo semicircular (integrando explícitamente $I\,d\vec{l}\times\vec{B}$) y la fuerza neta.<br>b) Si ahora el campo uniforme cambia a $\vec{B}' = B_0\,\hat{\imath}$, determine el momento dipolar magnético $\vec{\mu}$ y el torque magnético $\vec{\tau}$ sobre la espira.`,
            hint: r`En el arco semicircular en sentido antihorario ($\theta$ va de $0$ a $\pi$), el vector tangente es $d\vec{l} = R\,d\theta(-\sin\theta\,\hat{\imath} + \cos\theta\,\hat{\jmath})$. Para el torque, el área del semicírculo es $\frac{1}{2}\pi R^2$.`,
            steps: [
              r`**Parte a — Tramo recto:** En sentido antihorario, la corriente va de $(-R,0)$ a $(+R,0)$, luego $\vec{L}_{\text{recto}} = 2R\,\hat{\imath}$:
              $$\vec{F}_{\text{recto}} = I(2R\,\hat{\imath})\times(B_0\,\hat{k}) = -2IRB_0\,\hat{\jmath}$$`,
              r`**Parte a — Tramo semicircular por integración:** De $\theta = 0$ a $\theta = \pi$, el elemento diferencial tangente en sentido antihorario es $d\vec{l} = R\,d\theta(-\sin\theta\,\hat{\imath} + \cos\theta\,\hat{\jmath})$. Su producto cruz con $\vec{B} = B_0\hat{k}$ es:
              $$d\vec{l}\times\vec{B} = R B_0\,d\theta\,\big(-\sin\theta(\hat{\imath}\times\hat{k}) + \cos\theta(\hat{\jmath}\times\hat{k})\big) = R B_0\,d\theta\,(\cos\theta\,\hat{\imath} + \sin\theta\,\hat{\jmath})$$
              Integrando entre $0$ y $\pi$:
              $$\vec{F}_{\text{arco}} = IRB_0\left[\left(\int_0^\pi \cos\theta\,d\theta\right)\hat{\imath} + \left(\int_0^\pi \sin\theta\,d\theta\right)\hat{\jmath}\right] = IRB_0\big(0\,\hat{\imath} + 2\,\hat{\jmath}\big) = +2IRB_0\,\hat{\jmath}$$`,
              r`**Fuerza neta:** Sumando ambos tramos:
              $$\vec{F}_{\text{neta}} = \vec{F}_{\text{recto}} + \vec{F}_{\text{arco}} = -2IRB_0\,\hat{\jmath} + 2IRB_0\,\hat{\jmath} = \vec{0}$$
              (Confirmando la propiedad general para cualquier espira cerrada en campo uniforme).`,
              r`**Parte b (Momento dipolar y torque con $\vec{B}' = B_0\,\hat{\imath}$):** Con corriente antihoraria en el plano $xy$, la regla de la mano derecha da $\hat{n} = +\hat{k}$. El área es $A = \frac{1}{2}\pi R^2$:
              $$\vec{\mu} = I A\,\hat{k} = \frac{1}{2}\pi R^2 I\,\hat{k}$$
              $$\vec{\tau} = \vec{\mu}\times\vec{B}' = \left(\frac{1}{2}\pi R^2 I\,\hat{k}\right)\times(B_0\,\hat{\imath}) = +\frac{1}{2}\pi R^2 I B_0\,\hat{\jmath}$$`
            ],
            finalAnswer: r`a) $\vec{F}_{\text{recto}} = -2IRB_0\hat{\jmath}$, $\vec{F}_{\text{arco}} = +2IRB_0\hat{\jmath}$, $\vec{F}_{\text{neta}} = \vec{0}$ &nbsp;|&nbsp; b) $\vec{\mu} = \frac{1}{2}\pi R^2 I\hat{k}$, $\vec{\tau} = \frac{1}{2}\pi R^2 I B_0\hat{\jmath}$`
          },
          {
            id: 'c2-fuerza-corriente-3',
            difficulty: 'Difícil',
            source: 'Certamen 2 2026-1 · Problema 3 (UTFSM)',
            statement: r`Un prototipo de riel magnético consta de dos cables conductores paralelos muy largos fijos en el piso (plano $xy$, paralelos al eje $y$), ubicados en $x = -a/2$ y $x = +a/2$, ambos con corriente de magnitud $I$. Sobre ellos levita un tercer conductor móvil paralelo de largo $L$, masa $m$ y corriente $I_m$, formando en el corte transversal $xz$ un triángulo equilátero de lado $a$ (el móvil está en $x=0$, $z=\frac{\sqrt{3}}{2}a$).<br>a) Si el riel izquierdo lleva corriente en dirección $-\hat{\jmath}$, encuentre el vector campo magnético $\vec{B}_1$ que genera sobre el móvil.<br>b) Determine y justifique qué sentidos deben tener las corrientes en ambos rieles y en el móvil para equilibrar el peso $mg(-\hat{k})$.<br>c) Calcule la corriente $I_m$ necesaria para mantener el móvil levitando en función de $a, m, g, \mu_0, L$ e $I$.`,
            svg: `<svg viewBox="0 0 280 185" class="w-full max-w-xs mx-auto text-slate-700 dark:text-slate-200" aria-label="Riel magnético levitando Certamen 2 2026-1">
              <defs><marker id="arr-c2f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="currentColor"/></marker></defs>
              <line x1="75" y1="150" x2="205" y2="150" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.5"/>
              <line x1="75" y1="150" x2="140" y2="55" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.5"/>
              <line x1="205" y1="150" x2="140" y2="55" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.5"/>
              <line x1="140" y1="55" x2="112" y2="16" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c2f)"/>
              <line x1="140" y1="55" x2="168" y2="16" stroke="#10b981" stroke-width="2" marker-end="url(#arr-c2f)"/>
              <line x1="140" y1="55" x2="140" y2="108" stroke="#ef4444" stroke-width="2" marker-end="url(#arr-c2f)"/>
              <circle cx="75" cy="150" r="9" fill="#0ea5e9" fill-opacity="0.25" stroke="#0ea5e9" stroke-width="1.6"/>
              <circle cx="75" cy="150" r="2.5" fill="#0ea5e9"/>
              <circle cx="205" cy="150" r="9" fill="#0ea5e9" fill-opacity="0.25" stroke="#0ea5e9" stroke-width="1.6"/>
              <circle cx="205" cy="150" r="2.5" fill="#0ea5e9"/>
              <circle cx="140" cy="55" r="9" fill="#f59e0b" fill-opacity="0.25" stroke="#f59e0b" stroke-width="1.6"/>
              <text x="135.5" y="59" font-size="11" font-weight="700" fill="#f59e0b">×</text>
              <text x="64" y="172" font-size="10" fill="#0ea5e9">I₁ (−ĵ)</text>
              <text x="193" y="172" font-size="10" fill="#0ea5e9">I₂ (−ĵ)</text>
              <text x="155" y="59" font-size="10" font-weight="600" fill="#f59e0b">Iₘ (+ĵ)</text>
              <text x="93" y="22" font-size="10" font-weight="600" fill="#10b981">F₂</text>
              <text x="172" y="22" font-size="10" font-weight="600" fill="#10b981">F₁</text>
              <text x="145" y="102" font-size="10" font-weight="600" fill="#ef4444">mg</text>
              <text x="136" y="164" font-size="10" fill="currentColor">a</text>
            </svg>`,
            hint: r`Para un alambre infinito con corriente en dirección $\hat{u}_I$ a distancia perpendicular $a$, el campo es $\vec{B} = \frac{\mu_0 I}{2\pi a}(\hat{u}_I \times \hat{\rho})$, donde $\hat{\rho}$ apunta perpendicularmente desde el cable hacia el punto de evaluación. Para repeler al móvil hacia arriba, la corriente del móvil debe oponerse a la de ambos rieles.`,
            steps: [
              r`**Parte a (Campo magnético $\vec{B}_1$ del riel izquierdo sobre el móvil):**
              El vector radial perpendicular desde el riel izquierdo $(-a/2, y, 0)$ hasta el móvil $(0, y, \frac{\sqrt{3}}{2}a)$ es:
              $$\vec{\rho}_1 = \frac{a}{2}\,\hat{\imath} + \frac{\sqrt{3}}{2}a\,\hat{k} \implies |\vec{\rho}_1| = a, \qquad \hat{\rho}_1 = \frac{1}{2}\,\hat{\imath} + \frac{\sqrt{3}}{2}\,\hat{k}$$
              Como el riel es muy largo y lleva corriente en $\hat{u}_I = -\hat{\jmath}$, el campo magnético tiene módulo $B_1 = \frac{\mu_0 I}{2\pi a}$ y dirección $\hat{u}_I \times \hat{\rho}_1$:
              $$(-\hat{\jmath})\times\left(\frac{1}{2}\,\hat{\imath} + \frac{\sqrt{3}}{2}\,\hat{k}\right) = \frac{1}{2}\,\hat{k} - \frac{\sqrt{3}}{2}\,\hat{\imath}$$
              Multiplicando por $\frac{\mu_0 I}{2\pi a}$:
              $$\vec{B}_1 = \frac{\mu_0 I}{4\pi a}\left(-\sqrt{3}\,\hat{\imath} + \hat{k}\right)$$
              *(Verificación de módulo: $|-\sqrt{3}\,\hat{\imath}+\hat{k}| = 2 \implies |\vec{B}_1| = \frac{2\mu_0 I}{4\pi a} = \frac{\mu_0 I}{2\pi a}$. ¡Exacto!)*`,
              r`**Parte b (Sentidos de corriente para levitación):**
              - Para cancelar las componentes horizontales ($\pm\hat{\imath}$) por simetría, ambos rieles deben ejercer fuerzas con simetría espejo, lo que exige que **ambos rieles lleven corriente en el mismo sentido** (por ejemplo, ambos en $-\hat{\jmath}$).
              - Para que las fuerzas magnéticas sobre el móvil sean **repulsivas** (con componente hacia $+\hat{k}$ que contrarreste al peso $-mg\hat{k}$), la corriente $I_m$ del móvil debe circular en **sentido contrario** al de los rieles (en $+\hat{\jmath}$).`,
              r`**Parte c (Equilibrio vertical y despeje de $I_m$):**
              Cada riel produce una fuerza repulsiva a lo largo del lado del triángulo equilátero (formando un ángulo de $30^\circ$ con la vertical $+\hat{k}$) de módulo:
              $$F_1 = F_2 = I_m L B = I_m L\,\frac{\mu_0 I}{2\pi a}$$
              Las componentes horizontales se anulan ($F_1\sin 30^\circ - F_2\sin 30^\circ = 0$). En el eje vertical ($\sum F_z = 0$):
              $$2 F \cos 30^\circ = mg \implies 2\left(I_m L\,\frac{\mu_0 I}{2\pi a}\right)\frac{\sqrt{3}}{2} = mg$$
              Despejando $I_m$:
              $$I_m = \frac{2\pi a m g}{\sqrt{3}\,\mu_0 L I}$$`
            ],
            finalAnswer: r`a) $\vec{B}_1 = \dfrac{\mu_0 I}{4\pi a}(-\sqrt{3}\hat{\imath}+\hat{k})$ &nbsp;|&nbsp; b) Rieles en igual sentido, móvil en sentido opuesto &nbsp;|&nbsp; c) $I_m = \dfrac{2\pi a m g}{\sqrt{3}\,\mu_0 L I}$`
          }
        ]
      },
      {
        id: 'c2-biot-savart',
        title: 'Ley de Biot-Savart y Superposición Magnética',
        classes: 'Clase 16 · Ayudantías 8–9 y Solidaria C2',
        summary: 'Cálculo del campo magnético por integración directa para segmentos rectos finitos/infinitos, arcos circulares, espiras y geometrías compuestas.',
        theory: {
          formula: r`$$\vec{B}(P) = \frac{\mu_0 I}{4\pi}\int \frac{d\vec{l}\times\hat{r}}{r^2} = \frac{\mu_0 I}{4\pi}\int \frac{d\vec{l}\times\vec{r}}{|\vec{r}|^3}$$`,
          variables: [
            { sym: r`$d\vec{l}$`, desc: r`Elemento diferencial de longitud orientado en el **sentido de la corriente $I$**`, unit: r`$[\text{m}]$` },
            { sym: r`$\vec{r} = \vec{r}_P - \vec{r}_{dl}$`, desc: r`Vector posición relativa desde el elemento de corriente $d\vec{l}$ hacia el punto $P$`, unit: r`$[\text{m}]$` },
            { sym: r`$\mu_0/(4\pi)$`, desc: r`Constante magnética ($10^{-7}$ exacto)`, unit: r`$[\text{T}\cdot\text{m/A}]$` },
            { sym: r`$B_{\text{arco}},\,B_{\text{inf}}$`, desc: r`Resultados clave: arco de ángulo $\alpha$ en su centro: $\frac{\mu_0 I\alpha}{4\pi R}$; cable infinito: $\frac{\mu_0 I}{2\pi r}$`, unit: r`$[\text{T}]$` }
          ],
          queEs: r`La **Ley de Biot-Savart** es el análogo magnético de la Ley de Coulomb para distribuciones continuas: permite calcular el campo magnético $\vec{B}$ generado por **cualquier alambre con corriente estacionaria** $I$, sin importar si tiene simetría o no (segmentos finitos, espiras cuadradas, arcos, rizos). Nota crucial: $d\vec{B}$ es siempre **perpendicular tanto a $d\vec{l}$ como a $\vec{r}$**, por lo que un tramo recto que apunta directamente hacia $P$ ($d\vec{l}\parallel\vec{r}$) aporta **cero** al campo en $P$.`,
          deDondeSale: r`Fue formulada experimentalmente por Jean-Baptiste Biot y Félix Savart (1820) tras el descubrimiento de Ørsted de que una corriente desvía una brújula. Matemáticamente es la solución integral exacta de la magnetostática ($\nabla\times\vec{B} = \mu_0\vec{J}$ con $\nabla\cdot\vec{B} = 0$) para corrientes filiformes estacionarias.`,
          comoOcuparlo: [
            r`**Descompón geometrías compuestas** en tramos simples (rectas, arcos, espiras) y aplica superposición: $\vec{B}_{\text{total}} = \sum \vec{B}_i$.`,
            r`**Descarta tramos colineales con $P$:** Si la prolongación de un segmento recto pasa por $P$, entonces $d\vec{l}\times\vec{r} = \vec{0}$ y ese tramo contribuye $0$.`,
            r`**Plantea en cartesianas fijas:** Escribe $d\vec{l}$ (siguiendo el sentido de $I$), $\vec{r} = \vec{r}_P - \vec{r}_{dl}$, evalúa el determinante $d\vec{l}\times\vec{r}$ y calcula $|\vec{r}|^3$.`,
            r`**Usa las integrales de tabla** del certamen (especialmente $\int \frac{dy}{(c^2+y^2)^{3/2}} = \frac{y}{c^2\sqrt{c^2+y^2}}$) y verifica el sentido de cada componente con la **regla de la mano derecha**.`
          ]
        },
        exercises: [
          {
            id: 'c2-biot-savart-1',
            difficulty: 'Fácil',
            source: 'Nivel Base · Clase 16',
            statement: r`Una espira circular de radio $R$ ubicada en el plano $xy$ y centrada en el origen conduce una corriente constante $I$ en sentido **antihorario**.<br>a) Usando la Ley de Biot-Savart, demuestre que el campo magnético en un punto $P(0,0,z)$ sobre su eje es $\vec{B}(z) = \dfrac{\mu_0 I R^2}{2(R^2+z^2)^{3/2}}\,\hat{k}$.<br>b) Evalúe el resultado en el centro de la espira ($z = 0$).`,
            hint: r`En polares, $d\vec{l} = R\,d\phi(-\sin\phi\,\hat{\imath} + \cos\phi\,\hat{\jmath})$ y $\vec{r} = -R\cos\phi\,\hat{\imath} - R\sin\phi\,\hat{\jmath} + z\,\hat{k}$. Calcula el producto cruz $d\vec{l}\times\vec{r}$: verás que la componente $\hat{k}$ simplifica a $R^2(\sin^2\phi+\cos^2\phi) = R^2$.`,
            steps: [
              r`**Vectores $d\vec{l}$ y $\vec{r}$:** Un elemento de la espira en ángulo $\phi \in [0,2\pi]$ está en $\vec{r}_{dl} = R\cos\phi\,\hat{\imath} + R\sin\phi\,\hat{\jmath}$, luego:
              $$d\vec{l} = R\,d\phi\,(-\sin\phi\,\hat{\imath} + \cos\phi\,\hat{\jmath}), \qquad \vec{r} = -R\cos\phi\,\hat{\imath} - R\sin\phi\,\hat{\jmath} + z\,\hat{k}$$
              El módulo es constante: $r = \sqrt{R^2 + z^2}$.`,
              r`**Producto cruz $d\vec{l}\times\vec{r}$:** Evaluando el determinante:
              $$d\vec{l}\times\vec{r} = R\,d\phi\begin{vmatrix}\hat{\imath} & \hat{\jmath} & \hat{k} \\ -\sin\phi & \cos\phi & 0 \\ -R\cos\phi & -R\sin\phi & z\end{vmatrix} = R\,d\phi\Big(z\cos\phi\,\hat{\imath} + z\sin\phi\,\hat{\jmath} + R(\sin^2\phi+\cos^2\phi)\,\hat{k}\Big)$$`,
              r`**Integración en $\phi \in [0, 2\pi]$:** Como $\int_0^{2\pi}\cos\phi\,d\phi = \int_0^{2\pi}\sin\phi\,d\phi = 0$, solo sobrevive la componente $\hat{k}$ (con $\sin^2\phi+\cos^2\phi=1$):
              $$\vec{B}(z) = \frac{\mu_0 I}{4\pi}\int_0^{2\pi} \frac{R^2\,d\phi}{(R^2+z^2)^{3/2}}\,\hat{k} = \frac{\mu_0 I R^2}{4\pi(R^2+z^2)^{3/2}}\,(2\pi)\,\hat{k} = \frac{\mu_0 I R^2}{2(R^2+z^2)^{3/2}}\,\hat{k}$$`,
              r`**Parte b (Centro de la espira, $z = 0$):**
              $$\vec{B}(0) = \frac{\mu_0 I R^2}{2R^3}\,\hat{k} = \frac{\mu_0 I}{2R}\,\hat{k}$$`
            ],
            finalAnswer: r`a) $\vec{B}(z) = \dfrac{\mu_0 I R^2}{2(R^2+z^2)^{3/2}}\,\hat{k}$ &nbsp;|&nbsp; b) $\vec{B}(0) = \dfrac{\mu_0 I}{2R}\,\hat{k}$`
          },
          {
            id: 'c2-biot-savart-2',
            difficulty: 'Medio',
            source: 'Ayudantía Solidaria C2 · Problema 4 (UTFSM)',
            statement: r`Un alambre conductor muy largo ubicado sobre el eje $x$ lleva corriente $I$ hacia $+\hat{\imath}$, y en el origen se dobla formando una espira circular completa de radio $R$ tangente al eje $x$ (en el plano $xy$, centrada en $O(0, R)$), continuando luego hacia $+\infty$ sobre el eje $x$.<br>a) Sin calcular, indique la dirección del campo magnético que produce cada tramo en el centro $O(0,R)$ si la corriente rodea la espira en sentido **antihorario**.<br>b) Calcule el vector campo magnético neto $\vec{B}_{\text{neto}}(O)$.<br>c) ¿Cómo cambia el resultado si el bucle se hubiera enrollado en sentido **horario**?`,
            hint: r`Por superposición, el arreglo equivale a un alambre recto infinito (a distancia $R$ del centro $O$) más una espira circular completa de radio $R$. Verifica el sentido de ambos aportes con la regla de la mano derecha.`,
            steps: [
              r`**Parte a (Análisis direccional por regla de la mano derecha):**
              - **Alambre recto infinito** (corriente en $+\hat{\imath}$): colocando el pulgar en $+\hat{\imath}$, en el semiplano superior ($y = R > 0$) los dedos salen de la página, es decir, $+\hat{k}$.
              - **Espira circular antihoraria**: enrollando los dedos en sentido antihorario en el plano $xy$, el pulgar también apunta saliendo de la página, $+\hat{k}$. Ambos campos **se suman constructivamente**.`,
              r`**Parte b (Superposición de ambos aportes en $O(0,R)$):**
              $$\vec{B}_{\text{recto}} = \frac{\mu_0 I}{2\pi R}\,\hat{k}, \qquad \vec{B}_{\text{espira}} = \frac{\mu_0 I}{2R}\,\hat{k}$$
              Sumando vectorialmente:
              $$\vec{B}_{\text{neto}}(O) = \left(\frac{\mu_0 I}{2\pi R} + \frac{\mu_0 I}{2R}\right)\hat{k} = \frac{\mu_0 I}{2R}\left(1 + \frac{1}{\pi}\right)\hat{k}$$`,
              r`**Parte c (Espira en sentido horario):** El campo del cable recto sigue siendo $+\frac{\mu_0 I}{2\pi R}\hat{k}$, mientras que la espira horaria genera $-\frac{\mu_0 I}{2R}\hat{k}$. Como $1 > 1/\pi$, domina la espira y el campo neto apunta entrando a la página ($-\hat{k}$):
              $$\vec{B}'_{\text{neto}}(O) = \frac{\mu_0 I}{2R}\left(\frac{1}{\pi} - 1\right)\hat{k} = -\frac{\mu_0 I}{2R}\left(1 - \frac{1}{\pi}\right)\hat{k}$$`
            ],
            finalAnswer: r`b) $\vec{B}_{\text{neto}} = \dfrac{\mu_0 I}{2R}\left(1 + \dfrac{1}{\pi}\right)\hat{k}$ &nbsp;|&nbsp; c) $\vec{B}'_{\text{neto}} = \dfrac{\mu_0 I}{2R}\left(\dfrac{1}{\pi} - 1\right)\hat{k}$`
          },
          {
            id: 'c2-biot-savart-3',
            difficulty: 'Difícil',
            source: 'Certamen 2 2025-2 · Problema 3 (UTFSM)',
            statement: r`Una corriente constante $I$ circula en sentido antihorario por una espira cuadrada de lado $a$ contenida en el plano $xy$ y centrada en el origen. Considere el segmento derecho $AB$ ubicado en $x = +a/2$, con $y \in [-a/2,\,a/2]$ (corriente en $+\hat{\jmath}$).<br>a) Calcule el vector campo magnético $\vec{B}_{AB}(z)$ que produce el segmento $AB$ en cualquier punto $(0,0,z)$ del eje $z$.<br>b) Por simetría, determine el vector campo magnético total $\vec{B}_{\text{total}}$ producido por toda la espira en $z = 3a$.<br>c) Una carga puntual $q > 0$ pasa por $(0,0,3a)$ con velocidad $\vec{v} = v_0\,\hat{k}$. Compare la fuerza instantánea $\vec{F}_{AB}$ que ejercería solo el segmento $AB$ con la fuerza total $\vec{F}_{\text{total}}$ que ejerce toda la espira.`,
            hint: r`Para el segmento $AB$, $d\vec{l} = dy\,\hat{\jmath}$ y $\vec{r} = -\frac{a}{2}\hat{\imath} - y\hat{\jmath} + z\hat{k}$. Define $c^2 = \frac{a^2}{4} + z^2$ para aplicar directamente $\int_{-a/2}^{a/2} \frac{dy}{(c^2+y^2)^{3/2}} = \frac{a}{c^2\sqrt{c^2+a^2/4}}$.`,
            steps: [
              r`**Parte a (Vectores y producto cruz para el segmento $AB$):** En $x = a/2$, tenemos $d\vec{l} = dy\,\hat{\jmath}$ y el vector hacia $(0,0,z)$ es $\vec{r} = -\frac{a}{2}\hat{\imath} - y\hat{\jmath} + z\hat{k}$, con $|\vec{r}| = \sqrt{\frac{a^2}{4} + y^2 + z^2}$. Calculamos:
              $$d\vec{l}\times\vec{r} = (dy\,\hat{\jmath})\times\left(-\frac{a}{2}\hat{\imath} - y\hat{\jmath} + z\hat{k}\right) = dy\left(z\,\hat{\imath} + \frac{a}{2}\,\hat{k}\right)$$`,
              r`**Integración de Biot-Savart para $AB$:** Sea $c^2 = \frac{a^2}{4} + z^2$. Como $z$ y $a/2$ son constantes respecto a $y$:
              $$\vec{B}_{AB}(z) = \frac{\mu_0 I}{4\pi}\left(z\,\hat{\imath} + \frac{a}{2}\,\hat{k}\right)\int_{-a/2}^{a/2} \frac{dy}{(c^2 + y^2)^{3/2}}$$
              Usando la integral de tabla $\int \frac{dy}{(c^2+y^2)^{3/2}} = \frac{y}{c^2\sqrt{c^2+y^2}}$ evaluada entre $-a/2$ y $+a/2$:
              $$\int_{-a/2}^{a/2}\frac{dy}{(c^2+y^2)^{3/2}} = \frac{a}{c^2\sqrt{c^2 + a^2/4}} = \frac{a}{\left(\frac{a^2}{4}+z^2\right)\sqrt{\frac{a^2}{2}+z^2}}$$
              Por lo tanto:
              $$\vec{B}_{AB}(z) = \frac{\mu_0 I a}{4\pi\left(\frac{a^2}{4}+z^2\right)\sqrt{\frac{a^2}{2}+z^2}}\left(z\,\hat{\imath} + \frac{a}{2}\,\hat{k}\right)$$`,
              r`**Parte b (Campo total de la espira en $z = 3a$):** Por simetría, los lados opuestos cancelan exactamente las componentes horizontales ($\hat{\imath}$ y $\hat{\jmath}$), mientras que las 4 componentes verticales $+\hat{k}$ son idénticas y se suman: $\vec{B}_{\text{total}} = 4 B_{AB,z}\,\hat{k}$. Evaluando en $z = 3a$:
              $$\frac{a^2}{4} + 9a^2 = \frac{37}{4}a^2, \qquad \sqrt{\frac{a^2}{2} + 9a^2} = \sqrt{\frac{19}{2}}\,a = \frac{\sqrt{38}}{2}\,a$$
              $$B_{AB,z}(3a) = \frac{\mu_0 I a (a/2)}{4\pi\left(\frac{37}{4}a^2\right)\left(\frac{\sqrt{38}}{2}a\right)} = \frac{\mu_0 I}{37\sqrt{38}\,\pi a}$$
              Multiplicando por 4 (y notando $\frac{4}{\sqrt{38}} = \frac{2\sqrt{2}}{\sqrt{19}}$):
              $$\vec{B}_{\text{total}}(3a) = \frac{4\mu_0 I}{37\sqrt{38}\,\pi a}\,\hat{k} = \frac{2\mu_0 I}{37\pi a}\sqrt{\frac{2}{19}}\,\hat{k}$$`,
              r`**Parte c (Comparación de fuerzas sobre $q > 0$ con $\vec{v} = v_0\hat{k}$):**
              - Solo del segmento $AB$, sobrevive el cruce con $B_{AB,x}(3a) = \frac{6\mu_0 I}{37\sqrt{38}\,\pi a}$:
              $$\vec{F}_{AB} = q(v_0\,\hat{k})\times\Big(B_{AB,x}\hat{\imath} + B_{AB,z}\hat{k}\Big) = q v_0 B_{AB,x}\,\hat{\jmath} = \frac{3\mu_0 I q v_0}{37\pi a}\sqrt{\frac{2}{19}}\,\hat{\jmath}$$
              - De **toda la espira**, $\vec{B}_{\text{total}}$ apunta puramente en $\hat{k}$, paralelo a $\vec{v} = v_0\hat{k}$, por lo tanto:
              $$\vec{F}_{\text{total}} = q(v_0\,\hat{k})\times\vec{B}_{\text{total}}(3a) = \vec{0}$$`
            ],
            finalAnswer: r`a) $\vec{B}_{AB} = \dfrac{\mu_0 I a(z\hat{\imath}+\frac{a}{2}\hat{k})}{4\pi(\frac{a^2}{4}+z^2)\sqrt{\frac{a^2}{2}+z^2}}$ &nbsp;|&nbsp; b) $\vec{B}_{\text{total}}(3a) = \dfrac{2\mu_0 I}{37\pi a}\sqrt{\dfrac{2}{19}}\hat{k}$ &nbsp;|&nbsp; c) $\vec{F}_{AB} = \dfrac{3\mu_0 I q v_0}{37\pi a}\sqrt{\dfrac{2}{19}}\hat{\jmath}$, $\vec{F}_{\text{total}} = \vec{0}$`
          }
        ]
      }
    ]
  });
})();
