// Relato original de WannaVerse. Se carga como parte de la biblioteca.
window.WannaOriginalBooks = [{
  id: 'faro-preguntas',
  title: 'El faro de las preguntas',
  author: 'WannaVerse',
  year: '2026',
  badge: 'Relato original',
  ageTag: 'Niños y jóvenes',
  accent: 'from-emerald-600 via-teal-700 to-slate-900',
  emoji: '🔦',
  description: 'Una aprendiz de farera descubre cómo observar, preguntar y comprobar sus ideas.',
  chapters: [
    {
      id:'faro-1', number:1, title:'La luz que faltaba', duration:'2 min', xp:50,
      sentences:[
        'Al caer la tarde, Mara subió al faro y encontró apagada la luz pequeña del balcón.',
        'Pensó que el viento la había vencido, porque las cuerdas de la terraza temblaban.',
        'Antes de tocar nada, miró el cielo y descubrió que la lámpara seguía conectada.',
        'Su abuelo le propuso anotar lo que veía y separar sus observaciones de sus suposiciones.',
        'Mara escribió que la luz estaba apagada y dejó la explicación del viento como una pregunta.'
      ],
      glossary:{
        observación:{meaning:'Información que obtenemos al mirar o escuchar con atención.',example:'Anotar que una planta tiene tres hojas es una observación.'},
        suposición:{meaning:'Una idea que creemos posible y todavía necesitamos comprobar.',example:'Pensar que alguien regó la planta sin haberlo visto es una suposición.'}
      },
      guide:{
        kids:{summary:'Mara ve una luz apagada y se pregunta qué pasó.',meaning:'Primero podemos contar lo que vimos y después buscar una explicación.',characters:'Mara pregunta y su abuelo la ayuda a ordenar sus ideas.'},
        teens:{summary:'La aprendiz reconoce que su primera explicación surge de una coincidencia.',meaning:'Distinguir datos e interpretaciones permite investigar con más claridad.',characters:'El abuelo fomenta un registro cuidadoso antes de sacar conclusiones.'}
      },
      quiz:[
        {type:'choice',question:'¿Qué observó directamente Mara?',options:['La luz estaba apagada','El viento rompió la lámpara','Su abuelo quitó la lámpara'],correct:0,explanation:'Mara vio la luz apagada. La causa todavía era una pregunta.'},
        {type:'choice',question:'¿Por qué escribió la idea del viento como pregunta?',options:['Porque ya había resuelto el problema','Porque aún no había comprobado la causa','Porque no vio las cuerdas'],correct:1,explanation:'Una explicación posible necesita pruebas antes de convertirse en una conclusión.'}
      ]
    },
    {
      id:'faro-2', number:2, title:'Una prueba pequeña', duration:'2 min', xp:60,
      sentences:[
        'Mara y su abuelo revisaron el interruptor de la lámpara desde el interior del faro.',
        'Encontraron una etiqueta que indicaba que la luz del balcón se encendía después del anochecer.',
        'Esperaron junto a la ventana y observaron cómo la luz se encendía al oscurecer.',
        'Mara comparó la hora con su nota anterior y comprendió que había llegado demasiado pronto.',
        'Guardó la pregunta sobre el viento y anotó la nueva evidencia al lado.'
      ],
      glossary:{
        evidencia:{meaning:'Información que ayuda a evaluar una idea.',example:'Una foto con la hora puede ayudar a comprobar cuándo floreció una planta.'},
        comparar:{meaning:'Examinar dos cosas para encontrar semejanzas o diferencias.',example:'Puedes comparar tus notas de ayer con las de hoy.'}
      },
      guide:{
        kids:{summary:'Mara espera a que oscurezca y ve encenderse la luz.',meaning:'Una prueba sencilla puede ayudar a responder una pregunta.',characters:'Mara y su abuelo esperan y observan juntos.'},
        teens:{summary:'La observación del encendido permite revisar la hipótesis inicial.',meaning:'Una prueba útil compara lo esperado con lo que ocurre.',characters:'Mara registra el resultado y actualiza su explicación.'}
      },
      quiz:[
        {type:'choice',question:'¿Qué ayudó a explicar la luz apagada?',options:['Esperar hasta el anochecer','Ignorar la etiqueta','Mover las cuerdas'],correct:0,explanation:'Al esperar, Mara observó que la luz se encendía al oscurecer.'},
        {type:'choice',question:'¿Qué hizo Mara con la evidencia nueva?',options:['La borró','La añadió a sus notas','La convirtió en una certeza sobre el viento'],correct:1,explanation:'Mara conservó la pregunta y registró lo que había observado.'}
      ]
    },
    {
      id:'faro-3', number:3, title:'El cuaderno compartido', duration:'2 min', xp:70,
      sentences:[
        'A la mañana siguiente, Mara llevó su cuaderno al pueblo y se lo mostró a su amiga Inés.',
        'Inés preguntó si la luz se encendía a la misma hora durante todo el año.',
        'Las dos decidieron observar el faro una vez por semana y registrar la hora del anochecer.',
        'Dibujaron una tabla con la fecha, la hora y una nota sobre el cielo.',
        'Mara descubrió que una buena pregunta podía convertirse en un proyecto compartido.'
      ],
      glossary:{
        registrar:{meaning:'Guardar información de forma ordenada para consultarla después.',example:'Registrar la temperatura cada día permite comparar semanas.'},
        proyecto:{meaning:'Un conjunto de tareas organizadas para alcanzar una meta.',example:'Un equipo puede preparar un proyecto para cuidar el jardín del colegio.'}
      },
      guide:{
        kids:{summary:'Mara e Inés preparan una tabla para observar el faro.',meaning:'Compartir preguntas nos ayuda a aprender en equipo.',characters:'Inés propone una pregunta nueva y Mara organiza las notas.'},
        teens:{summary:'Las amigas convierten una observación puntual en un seguimiento semanal.',meaning:'Un registro constante permite estudiar cambios a lo largo del tiempo.',characters:'Ambas colaboran y definen qué datos necesitan recoger.'}
      },
      quiz:[
        {type:'choice',question:'¿Qué datos decidieron anotar?',options:['Fecha, hora y estado del cielo','Solo el nombre del faro','El color de sus cuadernos'],correct:0,explanation:'La tabla reúne fecha, hora y una nota sobre el cielo.'},
        {type:'choice',question:'¿Qué permite observar un registro semanal?',options:['Cambios a lo largo del tiempo','La causa de cualquier suceso sin pruebas','El futuro con certeza'],correct:0,explanation:'Comparar registros de distintas semanas ayuda a reconocer cambios.'}
      ]
    }
  ]
}];
