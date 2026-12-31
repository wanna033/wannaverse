/* Guías originales de WannaVerse sobre libros de emprendimiento y negocios.
   Explican ideas con redacción y ejemplos propios; no reproducen los libros. */
(() => {
  'use strict';
  const catalog = window.WannaVerseCatalog || [];

  // Chapter: t título, s oraciones, g [palabra, significado, ejemplo], k resumen, m enseñanza,
  // c mirada crítica, i ideas clave, q [pregunta, correcta, falsa, falsa], b [afirmación, es verdadera, explicación]
  window.WannaAddGuide = (info, chapters) => {
    if (catalog.some(book => book.id === info.id)) return;
    catalog.push({
      ...info,
      badge: 'Guía de ideas',
      ageTag: 'Universitarios y emprendedores',
      chapters: chapters.map((ch, i) => ({
        id: info.id + '-' + (i + 1),
        stage: 1,
        stageTitle: 'Ideas clave',
        number: i + 1,
        title: ch.t,
        duration: '1 min',
        xp: i === chapters.length - 1 ? 80 : 50,
        sentences: ch.s,
        glossary: Object.fromEntries(ch.g.map(([word, meaning, example]) => [word, { meaning, example }])),
        guide: {
          kids: { summary: ch.k, meaning: ch.m, characters: ch.i },
          teens: { summary: ch.k, meaning: ch.c, characters: ch.i }
        },
        quiz: [
          { type: 'choice', question: ch.q[0], options: ch.q.slice(1), correct: 0, explanation: ch.m },
          { type: 'boolean', question: 'Verdadero o Falso: ' + ch.b[0], options: ['Verdadero', 'Falso'], correct: ch.b[1] ? 0 : 1, explanation: ch.b[2] }
        ]
      }))
    });
  };
  const add = window.WannaAddGuide;
  const info = (id, category, title, author, year, emoji, accent, description) =>
    ({ id, category, title, author, year, emoji, accent: 'from-' + accent + '-600 via-slate-700 to-slate-900', description });

  add(info('lean-startup', 'desarrollo', 'El método Lean Startup', 'Eric Ries', '2011', '🚀', 'indigo', 'Cómo probar una idea de negocio antes de gastarlo todo.'), [
    { t: 'Aprender antes de construir',
      s: ['Muchos proyectos fracasan porque crean algo que nadie necesitaba.', 'Este enfoque propone tratar cada idea de negocio como una hipótesis.', 'Antes de invertir meses, conviene preguntar qué tendría que ser cierto para que funcione.', 'Por ejemplo, quien quiere vender almuerzos en la universidad supone que habrá compradores a cierto precio.', 'Esa suposición se puede probar ofreciendo pocos platos durante una semana.', 'El objetivo inicial no es verse grande, sino conseguir información real.', 'Cada prueba debe responder una pregunta concreta.'],
      g: [['hipótesis', 'Suposición que todavía hay que comprobar.', 'Mi hipótesis es que comprarán el viernes.']],
      k: 'Una idea se prueba antes de apostarlo todo.', m: 'Escribe lo que supones y compruébalo con personas reales.', c: 'Una prueba pequeña reduce el riesgo, pero una muestra de amigos puede engañar.', i: 'Hipótesis, cliente y aprendizaje.',
      q: ['¿Qué conviene hacer antes de invertir mucho?', 'Probar las suposiciones', 'Alquilar un local grande', 'Imprimir miles de folletos'],
      b: ['Una idea de negocio debe tratarse como un hecho comprobado.', false, 'Es una hipótesis hasta que la evidencia la respalde.'] },
    { t: 'El producto mínimo viable',
      s: ['Un producto mínimo viable es la versión más sencilla que permite aprender algo valioso.', 'No significa entregar un trabajo descuidado.', 'Puede ser una página que explica el servicio y recibe pedidos.', 'También puede ser atender a mano a los primeros clientes antes de programar una aplicación.', 'Lo importante es observar qué hacen las personas y no solo lo que dicen.', 'Si alguien paga o vuelve, ofrece una señal más fuerte que un simple elogio.', 'Las funciones extra pueden esperar.'],
      g: [['viable', 'Que puede funcionar.', 'Buscamos una solución viable.']],
      k: 'Empieza con una versión pequeña que sirva para aprender.', m: 'La acción de un cliente enseña más que un cumplido.', c: 'Lo mínimo depende del sector: en salud o seguridad no se puede recortar la protección.', i: 'Versión sencilla y comportamiento real.',
      q: ['¿Para qué sirve un producto mínimo viable?', 'Para aprender con poco esfuerzo', 'Para impresionar con muchas funciones', 'Para evitar hablar con clientes'],
      b: ['Que alguien pague suele ser una señal más fuerte que un elogio.', true, 'Pagar implica un compromiso real.'] },
    { t: 'Medir y decidir',
      s: ['El ciclo central consiste en construir, medir y aprender.', 'Las cifras útiles ayudan a tomar una decisión.', 'El total de visitas puede crecer sin que el negocio mejore.', 'Suele ser más revelador saber cuántas personas regresan o compran.', 'Con esos datos, el equipo decide si persevera o cambia de rumbo.', 'A ese cambio de estrategia basado en lo aprendido se le llama pivote.', 'Cambiar a tiempo puede salvar recursos y ánimo.'],
      g: [['pivote', 'Cambio de estrategia que conserva lo aprendido.', 'Su pivote fue vender a empresas.']],
      k: 'Mide lo que ocurre y decide si sigues o ajustas.', m: 'Elige cifras que cambien tus decisiones.', c: 'Pivotar demasiado pronto también es un riesgo: define antes cuánto tiempo durará la prueba.', i: 'Construir, medir, aprender y pivotar.',
      q: ['¿Qué es un pivote?', 'Un cambio de estrategia con base en lo aprendido', 'Un préstamo urgente', 'Un anuncio más grande'],
      b: ['Muchas visitas garantizan que el negocio va bien.', false, 'Hay que mirar si las personas compran o regresan.'] }
  ]);

  add(info('cero-a-uno', 'desarrollo', 'De cero a uno', 'Peter Thiel', '2014', '1️⃣', 'violet', 'Crear algo distinto en lugar de copiar lo que ya existe.'), [
    { t: 'Crear algo nuevo',
      s: ['Copiar algo que funciona lleva de uno a muchos.', 'Inventar algo que no existía lleva de cero a uno.', 'La guía invita a preguntarse qué problema importante nadie está resolviendo bien.', 'La innovación no siempre necesita laboratorios enormes.', 'Puede surgir de una forma mucho mejor de hacer una tarea cotidiana.', 'Una pregunta útil es qué verdad ves que pocos comparten.', 'Responderla exige observar y comprobar, no solo llevar la contraria.'],
      g: [['innovación', 'Novedad que aporta valor.', 'La innovación ahorró horas de trabajo.']],
      k: 'Crear es distinto de copiar.', m: 'Busca un problema mal resuelto y piensa por cuenta propia.', c: 'Copiar y mejorar también genera valor; no todo negocio necesita ser revolucionario.', i: 'Innovación y pensamiento propio.',
      q: ['¿Qué significa ir de cero a uno?', 'Crear algo nuevo', 'Abrir otra tienda igual', 'Bajar los precios'],
      b: ['Innovar siempre exige un laboratorio enorme.', false, 'Puede nacer de mejorar mucho una tarea común.'] },
    { t: 'Competir menos, aportar más',
      s: ['Cuando muchas empresas venden lo mismo, suelen pelear solo por el precio.', 'Thiel defiende construir un producto tan distinto que sea difícil de reemplazar.', 'A esa posición dominante la llama monopolio creativo.', 'Recomienda empezar en un mercado pequeño que se pueda atender muy bien.', 'Después se crece hacia mercados cercanos.', 'Un servicio para estudiantes de una sola facultad puede ser un primer paso.', 'La ventaja debe venir de ofrecer algo realmente mejor.'],
      g: [['monopolio', 'Situación en la que una empresa domina una oferta.', 'Tenía casi un monopolio en ese nicho.']],
      k: 'Es mejor ser muy útil para pocos que uno más entre muchos.', m: 'Empieza en un nicho y ofrece una diferencia clara.', c: 'Los monopolios pueden perjudicar a consumidores; la ley pone límites y eso merece debate.', i: 'Nicho, diferencia y crecimiento gradual.',
      q: ['¿Por dónde recomienda empezar?', 'Por un mercado pequeño', 'Por todo el mundo a la vez', 'Por el mercado con más rivales'],
      b: ['Competir solo por precio suele reducir las ganancias.', true, 'Sin diferencia, el margen se estrecha.'] },
    { t: 'Plan, equipo y distribución',
      s: ['Un buen producto no se vende solo.', 'Hay que pensar desde el inicio cómo llegará a las personas.', 'A ese camino se le llama distribución.', 'El equipo fundador también importa, porque empezar mal cuesta corregir.', 'Conviene acordar pronto tareas, decisiones y participación de cada socio.', 'Además, un plan a largo plazo orienta mejor que improvisar siempre.', 'El plan se revisa cuando aparecen hechos nuevos.'],
      g: [['distribución', 'Forma en que un producto llega al cliente.', 'La distribución se hizo por tiendas de barrio.']],
      k: 'Se necesita producto, equipo y una forma de llegar al cliente.', m: 'Planifica las ventas y aclara acuerdos con tus socios.', c: 'Planear fuerte y experimentar no son opuestos: conviene combinar dirección y pruebas.', i: 'Distribución, socios y visión.',
      q: ['¿Qué es la distribución?', 'Cómo llega el producto al cliente', 'El color del logotipo', 'El sueldo del fundador'],
      b: ['Un buen producto siempre se vende solo.', false, 'Necesita una forma de llegar a quien lo quiere.'] }
  ]);

  add(info('porque', 'comunicacion', 'Empieza con el porqué', 'Simon Sinek', '2009', '🎯', 'amber', 'Liderar y comunicar desde un propósito claro.'), [
    { t: 'El círculo dorado',
      s: ['Sinek dibuja tres círculos: qué, cómo y porqué.', 'Casi todas las organizaciones saben qué venden.', 'Algunas saben explicar cómo lo hacen de forma especial.', 'Menos personas pueden decir con claridad por qué existen.', 'El porqué es un propósito o una creencia, no solo ganar dinero.', 'La propuesta es comunicar empezando por ese centro.', 'Una panadería podría comenzar hablando de reunir al barrio y después mostrar su pan.'],
      g: [['propósito', 'Razón que da sentido a una acción.', 'Su propósito es enseñar.']],
      k: 'Primero el motivo, luego la forma y el producto.', m: 'Explica para qué haces algo antes de describirlo.', c: 'Un propósito bonito no compensa un mal producto ni un precio fuera de alcance.', i: 'Porqué, cómo y qué.',
      q: ['¿Qué está en el centro del círculo dorado?', 'El porqué', 'El precio', 'La publicidad'],
      b: ['Para Sinek, ganar dinero es el porqué principal.', false, 'El dinero es un resultado; el porqué es un propósito.'] },
    { t: 'Confianza y coherencia',
      s: ['Las personas confían más cuando las palabras coinciden con los actos.', 'Un propósito se nota en las decisiones difíciles.', 'Si una marca dice cuidar, debe cuidar incluso cuando cuesta.', 'Los equipos también trabajan mejor cuando entienden para qué aportan.', 'Contratar a quienes comparten valores puede fortalecer esa confianza.', 'La coherencia se construye con hechos repetidos.', 'Un lema sin conducta que lo respalde pierde fuerza.'],
      g: [['coherencia', 'Acuerdo entre lo que se dice y se hace.', 'Admiro su coherencia.']],
      k: 'Lo que haces debe parecerse a lo que dices.', m: 'La confianza nace de actos coherentes.', c: 'Buscar gente con los mismos valores no debe convertirse en excluir ideas diferentes.', i: 'Confianza, equipo y valores.',
      q: ['¿Cómo se demuestra un propósito?', 'Con decisiones coherentes', 'Con un lema más largo', 'Con un logotipo nuevo'],
      b: ['Un lema basta para generar confianza.', false, 'Hacen falta hechos.'] },
    { t: 'No perder el rumbo',
      s: ['Al crecer, una organización puede concentrarse solo en números.', 'Entonces el motivo inicial se vuelve borroso.', 'Escribirlo en una frase sencilla ayuda a recordar el rumbo.', 'También ayuda preguntar si cada proyecto nuevo se relaciona con él.', 'Un grupo estudiantil puede usar esa pregunta para elegir actividades.', 'Los resultados importan, porque muestran si el propósito avanza.', 'El reto es mirar las cifras sin olvidar a las personas.'],
      g: [['rumbo', 'Dirección que se sigue.', 'El equipo recuperó el rumbo.']],
      k: 'Crecer sin olvidar el motivo.', m: 'Usa tu porqué para decidir qué hacer y qué no.', c: 'El propósito también puede cambiar; conviene revisarlo con honestidad.', i: 'Crecimiento, enfoque y resultados.',
      q: ['¿Qué pregunta ayuda a mantener el rumbo?', '¿Este proyecto se relaciona con nuestro porqué?', '¿Quién grita más fuerte?', '¿Qué está de moda hoy?'],
      b: ['Las cifras no importan si hay propósito.', false, 'Sirven para saber si se avanza.'] }
  ]);

  add(info('psicologia-dinero', 'finanzas', 'La psicología del dinero', 'Morgan Housel', '2020', '🧠', 'emerald', 'Por qué el comportamiento pesa tanto como los cálculos.'), [
    { t: 'Cada quien ve el dinero distinto',
      s: ['Las decisiones con dinero no se toman en una hoja de cálculo perfecta.', 'Influyen la familia, la época y las experiencias de cada persona.', 'Alguien que vivió una crisis puede temer más el riesgo.', 'Entender eso permite juzgar menos y observar mejor.', 'La suerte y el riesgo también afectan los resultados.', 'Por eso un éxito aislado no siempre se puede copiar.', 'Es más útil buscar patrones que imitar a una sola persona.'],
      g: [['riesgo', 'Posibilidad de que algo salga mal.', 'Toda inversión tiene algún riesgo.']],
      k: 'Nuestra historia cambia cómo usamos el dinero.', m: 'Conoce tus miedos y no confundas suerte con habilidad.', c: 'El comportamiento importa, pero los ingresos y las oportunidades desiguales también.', i: 'Experiencia, suerte y riesgo.',
      q: ['¿Por qué no basta copiar a alguien exitoso?', 'Porque la suerte y el contexto influyen', 'Porque el éxito no existe', 'Porque siempre hizo trampa'],
      b: ['Las experiencias personales influyen en las decisiones de dinero.', true, 'Moldean lo que cada uno considera prudente.'] },
    { t: 'El tiempo y el interés compuesto',
      s: ['El interés compuesto ocurre cuando las ganancias también generan ganancias.', 'Al principio el avance parece pequeño.', 'Con muchos años, la diferencia puede ser enorme.', 'Por eso permanecer suele importar tanto como acertar.', 'Housel recuerda que buena parte de la fortuna de Warren Buffett llegó después de sus sesenta años.', 'Sobrevivir a los malos momentos permite que el tiempo actúe.', 'La paciencia no elimina el riesgo de perder.'],
      g: [['compuesto', 'Que se calcula también sobre las ganancias anteriores.', 'El interés compuesto crece con los años.']],
      k: 'El dinero invertido durante mucho tiempo puede multiplicarse.', m: 'Empieza cuando puedas y evita decisiones que te saquen del juego.', c: 'Ninguna inversión garantiza rendimiento; antes conviene tener un colchón y pagar deudas caras.', i: 'Tiempo, constancia y supervivencia.',
      q: ['¿Qué permite el interés compuesto?', 'Ganar también sobre ganancias anteriores', 'Eliminar todo riesgo', 'Hacerse rico en una semana'],
      b: ['El tiempo es un factor importante al invertir.', true, 'Amplifica el efecto compuesto.'] },
    { t: 'Margen de error y libertad',
      s: ['La riqueza que no se ve es dinero que no se gastó.', 'Ahorrar da opciones cuando algo cambia.', 'Un margen de error es un colchón para lo inesperado.', 'Puede evitar que un imprevisto obligue a endeudarse.', 'Para Housel, controlar el propio tiempo es uno de los mayores beneficios del dinero.', 'También conviene definir cuánto es suficiente.', 'Sin ese límite, la comparación puede empujar a riesgos innecesarios.'],
      g: [['margen', 'Espacio de reserva por si algo falla.', 'Dejé un margen para imprevistos.']],
      k: 'Guardar una parte da tranquilidad y libertad.', m: 'Ten reserva y decide qué es suficiente para ti.', c: 'Ahorrar es muy difícil con ingresos bajos; la meta debe ser realista.', i: 'Ahorro, libertad y suficiencia.',
      q: ['¿Para qué sirve un margen de error?', 'Para resistir imprevistos', 'Para gastar más', 'Para presumir'],
      b: ['Gastar mucho demuestra siempre riqueza.', false, 'El gasto visible no muestra cuánto se conserva.'] }
  ]);

  add(info('babilonia', 'finanzas', 'El hombre más rico de Babilonia', 'George S. Clason', '1926', '🏺', 'yellow', 'Principios de ahorro contados mediante parábolas antiguas.'), [
    { t: 'Págate primero',
      s: ['Arkad es un escriba que desea dejar de vivir sin dinero.', 'Un prestamista le enseña a conservar una parte de todo lo que gana.', 'La regla propuesta es apartar al menos una de cada diez monedas.', 'Esa parte se separa antes de gastar en caprichos.', 'Después, Arkad aprende a vivir con lo que queda.', 'El hábito vale incluso cuando la cantidad es modesta.', 'Lo que se guarda forma la primera semilla de un patrimonio.'],
      g: [['patrimonio', 'Conjunto de bienes de una persona.', 'Construyó su patrimonio poco a poco.']],
      k: 'Guarda una parte antes de gastar.', m: 'Convierte el ahorro en el primer paso cada vez que recibas dinero.', c: 'El diez por ciento es una guía; con deudas o ingresos muy bajos puede requerir ajustes.', i: 'Ahorro primero y constancia.',
      q: ['¿Qué parte mínima se sugiere guardar?', 'Una de cada diez monedas', 'Todo el sueldo', 'Solo lo que sobre'],
      b: ['El ahorro se hace después de los caprichos.', false, 'Se aparta primero.'] },
    { t: 'Haz trabajar lo ahorrado',
      s: ['Guardar es el comienzo, pero también importa cómo se usa el ahorro.', 'Las parábolas aconsejan buscar consejo de personas que conozcan el oficio.', 'Arkad pierde dinero cuando confía una compra de joyas a un fabricante de ladrillos.', 'El error le enseña que la buena voluntad no sustituye al conocimiento.', 'Más tarde busca negocios donde el capital pueda producir ganancias.', 'Proteger el dinero es tan importante como hacerlo crecer.', 'Las promesas de ganancias exageradas merecen desconfianza.'],
      g: [['capital', 'Dinero o bienes que se usan para producir más.', 'Reunió capital para su taller.']],
      k: 'Aprende antes de arriesgar tus ahorros.', m: 'Pide consejo a quien sepa y desconfía de lo demasiado bueno.', c: 'Un experto también puede tener intereses propios; conviene preguntar cómo gana dinero.', i: 'Consejo, protección e inversión.',
      q: ['¿Qué error cometió Arkad?', 'Confiar en alguien que no conocía el tema', 'Ahorrar demasiado', 'Trabajar de escriba'],
      b: ['Proteger el ahorro forma parte de las enseñanzas.', true, 'Perder el capital frena todo avance.'] },
    { t: 'Aumenta tu capacidad',
      s: ['La última lección es mejorar la habilidad para ganar.', 'Aprender un oficio mejor abre oportunidades.', 'Cumplir los compromisos fortalece la reputación.', 'También se aconseja pagar las deudas con un plan.', 'La historia presenta la suerte como algo que favorece a quien actúa.', 'Posponer una decisión puede hacer perder una oportunidad.', 'La riqueza se describe como fruto de aprendizaje y práctica.'],
      g: [['reputación', 'Opinión que otros tienen de alguien.', 'Tiene reputación de cumplir.']],
      k: 'Aprender y cumplir ayuda a ganar más.', m: 'Invierte en tus habilidades y paga tus deudas con orden.', c: 'El esfuerzo ayuda, pero no explica por sí solo la pobreza de nadie.', i: 'Habilidad, deudas y oportunidad.',
      q: ['¿Cómo se puede aumentar la capacidad de ganar?', 'Aprendiendo y mejorando el oficio', 'Esperando sin actuar', 'Pidiendo más préstamos'],
      b: ['Cumplir compromisos ayuda a la reputación.', true, 'Genera confianza.'] }
  ]);

  add(info('semana-4-horas', 'desarrollo', 'La semana laboral de 4 horas', 'Tim Ferriss', '2007', '⏱️', 'cyan', 'Cuestionar el trabajo por inercia y ganar control del tiempo.'), [
    { t: 'Definir lo que quieres',
      s: ['Ferriss cuestiona la idea de dejar toda la vida interesante para la jubilación.', 'Propone imaginar qué harías si tuvieras más control de tu tiempo.', 'Las metas vagas se convierten en planes con fecha y costo.', 'También sugiere escribir los miedos que frenan un cambio.', 'Para cada miedo se piensa cómo prevenirlo o reparar el daño.', 'Así el riesgo se ve con más claridad.', 'El título es una provocación y no una promesa garantizada.'],
      g: [['jubilación', 'Etapa en la que se deja de trabajar.', 'Ahorra para su jubilación.']],
      k: 'Piensa qué vida quieres y qué te frena.', m: 'Pon nombre a tus miedos y prepara un plan.', c: 'No todos pueden negociar sus horarios; el punto de partida importa.', i: 'Metas, miedos y decisiones.',
      q: ['¿Qué se hace con los miedos?', 'Escribirlos y planear cómo manejarlos', 'Ignorarlos', 'Esperar la jubilación'],
      b: ['El libro garantiza que cualquiera trabajará cuatro horas.', false, 'El título no es una garantía.'] },
    { t: 'Eliminar antes de optimizar',
      s: ['El principio ochenta veinte dice que pocas causas suelen producir gran parte de los resultados.', 'No es una ley exacta, sino una pista para observar.', 'Conviene identificar las tareas que de verdad aportan.', 'También las interrupciones que consumen la jornada.', 'La ley de Parkinson advierte que el trabajo tiende a llenar el tiempo disponible.', 'Un plazo corto y realista ayuda a concentrarse.', 'Hacer menos cosas puede mejorar las importantes.'],
      g: [['interrupciones', 'Cortes que detienen una actividad.', 'Las interrupciones me hacen perder el hilo.']],
      k: 'Quita lo que no aporta.', m: 'Elige las tareas importantes y ponles un plazo.', c: 'Algunas tareas poco rentables son necesarias para cuidar relaciones y calidad.', i: 'Ochenta veinte y ley de Parkinson.',
      q: ['¿Qué advierte la ley de Parkinson?', 'El trabajo llena el tiempo disponible', 'Todo esfuerzo vale igual', 'Las reuniones siempre ayudan'],
      b: ['La proporción ochenta veinte se cumple exactamente en todo.', false, 'Es una orientación.'] },
    { t: 'Sistemas que no dependan de ti',
      s: ['Después de eliminar, Ferriss propone automatizar o delegar.', 'Automatizar es usar sistemas para tareas repetidas.', 'Delegar es confiar una tarea a otra persona con instrucciones claras.', 'Antes hay que simplificar, para no repetir un proceso inútil.', 'También plantea acordar trabajo flexible cuando sea posible.', 'Probar cambios pequeños ayuda a demostrar resultados.', 'La responsabilidad sobre la calidad y los datos no desaparece.'],
      g: [['delegar', 'Encargar una tarea a otra persona.', 'Aprendí a delegar en mi equipo.']],
      k: 'Usa sistemas y ayuda para lo repetitivo.', m: 'Simplifica primero y luego delega con instrucciones claras.', c: 'Delegar barato puede implicar trato injusto; la persona que ayuda merece buenas condiciones.', i: 'Automatización, delegación y flexibilidad.',
      q: ['¿Qué conviene hacer antes de automatizar?', 'Simplificar el proceso', 'Añadir más pasos', 'Despedir al equipo'],
      b: ['Al delegar se pierde toda responsabilidad.', false, 'Sigue siendo necesario cuidar la calidad y los datos.'] }
  ]);

  add(info('mente-millonaria', 'finanzas', 'Los secretos de la mente millonaria', 'T. Harv Eker', '2005', '💭', 'rose', 'Revisar las creencias aprendidas sobre el dinero.'), [
    { t: 'Tu patrón del dinero',
      s: ['Eker sostiene que cada persona aprende un patrón sobre el dinero.', 'Ese patrón se forma con frases, ejemplos y experiencias de la infancia.', 'Alguien pudo oír muchas veces que ahorrar es imposible.', 'La creencia puede influir en lo que intenta o evita.', 'El primer paso es reconocerla.', 'Después se compara con hechos actuales.', 'Cambiar una idea no sirve sin cambiar también acciones.'],
      g: [['creencia', 'Idea que alguien da por cierta.', 'Revisó una creencia antigua.']],
      k: 'Lo que aprendimos de niños influye en cómo usamos el dinero.', m: 'Observa tus frases sobre el dinero y ponlas a prueba.', c: 'El libro da poco peso a las condiciones sociales y sus afirmaciones no son evidencia científica sólida.', i: 'Creencias, ejemplo familiar y hábitos.',
      q: ['¿Cómo se forma el patrón del dinero?', 'Con mensajes y experiencias', 'Con la suerte del día', 'Con el signo zodiacal'],
      b: ['Basta pensar en positivo para tener dinero.', false, 'Hacen falta acciones y también influyen las circunstancias.'] },
    { t: 'Responsabilidad y aprendizaje',
      s: ['La guía anima a ocuparse de lo que sí depende de uno.', 'Quejarse sin actuar deja el problema igual.', 'Una meta concreta permite decidir el siguiente paso.', 'Aprender habilidades puede ampliar los ingresos.', 'Admirar un logro ajeno ayuda más que despreciarlo automáticamente.', 'También conviene preguntar cómo se consiguió.', 'No toda fortuna nace de conductas dignas de imitar.'],
      g: [['ingresos', 'Dinero que se recibe.', 'Sus ingresos aumentaron.']],
      k: 'Actúa en lo que está en tus manos y sigue aprendiendo.', m: 'Cambia la queja por un paso concreto.', c: 'Tomar responsabilidad no significa culparse por todo.', i: 'Metas, habilidades y actitud.',
      q: ['¿Qué propone en lugar de quejarse?', 'Dar un paso concreto', 'Envidiar en silencio', 'Rendirse'],
      b: ['Toda persona rica es un ejemplo a seguir.', false, 'Importa cómo consiguió su riqueza.'] },
    { t: 'Repartir con intención',
      s: ['Una práctica conocida del libro es dividir el dinero en frascos o cuentas.', 'Cada parte tiene un propósito.', 'Se destina una para gastos necesarios.', 'Otras sirven para libertad financiera, educación, ahorro de largo plazo, disfrute y donación.', 'Los porcentajes sugeridos pueden adaptarse.', 'Lo útil es decidir antes de gastar.', 'Revisar el reparto cada mes muestra qué se puede mejorar.'],
      g: [['donación', 'Ayuda que se entrega sin cobrar.', 'Hizo una donación de libros.']],
      k: 'Separa el dinero según para qué lo quieres.', m: 'Dale un propósito a cada parte antes de gastarla.', c: 'Si los gastos básicos ocupan casi todo, empieza con montos pequeños y prioriza deudas caras.', i: 'Presupuesto por categorías.',
      q: ['¿Para qué sirven los frascos?', 'Para dar un propósito a cada parte del dinero', 'Para esconderlo de la familia', 'Para gastarlo más rápido'],
      b: ['El disfrute puede tener su propia parte del presupuesto.', true, 'Es una de las categorías.'] }
  ]);

  add(info('vaca-purpura', 'comunicacion', 'La vaca púrpura', 'Seth Godin', '2003', '🐄', 'purple', 'Ofrecer algo tan notable que las personas quieran contarlo.'), [
    { t: 'Ser notable',
      s: ['Ver muchas vacas iguales deja de llamar la atención.', 'Una vaca púrpura sería imposible de ignorar.', 'Godin usa esa imagen para hablar de productos notables.', 'Notable significa que merece un comentario.', 'La diferencia debe estar en la experiencia y no solo en el anuncio.', 'Un servicio puede destacar por resolver una molestia que otros aceptan.', 'Ser raro sin ser útil no basta.'],
      g: [['notable', 'Digno de ser comentado.', 'Fue un detalle notable.']],
      k: 'Lo diferente y útil se recuerda.', m: 'Diseña la diferencia dentro del producto.', c: 'Destacar por escándalo puede atraer miradas y destruir confianza.', i: 'Diferencia y utilidad.',
      q: ['¿Qué significa que algo sea notable?', 'Que merece comentarse', 'Que es muy caro', 'Que tiene mucho anuncio'],
      b: ['Ser extraño garantiza el éxito.', false, 'También debe ser útil.'] },
    { t: 'Empezar por los entusiastas',
      s: ['No todas las personas adoptan una novedad al mismo tiempo.', 'Los entusiastas disfrutan probarla primero.', 'Si les resulta valiosa, pueden recomendarla.', 'Por eso conviene diseñar para un grupo concreto.', 'Querer agradar a todos suele producir algo sin carácter.', 'Facilitar que compartan la experiencia ayuda a difundirla.', 'Escuchar sus quejas también permite mejorar.'],
      g: [['entusiastas', 'Personas muy interesadas en algo.', 'Los entusiastas probaron la aplicación.']],
      k: 'Primero gana a quienes más interés tienen.', m: 'Elige un público concreto y facilita la recomendación.', c: 'Los primeros usuarios pueden no parecerse al público amplio.', i: 'Público, recomendación y difusión.',
      q: ['¿A quién conviene dirigirse al inicio?', 'A un grupo concreto interesado', 'A todos por igual', 'Solo a la competencia'],
      b: ['Intentar agradar a todos puede borrar la diferencia.', true, 'La propuesta se vuelve genérica.'] },
    { t: 'Arriesgar con cabeza',
      s: ['Copiar siempre parece seguro, pero puede volver invisible a un proyecto.', 'Probar una diferencia implica aceptar críticas.', 'Una prueba pequeña permite aprender sin apostar todo.', 'Se puede cambiar el empaque, el horario o la forma de atender.', 'Luego se observa si las personas lo comentan y regresan.', 'Lo notable hoy puede ser común mañana.', 'La innovación necesita continuidad.'],
      g: [['críticas', 'Opiniones que señalan fallos.', 'Aprendimos de las críticas.']],
      k: 'Atrévete con pruebas pequeñas.', m: 'Ensaya una diferencia y mide la respuesta.', c: 'No todo cambio vale la pena; hay que cuidar lo que los clientes ya valoran.', i: 'Experimentos e innovación continua.',
      q: ['¿Cómo arriesgar con prudencia?', 'Con pruebas pequeñas', 'Gastando todo de una vez', 'Copiando exactamente'],
      b: ['Algo notable lo seguirá siendo para siempre.', false, 'Con el tiempo se vuelve común.'] }
  ]);

  add(info('reinicia', 'desarrollo', 'Reinicia (Rework)', 'Jason Fried y David Heinemeier Hansson', '2010', '🔁', 'sky', 'Construir un negocio sencillo sin costumbres innecesarias.'), [
    { t: 'Empieza con lo que tienes',
      s: ['No hace falta esperar condiciones perfectas para empezar.', 'Los autores invitan a crear algo que uno mismo necesite.', 'Conocer el problema de cerca ayuda a juzgar la solución.', 'Pocos recursos obligan a elegir lo esencial.', 'Un proyecto puede comenzar en horas libres.', 'La idea vale poco hasta que se convierte en algo utilizable.', 'El primer paso puede ser muy pequeño.'],
      g: [['recursos', 'Medios disponibles para hacer algo.', 'Usó los recursos de su casa.']],
      k: 'Comienza pequeño y resuelve algo que conozcas.', m: 'Haz una primera versión con lo disponible.', c: 'Tu necesidad puede no ser la de otros; hay que comprobarlo.', i: 'Acción, sencillez y necesidad real.',
      q: ['¿Qué aconsejan crear?', 'Algo que uno mismo necesite', 'Lo que suene más grande', 'Solo un plan extenso'],
      b: ['Hay que esperar a tener mucho dinero.', false, 'Se puede empezar pequeño.'] },
    { t: 'Menos puede ser mejor',
      s: ['Añadir funciones no siempre mejora un producto.', 'Conviene hacer bien el núcleo antes de los detalles.', 'Las reuniones largas pueden interrumpir el trabajo concentrado.', 'Una reunión necesita propósito, pocas personas y un final claro.', 'Decir no protege las prioridades.', 'También ayuda dividir los proyectos enormes en partes breves.', 'Terminar una parte da información y ánimo.'],
      g: [['prioridades', 'Cosas que van primero.', 'Estudiar es una de mis prioridades.']],
      k: 'Haz pocas cosas y hazlas bien.', m: 'Protege tu tiempo y tus prioridades.', c: 'Reducir en exceso puede dejar fuera necesidades importantes, como la accesibilidad.', i: 'Enfoque, reuniones y límites.',
      q: ['¿Qué conviene terminar primero?', 'El núcleo del producto', 'Los adornos', 'Las funciones raras'],
      b: ['Más funciones siempre significan mejor producto.', false, 'Pueden complicarlo.'] },
    { t: 'Crecer con sentido',
      s: ['El tamaño no es la única medida de éxito.', 'Un negocio pequeño y rentable puede ser una buena meta.', 'Contratar conviene cuando hay una necesidad clara.', 'Mostrar con honestidad cómo se trabaja puede atraer clientes.', 'Enseñar algo útil también crea confianza.', 'El descanso ayuda a sostener la calidad.', 'Trabajar sin parar no demuestra mejor criterio.'],
      g: [['rentable', 'Que deja ganancias.', 'La tienda ya es rentable.']],
      k: 'Crecer no es obligatorio para tener éxito.', m: 'Construye algo sano y sostenible.', c: 'El consejo nace de empresas de software; otros sectores pueden requerir mucha inversión.', i: 'Rentabilidad, confianza y descanso.',
      q: ['¿Cuándo conviene contratar?', 'Cuando hay una necesidad clara', 'Para aparentar tamaño', 'Antes de tener tareas'],
      b: ['Un negocio pequeño puede ser exitoso.', true, 'El tamaño no es la única medida.'] }
  ]);

  add(info('influencia', 'comunicacion', 'Influencia', 'Robert Cialdini', '1984', '🧲', 'pink', 'Entender la persuasión para usarla con ética y defenderse.'), [
    { t: 'Reciprocidad y compromiso',
      s: ['Solemos sentir deseo de devolver un favor.', 'A esa tendencia se le llama reciprocidad.', 'Una muestra gratis puede aprovecharla.', 'También tendemos a actuar de acuerdo con lo que ya dijimos.', 'Aceptar un paso pequeño puede facilitar uno mayor.', 'Antes de decir que sí, conviene preguntar si aún queremos la oferta.', 'Un favor no obliga a aceptar un mal trato.'],
      g: [['reciprocidad', 'Tendencia a corresponder lo recibido.', 'Por reciprocidad, le invitó un café.']],
      k: 'Queremos devolver favores y ser coherentes.', m: 'Reconoce la presión y decide por el valor real.', c: 'Usar obsequios para atrapar a alguien es manipulación, no servicio.', i: 'Reciprocidad y coherencia.',
      q: ['¿Qué es la reciprocidad?', 'Querer devolver lo recibido', 'Copiar a la mayoría', 'Obedecer a un experto'],
      b: ['Un favor recibido obliga a comprar.', false, 'Se puede agradecer y decir que no.'] },
    { t: 'Los demás, la simpatía y la autoridad',
      s: ['Cuando dudamos, miramos lo que hacen otras personas.', 'A eso se le llama prueba social.', 'También aceptamos más fácilmente a quien nos agrada.', 'Los títulos y uniformes transmiten autoridad.', 'Estas señales ahorran tiempo, pero pueden falsificarse.', 'Vale la pena verificar si las opiniones son auténticas.', 'También si el experto sabe realmente del tema.'],
      g: [['autoridad', 'Reconocimiento del conocimiento o mando de alguien.', 'Habló con autoridad sobre plantas.']],
      k: 'La mayoría, la simpatía y los expertos influyen en nosotros.', m: 'Comprueba antes de confiar en una señal.', c: 'Inventar reseñas o credenciales engaña y puede ser ilegal.', i: 'Prueba social, simpatía y autoridad.',
      q: ['¿Qué es la prueba social?', 'Guiarse por lo que hacen otros', 'Hacer un examen en grupo', 'Pedir un favor'],
      b: ['Un uniforme demuestra por sí solo que alguien sabe.', false, 'La apariencia puede engañar.'] },
    { t: 'Escasez y decisión serena',
      s: ['Lo que parece escaso suele parecer más valioso.', 'Mensajes como últimas unidades crean prisa.', 'La prisa reduce el tiempo para comparar.', 'Una pausa permite revisar precio, necesidad y condiciones.', 'Persuadir con ética significa usar datos verdaderos.', 'La otra persona debe conservar la libertad de elegir.', 'Una relación duradera vale más que una venta forzada.'],
      g: [['escaso', 'Que hay poca cantidad.', 'El tiempo libre es escaso.']],
      k: 'La prisa nos empuja a decidir sin pensar.', m: 'Haz una pausa y verifica.', c: 'La escasez real puede comunicarse; la inventada es engaño.', i: 'Escasez, pausa y ética.',
      q: ['¿Qué ayuda frente a la prisa?', 'Hacer una pausa y comparar', 'Comprar de inmediato', 'Creer el anuncio'],
      b: ['Persuadir con ética exige datos verdaderos.', true, 'El engaño rompe la libertad de elegir.'] }
  ]);

  add(info('sobresalir', 'desarrollo', 'Empresas que sobresalen', 'Jim Collins', '2001', '📈', 'teal', 'Qué hábitos separan a un buen equipo de uno extraordinario.'), [
    { t: 'Liderazgo y personas',
      s: ['Collins estudió empresas que mejoraron mucho y sostuvieron resultados durante años.', 'Describe líderes con gran determinación y humildad personal.', 'Los llama líderes de nivel cinco.', 'Atribuyen méritos al equipo y asumen responsabilidad por los fallos.', 'También propone reunir a las personas adecuadas antes de fijar cada detalle.', 'Un buen equipo puede ajustar el camino.', 'La fama del jefe no sustituye esa base.'],
      g: [['humildad', 'Reconocer límites y el aporte de otros.', 'Admiro su humildad.']],
      k: 'Los buenos líderes cuidan al equipo antes que su fama.', m: 'Primero elige bien a las personas.', c: 'El estudio miró empresas ya exitosas; eso no prueba que estos rasgos causen el éxito.', i: 'Humildad, determinación y equipo.',
      q: ['¿Cómo es un líder de nivel cinco?', 'Humilde y decidido', 'Famoso y autoritario', 'Indiferente a los fallos'],
      b: ['Algunas empresas estudiadas tuvieron dificultades después.', true, 'El éxito pasado no garantiza el futuro.'] },
    { t: 'La verdad y el erizo',
      s: ['Un equipo necesita mirar los hechos, aunque incomoden.', 'También puede conservar la confianza en que saldrá adelante.', 'El concepto del erizo cruza tres preguntas.', 'Qué nos apasiona, en qué podemos ser los mejores y qué mueve nuestra economía.', 'La respuesta ayuda a concentrarse.', 'Encontrarla lleva tiempo y debate.', 'No es un lema inventado en una tarde.'],
      g: [['economía', 'Forma en que se generan y usan los recursos.', 'La economía del proyecto depende de las ventas.']],
      k: 'Mira la realidad y concéntrate donde puedes aportar más.', m: 'Une pasión, capacidad y sustento.', c: 'Enfocarse mucho puede volver ciego ante cambios del mercado.', i: 'Hechos, confianza y concepto del erizo.',
      q: ['¿Qué cruza el concepto del erizo?', 'Pasión, capacidad y motor económico', 'Precio, color y nombre', 'Suerte, moda y fama'],
      b: ['Conviene ocultar los datos incómodos.', false, 'Hay que afrontarlos.'] },
    { t: 'Disciplina e impulso',
      s: ['La disciplina permite actuar con libertad dentro de compromisos claros.', 'También incluye decidir qué dejar de hacer.', 'Collins compara el progreso con un volante muy pesado.', 'Cada empujón parece mover poco.', 'Con muchos empujones en la misma dirección, el volante gana velocidad.', 'Así, el salto visible suele tener una larga preparación.', 'La tecnología ayuda cuando sirve a esa dirección.'],
      g: [['disciplina', 'Constancia para cumplir lo acordado.', 'La disciplina le ayudó a terminar.']],
      k: 'Los grandes cambios se construyen con esfuerzo repetido.', m: 'Mantén la dirección y deja lo que distrae.', c: 'La constancia solo sirve si la dirección se revisa con datos.', i: 'Disciplina, volante y tecnología.',
      q: ['¿Qué representa el volante?', 'El impulso acumulado', 'Un golpe de suerte', 'Una campaña única'],
      b: ['El salto a la grandeza suele ocurrir en un solo día.', false, 'Se acumula con el tiempo.'] }
  ]);
})();
