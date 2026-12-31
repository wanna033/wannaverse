/* Guías originales de WannaVerse sobre mente, estudio y sabiduría.
   Usa window.WannaAddGuide, definido en inspira-negocios.js. */
(() => {
  'use strict';
  const add = window.WannaAddGuide;
  if (!add) return;
  const info = (id, category, title, author, year, emoji, accent, description) =>
    ({ id, category, title, author, year, emoji, accent: 'from-' + accent + '-600 via-slate-700 to-slate-900', description });

  add(info('pensar-rapido', 'desarrollo', 'Pensar rápido, pensar despacio', 'Daniel Kahneman', '2011', '🧩', 'blue', 'Dos formas de pensar y los errores que aparecen al decidir.'), [
    { t: 'Dos sistemas',
      s: ['Kahneman describe el pensamiento con dos personajes imaginarios.', 'El sistema uno responde rápido y casi sin esfuerzo.', 'Reconoce una cara o completa una frase conocida.', 'El sistema dos es lento y requiere atención.', 'Lo usamos para resolver una cuenta difícil.', 'No son dos partes separadas del cerebro, sino una forma de explicarlo.', 'La rapidez es útil, pero a veces se equivoca.'],
      g: [['atención', 'Capacidad de concentrarse en algo.', 'El examen exige atención.']],
      k: 'Pensamos de forma rápida y de forma cuidadosa.', m: 'Ante decisiones importantes, baja la velocidad.', c: 'La intuición de un experto puede ser fiable si practicó en un entorno con respuestas claras.', i: 'Sistema uno y sistema dos.',
      q: ['¿Cuál sistema requiere esfuerzo?', 'El sistema dos', 'El sistema uno', 'Ninguno'],
      b: ['Los dos sistemas son dos órganos separados.', false, 'Son una manera de explicar el pensamiento.'] },
    { t: 'Atajos y sesgos',
      s: ['La mente usa atajos para decidir con poca información.', 'Un ejemplo es creer más probable lo que recordamos con facilidad.', 'Tras ver noticias de accidentes, un riesgo puede parecer mayor.', 'El primer número que oímos también puede influir en una estimación.', 'Ese efecto se llama anclaje.', 'Buscar datos y otra opinión ayuda a corregirlo.', 'Conocer un sesgo no nos vuelve inmunes.'],
      g: [['anclaje', 'Influencia de un primer dato sobre el juicio.', 'El precio tachado funciona como anclaje.']],
      k: 'Los atajos ayudan, pero pueden engañar.', m: 'Pregunta qué datos faltan antes de decidir.', c: 'Algunos estudios sobre influencias sutiles citados en el libro no se han replicado bien.', i: 'Disponibilidad y anclaje.',
      q: ['¿Qué es el anclaje?', 'El peso de un primer dato en el juicio', 'Una técnica de memoria', 'Un tipo de inversión'],
      b: ['Saber que existe un sesgo basta para evitarlo.', false, 'Hacen falta hábitos de comprobación.'] },
    { t: 'Ganancias y pérdidas',
      s: ['Perder suele doler más de lo que alegra ganar la misma cantidad.', 'Esta tendencia se llama aversión a la pérdida.', 'La forma de presentar una opción cambia nuestra reacción.', 'No suena igual noventa por ciento de éxito que diez por ciento de fracaso.', 'Para comparar, conviene expresar ambas opciones de la misma manera.', 'También ayuda pensar en el resultado total.', 'Una pausa puede revelar lo que el miedo esconde.'],
      g: [['aversión', 'Rechazo fuerte hacia algo.', 'Tiene aversión al riesgo.']],
      k: 'El miedo a perder influye mucho.', m: 'Mira la misma información de dos maneras.', c: 'La intensidad de este efecto varía según la persona y la situación.', i: 'Pérdida y forma de presentar.',
      q: ['¿Qué suele pesar más?', 'Una pérdida', 'Una ganancia igual', 'Ambas exactamente igual'],
      b: ['La forma de presentar una opción puede cambiar la elección.', true, 'Se conoce como efecto de encuadre.'] }
  ]);

  add(info('mindset', 'desarrollo', 'Mindset: la actitud del éxito', 'Carol S. Dweck', '2006', '🌱', 'green', 'Cómo lo que creemos sobre nuestras capacidades afecta el aprendizaje.'), [
    { t: 'Dos mentalidades',
      s: ['Dweck distingue entre mentalidad fija y mentalidad de crecimiento.', 'La primera ve las capacidades como algo que casi no cambia.', 'La segunda las ve como algo que puede desarrollarse.', 'Ante un error, una persona puede pensar que no sirve.', 'También puede preguntarse qué estrategia probar.', 'Todos mezclamos ambas según el momento.', 'Creer en el crecimiento no significa que cualquiera logre cualquier cosa.'],
      g: [['estrategia', 'Forma pensada de lograr algo.', 'Cambió su estrategia de estudio.']],
      k: 'Las habilidades se pueden mejorar.', m: 'Añade la palabra todavía cuando algo no te salga.', c: 'Las investigaciones recientes muestran efectos modestos y desiguales de las intervenciones escolares.', i: 'Mentalidad fija y de crecimiento.',
      q: ['¿Qué caracteriza la mentalidad de crecimiento?', 'Ver las capacidades como mejorables', 'Evitar retos', 'Creer que todo es talento'],
      b: ['Cada persona tiene siempre una sola mentalidad.', false, 'Se mezclan según la situación.'] },
    { t: 'Esfuerzo y retroalimentación',
      s: ['El esfuerzo ayuda cuando va acompañado de buenas estrategias.', 'Repetir el mismo error muchas horas no basta.', 'Pedir ayuda forma parte de aprender.', 'Una buena retroalimentación señala qué se hizo y cómo mejorar.', 'Elogiar solo el talento puede hacer temer los retos.', 'Es útil reconocer el proceso y el avance real.', 'El cariño no debe depender del resultado.'],
      g: [['retroalimentación', 'Información sobre cómo mejorar un trabajo.', 'La profesora dio retroalimentación clara.']],
      k: 'Aprender requiere probar, pedir ayuda y ajustar.', m: 'Valora el proceso que conduce al avance.', c: 'Elogiar el esfuerzo sin progreso puede sonar vacío.', i: 'Proceso, ayuda y corrección.',
      q: ['¿Qué retroalimentación ayuda más?', 'La que indica cómo mejorar', 'Decir que eres un genio', 'No decir nada'],
      b: ['Basta esforzarse sin cambiar la estrategia.', false, 'A veces hay que probar otro método.'] },
    { t: 'En el estudio y el equipo',
      s: ['Un estudiante puede usar un mal resultado como mapa de lo que falta.', 'Puede practicar preguntas sin mirar los apuntes.', 'Un equipo puede hablar de fallos sin humillar a nadie.', 'Las personas líderes dan ejemplo al reconocer lo que no saben.', 'Las oportunidades y el apoyo también influyen.', 'Por eso la actitud no explica todo.', 'Un entorno seguro facilita intentar.'],
      g: [['entorno', 'Lo que rodea a una persona.', 'Un entorno tranquilo ayuda a estudiar.']],
      k: 'Los errores muestran qué practicar.', m: 'Crea espacios donde preguntar sea normal.', c: 'Pedir cambiar de actitud no debe reemplazar mejores recursos y enseñanza.', i: 'Práctica, liderazgo y apoyo.',
      q: ['¿Qué se puede hacer tras un mal resultado?', 'Identificar qué falta y practicarlo', 'Abandonar la materia', 'Culpar al talento'],
      b: ['El entorno no tiene importancia.', false, 'El apoyo y los recursos influyen.'] }
  ]);

  add(info('centrate', 'desarrollo', 'Céntrate (Deep Work)', 'Cal Newport', '2016', '🎧', 'indigo', 'Recuperar la concentración para aprender y crear.'), [
    { t: 'Trabajo profundo',
      s: ['Newport llama trabajo profundo a la concentración sin distracciones en una tarea exigente.', 'Estudiar un tema difícil o escribir un informe son ejemplos.', 'El trabajo superficial incluye tareas simples que se hacen a medias atención.', 'Responder avisos sin parar fragmenta el pensamiento.', 'Concentrarse permite aprender cosas complejas.', 'También ayuda a producir trabajo de calidad.', 'La capacidad se entrena.'],
      g: [['superficial', 'Que exige poca profundidad.', 'Ordenar correos es una tarea superficial.']],
      k: 'Sin distracciones se aprende y crea mejor.', m: 'Reserva un rato para una sola tarea difícil.', c: 'Muchos empleos requieren colaboración y respuesta rápida; hay que equilibrar.', i: 'Concentración frente a dispersión.',
      q: ['¿Qué es el trabajo profundo?', 'Concentrarse sin distracciones en algo exigente', 'Contestar mensajes', 'Hacer muchas cosas a la vez'],
      b: ['La concentración se puede entrenar.', true, 'Mejora con práctica.'] },
    { t: 'Rituales y horarios',
      s: ['Depender solo de las ganas hace difícil concentrarse.', 'Un ritual define dónde, cuándo y cómo trabajar.', 'Se puede dejar el teléfono en otra habitación.', 'También preparar el material antes de empezar.', 'Un bloque corto y constante es un buen inicio.', 'Al terminar, anotar lo pendiente ayuda a desconectar.', 'El descanso es parte del sistema.'],
      g: [['ritual', 'Serie de pasos que se repite.', 'Su ritual empieza con agua y silencio.']],
      k: 'Una rutina facilita empezar.', m: 'Decide tu bloque de estudio y protege ese tiempo.', c: 'Quien cuida personas o trabaja por turnos necesita horarios flexibles.', i: 'Rituales, bloques y descanso.',
      q: ['¿Para qué sirve un ritual?', 'Para facilitar el inicio', 'Para alargar la jornada sin fin', 'Para revisar redes'],
      b: ['Descansar estorba al trabajo profundo.', false, 'Permite sostenerlo.'] },
    { t: 'Elegir las herramientas',
      s: ['Una herramienta no conviene solo porque ofrece algún beneficio.', 'Hay que comparar lo que aporta con la atención que quita.', 'Desactivar avisos innecesarios reduce interrupciones.', 'Se pueden fijar momentos para revisar mensajes.', 'El aburrimiento breve no necesita llenarse siempre con una pantalla.', 'Aprender a tolerarlo ayuda a enfocar.', 'La meta es usar la tecnología con intención.'],
      g: [['intención', 'Propósito claro al actuar.', 'Abrió el teléfono con una intención.']],
      k: 'Usa la tecnología para algo, no por impulso.', m: 'Quita avisos y agrupa los mensajes.', c: 'Las redes también pueden aportar contactos y trabajo; cada caso se evalúa.', i: 'Avisos, redes y atención.',
      q: ['¿Cómo evaluar una herramienta?', 'Comparando beneficio y costo de atención', 'Instalando todas', 'Siguiendo la moda'],
      b: ['Agrupar la revisión de mensajes puede ayudar.', true, 'Reduce los cortes.'] }
  ]);

  add(info('grit', 'desarrollo', 'Grit: el poder de la pasión y la perseverancia', 'Angela Duckworth', '2016', '🔥', 'orange', 'Sostener el interés y el esfuerzo en metas largas.'), [
    { t: 'Pasión y perseverancia',
      s: ['Duckworth usa la palabra grit para unir pasión y perseverancia en metas largas.', 'La pasión aquí significa interés que se mantiene.', 'La perseverancia es seguir trabajando ante obstáculos.', 'El talento ayuda, pero necesita esfuerzo para convertirse en habilidad.', 'Luego el esfuerzo convierte la habilidad en logros.', 'Por eso ella dice que el esfuerzo cuenta dos veces.', 'No significa insistir en todo para siempre.'],
      g: [['perseverancia', 'Constancia ante las dificultades.', 'Con perseverancia aprendió piano.']],
      k: 'El interés constante y el esfuerzo llevan lejos.', m: 'Elige metas que te importen y practica.', c: 'Estudios posteriores indican que grit predice el éxito menos de lo que se pensó.', i: 'Talento, habilidad, esfuerzo y logro.',
      q: ['¿Qué une el concepto grit?', 'Pasión y perseverancia', 'Suerte y talento', 'Velocidad y memoria'],
      b: ['Abandonar una meta siempre es un fracaso.', false, 'A veces cambiar es una decisión sensata.'] },
    { t: 'Interés y práctica',
      s: ['Un interés suele crecer al explorar y regresar a él.', 'No siempre aparece como una certeza repentina.', 'La práctica deliberada se concentra en mejorar un punto concreto.', 'Exige una meta, atención y correcciones.', 'Repetir lo que ya sale bien aporta menos.', 'Un músico puede practicar despacio el compás difícil.', 'Después comprueba si mejoró.'],
      g: [['deliberada', 'Hecha con un propósito claro.', 'La práctica deliberada ataca los fallos.']],
      k: 'Explora y practica lo que aún cuesta.', m: 'Trabaja un punto débil cada vez.', c: 'La práctica importa, pero no iguala todas las diferencias entre personas.', i: 'Exploración y práctica deliberada.',
      q: ['¿En qué consiste la práctica deliberada?', 'Mejorar un punto concreto con correcciones', 'Repetir lo fácil', 'Practicar sin mirar resultados'],
      b: ['Los intereses pueden desarrollarse con el tiempo.', true, 'Crecen al explorarlos.'] },
    { t: 'Propósito y apoyo',
      s: ['Ver cómo una tarea ayuda a otros puede darle sentido.', 'La esperanza consiste en creer que las propias acciones pueden influir.', 'Un mentor puede exigir y apoyar a la vez.', 'Un grupo constante también anima a continuar.', 'Las barreras económicas y sociales siguen existiendo.', 'Descansar y revisar metas evita el desgaste.', 'La resistencia no debe usarse para justificar malas condiciones.'],
      g: [['mentor', 'Persona con experiencia que orienta.', 'Su mentor revisó el proyecto.']],
      k: 'El sentido y la compañía ayudan a continuar.', m: 'Busca apoyo y conecta tu meta con algo que valga la pena.', c: 'Pedir aguante sin cambiar un entorno dañino es injusto.', i: 'Propósito, esperanza y mentoría.',
      q: ['¿Qué puede ayudar a perseverar?', 'Un mentor y un grupo', 'Aislarse siempre', 'No descansar nunca'],
      b: ['El apoyo de otros influye en la constancia.', true, 'Anima y orienta.'] }
  ]);

  add(info('poder-habitos', 'desarrollo', 'El poder de los hábitos', 'Charles Duhigg', '2012', '🔄', 'lime', 'Cómo se forman los hábitos y cómo ajustarlos.'), [
    { t: 'El bucle del hábito',
      s: ['Duhigg explica un hábito como un bucle de tres partes.', 'Primero aparece una señal.', 'Después viene una rutina.', 'Al final se recibe una recompensa.', 'Con la repetición, el cerebro empieza a anticiparla.', 'A esa expectativa se le llama anhelo.', 'Observar las tres partes ayuda a entender la conducta.'],
      g: [['recompensa', 'Beneficio que se obtiene tras una acción.', 'El descanso fue su recompensa.']],
      k: 'Señal, rutina y recompensa forman un hábito.', m: 'Anota qué ocurre antes y después de una costumbre.', c: 'No todos los hábitos se explican con un esquema tan simple.', i: 'Señal, rutina, recompensa y anhelo.',
      q: ['¿Qué viene después de la señal?', 'La rutina', 'El olvido', 'El examen'],
      b: ['El cerebro puede anticipar la recompensa.', true, 'Así se fortalece el hábito.'] },
    { t: 'Cambiar la rutina',
      s: ['Una estrategia es conservar la señal y la recompensa, pero cambiar la rutina.', 'Si buscas compañía al abrir redes, puedes llamar a un amigo.', 'Para descubrir la recompensa real, prueba varias alternativas.', 'Tener un plan para momentos difíciles ayuda.', 'El apoyo de otras personas refuerza el cambio.', 'Las recaídas pueden dar información.', 'Las adicciones requieren ayuda profesional.'],
      g: [['alternativas', 'Otras opciones posibles.', 'Probamos varias alternativas.']],
      k: 'Sustituye la acción y observa qué necesitabas.', m: 'Planea qué harás cuando aparezca la señal.', c: 'La fuerza de voluntad no basta en todos los casos.', i: 'Sustitución, plan y apoyo.',
      q: ['¿Qué se cambia en esta estrategia?', 'La rutina', 'La persona entera', 'La señal y todo el entorno siempre'],
      b: ['Una adicción se resuelve siempre solo con este método.', false, 'Puede necesitar tratamiento.'] },
    { t: 'Hábitos clave en equipos',
      s: ['Algunos hábitos provocan cambios en otras áreas.', 'Duhigg los llama hábitos clave.', 'Cuenta el caso de Paul O’Neill al frente de la empresa Alcoa.', 'Puso la seguridad de los trabajadores como prioridad.', 'Para lograrla hubo que mejorar la comunicación y los procesos.', 'Esos cambios acompañaron mejores resultados.', 'En la vida personal, dormir mejor puede tener un efecto parecido.'],
      g: [['procesos', 'Pasos ordenados para hacer algo.', 'Mejoraron los procesos de entrega.']],
      k: 'Un buen hábito puede arrastrar otros.', m: 'Elige un cambio que facilite varios más.', c: 'Un caso de éxito ilustra la idea, pero no demuestra que funcione siempre.', i: 'Hábito clave y seguridad.',
      q: ['¿Qué priorizó O’Neill?', 'La seguridad de los trabajadores', 'La publicidad', 'Las reuniones'],
      b: ['Un hábito clave puede influir en otras áreas.', true, 'Desencadena otros cambios.'] }
  ]);

  add(info('esencialismo', 'desarrollo', 'Esencialismo', 'Greg McKeown', '2014', '⚪', 'stone', 'Hacer menos, pero mejor.'), [
    { t: 'Elegir',
      s: ['El esencialismo propone buscar menos cosas, pero mejores.', 'No todo tiene la misma importancia.', 'Si no decides tus prioridades, otras personas lo harán por ti.', 'Elegir implica aceptar renuncias.', 'Una pregunta útil es qué aporte importa más ahora.', 'Tener tiempo para pensar ayuda a responderla.', 'La meta no es hacer menos por pereza.'],
      g: [['renuncias', 'Cosas que se dejan para lograr otras.', 'Toda elección trae renuncias.']],
      k: 'Escoge lo que más importa.', m: 'Acepta que no puedes hacerlo todo.', c: 'Elegir libremente es más fácil para quien tiene más seguridad económica.', i: 'Prioridad y renuncia.',
      q: ['¿Qué propone el esencialismo?', 'Menos pero mejor', 'Aceptar todo', 'Trabajar sin parar'],
      b: ['Todas las tareas valen lo mismo.', false, 'Algunas aportan mucho más.'] },
    { t: 'Decir que no',
      s: ['Un sí rápido puede ocupar semanas.', 'Antes de aceptar, conviene revisar lo que habrá que dejar.', 'McKeown sugiere que, si no es un sí claro, probablemente sea un no.', 'Se puede negar una petición con respeto.', 'Ofrecer otra fecha es una opción cuando tiene sentido.', 'Los límites protegen los compromisos ya aceptados.', 'También conviene soltar proyectos que ya no sirven.'],
      g: [['límites', 'Marcas de lo que se acepta y lo que no.', 'Puso límites a las llamadas.']],
      k: 'Un no amable protege tu tiempo.', m: 'Piensa antes de comprometerte.', c: 'La regla del sí claro no aplica a todas las obligaciones.', i: 'Límites y compromisos.',
      q: ['¿Qué revisar antes de aceptar?', 'Qué habrá que dejar', 'Quién más aceptó', 'Si suena importante'],
      b: ['Decir que no exige ser grosero.', false, 'Se puede hacer con respeto.'] },
    { t: 'Hacerlo fácil',
      s: ['Después de elegir, hay que facilitar la ejecución.', 'Quitar obstáculos ayuda más que exigir heroísmo.', 'Dejar un margen de tiempo prepara para retrasos.', 'Los avances pequeños mantienen el impulso.', 'Las rutinas reducen decisiones repetidas.', 'Dormir bien protege el juicio.', 'Revisar cada semana permite corregir el rumbo.'],
      g: [['obstáculos', 'Cosas que dificultan avanzar.', 'Quitamos los obstáculos del camino.']],
      k: 'Prepara el camino para lo importante.', m: 'Deja margen, descansa y avanza poco a poco.', c: 'Simplificar no evita los imprevistos; ayuda a resistirlos.', i: 'Margen, rutina y descanso.',
      q: ['¿Para qué sirve el margen de tiempo?', 'Para absorber retrasos', 'Para añadir más tareas', 'Para dormir menos'],
      b: ['El sueño influye en la capacidad de decidir.', true, 'El cansancio afecta el juicio.'] }
  ]);

  add(info('inteligencia-emocional', 'comunicacion', 'Inteligencia emocional', 'Daniel Goleman', '1995', '💚', 'emerald', 'Reconocer emociones y relacionarse mejor.'), [
    { t: 'Conocerte',
      s: ['La autoconciencia consiste en notar lo que sientes.', 'Nombrar una emoción ayuda a entenderla.', 'No es igual estar frustrado que tener miedo.', 'El cuerpo puede dar señales, como tensión o calor.', 'Las emociones aportan información.', 'Sentir enojo no obliga a actuar con agresión.', 'Entre sentir y responder puede haber una pausa.'],
      g: [['autoconciencia', 'Capacidad de notar lo que uno siente y hace.', 'La autoconciencia le ayudó a pedir un descanso.']],
      k: 'Ponle nombre a lo que sientes.', m: 'Observa la emoción antes de reaccionar.', c: 'Entender emociones ayuda, pero no reemplaza atención profesional cuando el malestar es intenso.', i: 'Autoconciencia y pausa.',
      q: ['¿Qué es la autoconciencia?', 'Notar lo que uno siente', 'Ocultar todo', 'Ganar discusiones'],
      b: ['Sentir enojo obliga a gritar.', false, 'La respuesta se puede elegir.'] },
    { t: 'Regularte y motivarte',
      s: ['Regularse no significa esconder las emociones.', 'Significa responder de una forma que no empeore la situación.', 'Respirar, salir un momento o pedir tiempo pueden ayudar.', 'La motivación permite seguir una meta que importa.', 'Dividirla en pasos la hace manejable.', 'Tratarse con dureza no siempre mejora el rendimiento.', 'Buscar apoyo es una decisión sensata.'],
      g: [['motivación', 'Impulso para actuar hacia una meta.', 'Su motivación era graduarse.']],
      k: 'Cálmate antes de actuar y avanza por pasos.', m: 'Prepara una forma de hacer pausa.', c: 'Controlar emociones no debe usarse para aguantar abusos.', i: 'Autorregulación y motivación.',
      q: ['¿Qué significa regularse?', 'Responder sin empeorar las cosas', 'No sentir nada', 'Complacer a todos'],
      b: ['Pedir apoyo puede formar parte de cuidarse.', true, 'No hay que resolver todo a solas.'] },
    { t: 'Empatía y relaciones',
      s: ['La empatía es intentar comprender lo que vive otra persona.', 'No obliga a estar de acuerdo.', 'Escuchar sin interrumpir aporta pistas.', 'Preguntar evita adivinar.', 'Las habilidades sociales permiten pedir, negociar y reparar.', 'Hablar de una conducta concreta es mejor que atacar a la persona.', 'La confianza crece con respeto repetido.'],
      g: [['empatía', 'Capacidad de comprender al otro.', 'Mostró empatía al escuchar.']],
      k: 'Escucha para comprender.', m: 'Pregunta y habla de hechos concretos.', c: 'El libro dio mucho peso a la inteligencia emocional frente al coeficiente intelectual; esas comparaciones son discutidas.', i: 'Empatía y habilidades sociales.',
      q: ['¿La empatía obliga a estar de acuerdo?', 'No, permite comprender', 'Sí, siempre', 'Solo con amigos'],
      b: ['Criticar una conducta concreta es mejor que insultar.', true, 'Deja espacio para cambiar.'] }
  ]);

  add(info('sapiens', 'clasicos', 'Sapiens: de animales a dioses', 'Yuval Noah Harari', '2011', '🌍', 'amber', 'Un recorrido por grandes cambios de la historia humana.'), [
    { t: 'Cooperar con relatos',
      s: ['Harari narra la historia de nuestra especie, el Homo sapiens.', 'Propone que hubo una revolución cognitiva hace unos setenta mil años.', 'El lenguaje permitió hablar de cosas que no estaban presentes.', 'También de ideas compartidas, como leyes, naciones o dinero.', 'Esas ideas permiten cooperar a muchos desconocidos.', 'Que dependan de acuerdos humanos no significa que carezcan de efectos.', 'El momento y las causas de esos cambios se siguen debatiendo.'],
      g: [['especie', 'Grupo de seres vivos del mismo tipo.', 'El ser humano es una especie.']],
      k: 'Las ideas compartidas permiten trabajar en grandes grupos.', m: 'El dinero y las leyes funcionan porque muchos confían en ellos.', c: 'Arqueólogos discuten la idea de un salto repentino en la mente humana.', i: 'Lenguaje, relatos y cooperación.',
      q: ['¿Qué permite cooperar a muchos desconocidos?', 'Las ideas compartidas', 'El tamaño del cuerpo', 'La suerte'],
      b: ['Los acuerdos como el dinero no producen efectos reales.', false, 'Organizan la vida de millones.'] },
    { t: 'La agricultura',
      s: ['Hace unos diez mil años, algunas comunidades comenzaron a cultivar y criar animales.', 'Esto permitió alimentar a más personas.', 'También trajo asentamientos, propiedades y jerarquías.', 'Harari sostiene que muchos individuos pasaron a trabajar más y comer con menos variedad.', 'Por eso la llama un gran fraude.', 'Es una interpretación polémica.', 'El proceso fue distinto según la región.'],
      g: [['jerarquías', 'Órdenes en los que unos tienen más poder.', 'Las ciudades crearon jerarquías.']],
      k: 'Cultivar cambió la forma de vivir.', m: 'Un avance para el grupo puede tener costos para muchas personas.', c: 'Numerosos especialistas consideran que la tesis del fraude simplifica demasiado.', i: 'Cultivo, población y desigualdad.',
      q: ['¿Qué permitió la agricultura?', 'Alimentar a más personas', 'Eliminar la desigualdad', 'Vivir sin trabajar'],
      b: ['La agricultura surgió igual en todas partes al mismo tiempo.', false, 'Hubo procesos distintos.'] },
    { t: 'Ciencia y futuro',
      s: ['La revolución científica comenzó hace unos quinientos años según el relato del libro.', 'Admitir la ignorancia impulsó nuevas preguntas.', 'La investigación se unió al poder político y al dinero.', 'Trajo avances médicos y también armas y daños ambientales.', 'Más poder no garantiza más bienestar.', 'Harari invita a pensar qué queremos hacer con la tecnología.', 'Esa decisión requiere ética y participación.'],
      g: [['ignorancia', 'Falta de conocimiento.', 'Reconocer la ignorancia abre preguntas.']],
      k: 'La ciencia nos dio mucho poder.', m: 'Pregunta para qué y para quién sirve un avance.', c: 'La historia tiene muchos matices que un resumen tan amplio deja fuera.', i: 'Ciencia, poder y responsabilidad.',
      q: ['¿Qué impulsó nuevas preguntas?', 'Admitir la ignorancia', 'Creer saberlo todo', 'Dejar de observar'],
      b: ['Más tecnología garantiza más felicidad.', false, 'Depende de cómo se use.'] }
  ]);

  add(info('arte-guerra', 'clasicos', 'El arte de la guerra', 'Sun Tzu', 'Antigüedad', '⚔️', 'red', 'Estrategia clásica aplicada a decidir y negociar.'), [
    { t: 'Prepararse',
      s: ['Este tratado chino antiguo estudia cómo dirigir en un conflicto.', 'Insiste en evaluar la situación antes de actuar.', 'Importan el terreno, el momento, el mando y la organización.', 'También conocer las fortalezas y debilidades propias.', 'Y entender al adversario.', 'En un proyecto, esto equivale a estudiar el contexto.', 'La preparación reduce sorpresas, pero no las elimina.'],
      g: [['adversario', 'Quien está en el lado contrario.', 'Estudió a su adversario en ajedrez.']],
      k: 'Antes de actuar, conoce la situación.', m: 'Revisa lo que sabes de ti y de los demás.', c: 'Es un texto militar: trasladarlo a la vida diaria exige cuidado.', i: 'Evaluación, terreno y conocimiento.',
      q: ['¿Qué recomienda antes de actuar?', 'Evaluar la situación', 'Atacar sin mirar', 'Confiar en la suerte'],
      b: ['Conocer las propias debilidades es útil.', true, 'Permite prepararse.'] },
    { t: 'Ganar sin pelear',
      s: ['Sun Tzu considera superior lograr el objetivo sin combatir.', 'Un conflicto largo agota recursos.', 'A veces conviene negociar o cambiar la posición.', 'También elegir qué batallas evitar.', 'En un equipo, aclarar intereses puede prevenir una disputa.', 'El objetivo importa más que demostrar fuerza.', 'Ceder en un detalle puede proteger lo esencial.'],
      g: [['negociar', 'Conversar para llegar a un acuerdo.', 'Decidieron negociar el horario.']],
      k: 'La mejor victoria evita el daño.', m: 'Busca el objetivo sin pelear de más.', c: 'Negociar no significa aceptar abusos.', i: 'Economía de recursos y acuerdo.',
      q: ['¿Cuál es la victoria superior?', 'La que se logra sin combatir', 'La más larga', 'La más ruidosa'],
      b: ['Los conflictos largos consumen recursos.', true, 'Desgastan a quienes participan.'] },
    { t: 'Adaptarse',
      s: ['El tratado compara la buena estrategia con el agua.', 'El agua cambia de forma según el terreno.', 'Del mismo modo, un plan debe responder a las circunstancias.', 'Aferrarse a una táctica vieja puede ser peligroso.', 'Adaptarse no significa olvidar el objetivo.', 'Observar señales permite ajustar a tiempo.', 'El buen mando también cuida a su gente.'],
      g: [['táctica', 'Forma concreta de actuar.', 'Cambió de táctica en el partido.']],
      k: 'Cambia la forma sin perder la meta.', m: 'Revisa tu plan cuando cambien las condiciones.', c: 'El engaño militar que describe el texto no es una guía ética para relaciones o negocios.', i: 'Flexibilidad y liderazgo.',
      q: ['¿Con qué se compara la buena estrategia?', 'Con el agua', 'Con una roca', 'Con un reloj'],
      b: ['Un plan nunca debe cambiar.', false, 'Debe adaptarse.'] }
  ]);

  add(info('meditaciones', 'clasicos', 'Meditaciones', 'Marco Aurelio', 'Siglo II', '🏛️', 'slate', 'Ideas estoicas sobre calma, deber y carácter.'), [
    { t: 'Lo que depende de ti',
      s: ['Marco Aurelio fue emperador de Roma y escribió notas para sí mismo.', 'Pertenecía a la tradición filosófica del estoicismo.', 'Una idea central es distinguir lo que depende de nosotros.', 'No controlamos todo lo que ocurre.', 'Sí podemos trabajar en nuestros juicios y actos.', 'Esto no significa que nada nos duela.', 'Significa responder con la mayor claridad posible.'],
      g: [['estoicismo', 'Filosofía que cultiva la virtud y la serenidad.', 'El estoicismo invita a actuar con calma.']],
      k: 'Cuida tu respuesta ante lo que no controlas.', m: 'Separa lo que puedes cambiar de lo que no.', c: 'Aceptar no debe convertirse en resignarse ante injusticias que sí se pueden corregir.', i: 'Control, juicio y acción.',
      q: ['¿Qué podemos trabajar según el estoicismo?', 'Nuestros juicios y actos', 'El clima', 'La opinión de todos'],
      b: ['El estoicismo exige no sentir nada.', false, 'Busca responder con claridad.'] },
    { t: 'El tiempo es limitado',
      s: ['Las notas recuerdan que la vida es breve.', 'La idea sirve para atender el presente.', 'Posponer siempre lo importante tiene un costo.', 'También relativiza la fama y los elogios.', 'Ambos pasan y cambian.', 'Lo valioso es actuar bien en la tarea actual.', 'La calma nace en parte de no querer controlar el pasado.'],
      g: [['elogios', 'Palabras que alaban a alguien.', 'Recibió elogios por su trabajo.']],
      k: 'Aprovecha el presente y no dependas de aplausos.', m: 'Haz bien lo que hoy te corresponde.', c: 'Vivir el presente no excluye planear el futuro.', i: 'Presente y fama.',
      q: ['¿Qué relativizan las notas?', 'La fama y los elogios', 'La honestidad', 'El deber'],
      b: ['La brevedad de la vida puede ayudar a priorizar.', true, 'Recuerda lo importante.'] },
    { t: 'Servir y convivir',
      s: ['Marco Aurelio se recuerda que los seres humanos existen para cooperar.', 'Encontrará personas difíciles cada día.', 'Intenta entender su error sin dejar que dañe su carácter.', 'La justicia tiene un lugar central.', 'La mejor respuesta a una mala conducta es no imitarla.', 'Cumplir el deber requiere paciencia.', 'También requiere corregirse a uno mismo.'],
      g: [['carácter', 'Forma de ser y actuar de una persona.', 'Su carácter se ve en lo difícil.']],
      k: 'Trata a otros con justicia aunque sea difícil.', m: 'No respondas al daño copiando la conducta.', c: 'Fue un gobernante de un imperio con esclavitud; conviene leerlo en su contexto.', i: 'Cooperación, justicia y autocorrección.',
      q: ['¿Cuál es la mejor respuesta a una mala conducta?', 'No imitarla', 'Devolver el doble', 'Ignorar toda justicia'],
      b: ['Las notas valoran la cooperación.', true, 'La considera parte de la naturaleza humana.'] }
  ]);
})();
