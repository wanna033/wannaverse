/* El monje que vendió su Ferrari (Guía interactiva educativa 100% original):
   13 capítulos organizados en 4 etapas estilo Duolingo. */
(() => {
  'use strict';
  const book = (window.WannaVerseCatalog || []).find(b => b.id === 'monje-ferrari');
  if (!book) return;

  const STAGES = [
    'Etapa 1 · La crisis y el despertar',
    'Etapa 2 · El jardín, el faro y el sumo',
    'Etapa 3 · El cable, el reloj y las rosas',
    'Etapa 4 · El sendero y la vida diaria'
  ];
  const term = (meaning, example) => ({ meaning, example });
  const guide = (summary, meaning, characters) => ({ summary, meaning, characters });

  const chapter = (number, c) => {
    const stage = number <= 3 ? 1 : number <= 6 ? 2 : number <= 10 ? 3 : 4;
    return {
      id: 'mf-' + number,
      stage,
      stageTitle: STAGES[stage - 1],
      number,
      title: 'Cap. ' + number + ': ' + c.title,
      duration: '2 min',
      xp: c.xp || 50,
      illustrations: c.scenes.map((caption, i) => ({
        src: 'assets/illustrations/monje-ferrari/cap-' + number + '-' + (i + 1) + '.svg',
        caption: 'Escena ' + (i + 1) + ' · ' + caption,
        fromSentence: i ? 4 : 0
      })),
      sentences: c.sentences,
      glossary: c.glossary,
      guide: { kids: c.kids, teens: c.teens },
      quiz: [
        { type: 'choice', question: c.choice[0], options: c.choice[1], correct: c.choice[2], explanation: c.choice[3] },
        { type: 'boolean', question: 'Verdadero o Falso: ' + c.bool[0], options: ['Verdadero', 'Falso'], correct: c.bool[1] ? 0 : 1, explanation: c.bool[2] }
      ]
    };
  };

  book.title = 'El monje que vendió su Ferrari (Guía · 13 Capítulos)';
  book.chapters = [
    chapter(1, {
      title: 'La llamada de atención',
      scenes: ['Un abogado brillante atrapado en el estrés', 'El colapso que obliga a detenerse'],
      sentences: [
        'Esta historia educativa comienza con Julián, un abogado famoso que aparentemente tenía todo lo que muchos sueñan: dinero, fama y un auto deportivo rojo.',
        'Sin embargo, detrás del brillo externo trabajaba sin descanso, dormía mal y había perdido la paz interior y sus relaciones.',
        'Un día, en medio de un juicio importante, su cuerpo no resistió más y sufrió un colapso frente a toda la sala.',
        'Aquel susto lo obligó a mirar su vida con honestidad y reconocer que el éxito sin salud ni calma estaba vacío.',
        'En lugar de volver corriendo a la misma rutina agotadora, decidió vender sus bienes lujosos y buscar un nuevo sentido.',
        'Su amigo y colega Juan quedó sorprendido al ver que alguien renunciaba a una carrera brillante para sanarse por dentro.',
        'El capítulo nos invita a no esperar una crisis grave para preguntarnos si estamos viviendo como realmente queremos.',
        'Cuidar tu mente y tu corazón siempre vale más que coleccionar cosas que no te dan tranquilidad.'
      ],
      glossary: {
        'colapso': term('Fallo repentino por agotamiento extremo físico o mental.', 'El exceso de estrés provocó su colapso.'),
        'sentido': term('Propósito profundo que hace que tu vida se sienta valiosa.', 'Buscaba un nuevo sentido más allá del dinero.')
      },
      kids: guide('Un abogado muy rico trabajaba tanto que se enfermó, vendió sus lujos y salió a buscar tranquilidad.', 'Tener muchas cosas no te hace feliz si descuidas tu salud y a las personas que quieres.', 'Julián es el protagonista que decide cambiar; Juan es su amigo curioso.'),
      teens: guide('El arranque cuestiona la idea tradicional de éxito basada solo en estatus y productividad extrema.', 'Una crisis suele revelar el costo silencioso de vivir desconectado de tus propios valores.', 'Detenerse a tiempo es un acto de inteligencia, no de debilidad.'),
      choice: ['¿Qué llevó a Julián a cambiar radicalmente su vida?', ['Ganó la lotería', 'Sufrió un colapso por estrés que lo hizo replantearse todo', 'Se mudó por un ascenso'], 1, 'El susto de salud le mostró que su ritmo de vida estaba destruyendo su bienestar.'],
      bool: ['Julián era completamente feliz antes de su crisis porque tenía mucho dinero.', false, 'A pesar de sus lujos, vivía agotado, estresado y vacío por dentro.']
    }),
    chapter(2, {
      title: 'El visitante transformado',
      scenes: ['El regreso inesperado de Julián', 'Una calma y vitalidad completamente nuevas'],
      sentences: [
        'Tres años después de desaparecer, un hombre sereno, radiante y lleno de energía tocó la puerta de la oficina de Juan.',
        'Al principio Juan no pudo creer que aquel visitante tan tranquilo y saludable fuera su antiguo compañero Julián.',
        'El hombre que antes parecía envejecido por la ansiedad ahora hablaba con paz, claridad y una sonrisa auténtica.',
        'Julián le contó que había viajado a las montañas del Himalaya en busca de sabiduría práctica para vivir mejor.',
        'Allí encontró maestros que le enseñaron hábitos sencillos para entrenar la mente, el cuerpo y el espíritu cada día.',
        'A cambio de aquellas enseñanzas, Julián hizo la promesa de compartirlas con quienes todavía vivían atrapados en la prisa.',
        'Juan, cansado de su propio estrés diario, le pidió que le explicara todo esa misma noche.',
        'Así comenzó una conversación larga y transformadora basada en una fábula fácil de recordar.'
      ],
      glossary: {
        'sereno': term('Tranquilo, en paz y con control de sus emociones.', 'Hablaba con un tono sereno y amable.'),
        'vitalidad': term('Energía limpia y ganas saludables de vivir y actuar.', 'Dormir bien devolvió la vitalidad a su rutina.')
      },
      kids: guide('Julián regresa después de tres años muy sano y feliz para compartir lo que aprendió en las montañas.', 'Cuando aprendes algo bueno que te ayuda, compartirlo hace bien a otros.', 'Julián ahora es un mentor tranquilo; Juan quiere aprender.'),
      teens: guide('El contraste físico y emocional de Julián muestra que el cambio profundo es visible y alcanzable.', 'La transformación personal no consiste en huir del mundo para siempre, sino en volver con mejores herramientas.', 'El aprendizaje cobra sentido completo cuando se comparte con generosidad.'),
      choice: ['¿Qué promesa hizo Julián antes de regresar de su viaje?', ['No volver a hablar con nadie', 'Compartir las enseñanzas aprendidas con otras personas', 'Comprar otro auto deportivo'], 1, 'Se comprometió a transmitir la sabiduría práctica que lo ayudó a sanar.'],
      bool: ['Juan reconoció al instante que Julián seguía igual de estresado que antes.', false, 'Quedó asombrado al verlo mucho más joven, sereno y saludable.']
    }),
    chapter(3, {
      title: 'La fábula de los siete símbolos',
      xp: 80,
      scenes: ['Un jardín exuberante con un faro gigante', 'Los siete símbolos que guardan las virtudes'],
      sentences: [
        'Para que Juan nunca olvidara las lecciones, Julián le pidió imaginar una escena inolvidable llena de siete símbolos.',
        'Primero visualizó un jardín hermoso lleno de flores cuidadas, y en el centro un faro altísimo y brillante.',
        'De pronto, la puerta del faro se abrió y salió un luchador de sumo enorme que llevaba solo un cable rosado en la cintura.',
        'Mientras caminaba, el luchador encontró un cronómetro dorado en el suelo, tropezó y cayó al césped.',
        'El aroma intenso de unas rosas amarillas frescas lo despertó de inmediato con energía renovada.',
        'Al levantarse miró hacia un lado y descubrió un sendero largo cubierto de millones de diamantes relucientes.',
        'Aunque la historia parecía curiosa, cada objeto representaba una de las siete virtudes para vivir con plenitud.',
        'A lo largo de los siguientes capítulos exploraremos qué significa cada símbolo y cómo aplicarlo hoy.'
      ],
      glossary: {
        'fábula': term('Relato simbólico diseñado para recordar fácilmente una enseñanza.', 'La fábula ayudó a memorizar las siete virtudes.'),
        'virtud': term('Cualidad o hábito positivo que fortalece tu carácter.', 'La paciencia es una virtud muy útil.')
      },
      kids: guide('Julián usa una historia mágica con un jardín, un faro, un luchador, un cable, un reloj, rosas y diamantes.', 'Imaginar historias divertidas ayuda a recordar lecciones importantes para siempre.', 'Los 7 símbolos son el mapa del resto del libro.'),
      teens: guide('La narrativa usa un palacio de la memoria: cada imagen llamativa ancla un principio de autoliderazgo.', 'Estructurar ideas en símbolos concretos facilita llevar la teoría a la práctica cotidiana.', 'Los siete pilares cubren mente, propósito, mejora continua, disciplina, tiempo, servicio y presente.'),
      choice: ['¿Para qué sirve la fábula del jardín y los siete objetos?', ['Para entretener sin ningún mensaje', 'Para recordar fácilmente las siete virtudes de una vida plena', 'Para enseñar jardinería'], 1, 'Cada símbolo actúa como recordatorio visual de una virtud esencial.'],
      bool: ['Cada objeto de la fábula representa una virtud práctica distinta.', true, 'Jardín, faro, sumo, cable, cronómetro, rosas y diamantes simbolizan los 7 pilares.']
    }),
    chapter(4, {
      title: 'Virtud 1 · El jardín: domina tu mente',
      scenes: ['Cuidar las flores y quitar la maleza mental', 'Elegir qué pensamientos dejas entrar'],
      sentences: [
        'El jardín exuberante simboliza tu mente: si la cuidas con atención florece, pero si la descuidas se llena de maleza.',
        'Cada preocupación constante, queja o pensamiento negativo actúa como hierba mala que roba energía a tus sueños.',
        'No puedes controlar todo lo que ocurre afuera, pero sí puedes entrenar cómo interpretas cada situación.',
        'El secreto consiste en convertirte en un guardián atento en la puerta de tu mente y filtrar lo que consumes.',
        'Una práctica sencilla es dedicar unos minutos diarios al silencio y a enfocar tu atención en una sola cosa, como una rosa o tu respiración.',
        'También ayuda sustituir el hábito de quejarte por buscar qué aprendizaje escondido trae cada obstáculo.',
        'Quien aprende a calmar sus pensamientos recupera claridad, creatividad y paz incluso en días difíciles.',
        'La calidad de tu vida depende en gran medida de la calidad de tus pensamientos diarios.'
      ],
      glossary: {
        'maleza': term('Hierba no deseada que crece sin control y ahoga a las flores.', 'Quitar la maleza representa soltar pensamientos negativos.'),
        'guardián': term('Persona que vigila y protege un lugar valioso.', 'Sé el guardián de lo que entra en tu mente.')
      },
      kids: guide('Tu mente es como un jardín: debes regar pensamientos bonitos y sacar las preocupaciones que estorban.', 'Dedicar un rato de calma cada día hace tu mente más fuerte y alegre.', 'Símbolo 1: el jardín = dominar la mente.'),
      teens: guide('La gestión mental comienza por notar el ruido interno y filtrar estímulos tóxicos.', 'Prácticas breves de atención plena entrenan el foco y reducen la reactividad ante el estrés.', 'Reencuadrar los errores como datos de aprendizaje protege tu energía emocional.'),
      choice: ['¿Qué simboliza el jardín en la fábula?', ['Tu cuenta bancaria', 'Tu mente y la calidad de tus pensamientos', 'Un parque de la ciudad'], 1, 'Cuidar el jardín representa cultivar pensamientos constructivos y filtrar los negativos.'],
      bool: ['No podemos entrenar nuestra mente para responder con más calma a los problemas.', false, 'La atención consciente y el enfoque se fortalecen con práctica diaria.']
    }),
    chapter(5, {
      title: 'Virtud 2 · El faro: sigue tu propósito',
      scenes: ['Una luz firme en medio de la niebla', 'Escribir metas claras por áreas de vida'],
      sentences: [
        'El faro alto y brillante simboliza el propósito de vida: una luz firme que te guía cuando hay niebla o dudas.',
        'Sin un norte claro, es muy fácil pasar los días ocupado en mil urgencias que no te llevan a ningún lugar importante.',
        'Descubrir tu propósito implica pensar en tus talentos y en cómo puedes usarlos para aportar valor a los demás.',
        'Para aterrizar ese propósito, Julián propone escribir metas claras para tu salud, tu estudio, tu carácter y tus relaciones.',
        'Una meta escrita en papel deja de ser un deseo vago y se convierte en un plan que tu cerebro toma en serio.',
        'Divide los objetivos grandes en pasos pequeños con fechas realistas y revísalos con frecuencia.',
        'Cuando sabes hacia dónde navegas, decir que no a las distracciones se vuelve mucho más sencillo.',
        'El propósito te da energía en las mañanas porque sabes por qué vale la pena tu esfuerzo.'
      ],
      glossary: {
        'propósito': term('Razón principal y valiosa que da dirección a tus decisiones.', 'Su propósito era ayudar a otros jóvenes a aprender.'),
        'norte': term('Dirección o guía principal hacia la que avanzas.', 'Tener un norte claro evita perder tiempo.')
      },
      kids: guide('El faro es como tener una estrella o meta clara que te muestra hacia dónde ir.', 'Escribir tus sueños en un cuaderno te ayuda a dar pasos para cumplirlos.', 'Símbolo 2: el faro = seguir tu propósito.'),
      teens: guide('La claridad de propósito filtra el ruido cotidiano y convierte el esfuerzo disperso en avance real.', 'Definir metas escritas por áreas equilibra logros académicos o laborales con salud y vínculos.', 'Revisar tu brújula cada semana te mantiene alineado con lo que de verdad importa.'),
      choice: ['¿Qué representa el faro dentro de la fábula?', ['Un viaje a la playa', 'Tener un propósito claro que guíe tus decisiones', 'Trabajar de noche'], 1, 'El faro ilumina tu dirección para que no te pierdas en distracciones.'],
      bool: ['Escribir tus metas en papel ayuda a convertir deseos vagos en planes concretos.', true, 'Poner las metas por escrito activa el compromiso y la claridad mental.']
    }),
    chapter(6, {
      title: 'Virtud 3 · El luchador de sumo: mejora continua (Kaizen)',
      xp: 80,
      scenes: ['Pequeños pasos de mejora diaria', 'Equilibrio entre mente, cuerpo y carácter'],
      sentences: [
        'El luchador de sumo representa el principio japonés del kaizen: la mejora constante y sin fin, paso a paso.',
        'La verdadera grandeza externa siempre empieza por el crecimiento interno: cuerpo sano, mente despierta y carácter firme.',
        'No necesitas transformarlo todo en una semana; basta con mejorar un pequeño hábito cada día.',
        'Julián recomienda diez rituales sencillos, como el silencio matutino, el ejercicio físico, la lectura diaria y dormir bien.',
        'También destaca la importancia de enfrentar tus miedos pequeños en lugar de evitarlos siempre.',
        'Cada vez que haces algo valiente fuera de tu zona cómoda, tu confianza crece de manera natural.',
        'Alimentarte bien, mover tu cuerpo y aprender algo nuevo cada jornada elevan tu energía para todo lo demás.',
        'El crecimiento personal es un entrenamiento diario que nunca termina y siempre suma.'
      ],
      glossary: {
        'kaizen': term('Filosofía japonesa de mejorar continuamente con pequeños pasos diarios.', 'Aplicó el kaizen leyendo diez páginas cada día.'),
        'ritual': term('Rutina positiva repetida con atención para cuidar tu bienestar.', 'Su ritual de la mañana incluye estirarse y respirar.')
      },
      kids: guide('El luchador de sumo recuerda que cada día puedes crecer un poquito en cuerpo, mente y valentía.', 'Leer, moverte, descansar bien y probar retos nuevos te hace cada vez más fuerte.', 'Símbolo 3: el sumo = mejora continua (kaizen).'),
      teens: guide('Kaizen integra salud física, aprendizaje continuo y expansión deliberada de la zona de confort.', 'El autocuidado no es un lujo: es el combustible que sostiene tu rendimiento mental y emocional.', 'Pequeñas mejoras acumuladas en rutinas diarias generan cambios profundos en pocos meses.'),
      choice: ['¿Qué significa el concepto japonés kaizen?', ['Esperar un milagro rápido', 'Mejora continua y constante día tras día', 'Competir contra todos'], 1, 'Kaizen enseña a crecer de manera sostenida mediante pequeños avances diarios.'],
      bool: ['Evitar siempre cualquier reto nuevo fortalece tu confianza personal.', false, 'Enfrentar retos manejables fuera de la zona cómoda es lo que construye confianza.']
    }),
    chapter(7, {
      title: 'Virtud 4 · El cable rosado: el poder de la autodisciplina',
      scenes: ['Hilos pequeños trenzados en un cable fuerte', 'Pequeños actos de voluntad cada día'],
      sentences: [
        'El cable trenzado alrededor del luchador simboliza la autodisciplina: muchos hilos delgados que juntos se vuelven irrompibles.',
        'Un solo acto pequeño de voluntad parece poca cosa, pero repetido todos los días forma un carácter invencible.',
        'Mucha gente cree que la disciplina es una cárcel, cuando en realidad es la llave que te da verdadera libertad.',
        'Sin disciplina, terminas esclavo de tus impulsos momentáneos, del cansancio o de las distracciones.',
        'Puedes entrenar tu voluntad con gestos simples: cumplir tu hora de levantarte, terminar lo que empiezas o guardar silencio unos minutos.',
        'Cumplir las pequeñas promesas que te haces a ti mismo construye respeto propio y seguridad.',
        'No esperes a sentir ganas perfectas; actúa con firmeza amable y las ganas llegarán después.',
        'La autodisciplina transforma las buenas ideas en resultados visibles.'
      ],
      glossary: {
        'autodisciplina': term('Capacidad de hacer lo que sabes que te conviene incluso cuando cuesta.', 'La autodisciplina te ayuda a cumplir tus metas.'),
        'trenzado': term('Unido entre sí formando una estructura mucho más resistente.', 'Cada pequeño hábito se une como un cable trenzado.')
      },
      kids: guide('Muchos hilos delgados forman un cable fuerte; así tus pequeños esfuerzos diarios forman una gran fuerza de voluntad.', 'Cumplir lo que prometes te hace sentir orgulloso y capaz.', 'Símbolo 4: el cable = autodisciplina.'),
      teens: guide('La disciplina no limita tu libertad; te libera de los impulsos que sabotean tus planes a largo plazo.', 'Igual que un músculo, la fuerza de voluntad se desarrolla entrenándola con promesas pequeñas pero cumplidas.', 'La consistencia diaria vale más que los arranques heroicos esporádicos.'),
      choice: ['¿Por qué la disciplina se representa con un cable trenzado?', ['Porque es pesado de cargar', 'Porque muchos pequeños actos de voluntad unidos se vuelven muy fuertes', 'Porque sirve para atar objetos'], 1, 'Cada pequeña acción disciplinada suma resistencia al conjunto.'],
      bool: ['La autodisciplina significa vivir sin disfrutar nunca nada.', false, 'Al contrario: te da libertad y tranquilidad al mantener tu vida en orden.']
    }),
    chapter(8, {
      title: 'Virtud 5 · El cronómetro dorado: respeta tu tiempo',
      scenes: ['El tiempo como el tesoro más escaso', 'Decir que no a lo que no importa'],
      sentences: [
        'El cronómetro dorado recuerda una verdad esencial: el tiempo es el recurso más valioso y el único que nunca regresa.',
        'Puedes volver a ganar dinero, pero una hora malgastada en discusiones vacías o distracciones no vuelve jamás.',
        'Respetar tu tiempo no significa vivir corriendo, sino dedicar tus mejores horas a lo que realmente importa.',
        'Una regla útil es enfocarte en el veinte por ciento de actividades que producen la mayor parte de tu bienestar y progreso.',
        'Aprende a decir que no con educación a compromisos que no aportan valor ni alegría a tu vida.',
        'Planifica tu semana reservando primero espacio para tu salud, tu aprendizaje y las personas que amas.',
        'Evita caer en la trampa de estar siempre ocupado sin avanzar en lo esencial.',
        'Cuando valoras tus minutos, cada día se siente más pleno y menos apurado.'
      ],
      glossary: {
        'esencial': term('Lo más importante y necesario, lo que no debe faltar.', 'Dedica tus mejores horas a lo esencial.'),
        'priorizar': term('Ordenar tus tareas para atender primero lo más valioso.', 'Aprender a priorizar reduce el estrés.')
      },
      kids: guide('El reloj de oro recuerda que el tiempo es un tesoro que no se puede comprar de nuevo.', 'Usa tus horas para aprender, jugar de verdad y compartir con quienes quieres.', 'Símbolo 5: el cronómetro = valorar tu tiempo.'),
      teens: guide('Gestionar el tiempo es en realidad gestionar tus prioridades y tu atención.', 'Decir no con respeto a lo secundario protege espacio para lo verdaderamente significativo.', 'Estar ocupado no equivale a avanzar; enfócate en pocas tareas de alto impacto.'),
      choice: ['¿Cuál es el recurso más valioso que simboliza el cronómetro dorado?', ['El oro puro', 'El tiempo, porque una vez pasado no se recupera', 'La puntualidad escolar únicamente'], 1, 'El tiempo es irreemplazable y define en qué invertimos nuestra vida.'],
      bool: ['Decir que sí a todos los compromisos siempre te hace más productivo.', false, 'Aceptar todo dispersa tu energía y te quita tiempo para lo importante.']
    }),
    chapter(9, {
      title: 'Virtud 6 · Las rosas amarillas: sirve a los demás',
      scenes: ['El perfume que queda en la mano que regala rosas', 'Pequeños actos diarios de bondad'],
      sentences: [
        'Las rosas amarillas evocan un antiguo proverbio: siempre queda un poco de perfume en la mano que regala flores.',
        'Esto simboliza la sexta virtud: servir desinteresadamente y dejar una huella positiva en la vida de otros.',
        'Cuando solo piensas en ti mismo, el mundo se vuelve pequeño y las preocupaciones parecen gigantes.',
        'En cambio, ayudar a alguien, escuchar con atención o compartir un conocimiento llena tu día de significado.',
        'No necesitas grandes riquezas para servir; una palabra amable, paciencia o apoyo sincero transforman el día de otra persona.',
        'Cultivar amistades profundas y cuidar a tu familia es una de las mayores fuentes de felicidad duradera.',
        'Antes de dormir, pregúntate a quién ayudaste hoy o cómo hiciste el camino un poco más amable.',
        'Al contribuir al bienestar de otros, descubres que tu propia vida también florece.'
      ],
      glossary: {
        'desinteresado': term('Que ayuda con sinceridad sin esperar un pago a cambio.', 'Tuvo un gesto desinteresado con su vecino.'),
        'huella': term('Recuerdo o impacto positivo que dejas en los demás.', 'Sus enseñanzas dejaron una huella hermosa.')
      },
      kids: guide('Cuando regalas una rosa, tus manos quedan oliendo rico; cuando ayudas a alguien, tú también te sientes feliz.', 'Un gesto amable cada día hace del mundo un lugar mejor.', 'Símbolo 6: las rosas = servir a los demás.'),
      teens: guide('El servicio genuino conecta tu crecimiento personal con el bienestar colectivo.', 'Practicar la empatía y la generosidad fortalece tus vínculos y reduce el desgaste emocional.', 'La verdadera medida del éxito incluye cuánto aportaste a quienes te rodean.'),
      choice: ['¿Qué enseña el proverbio de las rosas amarillas?', ['Que las flores son costosas', 'Que al hacer el bien a otros, tú también recibes paz y alegría', 'Que debes regalar flores cada semana'], 1, 'El perfume en la mano simboliza el bienestar que regresa a quien sirve con sinceridad.'],
      bool: ['Solo las personas millonarias pueden practicar la virtud de servir a los demás.', false, 'Cualquier persona puede servir con escucha, amabilidad, tiempo o conocimiento.']
    }),
    chapter(10, {
      title: 'Virtud 7 · El sendero de diamantes: vive el presente',
      xp: 80,
      scenes: ['Caminar despierto sobre los diamantes del hoy', 'Agradecer las pequeñas maravillas cotidianas'],
      sentences: [
        'El sendero cubierto de diamantes simboliza la séptima virtud: abrazar el presente y disfrutar el camino.',
        'Muchas personas viven atrapadas lamentando errores del ayer o preocupándose por problemas que aún no existen.',
        'Al postergar la felicidad hasta lograr una meta lejana, se pierden los diamantes pequeños que brillan hoy.',
        'Una comida compartida, una charla sincera, una tarde de lluvia o una buena lectura son tesoros cotidianos.',
        'Practicar la gratitud cada mañana entrena tu mirada para notar lo valioso que ya tienes.',
        'El pasado es una escuela para aprender, no una cárcel para quedarse a vivir; el futuro se construye actuando bien hoy.',
        'Estar plenamente presente con tus seres queridos es el mejor regalo que puedes ofrecerles.',
        'La felicidad no es una estación lejana a la que llegas al final, sino la manera en que recorres el viaje.'
      ],
      glossary: {
        'gratitud': term('Reconocer y valorar con alegría lo bueno que tienes hoy.', 'Anotar tres motivos de gratitud cambia tu ánimo.'),
        'presente': term('El momento actual, único instante donde puedes actuar y disfrutar.', 'Vivir el presente reduce la ansiedad.')
      },
      kids: guide('Los diamantes del camino son los momentos bonitos de hoy: jugar, reír, aprender y abrazar a tu familia.', 'No esperes a ser grande para ser feliz; disfruta este día.', 'Símbolo 7: el sendero de diamantes = vivir el presente.'),
      teens: guide('La presencia consciente combate la ansiedad crónica por el futuro y la culpa por el pasado.', 'Disfrutar el proceso mientras avanzas hacia tus metas hace el camino sostenible y rico en sentido.', 'La gratitud diaria reorienta tu atención hacia la abundancia que ya existe en tu vida.'),
      choice: ['¿Qué representan los diamantes en el sendero?', ['La búsqueda de riqueza material', 'Los momentos valiosos del presente que debemos disfrutar hoy', 'Un tesoro escondido en la montaña'], 1, 'Simbolizan las pequeñas maravillas cotidianas que pasamos por alto cuando vivimos apurados.'],
      bool: ['La felicidad solo llega cuando cumples absolutamente todas tus metas futuras.', false, 'La felicidad se cultiva en el camino, valorando el presente mientras creces.']
    }),
    chapter(11, {
      title: 'El poder de los rituales de la mañana',
      scenes: ['La primera hora tranquila del día', 'Lectura, movimiento y gratitud al despertar'],
      sentences: [
        'Julián explicó que las grandes filosofías no cambian nada si no se bajan a rutinas concretas cada mañana.',
        'La forma en que empiezas la primera hora del día suele marcar el tono emocional de las siguientes quince horas.',
        'Si despiertas corriendo y mirando noticias o redes sociales al instante, tu mente arranca en modo estrés.',
        'En cambio, levantarte apenas veinte o treinta minutos antes para dedicarte tiempo de calidad transforma tu jornada.',
        'Puedes combinar diez minutos de silencio o respiración, diez minutos de movimiento suave y diez minutos de lectura formativa.',
        'Ese pequeño espacio te permite recordar tus metas del día antes de que las urgencias ajenas te atrapen.',
        'No se trata de una rutina rígida e imposible, sino de un regalo diario que te haces a ti mismo.',
        'Cuando conquistas tu mañana con calma, enfrentas el resto del día con mucha más claridad.'
      ],
      glossary: {
        'jornada': term('Todo el transcurso del día desde la mañana hasta la noche.', 'Empezar con calma mejoró toda su jornada.'),
        'formativa': term('Lectura o actividad que te enseña algo útil para crecer.', 'Dedica diez minutos a una lectura formativa.')
      },
      kids: guide('Empezar la mañana con calma, estirándote y leyendo un poquito hace que todo el día salga mejor.', 'Evita empezar el día apurado o pegado a las pantallas.', 'Hábito clave: una mañana tranquila y positiva.'),
      teens: guide('Una rutina matutina breve protege tu atención antes de que entren las demandas externas.', 'Combinar calma mental, activación física y aprendizaje crea impulso positivo desde temprano.', 'Ajusta la duración a tu realidad, pero cuida la constancia diaria.'),
      choice: ['¿Por qué es importante cuidar la primera hora de la mañana?', ['Porque marca el ritmo y la claridad mental del resto del día', 'Porque después ya no se puede aprender', 'Para dormir menos horas'], 0, 'Iniciar con calma y foco evita pasar todo el día reaccionando al estrés.'],
      bool: ['Revisar el celular con prisa apenas abres los ojos ayuda a tener una mañana serena.', false, 'Arrancar con pantallas y prisas suele activar el estrés desde el primer minuto.']
    }),
    chapter(12, {
      title: 'Superar el miedo y las excusas',
      scenes: ['El miedo visto como una señal para crecer', 'Dar el primer paso a pesar de las dudas'],
      sentences: [
        'Al escuchar todas estas ideas, Juan confesó que tenía miedo de intentarlo y volver a caer en sus viejos hábitos.',
        'Julián sonrió y le explicó que el miedo no es un enemigo que deba paralizarte, sino una señal de que estás creciendo.',
        'Casi todos los límites que creemos tener nacen de historias antiguas que nos repetimos sin cuestionarlas.',
        'El secreto no es esperar a que el miedo desaparezca por completo, sino avanzar un paso pequeño incluso sintiendo dudas.',
        'Cada vez que actúas a pesar del temor, descubres que el obstáculo era mucho más pequeño de lo que imaginabas.',
        'Los errores tampoco significan fracaso: son lecciones valiosas que te enseñan cómo hacerlo mejor la próxima vez.',
        'Suelta la búsqueda de perfección y concéntrate en progresar con humildad cada semana.',
        'La valentía consiste en seguir caminando hacia la persona que deseas ser.'
      ],
      glossary: {
        'paralizar': term('Detenerte por completo a causa del miedo o la duda.', 'No dejes que el miedo a equivocarte te paralice.'),
        'valentía': term('Decisión de actuar con firmeza aunque sientas nervios.', 'Preguntar en clase cuando tienes dudas es valentía.')
      },
      kids: guide('Sentir nervios antes de probar algo nuevo es normal; ser valiente es intentarlo de todas formas.', 'Equivocarse no es malo: es la forma en que aprendemos.', 'Clave: da el primer paso aunque sientas miedo.'),
      teens: guide('La mayoría de las barreras son creencias autolimitantes que se disuelven solo con acción real.', 'Tratar cada tropiezo como retroalimentación elimina el miedo al fracaso y acelera el crecimiento.', 'El coraje no es ausencia de miedo, sino compromiso superior al miedo.'),
      choice: ['¿Cómo describe Julián el papel de los errores en el camino?', ['Como señales para rendirse', 'Como lecciones valiosas que te ayudan a mejorar', 'Como algo que nunca les pasa a los sabios'], 1, 'Los errores son parte natural del aprendizaje y muestran qué ajustar.'],
      bool: ['Debes esperar a no sentir absolutamente nada de miedo antes de intentar un cambio.', false, 'La valentía consiste en dar pasos pequeños incluso cuando existen dudas.']
    }),
    chapter(13, {
      title: 'El legado: convertir la sabiduría en acción',
      xp: 100,
      scenes: ['Juan decide transformar su propia vida', 'Compartir la luz con quienes te rodean'],
      sentences: [
        'Al llegar el amanecer, la conversación entre Julián y Juan había terminado, pero un nuevo capítulo comenzaba para ambos.',
        'Juan comprendió que saber las siete virtudes de memoria no servía de nada si no las practicaba desde esa misma mañana.',
        'Decidió equilibrar su trabajo, recuperar tiempo con su familia, cuidar su salud y vivir con propósito y gratitud.',
        'Antes de despedirse, Julián le recordó que el verdadero liderazgo empieza por liderarte a ti mismo.',
        'Cada persona que vive con calma, disciplina y bondad inspira silenciosamente a su comunidad sin necesidad de discursos largos.',
        'No hace falta mudarse a una montaña lejana para aplicar esta filosofía: el verdadero entrenamiento ocurre en tu vida cotidiana.',
        'Empieza hoy con una sola virtud, una pequeña promesa cumplida y una actitud agradecida.',
        'Al final, tu mayor legado no será lo que acumulaste, sino en quién te convertiste y a cuántas personas ayudaste.'
      ],
      glossary: {
        'legado': term('Huella valiosa y enseñanzas que dejas en el mundo y en otros.', 'Su mayor legado fue la bondad hacia sus estudiantes.'),
        'cotidiana': term('Relacionada con la vida diaria y normal de cada día.', 'La sabiduría se demuestra en la vida cotidiana.')
      },
      kids: guide('De nada sirve aprender cosas buenas si no las usas; empieza hoy mismo con un pequeño cambio.', 'Tu mejor regalo al mundo es ser amable, esforzado y feliz.', 'Mensaje final: convierte lo aprendido en acciones diarias.'),
      teens: guide('La síntesis final une las siete virtudes en acción cotidiana: autoliderazgo, propósito, presencia y contribución.', 'El cambio real no requiere huir de tus responsabilidades, sino transformar cómo las vives cada día.', 'El legado se construye en las decisiones pequeñas que tomas hoy.'),
      choice: ['¿Cuál es el paso más importante después de aprender las siete virtudes?', ['Memorizarlas sin cambiar nada', 'Aplicarlas poco a poco en la vida cotidiana desde hoy', 'Mudarse lejos de todos'], 1, 'La sabiduría solo transforma tu vida cuando se vuelve práctica diaria.'],
      bool: ['Para vivir las enseñanzas de esta guía es obligatorio abandonar tu ciudad e irte a una montaña.', false, 'El objetivo es aplicar calma, disciplina y propósito en tu vida diaria actual.']
    })
  ];
})();
