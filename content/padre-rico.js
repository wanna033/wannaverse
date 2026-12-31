/* Padre Rico, Padre Pobre (Guía interactiva educativa 100% original):
   10 capítulos organizados en 3 etapas sobre educación financiera práctica. */
(() => {
  'use strict';
  const book = (window.WannaVerseCatalog || []).find(b => b.id === 'padre-rico');
  if (!book) return;

  const STAGES = [
    'Etapa 1 · Mentalidad y activos',
    'Etapa 2 · Negocios, impuestos y creación',
    'Etapa 3 · Superar obstáculos y empezar'
  ];
  const term = (meaning, example) => ({ meaning, example });
  const guide = (summary, meaning, characters) => ({ summary, meaning, characters });

  const chapter = (number, c) => {
    const stage = number <= 3 ? 1 : number <= 7 ? 2 : 3;
    return {
      id: 'pr-' + number,
      stage,
      stageTitle: STAGES[stage - 1],
      number,
      title: 'Cap. ' + number + ': ' + c.title,
      duration: '2 min',
      xp: c.xp || 50,
      illustrations: c.scenes.map((caption, i) => ({
        src: 'assets/illustrations/padre-rico/cap-' + number + '-' + (i + 1) + '.svg',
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

  book.title = 'Padre Rico, Padre Pobre (Guía · 10 Capítulos)';
  book.chapters = [
    chapter(1, {
      title: 'Dos maneras distintas de pensar sobre el dinero',
      scenes: ['Dos mentores con consejos opuestos', 'Preguntar "cómo puedo lograrlo" en vez de rendirse'],
      sentences: [
        'Esta guía explora el contraste entre dos modelos educativos sobre el dinero: el padre biológico con gran formación académica y el padre emprendedor de un amigo.',
        'Ambos eran personas trabajadoras y honestas, pero tenían creencias completamente distintas sobre cómo funciona la economía.',
        'El padre tradicional aconsejaba estudiar duro para conseguir un empleo seguro y evitar cualquier riesgo financiero.',
        'El padre empresario enseñaba a entender cómo se mueve el dinero, aprender a resolver problemas y construir fuentes propias de ingreso.',
        'Una diferencia clave estaba en el lenguaje: en lugar de decir «no puedo pagarlo», el mentor emprendedor preguntaba «¿cómo puedo lograrlo?».',
        'La primera frase cierra la mente y te deja pasivo; la segunda despierta tu creatividad para buscar soluciones.',
        'La escuela nos enseña materias valiosas, pero rara vez nos explica cómo administrar, ahorrar e invertir con inteligencia.',
        'Por eso la educación financiera personal es una responsabilidad que vale la pena empezar desde joven.'
      ],
      glossary: {
        'educación financiera': term('Conocimiento práctico para ganar, cuidar, ahorrar e invertir el dinero.', 'La educación financiera te evita deudas innecesarias.'),
        'pasivo': term('En actitud, esperar sin buscar soluciones ni tomar iniciativa.', 'Preguntar cómo lograrlo te saca de una actitud pasiva.')
      },
      kids: guide('Dos adultos enseñan ideas diferentes sobre el dinero: uno busca seguridad y el otro enseña a pensar soluciones.', 'En vez de decir "no puedo", pregunta "¿cómo puedo aprender a hacerlo?".', 'Dos modelos: el Padre tradicional y el Padre emprendedor.'),
      teens: guide('La introducción contrapone el camino laboral clásico con la mentalidad de aprendizaje financiero activo.', 'El lenguaje interno condiciona si buscas oportunidades o te resignas ante un límite económico.', 'Aprender sobre dinero complementa cualquier carrera profesional.'),
      choice: ['¿Por qué es más útil preguntar "¿cómo puedo lograrlo?" en vez de decir "no puedo pagarlo"?', ['Porque el dinero aparece solo', 'Porque obliga a tu mente a pensar soluciones creativas', 'Porque así gastas sin pensar'], 1, 'Cambiar la afirmación por una pregunta activa el pensamiento estratégico.'],
      bool: ['La educación tradicional siempre enseña todo lo necesario sobre finanzas personales.', false, 'La educación financiera suele requerir aprendizaje autónomo y práctica constante.']
    }),
    chapter(2, {
      title: 'Lección 1: No trabajes solo por dinero, haz que trabaje para ti',
      scenes: ['El ciclo del miedo y el deseo', 'Aprender a detectar oportunidades'],
      sentences: [
        'Muchas personas pasan toda su vida atrapadas en lo que la guía llama la carrera de la rata: trabajar, cobrar, pagar cuentas y volver a empezar.',
        'Dos emociones dominan las malas decisiones financieras: el miedo a quedarse sin dinero y el deseo impulsivo de comprar cosas nuevas.',
        'Cuando ganas un poco más y enseguida subes tus gastos al mismo nivel, sigues igual de apretado que antes.',
        'La primera lección enseña a controlar esas emociones y observar oportunidades que los demás pasan por alto.',
        'En el relato educativo, dos niños descubren cómo generar valor creando una pequeña biblioteca con revistas usadas en vez de depender solo de un pago por hora.',
        'El objetivo no es obsesionarse con el dinero, sino usar la inteligencia para crear sistemas que produzcan valor incluso cuando no estás presente.',
        'Aprender a pensar con calma frente a las compras impulsivas es el primer paso hacia la tranquilidad económica.',
        'Quien domina sus emociones con el dinero deja de ser su esclavo.'
      ],
      glossary: {
        'impulsivo': term('Que actúa o compra de inmediato sin pensar en las consecuencias.', 'Las compras impulsivas vacían tus ahorros rápido.'),
        'oportunidad': term('Situación donde puedes resolver una necesidad y generar valor.', 'Vio una oportunidad arreglando bicicletas en el barrio.')
      },
      kids: guide('Si gastas todo lo que ganas apenas lo recibes, siempre te faltará; piensa formas creativas de crear valor.', 'No compres cosas solo por impulso o por presumir.', 'Lección 1: domina el miedo y el deseo al usar el dinero.'),
      teens: guide('La trampa de la carrera de la rata ocurre cuando los gastos crecen al ritmo exacto de los ingresos.', 'Aprender a identificar necesidades reales y crear soluciones genera ingresos menos dependientes de tu tiempo directo.', 'El control emocional es la base de toda buena decisión financiera.'),
      choice: ['¿Qué dos emociones suelen provocar malas decisiones con el dinero?', ['Calma y paciencia', 'Miedo y deseo impulsivo', 'Curiosidad y gratitud'], 1, 'El miedo paraliza y el deseo impulsivo dispara gastos innecesarios.'],
      bool: ['Ganar más dinero resuelve automáticamente el problema si tus gastos suben igual.', false, 'Sin control de gastos ni ahorro, ganar más solo aumenta las cuentas por pagar.']
    }),
    chapter(3, {
      title: 'Lección 2: La regla de oro entre activos y pasivos',
      xp: 80,
      scenes: ['Un activo mete dinero en tu bolsillo', 'Un pasivo saca dinero cada mes'],
      sentences: [
        'La regla más importante de toda educación financiera es saber distinguir con claridad entre un activo y un pasivo.',
        'En términos sencillos, un activo es algo que pone dinero en tu bolsillo de manera periódica.',
        'Un pasivo, en cambio, es algo que saca dinero de tu bolsillo en forma de cuotas, mantenimiento o gastos fijos.',
        'Muchas personas compran objetos lujosos a crédito creyendo que están acumulando riqueza, cuando en realidad están sumando pasivos.',
        'Ejemplos de activos reales incluyen un negocio bien administrado, ahorros que generan rendimientos, inversiones diversificadas o propiedades que producen renta.',
        'Ejemplos de pasivos comunes son deudas de consumo con intereses altos o suscripciones y lujos que no puedes sostener.',
        'La estrategia financiera sana consiste en destinar parte de tus ingresos primero a construir activos antes de comprar lujos.',
        'Cuando tus activos producen lo suficiente para cubrir tus gastos básicos, alcanzas libertad financiera.'
      ],
      glossary: {
        'activo': term('Recurso o inversión que genera ingresos o valor creciente para ti.', 'Un fondo de ahorro con intereses es un activo.'),
        'pasivo': term('Gasto o deuda que retira dinero de tu bolsillo periódicamente.', 'Un préstamo con altos intereses para un lujo es un pasivo.')
      },
      kids: guide('Un activo te ayuda a ganar dinero; un pasivo te hace gastar dinero cada mes.', 'Aprende primero a construir cosas que te sumen antes de gastar en lujos.', 'Regla de oro: compra activos, controla tus pasivos.'),
      teens: guide('La alfabetización financiera empieza por leer tu flujo de efectivo: qué entra, qué sale y por qué.', 'Confundir objetos de estatus con activos es la causa principal del endeudamiento crónico.', 'Priorizar la acumulación de activos productivos construye estabilidad real a largo plazo.'),
      choice: ['Según esta guía, ¿cómo se define un activo de forma práctica?', ['Cualquier objeto costoso que compres', 'Algo que pone dinero en tu bolsillo regularmente', 'Un préstamo bancario grande'], 1, 'Un activo genera flujo positivo de ingresos o valor productivo.'],
      bool: ['Comprar un lujo a crédito con intereses altos es un ejemplo de activo.', false, 'Es un pasivo porque saca dinero de tu bolsillo cada mes.']
    }),
    chapter(4, {
      title: 'Lección 3: Ocúpate de tu propia columna de activos',
      scenes: ['Tu empleo vs. tu patrimonio propio', 'Construir activos que disfrutes cuidar'],
      sentences: [
        'Existe una diferencia enorme entre tu profesión y tu propio negocio financiero.',
        'Tu profesión es el trabajo diario que haces para recibir un sueldo; tu negocio financiero es la columna de activos que construyes para tu futuro.',
        'Muchas personas pasan años trabajando muy duro para hacer crecer las empresas de otros y olvidan construir su propio respaldo.',
        'No significa renunciar a tu empleo o estudios de golpe, sino mantener tus gastos bajos mientras alimentas tus activos poco a poco.',
        'Un joven puede empezar construyendo habilidades valiosas, un fondo de emergencia, un pequeño emprendimiento o ahorros disciplinados.',
        'Es fundamental elegir activos que realmente entiendas y te interesen, porque así te esforzarás por cuidarlos bien.',
        'Los lujos deben llegar al final, pagados con las ganancias de tus activos y no con deudas que te quiten el sueño.',
        'Cuidar tu columna de activos cada mes construye tranquilidad para ti y tu familia.'
      ],
      glossary: {
        'patrimonio': term('Conjunto de bienes, ahorros y activos reales que te pertenecen.', 'Construyó su patrimonio ahorrando desde joven.'),
        'respaldo': term('Reserva financiera que te protege ante emergencias.', 'Un fondo de emergencia es un respaldo indispensable.')
      },
      kids: guide('Además de hacer bien tus estudios o trabajo, guarda y cuida tus propios ahorros e ideas.', 'Primero construye tu alcancía o proyecto, y después date gustos con lo que sobre.', 'Lección 3: construye tu propio respaldo.'),
      teens: guide('Diferenciar salario de patrimonio evita depender exclusivamente de una sola fuente de ingresos.', 'Mantener un estilo de vida por debajo de tus posibilidades libera capital para invertir y emprender.', 'Solo invierte en lo que comprendes y puedes supervisar con criterio.'),
      choice: ['¿Cómo recomienda la guía pagar los lujos personales?', ['Con tarjetas de crédito al máximo', 'Con las ganancias que generan tus propios activos', 'Pidiendo prestado a amigos'], 1, 'Pagar lujos con rendimientos de activos protege tu estabilidad financiera.'],
      bool: ['Para construir tu columna de activos debes renunciar inmediatamente a tu trabajo o estudios.', false, 'Lo más inteligente es construir tus activos poco a poco mientras mantienes tu estabilidad.']
    }),
    chapter(5, {
      title: 'Lección 4: Entender impuestos, leyes y organización',
      scenes: ['Conocer las reglas del juego económico', 'La importancia de la formalidad y el orden'],
      sentences: [
        'Quienes mejor administran sus finanzas no dejan las reglas económicas al azar: estudian cómo funcionan la contabilidad y los impuestos legales.',
        'La inteligencia financiera se apoya en cuatro pilares: contabilidad, inversión, comprensión del mercado y conocimiento legal.',
        'La contabilidad es la capacidad de leer números con claridad para saber si realmente estás ganando o perdiendo dinero.',
        'La inversión consiste en hacer que el dinero ahorrado crezca de forma responsable con el tiempo.',
        'Entender el mercado significa observar qué necesitan las personas y cómo cambia la oferta y la demanda.',
        'Y el conocimiento legal te permite cumplir las normas, proteger tus proyectos y aprovechar beneficios formales disponibles para empresas y emprendedores.',
        'No se trata de evadir responsabilidades, sino de estar bien informado y asesorado para no perder dinero por desorden.',
        'Mientras mejor entiendes las reglas, decisiones más limpias e inteligentes tomas.'
      ],
      glossary: {
        'contabilidad': term('Registro ordenado de ingresos, gastos, activos y deudas.', 'Llevar la contabilidad muestra cuánto ganas de verdad.'),
        'demanda': term('Cantidad de personas que desean y pueden comprar un producto o servicio.', 'Hubo gran demanda de clases particulares antes del examen.')
      },
      kids: guide('Llevar cuentas claras y conocer las reglas te ayuda a cuidar lo que ganas con tu esfuerzo.', 'Anotar cuánto entra y cuánto sale es un hábito súper inteligente.', 'Los 4 pilares: cuentas, ahorro/inversión, mercado y reglas.'),
      teens: guide('La inteligencia financiera combina lectura numérica, visión de mercado y cumplimiento formal.', 'Muchos emprendimientos fallan no por malas ideas, sino por no llevar contabilidad ni conocer sus obligaciones.', 'Aprender a leer un presupuesto básico es una habilidad de vida indispensable.'),
      choice: ['¿Cuáles son los cuatro pilares de la inteligencia financiera mencionados?', ['Suerte, fama, crédito y lujos', 'Contabilidad, inversión, mercado y conocimiento legal', 'Ahorro en efectivo únicamente'], 1, 'Combinar números claros, inversión, mercado y reglas legales da solidez.'],
      bool: ['Llevar registro de ingresos y gastos solo sirve para empresas gigantes.', false, 'Cualquier persona o pequeño emprendedor se beneficia enormemente de llevar cuentas claras.']
    }),
    chapter(6, {
      title: 'Lección 5: Crear oportunidades con ingenio financiero',
      scenes: ['Entrenar la mente para ver soluciones', 'Aprender a gestionar riesgos en vez de temerlos'],
      sentences: [
        'Todos tenemos un potencial enorme, pero muchas veces la duda y el miedo nos impiden aprovechar buenas oportunidades.',
        'La guía plantea que la verdadera riqueza moderna no está solo en la tierra o las fábricas, sino en la información y la creatividad.',
        'Quien entrena su mente financiera aprende a detectar oportunidades justas donde otros solo ven problemas.',
        'Por supuesto, toda inversión o negocio conlleva riesgos, por eso el secreto no es apostar a ciegas sino educarte primero.',
        'Una persona preparada investiga, compara precios, calcula escenarios y empieza con montos pequeños que puede controlar.',
        'Así aprende de la práctica real sin poner en peligro la tranquilidad de su familia.',
        'La suerte suele favorecer a quien ya estaba estudiando y listo cuando apareció la oportunidad.',
        'Tu activo más valioso siempre será tu mente bien entrenada.'
      ],
      glossary: {
        'riesgo': term('Posibilidad de perder dinero o tiempo si algo no sale como esperabas.', 'Investigar antes reduce mucho el riesgo.'),
        'escenario': term('Posible resultado futuro que calculas antes de decidir.', 'Calculó el mejor y el peor escenario antes de invertir.')
      },
      kids: guide('Tu mejor tesoro es tu cerebro: aprender y pensar soluciones te abre puertas toda la vida.', 'Antes de arriesgar tus ahorros, investiga bien y empieza poquito a poco.', 'Lección 5: entrena tu mente financiera.'),
      teens: guide('La creatividad financiera consiste en resolver problemas reales con información y cálculo prudente.', 'Reducir el riesgo mediante educación y pruebas pequeñas sustituye el miedo paralizante por criterio.', 'Tu capital intelectual siempre precede a tu capital económico.'),
      choice: ['Según esta lección, ¿cuál es tu activo más poderoso?', ['Un auto nuevo', 'Tu mente entrenada y tu capacidad de aprender', 'Una tarjeta de crédito'], 1, 'Una mente educada puede crear y recuperar valor en cualquier contexto.'],
      bool: ['Invertir sin investigar antes es la mejor manera de demostrar valentía.', false, 'Eso es apostar a ciegas; la inteligencia financiera exige análisis y prudencia.']
    }),
    chapter(7, {
      title: 'Lección 6: Trabaja para aprender, no solo para cobrar',
      xp: 80,
      scenes: ['Desarrollar ventas, comunicación y liderazgo', 'Las habilidades que multiplican tu talento'],
      sentences: [
        'Muchas personas talentosas no alcanzan todo su potencial porque solo desarrollan una habilidad técnica y descuidan cómo comunicarla.',
        'La sexta lección recomienda elegir tus primeros trabajos y proyectos pensando en qué habilidades valiosas vas a aprender.',
        'Tres competencias multiplican casi cualquier carrera: gestionar el flujo de dinero, liderar sistemas o equipos y saber comunicar o vender tus ideas.',
        'Saber vender no significa engañar a nadie, sino explicar con claridad cómo tu trabajo ayuda a resolver un problema real.',
        'También conviene practicar hablar en público, escribir con claridad y trabajar bien con personas diferentes.',
        'Cuando combinas un talento técnico con buena comunicación y orden financiero, tu valor profesional crece enormemente.',
        'Aprender a dar primero —ofreciendo calidad y buena atención— abre más puertas que exigir sin aportar.',
        'Mira cada experiencia juvenil como una escuela pagada para tu futuro.'
      ],
      glossary: {
        'competencia': term('Habilidad práctica que te permite resolver bien una tarea.', 'Comunicar con claridad es una competencia clave.'),
        'liderazgo': term('Capacidad de guiar, escuchar y coordinar a un equipo.', 'El liderazgo se aprende practicando en proyectos reales.')
      },
      kids: guide('Aprender a hablar bien, escuchar a otros y trabajar en equipo vale muchísimo para tu futuro.', 'Cada proyecto nuevo es una oportunidad para aprender una habilidad útil.', 'Lección 6: trabaja y practica para aprender.'),
      teens: guide('Una especialidad técnica brilla mucho más cuando se acompaña de comunicación, ventas éticas y gestión.', 'En tus primeros años, el aprendizaje que obtienes en un proyecto suele valer más que el sueldo inmediato.', 'Saber comunicar el valor de lo que haces multiplica tus oportunidades.'),
      choice: ['¿Qué tres habilidades recomienda desarrollar esta lección además de tu especialidad?', ['Jugar videojuegos, gastar y descansar', 'Gestión del dinero, liderazgo y comunicación/ventas éticas', 'Memorizar fechas históricas únicamente'], 1, 'Esas tres habilidades potencian cualquier profesión o emprendimiento.'],
      bool: ['Saber vender significa convencer a la gente de comprar cosas que no necesita.', false, 'Vender con ética significa comunicar con claridad cómo resuelves una necesidad real.']
    }),
    chapter(8, {
      title: 'Cinco obstáculos que frenan tu progreso',
      scenes: ['Miedo, cinismo, pereza, malos hábitos y arrogancia', 'Cómo superar cada bloqueo con calma'],
      sentences: [
        'Incluso cuando las personas aprenden educación financiera, cinco obstáculos internos suelen impedirles avanzar.',
        'El primero es el miedo a perder dinero: si temes equivocarte por completo, nunca das ni el paso más seguro.',
        'El segundo es el cinismo: escuchar críticas destructivas de gente que nunca ha intentado nada te roba el entusiasmo.',
        'El tercero es la pereza disfrazada de estar siempre ocupado en tareas menores para evitar enfrentar lo importante.',
        'El cuarto son los malos hábitos financieros, como gastar todo primero y ahorrar solo si sobra algo al final del mes.',
        'El quinto es la arrogancia: creer que ya lo sabes todo y dejar de estudiar o pedir consejo a expertos.',
        'Superar estos cinco frenos requiere humildad para aprender, disciplina para ahorrar primero y valentía para empezar pequeño.',
        'Reconocer cuál de estos obstáculos te frena hoy te da el poder de desactivarlo.'
      ],
      glossary: {
        'cinismo': term('Actitud negativa que desconfía de todo y desalienta cualquier esfuerzo.', 'El cinismo apaga buenas ideas antes de probarlas.'),
        'arrogancia': term('Creer que ya lo sabes todo y no necesitas aprender de nadie.', 'La arrogancia impide corregir errores a tiempo.')
      },
      kids: guide('El miedo, la pereza y creer que ya lo sabemos todo nos frenan; ser humilde y constante nos hace avanzar.', 'Ahorra una partecita primero antes de gastar.', 'Los 5 frenos: miedo, negatividad, pereza, malos hábitos y orgullo.'),
      teens: guide('La brecha entre saber y actuar suele deberse a bloqueos emocionales y de hábitos más que a falta de información.', 'Págate a ti mismo primero (ahorra antes de gastar) y reemplaza el cinismo por análisis objetivo.', 'La humildad intelectual te mantiene aprendiendo toda la vida.'),
      choice: ['¿Cuál es un ejemplo de mal hábito financiero mencionado aquí?', ['Ahorrar una parte fija apenas recibes ingresos', 'Gastar todo primero y ahorrar solo si sobra al final', 'Anotar tus gastos mensuales'], 1, 'Si esperas a ver si sobra dinero, casi nunca queda nada para ahorrar.'],
      bool: ['La pereza a veces se esconde detrás de estar muy ocupado en tareas que no son importantes.', true, 'Mantenerte ocupado en lo trivial sirve de excusa para evitar retos financieros clave.']
    }),
    chapter(9, {
      title: 'Primeros pasos prácticos para empezar',
      scenes: ['Definir tu porqué profundo', 'Elegir bien tus hábitos, amigos y maestros'],
      sentences: [
        'Para pasar de la teoría a la práctica, la guía propone pasos concretos que cualquier persona puede iniciar hoy.',
        'Primero, define una razón poderosa: ¿por qué quieres tener tranquilidad financiera? Puede ser ayudar a tu familia, estudiar tranquilo o tener tiempo libre.',
        'Segundo, recuerda que cada moneda y cada hora que usas es una elección diaria que te acerca o te aleja de tus metas.',
        'Tercero, elige con cuidado a tus amigos y mentores, rodeándote de personas honestas que hablen de ideas, aprendizaje y crecimiento.',
        'Cuarto, domina una fórmula o habilidad a la vez y luego aprende otra nueva en lugar de saltar sin terminar nada.',
        'Quinto, practica pagarte a ti mismo primero: separa un porcentaje pequeño de todo ingreso para tu ahorro o inversión antes de gastar.',
        'Sexto, busca buenos libros, cursos y consejos confiables, y evita promesas mágicas de dinero fácil.',
        'Empezar con orden hoy vale mucho más que esperar condiciones perfectas mañana.'
      ],
      glossary: {
        'mentor': term('Persona con experiencia que te orienta con consejos honestos.', 'Un buen mentor te ahorra muchos errores.'),
        'porcentaje': term('Parte proporcional de una cantidad total, como el diez por ciento.', 'Ahorra un porcentaje fijo de cada ingreso.')
      },
      kids: guide('Ten claro por qué ahorras, guarda una parte primero, aprende de gente buena y desconfía del dinero fácil.', 'Un poquito ahorrado siempre se convierte en un gran logro.', 'Pasos prácticos para empezar hoy.'),
      teens: guide('La acción financiera sostenible combina propósito emocional, disciplina de ahorro previo y aprendizaje continuo.', 'Huye de esquemas de riqueza instantánea; el crecimiento sólido se basa en habilidades y constancia.', 'Rodearte de pares con mentalidad constructiva eleva tus estándares.'),
      choice: ['¿Qué significa "pagarte a ti mismo primero"?', ['Comprarte un lujo apenas cobras', 'Separar primero un porcentaje para ahorro o activos antes de otros gastos', 'No pagar tus deudas'], 1, 'Asegura que tu futuro financiero sea prioridad y no lo que sobre.'],
      bool: ['Las promesas de dinero rápido sin esfuerzo son una buena estrategia de educación financiera.', false, 'La verdadera educación financiera enseña disciplina, estudio y construcción gradual.']
    }),
    chapter(10, {
      title: 'Plan de acción para toda la vida',
      xp: 100,
      scenes: ['Dejar de hacer lo que no funciona y probar algo nuevo', 'Generosidad y libertad financiera'],
      sentences: [
        'Al cerrar esta guía, el mensaje más práctico es sencillo: haz una pausa y evalúa qué está funcionando en tus finanzas y qué no.',
        'Si sigues repitiendo los mismos gastos impulsivos y las mismas rutinas, obtendrás siempre los mismos resultados.',
        'Dedica tiempo cada mes a leer un libro, aprender una habilidad útil o conversar con alguien que admire su forma de trabajar.',
        'Haz ofertas, presenta proyectos, aprende a escuchar un «no» sin desanimarte y mejora tu propuesta cada vez.',
        'Recuerda también el principio de la generosidad: compartir conocimiento, tiempo o ayuda mantiene el dinero en su lugar correcto como herramienta.',
        'El dinero no es el fin último de la vida, pero administrarlo bien te regala paz mental, opciones y libertad para ayudar a otros.',
        'No importa si hoy empiezas con una pequeña alcancía o un cuaderno de gastos: lo decisivo es comenzar.',
        'La educación financiera que cultives hoy será uno de los mejores regalos para tu futuro.'
      ],
      glossary: {
        'herramienta': term('Medio útil que te ayuda a lograr un propósito mayor.', 'El dinero es una herramienta, no el objetivo final.'),
        'generosidad': term('Disposición alegre a compartir con otros lo que tienes o sabes.', 'La generosidad da sentido a la prosperidad.')
      },
      kids: guide('Revisa tus hábitos, sigue aprendiendo siempre y recuerda compartir con los demás.', 'El dinero bien usado sirve para vivir tranquilo y ayudar.', 'Cierre: actúa hoy con orden y generosidad.'),
      teens: guide('El verdadero éxito financiero une independencia económica, aprendizaje permanente y propósito humano.', 'Iterar a partir de pequeños experimentos y rechazos construye resiliencia emprendedora.', 'Usa tus recursos para ampliar tu libertad y aportar valor real a tu entorno.'),
      choice: ['¿Cómo debe verse el dinero al final de esta guía?', ['Como lo único que importa en la vida', 'Como una herramienta que, bien administrada, brinda paz y opciones', 'Como algo imposible de entender'], 1, 'El dinero es un medio para vivir con tranquilidad y generar bienestar.'],
      bool: ['Recibir un "no" en un proyecto significa que debes rendirte para siempre.', false, 'Cada rechazo aporta información valiosa para mejorar tu propuesta.']
    })
  ];
})();
