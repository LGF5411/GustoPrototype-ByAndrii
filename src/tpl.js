/* Общие куски разметки: одни и те же для сборки страниц (Node) и для сайта в браузере */
(w => {
  w.Tpl = (G, R) => {
    const P = G.p, by = Object.fromEntries(P.map(p => [p.i, p]));
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const eur = n => '€' + n.toFixed(2), icon = (n, c = '') => `<svg class="i ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
    const url = p => `${R}${G.cats[p.a].u}/${p.g}/`, tex = k => k === 'cocoa' ? 'butter' : k;
    /* окно на снимок бренда: товар занимает в карточке одинаковое место, лишний фон уходит за край */
    const win = ([x0, y0, x1, y1, a], A, fill) => { const bw = (x1 - x0) * a, bh = y1 - y0; let h = Math.max(bh / fill, bw / (A * (fill + .08))), v = h * A; if (v > a) { v = a; h = v / A; } if (h > 1) { h = 1; v = h * A; } const X = Math.min(Math.max(0, (x0 + x1) / 2 * a - v / 2), a - v), Y = Math.min(Math.max(0, (y0 + y1) / 2 - h / 2), 1 - h), r = n => +(n * 100).toFixed(2); return `width:${r(a / v)}%;left:${r(-X / v)}%;top:${r(-Y / h)}%`; };
    /* снимок товара: своя съёмка из img/p, иначе фото бренда с gusto.lv, иначе цвет запаха с именем */
    const shot = (p, o = {}) => {
      const A = o.a || .8, at = `alt="${o.alt === '' ? '' : esc(p.e + (p.z ? ', ' + p.z : ''))}" decoding="async" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} draggable="false"`, sc = G.scents[p.s[0]], c = sc ? `;--c:${sc.c}` : '', nm = `data-n="${esc(p.l)}"`;
      if (p.n) return `<span class="shot own" style="--a:${A}${c}" ${nm}><img src="${R}img/p/${p.i}${o.big ? '' : '-s'}.webp" style="${win(p.n, A, o.fill || .8)}" ${at}></span>`;
      if (!p.b) return `<span class="shot none drawn" style="--a:${A}${c}">${w.MARKS && w.MARKS[p.s[0]] ? mark(p.s[0], .72) : ''}</span>`;
      return `<span class="shot" style="--a:${A}${c}" ${nm}><img src="${G.cdn}${o.small ? p.m : o.big || !/^catitems\/l\//.test(p.b) ? p.b : p.m}" style="${o.whole ? `width:100%;left:0;top:0` : win(p.x || [0, 0, 1, 1, .667], A, o.fill || .78)}" ${at} onerror="this.parentNode.classList.add('none');this.remove()"></span>`;
    };
    const price = p => p.o ? '<b class="price out">Sold out</b>' : `<b class="price">${p.w ? `<s><span class="vh">Before </span>${eur(p.w)}</s> ` : ''}${eur(p.c)}</b>`;
    const add = (p, t = 'Add') => `<button class="add" type="button" data-add="${p.i}" aria-label="${t}: ${esc(p.e)}${p.z ? ', ' + p.z : ''}">${icon('bag')}<span>${t}</span></button>`;
    const fav = p => `<button class="fav" type="button" data-fav="${p.i}" aria-pressed="false" aria-label="Save ${esc(p.e)}${p.z ? ', ' + p.z : ''}">${icon('heart')}${icon('hearted')}</button>`;
    const kind = p => /^Set|€/.test(p.z) ? 'gift' : /g$/.test(p.z) ? 'jar' : 'drop';
    const peek = p => p.f ? `<button class="peek" type="button" data-peek aria-pressed="false" aria-label="Show the texture: ${G.tex[tex(p.f)][0].toLowerCase()}"><img src="${R}img/o-${p.f}.webp" width="176" height="176" alt="" loading="lazy"></button>` : '';
    const card = (p, o = {}) => `<li class="card${p.o ? ' gone' : ''}" data-i="${p.i}"><div class="pic"><a href="${url(p)}" tabindex="-1" aria-hidden="true">${shot(p, { eager: o.eager, alt: '' })}${p.f ? `<span class="tex" data-t="${p.f}"><em>${G.tex[tex(p.f)][0]}: ${G.tex[tex(p.f)][1]}</em></span>` : ''}</a>${peek(p)}${fav(p)}${p.v ? `<span class="save">${icon('tag')}Saves ${eur(p.v)}</span>` : ''}</div><${o.h || 'h3'} class="nm"><a href="${url(p)}">${esc(p.e)}</a></${o.h || 'h3'}><p class="lv" lang="lv">${esc(p.l)}</p><p class="meta">${p.z ? `<span>${icon(kind(p))}${p.z}</span>` : ''}${p.r ? `<span>${icon('chat')}<u>${p.r}<i> review${p.r > 1 ? 's' : ''}</i></u></span>` : ''}</p><div class="row">${price(p)}${p.o ? `<a class="add" href="${R}${G.cats[p.a].u}/?type=${p.y}">${icon('right')}<span>Similar</span></a>` : add(p)}</div></li>`;
    /* товар без рамки: снимок с запечёнными мягкими краями (tools/bake.py), подпись под ним */
    const stage = p => p.n ? `<li class="stage" data-i="${p.i}"><a class="st-p" href="${url(p)}" tabindex="-1" aria-hidden="true"><img src="${R}img/i/${p.i}.webp" width="960" height="1200" alt="" decoding="async"></a><h3 class="nm"><a href="${url(p)}">${esc(p.e)}</a></h3><p class="lv" lang="lv">${esc(p.l)}</p><div class="row">${price(p)}${add(p)}</div></li>` : card(p);
    const mark = (id, c) => `<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><path transform="translate(${50 - 50 * (c || .8)} ${50 - 50 * (c || .8)}) scale(${c || .8})" d="${(w.MARKS || {})[id] || ''}"/></svg>`;
    return { G, P, by, esc, eur, icon, url, win, shot, price, add, fav, kind, card, stage, mark, tex, R };
  };
})(typeof window === 'undefined' ? globalThis : window);
