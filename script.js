(() => {
  // -----------------------------------------
  // 1. Smooth fade + slide ticker in Hero
  // -----------------------------------------
  const tickerEl = document.getElementById('tickerText');
  const phrases = [
    'Data Analyst',
    'MIS Executive',
    'SQL & CTEs',
    'Power BI & DAX',
    'Python & Pandas',
    'IT Support'
  ];
  let phraseIndex = 0;

  function swapPhraseSmoothly(target) {
    if (!tickerEl) return;
    tickerEl.classList.add('is-leaving');

    setTimeout(() => {
      tickerEl.textContent = target;
      tickerEl.classList.remove('is-leaving');
      tickerEl.classList.add('is-entering');

      // Force reflow so the enter transition plays smoothly
      void tickerEl.offsetWidth;
      tickerEl.classList.remove('is-entering');
    }, 420);
  }

  setInterval(() => {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    swapPhraseSmoothly(phrases[phraseIndex]);
  }, 2800);

  // -----------------------------------------
  // 2. Hero parallax + Coordinate Crosshair
  // -----------------------------------------
  const hero = document.querySelector('.hero');
  const terrain = document.querySelector('.hero-terrain');
  const crossX = document.getElementById('crosshairX');
  const crossY = document.getElementById('crosshairY');
  const coordReadout = document.getElementById('coordReadout');

  if (hero && terrain && crossX && crossY && coordReadout) {
    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));

      hero.classList.add('is-hovering');
      crossX.style.top = `${y}px`;
      crossY.style.left = `${x}px`;

      const rx = String(Math.round(x)).padStart(4, '0');
      const ry = String(Math.round(y)).padStart(4, '0');
      coordReadout.innerHTML = `X ${rx} &nbsp; Y ${ry}`;

      const nx = x / rect.width - 0.5;
      const ny = y / rect.height - 0.5;
      terrain.style.transform = `translate3d(${(-nx * 18).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px, 0)`;
    });

    hero.addEventListener('pointerleave', () => {
      hero.classList.remove('is-hovering');
      terrain.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  // -----------------------------------------
  // 3. Share Modal
  // -----------------------------------------
  const shareModal = document.getElementById('shareModal');
  const openShareBtn = document.getElementById('openShareBtn');
  const closeShareBtn = document.getElementById('closeShareBtn');
  const shareUrlInput = document.getElementById('shareUrlInput');
  const copyUrlBtn = document.getElementById('copyUrlBtn');
  const shareLinkedIn = document.getElementById('shareLinkedIn');
  const shareX = document.getElementById('shareX');
  const shareWhatsApp = document.getElementById('shareWhatsApp');
  const shareEmail = document.getElementById('shareEmail');

  function updateShareLinks() {
    const url = window.location.href;
    const text = 'Check out Abhishek Kumar — Data Analyst Portfolio';
    if (shareUrlInput) shareUrlInput.value = url;
    if (shareLinkedIn) shareLinkedIn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    if (shareX) shareX.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    if (shareWhatsApp) shareWhatsApp.href = `https://wa.me/?text=${encodeURIComponent(`${text}: ${url}`)}`;
    if (shareEmail) shareEmail.href = `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(`Hi,\n\nHere is Abhishek Kumar's Data Analyst portfolio:\n${url}`)}`;
  }

  if (openShareBtn && shareModal) {
    openShareBtn.addEventListener('click', () => {
      updateShareLinks();
      shareModal.hidden = false;
    });
  }

  if (closeShareBtn && shareModal) {
    closeShareBtn.addEventListener('click', () => {
      shareModal.hidden = true;
    });
  }

  if (shareModal) {
    shareModal.addEventListener('click', (e) => {
      if (e.target === shareModal) shareModal.hidden = true;
    });
  }

  if (copyUrlBtn && shareUrlInput) {
    copyUrlBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(shareUrlInput.value);
      } catch {
        shareUrlInput.select();
        document.execCommand('copy');
      }
      const prev = copyUrlBtn.textContent;
      copyUrlBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyUrlBtn.textContent = prev;
      }, 1600);
    });
  }

  // -----------------------------------------
  // 4. Resume-powered AI Assistant Chat
  // -----------------------------------------
  const chatPanel = document.getElementById('chatPanel');
  const openAskBtn = document.getElementById('openAskBtn');
  const heroAskBtn = document.getElementById('heroAskBtn');
  const closeChatBtn = document.getElementById('closeChatBtn');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatBody = document.getElementById('chatBody');

  function openChat() {
    if (!chatPanel) return;
    chatPanel.hidden = false;
    if (chatInput) chatInput.focus();
  }

  if (openAskBtn) openAskBtn.addEventListener('click', openChat);
  if (heroAskBtn) heroAskBtn.addEventListener('click', openChat);
  if (closeChatBtn && chatPanel) {
    closeChatBtn.addEventListener('click', () => {
      chatPanel.hidden = true;
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function getAnswer(raw) {
    const q = raw.toLowerCase();

    if (q.includes('link') || q.includes('github') || q.includes('repo') || q.includes('project')) {
      if (q.includes('impact') || q.includes('best') || q.includes('loan') || q.includes('most')) {
        return `Abhishek's most impactful analytics project is **Loan Portfolio & Credit Risk Analytics**:
• Cleaned 30,000 loan applications in Python (Pandas) and built a SQL star schema with 22 risk queries (CTEs, window functions, vintage analysis).
• Discovered 19.9% default rate below a 600 credit score vs 2.2% above 800, and 8.1% NPA for DSA-sourced loans vs 5.5% for Branch.
GitHub: https://github.com/abhicodewizard/loan-risk-analytics`;
      }
      return `Here are all of Abhishek's project links on GitHub:
• Loan Portfolio & Credit Risk Analytics: https://github.com/abhicodewizard/loan-risk-analytics
• Olist E-Commerce & Order Analytics: https://github.com/abhicodewizard/olist-ecommerce-analysis
• Courier Delivery Performance & MIS: https://github.com/abhicodewizard/courier-delivery-mis-project
• Retail Sales & Customer Analytics: https://github.com/abhicodewizard/retail-sales-customer-analytics
• Certificate-less Multi-Replica Auditing: https://github.com/abhicodewizard/certificateless-multireplica-auditing`;
    }

    if (q.includes('skill') || q.includes('strong') || q.includes('stack') || q.includes('tool')) {
      return `Abhishek's core strengths are:
• **SQL** (JOINs, CTEs, subqueries, window functions, star schema design)
• **Excel & Power BI** (DAX, Power Query ETL, MIS dashboards, KPI tiles)
• **Python** (Pandas, NumPy, data cleaning & EDA)
• Plus Tableau, Git/GitHub, and AI productivity tools (ChatGPT, Gemini, Claude, Copilot).`;
    }

    if (q.includes('role') || q.includes('job') || q.includes('looking') || q.includes('hire') || q.includes('position')) {
      return `Abhishek is seeking an **entry-level Data Analyst** or **MIS Executive** position. He completed his B.Tech in IT (2025) and has hands-on project experience across lending, e-commerce, courier logistics, and retail analytics.`;
    }

    if (q.includes('experience') || q.includes('intern') || q.includes('trackon') || q.includes('work') || q.includes('achieve')) {
      return `Abhishek interned at **Trackon Couriers** (Jun 2024 – Dec 2024):
• Resolved 300+ IT issues across 6 months (+20% client satisfaction).
• Improved system uptime by 30% with a team of 5.
• Rolled out software updates across 150+ systems (-15% downtime in 3 months).`;
    }

    if (q.includes('education') || q.includes('college') || q.includes('degree') || q.includes('school') || q.includes('gpa')) {
      return `• **B.Tech (IT)**, Meerut Institute of Engineering and Technology (Aug 2021 – Dec 2025) — GPA: 6.3
• **Senior Secondary (12th)**, Saraswati Public School, Meerut (2020–2021) — 82%
• **Secondary (10th)**, Saraswati Public School, Meerut (2018–2019) — 71%`;
    }

    if (q.includes('cert')) {
      return `Abhishek completed the **AI Skills Passport** by **EY and Microsoft** (AI fundamentals, responsible AI, industry applications, and career readiness).
Credential: https://gsp.ey.com/#/mycertificates`;
    }

    if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('linkedin') || q.includes('reach')) {
      return `You can reach Abhishek at:
• Email: 009abhi80@gmail.com
• Phone: +91-9027747705
• LinkedIn: https://www.linkedin.com/in/abhishek-kumar-ba8264331/
• GitHub: https://github.com/abhicodewizard
• Location: Meerut, U.P., India`;
    }

    return `Abhishek Kumar is a B.Tech IT graduate (2025) from Meerut focused on **Data Analytics & MIS** using SQL, Excel, Python (Pandas), and Power BI (DAX). Ask me about his **project links**, **skills**, **Trackon Couriers internship**, **education**, or **contact details**!`;
  }

  function formatBotMessage(text) {
    return escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
  }

  function appendMessage(text, role) {
    if (!chatBody) return;
    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    if (role === 'bot') {
      div.innerHTML = formatBotMessage(text);
    } else {
      div.textContent = text;
    }
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function handleUserQuestion(question) {
    const trimmed = question.trim();
    if (!trimmed) return;
    appendMessage(trimmed, 'user');
    setTimeout(() => {
      appendMessage(getAnswer(trimmed), 'bot');
    }, 220);
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleUserQuestion(chatInput.value);
      chatInput.value = '';
    });
  }

  document.querySelectorAll('.prompt-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prompt = btn.getAttribute('data-prompt') || btn.textContent;
      handleUserQuestion(prompt);
    });
  });

  // -----------------------------------------
  // 5. Scroll Progress Bar
  // -----------------------------------------
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(2)}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }

  // -----------------------------------------
  // 6. Scroll Reveal & KPI Count-Up
  // -----------------------------------------
  const revealTargets = document.querySelectorAll(
    '.section-rail, .about-lead, .about-meta, .entry-row, .skill-row, .project-row, .edu-row, .cert-row, .metric-cell'
  );

  function animateCounter(el) {
    const raw = el.textContent.trim();
    const match = raw.match(/^(\d+)(\D*)$/);
    if (!match || el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const target = parseInt(match[1], 10);
    const suffix = match[2] || '';
    const duration = 950;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal');
      // Subtle stagger for sibling rows
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          const counter = entry.target.querySelector('.metric-value');
          if (counter) animateCounter(counter);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  // Escape closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (shareModal && !shareModal.hidden) shareModal.hidden = true;
      if (chatPanel && !chatPanel.hidden) chatPanel.hidden = true;
    }
  });
})();
