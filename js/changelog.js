/* 頁尾的更新紀錄，三個分頁共用 */
(function (S) {
  S.renderChangelog = function (d) {
    return {
      html: '<div class="wrap"><h2>' + S.esc(d.title) + '</h2>' + S.list(d.entries.map(function (e) {
        return '<li><b>' + S.esc(e.date) + '：</b>' + e.text + '</li>';
      }), 'dates') + '</div>',
      nav: ['log', d.nav]
    };
  };
})(window.Site = window.Site || {});
