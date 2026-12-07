(function () {
  'use strict';
  var cv = window.CV;
  if (!cv) return;

  /* ---------- helpers ---------- */
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    });
    (children || []).forEach(function (c) {
      if (c == null || c === false) return;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return n;
  }
  function $(id) { return document.getElementById(id); }
  function fill(node, kids) { node.replaceChildren.apply(node, kids.filter(function (k) { return k != null && k !== false; })); }
  var SVG = 'http://www.w3.org/2000/svg';
  function icon(d, size) {
    var s = document.createElementNS(SVG, 'svg');
    s.setAttribute('width', size || 16); s.setAttribute('height', size || 16);
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '1.8'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
    s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(SVG, 'path'); p.setAttribute('d', d); s.appendChild(p);
    return s;
  }
  var I = {
    mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
    link: 'M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1',
    pin: 'M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    copy: 'M9 9h10v10H9zM5 15V5h10',
    chev: 'm6 9 6 6 6-6',
    arrow: 'M5 12h14M13 6l6 6-6 6'
  };

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmt(d) {
    if (!d) return 'Present';
    var p = d.split('-');
    return p[1] ? MONTHS[+p[1] - 1] + ' ' + p[0] : p[0];
  }
  function toMonths(d, isEnd) {
    if (!d) { var n = new Date(); return n.getFullYear() * 12 + n.getMonth(); }
    var p = d.split('-');
    return +p[0] * 12 + (p[1] ? +p[1] - 1 : (isEnd ? 11 : 0));
  }
  function months(start, end) { return toMonths(end, true) - toMonths(start, false) + 1; }
  function duration(m) {
    var y = Math.floor(m / 12), r = m % 12, out = [];
    if (y) out.push(y + (y === 1 ? ' yr' : ' yrs'));
    if (r) out.push(r + (r === 1 ? ' mo' : ' mos'));
    return out.join(' ');
  }
  function ago(iso) {
    var days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
    if (days < 1) return 'today';
    if (days < 2) return 'yesterday';
    if (days < 31) return days + ' days ago';
    var m = Math.floor(days / 30);
    if (m < 12) return m + (m === 1 ? ' month ago' : ' months ago');
    var y = Math.floor(days / 365);
    return y + (y === 1 ? ' year ago' : ' years ago');
  }
  function initials(name) {
    var words = name.replace(/\(.*?\)/g, '').split(/[\s–-]+/).filter(Boolean);
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return name.replace(/\(.*?\)/g, '').split(/[\s–-]+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
  }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('is-on'); }, 2200);
  }

  /* skill group → colour */
  var GROUP_TONE = { 'Technologies': 'sage', 'Architecture': 'lav', 'Methods & tools': 'sand', 'Personal projects': 'sage' };
  var STACK_TONE = { 'Technologies': 'sage', 'Patterns': 'lav', 'Tools': 'sand' };
  var toneOf = {};
  Object.keys(cv.skills).forEach(function (g) { cv.skills[g].forEach(function (s) { if (!toneOf[s.toLowerCase()]) toneOf[s.toLowerCase()] = GROUP_TONE[g]; }); });
  function tagTone(t) { return toneOf[t.toLowerCase()] || 'sage'; }
  function tag(t, tone) { return el('li', { class: 'tag t-' + (tone || tagTone(t)), 'data-tag': t }, [t]); }

  /* ---------- hero ---------- */
  $('name').textContent = cv.name;
  $('role').textContent = cv.role;
  $('summary').textContent = cv.summary[0];
  $('kicker').textContent = cv.location;
  $('updated').textContent = 'Updated ' + cv.updated;

  var email = cv.email.user + '@' + cv.email.domain;
  fill($('contact'), [
    el('li', null, [el('a', { class: 'chip', href: 'mailto:' + email }, [icon(I.mail), email])]),
    el('li', null, [el('button', {
      type: 'button', class: 'chip', 'aria-label': 'Copy email address',
      onclick: function () {
        var done = function () { toast('Email copied'); };
        if (navigator.clipboard) navigator.clipboard.writeText(email).then(done, function () { toast(email); });
        else toast(email);
      }
    }, [icon(I.copy), 'Copy'])])
  ].concat(cv.links.map(function (l) {
    return el('li', null, [el('a', { class: 'chip', href: l.url, rel: 'me' }, [icon(I.link), l.label])]);
  })));

  /* dark anchor: the current role */
  var cur = cv.experience[0], curPos = cur.positions[0];
  fill($('anchor'), [
    el('div', { class: 'anchor__top' }, [
      el('span', { class: 'anchor__live' }, ['Now']),
      el('span', { class: 'mono' }, [fmt(curPos.start) + ' – present · ' + duration(months(curPos.start, null))])
    ]),
    el('div', { class: 'anchor__who' }, [
      el('span', { class: 'anchor__logo', 'aria-hidden': 'true' }, [initials(cur.company)]),
      el('div', null, [
        el('p', { class: 'anchor__title' }, [curPos.title]),
        el('p', { class: 'anchor__sub' }, [cur.company + ' @ ' + cur.client + ' · ' + cur.where])
      ])
    ]),
    el('p', { class: 'anchor__note' }, [el('b', null, ['Building now: ']), 'the micro-services behind the bank’s critical mobile flows — personal data, cards lifecycle, salary advances and personal savings.']),
    el('ul', { class: 'anchor__stats' }, [
      el('li', null, [el('strong', null, ['2M+']), el('span', null, ['customers use the flows I build'])]),
      el('li', null, [el('strong', null, ['4']), el('span', null, ['business units where I lead back-end'])]),
      el('li', null, [el('strong', null, ['5+']), el('span', null, ['years at the bank, since Apr 2021'])])
    ]),
    el('div', { class: 'anchor__actions' }, [
      el('button', { type: 'button', class: 'btn btn--accent', onclick: function () { openRole(posIndex[0]); } }, ['See this role']),
      el('a', { class: 'btn btn--night', href: cv.links[0].url }, ['LinkedIn'])
    ])
  ]);

  /* ---------- tonal tiles ---------- */
  var ownCount = cv.openSource.length + (cv.independentProjects || []).length;
  fill($('tiles'), [
    el('article', { class: 'tile tile--hero' }, [
      el('span', { class: 'tile__label' }, ['Experience']),
      el('p', { class: 'num' }, ['10+', el('small', null, ['years'])]),
      el('p', { class: 'tile__foot' }, ['Delivering web and back-end systems with .NET, from internships in 2014 to leading back-end at a bank.'])
    ]),
    el('article', { class: 'tile tile--sage' }, [
      el('span', { class: 'tile__label' }, ['Impact']),
      el('p', { class: 'num' }, ['2M+']),
      el('span', { class: 'pill' }, ['Bank customers']),
      el('p', { class: 'tile__foot' }, ['Use the mobile flows whose micro-services I design and build.'])
    ]),
    el('article', { class: 'tile tile--lav' }, [
      el('span', { class: 'tile__label' }, ['Leadership']),
      el('p', { class: 'num' }, ['4', el('small', null, ['business units'])]),
      el('div', { class: 'rail', 'aria-hidden': 'true' }, [el('span', { class: 'on' }), el('span', { class: 'on' }), el('span', { class: 'on' }), el('span', { class: 'on' })]),
      el('p', { class: 'tile__foot' }, ['Back-end development I lead, with estimations, roadmaps and technical hiring.'])
    ]),
    el('article', { class: 'tile tile--sand' }, [
      el('span', { class: 'tile__label' }, ['Built on my own']),
      el('p', { class: 'num' }, [String(ownCount), el('small', null, ['products'])]),
      el('div', { class: 'rail', 'aria-hidden': 'true' }, cv.openSource.map(function () { return el('span', { class: 'on' }); }).concat((cv.independentProjects || []).map(function () { return el('span'); }))),
      el('p', { class: 'tile__foot' }, [cv.openSource.length + ' open source tools and ' + (cv.independentProjects || []).length + ' live platform. ', el('a', { href: '#projects' }, ['See projects'])])
    ])
  ]);

  /* ---------- shared renderers ---------- */
  function itemList(items) {
    return el('ul', { class: 'bullets' }, items.map(function (it) {
      if (typeof it === 'string') return el('li', null, [it]);
      return el('li', null, [it.text, it.sub ? el('ul', { class: 'subbullets' }, it.sub.map(function (x) { return el('li', null, [x]); })) : null]);
    }));
  }
  function allTech(stack) {
    if (!stack) return [];
    if (Array.isArray(stack)) return stack.slice();
    return Object.keys(stack).reduce(function (a, k) { return a.concat(stack[k]); }, []);
  }

  /* ---------- experience ---------- */
  var posCards = [];
  var posIndex = [];      // in render order, matches cv.experience/positions
  function renderJob(job, isCurrent) {
    var first = job.positions[job.positions.length - 1].start;
    var last = job.positions[0].end;
    var list = el('div', { class: 'positions' });
    var card = el('article', { class: 'job', id: 'job-' + slug(job.company) }, [
      el('div', { class: 'job__head' }, [
        el('span', { class: 'job__logo', style: isCurrent ? 'background:#DDEBE4;color:#1D4433' : 'background:#F6F5F3;color:#141414', 'aria-hidden': 'true' }, [initials(job.company)]),
        el('div', { class: 'job__titles' }, [
          el('h3', null, [job.company, job.client ? el('span', null, [' @ ' + job.client]) : null]),
          el('p', { class: 'job__meta' }, [job.where || ''])
        ]),
        el('div', { class: 'job__span' }, [
          el('span', { class: 'mono' }, [fmt(first) + ' – ' + fmt(last)]),
          el('span', { class: 'dur' }, [duration(months(first, last))])
        ])
      ]),
      list
    ]);
    job.positions.forEach(function (pos, pi) {
      var id = 'pos-' + slug(job.company) + '-' + pi;
      var bodyKids = [el('div', null, (pos.sections || []).map(function (sec) {
        return el('div', { class: 'sec' }, [el('h4', { class: 'label' }, [sec.label]), itemList(sec.items)]);
      }))];
      if (pos.stack) {
        bodyKids.push(el('div', { class: 'stack' }, Object.keys(pos.stack).map(function (k) {
          return el('div', null, [el('h4', { class: 'label' }, [k]), el('ul', { class: 'tags' }, pos.stack[k].map(function (t) { return tag(t, STACK_TONE[k]); }))]);
        })));
      }
      var body = el('div', { class: 'pos__body', id: id + '-body', hidden: true }, [el('div', { class: 'pos__inner' }, bodyKids)]);
      var btn = el('button', { type: 'button', class: 'pos__btn', 'aria-expanded': 'false', 'aria-controls': id + '-body' }, [
        el('span', { class: 'pos__date' }, [fmt(pos.start) + ' – ' + fmt(pos.end)]),
        el('span', { class: 'pos__main' }, [
          el('span', { class: 'pos__title' }, [pos.title]),
          el('span', { class: 'pos__sum' }, [pos.summary])
        ]),
        !pos.end ? el('span', { class: 'pos__badge tag t-lav' }, ['Current']) : el('span', { class: 'pos__badge mono', style: 'font-size:12px;color:#5C5C5A' }, [duration(months(pos.start, pos.end))]),
        el('span', { class: 'chev' }, [icon(I.chev)])
      ]);
      var wrap = el('div', { class: 'pos', id: id }, [btn, body]);
      wrap._set = function (open) {
        btn.setAttribute('aria-expanded', String(open));
        body.hidden = !open;
        wrap.classList.toggle('is-open', open);
      };
      btn.addEventListener('click', function () { wrap._set(btn.getAttribute('aria-expanded') !== 'true'); syncExpand(); });
      wrap._tech = allTech(pos.stack);
      wrap._job = card;
      wrap._earlier = !!job.earlier;
      list.appendChild(wrap);
      posCards.push(wrap);
      posIndex.push(wrap);
      job._posEls = (job._posEls || []).concat([wrap]);
    });
    return card;
  }
  var jobsEl = $('jobs'), earlyEl = $('jobs-earlier'), earlyCount = 0;
  cv.experience.forEach(function (job, ji) {
    if (job.earlier) { earlyEl.appendChild(renderJob(job, false)); earlyCount++; }
    else jobsEl.appendChild(renderJob(job, ji === 0));
  });
  posCards[0]._set(true);

  var showEarlier = $('show-earlier');
  function setEarlier(open) {
    earlyEl.hidden = !open;
    showEarlier.setAttribute('aria-expanded', String(open));
    fill(showEarlier, [open ? 'Hide earlier experience' : 'Show earlier experience · ' + earlyCount + ' more, 2014 – 2021', el('span', { style: open ? 'transform:rotate(180deg);display:inline-flex' : 'display:inline-flex' }, [icon(I.chev)])]);
  }
  showEarlier.addEventListener('click', function () { setEarlier(earlyEl.hidden); });
  setEarlier(false);

  var expandBtn = $('expand-all'), collapseBtn = $('collapse-all');
  function syncExpand() {
    var all = posCards.every(function (c) { return c.classList.contains('is-open'); });
    expandBtn.setAttribute('aria-pressed', String(all));
    collapseBtn.setAttribute('aria-pressed', String(!all));
  }
  expandBtn.addEventListener('click', function () { posCards.forEach(function (c) { c._set(true); }); setEarlier(true); syncExpand(); });
  collapseBtn.addEventListener('click', function () { posCards.forEach(function (c) { c._set(false); }); syncExpand(); });
  syncExpand();

  function openRole(posEl) {
    if (!posEl) return;
    if (posEl._earlier) setEarlier(true);
    posEl._set(true);
    syncExpand();
    var target = posEl._job.querySelectorAll('.pos')[0] === posEl ? posEl._job : posEl;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var b = posEl.querySelector('.pos__btn');
    setTimeout(function () { b.focus({ preventScroll: true }); }, 400);
  }

  /* ---------- career timeline ---------- */
  (function career() {
    var segs = [];
    cv.experience.forEach(function (job) {
      job.positions.forEach(function (pos, pi) {
        var own = job.company === 'Freelance';
        var intern = /intern/i.test(pos.title);
        segs.push({
          lane: own ? 1 : 0, start: pos.start, end: pos.end,
          label: (job.company === 'ITSector' ? (pos.end ? 'Consultant' : 'Lead') + ' · ITSector' : job.company.split(' – ')[0]),
          full: pos.title + ' · ' + job.company + (job.client ? ' @ ' + job.client : '') + ' · ' + fmt(pos.start) + ' – ' + fmt(pos.end),
          kind: !pos.end ? 'now' : own ? 'side' : intern ? 'intern' : 'work',
          go: function () { openRole(job._posEls[pi]); }
        });
      });
    });
    (cv.independentProjects || []).forEach(function (p) {
      if (!p.start) return;
      segs.push({ lane: 1, start: p.start, end: null, label: p.name, full: p.name + ' · ' + p.kind, kind: 'side', go: function () { var t = $('proj-' + slug(p.name)); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
    });
    var min = Math.min.apply(null, segs.map(function (s) { return toMonths(s.start); }));
    min = Math.floor(min / 12) * 12;
    var max = toMonths(null) + 1;
    var span = max - min;
    function pct(m) { return ((m - min) / span * 100); }
    var lanes = ['Roles', 'Freelance & own'];
    var chart = $('career-chart');
    lanes.forEach(function (name, li) {
      var track = el('div', { class: 'lane__track' });
      segs.filter(function (s) { return s.lane === li; }).forEach(function (s) {
        var a = toMonths(s.start), b = toMonths(s.end, true) + 1;
        track.appendChild(el('button', {
          type: 'button', class: 'seg seg--' + s.kind, title: s.full, 'aria-label': s.full,
          style: 'left:calc(' + pct(a).toFixed(3) + '% + 1px);width:calc(' + (pct(b) - pct(a)).toFixed(3) + '% - 2px)',
          onclick: s.go
        }, [el('span', null, [s.label])]));
      });
      chart.appendChild(el('div', { class: 'lane' }, [el('span', { class: 'lane__name label' }, [name]), track]));
    });
    var axis = el('div', { class: 'axis', 'aria-hidden': 'true' });
    for (var y = min / 12; y * 12 <= max; y += 2) axis.appendChild(el('span', { style: 'left:' + pct(y * 12).toFixed(2) + '%' }, [String(y)]));
    chart.appendChild(axis);
    chart.appendChild(el('div', { class: 'career__legend' }, [
      el('span', null, [el('i', { style: 'background:#141414' }), 'Current role']),
      el('span', null, [el('i', { style: 'background:#E3E6F6;box-shadow:inset 0 0 0 1px #C3C8EA' }), 'Employed']),
      el('span', null, [el('i', { style: 'background:#FFFFFF;box-shadow:inset 0 0 0 1px #E2E1DE' }), 'Internship']),
      el('span', null, [el('i', { style: 'background:#FBEFD9;box-shadow:inset 0 0 0 1px #F0D49E' }), 'Freelance & own products'])
    ]));
  })();

  /* ---------- projects ---------- */
  var projCards = [], ghCards = [];
  var allProjects = cv.openSource.map(function (p) { p._kind = 'Open source' + (p.license ? ' · ' + p.license : ''); return p; }).concat(cv.independentProjects || []);
  allProjects.forEach(function (p, i) {
    var link = p.repo ? 'https://github.com/' + p.repo : p.url;
    var tabs = el('div', { class: 'segmented', role: 'tablist', 'aria-label': p.name + ' details' });
    var panels = [];
    function select(ti, focus) {
      Array.prototype.forEach.call(tabs.children, function (b, bi) {
        var on = bi === ti;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        panels[bi].hidden = !on;
        if (on && focus) b.focus();
      });
    }
    p.tabs.forEach(function (t, ti) {
      var tid = 'proj-' + i + '-tab-' + ti;
      tabs.appendChild(el('button', {
        type: 'button', role: 'tab', id: tid + '-btn', 'aria-controls': tid,
        onclick: function () { select(ti); },
        onkeydown: function (ev) {
          var n = p.tabs.length;
          if (ev.key === 'ArrowRight') { ev.preventDefault(); select((ti + 1) % n, true); }
          if (ev.key === 'ArrowLeft') { ev.preventDefault(); select((ti - 1 + n) % n, true); }
        }
      }, [t.label]));
      panels.push(el('div', { role: 'tabpanel', id: tid, 'aria-labelledby': tid + '-btn', class: 'tabpanel' }, [itemList(t.items)]));
    });
    var stats = p.repo ? el('ul', { class: 'gh', 'aria-label': 'GitHub statistics' }, [el('li', { class: 'gh__loading' }, ['Loading GitHub stats…'])]) : null;
    var bar = p.repo ? el('div', { class: 'langbar', hidden: true }) : null;
    var card = el('article', { class: 'proj' + (p.repo ? '' : ' proj--wide'), id: 'proj-' + slug(p.name) }, [
      el('div', { class: 'proj__head' }, [
        el('div', null, [
          el('p', { class: 'proj__kind' }, [p._kind || p.kind || '']),
          el('h3', null, [p.name]),
          el('p', { class: 'proj__tagline' }, [p.tagline])
        ]),
        el('a', { class: 'btn btn--dark', href: link }, [p.repo ? 'View on GitHub' : 'Open ' + link.replace('https://', ''), icon(I.arrow)])
      ]),
      stats, bar,
      el('p', { class: 'proj__desc' }, [p.description]),
      el('ul', { class: 'tags' }, p.stack.map(function (t) { return tag(t); })),
      tabs
    ].concat(panels));
    card._tech = p.stack.slice();
    $('project-list').appendChild(card);
    projCards.push(card);
    select(0);
    if (p.repo) ghCards.push({ p: p, stats: stats, bar: bar });
  });

  var LANG_COLORS = { 'C#': '#2E6A55', TypeScript: '#2E3A78', JavaScript: '#8A5A12', HTML: '#E5683C', CSS: '#A9CDBE', PowerShell: '#C3C8EA', Shell: '#F0D49E' };
  function cacheGet(k) { try { var v = sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function cacheSet(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function getJSON(url) {
    var c = cacheGet(url);
    if (c) return Promise.resolve(c);
    return fetch(url, { headers: { Accept: 'application/vnd.github+json' } }).then(function (r) {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (j) { cacheSet(url, j); return j; });
  }
  ghCards.forEach(function (c) {
    var api = 'https://api.github.com/repos/' + c.p.repo;
    Promise.all([
      getJSON(api),
      getJSON(api + '/languages').catch(function () { return null; }),
      getJSON(api + '/releases/latest').catch(function () { return null; })
    ]).then(function (res) {
      var repo = res[0], langs = res[1], rel = res[2];
      if (!repo) throw new Error('no repo');
      fill(c.stats, [
        el('li', null, [el('strong', null, [String(repo.stargazers_count)]), repo.stargazers_count === 1 ? 'star' : 'stars']),
        el('li', null, [el('strong', null, [String(repo.forks_count)]), repo.forks_count === 1 ? 'fork' : 'forks']),
        rel && rel.tag_name ? el('li', null, ['Release', el('strong', null, [el('a', { href: rel.html_url }, [rel.tag_name])])]) : null,
        el('li', null, ['Updated', el('strong', null, [ago(repo.pushed_at)])])
      ]);
      if (langs) {
        var total = Object.keys(langs).reduce(function (a, k) { return a + langs[k]; }, 0);
        var top = Object.keys(langs).sort(function (a, b) { return langs[b] - langs[a]; }).filter(function (k) { return langs[k] / total >= 0.01; }).slice(0, 5);
        if (top.length) {
          var b = el('div', { class: 'langbar__bar', 'aria-hidden': 'true' });
          var lg = el('ul', { class: 'langbar__legend', 'aria-label': 'Languages' });
          var fallback = ['#5C5C5A', '#A9CDBE', '#C3C8EA'];
          top.forEach(function (k, idx) {
            var pct = langs[k] / total * 100;
            var color = LANG_COLORS[k] || fallback[idx % 3];
            b.appendChild(el('span', { style: 'flex:' + pct.toFixed(2) + ' 1 0;background:' + color }));
            lg.appendChild(el('li', null, [el('i', { style: 'background:' + color }), k + ' ' + pct.toFixed(pct < 10 ? 1 : 0) + '%']));
          });
          fill(c.bar, [b, lg]);
          c.bar.hidden = false;
        }
      }
    }).catch(function () {
      fill(c.stats, [el('li', null, [el('a', { href: 'https://github.com/' + c.p.repo }, ['github.com/' + c.p.repo])])]);
    });
  });

  /* ---------- skills: groups + filter ---------- */
  var groups = Object.keys(cv.skills);
  var groupEls = {};
  var skillBtns = [];
  var active = null;
  groups.forEach(function (g) {
    var ul = el('ul', { class: 'tags' });
    cv.skills[g].forEach(function (s) {
      var b = el('button', { type: 'button', class: 'tag t-' + GROUP_TONE[g], 'aria-pressed': 'false', onclick: function () { applyFilter(active === s ? null : s); } }, [s]);
      b._skill = s;
      skillBtns.push(b);
      ul.appendChild(el('li', null, [b]));
    });
    var box = el('div', { class: 'skillgroup g-' + GROUP_TONE[g] }, [el('h3', { class: 'label' }, [el('span', { class: 'dot' }), g]), ul]);
    groupEls[g] = box;
    $('skill-list').appendChild(box);
  });
  var seg = $('skill-groups');
  ['All'].concat(groups).forEach(function (g) {
    seg.appendChild(el('button', {
      type: 'button', 'aria-pressed': g === 'All' ? 'true' : 'false',
      onclick: function (ev) {
        Array.prototype.forEach.call(seg.children, function (b) { b.setAttribute('aria-pressed', String(b === ev.currentTarget)); });
        groups.forEach(function (k) { groupEls[k].hidden = !(g === 'All' || g === k); });
        $('skill-list').style.gridTemplateColumns = g === 'All' ? '' : '1fr';
      }
    }, [g]));
  });

  function norm(s) { return s.toLowerCase().replace(/[^a-z0-9#+]/g, ''); }
  function matches(t, skill) {
    var a = norm(t), b = norm(skill);
    if (!a || !b) return false;
    if (a === b) return true;
    if (a === 'c#' || b === 'c#' || a.length < 3 || b.length < 3) return false;
    if (b === 'netcore' || a === 'netcore') return false;
    return a.indexOf(b) !== -1 || b.indexOf(a) !== -1;
  }
  var saved = null;
  function applyFilter(skill) {
    active = skill;
    skillBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b._skill === skill)); });
    document.querySelectorAll('li.tag[data-tag]').forEach(function (t) { t.classList.toggle('is-hit', !!skill && matches(t.getAttribute('data-tag'), skill)); });
    var bar = $('filter-status');
    if (!skill) {
      document.querySelectorAll('.job, .proj').forEach(function (c) { c.classList.remove('is-dim'); });
      posCards.concat(projCards).forEach(function (c) { c.classList.remove('is-match'); });
      if (saved) posCards.forEach(function (c, i) { c._set(saved[i]); });
      saved = null;
      bar.replaceChildren();
      syncExpand();
      return;
    }
    if (!saved) saved = posCards.map(function (c) { return c.classList.contains('is-open'); });
    var roles = [], projs = 0;
    document.querySelectorAll('.job').forEach(function (j) { j._hit = false; });
    posCards.forEach(function (c) {
      var hit = c._tech.some(function (t) { return matches(t, skill); });
      c.classList.toggle('is-match', hit);
      c._set(hit);
      if (hit) { roles.push(c); c._job._hit = true; }
    });
    document.querySelectorAll('.job').forEach(function (j) { j.classList.toggle('is-dim', !j._hit); });
    projCards.forEach(function (c) {
      var hit = c._tech.some(function (t) { return matches(t, skill); });
      c.classList.toggle('is-dim', !hit);
      c.classList.toggle('is-match', hit);
      if (hit) projs++;
    });
    if (roles.some(function (r) { return r._earlier; })) setEarlier(true);
    syncExpand();
    var parts = [];
    if (roles.length) parts.push(roles.length + (roles.length === 1 ? ' role' : ' roles'));
    if (projs) parts.push(projs + (projs === 1 ? ' project' : ' projects'));
    fill(bar, [
      el('span', null, [el('strong', null, [skill]), parts.length ? ' · used in ' + parts.join(' and ') : ' · listed as a skill']),
      roles.length ? el('a', { class: 'btn btn--dark', href: '#experience' }, ['See roles']) : null,
      projs ? el('a', { class: 'btn btn--light', href: '#projects', style: 'box-shadow: inset 0 0 0 1px #E2E1DE' }, ['See projects']) : null,
      el('button', { type: 'button', class: 'btn btn--light', style: 'box-shadow: inset 0 0 0 1px #E2E1DE', onclick: function () { applyFilter(null); } }, ['Clear'])
    ]);
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && active) applyFilter(null); });

  /* ---------- education + languages ---------- */
  fill($('edu'), cv.education.map(function (e) {
    return el('div', null, [el('div', null, [el('h3', null, [e.school]), el('p', null, [e.degree])]), el('span', { class: 'mono' }, [e.when])]);
  }));
  fill($('langs'), cv.languages.map(function (l) { return el('li', null, [l]); }));

  /* ---------- active section in nav ---------- */
  if ('IntersectionObserver' in window) {
    var links = {};
    document.querySelectorAll('.nav__links a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && links[e.target.id]) Object.keys(links).forEach(function (k) { links[k].classList.toggle('is-active', k === e.target.id); });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    Object.keys(links).forEach(function (id) { var s = $(id); if (s) io.observe(s); });
  }
})();
