/*
 * 首页 Banner 水波纹特效（基于 jquery.ripples）
 * 注意：主题自带 jQuery 1.10.2，这里用 noConflict 建独立别名，避免污染主题
 * 依赖：/js/vendor/jquery.min.js 和 /js/vendor/jquery.ripples.min.js 先加载
 */
(function () {
  // 我这个 jQuery 注册插件时的别名（ripples 插件挂到 $jq 上）
  var $jq = window.jQuery && window.jQuery.noConflict ? window.jQuery.noConflict(true) : null;

  // noConflict(true) 会把 $ 和 jQuery 都还给主题，返回的是本文件的 jQuery 实例
  // ripples 插件在加载时已挂到这个实例上，直接用 $jq 调用
  function init() {
    if (!$jq || !$jq.fn || !$jq.fn.ripples) return;
    var el = $jq('.banner-title');
    if (!el.length) return;

    // 只在首页/有 banner 的页面加，签名防重复
    if (el.attr('data-ripples-init')) return;
    el.attr('data-ripples-init', '1');

    try {
      $jq(el).ripples({
        resolution: 512,
        dropRadius: 20,
        perturbance: 0.04,
        interactive: true,
        crossOrigin: 'anonymous'
      });
    } catch (e) {
      // 图片跨域或环境不支持时静默失败，不影响页面
      console.warn('ripples init skipped:', e && e.message);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
