// Inventario Tienda - comportamiento del sitio
(function () {
  // Menú desplegable en celulares
  var boton = document.querySelector('.menu-boton');
  var menu = document.getElementById('menu');
  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
    // Cierra el menú al elegir una opción
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('abierto');
        boton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Año actual en el pie de página
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
