# WannaVerse

Una biblioteca interactiva para leer, escuchar y practicar comprensión. Funciona como sitio estático en GitHub Pages.

## Experiencia

- Ruta por capítulos con narración del navegador, resaltado por frase y posición de lectura.
- Guías de comprensión, glosario, notas y frases favoritas.
- Exámenes con respuestas mezcladas, XP, racha diaria y misión diaria.
- Tarjetas de vocabulario con repaso programado.
- Biblioteca personal para crear capítulos y relato original **El faro de las preguntas**.
- Historial local sin cuenta y sincronización privada entre dispositivos al configurar Google y Supabase.

Las voces disponibles dependen del navegador y del sistema operativo. La sincronización utiliza una versión por cuenta y avisa si otro dispositivo ha cambiado los datos. El usuario puede elegir qué versión conservar. La importación del progreso local requiere confirmación y reemplaza el progreso de la cuenta.

## Ejecutar localmente

Se necesita Node.js 20 o posterior.

```sh
npm ci
npm run serve
```

Abrir http://localhost:3000. El sitio incluye los estilos y recursos compilados. Después de modificar clases de Tailwind, ejecutar `npm run build`. Para las pruebas, instalar Chrome o Chromium y ejecutar `npm test`. Se puede definir `CHROME_PATH` si el navegador está en otra ubicación.

## Activar el acceso con Google

La publicación funciona en modo local hasta completar esta configuración. El sitio no incluye claves privadas.

1. Crear un proyecto en [Supabase](https://supabase.com/dashboard). En **SQL Editor**, ejecutar `supabase/schema.sql`. La seguridad por filas limita cada registro a su propietario autenticado.
2. En **Authentication → URL Configuration**, establecer la URL pública completa del sitio como **Site URL** y añadirla a **Redirect URLs**, con barra final. Para esta publicación se espera `https://wanna033.github.io/wannaverse/`. Si se prueba localmente, añadir también `http://localhost:3000/`.
3. En [Google Auth Platform](https://console.cloud.google.com/auth/), configurar la pantalla de consentimiento y crear un cliente OAuth de tipo aplicación web. Añadir como URI de redirección autorizada la URL de callback que muestra el proveedor Google en Supabase, normalmente `https://<project-ref>.supabase.co/auth/v1/callback`. Configurar los usuarios de prueba si la aplicación de Google está en modo de prueba.
4. En **Supabase → Authentication → Providers → Google**, activar Google y guardar el Client ID y Client Secret de Google. El secreto se guarda únicamente en Supabase.
5. En `config.js`, colocar la URL del proyecto Supabase y su clave **publishable** o **anon** pública. Nunca usar una clave `service_role`, una clave secreta ni el secreto de Google en el sitio.
6. Publicar el cambio y probar con dos cuentas distintas. Comprobar que cada una recupera únicamente su propio historial en otro navegador.

La guía oficial de [Google con Supabase](https://supabase.com/docs/guides/auth/social-login/auth-google) detalla la configuración del proveedor.

## GitHub Pages

Publicar los archivos del proyecto en la raíz de la rama `main`. En **Settings → Pages**, elegir **Deploy from a branch**, rama `main` y carpeta `/ (root)`.

## Privacidad

Sin iniciar sesión, el progreso se guarda en el navegador. Con una cuenta configurada, el historial, notas, preferencias y libros creados se guardan en Supabase y se mantienen temporalmente en el dispositivo para recuperar cambios pendientes. Al cerrar sesión se elimina la copia activa de la cuenta, salvo los cambios pendientes que el usuario haya decidido conservar. En dispositivos compartidos, cerrar sesión y resolver cualquier sincronización pendiente.

Los textos de la biblioteca original del proyecto se conservan. Antes de distribuir públicamente material de terceros, comprobar los derechos correspondientes a las ediciones, traducciones e ilustraciones utilizadas.
