(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) document.querySelectorAll('svg.anim').forEach(function (v) { if (v.pauseAnimations) v.pauseAnimations(); });
  document.getElementById('y').textContent = new Date().getFullYear();

  // Texto que se escribe solo
  var roles = ['Desarrollador Full Stack', 'Java y MySQL en el backend', 'JavaScript en el frontend', 'Automatización con n8n'];
  var el = document.getElementById('typed');
  if (reduce) { el.textContent = roles[0]; }
  else {
    var r = 0, i = 0, del = false;
    (function tick() {
      var w = roles[r];
      el.textContent = w.slice(0, i);
      if (!del && i < w.length) { i++; setTimeout(tick, 70); }
      else if (!del) { del = true; setTimeout(tick, 1800); }
      else if (i > 0) { i--; setTimeout(tick, 35); }
      else { del = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
    })();
  }

  // Nav, barra de progreso y sección activa
  var nav = document.querySelector('.nav'), bar = document.querySelector('.progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav ul a'));
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('scrolled', y > 30);
    bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      a.classList.toggle('active', s && s.offsetTop - 140 <= y && s.offsetTop + s.offsetHeight - 140 > y);
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Aparición al hacer scroll y contadores
  function count(b) {
    var end = +b.getAttribute('data-count'), t0 = null;
    if (reduce) { b.textContent = end; return; }
    requestAnimationFrame(function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1);
      b.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    });
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(count);
      io.unobserve(e.target);
    });
  }, { threshold: .15 }) : null;
  document.querySelectorAll('.reveal').forEach(function (n) { io ? io.observe(n) : n.classList.add('in'); });

  // Inclinación 3D en cards y foto
  function tilt(node, max) {
    if (reduce || !matchMedia('(hover: hover)').matches) return;
    node.addEventListener('mousemove', function (e) {
      var r = node.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      node.style.transform = 'perspective(900px) rotateY(' + x * max + 'deg) rotateX(' + -y * max + 'deg)';
    });
    node.addEventListener('mouseleave', function () { node.style.transform = ''; });
  }
  document.querySelectorAll('.card').forEach(function (c) { tilt(c, 6); });
  tilt(document.getElementById('me'), 10);

  // Partículas doradas
  var cv = document.getElementById('dust');
  if (!reduce && cv.getContext) {
    var ctx = cv.getContext('2d'), ps = [], W, H;
    function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
    size(); addEventListener('resize', size);
    for (var k = 0; k < 55; k++) ps.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + .4, s: Math.random() * .35 + .1, o: Math.random() * .5 + .2 });
    (function loop() {
      ctx.clearRect(0, 0, W, H);
      ps.forEach(function (p) {
        p.y -= p.s; if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = 'rgba(212,175,55,' + p.o + ')'; ctx.fill();
      });
      requestAnimationFrame(loop);
    })();
  }

  // Copiar correo
  document.querySelectorAll('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function () {
        b.textContent = 'Correo copiado';
        setTimeout(function () { b.textContent = 'Copiar correo'; }, 1800);
      }).catch(function () {});
    });
  });
})();
