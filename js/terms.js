/* 「英文名詞」分頁：所有文字都當純文字處理 */
(function (S) {
  var HEAD = '<thead><tr><th>英文名詞</th><th>中文</th><th>白話說明</th></tr></thead>';
  function row(t) {
    return '<tr><td><b>' + S.esc(t.term) + '</b>' + (t.full ? '<span class="full">' + S.esc(t.full) + '</span>' : '') +
      '</td><td>' + S.esc(t.zh) + '</td><td>' + S.esc(t.desc) + '</td></tr>';
  }
  S.renderTerms = function (d) {
    var nav = [], count = 0;
    var h = '<div class="wrap"><h2>' + S.esc(d.title) + '</h2><p>' + S.esc(d.intro) + '</p><p class="note">' + S.esc(d.note) + '</p>';
    d.groups.forEach(function (g) {
      h += '<h3 class="group">' + S.esc(g.title) + '</h3>';
      g.sections.forEach(function (sec) {
        nav.push([sec.id, sec.nav]);
        h += '<div class="card terms" id="' + sec.id + '"><h3>' + S.esc(sec.title) + '</h3>' +
          (sec.note ? '<p class="note">' + S.esc(sec.note) + '</p>' : '');
        sec.topics.forEach(function (tp) {
          count += tp.terms.length;
          h += '<h4>' + S.esc(tp.title) + '</h4><div class="scroll"><table class="stack">' + HEAD + '<tbody>' +
            tp.terms.map(row).join('') + '</tbody></table></div>';
        });
        h += '</div>';
      });
    });
    return { html: h + '</div>', nav: nav, count: count };
  };
})(window.Site = window.Site || {});
