/* Los 7 hábitos de la gente altamente efectiva (Guía interactiva educativa 100% original):
   10 capítulos en 4 etapas cubriendo paradigmas, victoria privada, victoria pública y renovación. */
(() => {
  'use strict';
  const book = (window.WannaVerseCatalog || []).find(b => b.id === 'siete-habitos');
  if (!book) return;

  const STAGES = [
    'Etapa 1 · Paradigmas y principios',
    'Etapa 2 · Victoria privada (Hábitos 1–3)',
    'Etapa 3 · Victoria pública (Hábitos 4–6)',
    'Etapa 4 · Renovación y maestría (Hábito 7)'
  ];
  const term = (meaning, example) => ({ meaning, example });
  const guide = (summary, meaning, characters) => ({ summary, meaning, characters });

  const chapter = (number, c) => {
    const stage = number <= 2 ? 1 : number <= 5 ? 2 : number <= 8 ? 3 : 4;
    return {
      id: 'sh-' + number,
      stage,
      stageTitle: STAGES[stage - 1],
      number,
      title: 'Cap. ' + number + ': ' + c.title,
      duration: '2 min',
      xp: c.xp || 50,
      illustrations: c.scenes.map((caption, i) => ({
        src: 'assets/illustrations/siete-habitos/cap-' + number + '-' + (i + 1) + '.svg',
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

  book.title = 'Los 7 hábitos de la gente altamente efectiva (Guía · 10 Capítulos)';
  book.chapters = [
    chapter(1, {
      title: 'De adentro hacia afuera: cambiar tus paradigmas',
      scenes: ['Los lentes con los que miras el mundo', 'La ética del carácter sobre los atajos rápidos'],
      sentences: [
        'Muchas veces intentamos mejorar nuestra vida con trucos rápidos de imagen, pero los cambios profundos siempre ocurren de adentro hacia afuera.',
        'Un paradigma es como los lentes con los que miras el mundo: si tus lentes están empañados o equivocados, interpretarás mal lo que ocurre.',
        'Por ejemplo, si juzgas a un compañero callado pensando que es antipático y luego descubres que está pasando un mal día, tu mirada cambia en un segundo.',
        'Para lograr resultados distintos y duraderos, no basta cambiar técnicas superficiales: debemos revisar cómo vemos las cosas y quiénes somos.',
        'La efectividad duradera se apoya en principios universales como la honestidad, la responsabilidad, el respeto y la constancia.',
        'A diferencia de las modas pasajeras, los principios son como leyes naturales: siempre funcionan a largo plazo.',
        'El camino de madurez pasa de la dependencia (necesitar de otros para todo) a la independencia y finalmente a la interdependencia (colaborar en equipo).',
        'Antes de pedir que cambie el mundo afuera, empieza afinando tus propios lentes.'
      ],
      glossary: {
        'paradigma': term('Manera o mapa mental con el que interpretas la realidad.', 'Conocer la historia completa cambió su paradigma.'),
        'interdependencia': term('Capacidad de personas independientes de colaborar juntas para lograr más.', 'Un gran equipo funciona con interdependencia.')
      },
      kids: guide('Un paradigma es como los lentes con los que ves las cosas; cambiar tu mirada te ayuda a entender mejor a todos.', 'Ser honesto, amable y responsable siempre funciona mejor que los atajos.', 'Base: cambia de adentro hacia afuera.'),
      teens: guide('La ética del carácter supera a las técnicas cosméticas porque transforma la raíz de tus decisiones.', 'Cuestionar tus propios paradigmas evita prejuicios y abre soluciones que antes eran invisibles.', 'La verdadera madurez no termina en ser independiente, sino en saber cooperar con otros.'),
      choice: ['¿Qué es un paradigma según esta guía?', ['Un tipo de horario escolar', 'El mapa mental o los "lentes" con los que interpretas el mundo', 'Una regla matemática'], 1, 'Nuestro paradigma define cómo vemos a las personas y las situaciones.'],
      bool: ['La interdependencia (colaborar con otros) es un nivel superior a trabajar siempre aislado.', true, 'Las personas independientes logran resultados mucho mayores cuando colaboran en equipo.']
    }),
    chapter(2, {
      title: 'Equilibrio entre resultados y cuidar tu capacidad',
      scenes: ['Producción vs. capacidad de producción', 'Definir un hábito: conocimiento, habilidad y deseo'],
      sentences: [
        'La verdadera efectividad no consiste en exigirte hasta agotarte para sacar un resultado rápido hoy.',
        'Al igual que en la fábula de los huevos de oro, necesitas cuidar tanto los resultados que produces como la capacidad que te permite producirlos.',
        'Si estudias sin dormir toda la semana, quizás pases un examen, pero tu salud y tu memoria quedarán agotadas para los siguientes.',
        'En las relaciones ocurre lo mismo: cuidar la confianza con pequeños gestos amables es como hacer depósitos en una cuenta bancaria emocional.',
        'Este libro define un hábito en la intersección de tres elementos: conocimiento (qué hacer), habilidad (cómo hacerlo) y deseo (querer hacerlo).',
        'Para formar un buen hábito necesitamos trabajar esas tres piezas juntas con paciencia.',
        'Los primeros tres hábitos construyen tu Victoria Privada: dominio de ti mismo, propósito y organización.',
        'Solo cuando te lideras bien a ti mismo estás listo para construir grandes equipos en la Victoria Pública.'
      ],
      glossary: {
        'efectividad': term('Lograr buenos resultados cuidando al mismo tiempo tu salud y tus relaciones.', 'La efectividad equilibra metas y bienestar.'),
        'cuenta emocional': term('Nivel de confianza acumulado con alguien mediante gestos de respeto.', 'Cumplir tu palabra deposita en la cuenta emocional.')
      },
      kids: guide('Un hábito une tres cosas: saber qué hacer, saber cómo hacerlo y tener ganas de practicarlo.', 'Cuida tu salud y tus amistades igual que cuidas tus metas.', 'Los 3 ingredientes de todo hábito.'),
      teens: guide('El equilibrio P/CP (Producción / Capacidad de Producción) evita el agotamiento y protege activos físicos, mentales y relacionales.', 'La Victoria Privada precede siempre a la Victoria Pública: el autoliderazgo es la base del liderazgo grupal.', 'Construir confianza continua funciona como capital acumulado para los momentos difíciles.'),
      choice: ['¿Cuáles son los tres elementos que forman un hábito?', ['Suerte, dinero y tiempo', 'Conocimiento, habilidad y deseo', 'Prisa, presión y obligación'], 1, 'Saber qué hacer, cómo hacerlo y querer hacerlo consolidan un hábito.'],
      bool: ['Agotar tu salud para conseguir un resultado rápido es un ejemplo de alta efectividad.', false, 'La efectividad cuida tanto los resultados como la capacidad de sostenerlos a futuro.']
    }),
    chapter(3, {
      title: 'Hábito 1 · Sé proactivo: toma las riendas de tu respuesta',
      scenes: ['Círculo de preocupación vs. círculo de influencia', 'Elegir tu respuesta sin culpar al clima'],
      sentences: [
        'El primer hábito de la victoria privada es ser proactivo: asumir responsabilidad por tus propias decisiones y actitudes.',
        'Una persona reactiva depende del clima, del humor de otros o de las circunstancias; si alguien la trata mal, responde igual de mal.',
        'Una persona proactiva lleva su propio clima interior: elige responder según sus valores incluso cuando el día se complica.',
        'Puedes notar la diferencia en el lenguaje: el reactivo dice «no puedo hacer nada, así soy yo», mientras el proactivo dice «veamos qué opciones tengo».',
        'Una herramienta poderosa es distinguir tu círculo de preocupación (cosas que no controlas) de tu círculo de influencia (cosas sobre las que sí puedes actuar).',
        'Si dedicas tu energía a quejarte de lo que no controlas, te sientes impotente y tu influencia se encoge.',
        'Si te enfocas en mejorar tus hábitos, tu actitud y tus acciones, tu círculo de influencia crece poco a poco.',
        'Ser proactivo te convierte en el autor de tu vida en lugar de un simple espectador.'
      ],
      glossary: {
        'proactivo': term('Persona que toma iniciativa y elige con responsabilidad cómo actuar.', 'Ser proactivo te ayuda a buscar soluciones en vez de excusas.'),
        'reactivo': term('Que responde por impulso según lo que pasa afuera sin elegir con calma.', 'Gritar porque otro gritó es una respuesta reactiva.')
      },
      kids: guide('Ser proactivo significa elegir buenas respuestas y buscar soluciones en vez de culpar siempre a los demás.', 'Enfócate en lo que tú sí puedes hacer hoy.', 'Hábito 1: sé proactivo.'),
      teens: guide('La proactividad concentra tu energía en tu círculo de influencia en lugar de desgastarte en quejas improductivas.', 'Cambiar el lenguaje de impotencia por lenguaje de elección devuelve control real sobre tu rutina.', 'Tú no controlas todo lo que ocurre, pero sí controlas tu siguiente paso.'),
      choice: ['¿Dónde enfoca su energía una persona proactiva?', ['En quejarse de cosas que no puede cambiar', 'En su círculo de influencia: sus propias decisiones, hábitos y actitudes', 'En culpar a las circunstancias'], 1, 'Actuar sobre lo que sí depende de ti amplía tu impacto real.'],
      bool: ['Ser proactivo significa que nunca te pasan cosas injustas o difíciles.', false, 'Significa que, incluso ante dificultades, eliges responder con responsabilidad y valores.']
    }),
    chapter(4, {
      title: 'Hábito 2 · Empieza con un fin en mente',
      scenes: ['Crear las cosas dos veces: primero en la mente', 'Escribir tu misión personal'],
      sentences: [
        'El segundo hábito invita a imaginar con claridad hacia dónde quieres llegar antes de empezar a correr.',
        'Todas las cosas se crean dos veces: primero en la mente como diseño o plano, y después en la realidad con acciones concretas.',
        'Un arquitecto nunca empieza a pegar ladrillos sin un plano; de igual forma, conviene diseñar tus metas antes de llenar tu agenda.',
        'De nada sirve subir muy rápido una escalera si está apoyada en la pared equivocada.',
        'Una herramienta clásica de este hábito es escribir un enunciado de misión personal: qué valores defiendes, qué tipo de persona quieres ser y qué aporte deseas dejar.',
        'Tener clara tu brújula personal te facilita tomar decisiones difíciles cuando aparecen presiones sociales o distracciones.',
        'También ayuda antes de un proyecto escolar, un viaje o una conversación importante: visualiza qué resultado bueno quieres lograr.',
        'El hábito uno te dice que eres el programador de tu vida; el hábito dos te invita a escribir el programa.'
      ],
      glossary: {
        'misión personal': term('Declaración breve de tus valores principales y el rumbo que eliges para tu vida.', 'Su misión personal le recordó priorizar a su familia y sus estudios.'),
        'brújula': term('Guía interior de valores que te orienta cuando tienes dudas.', 'Tus principios son tu mejor brújula.')
      },
      kids: guide('Antes de empezar algo importante, imagina cómo quieres que quede y qué tipo de persona buena quieres ser.', 'Tener un mapa claro te evita perderte en el camino.', 'Hábito 2: empieza con un fin en mente.'),
      teens: guide('La creación mental previa alinea tus esfuerzos cotidianos con tus valores de largo plazo.', 'Definir una misión personal funciona como filtro para evitar perseguir metas ajenas que no te llenan.', 'El liderazgo personal consiste en elegir la pared correcta antes de trepar la escalera.'),
      choice: ['¿Qué significa que todas las cosas se crean dos veces?', ['Que siempre salen mal la primera vez', 'Primero se diseñan en la mente con claridad y luego se construyen en la práctica', 'Que debes copiar siempre dos veces'], 1, 'Tener visión y diseño previos evita esfuerzos desordenados.'],
      bool: ['Subir muy rápido una escalera sirve de mucho aunque esté apoyada en la pared equivocada.', false, 'La velocidad sin dirección correcta solo te aleja más rápido de lo que importa.']
    }),
    chapter(5, {
      title: 'Hábito 3 · Pon primero lo primero',
      xp: 80,
      scenes: ['La matriz de lo urgente y lo importante', 'Invertir tiempo en el Cuadrante 2'],
      sentences: [
        'Si el hábito dos te ayuda a definir qué es importante, el hábito tres consiste en organizar tu semana para hacerlo realidad.',
        'Una herramienta famosa divide tus tareas en cuatro cuadrantes según dos criterios: si son urgentes y si son importantes.',
        'El Cuadrante 1 son crisis urgentes e importantes (estudiar la noche antes de un examen); el Cuadrante 3 son interrupciones urgentes pero poco importantes.',
        'El Cuadrante 4 son distracciones puras que no son ni urgentes ni importantes, como perder horas navegando sin rumbo.',
        'El secreto de las personas altamente efectivas es invertir más tiempo en el Cuadrante 2: lo importante que aún NO es urgente.',
        'Planear con calma, estudiar a tiempo, hacer ejercicio, leer y cuidar tus relaciones viven en el Cuadrante 2.',
        'Cuando dedicas horas al Cuadrante 2, evitas muchas crisis del futuro y vives con menos estrés.',
        'Pon las «piedras grandes» primero en tu agenda semanal y aprende a decir que no con respeto a lo que distrae.'
      ],
      glossary: {
        'urgente': term('Algo que pide atención inmediata, aunque a veces no sea tan valioso.', 'Un mensaje ruidoso puede ser urgente pero no importante.'),
        'Cuadrante 2': term('Actividades importantes hechas con anticipación: prevención, estudio, salud y relaciones.', 'Invertir en el Cuadrante 2 reduce las crisis.')
      },
      kids: guide('Haz primero las tareas importantes con tiempo para no andar corriendo a última hora ni estresado.', 'Pon primero lo más valioso y deja el juego libre para después.', 'Hábito 3: pon primero lo primero.'),
      teens: guide('La gestión del tiempo efectiva no consiste en hacer más cosas rápido, sino en proteger espacio para el Cuadrante 2.', 'Planificar por semana con base en tus roles y prioridades reduce el modo "apagar incendios".', 'Decir un sí fuerte a tus prioridades te da claridad para decir no a lo trivial.'),
      choice: ['¿Qué tipo de actividades pertenecen al valioso Cuadrante 2?', ['Distracciones sin sentido', 'Actividades importantes hechas con tiempo, como estudiar, planear y cuidar tu salud', 'Emergencias de último minuto'], 1, 'El Cuadrante 2 construye resultados sólidos y previene crisis innecesarias.'],
      bool: ['Todo lo que suena urgente o vibra en el celular es automáticamente lo más importante.', false, 'Muchas interrupciones urgentes solo roban tiempo a lo verdaderamente valioso.']
    }),
    chapter(6, {
      title: 'Hábito 4 · Piensa en Ganar-Ganar',
      scenes: ['Abundancia frente a escasez', 'Acuerdos donde ambas partes salen felices'],
      sentences: [
        'Al pasar a la Victoria Pública —cómo trabajamos y convivimos con otros— el hábito cuatro propone pensar en Ganar-Ganar.',
        'Muchas personas ven la vida como una competencia donde para que yo gane, alguien más tiene que perder.',
        'Ganar-Ganar nace de una mentalidad de abundancia: creer que hay suficiente éxito, aprendizaje y bienestar para compartir.',
        'En un acuerdo Ganar-Ganar buscas soluciones creativas donde tanto tú como la otra persona queden satisfechos y comprometidos.',
        'Si solo piensas en Ganar-Perder, quizá saques ventaja una vez, pero pierdes la confianza de la otra persona para el futuro.',
        'Si siempre cedes en Perder-Ganar para evitar conflictos, acumulas resentimiento silencioso.',
        'Ganar-Ganar combina dos virtudes a la vez: valentía para expresar tus necesidades y consideración profunda hacia las necesidades del otro.',
        'Y cuando no es posible un acuerdo justo para ambos, es mejor elegir «No hay trato» con respeto antes que lastimar la relación.'
      ],
      glossary: {
        'abundancia': term('Creencia sana de que el éxito compartido multiplica oportunidades para todos.', 'Pensar con abundancia facilita colaborar.'),
        'consideración': term('Respeto sincero por los sentimientos y necesidades de la otra persona.', 'Ganar-Ganar une valentía y consideración.')
      },
      kids: guide('En vez de pelear para que uno gane y otro pierda, busca acuerdos donde todos queden contentos.', 'Compartir ideas y ser justo construye amistades duraderas.', 'Hábito 4: piensa en Ganar-Ganar.'),
      teens: guide('Ganar-Ganar no es una técnica blanda, sino un marco ético y estratégico que construye relaciones de largo plazo.', 'Requiere equilibrio entre coraje para defender tus intereses y empatía para cuidar los ajenos.', 'La opción "Ganar-Ganar o No hay trato" protege la honestidad en cualquier negociación.'),
      choice: ['¿Qué dos cualidades combina el pensamiento Ganar-Ganar?', ['Egoísmo y prisa', 'Valentía para expresar tus ideas y consideración por el otro', 'Ceder siempre en silencio'], 1, 'Equilibra el respeto propio con el respeto hacia la otra persona.'],
      bool: ['Pensar en Ganar-Ganar significa ceder siempre aunque el acuerdo sea injusto para ti.', false, 'Eso sería Perder-Ganar; Ganar-Ganar busca beneficio real para ambas partes.']
    }),
    chapter(7, {
      title: 'Hábito 5 · Busca primero entender, luego ser entendido',
      scenes: ['Escucha empática con ojos y corazón', 'Diagnosticar antes de recetar'],
      sentences: [
        'Imagina a un médico que te entrega sus propios anteojos sin examinarte y te dice «a mí me sirven, úsalos tú también».',
        'En nuestras conversaciones hacemos algo parecido cuando damos consejos apresurados sin haber escuchado realmente a la otra persona.',
        'El hábito cinco propone una regla de oro de comunicación: busca primero comprender con profundidad antes de pedir que te comprendan.',
        'La mayoría escucha con la intención de responder, juzgar o contar su propia historia, en lugar de escuchar para entender.',
        'La escucha empática significa prestar atención a las palabras, al tono de voz y a los sentimientos del otro, reflejando con tus palabras lo que entendiste.',
        'Cuando alguien siente que lo comprendiste de verdad, baja sus defensas y queda completamente abierto a escuchar tu punto de vista.',
        'Luego llega la segunda mitad del hábito: expresar tus ideas con claridad, calma y respeto.',
        'Comprender primero es el mayor depósito que puedes hacer en la confianza de cualquier relación.'
      ],
      glossary: {
        'escucha empática': term('Escuchar con atención plena para comprender tanto las ideas como las emociones del otro.', 'La escucha empática calmó la discusión en minutos.'),
        'diagnosticar': term('Entender bien la situación real antes de proponer soluciones.', 'Un buen consejo empieza por diagnosticar escuchando.')
      },
      kids: guide('Antes de dar consejos o defenderte, escucha con mucha atención cómo se siente la otra persona.', 'Cuando entiendes primero a tu amigo, luego él también te escuchará a ti.', 'Hábito 5: escucha primero para entender.'),
      teens: guide('La escucha empática transforma conflictos porque satisface la necesidad humana básica de ser comprendido.', 'Evita respuestas autobiográficas (juzgar, aconsejar rápido o comparar contigo) hasta haber entendido bien la perspectiva ajena.', 'Comprender no implica estar de acuerdo en todo, sino respetar la realidad del otro antes de dialogar.'),
      choice: ['¿Por qué se compara escuchar mal con un médico que receta sin examinar?', ['Porque los médicos hablan rápido', 'Porque damos consejos apresurados sin entender primero el problema real del otro', 'Porque nadie necesita consejos'], 1, 'Entender bien la situación es indispensable antes de proponer soluciones.'],
      bool: ['La escucha empática consiste en esperar en silencio tu turno para decir que tienes la razón.', false, 'Consiste en comprender sinceramente los pensamientos y emociones de quien habla.']
    }),
    chapter(8, {
      title: 'Hábito 6 · Sinergiza: el todo es mayor que la suma',
      xp: 80,
      scenes: ['Valorar las diferencias dentro del equipo', 'Crear una tercera alternativa mejor'],
      sentences: [
        'La sinergia ocurre cuando dos o más personas combinan sus fortalezas diferentes y logran un resultado superior al que cada una conseguiría por separado.',
        'En la naturaleza, dos árboles cercanos entrelazan sus raíces bajo tierra y juntos resisten tormentas que derribarían a uno solo.',
        'El secreto de la sinergia no es que todos piensen igual, sino valorar las diferencias como una riqueza.',
        'Si dos personas tienen exactamente la misma opinión en todo, una de ellas sobra para aportar una mirada nueva.',
        'Cuando hay un desacuerdo y ambos practican Ganar-Ganar y escucha empática, pueden descubrir una tercera alternativa mejor que la idea inicial de cada uno.',
        'No se trata de conformarse a medias, sino de crear juntos algo creativo que supere las dos propuestas originales.',
        'En grupos de estudio, familia o trabajo, respetar talentos distintos —creativos, organizados, analíticos— vuelve al equipo imparable.',
        'Celebrar lo que el otro ve distinto a ti es la puerta a la verdadera innovación.'
      ],
      glossary: {
        'sinergia': term('Cooperación creativa donde el resultado unido supera a la suma de esfuerzos aislados.', 'La sinergia del equipo hizo brillar la presentación.'),
        'tercera alternativa': term('Solución nueva y mejor creada entre todos al superar un desacuerdo.', 'Encontraron una tercera alternativa que encantó a ambos.')
      },
      kids: guide('Cuando juntamos ideas diferentes con respeto, inventamos soluciones mejores que las que se nos ocurrían solos.', 'Que tus amigos piensen diferente es una gran ventaja para el equipo.', 'Hábito 6: sinergiza en equipo.'),
      teens: guide('La sinergia convierte la diversidad de perspectivas en creatividad colectiva de alto impacto.', 'Buscar una tercera alternativa supera tanto la imposición como el simple compromiso a medias.', 'Es el fruto natural de combinar autoliderazgo, Ganar-Ganar y escucha empática.'),
      choice: ['¿Cuál es la base de la verdadera sinergia en un equipo?', ['Que todos piensen y hagan todo exactamente igual', 'Valorar las diferencias para crear juntos una tercera alternativa mejor', 'Que una sola persona decida todo'], 1, 'Las diferencias respetadas y combinadas producen soluciones superiores.'],
      bool: ['La sinergia significa que el resultado en equipo es menor que trabajar por separado.', false, 'Al contrario: en la sinergia el resultado conjunto supera la suma de esfuerzos individuales.']
    }),
    chapter(9, {
      title: 'Hábito 7 · Afila la sierra: renueva tus cuatro dimensiones',
      scenes: ['Detenerse a afilar la sierra ahorra horas', 'Cuidar cuerpo, mente, corazón y propósito'],
      sentences: [
        'Imagina a un leñador agotado que lleva horas intentando cortar un árbol con una sierra desafilada y dice no tener tiempo para afilarla.',
        'En la vida diaria cometemos el mismo error cuando trabajamos o estudiamos sin descanso olvidando cuidar nuestra propia energía.',
        'El hábito siete —afilar la sierra— consiste en dedicar tiempo periódico a renovar tus cuatro dimensiones: física, mental, socioemocional y espiritual.',
        'La dimensión física se cuida con buena alimentación, ejercicio regular y descanso reparador.',
        'La dimensión mental se afila leyendo buenos libros, escribiendo, aprendiendo habilidades nuevas y planeando con claridad.',
        'La dimensión socioemocional se nutre cultivando amistades sinceras, empatía, familia y servicio.',
        'La dimensión espiritual se fortalece conectando con tus valores profundos, la naturaleza, el arte o momentos de silencio.',
        'Invertir tiempo en renovarte no es perder el tiempo: es lo que hace sostenibles los otros seis hábitos.'
      ],
      glossary: {
        'renovar': term('Recargar y fortalecer tu cuerpo, mente y ánimo de forma periódica.', 'Descansar bien y leer ayudan a renovar tu energía.'),
        'dimensiones': term('Áreas esenciales que forman tu bienestar completo: física, mental, emocional y de propósito.', 'Cuidar tus cuatro dimensiones te mantiene en equilibrio.')
      },
      kids: guide('Si un lápiz pierde la punta, necesitas sacarle punta; tú también necesitas dormir, moverte, leer y jugar con quienes quieres.', 'Cuidarte a ti mismo te da energía para todo lo demás.', 'Hábito 7: afila la sierra.'),
      teens: guide('La renovación equilibrada en las cuatro dimensiones previene el agotamiento y multiplica tu rendimiento sostenible.', 'Descuidar una sola dimensión —como el sueño o los vínculos— termina arrastrando a las demás.', 'Afilar la sierra semanalmente es la inversión de Cuadrante 2 más rentable de tu vida.'),
      choice: ['¿Qué representa la metáfora de "afilar la sierra"?', ['Trabajar sin parar hasta agotarte', 'Dedicar tiempo regular a renovar tu cuerpo, mente, emociones y propósito', 'Aprender carpintería'], 1, 'Cuidar y renovar tu capacidad te permite rendir mucho mejor con menos desgaste.'],
      bool: ['Descansar, hacer ejercicio y leer son pérdidas de tiempo cuando tienes muchas metas.', false, 'Son parte esencial del Hábito 7 para sostener tu energía y claridad.']
    }),
    chapter(10, {
      title: 'La espiral ascendente: vivir los 7 hábitos cada día',
      xp: 100,
      scenes: ['Aprender, comprometerse y actuar en ciclo continuo', 'Construir una vida con propósito y equilibrio'],
      sentences: [
        'Al reunir los siete hábitos descubres que no son reglas sueltas, sino un sistema completo para crecer toda la vida.',
        'Los hábitos uno, dos y tres te regalan independencia: responsabilidad, propósito claro y orden en tus prioridades.',
        'Los hábitos cuatro, cinco y seis te abren a la interdependencia: acuerdos justos, escucha profunda y trabajo en equipo creativo.',
        'Y el hábito siete envuelve a todos los demás, impulsándote en una espiral ascendente de aprendizaje, compromiso y acción.',
        'Nadie practica los siete hábitos a la perfección todos los días; el progreso real consiste en notar cuándo te desvías y volver con humildad.',
        'Cada mañana puedes elegir un pequeño hábito que entrenar: escuchar mejor hoy, cumplir tu prioridad principal o cuidar tu descanso.',
        'Recuerda que los cambios pequeños sostenidos con principios sólidos transforman tu carácter y tus relaciones.',
        'Cuando vives de adentro hacia afuera, te conviertes en un ejemplo positivo para tu familia, tus amigos y tu comunidad.'
      ],
      glossary: {
        'espiral ascendente': term('Ciclo continuo en el que aprendes, te comprometes y mejoras cada vez a un nivel más alto.', 'Practicar los hábitos crea una espiral ascendente de crecimiento.'),
        'sistema': term('Conjunto de hábitos conectados que se fortalecen entre sí.', 'Los siete hábitos funcionan como un sistema integrado.')
      },
      kids: guide('Los siete hábitos trabajan juntos como un equipo para ayudarte a crecer, ser buen amigo y cumplir tus sueños.', 'Elige hoy uno de los siete hábitos y ponlo en práctica.', 'Cierre: aprende, comprométete y actúa.'),
      teens: guide('La espiral ascendente de aprender, comprometerse y hacer convierte los siete hábitos en un estilo de vida evolutivo.', 'Dominar primero tu liderazgo interior y luego tus relaciones crea resultados sostenibles y éticos.', 'La efectividad real se mide en paz mental, contribución y relaciones de confianza.'),
      choice: ['¿Cómo se organizan los 7 hábitos en el mapa completo del libro?', ['Siete reglas sin relación entre sí', 'Victoria Privada (1–3), Victoria Pública (4–6) y Renovación (7)', 'Solo consejos para estudiar exámenes'], 1, 'Primero te lideras a ti mismo, luego colaboras con otros y te renuevas continuamente.'],
      bool: ['Para beneficiarte de los 7 hábitos debes practicarlos todos a la perfección desde el primer día.', false, 'Es una espiral de aprendizaje continuo que se fortalece paso a paso cada día.']
    })
  ];
})();
