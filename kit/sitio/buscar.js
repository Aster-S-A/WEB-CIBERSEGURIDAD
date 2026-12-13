// Filtra la tabla «¿A quién se lo pido?» mientras se escribe (sin tildes ni mayúsculas).
(function () {
  var entrada = document.getElementById('buscar');
  var filas = document.querySelectorAll('#tabla-quien tbody tr');
  var vacio = document.getElementById('sin-resultados');
  if (!entrada) return;
  function normal(t) { return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  var textos = Array.prototype.map.call(filas, function (f) {
    return normal(f.textContent + ' ' + (f.getAttribute('data-claves') || ''));
  });
  entrada.addEventListener('input', function () {
    var palabras = normal(entrada.value).split(/\s+/).filter(Boolean);
    var visibles = 0;
    filas.forEach(function (f, i) {
      var ok = palabras.every(function (p) { return textos[i].indexOf(p) !== -1; });
      f.hidden = !ok;
      if (ok) visibles++;
    });
    vacio.hidden = visibles !== 0;
  });
})();
