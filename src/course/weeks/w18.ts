import type { WeekContent } from "../types";

const FIG_ORG = `<figure><svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" font-size="11">
<g fill="#2a2d35" stroke="#6d7079">
<rect x="250" y="10" width="140" height="30" rx="6"/>
<rect x="40" y="70" width="150" height="30" rx="6"/><rect x="245" y="70" width="150" height="30" rx="6"/><rect x="450" y="70" width="150" height="30" rx="6"/>
<rect x="10" y="130" width="100" height="28" rx="6"/><rect x="120" y="130" width="100" height="28" rx="6"/>
<rect x="230" y="130" width="85" height="28" rx="6"/><rect x="325" y="130" width="85" height="28" rx="6"/>
<rect x="420" y="130" width="100" height="28" rx="6"/><rect x="530" y="130" width="100" height="28" rx="6"/>
<rect x="10" y="190" width="100" height="28" rx="6"/><rect x="120" y="190" width="100" height="28" rx="6"/>
<rect x="420" y="190" width="100" height="28" rx="6"/><rect x="530" y="190" width="100" height="28" rx="6"/>
</g>
<g stroke="#3a3e48"><line x1="320" y1="40" x2="115" y2="70"/><line x1="320" y1="40" x2="320" y2="70"/><line x1="320" y1="40" x2="525" y2="70"/>
<line x1="115" y1="100" x2="60" y2="130"/><line x1="115" y1="100" x2="170" y2="130"/><line x1="320" y1="100" x2="272" y2="130"/><line x1="320" y1="100" x2="367" y2="130"/>
<line x1="525" y1="100" x2="470" y2="130"/><line x1="525" y1="100" x2="580" y2="130"/><line x1="60" y1="158" x2="60" y2="190"/><line x1="170" y1="158" x2="170" y2="190"/>
<line x1="470" y1="158" x2="470" y2="190"/><line x1="580" y1="158" x2="580" y2="190"/></g>
<g fill="#e8e9ec" text-anchor="middle">
<text x="320" y="29">Jefe de equipo</text>
<text x="115" y="89">Director técnico</text><text x="320" y="89">Operaciones</text><text x="525" y="89">Dir. de ingeniería de pista</text>
<text x="60" y="148">Aerodinámica</text><text x="170" y="148">Diseño</text>
<text x="272" y="148">Fabricación</text><text x="367" y="148">Logística</text>
<text x="470" y="148">Rendimiento</text><text x="580" y="148">Ingenieros de pista</text>
<text x="60" y="208">CFD y túnel</text><text x="170" y="208">Simulación</text>
<text x="470" y="208">Datos y sistemas</text><text x="580" y="208">Estrategia</text>
</g>
<text x="320" y="245" fill="#9a9ca5" text-anchor="middle">Cada equipo lo organiza a su manera. Los project managers cruzan técnica, fabricación y operaciones.</text>
</svg><figcaption>Organigrama simplificado de un equipo de F1 (en 2026, entre 800 y más de 1500 personas).</figcaption></figure>`;

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w18-s1",
      title: "Organigrama de un equipo de carreras",
      concept: `
Esta semana no hay fórmulas de física: hay **organización**. Es la semana más directamente útil para tu objetivo profesional (project manager, ingeniero de telemetría o de aerodinámica). Vas a ver cómo se organiza un equipo, quién hace qué, cómo fluye la información y dónde encaja cada uno de esos puestos.

${FIG_ORG}

## Las dos mitades de un equipo

1. **La fábrica** (la mayoría de la gente): diseña, simula, prueba y fabrica el coche. Aerodinámica (CFD y túnel), diseño (CAD de cada pieza), estructuras y materiales compuestos, fabricación, calidad, simulación (incluido el simulador con piloto, *driver-in-the-loop*), electrónica y software.
2. **El equipo de carrera** (unas 60-80 personas en cada Gran Premio, con límite reglamentario para algunos puestos): ingenieros de pista, mecánicos, estrategas, ingenieros de neumáticos y de unidad de potencia, logística.

Y entre las dos, la **sala de operaciones** (*mission control* o *race support room*) en la fábrica: decenas de ingenieros que analizan los datos en directo durante cada sesión y mandan recomendaciones al circuito.

## Los puestos clave

| Puesto | Qué hace |
|---|---|
| **Jefe de equipo** (*team principal*) | Dirige todo: deportivo, técnico y comercial. Habla con la FIA y los patrocinadores. |
| **Director técnico** | Responsable del diseño del coche. Decide la filosofía y las prioridades técnicas. |
| **Jefe de aerodinámica** | Dirige a los aerodinamicistas (CFD, túnel, pista). |
| **Director de ingeniería de pista** | Coordina a los ingenieros en el circuito. |
| **Ingeniero de pista** (*race engineer*) | La voz del piloto. Decide el reglaje con él. |
| **Ingeniero de rendimiento** | Analiza los datos y propone cómo ir más rápido. |
| **Ingeniero de datos / sistemas** | Sensores, telemetría, software de adquisición, fiabilidad. |
| **Estratega** | Neumáticos, paradas, combustible, carrera. |
| **Project manager** | Plazos, piezas, recursos y coordinación entre departamentos. |

## Las restricciones que lo cambian todo

- **Límite de gasto** (*cost cap*): desde 2021 cada equipo tiene un presupuesto máximo para el coche (en 2026, unos 215 millones de dólares, con más partidas incluidas que antes). Gastar más tiene sanciones deportivas. Hacer las cosas **eficientemente** es tan importante como hacerlas bien: un trabajo de project manager.
- **Restricciones de ensayos aerodinámicos**: horas de túnel y de CFD limitadas, con más tiempo para los equipos peor clasificados. Cada experimento cuenta.
`,
      video: {
        query: "how an F1 team is structured departments explained",
        why: "Busca un vídeo sobre la organización de un equipo de F1 (departamentos, cuánta gente, fábrica frente a circuito).",
        watch: ["Cuánta gente trabaja en un equipo y dónde.", "Qué hace la sala de operaciones de la fábrica.", "Cómo afecta el límite de gasto."],
      },
      practice: {
        kind: "none",
        steps: [
          "Dibuja en tus apuntes el organigrama de un equipo con los puestos de la tabla.",
          "Marca dónde estarías tú en cada uno de tus tres objetivos (PM, telemetría, aerodinámica) y con qué departamentos hablarías cada día.",
          "Busca en LinkedIn o en la web de un equipo una oferta real de cada uno de esos tres puestos y apunta qué piden.",
        ],
      },
      checks: [
        { q: "¿Quién es la voz del piloto en el equipo?", kind: "choice", options: ["El jefe de equipo", "El ingeniero de pista", "El estratega"], answer: 1, why: "Race engineer." },
        { q: "¿Qué restricción hace que la eficiencia en el gasto sea clave?", kind: "choice", options: ["El límite de gasto (cost cap)", "El número de pilotos", "El calendario"], answer: 0, why: "Presupuesto máximo con sanciones." },
      ],
      quiz: [
        { q: "La mayor parte de la gente de un equipo trabaja en...", options: ["El circuito", "La fábrica", "Las oficinas comerciales", "La FIA"], answer: 1, why: "Diseño, fabricación, simulación." },
        { q: "La sala de operaciones de la fábrica...", options: ["Fabrica piezas", "Analiza datos en directo durante las sesiones", "Vende entradas", "Hace la logística"], answer: 1, why: "Race support room." },
        { q: "Las horas de túnel de viento...", options: ["Son ilimitadas", "Están limitadas, con más para los peor clasificados", "Las decide el piloto", "No existen"], answer: 1, why: "Restricciones aero." },
      ],
      cards: [
        { front: "Las dos mitades de un equipo", back: "Fábrica (diseño, aero, fabricación, simulación) y equipo de carrera; unidas por la sala de operaciones." },
        { front: "Límite de gasto", back: "Presupuesto máximo por equipo (2026: ~215 M$). Eficiencia = rendimiento." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w18-s2",
      title: "El ingeniero de telemetría y el de rendimiento",
      concept: `
Llevas 17 semanas haciendo el trabajo de estos dos puestos. Hoy ves cómo es de verdad.

## El ingeniero de datos (telemetría, sistemas)

Su trabajo es que **los datos existan y sean fiables**:

- Configurar la adquisición: qué canales, a qué frecuencia (Nyquist, semana 1), qué sensores.
- Comprobar los sensores antes de cada salida (calibraciones, canales muertos o con ruido).
- Vigilar en directo la **fiabilidad**: temperaturas, presiones, alarmas. Muchas retiradas se evitan aquí ("box, box: problema de presión de aceite").
- Mantener las herramientas: software de análisis, matemáticas de canales (*math channels*), plantillas.

Herramientas típicas: el software de adquisición del fabricante de la electrónica (en F1, McLaren Applied/ATLAS es el estándar de la electrónica común), MoTeC o Pi Toolbox en otras categorías, y mucho **Python** para análisis propios.

## El ingeniero de rendimiento

Usa esos datos para **ir más rápido**:

- Comparar vueltas y pilotos (delta, minisectores, semana 7).
- Proponer cambios de reglaje y medir su efecto (semana 12).
- Mantener el modelo del coche y del neumático (semanas 9-10) y correlacionar simulación y pista.
- Preparar el fin de semana con el simulador.

## Un día típico en un Gran Premio

| Hora | Ingeniero de datos | Ingeniero de rendimiento |
|---|---|---|
| Antes de la sesión | Comprobación de sensores y alarmas | Plan de pruebas (qué se prueba en cada salida) |
| Durante | Vigilar fiabilidad, avisar de problemas | Comparar vueltas, preparar el siguiente cambio |
| Entre salidas | Descargar y revisar datos | Proponer cambios al ingeniero de pista |
| Después | Informe de fiabilidad | Debrief, informe de rendimiento, plan para mañana |

<div class="example">

**Qué te piden en una oferta real** (resumen típico):

- Grado en ingeniería (mecánica, industrial, aeronáutica, electrónica).
- Dinámica vehicular y análisis de datos.
- **Python o MATLAB**, y a veces SQL.
- Experiencia con software de telemetría (MoTeC, ATLAS, Pi Toolbox) o en Formula Student.
- Comunicación: explicar datos a pilotos y a ingenieros de otras áreas.

Lo que has hecho en este curso (leer trazas, delta, balance, mecánica, estrategia, laboratorio con simulador) es exactamente ese temario. Un **proyecto personal con datos** (como este laboratorio) es una de las mejores cosas para enseñar en una entrevista.

</div>
`,
      video: {
        query: "F1 data engineer performance engineer job day in the life",
        why: "Busca un vídeo de un día de trabajo de un ingeniero de datos o de rendimiento en F1 (muchos equipos tienen series sobre sus puestos).",
        watch: ["Qué software usan.", "Cómo se reparten el trabajo con el ingeniero de pista.", "Qué consejos dan para entrar."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Imagina que eres el ingeniero de rendimiento del piloto alumno en el **Caso 2**. Abre el caso y prepara un informe de una página: dónde pierde, por qué, qué propones.",
          "Ahora haz de ingeniero de datos: revisa los canales de la vuelta A y apunta si alguno parece raro o con ruido.",
          "Escribe en tus apuntes qué parte de cada trabajo te gusta más.",
        ],
      },
      checks: [
        { q: "¿Quién vigila la fiabilidad en directo (temperaturas, presiones)?", kind: "choice", options: ["El estratega", "El ingeniero de datos / sistemas", "El jefe de equipo"], answer: 1, why: "Que los datos existan y el coche aguante." },
        { q: "El lenguaje de programación más pedido en estos puestos es...", kind: "choice", options: ["Python (o MATLAB)", "COBOL", "Ninguno"], answer: 0, why: "Análisis de datos." },
      ],
      quiz: [
        { q: "El ingeniero de rendimiento...", options: ["Fabrica piezas", "Usa los datos para ir más rápido", "Lleva la logística", "Conduce"], answer: 1, why: "Rendimiento." },
        { q: "Un math channel es...", options: ["Un canal de televisión", "Un canal calculado a partir de otros", "Un sensor", "Una radio"], answer: 1, why: "Ej.: δ − L/R." },
      ],
      cards: [
        { front: "Ingeniero de datos", back: "Adquisición, sensores, fiabilidad en directo, herramientas (ATLAS, MoTeC, Python)." },
        { front: "Ingeniero de rendimiento", back: "Comparar vueltas, proponer reglajes, modelos, correlación, simulador." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w18-s3",
      title: "El aerodinamicista: del CFD a la pista",
      concept: `
## El ciclo de una pieza aerodinámica

1. **Idea**: un concepto nuevo (por ejemplo, una forma distinta del borde del fondo).
2. **CFD** (*computational fluid dynamics*): simulación por ordenador. Cientos de variantes, cada una con horas de cálculo. Limitado por el reglamento.
3. **Túnel de viento**: las mejores variantes se fabrican en un modelo a escala (60 %) y se prueban. También limitado.
4. **Diseño**: la pieza real en CAD, con estructura, peso, fabricación.
5. **Fabricación**: moldes y fibra de carbono. De semanas a meses.
6. **Pista**: se prueba con sensores (rastrillos de presión, *aero rakes*), pintura de visualización (*flow-vis*) y comparación con el CFD.
7. **Correlación**: si la pista no da lo que prometía el CFD, hay que entender por qué (semana 15).

## Los puestos

- **Aerodinamicista de CFD**: prepara mallas, lanza simulaciones, analiza resultados.
- **Aerodinamicista de túnel**: diseña y ejecuta los ensayos en el túnel.
- **Aerodinamicista de desarrollo**: propone las formas nuevas; trabaja con CFD y túnel.
- **Aerodinamicista de pista** (*trackside*): lleva el paquete aero al circuito, decide el nivel de carga y los ajustes, y mide la correlación.

## Las métricas que usan

- **Puntos de carga** y **% de resistencia** (semana 15).
- **Balance** y su migración con la velocidad y la altura (semana 16).
- **Sensibilidad a la altura** y al cabeceo (*ride-height maps*).
- **Equivalencia en tiempo**: cuánto vale cada punto en cada circuito.

<div class="example">

**Lo que has hecho tú, en pequeño.** El túnel 2D (barridos de ángulo, flaps, suelo) es el paso 3 a escala de juguete; el ingeniero aero (paquetes, alturas, balance, vuelta en pista) es el paso 6. Y cuando viste que a Reynolds 2400 el efecto suelo salía al revés a ángulos bajos, hiciste el paso 7: entender los límites de tu herramienta. En una entrevista para aerodinámica, contar esto con números es oro.

</div>

## Qué piden las ofertas

Grado o máster en aeronáutica o mecánica, mecánica de fluidos sólida, experiencia con un código CFD (STAR-CCM+, Fluent, OpenFOAM), Python para automatizar y analizar, y a menudo Formula Student o un proyecto propio de aerodinámica.
`,
      video: {
        query: "F1 aerodynamicist CFD wind tunnel career explained",
        why: "Busca un vídeo sobre el trabajo de un aerodinamicista de F1 (CFD, túnel, correlación).",
        watch: ["Cuánto tarda una pieza de la idea a la pista.", "Cómo se usan el CFD y el túnel juntos.", "Qué formación tienen."],
      },
      practice: {
        kind: "none",
        steps: [
          "Escribe en tus apuntes el ciclo de una pieza aerodinámica (siete pasos) y, al lado, qué herramienta del curso corresponde a cada paso.",
          "Prepara un resumen de 5 frases de tus experimentos aero (túnel y LC26) como lo contarías en una entrevista: problema, método, resultado, limitaciones.",
        ],
      },
      checks: [
        { q: "¿A qué escala se suelen probar los modelos en el túnel de F1?", kind: "number", answer: 60, tol: 0, unit: "%", why: "El reglamento limita el modelo al 60 %." },
        { q: "¿Qué paso compara la pista con el CFD y el túnel?", kind: "choice", options: ["Diseño", "Correlación", "Fabricación"], answer: 1, why: "Correlación." },
      ],
      quiz: [
        { q: "El aerodinamicista de pista...", options: ["Solo hace CFD", "Lleva el paquete al circuito y mide la correlación", "Fabrica alerones", "Conduce"], answer: 1, why: "Trackside." },
        { q: "Flow-vis es...", options: ["Un software", "Pintura que muestra cómo corre el aire sobre la pieza", "Un neumático", "Una estrategia"], answer: 1, why: "Visualización." },
      ],
      cards: [
        { front: "Ciclo de una pieza aero", back: "Idea → CFD → túnel (60 %) → diseño → fabricación → pista → correlación." },
        { front: "Puestos de aerodinámica", back: "CFD · túnel · desarrollo · pista (trackside)." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w18-s4",
      title: "El project manager: plazos, piezas y presupuesto",
      concept: `
Como ingeniero industrial, este es probablemente el puesto donde tu formación encaja más directamente. En un equipo de carreras hay project managers de **mejoras del coche** (*upgrades*), del **coche nuevo** de cada temporada, de **instalaciones** (un túnel o un simulador nuevos) y de **proyectos con socios**.

## El problema

Una mejora aerodinámica para un Gran Premio implica: aerodinámica (diseño de la forma), diseño (CAD), estructuras (cálculo), compras (material), fabricación (moldes, laminado, curado, mecanizado), calidad (inspección), logística (llevarla al circuito) y el equipo de pista (montarla y probarla). Si una pieza llega tarde, la mejora no corre. Si se fabrican de más, se gasta presupuesto del límite.

## Las herramientas de siempre, aplicadas

**1. Desglose del trabajo (WBS) y diagrama de Gantt**: todas las tareas, con su duración y sus dependencias.

**2. Camino crítico**: la cadena más larga de tareas dependientes. Cualquier retraso en ella retrasa la entrega.

<div class="example">

**Un fondo nuevo para la carrera 6** (en días laborables):

| Tarea | Duración | Depende de |
|---|---|---|
| A. Diseño aero final | 10 | — |
| B. CAD de la pieza | 6 | A |
| C. Cálculo estructural | 4 | B |
| D. Moldes | 8 | B |
| E. Laminado y curado | 5 | C, D |
| F. Inspección y pruebas | 3 | E |
| G. Envío al circuito | 4 | F |

Caminos: A-B-C-E-F-G = 10+6+4+5+3+4 = 32 días; A-B-D-E-F-G = 10+6+8+5+3+4 = **36 días**. El camino crítico pasa por los **moldes**. El cálculo estructural tiene 4 días de holgura. Si faltan 34 días para la carrera, hay que acortar los moldes (otro proveedor, horas extra) o aceptar llegar a la carrera 7.

</div>

**3. Valor ganado** (*earned value*): para saber si un proyecto va bien de tiempo y de dinero:

$$CPI = \\frac{EV}{AC} \\qquad SPI = \\frac{EV}{PV}$$

- $EV$: valor del trabajo hecho (según el presupuesto). $AC$: lo que ha costado de verdad. $PV$: lo que se tenía que haber hecho a esta fecha.
- $CPI < 1$: se gasta más de lo previsto. $SPI < 1$: se va con retraso.

**4. Riesgos**: un registro con probabilidad × impacto y un plan para cada uno (por ejemplo, "fallo de inspección de la primera pieza: fabricar una de repuesto en paralelo").

## La decisión más típica: ¿merece la pena esta mejora?

Coste (horas de túnel, CFD, fabricación, dinero del límite de gasto) frente a ganancia (décimas por vuelta × carreras que quedan). Es la cuenta de "puntos de carga" de la semana 15, puesta en dinero y plazos. Un buen PM de carreras entiende la ingeniería lo suficiente para hacer esa cuenta con los técnicos.
`,
      video: {
        query: "F1 project manager role upgrade development cycle explained",
        why: "Busca un vídeo o artículo sobre cómo se gestionan las mejoras del coche en un equipo de F1 (de la idea a la pista en pocas semanas).",
        watch: ["Cuánto tarda una mejora de la idea a la pista.", "Quién decide qué se fabrica.", "Cómo afecta el límite de gasto a la planificación."],
      },
      practice: {
        kind: "none",
        steps: [
          "Copia la tabla del fondo nuevo y dibuja el diagrama de Gantt en tus apuntes.",
          "Calcula la holgura de cada tarea.",
          "Si los moldes se pueden hacer en 5 días pagando un 40 % más, ¿qué camino es ahora el crítico y cuántos días dura el proyecto?",
          "Un proyecto lleva EV = 80 k€, AC = 100 k€ y PV = 90 k€: calcula CPI y SPI e interprétalos.",
        ],
      },
      checks: [
        { q: "Duración del proyecto del fondo (camino crítico):", kind: "number", answer: 36, tol: 0, unit: "días", why: "A-B-D-E-F-G." },
        { q: "Si los moldes bajan a 5 días, ¿cuánto dura el proyecto?", kind: "number", answer: 33, tol: 0, unit: "días", hint: "Calcula de nuevo los dos caminos.", why: "Por los moldes: 10+6+5+5+3+4 = 33; por el cálculo: 32. Sigue mandando el camino de los moldes, pero ahora con solo 1 día de margen sobre el otro." },
        { q: "CPI con EV = 80 y AC = 100:", kind: "number", answer: 0.8, tol: 0.01, unit: "", why: "80/100: se gasta un 25 % más de lo previsto por el trabajo hecho." },
        { q: "SPI con EV = 80 y PV = 90:", kind: "number", answer: 0.89, tol: 0.01, unit: "", why: "80/90: va con retraso." },
      ],
      quiz: [
        { q: "El camino crítico es...", options: ["La tarea más cara", "La cadena más larga de tareas dependientes", "La primera tarea", "La más fácil"], answer: 1, why: "Determina la duración." },
        { q: "CPI < 1 significa...", options: ["Se va adelantado", "Se gasta más de lo previsto", "Todo perfecto", "Se gasta menos"], answer: 1, why: "EV/AC." },
        { q: "Un PM de carreras decide si una mejora merece la pena comparando...", options: ["Colores", "Coste (dinero, horas, plazos) frente a ganancia en tiempo de vuelta", "Solo el precio", "Nada"], answer: 1, why: "Coste-beneficio." },
      ],
      cards: [
        { front: "Camino crítico", back: "La cadena más larga de tareas dependientes: su duración es la del proyecto." },
        { front: "Valor ganado", back: "CPI = EV/AC (coste) · SPI = EV/PV (plazo). < 1 = mal." },
        { front: "PM en un equipo", back: "Mejoras, coche nuevo, instalaciones. Plazos, piezas, presupuesto (límite de gasto) y riesgos." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w18-s5",
      title: "Un fin de semana de carreras, hora a hora",
      concept: `
Para cerrar la semana, un fin de semana de F1 visto desde dentro, con lo que hace cada uno de los puestos que te interesan.

## Antes (semanas antes)

- **Fábrica**: simulaciones del circuito, elección del nivel de carga, mejoras que llegan (PM: ¿están a tiempo?).
- **Simulador**: el piloto de pruebas y el titular preparan el reglaje.
- **Logística**: el material sale en barco o avión semanas antes.

## Jueves

Montaje del garaje, comprobaciones técnicas de la FIA, reunión de ingenieros: **plan de pruebas** para los libres (qué se prueba en cada salida, qué compuestos, cuántas vueltas). Rueda de prensa de los pilotos.

## Viernes: entrenamientos libres

- **Libres 1**: comprobar sistemas, probar las mejoras (aero de pista con rastrillos y *flow-vis*), primeras referencias de reglaje.
- **Libres 2**: simulación de clasificación (poco combustible, blandos) y **tandas largas** (mucho combustible): la sesión clave para la estrategia (semana 10).
- **Noche**: debrief largo, análisis de datos en la fábrica, decisiones de reglaje para el sábado.

## Sábado

- **Libres 3**: últimos ajustes con el reglaje de clasificación.
- **Clasificación**: el ingeniero de pista y el piloto preparan cada intento (temperatura de neumáticos, tráfico, energía de la batería).
- **Después**: el coche entra en **parque cerrado**: casi no se puede tocar el reglaje hasta la carrera. La estrategia se cierra con los datos de las tandas largas.

## Domingo: carrera

- **Estrategas**: modelo de carrera actualizado cada vuelta, decisiones de paradas, coches de seguridad.
- **Ingeniero de pista**: radio con el piloto (mensajes cortos), gestión de neumáticos, energía y combustible.
- **Ingenieros de datos**: fiabilidad en directo.
- **Fábrica**: la sala de operaciones apoya cada decisión.

## Después

Debrief, informes, envío de piezas a la fábrica para revisar, y **la siguiente carrera** empieza a prepararse. Con 24 carreras al año, el ritmo es enorme: la **organización** (y los PM) son tan importantes como la velocidad.

<div class="example">

**Tu plan de carrera profesional, en forma de ingeniero.** Objetivo (puesto), requisitos (lo que piden las ofertas), estado actual (lo que ya sabes tras este curso), huecos (lo que falta: por ejemplo, Python avanzado, CFD, Formula Student), plan (cursos, proyectos, contactos) y plazos. Es un proyecto como cualquier otro.

</div>
`,
      video: {
        query: "F1 race weekend behind the scenes engineers garage timeline",
        why: "Busca un vídeo «detrás de las cámaras» de un fin de semana de F1 desde el garaje o la sala de ingenieros.",
        watch: ["Cuánta gente hay en el garaje y qué hace.", "Cómo se preparan las sesiones.", "Qué pasa en la fábrica durante la carrera."],
      },
      practice: {
        kind: "none",
        steps: [
          "Escribe el plan de pruebas de un viernes para el LC26 en RISE: qué probarías en Libres 1 y en Libres 2, con lo aprendido en las semanas 10-17.",
          "Escribe tu plan de carrera profesional (objetivo, requisitos, estado actual, huecos, plan, plazos).",
          "Haz el **test de la semana**.",
        ],
      },
      checks: [
        { q: "¿En qué sesión se hacen las tandas largas clave para la estrategia?", kind: "choice", options: ["Libres 1", "Libres 2", "Clasificación"], answer: 1, why: "Libres 2: simulación de carrera." },
        { q: "Después de la clasificación, el coche entra en...", kind: "choice", options: ["El túnel", "Parque cerrado: casi no se puede cambiar el reglaje", "La fábrica"], answer: 1, why: "Regla de parque cerrado." },
      ],
      quiz: [
        { q: "El plan de pruebas se decide...", options: ["Durante la carrera", "Antes de los libres (jueves)", "Después de la temporada", "No existe"], answer: 1, why: "Reunión del jueves." },
        { q: "En carrera, la fábrica...", options: ["Está cerrada", "Apoya desde la sala de operaciones", "Fabrica el coche", "Vende entradas"], answer: 1, why: "Mission control." },
      ],
      cards: [
        { front: "Fin de semana de F1", back: "Jueves: plan · Viernes: libres (mejoras, tandas largas) · Sábado: clasificación + parque cerrado · Domingo: carrera." },
      ],
    },
  ],
  test: [
    { q: "La mayor parte de un equipo trabaja en...", options: ["El circuito", "La fábrica", "La FIA", "Marketing"], answer: 1, why: "Diseño, aero, fabricación." },
    { q: "El ingeniero de pista es...", options: ["El jefe de equipo", "La voz del piloto en el equipo", "El estratega", "El mecánico jefe"], answer: 1, why: "Race engineer." },
    { q: "El ingeniero de datos se encarga de...", options: ["Las paradas", "Sensores, adquisición y fiabilidad", "El CFD", "El presupuesto"], answer: 1, why: "Que los datos existan." },
    { q: "Los modelos del túnel de F1 son a escala...", options: ["10 %", "60 %", "100 %", "200 %"], answer: 1, why: "Reglamento." },
    { q: "Correlación en aerodinámica:", options: ["Coincidencia entre CFD, túnel y pista", "Un tipo de alerón", "Un sensor", "Una estrategia"], answer: 0, why: "Clave en aero." },
    { q: "El camino crítico determina...", options: ["El coste", "La duración del proyecto", "La calidad", "El peso"], answer: 1, why: "Cadena más larga." },
    { q: "SPI = EV/PV < 1 significa...", options: ["Adelantado", "Con retraso", "Barato", "Caro"], answer: 1, why: "Plazo." },
    { q: "El límite de gasto obliga a...", options: ["Gastar más", "Ser eficiente con el presupuesto", "No desarrollar", "Nada"], answer: 1, why: "Cost cap." },
    { q: "Las tandas largas del viernes sirven para...", options: ["La clasificación", "La estrategia de carrera", "Marketing", "Nada"], answer: 1, why: "Degradación y ritmo." },
    { q: "Parque cerrado significa...", options: ["El garaje está cerrado", "Casi no se puede cambiar el reglaje entre clasificación y carrera", "No hay público", "No se puede repostar"], answer: 1, why: "Regla deportiva." },
  ],
};

export default content;
