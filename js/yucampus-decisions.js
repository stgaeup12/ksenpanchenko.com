(function () {
  var DECISIONS = [
    {
      num: '01',
      tab: 'Unified 3-role navigation',
      winTitle: 'yucampus / navigation · shared-shell',
      desc: 'Replaced mismatched bars and overlapping links across Student, Faculty, and Enterprise with one calm, role-focused navigation shell.',
      cat: 'Information architecture · Shared shell',
      tag: 'Role-scoped navigation',
      beforeBadge: 'Fragmented bars',
      beforeTitle: 'Mismatched tabs & duplicate destinations',
      beforeNote: 'Users lost orientation switching roles',
      why: 'Students, faculty, and university leaders share one platform, yet each role visits for very different daily tasks.',
      problem: 'Early explorations duplicated destinations across separate bars, forcing users to hunt through cluttered, inconsistent menus.',
      wire: 'nav_chaos',
      afterBadge: '4–5 tabs max',
      afterTitle: 'One TopNav shell tailored to each role',
      img: '/images/cases/yucampus/feat-topnav.png',
      alt: 'YuCampus unified TopNav component showing Student, Faculty, and Enterprise role views',
      change: 'Merged peer discussions into Home, anchored alerts and profile top-right, and kept every role to 4–5 clear primary destinations.',
      result: 'Navigation feels instantly familiar whether a user is learning, teaching, or reviewing university-wide outcomes.'
    },
    {
      num: '02',
      tab: 'Executive reports & privacy',
      winTitle: 'yucampus / enterprise · reports',
      desc: 'Turned dense reporting tables into a dual-metric chart with clear learner outcomes and a strict privacy boundary for student wellness.',
      cat: 'Data visualization · Trust',
      tag: 'Privacy by design',
      beforeBadge: 'Raw tables',
      beforeTitle: 'Dense rows with exposed sensitive data',
      beforeNote: 'Trends buried & privacy unclear',
      why: 'University leaders need to spot revenue and enrolment trends quickly while respecting confidential student wellness support.',
      problem: 'Wall-of-text spreadsheets hid monthly momentum and lacked an explicit boundary separating analytics from private records.',
      wire: 'raw_reports',
      afterBadge: 'Anonymized totals',
      afterTitle: 'Dual-metric chart + clear privacy boundary',
      img: '/images/cases/yucampus/feat-analytics.png',
      alt: 'YuCampus Enterprise Reports showing dual-metric revenue and enrolment chart, learner outcomes, and wellness privacy boundary',
      change: 'Combined revenue bars with an enrolment trend line, a compact dark tooltip, outcome breakdowns, and anonymized wellness summaries.',
      result: 'Trade-off: hiding wellness completely would break utilization planning, so leadership gets anonymized totals only — protecting student privacy without leaving teams blind.'
    },
    {
      num: '03',
      tab: 'Confidential slot booking',
      winTitle: 'yucampus / wellness · private-booking',
      desc: 'Replaced sparse date boxes with a calm, scannable month calendar, grouped time slots, and private video calls with recording off.',
      cat: 'Wellbeing UX · Trust',
      tag: 'Calm scheduling',
      beforeBadge: 'Sparse inputs',
      beforeTitle: 'Few loose boxes & unclear availability',
      beforeNote: 'Hard to tell open vs. booked slots',
      why: 'Booking confidential support should feel effortless, reassuring, and completely free of visual friction.',
      problem: 'A handful of isolated date cards gave little sense of the full month, making it unclear when specialists were actually available.',
      wire: 'sparse_cal',
      afterBadge: 'Month calendar',
      afterTitle: 'Scannable calendar & grouped IST slots',
      img: '/images/cases/yucampus/feat-booking.png',
      alt: 'YuCampus private wellness booking calendar with January 2027 dates, grouped afternoon and evening slots, and booking summary',
      change: 'Introduced a full month calendar with clear available/booked indicators, Afternoon & Evening groupings, and recording disabled by default.',
      result: 'Students find and confirm a private session in seconds with total clarity on format, duration, and privacy.'
    },
    {
      num: '04',
      tab: 'Clarity beyond happy paths',
      winTitle: 'yucampus / system · states-controls',
      desc: 'Paired plain-language copy and one unmistakable primary button per view with loading, empty, validation, and failed-payment states.',
      cat: 'Usability · Resilience',
      tag: 'Complete edge states',
      beforeBadge: 'Happy path only',
      beforeTitle: 'Competing CTAs & missing error flows',
      beforeNote: 'Jargon slowed first-time learners',
      why: 'Real students encounter slow connections, typos, and failed payments — not just ideal success screens.',
      problem: 'Early drafts mixed internal terms with competing primary buttons and left empty or failed states undefined for engineering.',
      wire: 'happy_only',
      afterBadge: '1 primary CTA',
      afterTitle: 'Action hierarchy & real-world feedback',
      img: '/images/cases/yucampus/feat-system.png',
      alt: 'YuCampus action hierarchy, inline validation error, toggle control, and real-world feedback states',
      change: 'Simplified copy to plain English, enforced one red primary button per screen, and designed inline validation, skeletons, and safe retries.',
      result: 'Learners always know what to do next — even when something goes wrong — and developers build with zero guesswork.'
    }
  ];

  var PRINCIPLES = [
    {
      num: '01 · Clarity First',
      title: 'One primary action per view',
      text: 'Restraining bright red strictly to the main action keeps dense dashboards calm and guides users effortlessly.'
    },
    {
      num: '02 · Human Copy',
      title: 'Plain language over jargon',
      text: 'Replaced vendor and internal labels with familiar words like “Join Live Class” and “Classmates” across every flow.'
    },
    {
      num: '03 · Privacy Built In',
      title: 'Trust before reporting',
      text: 'Wellness stays strictly anonymized for leadership, private calendars stay generic, and session recording is off by default.'
    },
    {
      num: '04 · Ready for Real Use',
      title: 'Beyond the happy path',
      text: 'Empty views, loading skeletons, payment recovery, and mobile layouts are designed together as one cohesive product.'
    }
  ];

  function wireHTML(kind, note) {
    var inner = '';
    if (kind === 'nav_chaos') {
      inner =
        '<div class="yc-dec__w-tbl">' +
          '<div class="yc-dec__w-tr yc-dec__w-tr--head"><span>Role</span><span>Old Bar</span><span>Issue</span></div>' +
          '<div class="yc-dec__w-tr yc-dec__w-tr--dup"><span>Student</span><span>6+ tabs</span><span class="yc-dec__w-dup">Duplicate feed</span></div>' +
          '<div class="yc-dec__w-tr"><span>Faculty</span><span>Center Profile</span><span>Repeated</span></div>' +
          '<div class="yc-dec__w-tr yc-dec__w-tr--dup"><span>Enterprise</span><span>Unused links</span><span class="yc-dec__w-dup">Cluttered</span></div>' +
          '<div class="yc-dec__w-tr"><span>Profile</span><span>Shifted spot</span><span>Inconsistent</span></div>' +
        '</div>';
    } else if (kind === 'raw_reports') {
      inner =
        '<div class="yc-dec__w-tbl">' +
          '<div class="yc-dec__w-tr yc-dec__w-tr--head"><span>Metric</span><span>Old View</span><span>Risk</span></div>' +
          '<div class="yc-dec__w-tr"><span>Revenue</span><span>Flat table</span><span>Hard to scan</span></div>' +
          '<div class="yc-dec__w-tr yc-dec__w-tr--dup"><span>Enrolments</span><span>Separate tab</span><span class="yc-dec__w-dup">No trend</span></div>' +
          '<div class="yc-dec__w-tr yc-dec__w-tr--dup"><span>Wellness</span><span>Raw records</span><span class="yc-dec__w-dup">Privacy gap</span></div>' +
          '<div class="yc-dec__w-tr"><span>Outcomes</span><span>CSV only</span><span>Slow review</span></div>' +
        '</div>';
    } else if (kind === 'sparse_cal') {
      inner =
        '<div class="yc-dec__w-kpis">' +
          '<div class="yc-dec__w-kpi"><strong>Jan 5</strong><span>Open?</span></div>' +
          '<div class="yc-dec__w-kpi"><strong>Jan 9</strong><span>Open?</span></div>' +
          '<div class="yc-dec__w-kpi"><strong>?</strong><span>Other days</span></div>' +
          '<div class="yc-dec__w-kpi"><strong>?</strong><span>Mode</span></div>' +
        '</div>' +
        '<div class="yc-dec__w-gap">' +
          '<span style="font-size:9px;opacity:.72">No full month view or time grouping</span>' +
          '<div class="yc-dec__w-chips">' +
            '<span class="yc-dec__w-chip">4 lone boxes</span>' +
            '<span class="yc-dec__w-chip">Unclear privacy</span>' +
            '<span class="yc-dec__w-chip">No summary</span>' +
          '</div>' +
        '</div>';
    } else {
      inner =
        '<div class="yc-dec__w-tbl">' +
          '<div class="yc-dec__w-tr yc-dec__w-tr--head"><span>State</span><span>Early Draft</span><span>Impact</span></div>' +
          '<div class="yc-dec__w-tr yc-dec__w-tr--dup"><span>Primary CTAs</span><span>2 competing</span><span class="yc-dec__w-dup">Confusion</span></div>' +
          '<div class="yc-dec__w-tr"><span>Failed payment</span><span>Missing</span><span>User drop-off</span></div>' +
          '<div class="yc-dec__w-tr yc-dec__w-tr--dup"><span>Empty session</span><span>Blank screen</span><span class="yc-dec__w-dup">Dead end</span></div>' +
          '<div class="yc-dec__w-tr"><span>Copy labels</span><span>Vendor jargon</span><span>Unclear</span></div>' +
        '</div>';
    }
    return '<div class="yc-dec__wire" aria-hidden="true">' + inner + '<span class="yc-dec__wire-note">' + note + '</span></div>';
  }

  function renderWindow(item) {
    return (
      '<div class="yc-dec__bar" aria-hidden="true"><i></i><i></i><i></i><span class="yc-dec__bar-title">' + item.winTitle + '</span></div>' +
      '<div class="yc-dec__body">' +
        '<article class="yc-dec__col yc-dec__col--before">' +
          '<div class="yc-dec__meta"><span class="yc-dec__kicker">Before</span><span class="yc-dec__pill yc-dec__pill--bad">' + item.beforeBadge + '</span></div>' +
          '<h3 class="yc-dec__col-title">' + item.beforeTitle + '</h3>' +
          wireHTML(item.wire, item.beforeNote) +
          '<div class="yc-dec__copy"><span class="yc-dec__lbl">Context</span><p class="yc-dec__p">' + item.why + '</p></div>' +
          '<div class="yc-dec__copy"><span class="yc-dec__lbl">Friction</span><p class="yc-dec__p">' + item.problem + '</p></div>' +
        '</article>' +
        '<div class="yc-dec__arrow" aria-hidden="true">→</div>' +
        '<article class="yc-dec__col yc-dec__col--after">' +
          '<div class="yc-dec__meta"><span class="yc-dec__kicker">Decision</span><span class="yc-dec__pill yc-dec__pill--good">' + item.afterBadge + '</span></div>' +
          '<h3 class="yc-dec__col-title">' + item.afterTitle + '</h3>' +
          '<div class="yc-dec__visual yc-dec__visual--clean"><img src="' + item.img + '" alt="' + item.alt + '" loading="eager"/></div>' +
          '<div class="yc-dec__copy"><span class="yc-dec__lbl yc-dec__lbl--blue">What changed</span><p class="yc-dec__p">' + item.change + '</p></div>' +
          '<div class="yc-dec__copy"><span class="yc-dec__lbl">Outcome</span><p class="yc-dec__p">' + item.result + '</p></div>' +
        '</article>' +
      '</div>'
    );
  }

  function mount() {
    if (!/^\/work\/yucampus(\/|\.html)?$/.test(location.pathname)) return;
    if (document.getElementById('yucampus-decisions')) return;
    var anchor = document.querySelector('section.yc-showcase');
    if (!anchor || !anchor.parentNode) return;

    var idx = 0;
    var sec = document.createElement('section');
    sec.id = 'yucampus-decisions';
    sec.className = 'yc-dec yc-dec--scroll';
    sec.setAttribute('aria-label', 'Design decisions');

    var listHTML = DECISIONS.map(function (d, i) {
      return (
        '<li><button type="button" class="yc-dec__tab' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" role="tab" aria-selected="' + (i === 0 ? 'true' : 'false') + '">' +
          '<span class="yc-dec__num">' + d.num + '</span>' +
          '<span>' + d.tab + '</span>' +
          '<span class="yc-dec__dot" aria-hidden="true"></span>' +
        '</button></li>'
      );
    }).join('');

    var mobCardsHTML = DECISIONS.map(function (d) {
      return (
        '<article class="yc-dec__mcard">' +
          '<div class="yc-dec__mmedia"><div class="yc-dec__win">' + renderWindow(d) + '</div></div>' +
          '<div class="yc-dec__mt">' +
            '<span class="yc-dec__mtitle">' + d.tab + '<span class="yc-dec__mdot" aria-hidden="true"></span></span>' +
            '<span class="yc-dec__mnum">' + d.num + '</span>' +
          '</div>' +
          '<p class="yc-dec__mdesc">' + d.desc + '</p>' +
          '<span class="tag text-label-tag">Focus <span class="tag__secondary">' + d.tag + '</span></span>' +
        '</article>'
      );
    }).join('');

    var deskWinsHTML = DECISIONS.map(function (d, i) {
      return (
        '<div class="yc-dec__win yc-dec__win--layer' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" role="tabpanel" aria-hidden="' + (i === 0 ? 'false' : 'true') + '">' +
          renderWindow(d) +
        '</div>'
      );
    }).join('');

    var deskInfoHTML = DECISIONS.map(function (d, i) {
      return (
        '<div class="yc-dec__info-item' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" aria-hidden="' + (i === 0 ? 'false' : 'true') + '">' +
          '<p class="yc-dec__desc">' + d.desc + '</p>' +
          '<p class="yc-dec__cat">' + d.cat + '</p>' +
          '<div class="yc-dec__tag-row"><span class="tag text-label-tag">Focus <span class="tag__secondary">' + d.tag + '</span></span></div>' +
        '</div>'
      );
    }).join('');

    sec.innerHTML =
      '<div class="yc-dec__pin">' +
        '<div class="yc-dec__layout">' +
          '<aside class="yc-dec__left">' +
            '<span class="tag text-label-tag yc-dec__sec-tag">04 · Design decisions</span>' +
            '<h2 class="text-heading-section yc-dec__heading">Design decisions</h2>' +
            '<ol class="yc-dec__index" role="tablist" aria-label="Design decisions">' + listHTML + '</ol>' +
            '<div class="yc-dec__info">' + deskInfoHTML + '</div>' +
            '<div class="yc-dec__counter-row" aria-hidden="true">' +
              '<span class="yc-dec__big">01</span>' +
              '<span class="yc-dec__of">/0' + DECISIONS.length + '</span>' +
            '</div>' +
          '</aside>' +
          '<div class="yc-dec__stage">' +
            '<div class="yc-dec__stack">' + deskWinsHTML + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="yc-dec__mob">' +
        '<div class="yc-dec__mtop">' +
          '<span class="tag text-label-tag yc-dec__sec-tag">04 · Design decisions</span>' +
          '<p class="text-heading-section yc-dec__heading" aria-hidden="true">Design decisions</p>' +
          '<div class="yc-dec__mhead">' +
            '<span class="tag text-label-tag">' + DECISIONS.length + ' decisions</span>' +
            '<span class="yc-dec__mcount" aria-hidden="true">01 / 0' + DECISIONS.length + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="yc-dec__mrail">' + mobCardsHTML + '</div>' +
      '</div>';

    var principlesHTML = PRINCIPLES.map(function (p) {
      return (
        '<article class="yc-principles__card">' +
          '<span class="yc-principles__num">' + p.num + '</span>' +
          '<h3 class="yc-principles__title">' + p.title + '</h3>' +
          '<p class="yc-principles__text">' + p.text + '</p>' +
        '</article>'
      );
    }).join('');

    var notes = document.createElement('section');
    notes.className = 'yc-notes';
    notes.setAttribute('aria-label', 'Context and principles');
    notes.innerHTML =
      '<h2 class="tag text-label-tag cs-h cs-h--tag yc-notes__tag">05 · Context &amp; findings</h2>' +
      '<div class="yc-notes__grid">' +
        '<article class="yc-notes__card">' +
          '<span class="yc-notes__kicker">Key Insight</span>' +
          '<h3 class="yc-notes__title">Three audiences, one calm learning system</h3>' +
          '<p class="yc-notes__text">Students want clarity and momentum, faculty need fast live-class and grading workflows, and university leaders need clean metrics without compromising student privacy. Unifying them under one shared design language eliminated friction at every handoff.</p>' +
        '</article>' +
        '<article class="yc-notes__card">' +
          '<span class="yc-notes__kicker">Design Principles</span>' +
          '<div class="yc-principles" aria-label="Core design principles">' + principlesHTML + '</div>' +
        '</article>' +
      '</div>';

    anchor.parentNode.insertBefore(sec, anchor);
    anchor.parentNode.insertBefore(notes, anchor);

    var winLayers = Array.prototype.slice.call(sec.querySelectorAll('.yc-dec__win--layer'));
    var infoItems = Array.prototype.slice.call(sec.querySelectorAll('.yc-dec__info-item'));
    var big = sec.querySelector('.yc-dec__big');
    var tabs = Array.prototype.slice.call(sec.querySelectorAll('.yc-dec__tab'));

    winLayers.forEach(function (layer) {
      var img = layer.querySelector('img');
      if (img && img.decode) img.decode().catch(function () {});
    });

    function isDesktop() { return window.innerWidth >= 1024; }

    function apply(nextIdx) {
      if (nextIdx < 0 || nextIdx >= DECISIONS.length || nextIdx === idx) return;
      idx = nextIdx;
      var item = DECISIONS[idx];
      tabs.forEach(function (t, i) {
        var on = i === idx;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      winLayers.forEach(function (layer, i) {
        var isOn = i === idx;
        layer.classList.toggle('is-active', isOn);
        layer.classList.toggle('is-prev', i < idx);
        layer.setAttribute('aria-hidden', isOn ? 'false' : 'true');
      });
      infoItems.forEach(function (el, i) {
        var isOn = i === idx;
        el.classList.toggle('is-active', isOn);
        el.classList.toggle('is-prev', i < idx);
        el.setAttribute('aria-hidden', isOn ? 'false' : 'true');
      });
      if (big) {
        big.classList.add('is-fade');
        setTimeout(function () {
          big.textContent = item.num;
          big.classList.remove('is-fade');
        }, 120);
      }
    }

    function jumpTo(targetIdx) {
      if (targetIdx < 0 || targetIdx >= DECISIONS.length) return;
      if (isDesktop()) {
        var rect = sec.getBoundingClientRect();
        var top = window.scrollY + rect.top;
        var span = Math.max(1, sec.offsetHeight - window.innerHeight);
        var y = top + (targetIdx + 0.5) / DECISIONS.length * span;
        if (window.__lenis && window.__lenis.scrollTo) {
          window.__lenis.scrollTo(y, { duration: 0.65 });
        } else {
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
      apply(targetIdx);
    }

    var pinEl = sec.querySelector('.yc-dec__pin');
    var mobEl = sec.querySelector('.yc-dec__mob');
    function syncA11y() {
      var desk = isDesktop();
      if (pinEl) pinEl.setAttribute('aria-hidden', desk ? 'false' : 'true');
      if (mobEl) mobEl.setAttribute('aria-hidden', desk ? 'true' : 'false');
    }
    syncA11y();

    var progressSteps = [
      { sel: '.cs-contents', label: '01 / 07 · Overview' },
      { sel: '.cs-challenge', label: '02 / 07 · Challenge & approach' },
      { sel: '.cs-brand', label: '03 / 07 · Brand identity' },
      { sel: '#yucampus-decisions', label: '04 / 07 · Design decisions' },
      { sel: '.yc-notes', label: '05 / 07 · Context & findings' },
      { sel: '.yc-showcase', label: '06 / 07 · The pages' },
      { sel: '.cs-outcome', label: '07 / 07 · Outcome' }
    ];

    function syncProgressPill() {
      var pill = document.querySelector('.cs-progress');
      if (!pill) return;
      var lbl = pill.querySelector('.yc-prog-label');
      if (!lbl) {
        lbl = document.createElement('span');
        lbl.className = 'yc-prog-label text-label-tag';
        pill.appendChild(lbl);
      }
      var marker = window.innerHeight * 0.35;
      var active = null;
      for (var i = 0; i < progressSteps.length; i++) {
        var el = document.querySelector(progressSteps[i].sel);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) active = progressSteps[i];
      }
      if (active) {
        if (lbl.textContent !== active.label) lbl.textContent = active.label;
        lbl.style.display = 'inline-block';
      } else {
        lbl.style.display = 'none';
      }
    }

    var raf = 0;
    function onScroll() {
      syncA11y();
      syncProgressPill();
      if (!isDesktop() || raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var rect = sec.getBoundingClientRect();
        var span = Math.max(1, sec.offsetHeight - window.innerHeight);
        if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
          var p = Math.max(0, Math.min(0.9999, -rect.top / span));
          apply(Math.floor(p * DECISIONS.length));
        } else if (rect.top > 0) {
          apply(0);
        } else if (rect.bottom < window.innerHeight) {
          apply(DECISIONS.length - 1);
        }
      });
    }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        jumpTo(Number(t.getAttribute('data-i')));
      });
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    setTimeout(syncProgressPill, 150);
    setTimeout(syncProgressPill, 800);

    var mrail = sec.querySelector('.yc-dec__mrail');
    var mcount = sec.querySelector('.yc-dec__mcount');
    if (mrail && mcount) {
      var mraf = 0;
      window.addEventListener('scroll', function () {
        if (window.innerWidth >= 1024 || mraf) return;
        mraf = requestAnimationFrame(function () {
          mraf = 0;
          var cards = mrail.querySelectorAll('.yc-dec__mcard');
          var best = 0;
          for (var i = 0; i < cards.length; i++) {
            if (cards[i].getBoundingClientRect().top <= 160) best = i;
          }
          mcount.textContent = DECISIONS[best].num + ' / 0' + DECISIONS.length;
        });
      }, { passive: true });
    }
  }

  function tryMount() {
    mount();
    setTimeout(mount, 250);
    setTimeout(mount, 900);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tryMount);
  } else {
    tryMount();
  }
  window.addEventListener('route:change', tryMount);
  window.addEventListener('pageshow', tryMount);
})();
