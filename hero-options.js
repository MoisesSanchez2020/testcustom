(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.hero-media, .hero-chip-video').forEach(function (v) {
    if (!(v instanceof HTMLVideoElement)) return;
    if (reduce) {
      try { v.pause(); } catch (e) {}
      return;
    }
    // Play the hero clip slightly under real time so the structure is easy to read; the chip stays at normal speed.
    if (v.classList.contains('hero-media')) {
      try { v.playbackRate = 0.8; } catch (e) {}
      v.addEventListener('loadedmetadata', function () {
        try { v.playbackRate = 0.8; } catch (e2) {}
      });
      v.addEventListener('play', function () {
        try { v.playbackRate = 0.8; } catch (e2) {}
      });
    }
    var p = v.play();
    if (p && typeof p.catch === 'function') p.catch(function () {});
  });

  // Keep the blurred fill in sync with the sharp fit video
  if (!reduce) {
    document.querySelectorAll('.hero--video, .hero--reveal').forEach(function (hero) {
      var fit = hero.querySelector('.hero-media--fit');
      var blur = hero.querySelector('.hero-media--blur');
      if (!fit || !blur) return;
      var syncing = false;
      function sync() {
        if (syncing) return;
        if (Math.abs((blur.currentTime || 0) - (fit.currentTime || 0)) > 0.35) {
          syncing = true;
          try { blur.currentTime = fit.currentTime; } catch (e) {}
          syncing = false;
        }
      }
      fit.addEventListener('play', function () { blur.play().catch(function () {}); });
      fit.addEventListener('timeupdate', sync);
    });
  }

  var slideshow = document.querySelector('.hero--slideshow');
  if (slideshow && !reduce) {
    var slides = Array.prototype.slice.call(slideshow.querySelectorAll('.hero-slide'));
    var dots = Array.prototype.slice.call(slideshow.querySelectorAll('.hero-dot'));
    var i = 0;
    var timer = null;
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, idx) { s.classList.toggle('is-active', idx === i); });
      dots.forEach(function (d, idx) { d.classList.toggle('is-active', idx === i); });
    }
    function next() { go(i + 1); }
    function start() {
      stop();
      timer = setInterval(next, 5000);
    }
    function stop() { if (timer) clearInterval(timer); timer = null; }
    dots.forEach(function (d) {
      d.addEventListener('click', function () {
        go(parseInt(d.getAttribute('data-dot'), 10) || 0);
        start();
      });
    });
    start();
  }

  document.querySelectorAll('.hero--slides').forEach(function (hero) {
    var slides = Array.prototype.slice.call(hero.querySelectorAll('.hero-slide'));
    if (slides.length < 2) return;
    if (reduce) return;
    var i = 0;
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, idx) {
        var on = idx === i;
        if (on) {
          s.classList.remove('is-active');
          void s.offsetWidth;
          s.classList.add('is-active');
        } else {
          s.classList.remove('is-active');
        }
      });
    }
    setInterval(function () { go(i + 1); }, 5000);
  });

  var chip = document.querySelector('[data-chip-video]');
  if (chip && !reduce) {
    var cv = chip.querySelector('video');
    if (cv) {
      var cp = cv.play();
      if (cp && typeof cp.catch === 'function') cp.catch(function () {});
      chip.addEventListener('click', function () {
        if (cv.paused) cv.play().catch(function () {});
        else cv.pause();
      });
    }
  }
})();
