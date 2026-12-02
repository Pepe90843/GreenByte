# CuidaMe — documentación del proyecto

## Qué es

CuidaMe es un prototipo de interfaz para una app de acompañamiento y organización de cuidados cotidianos. Está pensado para personas con movilidad reducida, familiares y profesionales de apoyo. Su propósito es presentar apoyos personales, una agenda amable y un espacio donde la persona pueda compartir su historia.

La experiencia recoge el flujo inicial de los bocetos incluidos en `img/`: bienvenida, información sobre CuidaMe, acceso de muestra, registro y una pantalla de inicio de muestra con recursos y llamadas de emergencia.

## Ejecutar

Abre `index.html` directamente en un navegador moderno o sirve la carpeta raíz con un servidor estático. No se requiere instalación, compilación ni dependencias externas. La página utiliza tipografías del sistema.

## Organización

| Ruta | Responsabilidad |
| --- | --- |
| `index.html` | Bienvenida |
| `html/mas-informacion.html` | Información sobre CuidaMe |
| `html/ayuda.html` | Acceso de muestra y enlace al registro |
| `html/registro.html` | Formulario de ejemplo sin alta real |
| `html/inicio.html` | Pantalla de inicio de muestra hasta las llamadas de emergencia |
| `css/style.css` | Colores, tipografía, botones y estilos compartidos |
| `css/landing.css` | Pantalla de bienvenida |
| `css/onboarding.css` | Estilos de información, acceso y registro |
| `css/app.css` | Estilos de inicio e historia |
| `js/script.js` | Interacciones sencillas del formulario y avisos de demo |
| `img/` | Referencias visuales, icono circular de CuidaMe y favicon del sitio |

## Diseño y accesibilidad

- Paleta cálida: fondo marfil, verde azulado y salvia, con acentos amarillo suave y coral.
- Diseño adaptable: navegación lateral en escritorio y barra inferior en pantallas pequeñas; tarjetas en una o dos columnas según el espacio.
- Controles nativos, etiquetas comprensibles, estados `aria-pressed`, foco visible, enlace para saltar al contenido y avisos anunciados con `aria-live`.
- Las animaciones son decorativas y se reducen cuando el sistema solicita `prefers-reduced-motion`.
- La interfaz evita depender únicamente del color para indicar el estado seleccionado.
- El código utiliza HTML, CSS y JavaScript sencillos, con funciones y eventos DOM fáciles de seguir; no necesita frameworks ni herramientas de compilación.

## Alcance actual

El formulario de registro comprueba los datos, pero no crea una cuenta ni los envía. «Ver inicio de muestra» permite explorar la pantalla sin iniciar sesión. Las cuentas, los datos persistentes, Google, Apple, la biometría, los contactos SOS y el chat no están disponibles en este prototipo. El enlace `tel:112` está destinado únicamente a emergencias reales.

## Comprobación manual

1. Abrir la bienvenida y recorrer con teclado, comprobando «Saltar al contenido» y el foco visible.
2. Recorrer el flujo bienvenida → información → acceso y abrir «Ver inicio de muestra».
3. En el inicio móvil, comprobar la barra inferior; sus secciones pendientes deben avisar que no están disponibles. Comprobar también las cuatro opciones y que el SOS familiar informa de que no está configurado; verificar que el 112 conserva el enlace `tel:112`.
4. Probar las validaciones del formulario de registro y los controles para mostrar u ocultar contraseñas.
5. Comprobar el desplazamiento y la presentación en escritorio, tablet y móvil; activar también `prefers-reduced-motion`.
