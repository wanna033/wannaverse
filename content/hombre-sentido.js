/* El hombre en busca de sentido (Guía interactiva educativa 100% original):
   10 capítulos en 3 etapas sobre resiliencia, libertad interior y propósito (logoterapia). */
(() => {
  'use strict';
  const book = (window.WannaVerseCatalog || []).find(b => b.id === 'hombre-sentido');
  if (!book) return;

  const STAGES = [
    'Etapa 1 · Resistencia y libertad interior',
    'Etapa 2 · Esperanza y dignidad humana',
    'Etapa 3 · Propósito y logoterapia práctica'
  ];
  const term = (meaning, example) => ({ meaning, example });
  const guide = (summary, meaning, characters) => ({ summary, meaning, characters });

  const chapter = (number, c) => {
    const stage = number <= 3 ? 1 : number <= 6 ? 2 : 3;
    return {
      id: 'hs-' + number,
      stage,
      stageTitle: STAGES[stage - 1],
      number,
      title: 'Cap. ' + number + ': ' + c.title,
      duration: '2 min',
      xp: c.xp || 50,
      illustrations: c.scenes.map((caption, i) => ({
        src: 'assets/illustrations/hombre-sentido/cap-' + number + '-' + (i + 1) + '.svg',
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

  book.title = 'El hombre en busca de sentido (Guía · 10 Capítulos)';
  book.chapters = [
    chapter(1, {
      title: 'Observar el alma humana en la adversidad',
      scenes: ['Un médico y psiquiatra que busca comprender el sentido', 'La pregunta central: qué nos sostiene en la tormenta'],
      sentences: [
        'Esta guía educativa explora las reflexiones del psiquiatra Viktor Frankl tras sobrevivir a una de las tragedias más duras del siglo veinte.',
        'Más que centrarse en el horror por sí mismo, su mirada busca responder una pregunta profunda: ¿qué mantiene en pie al ser humano cuando pierde casi todo?',
        'Al enfrentar pruebas extremas, las personas suelen atravesar primero un impacto inicial de asombro e incredulidad.',
        'Después aparece una etapa de endurecimiento emocional que sirve como escudo para soportar el dolor cotidiano.',
        'Sin embargo, incluso en circunstancias durísimas, algunos lograron conservar la compasión, la calma y el respeto hacia los demás.',
        'Esa observación reveló que nuestra fortaleza interior no depende solo de la fuerza física, sino del sentido que encontramos en vivir.',
        'El libro nos enseña con respeto y esperanza que el espíritu humano es capaz de resistir mucho más de lo que imaginamos.',
        'Aprender de esta historia nos prepara para enfrentar nuestras propias dificultades con mayor serenidad.'
      ],
      glossary: {
        'adversidad': term('Situación difícil o dolorosa que pone a prueba tu fortaleza.', 'La familia se apoyó mucho durante la adversidad.'),
        'resiliencia': term('Capacidad de sobreponerse a los golpes y aprender de ellos.', 'La resiliencia nace de encontrar esperanza y propósito.')
      },
      kids: guide('Un médico vivió momentos muy difíciles y descubrió que tener un motivo bonito en el corazón ayuda a resistir.', 'Incluso en días tristes, cuidar la esperanza nos hace fuertes.', 'Tema central: la fuerza del propósito y la esperanza.'),
      teens: guide('La obra analiza desde la psicología existencial cómo el propósito protege la salud mental bajo presión extrema.', 'Comprender las reacciones emocionales ante la crisis ayuda a no perder la humanidad ni la dirección.', 'La fortaleza interior es una capacidad cultivable.'),
      choice: ['¿Cuál es la pregunta central que explora esta obra?', ['Cómo hacerse famoso rápido', 'Qué sostiene al ser humano y le da sentido incluso en la adversidad', 'Cómo evitar cualquier emoción'], 1, 'Analiza el papel del sentido de vida como fuente de resiliencia humana.'],
      bool: ['Solo las personas físicamente más fuertes logran resistir pruebas difíciles.', false, 'La fortaleza interior y tener un propósito resultan decisivos para resistir.']
    }),
    chapter(2, {
      title: 'El amor y la belleza como refugio interior',
      scenes: ['Recordar a quienes amamos nos fortalece', 'Notar un atardecer incluso en días grises'],
      sentences: [
        'Cuando el mundo exterior se vuelve frío y hostil, la vida interior puede convertirse en un refugio poderoso.',
        'Frankl relata cómo recordar el rostro y la voz de su esposa le devolvía calor humano en las madrugadas más duras.',
        'Comprendió que el amor trasciende la distancia física porque vive en la memoria, la gratitud y el propósito del corazón.',
        'También descubrió que la belleza sencilla de la naturaleza —como un atardecer dorado entre las nubes— puede elevar el ánimo al instante.',
        'Incluso un pequeño gesto de humor sano ayudaba a tomar distancia del miedo durante unos segundos.',
        'Cuidar lo que amas, apreciar la música, el arte o un cielo bonito no son detalles menores: alimentan el alma.',
        'Cuando entrenas tu mirada para ver lo valioso aun en jornadas complicadas, el desánimo pierde poder sobre ti.',
        'La vida interior rica protege tu esperanza cuando el entorno falla.'
      ],
      glossary: {
        'refugio': term('Lugar o espacio interior donde encuentras calma y protección.', 'La lectura y los buenos recuerdos son un refugio.'),
        'trascender': term('Ir más allá de los límites físicos o del momento presente.', 'El cariño sincero trasciende la distancia.')
      },
      kids: guide('Pensar en quienes queremos y mirar cosas bonitas como el cielo o la música nos ayuda a sentirnos mejor.', 'Guardar recuerdos lindos en el corazón te da fuerza en días difíciles.', 'Refugios: el amor, la belleza y el buen humor.'),
      teens: guide('El cultivo de la vida interior —vínculos, contemplación y humor— amortigua el impacto del estrés severo.', 'Conectar con algo más grande que el problema actual restaura perspectiva y calma emocional.', 'El amor genuino actúa como ancla existencial.'),
      choice: ['¿Qué elementos actuaron como refugio interior en los momentos más duros?', ['El rencor y la queja', 'El amor, la belleza de la naturaleza y el humor sano', 'El aislamiento total'], 1, 'Esos recursos interiores devolvían dignidad y aliento en medio del dolor.'],
      bool: ['Apreciar un atardecer o un buen recuerdo puede ayudar a sostener el ánimo en días difíciles.', true, 'Conectar con la belleza y el afecto nutre la fortaleza emocional.']
    }),
    chapter(3, {
      title: 'La última de las libertades humanas',
      xp: 80,
      scenes: ['El espacio entre lo que pasa y cómo respondes', 'Elegir tu actitud con dignidad'],
      sentences: [
        'Una de las enseñanzas más famosas de toda la psicología moderna nace de este capítulo.',
        'A una persona pueden quitarle casi todo lo material, pero existe una libertad que nadie puede arrebatarle: elegir su actitud.',
        'Entre lo que nos sucede y nuestra respuesta existe un pequeño espacio interior.',
        'En ese espacio vive nuestro poder de decidir si respondemos con odio, desesperanza o con dignidad y bondad.',
        'Algunos compartían su último trozo de pan y ofrecían palabras de aliento incluso cuando ellos mismos sufrían.',
        'Eso demostró que no somos simples máquinas que reaccionan automáticamente al entorno.',
        'En la vida diaria, cuando alguien te ofende o un plan se arruina, tú sigues eligiendo qué persona quieres ser en ese momento.',
        'Tu libertad interior es tu mayor fortaleza en cualquier circunstancia.'
      ],
      glossary: {
        'actitud': term('Forma libre en que eliges responder ante lo que te ocurre.', 'Tu actitud marca la diferencia en un mal día.'),
        'dignidad': term('Valor profundo y respeto que conservas hacia ti mismo y los demás.', 'Responder con calma cuida tu dignidad.')
      },
      kids: guide('No siempre puedes controlar lo que pasa, pero siempre puedes elegir cómo responder con bondad y calma.', 'Respirar hondo antes de contestar te ayuda a usar tu libertad interior.', 'Idea clave: elige tu actitud.'),
      teens: guide('La libertad de respuesta rompe el determinismo: las circunstancias condicionan, pero no deciden tu carácter.', 'Practicar la pausa entre estímulo y respuesta es la base de la inteligencia emocional y la ética personal.', 'Tu dignidad se define por cómo eliges actuar cuando las cosas no salen bien.'),
      choice: ['¿Cuál es la última libertad humana que nadie puede quitarte?', ['Hacer siempre lo que quieras sin reglas', 'Elegir tu propia actitud ante cualquier circunstancia', 'Controlar lo que piensan los demás'], 1, 'Siempre conservas el poder de decidir cómo respondes interiormente.'],
      bool: ['Nuestras reacciones ante los problemas son siempre automáticas e imposibles de elegir.', false, 'Entre el estímulo y la respuesta siempre existe un espacio para elegir nuestra actitud.']
    }),
    chapter(4, {
      title: 'Quien tiene un porqué encuentra el cómo',
      scenes: ['Una meta futura que sostiene el presente', 'La esperanza como motor de vida'],
      sentences: [
        'Frankl notó que las personas que perdían por completo la esperanza en el futuro decaían física y emocionalmente muy rápido.',
        'En cambio, quienes tenían una tarea pendiente, un ser querido esperando o un proyecto por cumplir encontraban fuerzas inesperadas.',
        'Esto resume la célebre idea de que quien tiene un porqué para vivir puede soportar casi cualquier cómo.',
        'Un propósito futuro actúa como un imán que te ayuda a levantarte cada mañana incluso cuando estás cansado.',
        'En la vida cotidiana, estudiar o trabajar sin saber para qué se siente pesado y agotador.',
        'Cuando conectas tu esfuerzo con un motivo valioso —aprender, ayudar a tu familia o construir un sueño— la energía se renueva.',
        'No hace falta un propósito gigantesco para empezar: una meta honesta y significativa hoy ya ilumina tu camino.',
        'Cultivar la esperanza activa protege tu salud mental y tu perseverancia.'
      ],
      glossary: {
        'porqué': term('Razón profunda y valiosa que da sentido a tu esfuerzo.', 'Tener un porqué claro te ayuda a no rendirte.'),
        'perseverancia': term('Fuerza para seguir adelante incluso cuando el camino cuesta.', 'Su perseverancia lo ayudó a terminar la carrera.')
      },
      kids: guide('Cuando sabes por qué haces algo bonito, te cuesta mucho menos superar los días difíciles.', 'Piensa hoy en un sueño o una persona que te inspire a dar lo mejor.', 'Clave: ten un porqué que te ilumine.'),
      teens: guide('La orientación hacia un sentido futuro actúa como factor protector demostrado contra la apatía y el desánimo.', 'Vincular tus tareas cotidianas con un propósito mayor transforma la carga en motivación sostenible.', 'Esperanza no es optimismo ingenuo, sino compromiso con algo valioso por hacer.'),
      choice: ['¿Qué significa que "quien tiene un porqué puede soportar casi cualquier cómo"?', ['Que debes hacer muchas preguntas', 'Que tener un propósito valioso te da fuerza para superar dificultades', 'Que los problemas desaparecen solos'], 1, 'El sentido de vida sostiene la energía y la resistencia en épocas duras.'],
      bool: ['Tener metas o personas importantes esperándote fortalece tu capacidad de resistir.', true, 'El vínculo con el futuro y el propósito sostiene la voluntad de seguir adelante.']
    }),
    chapter(5, {
      title: 'Cambiar la pregunta que le haces a la vida',
      scenes: ['De exigir respuestas a responder con responsabilidad', 'Cada día te plantea una misión concreta'],
      sentences: [
        'Muchas veces, cuando atravesamos una etapa difícil, nos preguntamos con frustración qué más podemos esperar de la vida.',
        'Frankl propuso un giro sorprendente: dejar de preguntar qué esperamos de la vida y preguntar qué espera la vida de nosotros hoy.',
        'En lugar de exigir que todo sea perfecto para ser felices, asumimos con responsabilidad las tareas que tenemos frente a nosotros.',
        'Cada día nos presenta preguntas concretas: una persona que necesita escucha, un deber por cumplir o un problema por resolver.',
        'No respondemos a la vida con discursos largos, sino con nuestras acciones honestas y responsables de cada jornada.',
        'Ese cambio de perspectiva te saca del papel de víctima impotente y te devuelve protagonismo.',
        'Descubres que tu existencia es única e irreemplazable porque nadie más puede cuidar exactamente lo que está en tus manos hoy.',
        'La responsabilidad asumida con amor llena los días de sentido real.'
      ],
      glossary: {
        'protagonismo': term('Tomar el control responsable de tus decisiones y acciones.', 'Asumir protagonismo te saca de la queja constante.'),
        'responsabilidad': term('Capacidad de responder con compromiso ante lo que la vida te presenta.', 'La responsabilidad da madurez y propósito.')
      },
      kids: guide('En vez de quejarte por lo que falta, pregúntate qué cosa buena puedes hacer tú hoy.', 'Cada día trae pequeñas misiones donde tú puedes marcar la diferencia.', 'Clave: responde a la vida con buenas acciones.'),
      teens: guide('Invertir la pregunta existencial pasa del victimismo pasivo a la agencia responsable.', 'El sentido no es una fórmula abstracta general, sino la respuesta concreta a la situación única que vives hoy.', 'Tu responsabilidad diaria es la prueba práctica de tu libertad.'),
      choice: ['¿Qué giro de mentalidad propone este capítulo?', ['Esperar a que otros resuelvan todo', 'Preguntarte qué espera la vida de ti hoy y responder con acciones', 'No esperar nada bueno del futuro'], 1, 'Asumir responsabilidad activa te devuelve control y propósito.'],
      bool: ['Según esta idea, respondemos al sentido de la vida con nuestras acciones concretas de cada día.', true, 'Las decisiones diarias son la respuesta práctica a lo que la vida nos plantea.']
    }),
    chapter(6, {
      title: 'El regreso a la libertad y evitar la amargura',
      xp: 80,
      scenes: ['Aprender a disfrutar la paz de nuevo', 'Elegir el perdón y la justicia sin rencor'],
      sentences: [
        'Cuando finalmente llegó la liberación, Frankl observó algo inesperado: aprender a vivir de nuevo en paz también tomaba tiempo.',
        'Después de una etapa muy tensa o dolorosa, el cuerpo y la mente necesitan calma para volver a sentir alegría sin miedo.',
        'También advirtió contra una trampa peligrosa: creer que haber sufrido te da derecho a tratar mal a otros después.',
        'La verdadera grandeza consiste en transformar el dolor pasado en empatía para no repetir la injusticia.',
        'En la vida normal ocurre algo parecido tras una pelea, una pérdida o una decepción fuerte.',
        'Puedes quedarte atrapado en la amargura o usar esa experiencia para volverte más comprensivo y justo.',
        'Volver a disfrutar las cosas sencillas —caminar tranquilo, compartir la mesa, respirar sin prisa— es un regalo que se valora más tras la tormenta.',
        'Sanar por completo significa recuperar la capacidad de amar y construir sin rencor.'
      ],
      glossary: {
        'amargura': term('Tristeza y enojo guardados que te impiden disfrutar el presente.', 'Soltar la amargura te devuelve la paz.'),
        'sanar': term('Recuperar la calma y el bienestar emocional después de una herida.', 'Hablar con sinceridad ayuda a sanar el corazón.')
      },
      kids: guide('Después de pasar un mal momento, no guardes rencor; usa lo aprendido para ser todavía más amable.', 'Volver a disfrutar los momentos tranquilos es un regalo hermoso.', 'Clave: sana sin amargura ni venganza.'),
      teens: guide('La recuperación tras una crisis requiere paciencia emocional y vigilancia ética contra el resentimiento.', 'El sufrimiento solo humaniza cuando se convierte en empatía y no en excusa para dañar a otros.', 'Reconstruir la paz interior es un proceso gradual que vale todo el esfuerzo.'),
      choice: ['¿Qué trampa advierte Frankl después de superar una etapa difícil?', ['Trabajar con alegría', 'Creer que haber sufrido te da derecho a tratar mal a otros', 'Agradecer los pequeños detalles'], 1, 'El dolor debe transformarse en empatía, nunca en amargura ni injusticia.'],
      bool: ['Superar una etapa muy dura requiere tiempo y paciencia para volver a sentir calma.', true, 'La adaptación emocional a la paz también es un proceso gradual.']
    }),
    chapter(7, {
      title: 'Qué es la logoterapia y la voluntad de sentido',
      scenes: ['El impulso humano de encontrar significado', 'Superar el vacío existencial'],
      sentences: [
        'En la segunda parte de su obra, Frankl explica la logoterapia: una escuela psicológica centrada en la búsqueda de sentido.',
        'La palabra «logos» proviene del griego y significa sentido o propósito.',
        'Según esta mirada, la fuerza más profunda que mueve al ser humano no es solo buscar placer ni poder, sino encontrar un significado valioso.',
        'Cuando una persona tiene comodidades pero carece de propósito, aparece lo que Frankl llamó el vacío existencial.',
        'Ese vacío suele manifestarse como aburrimiento crónico, apatía o la sensación de pasar los días en piloto automático.',
        'Muchos intentan tapar ese hueco con distracciones sin fin, compras impulsivas o pantallas durante horas.',
        'Sin embargo, el vacío interior solo se llena de verdad cuando te comprometes con algo o alguien que te importa.',
        'Tener una tensión sana entre quién eres hoy y quién puedes llegar a ser mantiene viva tu energía.'
      ],
      glossary: {
        'logoterapia': term('Enfoque psicológico basado en ayudar a las personas a encontrar sentido en su vida.', 'La logoterapia se enfoca en el propósito y el futuro.'),
        'apatía': term('Falta de ganas, interés o entusiasmo hacia las actividades.', 'Un buen proyecto ayuda a vencer la apatía.')
      },
      kids: guide('Todos necesitamos sentir que lo que hacemos importa; pasar horas aburrido en pantallas no llena el corazón.', 'Buscar proyectos bonitos y ayudar a otros te llena de ganas de vivir.', 'Concepto: logoterapia = búsqueda de sentido.'),
      teens: guide('La logoterapia explica por qué el exceso de entretenimiento pasivo no cura el aburrimiento profundo.', 'El vacío existencial se disuelve mediante compromiso real con metas, aprendizajes y vínculos significativos.', 'Una dosis saludable de reto y propósito es vital para el bienestar mental.'),
      choice: ['¿Qué significa la palabra "logos" en el término logoterapia?', ['Dinero', 'Sentido o propósito', 'Descanso total'], 1, 'La logoterapia se centra en la búsqueda humana de significado.'],
      bool: ['Llenar todo el tiempo libre con distracciones rápidas cura definitivamente el vacío interior.', false, 'Solo el propósito genuino y el compromiso con algo valioso llenan ese vacío.']
    }),
    chapter(8, {
      title: 'Los tres caminos para descubrir el sentido',
      scenes: ['Crear algo valioso, amar y crecer ante los retos', 'Tres fuentes cotidianas de propósito'],
      sentences: [
        '¿Dónde podemos encontrar sentido en nuestra vida diaria? Frankl señala tres caminos claros y accesibles para todos.',
        'El primer camino es crear una obra o realizar una tarea valiosa: estudiar bien, construir un proyecto, ayudar en casa o hacer tu trabajo con cariño.',
        'El segundo camino es vivir experiencias plenas y amar a otra persona: disfrutar el arte, la naturaleza, la amistad y el amor sincero.',
        'Amar de verdad significa ver a la otra persona en su unicidad y ayudarla a desarrollar lo mejor de su potencial.',
        'El tercer camino aparece cuando enfrentamos una dificultad inevitable que no podemos cambiar: la actitud valiente con que la asumimos.',
        'Si una situación sí puede cambiarse, lo correcto es actuar para mejorarla; si no puede cambiarse, podemos transformarnos nosotros por dentro.',
        'Estos tres caminos demuestran que el sentido está disponible en cualquier etapa de la vida, seas niño, joven o adulto.',
        'Cada jornada ofrece oportunidades reales para crear, amar y crecer.'
      ],
      glossary: {
        'unicidad': term('Cualidad de ser único e irrepetible en el mundo.', 'El amor verdadero valora la unicidad de cada persona.'),
        'potencial': term('Capacidades valiosas que alguien puede desarrollar con apoyo.', 'Un buen maestro ve el potencial en sus alumnos.')
      },
      kids: guide('Puedes llenar tu vida de sentido de tres formas: creando cosas buenas, queriendo a otros y siendo valiente en los retos.', 'Hoy mismo puedes practicar los tres caminos.', 'Los 3 caminos: crear, amar y crecer.'),
      teens: guide('La tríada del sentido —creación, experiencia/amor y actitud ante lo inevitable— ofrece un mapa práctico para cualquier edad.', 'Nunca fomenta el sufrimiento innecesario: siempre se cambia lo modificable y se dignifica lo inevitable.', 'El sentido se descubre actuando hacia afuera, no encerrándose solo en uno mismo.'),
      choice: ['¿Cuáles son los tres caminos para encontrar sentido según Frankl?', ['Fama, dinero y poder', 'Crear algo valioso, amar/experimentar y elegir una actitud digna ante lo inevitable', 'Evitar cualquier responsabilidad'], 1, 'Crear, amar y responder con valentía llenan la vida de significado.'],
      bool: ['Si un problema tiene solución, la logoterapia recomienda aguantarlo sin hacer nada.', false, 'Siempre que una situación puede mejorarse, debemos actuar para cambiarla.']
    }),
    chapter(9, {
      title: 'La felicidad llega como consecuencia, no al perseguirla',
      scenes: ['Olvidarte un poco de ti para entregarte a una causa', 'La serenidad del humor y la autodescentralización'],
      sentences: [
        'Una paradoja muy sabia de esta obra es que la felicidad no puede perseguirse directamente: debe llegar como consecuencia.',
        'Cuanto más te obsesionas por exigirte estar feliz todo el tiempo, más ansioso y frustrado te sientes.',
        'En cambio, cuando te entregas con entusiasmo a una causa que vale la pena o a cuidar a alguien que amas, la felicidad llega sola por el camino.',
        'Lo mismo ocurre con el éxito: si solo persigues aplausos, te vuelves inseguro; si te concentras en hacer un excelente trabajo, el reconocimiento suele seguirte.',
        'Frankl también destaca la capacidad humana de reírse con cariño de uno mismo para no agrandar los miedos.',
        'Tomar distancia de tus preocupaciones con buen humor reduce los nervios y te devuelve claridad mental.',
        'Salir de uno mismo para aportar al mundo es el secreto más sano del bienestar.',
        'Cuando tienes un motivo verdadero para sonreír, la alegría deja de ser una obligación.'
      ],
      glossary: {
        'paradoja': term('Idea que parece contradictoria al principio pero encierra una gran verdad.', 'Es una paradoja que buscar menos el aplauso traiga más respeto.'),
        'entregarse': term('Dedicarse con atención sincera y entusiasmo a una tarea o vínculo.', 'Al entregarse a la música olvidó sus nervios.')
      },
      kids: guide('La felicidad aparece sola cuando te concentras en hacer algo bonito o ayudar a alguien que quieres.', 'Reírte con cariño de tus pequeños errores te quita los nervios.', 'Clave: la felicidad es el fruto de hacer algo con sentido.'),
      teens: guide('La autotrascendencia —orientarte hacia una causa o persona más allá de tu ego— genera bienestar auténtico.', 'Obsesionarse con controlar emociones o éxito produce ansiedad paradójica; enfocarse en aportar valor libera energía.', 'El sentido del humor saludable protege contra la perfección rígida.'),
      choice: ['¿Cómo llega la felicidad verdadera según esta enseñanza?', ['Exigiéndote ser feliz cada minuto', 'Como consecuencia natural de dedicarte a una causa o persona que importa', 'Comprando cosas todo el tiempo'], 1, 'La felicidad surge como efecto secundario de vivir con propósito.'],
      bool: ['Obsesionarse demasiado con el éxito o la felicidad puede alejarte de ellos.', true, 'La presión excesiva genera ansiedad; el enfoque en aportar valor trae mejores frutos.']
    }),
    chapter(10, {
      title: 'Decirle sí a la vida cada día',
      xp: 100,
      scenes: ['El optimismo trágico: transformar límites en crecimiento', 'Tu vida es una historia que aún estás escribiendo'],
      sentences: [
        'Al final de su libro, Frankl invita a practicar un optimismo realista y valiente: decirle sí a la vida a pesar de sus imperfecciones.',
        'No significa negar que existan problemas, errores o momentos tristes, sino confiar en nuestra capacidad de transformar cada experiencia en aprendizaje.',
        'Nada del bien que hayas hecho, aprendido o amado se pierde jamás: queda guardado para siempre en tu historia.',
        'Cada mañana te ofrece una página limpia para elegir tus acciones con mayor conciencia y bondad.',
        'Recuerda que tú tienes el poder de decidir cómo responder, a qué causas dedicar tu energía y cómo tratar a quienes te rodean.',
        'Incluso los gestos más pequeños —una palabra de ánimo, un esfuerzo honesto, una escucha atenta— tienen un valor inmenso.',
        'No hace falta tener todas las respuestas del futuro para vivir hoy con propósito y gratitud.',
        'Cuando eliges amar, aprender y servir con responsabilidad, tu vida entera se llena de sentido.'
      ],
      glossary: {
        'optimismo': term('Confianza realista en que puedes construir algo bueno incluso ante retos.', 'Su optimismo realista inspiró a todo el grupo.'),
        'conciencia': term('Atención clara sobre tus valores y el impacto de tus decisiones.', 'Actuar con conciencia mejora cada día.')
      },
      kids: guide('Cada día es una oportunidad nueva para aprender, amar y hacer algo bueno que nunca se borra.', 'Tú puedes decirle sí a la vida con valentía y alegría.', 'Cierre: vive cada día con propósito y corazón.'),
      teens: guide('El optimismo trágico sintetiza toda la obra: aceptar la realidad sin cinismo y responder con sentido, coraje y responsabilidad.', 'El pasado guarda de forma indestructible lo que creaste y amaste; el presente te invita a seguir construyendo.', 'Vivir con sentido es una decisión renovable cada mañana.'),
      choice: ['¿En qué consiste el "optimismo realista" que propone el cierre del libro?', ['Fingir que nunca existen problemas', 'Reconocer las dificultades y elegir transformarlas en aprendizaje y sentido', 'Esperar que todo cambie sin actuar'], 1, 'Une realismo frente a los retos con confianza en nuestra capacidad de respuesta.'],
      bool: ['Los actos buenos, aprendizajes y momentos de amor que vives quedan guardados en tu historia.', true, 'Todo lo valioso que construyes aporta significado duradero a tu vida.']
    })
  ];
})();
