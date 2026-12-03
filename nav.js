(function () {
  var NAV = [
    { label: 'home', href: '/', color: 'green', strong: true },
    { label: 'projects', href: '/projects/', color: 'lilac', children: [
      { label: 'games', href: '/projects/games/', children: [
        { label: 'rockbite games', href: '/projects/rockbite/' },
        { label: 'elden ring level design study', href: '/projects/elden-ring-study/' },
        { label: 'kami hovani', href: '/projects/kami-hovani/' },
        { label: 'pingala', href: '/projects/pingala/' },
        { label: 'train game', href: '/projects/train-game/' },
        { label: 'bebe heist', href: '/projects/bebe-heist/' },
        { label: 'disco market', href: '/projects/disco-market/' }
      ]},
      { label: 'other', href: '/projects/other/', children: [
        { label: 'mini me and u', href: '/projects/other/mini-me-and-you/' },
        { label: 'craft mall', href: '/projects/other/craft-mall/' }
      ]}
    ]},
    { label: 'arts-and-crafts', href: '/arts-and-crafts/', color: 'lime', children: [
      { label: 'drawings', href: '/arts-and-crafts/drawings/' },
      { label: 'clay', href: '/arts-and-crafts/clay/' },
      { label: 'papercraft', href: '/arts-and-crafts/papercraft/' },
      { label: '3d-model-painting', href: '/arts-and-crafts/3d-model-painting/' },
      { label: 'events-markets-exhibits', href: '/arts-and-crafts/events-markets-exhibits/' }
    ]},
    { label: 'thinking-out-loud', href: '/thinking-out-loud/', color: 'lilac', children: [
      { label: 'on-art-evolution-ai-and-consciousness', href: '/thinking-out-loud/on-art-evolution-ai-and-consciousness/', doc: true }
    ]},
    { label: 'credits', href: '/credits/', color: 'lilac', noFolder: true, plus: true }
  ];

  var LINKS = [
    { label: 'instagram', href: 'https://www.instagram.com/karmirarev__', newTab: true },
    { label: 'itch.io', href: 'https://karmirarev.itch.io/', newTab: true },
    { label: 'letterboxd', href: 'https://letterboxd.com/karmirarev/', newTab: true },
    { label: 'anilist', href: 'https://anilist.co/user/karmirarev/animelist', newTab: true },
    { label: 'goodreads', href: 'https://www.goodreads.com/user/show/156882035-marita', newTab: true }
  ];

  var SUPPORT = [
    { label: 'buymeacoffee', href: 'https://buymeacoffee.com/karmirarev', newTab: true }
  ];

  var menu = document.getElementById('menu');
  if (!menu) return;
  var side = document.createElement('div');
  side.className = 'side';
  menu.parentNode.insertBefore(side, menu);
  side.appendChild(menu);
  var linksBox = document.createElement('div');
  linksBox.className = 'links-box';
  var guy = document.createElement('img');
  guy.className = 'guy';
  guy.src = '/guy.gif';
  guy.alt = '';
  side.appendChild(guy);

  var notch = document.createElement('div');
  notch.className = 'theme-notch';
  notch.innerHTML = '<button class="theme-toggle" aria-label="switch light and dark mode">' +
    '<svg class="sun" viewBox="0 0 22 22"><circle cx="11" cy="11" r="3.2"/><path d="M11 3.5v2M11 16.5v2M3.5 11h2M16.5 11h2M5.7 5.7l1.4 1.4M14.9 14.9l1.4 1.4M5.7 16.3l1.4-1.4M14.9 7.1l1.4-1.4"/></svg>' +
    '<svg class="moon" viewBox="0 0 22 22"><path d="M13.8 5.2a6 6 0 1 0 3 9.4a5 5 0 0 1-3-9.4z"/></svg></button>';
  var wingBox = document.getElementById('wing');
  if (wingBox && wingBox.parentNode.classList.contains('page-layout')) {
    var wrap = document.createElement('div');
    wrap.className = 'wing-wrap';
    wingBox.parentNode.insertBefore(wrap, wingBox);
    wrap.appendChild(wingBox);
    wrap.appendChild(notch);
  } else side.appendChild(notch);
  notch.firstChild.onclick = function () {
    var root = document.documentElement, dark = root.dataset.theme !== 'dark';
    if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  };

  function placeGuy() {
    var cur = menu.querySelector('a.current');
    if (!cur || !cur.offsetParent || !guy.offsetHeight) { guy.hidden = !cur || !cur.offsetParent; return; }
    guy.hidden = false;
    var r = cur.getBoundingClientRect(), box = side.getBoundingClientRect();
    var top = r.top - box.top + r.height / 2 - guy.offsetHeight * 0.63;
    guy.style.top = top + 'px';
    guy.style.right = notch.parentNode === side && top < notch.offsetHeight ? (notch.offsetWidth + 2) + 'px' : '';
  }

  function here() {
    var p = location.pathname;
    if (!/\/$/.test(p)) p = p.replace(/[^\/]*$/, '');
    return p;
  }

  function trail(items, target, path) {
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var mine = path.concat([it]);
      if (it.href === target) return mine;
      if (it.children) {
        var deeper = trail(it.children, target, mine);
        if (deeper) return deeper;
      }
    }
    return null;
  }

  function build(items, open, current) {
    var ul = document.createElement('ul');
    items.forEach(function (it) {
      var li = document.createElement('li');
      if (it.color) li.className = 'c-' + it.color;
      if (it.plus) li.className += ' plus';
      var a = document.createElement('a');
      a.href = it.href;
      a.textContent = it.label;
      if (it.newTab) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      if (it.strong) a.className = 'strong';
      if (it === current) a.className += ' current';
      li.appendChild(a);
      if (it.children) {
        li.className += ' has-kids';
        var isOpen = open.indexOf(it) !== -1;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'toggle';
        btn.textContent = isOpen ? '-' : '+';
        li.insertBefore(btn, a);
        var sub = build(it.children, open, current);
        sub.hidden = !isOpen;
        li.appendChild(sub);
        btn.onclick = function () {
          sub.hidden = !sub.hidden;
          btn.textContent = sub.hidden ? '+' : '-';
          placeGuy();
        };
      }
      ul.appendChild(li);
    });
    return ul;
  }

  var home = location.pathname === '/' || location.pathname === '/index.html';

  function render() {
    var cur = here();
    var path = trail(NAV, cur, []) || [];
    var current = path[path.length - 1] || null;
    menu.innerHTML = '';

    var tree = build(NAV, path, current);
    tree.className = 'nav';
    menu.appendChild(tree);
    menu.appendChild(linksBox);

    linksBox.innerHTML = '';
    var lt = document.createElement('p');
    lt.className = 'nav-title c-green';
    lt.textContent = 'elsewhere';
    linksBox.appendChild(lt);
    var links = build(LINKS, [], null);
    links.className = 'nav links';
    linksBox.appendChild(links);

    var st = document.createElement('p');
    st.className = 'nav-title c-green support-title';
    st.textContent = 'support me here';
    if (home) st.classList.add('rainbow');
    linksBox.appendChild(st);
    var sup = build(SUPPORT, [], null);
    sup.className = 'nav links';
    linksBox.appendChild(sup);
  }

  var DOC = '<svg class="doc-icon" viewBox="0 0 97 121"><path class="doc-page" d="M4.5 .5H73.5L96.5 23.5V116.5a4 4 0 0 1-4 4H4.5a4 4 0 0 1-4-4V4.5a4 4 0 0 1 4-4Z"/>' +
    '<path class="doc-fold" d="M73.5 .5V19.5a4 4 0 0 0 4 4H96.5Z"/>' +
    [[34, 82], [45, 72], [56, 80], [67, 76], [78, 82], [89, 50]].map(function (l) {
      return '<line x1="16" x2="' + l[1] + '" y1="' + l[0] + '" y2="' + l[0] + '"/>';
    }).join('') + '</svg>';

  function lastPart(href) {
    return href.split('/').filter(Boolean).pop();
  }

  function count(it) {
    if (it.children) return it.children.length;
    var html = typeof sections !== 'undefined' && sections[lastPart(it.href)];
    if (!html) return null;
    var box = document.createElement('template');
    box.innerHTML = html;
    var page = box.content;
    var events = [].filter.call(page.querySelectorAll('.event'), function (e) { return !e.querySelector('.empty-note'); });
    var n = page.querySelectorAll('.gallery-item').length || page.querySelectorAll('model-viewer').length || events.length;
    return n || page.querySelector('.gallery, .empty-note') ? n : null;
  }

  function fileRow(it) {
    var a = document.createElement('a');
    a.className = 'file-row';
    a.href = it.href;
    a.insertAdjacentHTML('beforeend', DOC);
    var html = typeof sections !== 'undefined' && sections[lastPart(it.href)];
    var text = [];
    if (html) {
      var box = document.createElement('template');
      box.innerHTML = html;
      [].forEach.call(box.content.querySelectorAll('p:not(.page-title)'), function (p) {
        if (p.textContent.trim()) text.push(p.textContent.trim());
      });
    }
    var words = text.join(' ').split(/\s+/).filter(Boolean).length;
    var main = document.createElement('span');
    main.className = 'file-main';
    var name = document.createElement('span');
    name.className = 'file-name';
    name.textContent = it.label;
    main.appendChild(name);
    a.appendChild(main);
    var meta = document.createElement('span');
    meta.className = 'file-meta';
    meta.innerHTML = words ? '<span>' + words + ' words</span><span>' + Math.max(1, Math.round(words / 200)) + ' min read</span>' : '';
    a.appendChild(meta);
    return a;
  }

  function folders() {
    document.querySelectorAll('.folders[data-folders]').forEach(function (box) {
      var key = box.getAttribute('data-folders');
      var parent = trail(NAV, key, []);
      var kids = key === '/' ? NAV.filter(function (it) { return it.href !== '/' && !it.noFolder; })
        : parent ? parent[parent.length - 1].children || [] : [];
      box.innerHTML = '';
      if (box.classList.contains('content-view')) {
        kids.forEach(function (it) { box.appendChild(fileRow(it)); });
        return;
      }
      kids.forEach(function (it) {
        var a = document.createElement('a');
        a.className = it.doc ? 'folder doc' : 'folder';
        a.href = it.href;
        if (it.doc) a.insertAdjacentHTML('beforeend', DOC);
        var name = document.createElement('span');
        name.className = 'folder-name';
        name.textContent = it.label;
        a.appendChild(name);
        var n = count(it);
        if (n !== null) {
          var c = document.createElement('span');
          c.className = 'folder-count';
          c.textContent = n ? n + (n === 1 ? ' item' : ' items') : 'empty';
          a.appendChild(c);
        }
        box.appendChild(a);
      });
    });
  }

  var clickSound = null, audio = null, soundDone = null;
  try {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    fetch('/click-hard.mp3').then(function (r) { return r.arrayBuffer(); })
      .then(function (b) { return audio.decodeAudioData(b); })
      .then(function (buf) { clickSound = buf; })
      .catch(function () {});
  } catch (e) {}

  var CLICKABLE = 'a[href], button, summary, label, input, select, [onclick], [role="button"], .gallery-item img, .shot, canvas[data-toy], .lightbox, model-viewer, .mall.hot';
  function playClick(e) {
    if (!audio || !clickSound) return;
    var t = e && e.target;
    if (!t || !t.closest || !t.closest(CLICKABLE)) return;
    if (audio.state === 'suspended') audio.resume();
    var src = audio.createBufferSource(), vol = audio.createGain();
    vol.gain.value = 0.6;
    src.buffer = clickSound;
    src.playbackRate.value = 0.97 + Math.random() * 0.06;
    src.connect(vol).connect(audio.destination);
    soundDone = new Promise(function (ok) { src.onended = ok; });
    src.start();
  }
  document.addEventListener('pointerdown', playClick, true);

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (window.goRoute && window.goRoute(url)) { e.preventDefault(); return; }
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
    e.preventDefault();
    var go = function () { location.href = url.href; go = function () {}; };
    var lag = audio ? ((audio.outputLatency || 0) + (audio.baseLatency || 0)) * 1000 : 0;
    if (soundDone) soundDone.then(function () { setTimeout(function () { go(); }, 30 + lag); });
    setTimeout(function () { go(); }, 500);
  });

  render();
  folders();
  placeGuy();
  guy.addEventListener('load', placeGuy);
  window.addEventListener('load', placeGuy);
  window.addEventListener('resize', placeGuy);
  window.addEventListener('route', function () { render(); folders(); placeGuy(); });
})();
