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
      desc: 'Paired top-line KPI totals with a high-contrast Sharda Blue Action Required queue for immediate daily triage.',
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
      change: 'Added a Sharda Blue task queue with live counts and direct arrows.',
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
    var isWide = item.img && item.img.indexOf('shot-07') !== -1;
    var visual = item.visualType === 'compare'
      ? '<div class="hrm-dec__visual hrm-dec__visual--compare">' + compareHTML() + '</div>'
      : '<div class="hrm-dec__visual' + (isWide ? ' hrm-dec__visual--wide' : '') + '"><img src="' + item.img + '" alt="' + item.alt + '" loading="eager"/></div>';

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

    var deskWinsHTML = DECISIONS.map(function (d, i) {
      return (
        '<div class="hrm-dec__win hrm-dec__win--layer' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" role="tabpanel" aria-hidden="' + (i === 0 ? 'false' : 'true') + '">' +
          renderWindow(d) +
        '</div>'
      );
    }).join('');

    var deskInfoHTML = DECISIONS.map(function (d, i) {
      return (
        '<div class="hrm-dec__info-item' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" aria-hidden="' + (i === 0 ? 'false' : 'true') + '">' +
          '<p class="hrm-dec__desc">' + d.desc + '</p>' +
          '<p class="hrm-dec__cat">' + d.cat + '</p>' +
          '<div class="hrm-dec__tag-row"><span class="tag text-label-tag">Focus <span class="tag__secondary">' + d.tag + '</span></span></div>' +
        '</div>'
      );
    }).join('');

    sec.innerHTML =
      '<div class="hrm-dec__pin">' +
        '<div class="hrm-dec__layout">' +
          '<aside class="hrm-dec__left">' +
            '<span class="tag text-label-tag hrm-dec__sec-tag">04 · Design decisions</span>' +
            '<h2 class="text-heading-section hrm-dec__heading">Design decisions</h2>' +
            '<ol class="hrm-dec__index" role="tablist" aria-label="Design decisions">' + listHTML + '</ol>' +
            '<div class="hrm-dec__info">' + deskInfoHTML + '</div>' +
            '<div class="hrm-dec__counter-row" aria-hidden="true">' +
              '<span class="hrm-dec__big">01</span>' +
              '<span class="hrm-dec__of">/0' + DECISIONS.length + '</span>' +
            '</div>' +
          '</aside>' +
          '<div class="hrm-dec__stage">' +
            '<div class="hrm-dec__stack">' + deskWinsHTML + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="hrm-dec__mob">' +
        '<div class="hrm-dec__mtop">' +
          '<span class="tag text-label-tag hrm-dec__sec-tag">04 · Design decisions</span>' +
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
    notes.setAttribute('aria-label', 'Context and learnings');
    notes.innerHTML =
      '<h2 class="tag text-label-tag cs-h cs-h--tag hrm-notes__tag">05 · Context &amp; learnings</h2>' +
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

    var winLayers = Array.prototype.slice.call(sec.querySelectorAll('.hrm-dec__win--layer'));
    var infoItems = Array.prototype.slice.call(sec.querySelectorAll('.hrm-dec__info-item'));
    var big = sec.querySelector('.hrm-dec__big');
    var tabs = Array.prototype.slice.call(sec.querySelectorAll('.hrm-dec__tab'));

    // Warm-decode all desktop decision images once so fast scrolls never pop
    winLayers.forEach(function (layer) {
      var img = layer.querySelector('img');
      if (img && img.decode) img.decode().catch(function () {});
    });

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
      winLayers.forEach(function (layer, i) {
        var isOn = i === idx;
        var isBefore = i < idx;
        layer.classList.toggle('is-active', isOn);
        layer.classList.toggle('is-prev', isBefore);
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

    var pinEl = sec.querySelector('.hrm-dec__pin');
    var mobEl = sec.querySelector('.hrm-dec__mob');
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
      { sel: '#hrm-decisions', label: '04 / 07 · Design decisions' },
      { sel: '.hrm-notes', label: '05 / 07 · Context & learnings' },
      { sel: '.cs-pages', label: '06 / 07 · The pages' },
      { sel: '.cs-outcome', label: '07 / 07 · Outcome' }
    ];
    // Upgrade gallery alt texts after hydration (zero SSR/RSC mismatch!)
    var galleryAlts = {
      'shot-01.webp': 'HRM Portal Dashboard with KPIs, 124-to-14 Recruitment Pipeline funnel, and Action Required queue',
      'shot-06.webp': 'HRM Portal KPI cards detail — Total Applicants, Active Openings, Pending Reviews, and Interviews Today',
      'shot-07.webp': 'HRM Portal Recruitment Pipeline funnel paired with Action Required task queue',
      'shot-02.webp': 'HRM Portal Job Requisitions table with status tabs, priority badges, and hiring managers',
      'shot-03.webp': 'HRM Portal Resume Bank with deduplicated rows, +2 source badge, and merged sources tooltip',
      'shot-04.webp': 'HRM Portal Candidate Profile showing Merged Sources chips and latest CV metadata',
      'shot-08.webp': 'HRM Portal Application Progress tracker and HR Screening Note detail',
      'shot-05.webp': 'HRM Portal Interviews schedule workspace with Feedback Pending and panelist availability',
      'shot-09.webp': 'HRM Portal Feedback Pending nudge card and Today’s Panelists live availability',
      'shot-10.webp': 'Stakeholder quote from Ramaya Sagar, Assistant Manager at Sharda Group'
    };
    Array.prototype.forEach.call(document.querySelectorAll('.cs-pages img'), function (img) {
      var src = img.getAttribute('src') || '';
      var m = src.match(/shot-\d+\.webp/);
      if (m && galleryAlts[m[0]]) img.setAttribute('alt', galleryAlts[m[0]]);
    });

    function syncProgressPill() {
      var pill = document.querySelector('.cs-progress');
      if (!pill) return;
      var lbl = pill.querySelector('.hrm-prog-label');
      if (!lbl) {
        lbl = document.createElement('span');
        lbl.className = 'hrm-prog-label text-label-tag';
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
