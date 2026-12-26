(function () {
  var DECISIONS = [
    {
      num: '01',
      tab: 'Source deduplication',
      winTitle: 'hrm-portal / resume-bank · deduplication',
      desc: 'Merged repeat applications from Naukri, Indeed, LinkedIn, referrals, and walk-ins into one row with a +N badge, hover tooltip, and profile history.',
      cat: 'Data clarity · Multi-portal tracking',
      tag: 'Progressive source detail',
      beforeBadge: 'Duplicate entries',
      beforeTitle: 'Same candidate repeated across portals',
      beforeNote: 'Same applicant screened multiple times',
      why: 'Applications arrived from multiple job portals into one list, repeating the same person.',
      problem: 'HR teams wasted time screening and contacting the same candidate twice.',
      wire: 'dup',
      afterBadge: 'Merged +2 tooltip',
      afterTitle: 'One row with +2 badge & source history',
      visualType: 'img',
      img: '/images/cases/hrm/shot-03.webp',
      alt: 'HRM Portal Resume Bank with deduplicated rows, +2 badge, and merged sources tooltip',
      change: 'Primary source shows with a +2 badge; hovering reveals every portal with dates (First / Latest CV), and full history lives in the profile.',
      result: 'Clean table scan with zero lost attribution — filtering by Indeed still surfaces Priya Sharma.'
    },
    {
      num: '02',
      tab: 'Candidate comparison',
      winTitle: 'hrm-portal / resume-bank · compare',
      desc: 'Side-by-side comparison drawer with requisition match scores so HR can shortlist quickly across 1,248 resumes.',
      cat: 'Decision support · Shortlisting',
      tag: 'Side-by-side evaluation',
      beforeBadge: 'Manual screening',
      beforeTitle: '1,248 resumes opened one by one',
      beforeNote: 'Hard to judge best requisition fit',
      why: 'Even deduplicated, the Resume Bank held over a thousand active applications.',
      problem: 'Switching between individual PDFs made comparing skills and CTC slow and subjective.',
      wire: 'resume_wall',
      afterBadge: 'Match-score view',
      afterTitle: '3-column Candidate Comparison',
      visualType: 'compare',
      change: 'Scored applicants against the requisition (96%, 82%, 78%) side by side.',
      result: 'Faster, criteria-based shortlisting without leaving the Resume Bank.'
    },
    {
      num: '03',
      tab: 'Action-first dashboard',
      winTitle: 'hrm-portal / dashboard · triage',
      desc: 'Paired top-line KPI totals with a high-contrast Sharda #17479E Action Required queue for immediate daily triage.',
      cat: 'Prioritization · Daily workflow',
      tag: 'Urgent tasks surfaced',
      beforeBadge: 'Passive metrics',
      beforeTitle: 'Totals without clear next steps',
      beforeNote: 'Recruiters still hunted across tabs',
      why: 'KPI cards gave leadership a quick volume snapshot across hiring.',
      problem: 'Metrics showed counts, not urgency — blockers stayed hidden in other modules.',
      wire: 'kpi',
      afterBadge: 'Action-first queue',
      afterTitle: 'KPIs paired with Action Required',
      visualType: 'img',
      img: '/images/cases/hrm/shot-07.webp',
      alt: 'HRM Portal Recruitment Pipeline and Action Required panel',
      change: 'Added a Sharda #17479E task queue with live counts and direct arrows.',
      result: 'Turns the dashboard from a passive report into an actionable morning queue.'
    },
    {
      num: '04',
      tab: 'Pipeline visibility',
      winTitle: 'hrm-portal / dashboard · pipeline',
      desc: 'Consolidated stage progression into a five-step visual area funnel with an inline 11.3% Hire Rate badge.',
      cat: 'Analytics · Hiring funnel',
      tag: 'Bottlenecks in 1 glance',
      beforeBadge: 'Buried in tables',
      beforeTitle: 'Stage counts scattered per requisition',
      beforeNote: 'Hard to spot drop-offs at a glance',
      why: 'Each requisition tracked applicant stages separately inside list rows.',
      problem: 'Finding stalled stages meant opening multiple requisitions and counting manually.',
      wire: 'table',
      afterBadge: 'Visual funnel',
      afterTitle: 'Recruitment Pipeline area chart',
      visualType: 'img',
      img: '/images/cases/hrm/shot-01.webp',
      alt: 'HRM Portal Dashboard showing Recruitment Pipeline funnel',
      change: 'Visualized Applied → Screening → Interview → Offer → Hired in one chart.',
      result: 'Drop-offs and hire rate are readable immediately from the dashboard.'
    },
    {
      num: '05',
      tab: 'Interview follow-ups',
      winTitle: 'hrm-portal / interviews · feedback',
      desc: 'Split the Interviews workspace into a time-sorted schedule alongside a Feedback Pending nudge card and live panelist status.',
      cat: 'Coordination · Follow-ups',
      tag: '1-click reminders',
      beforeBadge: 'Missed feedback',
      beforeTitle: 'Flat calendar list with no nudges',
      beforeNote: 'Overdue evaluations slipped quietly',
      why: 'Interviews were listed chronologically to confirm times and panelists.',
      problem: 'Pending feedback and availability lived elsewhere, slowing rounds down.',
      wire: 'list',
      afterBadge: 'Inline follow-ups',
      afterTitle: 'Schedule + Feedback Pending card',
      visualType: 'img',
      img: '/images/cases/hrm/shot-09.webp',
      alt: 'HRM Portal Interviews view with Feedback Pending and panelist status',
      change: 'Added a Remind panel and live panelist availability right next to the schedule.',
      result: 'Coordinators can nudge hiring managers without leaving the schedule view.'
    }
  ];

  function wireHTML(kind, note) {
    var inner = '';
    if (kind === 'dup') {
      inner =
        '<div class="hrm-dec__w-tbl">' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--head"><span>Candidate</span><span>Applied Via</span><span>Role</span></div>' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--dup"><span class="hrm-dec__w-dup">Priya Sharma (×1)</span><span>Naukri</span><span>Sales Exec.</span></div>' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--dup"><span class="hrm-dec__w-dup">Priya Sharma (×2)</span><span>Indeed</span><span>Sales Exec.</span></div>' +
          '<div class="hrm-dec__w-tr"><span>Rahul Kulkarni</span><span>LinkedIn</span><span>Product Des.</span></div>' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--dup"><span class="hrm-dec__w-dup">Priya Sharma (×3)</span><span>Walk-in</span><span>Sales Exec.</span></div>' +
        '</div>';
    } else if (kind === 'resume_wall') {
      inner =
        '<div class="hrm-dec__w-tbl">' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--head hrm-dec__w-tr--dense"><span>ID</span><span>Candidate</span><span>Exp</span><span>CTC</span><span>Action</span></div>' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--dense"><span>001</span><span>Rohan Das</span><span>8y</span><span>18.5L</span><span>Open PDF</span></div>' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--dense"><span>002</span><span>Priya Nair</span><span>5y</span><span>14.0L</span><span>Open PDF</span></div>' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--dense"><span>003</span><span>Imran Shaikh</span><span>4y</span><span>10.5L</span><span>Open PDF</span></div>' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--dense"><span>004</span><span>Neha Agarwal</span><span>7y</span><span>12.0L</span><span>Open PDF</span></div>' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--dense"><span>…</span><span>1,244 more</span><span>—</span><span>—</span><span>Open PDF</span></div>' +
        '</div>';
    } else if (kind === 'kpi') {
      inner =
        '<div class="hrm-dec__w-kpis">' +
          '<div class="hrm-dec__w-kpi"><strong>248</strong><span>Applicants</span></div>' +
          '<div class="hrm-dec__w-kpi"><strong>18</strong><span>Openings</span></div>' +
          '<div class="hrm-dec__w-kpi"><strong>12</strong><span>Pending</span></div>' +
          '<div class="hrm-dec__w-kpi"><strong>8</strong><span>Interviews</span></div>' +
        '</div>' +
        '<div class="hrm-dec__w-gap">' +
          '<span style="font-size:9px;opacity:.72">No task queue on dashboard</span>' +
          '<div class="hrm-dec__w-chips">' +
            '<span class="hrm-dec__w-chip">Applications ↗</span>' +
            '<span class="hrm-dec__w-chip">Feedback ↗</span>' +
            '<span class="hrm-dec__w-chip">Approvals ↗</span>' +
          '</div>' +
        '</div>';
    } else if (kind === 'table') {
      inner =
        '<div class="hrm-dec__w-tbl">' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--head"><span>Requisition</span><span>Applied / Screen</span><span>Offer / Hired</span></div>' +
          '<div class="hrm-dec__w-tr"><span>RQ-1042 · UI/UX</span><span>42 / 18</span><span>3 / 1</span></div>' +
          '<div class="hrm-dec__w-tr"><span>RQ-1041 · Sales Exec.</span><span>54 / 21</span><span>4 / 2</span></div>' +
          '<div class="hrm-dec__w-tr"><span>RQ-1038 · Software Eng.</span><span>28 / 13</span><span>1 / 0</span></div>' +
          '<div class="hrm-dec__w-tr"><span>RQ-1035 · Marketing</span><span>19 / 9</span><span>0 / 0</span></div>' +
        '</div>';
    } else {
      inner =
        '<div class="hrm-dec__w-tbl">' +
          '<div class="hrm-dec__w-tr hrm-dec__w-tr--head"><span>Candidate</span><span>Time / Mode</span><span>Feedback</span></div>' +
          '<div class="hrm-dec__w-tr"><span>Rahul Mehta · R1</span><span>10:30 AM · Meet</span><span>? Unknown</span></div>' +
          '<div class="hrm-dec__w-tr"><span>Priya Singh · R2</span><span>12:00 PM · Meet</span><span>? Unknown</span></div>' +
          '<div class="hrm-dec__w-tr"><span>Amit Verma · Final</span><span>03:00 PM · Zoom</span><span>? Pending</span></div>' +
          '<div class="hrm-dec__w-tr"><span>Karthik Iyer · Tech</span><span>04:30 PM · Meet</span><span>? Unknown</span></div>' +
        '</div>';
    }
    return '<div class="hrm-dec__wire" aria-hidden="true">' + inner + '<span class="hrm-dec__wire-note">' + note + '</span></div>';
  }

  function compareHTML() {
    return (
      '<div class="hrm-dec__compare" aria-label="Candidate comparison matching Sharda HRM Portal">' +
        '<div class="hrm-dec__cmp-col hrm-dec__cmp-col--top">' +
          '<div class="hrm-dec__cmp-score">96%</div>' +
          '<div class="hrm-dec__cmp-sub">Match With Requisition</div>' +
          '<div class="hrm-dec__cmp-name">Rohan Das</div>' +
          '<div class="hrm-dec__cmp-role">Sr. UI/UX Designer</div>' +
          '<div class="hrm-dec__cmp-meta"><span>Experience</span><strong>8 Years</strong></div>' +
          '<div class="hrm-dec__cmp-tags"><span>Figma</span><span>Systems</span><span>Prototyping</span></div>' +
          '<div class="hrm-dec__cmp-meta"><span>Expected CTC</span><strong>₹18.5 LPA</strong></div>' +
          '<div class="hrm-dec__cmp-btn">Select Candidate</div>' +
        '</div>' +
        '<div class="hrm-dec__cmp-col">' +
          '<div class="hrm-dec__cmp-score">82%</div>' +
          '<div class="hrm-dec__cmp-sub">Match With Requisition</div>' +
          '<div class="hrm-dec__cmp-name">Priya Nair</div>' +
          '<div class="hrm-dec__cmp-role">Product Designer</div>' +
          '<div class="hrm-dec__cmp-meta"><span>Experience</span><strong>5 Years</strong></div>' +
          '<div class="hrm-dec__cmp-tags"><span>Research</span><span>Flows</span></div>' +
          '<div class="hrm-dec__cmp-meta"><span>Expected CTC</span><strong>₹14.0 LPA</strong></div>' +
          '<div class="hrm-dec__cmp-btn">Select Candidate</div>' +
        '</div>' +
        '<div class="hrm-dec__cmp-col">' +
          '<div class="hrm-dec__cmp-score">78%</div>' +
          '<div class="hrm-dec__cmp-sub">Match With Requisition</div>' +
          '<div class="hrm-dec__cmp-name">Imran Shaikh</div>' +
          '<div class="hrm-dec__cmp-role">UI/UX Designer</div>' +
          '<div class="hrm-dec__cmp-meta"><span>Experience</span><strong>4 Years</strong></div>' +
          '<div class="hrm-dec__cmp-tags"><span>Figma</span><span>UI Kit</span><span>QA</span></div>' +
          '<div class="hrm-dec__cmp-meta"><span>Expected CTC</span><strong>₹10.5 LPA</strong></div>' +
          '<div class="hrm-dec__cmp-btn">Select Candidate</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderWindow(item) {
    var visual = item.visualType === 'compare'
      ? '<div class="hrm-dec__visual">' + compareHTML() + '</div>'
      : '<div class="hrm-dec__visual"><img src="' + item.img + '" alt="' + item.alt + '" loading="eager"/></div>';

    return (
      '<div class="hrm-dec__bar" aria-hidden="true"><i></i><i></i><i></i><span class="hrm-dec__bar-title">' + item.winTitle + '</span></div>' +
      '<div class="hrm-dec__body">' +
        '<article class="hrm-dec__col hrm-dec__col--before">' +
          '<div class="hrm-dec__meta"><span class="hrm-dec__kicker">Before · v1</span><span class="hrm-dec__pill hrm-dec__pill--bad">' + item.beforeBadge + '</span></div>' +
          '<h3 class="hrm-dec__col-title">' + item.beforeTitle + '</h3>' +
          wireHTML(item.wire, item.beforeNote) +
          '<div class="hrm-dec__copy"><span class="hrm-dec__lbl">Context</span><p class="hrm-dec__p">' + item.why + '</p></div>' +
          '<div class="hrm-dec__copy"><span class="hrm-dec__lbl">What didn’t work</span><p class="hrm-dec__p">' + item.problem + '</p></div>' +
        '</article>' +
        '<div class="hrm-dec__arrow" aria-hidden="true">→</div>' +
        '<article class="hrm-dec__col hrm-dec__col--after">' +
          '<div class="hrm-dec__meta"><span class="hrm-dec__kicker">Decision · v2</span><span class="hrm-dec__pill hrm-dec__pill--good">' + item.afterBadge + '</span></div>' +
          '<h3 class="hrm-dec__col-title">' + item.afterTitle + '</h3>' +
          visual +
          '<div class="hrm-dec__copy"><span class="hrm-dec__lbl hrm-dec__lbl--blue">What changed</span><p class="hrm-dec__p">' + item.change + '</p></div>' +
          '<div class="hrm-dec__copy"><span class="hrm-dec__lbl">Outcome</span><p class="hrm-dec__p">' + item.result + '</p></div>' +
        '</article>' +
      '</div>'
    );
  }

  function mount() {
    if (!/^\/work\/hrm(\/|\.html)?$/.test(location.pathname)) return;
    if (document.getElementById('hrm-decisions')) return;
    var pages = document.querySelector('section.cs-pages');
    if (!pages || !pages.parentNode) return;

    var idx = 0;
    var sec = document.createElement('section');
    sec.id = 'hrm-decisions';
    sec.className = 'hrm-dec hrm-dec--scroll';
    sec.setAttribute('aria-label', 'Design decisions');

    var listHTML = DECISIONS.map(function (d, i) {
      return (
        '<li><button type="button" class="hrm-dec__tab' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" role="tab" aria-selected="' + (i === 0 ? 'true' : 'false') + '">' +
          '<span class="hrm-dec__num">' + d.num + '</span>' +
          '<span>' + d.tab + '</span>' +
          '<span class="hrm-dec__dot" aria-hidden="true"></span>' +
        '</button></li>'
      );
    }).join('');

    var mobCardsHTML = DECISIONS.map(function (d) {
      return (
        '<article class="hrm-dec__mcard">' +
          '<div class="hrm-dec__mmedia">' +
            '<div class="hrm-dec__win">' + renderWindow(d) + '</div>' +
          '</div>' +
          '<div class="hrm-dec__mt">' +
            '<span class="hrm-dec__mtitle">' + d.tab + '<span class="hrm-dec__mdot" aria-hidden="true"></span></span>' +
            '<span class="hrm-dec__mnum">' + d.num + '</span>' +
          '</div>' +
          '<p class="hrm-dec__mdesc">' + d.desc + '</p>' +
          '<span class="tag text-label-tag">Focus <span class="tag__secondary">' + d.tag + '</span></span>' +
        '</article>'
      );
    }).join('');

    sec.innerHTML =
      '<div class="hrm-dec__pin">' +
        '<div class="hrm-dec__layout">' +
          '<aside class="hrm-dec__left">' +
            '<h2 class="text-heading-section hrm-dec__heading">Design decisions</h2>' +
            '<ol class="hrm-dec__index" role="tablist" aria-label="Design decisions">' + listHTML + '</ol>' +
            '<div class="hrm-dec__info">' +
              '<p class="hrm-dec__desc">' + DECISIONS[0].desc + '</p>' +
              '<p class="hrm-dec__cat">' + DECISIONS[0].cat + '</p>' +
              '<div class="hrm-dec__tag-row"><span class="tag text-label-tag">Focus <span class="tag__secondary">' + DECISIONS[0].tag + '</span></span></div>' +
            '</div>' +
            '<div class="hrm-dec__counter-row" aria-hidden="true">' +
              '<span class="hrm-dec__big">01</span>' +
              '<span class="hrm-dec__of">/0' + DECISIONS.length + '</span>' +
            '</div>' +
          '</aside>' +
          '<div class="hrm-dec__stage">' +
            '<div class="hrm-dec__win" role="tabpanel">' + renderWindow(DECISIONS[0]) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="hrm-dec__mob">' +
        '<div class="hrm-dec__mtop">' +
          '<h2 class="text-heading-section hrm-dec__heading">Design decisions</h2>' +
          '<div class="hrm-dec__mhead">' +
            '<span class="tag text-label-tag">' + DECISIONS.length + ' decisions</span>' +
            '<span class="hrm-dec__mcount" aria-hidden="true">01 / 0' + DECISIONS.length + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="hrm-dec__mrail">' + mobCardsHTML + '</div>' +
      '</div>';

    var notes = document.createElement('section');
    notes.className = 'hrm-notes';
    notes.setAttribute('aria-label', 'Discovery and key takeaway');
    notes.innerHTML =
      '<h2 class="tag text-label-tag cs-h cs-h--tag hrm-notes__tag">Context · Learnings</h2>' +
      '<div class="hrm-notes__grid">' +
        '<article class="hrm-notes__card">' +
          '<span class="hrm-notes__kicker">Brief vs. Real Insight</span>' +
          '<h3 class="hrm-notes__title">Not just a UI redesign — a data-clarity problem</h3>' +
          '<p class="hrm-notes__text">The starting ask looked like a visual refresh for an internal HR tool. Walking through the actual hiring workflow showed the real friction sat earlier: repeat applications flowing from Naukri, Indeed, LinkedIn, referrals, and walk-ins with no single record, plus hundreds of resumes with no structured way to compare fit.</p>' +
        '</article>' +
        '<article class="hrm-notes__card">' +
          '<span class="hrm-notes__kicker">Key Takeaway &amp; What’s Next</span>' +
          '<h3 class="hrm-notes__title">Fix ownership &amp; triage before surface polish</h3>' +
          '<p class="hrm-notes__text">Visual polish only multiplies value once each candidate has one clear record, every stage is visible, and pending follow-ups surface automatically. Next step in production would be measuring actual time-to-shortlist, duplicate drop rate, and feedback turnaround alongside engineering and HR teams.</p>' +
        '</article>' +
      '</div>' +
      '<p class="hrm-notes__foot">Outcomes shown here are qualitative UX improvements from design iterations; live telemetry was not tracked in the prototype phase.</p>';

    pages.parentNode.insertBefore(sec, pages);
    pages.parentNode.insertBefore(notes, pages);

    var win = sec.querySelector('.hrm-dec__win');
    var desc = sec.querySelector('.hrm-dec__desc');
    var cat = sec.querySelector('.hrm-dec__cat');
    var tagRow = sec.querySelector('.hrm-dec__tag-row');
    var big = sec.querySelector('.hrm-dec__big');
    var tabs = Array.prototype.slice.call(sec.querySelectorAll('.hrm-dec__tab'));

    function isDesktop() {
      return window.innerWidth >= 1024;
    }

    function apply(nextIdx) {
      if (nextIdx < 0 || nextIdx >= DECISIONS.length || nextIdx === idx) return;
      idx = nextIdx;
      var item = DECISIONS[idx];
      tabs.forEach(function (t, i) {
        var on = i === idx;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      desc.textContent = item.desc;
      cat.textContent = item.cat;
      tagRow.innerHTML = '<span class="tag text-label-tag">Focus <span class="tag__secondary">' + item.tag + '</span></span>';
      big.textContent = item.num;
      win.style.animation = 'none';
      void win.offsetWidth;
      win.style.animation = '';
      win.innerHTML = renderWindow(item);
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

    var raf = 0;
    function onScroll() {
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

    var mrail = sec.querySelector('.hrm-dec__mrail');
    var mcount = sec.querySelector('.hrm-dec__mcount');
    if (mrail && mcount) {
      var mraf = 0;
      window.addEventListener('scroll', function () {
        if (window.innerWidth >= 1024 || mraf) return;
        mraf = requestAnimationFrame(function () {
          mraf = 0;
          var cards = mrail.querySelectorAll('.hrm-dec__mcard');
          var best = 0;
          for (var i = 0; i < cards.length; i++) {
            var r = cards[i].getBoundingClientRect();
            if (r.top <= 160) best = i;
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
