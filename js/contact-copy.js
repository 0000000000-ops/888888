/* 关于页：联系方式点击复制微信号 */
(function () {
  function bind() {
    document.querySelectorAll('.contact-card').forEach(function (card) {
      if (card.dataset.copyBound) return;
      card.dataset.copyBound = '1';
      card.addEventListener('click', function (e) {
        e.preventDefault();
        var linkEl = card.querySelector('.contact-link');
        var text = linkEl ? linkEl.textContent.trim() : '';
        if (!text) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { showToast('已复制：' + text); });
        } else {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); showToast('已复制：' + text); } catch (err) {}
          document.body.removeChild(ta);
        }
      });
    });
  }

  function showToast(msg) {
    var t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;left:50%;bottom:40px;transform:translateX(-50%);' +
      'background:rgba(0,0,0,.78);color:#fff;padding:10px 20px;border-radius:20px;' +
      'font-size:13px;z-index:99999;transition:opacity .3s;';
    document.body.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; }, 1600);
    setTimeout(function () { t.remove(); }, 2000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
