/*
 * 修复 Materialis 主题在项目页（/888888/）下 JS 路径 404 的问题
 * 主题 layout.ejs 里硬编码了 /js/main.js 等绝对路径，项目页部署会失效
 * 本脚本用正确的 base 路径重新加载这些 JS，让侧边栏/主题切换等交互恢复
 */
(function () {
  // 从当前脚本 src 推断 base 路径（本脚本经 url_for 引入，一定带 /888888 前缀）
  var scripts = document.querySelectorAll('script[src*="geo-path-fix.js"]');
  var base = '/';
  if (scripts.length) {
    var src = scripts[0].getAttribute('src');
    var idx = src.indexOf('/js/geo-path-fix.js');
    if (idx > 0) base = src.substring(0, idx) + '/';
  }

  // 主题硬编码、404 掉的 4 个 JS，按正确路径重新加载
  var files = [
    { src: 'js/main.js', type: 'module' },
    { src: 'js/widgets/appbar.js' },
    { src: 'js/widgets/sidebar.js' },
    { src: 'js/page-transition.js' }
  ];

  files.forEach(function (f) {
    var s = document.createElement('script');
    s.src = base + f.src;
    if (f.type) s.type = f.type;
    document.body.appendChild(s);
  });
})();
