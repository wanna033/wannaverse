# WannaVerse

Biblioteca interactiva de lectura, escucha y comprensión. El sitio está en [GitHub Pages](https://wanna033.github.io/wannaverse/).

## Experiencia

- Inicio, Biblioteca, Repaso y Perfil.
- Lectura por frases con narración, escenas ilustradas y posición guardada.
- Guías de comprensión, glosario, preguntas, notas y repaso programado.
- Acceso obligatorio con Google para usar la interfaz. Firestore guarda el progreso por cuenta.
- 33 entradas de catálogo. La mayoría son guías de ideas redactadas para el proyecto. Consulta `AUDITORIA_CONTENIDO.md` para conocer su alcance.

## Ilustraciones

Las láminas editoriales se sirven localmente y cambian según la posición de lectura. Combinan acuarelas ya presentes en el proyecto con composiciones de obras históricas acreditadas. Consulta `ARTWORK.md` y `assets/artwork/heritage/sources.json` para identificar las fuentes. Las animaciones respetan la preferencia de movimiento reducido.

## Desarrollo

Requiere Node.js 20 o posterior.

```sh
npm ci
npm run build
npm run serve
npm test
```

El servidor escucha en `http://localhost:3000`. Las pruebas de navegador requieren Chrome o Chromium. Se puede definir `CHROME_PATH`. Las pruebas de autenticación usan un servicio simulado.

Para reconstruir las láminas se necesitan Python, Pillow y Node.js. Ejecuta `python scripts/compose-editorial-art.py`. Las imágenes de origen ya están incluidas.

## Narración

El reproductor usa pistas locales de la voz neuronal sintética Luis es-EC cuando el texto coincide con la pista. La velocidad inicial es 1.2x. Si falta una pista, se utiliza la voz disponible del navegador.

Para reconstruir el proyecto desde los ZIP de GitHub, extrae `wannaverse-github.zip` y todos los archivos `wannaverse-audio-*.zip` en la misma carpeta. Los volúmenes de audio conservan sus rutas originales.

Para generar pistas se necesita Python y `edge-tts==7.4.3`. El servicio de voz de Edge es externo y no oficial. El proceso envía el texto público del catálogo a ese servicio.

```sh
python -m pip install edge-tts==7.4.3
python scripts/generate-narration.py --jobs 8
```

Si falla alguna pista, el manifiesto anterior se conserva. Las pistas generadas se reutilizan desde la caché temporal al repetir el proceso.

## Firebase

La configuración pública está en `config.js`. Las reglas de `firestore.rules` restringen los documentos personales a su propietario. GitHub Pages sirve archivos estáticos públicos. El inicio de sesión controla la interfaz y las reglas protegen el progreso personal.

Para desplegar reglas con una cuenta autorizada

```sh
firebase deploy --only firestore:rules --project wannaverse-e15c0de9
```
