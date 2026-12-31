# Láminas de WannaVerse

Las láminas usadas como portadas combinan recortes y composiciones editoriales de obras históricas con acuarelas existentes del proyecto. Son imágenes editoriales y pueden representar ideas del capítulo de forma simbólica. El lector ya no muestra láminas entre las frases.

Las fuentes exactas, enlaces y créditos de cada archivo están en `assets/artwork/heritage/sources.json`. Entre las ediciones utilizadas figuran los paisajes de Albrecht Dürer, las ilustraciones de Arthur Rackham para *Peter Pan in Kensington Gardens*, *Snowdrop and Other Tales* y *Aesop’s Fables*, y las ilustraciones de John Tenniel para *The Nursery Alice*.

Las portadas de la biblioteca se generan con `node scripts/build-library-covers.cjs`. Sus créditos individuales se guardan en `assets/library-covers/credits.json`.

Los archivos de `assets/covers` y `book-covers.js` son borradores de búsqueda del colaborador. Algunas imágenes no corresponden a sus títulos. La interfaz utiliza las portadas editoriales verificadas en `assets/library-covers`.

Las acuarelas identificadas como «Acuarela del proyecto» proceden de los archivos existentes del catálogo. No se ha verificado su autoría original.

El script `scripts/compose-editorial-art.py` genera las composiciones WebP y `editorial-scenes.js` a partir de las fuentes locales. El script de importación sirve para reconstruir las fuentes desde las cachés de descarga utilizadas durante la preparación.
