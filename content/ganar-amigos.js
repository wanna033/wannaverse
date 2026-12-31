/* Cómo ganar amigos e influir sobre las personas (Guía interactiva educativa 100% original):
   12 capítulos en 4 etapas cubriendo los principios clásicos de relaciones humanas. */
(() => {
  'use strict';
  const book = (window.WannaVerseCatalog || []).find(b => b.id === 'ganar-amigos');
  if (!book) return;

  const STAGES = [
    'Etapa 1 · Principios fundamentales',
    'Etapa 2 · Cómo agradar con sinceridad',
    'Etapa 3 · Convencer sin imponer',
    'Etapa 4 · Liderazgo con respeto'
  ];
  const term = (meaning, example) => ({ meaning, example });
  const guide = (summary, meaning, characters) => ({ summary, meaning, characters });

  const chapter = (number, c) => {
    const stage = Math.ceil(number / 3);
    return {
      id: 'ga-' + number,
      stage,
      stageTitle: STAGES[stage - 1],
      number,
      title: 'Cap. ' + number + ': ' + c.title,
      duration: '2 min',
      xp: c.xp || 50,
      illustrations: c.scenes.map((caption, i) => ({
        src: 'assets/illustrations/ganar-amigos/cap-' + number + '-' + (i + 1) + '.svg',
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

  book.title = 'Cómo ganar amigos e influir sobre las personas (Guía · 12 Capítulos)';
  book.chapters = [
    chapter(1, {
      title: 'No critiques, no condenes ni te quejes',
      scenes: ['La crítica pone a los demás a la defensiva', 'Comprender abre puertas al diálogo'],
      sentences: [
        'Cuando alguien comete un error, el impulso más rápido suele ser criticarlo o regañarlo con dureza.',
        'Sin embargo, la crítica casi nunca logra que una persona cambie de verdad; al contrario, hiere su orgullo y la pone a la defensiva.',
        'Casi todos buscamos justificar nuestras acciones cuando nos sentimos atacados en público o en privado.',
        'Criticar es fácil y cualquiera puede hacerlo, pero comprender por qué actuó así requiere paciencia y carácter.',
        'En lugar de señalar culpas con enojo, prueba hacer una pausa y preguntar con calma qué ocurrió.',
        'Cuando tratas a las personas con comprensión en vez de condena, se sienten seguras para reconocer fallos y mejorar.',
        'Recordar que todos somos humanos y nos equivocamos te ayuda a responder con mayor serenidad.',
        'Cuidar tus palabras protege relaciones que tardaron años en construirse.'
      ],
      glossary: {
        'defensiva': term('Actitud cerrada en la que alguien se protege y deja de escuchar.', 'Los gritos ponen a cualquiera a la defensiva.'),
        'comprensión': term('Esfuerzo honesto por entender la situación de otra persona.', 'La comprensión resuelve más conflictos que la queja.')
      },
      kids: guide('Regañar o burlarse de alguien cuando se equivoca lo hace sentir mal y no ayuda; entenderlo sí.', 'Antes de criticar, pregúntate cómo te gustaría que te hablaran a ti.', 'Regla 1: comprende en vez de criticar.'),
      teens: guide('La crítica frontal activa el ego y bloquea el aprendizaje en cualquier equipo o amistad.', 'Sustituir el reproche por curiosidad respetuosa genera confianza y mejora real.', 'Comprender no significa aprobar un error, sino abordar su causa con inteligencia emocional.'),
      choice: ['¿Qué suele provocar la crítica dura en otra persona?', ['Agradecimiento inmediato', 'Orgullo herido y actitud a la defensiva', 'Mayor confianza hacia ti'], 1, 'Cuando alguien se siente atacado, se cierra para protegerse en vez de escuchar.'],
      bool: ['Criticar con dureza es la forma más efectiva de lograr cambios duraderos.', false, 'La comprensión y el trato respetuoso logran mucha mayor disposición al cambio.']
    }),
    chapter(2, {
      title: 'El poder del aprecio honesto y sincero',
      scenes: ['Reconocer el esfuerzo real de los demás', 'Diferencia entre aprecio sincero y adulación'],
      sentences: [
        'Uno de los deseos más profundos de todo ser humano es sentirse valorado y reconocido por lo que hace.',
        'A menudo damos por sentado el esfuerzo de nuestra familia, amigos o compañeros y solo hablamos cuando algo sale mal.',
        'Dar aprecio honesto significa notar algo bueno concreto que hizo otra persona y agradecérselo de corazón.',
        'Es fundamental no confundir el aprecio sincero con la adulación falsa que busca manipular.',
        'La adulación es hueca y egoísta; el aprecio genuino nace de observar con atención y valorar sin interés oculto.',
        'Un «gracias por tomarte el tiempo de explicarme con paciencia» puede alegrar toda la semana de alguien.',
        'Cuando celebras las virtudes de las personas, sacas a relucir lo mejor de ellas.',
        'Haz el hábito de buscar cada día una cualidad real que agradecer en quienes te rodean.'
      ],
      glossary: {
        'aprecio': term('Reconocimiento sincero del valor o esfuerzo de otra persona.', 'Mostrar aprecio fortalece cualquier amistad.'),
        'adulación': term('Halago falso que se dice solo por conveniencia.', 'La gente nota rápido cuando una alabanza es pura adulación.')
      },
      kids: guide('A todas las personas les encanta que noten su esfuerzo y les den las gracias de verdad.', 'Busca algo bonito y real para felicitar a alguien hoy.', 'Regla 2: demuestra aprecio sincero.'),
      teens: guide('El reconocimiento específico y honesto es uno de los motivadores humanos más poderosos.', 'Distinguir aprecio genuino de halago interesado mantiene tu credibilidad intacta.', 'Reconocer lo que funciona bien refuerza esas conductas mucho más que señalar solo fallas.'),
      choice: ['¿Qué diferencia al aprecio sincero de la adulación?', ['El aprecio es genuino y desinteresado; la adulación es falsa y busca provecho', 'No tienen ninguna diferencia', 'El aprecio solo se dice por mensaje'], 0, 'El aprecio nace de valorar de verdad; la adulación busca manipular.'],
      bool: ['Dar las gracias por detalles específicos fortalece las relaciones.', true, 'Sentirse valorado de manera auténtica genera cercanía y buena voluntad.']
    }),
    chapter(3, {
      title: 'Despierta interés pensando en lo que el otro necesita',
      xp: 80,
      scenes: ['Mirar la situación desde el punto de vista del otro', 'Proponer soluciones donde ambos ganen'],
      sentences: [
        'Al hablar con otras personas, casi todos cometemos el error de concentrarnos únicamente en lo que nosotros queremos.',
        'Sin embargo, la única manera sana de inspirar cooperación es mostrar cómo tu propuesta también beneficia a la otra persona.',
        'Piensa en la pesca: aunque a ti te gusten las fresas, en el anzuelo pones lo que le gusta al pez.',
        'Antes de pedir un favor, presentar un proyecto o resolver un acuerdo, pregúntate qué necesita y qué valora quien te escucha.',
        'Ver el mundo desde los zapatos del otro no significa renunciar a tus metas, sino encontrar puntos en común.',
        'Cuando alguien percibe que realmente consideraste sus intereses, pasa de resistirse a colaborar con gusto.',
        'En los estudios, en casa o en un negocio, la empatía convierte peticiones difíciles en acuerdos justos.',
        'Quien aprende a ponerse en el lugar del otro rara vez camina solo.'
      ],
      glossary: {
        'empatía': term('Capacidad de imaginar y entender lo que siente o necesita otra persona.', 'La empatía ayuda a llegar a acuerdos justos.'),
        'cooperación': term('Trabajo conjunto donde todas las partes aportan y ganan.', 'La cooperación hizo que el proyecto saliera mejor.')
      },
      kids: guide('Antes de pedir algo, piensa en qué le sirve o le hace feliz también a la otra persona.', 'Buscar acuerdos donde todos ganen hace más fácil trabajar juntos.', 'Regla 3: ponte en los zapatos del otro.'),
      teens: guide('La influencia ética se basa en alinear tus propuestas con las motivaciones reales de tu interlocutor.', 'Cambiar el enfoque del "yo necesito" al "esto te ayuda porque..." transforma cualquier negociación.', 'Comprender la perspectiva ajena es una habilidad clave en equipos y proyectos.'),
      choice: ['¿Cuál es la mejor forma de lograr que alguien colabore con tu idea?', ['Insistir solo en lo que tú quieres', 'Mostrar con honestidad cómo la idea también le aporta valor a esa persona', 'Presionarla hasta que ceda'], 1, 'Las personas cooperan con gusto cuando ven un beneficio real y justo.'],
      bool: ['Ponerse en el lugar de la otra persona significa olvidar siempre tus propias metas.', false, 'Significa encontrar soluciones donde ambas partes salgan beneficiadas.']
    }),
    chapter(4, {
      title: 'Interésate de verdad y regala una sonrisa auténtica',
      scenes: ['Interés genuino en la historia del otro', 'La sonrisa que transmite cercanía y calma'],
      sentences: [
        'Puedes hacer más amigos en dos meses interesándote de verdad por los demás que en dos años intentando que se interesen por ti.',
        'Cuando preguntas por la vida, los gustos o los sueños de alguien y prestas atención sincera, creas una conexión inmediata.',
        'A ese interés genuino se suma un gesto sencillo y universal: una sonrisa amable y auténtica.',
        'Las expresiones hablan incluso antes de que digas la primera palabra; una sonrisa sincera comunica «me alegra verte».',
        'Incluso al hablar por teléfono o en audio, la calidez en tu gesto se nota claramente en el tono de tu voz.',
        'No se trata de fingir alegría cuando estás triste, sino de cultivar una actitud cálida y abierta hacia las personas.',
        'Pequeños detalles como recordar el cumpleaños de un amigo o preguntar cómo le fue en un examen demuestran cariño real.',
        'La amabilidad sincera abre más puertas que intentar impresionar a todo el mundo.'
      ],
      glossary: {
        'genuino': term('Auténtico, verdadero y sin fingimiento.', 'Mostró un interés genuino en cómo estaba su amigo.'),
        'calidez': term('Trato cercano, amable y respetuoso que hace sentir bien a otros.', 'Su calidez tranquilizó al grupo nuevo.')
      },
      kids: guide('Haces amigos mucho más fácil cuando sonríes con cariño y preguntas por lo que les gusta a los demás.', 'No necesitas presumir para caer bien; basta ser amable y curioso.', 'Claves: interés genuino y sonrisa sincera.'),
      teens: guide('La atención genuina es escasa en un mundo distraído, por eso quien realmente se interesa destaca al instante.', 'El lenguaje no verbal cálido reduce barreras sociales y genera confianza desde el primer segundo.', 'Enfocarte en conocer al otro quita además la ansiedad de querer impresionar.'),
      choice: ['¿Cuál es la forma más rápida de construir amistades sinceras?', ['Hablar sin parar sobre tus logros', 'Interesarte de verdad por los demás y saludarlos con calidez', 'Competir por ser el centro de atención'], 1, 'Las personas valoran profundamente a quien les presta atención genuina.'],
      bool: ['Una sonrisa cálida solo importa en persona y nunca se nota al hablar por voz.', false, 'La expresión facial influye directamente en el tono y calidez de la voz.']
    }),
    chapter(5, {
      title: 'Recuerda los nombres y aprende a escuchar de verdad',
      scenes: ['El nombre propio como sonido especial', 'Escuchar con atención sin interrumpir'],
      sentences: [
        'Para cualquier persona, su propio nombre es uno de los sonidos más cálidos e importantes en cualquier idioma.',
        'Recordar el nombre de alguien y usarlo con respeto le demuestra que no es un desconocido más para ti.',
        'Si te cuesta recordar nombres, repítelo con naturalidad al saludar y asócialo con algún detalle amable de la charla.',
        'La otra gran habilidad de quienes caen bien a todo el mundo es ser excelentes oyentes.',
        'Mucha gente no escucha para comprender, sino que solo espera su turno para hablar de sí misma.',
        'Escuchar de verdad implica mirar a la persona, guardar el celular, no interrumpir y hacer preguntas sobre lo que contó.',
        'Cuando alguien siente que lo escuchaste con paciencia, te recuerda como un gran conversador aunque hayas hablado poco.',
        'Escuchar con el corazón es una de las formas más altas de respeto.'
      ],
      glossary: {
        'oyente': term('Persona que escucha con atención y respeto a quien habla.', 'Ser un buen oyente te convierte en alguien muy apreciado.'),
        'interrumpir': term('Cortar a alguien mientras está hablando sin dejarlo terminar.', 'Evita interrumpir cuando un amigo te cuenta algo importante.')
      },
      kids: guide('Llamar a las personas por su nombre y escucharlas sin interrumpir las hace sentir muy respetadas.', 'Guardar las pantallas cuando alguien te habla demuestra que te importa.', 'Claves: recuerda nombres y escucha con atención.'),
      teens: guide('Recordar nombres y practicar la escucha activa construye rapport inmediato en cualquier entorno.', 'Hacer preguntas abiertas sobre los intereses del otro convierte conversaciones superficiales en vínculos reales.', 'Quien domina la escucha activa aprende más y genera mayor confianza.'),
      choice: ['¿Qué hace que alguien sea recordado como un excelente conversador?', ['Hablar el noventa por ciento del tiempo', 'Escuchar con atención genuina y animar al otro a expresarse', 'Corregir cada dato que dice el otro'], 1, 'La escucha activa hace que las personas disfruten profundamente conversar contigo.'],
      bool: ['Recordar el nombre de las personas demuestra respeto y atención hacia ellas.', true, 'El nombre propio conecta directamente con la identidad y dignidad de cada persona.']
    }),
    chapter(6, {
      title: 'Habla de lo que interesa al otro y hazlo sentir valioso',
      xp: 80,
      scenes: ['Conversar sobre las pasiones de tu interlocutor', 'Dejar a cada persona un poco mejor de como la encontraste'],
      sentences: [
        'El camino más directo al corazón de una persona es conversar con sinceridad sobre aquello que le apasiona.',
        'Si sabes que un compañero ama la música, el deporte o la cocina, preguntar sobre ese tema ilumina la conversación.',
        'Además de crear afinidad, te permite aprender mundos nuevos que quizá no conocías antes.',
        'Todo esto se une en una regla de oro: haz que la otra persona se sienta sinceramente importante y valorada.',
        'No se trata de inventar cumplidos vacíos, sino de reconocer su dignidad, su tiempo y sus talentos.',
        'Decir «disculpa la molestia», «muchas gracias por tu ayuda» o «me gustó mucho cómo resolviste esto» transforma el ambiente.',
        'Cada persona que conoces sabe algo que tú no sabes y merece ser tratada con cortesía.',
        'Si procuras que cada charla deje al otro sintiéndose respetado, tus relaciones florecerán en todas partes.'
      ],
      glossary: {
        'afinidad': term('Conexión y simpatía que nace al compartir intereses o respeto.', 'Descubrieron una gran afinidad hablando de libros.'),
        'cortesía': term('Trato educado, amable y considerado hacia todas las personas.', 'La cortesía abre puertas en cualquier lugar.')
      },
      kids: guide('Preguntar por lo que le gusta a tu amigo y tratar a todos con respeto hace que disfruten estar contigo.', 'Cada persona tiene algo especial que puedes valorar.', 'Clave: trata a cada persona como alguien valioso.'),
      teens: guide('Adaptar la conversación a los intereses genuinos del otro demuestra inteligencia social y curiosidad.', 'La regla de oro —tratar a los demás como quieres ser tratado— sigue siendo la base de relaciones sólidas.', 'El respeto sincero hacia todas las personas construye una reputación admirable.'),
      choice: ['¿Cuál es la mejor forma de iniciar una conversación agradable con alguien nuevo?', ['Hablar solo de tus propios problemas', 'Preguntar con interés sobre los temas que a esa persona le apasionan', 'Presumir tus calificaciones'], 1, 'Hablar de sus intereses genera entusiasmo y comodidad desde el principio.'],
      bool: ['La cortesía cotidiana como decir "por favor" y "gracias" ya pasó de moda y no importa.', false, 'Los pequeños gestos de respeto siguen siendo esenciales para relaciones sanas.']
    }),
    chapter(7, {
      title: 'Evita discusiones inútiles y respeta otras opiniones',
      scenes: ['En una pelea de ego nadie gana', 'Escuchar otra postura sin decir "estás equivocado"'],
      sentences: [
        'Muchas veces creemos que ganar una discusión acalorada nos dará la razón y el respeto de la otra persona.',
        'La realidad es la opuesta: si pierdes la pelea pierdes, y si la ganas humillando al otro, pierdes su buena voluntad.',
        'Una persona convencida a la fuerza sigue pensando exactamente lo mismo en su interior.',
        'Por eso conviene evitar discusiones por ego y jamás lanzar frases bruscas como «estás completamente equivocado».',
        'Decirle a alguien de golpe que está mal es un ataque directo a su inteligencia y cierra cualquier posibilidad de diálogo.',
        'En cambio, frases humildes como «puede que yo me equivoque, revisemos juntos los datos» desarman la tensión al instante.',
        'Admitir que también puedes tener errores demuestra madurez y invita a la otra persona a ser igual de abierta.',
        'Cuando el objetivo es encontrar la verdad y no ganar un trofeo de orgullo, las conversaciones fluyen mucho mejor.'
      ],
      glossary: {
        'ego': term('Orgullo excesivo que quiere tener siempre la razón sin escuchar.', 'El ego convierte una charla en pelea.'),
        'madurez': term('Capacidad de responder con calma, respeto y equilibrio.', 'Escuchar sin enojarse es señal de madurez.')
      },
      kids: guide('Pelear para demostrar que tienes la razón suele arruinar amistades; hablar con calma funciona mejor.', 'En vez de decir "¡estás mal!", prueba decir "yo lo veo así, ¿qué piensas tú?".', 'Clave: busca acuerdos, no peleas.'),
      teens: guide('Ganar un argumento humillando al otro es una victoria vacía que destruye la cooperación.', 'Presentar tu desacuerdo con humildad y curiosidad protege la relación mientras se analizan hechos.', 'Reemplazar el ego por búsqueda compartida de soluciones eleva cualquier debate.'),
      choice: ['¿Qué ocurre cuando "ganas" una discusión haciendo sentir mal a la otra persona?', ['Te admira de inmediato', 'Pierdes su buena voluntad y probablemente no cambie de idea', 'Se vuelve tu mejor aliado'], 1, 'El orgullo herido genera resentimiento en lugar de convencimiento real.'],
      bool: ['Decir "puede que yo esté equivocado, revisemos los hechos" ayuda a bajar la tensión.', true, 'La humildad desarma la defensiva y facilita una conversación constructiva.']
    }),
    chapter(8, {
      title: 'Admite tus errores rápido y empieza siempre con amabilidad',
      scenes: ['Reconocer un fallo con valentía', 'Una gota de miel atrapa más que un barril de hiel'],
      sentences: [
        'Si sabes que cometiste un error, la estrategia más inteligente y honesta es admitirlo rápido y con claridad.',
        'Cuando tú mismo reconoces tu equivocación antes de que te regañen, le quitas combustible al enojo de la otra persona.',
        'En lugar de defenderse o atacarte, la mayoría de las personas responde con generosidad y perdón ante la honestidad valiente.',
        'Además, al abordar cualquier conversación delicada, empieza siempre con un tono amable y respetuoso.',
        'Como recuerda el viejo refrán, una gota de miel atrae más que un barril de hiel.',
        'Si inicias una charla con reclamos o amenazas, la mente del otro se bloquea de inmediato.',
        'Si comienzas mostrando buena voluntad y calma, preparas el terreno para resolver juntos el desacuerdo.',
        'La serenidad y la sinceridad son herramientas mucho más poderosas que el enojo.'
      ],
      glossary: {
        'honestidad': term('Decir la verdad y asumir tus actos sin inventar excusas.', 'Su honestidad al aceptar el error ganó respeto.'),
        'desarmar': term('Quitar la tensión o el enojo de una situación difícil.', 'Pedir disculpas a tiempo desarma casi cualquier conflicto.')
      },
      kids: guide('Si te equivocas, pedir perdón rápido y con sinceridad evita peleas largas.', 'Hablar con voz amable al empezar una charla ayuda a resolver problemas.', 'Claves: admite errores rápido y comienza con amabilidad.'),
      teens: guide('Asumir responsabilidad sin excusas demuestra seguridad personal y neutraliza conflictos rápidamente.', 'El tono de apertura marca el clima emocional de toda negociación o reclamo.', 'La amabilidad firme comunica respeto propio y respeto hacia el interlocutor.'),
      choice: ['¿Cuál es la mejor reacción cuando descubres que cometiste un error?', ['Culpar a alguien más', 'Admitirlo rápida y sinceramente', 'Esconderlo esperando que nadie lo note'], 1, 'Reconocer el fallo con honestidad reduce el conflicto y fortalece la confianza.'],
      bool: ['Empezar una conversación difícil con calma y amabilidad facilita llegar a acuerdos.', true, 'Un inicio respetuoso mantiene abierta la disposición a escuchar.']
    }),
    chapter(9, {
      title: 'Consigue pequeños "sí" y deja que el otro también participe',
      xp: 80,
      scenes: ['Empezar por los puntos en común', 'Construir la idea juntos'],
      sentences: [
        'Cuando necesitas convencer a alguien, evita empezar por el punto donde más desacuerdo existe.',
        'Comienza resaltando aquello en lo que ambos ya coinciden para que la otra persona diga «sí» varias veces desde el inicio.',
        'Cada «sí» coloca la conversación en una dirección positiva y cooperativa, mientras un «no» inicial levanta un muro.',
        'También permite que la otra persona hable y aporte sus propias ideas en vez de monopolizar la charla.',
        'A todos nos entusiasma mucho más apoyar una solución cuando sentimos que también ayudamos a crearla.',
        'En vez de imponer un plan cerrado, haz preguntas suaves que guíen a la otra persona a descubrir la solución contigo.',
        'Escucha con paciencia sus dudas y reconoce que sus sentimientos tienen sentido desde su experiencia.',
        'Las mejores ideas compartidas nacen del diálogo, no de un monólogo.'
      ],
      glossary: {
        'consenso': term('Acuerdo al que llegan varias personas dialogando con respeto.', 'Buscaron puntos en común para lograr un consenso.'),
        'monólogo': term('Discurso donde solo habla una persona sin dejar participar a nadie.', 'Una buena charla es diálogo, no monólogo.')
      },
      kids: guide('Empieza hablando de lo que ambos quieren igual y deja que tu amigo también dé ideas.', 'Cuando construyen una idea juntos, todos la disfrutan más.', 'Claves: puntos en común y participación compartida.'),
      teens: guide('El método socrático de empezar por acuerdos pequeños reduce la fricción ante propuestas nuevas.', 'Invitar a la cocreación genera compromiso genuino porque las personas defienden lo que ayudan a diseñar.', 'Escuchar primero sus objeciones te da las claves para una mejor solución.'),
      choice: ['¿Por qué conviene empezar una negociación por los puntos en común?', ['Para distraer a la otra persona', 'Porque crea un clima cooperativo y evita levantar muros desde el inicio', 'Para alargar la reunión'], 1, 'Los acuerdos iniciales generan apertura antes de tratar los temas difíciles.'],
      bool: ['Las personas suelen apoyar con más entusiasmo las ideas en las que participaron.', true, 'Sentirse escuchado y parte de la solución aumenta el compromiso real.']
    }),
    chapter(10, {
      title: 'Corregir errores con tacto y sin humillar',
      scenes: ['Empezar reconociendo virtudes', 'Hablar primero de tus propios fallos y señalar de forma indirecta'],
      sentences: [
        'Llegamos a la etapa del liderazgo respetuoso: cómo ayudar a alguien a mejorar sin lastimar su dignidad.',
        'Cuando tengas que dar una corrección, empieza reconociendo con sinceridad algo que la persona sí hace bien.',
        'Luego, en lugar de usar un «pero» que borra el elogio anterior, usa un «y» que invite a crecer.',
        'Por ejemplo: «tu presentación está muy clara, y si agregamos un ejemplo al final será todavía más fácil de recordar».',
        'También ayuda señalar los errores de forma indirecta y contar brevemente algún error parecido que tú cometiste al aprender.',
        'Escuchar que el líder también se equivocó antes quita la vergüenza y convierte la corrección en apoyo.',
        'Nunca corrijas en público lo que puede hablarse con cariño y privacidad.',
        'Un buen líder corrige la acción para ayudar a crecer, nunca ataca el valor de la persona.'
      ],
      glossary: {
        'tacto': term('Delicadeza y respeto al decir algo delicado sin herir.', 'Usó mucho tacto para dar la corrección.'),
        'dignidad': term('Respeto profundo que merece toda persona por el hecho de serlo.', 'Corregir en privado cuida la dignidad del otro.')
      },
      kids: guide('Si necesitas corregir a alguien, dile primero algo bueno que hizo y explícale con cariño cómo mejorar.', 'Nunca avergüences a un amigo frente a los demás.', 'Liderazgo respetuoso: corrige con tacto.'),
      teens: guide('El feedback constructivo separa a la persona del error y protege su autoestima para que pueda mejorar.', 'Reemplazar "pero" por "y" y compartir tus propios aprendizajes previos reduce la resistencia.', 'La corrección en privado y el reconocimiento en público fortalecen a cualquier equipo.'),
      choice: ['¿Qué conector funciona mejor después de un elogio antes de sugerir una mejora?', ['"Pero"', '"Y"', '"Nunca"'], 1, 'La palabra "y" suma una mejora sin anular el reconocimiento anterior.'],
      bool: ['Corregir a alguien frente a todo el grupo para que aprenda rápido es una buena práctica de liderazgo.', false, 'Humillar en público destruye la confianza; las correcciones deben hacerse con respeto y privacidad.']
    }),
    chapter(11, {
      title: 'Hacer preguntas en vez de dar órdenes y cuidar el prestigio',
      scenes: ['Sugerir con preguntas respetuosas', 'Permitir que el otro salve su orgullo'],
      sentences: [
        'A nadie le gusta recibir órdenes secas y autoritarias que lo hagan sentir pequeño.',
        'Los grandes líderes sustituyen los mandatos bruscos por preguntas que estimulan la iniciativa y la creatividad.',
        'En vez de ordenar «haz esto ya», prueba preguntar «¿qué te parece si probamos esta opción?» o «¿cómo crees que podríamos mejorarlo?».',
        'Ese pequeño cambio respeta la inteligencia de la otra persona y hace que coopere con orgullo propio.',
        'Igual de importante es cuidar siempre el prestigio del otro: nunca pisotees su dignidad aunque tengas toda la razón.',
        'Permitir que alguien corrija un fallo sin sentirse humillado conserva intacta su motivación y su lealtad.',
        'Un equipo que se siente respetado se esfuerza el doble y propone mejores ideas.',
        'Liderar no es mandar más fuerte, sino sacar el mejor potencial de quienes te acompañan.'
      ],
      glossary: {
        'autoritario': term('Que impone órdenes sin escuchar ni respetar a los demás.', 'El trato autoritario apaga la creatividad del grupo.'),
        'prestigio': term('Buena imagen y respeto propio que una persona valora ante los demás.', 'Cuidar el prestigio ajeno fortalece la confianza.')
      },
      kids: guide('Pedir las cosas con preguntas amables en vez de mandar a gritos hace que todos quieran ayudar.', 'Respetar los sentimientos de tus compañeros te convierte en un gran líder.', 'Clave: pregunta en vez de ordenar.'),
      teens: guide('Cambiar órdenes directas por preguntas estratégicas activa el pensamiento autónomo y el compromiso.', 'Preservar el prestigio ajeno durante un ajuste evita rencores silenciosos y mantiene la moral alta.', 'La autoridad ganada por respeto dura mucho más que la impuesta por jerarquía.'),
      choice: ['¿Cómo prefiere guiar un buen líder en lugar de dar órdenes bruscas?', ['Gritando más fuerte', 'Haciendo preguntas respetuosas que inviten a participar', 'Haciéndolo todo solo sin hablar'], 1, 'Las preguntas respetan la autonomía y despiertan compromiso voluntario.'],
      bool: ['Permitir que otra persona corrija un error sin humillación fortalece el trabajo en equipo.', true, 'Cuidar su dignidad mantiene la confianza y las ganas de mejorar.']
    }),
    chapter(12, {
      title: 'Elogia cada progreso y da una buena reputación que mantener',
      xp: 100,
      scenes: ['Celebrar el más mínimo avance', 'Confiar en el potencial del otro'],
      sentences: [
        'Para inspirar a las personas a superarse, celebra con sinceridad incluso el avance más pequeño que logren.',
        'El elogio específico funciona como el agua para una planta: hace crecer las buenas conductas con mucha rapidez.',
        'Además, cuando le das a una persona una buena reputación que mantener, hará todo lo posible por estar a la altura.',
        'Decirle a un estudiante «sé que eres responsable y creativo, confío en que sacarás esto adelante» eleva su confianza.',
        'Haz que los errores parezcan fáciles de corregir y anima mostrando que crees en su capacidad de aprender.',
        'Si señalas una falla como un defecto permanente, la persona se desanima; si la muestras como algo corregible, se esfuerza.',
        'Al unir empatía, escucha, tacto y reconocimiento sincero, tus relaciones en casa, estudio y trabajo se transforman.',
        'Influir de verdad en los demás consiste en ayudarlos a sentirse vistos, capaces y respetados.'
      ],
      glossary: {
        'reputación': term('Buena opinión que los demás tienen sobre tus cualidades.', 'Darle buena reputación lo motivó a superarse.'),
        'alentar': term('Animar con palabras sinceras para que alguien confíe en sí mismo.', 'Alentar cada progreso acelera el aprendizaje.')
      },
      kids: guide('Felicitar cada pequeño avance y decirle a tus amigos que confías en ellos les da súper poderes de ánimo.', 'Tratar bien a la gente te llena de buenos amigos toda la vida.', 'Cierre: celebra avances y cree en los demás.'),
      teens: guide('El refuerzo positivo específico y las expectativas altas con apoyo impulsan el desarrollo real de cualquier persona.', 'Presentar las mejoras como alcanzables elimina el bloqueo y promueve la autonomía.', 'La verdadera influencia nace del respeto auténtico y del deseo genuino de ver crecer a otros.'),
      choice: ['¿Qué sucede cuando celebras los pequeños avances de alguien?', ['Se vuelve conformista', 'Se motiva y consolida mucho más rápido sus mejoras', 'Deja de esforzarse'], 1, 'El reconocimiento específico refuerza la conducta positiva y la confianza.'],
      bool: ['Mostrar confianza en la buena reputación de alguien suele motivarlo a estar a la altura.', true, 'Las personas responden con mayor compromiso cuando sienten confianza genuina.']
    })
  ];
})();
