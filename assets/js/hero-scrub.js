/*
 * Scroll hero site · scroll-scrubbed hero
 * Draws a WebP frame sequence on a canvas by scroll progress through a tall section. While frames are
 * still missing it blends the two around the gap; once they are all there it shows single, sharp frames. Frames load coarse to
 * fine (every 16th, 8th, 4th…), so any scroll position has a picture almost at once.
 *
 * ScrollHero.init(root, {
 *   desktop: { pattern: 'assets/frames/d/f{n}.webp', count: 192, focusX: 0.62 },
 *   mobile:  { pattern: 'assets/frames/m/f{n}.webp', count: 96,  focusX: 0.5 },
 *   smallBelow: 600,            // shortest viewport side under this uses the mobile set
 *   beats: [0, 0.34, 0.72],     // progress where data-beat becomes 1, 2, 3
 * })
 * root: the tall section; it holds a <canvas> and optionally an <img data-hero-poster>.
 * Sets root.style --p (0–1), root.dataset.beat and root.dataset.frame (1-based, for checks).
 */
(function (root) {
  'use strict';

  function pad(n, width) {
    var s = String(n);
    while (s.length < width) s = '0' + s;
    return s;
  }

  function init(section, opts) {
    var canvas = section.querySelector('canvas');
    var poster = section.querySelector('[data-hero-poster]');
    var ctx = canvas.getContext('2d', { alpha: false });
    var small = Math.min(window.innerWidth, window.innerHeight) < (opts.smallBelow || 600);
    var set = small ? opts.mobile : opts.desktop;
    var count = set.count;
    var focusX = set.focusX == null ? 0.5 : set.focusX;
    var beats = opts.beats || [0, 0.34, 0.72];
    var frames = new Array(count);
    var progress = 0;
    var target = 0;
    var raf = 0;
    var drawnOnce = false;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var saveData = !!(navigator.connection && navigator.connection.saveData);

    function src(i) { return set.pattern.replace('{n}', pad(i + 1, opts.pad || 3)); }

    function loadOrder(maxStride) {
      var seen = new Uint8Array(count);
      var out = [];
      function push(i) { if (i >= 0 && i < count && !seen[i]) { seen[i] = 1; out.push(i); } }
      push(0);
      push(count - 1);
      [16, 8, 4, 2, 1].forEach(function (stride) {
        if (stride < maxStride) return;
        for (var i = 0; i < count; i += stride) push(i);
      });
      return out;
    }

    function load(order) {
      var next = 0;
      var active = 0;
      function pump() {
        while (active < 6 && next < order.length) start(order[next++]);
      }
      function start(i) {
        active++;
        var img = new Image();
        img.decoding = 'async';
        if ('fetchPriority' in img) img.fetchPriority = i === 0 ? 'high' : 'low';
        img.src = src(i);
        var done = function () { active--; pump(); };
        var ready = img.decode ? img.decode() : new Promise(function (res, rej) { img.onload = res; img.onerror = rej; });
        ready.then(function () {
          frames[i] = img;
          if (!drawnOnce || Math.abs(i - progress * (count - 1)) <= 16) requestDraw();
        }, function () { /* a missing frame is skipped; neighbours cover it */ }).then(done);
      }
      pump();
    }

    function nearest(from, step) {
      for (var i = from; i >= 0 && i < count; i += step) if (frames[i]) return i;
      return -1;
    }

    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.round(canvas.clientWidth * dpr);
      var h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    }

    function cover(img, alpha) {
      var cw = canvas.width;
      var ch = canvas.height;
      var scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      var dw = img.naturalWidth * scale;
      var dh = img.naturalHeight * scale;
      ctx.globalAlpha = alpha;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, (cw - dw) * focusX, (ch - dh) / 2, dw, dh);
    }

    function draw() {
      var f = progress * (count - 1);
      var a = nearest(Math.floor(f), -1);
      var b = nearest(Math.min(count - 1, Math.floor(f) + 1), 1);
      if (a < 0) a = b;
      if (b < 0) b = a;
      if (a < 0) return;
      size();
      if (b - a === 1) {
        cover(frames[f - a < 0.5 ? a : b], 1);
      } else cover(frames[a], 1);
      if (b - a > 1) {
        var t = (f - a) / (b - a);
        if (t > 0.01) cover(frames[b], Math.min(1, t));
      }
      ctx.globalAlpha = 1;
      if (!drawnOnce) {
        drawnOnce = true;
        section.classList.add('is-ready');
        if (poster) poster.setAttribute('aria-hidden', 'true');
      }
      section.dataset.frame = String(Math.round(f) + 1);
    }

    function measure() {
      var r = section.getBoundingClientRect();
      var travel = r.height - window.innerHeight;
      var p = travel > 0 ? -r.top / travel : 0;
      return p < 0 ? 0 : p > 1 ? 1 : p;
    }

    function beatFor(p) {
      var beat = 1;
      for (var i = 0; i < beats.length; i++) if (p >= beats[i]) beat = i + 1;
      return String(beat);
    }

    function tick() {
      raf = 0;
      var diff = target - progress;
      progress = Math.abs(diff) < 0.0008 ? target : progress + diff * 0.2;
      section.style.setProperty('--p', progress.toFixed(4));
      var beat = reduced ? 'static' : beatFor(target);
      if (section.dataset.beat !== beat) section.dataset.beat = beat;
      draw();
      if (progress !== target) raf = window.requestAnimationFrame(tick);
    }

    function requestDraw() {
      if (!raf) raf = window.requestAnimationFrame(tick);
    }

    function onScroll() {
      var next = measure();
      if (next === target) return;
      target = next;
      requestDraw();
    }

    if (reduced) {
      section.classList.add('is-static');
      section.dataset.beat = 'static';
      progress = target = 1;
      load([count - 1]);
      window.addEventListener('resize', requestDraw, { passive: true });
      return { destroy: function () { window.removeEventListener('resize', requestDraw); } };
    }

    section.dataset.beat = '1';
    target = progress = measure();
    load(loadOrder(saveData ? 4 : 1));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('resize', requestDraw, { passive: true });
    requestDraw();

    return {
      get progress() { return progress; },
      destroy: function () {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        window.removeEventListener('resize', requestDraw);
        if (raf) window.cancelAnimationFrame(raf);
      },
    };
  }

  root.ScrollHero = { init: init };
})(window);
