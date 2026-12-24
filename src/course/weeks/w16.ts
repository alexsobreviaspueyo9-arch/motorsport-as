import type { WeekContent } from "../types";

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w16-s1",
      title: "Carga y v²",
      concept: `
Has visto el alerón y el suelo por separado. Esta semana miras el **coche entero en pista**: cuánta carga tiene en cada curva, cómo se reparte entre ejes, cómo cambia con la altura y la aerodinámica activa, y cuál es el mejor reglaje para RISE. Es el trabajo diario del **ingeniero de aerodinámica de pista** (*trackside aerodynamicist*).

## La carga en cada curva

$$F_{\\text{aero}} = k\\, v^2 \\qquad (k \\approx 2{,}8\\ \\text{N/(m/s)}^2\\ \\text{en el LC26, en curva})$$

Medida en la vuelta de referencia (canal **downforce**):

| Velocidad | Carga | Respecto al peso (7850 N) |
|---|---|---|
| 100 km/h | ~1860 N | 0,24 × |
| 150 km/h | ~4670 N | 0,59 × |
| 200 km/h | ~8730 N | 1,1 × |
| 250 km/h | ~13 640 N | 1,7 × |

## Por qué la carga vale más en curvas rápidas

El agarre lateral máximo es $\\mu (m g + k v^2)$. En la curva, eso tiene que igualar $m v^2/R$:

$$\\frac{m v^2}{R} = \\mu (m g + k v^2) \\Rightarrow v_{\\text{máx}} = \\sqrt{\\frac{\\mu g R}{1 - \\mu k R / m}}$$

<div class="example">

**Dos curvas de RISE** (μ ≈ 1,47, m = 800 kg, k = 2,8):

- **T3** (R = 18 m): $\\mu k R/m = 1{,}47 \\times 2{,}8 \\times 18 / 800 = 0{,}093$. Sin aero: $\\sqrt{1{,}47 \\times 9{,}81 \\times 18} = 16{,}1$ m/s. Con aero: $16{,}1/\\sqrt{0{,}907} = 16{,}9$ m/s. **+5 %**.
- **Curva de R = 150 m**: $\\mu k R / m = 0{,}77$. Sin aero: 46,5 m/s (167 km/h). Con aero: $46{,}5/\\sqrt{0{,}23} = 97$ m/s (349 km/h): el coche la haría a fondo.

Con este modelo, **la carga apenas importa en curvas lentas y lo es todo en las rápidas**. Por eso un circuito lento como RISE premia la poca resistencia.

</div>

## La carga no es constante

En la telemetría, $k = F/v^2$ no es fijo: baja en las rectas (de 2,8 a 1,8-2,3), porque:

1. El **modo recta** abre los alerones (próxima sesión).
2. A alta velocidad el coche **se aplasta** contra el suelo (por la propia carga): cambia la altura y, con el efecto suelo, la carga.
3. Al frenar el morro baja y al acelerar sube: el **cabeceo** cambia la altura de cada eje.
`,
      video: {
        query: "F1 downforce speed squared high speed corners vs low speed corners explained",
        why: "Busca un vídeo sobre por qué la carga aerodinámica importa sobre todo en curvas rápidas.",
        watch: ["La carga frente a la velocidad.", "Curvas lentas (mecánica) frente a rápidas (aero).", "Cómo cambia el reglaje según el circuito."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**, vuelta **A**, grupo **Balance y aero**: mira el canal **downforce** a lo largo de la vuelta.",
          "Apunta la carga en el vértice de la T3 (61 km/h), de la T4 (84 km/h) y en la T5 (~225 km/h).",
          "Divide cada carga entre v² (en m/s): ¿sale siempre parecido (~2,8)?",
          "Busca dónde baja más k = F/v²: ¿coincide con las rectas?",
        ],
      },
      checks: [
        { q: "Carga del LC26 a 180 km/h con k = 2,8:", kind: "number", answer: 7000, tol: 100, unit: "N", why: "2,8 × 50² = 7000 N: casi su peso." },
        { q: "μkR/m en una curva de 60 m (μ 1,47, k 2,8, m 800):", kind: "number", answer: 0.31, tol: 0.01, unit: "", why: "1,47 × 2,8 × 60 / 800 = 0,309." },
        { q: "¿Cuánto más rápido permite pasar la carga esa curva de 60 m?", kind: "number", answer: 20, tol: 2, unit: "%", why: "1/√(1 − 0,309) = 1,20: un 20 %." },
      ],
      quiz: [
        { q: "La carga importa más en...", options: ["Curvas lentas", "Curvas rápidas", "Igual en todas", "Rectas"], answer: 1, why: "F ∝ v²." },
        { q: "k = F/v² baja en las rectas por...", options: ["El modo recta y el aplastamiento", "El motor", "Los frenos", "Nada"], answer: 0, why: "Aero activa y altura." },
        { q: "A 200 km/h la carga del LC26 es...", options: ["0,1 × el peso", "~1,1 × el peso", "10 × el peso", "Nada"], answer: 1, why: "8730 N." },
      ],
      cards: [
        { front: "Velocidad máxima en curva con aero", back: "v = √(μgR / (1 − μkR/m))" },
        { front: "Carga del LC26", back: "k ≈ 2,8 N/(m/s)² en curva: 1860 N a 100 km/h, 13 640 N a 250 km/h." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w16-s2",
      title: "Balance aerodinámico",
      concept: `
## Qué es

El **balance aerodinámico** es la parte de la carga que va al **eje delantero**:

$$\\text{balance} = \\frac{F_{\\text{aero, del}}}{F_{\\text{aero, total}}}$$

En el LC26 de serie es el **47,3 %**. El peso está al 45,4 % delante: la aerodinámica pone un poco más de carga delante que el peso.

## Por qué importa

En curvas rápidas, el agarre viene sobre todo de la aero. Si la aero carga más un eje, ese eje tiene más agarre:

- **Balance más adelante** → menos subviraje en curvas rápidas. Si te pasas, sobreviraje: muy peligroso a 250 km/h.
- **Balance más atrás** → más estable, más subvirador.

Los pilotos quieren el coche **estable** en las curvas rápidas, así que el balance se deja un poco atrás respecto a lo que daría el coche neutro.

## Cómo se mueve el balance en el LC26

Datos del ingeniero aero:

| Cambio | Carga a 250 km/h | Resistencia | Balance delante |
|---|---|---|---|
| Base | 1352 kg | 501 kg | 47,3 % |
| Alerón delantero +10 clics | 1358 kg | 507 kg | 47,6 % |
| Alerón delantero +25 | 1367 kg | 516 kg | 48,2 % |
| Alerón trasero +10 | 1374 kg | 509 kg | 46,5 % |
| Alerón trasero −25 | 1299 kg | 480 kg | 49,4 % |
| Altura delante −8 mm | 1395 kg | 501 kg | 47,2 % |
| Altura detrás −8 mm | 1405 kg | 501 kg | 46,8 % |

Son cambios **pequeños**, como en un coche real: un ingeniero mueve el balance de medio punto en medio punto.

## El balance cambia con la velocidad y la actitud

En muchos coches el balance no es igual a 150 que a 300 km/h. Además cambia al frenar (el morro baja: más carga delante si el alerón delantero se acerca al suelo) y al acelerar. Por eso un coche puede subvirar en curvas medias y sobrevirar en las muy rápidas. Ajustar la **"migración"** del balance es uno de los trabajos más finos de un aerodinamicista.

<div class="example">

**Relación con la semana 11.** El LC26 subvira en el vértice de las curvas lentas, pero ahí la aero apenas influye. Para eso sirven las barras y los muelles (semana 12). El balance aero se ajusta mirando las **curvas rápidas**: en RISE, la T5 y los enlaces T8-13.

</div>
`,
      video: {
        query: "aerodynamic balance F1 front wing adjustment understeer high speed",
        why: "Busca un vídeo sobre el balance aerodinámico y los ajustes del alerón delantero en las paradas.",
        watch: ["Qué es el balance aerodinámico.", "Por qué se ajusta el alerón delantero en las paradas.", "La estabilidad en curvas rápidas."],
      },
      practice: {
        kind: "aero",
        steps: [
          "Abre el **Ingeniero aero**. Mueve el **Alerón delantero** de −25 a +25 y mira **Balance (carga delante)** y la carga total.",
          "Haz lo mismo con el **Alerón trasero**.",
          "Baja solo la altura delantera 8 mm, y luego solo la trasera: ¿qué hace cada una con el balance?",
          "Busca una combinación que deje el balance en 47,3 % pero con más carga total.",
        ],
      },
      checks: [
        { q: "Balance del LC26 de serie:", kind: "number", answer: 47.3, tol: 0.1, unit: "%", why: "47,3 % delante." },
        { q: "Con el alerón trasero −25 clics, el balance va a...", kind: "number", answer: 49.4, tol: 0.2, unit: "%", why: "Menos carga detrás: el reparto se va adelante." },
        { q: "Para quitar subviraje en curvas rápidas, el balance aero debe ir...", kind: "choice", options: ["Más adelante", "Más atrás"], answer: 0, why: "Más carga delante = más agarre delante." },
      ],
      quiz: [
        { q: "Balance aerodinámico es...", options: ["La carga total", "La parte de la carga en el eje delantero", "El peso", "La resistencia"], answer: 1, why: "Reparto de carga." },
        { q: "El balance aero se ajusta mirando sobre todo...", options: ["Las curvas lentas", "Las curvas rápidas", "Las rectas", "Los boxes"], answer: 1, why: "Donde la aero manda." },
        { q: "Los pilotos prefieren en curvas rápidas un coche...", options: ["Sobrevirador", "Estable (algo subvirador)", "Sin carga", "Muy bajo"], answer: 1, why: "Seguridad." },
      ],
      cards: [
        { front: "Balance aero del LC26", back: "47,3 % delante (peso: 45,4 %). Alerón del. +10: 47,6 %; tras. +10: 46,5 %." },
        { front: "Balance adelante / atrás", back: "Adelante: menos subviraje en curva rápida (riesgo de sobreviraje). Atrás: más estable." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w16-s3",
      title: "Altura y rake",
      concept: `
## La altura

Con el efecto suelo, la altura del coche es el mando aerodinámico más potente:

| Altura (delante y detrás) | Carga a 250 km/h | Resistencia | Eficiencia | Vuelta |
|---|---|---|---|---|
| 0 mm | 1352 kg | 501 kg | 2,70 | 1:34.55 |
| −8 mm | 1525 kg | 501 kg | 3,05 | 1:34.38 |
| −15 mm | 1586 kg | 501 kg | 3,17 | 1:34.39 |

De −8 a −15 mm sigue subiendo la carga, pero la vuelta **no mejora**. ¿Por qué? Recuerda la sesión 1: en RISE casi todas las curvas son lentas o medias, donde la carga extra apenas da tiempo. Y en la vida real, más abajo aparecen los roces con el suelo, el porpoising y el desgaste del tablón.

## El rake

El **rake** es la diferencia de altura entre detrás y delante (morro más bajo que la cola). Con los coches de 2014-2021, mucho rake daba un difusor "más grande" y más carga (Red Bull era famoso por ello). Con los de efecto suelo de 2022-2026, el fondo trabaja mejor **más plano** y los coches llevan poco rake.

En el LC26, bajar solo la cola 8 mm (menos rake) da 1405 kg y mueve el balance atrás (46,8 %); bajar solo el morro da 1395 kg y casi no mueve el balance (47,2 %).

## La aerodinámica activa de 2026

El reglamento de 2026 introduce alerones **móviles** delante y detrás, con dos posiciones:

- **Modo curva** (*Z-mode*): alerones cerrados, máxima carga.
- **Modo recta** (*X-mode*): alerones abiertos en las rectas señaladas, mínima resistencia.

<div class="example">

**El LC26 en la vuelta de referencia.** El coeficiente de resistencia ($F/v^2$) del canal drag:

| Zona | k resistencia | k carga |
|---|---|---|
| Curvas (modo curva) | 0,89 | ~2,8 |
| Rectas (modo recta) | 0,61 | ~2,2-2,4 |

Abre en la recta de meta (hasta unos 380 m), en la recta de la T3 a la T4 (de unos 1480 a 2100 m) y a la salida de la T14 (desde unos 5180 m). **La resistencia baja un 32 %**: es la razón por la que el LC26 llega a 313 km/h con "solo" 435 kW.

</div>

El aerodinamicista de 2026 tiene que diseñar **dos coches**: uno para curva y otro para recta, y que la transición entre ellos sea suave y segura (que el coche no pierda la cola al cerrar los alerones en la frenada).
`,
      video: {
        query: "F1 2026 active aerodynamics X-mode Z-mode explained",
        why: "Busca un vídeo sobre la aerodinámica activa del reglamento de 2026 (modo recta y modo curva).",
        watch: ["Cómo se mueven los alerones.", "Dónde se puede usar el modo recta.", "Qué cambia para los pilotos y los ingenieros."],
      },
      practice: {
        kind: "case",
        caseId: "caso-1",
        steps: [
          "Abre el **Caso 1**, vuelta **A**, grupo **Balance y aero**: mira el canal **drag** a lo largo de la vuelta.",
          "Localiza dónde da un salto hacia abajo (se abre el modo recta) y dónde vuelve a subir.",
          "Calcula k = drag/v² justo antes y justo después del salto en la recta de la T3 a la T4.",
          "Abre el **Ingeniero aero** y compara la carga y la eficiencia con −8 y −15 mm.",
        ],
      },
      checks: [
        { q: "¿Cuánto baja la resistencia con el modo recta? (k de 0,89 a 0,61)", kind: "number", answer: 31, tol: 2, unit: "%", why: "1 − 0,61/0,89 = 31,5 %." },
        { q: "¿Cuánto gana la vuelta de −8 a −15 mm?", kind: "number", answer: 0, tol: 0.02, unit: "s", why: "Nada (1:34.38 frente a 1:34.39): la carga extra no da tiempo en RISE." },
        { q: "Los coches de efecto suelo llevan...", kind: "choice", options: ["Mucho rake", "Poco rake (más planos)", "Rake negativo siempre"], answer: 1, why: "El fondo trabaja mejor plano." },
      ],
      quiz: [
        { q: "Rake es...", options: ["La altura media", "La diferencia de altura entre detrás y delante", "El ángulo del alerón", "La resistencia"], answer: 1, why: "Morro bajo, cola alta." },
        { q: "El modo recta de 2026...", options: ["Cierra los alerones", "Abre los alerones para quitar resistencia", "Sube la potencia", "Frena"], answer: 1, why: "X-mode." },
        { q: "Bajar más el coche siempre da más tiempo:", options: ["Verdadero", "Falso: llega un punto en que ya no compensa"], answer: 1, why: "−15 mm no mejora a −8 mm en RISE." },
      ],
      cards: [
        { front: "Altura en el LC26", back: "−8 mm: 1525 kg y 1:34.38 · −15 mm: 1586 kg y 1:34.39 (no compensa)." },
        { front: "Aero activa 2026", back: "Modo curva (carga) y modo recta (−32 % de resistencia en el LC26)." },
        { front: "Rake", back: "Altura trasera − delantera. Clave en 2014-2021; poco en los coches de efecto suelo." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w16-s4",
      title: "Práctica: ingeniero aero",
      concept: `
## Los paquetes de carga

El LC26 tiene tres paquetes (alerones de distinta especificación), como los equipos reales:

| Paquete | Carga a 250 km/h | Resistencia | Eficiencia | Balance | Punta | Vuelta |
|---|---|---|---|---|---|---|
| Poca carga | 1280 kg | 450 kg | **2,84** | 49,3 % | **319 km/h** | **1:34.40** |
| Equilibrado | 1352 kg | 501 kg | 2,70 | 47,3 % | 313 km/h | 1:34.55 |
| Mucha carga | 1410 kg | 531 kg | 2,66 | 46,3 % | 308 km/h | 1:34.65 |

En RISE gana el de **poca carga**: más eficiente y 6 km/h más de punta. La carga que pierde apenas importa en curvas lentas.

## Leer el efecto del reglaje en la vuelta

Cuando compares dos vueltas en el visor (poca carga frente a mucha carga), busca:

1. **Rectas**: el de poca carga va más rápido; el delta baja en cada recta.
2. **Curvas rápidas** (T5, T8-13): el de mucha carga puede pasar algo más rápido.
3. **Curvas lentas** (T3, T14): casi iguales.
4. **Frenadas**: con más carga se puede frenar más fuerte a alta velocidad.

Así sabes **dónde** se gana y se pierde, y no solo cuánto.

<div class="example">

**Combinar.** Poca carga y −8 mm a la vez: carga 1453 kg, resistencia 450 kg, eficiencia **3,23**. Es la combinación más eficiente de las básicas. ¿Será la más rápida? Lo compruebas en el reto.

</div>

## Un método de trabajo para el aero de pista

1. Elegir el **nivel de carga** (paquete) según el tipo de circuito.
2. Ajustar la **altura** para la mejor eficiencia sin tocar el suelo.
3. Ajustar el **balance** con los alerones (clics), mirando las curvas rápidas y lo que dice el piloto.
4. Comprobar en pista y en el visor **dónde** gana o pierde cada cambio.
`,
      video: {
        query: "F1 trackside aerodynamicist job explained aero rake flow vis",
        why: "Busca un vídeo sobre el trabajo de un ingeniero de aerodinámica en pista (pintura de visualización, rastrillos de sensores).",
        watch: ["Los rastrillos de sensores (aero rakes) y la pintura flow-vis.", "Cómo se comprueba en pista lo que dijo el CFD.", "Cómo se elige el paquete aero."],
      },
      practice: {
        kind: "aero",
        steps: [
          "Abre el **Ingeniero aero**. Prueba en pista el paquete **Poca carga** y después el **Mucha carga** (todo lo demás a 0).",
          "Compáralos en el visor: ¿dónde gana tiempo cada uno? Mira la velocidad en las rectas y en la T5.",
          "Prueba **Poca carga** con **−8 mm** delante y detrás. Apunta el tiempo.",
          "Escribe en tus apuntes dónde gana cada configuración y por qué.",
        ],
      },
      checks: [
        { q: "Punta del paquete de poca carga:", kind: "number", answer: 319, tol: 2, unit: "km/h", why: "319 frente a 313 (equilibrado) y 308 (mucha carga)." },
        { q: "Eficiencia de poca carga con −8 mm (1453/450):", kind: "number", answer: 3.23, tol: 0.03, unit: "", why: "La más eficiente de las básicas." },
        { q: "¿Dónde gana el paquete de mucha carga?", kind: "choice", options: ["En las rectas", "En las curvas rápidas y frenadas a alta velocidad", "En las curvas lentas"], answer: 1, why: "Donde la carga importa." },
      ],
      quiz: [
        { q: "En RISE gana el paquete...", options: ["Mucha carga", "Poca carga", "Equilibrado", "Todos igual"], answer: 1, why: "Circuito lento con rectas largas." },
        { q: "El orden del método aero de pista es...", options: ["Balance, altura, paquete", "Paquete, altura, balance, comprobar", "Cambiar todo a la vez", "Copiar al rival"], answer: 1, why: "De lo grande a lo fino." },
      ],
      cards: [
        { front: "Paquetes del LC26 en RISE", back: "Poca carga 1:34.40 (319 km/h) · equilibrado 1:34.55 · mucha carga 1:34.65." },
        { front: "Método aero de pista", back: "Nivel de carga → altura → balance → comprobar dónde gana en el visor." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w16-s5",
      title: "Reto aero: la vuelta más rápida",
      concept: `
## El reto

Encuentra el reglaje aerodinámico más rápido del LC26 en RISE (paquete, alerones y alturas). La referencia es el reglaje base: **1:34.55**.

| Medalla | Tiempo |
|---|---|
| Bronce | por debajo de 1:34.40 |
| Plata | por debajo de 1:34.30 |
| Oro | por debajo de 1:34.25 |

## Pistas

1. Empieza por lo grande: el **paquete** y la **altura**.
2. Recuerda que en RISE las curvas son lentas: la eficiencia manda más que la carga.
3. Una vez tengas lo grande, afina con los alerones. **Pocos clics cada vez.**
4. Usa el visor para ver **dónde** gana o pierde cada cambio.
5. Bajar más no siempre es mejor.

## El informe final de aerodinámica

1. **Configuración elegida** y tiempo frente a la base.
2. **Dónde gana** (rectas, curvas rápidas, frenadas) con el visor.
3. **Números aero**: carga, resistencia, eficiencia y balance frente a la base.
4. **Riesgos**: ¿qué pasaría en un circuito con curvas rápidas? ¿Y detrás de otro coche (aire sucio)? ¿Toca el suelo con el depósito lleno?

<div class="example">

**Para pensar (sin solución).** Si además pudieras cambiar el reglaje mecánico (semana 12), ¿sumarían los dos? Piensa en qué partes de la vuelta mejora cada uno: el mecánico ganaba en las salidas lentas y la T14; el aero, en las rectas. Tocan zonas distintas, así que es probable que se sumen mejor que dos cambios mecánicos entre sí.

</div>
`,
      video: {
        query: "F1 setup qualifying low drag vs downforce decision engineers",
        why: "Busca un vídeo sobre cómo deciden los equipos el reglaje aero de un fin de semana.",
        watch: ["El compromiso entre clasificación y carrera.", "Cómo influye el aire sucio en carrera.", "Por qué a veces eligen más carga de la ideal a una vuelta."],
      },
      practice: {
        kind: "aero",
        steps: [
          "Abre el **Ingeniero aero** y busca la vuelta más rápida (referencia 1:34.55).",
          "Apunta cada prueba con su hipótesis, como en la semana 12.",
          "Escribe el informe final de aerodinámica en tus apuntes.",
          "Haz el **test de la semana**.",
        ],
      },
      checks: [
        { q: "Escribe tu mejor tiempo (en segundos, ej. 94,30). El mejor encontrado es 94,22.", kind: "number", answer: 94.22, tol: 0.08, unit: "s", why: "El mejor que conocemos: poca carga y −8 mm, unos 94,22 s (oro)." },
      ],
      quiz: [
        { q: "Para el oro hay que bajar de...", options: ["1:34.55", "1:34.40", "1:34.25", "1:33.00"], answer: 2, why: "Tabla de medallas." },
        { q: "Un informe aero incluye los riesgos porque...", options: ["Es obligatorio", "Lo rápido a una vuelta puede fallar en otras condiciones", "Queda bonito", "No hace falta"], answer: 1, why: "Aire sucio, curvas rápidas, suelo." },
      ],
      cards: [{ front: "Mejor reglaje aero conocido en RISE", back: "Poca carga y −8 mm: ~1:34.22." }],
    },
  ],
  test: [
    { q: "La carga aerodinámica crece con...", options: ["v", "v²", "v³", "1/v"], answer: 1, why: "F = k·v²." },
    { q: "La carga ayuda más en...", options: ["Curvas lentas", "Curvas rápidas", "Igual", "Rectas"], answer: 1, why: "μkR/m crece con R (y con v²)." },
    { q: "Balance aero del LC26 de serie:", options: ["30 %", "47,3 %", "60 %", "50 %"], answer: 1, why: "Delante." },
    { q: "Alerón trasero +10 clics: el balance...", options: ["Va adelante", "Va atrás (46,5 %)", "Igual", "Desaparece"], answer: 1, why: "Más carga detrás." },
    { q: "De −8 a −15 mm, la vuelta del LC26...", options: ["Mejora 0,2 s", "No mejora", "Empeora 1 s", "Sale inválida"], answer: 1, why: "1:34.38 frente a 1:34.39." },
    { q: "El modo recta del LC26 quita...", options: ["~10 % de resistencia", "~32 % de resistencia", "Toda la resistencia", "Nada"], answer: 1, why: "0,89 → 0,61." },
    { q: "Rake es...", options: ["Altura trasera − delantera", "El ángulo del alerón", "La carga total", "La resistencia"], answer: 0, why: "Morro abajo." },
    { q: "El paquete más rápido en RISE es...", options: ["Mucha carga", "Poca carga", "Equilibrado", "Sin alerones"], answer: 1, why: "1:34.40." },
    { q: "Eficiencia del paquete de poca carga:", options: ["2,84", "1,0", "5", "2,0"], answer: 0, why: "1280/450." },
    { q: "Método aero de pista:", options: ["Paquete → altura → balance → comprobar", "Balance → paquete", "Aleatorio", "Solo alerones"], answer: 0, why: "De lo grande a lo fino." },
  ],
};

export default content;
