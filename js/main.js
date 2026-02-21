/* ============================================================
   PAliability.com — Main JavaScript
   ============================================================ */

'use strict';

/* ── Mobile Navigation ────────────────────────────────────── */
(function initNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  // Close on nav link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ── Search Overlay ───────────────────────────────────────── */
(function initSearch() {
  const searchBtn = document.getElementById('search-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput = document.getElementById('search-input');
  if (!searchBtn || !searchOverlay) return;

  searchBtn.addEventListener('click', openSearch);

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSearch();
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
  });

  function openSearch() {
    searchOverlay.classList.add('open');
    setTimeout(() => searchInput && searchInput.focus(), 50);
  }
  function closeSearch() {
    searchOverlay.classList.remove('open');
  }
})();

/* ── Reading Progress Bar ─────────────────────────────────── */
(function initProgressBar() {
  const bar = document.getElementById('reading-progress');
  if (!bar) return;

  function update() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    bar.style.width = pct + '%';
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* ── Table of Contents: Active Highlight ─────────────────── */
(function initTOC() {
  const toc = document.querySelector('.toc-list');
  if (!toc) return;

  const headings = document.querySelectorAll('.prose h2, .prose h3');
  if (!headings.length) return;

  const tocLinks = toc.querySelectorAll('a');
  const tocItems = toc.querySelectorAll('.toc-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        tocItems.forEach(item => item.classList.remove('active'));
        const activeLink = toc.querySelector(`a[href="#${id}"]`);
        if (activeLink) activeLink.closest('.toc-item').classList.add('active');
      }
    });
  }, { rootMargin: '-80px 0px -60% 0px', threshold: 0 });

  headings.forEach(h => observer.observe(h));
})();

/* ── FAQ Accordion ────────────────────────────────────────── */
(function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  });
})();

/* ── Smooth scroll for anchor links ──────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 68;
      const y = target.getBoundingClientRect().top + window.scrollY - navH - 16;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});

/* ── Auto-generate heading IDs & TOC ─────────────────────── */
(function autoTOC() {
  const tocList = document.querySelector('.toc-list[data-auto]');
  if (!tocList) return;

  const prose = document.querySelector('.prose');
  if (!prose) return;

  const headings = prose.querySelectorAll('h2, h3');
  tocList.innerHTML = '';

  headings.forEach(h => {
    if (!h.id) {
      h.id = h.textContent.trim().toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-');
    }
    const li = document.createElement('li');
    li.className = 'toc-item' + (h.tagName === 'H3' ? ' toc-item--h3' : '');
    li.innerHTML = `<a href="#${h.id}">${h.textContent}</a>`;
    tocList.appendChild(li);
  });
})();

/* ── Newsletter form (demo) ───────────────────────────────── */
(function initNewsletter() {
  const forms = document.querySelectorAll('.newsletter-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const btn = form.querySelector('button[type="submit"]');
      if (!input || !input.value) return;
      btn.textContent = 'Subscribed! ✓';
      btn.disabled = true;
      btn.style.background = '#1A8754';
      input.disabled = true;
    });
  });
})();

/* ── Sticky nav shadow on scroll ─────────────────────────── */
(function initNavScroll() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 10
      ? '0 2px 12px rgba(0,0,0,0.08)'
      : '';
  }, { passive: true });
})();

/* ── Animate elements on scroll (Intersection Observer) ──── */
(function initReveal() {
  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.5s ease, transform 0.5s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }
  `;
  document.head.appendChild(style);

  const cards = document.querySelectorAll('.category-card, .article-card, .resource-link');
  cards.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 6) * 60 + 'ms';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ── Coverage Quiz ───────────────────────────────────────── */
(function initCoverageQuiz() {
  var quiz = document.getElementById('coverage-quiz');
  if (!quiz) return;

  var TOTAL_STEPS = 6;
  var currentStep = 1;
  var answers = {};

  var steps = quiz.querySelectorAll('.quiz-step');
  var progressFill = document.getElementById('quiz-progress-fill');
  var progressText = document.getElementById('quiz-progress-text');
  var nextBtn = document.getElementById('quiz-next');
  var backBtn = document.getElementById('quiz-back');
  var navEl = document.getElementById('quiz-nav');
  var resultEl = document.getElementById('quiz-result');

  // Option selection
  quiz.addEventListener('click', function (e) {
    var option = e.target.closest('.quiz-option');
    if (!option) return;
    var step = option.closest('.quiz-step');
    step.querySelectorAll('.quiz-option').forEach(function (o) { o.classList.remove('selected'); });
    option.classList.add('selected');
    answers[currentStep] = option.getAttribute('data-value');
    nextBtn.disabled = false;
  });

  // Keyboard support for options
  quiz.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      var option = e.target.closest('.quiz-option');
      if (option) { e.preventDefault(); option.click(); }
    }
  });

  // Next button
  nextBtn.addEventListener('click', function () {
    if (!answers[currentStep]) return;
    if (currentStep < TOTAL_STEPS) {
      currentStep++;
      showStep(currentStep);
    } else {
      showResults();
    }
  });

  // Back button
  backBtn.addEventListener('click', function () {
    if (currentStep > 1) {
      currentStep--;
      showStep(currentStep);
    }
  });

  // Retake
  var retakeBtn = document.getElementById('quiz-retake');
  if (retakeBtn) {
    retakeBtn.addEventListener('click', function () {
      for (var k in answers) delete answers[k];
      currentStep = 1;
      quiz.querySelectorAll('.quiz-option').forEach(function (o) { o.classList.remove('selected'); });
      resultEl.classList.remove('active');
      navEl.style.display = '';
      document.querySelector('.quiz-progress').style.display = '';
      showStep(1);
      quiz.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function showStep(n) {
    steps.forEach(function (s) { s.classList.remove('active'); });
    var target = quiz.querySelector('[data-step="' + n + '"]');
    if (target) target.classList.add('active');
    progressFill.style.width = ((n - 1) / TOTAL_STEPS * 100) + '%';
    progressText.textContent = (n - 1) + ' / ' + TOTAL_STEPS;
    backBtn.disabled = n === 1;
    nextBtn.disabled = !answers[n];
    nextBtn.innerHTML = n === TOTAL_STEPS
      ? 'See My Results <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="width:16px;height:16px;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>'
      : 'Next <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="width:16px;height:16px;"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
  }

  function showResults() {
    steps.forEach(function (s) { s.classList.remove('active'); });
    navEl.style.display = 'none';
    document.querySelector('.quiz-progress').style.display = 'none';
    resultEl.classList.add('active');
    progressFill.style.width = '100%';

    var rec = buildRecommendation(answers);

    // Risk badge
    var badge = document.getElementById('quiz-risk-badge');
    badge.textContent = rec.riskLabel;
    badge.className = 'quiz-risk-badge quiz-risk-badge--' + rec.riskLevel;

    // Summary
    document.getElementById('quiz-result-summary').textContent = rec.summary;

    // Recommendation cards
    var cardsEl = document.getElementById('quiz-rec-cards');
    cardsEl.innerHTML = '';
    rec.cards.forEach(function (card) {
      var div = document.createElement('div');
      div.className = 'quiz-rec-card' + (card.priority ? ' quiz-rec-card--priority' : '');
      div.innerHTML = '<h4>' + card.title + '</h4><ul>' +
        card.items.map(function (item) { return '<li>' + item + '</li>'; }).join('') + '</ul>';
      cardsEl.appendChild(div);
    });

    // Next steps
    var stepsEl = document.getElementById('quiz-next-steps');
    stepsEl.innerHTML = '';
    rec.nextSteps.forEach(function (step) {
      var li = document.createElement('li');
      li.innerHTML = step;
      stepsEl.appendChild(li);
    });

    resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function buildRecommendation(a) {
    var career = a[1] || '';
    var specialty = a[2] || '';
    var employer = a[3] || '';
    var telehealth = a[4] || '';
    var moonlight = a[5] || '';
    var knowledge = a[6] || '';

    // Calculate risk score
    var risk = 0;
    if (career === 'independent') risk += 3;
    else if (career === 'employed') risk += 1;
    else if (career === 'new-grad') risk += 2;
    else if (career === 'student') risk += 0;

    if (specialty === 'surgical' || specialty === 'emergency') risk += 2;
    else if (specialty === 'other-specialty') risk += 1;
    else risk += 1;

    if (employer === 'employer-no') risk += 3;
    else if (employer === 'employer-unsure') risk += 2;
    else risk += 1;

    if (telehealth === 'telehealth-yes') risk += 2;
    else if (telehealth === 'telehealth-plan') risk += 1;

    if (moonlight === 'moonlight-yes') risk += 2;
    else if (moonlight === 'moonlight-volunteer') risk += 1;

    var riskLevel, riskLabel;
    if (risk <= 4) { riskLevel = 'low'; riskLabel = 'Lower Risk Profile'; }
    else if (risk <= 8) { riskLevel = 'medium'; riskLabel = 'Moderate Risk Profile'; }
    else { riskLevel = 'high'; riskLabel = 'Higher Risk Profile'; }

    var summary, cards = [], nextSteps = [];

    // Card 1: Policy type recommendation
    var policyCard = { title: 'Recommended Policy Type', priority: true, items: [] };
    if (career === 'student') {
      policyCard.items.push('Student professional liability policy (typically $1M/$3M limits)');
      policyCard.items.push('Verify if your PA program requires a specific carrier');
      policyCard.items.push('Coverage should start before your first clinical rotation');
    } else if (career === 'independent') {
      policyCard.items.push('Individual occurrence-based policy (strongly recommended for practice owners)');
      policyCard.items.push('Higher limits: consider $2M/$4M or more depending on state');
      policyCard.items.push('General liability + professional liability bundle for your practice');
    } else if (employer === 'employer-yes') {
      policyCard.items.push('Supplemental individual policy to fill employer coverage gaps');
      policyCard.items.push('Either claims-made or occurrence \u2014 occurrence avoids tail coverage costs');
      policyCard.items.push('Standard $1M/$3M limits are usually sufficient as a supplement');
    } else {
      policyCard.items.push('Individual professional liability policy (your own, not employer\'s)');
      policyCard.items.push('Occurrence-based is simpler; claims-made is fine if you understand tail coverage');
      policyCard.items.push('Minimum $1M per incident / $3M annual aggregate');
    }
    cards.push(policyCard);

    // Card 2: Coverage features to look for
    var featCard = { title: 'Key Features to Look For', priority: false, items: [] };
    featCard.items.push('License defense / board complaint coverage');
    if (telehealth === 'telehealth-yes' || telehealth === 'telehealth-plan') {
      featCard.items.push('Telehealth coverage with multi-state endorsement');
    }
    if (moonlight === 'moonlight-yes') {
      featCard.items.push('Coverage that extends to moonlighting, locum tenens, and per diem work');
    }
    if (moonlight === 'moonlight-volunteer') {
      featCard.items.push('Good Samaritan / volunteer clinical work coverage');
    }
    if (specialty === 'surgical') {
      featCard.items.push('Surgical first assist and procedural coverage without exclusions');
    }
    if (specialty === 'emergency') {
      featCard.items.push('High-acuity / emergency medicine coverage without exclusions');
    }
    if (specialty === 'other-specialty') {
      featCard.items.push('Verify your specific procedures (aesthetics, biopsies, etc.) are not excluded');
    }
    featCard.items.push('Consent-to-settle clause (you control whether claims are settled)');
    if (career !== 'student') {
      featCard.items.push('Vicarious liability / supervisory relationship coverage');
    }
    cards.push(featCard);

    // Build summary
    if (career === 'student') {
      summary = 'As a PA student, you need a student professional liability policy before starting clinicals. Most programs require this, and your school\'s coverage likely won\'t protect you personally if a claim follows you after graduation.';
    } else if (career === 'independent') {
      summary = 'As an independent practitioner, you carry the highest liability exposure. An individual occurrence policy with robust limits and business coverage is essential to protect your practice and personal assets.';
    } else if (employer === 'employer-yes') {
      summary = 'Even with employer coverage, we strongly recommend an individual supplemental policy. Employer policies often have gaps for board complaints, moonlighting, and outside work \u2014 and the employer\'s attorney represents the institution, not you.';
    } else {
      summary = 'Without employer coverage, an individual professional liability policy is essential. You need your own policy to protect your license, assets, and career from malpractice claims and board complaints.';
    }

    // Build next steps
    if (knowledge !== 'knows-policy') {
      nextSteps.push('<strong>Learn the basics first.</strong> Read our <a href="articles/what-is-pa-malpractice-insurance/">complete beginner\'s guide to PA malpractice insurance</a> to understand what you\'re buying.');
    }
    if (knowledge !== 'knows-policy') {
      nextSteps.push('<strong>Understand policy types.</strong> Read <a href="articles/claims-made-vs-occurrence/">Claims-Made vs. Occurrence</a> \u2014 this is the most important decision you\'ll make when choosing a policy.');
    }
    if (employer === 'employer-yes' || employer === 'employer-unsure') {
      nextSteps.push('<strong>Audit your employer\'s policy.</strong> Read <a href="articles/employer-policy-gaps/">7 Things Your Employer\'s Policy Probably Doesn\'t Cover</a> to identify your specific gaps.');
    }
    if (career === 'student') {
      nextSteps.push('<strong>Get covered before clinicals.</strong> Read our <a href="articles/pa-student-insurance/">PA student insurance guide</a> for specific carrier recommendations and what to look for.');
    }
    if (career === 'independent') {
      nextSteps.push('<strong>Get practice-specific guidance.</strong> Read our <a href="articles/pa-practice-ownership/">PA practice ownership insurance guide</a> covering business liability, entity structure, and coverage bundling.');
    }
    if (telehealth === 'telehealth-yes' || telehealth === 'telehealth-plan') {
      nextSteps.push('<strong>Check telehealth coverage carefully.</strong> Read our <a href="articles/telehealth-pa-insurance/">telehealth PA insurance guide</a> \u2014 standard policies often don\'t cover cross-state virtual care.');
    }
    nextSteps.push('<strong>Compare quotes from PA-focused carriers.</strong> Visit our <a href="categories/buying-guide/">Buying Guide</a> for tips on evaluating policies and asking the right questions.');

    return { riskLevel: riskLevel, riskLabel: riskLabel, summary: summary, cards: cards, nextSteps: nextSteps };
  }
})();
