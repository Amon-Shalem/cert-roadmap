/* 「學習資源」分頁 */
(function (S) {
  function sublist(l) { return '<h4>' + S.esc(l.title) + '</h4>' + S.list(l.items.map(S.item)); }
  function card(c) {
    var cls = 'card' + (c.wide ? ' wide' : '') + (c.highlight ? ' you' : '');
    var h = '<div class="' + cls + '" id="' + c.id + '"><h3>' + S.esc(c.title) + '</h3>';
    if (c.start) h += '<p class="start"><b>從哪裡開始：</b>' + c.start + '</p>';
    if (c.steps) h += '<h4>建議讀書順序</h4><ol class="steps">' + c.steps.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>';
    if (c.columns) h += '<div class="sub">' + c.columns.map(function (col) { return '<div>' + col.map(sublist).join('') + '</div>'; }).join('') + '</div>';
    if (c.lists) h += c.lists.map(sublist).join('');
    h += '<div class="qa"><h4>樣題與模擬考</h4>' + S.list(c.practice.map(S.item)) + '</div>';
    if (c.note) h += '<p class="note">' + c.note + '</p>';
    return h + '</div>';
  }
  S.renderResources = function (d) {
    var nav = [[d.why.id, d.why.nav]];
    var h = '<div class="wrap"><h2>' + S.esc(d.title) + '</h2><p>' + d.intro + '</p>' +
      '<div class="why" id="' + d.why.id + '"><h3>' + S.esc(d.why.title) + '</h3><p>' + d.why.text + '</p></div>' +
      '<p class="legend2">' + S.badges(['free', 'paid', 'off']) + ' ' + d.legend + '</p>';
    d.groups.forEach(function (g) {
      h += '<h3 class="group">' + S.esc(g.title) + '</h3><p class="note">' + g.note + '</p><div class="cols res">' +
        g.cards.map(card).join('') + '</div>';
      g.cards.forEach(function (c) { nav.push([c.id, c.nav]); });
    });
    return { html: h + '</div>', nav: nav };
  };
})(window.Site = window.Site || {});
