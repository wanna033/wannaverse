# Encargo de rediseño de WannaVerse

Trabaja autónomamente en este repositorio. Implementa y prueba los cambios de código y diseño. El presupuesto de esta ejecución de Claude es máximo 2,90 USD. Prioriza una experiencia coherente y funcional. No uses otros modelos de pago ni pidas claves. No publiques ni hagas push desde esta sesión. Codex hará la revisión y publicación final.

## Objetivo

Una biblioteca premium para aprender mientras se comprende cada libro. La experiencia debe ser sencilla, atractiva y accesible. Actualmente hay demasiados botones y demasiados controles visibles. Reduce la carga visual con navegación clara, una acción principal por pantalla y ajustes secundarios plegables. Diseña portada, biblioteca, ruta, lector, guía, práctica e historial como un sistema visual consistente. Adapta móvil y escritorio, teclado, foco visible y movimiento reducido.

## Contenido y aprendizaje

Lee los archivos relevantes y los cambios existentes, especialmente content/alicia.js, catalog-v5.js, original-books.js, index.html y coordinación. Conserva lo de Gemini y el acceso Google obligatorio con historial privado. El catálogo actual contiene principalmente resúmenes breves. Audita por libro cuántos capítulos y frases hay, separa capítulos completos, adaptaciones y guías. No presentes resúmenes como textos íntegros ni inventes capítulos. Para textos íntegros usa únicamente material de dominio público verificable o autorizado. No incorpores textos íntegros modernos sin autorización. Para los demás libros ofrece guías originales claramente identificadas y una vía de importar contenido autorizado. Documenta los libros que quedan pendientes y el origen de los textos. Conserva los 12 capítulos de Alicia y las aportaciones existentes.

Diseña una sesión de aprendizaje con lectura o escucha, una pregunta breve de comprensión, explicación del significado, progreso y repaso espaciado. Variación de actividades sin obligar a pulsar muchos botones. Evita gamificación que distraiga y conserva notas, favoritos y progreso.

## Audio y recursos

Mantén las pistas de Luis es-EC y 1.2x inicial, sincronización por reloj de audio, pausa, reanudación y salto. Los textos modificados necesitan marcas y pistas nuevas. Si no hay pista correspondiente, utiliza la alternativa de navegador existente e indica su alcance. No reproduzcas voz en segundo plano al navegar. No regeneres audio de pago.

Codex está creando ilustraciones SVG originales en assets/illustrations/wannaverse y un manifiesto visual en visual-scenes.js. No edites esos archivos. Prepara integración opcional mediante window.WannaVisualScenes con claves de id de libro y valores que contienen rutas de escenas, y conserva las ilustraciones de Alicia y las existentes. Diseña transiciones discretas vinculadas al capítulo o frase, con alternativa sin movimiento. Si el manifiesto aún no existe, tolera su ausencia.

Formato exacto del manifiesto visual de Codex
`window.WannaVisualScenes[book.id][chapter.id]` devuelve un arreglo de objetos `{src, caption, fromSentence}`. Los SVG incluyen movimiento ambiental con preferencia de movimiento reducido.

## Verificación

Conserva cambios concurrentes, sin reset ni borrado masivo. No incluyas credenciales. Ejecuta npm run build y npm test, corrige fallos y agrega pruebas útiles para navegación, contenido y controles. Actualiza README y coordinación con cambios y pendientes. Resume qué implementaste, qué probaste y qué contenido completo sigue faltando. No hagas afirmaciones de pruebas no ejecutadas.
