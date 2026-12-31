/* Alicia en el País de las Maravillas: adaptación original de los 12 capítulos
   de la obra de Lewis Carroll (1865, dominio público).
   Reemplaza los capítulos del libro "alicia" definido en catalog-v5.js. */
(() => {
  'use strict';
  const book = (window.WannaVerseCatalog || []).find(b => b.id === 'alicia');
  if (!book) return;

  const STAGES = [
    'Etapa 1 · La gran caída',
    'Etapa 2 · Tamaños y criaturas',
    'Etapa 3 · Té, cartas y croquet',
    'Etapa 4 · El juicio'
  ];
  const term = (meaning, example) => ({ meaning, example });
  const guide = (summary, meaning, characters) => ({ summary, meaning, characters });

  // c: título, XP, escenas, oraciones, glosario, guías y preguntas.
  const chapter = (number, c) => {
    const stage = Math.ceil(number / 3);
    return {
      id: 'a-' + number,
      stage,
      stageTitle: STAGES[stage - 1],
      number,
      title: 'Cap. ' + number + ': ' + c.title,
      duration: '1 min',
      xp: c.xp || 50,
      illustrations: c.scenes.map((caption, i) => ({
        src: 'assets/illustrations/alicia/cap-' + number + '-' + (i + 1) + '.svg',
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

  book.chapters = [
    chapter(1, {
      title: 'La madriguera del conejo',
      scenes: ['Un conejo con mucha prisa', 'La caída y la puerta diminuta'],
      sentences: [
        'Alicia se aburría sentada a la orilla del río, junto a su hermana que leía un libro sin dibujos.',
        'De pronto pasó corriendo un Conejo Blanco que miró su reloj de bolsillo y exclamó que llegaba tardísimo.',
        'Alicia nunca había visto un conejo con reloj, así que se levantó de un salto y corrió tras él.',
        'Sin pensar en cómo volvería, se metió detrás de él en una gran madriguera.',
        'Cayó tan despacio que tuvo tiempo de mirar los estantes, los mapas y los frascos de las paredes.',
        'Al llegar al fondo encontró una sala llena de puertas cerradas y una mesa de cristal con una llave dorada.',
        'La llave abría una puertecita que daba a un jardín precioso, pero Alicia era demasiado grande para pasar.',
        'Bebió de un frasco que decía «Bébeme» y se hizo pequeñita, pero había olvidado la llave sobre la mesa.'
      ],
      glossary: {
        'madriguera': term('Túnel bajo tierra donde viven animales como los conejos.', 'El conejo se escondió en su madriguera.'),
        'frasco': term('Recipiente pequeño, casi siempre de vidrio.', 'Guardamos la mermelada en un frasco.')
      },
      kids: guide('Alicia sigue a un conejo con reloj y cae por un túnel hasta una sala llena de puertas.', 'La curiosidad abre caminos, pero conviene mirar antes de saltar.', 'Alicia es curiosa y valiente; el Conejo Blanco siempre tiene prisa.'),
      teens: guide('El aburrimiento de Alicia termina cuando aparece algo imposible y ella decide perseguirlo sin un plan.', 'La llave olvidada muestra que querer algo no basta: también hay que pensar en el orden de los pasos.', 'Alicia actúa por impulso y aprende a la fuerza; el Conejo encarna la prisa de los adultos.'),
      choice: ['¿Por qué Alicia decidió seguir al Conejo Blanco?', ['Porque le pidió ayuda', 'Porque le sorprendió verlo con un reloj', 'Porque su hermana se lo ordenó'], 1, 'Un conejo que mira su reloj de bolsillo despertó su curiosidad.'],
      bool: ['Alicia pudo entrar al jardín apenas encontró la puertecita.', false, 'Primero era demasiado grande y, al encoger, se quedó sin alcanzar la llave.']
    }),
    chapter(2, {
      title: 'El charco de lágrimas',
      scenes: ['Alicia crece y llora', 'Nadando con un ratón'],
      sentences: [
        'Debajo de la mesa, Alicia encontró un pastelito que decía «Cómeme» y se lo comió con esperanza.',
        'Empezó a estirarse como un telescopio hasta que su cabeza chocó contra el techo de la sala.',
        'Ahora podía coger la llave, pero solo lograba mirar el jardín con un ojo, y se echó a llorar.',
        'Sus lágrimas enormes formaron un charco que cubrió la mitad del suelo.',
        'El Conejo Blanco pasó de nuevo, se asustó al verla y dejó caer sus guantes y su abanico.',
        'Alicia se abanicó mientras hablaba sola y, sin darse cuenta, volvió a encoger.',
        'De repente resbaló y se encontró nadando en el mismo charco que había formado al llorar.',
        'Allí conoció a un Ratón que se ofendió muchísimo cuando ella le habló de su gata.'
      ],
      glossary: {
        'telescopio': term('Instrumento que se alarga y sirve para ver cosas lejanas.', 'Miramos la Luna con un telescopio.'),
        'abanico': term('Objeto que se mueve con la mano para darse aire.', 'En días de calor uso un abanico.')
      },
      kids: guide('Alicia crece muchísimo, llora un charco entero, vuelve a encoger y termina nadando en sus lágrimas.', 'Está bien sentirse triste, pero después toca buscar la forma de seguir adelante.', 'El Ratón es sensible y le tiene miedo a los gatos.'),
      teens: guide('Los cambios bruscos de tamaño hacen que Alicia dude de quién es y pierda el control de sus emociones.', 'Crecer puede sentirse así: de pronto nada encaja. También importa pensar cómo suenan nuestras palabras para otros.', 'Alicia habla de su gata sin notar el miedo del Ratón y aprende a ponerse en su lugar.'),
      choice: ['¿Cómo se formó el charco?', ['Llovió dentro de la sala', 'Con las lágrimas de Alicia', 'Se rompió un frasco'], 1, 'Alicia lloró cuando era gigante y después nadó en esas lágrimas.'],
      bool: ['Al Ratón le encantó oír hablar de la gata de Alicia.', false, 'Se ofendió y se asustó, porque los gatos cazan ratones.']
    }),
    chapter(3, {
      title: 'Una carrera sin ganador',
      xp: 80,
      scenes: ['Todos mojados en la orilla', 'La carrera en círculos'],
      sentences: [
        'Del charco salieron un grupo de animales empapados: un Ratón, un Pato, un Dodo, un Loro y un Aguilucho.',
        'Todos tenían frío y discutían cuál era la mejor manera de secarse.',
        'El Ratón intentó secarlos contando una lección de historia muy seca, pero nadie dejó de temblar.',
        'Entonces el Dodo propuso una carrera sin reglas, donde cada uno corría cuando quería y por donde quería.',
        'Media hora después, ya estaban secos y el Dodo anunció que la carrera había terminado.',
        'Como nadie sabía quién había ganado, decidió que todos ganaron y que Alicia repartiría los premios.',
        'Ella encontró unos confites en su bolsillo y le dio uno a cada corredor.',
        'Después mencionó otra vez a su gata, y los animales se marcharon uno a uno, dejándola sola.'
      ],
      glossary: {
        'empapados': term('Muy mojados, chorreando agua.', 'Llegamos empapados por la lluvia.'),
        'confites': term('Dulces pequeños, como caramelos cubiertos.', 'En la fiesta repartieron confites.')
      },
      kids: guide('Los animales mojados se secan con una carrera loca en la que todos ganan.', 'A veces moverse y jugar juntos ayuda más que escuchar un discurso largo.', 'El Dodo organiza todo con mucha seriedad, aunque su juego es muy raro.'),
      teens: guide('El capítulo se burla de las reuniones solemnes donde se habla mucho y se resuelve poco.', 'Una competencia sin reglas ni meta invita a preguntar qué significa realmente ganar.', 'El Dodo usa un tono de autoridad para dar sentido a algo que no lo tiene.'),
      choice: ['¿Quién ganó la carrera?', ['El Pato', 'Alicia', 'Todos'], 2, 'El Dodo decidió que todos habían ganado.'],
      bool: ['La lección de historia del Ratón logró secar a los animales.', false, 'Siguieron mojados hasta que corrieron.']
    }),
    chapter(4, {
      title: 'La casa del Conejo',
      scenes: ['Un brazo por la ventana', 'La huida al bosque'],
      sentences: [
        'El Conejo Blanco confundió a Alicia con su criada y la mandó a buscar unos guantes a su casa.',
        'En una habitación ordenada, ella vio un frasco sin etiqueta y, llena de curiosidad, bebió un poco.',
        'Creció tanto que tuvo que sacar un brazo por la ventana y meter un pie en la chimenea.',
        'El Conejo, furioso, no podía abrir la puerta y llamó a sus vecinos para pedir ayuda.',
        'Enviaron a un lagarto llamado Bill por la chimenea, y Alicia lo lanzó por los aires con una patadita.',
        'Luego le arrojaron piedrecitas que, al caer al suelo, se convirtieron en pasteles.',
        'Alicia comió uno, se hizo pequeña otra vez y escapó corriendo de la casa.',
        'En el bosque esquivó a un cachorro gigante que quería jugar y siguió buscando cómo recuperar su tamaño.'
      ],
      glossary: {
        'criada': term('Persona que antiguamente trabajaba en las tareas de una casa.', 'En el cuento, la criada abrió la puerta.'),
        'chimenea': term('Conducto por donde sale el humo de una casa.', 'El humo subía por la chimenea.')
      },
      kids: guide('Alicia bebe algo desconocido, crece dentro de la casa del Conejo y luego logra escapar.', 'Nunca hay que beber algo si no sabemos qué es.', 'El Conejo da órdenes sin preguntar; Bill es el vecino al que le toca lo difícil.'),
      teens: guide('El error del Conejo y la curiosidad de Alicia convierten un recado sencillo en un caos.', 'Cuando otros deciden quién eres sin escucharte, es fácil terminar en un papel que no te corresponde.', 'Alicia pasa de obedecer a defenderse; el Conejo manda, pero se asusta con facilidad.'),
      choice: ['¿En qué se convirtieron las piedrecitas?', ['En pasteles', 'En flores', 'En monedas'], 0, 'Al comer un pastel, Alicia volvió a ser pequeña.'],
      bool: ['El Conejo reconoció a Alicia y la trató como invitada.', false, 'La confundió con su criada y le dio órdenes.']
    }),
    chapter(5, {
      title: 'Consejos de una Oruga',
      scenes: ['La Oruga sobre la seta', 'Dos lados de la seta'],
      sentences: [
        'Alicia llegó ante una seta tan alta como ella, y encima descansaba una Oruga azul.',
        'La Oruga la miró un buen rato y por fin le preguntó: «¿Quién eres tú?».',
        'Alicia respondió que ya no estaba segura, porque había cambiado de tamaño muchas veces en un solo día.',
        'La Oruga le pidió que recitara un poema, y las palabras le salieron todas revueltas.',
        'Antes de irse, le explicó que un lado de la seta la haría crecer y el otro la haría encoger.',
        'Alicia probó un trocito y su cuello se alargó tanto que asomó por encima de los árboles.',
        'Una Paloma la confundió con una serpiente que venía a robar sus huevos.',
        'Mordisqueando con paciencia los dos trozos, Alicia consiguió por fin su estatura normal.'
      ],
      glossary: {
        'seta': term('Hongo con forma de sombrilla.', 'Vimos una seta en el bosque.'),
        'estatura': term('Altura de una persona.', 'Mi estatura aumentó este año.')
      },
      kids: guide('Una Oruga le pregunta a Alicia quién es, y ella aprende a usar la seta para cambiar de tamaño.', 'Poco a poco y con paciencia se pueden arreglar los problemas.', 'La Oruga habla despacio y corto; la Paloma protege sus huevos.'),
      teens: guide('La pregunta de la Oruga pone en palabras la crisis de identidad que Alicia arrastra desde la caída.', 'No saber del todo quién eres es normal en épocas de cambio; probar y ajustar ayuda a encontrar equilibrio.', 'Alicia pasa de reaccionar a experimentar con cuidado y tomar el control.'),
      choice: ['¿Qué le preguntó la Oruga a Alicia?', ['Qué hora era', 'Quién era', 'Dónde vivía el Conejo'], 1, 'La pregunta era difícil porque Alicia había cambiado muchas veces.'],
      bool: ['Alicia aprendió a controlar su tamaño usando la seta.', true, 'Alternando los dos trozos recuperó su estatura.']
    }),
    chapter(6, {
      title: 'La Duquesa y el Gato',
      xp: 80,
      scenes: ['Una cocina llena de pimienta', 'La sonrisa del Gato de Cheshire'],
      sentences: [
        'Alicia entró en la casa de la Duquesa, donde una cocinera echaba tanta pimienta a la sopa que todos estornudaban.',
        'La Duquesa sostenía a un bebé que lloraba, mientras la cocinera lanzaba platos y sartenes.',
        'Alicia se llevó al bebé para ponerlo a salvo, pero en sus brazos se transformó en un cerdito.',
        'Lo dejó en el suelo y lo vio trotar feliz hacia el bosque.',
        'Sobre una rama descubrió al Gato de Cheshire, que sonreía de oreja a oreja.',
        'Ella le preguntó qué camino debía tomar, y él respondió que eso dependía de adónde quisiera llegar.',
        'El Gato le señaló dónde vivían el Sombrerero y la Liebre de Marzo, y le advirtió que allí todos estaban locos.',
        'Después desapareció poco a poco, hasta que solo quedó su sonrisa flotando en el aire.'
      ],
      glossary: {
        'pimienta': term('Especia picante que puede hacer estornudar.', 'Puse poca pimienta en la sopa.'),
        'advirtió': term('Avisó de algo para que se tenga cuidado.', 'Mi abuela me advirtió que el piso estaba mojado.')
      },
      kids: guide('En una cocina alborotada un bebé se vuelve cerdito, y un gato sonriente le indica el camino a Alicia.', 'Para elegir un camino primero hay que saber a dónde queremos ir.', 'El Gato de Cheshire es tranquilo y misterioso; la Duquesa tiene muy mal genio.'),
      teens: guide('El desorden de la casa contrasta con la calma del Gato, que responde con pura lógica.', 'Sin una meta, cualquier consejo sobre qué hacer pierde sentido: conviene definir primero qué buscas.', 'El Gato observa desde fuera y ayuda sin decidir por Alicia.'),
      choice: ['Según el Gato, ¿de qué depende el camino que hay que tomar?', ['De la hora', 'De adónde se quiera llegar', 'Del clima'], 1, 'Sin destino, cualquier camino da igual.'],
      bool: ['Del Gato quedó por un momento solo la sonrisa.', true, 'Se desvaneció poco a poco y su sonrisa fue lo último.']
    }),
    chapter(7, {
      title: 'Una merienda de locos',
      scenes: ['La mesa del té interminable', 'Acertijos sin respuesta'],
      sentences: [
        'Bajo un árbol, el Sombrerero, la Liebre de Marzo y un Lirón dormido tomaban el té en una mesa larguísima.',
        'Aunque sobraban sillas, gritaron que no había sitio, pero Alicia se sentó de todos modos.',
        'El Sombrerero le preguntó en qué se parecía un cuervo a un escritorio.',
        'Alicia pensó mucho el acertijo, y al final él confesó que tampoco sabía la respuesta.',
        'Luego explicó que se había peleado con el Tiempo y que desde entonces siempre era la hora del té.',
        'Por eso nunca lavaban las tazas: solo se cambiaban de puesto alrededor de la mesa.',
        'El Lirón empezó a contar un cuento sobre tres niñas que vivían en el fondo de un pozo.',
        'Cansada de tantas groserías, Alicia se levantó y se fue, y encontró una puerta en un árbol que la llevó al jardín.'
      ],
      glossary: {
        'acertijo': term('Pregunta ingeniosa que hay que adivinar.', 'Mi primo me puso un acertijo difícil.'),
        'groserías': term('Faltas de respeto o malos modales.', 'Interrumpir siempre es una de esas groserías que molestan.')
      },
      kids: guide('Alicia toma el té con personajes muy raros y después encuentra la entrada al jardín.', 'Podemos irnos con calma de un lugar donde no nos tratan bien.', 'El Sombrerero hace preguntas raras; el Lirón se duerme a cada rato.'),
      teens: guide('El té eterno es una rutina sin sentido donde la conversación gira en círculos.', 'Repetir lo mismo sin avanzar agota; reconocerlo y marcharse también es una decisión inteligente.', 'Alicia defiende la lógica y el respeto frente a anfitriones que juegan con las palabras.'),
      choice: ['¿Por qué siempre era la hora del té?', ['Porque el reloj era nuevo', 'Porque el Sombrerero se peleó con el Tiempo', 'Porque lo ordenó el Conejo'], 1, 'Desde esa pelea, la hora no avanzaba para ellos.'],
      bool: ['El Sombrerero tenía una respuesta brillante para su acertijo.', false, 'Admitió que no la sabía.']
    }),
    chapter(8, {
      title: 'El croquet de la Reina',
      scenes: ['Rosas pintadas de rojo', 'Flamencos y erizos'],
      sentences: [
        'En el jardín, tres naipes jardineros pintaban de rojo unas rosas blancas a toda prisa.',
        'Habían plantado el rosal equivocado y temían que la Reina de Corazones se enterara.',
        'Cuando llegó el cortejo real, la Reina gritó su orden favorita: «¡Que le corten la cabeza!».',
        'Alicia, con valentía, escondió a los jardineros en una maceta para salvarlos.',
        'El juego de croquet era muy extraño, porque los mazos eran flamencos y las bolas eran erizos.',
        'Los soldados doblaban el cuerpo para formar los arcos, pero se levantaban y se iban cuando querían.',
        'La cabeza del Gato de Cheshire apareció en el aire, y el Rey quiso que la cortaran.',
        'Nadie supo cómo hacerlo, porque no se puede cortar una cabeza que no tiene cuerpo.'
      ],
      glossary: {
        'naipes': term('Cartas de una baraja.', 'Jugamos con naipes después de cenar.'),
        'cortejo': term('Grupo de personas que acompaña a alguien importante.', 'El cortejo avanzó por la plaza.')
      },
      kids: guide('Alicia conoce a una Reina muy gritona y juega un croquet donde nada se queda quieto.', 'Ser valiente también es proteger a quien tiene miedo.', 'La Reina se enoja por todo; los jardineros están asustados.'),
      teens: guide('El jardín soñado resulta ser un lugar gobernado por el miedo y las reglas caprichosas.', 'Una autoridad que solo amenaza provoca mentiras, como las rosas pintadas.', 'Alicia empieza a enfrentarse al poder absurdo en lugar de obedecerlo.'),
      choice: ['¿Qué usaban como mazos de croquet?', ['Palos de madera', 'Flamencos', 'Paraguas'], 1, 'Los mazos eran flamencos y las bolas, erizos.'],
      bool: ['Los jardineros pintaban las rosas porque querían decorar una fiesta infantil.', false, 'Intentaban ocultar su error para que la Reina no los castigara.']
    }),
    chapter(9, {
      title: 'La historia de la Falsa Tortuga',
      xp: 80,
      scenes: ['Paseo con la Duquesa', 'Junto al mar con el Grifo'],
      sentences: [
        'La Duquesa tomó a Alicia del brazo y se puso a sacar una moraleja de cada cosa que ella decía.',
        'Cuando la Reina apareció, la Duquesa huyó muy rápido para no meterse en problemas.',
        'La Reina pidió a un Grifo que llevara a Alicia a conocer a la Falsa Tortuga.',
        'La encontraron sentada en una roca junto al mar, suspirando con mucha tristeza.',
        'La Falsa Tortuga contó que de pequeña había ido a una escuela en el fondo del océano.',
        'Allí estudiaban asignaturas con nombres disparatados que sonaban parecidos a las de verdad.',
        'El Grifo explicó que las clases duraban cada día una hora menos que el día anterior.',
        'Alicia quiso saber qué pasaba al llegar al día once, pero el Grifo cambió rápidamente de tema.'
      ],
      glossary: {
        'moraleja': term('Enseñanza que deja un cuento o una situación.', 'La moraleja de la fábula es ser honesto.'),
        'disparatados': term('Absurdos, sin sentido.', 'Inventamos nombres disparatados para las mascotas.')
      },
      kids: guide('Alicia conoce a un Grifo y a una Falsa Tortuga que recuerda su escuela bajo el mar.', 'Escuchar los recuerdos de otros es una forma de acompañar.', 'La Falsa Tortuga es nostálgica; el Grifo es directo y bromista.'),
      teens: guide('Las moralejas forzadas de la Duquesa y la escuela absurda parodian una educación de memoria.', 'No toda frase que suena sabia lo es; vale la pena preguntar qué significa.', 'Alicia cuestiona lo que oye y detecta huecos en la lógica de los demás.'),
      choice: ['¿Qué hacía la Duquesa con todo lo que decía Alicia?', ['Lo anotaba', 'Le sacaba una moraleja', 'Lo cantaba'], 1, 'Buscaba una enseñanza en cualquier frase, tuviera sentido o no.'],
      bool: ['Las clases de la Falsa Tortuga duraban cada día más.', false, 'Duraban una hora menos cada día.']
    }),
    chapter(10, {
      title: 'El baile de las langostas',
      scenes: ['Un baile en la playa', 'Corriendo hacia el juicio'],
      sentences: [
        'La Falsa Tortuga y el Grifo quisieron enseñarle a Alicia el baile de las langostas.',
        'Explicaron que primero se forma una fila en la playa y luego cada bailarín toma una langosta como pareja.',
        'Después las langostas salen volando hacia el mar y todos nadan a buscarlas.',
        'Los dos bailaron muy serios alrededor de Alicia, pisándole los pies de vez en cuando.',
        'Luego le pidieron que contara sus aventuras, y ellos escucharon con los ojos muy abiertos.',
        'Alicia intentó recitar unos versos, pero otra vez las palabras salieron cambiadas.',
        'La Falsa Tortuga empezó a cantar una melancólica canción sobre la sopa.',
        'De repente se oyó a lo lejos que comenzaba el juicio, y el Grifo arrastró a Alicia corriendo.'
      ],
      glossary: {
        'langostas': term('Animales marinos con pinzas y antenas largas.', 'En el acuario vimos dos langostas.'),
        'melancólica': term('Que transmite tristeza suave.', 'Sonaba una música melancólica.')
      },
      kids: guide('Alicia aprende un baile marino muy gracioso y luego corre a ver un juicio.', 'Compartir juegos y relatos crea confianza.', 'El Grifo es inquieto; la Falsa Tortuga canta con sentimiento.'),
      teens: guide('El baile y los versos revueltos forman una pausa musical antes del conflicto final.', 'Contar lo que has vivido ayuda a ordenar lo que sientes y a ver cuánto has cambiado.', 'Alicia se reconoce distinta de la niña que cayó por la madriguera.'),
      choice: ['¿Quiénes hacen de pareja en el baile?', ['Las langostas', 'Los flamencos', 'Los naipes'], 0, 'Cada bailarín toma una langosta.'],
      bool: ['El baile terminó porque empezaba un juicio.', true, 'El Grifo se llevó a Alicia corriendo al oír el aviso.']
    }),
    chapter(11, {
      title: '¿Quién robó las tartas?',
      scenes: ['El Rey como juez', 'Testigos nerviosos'],
      sentences: [
        'El Rey y la Reina de Corazones presidían la sala, rodeados de animales y de toda la baraja.',
        'El acusado era la Sota de Corazones, a quien culpaban de haber robado unas tartas.',
        'El Conejo Blanco tocó su trompeta y leyó la acusación en un largo pergamino.',
        'El primer testigo fue el Sombrerero, que llegó temblando con una taza de té en la mano.',
        'La segunda fue la cocinera de la Duquesa, que solo dijo que las tartas se hacían sobre todo con pimienta.',
        'Mientras tanto, Alicia notó que estaba empezando a crecer otra vez.',
        'El jurado anotaba todo en sus pizarras, incluso las cosas que no tenían ninguna importancia.',
        'Entonces el Conejo leyó el nombre del siguiente testigo, y Alicia se sorprendió al oír el suyo.'
      ],
      glossary: {
        'testigo': term('Persona que cuenta lo que vio o sabe.', 'Fui testigo de su gran gol.'),
        'jurado': term('Grupo que escucha las pruebas y decide si alguien es culpable.', 'El jurado escuchó con atención.')
      },
      kids: guide('En un juicio muy desordenado preguntan quién robó las tartas y llaman a Alicia.', 'Antes de culpar a alguien hay que buscar pruebas.', 'El Rey hace de juez; la Sota es la acusada.'),
      teens: guide('El juicio imita las formas de la justicia, pero nadie busca realmente la verdad.', 'Los trajes y las palabras solemnes no garantizan que una decisión sea justa.', 'Alicia, cada vez más grande, gana seguridad para intervenir.'),
      choice: ['¿Quién estaba acusado de robar las tartas?', ['El Sombrerero', 'La Sota de Corazones', 'El Conejo Blanco'], 1, 'El juicio era contra la Sota.'],
      bool: ['Alicia fue llamada como testigo.', true, 'El Conejo leyó su nombre al final.']
    }),
    chapter(12, {
      title: 'El testimonio de Alicia',
      xp: 100,
      scenes: ['Alicia se pone de pie', 'El despertar junto al río'],
      sentences: [
        'Alicia se levantó tan rápido que volcó el banco del jurado y tuvo que devolver a cada uno a su sitio.',
        'Cuando el Rey le preguntó qué sabía del robo, contestó con sinceridad que no sabía nada.',
        'El Rey intentó echarla inventando una regla sobre las personas demasiado altas, pero ella no aceptó.',
        'Presentaron como prueba una carta sin firma, y el Rey quiso usarla para culpar a la Sota.',
        'La Reina exigió que dictaran la sentencia antes de que el jurado diera su veredicto.',
        'Alicia dijo que eso era absurdo y que no eran más que una baraja de cartas.',
        'Las cartas saltaron por el aire y cayeron sobre ella, que gritó e intentó apartarlas.',
        'Entonces despertó junto al río, con la cabeza en el regazo de su hermana, y le contó su extraordinario sueño.'
      ],
      glossary: {
        'sentencia': term('Decisión final de un juez, incluido el castigo.', 'El juez leyó la sentencia.'),
        'veredicto': term('Decisión sobre si alguien es culpable o inocente.', 'Todos esperaban el veredicto.')
      },
      kids: guide('Alicia dice la verdad, se enfrenta a la Reina y despierta: todo había sido un sueño.', 'Podemos decir con valentía que algo no es justo.', 'Alicia ya no tiene miedo; su hermana la escucha con cariño.'),
      teens: guide('Alicia recupera su tamaño y su voz justo cuando rechaza un juicio con el orden al revés.', 'Cuestionar una regla injusta es parte de crecer, y pensar por cuenta propia cambia cómo se ve el poder.', 'La niña que dudaba de quién era termina defendiendo con claridad lo que piensa.'),
      choice: ['¿Qué quería hacer la Reina antes del veredicto?', ['Tomar el té', 'Dictar la sentencia', 'Jugar croquet'], 1, 'Quería castigar antes de saber si había culpa.'],
      bool: ['Al final Alicia descubre que todo fue un sueño.', true, 'Despierta junto a su hermana a la orilla del río.']
    })
  ];
  book.description = 'Los 12 capítulos adaptados, en 4 etapas, con escenas ilustradas, glosario, guías y exámenes.';
})();
