/* Piense y hágase rico (Guía interactiva educativa 100% original):
   13 capítulos en 4 etapas cubriendo los 13 principios clásicos de logro y mentalidad. */
(() => {
  'use strict';
  const book = (window.WannaVerseCatalog || []).find(b => b.id === 'piense-rico');
  if (!book) return;

  const STAGES = [
    'Etapa 1 · Deseo, fe y enfoque mental',
    'Etapa 2 · Conocimiento, creatividad y plan',
    'Etapa 3 · Decisión, persistencia y equipo',
    'Etapa 4 · Energía, mente y visión'
  ];
  const term = (meaning, example) => ({ meaning, example });
  const guide = (summary, meaning, characters) => ({ summary, meaning, characters });

  const chapter = (number, c) => {
    const stage = number <= 3 ? 1 : number <= 6 ? 2 : number <= 9 ? 3 : 4;
    return {
      id: 'prh-' + number,
      stage,
      stageTitle: STAGES[stage - 1],
      number,
      title: 'Cap. ' + number + ': ' + c.title,
      duration: '2 min',
      xp: c.xp || 50,
      illustrations: c.scenes.map((caption, i) => ({
        src: 'assets/illustrations/piense-rico/cap-' + number + '-' + (i + 1) + '.svg',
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

  book.title = 'Piense y hágase rico (Guía · 13 Principios)';
  book.chapters = [
    chapter(1, {
      title: 'Principio 1 · El deseo ardiente con rumbo claro',
      scenes: ['Pasar de un deseo vago a una meta definida', 'Definir qué aportarás a cambio'],
      sentences: [
        'Todo gran logro en ciencia, arte, deporte o emprendimiento comienza primero como una idea y un deseo claro en la mente.',
        'Existe una enorme diferencia entre desear algo vagamente («ojalá me fuera bien») y tener un propósito definido con compromiso real.',
        'Esta guía propone seis pasos prácticos para aterrizar una meta: fijar un objetivo concreto, definir qué valor darás a cambio, poner una fecha realista y trazar un plan.',
        'Después conviene escribir ese plan en una hoja breve y leerlo con atención al comenzar y terminar el día.',
        'La verdadera prosperidad no consiste en esperar golpes de suerte, sino en crear valor útil para otras personas.',
        'Un deseo definido te da claridad para distinguir qué actividades te acercan a tu sueño y cuáles solo te distraen.',
        'Aprender a pensar con ambición sana desde joven amplía lo que crees posible alcanzar.',
        'Cuando sabes con precisión qué construyes y por qué importa, tu energía se enfoca.'
      ],
      glossary: {
        'propósito definido': term('Meta concreta, medible y clara que guía tus pasos diarios.', 'Escribir un propósito definido evita trabajar sin rumbo.'),
        'valor': term('Beneficio real que tu trabajo o idea aporta a otras personas.', 'Los mejores proyectos nacen de aportar valor genuino.')
      },
      kids: guide('Tener un sueño claro, escribirlo y pensar en cómo ayudar a otros es el primer paso para lograr cosas grandes.', 'Un sueño escrito con un plan deja de ser solo fantasía.', 'Principio 1: deseo claro + compromiso.'),
      teens: guide('La claridad de meta convierte aspiraciones difusas en proyectos ejecutables con fecha y entregables.', 'El intercambio justo —definir qué valor ofrecerás a cambio— ancla la ambición en ética y servicio.', 'Revisar tu objetivo diariamente mantiene la dirección frente a distracciones.'),
      choice: ['¿Qué convierte un deseo vago en un objetivo alcanzable?', ['Esperar a tener suerte', 'Definir meta concreta, fecha, plan y el valor que aportarás', 'Contárselo a desconocidos sin plan'], 1, 'La claridad, la planificación y el aporte de valor transforman deseos en resultados.'],
      bool: ['Este principio propone esperar riqueza sin ofrecer ningún esfuerzo ni valor a cambio.', false, 'Exige definir claramente qué trabajo, servicio o valor aportarás.']
    }),
    chapter(2, {
      title: 'Principio 2 · La fe: confianza entrenada en tu capacidad',
      scenes: ['Creer que es posible antes de ver el resultado', 'Construir confianza con hechos diarios'],
      sentences: [
        'El segundo principio habla de la fe práctica: la convicción serena de que puedes aprender y alcanzar tu meta con esfuerzo constante.',
        'Si empiezas un proyecto convencido de que vas a fracasar, tus propias dudas te harán rendirte ante el primer obstáculo.',
        'La confianza no es un don mágico reservado para unos pocos; se entrena mediante pensamientos constructivos y acciones cumplidas.',
        'Cada vez que cumples una promesa pequeña, estudias un tema difícil o mejoras una habilidad, tu fe en ti mismo se vuelve más sólida.',
        'También es vital vigilar el diálogo interno: si te repites todo el día que «no sirves para esto», tu cerebro termina creyéndolo.',
        'Cambiar el derrotismo por una actitud de aprendizaje («todavía no lo domino, pero voy a practicar») desbloquea tu progreso.',
        'La fe saludable se combina siempre con trabajo inteligente, nunca con ingenuidad pasiva.',
        'Creer en tu capacidad de crecer es el combustible que sostiene tus planes.'
      ],
      glossary: {
        'convicción': term('Seguridad firme y tranquila en que puedes avanzar con esfuerzo.', 'Su convicción lo ayudó a seguir practicando.'),
        'derrotismo': term('Actitud de darse por vencido antes de intentarlo bien.', 'El derrotismo apaga buenas oportunidades.')
      },
      kids: guide('Confiar en que puedes aprender y mejorar te ayuda a no rendirte cuando algo sale difícil al principio.', 'En vez de decir "no puedo", di "todavía estoy aprendiendo".', 'Principio 2: confianza entrenada.'),
      teens: guide('La autoeficacia —creer en tu capacidad para adquirir habilidades y superar retos— predice directamente la perseverancia.', 'La confianza real se fortalece con evidencia diaria: preparación, práctica y pequeños logros.', 'Un diálogo interno constructivo protege tu rendimiento bajo presión.'),
      choice: ['¿Cómo se fortalece la confianza práctica según este capítulo?', ['Repitiendo que todo saldrá mal', 'Combinando pensamiento constructivo con preparación y acciones cumplidas', 'Evitando cualquier reto'], 1, 'La confianza crece cuando respaldas tu actitud con estudio y práctica real.'],
      bool: ['La confianza en uno mismo es algo con lo que se nace y nunca puede entrenarse.', false, 'Se construye y entrena día a día mediante hábitos y aprendizaje.']
    }),
    chapter(3, {
      title: 'Principio 3 · Autosugestión: cuidar lo que alimenta tu mente',
      xp: 80,
      scenes: ['Tus palabras repetidas moldean tu enfoque', 'Combinar afirmaciones con emoción y acción'],
      sentences: [
        'La autosugestión consiste en dirigir deliberadamente los pensamientos e imágenes que repites en tu mente cada día.',
        'Todo lo que ves, escuchas y te dices de forma constante deja una huella en tus hábitos y en tu estado de ánimo.',
        'Si llenas tu día de quejas, comparaciones tóxicas y noticias alarmistas, tu mente se vuelve pesimista sin que lo notes.',
        'Por el contrario, leer buenos libros, visualizar con claridad tu plan y recordarte tus metas fortalece tu enfoque.',
        'Sin embargo, repetir frases positivas sin sentirlas ni acompañarlas de trabajo real no sirve de nada.',
        'La autosugestión funciona cuando une claridad mental, entusiasmo genuino y un paso concreto cada jornada.',
        'Antes de estudiar o enfrentar un reto importante, tómate un minuto para respirar y recordar por qué eres capaz de lograrlo.',
        'Eres el editor principal de las historias que circulan por tu mente.'
      ],
      glossary: {
        'autosugestión': term('Hábito de dirigir conscientemente tus pensamientos y mensajes internos.', 'Usó la autosugestión para calmar los nervios antes de exponer.'),
        'enfoque': term('Atención dirigida hacia lo que realmente quieres construir.', 'Cuidar lo que consumes mejora tu enfoque.')
      },
      kids: guide('Lo que te dices a ti mismo importa mucho; háblate como le hablarías a tu mejor amigo.', 'Combina pensamientos positivos con esfuerzo de verdad.', 'Principio 3: cuida tu diálogo interno.'),
      teens: guide('La programación mental consciente filtra el ruido negativo y alinea tu atención con tus metas.', 'Las afirmaciones solo funcionan cuando impulsan conductas reales y coherentes, no como sustituto del trabajo.', 'Elige con criterio qué contenidos, conversaciones y hábitos mentales consumes cada día.'),
      choice: ['¿Cuándo funciona realmente la autosugestión?', ['Cuando repites frases sin hacer ningún esfuerzo', 'Cuando combina pensamientos claros con emoción sincera y acción diaria', 'Solo si lo haces una vez al año'], 1, 'El enfoque mental debe traducirse siempre en pasos concretos.'],
      bool: ['Lo que consumes en redes y conversaciones diarias influye en tu actitud mental.', true, 'Los estímulos repetidos moldean tu enfoque y tu estado de ánimo.']
    }),
    chapter(4, {
      title: 'Principio 4 · Conocimiento especializado y aprendizaje continuo',
      scenes: ['Saber general vs. conocimiento aplicado', 'Aprender dónde encontrar respuestas confiables'],
      sentences: [
        'Muchas personas creen que acumular datos sueltos equivale a tener poder, pero el conocimiento solo es poder cuando se organiza y se aplica.',
        'El conocimiento general es útil para la cultura, mientras el conocimiento especializado resuelve problemas concretos que la sociedad valora.',
        'No necesitas memorizar todo lo que existe en el mundo; lo verdaderamente valioso es dominar bien un campo y saber rodearte de expertos en lo demás.',
        'Aprender tampoco termina al graduarse de la escuela o la universidad: los mejores profesionales siguen estudiando toda la vida.',
        'Hoy tenemos acceso a libros, cursos, bibliotecas y herramientas digitales que permiten aprender casi cualquier habilidad con disciplina.',
        'Pregúntate qué habilidad específica puedes estudiar este mes para aportar más valor en tu estudio, oficio o emprendimiento.',
        'Poner en práctica lo que aprendes dentro de las primeras veinticuatro horas fija el conocimiento mucho mejor que solo leer teoría.',
        'La combinación de aprendizaje constante y acción práctica te mantiene siempre vigente.'
      ],
      glossary: {
        'especializado': term('Conocimiento profundo y práctico en un área específica.', 'El conocimiento especializado resuelve problemas reales.'),
        'vigente': term('Actualizado y útil en el mundo presente.', 'Seguir aprendiendo te mantiene vigente.')
      },
      kids: guide('No basta con saber muchas cosas de memoria: lo genial es usar lo que aprendes para resolver problemas.', 'Seguir aprendiendo toda la vida te vuelve cada vez más capaz.', 'Principio 4: conocimiento útil y aplicado.'),
      teens: guide('El conocimiento potencial se convierte en valor real únicamente cuando se organiza en planes de acción.', 'Desarrollar habilidades especializadas de alta demanda y actualizarlas continuamente multiplica tus oportunidades.', 'Aprender a investigar y colaborar con especialistas compensa lo que aún no dominas.'),
      choice: ['¿Cuándo se convierte realmente el conocimiento en poder práctico?', ['Cuando memorizas datos sin usarlos', 'Cuando se organiza y se aplica para resolver problemas concretos', 'Solo cuando tienes muchos títulos colgados'], 1, 'El conocimiento aplicado en planes reales es el que produce resultados.'],
      bool: ['Una persona debe dejar de estudiar apenas termina el colegio o la universidad.', false, 'El aprendizaje continuo es clave para crecer en cualquier etapa de la vida.']
    }),
    chapter(5, {
      title: 'Principio 5 · La imaginación: el taller de las ideas',
      scenes: ['Imaginación sintética: combinar ideas conocidas', 'Imaginación creativa: inventar soluciones nuevas'],
      sentences: [
        'La imaginación es el taller donde nacen todos los inventos, libros, negocios y obras de arte antes de existir en el mundo físico.',
        'Esta guía distingue dos tipos de imaginación muy útiles: la imaginación sintética y la imaginación creativa.',
        'La imaginación sintética consiste en combinar ideas, herramientas o conceptos que ya existen de una forma nueva y más útil.',
        'Gran parte de las grandes innovaciones modernas —como unir lectura, audio y juegos en una sola app— nacen de la imaginación sintética.',
        'La imaginación creativa, por su parte, surge cuando tu mente bien entrenada produce una intuición o solución completamente original.',
        'Igual que un músculo, la imaginación se atrofia si solo consumes entretenimiento pasivo y se fortalece cuando escribes, dibujas y resuelves retos.',
        'Lleva siempre una libreta o nota en el celular para capturar tus buenas ideas antes de que se escapen.',
        'Una sola buena idea bien ejecutada puede abrir caminos que parecían cerrados.'
      ],
      glossary: {
        'sintética': term('Que une o combina elementos existentes para crear algo mejor.', 'La imaginación sintética mezcla ideas conocidas con ingenio.'),
        'innovación': term('Mejora creativa que resuelve una necesidad de una forma nueva.', 'Cada innovación empezó como una pregunta curiosa.')
      },
      kids: guide('Tu imaginación es como un taller mágico donde puedes mezclar ideas para inventar cosas increíbles.', 'Anota tus ideas en un cuaderno para no olvidarlas.', 'Principio 5: entrena tu imaginación.'),
      teens: guide('La creatividad no es solo inspiración misteriosa: combinar soluciones existentes en contextos nuevos genera innovación real.', 'Pasar de consumidor pasivo a creador activo despierta la imaginación sintética y creativa.', 'Documentar y probar tus ideas en pequeño convierte la creatividad en valor concreto.'),
      choice: ['¿En qué consiste la imaginación sintética?', ['En copiar exactamente lo mismo sin cambiar nada', 'En combinar ideas o herramientas existentes de una forma nueva y útil', 'En soñar despierto sin actuar'], 1, 'Mezclar elementos conocidos con un enfoque nuevo produce grandes innovaciones.'],
      bool: ['La imaginación se fortalece cuando practicas crear, escribir y resolver problemas.', true, 'Funciona como un músculo que mejora con el uso activo.']
    }),
    chapter(6, {
      title: 'Principio 6 · Planificación organizada y liderazgo ético',
      xp: 80,
      scenes: ['Convertir ideas en un plan paso a paso', 'Cambiar el plan si falla, nunca la meta'],
      sentences: [
        'Una idea brillante sin un plan organizado se queda en el aire; la planificación es el puente entre el sueño y la realidad.',
        'Diseña un plan claro, sencillo y ejecutable con pasos concretos para esta semana y este mes.',
        'Si tu primer plan no funciona como esperabas, no significa que debas abandonar tu sueño: simplemente cambia el plan y vuelve a intentar.',
        'Casi ninguna persona exitosa acertó con su primer intento; la diferencia estuvo en ajustar la estrategia sin perder el entusiasmo.',
        'Este capítulo también destaca once cualidades del liderazgo eficaz: valentía, autocontrol, sentido de justicia, decisión firme, planes claros y empatía.',
        'Un buen líder trabaja con su equipo, asume la responsabilidad de los errores y comparte el mérito de los triunfos.',
        'Evita el miedo a la crítica destructiva y evalúa tu propio progreso con honestidad cada cierto tiempo.',
        'Planear con orden y ajustar con humildad te acerca de forma segura a tus metas.'
      ],
      glossary: {
        'estrategia': term('Plan pensado con inteligencia para alcanzar un objetivo.', 'Cuando falló el primer intento, mejoró su estrategia.'),
        'mérito': term('Reconocimiento justo por el esfuerzo y aporte de cada persona.', 'Un buen líder comparte el mérito con su equipo.')
      },
      kids: guide('Haz un plan con pasos pequeños; si el primer plan no sale bien, inventa otro mejor sin rendirte.', 'Un buen líder ayuda al equipo y celebra el trabajo de todos.', 'Principio 6: plan organizado y liderazgo justo.'),
      teens: guide('La planificación iterativa acepta que el primer plan rara vez es perfecto y usa cada fallo como dato para mejorar.', 'El liderazgo ético basado en justicia, cooperación y responsabilidad construye equipos confiables.', 'Mantén firme tu objetivo y flexible tu método.'),
      choice: ['¿Qué recomienda hacer cuando tu primer plan no funciona?', ['Abandonar tu meta para siempre', 'Reemplazar el plan por uno mejor y seguir adelante', 'Culpar a la mala suerte'], 1, 'Los planes se ajustan las veces que haga falta hasta lograr el resultado.'],
      bool: ['Un buen líder se queda con todo el mérito y culpa al equipo cuando algo sale mal.', false, 'El liderazgo ético asume responsabilidades y reconoce el aporte de todos.']
    }),
    chapter(7, {
      title: 'Principio 7 · Decisión: superar la procrastinación',
      scenes: ['Decidir con firmeza tras reunir datos', 'Proteger tus metas de opiniones desalentadoras'],
      sentences: [
        'Al estudiar a cientos de personas con grandes logros, se encontró un rasgo común: tomaban decisiones con prontitud y las cambiaban lentamente.',
        'En cambio, quienes se estancan suelen tardar muchísimo en decidir y cambian de opinión ante el primer comentario negativo.',
        'La indecisión y la procrastinación —dejar todo para mañana— son dos de los mayores ladrones de oportunidades.',
        'Decidir bien no significa actuar a lo loco, sino reunir la información esencial, analizar opciones y elegir un camino con firmeza.',
        'Ten cuidado con pedir consejo sobre tus sueños a personas que nunca han intentado construir nada parecido.',
        'Escucha con atención a mentores con experiencia real, pero mantén tus planes protegidos de las burlas o el pesimismo.',
        'Una decisión imperfecta ejecutada con compromiso te enseña mucho más que meses de dudas inmóviles.',
        'Entrenar la valentía de decidir a tiempo acelera enormemente tu crecimiento.'
      ],
      glossary: {
        'procrastinación': term('Hábito de postergar tareas importantes aunque sabes que debes hacerlas.', 'Decidir empezar hoy vence la procrastinación.'),
        'firmeza': term('Seguridad tranquila para sostener una buena decisión.', 'Actuó con firmeza sin dejarse llevar por rumores.')
      },
      kids: guide('No dejes para mañana lo que puedes empezar hoy, y no te rindas solo porque alguien se burle de tus sueños.', 'Piensa bien, decide y da el primer paso.', 'Principio 7: decisión firme contra las dudas.'),
      teens: guide('La parálisis por análisis consume más energía que ejecutar y corregir sobre la marcha.', 'Filtrar de quién recibes retroalimentación protege tus proyectos en su etapa más frágil.', 'Tomar decisiones claras y sostenerlas con disciplina construye carácter.'),
      choice: ['¿Qué hábito caracteriza a las personas más eficaces según este capítulo?', ['Postergar todo hasta el último día', 'Tomar decisiones con claridad y sostenerlas con firmeza', 'Cambiar de meta cada semana'], 1, 'La decisión oportuna y constante evita la parálisis por dudas.'],
      bool: ['Es buena idea abandonar tu proyecto apenas alguien sin experiencia te dice que es difícil.', false, 'Conviene escuchar a personas con experiencia real y sostener tus decisiones con criterio.']
    }),
    chapter(8, {
      title: 'Principio 8 · Persistencia: el puente que cruza las crisis',
      scenes: ['A tres pies del oro: no abandonar antes de tiempo', 'Construir el hábito de la constancia'],
      sentences: [
        'La persistencia es la fuerza de voluntad combinada con un deseo claro para seguir avanzando cuando llegan los obstáculos.',
        'Una historia clásica cuenta sobre un buscador que excavó durante meses y vendió su maquinaria justo a un metro de encontrar la veta principal.',
        'Muchos abandonan sus estudios, emprendimientos o buenos hábitos justo cuando estaban a pocos pasos de ver los frutos.',
        'La persistencia no es terquedad ciega repitiendo errores, sino constancia inteligente que aprende de cada tropiezo y sigue intentando.',
        'Cuatro pilares desarrollan la persistencia: un propósito claro, un deseo sincero, un plan organizado y aliados que te apoyen.',
        'Cuando aparece un revés temporal, recuerda que casi todos los grandes logros esconden una semilla de aprendizaje dentro de cada caída.',
        'Cumplir tus pequeños compromisos diarios entrena tu mente para no soltar la toalla en los momentos difíciles.',
        'Con paciencia y persistencia, el tiempo termina premiando tu esfuerzo.'
      ],
      glossary: {
        'persistencia': term('Capacidad de continuar con constancia a pesar de los obstáculos.', 'Su persistencia lo llevó a superar el examen.'),
        'revés': term('Dificultad o tropiezo temporal que retrasa un plan.', 'Un revés temporal no es una derrota definitiva.')
      },
      kids: guide('Muchas veces las cosas buenas llegan justo cuando pensabas rendirte; sigue intentando con paciencia.', 'Cada error te enseña cómo hacerlo mejor la próxima vez.', 'Principio 8: persistencia inteligente.'),
      teens: guide('La persistencia separa las buenas intenciones de los resultados reales porque todo proyecto valioso atraviesa valles difíciles.', 'Distingue entre perseverar con aprendizaje (ajustar y seguir) y obstinarse sin escuchar datos.', 'Un entorno de apoyo y un propósito claro sostienen tu resistencia.'),
      choice: ['¿Cuál es la diferencia entre persistencia inteligente y terquedad ciega?', ['No hay diferencia', 'La persistencia aprende de cada fallo y ajusta el plan sin abandonar la meta', 'La persistencia evita pedir ayuda'], 1, 'Persistir con inteligencia implica corregir errores mientras mantienes el rumbo.'],
      bool: ['Un tropiezo temporal siempre significa que debes renunciar a tu objetivo.', false, 'Los reveses temporales suelen traer lecciones clave para mejorar el siguiente intento.']
    }),
    chapter(9, {
      title: 'Principio 9 · Mente Maestra: el poder de las alianzas',
      xp: 80,
      scenes: ['Dos o más mentes trabajando en armonía', 'Multiplicar talentos en equipo'],
      sentences: [
        'Ningún gran proyecto de la historia fue construido por una sola persona completamente aislada.',
        'El principio de la Mente Maestra consiste en la coordinación de conocimientos y esfuerzos de dos o más personas en espíritu de armonía hacia un objetivo común.',
        'Cuando varias mentes comprometidas colaboran con respeto, sus ideas se potencian y crean soluciones que nadie habría imaginado solo.',
        'En el colegio, la universidad o un emprendimiento, formar un grupo de estudio o un equipo con habilidades complementarias multiplica tu aprendizaje.',
        'La clave no es solo juntar personas inteligentes, sino cuidar la armonía, la confianza y la honestidad dentro del grupo.',
        'Si en un equipo hay envidia o falta de compromiso, la energía se pierde; si hay respeto mutuo, el progreso se acelera.',
        'Busca rodearte de compañeros que te inspiren a dar tu mejor versión y aporta tú también con generosidad al equipo.',
        'Crecer acompañados hace el camino más rápido, más sabio y mucho más alegre.'
      ],
      glossary: {
        'Mente Maestra': term('Alianza de dos o más personas que colaboran en armonía por una meta compartida.', 'Crearon una Mente Maestra para lanzar su proyecto escolar.'),
        'armonía': term('Buena convivencia, respeto y acuerdo entre los miembros de un grupo.', 'Trabajar en armonía multiplica los resultados.')
      },
      kids: guide('Trabajar en equipo con amigos que se respetan y se apoyan hace que las ideas salgan mucho mejor.', 'Dos cabezas pensando juntas valen más que una sola.', 'Principio 9: alianzas y trabajo en equipo.'),
      teens: guide('El concepto de Mente Maestra refleja la sinergia de equipos complementarios unidos por confianza y propósito.', 'Elegir bien a tus socios, mentores y compañeros de estudio acelera años de aprendizaje.', 'La colaboración genuina multiplica recursos sin destruir relaciones.'),
      choice: ['¿Qué elemento es indispensable para que funcione una "Mente Maestra"?', ['Competir entre los miembros del grupo', 'Armonía, respeto y un objetivo compartido', 'Que todos sepan exactamente lo mismo'], 1, 'La cooperación armoniosa entre talentos complementarios crea sinergia real.'],
      bool: ['Las personas más exitosas siempre logran todo completamente solas sin ayuda de nadie.', false, 'Los grandes logros casi siempre se construyen en equipo y con buenas alianzas.']
    }),
    chapter(10, {
      title: 'Principio 10 · Canalizar tu energía y pasión en crear',
      scenes: ['Transformar entusiasmo e intensidad en creatividad', 'El valor del entusiasmo genuino'],
      sentences: [
        'Todos contamos con una gran reserva de energía vital, emociones intensas y pasión que podemos desperdiciar o canalizar hacia algo valioso.',
        'Este principio enseña el arte de la transmutación: transformar energía emocional, entusiasmo y vitalidad en creatividad, arte, estudio o servicio.',
        'Cuando canalizas tu energía hacia proyectos constructivos, sientes mayor claridad, carisma y motivación natural.',
        'El entusiasmo sincero es contagioso: una persona apasionada por lo que hace inspira confianza y abre puertas sin necesidad de forzar nada.',
        'También destaca el valor de las relaciones afectivas sanas, el apoyo familiar y el respeto como fuentes profundas de inspiración.',
        'Al contrario, malgastar tu energía en enojos constantes, envidias o distracciones vacías te deja agotado sin avanzar.',
        'Aprender a dirigir tu intensidad emocional hacia metas nobles convierte tu energía en tu mayor impulso creativo.',
        'Usa tu pasión para construir algo que te llene de orgullo.'
      ],
      glossary: {
        'transmutación': term('Transformar una forma de energía o emoción en fuerza creativa y positiva.', 'Usó la transmutación para convertir sus nervios en arte.'),
        'entusiasmo': term('Alegría intensa y energía genuina al dedicarte a algo valioso.', 'Su entusiasmo inspiró a todo el salón.')
      },
      kids: guide('Toda tu energía y tus ganas de moverte y sentir pueden convertirse en música, deporte, inventos o dibujos geniales.', 'Usa tu entusiasmo para crear cosas buenas.', 'Principio 10: canaliza tu energía en crear.'),
      teens: guide('La canalización emocional redirige impulsos intensos hacia objetivos creativos, físicos o intelectuales de alto valor.', 'El carisma auténtico nace del entusiasmo genuino y del propósito, no de fingir.', 'Administrar tu energía emocional es tan importante como administrar tu tiempo.'),
      choice: ['¿Qué significa canalizar o transmutar tu energía según esta guía?', ['Reprimir todas tus emociones', 'Dirigir tu vitalidad y pasión hacia metas creativas y constructivas', 'Gastar tu energía en peleas'], 1, 'Convertir la energía emocional en creación impulsa tu talento y bienestar.'],
      bool: ['El entusiasmo genuino por lo que haces ayuda a inspirar confianza en los demás.', true, 'La pasión auténtica se nota en tu voz, tu trabajo y tu constancia.']
    }),
    chapter(11, {
      title: 'Principio 11 · Tu mente subconsciente y las emociones positivas',
      scenes: ['Cultivar gratitud, amor, fe y esperanza', 'Limpiar emociones que te restan paz'],
      sentences: [
        'Mientras tu mente consciente razona y decide, tu mente subconsciente trabaja silenciosamente día y noche procesando tus hábitos y emociones.',
        'Este principio explica que el subconsciente responde con mucha mayor fuerza a pensamientos unidos a emociones profundas.',
        'Por eso conviene cultivar deliberadamente siete emociones constructivas: deseo sano, fe, amor, entusiasmo, ilusión, esperanza y gratitud.',
        'Al mismo tiempo, debemos aprender a soltar emociones destructivas como el miedo paralizante, los celos, la venganza, la codicia y la ira descontrolada.',
        'No pueden habitar en el mismo instante una emoción positiva intensa y una negativa: tú eliges cuál alimentas más.',
        'Una práctica excelente es cerrar cada noche agradeciendo tres cosas buenas del día y visualizando con calma tu objetivo de mañana.',
        'Dormir con la mente en paz permite que tu creatividad trabaje mejor al día siguiente.',
        'Cuidar tu clima emocional interno es cuidar el motor silencioso de tus decisiones.'
      ],
      glossary: {
        'subconsciente': term('Parte profunda de la mente que guarda hábitos, recuerdos y respuestas automáticas.', 'Tus rutinas repetidas quedan grabadas en el subconsciente.'),
        'clima emocional': term('Estado de ánimo predominante que cultivas en tu vida diaria.', 'La gratitud mejora tu clima emocional.')
      },
      kids: guide('Antes de dormir, piensa en cosas lindas y da gracias; así tu mente descansa feliz y llena de buenas ideas.', 'Alimenta la alegría y la paciencia en vez del enojo.', 'Principio 11: cuida tus emociones profundas.'),
      teens: guide('Tus patrones emocionales frecuentes condicionan cómo interpretas retos y qué soluciones detectas automáticamente.', 'Reemplazar rencor, envidia o miedo crónico por gratitud y propósito mejora tanto tu foco como tu salud mental.', 'Los minutos previos al sueño son ideales para cerrar el día con claridad.'),
      choice: ['¿Qué práctica ayuda a fortalecer un clima emocional positivo?', ['Repasar enojos antes de dormir', 'Cultivar gratitud, esperanza y revisar tus metas con calma', 'Compararte con todo el mundo'], 1, 'Alimentar emociones constructivas mejora tu claridad y bienestar diario.'],
      bool: ['Las emociones con las que acompañas tus pensamientos influyen en tus hábitos y decisiones.', true, 'Las emociones refuerzan profundamente lo que grabamos y repetimos.']
    }),
    chapter(12, {
      title: 'Principio 12 · El cerebro: entrenar claridad y concentración',
      scenes: ['Proteger tu foco en un mundo lleno de ruido', 'Conectar ideas nuevas mediante estudio profundo'],
      sentences: [
        'Tu cerebro es la herramienta más extraordinaria que posees: un órgano capaz de aprender, conectar ideas y reinventarse toda la vida.',
        'Sin embargo, hoy vivimos rodeados de interrupciones constantes que fragmentan la atención cada pocos minutos.',
        'Para que tu mente genere soluciones brillantes necesitas espacios de concentración profunda, silencio y descanso real.',
        'Dormir las horas adecuadas, hidratarte, leer libros completos y conversar con personas interesantes afina tu capacidad mental.',
        'Cuando estudias un problema con foco sostenido y luego descansas un rato, tu cerebro suele conectar piezas inesperadas por sí solo.',
        'También es clave seleccionar con cuidado qué ideas recibes: buenas lecturas y buenos mentores elevan tu manera de pensar.',
        'Trata tu atención como un tesoro precioso y no la regales a cualquier distracción automática.',
        'Una mente descansada, curiosa y enfocada encuentra caminos donde el agotamiento solo ve muros.'
      ],
      glossary: {
        'fragmentar': term('Romper tu atención en pedacitos cortos que impiden concentrarte.', 'Las notificaciones fragmentan tu estudio.'),
        'concentración': term('Capacidad de mantener tu mente enfocada en una tarea sin distraerte.', 'Treinta minutos de concentración valen más que tres horas distraído.')
      },
      kids: guide('Tu cerebro es increíble: si duermes bien, lees y estudias sin distracciones, se te ocurren ideas geniales.', 'Apaga las notificaciones cuando quieras concentrarte.', 'Principio 12: cuida y entrena tu mente.'),
      teens: guide('La concentración profunda (deep work) y el descanso de calidad son multiplicadores directos de la creatividad.', 'Proteger tu atención del ruido digital permite procesar problemas complejos y generar síntesis originales.', 'Leer en profundidad entrena el pensamiento crítico mucho mejor que el consumo rápido.'),
      choice: ['¿Qué ayuda a que tu cerebro conecte mejores ideas y soluciones?', ['Revisar notificaciones cada dos minutos', 'Alternar concentración profunda, buenas lecturas y descanso adecuado', 'Dormir lo menos posible'], 1, 'El foco sostenido y el descanso permiten consolidar aprendizajes y creatividad.'],
      bool: ['Las interrupciones constantes mejoran la profundidad de tu aprendizaje.', false, 'Fragmentar la atención reduce la comprensión y aumenta el cansancio mental.']
    }),
    chapter(13, {
      title: 'Principio 13 · Sexto sentido: sabiduría y vencer los 6 miedos',
      xp: 100,
      scenes: ['El criterio que nace de la experiencia', 'Superar los seis miedos básicos con valentía'],
      sentences: [
        'El último principio habla del llamado sexto sentido: ese criterio fino e intuición sabia que aparece después de practicar los doce principios anteriores.',
        'No es un poder misterioso, sino la madurez de una mente que ha estudiado, actuado, errado y aprendido con humildad.',
        'Para que ese criterio brille, la guía cierra invitándote a reconocer y vencer seis miedos básicos que frenan a casi toda la humanidad.',
        'Estos son el miedo a la pobreza, a la crítica, a la enfermedad, a perder el afecto, a envejecer y a la incertidumbre final.',
        'Observar cuál de estos temores te detiene hoy —por ejemplo, el miedo a qué dirán los demás— te quita un peso enorme de encima.',
        'Recuerda que tienes control sobre tus pensamientos, tus hábitos y tu actitud frente a cada reto.',
        'Cuando unes deseo claro, aprendizaje, equipo, persistencia y valentía, construyes una riqueza que va mucho más allá del dinero: libertad, carácter y propósito.',
        'Empieza hoy con un paso pequeño y deja que tu constancia haga historia.'
      ],
      glossary: {
        'criterio': term('Buena capacidad de juzgar y decidir con sabiduría y experiencia.', 'La práctica constante afinó su criterio.'),
        'incertidumbre': term('Situación en la que no sabemos con certeza qué ocurrirá después.', 'Aceptar la incertidumbre con calma te da valentía.')
      },
      kids: guide('Con práctica y experiencia aprendes a tomar decisiones cada vez más sabias sin dejar que el miedo al qué dirán te detenga.', 'Cree en ti, aprende cada día y actúa con bondad.', 'Cierre: sabiduría práctica y valentía.'),
      teens: guide('La intuición madura es experiencia comprimida: el resultado de aplicar propósito, análisis, colaboración y constancia.', 'Identificar miedos limitantes —especialmente el miedo a la crítica— libera tu iniciativa para crear proyectos valiosos.', 'La verdadera prosperidad integra crecimiento intelectual, relaciones sanas e independencia.'),
      choice: ['¿Cómo nace el "sexto sentido" o criterio sabio según este cierre?', ['Por pura magia sin estudiar', 'Como resultado de practicar experiencia, aprendizaje y los principios anteriores', 'Evitando tomar decisiones'], 1, 'La experiencia acumulada con reflexión afina tu intuición y criterio.'],
      bool: ['El miedo a la crítica de los demás es uno de los frenos más comunes que impide intentar proyectos nuevos.', true, 'Reconocer ese miedo y actuar con propósito ayuda a superarlo.']
    })
  ];
})();
