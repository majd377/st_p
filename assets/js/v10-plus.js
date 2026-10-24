(function () {
  'use strict';
  var D = document, H = D.documentElement;
  function $(i) { return D.getElementById(i); }
  function g(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function st(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function E(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sec() { try { return getSectionLabel(selectedSection); } catch (e) { return ''; } }

  /* ---------- أيقونات رسم بدل الإيموجي ---------- */
  var IC = {
    'live-links': '<rect x="2" y="6" width="13" height="12" rx="3"/><path d="m22 8-5 3.5v1L22 16z"/>',
    assignments: '<path d="M5 3h11l4 4v14H5z"/><path d="M9 12h7M9 16h5"/>',
    recordings: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/>',
    exams: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 13l2 2 4-4"/>',
    progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    'books-packages': '<path d="M5 4h13a1 1 0 0 1 1 1v14H6a2 2 0 0 0-2 2V6a2 2 0 0 1 1-2z"/>',
    summaries: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    teachers: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6"/>',
    'group-links': '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5M17 5a3.5 3.5 0 0 1 0 6.5M22 20c0-2.5-1.5-4-4-4.8"/>',
    support: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    'important-links': '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    news: '<path d="M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2zM17 9h3v10a2 2 0 0 1-2 2M8 9h5M8 13h5M8 17h3"/>',
    settings: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    'about-team': '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    schedule: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.6 6.8-4M8.6 13.4l6.8 4"/>',
    download: '<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>',
    play: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6"/>',
    back: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    clip: '<path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>'
  };
  IC.link = IC['important-links']; IC.stats = IC.progress;
  function ic(n) { return '<svg class="v-i" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || '') + '</svg>'; }
  var EM = { '📷': 'image', '🔗': 'link', '📎': 'clip', '⬇': 'download', '🎉': '', '⬅': 'back', '📤': 'share', '▶': 'play', '✕': 'close', '📋': 'copy', '👤': 'user', '✔': 'check' };
  var EMR = new RegExp('(' + Object.keys(EM).join('|') + ')\\uFE0F?', 'g'), EMT = new RegExp(EMR.source);
  function emo(root) {
    (root || D).querySelectorAll('button,a,strong,h3,h4,span,label,em,p').forEach(function (n) {
      if (n.children.length || !EMT.test(n.textContent)) return;
      n.innerHTML = E(n.textContent).replace(EMR, function (m, k) { return EM[k] ? ic(EM[k]) : ''; });
    });
  }
  function tiles() {
    D.querySelectorAll('.feature-card').forEach(function (c) {
      if (c.dataset.v11t) return;
      var m = /showSection\('([\w-]+)'\)/.exec(c.getAttribute('onclick') || ''), i = c.querySelector('.feature-icon');
      if (!m || !i || !IC[m[1]]) return; c.dataset.v11t = 1; i.innerHTML = ic(m[1]);
    });
  }

  /* ---------- ثيمات الألوان: شمس، وردي، سماء، أخضر، بنفسجي، برتقالي ---------- */
  var SK = [['sea', 'بحر', 215, 42], ['mint', 'نعناع', 160, 33], ['grape', 'عنب', 265, 48], ['sunset', 'غروب', 14, 46], ['sun', 'شمس', 40, 50, 1], ['berry', 'توت', 335, 46]];
  var skEl = D.createElement('style'); skEl.id = 'v12-skins'; D.head.appendChild(skEl);
  function skinCSS(t) {
    var o = '', M = function (a, b) { return Math.round(a + (b - a) * t); };
    SK.forEach(function (k) {
      var h = k[2], L = k[3], d = k[4], a = 'html[data-skin="' + k[0] + '"]', Q = function (s0, l) { return 'hsl(' + h + ',' + s0 + '%,' + l + '%)'; };
      o += a + '{--sh:' + h + '}' + a + ':not([data-theme="dark"]){--v-bg:' + Q(M(28, 90), 96) + ';--v-bg2:' + Q(M(24, 80), 92.5) + ';--v-surface:' + Q(M(30, 60), 99) + ';--v-surface2:' + Q(M(26, 70), 97) + ';--v-ink:' + Q(M(30, 55), 15) + ';--v-soft:' + Q(M(12, 18), 37) + ';--v-faint:' + Q(M(8, 12), 51) + ';--v-line:' + Q(M(20, 45), 89) + ';--v-line2:' + Q(M(18, 40), 79.5) + ';--v-gold:' + Q(M(d ? 60 : 40, d ? 80 : 85), L) + ';--v-gold2:' + Q(M(d ? 60 : 42, 85), L - 14) + ';--v-goldbg:hsla(' + h + ',' + M(50, 90) + '%,45%,' + (0.10 + 0.04 * t).toFixed(2) + ');--v-navy:' + Q(M(40, 60), 26) + ';--v-btn-ink:' + (d ? Q(60, 12) : '#fff') + '}';
      o += a + '[data-theme="dark"]{--v-bg:' + Q(M(22, 45), 9) + ';--v-bg2:' + Q(M(20, 40), 11) + ';--v-surface:' + Q(M(18, 38), 13) + ';--v-surface2:' + Q(M(16, 34), 17) + ';--v-ink:' + Q(M(35, 60), 94) + ';--v-soft:' + Q(M(18, 25), 72) + ';--v-faint:' + Q(M(12, 15), 55) + ';--v-line:' + Q(M(18, 35), 22) + ';--v-line2:' + Q(M(18, 35), 30) + ';--v-gold:' + Q(M(50, 90), 66) + ';--v-gold2:' + Q(M(55, 95), 76) + ';--v-goldbg:hsla(' + h + ',' + M(50, 90) + '%,60%,' + (0.16).toFixed(2) + ');--v-navy:' + Q(M(50, 80), 82) + ';--v-btn-ink:' + Q(40, 10) + '}';
    });
    return o;
  }
  function intLabel(v) { return v < 25 ? 'هادئ جداً' : v < 45 ? 'هادئ' : v <= 65 ? 'متوسط' : v < 85 ? 'حيوي' : 'حيوي جداً'; }
  function setInt(v, silent) {
    v = Math.max(0, Math.min(100, +v || 0)); st('v12int', v); var t = v / 100;
    skEl.textContent = skinCSS(t); H.style.setProperty('--k', (0.8 + 1.2 * t).toFixed(2));
    [].forEach.call(D.querySelectorAll('.v12-int-in'), function (r) { r.value = v; });
    var lb = $('v12-int-val'); if (lb) lb.textContent = intLabel(v);
    if (!silent) try { dispatchEvent(new Event('v12skin')); } catch (e) {}
  }
  setInt(g('v12int', 50), true);
  function marks() { [].forEach.call(D.querySelectorAll('.v10-pop button,.v12-skinbtn'), function (x) { x.classList.toggle('on', x.dataset.k === g('v10skin', 'sea')); }); }
  function skin(v) { if (!SK.some(function (k) { return k[0] === v; })) v = 'sea'; H.setAttribute('data-skin', v); st('v10skin', v); try { dispatchEvent(new Event('v12skin')); } catch (e) {} try { marks(); } catch (e) {} }
  skin(g('v10skin', 'sea'));
  function mountSkin() {
    var hd = D.querySelector('.main-content .header'); if (!hd || $('v10-skin-btn')) return;
    var b = D.createElement('button'); b.id = 'v10-skin-btn'; b.type = 'button'; b.className = 'v11-fab'; b.setAttribute('aria-label', 'تغيير لون الموقع'); b.innerHTML = ic('palette');
    var p = D.createElement('div'); p.className = 'v10-pop';
    SK.forEach(function (k) {
      var x = D.createElement('button'); x.type = 'button'; x.dataset.k = k[0]; x.innerHTML = '<i style="background:hsl(' + k[2] + ',45%,' + k[3] + '%)"></i>' + k[1];
      x.onclick = function () { skin(k[0]); mark(); }; p.appendChild(x);
    });
    var rw = D.createElement('label'); rw.className = 'v12-int-p'; rw.innerHTML = '<span>شدة الألوان</span><input class="v12-int-in" type="range" min="0" max="100" step="5">'; rw.lastChild.value = g('v12int', 50); rw.lastChild.oninput = function () { setInt(this.value); }; p.appendChild(rw);
    function mark() { marks(); }
    b.onclick = function (e) { e.stopPropagation(); mark(); p.classList.toggle('open'); };
    D.addEventListener('click', function (e) { if (!p.contains(e.target)) p.classList.remove('open'); });
    hd.insertBefore(b, $('refresh-btn') || null); D.body.appendChild(p);
  }

  function mountSettings() {
    var gr = D.querySelector('#settings .settings-grid'); if (!gr || $('v12-set')) return;
    var p = D.createElement('section'); p.id = 'v12-set'; p.className = 'settings-panel';
    p.innerHTML = '<div class="settings-panel-head"><div><h3>ألوان الموقع</h3><p></p></div><span class="settings-symbol">◑</span></div><div class="v12-skinrow"></div><div class="range-row"><div class="range-label"><strong>شدة الألوان</strong><span id="v12-int-val"></span></div><input class="v12-int-in" type="range" min="0" max="100" step="5"></div>';
    gr.insertBefore(p, gr.children[1] || null);
    var row = p.querySelector('.v12-skinrow');
    SK.forEach(function (k) { var x = D.createElement('button'); x.type = 'button'; x.className = 'v12-skinbtn'; x.dataset.k = k[0]; x.innerHTML = '<i style="background:hsl(' + k[2] + ',45%,' + k[3] + '%)"></i>' + k[1]; x.onclick = function () { skin(k[0]); }; row.appendChild(x); });
    var r = p.querySelector('.v12-int-in'); r.oninput = function () { setInt(this.value); }; setInt(g('v12int', 50), true); marks();
  }

  /* ---------- مشاركة وتحميل ---------- */
  function toFile(u, n) {
    try {
      var p = String(u).split(','), b64 = p.length > 1 ? p[1] : p[0], mt = (/^data:([^;]+)/.exec(p[0]) || [])[1] || 'application/octet-stream';
      var bin = atob(b64), a = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
      var ext = mt.indexOf('image/') === 0 ? '.' + mt.split('/')[1].replace('jpeg', 'jpg') : '';
      return new File([a], n.indexOf('.') > 0 ? n : n + ext, { type: mt });
    } catch (e) { return null; }
  }
  var SEL = '#assignments-list .task-item,#exams-list .data-card,#news-list .data-card,#summaries-list .data-card,#recordings-list .data-card,#live-list .data-card,#important-links-list .data-card,#books-packages-list .data-card,#teachers-list .data-card,#support-list .data-card,#group-links-list .data-card,#progress-list .data-card,#schedule .v10-day';
  function build(c) {
    var links = [], files = [], t = c.getAttribute('data-share'), cl = c.cloneNode(true);
    cl.querySelectorAll('.v10-bar,.v10-player,.v10-vbtn,.editable-field,textarea,input,select,button,img,video,iframe,script,style').forEach(function (n) { n.remove(); });
    if (!t) t = cl.textContent.replace(/[ \t\u00a0]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
    c.querySelectorAll('a[href^="http"]').forEach(function (a) { if (!a.closest('.v10-bar') && links.indexOf(a.href) < 0) links.push(a.href); });
    c.querySelectorAll('img').forEach(function (im, i) {
      var u = im.getAttribute('src') || '';
      if (u.indexOf('data:') === 0) { var f = toFile(u, 'صورة-' + (i + 1)); if (f) files.push(f); } else if (/^https?:/.test(u) && links.indexOf(u) < 0) links.push(u);
    });
    c.querySelectorAll('button[onclick^="downloadAttachment("]').forEach(function (b) {
      var m = /downloadAttachment\('(\w+)',\s*(\d+),\s*(\d+)\)/.exec(b.getAttribute('onclick') || '');
      try { var at = attachmentOwnerList(m[1])[m[2]].attachments[m[3]], f = toFile(at.data, at.name || 'ملف'); if (f) files.push(f); } catch (e) {}
    });
    var h = (($('page-heading') || {}).innerText || '').trim(), s = sec();
    var text = ['📌 ' + h + (s ? ' — ' + s : ''), t, links.length ? '🔗 ' + links.join('\n') : '', '— المنارة الطلابية\n' + location.origin + location.pathname.replace(/admin\/?$/, '')].filter(Boolean).join('\n\n');
    return { title: h, text: text, files: files };
  }
  function dl(files) {
    files.forEach(function (f, i) { setTimeout(function () { var u = URL.createObjectURL(f), a = D.createElement('a'); a.href = u; a.download = f.name; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); }, i * 350); });
  }
  function sheet(m) {
    var o = D.createElement('div'), e = encodeURIComponent, site = e(location.origin + location.pathname.replace(/admin\/?$/, ''));
    o.className = 'v10-sheet';
    o.innerHTML = '<div class="v10-sheet-in" role="dialog" aria-label="مشاركة"><h4>مشاركة</h4><pre>' + E(m.text) + '</pre><div class="v10-row"><a class="v10-lnk" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=' + e(m.text) + '">واتساب</a><a class="v10-lnk" target="_blank" rel="noopener noreferrer" href="https://t.me/share/url?url=' + site + '&text=' + e(m.text) + '">تيليجرام</a><button type="button" data-c>📋 نسخ</button>' + (m.files.length ? '<button type="button" data-f>⬇️ تحميل المرفقات (' + m.files.length + ')</button>' : '') + '<button type="button" data-x>إغلاق</button></div></div>';
    o.onclick = function (ev) {
      var t = ev.target;
      if (t === o || t.hasAttribute('data-x')) o.remove();
      else if (t.hasAttribute('data-f')) dl(m.files);
      else if (t.hasAttribute('data-c')) { try { navigator.clipboard.writeText(m.text); t.textContent = '✔ تم النسخ'; } catch (x) { prompt('انسخ النص:', m.text); } }
    };
    D.body.appendChild(o); emo(o);
  }
  function share(m) {
    var go = function () { sheet(m); };
    try {
      if (m.files.length && navigator.canShare && navigator.canShare({ files: m.files })) { navigator.share({ title: m.title, text: m.text, files: m.files }).catch(function (e) { if (!e || e.name !== 'AbortError') go(); }); return; }
      if (!m.files.length && navigator.share) { navigator.share({ title: m.title, text: m.text }).catch(function (e) { if (!e || e.name !== 'AbortError') go(); }); return; }
    } catch (e) {}
    go();
  }
  /* ---------- أي الأقسام لها زر مشاركة لكل عنصر، وأيها زر واحد للصفحة ---------- */
  var ITEM = '#assignments-list .task-item,#exams-list .data-card,#news-list .data-card,#summaries-list .data-card,#recordings-list .data-card,#books-packages-list .data-card';
  var PAGES = { 'live-links': ['live-list', 'روابط الحصص'], 'important-links': ['important-links-list', 'روابط مهمة'], teachers: ['teachers-list', 'أسماء الأساتذة'], support: ['support-list', 'أرقام الدعم'], 'group-links': ['group-links-list', 'روابط المجموعات'], progress: ['progress-list', 'التقدم بالمنهج'] };
  var ALL = ITEM + ',' + Object.keys(PAGES).map(function (k) { return '#' + PAGES[k][0] + ' .data-card'; }).join(',');
  function addBar(c) {
    var b = D.createElement('div'), hasF = c.querySelector('img[src^="data:"],button[onclick^="downloadAttachment("]');
    b.className = 'v10-bar';
    b.innerHTML = '<button type="button" class="v10-btn" data-a="s">' + ic('share') + 'مشاركة</button>' + (hasF ? '<button type="button" class="v10-btn" data-a="d">' + ic('download') + 'تحميل المرفقات</button>' : '');
    b.onclick = function (e) { var t = e.target.closest('button'); if (!t) return; e.stopPropagation(); var m = build(c); if (t.dataset.a === 's') share(m); else dl(m.files); };
    (c.classList.contains('task-item') && c.firstElementChild ? c.firstElementChild : c).appendChild(b);
  }
  function pageText(id) {
    var P = PAGES[id], L = $(P[0]); if (!L) return null; var out = [];
    [].forEach.call(L.children, function (c) {
      var cl = c.cloneNode(true);
      cl.querySelectorAll('.v10-bar,.v10-player,.v10-vbtn,.editable-field,textarea,input,select,button,img,video,iframe,script,style').forEach(function (n) { n.remove(); });
      cl.querySelectorAll('a').forEach(function (a) { if (/^\s*(اتصال|اتصل|فتح|واتساب|دخول|عرض|انضم|تواصل|تحميل|نسخ)/.test(a.textContent)) a.remove(); });
      cl.querySelectorAll('h1,h2,h3,h4,h5,p,div,li,small').forEach(function (n) { n.insertAdjacentText('afterend', '\n'); });
      var parts = cl.textContent.split('\n').map(function (x) { return x.replace(/[ \t\u00a0]+/g, ' ').trim(); }).filter(Boolean); if (!parts.length) return;
      var ls = [].map.call(c.querySelectorAll('a[href^="http"]'), function (a) { return a.href; }).filter(function (u, i, a2) { return a2.indexOf(u) === i; });
      out.push('• ' + parts.join(' — ') + (ls.length ? '\n   ' + ls.join('\n   ') : ''));
    });
    if (!out.length) return null;
    var s0 = sec();
    return { title: P[1], text: ['📌 ' + P[1] + (s0 ? ' — ' + s0 : ''), out.join('\n\n'), '— المنارة الطلابية\n' + location.origin + location.pathname.replace(/admin\/?$/, '')].join('\n\n'), files: [] };
  }
  function pageBars() {
    Object.keys(PAGES).forEach(function (id) {
      var L = $(PAGES[id][0]); if (!L) return;
      var bar = L.previousElementSibling && L.previousElementSibling.classList.contains('v14-pagebar') ? L.previousElementSibling : null;
      if (!bar) { bar = D.createElement('div'); bar.className = 'v14-pagebar'; bar.innerHTML = '<button type="button" class="v10-btn">' + ic('share') + 'مشاركة الكل برسالة واحدة</button>'; bar.firstChild.onclick = function () { var m = pageText(id); if (m) share(m); }; L.parentNode.insertBefore(bar, L); }
      bar.hidden = ![].some.call(L.children, function (c) { return c.matches && c.matches('.data-card'); });
    });
  }
  function summary() {
    var L = $('assignments-list'); if (!L || typeof appData === 'undefined') return;
    var w = $('v12-sum'); if (!w) { w = D.createElement('div'); w.id = 'v12-sum'; w.className = 'v12-sum'; var r = $('v10-sort'); L.parentNode.insertBefore(w, r ? r.parentNode : L); }
    var arr = (appData.assignments || {})[selectedSection] || [], m = {};
    arr.forEach(function (t) { var s0 = t.subject || 'بدون مادة'; m[s0] = (m[s0] || 0) + 1; });
    var h = '<span class="v12-pill main">الإجمالي <b>' + arr.length + '</b></span>' + Object.keys(m).map(function (k) { return '<span class="v12-pill">' + E(k) + ' <b>' + m[k] + '</b></span>'; }).join('');
    if (w.dataset.k !== h) { w.dataset.k = h; w.innerHTML = h; }
  }
  function hs(t) { var h = 0, i; t = String(t || ''); for (i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return Math.abs(h); }
  function weekTable() {
    var tk = today(), n = new Date(), hm = ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2), slots = {};
    DAYS.forEach(function (d) { lessons(d[0]).forEach(function (e) { var k = (e.from || '') + '|' + (e.to || ''), o = slots[k] = slots[k] || { f: e.from, t: e.to, c: {} }; (o.c[d[0]] = o.c[d[0]] || []).push(e); }); });
    var rows = Object.keys(slots).map(function (k) { return slots[k]; }).sort(function (a, b) { return (a.f || '99').localeCompare(b.f || '99'); });
    if (!rows.length) return '<p class="v10-empty">لا توجد حصص مسجلة لهذه الشعبة</p>';
    return '<div class="v14-ttw"><table class="v14-tt"><thead><tr><th>الوقت</th>' + DAYS.map(function (d) { return '<th' + (d[0] === tk ? ' class="today"' : '') + '>' + d[1] + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) {
      return '<tr><th scope="row"><b>' + E(t12(r.f)) + '</b><span>' + E(t12(r.t)) + '</span></th>' + DAYS.map(function (d) {
        var es = r.c[d[0]] || [], on = false, h = es.map(function (e) {
          var u = /^https?:/i.test(e.link || '') ? e.link : ''; if (d[0] === tk && e.from && e.to && hm >= e.from && hm <= e.to) on = true;
          return '<div class="c" style="--o:' + ((hs(e.subject) % 9) - 4) * 12 + '"><b>' + E(e.subject) + '</b>' + (e.teacher ? '<small>' + E(e.teacher) + '</small>' : '') + (u ? '<a href="' + E(u) + '" target="_blank" rel="noopener noreferrer" aria-label="دخول الحصة">' + ic('play') + ' دخول</a>' : '') + '</div>';
        }).join('');
        return '<td class="' + (d[0] === tk ? 'today ' : '') + (on ? 'on' : '') + '">' + (h || '<span class="z">—</span>') + '</td>';
      }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
  }
  function adminQuick() {
    var li = $('attachment-link-input'); if (!li || li.dataset.v12) return; li.dataset.v12 = 1;
    var sc = $('attachment-link-section'); if (sc) sc.style.display = 'block';
    li.placeholder = 'الصق رابط (فيديو، ملف، موقع) وبينضاف لحاله';
    li.addEventListener('paste', function () { setTimeout(function () { if (/^https?:\/\//i.test(li.value.trim())) try { addCurrentAttachmentToNewAssignment(); } catch (e) {} }, 80); });
    ['attachment-image-input', 'attachment-file-input'].forEach(function (id) {
      var f = $(id); if (!f) return;
      f.addEventListener('change', function () { var n = 0, t = setInterval(function () { if (typeof currentAttachment !== 'undefined' && currentAttachment) { clearInterval(t); try { addCurrentAttachmentToNewAssignment(); } catch (e) {} } else if (++n > 25) clearInterval(t); }, 200); });
    });
  }
  D.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse' || !e.target.closest) return; var c = e.target.closest('.feature-card'); if (!c) return;
    var r = c.getBoundingClientRect(); c.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 8).toFixed(1) + 'deg'); c.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 8).toFixed(1) + 'deg');
  }, { passive: true });
  D.addEventListener('pointerout', function (e) { var c = e.target.closest && e.target.closest('.feature-card'); if (c) { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); } });

  /* ---------- فيديو كمرفق: رابط يوتيوب أو mp4 يُشغَّل داخل الموقع ---------- */
  function vid(u) {
    var y = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/.exec(u);
    if (y) return { y: y[1] };
    if (/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(u)) return { f: u };
  }
  function videos(root) {
    root.querySelectorAll('a[href^="http"]').forEach(function (a) {
      if (a.dataset.v10a || a.closest('.v10-bar,.v10-player')) return;
      var v = vid(a.href); if (!v) return; a.dataset.v10a = 1;
      var b = D.createElement('button'), p = null; b.type = 'button'; b.className = 'v10-vbtn'; b.textContent = '▶ شاهد هنا';
      b.onclick = function (e) {
        e.preventDefault(); e.stopPropagation();
        if (p) { p.remove(); p = null; b.textContent = '▶ شاهد هنا'; return; }
        p = D.createElement('div'); p.className = 'v10-player';
        p.innerHTML = v.y ? '<iframe src="https://www.youtube-nocookie.com/embed/' + v.y + '?rel=0" allow="fullscreen;picture-in-picture" allowfullscreen loading="lazy" title="فيديو"></iframe>' : '<video controls playsinline preload="metadata"></video>';
        if (v.f) p.firstChild.src = v.f;
        (a.parentNode || a).insertAdjacentElement('afterend', p); b.textContent = '✕ إخفاء الفيديو';
      };
      a.insertAdjacentElement('afterend', b);
    });
  }

  /* ---------- فرز الواجبات ---------- */
  function toolbar() {
    var L = $('assignments-list'); if (!L || $('v10-sort')) return;
    var m = $('assign-filter-mode');
    if (m) { m.style.display = 'none'; var pv = m.previousElementSibling; if (pv && pv.tagName === 'LABEL') pv.style.display = 'none'; var dd = $('assign-filter-date'); if (dd) dd.style.display = 'none'; }
    var w = D.createElement('div'); w.className = 'v10-sortrow';
    w.innerHTML = '<label for="v10-sort">ترتيب الواجبات:</label><select id="v10-sort" class="editable-input"><option value="def">الترتيب الافتراضي</option><option value="new">من الأحدث إلى الأقدم</option><option value="old">من الأقدم إلى الأحدث</option><option value="most">الأكثر مرفقات أولاً</option><option value="least">الأقل مرفقات أولاً</option><option value="subj">حسب المادة (أ‑ي)</option></select>';
    L.parentNode.insertBefore(w, L);
    var s = $('v10-sort'); s.value = g('v10sort', 'def'); s.onchange = function () { st('v10sort', s.value); sortAssign(); };
  }
  function sortAssign() {
    var L = $('assignments-list'), v = g('v10sort', 'def'); if (!L || v === 'def') return;
    var arr = (appData.assignments || {})[selectedSection] || [];
    var it = [].slice.call(L.children).filter(function (n) { return n.classList.contains('task-item'); });
    var k = it.map(function (n) {
      var t = arr[+n.dataset.idx] || {};
      return { n: n, d: +new Date(t.date) || 0, a: (t.attachments || []).length, s: t.subject || '' };
    });
    k.sort(function (x, y) { return v === 'new' ? y.d - x.d : v === 'old' ? x.d - y.d : v === 'most' ? y.a - x.a || y.d - x.d : v === 'least' ? x.a - y.a || y.d - x.d : x.s.localeCompare(y.s, 'ar') || y.d - x.d; });
    if (k.every(function (o, i) { return o.n === it[i]; })) return;
    k.forEach(function (o) { L.appendChild(o.n); });
  }

  /* ---------- جدول الحصص ---------- */
  var DAYS = [['Sunday', 'الأحد'], ['Monday', 'الاثنين'], ['Tuesday', 'الثلاثاء'], ['Wednesday', 'الأربعاء'], ['Thursday', 'الخميس']], sv = g('v10view', innerWidth >= 900 ? 'week' : 'day'), sd = null;
  function today() { return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date().getDay()]; }
  function t12(x) { return x ? (typeof formatTime12 === 'function' ? formatTime12(x) : x) : '--'; }
  function lessons(d) { var a = (getWeeklyEntries(d, selectedSection) || []).filter(function (e) { return e && e.subject; }).slice(); a.sort(function (x, y) { return (x.from || '99').localeCompare(y.from || '99'); }); return a; }
  function renderSchedule() {
    var b = $('schedule'); if (!b || typeof appData === 'undefined') return;
    var secs = ''; for (var i = 1; i <= appData.sections; i++) secs += '<button class="sec-btn' + (selectedSection === i ? ' active' : '') + '" data-s="' + i + '">' + E(getSectionLabel(i)) + '</button>';
    b.innerHTML = '<button class="btn-link" onclick="goBack()" style="margin-bottom:15px;">⬅️ رجوع</button><div class="section-selector">' + secs + '</div><div class="v14-pagebar"><button type="button" class="v10-btn" data-w="1">' + ic('share') + 'مشاركة الجدول كامل</button></div>' + weekTable();
    var th = b.querySelector('thead th.today'); if (th && th.scrollIntoView) try { th.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {}
  }
  function mountSchedule() {
    if ((window.APP_ROLE === 'admin' || window.IS_ADMIN) || $('schedule')) return;
    var nav = D.querySelector('.nav-item[onclick*="live-links"]'), li = D.createElement('li');
    li.className = 'nav-item'; li.setAttribute('onclick', "showSection('schedule')");
    li.innerHTML = '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"></rect><path d="M16 2v4M8 2v4M3 10h18"></path></svg>جدول الحصص';
    if (nav) nav.parentNode.insertBefore(li, nav.nextSibling);
    var fc = D.querySelector('#home .feature-card'), c = D.createElement('div');
    c.className = 'feature-card'; c.setAttribute('onclick', "showSection('schedule')"); c.innerHTML = '<div class="feature-icon">🗓️</div><h3>جدول الحصص</h3><p>جدولك الأسبوعي يوم بيوم</p>';
    if (fc) fc.parentNode.insertBefore(c, fc.nextSibling);
    var s = D.createElement('div'); s.className = 'content-area'; s.id = 'schedule'; (D.querySelector('main.main-content') || D.body).appendChild(s);
    s.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t || t.closest('.v10-bar')) return;
      if (t.dataset.s) { setSection(+t.dataset.s); return; }
      if (t.dataset.d) sd = t.dataset.d;
      else if (t.dataset.v) { sv = t.dataset.v; st('v10view', sv); }
      else if (t.dataset.w) { var all = '📅 جدول الحصص — ' + sec() + '\n\n' + DAYS.map(function (d) { var L = lessons(d[0]); return '*' + d[1] + '*\n' + (L.length ? L.map(function (x) { return '• ' + x.subject + ' (' + t12(x.from) + ' - ' + t12(x.to) + ')'; }).join('\n') : '—'); }).join('\n\n'); share({ title: 'جدول الحصص', text: all + '\n\n— المنارة الطلابية\n' + location.origin + location.pathname, files: [] }); return; }
      else return;
      renderSchedule();
    });
    var ss = window.showSection;
    window.showSection = function (id) { ss.apply(this, arguments); if (id === 'schedule') { var h = $('page-heading'); if (h) h.innerText = 'جدول الحصص'; renderSchedule(); } };
    var rr = window.render;
    window.render = function () { rr.apply(this, arguments); try { hero(); if (currentView === 'schedule') renderSchedule(); } catch (e) {} };
    setInterval(function () { try { hero(); if (currentView === 'schedule' && !D.hidden) renderSchedule(); } catch (e) {} }, 60000);
  }


  function mins(t) { var m = /^(\d+):(\d+)/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; }
  function fmt(x) { return x < 60 ? x + ' دقيقة' : Math.floor(x / 60) + ' ساعة' + (x % 60 ? ' و' + (x % 60) + ' دقيقة' : ''); }
  function hero() {
    var h = $('home'); if (!h || window.APP_ROLE === 'admin' || window.IS_ADMIN || typeof appData === 'undefined') return;
    var d = $('v11-hero'); if (!d) { d = D.createElement('section'); d.id = 'v11-hero'; d.className = 'v11-hero'; d.hidden = true; h.insertBefore(d, h.firstChild); }
    var n = new Date(), m = n.getHours() * 60 + n.getMinutes(), cur = null, nx = null, L = [];
    try { L = lessons(today()); } catch (e) {}
    L.forEach(function (e) { var a = mins(e.from), b = mins(e.to); if (a == null) return; if (b != null && m >= a && m <= b) cur = cur || e; else if (a > m && !nx) nx = e; });
    var e = cur || nx; if (!e) { d.hidden = true; return; } d.hidden = false;
    var u = /^https?:/i.test(e.link || '') ? e.link : '', k = cur ? 'حصتك الآن' : 'حصتك القادمة', p = cur ? 'تنتهي ' + t12(cur.to) + (cur.teacher ? ' — ' + cur.teacher : '') : 'بعد ' + fmt(mins(nx.from) - m) + ' — الساعة ' + t12(nx.from);
    var html = '<div><small>' + E(k) + '</small><h2>' + E(e.subject) + '</h2><p>' + E(p) + '</p></div><div class="v11-go">' + (u ? '<a href="' + E(u) + '" target="_blank" rel="noopener noreferrer">' + ic('play') + 'ادخل الحصة</a>' : '') + '<button type="button" onclick="showSection(\'schedule\')">' + ic('schedule') + 'جدول الحصص</button></div>';
    if (d.dataset.k !== html) { d.dataset.k = html; d.innerHTML = html; }
  }
  /* ---------- تشغيل ---------- */
  function run() {
    D.querySelectorAll(ALL).forEach(function (c) {
      if (c.dataset.v10c || (c.parentNode.closest && c.parentNode.closest('[data-v10c]'))) return;
      c.dataset.v10c = 1; videos(c); if (c.matches(ITEM)) addBar(c);
    });
    toolbar(); sortAssign(); pageBars(); summary(); tiles(); adminQuick(); emo(D.querySelector('main') || D);
  }
  var q = 0;
  function sched() { if (q) return; q = requestAnimationFrame(function () { q = 0; try { run(); } catch (e) { console.warn('[v10]', e); } }); }
  function init() {
    try { mountSkin(); mountSettings(); mountSchedule(); } catch (e) { console.warn('[v10]', e); }
    new MutationObserver(sched).observe(D.querySelector('main') || D.body, { childList: true, subtree: true });
    sched();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})();
