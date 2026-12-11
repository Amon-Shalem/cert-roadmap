/* 「路線圖」分頁：上方路線圖 + 建議時程、總覽表、各分支說明等章節 */
(function (S) {
  function lane(l) {
    var stops = l.stops.map(function (s) {
      return '<div class="stop ' + s.level + '"><b>' + S.esc(s.name) + '</b><span>' + S.esc(s.info) + '</span></div>';
    }).join('<span aria-hidden="true" class="arrow">→</span>');
    return '<div class="lane' + (l.highlight ? ' you' : '') + '"><div class="lane-name">' + S.esc(l.name) +
      '<small>' + S.esc(l.note) + '</small>' + (l.tag ? '<span class="tag">' + S.esc(l.tag) + '</span>' : '') +
      '</div><div class="stops">' + stops + '</div></div>';
  }
  function map(m) {
    return '<div class="map" role="img" aria-label="' + S.esc(m.label) + '">' + lane(m.base) +
      '<div class="fork">' + S.esc(m.fork) + '</div>' + m.branches.map(lane).join('') + '</div>' +
      '<div class="legend"><span>' + S.esc(m.legend.low) + '</span><span class="scale"></span><span>' +
      S.esc(m.legend.high) + '</span><span>' + S.esc(m.legend.note) + '</span></div>';
  }
  function certTable(b, certs) {
    var rows = certs.map(function (c) {
      return '<tr><td><span class="dot ' + c.level + '"></span>' + S.esc(c.name) + '</td><td>' + S.esc(c.branch) +
        '</td><td>' + S.esc(c.stars) + '</td><td>' + S.esc(c.prep) + '</td><td' + (c.feeIsNumber ? ' class="num"' : '') +
        '>' + S.esc(c.fee) + '</td><td>' + S.esc(c.experience) + '</td></tr>';
    }).join('');
    return '<div class="scroll"><table class="stack"><thead><tr>' +
      b.headers.map(function (h) { return '<th>' + S.esc(h) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }
  function block(b, data) {
    switch (b.type) {
      case 'text': return '<p>' + b.html + '</p>';
      case 'note': return '<p class="note"' + (b.spaced ? ' style="margin-top:16px"' : '') + '>' + b.html + '</p>';
      case 'plan':
        return '<ol class="plan">' + b.steps.map(function (s) {
          return '<li><div class="when">' + S.esc(s.when) + '</div><div><b>' + S.esc(s.title) + '</b><p>' + s.text + '</p></div></li>';
        }).join('') + '</ol>';
      case 'certTable': return certTable(b, data.certifications);
      case 'cards':
        return '<div class="cols">' + b.cards.map(function (c) {
          return '<div class="card"><h3>' + S.esc(c.title) + '</h3>' + (c.text ? '<p>' + c.text + '</p>' : '') +
            (c.note ? '<p class="note">' + c.note + '</p>' : '') +
            (c.list ? S.list(c.list.map(function (t) { return '<li>' + t + '</li>'; })) : '') + '</div>';
        }).join('') + '</div>';
      case 'dates':
        return S.list(b.items.map(function (i) {
          return '<li>' + (i.date ? '<b>' + S.esc(i.date) + '：</b>' : '') + i.text + '</li>';
        }), 'dates');
      case 'links':
        return S.list(b.items.map(function (i) {
          return '<li><a href="' + S.esc(i.url) + '">' + S.esc(i.name) + '</a></li>';
        }), 'src');
    }
    throw new Error('未知的區塊類型：' + b.type);
  }
  S.renderRoadmap = function (data) {
    return {
      map: map(data.map),
      sections: data.sections.map(function (sec) {
        return '<section class="band" id="' + sec.id + '"><div class="wrap"><h2>' + S.esc(sec.title) + '</h2>' +
          sec.blocks.map(function (b) { return block(b, data); }).join('') + '</div></section>';
      }).join(''),
      nav: data.sections.map(function (s) { return [s.id, s.nav]; })
    };
  };
})(window.Site = window.Site || {});
