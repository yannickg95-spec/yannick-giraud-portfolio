// Size the Viewer embed iframe to each video's real aspect ratio, so 4:3 (or
// any non-16:9) films don't get black side bars. The /embed/<id> player posts
// its ratio (from the poster, or video metadata) once known.
(function () {
  var VIEWER_ORIGIN = 'https://viewer.yannickgiraud.com';
  window.addEventListener('message', function (e) {
    if (e.origin !== VIEWER_ORIGIN) return;
    var d = e.data;
    if (!d || d.type !== 'viewer:ratio' || !d.ratio || !isFinite(d.ratio)) return;
    var frames = document.querySelectorAll('.project-video iframe');
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow === e.source) {
        var f = frames[i];
        f.style.aspectRatio = String(d.ratio);
        // Cap the height to what a 16:9 frame would be at full width, so taller
        // (e.g. 4:3) videos don't grow bigger — they get a bit narrower instead.
        var wPct = Math.min(100, (9 / 16) * d.ratio * 100);
        f.style.width = wPct.toFixed(2) + '%';
        f.style.margin = '0 auto';
      }
    }
  });
})();
