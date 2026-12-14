/* ===== 精致特效脚本（零依赖） ===== */
(function () {
  // 只注入一次
  if (window.__fxInited) return;
  window.__fxInited = true;

  // 1. 鼠标跟随柔光晕
  var glow = document.createElement('div');
  glow.className = 'fx-glow';
  document.body.appendChild(glow);
  var gx = window.innerWidth / 2, gy = window.innerHeight / 2;
  var cx = gx, cy = gy;
  document.addEventListener('mousemove', function (e) {
    gx = e.clientX; gy = e.clientY;
    glow.style.opacity = '1';
  });
  (function loop() {
    cx += (gx - cx) * 0.08;
    cy += (gy - cy) * 0.08;
    glow.style.left = cx + 'px';
    glow.style.top = cy + 'px';
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseleave', function () { glow.style.opacity = '0'; });

  // 2. 顶部滚动进度条
  var progress = document.createElement('div');
  progress.className = 'fx-progress';
  document.body.appendChild(progress);
  function updateProgress() {
    var h = document.documentElement;
    var scrolled = h.scrollTop || document.body.scrollTop;
    var height = h.scrollHeight - h.clientHeight;
    var pct = height > 0 ? (scrolled / height) * 100 : 0;
    progress.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // 3. 点击涟漪（软化，避免干扰）
  document.addEventListener('click', function (e) {
    var r = document.createElement('div');
    r.className = 'fx-ripple';
    var size = 90;
    r.style.width = size + 'px';
    r.style.height = size + 'px';
    r.style.left = e.clientX + 'px';
    r.style.top = e.clientY + 'px';
    document.body.appendChild(r);
    setTimeout(function () { r.remove(); }, 720);
  });

  // 4. 卡片入场渐显上浮
  function initReveal() {
    var targets = document.querySelectorAll('.mdui-card, .banner-container, .articles-container');
    if (!targets.length) return;
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('fx-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          setTimeout(function () { el.classList.add('fx-visible'); }, i * 70);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach(function (el) {
      // 跳过已经可见的顶部 banner 避免首屏空白太久
      el.classList.add('fx-reveal');
      io.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();
