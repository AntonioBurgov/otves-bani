/*
 * Scroll hero site · one small scroll plays the header video to its next point
 * The tall hero has three resting points (the start, the middle and the end of the video). Inside it,
 * a wheel tick, a short swipe or an arrow key glides the page to the next or previous point, and
 * ScrollHero draws the frames on the way. After the last point the page scrolls normally again.
 *
 * ScrollHeroSteps.init(section, { points: 3, duration: 1500 }) → { next(), index() } or null
 * Off when the visitor prefers reduced motion (the hero is then a single still screen).
 */
(function (root) {
  'use strict';

  function init(section, opts) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
    var points = opts.points || 3;
    var duration = opts.duration || 1500;
    var raf = 0;        // a glide is running
    var heading = 0;    // its direction: 1 down, -1 up
    var touching = false;
    var idle = 0;

    function top() { return section.getBoundingClientRect().top + window.scrollY; }
    function end() { return top() + section.offsetHeight - window.innerHeight; }
    function point(i) { return top() + (end() - top()) * i / (points - 1); }
    function index() {
      return Math.round((window.scrollY - top()) / Math.max(1, end() - top()) * (points - 1));
    }
    // The point a move in this direction leads to, or -1 when the page should scroll by itself
    function aim(dir) {
      var y = window.scrollY;
      if (y > end() + 2) return -1;
      if (dir > 0) { for (var i = 0; i < points; i++) if (point(i) > y + 2) return i; return -1; }
      for (var j = points - 1; j >= 0; j--) if (point(j) < y - 2) return j;
      return -1;
    }

    function stop() { if (raf) window.cancelAnimationFrame(raf); raf = 0; heading = 0; }

    function glide(i) {
      stop();
      var from = window.scrollY;
      var way = point(i) - from;
      var step = (end() - top()) / (points - 1);
      var ms = Math.max(450, Math.min(duration, duration * Math.abs(way) / step));
      var t0 = 0;
      heading = way > 0 ? 1 : -1;
      function frame(now) {
        if (!t0) t0 = now;
        var t = Math.min(1, (now - t0) / ms);
        var eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        window.scrollTo({ top: from + way * eased, behavior: 'instant' });
        if (t < 1) raf = window.requestAnimationFrame(frame); else { stop(); quietUntil = performance.now() + 1200; }
      }
      raf = window.requestAnimationFrame(frame);
    }

    // true: this move is ours, the browser must not scroll
    function move(dir) {
      if (raf && dir === heading) return true;
      var i = aim(dir);
      if (i < 0) return !!raf;
      glide(i);
      return true;
    }

    // Wheel and trackpad. A trackpad keeps sending a fading tail after the fingers lift: that tail is
    // swallowed, so one swipe is one step. A pause or a clearly stronger push counts as a new gesture.
    var lastAt = 0;
    var lastSize = 0;
    var quietUntil = 0;
    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      var now = performance.now();
      var size = Math.abs(e.deltaY) * (e.deltaMode ? 30 : 1);
      var fresh = now - lastAt > 160 || size > lastSize * 1.5 + 8;
      var dir = e.deltaY > 0 ? 1 : -1;
      lastAt = now;
      lastSize = size;
      if (!size) return;
      if (raf && (dir === heading || !fresh)) { e.preventDefault(); return; }
      if (!raf && now < quietUntil && !fresh) { e.preventDefault(); return; }
      quietUntil = 0;
      if (aim(dir) < 0) return;
      e.preventDefault();
      if (size >= 2) move(dir);
    }, { passive: false });

    // Touch: a short swipe is one step
    var startY = 0;
    var mode = '';      // '' undecided · 'step' ours · 'free' the browser's
    section.addEventListener('touchstart', function (e) {
      touching = true;
      startY = e.touches[0].clientY;
      mode = e.touches.length > 1 ? 'free' : '';
    }, { passive: true });
    section.addEventListener('touchmove', function (e) {
      if (mode === 'free' || e.touches.length > 1) return;
      var dy = startY - e.touches[0].clientY;
      if (!mode) {
        if (!dy) return;
        mode = raf || aim(dy > 0 ? 1 : -1) >= 0 ? 'step' : 'free';
        if (mode === 'free') return;
      }
      if (e.cancelable) e.preventDefault();
      if (mode === 'step' && Math.abs(dy) > 14) { move(dy > 0 ? 1 : -1); mode = 'done'; }
    }, { passive: false });
    ['touchend', 'touchcancel'].forEach(function (name) {
      window.addEventListener(name, function () { touching = false; settleSoon(); }, { passive: true });
    });

    window.addEventListener('keydown', function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target.closest && e.target.closest('input, select, textarea, button, summary, a') && e.key === ' ') return;
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      var dir = { ArrowDown: 1, PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 }[e.key];
      if (dir && (raf || aim(dir) >= 0) && move(dir)) e.preventDefault();
    });

    // Never rest between two points (a dragged scrollbar, a fast swipe back up from the page)
    function settleSoon() {
      window.clearTimeout(idle);
      idle = window.setTimeout(function () {
        var y = window.scrollY;
        if (raf || touching || y <= top() + 2 || y >= end() - 2) return;
        if (Math.abs(y - point(index())) > 2) glide(index());
      }, 160);
    }
    window.addEventListener('scroll', settleSoon, { passive: true });
    document.addEventListener('click', function (e) { if (e.target.closest('a[href^="#"]')) stop(); }, true);

    return {
      index: index,
      next: function () { return move(1); },
    };
  }

  root.ScrollHeroSteps = { init: init };
})(window);
