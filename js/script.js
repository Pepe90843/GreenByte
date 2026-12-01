// Muestra un mensaje breve después de una acción.
let temporizadorMensaje;

function mostrarMensaje(texto) {
  const mensaje = document.querySelector('#toast');

  if (!mensaje) {
    return;
  }

  mensaje.textContent = texto;
  mensaje.classList.add('is-visible');
  window.clearTimeout(temporizadorMensaje);

  temporizadorMensaje = window.setTimeout(function () {
    mensaje.classList.remove('is-visible');
  }, 2800);
}

// Comprueba el formulario de muestra sin enviar ni guardar los datos.
const formularioRegistro = document.querySelector('#registro-form');

if (formularioRegistro) {
  formularioRegistro.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const contrasena = document.querySelector('#contrasena').value;
    const confirmar = document.querySelector('#confirmar').value;

    if (contrasena !== confirmar) {
      mostrarMensaje('Las contraseñas no coinciden.');
    } else {
      mostrarMensaje('Formulario de ejemplo correcto. No se ha creado ninguna cuenta.');
      formularioRegistro.reset();

      botonesContrasena.forEach(function (boton) {
        const campo = document.querySelector('#' + boton.dataset.passwordToggle);
        const nombreCampo = boton.dataset.passwordToggle === 'confirmar'
          ? 'confirmación de contraseña'
          : 'contraseña';

        campo.type = 'password';
        boton.setAttribute('aria-pressed', 'false');
        boton.setAttribute('aria-label', 'Mostrar ' + nombreCampo);
      });
    }
  });
}

// Permite mostrar u ocultar las contraseñas del formulario de muestra.
const botonesContrasena = document.querySelectorAll('[data-password-toggle]');

botonesContrasena.forEach(function (boton) {
  boton.addEventListener('click', function () {
    const campo = document.querySelector('#' + boton.dataset.passwordToggle);
    const mostrar = campo.type === 'password';
    const nombreCampo = boton.dataset.passwordToggle === 'confirmar'
      ? 'confirmación de contraseña'
      : 'contraseña';

    campo.type = mostrar ? 'text' : 'password';
    boton.setAttribute('aria-pressed', String(mostrar));
    boton.setAttribute('aria-label', (mostrar ? 'Ocultar ' : 'Mostrar ') + nombreCampo);
  });
});

// Las opciones que requieren servicios externos solo explican el límite del prototipo.
const accionesDeMuestra = document.querySelectorAll('[data-demo-message]');

accionesDeMuestra.forEach(function (accion) {
  accion.addEventListener('click', function () {
    mostrarMensaje(accion.dataset.demoMessage);
  });
});

// Marca la tarjeta de perfil que se ha elegido.
const opcionesPerfil = document.querySelectorAll('.profile-option input');

opcionesPerfil.forEach(function (opcion) {
  opcion.addEventListener('change', function () {
    opcionesPerfil.forEach(function (otraOpcion) {
      otraOpcion.parentElement.classList.remove('is-selected');
    });

    opcion.parentElement.classList.add('is-selected');
  });
});

// Resalta las necesidades marcadas.
const opcionesNecesidad = document.querySelectorAll('.need-option input');

opcionesNecesidad.forEach(function (opcion) {
  opcion.addEventListener('change', function () {
    if (opcion.checked) {
      opcion.parentElement.classList.add('is-selected');
    } else {
      opcion.parentElement.classList.remove('is-selected');
    }
  });
});

// Añade un recordatorio de ejemplo en la pantalla de inicio.
const botonRecordatorio = document.querySelector('#add-reminder');

if (botonRecordatorio) {
  botonRecordatorio.addEventListener('click', function () {
    const listaAgenda = document.querySelector('#agenda-list');
    const recordatorio = document.createElement('article');

    recordatorio.classList.add('home-event');
    recordatorio.innerHTML =
      '<span class="event-date">HOY<br><strong>Nuevo</strong></span>' +
      '<span class="event-symbol">♡</span>' +
      '<div><h3>Un nuevo recordatorio</h3>' +
      '<p>Recuerda reservar un momento para ti</p></div>';

    listaAgenda.appendChild(recordatorio);
    mostrarMensaje('Recordatorio añadido a tu agenda.');
  });
}
