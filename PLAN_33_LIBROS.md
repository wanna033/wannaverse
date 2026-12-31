# Plan para llegar a 33 libros

Hoy hay 12: faro, Principito, Alicia, Esopo y 8 guías de obras modernas. Faltan 21.

Las 8 obras modernas tienen derechos de autor: pueden tener guías más amplias, pero no el texto completo sin permiso.

## 21 candidatos clásicos

Son propuestas. Antes de incluir cada uno hay que verificar su dominio público en los países de publicación y, si es una traducción, los derechos del traductor.

**Escritos en español** (no necesitan traducción)
1. Don Quijote de la Mancha – Cervantes
2. Lazarillo de Tormes – anónimo
3. La vida es sueño – Calderón de la Barca
4. María – Jorge Isaacs
5. Marianela – Benito Pérez Galdós
6. Cuentos de la selva – Horacio Quiroga
7. La Edad de Oro – José Martí
8. Niebla – Miguel de Unamuno

**En otros idiomas** (hace falta una traducción libre o propia)

9. La isla del tesoro – Stevenson
10. Viaje al centro de la Tierra – Verne
11. La vuelta al mundo en ochenta días – Verne
12. Veinte mil leguas de viaje submarino – Verne
13. Frankenstein – Mary Shelley
14. Las aventuras de Tom Sawyer – Mark Twain
15. Mujercitas – Louisa May Alcott
16. El mago de Oz – L. Frank Baum
17. Las aventuras de Pinocho – Collodi
18. El libro de la selva – Kipling
19. Cuento de Navidad – Dickens
20. Orgullo y prejuicio – Jane Austen
21. La metamorfosis – Kafka

## Cómo hacerlo sin errores

- **Texto íntegro:** descargar cada obra de una fuente verificable (Project Gutenberg o Wikisource) y convertirla con un script que separe los capítulos. Así el texto no se reescribe de memoria.
- **Adaptación:** redacción propia capítulo por capítulo, como Alicia. Es más corta y debe etiquetarse como adaptación.
- Cada tanda debe pasar `npm test` antes de la siguiente.
- El audio de Luis se genera al final, cuando el texto esté revisado. Los textos íntegros ocupan mucho como MP3 y pueden superar lo que conviene alojar en GitHub Pages.
