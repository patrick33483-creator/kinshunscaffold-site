/* 鍵信金屬棚架有限公司 — site behaviour
   Self-contained, no dependencies: theme toggle, mobile menu, scroll spy,
   reveal-on-scroll, marquee duplication, project gallery + lightbox. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Theme toggle ---------------- */
  var SUN =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4 12H1.5M22.5 12H20M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/></svg>';
  var MOON =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.8 6.8 0 0 0 9.7 9.7Z"/></svg>';

  var themeBtn = document.querySelector('[data-theme-toggle]');
  var theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  function applyTheme(next) {
    theme = next;
    root.setAttribute('data-theme', theme);
    if (!themeBtn) return;
    themeBtn.innerHTML = theme === 'dark' ? SUN : MOON;
    themeBtn.setAttribute('aria-label', theme === 'dark' ? '切換至淺色模式' : '切換至深色模式');
  }
  applyTheme(theme);
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(theme === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------------- Mobile menu ---------------- */
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('primary-nav');

  function setMenu(open) {
    if (!nav || !menuBtn) return;
    nav.setAttribute('data-open', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      setMenu(nav.getAttribute('data-open') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1000) setMenu(false);
    });
  }

  /* ---------------- Marquee (decorative) ---------------- */
  var marquee = document.querySelector('.hero__marquee');
  if (marquee && !reduceMotion) {
    var track = document.createElement('div');
    track.className = 'marquee-track';
    while (marquee.firstChild) track.appendChild(marquee.firstChild);
    var clone = track.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    marquee.appendChild(track);
    marquee.appendChild(clone);
    marquee.classList.add('is-animated');
  }

  /* ---------------- Scroll spy ---------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks
    .map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (a) {
            var match = a.getAttribute('href') === '#' + entry.target.id;
            if (match) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach(function (s) {
      spy.observe(s);
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  var revealTargets = document.querySelectorAll(
    '.section__head, .svc, .case, .type, .step, .about__text, .about__figure, .contact__intro, .contact__cards, .gallery-block, .note'
  );
  if (!reduceMotion && 'IntersectionObserver' in window) {
    Array.prototype.forEach.call(revealTargets, function (el) {
      el.setAttribute('data-reveal', '');
    });
    var revealObs = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    Array.prototype.forEach.call(revealTargets, function (el) {
      revealObs.observe(el);
    });
  }

  /* ---------------- Photo sets ---------------- */
  var GENERAL = [
    { file: 'gal-01', alt: '商業大廈外牆搭建的多層金屬棚架工作平台，工人在平台上工作' },
    { file: 'gal-02', alt: '商業大廈外牆金屬棚架，外圍設有招牌及圍封' },
    { file: 'gal-03', alt: '住宅大廈外牆以綠色密封網圍封的金屬棚架' },
    { file: 'gal-04', alt: '橫跨道路隧道入口的綠色密封網棚架結構' },
    { file: 'gal-05', alt: '室內高處金屬棚架塔架，工人於平台上施工' },
    { file: 'gal-06', alt: '山坡通道上鋪設鋼板的金屬棚架斜道' },
    { file: 'gal-07', alt: '街道旁設有圍欄的臨時行人通道' },
    { file: 'gal-08', alt: '高架橋底下的金屬棚架工作平台' },
    { file: 'gal-09', alt: '建築物入口以綠色密封網圍封的棚架，工人於現場工作' },
    { file: 'gal-10', alt: '天台金屬棚架平台，背景可見建築工地吊機' },
    { file: 'gal-11', alt: '建築物外牆的上落通道棚架，外圍以綠色密封網圍封' },
    { file: 'gal-12', alt: '工人穿反光衣在金屬棚架通道平台上工作' },
    { file: 'gal-13', alt: '商鋪外牆搭建的金屬棚架工作平台' },
    { file: 'gal-14', alt: '運動場旁的金屬棚架通道平台，工人於平台末端工作' }
  ];

  var SETS = {
    sheungwan: [
      { file: 'sheungwan-01', alt: '上環分區電力站工程：混凝土建築物上層邊緣的外伸式金屬棚架工作平台' },
      { file: 'sheungwan-02', alt: '上環分區電力站工程：建築物底層的金屬棚架支撐結構' },
      { file: 'sheungwan-03', alt: '上環分區電力站工程：天台金屬棚架平台，背景為上環一帶樓宇' },
      { file: 'sheungwan-04', alt: '上環分區電力站工程：鋪設鋼板的棚架平台邊緣，遠望維港' },
      { file: 'sheungwan-05', alt: '上環分區電力站工程：獨立式金屬棚架工作平台置於天台' },
      { file: 'sheungwan-06', alt: '上環分區電力站工程：棚架平台結構近攝，可見橫撐及圍欄' }
    ],
    eduhk: [
      { file: 'eduhk-01', alt: '教育大學校長樓工程：以綠色密封網圍封的樓梯式金屬棚架上落通道，緊貼白色建築外牆' },
      { file: 'eduhk-02', alt: '教育大學校長樓工程：上落通道棚架另一角度，可見樓梯段及圍封' }
    ],
    general: GENERAL
  };


  /* ---------------- 棚架類型 photo sets (from original site type pages) ---------------- */
  var TYPE_SETS = [
    { key: 'hoist', zh: '吊重支點工作平台', n: 8 },
    { key: 'bridge-hang', zh: '橋身吊架工作台', n: 7 },
    { key: 'shoring', zh: '支撐承重莊頂架', n: 5 },
    { key: 'falsework', zh: '莊頂架 Falsework', n: 5 },
    { key: 'demolition', zh: '外牆拆樓工作台', n: 7 },
    { key: 'alu-tower', zh: '鋁合金流動工作平台', n: 6 },
    { key: 'lift-ext', zh: '升降機外牆工作台', n: 1 },
    { key: 'canopy', zh: '簷蓬打拆工作台', n: 12 },
    { key: 'lamp-tower', zh: '直立式燈塔工作台', n: 6 },
    { key: 'cantilever', zh: '外伸式高空工作台', n: 9 },
    { key: 'wall-hung', zh: '掛牆式懸空工作台', n: 9 },
    { key: 'lift-shaft', zh: 'Lift Shaft 升降機內膽', n: 7 },
    { key: 'column', zh: '柱頭外牆工作台', n: 1 }
  ];
  TYPE_SETS.forEach(function (t) {
    var arr = [];
    for (var i = 1; i <= t.n; i++) arr.push({ file: 'types/' + t.key + '-' + (i < 10 ? '0' : '') + i, alt: t.zh + '：現場照片 ' + i + '／' + t.n });
    SETS['type-' + t.key] = arr;
  });

  /* ---------------- Job records (from 工程經驗表; no client names or amounts) ---------------- */
  function seq(prefix, n, label) {
    var out = [];
    for (var i = 1; i <= n; i++) {
      out.push({ file: 'jobs/' + prefix + '-' + (i < 10 ? '0' : '') + i, alt: label + '：現場照片 ' + i + '／' + n });
    }
    return out;
  }
  var JOBS = [
    { key: 'muiwo', zh: '梅窩臨時行人通道', en: 'Temporary Pedestrian Walkway, Mui Wo', date: '', cats: ['bridge'],
      type: '設頂蓋及照明的臨時行人通道，兩側以圍板分隔施工範圍', photos: seq('muiwo', 18, '梅窩臨時行人通道') },
    { key: 'tsingyi', zh: '青衣城 C 橋', en: 'Bridge C at Maritime Square, Tsing Yi', date: '2026 年 10 月 – 11 月', cats: ['bridge'],
      type: '天橋工作平台，檢查高空 Spalling 漏水情況', photos: seq('tsingyi', 4, '青衣城 C 橋') },
    { key: 'admiralty', zh: '金鐘海富中心', en: 'Admiralty Centre', date: '2025 年 12 月 – 2026 年 8 月', cats: ['facade', 'ceiling'],
      type: '外牆工作台，供打拆雲石及更換鋁板', photos: seq('admiralty', 4, '金鐘海富中心') },
    { key: 'popcorn-ceiling', zh: 'PopCorn 二期天花', en: 'Popcorn 2 Ceiling', date: '2026 年 6 月 – 7 月', cats: ['ceiling'],
      type: '商場天花工作平台，檢查高空 Spalling 漏水情況', photos: seq('popcorn-ceiling', 4, 'PopCorn 二期天花') },
    { key: 'popcorn-facade', zh: 'PopCorn 二期外牆', en: 'Popcorn 2 Facade', date: '2026 年 6 月 – 7 月', cats: ['facade'],
      type: '商場外牆工作平台，更換玻璃隔熱貼紙', photos: seq('popcorn-facade', 8, 'PopCorn 二期外牆') },
    { key: 'twcpc-facade', zh: '荃灣華人永遠墳場外牆', en: 'Facade at Tsuen Wan Chinese Permanent Cemetery', date: '2025 年 9 月 – 2026 年 12 月', cats: ['facade'],
      type: '建築地盤，大型外牆金屬棚架', photos: seq('twcpc-facade', 6, '荃灣華人永遠墳場外牆') },
    { key: 'sc-pewr', zh: '太子道西渣打銀行', en: 'Prince Edward Road West Standard Chartered', date: '2025 年 9 月 – 2026 年 3 月', cats: ['facade'],
      type: '外牆工作平台，更換渣打銀行廣告牌；施工前提供 3D 棚架設計圖', photos: [{ file: 'jobs/sc-pewr-01', alt: '太子道西渣打銀行：施工前 3D 棚架設計圖' }].concat(seq('sc-pewr', 4, '太子道西渣打銀行').slice(1)) },
    { key: 'caroline', zh: '銅鑼灣利園二期', en: 'Lee Garden Two, Causeway Bay', date: '2025 年 5 月 – 10 月', cats: ['facade'],
      type: '大廈外牆金屬棚架及上拆樓帆布', photos: seq('caroline', 6, '銅鑼灣利園二期') },
    { key: 'tuenmun-pool', zh: '新屯門游泳池物料平台', en: 'Loading Platform at New Tuen Mun Swimming Pool', date: '2025 年 1 月 – 4 月', cats: ['ceiling'],
      type: '物料平台，鋪放鐵板予大型升降台行駛', photos: seq('tuenmun-pool', 9, '新屯門游泳池物料平台') },
    { key: 'cainiao', zh: '菜鳥智慧港', en: 'Cainiao Smart Gateway', date: '2024 年 10 月 – 2025 年 8 月', cats: ['special'],
      type: '物流中心金屬棚架服務', photos: seq('cainiao', 1, '菜鳥智慧港') },
    { key: 'amoy-bridge', zh: '淘大花園新行人天橋', en: 'New Footbridge at Amoy Gardens', date: '2024 年 7 月 – 2025 年 12 月', cats: ['bridge'],
      type: '行人天橋工程棚架', photos: seq('amoy-bridge', 6, '淘大花園新行人天橋') },
    { key: 'cht-toll', zh: '紅磡海底隧道收費廣場天花棚架', en: 'Ceiling Scaffold at Cross Harbour Tunnel Toll Plaza', date: '2024 年 4 月 – 10 月', cats: ['ceiling', 'bridge'],
      type: '收費廣場上方天花棚架', photos: seq('cht-toll', 7, '紅磡海底隧道收費廣場') },
    { key: 'cpc-liftshaft', zh: '華人永遠墳場升降機槽 A1–A4', en: 'Lift Shaft A1–A4, Chinese Permanent Cemetery', date: '', cats: ['special'],
      type: '升降機槽內部金屬棚架', photos: seq('cpc-liftshaft', 4, '華人永遠墳場升降機槽') }
  ];

  var jobsList = document.getElementById('jobs-list');
  if (jobsList) {
    JOBS.forEach(function (job, n) {
      SETS['job-' + job.key] = job.photos;
      var li = document.createElement('li');
      li.className = 'job';
      li.setAttribute('data-cats', job.cats.join(' '));
      var cover = job.photos[job.key === 'sc-pewr' ? 1 : 0];
      var thumbs = job.photos.slice(0, 4);
      var html =
        '<button type="button" class="job__cover" data-gallery-open="job-' + job.key + '" data-index="' + (job.key === 'sc-pewr' ? 1 : 0) + '" aria-label="放大檢視：' + job.zh + '現場照片（共 ' + job.photos.length + ' 張）">' +
        '<img src="assets/img/' + cover.file + '-sm.webp" alt="' + cover.alt + '" loading="lazy" decoding="async" width="900" height="675" />' +
        '<span class="job__count">' + job.photos.length + ' 張相</span>' +
        '<span class="job__badge">' + ({facade:'外牆工作平台',ceiling:'天花／室內平台',bridge:'天橋／通道／基建',special:'專項工程'})[job.cats[0]] + '</span>' +
        '</button>' +
        '<div class="job__body">' +
        '<p class="job__no">' + (n + 1 < 10 ? '0' : '') + (n + 1) + (job.date ? '<span>' + job.date + '</span>' : '') + '</p>' +
        '<h4 class="job__title">' + job.zh + '</h4>' +
        '<p class="job__en" lang="en">' + job.en + '</p>' +
        '<p class="job__type">' + job.type + '</p>';
      if (job.photos.length > 1) {
        html += '<div class="job__thumbs">';
        thumbs.forEach(function (ph, i) {
          html += '<button type="button" data-gallery-open="job-' + job.key + '" data-index="' + i + '" aria-label="放大檢視：' + ph.alt + '"><img src="assets/img/' + ph.file + '-sm.webp" alt="" loading="lazy" decoding="async" width="120" height="90" /></button>';
        });
        if (job.photos.length > 4) html += '<span class="job__more" aria-hidden="true">+' + (job.photos.length - 4) + '</span>';
        html += '</div>';
      }
      html += '</div>';
      li.innerHTML = html;
      jobsList.appendChild(li);
    });

    var jobCount = document.querySelector('[data-job-count]');
    if (jobCount) jobCount.textContent = String(JOBS.length);

    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var status = document.querySelector('[data-job-status]');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var shown = 0;
        Array.prototype.forEach.call(jobsList.children, function (li) {
          var ok = f === 'all' || (' ' + li.getAttribute('data-cats') + ' ').indexOf(' ' + f + ' ') > -1;
          li.hidden = !ok;
          if (ok) shown++;
        });
        if (status) status.textContent = f === 'all' ? '' : '顯示 ' + shown + ' 項「' + btn.textContent + '」工程';
      });
    });
  }

  /* ---------------- Build general gallery ---------------- */
  var galleryList = document.getElementById('gallery-general');
  if (galleryList) {
    GENERAL.forEach(function (item, i) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-gallery-open', 'general');
      btn.setAttribute('data-index', String(i));
      btn.setAttribute('aria-label', '放大檢視：' + item.alt);
      var img = document.createElement('img');
      img.src = 'assets/img/' + item.file + '-sm.webp';
      img.alt = item.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.width = 600;
      img.height = 600;
      btn.appendChild(img);
      li.appendChild(btn);
      galleryList.appendChild(li);
    });
  }

  /* ---------------- Photo sets declared in markup (types pages) ---------------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-photo-set]'), function (ul) {
    SETS[ul.getAttribute('data-photo-set')] = Array.prototype.map.call(ul.querySelectorAll('[data-file]'), function (b) {
      return { file: b.getAttribute('data-file'), alt: b.getAttribute('data-alt') };
    });
  });

  /* ---------------- types.html filter ---------------- */
  var tBtns = Array.prototype.slice.call(document.querySelectorAll('[data-tfilter]'));
  if (tBtns.length) {
    var tGroups = Array.prototype.slice.call(document.querySelectorAll('[data-tgroup]'));
    var tStatus = document.querySelector('[data-tfilter-status]');
    tBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-tfilter');
        tBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var shown = 0;
        tGroups.forEach(function (g) {
          var ok = f === 'all' || g.getAttribute('data-tgroup') === f;
          g.hidden = !ok;
          if (ok) shown += g.querySelectorAll('.tp-card').length;
        });
        if (tStatus) tStatus.textContent = f === 'all' ? '' : '顯示 ' + shown + ' 種「' + btn.firstChild.textContent.trim() + '」';
      });
    });
  }

  /* ---------------- Lightbox ---------------- */
  var lb = document.querySelector('[data-lightbox]');
  var lbImg = document.querySelector('[data-lightbox-img]');
  var lbCap = document.querySelector('[data-lightbox-cap]');
  var lbIndex = document.querySelector('[data-lightbox-index]');
  var lbTotal = document.querySelector('[data-lightbox-total]');
  var lbInner = lb ? lb.querySelector('.lightbox__inner') : null;
  var current = [];
  var pos = 0;
  var lastFocus = null;

  function render() {
    if (!current.length) return;
    var item = current[pos];
    lbImg.src = 'assets/img/' + item.file + '.webp';
    lbImg.alt = item.alt;
    lbCap.textContent = item.alt;
    lbIndex.textContent = String(pos + 1);
    lbTotal.textContent = String(current.length);
  }

  function openLb(setName, startIndex) {
    var set = SETS[setName];
    if (!set || !lb) return;
    current = set;
    pos = startIndex || 0;
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('lb-open');
    render();
    if (lbInner) lbInner.focus();
  }

  function closeLb() {
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = '';
    document.body.classList.remove('lb-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function step(delta) {
    if (!current.length) return;
    pos = (pos + delta + current.length) % current.length;
    render();
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-gallery-open]');
    if (opener) {
      openLb(opener.getAttribute('data-gallery-open'), parseInt(opener.getAttribute('data-index') || '0', 10));
      return;
    }
    if (e.target.closest('[data-lightbox-close]')) return closeLb();
    if (e.target.closest('[data-lightbox-prev]')) return step(-1);
    if (e.target.closest('[data-lightbox-next]')) return step(1);
    if (lb && !lb.hidden && !e.target.closest('.lightbox__inner')) closeLb();
  });

  document.addEventListener('keydown', function (e) {
    if (!lb || lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  /* ---------------- Footer year ---------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------------- 最近動向 carousel ---------------- */
  var recent = document.querySelector('[data-recent]');
  if (recent) {
    var rSlides = Array.prototype.slice.call(recent.querySelectorAll('.recent__slide'));
    var rDots = Array.prototype.slice.call(recent.querySelectorAll('[data-recent-dot]'));
    var rNow = recent.querySelector('[data-recent-now]');
    var rPlay = recent.querySelector('[data-recent-play]');
    var rCur = 0, rTimer = null, rPaused = reduceMotion, rHold = false;
    var PAUSE_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="3.5" height="14"/><rect x="14" y="5" width="3.5" height="14"/></svg>';
    var PLAY_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';
    function rShow(n) {
      rCur = (n + rSlides.length) % rSlides.length;
      rSlides.forEach(function (el, i) {
        var on = i === rCur;
        el.classList.toggle('is-active', on);
        if (on) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true');
        var b = el.querySelector('button');
        if (b) { if (on) b.removeAttribute('tabindex'); else b.setAttribute('tabindex', '-1'); }
      });
      rDots.forEach(function (d, i) { if (i === rCur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      if (rNow) rNow.textContent = (rCur + 1 < 10 ? '0' : '') + (rCur + 1);
      rArm();
    }
    function rArm() {
      clearTimeout(rTimer);
      recent.classList.toggle('is-paused', rPaused || rHold);
      if (!rPaused && !rHold && !document.hidden) rTimer = setTimeout(function () { rShow(rCur + 1); }, 5000);
    }
    function rSetPaused(p) {
      rPaused = p;
      if (rPlay) {
        rPlay.innerHTML = p ? PLAY_ICON : PAUSE_ICON;
        rPlay.setAttribute('aria-label', p ? '開始自動播放' : '暫停自動播放');
      }
      rArm();
    }
    recent.querySelector('[data-recent-prev]').addEventListener('click', function () { rShow(rCur - 1); });
    recent.querySelector('[data-recent-next]').addEventListener('click', function () { rShow(rCur + 1); });
    rDots.forEach(function (d, i) { d.addEventListener('click', function () { rShow(i); }); });
    if (rPlay) rPlay.addEventListener('click', function () { rSetPaused(!rPaused); });
    recent.addEventListener('mouseenter', function () { rHold = true; rArm(); });
    recent.addEventListener('mouseleave', function () { rHold = false; rArm(); });
    recent.addEventListener('focusin', function () { rHold = true; rArm(); });
    recent.addEventListener('focusout', function (e) { if (!recent.contains(e.relatedTarget)) { rHold = false; rArm(); } });
    document.addEventListener('visibilitychange', rArm);
    var tx = null, ty = null;
    var track = recent.querySelector('[data-recent-track]');
    track.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
      tx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { rShow(rCur + (dx < 0 ? 1 : -1)); }
    });
    rSetPaused(rPaused);
  }
})();
