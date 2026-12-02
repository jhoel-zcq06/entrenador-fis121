/**
 * Registro modular de unidades FIS121 (UTFSM).
 * Para agregar nuevas clases o módulos en el futuro, basta con crear un nuevo archivo
 * en data/ que invoque window.FIS121_REGISTER_UNIT(...) y cargarlo en index.html.
 * El progreso del usuario en localStorage está indexado por ID estable de cada ejercicio,
 * por lo que agregar o reordenar unidades nunca borra el progreso previo.
 */
(function () {
  window.FIS121_DATA = window.FIS121_DATA || {
    course: 'FIS121',
    institution: 'Universidad Técnica Federico Santa María (UTFSM)',
    term: '2S 2026 — Entrenador Global / Recuperativo',
    units: [],
  };

  window.FIS121_REGISTER_UNIT = function (unit) {
    const idx = window.FIS121_DATA.units.findIndex((u) => u.id === unit.id);
    if (idx >= 0) {
      window.FIS121_DATA.units[idx] = unit;
    } else {
      window.FIS121_DATA.units.push(unit);
    }
  };
})();
