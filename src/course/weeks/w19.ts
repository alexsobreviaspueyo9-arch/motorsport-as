import type { WeekContent } from "../types";

const content: WeekContent = {
  lessons: [
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w19-s1",
      title: "Método de trabajo y comunicación",
      concept: `
Última semana. Llevas 18 semanas aprendiendo piezas sueltas: pilotaje, neumáticos, balance, mecánica, motor, aerodinámica, estrategia y cómo se organiza un equipo. Esta semana las juntas en **un solo método**, el de un ingeniero de pista, y te examinas.

## El ciclo de una sesión

1. **Objetivo**: qué quiero aprender o mejorar en esta salida.
2. **Salida a pista**: el piloto da vueltas y se graban los datos.
3. **Análisis**: telemetría y lo que cuenta el piloto.
4. **Decisión**: una orden al piloto, un cambio de reglaje, o las dos cosas.
5. **Vuelta al punto 1.**

## La lista del análisis (cópiala: la usarás en el examen)

1. **Tiempo total y validez.** ¿Cuánto se pierde? ¿La vuelta vale?
2. **Delta: dónde.** Las subidas del delta. Ordena las curvas por tiempo perdido (minisectores, semana 7).
3. **Por fases, en cada curva** (semanas 4-6):
   - Frenada: punto y presión.
   - Vértice: velocidad mínima (más baja = lento; más alta = ¿entra pasado?).
   - Salida: cuándo vuelve al gas.
4. **Balance** (semana 11): subviraje o sobreviraje, y en qué fase.
5. **¿Piloto o coche?** Si la referencia, con el mismo coche, lo hace mejor → piloto. Si aparece en todas las curvas del mismo tipo y también en la referencia → coche (semanas 12 y 16).
6. **Prioriza**: tiempo en juego, seguridad del diagnóstico, facilidad, riesgo.
7. **Decide**: dónde, qué y cuánto.
8. **Comprueba** con una vuelta nueva.

## Las trampas que ya conoces

- Una vuelta rápida **inválida** no vale (Caso 4).
- **Entrar pasado** parece rápido a la entrada y se paga a la salida.
- **Dos errores** en la misma curva: si el primer arreglo no basta, mira la otra fase (Caso 9).
- **Corregir de más** lleva al error contrario.
- **Una salida mala** se paga en toda la recta.
- Un tramo del laboratorio puede incluir **más de una curva** (T4, T6-7, T8-13).

## Comunicación

**Por radio**: corto, concreto (curva + acción), en una recta y, si se puede, en positivo: *"Curva 3, puedes frenar más tarde."*

**En el debrief**: primero escuchar al piloto, después dos o tres gráficas (velocidad y delta suelen bastar), acordar el plan con él y resumir.

> Un ingeniero no da órdenes: **convence**. El piloto es quien conduce.
`,
      video: {
        query: "F1 race engineer radio communication driver debrief explained",
        why: "Busca un vídeo sobre la relación entre el ingeniero de pista y el piloto (radios, debriefs).",
        watch: ["Cómo son los mensajes de radio.", "Cómo se prepara un debrief.", "Qué hace un buen ingeniero de pista según los pilotos."],
      },
      practice: {
        kind: "none",
        steps: [
          "Copia la lista del análisis en tus apuntes. La usarás en el Caso 3 y en los exámenes.",
          "Al lado de cada trampa, escribe en qué caso la viste.",
          "Elige uno de los casos que ya resolviste y escribe los mensajes de radio que le darías al piloto y cómo le explicarías el problema en el debrief.",
        ],
      },
      checks: [
        { q: "¿Qué es lo primero que miras de una vuelta?", kind: "choice", options: ["El volante", "El tiempo total y si es válida", "La temperatura"], answer: 1, why: "Si la vuelta no vale, el tiempo no sirve." },
        { q: "La referencia, con el mismo coche, frena 20 m más tarde. ¿Piloto o coche?", kind: "choice", options: ["Piloto", "Coche", "No se sabe"], answer: 0, why: "Si el mismo coche puede, es cosa del piloto." },
        { q: "¿Cuál es un buen mensaje de radio?", kind: "choice", options: ["Estás perdiendo tiempo en varias curvas", "Curva 3, puedes frenar más tarde", "Ve más rápido"], answer: 1, why: "Corto y concreto." },
      ],
      quiz: [
        { q: "¿Qué haces primero en un debrief?", options: ["Enseñar todas las gráficas", "Escuchar al piloto", "Cambiar el reglaje", "Dar órdenes"], answer: 1, why: "El piloto siente cosas que ayudan a leer los datos." },
        { q: "Si arreglas la frenada y la curva sigue perdiendo...", options: ["Era otra curva", "Mira la otra fase: puede haber dos errores", "Vuelve a frenar más tarde", "Déjalo"], answer: 1, why: "Caso 9." },
      ],
      cards: [
        { front: "Lista del análisis", back: "Tiempo y validez → delta → fases → balance → ¿piloto o coche? → priorizar → decidir → comprobar." },
        { front: "Mensaje de radio", back: "Corto, concreto (curva + acción), en recta, en positivo si se puede." },
      ],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w19-s2",
      title: "Práctica: Caso 3",
      concept: `
El **Caso 3** es el ensayo general del examen: el piloto alumno tiene **varios errores distintos** en curvas distintas. Ya no hay pistas de qué tipo de error buscar.

## Cómo atacarlo

1. Usa la lista del análisis paso a paso. No saltes al primer error que veas.
2. Haz la **tabla de curvas**: para cada curva, tiempo perdido, frenada (punto y presión), velocidad mínima, punto de gas al 90 %. Compara siempre con A.
3. Para cada curva con pérdida, escribe una **hipótesis** con la forma *"en la curva X, el piloto [hace esto] en la fase [frenada / vértice / salida]"*.
4. Ordena las hipótesis por tiempo en juego y por seguridad.
5. Da **una o dos órdenes cada vez** y comprueba. Si algo empeora, deshaz y piensa.

## Pistas generales (no del caso)

- Si la velocidad mínima es **más alta** que en A y la vuelta pierde tiempo, piensa en "entra pasado": mira el sobreviraje o el subviraje a la salida y la validez.
- Una frenada que empieza **antes** y con **menos presión** cuenta su propia historia (semana 4).
- Si el piloto vuelve al gas **más tarde** que A con la misma velocidad mínima, la pérdida aparece **en la recta siguiente**, no en la curva (semana 6).
- El delta de un tramo puede venir de la curva **anterior**: mira dónde empieza a subir.

## Al terminar

Escribe el informe de cinco puntos (síntoma, dónde, evidencia, causa, propuesta) y los mensajes de radio que le darías al piloto. Mide cuánto tiempo has tardado: en el examen tendrás unos 45 minutos.
`,
      video: {
        query: "motorsport data analysis driver coaching telemetry comparison example",
        why: "Busca un ejemplo de análisis de telemetría de un piloto con un coach (comparación con una vuelta de referencia).",
        watch: ["Cómo ordenan las curvas por tiempo perdido.", "Cómo separan frenada, vértice y salida.", "Qué le dicen al piloto."],
      },
      practice: {
        kind: "case",
        caseId: "caso-3",
        steps: [
          "Abre el **Caso 3** en el **Piloto alumno** y aplica la lista del análisis.",
          "Haz la tabla de curvas comparando A y B.",
          "Escribe tus hipótesis ordenadas y da órdenes de una en una hasta resolverlo.",
          "Escribe el informe y los mensajes de radio. Apunta cuánto has tardado.",
        ],
      },
      checks: [
        { q: "¿Resolviste el Caso 3 (a ≤0,02 s de A y con vuelta válida)?", kind: "choice", options: ["Sí", "Todavía no"], answer: 0, why: "Si no, revisa la tabla de curvas: hay errores en tres curvas distintas, cada uno en una fase diferente." },
        { q: "¿En cuántas curvas tenía errores el piloto?", kind: "number", answer: 3, tol: 0, unit: "", why: "T3 (entra pasado), T4 (frena antes) y T14 (acelera tarde)." },
        { q: "La vuelta B del Caso 3 era...", kind: "choice", options: ["Válida", "Inválida"], answer: 1, why: "Entrar pasado en la T3 le saca de pista: por eso no vale aunque una parte sea rápida." },
      ],
      quiz: [
        { q: "Con varios errores, lo mejor es...", options: ["Corregirlo todo a la vez", "Una o dos órdenes cada vez y comprobar", "Corregir solo el primero", "No hacer nada"], answer: 1, why: "Si no, no sabes qué funcionó." },
        { q: "El delta de un tramo puede venir...", options: ["Solo de ese tramo", "De la curva anterior (salida mala)", "Del motor", "Del sol"], answer: 1, why: "Mira dónde empieza a subir." },
      ],
      cards: [{ front: "Hipótesis de diagnóstico", back: "«En la curva X, el piloto hace Y en la fase Z». Ordenar por tiempo y seguridad." }],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w19-s3",
      title: "Repaso general",
      concept: `
Antes de los exámenes, un repaso de todo el curso en una página. Repasa también tus **tarjetas pendientes**.

## Pilotaje y datos (semanas 1-8)

- Muestreo y Nyquist: $f_s > 2 f_{\\text{máx}}$. Distancia como eje.
- Fases de curva: frenada, entrada, vértice, salida. Delta y minisectores.
- Círculo de fricción: $\\sqrt{a_x^2 + a_y^2} \\le \\mu g$. Diagrama g-g.
- Frenada: $d = \\dfrac{v_1^2 - v_2^2}{2a}$. Velocidad en curva: $v = \\sqrt{\\mu g R}$ (más aero en curvas rápidas).
- Tracción: una salida mala se paga en toda la recta.
- Vuelta teórica; priorizar por tiempo, seguridad y riesgo; vueltas inválidas.

## El coche (semanas 9-13)

- Neumático: deriva, slip ratio, Pacejka, ventana de temperatura, desgaste y precipicio.
- Balance: $\\delta = L/R + (\\alpha_F - \\alpha_R)$; subviraje y sobreviraje por fases.
- Mecánica: rigidizar un eje le quita agarre; reparto de frenada; diferencial de entrada y salida.
- Motor: $P = T\\omega$; marchas; $P_{\\text{aire}} \\propto v^3$; energía híbrida 2026.

## Aerodinámica (semanas 14-16)

- Bernoulli; $L = qSC_L$; pérdida; eficiencia $C_L/C_D$.
- Efecto suelo, flaps, aero activa (−32 % de resistencia en recta).
- Carga, balance y altura; paquetes; RISE premia la poca carga.

## Estrategia y equipo (semanas 17-18)

- Tiempo total; combustible ~0,022 s/kg; ganancia de una parada $d N^2/4$; undercut y overcut.
- Roles: ingeniero de pista, de rendimiento, de datos, aerodinamicista, estratega, project manager. Camino crítico y valor ganado.

<div class="example">

**Ejercicio de repaso rápido.** Vuelve a abrir el **Caso 2** (o cualquiera de los que más te costaron) y resuélvelo otra vez **cronometrándote**, sin mirar tus apuntes. Si tardas menos de 30 minutos, estás listo para el examen.

</div>
`,
      video: {
        query: "how to analyse motorsport telemetry beginner to advanced summary",
        why: "Busca un vídeo de repaso general de análisis de telemetría para consolidar.",
        watch: ["Los canales básicos.", "El orden del análisis.", "Errores típicos."],
      },
      practice: {
        kind: "case",
        caseId: "caso-2",
        steps: [
          "Repasa tus **tarjetas pendientes** (botón de repaso del curso).",
          "Resuelve otra vez el **Caso 2** cronometrándote y sin apuntes.",
          "Repasa las preguntas que fallaste en los tests semanales.",
        ],
      },
      checks: [
        { q: "Distancia de frenada de 300 a 100 km/h con 5 g de deceleración media:", kind: "number", answer: 63, tol: 2, unit: "m", why: "(83,3² − 27,8²)/(2 × 49,05) = 62,9 m." },
        { q: "Ganancia máxima de una parada con d = 0,05 s/vuelta y 40 vueltas:", kind: "number", answer: 20, tol: 0.5, unit: "s", why: "0,05 × 1600/4 = 20 s: no compensa con una parada de 22 s." },
        { q: "¿Tardaste menos de 30 minutos en el Caso 2?", kind: "choice", options: ["Sí", "No"], answer: 0, why: "Si no, repasa la lista del análisis y vuelve a intentarlo otro día." },
      ],
      quiz: [
        { q: "Nyquist dice que la frecuencia de muestreo debe ser...", options: ["Igual a la de la señal", "Más del doble de la frecuencia máxima de la señal", "La mitad", "Da igual"], answer: 1, why: "Semana 1." },
        { q: "Rigidizar la barra delantera...", options: ["Quita subviraje", "Aumenta el subviraje", "No cambia", "Bloquea ruedas"], answer: 1, why: "Semana 12." },
        { q: "En RISE, el mejor paquete aero es...", options: ["Mucha carga", "Poca carga", "Equilibrado", "Sin alerones"], answer: 1, why: "Semana 16." },
      ],
      cards: [{ front: "Curso en una frase", back: "Datos → dónde → por qué (fases, balance, piloto o coche) → priorizar → decidir → comprobar." }],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w19-s4",
      title: "Examen: Caso 10",
      concept: `
## El examen práctico

El **Caso 10** es el más difícil: el piloto alumno tiene **varios errores** repartidos por la vuelta, de tipos distintos. Es lo que encontrarías con un piloto nuevo en su primer día.

**Tiempo**: 45 minutos.

**Reglas**:

1. Sin mirar las soluciones de otros casos. Puedes usar tus apuntes y la lista del análisis.
2. Antes de dar ninguna orden, escribe tu **tabla de curvas** y tus **hipótesis** ordenadas.
3. Da como mucho **dos órdenes** por intento.
4. Cuenta los intentos: un buen ingeniero de pista resuelve con pocos intentos, porque cada salida a pista cuesta tiempo y neumáticos.

## Cómo se puntúa (autoevaluación)

| Criterio | Puntos |
|---|---|
| Caso resuelto (≤0,02 s y vuelta válida) | 4 |
| Tabla de curvas e hipótesis antes de la primera orden | 2 |
| 6 intentos o menos | 2 |
| Informe final (síntoma, dónde, evidencia, causa, propuesta) | 1 |
| Mensajes de radio cortos y concretos | 1 |

**Aprobado: 7 de 10.**

<div class="example">

**Si te atascas**: vuelve a la lista. ¿Has mirado la validez? ¿Has mirado dónde **empieza** a subir el delta de cada tramo? ¿Alguna curva tiene dos fases mal? ¿Has corregido de más en algún sitio?

</div>
`,
      video: {
        query: "race engineer problem solving under pressure motorsport",
        why: "Opcional: cualquier vídeo de un ingeniero resolviendo un problema en carrera, para entrar en modo examen.",
        watch: ["Cómo priorizan.", "Cómo comunican con poco tiempo."],
      },
      practice: {
        kind: "case",
        caseId: "caso-10",
        steps: [
          "Pon un cronómetro de 45 minutos.",
          "Abre el **Caso 10** en el **Piloto alumno**. Haz la tabla de curvas y las hipótesis antes de dar ninguna orden.",
          "Resuelve el caso con dos órdenes como mucho por intento. Cuenta los intentos.",
          "Escribe el informe final y los mensajes de radio. Autoevalúate con la tabla.",
        ],
      },
      checks: [
        { q: "¿Resolviste el Caso 10?", kind: "choice", options: ["Sí", "No"], answer: 0, why: "Tenía cuatro errores: frenada temprana en la T2, entrada pasada en la T3, vértice lento en la T5 y gas tarde en la T14." },
        { q: "¿Cuántos puntos te diste en la autoevaluación?", kind: "number", answer: 10, tol: 3, unit: "de 10", why: "Aprobado con 7. Si no llegaste, repite el Caso 3 y vuelve a intentarlo otro día." },
      ],
      quiz: [
        { q: "Antes de la primera orden hay que...", options: ["Darla rápido", "Escribir la tabla de curvas y las hipótesis", "Cambiar el reglaje", "Llamar al jefe"], answer: 1, why: "Método." },
        { q: "Pocos intentos importan porque...", options: ["No importan", "Cada salida a pista cuesta tiempo y neumáticos", "Lo dice el reglamento", "Por estética"], answer: 1, why: "Recursos limitados." },
      ],
      cards: [{ front: "Examen práctico", back: "Tabla de curvas + hipótesis antes de ordenar; máx. 2 órdenes por intento; pocos intentos." }],
    },
    // ---------------------------------------------------------------------------------------------------------
    {
      id: "w19-s5",
      title: "Examen: reglaje y estrategia",
      concept: `
## El examen de ingeniería

Tres partes, como un fin de semana: reglaje, estrategia e informe. **Tiempo**: 60 minutos (más lo que tarden las simulaciones).

### Parte 1. Reglaje (Ingeniero de mecánica e Ingeniero aero)

Encuentra un reglaje del LC26 que baje de **1:34.40** en RISE. Puedes combinar lo aprendido en mecánica y en aerodinámica. Apunta cada prueba con su hipótesis.

### Parte 2. Estrategia (Estrategia)

Carrera de **20 vueltas**, parada de **22 s**, **dos compuestos obligatorios**. Escribe tu estimación del tiempo total de dos estrategias antes de simular. Después simula las dos y elige.

### Parte 3. Informe para el jefe de equipo (una página)

1. Reglaje elegido, tiempo y por qué es rápido (dos evidencias del visor).
2. Estrategia elegida, tiempo total y plan B.
3. Riesgos (neumáticos, frenos, aire sucio, coche de seguridad).
4. Qué harías con un día más de pruebas.

## Puntuación (autoevaluación)

| Criterio | Puntos |
|---|---|
| Reglaje por debajo de 1:34.40 | 3 |
| Estimación de estrategia antes de simular, a menos de 5 s del resultado | 2 |
| Estrategia elegida correcta (la más rápida de las dos que simulaste) | 2 |
| Informe completo y claro | 3 |

**Aprobado: 7 de 10.**

## Y después

Si has llegado hasta aquí, has hecho en un semestre el recorrido de un ingeniero de pista junior: leer datos, diagnosticar, entender el coche, decidir el reglaje y la estrategia, y comunicarlo. Lo siguiente: un proyecto propio con datos reales (Formula Student, karting con un registrador, simuladores con telemetría), Python para automatizar tus análisis, y tu plan de carrera de la semana 18.
`,
      video: {
        query: "F1 engineering career advice how to get into Formula 1 engineer",
        why: "Busca consejos de ingenieros de F1 sobre cómo entrar en el mundillo.",
        watch: ["Qué formación y proyectos valoran.", "Formula Student y otras vías.", "Errores típicos al buscar el primer puesto."],
      },
      practice: {
        kind: "mech",
        steps: [
          "Parte 1: en **Ingeniero de mecánica** e **Ingeniero aero**, busca un reglaje por debajo de 1:34.40.",
          "Parte 2: en **Estrategia**, modo **Carrera**, estima y simula dos estrategias de 20 vueltas con dos compuestos.",
          "Parte 3: escribe el informe de una página.",
          "Autoevalúate con la tabla. ¡Enhorabuena por terminar el curso!",
        ],
      },
      checks: [
        { q: "¿Bajaste de 1:34.40 (94,40 s)? Escribe tu mejor tiempo.", kind: "number", answer: 94.3, tol: 0.1, unit: "s", why: "Con el mejor mecánico (94,39) o el mejor aero (94,22) ya se baja; combinados, deberías bajar más." },
        { q: "¿Cuántos puntos te diste en el examen de ingeniería?", kind: "number", answer: 10, tol: 3, unit: "de 10", why: "Aprobado con 7." },
      ],
      quiz: [
        { q: "Un informe para el jefe de equipo empieza por...", options: ["Los detalles técnicos", "La decisión y el resultado", "Las excusas", "El presupuesto"], answer: 1, why: "Lo importante primero." },
        { q: "Con dos compuestos obligatorios, hay que parar al menos...", options: ["0 veces", "1 vez", "2 veces", "3 veces"], answer: 1, why: "Para cambiar de compuesto." },
      ],
      cards: [{ front: "Examen de ingeniería", back: "Reglaje < 1:34.40 · estrategia con dos compuestos · informe de una página." }],
    },
  ],
  test: [
    { q: "El primer paso del análisis es...", options: ["El volante", "Tiempo total y validez", "La temperatura", "El reglaje"], answer: 1, why: "Si no vale, no sirve." },
    { q: "El delta sirve para saber...", options: ["La velocidad punta", "Dónde se pierde el tiempo", "El consumo", "La temperatura"], answer: 1, why: "Las subidas." },
    { q: "Velocidad mínima más alta que la referencia y vuelta más lenta:", options: ["Frena tarde bien", "Puede estar entrando pasado", "Va perfecto", "Motor"], answer: 1, why: "Se paga a la salida." },
    { q: "Si el mismo coche lo hace mejor con la referencia, el problema es...", options: ["Del coche", "Del piloto", "Del neumático", "Del circuito"], answer: 1, why: "Comparar con referencia." },
    { q: "Un buen mensaje de radio es...", options: ["Largo y detallado", "Corto: curva + acción", "Negativo", "En la frenada"], answer: 1, why: "Comunicación." },
    { q: "En un debrief, primero...", options: ["Gráficas", "Escuchar al piloto", "Cambiar el coche", "Irse"], answer: 1, why: "El piloto aporta." },
    { q: "Varios errores: órdenes...", options: ["Todas a la vez", "Una o dos cada vez", "Ninguna", "Al azar"], answer: 1, why: "Para saber qué funcionó." },
    { q: "Corregir de más lleva a...", options: ["La solución", "El error contrario", "Nada", "Más velocidad siempre"], answer: 1, why: "Trampa conocida." },
    { q: "El mejor reglaje aero conocido en RISE ronda...", options: ["1:34.55", "1:34.22", "1:33.00", "1:35.00"], answer: 1, why: "Poca carga y −8 mm." },
    { q: "La estrategia más rápida a 25 vueltas sin regla de compuestos es...", options: ["Blando sin parar", "Medio sin parar", "Dos paradas", "Duro + blando"], answer: 1, why: "39:16." },
  ],
};

export default content;
