# WannaVerse

Biblioteca interactiva para leer, escuchar y practicar comprensión. El sitio se publica en [GitHub Pages](https://wanna033.github.io/wannaverse/).

## Funciones

- Lectura narrada con resaltado, posición de lectura y ajustes de audio.
- Guías, glosario, notas, frases favoritas y exámenes.
- XP, rachas, misión diaria y repaso programado de vocabulario.
- Creación de capítulos y relato original **El faro de las preguntas**.
- Catálogo de 11 libros, con 27 capítulos interactivos de El Principito organizados en cinco etapas.
- Escenas ilustradas, búsqueda por autor o título, filtros, desafío relámpago y tienda de gemas.
- Importación de libros en JSON desde la sección Crear.
- Acceso con Google mediante Firebase Authentication y sincronización privada con Cloud Firestore.

El acceso con Google es obligatorio para usar la interfaz. Al cerrar sesión, vuelve a aparecer la pantalla de acceso. Cada cuenta tiene su propio documento de progreso. Las reglas de Firestore limitan el acceso a su propietario. La sincronización detecta cambios simultáneos y permite elegir qué versión conservar.

## Desarrollo

Se necesita Node.js 20 o posterior.

```sh
npm ci
npm run build
npm run serve
```

Abrir http://localhost:3000. Para ejecutar las pruebas, instalar Chrome o Chromium y usar `npm test`. Se puede definir `CHROME_PATH` si el navegador está en otra ubicación. Las pruebas de cuentas utilizan un servicio simulado.

## Firebase

La configuración pública del proyecto está en `config.js`. La autenticación de Google está habilitada para el dominio `wanna033.github.io`. Los secretos de OAuth permanecen en Google Cloud.

Las reglas de seguridad están en `firestore.rules`. Para publicarlas con una cuenta autorizada y Firebase CLI:

```sh
firebase deploy --only firestore:rules --project wannaverse-e15c0de9
```

La interfaz exige una sesión de Google. Los archivos estáticos de GitHub Pages siguen siendo públicos. Los datos personales están protegidos por las reglas de Firestore. Las voces disponibles dependen del navegador y del sistema operativo.

## Narración

El catálogo incluye 153 pistas MP3 generadas con la voz neuronal sintética Luis es-EC. Incluyen lectura y guías para niños y jóvenes. La velocidad inicial es 1.2x y el reproductor conserva el tono. El texto y las escenas siguen las marcas temporales de la pista. Se puede pausar, continuar y saltar a una frase.

Las pistas se sirven con el sitio y no necesitan un servicio de voz durante la reproducción. Los textos personales y los fallos de carga usan la voz disponible del navegador. La voz puede variar según el dispositivo.

Para regenerar las pistas después de modificar el catálogo, instalar Python y `edge-tts==7.4.3` en un entorno virtual y ejecutar

```sh
python -m pip install edge-tts==7.4.3
python scripts/generate-narration.py
npm test
```

La generación requiere conexión al servicio de voz de Edge mediante una biblioteca no oficial. El servicio puede cambiar o dejar de estar disponible. Las pistas ya incluidas siguen funcionando sin regenerarlas.

## Publicación

GitHub Pages sirve la raíz de la rama `main`. Tras cambiar JavaScript de Firebase o clases de Tailwind, ejecutar `npm run build` y publicar los archivos generados.

Para actualizar el ZIP del proyecto, ejecutar `python scripts/package-project.py`. El paquete excluye dependencias instaladas y metadatos de Git.

## Privacidad

Al iniciar sesión, el usuario puede sincronizar historial, notas, preferencias y libros creados. Los cambios pendientes se conservan localmente hasta sincronizarse. En dispositivos compartidos, cerrar sesión al terminar.

Antes de distribuir material de terceros, comprobar los derechos correspondientes a las ediciones, traducciones e ilustraciones utilizadas.
