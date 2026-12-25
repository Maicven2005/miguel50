# Miguel 50 · Invitación digital

Página estática, en español, con diseño original inspirado en el Sporting Cristal. Incluye las 15 fotos de Miguel, saludo y dedicatoria personalizados, cuenta regresiva en hora de Perú, información del evento, enlace de búsqueda en Google Maps, calendario y galería interactiva.

## 1. Publicación gratuita en GitHub Pages
1. Crea un repositorio público en GitHub, por ejemplo `miguel50`.
2. Extrae el ZIP y sube **todo el contenido** a la raíz del repositorio (incluidas las carpetas y el archivo `.nojekyll`). Confirma los cambios en la rama `main`.
3. En **Settings → Pages**, selecciona **Deploy from a branch**, rama **main**, carpeta **/ (root)** y guarda.
4. Una vez publicado, GitHub mostrará la dirección de tu página. Abre esa dirección y añade `generador.html` al final. Ejemplo ilustrativo: `https://TU-USUARIO.github.io/miguel50/generador.html`.

## 2. Generar enlaces
- Abre el generador publicado.
- Escribe el nombre de la persona o familia y, si deseas, una dedicatoria.
- Pulsa **Generar enlace**. Copia, revisa la invitación o usa **Compartir por WhatsApp**.
- Pulsa **Nueva invitación** para continuar. No requiere editar código ni crear archivos por cada persona.

## 3. Vista previa local (opcional)
Abre `generador.html` o `index.html` en tu navegador. Para pruebas más fiables, desde la carpeta ejecuta `python -m http.server 8000` y abre `http://localhost:8000/generador.html`. Un enlace local solo sirve en tu propio equipo. Cuando publiques el proyecto en GitHub, utiliza el generador de la página pública.

## Información
- Celebración: sábado 9 de enero de 2027, 6:00 p. m. (hora Lima).
- Dirección: Jr. Jirishanca y Urubamba A-230, Amarilis, Huánuco. Altura del Paradero 14, a media cuadra.
- Google Maps abre una búsqueda por dirección, no un pin exacto verificado.
- El calendario no presupone duración, pues no se ha confirmado la hora de cierre.
- Todos los mensajes se transmiten en la URL, sin una base de datos. No incluyas información sensible. Cualquier persona con el enlace puede abrirlo y los archivos de un repositorio público también son accesibles. 
- La etiqueta noindex solicita a los buscadores que no indexen las páginas; no las vuelve privadas.
- Fotografías familiares proporcionadas por Maicven. Escudo de Sporting Cristal utilizado como elemento temático, no como respaldo oficial del club. Tipografía Barlow Condensed, licenciada bajo SIL OFL 1.1.

## Edición Cinematic
- Entrada VIP con acabado metalizado, animación de flotación, partículas y perspectiva 3D mediante CSS.
- Retrato original y dorsal dorado. Camiseta conmemorativa generada como una imagen de producto, con inclinación interactiva (no es un modelo 3D de 360 grados).
- Carrusel con profundidad y 15 fotografías, avance por botones, teclado o deslizamiento táctil, más álbum completo desplegable y visor de imágenes.
- Botones con relieve visual y respuesta táctil, diseño adaptable y reducción de movimiento según la preferencia del dispositivo.
- Sin bibliotecas externas, base de datos ni servidor de aplicaciones. El generador anterior sigue usando enlaces con los parámetros `invitado` y `dedicatoria`.

## Música de fondo (opcional)
El reproductor está preparado para «Quiero vivir en los valles», de Leo Dan. No incluye ninguna grabación musical todavía.
1. Añade una copia de audio autorizada para su publicación en la ruta `assets/musica/quiero-vivir-en-los-valles.mp3`.
2. En `index.html`, establece el atributo `data-src` del elemento `backgroundMusic` a esa ruta y publica los cambios. Mientras esté vacío, el control permanece oculto, sin peticiones de audio.
3. La música empezará con el gesto de abrir la invitación, se repetirá y se podrá pausar desde el botón flotante. Si el navegador impide la reproducción automática, el botón permite iniciarla manualmente. El volumen se ajusta al 35 % cuando el navegador permite controlar el volumen programáticamente; en dispositivos que no lo permiten, rige el volumen del sistema. Conviene preparar el archivo con un nivel de audio moderado.
