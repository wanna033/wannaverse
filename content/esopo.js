/* Fábulas de Esopo (dominio público), contadas con redacción propia para WannaVerse.
   Conserva la primera fábula de catalog-v5.js (id e-1) y añade once. */
(() => {
  'use strict';
  const book = (window.WannaVerseCatalog || []).find(b => b.id === 'esopo');
  if (!book) return;

  const STAGES = [
    'Etapa 1 · Ingenio y constancia',
    'Etapa 2 · Palabra y previsión',
    'Etapa 3 · Vivir con otros'
  ];
  const stageOf = n => Math.ceil(n / 4);

  // t: título, s: oraciones, g: glosario [palabra, significado, ejemplo],
  // k / y: guías [resumen, significado, personajes], q: [pregunta, opciones, correcta, explicación],
  // b: [afirmación, es verdadera, explicación]
  const fable = (number, f) => {
    const guide = a => ({ summary: a[0], meaning: a[1], characters: a[2] });
    return {
      id: 'e-' + number,
      stage: stageOf(number),
      stageTitle: STAGES[stageOf(number) - 1],
      number,
      title: f.t,
      duration: '1 min',
      xp: number % 4 === 0 ? 80 : 50,
      illustrations: [
        { src: 'assets/illustrations/esopo/cap-' + number + '-1.svg', caption: 'Escena 1 · ' + f.t, fromSentence: 0 },
        { src: 'assets/illustrations/esopo/cap-' + number + '-2.svg', caption: 'Escena 2 · Enseñanza de ' + f.t, fromSentence: Math.min(3, Math.max(1, f.s.length - 1)) }
      ],
      sentences: f.s,
      glossary: Object.fromEntries(f.g.map(([word, meaning, example]) => [word, { meaning, example }])),
      guide: { kids: guide(f.k), teens: guide(f.y) },
      quiz: [
        { type: 'choice', question: f.q[0], options: f.q[1], correct: f.q[2], explanation: f.q[3] },
        { type: 'boolean', question: 'Verdadero o Falso: ' + f.b[0], options: ['Verdadero', 'Falso'], correct: f.b[1] ? 0 : 1, explanation: f.b[2] }
      ]
    };
  };

  const fables = [
    {
      t: 'La liebre y la tortuga',
      s: ['Una liebre presumida se burlaba cada día de los pasos lentos de una tortuga.',
        'La tortuga, sin enfadarse, la desafió a una carrera hasta el viejo roble.',
        'Apenas empezó, la liebre salió disparada y en un momento dejó muy atrás a su rival.',
        'Tan segura estaba de ganar que se echó a dormir a la sombra.',
        'La tortuga siguió avanzando paso a paso, sin detenerse ni una sola vez.',
        'Cuando la liebre despertó, corrió con todas sus fuerzas hacia la meta.',
        'Pero la tortuga ya había llegado y descansaba tranquila junto al roble.'],
      g: [['presumida', 'Que se cree mejor que los demás y lo demuestra.', 'Era tan presumida que solo hablaba de sí misma.'],
        ['desafió', 'Invitó a competir.', 'Mi hermano me desafió a una partida.']],
      k: ['La tortuga gana una carrera porque no se detiene.', 'Avanzar poco a poco, sin rendirse, da buenos resultados.', 'La liebre es rápida y confiada; la tortuga, paciente.'],
      y: ['La ventaja de la liebre se pierde por exceso de confianza.', 'El talento sin constancia puede quedar por detrás del esfuerzo sostenido.', 'La liebre mide su valor comparándose; la tortuga se concentra en su camino.'],
      q: ['¿Por qué perdió la liebre?', ['Se torció una pata', 'Se durmió creyendo que ya había ganado', 'No conocía el camino'], 1, 'Su exceso de confianza la hizo detenerse.'],
      b: ['La tortuga descansó a mitad de la carrera.', false, 'Avanzó sin detenerse hasta la meta.']
    },
    {
      t: 'El león y el ratón',
      s: ['Un león dormía cuando un ratoncito pasó corriendo sobre su nariz.',
        'El león despertó furioso y lo atrapó con una de sus enormes garras.',
        'El ratón pidió perdón y prometió que algún día le devolvería el favor.',
        'Al león le hizo tanta gracia la promesa que lo dejó marchar.',
        'Tiempo después, el león quedó atrapado en la red de unos cazadores.',
        'El ratón oyó sus rugidos, acudió y royó las cuerdas una por una.',
        'Así el animal más pequeño salvó al que parecía no necesitar a nadie.'],
      g: [['garras', 'Uñas fuertes y curvas de algunos animales.', 'El gato esconde sus garras.'],
        ['royó', 'Cortó poco a poco con los dientes.', 'El conejo royó la zanahoria.']],
      k: ['Un ratón libera al león que antes lo había perdonado.', 'Ser bueno con otros tiene valor, y los pequeños también pueden ayudar.', 'El león es fuerte; el ratón, agradecido.'],
      y: ['Un acto de clemencia recibe respuesta cuando menos se espera.', 'Subestimar a alguien por su tamaño o su posición es un error.', 'El león aprende que la fuerza tiene límites; el ratón cumple su palabra.'],
      q: ['¿Cómo ayudó el ratón al león?', ['Llamó a otros leones', 'Royó las cuerdas de la red', 'Asustó a los cazadores'], 1, 'Cortó la red con sus dientes.'],
      b: ['El león creyó desde el principio que el ratón lo salvaría.', false, 'La promesa le pareció graciosa.']
    },
    {
      t: 'La zorra y las uvas',
      s: ['Una zorra hambrienta vio unos racimos de uvas colgando de una parra muy alta.',
        'Saltó para alcanzarlos, pero sus patas apenas rozaron las hojas.',
        'Tomó impulso y volvió a saltar una y otra vez.',
        'Cansada y con la boca seca, comprendió que no podría llegar.',
        'Entonces se alejó levantando el hocico con aire de desprecio.',
        'Dijo en voz alta que aquellas uvas estaban verdes y no valían la pena.',
        'La verdad era que las deseaba, pero le costaba admitir que no había podido.'],
      g: [['racimos', 'Grupos de frutas que crecen juntas, como las uvas.', 'Compramos dos racimos.'],
        ['desprecio', 'Actitud de considerar que algo no vale.', 'Miró el regalo con desprecio.']],
      k: ['La zorra no alcanza las uvas y dice que no las quería.', 'Es mejor reconocer que algo nos costó que fingir que no nos importa.', 'La zorra es lista, pero orgullosa.'],
      y: ['Ante el fracaso, la zorra cambia su opinión sobre lo que deseaba.', 'Justificarnos protege el orgullo, pero impide aprender o buscar otra forma.', 'La zorra se engaña a sí misma para no sentirse incapaz.'],
      q: ['¿Qué dijo la zorra al rendirse?', ['Que las uvas estaban verdes', 'Que volvería con una escalera', 'Que no tenía hambre'], 0, 'Restó valor a lo que no pudo conseguir.'],
      b: ['La zorra consiguió comer las uvas.', false, 'No logró alcanzarlas.']
    },
    {
      t: 'El pastor mentiroso',
      s: ['Un joven pastor se aburría mientras cuidaba las ovejas cerca de su aldea.',
        'Para divertirse, gritó que venía el lobo y los vecinos subieron corriendo a ayudarlo.',
        'Al verlos llegar sin aliento, el muchacho se echó a reír.',
        'Repitió la broma varios días y cada vez se enfadaban más.',
        'Una tarde apareció de verdad un lobo entre las rocas.',
        'El pastor gritó desesperado, pero nadie creyó que fuera cierto.',
        'Cuando quiso reunir el rebaño, ya había perdido muchas ovejas y también la confianza de todos.'],
      g: [['aldea', 'Pueblo muy pequeño.', 'Mis abuelos viven en una aldea.'],
        ['rebaño', 'Grupo de ovejas u otros animales que van juntos.', 'El rebaño cruzó el camino.']],
      k: ['Un pastor miente tanto que nadie le cree cuando dice la verdad.', 'Las mentiras hacen que los demás dejen de confiar en nosotros.', 'El pastor es bromista; los vecinos quieren ayudar.'],
      y: ['Las falsas alarmas agotan la disposición de la aldea a responder.', 'La credibilidad se construye despacio y puede perderse por diversión.', 'El pastor busca atención sin medir las consecuencias.'],
      q: ['¿Por qué no acudieron los vecinos la última vez?', ['Estaban dormidos', 'Ya no le creían', 'No lo oyeron'], 1, 'Sus bromas anteriores destruyeron la confianza.'],
      b: ['El lobo nunca apareció.', false, 'Llegó de verdad una tarde.']
    },
    {
      t: 'La cigarra y la hormiga',
      s: ['Durante todo el verano, una cigarra cantó feliz bajo el sol.',
        'Cerca de ella, una hormiga cargaba granos hasta su hormiguero sin descanso.',
        'La cigarra se reía y le decía que había tiempo de sobra para preocuparse.',
        'La hormiga respondía que el invierno llegaría antes de lo que parecía.',
        'Cuando cayó la primera nieve, la cigarra no encontró nada que comer.',
        'Tiritando, llamó a la puerta de la hormiga y le pidió ayuda.',
        'La hormiga le recordó que el momento de prepararse había sido el verano.'],
      g: [['hormiguero', 'Lugar donde viven las hormigas.', 'Vimos un hormiguero en el jardín.'],
        ['tiritando', 'Temblando de frío.', 'Salió del agua tiritando.']],
      k: ['La hormiga guarda comida y la cigarra no.', 'Conviene prepararse, y también divertirse sin olvidar las tareas.', 'La cigarra es alegre; la hormiga, previsora.'],
      y: ['La fábula contrasta el disfrute inmediato con la previsión.', 'Planear evita apuros, aunque también cabe preguntarse cuánto debemos ayudar a quien no lo hizo.', 'La hormiga tiene razón sobre el futuro, pero su respuesta es dura.'],
      q: ['¿Qué hacía la hormiga en verano?', ['Cantaba', 'Guardaba granos', 'Dormía'], 1, 'Se preparaba para el invierno.'],
      b: ['La cigarra almacenó comida antes de la nieve.', false, 'Pasó el verano cantando.']
    },
    {
      t: 'La gallina de los huevos de oro',
      s: ['Un granjero encontró una mañana un huevo de oro en el nido de su gallina.',
        'Desde entonces, el animal le regalaba uno igual cada día.',
        'El hombre vendía los huevos y pronto dejó de pasar necesidades.',
        'Pero la riqueza lo volvió impaciente y quiso tenerlo todo de una vez.',
        'Imaginó que dentro de la gallina habría un gran tesoro y la mató.',
        'Por dentro no encontró nada distinto de cualquier otra gallina.',
        'Así, por querer más, se quedó sin lo que ya recibía cada mañana.'],
      g: [['impaciente', 'Que no sabe esperar.', 'Estaba impaciente por abrir el regalo.'],
        ['tesoro', 'Conjunto de cosas muy valiosas.', 'Los piratas buscaban un tesoro.']],
      k: ['Un granjero pierde su gallina especial por querer todo ya.', 'La avaricia puede hacernos perder lo bueno que tenemos.', 'El granjero es impaciente.'],
      y: ['El granjero destruye la fuente de su riqueza para obtener ganancia inmediata.', 'Cuidar lo que produce valor importa más que agotarlo de golpe.', 'La abundancia cambia sus expectativas y apaga su prudencia.'],
      q: ['¿Qué encontró dentro de la gallina?', ['Un tesoro', 'Nada especial', 'Muchos huevos de oro'], 1, 'Era como cualquier otra.'],
      b: ['La paciencia del granjero creció con su riqueza.', false, 'Se volvió más impaciente.']
    },
    {
      t: 'El viento y el sol',
      s: ['El viento del norte y el sol discutían sobre cuál de los dos era más fuerte.',
        'Acordaron que ganaría quien lograra quitarle el abrigo a un viajero.',
        'El viento sopló primero con una violencia terrible.',
        'Cuanto más soplaba, más se envolvía el hombre en su abrigo.',
        'Luego llegó el turno del sol, que comenzó a brillar con suavidad.',
        'Poco a poco el viajero sintió calor y aflojó los botones.',
        'Finalmente se quitó el abrigo por su propia voluntad y siguió caminando contento.'],
      g: [['viajero', 'Persona que va de un lugar a otro.', 'El viajero pidió indicaciones.'],
        ['suavidad', 'Manera delicada de hacer algo.', 'Acarició al perro con suavidad.']],
      k: ['El sol gana porque usa calor suave en vez de fuerza.', 'Con amabilidad se consigue más que a empujones.', 'El viento es brusco; el sol, paciente.'],
      y: ['La presión provoca resistencia y la calidez facilita el cambio.', 'Persuadir respeta la decisión del otro; forzar suele cerrarlo.', 'El sol entiende lo que el viajero necesita para actuar.'],
      q: ['¿Qué hizo el viajero cuando sopló el viento?', ['Se abrigó más', 'Se quitó el abrigo', 'Volvió a casa'], 0, 'La fuerza hizo que se protegiera.'],
      b: ['El sol logró su objetivo con suavidad.', true, 'El calor llevó al hombre a quitarse el abrigo.']
    },
    {
      t: 'El perro y su reflejo',
      s: ['Un perro caminaba orgulloso con un buen trozo de carne en la boca.',
        'Al cruzar un puente, miró hacia abajo y vio a otro perro en el agua.',
        'Le pareció que aquel desconocido llevaba un pedazo mucho más grande.',
        'Decidido a quitárselo, abrió la boca para ladrar y atacar.',
        'En ese instante la carne cayó al río y la corriente se la llevó.',
        'El otro perro también se quedó sin nada, porque era su propio reflejo.',
        'El animal regresó con hambre, pensando en lo que había perdido por envidia.'],
      g: [['reflejo', 'Imagen que se ve en un espejo o en el agua.', 'Vi mi reflejo en la ventana.'],
        ['envidia', 'Malestar por lo que tiene otro.', 'Sintió envidia del juguete nuevo.']],
      k: ['Un perro pierde su comida por querer la de su reflejo.', 'Vale la pena cuidar lo que tenemos antes de envidiar.', 'El perro es ambicioso y se confunde.'],
      y: ['La comparación con una imagen engañosa cuesta una ventaja real.', 'Lo ajeno puede parecer mayor de lo que es; conviene comprobar antes de arriesgar.', 'El perro actúa por impulso.'],
      q: ['¿Quién era el otro perro?', ['El perro de un vecino', 'Su propio reflejo', 'Un lobo'], 1, 'Se vio a sí mismo en el agua.'],
      b: ['El perro terminó con dos trozos de carne.', false, 'Perdió el único que tenía.']
    },
    {
      t: 'La zorra y la cigüeña',
      s: ['Una zorra invitó a cenar a una cigüeña para gastarle una broma.',
        'Sirvió la sopa en un plato muy llano, del que la invitada no podía beber con su largo pico.',
        'La zorra se la terminó toda mientras fingía preocupación.',
        'La cigüeña dio las gracias y la invitó a su casa la semana siguiente.',
        'Allí presentó la comida en una jarra alta y de cuello estrecho.',
        'La cigüeña comía con facilidad, pero el hocico de la zorra no cabía.',
        'La zorra volvió con hambre y entendió cómo se había sentido su vecina.'],
      g: [['llano', 'Plano, poco profundo.', 'Puso las galletas en un plato llano.'],
        ['estrecho', 'Que tiene poco ancho.', 'Pasamos por un pasillo estrecho.']],
      k: ['La zorra recibe la misma broma que hizo.', 'Trata a los demás como te gustaría que te trataran.', 'La zorra es burlona; la cigüeña, ingeniosa.'],
      y: ['La respuesta en espejo obliga a la zorra a ocupar el lugar de su invitada.', 'La hospitalidad exige pensar en las necesidades del otro; devolver el daño enseña, pero no repara.', 'La cigüeña responde con calma y estrategia.'],
      q: ['¿Por qué la zorra no pudo comer en casa de la cigüeña?', ['No había comida', 'Su hocico no cabía en la jarra', 'Llegó tarde'], 1, 'El recipiente favorecía al pico largo.'],
      b: ['La zorra pensó en la comodidad de su invitada.', false, 'Quiso burlarse de ella.']
    },
    {
      t: 'Los hijos del labrador',
      s: ['Un labrador sufría al ver que sus hijos discutían por cualquier cosa.',
        'Un día les pidió que le llevaran un puñado de varas y las ató en un haz.',
        'Cada hijo intentó romper el haz con todas sus fuerzas, pero ninguno pudo.',
        'Entonces el padre desató las cuerdas y entregó una sola vara a cada uno.',
        'Todos las partieron sin el menor esfuerzo.',
        'El anciano explicó que ellos eran como aquellas varas.',
        'Unidos sería difícil vencerlos, pero separados cualquiera podría hacerles daño.'],
      g: [['labrador', 'Persona que trabaja la tierra.', 'El labrador sembró trigo.'],
        ['haz', 'Conjunto de cosas largas atadas juntas.', 'Cargaba un haz de leña.']],
      k: ['Un padre enseña a sus hijos que juntos son más fuertes.', 'Ayudarnos vale más que pelear.', 'El padre es sabio; los hijos aprenden.'],
      y: ['Una demostración concreta logra lo que los consejos no consiguieron.', 'La cooperación da resistencia; la división deja a cada uno expuesto.', 'El padre enseña con la experiencia en lugar de regañar.'],
      q: ['¿Cuándo pudieron romper las varas?', ['Cuando estaban atadas', 'Cuando estaban separadas', 'Nunca'], 1, 'Una sola vara cede con facilidad.'],
      b: ['El haz se rompió con facilidad.', false, 'Ningún hijo pudo romperlo.']
    },
    {
      t: 'El ratón de campo y el ratón de ciudad',
      s: ['Un ratón de campo recibió a su primo de la ciudad con granos y raíces.',
        'El visitante probó la cena y aseguró que en su casa se comía mucho mejor.',
        'Juntos viajaron a la ciudad y entraron en una despensa llena de queso y pasteles.',
        'Apenas empezaban el banquete cuando un gato apareció en la puerta.',
        'Corrieron a esconderse en un agujero oscuro, con el corazón acelerado.',
        'Cada vez que salían, algún nuevo peligro los obligaba a huir.',
        'El ratón de campo se despidió y dijo que prefería comer poco en paz.'],
      g: [['despensa', 'Lugar donde se guardan los alimentos.', 'Hay arroz en la despensa.'],
        ['banquete', 'Comida abundante y especial.', 'La boda terminó con un banquete.']],
      k: ['Un ratón descubre que prefiere su vida tranquila.', 'Tener más cosas no siempre significa estar mejor.', 'Un primo prefiere lujos; el otro, calma.'],
      y: ['La abundancia urbana tiene un costo que no se ve al principio.', 'Elegir bien implica pesar comodidades, riesgos y tranquilidad.', 'Cada ratón valora cosas distintas.'],
      q: ['¿Qué decidió el ratón de campo?', ['Quedarse en la ciudad', 'Volver a su vida tranquila', 'Atrapar al gato'], 1, 'Prefirió la paz a los manjares con peligro.'],
      b: ['En la ciudad comieron sin ninguna interrupción.', false, 'El gato y otros peligros los hicieron huir.']
    }
  ];

  const first = book.chapters[0];
  Object.assign(first, { stage: 1, stageTitle: STAGES[0] });
  book.chapters = [first, ...fables.map((f, i) => fable(i + 2, f))];
  book.description = '12 fábulas contadas con redacción propia, en 3 etapas, con guías, glosario y preguntas.';
})();
