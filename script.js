(function () {
  var jahr = document.getElementById('jahr');
  if (jahr) jahr.textContent = String(new Date().getFullYear());

  var links = document.querySelectorAll('.sektionen a');
  if (!('IntersectionObserver' in window) || !links.length) return;
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });

  function setze(id) {
    links.forEach(function (a) { a.classList.remove('aktiv'); a.removeAttribute('aria-current'); });
    if (map[id]) { map[id].classList.add('aktiv'); map[id].setAttribute('aria-current', 'true'); }
  }

  var io = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (e) { if (e.isIntersecting) setze(e.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });

  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) io.observe(el);
  });
  setze('start');
})();
