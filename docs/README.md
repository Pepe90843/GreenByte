# CuidaMe — documentación del proyecto

## Qué es

CuidaMe es un prototipo de interfaz para una app de acompañamiento y organización de cuidados cotidianos. Está pensado para personas con movilidad reducida, familiares y profesionales de apoyo. Su propósito es presentar apoyos personales, una agenda amable y un espacio donde la persona pueda compartir su historia.

La experiencia recoge el flujo inicial de los bocetos incluidos en `img/`: bienvenida, información sobre CuidaMe, acceso de muestra y registro.

## Ejecutar

Abre `index.html` directamente en un navegador moderno o sirve la carpeta raíz con un servidor estático. No se requiere instalación, compilación ni dependencias externas. La página utiliza tipografías del sistema.

## Organización

| Ruta | Responsabilidad |
| --- | --- |
| `index.html` | Bienvenida |
| `html/mas-informacion.html` | Información sobre CuidaMe |
| `html/ayuda.html` | Acceso de muestra y enlace al registro |
| `html/registro.html` | Formulario de ejemplo sin alta real |
| `css/style.css` | Colores, tipografía, botones y estilos compartidos |
| `css/landing.css` | Pantalla de bienvenida |
| `css/onboarding.css` | Estilos de información, acceso y registro |
| `js/script.js` | Interacciones sencillas del formulario y avisos de demo |
| `img/` | Imágenes de referencia del producto |

## Diseño y accesibilidad

- Paleta cálida: fondo marfil, verde azulado y salvia, con acentos amarillo suave y coral.
- Diseño adaptable: navegación lateral en escritorio y barra inferior en pantallas pequeñas; tarjetas en una o dos columnas según el espacio.
- Controles nativos, etiquetas comprensibles, estados `aria-pressed`, foco visible, enlace para saltar al contenido y avisos anunciados con `aria-live`.
- Las animaciones son decorativas y se reducen cuando el sistema solicita `prefers-reduced-motion`.
- La interfaz evita depender únicamente del color para indicar el estado seleccionado.
- El código utiliza HTML, CSS y JavaScript sencillos, con funciones y eventos DOM fáciles de seguir; no necesita frameworks ni herramientas de compilación.

## Alcance actual

El formulario de registro comprueba los datos, pero no crea una cuenta ni los envía. El acceso, las cuentas, los datos persistentes, Google, Apple, la biometría y el chat no están disponibles en este prototipo.

## Comprobación manual

1. Abrir la bienvenida y recorrer con teclado, comprobando «Saltar al contenido» y el foco visible.
2. Recorrer el flujo bienvenida → información → acceso → registro y probar los enlaces para volver en móvil.
3. Probar las validaciones del formulario de registro y los controles para mostrar u ocultar contraseñas.
4. Comprobar el desplazamiento y la presentación en escritorio, tablet y móvil; activar también `prefers-reduced-motion`.
