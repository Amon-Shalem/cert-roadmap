# Generates original hand-drawn-style line art as SVG strings into js/art.js
import json, math, random, sys
R = random.Random(7)
def j(v, a=1.4): return v + R.uniform(-a, a)
def fmt(x): return f"{x:.1f}".rstrip('0').rstrip('.')
def smooth(pts, closed=False):
    # Catmull-Rom -> cubic bezier through jittered points
    if closed: pts = pts + pts[:3]
    d = f"M{fmt(pts[0][0])} {fmt(pts[0][1])}"
    for i in range(len(pts) - 1 - (2 if closed else 0)):
        p0 = pts[i-1] if i > 0 else pts[i]; p1 = pts[i]; p2 = pts[i+1]; p3 = pts[i+2] if i+2 < len(pts) else p2
        c1 = (p1[0] + (p2[0]-p0[0])/6, p1[1] + (p2[1]-p0[1])/6)
        c2 = (p2[0] - (p3[0]-p1[0])/6, p2[1] - (p3[1]-p1[1])/6)
        d += f" C{fmt(c1[0])} {fmt(c1[1])} {fmt(c2[0])} {fmt(c2[1])} {fmt(p2[0])} {fmt(p2[1])}"
    return d
def seg(a, b, n=None, amp=1.3):
    L = math.dist(a, b); n = n or max(2, int(L / 18))
    return [(j(a[0] + (b[0]-a[0])*t/n, amp if 0 < t < n else .6), j(a[1] + (b[1]-a[1])*t/n, amp if 0 < t < n else .6)) for t in range(n+1)]
def line(a, b, cls="s"): return f'<path class="{cls}" d="{smooth(seg(a, b))}"/>'
def poly(pts, cls="s", closed=True, over=True):
    out = []
    for p in range(2 if over else 1):
        P = []
        ring = pts + ([pts[0]] if closed else [])
        for a, b in zip(ring, ring[1:]):
            s = seg(a, b); P += s if not P else s[1:]
        if closed and p == 1:  # second pass overshoots a little, like a pen stroke
            P.append((j(P[1][0], 2), j(P[1][1], 2)))
        out.append(f'<path class="{cls}" d="{smooth(P)}"/>')
    return "".join(out)
def ell(cx, cy, rx, ry, cls="s", turns=1.08, n=None):
    n = n or max(10, int((rx+ry) / 4))
    st = R.uniform(0, 6.28)
    P = [(j(cx + rx*math.cos(st + 2*math.pi*turns*k/n), rx*.05+.6), j(cy + ry*math.sin(st + 2*math.pi*turns*k/n), ry*.05+.6)) for k in range(n+1)]
    return f'<path class="{cls}" d="{smooth(P)}"/>'
def wash(pts, dx=5, dy=4):  # misregistered colour fill behind the line
    ring = pts + [pts[0]]; P = []
    for a, b in zip(ring, ring[1:]):
        P += seg((a[0]+dx, a[1]+dy), (b[0]+dx, b[1]+dy), amp=1.8)[:-1]
    return f'<path class="w" d="{smooth(P, True)}Z"/>'
def wash_e(cx, cy, rx, ry, dx=4, dy=4):
    P = [(cx+dx + rx*math.cos(a)*R.uniform(.95,1.05), cy+dy + ry*math.sin(a)*R.uniform(.95,1.05)) for a in [k*math.pi/7 for k in range(14)]]
    return f'<path class="w" d="{smooth(P, True)}Z"/>'
def curve(pts, cls="s", amp=1.2): return f'<path class="{cls}" d="{smooth([(j(x, amp), j(y, amp)) for x, y in pts])}"/>'
def dash(pts): return f'<path class="s d" d="{smooth([(j(x,.8), j(y,.8)) for x, y in pts])}"/>'
def svg(w, h, body, label=""):
    return f'<svg viewBox="0 0 {w} {h}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">{"".join(body)}</svg>'

art = {}
# HERO: a winding trail with stations, flag, a shield with keyhole at the summit
b = []
b.append(wash_e(250, 78, 46, 52))
trail = [(18, 230), (60, 222), (96, 200), (88, 172), (120, 150), (168, 158), (196, 136), (186, 112), (214, 96)]
b.append(dash(trail))
for (x, y) in [(60, 222), (120, 150), (196, 136)]:
    b.append(wash_e(x, y, 9, 9, 2, 2)); b.append(ell(x, y, 8, 8))
b.append(poly([(250, 26), (290, 40), (288, 88), (250, 126), (212, 88), (210, 40)], over=True))
b.append(ell(250, 66, 8, 8)); b.append(line((250, 74), (250, 94)))
b.append(line((40, 222), (40, 186))); b.append(poly([(40, 186), (66, 194), (40, 203)], closed=False, over=False))
for (x, y, s) in [(150, 40, 7), (310, 140, 6), (96, 96, 5)]:
    b.append(line((x-s, y), (x+s, y))); b.append(line((x, y-s), (x, y+s)))
b.append(curve([(0, 246), (80, 240), (170, 247), (260, 238), (330, 244)], amp=.8))
art["hero"] = svg(330, 256, b)

# ROADMAP: folded map with a dashed route ending in an X, and a small compass
b = []
m = [(20, 40), (90, 22), (160, 40), (230, 22), (230, 150), (160, 168), (90, 150), (20, 168)]
b.append(wash(m, 7, 7)); b.append(poly(m))
b.append(line((90, 22), (90, 150))); b.append(line((160, 40), (160, 168)))
b.append(dash([(38, 140), (62, 110), (52, 84), (92, 70), (128, 96), (150, 80), (184, 92), (200, 62)]))
b.append(line((192, 52), (210, 70))); b.append(line((210, 52), (192, 70)))
b.append(ell(38, 140, 5, 5))
for (x, y, k) in [(258, 48, 7), (268, 120, 5)]:
    b.append(line((x-k, y), (x+k, y))); b.append(line((x, y-k), (x, y+k)))
art["map"] = svg(285, 185, b)

# RESOURCES: a stack of books and an open laptop with a prompt
b = []
for i, (x, y, w, h) in enumerate([(14, 136, 120, 22), (22, 112, 104, 24), (10, 90, 116, 22)]):
    pts = [(x, y), (x+w, y), (x+w, y+h), (x, y+h)]
    if i == 1: b.append(wash(pts, 4, 3))
    b.append(poly(pts, over=False)); b.append(line((x+10, y+4), (x+10, y+h-4)))
b.append(poly([(96, 90), (96, 70), (104, 76), (112, 70), (112, 90)], closed=False, over=False))
scr = [(160, 64), (262, 64), (262, 136), (160, 136)]
b.append(wash(scr, 5, 5)); b.append(poly(scr))
b.append(poly([(146, 140), (276, 140), (286, 158), (136, 158)], over=False))
b.append(curve([(176, 88), (186, 96), (176, 104)])); b.append(line((192, 106), (214, 106)))
b.append(line((176, 120), (240, 120), "s t"))
art["books"] = svg(300, 175, b)

# TERMS: two speech bubbles, one with "A", one with "中"-like strokes, plus index cards
b = []
bub1 = [(20, 30), (140, 26), (146, 96), (64, 100), (40, 124), (44, 98), (24, 96)]
b.append(wash(bub1, 6, 5)); b.append(poly(bub1))
b.append(poly([(66, 82), (82, 44), (98, 82)], closed=False, over=False)); b.append(line((72, 68), (93, 68)))
b.append(curve([(108, 50), (116, 46), (122, 52), (118, 60), (108, 62)])); b.append(curve([(108, 62), (120, 62), (124, 70), (118, 80), (108, 80)]))
b.append(line((108, 48), (108, 82)))
bub2 = [(150, 70), (270, 66), (274, 140), (248, 142), (256, 166), (222, 142), (154, 144)]
b.append(poly(bub2))
b.append(poly([(196, 92), (232, 92), (232, 116), (196, 116)], over=False)); b.append(line((214, 80), (214, 130)))

art["bubbles"] = svg(290, 180, b)

js = "/* 原創手繪風插圖（裝飾用，螢幕閱讀器會略過）。由 tools/art-gen.py 產生，不要手改。 */\n(function (S) {\n  S.art = " + json.dumps(art, ensure_ascii=False, indent=2) + ";\n"
js += r'''  // 把插圖放進頁面：首頁大圖放在標題旁，各分頁的插圖和開頭的標題、說明排成一列
  S.decorate = function () {
    var hero = document.querySelector('header .hero-art');
    if (hero && !hero.firstChild) hero.innerHTML = '<div class="art art-hero">' + S.art.hero + '</div>';
    [['#plan .wrap', 'map'], ['#resources .wrap', 'books'], ['#terms .wrap', 'bubbles']].forEach(function (s) {
      var wrap = document.querySelector(s[0]);
      if (!wrap || wrap.querySelector('.intro')) return;
      var intro = document.createElement('div'), text = document.createElement('div'), art = document.createElement('div');
      intro.className = 'intro';
      art.className = 'art art-' + s[1];
      art.innerHTML = S.art[s[1]];
      while (wrap.firstElementChild && /^(H2|P)$/.test(wrap.firstElementChild.tagName)) text.appendChild(wrap.firstElementChild);
      intro.appendChild(text);
      intro.appendChild(art);
      wrap.insertBefore(intro, wrap.firstChild);
    });
  };
})(window.Site = window.Site || {});
'''
open(sys.argv[1], 'w', encoding='utf-8').write(js)
# preview page
pv = '<html><body style="background:#f4efe6;color:#211f1b;--wash:#e7b49a"><style>svg{width:320px;margin:20px;border:1px dotted #ccc}.s{stroke:currentColor;stroke-width:2.2}.d{stroke-dasharray:2 7}.t{stroke-width:1.6;opacity:.6}.w{fill:var(--wash);stroke:none;opacity:.7}</style>' + "".join(art.values()) + '</body></html>'
open('/home/user/build/art/preview.html', 'w').write(pv)
