/* Hábitos Atómicos (Guía interactiva educativa 100% original):
   20 capítulos organizados en 5 etapas estilo Duolingo para comprender y aplicar
   los principios de cambio de hábitos sin reproducir texto literal del libro. */
(() => {
  'use strict';
  const book = (window.WannaVerseCatalog || []).find(b => b.id === 'habitos-atomicos');
  if (!book) return;

  const STAGES = [
    'Etapa 1 · Fundamentos de los hábitos',
    'Etapa 2 · 1.ª Ley: Hacerlo obvio',
    'Etapa 3 · 2.ª Ley: Hacerlo atractivo',
    'Etapa 4 · 3.ª Ley: Hacerlo sencillo',
    'Etapa 5 · 4.ª Ley y tácticas avanzadas'
  ];
  const term = (meaning, example) => ({ meaning, example });
  const guide = (summary, meaning, characters) => ({ summary, meaning, characters });

  const chapter = (number, c) => {
    const stage = Math.ceil(number / 4);
    return {
      id: 'ha-' + number,
      stage,
      stageTitle: STAGES[stage - 1],
      number,
      title: 'Cap. ' + number + ': ' + c.title,
      duration: '2 min',
      xp: c.xp || 50,
      illustrations: c.scenes.map((caption, i) => ({
        src: 'assets/illustrations/habitos-atomicos/cap-' + number + '-' + (i + 1) + '.svg',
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

  book.title = 'Hábitos Atómicos (Guía Interactiva · 20 Capítulos)';
  book.chapters = [
    chapter(1, {
      title: 'El poder del 1% cada día',
      scenes: ['Pequeños pasos diarios acumulándose', 'La curva exponencial del progreso'],
      sentences: [
        'Muchas personas creen que para transformar su vida necesitan un cambio gigante de la noche a la mañana.',
        'Sin embargo, mejorar apenas un uno por ciento cada día genera resultados extraordinarios cuando pasa el tiempo.',
        'Al principio las mejoras pequeñas casi no se notan, igual que un cubo de hielo que no se derrite hasta llegar a cero grados.',
        'Ese tramo silencioso se conoce como el valle de la desilusión, donde muchos abandonan justo antes de ver avances.',
        'Los hábitos funcionan como el interés compuesto: lo que repites hoy construye tu futuro sin hacer ruido.',
        'Por eso conviene enfocarse menos en metas aisladas y más en diseñar sistemas diarios que puedas sostener.',
        'Las metas marcan la dirección, pero los sistemas son los que realmente te hacen avanzar cada semana.',
        'Si mejoras tu rutina un poquito hoy, el tiempo trabajará a tu favor en lugar de en tu contra.'
      ],
      glossary: {
        'sistema': term('Conjunto de pasos y rutinas diarias que te llevan a un resultado.', 'Leer 10 minutos cada noche es un buen sistema.'),
        'exponencial': term('Crecimiento que empieza lento y luego se acelera con mucha fuerza.', 'El ahorro constante tiene un efecto exponencial.')
      },
      kids: guide('Mejorar un poquito cada día parece poco al inicio, pero con los meses hace una gran diferencia.', 'No te rindas si no ves resultados el primer día; cada pequeño intento suma.', 'Concepto clave: el poder del 1% y los sistemas diarios.'),
      teens: guide('Esta guía explica por qué los sistemas diarios superan a las metas ambiciosas sin plan.', 'El progreso real suele ser invisible al principio y explosivo después de superar un umbral.', 'Cambia la pregunta de "qué quiero lograr" a "qué proceso voy a repetir hoy".'),
      choice: ['¿Qué diferencia a una meta de un sistema?', ['La meta es el destino y el sistema es el proceso diario', 'Son exactamente lo mismo', 'El sistema solo sirve para adultos'], 0, 'Las metas definen el rumbo, pero el sistema diario produce el avance real.'],
      bool: ['Si no ves cambios en los primeros tres días significa que tu hábito no funciona.', false, 'Los resultados de los hábitos tardan en hacerse visibles, pero se están acumulando.']
    }),
    chapter(2, {
      title: 'Cambiar tu identidad, no solo tus resultados',
      scenes: ['Tres capas: resultados, procesos e identidad', 'Cada acción es un voto por quién eres'],
      sentences: [
        'Cambiar un hábito cuesta mucho cuando solo piensas en el resultado externo que quieres conseguir.',
        'El cambio más duradero ocurre desde adentro hacia afuera, cuando transformas la identidad que tienes de ti mismo.',
        'No es lo mismo decir que estás intentando leer más que empezar a verte como una persona lectora.',
        'Tu cerebro busca actuar de forma coherente con la historia que te cuentas sobre quién eres.',
        'Cada pequeña acción que realizas funciona como un voto a favor del tipo de persona en quien te conviertes.',
        'No necesitas ser perfecto: basta con acumular más votos positivos que negativos con el paso de las semanas.',
        'Primero decide quién quieres ser y luego demuéstratelo con pequeñas victorias cotidianas.',
        'Cuando el hábito forma parte de tu identidad, deja de sentirse como una obligación pesada.'
      ],
      glossary: {
        'identidad': term('La imagen y creencias que tienes sobre quién eres.', 'Construyó su identidad de deportista entrenando cada martes.'),
        'coherente': term('Que actúa de acuerdo con lo que piensa y dice.', 'Es coherente cuidar tu cuerpo si valoras la salud.')
      },
      kids: guide('Es más fácil mantener un buen hábito cuando te ves como alguien que hace esas cosas con orgullo.', 'Cada vez que cumples una buena acción, das un voto por tu mejor versión.', 'Idea central: los hábitos construyen tu identidad.'),
      teens: guide('Los hábitos basados en identidad duran más porque alinean tus acciones con tu autoimagen.', 'En vez de perseguir un premio temporal, construye pruebas diarias de la persona que quieres ser.', 'Un tropiezo no arruina tu identidad si vuelves a votar a tu favor al día siguiente.'),
      choice: ['¿Qué significa que cada acción es un "voto"?', ['Que debes competir en elecciones', 'Que cada hábito repetido refuerza el tipo de persona que eres', 'Que necesitas pedir permiso a otros'], 1, 'Tus acciones diarias construyen evidencia real de tu identidad.'],
      bool: ['Necesitas ganar el 100% de los votos sin fallar nunca para cambiar tu identidad.', false, 'Basta con acumular una mayoría constante de acciones positivas.']
    }),
    chapter(3, {
      title: 'El bucle de 4 pasos de todo hábito',
      scenes: ['Señal, anhelo, respuesta y recompensa', 'El cerebro automatiza lo que ahorra energía'],
      sentences: [
        'Tu cerebro forma hábitos para ahorrar energía mental y resolver situaciones repetidas en piloto automático.',
        'Todo hábito, bueno o malo, sigue un ciclo de cuatro pasos: señal, anhelo, respuesta y recompensa.',
        'La señal es el detonante que avisa a tu mente que hay una oportunidad cerca, como escuchar una notificación.',
        'El anhelo es el deseo o motivación que sientes, no por el hábito en sí, sino por el cambio de estado que promete.',
        'La respuesta es la acción concreta que realizas, ya sea abrir el celular o abrir un cuaderno.',
        'La recompensa es el alivio o satisfacción final que enseña a tu cerebro a repetir ese ciclo en el futuro.',
        'De este bucle nacen las cuatro leyes prácticas: hacerlo obvio, atractivo, sencillo y satisfactorio.',
        'Entender cómo funciona el ciclo te da el mapa exacto para crear hábitos útiles y desarmar los que te frenan.'
      ],
      glossary: {
        'detonante': term('Estímulo o señal que dispara una acción automática.', 'El sonido del despertador es el detonante de la mañana.'),
        'anhelo': term('Deseo fuerte que impulsa a actuar para sentir alivio o placer.', 'El anhelo de distraerse lleva a mirar redes sociales.')
      },
      kids: guide('Todos los hábitos siguen cuatro pasos: algo te avisa, te dan ganas, actúas y recibes un premio.', 'Si entiendes esos cuatro pasos, puedes inventar buenos hábitos como un juego.', 'Los 4 pasos: señal, anhelo, respuesta y recompensa.'),
      teens: guide('Conocer el bucle neurológico convierte la fuerza de voluntad en diseño inteligente.', 'Cada ley del cambio de conducta ataca directamente uno de los cuatro eslabones del ciclo.', 'Para romper un mal hábito basta invertir las leyes: hacerlo invisible, poco atractivo, difícil e insatisfactorio.'),
      choice: ['¿Cuál es el orden correcto del bucle del hábito?', ['Recompensa, señal, anhelo, respuesta', 'Señal, anhelo, respuesta, recompensa', 'Respuesta, premio, señal, idea'], 1, 'Primero aparece la señal, luego el anhelo, después la acción y al final la recompensa.'],
      bool: ['Los hábitos existen porque el cerebro busca ahorrar esfuerzo en tareas repetitivas.', true, 'Automatizar conductas libera atención para problemas nuevos.']
    }),
    chapter(4, {
      title: 'Hacer consciente lo automático',
      xp: 80,
      scenes: ['El registro diario de tus hábitos actuales', 'Decir en voz alta antes de actuar'],
      sentences: [
        'Antes de cambiar tus rutinas necesitas ver con claridad qué estás haciendo hoy sin darte cuenta.',
        'Como los hábitos se vuelven automáticos, muchas veces repetimos costumbres negativas en completo silencio mental.',
        'Una herramienta sencilla es escribir tu lista diaria de acciones desde que despiertas hasta que duermes.',
        'A cada hábito le pones un signo más si te ayuda, un menos si te perjudica o un igual si es neutro.',
        'No se trata de juzgarte con dureza, sino de observarte como un científico curioso que reúne datos.',
        'Otra técnica útil es señalar y nombrar en voz alta lo que estás a punto de hacer.',
        'Al decir «voy a comer esta galleta aunque no tengo hambre», despiertas tu conciencia y recuperas el control.',
        'El cambio verdadero siempre comienza con la atención consciente.'
      ],
      glossary: {
        'registro': term('Lista ordenada donde anotas hechos para analizarlos después.', 'Hizo un registro de sus hábitos de la semana.'),
        'consciente': term('Hacer algo dándote cuenta con claridad de por qué lo haces.', 'Tomar pausas te ayuda a decidir de forma consciente.')
      },
      kids: guide('Anotar lo que haces en un día normal te ayuda a descubrir qué hábitos te suman y cuáles no.', 'No puedes mejorar algo si primero no te das cuenta de que lo estás haciendo.', 'Herramienta: la tabla de hábitos (+, -, =).'),
      teens: guide('La auditoría personal elimina el piloto automático y expone patrones ocultos de tiempo y energía.', 'Verbalizar un impulso antes de ejecutarlo frena la reacción automática y te devuelve capacidad de elección.', 'Evalúa cada hábito según si te acerca o te aleja de tu identidad deseada.'),
      choice: ['¿Para qué sirve la tabla de hábitos con signos +, - y =?', ['Para castigarte por tus errores', 'Para hacer conscientes tus rutinas actuales sin juzgarte', 'Para presumir en redes'], 1, 'Permite observar objetivamente qué conductas te acercan o alejan de tus metas.'],
      bool: ['Nombrar en voz alta un mal hábito antes de hacerlo ayuda a frenarlo.', true, 'Pasar la acción del piloto automático a la conciencia reduce los impulsos.']
    }),
    chapter(5, {
      title: 'La mejor forma de empezar un hábito nuevo',
      scenes: ['Definir hora y lugar exactos', 'Apilar un hábito nuevo sobre uno existente'],
      sentences: [
        'Muchas buenas intenciones fracasan no por falta de motivación, sino por falta de claridad.',
        'Decir «voy a estudiar más» es demasiado vago; tu cerebro necesita saber exactamente cuándo y dónde actuar.',
        'Una intención de implementación sigue esta fórmula: haré tal conducta, a tal hora, en tal lugar.',
        'Además puedes usar el apilamiento de hábitos, que conecta una acción nueva con algo que ya haces todos los días.',
        'Por ejemplo: después de cepillarme los dientes por la noche, leeré dos páginas de mi libro.',
        'Al apoyarte en rutinas ya consolidadas, aprovechas las conexiones que tu cerebro ya tiene activas.',
        'El secreto está en elegir un ancla muy específica y con la misma frecuencia que el hábito deseado.',
        'Cuando el dónde y el cuándo están claros, dejas de esperar a tener ganas para actuar.'
      ],
      glossary: {
        'apilamiento': term('Unir un hábito nuevo justo después de uno que ya haces siempre.', 'El apilamiento facilita recordar la nueva rutina.'),
        'ancla': term('Hábito fijo y diario que sirve de señal para empezar otro.', 'Servirse el café de la mañana es una buena ancla.')
      },
      kids: guide('Si decides la hora exacta o pegas tu nuevo hábito después de algo que ya haces, no se te olvida.', 'Decir "después de cenar, leeré 5 minutos" funciona mejor que "algún día leeré".', 'Técnicas: hora y lugar exactos + apilamiento de hábitos.'),
      teens: guide('La claridad vence a la motivación pasajera mediante intenciones de implementación y habit stacking.', 'Anclar una conducta nueva a un disparador diario reduce la fricción de decidir cuándo empezar.', 'Cuanto más concreta sea la señal, menor es la probabilidad de postergar.'),
      choice: ['¿Cuál es un buen ejemplo de apilamiento de hábitos?', ['Leeré cuando tenga tiempo libre', 'Después de servirme el desayuno, escribiré tres metas del día', 'Prometo ser más organizado este año'], 1, 'Conecta el hábito nuevo justo después de una rutina fija que ya existe.'],
      bool: ['Tener mucha motivación importa más que definir cuándo y dónde harás el hábito.', false, 'Los estudios muestran que definir hora y lugar multiplica el cumplimiento.']
    }),
    chapter(6, {
      title: 'El entorno importa más que la motivación',
      scenes: ['Diseñar tu espacio para ver el libro', 'Un lugar para cada actividad'],
      sentences: [
        'Solemos pensar que elegimos todo con pura fuerza de voluntad, pero el entorno moldea gran parte de nuestras decisiones.',
        'Si dejas el celular sobre tu almohada y el libro guardado en un cajón, ya sabes qué elegirás por la noche.',
        'La vista es uno de los sentidos más poderosos para disparar hábitos de manera inmediata.',
        'Por eso conviene convertirte en el diseñador de tu propio espacio y hacer muy visibles las señales buenas.',
        'Deja tu botella de agua sobre el escritorio, tu libro abierto junto a la cama o tus tenis cerca de la puerta.',
        'También ayuda asignar un espacio específico para cada uso: el escritorio para estudiar y la cama solo para dormir.',
        'Cuando mezclas estudio y entretenimiento en el mismo rincón, tu cerebro se confunde y se distrae con facilidad.',
        'Un buen entorno hace que el hábito correcto sea la opción más fácil y natural.'
      ],
      glossary: {
        'entorno': term('Espacio físico y objetos que te rodean cada día.', 'Ordenar tu entorno mejora tu concentración.'),
        'estímulo': term('Objeto o señal visible que despierta una acción.', 'Ver la guitarra en el centro del cuarto es un estímulo.')
      },
      kids: guide('Si pones a la vista lo que quieres practicar, te acordarás sin esfuerzo.', 'Tu habitación puede ayudarte a ser mejor si colocas las cosas útiles a mano.', 'Clave: sé el diseñador de tu espacio.'),
      teens: guide('El diseño ambiental supera a la disciplina constante porque elimina decisiones repetitivas.', 'Asociar cada hábito con un contexto limpio reduce las distracciones y acelera el enfoque.', 'Cambia lo que ves primero al entrar a tu cuarto y cambiarás lo que haces.'),
      choice: ['¿Cómo aplicas la ley de diseño de entorno para leer más?', ['Escondiendo el libro en el clóset', 'Dejando el libro visible sobre tu almohada o escritorio', 'Esperando a sentir inspiración'], 1, 'Hacer obvia la señal visual aumenta muchísimo la probabilidad de actuar.'],
      bool: ['Estudiar siempre en la cama ayuda a tu cerebro a concentrarse mejor.', false, 'Mezclar descanso y estudio confunde las señales del entorno.']
    }),
    chapter(7, {
      title: 'El secreto del autocontrol: alejar la tentación',
      scenes: ['Ocultar distracciones fuera de la vista', 'Evitar la batalla innecesaria'],
      sentences: [
        'Las personas que parecen tener una disciplina de hierro en realidad no luchan todo el día contra la tentación.',
        'Su verdadero secreto es que organizan su vida para exponerse menos a las señales que disparan malos hábitos.',
        'Es mucho más sencillo evitar una tentación que resistirla veinte veces seguidas en una tarde.',
        'Para desarmar un hábito negativo, invierte la primera ley: hazlo invisible.',
        'Si el celular te interrumpe al estudiar, déjalo en otra habitación o desactiva sus notificaciones.',
        'Si comes dulces por impulso, no los tengas sobre la mesa donde los ves cada cinco minutos.',
        'La fuerza de voluntad es un recurso limitado que se agota con el cansancio del día.',
        'Quitar la señal de tu vista protege tu energía y te permite cumplir sin sufrir.'
      ],
      glossary: {
        'autocontrol': term('Capacidad de dirigir tus impulsos hacia lo que realmente te conviene.', 'El autocontrol mejora cuando reduces las tentaciones cercanas.'),
        'invisible': term('Fuera de la vista o difícil de notar a primera impresión.', 'Hacer invisible el celular ayuda a estudiar mejor.')
      },
      kids: guide('En vez de pelear con las ganas de distraerte, guarda lejos lo que te distrae.', 'Si no ves la tentación, es muchísimo más fácil concentrarte.', 'Inversión de la 1.ª ley: hazlo invisible.'),
      teens: guide('El autocontrol sostenible es una estrategia ambiental, no una prueba de resistencia heroica.', 'Eliminar detonantes visuales y digitales ahorra energía mental para tareas importantes.', 'Corta el bucle desde la señal antes de que aparezca el anhelo.'),
      choice: ['¿Cuál es la mejor estrategia para dejar de revisar el celular mientras estudias?', ['Dejarlo al lado con sonido y resistir', 'Ponerlo en otra habitación o silenciarlo fuera de la vista', 'Mirarlo cada dos minutos para tranquilizarte'], 1, 'Hacer invisible la señal evita gastar fuerza de voluntad innecesaria.'],
      bool: ['Las personas más disciplinadas son las que se rodean de tentaciones para entrenar su mente.', false, 'En realidad evitan exponerse a tentaciones innecesarias diseñando su entorno.']
    }),
    chapter(8, {
      title: 'Cómo hacer irresistible un hábito',
      xp: 80,
      scenes: ['Dopamina y anticipación del placer', 'Combinar lo que necesitas con lo que disfrutas'],
      sentences: [
        'Cuanto más atractiva percibe tu cerebro una actividad, más rápido se convierte en un hábito frecuente.',
        'La dopamina, el mensajero químico de la motivación, no sube solo al recibir un premio, sino al anticiparlo.',
        'Por eso el secreto de la segunda ley es asociar tus hábitos importantes con algo que ya te entusiasma.',
        'Una técnica muy práctica es la agrupación de tentaciones: unir una acción que necesitas con una que disfrutas.',
        'Por ejemplo, escuchar tu pódcast favorito únicamente mientras caminas o ordenas tu habitación.',
        'También puedes usar un esquema claro: primero hago la tarea importante y justo después disfruto mi actividad preferida.',
        'Así conviertes el deber en la puerta de entrada hacia algo que esperas con agrado.',
        'Cuando el hábito despierta anticipación positiva, dejar de postergar resulta mucho más natural.'
      ],
      glossary: {
        'dopamina': term('Sustancia del cerebro relacionada con la motivación y el deseo de actuar.', 'La dopamina aumenta cuando esperas una recompensa.'),
        'anticipación': term('Emoción que sientes antes de que ocurra algo agradable.', 'La anticipación del viaje lo llenaba de energía.')
      },
      kids: guide('Si combinas una tarea necesaria con algo que te gusta, te darán más ganas de hacerla.', 'Por ejemplo, escucha música tranquila solo cuando estés ordenando tus cosas.', 'Técnica: agrupación de tentaciones.'),
      teens: guide('Aprovechar el sistema de anticipación de la dopamina hace que tus metas compitan con las distracciones.', 'Vincular hábitos productivos con recompensas que disfrutas transforma la fricción en impulso.', 'Diseña rituales agradables alrededor de lo que quieres sostener a largo plazo.'),
      choice: ['¿En qué consiste la agrupación de tentaciones?', ['Comer dulces mientras ves televisión', 'Unir una actividad que necesitas hacer con una que disfrutas', 'Evitar cualquier actividad divertida'], 1, 'Asocia el deber con un placer controlado para aumentar la motivación.'],
      bool: ['La dopamina se libera únicamente después de terminar una tarea, nunca antes.', false, 'La dopamina sube sobre todo al anticipar la recompensa, impulsándote a actuar.']
    }),
    chapter(9, {
      title: 'El papel de la familia y los amigos',
      scenes: ['Imitamos a las personas cercanas', 'Elegir una comunidad donde tu hábito sea normal'],
      sentences: [
        'Los seres humanos somos sociales y absorbemos costumbres de quienes nos rodean casi sin notarlo.',
        'Tendemos a imitar sobre todo a tres grupos: las personas más cercanas, la mayoría del entorno y quienes admiramos.',
        'Si en tu grupo de amigos nadie lee ni estudia, mantener ese hábito en solitario se siente cuesta arriba.',
        'En cambio, cuando te unes a una comunidad donde tu conducta deseada es lo normal, el esfuerzo disminuye muchísimo.',
        'El deseo de pertenecer es una de las motivaciones más fuertes de nuestra mente.',
        'Por eso una de las mejores decisiones es rodearte de personas que ya tienen los hábitos que quieres cultivar.',
        'Compartir metas con un amigo o club de lectura convierte el progreso personal en una experiencia acompañada.',
        'Tu entorno social puede ser un ancla que te frena o un viento que te impulsa hacia adelante.'
      ],
      glossary: {
        'comunidad': term('Grupo de personas que comparten intereses, metas o valores.', 'Entró a una comunidad de lectura para compartir ideas.'),
        'pertenecer': term('Sentirte parte aceptada y valorada dentro de un grupo.', 'Todos buscamos pertenecer a un grupo positivo.')
      },
      kids: guide('Copiamos las costumbres de la gente con la que pasamos más tiempo.', 'Júntate con amigos que te animen a aprender, leer y mejorar.', 'Clave: elige bien tu grupo y tus modelos a seguir.'),
      teens: guide('La influencia social moldea silenciosamente lo que consideras normal y atractivo.', 'Integrarte a una cultura donde tus hábitos positivos son valorados multiplica tu constancia sin esfuerzo extra.', 'Si el hábito te da sentido de pertenencia, se vuelve mucho más duradero.'),
      choice: ['¿Cuál es una forma muy efectiva de hacer atractivo un hábito nuevo?', ['Mantenerlo siempre en secreto', 'Unirte a un grupo donde ese hábito sea normal y valorado', 'Criticar a quienes no lo hacen'], 1, 'El sentido de pertenencia refuerza naturalmente las conductas del grupo.'],
      bool: ['Las costumbres de nuestros amigos no influyen en nuestros propios hábitos.', false, 'Imitamos constantemente a las personas cercanas y a los grupos a los que pertenecemos.']
    }),
    chapter(10, {
      title: 'Encontrar y corregir la raíz de los malos hábitos',
      scenes: ['Detrás de cada mal hábito hay una necesidad', 'Cambiar "tengo que" por "puedo"'],
      sentences: [
        'Los malos hábitos no aparecen porque sí; casi siempre intentan resolver una necesidad profunda como aliviar estrés o buscar aceptación.',
        'Por ejemplo, revisar redes sin parar puede ser una forma rápida de escapar del aburrimiento o la soledad.',
        'Si solo peleas contra la superficie sin entender qué emoción buscas calmar, el impulso volverá pronto.',
        'También ayuda reprogramar la forma en que hablas sobre tus hábitos positivos.',
        'Cambia la frase pesada «tengo que estudiar» por «tengo la oportunidad de aprender algo que me abrirá puertas».',
        'Ese pequeño giro mental pasa tu cerebro del modo obligación al modo gratitud y propósito.',
        'Y para desarmar un mal hábito, resalta con honestidad el daño real que te deja después de hacerlo.',
        'Cuando ves con claridad el costo oculto, el atractivo falso de ese hábito empieza a desaparecer.'
      ],
      glossary: {
        'reprogramar': term('Cambiar la forma en que interpretas una situación para reaccionar mejor.', 'Reprogramó los nervios previos como señal de entusiasmo.'),
        'superficie': term('Parte visible de un problema sin mirar su causa profunda.', 'Miró más allá de la superficie para entender su estrés.')
      },
      kids: guide('Muchos malos hábitos aparecen cuando estamos aburridos o nerviosos; cambiar cómo piensas te ayuda.', 'En vez de decir "me toca leer", prueba decir "puedo descubrir una historia nueva".', 'Inversión de la 2.ª ley: haz menos atractivo el mal hábito.'),
      teens: guide('Cada hábito disfuncional es una respuesta moderna a necesidades humanas antiguas: calma, conexión o estatus.', 'Reencuadrar la mentalidad de escasez ("tengo que") a oportunidad ("elijo") reduce la resistencia interna.', 'Sustituye la vía dañina por una forma sana de cubrir la misma necesidad.'),
      choice: ['¿Qué cambio de lenguaje ayuda a mejorar tu actitud ante un buen hábito?', ['Cambiar "tengo que" por "tengo la oportunidad de"', 'Repetir que es aburrido', 'Decir que no sirve de nada'], 0, 'Ver el hábito como una oportunidad reduce la sensación de carga.'],
      bool: ['Los malos hábitos suelen ser intentos rápidos de aliviar una emoción incómoda.', true, 'Entender la necesidad de fondo permite elegir una respuesta más sana.']
    }),
    chapter(11, {
      title: 'Camina despacio, pero nunca retrocedas',
      scenes: ['Practicar supera a solo planear', 'La repetición construye la automatización'],
      sentences: [
        'Existe una gran diferencia entre estar en movimiento y pasar realmente a la acción.',
        'Estar en movimiento es planear, investigar listas y hablar de ideas sin producir ningún resultado concreto.',
        'Pasar a la acción es escribir el primer párrafo, leer la primera página o hacer las primeras diez flexiones.',
        'Muchos nos quedamos atrapados planeando porque planear nos hace sentir productivos sin arriesgarnos a fallar.',
        'Sin embargo, los hábitos no se forman por el tiempo que pasa en el calendario, sino por la cantidad de repeticiones.',
        'Treinta días pensando en correr no crean un hábito; treinta salidas cortas sí transforman tu cerebro.',
        'Cada repetición fortalece las conexiones neuronales hasta que la conducta fluye con menos esfuerzo.',
        'Dejar de buscar el plan perfecto y empezar a repetir hoy es el primer paso de la tercera ley.'
      ],
      glossary: {
        'repetición': term('Hacer una acción muchas veces hasta dominarla y volverla natural.', 'La repetición diaria hizo que leer fuera sencillo.'),
        'acción': term('Paso concreto que produce un resultado real.', 'Leer una página hoy es una acción real.')
      },
      kids: guide('Un hábito se aprende practicándolo muchas veces, no solo pensando en hacerlo.', 'Es mejor hacer un poquito hoy que pasar toda la semana planeando.', 'Clave: más repeticiones, menos excusas.'),
      teens: guide('Distinguir entre preparación pasiva ("movimiento") y ejecución real ("acción") desbloquea el progreso.', 'La automatización depende de la frecuencia de repetición, no de la perfección del primer intento.', 'Prioriza el volumen de práctica constante sobre la teoría interminable.'),
      choice: ['¿Qué determina realmente que un hábito se vuelva automático?', ['Cuántos meses piensas en él', 'La frecuencia con que lo repites en la práctica', 'Comprar equipo costoso'], 1, 'La repetición constante es lo que consolida el circuito cerebral del hábito.'],
      bool: ['Planear durante horas equivale a practicar el hábito.', false, 'Planear es movimiento útil solo al inicio; el progreso real exige acción repetida.']
    }),
    chapter(12, {
      title: 'La ley del menor esfuerzo',
      xp: 80,
      scenes: ['Reducir la fricción para lo bueno', 'Aumentar la fricción para lo malo'],
      sentences: [
        'Por naturaleza, las personas solemos elegir el camino que requiere menos esfuerzo inmediato.',
        'Mientras más pasos o molestias haya entre tú y un buen hábito, menos probable será que lo cumplas.',
        'A esas pequeñas barreras se les llama fricción, y reducirlas cambia por completo tus resultados.',
        'Si quieres entrenar por la mañana, deja la ropa lista la noche anterior para empezar sin pensar.',
        'Si quieres leer más, ten tu libro o WannaVerse listo en la pantalla principal con un solo toque.',
        'Del lado contrario, para frenar un mal hábito debes aumentar la fricción y ponerle varios pasos incómodos.',
        'Desconectar la consola después de jugar o cerrar sesión en una red social te da segundos valiosos para reflexionar.',
        'Organiza tu rutina para que hacer lo correcto sea fácil y hacer lo que te daña dé pereza.'
      ],
      glossary: {
        'fricción': term('Pequeños obstáculos o pasos extra que dificultan hacer una tarea.', 'Quitar la fricción hace más fácil empezar a estudiar.'),
        'preparar': term('Dejar todo listo con anticipación para el siguiente uso.', 'Preparar la mochila en la noche ahorra estrés en la mañana.')
      },
      kids: guide('Si dejas todo preparado antes, empezar tus deberes o tu lectura es facilísimo.', 'Y si pones difícil encender lo que te distrae, te será más fácil concentrarte.', 'Clave: menos fricción para lo bueno, más fricción para lo malo.'),
      teens: guide('La arquitectura de fricción usa la pereza humana a tu favor en lugar de luchar contra ella.', 'Preparar el entorno al terminar cada sesión deja el terreno listo para la siguiente.', 'Unos pocos segundos de fricción añadida bastan para frenar muchos hábitos impulsivos.'),
      choice: ['¿Cómo usas la fricción para dejar un mal hábito?', ['Haciéndolo más rápido de abrir', 'Añadiendo pasos extra que dificulten hacerlo por impulso', 'Prometiendo no volver a hacerlo'], 1, 'Aumentar la fricción interrumpe el impulso automático.'],
      bool: ['Dejar la ropa deportiva lista la noche anterior reduce la fricción del hábito.', true, 'Eliminar pasos previos facilita iniciar la acción al día siguiente.']
    }),
    chapter(13, {
      title: 'La regla de los dos minutos',
      scenes: ['Empezar en menos de dos minutos', 'Dominar el arte de presentarse'],
      sentences: [
        'El momento más difícil de cualquier hábito casi nunca es terminarlo, sino vencer la pereza de empezar.',
        'La regla de los dos minutos propone reducir cualquier hábito nuevo a una versión que tome menos de dos minutos.',
        'Leer un libro completo se convierte en leer una sola página; correr cinco kilómetros se vuelve ponerse los tenis.',
        'Puede parecer demasiado pequeño, pero el objetivo inicial no es el rendimiento, sino dominar el arte de presentarse.',
        'Un hábito debe establecerse primero como rutina confiable antes de poder mejorarse o alargarse.',
        'Casi siempre, una vez que cruzas los primeros dos minutos, el impulso natural te lleva a continuar un poco más.',
        'Incluso los días agotadores, cumplir tu versión de dos minutos mantiene viva tu identidad y tu racha.',
        'Empieza tan pequeño que te resulte imposible decir que no.'
      ],
      glossary: {
        'racha': term('Serie de días seguidos cumpliendo un objetivo.', 'Llevaba una racha de quince días leyendo sin fallar.'),
        'umbral': term('Punto de entrada que separa no empezar de estar ya en marcha.', 'Cruzar el umbral de dos minutos vence la pereza.')
      },
      kids: guide('Si una tarea parece gigante, hazla tan chiquita que dure solo dos minutos.', 'Empezar con una sola página o un solo ejercicio te quita el miedo.', 'Regla de oro: hazlo en dos minutos.'),
      teens: guide('La regla de los dos minutos desactiva la procrastinación bajando el costo emocional de iniciar.', 'Estandarizar la constancia viene antes de optimizar la intensidad o duración.', 'Un ritual de entrada breve convierte el arranque en una decisión automática.'),
      choice: ['¿Cuál es el propósito principal de la regla de los dos minutos?', ['Terminar todo el trabajo en dos minutos', 'Hacer tan fácil empezar que nunca postergues el inicio', 'Estudiar solo dos minutos para siempre'], 1, 'Busca consolidar el hábito de comenzar y presentarse cada día.'],
      bool: ['Es mejor estandarizar un hábito pequeño antes de intentar volverlo intenso.', true, 'Primero se consolida la constancia y luego se escala la dificultad.']
    }),
    chapter(14, {
      title: 'Hacer inevitables los buenos hábitos',
      scenes: ['Compromisos previos que te protegen', 'Automatizar decisiones futuras'],
      sentences: [
        'A veces la mejor forma de asegurar un buen hábito es tomar una decisión hoy que proteja a tu yo del futuro.',
        'Un dispositivo de compromiso es una elección presente que bloquea una mala conducta más adelante.',
        'Por ejemplo, usar un bloqueador de redes durante tu hora de estudio o acordar estudiar en pareja con un amigo.',
        'También existen decisiones únicas que mejoran tu vida automáticamente durante meses sin exigir esfuerzo diario.',
        'Configurar una transferencia automática de ahorro, desinstalar un juego que te roba horas o mejorar tu colchón son ejemplos claros.',
        'Cada vez que automatizas una buena elección, reduces la cantidad de batallas mentales que enfrentas cada semana.',
        'Para romper un mal hábito, invierte la tercera ley: hazlo difícil o casi imposible en el momento débil.',
        'La tecnología y los acuerdos inteligentes pueden convertirse en tus mejores aliados.'
      ],
      glossary: {
        'compromiso': term('Acuerdo previo que asegura que cumplirás lo que decidiste.', 'Hizo un compromiso de estudio con su mejor amigo.'),
        'automatizar': term('Dejar una acción configurada para que ocurra sola.', 'Automatizar el ahorro evita olvidarlo cada mes.')
      },
      kids: guide('Puedes hacer tratos o usar reglas simples hoy para que mañana sea más fácil cumplir.', 'Por ejemplo, dejar el control de videojuegos guardado hasta terminar las tareas.', 'Inversión de la 3.ª ley: haz difícil el mal hábito.'),
      teens: guide('Los mecanismos de compromiso y las acciones únicas de alto impacto multiplican tu disciplina sin desgaste.', 'Bloquear distracciones antes de que llegue el cansancio evita decisiones impulsivas.', 'Invierte energía una vez en configurar sistemas que trabajen por ti todos los días.'),
      choice: ['¿Qué es un dispositivo de compromiso?', ['Un teléfono de última generación', 'Una decisión tomada hoy que asegura tu buena conducta mañana', 'Una lista de castigos'], 1, 'Restringe tus opciones futuras en el momento en que estás más lúcido.'],
      bool: ['Las acciones únicas como desinstalar una app distractora pueden ahorrar fuerza de voluntad durante meses.', true, 'Una buena configuración inicial protege tus hábitos automáticamente.']
    }),
    chapter(15, {
      title: 'La regla cardinal del cambio de conducta',
      scenes: ['Lo que se premia se repite', 'Dar recompensa inmediata a lo bueno'],
      sentences: [
        'La cuarta ley resume una verdad simple de la mente humana: lo que se recompensa de inmediato se repite.',
        'El problema es que muchos malos hábitos dan placer ahora y cobran factura después, mientras los buenos tardan en premiarte.',
        'Estudiar hoy no da un título esta misma tarde, pero comer comida chatarra sí sabe bien al instante.',
        'Para ayudar a tu cerebro a enamorarse de los buenos hábitos, añade una pequeña satisfacción inmediata al terminar.',
        'Puede ser marcar una casilla en tu calendario, sumar XP en WannaVerse o disfrutar una bebida rica tras tu sesión.',
        'Lo importante es que el premio inmediato no contradiga la identidad que estás construyendo.',
        'Por ejemplo, no te premies por ahorrar dinero gastando en compras impulsivas.',
        'Un final satisfactorio cierra el bucle y hace que tu cerebro desee volver a repetir el hábito mañana.'
      ],
      glossary: {
        'inmediato': term('Que sucede al instante, sin tener que esperar.', 'El cerebro valora mucho un premio inmediato.'),
        'satisfactorio': term('Que deja una sensación agradable de logro.', 'Marcar la meta cumplida resulta muy satisfactorio.')
      },
      kids: guide('Cuando terminas un buen hábito y celebras un poquito, tu cerebro quiere repetirlo mañana.', 'Ganar puntos, marcar tu calendario o felicitarte hace el aprendizaje más divertido.', '4.ª Ley: hazlo satisfactorio.'),
      teens: guide('Nuestro cerebro evolutivo prioriza recompensas inmediatas sobre beneficios lejanos.', 'Diseñar micro-recompensas coherentes con tu identidad puentea la espera hasta que lleguen los resultados grandes.', 'Cierra cada sesión con una señal clara de progreso completado.'),
      choice: ['¿Por qué cuesta tanto mantener buenos hábitos al inicio?', ['Porque nunca sirven', 'Porque sus grandes beneficios tardan en llegar mientras los malos premian al instante', 'Porque requieren gastar dinero'], 1, 'La demora en la recompensa hace que el cerebro prefiera placeres rápidos.'],
      bool: ['Cualquier recompensa sirve, incluso si va en contra de la meta que estás trabajando.', false, 'La recompensa debe reforzar tu nueva identidad, no sabotearla.']
    }),
    chapter(16, {
      title: 'Cómo mantener los buenos hábitos cada día',
      xp: 80,
      scenes: ['El poder visual de no romper la cadena', 'La regla de nunca fallar dos veces'],
      sentences: [
        'Una de las formas más satisfactorias de medir tu avance es llevar un registro visual de tus hábitos.',
        'Marcar una equis en un calendario cada día cumplido crea una cadena que tu mente no querrá romper.',
        'El seguimiento cumple tres funciones a la vez: te recuerda actuar, te muestra progreso real y te da satisfacción al marcarlo.',
        'Sin embargo, la vida real siempre trae imprevistos: un día te enfermas, viajas o te quedas sin tiempo.',
        'En esos momentos aplica la regla de oro: nunca falles dos veces seguidas.',
        'Un solo fallo es un accidente normal que le ocurre a cualquiera; dos fallos seguidos empiezan a formar un nuevo hábito negativo.',
        'Incluso si un día solo puedes hacer una versión mínima, volver rápido al camino importa más que ser perfecto.',
        'Los campeones no son quienes nunca tropiezan, sino quienes retoman el ritmo de inmediato.'
      ],
      glossary: {
        'seguimiento': term('Anotar cada vez que cumples un hábito para ver tu progreso.', 'El seguimiento visual mantiene alta tu motivación.'),
        'imprevisto': term('Situación inesperada que cambia tus planes del día.', 'Un imprevisto no debe frenar toda tu semana.')
      },
      kids: guide('Marcar cada día cumplido en un calendario te anima a seguir; si fallas un día, retoma al siguiente.', 'Fallar una vez no pasa nada, lo importante es no rendirte.', 'Regla de oro: nunca falles dos veces.'),
      teens: guide('El rastreo de hábitos convierte el progreso invisible en evidencia tangible cada día.', 'La mentalidad de todo o nada destruye rachas; la regla de nunca fallar dos veces protege tu consistencia real.', 'Los días difíciles cuentan doble porque entrenan tu identidad cuando menos ganas tienes.'),
      choice: ['¿Qué debes hacer si un día fallas en tu hábito?', ['Abandonar hasta el próximo mes', 'Retomar al día siguiente sin fallar dos veces seguidas', 'Borrar todo tu progreso anterior'], 1, 'Volver de inmediato impide que un tropiezo aislado se convierta en abandono.'],
      bool: ['Un solo día sin cumplir arruina por completo semanas de progreso.', false, 'Lo que rompe un hábito es el abandono repetido, no un tropiezo aislado.']
    }),
    chapter(17, {
      title: 'Un socio de responsabilidad lo cambia todo',
      scenes: ['El contrato de hábitos compartido', 'Cuidar tu palabra frente a alguien'],
      sentences: [
        'Así como una recompensa inmediata refuerza lo bueno, una consecuencia inmediata ayuda a frenar los malos hábitos.',
        'Invertir la cuarta ley consiste en hacer insatisfactorio aquello que quieres dejar atrás.',
        'Como nos importa profundamente lo que piensan las personas que respetamos, tener un socio de responsabilidad funciona de maravilla.',
        'Se trata de un amigo, familiar o compañero con quien compartes tu meta y revisas avances cada semana.',
        'Saber que alguien te preguntará con cariño si cumpliste añade un costo real a poner excusas.',
        'También puedes escribir un pequeño contrato de hábitos donde quede claro tu compromiso y la consecuencia si fallas.',
        'Por ejemplo, acordar que si no lees diez minutos diarios, debes invitar el refrigerio o hacer una tarea extra.',
        'Cuidar tu palabra ante otro convierte tus promesas privadas en compromisos reales.'
      ],
      glossary: {
        'socio': term('Compañero de equipo con quien te apoyas para cumplir metas.', 'Mi hermana es mi socia de estudio cada tarde.'),
        'consecuencia': term('Resultado que sigue a una acción o incumplimiento.', 'Una consecuencia clara ayuda a respetar el acuerdo.')
      },
      kids: guide('Compartir tu meta con un amigo o familiar te anima a cumplir porque alguien confía en ti.', 'Es más divertido avanzar cuando celebran juntos los logros.', 'Inversión de la 4.ª ley: haz insatisfactorio el mal hábito.'),
      teens: guide('Un socio de responsabilidad agrega fricción social saludable contra la procrastinación.', 'Cuando un compromiso tiene testigo y fecha, tu cerebro lo toma con mucha mayor seriedad.', 'Combina apoyo mutuo con reglas claras para multiplicar resultados.'),
      choice: ['¿Cómo ayuda un socio de responsabilidad?', ['Haciendo tus tareas por ti', 'Dándote seguimiento y haciendo real el costo de incumplir', 'Criticar todos tus intentos'], 1, 'El seguimiento compartido refuerza tu compromiso y evita excusas.'],
      bool: ['Invertir la cuarta ley significa hacer que el mal hábito tenga una consecuencia rápida e incómoda.', true, 'Cuando incumplir duele o incomoda de inmediato, el mal hábito pierde fuerza.']
    }),
    chapter(18, {
      title: 'Alinear tus hábitos con tus talentos naturales',
      scenes: ['Explorar y luego enfocarse', 'Elegir el juego donde tus fortalezas brillan'],
      sentences: [
        'Los hábitos son mucho más fáciles de sostener cuando encajan con tu personalidad y tus inclinaciones naturales.',
        'No todos disfrutamos los mismos deportes, estilos de estudio o proyectos creativos.',
        'Trabajar duro es fundamental, pero trabajar duro en el campo adecuado multiplica enormemente tu progreso.',
        'Pregúntate qué actividades se sienten como juego para ti aunque a otros les parezcan cansadas.',
        'Observa también dónde pierdes la noción del tiempo y qué tareas te generan curiosidad genuina.',
        'Al principio conviene explorar varias opciones y después concentrarte en las que mejor combinan contigo.',
        'Si no encuentras un juego que te favorezca, combina dos habilidades que ya tienes para crear tu propio estilo.',
        'Cuando tus hábitos respetan quién eres, la disciplina se vuelve disfrute.'
      ],
      glossary: {
        'inclinación': term('Gusto o facilidad natural hacia cierta actividad.', 'Tenía una fuerte inclinación por la música y el dibujo.'),
        'explorar': term('Probar distintas opciones para descubrir cuál funciona mejor.', 'Antes de elegir un deporte, decidió explorar tres opciones.')
      },
      kids: guide('Es más divertido y fácil ser constante en cosas que te gustan y se te dan bien.', 'Prueba varias actividades hasta encontrar las que disfrutas de verdad.', 'Clave: elige hábitos que encajen contigo.'),
      teens: guide('La genética y la personalidad no determinan tu destino, pero sí indican dónde tendrás mayor ventaja.', 'Elegir el campo correcto reduce el desgaste y acelera el dominio a largo plazo.', 'Combina curiosidad genuina con práctica constante para destacar de forma auténtica.'),
      choice: ['¿Qué pregunta ayuda a descubrir un campo alineado con tus fortalezas?', ['¿Qué hace todo el mundo por moda?', '¿Qué actividad me resulta divertida mientras a otros les parece pesada?', '¿Qué promete resultados sin esfuerzo?'], 1, 'Aquello que disfrutas practicar te permite sostener mucha más constancia.'],
      bool: ['Para tener éxito debes obligarte siempre a practicar lo que más detestas.', false, 'Alinear tus hábitos con tus intereses y fortalezas hace sostenible el esfuerzo.']
    }),
    chapter(19, {
      title: 'La regla de Ricitos de Oro: el reto justo',
      scenes: ['Ni demasiado fácil ni imposible', 'Mantener la motivación en el punto medio'],
      sentences: [
        'Nuestro cerebro alcanza su mayor motivación cuando trabaja en tareas que están justo al límite de su capacidad actual.',
        'Si un reto es demasiado fácil, te aburres rápido; si es demasiado difícil, te frustras y abandonas.',
        'A ese equilibrio exacto se le llama la regla de Ricitos de Oro: ni muy fácil ni imposible, sino un paso por encima.',
        'Por eso los buenos videojuegos y aplicaciones como WannaVerse suben la dificultad gradualmente por etapas.',
        'Sin embargo, incluso en el punto justo, tarde o temprano aparece un enemigo silencioso: el aburrimiento.',
        'La mayor amenaza para el éxito no es el fracaso, sino aburrirte de repetir lo básico cuando ya lo dominas.',
        'Los profesionales se diferencian de los aficionados porque siguen cumpliendo su rutina incluso en los días sin chispa.',
        'Enamorarte del proceso y ajustar el reto a tiempo mantiene viva tu evolución.'
      ],
      glossary: {
        'equilibrio': term('Punto medio ideal entre dos extremos.', 'El reto justo mantiene el equilibrio entre calma y emoción.'),
        'profesional': term('Persona que cumple su compromiso aunque no sienta ganas ese día.', 'Actuó como profesional y estudió incluso estando cansado.')
      },
      kids: guide('Aprendemos mejor cuando un reto no es ni demasiado fácil ni demasiado difícil.', 'Cuando algo ya te sale bien, sube un poquito el nivel para seguir divirtiéndote.', 'Clave: el reto justo (regla de Ricitos de Oro).'),
      teens: guide('El flujo y la motivación óptima viven en la zona de dificultad manejable (~4% por encima de tu nivel actual).', 'Superar el aburrimiento de la repetición diaria es lo que separa la constancia real de los arranques temporales.', 'Escala la dificultad poco a poco para crecer sin quemarte.'),
      choice: ['¿Cuándo mantiene el cerebro su mayor nivel de motivación?', ['Cuando la tarea es facilísima', 'Cuando el reto está justo al borde de tu capacidad actual', 'Cuando la tarea es imposible'], 1, 'El desafío manejable evita tanto el aburrimiento como la frustración.'],
      bool: ['El aburrimiento al repetir lo básico es uno de los mayores enemigos de la constancia.', true, 'Seguir cumpliendo en los días rutinarios marca la verdadera diferencia.']
    }),
    chapter(20, {
      title: 'Maestría: hábitos más práctica deliberada',
      xp: 100,
      scenes: ['Revisar y afinar tus hábitos periódicamente', 'La espiral continua de mejora'],
      sentences: [
        'Los hábitos son la base de la maestría, pero tienen un pequeño lado oculto: si te confías, dejas de prestar atención a los detalles.',
        'Cuando una habilidad se vuelve completamente automática, tu rendimiento puede estancarse en un nivel cómodo.',
        'La verdadera maestría combina la base sólida de los hábitos con la práctica deliberada y la reflexión.',
        'Esto significa revisar cada cierto tiempo qué está funcionando, qué errores repites y qué puedes pulir.',
        'Una revisión mensual o anual sencilla te ayuda a recalibrar tus metas y renovar tu identidad.',
        'Tampoco conviene aferrarte a una identidad rígida del pasado si tus metas ya evolucionaron.',
        'Mejorar no es una línea de meta donde terminas y te detienes, sino un ciclo continuo de aprendizaje.',
        'Si aplicas las cuatro leyes con paciencia y reflexión, los pequeños cambios diarios transformarán toda tu historia.'
      ],
      glossary: {
        'maestría': term('Nivel muy alto de dominio en una habilidad o actividad.', 'Alcanzó la maestría combinando rutina y mejora constante.'),
        'recalibrar': term('Ajustar un plan o herramienta para que vuelva a apuntar bien.', 'Cada mes conviene recalibrar tus hábitos de estudio.')
      },
      kids: guide('Tener buenos hábitos es genial, y revisar de vez en cuando cómo mejorarlos te hace un verdadero maestro.', 'Nunca dejes de aprender cosas nuevas paso a paso.', 'Fórmula final: Hábitos + Práctica atenta = Maestría.'),
      teens: guide('La automatización sin reflexión lleva al estancamiento; la revisión periódica convierte los hábitos en maestría.', 'Audita tus rutinas cada mes para ajustar lo que ya quedó pequeño y evitar identidades rígidas.', 'El cambio atómico es un sistema vivo que evoluciona contigo.'),
      choice: ['¿Qué fórmula conduce a la verdadera maestría?', ['Solo fuerza de voluntad', 'Hábitos sólidos + práctica deliberada y reflexión periódica', 'Repetir siempre sin corregir errores'], 1, 'Los hábitos crean la base y la reflexión evita el estancamiento.'],
      bool: ['Una vez que creas un buen hábito nunca más necesitas revisarlo ni ajustarlo.', false, 'Revisar periódicamente tus hábitos asegura que sigas mejorando y creciendo.']
    })
  ];
})();
