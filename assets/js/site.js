// Class list filters: type / topic / level / teacher. Works from ?topic=... links too.
(function () {
  var box = document.querySelector('[data-filters]');
  var list = document.querySelector('[data-class-list]');
  if (!box || !list) return;
  var state = { kind: '', topic: '', level: '', teacher: '' };
  var params = new URLSearchParams(location.search);
  Object.keys(state).forEach(function (k) { if (params.get(k)) state[k] = params.get(k); });

  function apply() {
    box.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(state[b.dataset.filter] === b.dataset.value));
    });
    var shown = 0;
    list.querySelectorAll('.card').forEach(function (card) {
      var ok = (!state.kind || card.dataset.kind === state.kind) &&
               (!state.topic || card.dataset.topics.split(' ').indexOf(state.topic) > -1) &&
               (!state.level || card.dataset.level === state.level) &&
               (!state.teacher || card.dataset.teachers.split(' ').indexOf(state.teacher) > -1);
      card.hidden = !ok; if (ok) shown++;
    });
    document.querySelector('[data-empty]').hidden = shown > 0;
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    state[b.dataset.filter] = b.dataset.value;
    var q = new URLSearchParams();
    Object.keys(state).forEach(function (k) { if (state[k]) q.set(k, state[k]); });
    history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
    apply();
  });
  apply();
})();
