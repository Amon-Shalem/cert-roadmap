/* 共用小工具：跳脫文字、標籤、資源項目 */
(function (S) {
  S.esc = function (t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };
  // 資料裡標成 html 的欄位可含 <b>、<a> 等簡單標記，直接輸出；其他欄位一律跳脫
  var TAGS = { free: '免費', paid: '付費', off: '官方' };
  S.badges = function (tags) {
    return (tags || []).map(function (t) { return '<span class="b ' + t + '">' + TAGS[t] + '</span>'; }).join('');
  };
  // 一個學習資源：標籤 + 名稱（有網址就加連結）+ 說明
  S.item = function (it) {
    var h = S.badges(it.tags);
    if (it.url) h += '<a href="' + S.esc(it.url) + '">' + S.esc(it.name) + '</a>：' + it.text;
    else if (it.name) h += S.esc(it.name) + '：' + it.text;
    else h += it.text;
    return '<li>' + h + '</li>';
  };
  S.list = function (items, cls) {
    return '<ul' + (cls ? ' class="' + cls + '"' : '') + '>' + items.join('') + '</ul>';
  };
  S.navLinks = function (pairs) {
    return pairs.map(function (p) { return '<a href="#' + p[0] + '">' + S.esc(p[1]) + '</a>'; }).join('');
  };
})(window.Site = window.Site || {});
