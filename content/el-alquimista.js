/* El Alquimista (Guía interactiva educativa 100% original):
   12 capítulos en 4 etapas recorriendo los temas, símbolos y aprendizajes de la obra. */
(() => {
  'use strict';
  const book = (window.WannaVerseCatalog || []).find(b => b.id === 'el-alquimista');
  if (!book) return;

  const STAGES = [
    'Etapa 1 · El sueño y la llamada',
    'Etapa 2 · Tánger y la tienda de cristales',
    'Etapa 3 · El desierto y el oasis',
    'Etapa 4 · Las pirámides y el tesoro'
  ];
  const term = (meaning, example) => ({ meaning, example });
  const guide = (summary, meaning, characters) => ({ summary, meaning, characters });

  const chapter = (number, c) => {
    const stage = Math.ceil(number / 3);
    return {
      id: 'alq-' + number,
      stage,
      stageTitle: STAGES[stage - 1],
      number,
      title: 'Cap. ' + number + ': ' + c.title,
      duration: '2 min',
      xp: c.xp || 50,
      illustrations: c.scenes.map((caption, i) => ({
        src: 'assets/illustrations/el-alquimista/cap-' + number + '-' + (i + 1) + '.svg',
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

  book.title = 'El Alquimista (Guía Interactiva · 12 Capítulos)';
  book.chapters = [
    chapter(1, {
      title: 'Un pastor andaluz y un sueño repetido',
      scenes: ['Santiago cuida sus ovejas bajo el sicómoro', 'Un sueño misterioso sobre un tesoro lejano'],
      sentences: [
        'Esta guía narrativa sigue el viaje simbólico de Santiago, un joven pastor de Andalucía que eligió viajar con sus ovejas para conocer el mundo.',
        'Aunque tenía una vida tranquila con su rebaño y siempre llevaba un libro en su morral, un mismo sueño comenzó a repetirse varias noches.',
        'En el sueño, un niño lo tomaba de la mano y lo llevaba hasta las grandes pirámides de Egipto para mostrarle un tesoro oculto.',
        'Cada vez que estaba a punto de ver el lugar exacto, Santiago despertaba con el corazón lleno de curiosidad.',
        'El joven descubrió que las ovejas vivían conformes mientras tuvieran agua y pasto, pero los seres humanos necesitamos soñar más allá de lo inmediato.',
        'También pensaba en la hija de un comerciante a quien pronto volvería a ver, dudando entre quedarse en lo seguro o perseguir lo desconocido.',
        'Ese dilema refleja una encrucijada que todos enfrentamos al crecer: la comodidad de lo conocido frente a la emoción de un sueño.',
        'Así comienza una aventura que es tanto un viaje por el mapa como un descubrimiento interior.'
      ],
      glossary: {
        'dilema': term('Decisión difícil entre dos caminos que ambos parecen valiosos.', 'Tenía el dilema de quedarse tranquilo o viajar tras su sueño.'),
        'morral': term('Bolso de tela que se lleva colgado al hombro al caminar.', 'Guardaba su libro favorito dentro del morral.')
      },
      kids: guide('Un joven pastor llamado Santiago sueña con un tesoro en las pirámides y se pregunta si debería ir a buscarlo.', 'Tener curiosidad y soñar en grande es el inicio de grandes aventuras.', 'Santiago es un pastor curioso y amante de los libros.'),
      teens: guide('El inicio contrapone la seguridad predecible de la rutina con el llamado a explorar un propósito propio.', 'El sueño repetido simboliza esas vocaciones o metas que insisten hasta que les prestamos atención.', 'Elegir tu camino siempre implica soltar cierta comodidad.'),
      choice: ['¿Qué motivó a Santiago a hacerse pastor en primer lugar?', ['Quería quedarse siempre en el mismo pueblo', 'Deseaba viajar y conocer el mundo', 'Le tenía miedo a los libros'], 1, 'Ser pastor le permitía recorrer caminos nuevos mientras leía y observaba.'],
      bool: ['Santiago decidió ignorar su sueño desde el primer momento sin sentir curiosidad.', false, 'El sueño repetido despertó su inquietud y lo llevó a buscar respuestas.']
    }),
    chapter(2, {
      title: 'El viejo rey y la Leyenda Personal',
      scenes: ['Encuentro con Melquisedec en la plaza', 'Dos piedras simbólicas para decidir con claridad'],
      sentences: [
        'Mientras leía en una plaza soleada, Santiago conoció a un anciano sabio llamado Melquisedec que hablaba sobre los sueños de las personas.',
        'El anciano le explicó la idea central del libro: cada persona tiene una Leyenda Personal, aquello que siempre deseó realizar con entusiasmo.',
        'Cuando somos niños, conocemos con claridad nuestros sueños, pero al crecer el miedo y las excusas suelen convencernos de que son imposibles.',
        'Melquisedec le dijo que cuando deseas algo con sinceridad y actúas para lograrlo, las oportunidades y ayudas empiezan a aparecer en el camino.',
        'Le entregó además dos piedritas —una blanca y otra negra— llamadas Urim y Tumim, como recordatorio para prestar atención a las señales.',
        'Sin embargo, le advirtió que las señales solo guían, porque las decisiones importantes siempre deben nacer de tu propia responsabilidad.',
        'El precio de dar el primer paso era valiente: Santiago tendría que vender sus ovejas para cruzar el mar hacia África.',
        'Entendió que ningún sueño importante se alcanza sin arriesgar la zona de confort.'
      ],
      glossary: {
        'Leyenda Personal': term('Propósito o sueño profundo que deseas cumplir en tu vida.', 'Seguir tu Leyenda Personal requiere valentía y constancia.'),
        'señal': term('Pista o detalle del entorno que te ayuda a observar mejor tu camino.', 'Aprendió a mirar con atención cada señal del viaje.')
      },
      kids: guide('Un anciano sabio le explica a Santiago que todos tenemos un gran sueño y que vale la pena ser valiente para buscarlo.', 'No dejes que el miedo borre tus sueños cuando crezcas.', 'Melquisedec actúa como mentor sabio de Santiago.'),
      teens: guide('La Leyenda Personal simboliza la vocación auténtica que suele quedar enterrada bajo expectativas ajenas.', 'El universo "conspirando a favor" puede leerse como enfoque activo: cuando te comprometes, notas oportunidades que antes ignorabas.', 'Todo gran proyecto exige soltar algo seguro para abrir espacio a lo nuevo.'),
      choice: ['¿Qué representa la "Leyenda Personal" en la historia?', ['Una historia antigua de reyes', 'El sueño o propósito auténtico que cada persona desea realizar', 'Un mapa dibujado en oro'], 1, 'Simboliza la vocación profunda que da entusiasmo y sentido a la vida.'],
      bool: ['Melquisedec le dijo a Santiago que podría cumplir su viaje sin arriesgar ni cambiar nada.', false, 'Tuvo que vender su rebaño y salir de lo seguro para comenzar la travesía.']
    }),
    chapter(3, {
      title: 'El secreto de la felicidad y el primer salto',
      xp: 80,
      scenes: ['La parábola de las dos gotas de aceite', 'Cruzar el estrecho hacia un continente nuevo'],
      sentences: [
        'Antes de despedirse, el anciano contó a Santiago una breve parábola sobre un joven que buscaba el secreto de la felicidad.',
        'Un sabio le entregó una cucharita con dos gotas de aceite y le pidió recorrer un palacio hermoso sin derramarlas.',
        'En el primer recorrido el joven solo miró la cuchara y no disfrutó ninguna maravilla del palacio.',
        'En el segundo recorrido admiró los jardines y salones, pero al regresar había derramado todo el aceite.',
        'El sabio concluyó que el secreto consiste en mirar todas las maravillas del mundo sin olvidar nunca las dos gotas en tu cuchara.',
        'Con esa lección de equilibrio en el corazón, Santiago vendió sus ovejas y cruzó en barco hacia Tánger.',
        'Al pisar una tierra donde nadie hablaba su idioma, sintió una mezcla de emoción y vértigo.',
        'Dar el primer paso hacia un sueño siempre emociona y asusta a la vez.'
      ],
      glossary: {
        'parábola': term('Relato breve que ilustra una gran enseñanza de vida.', 'La parábola del aceite enseña equilibrio.'),
        'vértigo': term('Sensación de nervios intensos al enfrentarte a algo nuevo y grande.', 'Sintió vértigo al empezar su viaje solo.')
      },
      kids: guide('Una historia enseña que debemos disfrutar las cosas bonitas del camino sin descuidar nuestras responsabilidades.', 'Santiago vende sus ovejas y cruza el mar hacia África.', 'Lección clave: disfruta el viaje sin descuidar tu meta.'),
      teens: guide('La parábola de las dos gotas resume el equilibrio entre curiosidad por vivir y foco en tus compromisos.', 'Obsesionarte solo con la meta te vuelve ciego; distraerte con todo te hace perder lo esencial.', 'Emprender cualquier camino nuevo combina emoción con incertidumbre.'),
      choice: ['¿Cuál es el secreto de la felicidad según la parábola de la cucharita?', ['Mirar solo el suelo para no fallar', 'Disfrutar las maravillas del mundo sin descuidar tus responsabilidades', 'Olvidarte de la cucharita'], 1, 'El equilibrio entre disfrutar el camino y cuidar lo esencial da plenitud.'],
      bool: ['En el primer recorrido por el palacio, el joven admiró todos los jardines.', false, 'Estaba tan concentrado en no derramar el aceite que no miró nada alrededor.']
    }),
    chapter(4, {
      title: 'El engaño en Tánger: caer y levantarse',
      scenes: ['Un desconocido roba los ahorros de Santiago', 'Elegir ser aventurero en vez de víctima'],
      sentences: [
        'Apenas llegó a Tánger, Santiago cometió el error de confiar demasiado rápido en un desconocido que le prometió guiarlo al desierto.',
        'En un instante de distracción entre el bullicio del mercado, el supuesto amigo desapareció con todo el dinero de sus ovejas.',
        'Santiago se quedó solo, sin monedas y en un país extranjero donde no comprendía el idioma.',
        'Al principio sintió rabia, vergüenza y enormes ganas de llorar y rendirse por completo.',
        'Pero recordó las enseñanzas del anciano y se hizo una pregunta decisiva: ¿me veré como una pobre víctima o como un aventurero en busca de su tesoro?',
        'Esa decisión cambió por completo su ánimo; secó sus lágrimas y salió a observar el mercado con ojos despiertos.',
        'Cuando sufres un tropiezo fuerte, la historia que te cuentas después decide si te detienes o sigues creciendo.',
        'Caer al inicio de un proyecto no significa el final, sino una lección urgente de prudencia y fortaleza.'
      ],
      glossary: {
        'bullicio': term('Ruido animado de mucha gente hablando y moviéndose en un lugar.', 'El mercado estaba lleno de color y bullicio.'),
        'prudencia': term('Cuidado sensato para evaluar en quién confiar antes de actuar.', 'El engaño le enseñó prudencia sin quitarle el valor.')
      },
      kids: guide('A Santiago le roban su dinero al llegar a África, pero en vez de rendirse decide levantarse como un valiente aventurero.', 'Cuando algo sale mal, puedes llorar un rato y luego buscar cómo seguir adelante.', 'Cambio clave: de víctima a aventurero.'),
      teens: guide('El primer gran fracaso del protagonista muestra la importancia del reencuadre mental ante las pérdidas.', 'Confiar sin criterio cuesta caro, pero aferrarse a la autocompasión cuesta todavía más: tu sueño entero.', 'Resiliencia es transformar un golpe inesperado en aprendizaje inmediato.'),
      choice: ['¿Cómo eligió verse Santiago después de perder su dinero?', ['Como alguien sin suerte que debía rendirse', 'Como un aventurero aprendiendo en su camino hacia el tesoro', 'Como enemigo de toda la ciudad'], 1, 'Elegir la mirada de aventurero le devolvió iniciativa y esperanza.'],
      bool: ['Santiago recuperó su dinero inmediatamente gracias a la policía del mercado.', false, 'Tuvo que empezar de cero con su propio trabajo e ingenio.']
    }),
    chapter(5, {
      title: 'La tienda de cristales: trabajo e innovación',
      scenes: ['Limpiar los cristales con esmero', 'Ideas creativas que transforman un negocio'],
      sentences: [
        'Hambriento y sin dinero, Santiago se ofreció a limpiar los cristales polvorientos de una pequeña tienda en lo alto de una colina a cambio de comida.',
        'Mientras limpiaba con dedicación, entraron dos clientes, y el dueño del local —un mercader amable pero temeroso del cambio— le ofreció trabajo.',
        'Al principio Santiago solo quería ahorrar lo suficiente para regresar a casa y comprar nuevas ovejas.',
        'Sin embargo, su curiosidad lo llevó a proponer dos ideas brillantes: construir una vitrina afuera para atraer caminantes y servir té fresco en copas de cristal.',
        'Al mercader le asustaba cambiar su rutina, pero aceptó probar, y pronto la tienda se volvió famosa y próspera en toda la ciudad.',
        'Santiago trabajó casi un año, aprendió árabe, entendió el comercio y ahorró más dinero del que había perdido.',
        'Descubrió además algo importante sobre el mercader: el hombre soñaba con peregrinar a La Meca, pero nunca iba porque temía quedarse sin un sueño que imaginar.',
        'El capítulo enseña que soñar sin actuar consuela por un tiempo, pero solo la acción convierte un anhelo en realidad.'
      ],
      glossary: {
        'vitrina': term('Mueble con vidrio que exhibe productos para llamar la atención.', 'La vitrina multiplicó las visitas a la tienda.'),
        'próspera': term('Que crece y mejora con éxito gracias al buen trabajo.', 'La tienda se volvió muy próspera con las nuevas ideas.')
      },
      kids: guide('Santiago trabaja en una tienda de cristales, propone ideas creativas como servir té y ahorra mucho dinero.', 'Trabajar con cariño y aportar ideas nuevas abre grandes puertas.', 'El mercader de cristales es bueno, pero tiene miedo de cumplir su sueño.'),
      teens: guide('La etapa en la tienda demuestra cómo la iniciativa, la observación del cliente y la disciplina reconstruyen recursos desde cero.', 'El contraste entre Santiago y el mercader muestra dos tipos de personas: quienes usan los sueños para soñar despiertos y quienes se atreven a vivirlos.', 'Cada trabajo temporal puede ser una escuela de habilidades valiosas.'),
      choice: ['¿Qué dos ideas de Santiago ayudaron a crecer la tienda de cristales?', ['Bajar todos los precios a cero', 'Construir una vitrina exterior y servir té en copas de cristal', 'Cerrar la tienda por las mañanas'], 1, 'Innovar con creatividad y buena atención atrajo a muchos más clientes.'],
      bool: ['El mercader de cristales temía cumplir su sueño porque no sabría qué hacer después.', true, 'Prefería mantener su sueño solo en la imaginación para no cambiar su rutina.']
    }),
    chapter(6, {
      title: 'Decidir entre volver cómodo o cruzar el desierto',
      xp: 80,
      scenes: ['Ahorros suficientes para volver o seguir adelante', 'Unirse a la caravana junto al joven inglés'],
      sentences: [
        'Con suficiente dinero para comprar el doble de ovejas en España, Santiago enfrentó de nuevo su gran pregunta.',
        'Podía regresar a una vida cómoda y conocida, o invertir sus ahorros en cruzar el inmenso desierto del Sahara rumbo a las pirámides.',
        'Comprendió que siempre podría volver a ser pastor algún día, pero quizá nunca volvería a tener el valor de perseguir su sueño.',
        'Decidió avanzar y se unió a una gran caravana que cruzaba el desierto.',
        'Allí conoció a un joven inglés que llevaba maletas llenas de libros buscando a un sabio alquimista en un oasis lejano.',
        'Ambos representaban dos formas complementarias de aprender: el inglés estudiaba en los libros y Santiago aprendía observando la vida y el camino.',
        'Aprender de los libros y aprender de la experiencia real son dos alas necesarias para volar más alto.',
        'Cuando eliges crecer en vez de conformarte, aparecen compañeros de viaje que amplían tu mirada.'
      ],
      glossary: {
        'caravana': term('Grupo de viajeros y camellos que cruzan juntos el desierto para protegerse.', 'La caravana avanzaba en silencio bajo las estrellas.'),
        'alquimista': term('Antiguo sabio que simboliza la transformación interior y la búsqueda de sabiduría.', 'El joven inglés buscaba aprender del alquimista.')
      },
      kids: guide('Aunque ya podía volver cómodo a casa, Santiago elige cruzar el desierto en caravana y hace un nuevo amigo.', 'Combinar leer libros con vivir experiencias te enseña el doble.', 'Nuevo personaje: el inglés estudioso.'),
      teens: guide('El segundo punto de no retorno muestra que el éxito intermedio puede convertirse en la excusa más cómoda para abandonar tu meta mayor.', 'El diálogo entre teoría (el inglés) y práctica intuitiva (Santiago) destaca que el conocimiento completo integra ambas fuentes.', 'Elegir el desafío te conecta con personas que comparten una búsqueda similar.'),
      choice: ['¿Cómo se complementan las formas de aprender del inglés y de Santiago?', ['Ninguno quiere aprender nada', 'El inglés aprende sobre todo de los libros y Santiago observando la vida práctica', 'Ambos solo copian mapas'], 1, 'La teoría de los libros y la observación directa se enriquecen mutuamente.'],
      bool: ['Santiago decidió volver a España apenas reunió dinero en la tienda de cristales.', false, 'Eligió usar sus ahorros para seguir su sueño hacia las pirámides.']
    }),
    chapter(7, {
      title: 'El desierto, el camellero y vivir el presente',
      scenes: ['Caminar atentos bajo el sol del Sahara', 'La lección del camellero sobre el aquí y el ahora'],
      sentences: [
        'Cruzar el desierto resultó ser una gran escuela de paciencia, silencio y atención constante.',
        'El paisaje parecía vacío a simple vista, pero cada huella en la arena, cada viento y cada estrella tenían un significado.',
        'Cuando se corrió el rumor de guerras entre tribus, muchos viajeros entraron en pánico pensando en lo que podría ocurrir.',
        'Un camellero experimentado le dio a Santiago una enseñanza serena: él no vivía ni en el pasado ni en el futuro, sino en el presente.',
        'Si estás comiendo, disfruta la comida; si estás caminando, camina atento y con calma.',
        'Preocuparte antes de tiempo no resuelve un peligro futuro y sí te roba la fuerza que necesitas hoy.',
        'Santiago también entendió que en el silencio del desierto se escuchan mejor las propias ideas.',
        'Poner toda tu atención en el paso que estás dando ahora convierte cualquier camino largo en algo manejable.'
      ],
      glossary: {
        'atención': term('Enfoque completo de tus sentidos en lo que haces en este instante.', 'El camellero caminaba con calma y atención.'),
        'pánico': term('Miedo repentino e intenso que nubla el pensamiento claro.', 'El pánico impide tomar buenas decisiones.')
      },
      kids: guide('Un camellero sabio enseña a Santiago a no asustarse por el mañana y a concentrarse en hacer bien lo de hoy.', 'Cuando comes, disfruta; cuando estudias, concéntrate; así vives en paz.', 'Personaje clave: el camellero tranquilo.'),
      teens: guide('La filosofía del camellero sintetiza la atención plena aplicada a entornos inciertos.', 'La ansiedad anticipatoria consume energía sin mejorar tu preparación real.', 'Enfocarte en ejecutar bien el presente es la mejor manera de construir el futuro.'),
      choice: ['¿Cuál era el secreto de la tranquilidad del camellero en el desierto?', ['No le importaba llegar nunca', 'Vivir concentrado en el presente sin angustiarse antes de tiempo', 'Dormir durante todo el viaje'], 1, 'Atender bien el instante actual reduce el miedo innecesario.'],
      bool: ['Preocuparse con pánico por el futuro te hace tomar decisiones más sabias.', false, 'La calma y la atención en el presente permiten reaccionar mucho mejor.']
    }),
    chapter(8, {
      title: 'El oasis y el amor verdadero que no encierra',
      scenes: ['Llegada al oasis verde en medio de las dunas', 'Fátima apoya a Santiago para que siga su sueño'],
      sentences: [
        'Tras semanas de arena y sol, la caravana llegó al oasis de Al-Fayum, un paraíso lleno de palmeras, pozos de agua y paz.',
        'Junto a un pozo, Santiago conoció a Fátima, una joven sabia y serena del desierto de quien se enamoró profundamente.',
        'Por primera vez sintió la tentación de quedarse allí para siempre y olvidarse de las pirámides y del tesoro.',
        'Sin embargo, Fátima le dio una de las lecciones más hermosas del libro sobre el amor sano.',
        'Le dijo que el verdadero amor nunca impide a una persona cumplir su propósito ni la encierra por miedo.',
        'Si su cariño era real, la espera no lo destruiría; en cambio, si Santiago renunciaba a su sueño, con los años podría sentir tristeza por lo que dejó sin intentar.',
        'Así Santiago entendió que amar de verdad significa impulsar al otro a crecer y volar alto.',
        'Las personas que te quieren bien celebran tus alas, nunca te las cortan.'
      ],
      glossary: {
        'oasis': term('Lugar con agua y vegetación en medio del desierto.', 'El oasis fue un descanso necesario para la caravana.'),
        'amor sano': term('Cariño basado en respeto, confianza y apoyo al crecimiento mutuo.', 'El amor sano respeta tus sueños y te impulsa.')
      },
      kids: guide('En el oasis Santiago conoce a Fátima, quien lo quiere tanto que lo anima a seguir y cumplir su gran sueño.', 'Quien te quiere de verdad te apoya para que logres tus metas.', 'Personaje clave: Fátima, ejemplo de amor generoso.'),
      teens: guide('El encuentro con Fátima redefine el amor lejos de la posesión y los celos.', 'Las relaciones sanas no exigen sacrificar tu identidad o vocación para demostrar afecto.', 'Apoyar el crecimiento de la otra persona fortalece el vínculo con el tiempo.'),
      choice: ['¿Qué le enseñó Fátima a Santiago sobre el verdadero amor?', ['Que el amor exige abandonar tus metas', 'Que el amor verdadero nunca te impide cumplir tu propósito', 'Que es mejor no querer a nadie'], 1, 'Fátima lo animó a completar su búsqueda porque el amor genuino respeta la libertad.'],
      bool: ['Fátima le pidió a Santiago que abandonara su viaje y se quedara para siempre sin ir a las pirámides.', false, 'Ella le dijo con sabiduría que debía seguir su camino hasta el final.']
    }),
    chapter(9, {
      title: 'El Alquimista y la prueba de la observación',
      xp: 80,
      scenes: ['Los halcones en el cielo anuncian un peligro', 'El Alquimista aparece como guía en el desierto'],
      sentences: [
        'Una tarde, mientras caminaba cerca del oasis, Santiago observó con atención el vuelo inusual de dos halcones en el cielo.',
        'Prestó atención a ese detalle y tuvo una intuición clara: el oasis, que siempre era terreno neutral, estaba a punto de sufrir un ataque.',
        'Con valentía compartió su advertencia con los jefes del oasis, quienes decidieron prepararse sin bajar la guardia.',
        'Al día siguiente su observación salvó a la comunidad, y el propio Alquimista fue a buscar a Santiago esa misma noche.',
        'El sabio reconoció que el joven había aprendido a mirar el mundo con atención despierta y no solo desde los libros.',
        'Le recordó que la verdadera alquimia no consiste solo en transformar metales, sino en purificar nuestro propio carácter a través de los retos.',
        'El Alquimista aceptó acompañarlo en el tramo final rumbo a las pirámides.',
        'Estar despierto y valiente ante lo que ocurre a tu alrededor abre puertas inesperadas.'
      ],
      glossary: {
        'intuición': term('Comprensión rápida que nace de observar con mucha atención.', 'Su intuición se basó en mirar el cielo con calma.'),
        'carácter': term('Conjunto de valores y fortaleza interior que demuestras al actuar.', 'Los retos difíciles pulen tu carácter.')
      },
      kids: guide('Por observar bien el vuelo de unos pájaros, Santiago ayuda a proteger el oasis y conoce por fin al Alquimista.', 'Estar atento a lo que pasa a tu alrededor puede ayudar a muchas personas.', 'Personaje clave: el Alquimista.'),
      teens: guide('La metáfora de la alquimia representa el crecimiento personal: transformar experiencias duras en sabiduría.', 'La observación atenta y el coraje de hablar cuando importa convierten a Santiago en alguien digno de un mentor.', 'La práctica sostenida hace visible lo que otros pasan por alto.'),
      choice: ['¿Qué simboliza la "verdadera alquimia" en esta guía?', ['Hacer trucos de magia', 'Transformar tu carácter y aprender sabiduría a través de los retos', 'Coleccionar monedas antiguas'], 1, 'El crecimiento interior es la transformación más valiosa de todo el viaje.'],
      bool: ['Santiago conoció al Alquimista por pura casualidad sin haber demostrado valentía ni atención.', false, 'Su observación atenta y su valor al advertir al oasis llamaron la atención del Alquimista.']
    }),
    chapter(10, {
      title: 'Aprender a escuchar tu propio corazón',
      scenes: ['El miedo al dolor es peor que el dolor mismo', 'Dialogar con tus emociones con honestidad'],
      sentences: [
        'Mientras cabalgaban juntos por las dunas, el Alquimista le enseñó a Santiago a escuchar su propio corazón.',
        'Al principio Santiago notó que su corazón estaba inquieto, temeroso de perder lo que había ganado en el oasis y asustado de fracasar.',
        'Le preguntó al sabio si no sería mejor silenciar ese miedo para no sufrir.',
        'El Alquimista respondió que nunca puedes callar a tu corazón; lo sabio es escucharlo con calma y entender por qué teme.',
        'El corazón tiene miedo de sufrir, pero el miedo a sufrir suele doler mucho más que el sufrimiento real.',
        'Además, ningún corazón ha sufrido jamás cuando se lanza con sinceridad a buscar sus sueños.',
        'Cuando dialogas con tus nervios y les muestras que avanzarás con prudencia y valor, el corazón se convierte en tu mejor aliado.',
        'Conocerte por dentro es indispensable para no sabotearte justo antes de llegar a la meta.'
      ],
      glossary: {
        'sabotear': term('Frenar tus propios planes por miedo o dudas exageradas.', 'El miedo a fallar puede sabotear un buen proyecto.'),
        'aliado': term('Compañero que te apoya y trabaja a tu favor.', 'Escuchar tus emociones las vuelve un aliado.')
      },
      kids: guide('El Alquimista explica que sentir miedo es normal, pero no debemos dejar que el miedo nos detenga.', 'Hablar con calma sobre lo que sientes te ayuda a tranquilizarte.', 'Lección: entiende tus emociones en vez de huir de ellas.'),
      teens: guide('La gestión emocional no consiste en reprimir el miedo, sino en escucharlo sin entregarle el volante.', 'La ansiedad anticipatoria suele exagerar los riesgos mucho más que la realidad.', 'Integrar razón y emoción evita el autosabotaje en momentos decisivos.'),
      choice: ['¿Qué dice el Alquimista sobre el miedo a sufrir?', ['Que siempre es menor que la realidad', 'Que el miedo a sufrir suele doler más que el propio sufrimiento', 'Que las personas valientes nunca sienten miedo'], 1, 'La anticipación temerosa nos paraliza más que los obstáculos reales.'],
      bool: ['La mejor forma de manejar el miedo es fingir que no existe y nunca prestarle atención.', false, 'Escuchar y comprender tus emociones con calma te permite avanzar con seguridad.']
    }),
    chapter(11, {
      title: 'La prueba del viento: creer en tu potencial',
      scenes: ['Capturados por una tribu en medio del desierto', 'Conectar con la naturaleza, la calma y la creatividad'],
      sentences: [
        'Casi al final del desierto, una tribu armada capturó a Santiago y al Alquimista creyendo que eran espías.',
        'Para salvar sus vidas, el Alquimista planteó una prueba audaz: aseguró que Santiago podría convertirse en viento en tres días.',
        'Santiago sintió pánico porque no sabía cómo lograr algo tan imposible, y pasó los primeros días sintiéndose abrumado.',
        'El Alquimista le recordó una frase memorable: solo una cosa vuelve imposible un sueño, y es el miedo a fracasar.',
        'Al tercer día, desde lo alto de una roca, Santiago dejó de desesperarse y se concentró en contemplar el desierto, el viento y el sol en silencio profundo.',
        'Una gran tormenta de arena se levantó en el horizonte, llenando de asombro a la tribu, que decidió dejarlos continuar en libertad.',
        'Más allá de la magia simbólica de la escena, el mensaje es claro: bajo presión extrema, la calma y la confianza desbloquean recursos que el miedo bloqueaba.',
        'A veces la prueba más dura llega justo antes de ver tu objetivo frente a ti.'
      ],
      glossary: {
        'abrumado': term('Sentirse superado por un reto que parece demasiado grande.', 'Respirar hondo ayuda cuando te sientes abrumado.'),
        'audaz': term('Valiente y atrevido ante una situación difícil.', 'El plan era audaz pero necesario.')
      },
      kids: guide('Cuando parece que todo está perdido, Santiago vence el miedo a fallar y supera la prueba más difícil del viaje.', 'Lo único que hace imposible un sueño es rendirse por miedo.', 'Frase clave: no dejes que el miedo a fracasar te detenga.'),
      teens: guide('El clímax simbólico ilustra cómo la hora más oscura suele preceder al avance decisivo.', 'El miedo al fracaso es la barrera psicológica que impide intentar soluciones creativas bajo presión.', 'Mantener la serenidad y la conexión con tu propósito te permite cruzar la última prueba.'),
      choice: ['Según el Alquimista, ¿qué es lo único que realmente hace imposible un sueño?', ['No tener dinero inicial', 'El miedo a fracasar', 'Ser demasiado joven'], 1, 'El temor al fracaso paraliza antes de intentar siquiera el camino.'],
      bool: ['La prueba más difícil del viaje apareció justo cuando ya estaban cerca del final.', true, 'Los retos finales suelen poner a prueba todo lo aprendido en el camino.']
    }),
    chapter(12, {
      title: 'Las pirámides y el tesoro donde todo comenzó',
      xp: 100,
      scenes: ['Llegada emocionante frente a las pirámides', 'El verdadero tesoro esperaba bajo el sicómoro'],
      sentences: [
        'Finalmente Santiago llegó solo frente a las majestuosas pirámides de Egipto y lloró de emoción al ver cumplida su travesía.',
        'Empezó a excavar en la arena donde cayeron sus lágrimas, pero unos ladrones aparecieron, lo golpearon y se burlaron de su sueño.',
        'El jefe de los ladrones le dijo que él también había tenido un sueño tonto años atrás: un tesoro enterrado en España, bajo un árbol sicómoro en una iglesia en ruinas.',
        'Al escuchar esas palabras exactas, Santiago sonrió lleno de asombro: ¡ese era el mismo lugar donde había empezado su viaje!',
        'Comprendió entonces por qué necesitaba haber cruzado el mar y el desierto: sin el viaje jamás habría sabido dónde buscar ni habría crecido tanto.',
        'Regresó a Andalucía, excavó junto al sicómoro y encontró un cofre lleno de monedas antiguas y piedras preciosas.',
        'Pero su mayor tesoro no era el oro, sino la sabiduría, los amigos, el amor de Fátima y la confianza en sí mismo.',
        'A veces recorremos caminos largos para descubrir el valor inmenso de lo que somos y de lo que siempre nos espera cuando nos atrevemos a crecer.'
      ],
      glossary: {
        'travesía': term('Viaje largo y lleno de aprendizajes que transforma a quien lo hace.', 'La travesía lo convirtió en una persona más sabia.'),
        'sicómoro': term('Árbol grande de sombra donde comenzó y terminó la historia.', 'El cofre estaba enterrado junto a las raíces del sicómoro.')
      },
      kids: guide('Santiago descubre que el tesoro estaba donde empezó su viaje, pero necesitó la aventura para crecer y encontrarlo.', 'Lo mejor de perseguir un sueño es la persona valiente en la que te conviertes.', 'Cierre: el viaje te transforma y te muestra tu tesoro.'),
      teens: guide('El desenlace circular revela que el propósito del viaje no es solo el premio final, sino la transformación personal que te vuelve capaz de encontrarlo y valorarlo.', 'Cada caída, trabajo y encuentro aportó una pieza indispensable del rompecabezas.', 'Atreverte a seguir tu vocación cambia para siempre la forma en que miras el mundo.'),
      choice: ['¿Dónde estaba enterrado finalmente el tesoro de Santiago?', ['Dentro de la gran pirámide', 'En España, bajo el árbol sicómoro donde tuvo su primer sueño', 'En la tienda de cristales'], 1, 'Estaba en el punto de partida, pero solo pudo descubrirlo gracias a todo el viaje.'],
      bool: ['El viaje de Santiago fue inútil porque el tesoro estaba en su propio país.', false, 'Sin el viaje nunca habría conocido la pista exacta ni habría adquirido la sabiduría y el valor que lo transformaron.']
    })
  ];
})();
