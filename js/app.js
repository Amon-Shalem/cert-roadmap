/* 載入資料、畫出三個分頁，然後處理分頁切換 */
(function (S) {
  var FILES = ['roadmap', 'resources', 'terms', 'changelog'];

  function $(sel) { return document.querySelector(sel); }

  // 手機版表格：每格加上欄名，讓窄螢幕能把表格改成直排
  function labelTables() {
    document.querySelectorAll('.stack td:not([data-l])').forEach(function (c) {
      var i = 0, p = c;
      while ((p = p.previousElementSibling)) i += p.colSpan;
      var h = c.closest('table').rows[0].cells[i];
      c.dataset.l = h ? h.textContent : '';
    });
  }

  // 依網址的 #錨點 決定顯示哪個分頁
  function route() {
    var h = decodeURIComponent(location.hash.slice(1));
    var el = h && document.getElementById(h);
    var box = el && el.closest('[data-view]');
    var v = box ? box.dataset.view : (document.body.dataset.show || 'map');
    document.body.dataset.show = v;
    document.querySelectorAll('.tabs a').forEach(function (a) {
      if (a.dataset.tab === v) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (el) el.scrollIntoView();
  }

  function render(d) {
    var map = S.renderRoadmap(d.roadmap), res = S.renderResources(d.resources),
        term = S.renderTerms(d.terms), log = S.renderChangelog(d.changelog);
    $('#roadmap').innerHTML = map.map;
    $('main[data-view="map"]').innerHTML = map.sections;
    $('#resources').innerHTML = res.html;
    $('#terms').innerHTML = term.html;
    $('#log').innerHTML = log.html;
    $('nav[data-view="map"]').innerHTML = S.navLinks(map.nav.concat([log.nav]));
    $('nav[data-view="res"]').innerHTML = S.navLinks(res.nav.concat([log.nav]));
    $('nav[data-view="term"]').innerHTML = S.navLinks(term.nav.concat([log.nav]));
    labelTables();
    if (S.decorate) S.decorate();
  }

  addEventListener('hashchange', route);
  route();
  Promise.all(FILES.map(function (f) {
    return fetch('data/' + f + '.json').then(function (r) {
      if (!r.ok) throw new Error(f + '.json：' + r.status);
      return r.json();
    });
  })).then(function (list) {
    var d = {};
    FILES.forEach(function (f, i) { d[f] = list[i]; });
    render(d);
    route();
  }).catch(function (e) {
    $('main[data-view="map"]').innerHTML = '<section class="band"><div class="wrap"><p class="note">內容載入失敗（' +
      S.esc(e.message) + '）。如果是直接開啟本機檔案，請改用本機伺服器，例如 python3 -m http.server。</p></div></section>';
  });
})(window.Site = window.Site || {});
