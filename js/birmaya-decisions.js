(function () {
  var DECISIONS = [
    {
      num: '01',
      tab: 'Zero-app borrower intake',
      winTitle: 'birmaya-loanos / mobile · m0–m7',
      desc: 'Replaced heavy app installs and blind camera screens with a 72h OTP-gated WhatsApp link, DPDP 2023 consent, and a live 4-doc checklist.',
      cat: 'Onboarding · Borrower trust',
      tag: 'Zero-app WhatsApp flow',
      beforeBadge: 'High drop-off',
      beforeTitle: 'App install wall + unclear upload state',
      beforeNote: 'Borrowers abandoned on mobile links',
      why: 'SME owners sent documents via fragmented WhatsApp chats because they refused to install another lending app.',
      problem: 'Without OTP gating, progress ticks, or Replace/Delete controls, borrowers didn’t know what was uploaded or missing.',
      wire: 'whatsapp_chaos',
      afterBadge: 'OTP + 4/4 checklist',
      afterTitle: 'Secure M0 → M8 mobile link flow',
      img: '/images/cases/birmaya/shot-08.png',
      alt: 'Birmaya LoanOS mobile companion trio — M0 OTP & DPDP Consent, M4 Checklist 3/4, and M8 Pre-Approved Offer',
      change: 'Added M0 OTP + DPDP 2023 consent, uniform Upload pills, per-document Replace/Delete, and a locked Submit button until 4/4 ready.',
      result: 'Trade-off: skipping a native app meant using a 72-hour OTP link instead of persistent login — balanced with live checklist progress and instant resume from WhatsApp.'
    },
    {
      num: '02',
      tab: 'Pre-login lender matching',
      winTitle: 'birmaya-loanos / match · #bm-4092',
      desc: 'Switched from blind multi-bank hard inquiries to a soft-pull FOIR simulator ranked across 5 real partner lender policies.',
      cat: 'Credit safety · Policy engine',
      tag: 'Explainable eligibility',
      beforeBadge: 'Blind hard pulls',
      beforeTitle: 'Shotgunning files across 5 banks',
      beforeNote: 'Hard inquiries hurt CIBIL scores',
      why: 'RMs guessed which bank would approve a ₹35L business loan based on memory and outdated PDFs.',
      problem: 'Multiple blind logins caused avoidable CIBIL hits and late rejections for vintage or FOIR rule violations.',
      wire: 'blind_banks',
      afterBadge: '94% fit · 0 hits',
      afterTitle: 'Soft-pull simulator + 5-lender match',
      img: '/images/cases/birmaya/shot-07.png',
      alt: 'Birmaya LoanOS Eligibility Simulator and 5-lender match cards with IDFC First, Aditya Birla, IIFL, Protium, and Credit Saison',
      change: 'Added live FOIR (48.4%) & ticket cap (₹40L) sliders, fit scores, and explicit exclusion banners (Credit Saison · 4.0 yrs vs 3.2 yrs).',
      result: 'RMs justify every recommendation before hard login, protecting borrower credit scores and preventing wasted submissions.'
    },
    {
      num: '03',
      tab: 'AI OCR & audited override',
      winTitle: 'birmaya-loanos / verify · gstr-3b',
      desc: 'Paired side-by-side PDF inspection with confidence-tagged OCR fields, masked Aadhaar, and mandatory audited RM override notes.',
      cat: 'Risk & compliance · Underwriting',
      tag: 'Human-in-the-loop AI',
      beforeBadge: 'Manual checking',
      beforeTitle: 'Raw PDFs reconciled inside Excel',
      beforeNote: '39% GST variance caught too late',
      why: 'Business loans depend on matching declared GSTR-3B turnover against actual bank statement credits.',
      problem: 'Spot-checking PDFs in separate tabs led to missed discrepancies, unlogged manual edits, and unmasked Aadhaar exposure.',
      wire: 'ocr_manual',
      afterBadge: '41% flag + audit log',
      afterTitle: 'Split-view OCR with DPDP masking',
      img: '/images/cases/birmaya/shot-03.png',
      alt: 'Birmaya LoanOS AI Document Verification split-view flagging -39.7% GST vs bank credit variance',
      change: 'Highlighted the -39.7% variance inline, required an RM override note (₹4.10L/mo), and auto-masked Aadhaar to XXXX-XXXX-7394.',
      result: 'Underwriters see both AI confidence and human rationale in one audited view — before lender submission.'
    },
    {
      num: '04',
      tab: 'Action-first RM pipeline',
      winTitle: 'birmaya-loanos / overview · triage',
      desc: 'Turned passive Excel loan trackers into a command center combining ₹4.82 Cr volume, a 5-stage funnel bar, and overdue query SLA alerts.',
      cat: 'Operations · Daily triage',
      tag: 'Bottlenecks surfaced',
      beforeBadge: 'Scattered Excel',
      beforeTitle: 'Case counts without SLA urgency',
      beforeNote: 'Queries & payouts tracked separately',
      why: 'Branch RMs juggle 48 active loan files across intake, OCR checks, lender queries, and T+7 DSA payouts.',
      problem: 'Static spreadsheets hid overdue bank queries and payout follow-ups across multiple tabs and chats.',
      wire: 'excel_kpis',
      afterBadge: 'Funnel + SLA strip',
      afterTitle: 'KPI strip, stage bar & impact summary',
      img: '/images/cases/birmaya/shot-06.png',
      alt: 'Birmaya LoanOS KPI strip, 5-stage pipeline bar, and summary impact banner',
      change: 'Consolidated Monthly Disbursed, Active Pipeline, Pending Queries, and 2.4-day TAT with stage-level value breakdowns.',
      result: 'RMs spot stalled cases and overdue underwriting queries on sight instead of hunting through spreadsheets.'
    },
    {
      num: '05',
      tab: 'Overlays & mobile edge states',
      winTitle: 'birmaya-loanos / closure · m8b–m12',
      desc: 'Designed past the happy path with exact fee comparisons, borrower-safe e-Sign CTAs, blurry scan recovery, expired links, and locked PDFs.',
      cat: 'Resilience · Handoff rigor',
      tag: 'Dev-ready edge states',
      beforeBadge: 'Happy path only',
      beforeTitle: 'Missing failures & leaked RM links',
      beforeNote: 'Developers left guessing error flows',
      why: 'Real loan submissions fail constantly: glared phone scans, password-locked bank PDFs, and expired 72h links.',
      problem: 'Early mockups stopped at success screens and accidentally placed internal Web RM actions inside the borrower app.',
      wire: 'happy_only',
      afterBadge: 'Exact math + M10–M12',
      afterTitle: 'Compare overlays & real recovery flows',
      img: '/images/cases/birmaya/shot-09.png',
      alt: 'Birmaya LoanOS Case Stepper, Compare Top 2 Offers modal, WhatsApp Upload Link Sent, and Disbursal Confirmed overlays',
      change: 'Added M8B side-by-side comparison (₹48,062 saved), borrower-only Download Agreement, plus M10 Blurry, M11 Expired, and M12 Locked PDF.',
      result: 'Zero ambiguity for engineering — every formula, webhook, state enum, and error recovery screen is fully specified.'
    }
  ];

  var PRINCIPLES = [
    {
      num: '01 · Trust & Privacy',
      title: 'DPDP 2023 by default',
      text: 'OTP-gated links expire in 72h, Aadhaar auto-masks to XXXX-XXXX-7394, and bank PDF passwords stay memory-only.'
    },
    {
      num: '02 · Credit Safety',
      title: 'Soft pull before login',
      text: 'Pre-login policy checks across 5 partner lenders prevent blind hard inquiries that harm borrower CIBIL scores.'
    },
    {
      num: '03 · Explainable Rules',
      title: 'Show why it fits — or fails',
      text: 'Every match badge and exclusion rule surfaces the exact threshold (FOIR, vintage, turnover) with audited RM overrides.'
    },
    {
      num: '04 · Engineering Parity',
      title: 'Built to ship cleanly',
      text: '8 web screens, 4 overlays, 14 mobile states (M0–M12), exact EMI/net math, 10-state enum, and API/RBAC handoff spec.'
    }
  ];

  function wireHTML(kind, note) {
    var inner = '';
    if (kind === 'whatsapp_chaos') {
      inner =
        '<div class="brm-dec__w-tbl">' +
          '<div class="brm-dec__w-tr brm-dec__w-tr--head"><span>Chat Msg</span><span>Attachment</span><span>Status</span></div>' +
          '<div class="brm-dec__w-tr brm-dec__w-tr--dup"><span class="brm-dec__w-dup">IMG_4821.jpg</span><span>Blurry PAN?</span><span class="brm-dec__w-badge">Retry</span></div>' +
          '<div class="brm-dec__w-tr"><span>stmt_final.pdf</span><span>Locked PDF</span><span class="brm-dec__w-badge brm-dec__w-badge--warn">No pwd</span></div>' +
          '<div class="brm-dec__w-tr brm-dec__w-tr--dup"><span class="brm-dec__w-dup">bs_2025.jpg</span><span>Balance Sheet</span><span>Missing</span></div>' +
          '<div class="brm-dec__w-tr"><span>“App download?”</span><span>Play Store link</span><span class="brm-dec__w-badge">Drop-off</span></div>' +
        '</div>';
    } else if (kind === 'blind_banks') {
      inner =
        '<div class="brm-dec__w-tbl">' +
          '<div class="brm-dec__w-tr brm-dec__w-tr--head"><span>Lender</span><span>Hard Pull</span><span>Result</span></div>' +
          '<div class="brm-dec__w-tr"><span>Bank A</span><span>Logged in</span><span>Pending (4d)</span></div>' +
          '<div class="brm-dec__w-tr brm-dec__w-tr--dup"><span>Bank B</span><span>Logged in</span><span class="brm-dec__w-badge">Rejected</span></div>' +
          '<div class="brm-dec__w-tr brm-dec__w-tr--dup"><span>Credit Saison</span><span>Logged in</span><span class="brm-dec__w-badge">Vintage &lt;4y</span></div>' +
          '<div class="brm-dec__w-tr"><span>Bank D</span><span>Logged in</span><span class="brm-dec__w-badge brm-dec__w-badge--warn">Ticket cap</span></div>' +
        '</div>';
    } else if (kind === 'ocr_manual') {
      inner =
        '<div class="brm-dec__w-tbl">' +
          '<div class="brm-dec__w-tr brm-dec__w-tr--head"><span>Document</span><span>Declared</span><span>Bank Credit</span></div>' +
          '<div class="brm-dec__w-tr"><span>GSTR-3B Jan</span><span>₹6.90L</span><span>₹4.20L</span></div>' +
          '<div class="brm-dec__w-tr brm-dec__w-tr--dup"><span>GSTR-3B Feb</span><span>₹6.40L</span><span class="brm-dec__w-badge">-39% gap</span></div>' +
          '<div class="brm-dec__w-tr"><span>Aadhaar Scan</span><span>Full 12-digit</span><span class="brm-dec__w-badge brm-dec__w-badge--warn">Unmasked</span></div>' +
          '<div class="brm-dec__w-tr"><span>Income Edit</span><span>Excel Sheet</span><span>No audit log</span></div>' +
        '</div>';
    } else if (kind === 'excel_kpis') {
      inner =
        '<div class="brm-dec__w-kpis">' +
          '<div class="brm-dec__w-kpi"><strong>48</strong><span>Rows</span></div>' +
          '<div class="brm-dec__w-kpi"><strong>14</strong><span>Pending</span></div>' +
          '<div class="brm-dec__w-kpi"><strong>5</strong><span>Banks</span></div>' +
          '<div class="brm-dec__w-kpi"><strong>?</strong><span>SLA</span></div>' +
        '</div>' +
        '<div class="brm-dec__w-gap">' +
          '<span style="font-size:9px;opacity:.72">No stage funnel or query SLA visible</span>' +
          '<div class="brm-dec__w-chips">' +
            '<span class="brm-dec__w-chip">Sheet1.xlsx</span>' +
            '<span class="brm-dec__w-chip">WhatsApp</span>' +
            '<span class="brm-dec__w-chip">Email PDFs</span>' +
          '</div>' +
        '</div>';
    } else {
      inner =
        '<div class="brm-dec__w-tbl">' +
          '<div class="brm-dec__w-tr brm-dec__w-tr--head"><span>Edge Case</span><span>Old Prototype</span><span>Dev Risk</span></div>' +
          '<div class="brm-dec__w-tr brm-dec__w-tr--dup"><span>Blurry scan</span><span>Missing screen</span><span class="brm-dec__w-badge">Blocked</span></div>' +
          '<div class="brm-dec__w-tr"><span>Expired link (72h)</span><span>Missing screen</span><span class="brm-dec__w-badge brm-dec__w-badge--warn">404</span></div>' +
          '<div class="brm-dec__w-tr"><span>Locked bank PDF</span><span>Missing prompt</span><span class="brm-dec__w-badge">Drop-off</span></div>' +
          '<div class="brm-dec__w-tr"><span>M9 e-Sign Done</span><span>Web RM CTA</span><span class="brm-dec__w-badge">Role leak</span></div>' +
        '</div>';
    }
    return '<div class="brm-dec__wire" aria-hidden="true">' + inner + '<span class="brm-dec__wire-note">' + note + '</span></div>';
  }

  function renderWindow(item) {
    return (
      '<div class="brm-dec__bar" aria-hidden="true"><i></i><i></i><i></i><span class="brm-dec__bar-title">' + item.winTitle + '</span></div>' +
      '<div class="brm-dec__body">' +
        '<article class="brm-dec__col brm-dec__col--before">' +
          '<div class="brm-dec__meta"><span class="brm-dec__kicker">Before · v1</span><span class="brm-dec__pill brm-dec__pill--bad">' + item.beforeBadge + '</span></div>' +
          '<h3 class="brm-dec__col-title">' + item.beforeTitle + '</h3>' +
          wireHTML(item.wire, item.beforeNote) +
          '<div class="brm-dec__copy"><span class="brm-dec__lbl">Context</span><p class="brm-dec__p">' + item.why + '</p></div>' +
          '<div class="brm-dec__copy"><span class="brm-dec__lbl">What didn’t work</span><p class="brm-dec__p">' + item.problem + '</p></div>' +
        '</article>' +
        '<div class="brm-dec__arrow" aria-hidden="true">→</div>' +
        '<article class="brm-dec__col brm-dec__col--after">' +
          '<div class="brm-dec__meta"><span class="brm-dec__kicker">Decision · v2</span><span class="brm-dec__pill brm-dec__pill--good">' + item.afterBadge + '</span></div>' +
          '<h3 class="brm-dec__col-title">' + item.afterTitle + '</h3>' +
          '<div class="brm-dec__visual brm-dec__visual--contain"><img src="' + item.img + '" alt="' + item.alt + '" loading="eager"/></div>' +
          '<div class="brm-dec__copy"><span class="brm-dec__lbl brm-dec__lbl--blue">What changed</span><p class="brm-dec__p">' + item.change + '</p></div>' +
          '<div class="brm-dec__copy"><span class="brm-dec__lbl">Outcome</span><p class="brm-dec__p">' + item.result + '</p></div>' +
        '</article>' +
      '</div>'
    );
  }

  function mount() {
    if (!/^\/work\/birmaya(\/|\.html)?$/.test(location.pathname)) return;
    if (document.getElementById('birmaya-decisions')) return;
    var pages = document.querySelector('section.cs-pages');
    if (!pages || !pages.parentNode) return;

    var idx = 0;
    var sec = document.createElement('section');
    sec.id = 'birmaya-decisions';
    sec.className = 'brm-dec brm-dec--scroll';
    sec.setAttribute('aria-label', 'Design decisions');

    var listHTML = DECISIONS.map(function (d, i) {
      return (
        '<li><button type="button" class="brm-dec__tab' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" role="tab" aria-selected="' + (i === 0 ? 'true' : 'false') + '">' +
          '<span class="brm-dec__num">' + d.num + '</span>' +
          '<span>' + d.tab + '</span>' +
          '<span class="brm-dec__dot" aria-hidden="true"></span>' +
        '</button></li>'
      );
    }).join('');

    var mobCardsHTML = DECISIONS.map(function (d) {
      return (
        '<article class="brm-dec__mcard">' +
          '<div class="brm-dec__mmedia">' +
            '<div class="brm-dec__win">' + renderWindow(d) + '</div>' +
          '</div>' +
          '<div class="brm-dec__mt">' +
            '<span class="brm-dec__mtitle">' + d.tab + '<span class="brm-dec__mdot" aria-hidden="true"></span></span>' +
            '<span class="brm-dec__mnum">' + d.num + '</span>' +
          '</div>' +
          '<p class="brm-dec__mdesc">' + d.desc + '</p>' +
          '<span class="tag text-label-tag">Focus <span class="tag__secondary">' + d.tag + '</span></span>' +
        '</article>'
      );
    }).join('');

    var deskWinsHTML = DECISIONS.map(function (d, i) {
      return (
        '<div class="brm-dec__win brm-dec__win--layer' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" role="tabpanel" aria-hidden="' + (i === 0 ? 'false' : 'true') + '">' +
          renderWindow(d) +
        '</div>'
      );
    }).join('');

    var deskInfoHTML = DECISIONS.map(function (d, i) {
      return (
        '<div class="brm-dec__info-item' + (i === 0 ? ' is-active' : '') + '" data-i="' + i + '" aria-hidden="' + (i === 0 ? 'false' : 'true') + '">' +
          '<p class="brm-dec__desc">' + d.desc + '</p>' +
          '<p class="brm-dec__cat">' + d.cat + '</p>' +
          '<div class="brm-dec__tag-row"><span class="tag text-label-tag">Focus <span class="tag__secondary">' + d.tag + '</span></span></div>' +
        '</div>'
      );
    }).join('');

    sec.innerHTML =
      '<div class="brm-dec__pin">' +
        '<div class="brm-dec__layout">' +
          '<aside class="brm-dec__left">' +
            '<span class="tag text-label-tag brm-dec__sec-tag">04 · Design decisions</span>' +
            '<h2 class="text-heading-section brm-dec__heading">Design decisions</h2>' +
            '<ol class="brm-dec__index" role="tablist" aria-label="Design decisions">' + listHTML + '</ol>' +
            '<div class="brm-dec__info">' + deskInfoHTML + '</div>' +
            '<div class="brm-dec__counter-row" aria-hidden="true">' +
              '<span class="brm-dec__big">01</span>' +
              '<span class="brm-dec__of">/0' + DECISIONS.length + '</span>' +
            '</div>' +
          '</aside>' +
          '<div class="brm-dec__stage">' +
            '<div class="brm-dec__stack">' + deskWinsHTML + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="brm-dec__mob">' +
        '<div class="brm-dec__mtop">' +
          '<span class="tag text-label-tag brm-dec__sec-tag">04 · Design decisions</span>' +
          '<p class="text-heading-section brm-dec__heading" aria-hidden="true">Design decisions</p>' +
          '<div class="brm-dec__mhead">' +
            '<span class="tag text-label-tag">' + DECISIONS.length + ' decisions</span>' +
            '<span class="brm-dec__mcount" aria-hidden="true">01 / 0' + DECISIONS.length + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="brm-dec__mrail">' + mobCardsHTML + '</div>' +
      '</div>';

    var principlesHTML = PRINCIPLES.map(function (p) {
      return (
        '<article class="brm-principles__card">' +
          '<span class="brm-principles__num">' + p.num + '</span>' +
          '<h3 class="brm-principles__title">' + p.title + '</h3>' +
          '<p class="brm-principles__text">' + p.text + '</p>' +
        '</article>'
      );
    }).join('');

    var notes = document.createElement('section');
    notes.className = 'brm-notes';
    notes.setAttribute('aria-label', 'Context and findings');
    notes.innerHTML =
      '<h2 class="tag text-label-tag cs-h cs-h--tag brm-notes__tag">05 · Context &amp; findings</h2>' +
      '<div class="brm-notes__grid">' +
        '<article class="brm-notes__card">' +
          '<span class="brm-notes__kicker">Key Findings · Problem Audit</span>' +
          '<h3 class="brm-notes__title">Not just a loan form — a multi-party trust problem</h3>' +
          '<p class="brm-notes__text">Mapping the real RM → borrower → bank journey uncovered four hidden breakdowns: blind hard inquiries hurting CIBIL scores before eligibility checks, SME borrowers dropping off when asked to install an app, GST vs. bank credit mismatches caught only in Excel, and unmasked Aadhaar files floating through WhatsApp chats.</p>' +
        '</article>' +
        '<article class="brm-notes__card">' +
          '<span class="brm-notes__kicker">Product Takeaway &amp; Handoff</span>' +
          '<h3 class="brm-notes__title">Separate internal rigor from borrower simplicity</h3>' +
          '<p class="brm-notes__text">Power-user RMs get split-view OCR, policy rules, SLA queues, and T+7 DSA payout tracking, while borrowers only see a calm OTP-protected mobile link with 4 clear steps and one Download Agreement button. Every formula (EMI, FOIR, net disbursal, fee rounding), 10-state enum, and RBAC rule is documented for engineering handoff.</p>' +
        '</article>' +
        '<article class="brm-notes__card">' +
          '<span class="brm-notes__kicker">Design Principles</span>' +
          '<div class="brm-principles" aria-label="Core design principles">' + principlesHTML + '</div>' +
        '</article>' +
      '</div>' +
      '<figure class="brm-arch" aria-label="System Architecture — 3 Coordinated Roles & 6-Step Journey">' +
        '<img src="/images/cases/birmaya/shot-11.png" alt="Birmaya LoanOS system architecture — 3 coordinated roles (RM Web, Borrower WhatsApp Link, AI & Policy Engine) and 6-step ₹35L business loan journey" loading="lazy"/>' +
        '<figcaption class="brm-shot-cap"><span class="brm-shot-cap__n">MAP</span>System Architecture · 3 Roles &amp; 6-Step Journey</figcaption>' +
      '</figure>';

    pages.parentNode.insertBefore(sec, pages);
    pages.parentNode.insertBefore(notes, pages);

    // Add view-only Figma interactive prototype button in 06 · The pages sticky left rail (uses native .cs-visit.btn)
    var sticky = pages.querySelector('.cs-pages__sticky');
    if (sticky && !sticky.querySelector('.cs-visit')) {
      var protoUrl = 'https://www.figma.com/proto/hgJhvW1yR6x2PyAjXksSgg/Birmaya?node-id=166-7102&starting-point-node-id=166%3A7102&scaling=scale-down-width';
      var pBtn = document.createElement('a');
      pBtn.href = protoUrl;
      pBtn.target = '_blank';
      pBtn.rel = 'noreferrer';
      pBtn.className = 'btn text-body-medium-strong cs-visit';
      pBtn.innerHTML =
        '<svg class="bl__spark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"></path></svg>' +
        '<span>Try interactive prototype ↗</span>';
      sticky.appendChild(pBtn);
    }

    var winLayers = Array.prototype.slice.call(sec.querySelectorAll('.brm-dec__win--layer'));
    var infoItems = Array.prototype.slice.call(sec.querySelectorAll('.brm-dec__info-item'));
    var big = sec.querySelector('.brm-dec__big');
    var tabs = Array.prototype.slice.call(sec.querySelectorAll('.brm-dec__tab'));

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

    var pinEl = sec.querySelector('.brm-dec__pin');
    var mobEl = sec.querySelector('.brm-dec__mob');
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
      { sel: '#birmaya-decisions', label: '04 / 07 · Design decisions' },
      { sel: '.brm-notes', label: '05 / 07 · Context & findings' },
      { sel: '.cs-pages', label: '06 / 07 · The pages' },
      { sel: '.cs-outcome', label: '07 / 07 · Outcome' }
    ];

    var galleryAlts = {
      'shot-01.png': 'Birmaya LoanOS Overview Command Center with ₹4.82 Cr disbursal volume, lender approval health, and urgent triage queue',
      'shot-06.png': 'Birmaya LoanOS KPI strip, 5-stage pipeline bar, and impact metrics banner',
      'shot-07.png': 'Birmaya LoanOS Eligibility Simulator and 5-lender policy match cards with real partner bank logos',
      'shot-02.png': 'Birmaya LoanOS RM Pipeline and SLA Dashboard tracking 48 active cases',
      'shot-03.png': 'Birmaya LoanOS AI Document Verification split-view flagging -39.7% GST variance with masked Aadhaar',
      'shot-04.png': 'Birmaya LoanOS full Eligibility & Match Engine desktop view',
      'shot-08.png': 'Birmaya LoanOS mobile companion trio — M0 OTP & Consent, M4 Checklist 3/4, and M8 Pre-Approved Offer',
      'shot-05.png': 'Birmaya LoanOS Queries, Sanction & Payout Tracker showing ₹34,33,300 net disbursal and ₹64,750 DSA payout',
      'shot-09.png': 'Birmaya LoanOS Case Stepper and 3 overlays — Compare Offers, WhatsApp Link Sent, and Disbursal Confirmed',
      'shot-10.png': 'Birmaya LoanOS mobile trio — M5 Dark Camera Scan, M8B Compare 2 Offers, and M9 e-Sign Completed'
    };
    var galleryCaps = {
      'shot-01.png': ['01', 'RM Command Center · Overview'],
      'shot-06.png': ['02', 'KPI Strip, Stage Funnel & Impact Summary'],
      'shot-07.png': ['03', 'Soft-Pull Simulator & 5-Lender Match'],
      'shot-02.png': ['04', 'Loan Pipeline & SLA Dashboard'],
      'shot-03.png': ['05', 'AI Document Verification · Split-View'],
      'shot-04.png': ['06', 'Eligibility & Policy Match Engine'],
      'shot-08.png': ['07', 'Borrower Mobile Link · M0 OTP, M4 Checklist & M8 Offer'],
      'shot-05.png': ['08', 'Queries, Sanction & T+7 Payout Tracker'],
      'shot-09.png': ['09', 'Case Stepper & Key Action Overlays'],
      'shot-10.png': ['10', 'Mobile Edge Flow · M5 Scan, M8B Compare & M9 e-Sign']
    };
    Array.prototype.forEach.call(document.querySelectorAll('.cs-pages img'), function (img) {
      var src = img.getAttribute('src') || '';
      var m = src.match(/shot-\d+\.png/);
      if (m && galleryAlts[m[0]]) img.setAttribute('alt', galleryAlts[m[0]]);
      var fig = img.closest('.cs-shot');
      if (m && galleryCaps[m[0]] && fig && !fig.querySelector('.brm-shot-cap')) {
        var cap = document.createElement('figcaption');
        cap.className = 'brm-shot-cap';
        cap.innerHTML = '<span class="brm-shot-cap__n">' + galleryCaps[m[0]][0] + '</span>' + galleryCaps[m[0]][1];
        fig.appendChild(cap);
      }
    });

    function syncProgressPill() {
      var pill = document.querySelector('.cs-progress');
      if (!pill) return;
      var lbl = pill.querySelector('.brm-prog-label');
      if (!lbl) {
        lbl = document.createElement('span');
        lbl.className = 'brm-prog-label text-label-tag';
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

    var mrail = sec.querySelector('.brm-dec__mrail');
    var mcount = sec.querySelector('.brm-dec__mcount');
    if (mrail && mcount) {
      var mraf = 0;
      window.addEventListener('scroll', function () {
        if (window.innerWidth >= 1024 || mraf) return;
        mraf = requestAnimationFrame(function () {
          mraf = 0;
          var cards = mrail.querySelectorAll('.brm-dec__mcard');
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
