// js/main.js - shared interactions for the portfolio
(() => {
  // Sticky nav style on scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      toggle.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target)) {
        navLinks.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Active nav link by page
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('[data-nav]').forEach(link => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    if (href === path || (path === '' && href === 'index.html')) link.classList.add('active');
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // Animate skill bars when visible
  const bars = document.querySelectorAll('.bar-fill[data-width]');
  if ('IntersectionObserver' in window && bars.length) {
    const ioBars = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width;
          ioBars.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    bars.forEach(bar => ioBars.observe(bar));
  } else {
    bars.forEach(bar => { bar.style.width = bar.dataset.width; });
  }

  // Project filters
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const projectCards = document.querySelectorAll('.project-card[data-category]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      projectCards.forEach(card => {
        const cats = (card.dataset.category || '').split(/\s+/);
        const show = filter === 'all' || cats.includes(filter);
        card.style.display = show ? '' : 'none';
      });
    });
  });

  // Project modal
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const projectData = {
    sales: {
      title: 'Sales Data Analysis',
      tag: 'Exploratory Data Analysis',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop',
      alt: 'Sales data analysis dashboard preview',
      desc: 'An exploratory data analysis project on a Superstore sales dataset. I cleaned the data, explored trends, and visualized key business metrics to uncover insights about sales, profit, regions, and product performance.',
      problem: 'Understand what drives sales and profit across categories, regions, and time.',
      approach: 'Used Python with Pandas for cleaning/analysis and Matplotlib/Seaborn for visualizations.',
      result: '$2.30M total sales, 12.47% profit margin; Technology category led profit.',
      stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter'],
      github: 'https://github.com/Usama3231/sales-data-analysis',
      demo: ''
    },
    credit: {
      title: 'Credit Scoring Model',
      tag: 'Machine Learning',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&q=80&auto=format&fit=crop',
      alt: 'Credit scoring model preview',
      desc: 'Built and compared classification models to predict creditworthiness using financial features. The project includes preprocessing, model comparison, and evaluation with practical metrics.',
      problem: 'Predict whether a loan applicant is creditworthy based on financial attributes.',
      approach: 'Compared multiple classifiers with a clean scikit-learn pipeline and evaluated using ROC-AUC.',
      result: 'Random Forest performed best with ROC-AUC 0.783.',
      stack: ['Python', 'Scikit-learn', 'Pandas', 'ML'],
      github: 'https://github.com/Usama3231/CodeAlpha_CreditScoringModel',
      demo: ''
    },
    disease: {
      title: 'Disease Prediction',
      tag: 'Machine Learning',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80&auto=format&fit=crop',
      alt: 'Disease prediction model preview',
      desc: 'A classification project that predicts whether a breast tumor is malignant or benign using diagnostic measurements. Focused on model evaluation and reliable predictions.',
      problem: 'Classify tumors as malignant or benign from diagnostic features.',
      approach: 'Trained and evaluated ML classifiers; Logistic Regression gave the strongest ROC-AUC.',
      result: 'Logistic Regression achieved ROC-AUC 0.996.',
      stack: ['Python', 'Scikit-learn', 'Classification'],
      github: 'https://github.com/Usama3231/CodeAlpha_DiseasePrediction',
      demo: ''
    },
    mnist: {
      title: 'Handwritten Character Recognition',
      tag: 'Deep Learning',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=900&q=80&auto=format&fit=crop',
      alt: 'Handwritten digit recognition preview',
      desc: 'A convolutional neural network (CNN) that recognizes handwritten digits (0-9) from the MNIST dataset. Built and trained with PyTorch.',
      problem: 'Accurately classify handwritten digit images.',
      approach: 'Designed and trained a CNN in PyTorch with proper evaluation on test data.',
      result: 'Achieved 99.09% test accuracy.',
      stack: ['Python', 'PyTorch', 'CNN', 'MNIST'],
      github: 'https://github.com/Usama3231/CodeAlpha_HandwrittenCharacterRecognition',
      demo: ''
    }
  };

  function openModal(key) {
    const p = projectData[key];
    if (!p || !modal || !modalBody) return;
    const tags = p.stack.map(s => `<span>${s}</span>`).join('');
    const demoBtn = p.demo
      ? `<a class="btn btn-sm btn-pink" href="${p.demo}" target="_blank" rel="noopener noreferrer">Live Demo</a>`
      : `<span class="btn btn-sm btn-outline" style="opacity:.55; pointer-events:none;">Live Demo (soon)</span>`;
    modalBody.innerHTML = `
      <div class="project-thumb"><img src="${p.image}" alt="${p.alt}"></div>
      <p class="project-tag">${p.tag}</p>
      <h2 id="modalTitle">${p.title}</h2>
      <p>${p.desc}</p>
      <div class="detail-grid">
        <div class="detail-box"><span class="d-label">Problem</span><span class="d-value">${p.problem}</span></div>
        <div class="detail-box"><span class="d-label">Approach</span><span class="d-value">${p.approach}</span></div>
        <div class="detail-box"><span class="d-label">Result</span><span class="d-value">${p.result}</span></div>
        <div class="detail-box"><span class="d-label">Tech Stack</span><div class="tech-tags" style="margin-top:8px">${tags}</div></div>
      </div>
      <div class="card-actions">
        <a class="btn btn-sm btn-primary" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
        ${demoBtn}
      </div>`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-project]').forEach(el => {
    el.addEventListener('click', (e) => {
      // allow normal link clicks for GitHub/demo buttons
      if (e.target.closest('a')) return;
      openModal(el.dataset.project);
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(el.dataset.project); }
    });
  });
  document.querySelectorAll('[data-modal-close]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Contact form validation (demo-friendly)
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');
      const status = document.getElementById('formStatus');
      const errs = { name: '', email: '', message: '' };
      const setErr = (id, msg) => { const el = document.getElementById(id); if (el) el.textContent = msg; };
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (name.value.trim().length < 2) errs.name = 'Please enter your name.';
      if (!emailOk) errs.email = 'Please enter a valid email address.';
      if (message.value.trim().length < 10) errs.message = 'Please write a message (at least 10 characters).';
      setErr('err-name', errs.name); setErr('err-email', errs.email); setErr('err-message', errs.message);
      const ok = !errs.name && !errs.email && !errs.message;
      if (status) {
        status.className = 'form-status ' + (ok ? 'success' : 'error');
        status.textContent = ok ? 'Thank you! Your message is ready. Connect this form to Formspree/Netlify to receive submissions.' : 'Please fix the highlighted fields and try again.';
      }
      if (ok) {
        // mailto fallback for a static site
        const subject = encodeURIComponent('Portfolio contact from ' + name.value.trim());
        const body = encodeURIComponent(message.value.trim() + '\n\nFrom: ' + name.value.trim() + ' (' + email.value.trim() + ')');
        window.location.href = `mailto:usakhan3231@gmail.com?subject=${subject}&body=${body}`;
        form.reset();
      }
    });
  }

  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Loading overlay (robot fixer)
  const loader = document.getElementById('site-loader');
  const loaderText = document.getElementById('loaderText');
  const loaderSub = document.getElementById('loaderSub');
  function showLoader(msg, sub) {
    if (!loader) return;
    if (loaderText && msg) loaderText.textContent = msg;
    if (loaderSub && sub) loaderSub.textContent = sub;
    loader.classList.remove('hidden');
  }
  function hideLoader() {
    if (!loader) return;
    loader.classList.add('hidden');
  }
  // Hide after page loads
  window.addEventListener('load', () => {
    if (!navigator.onLine) {
      showLoader('CONNECTION LOST...', 'Waiting for network. Reconnecting...');
    } else {
      setTimeout(hideLoader, 450);
    }
  });
  // If already loaded
  if (document.readyState === 'complete') {
    if (!navigator.onLine) {
      showLoader('CONNECTION LOST...', 'Waiting for network. Reconnecting...');
    } else {
      setTimeout(hideLoader, 350);
    }
  }
  window.addEventListener('offline', () => {
    showLoader('CONNECTION LOST...', 'Waiting for network. Reconnecting...');
  });
  window.addEventListener('online', () => {
    showLoader('CONNECTED!', 'Dropping back in...');
    setTimeout(hideLoader, 700);
  });
  // Show loader on internal navigation
  document.querySelectorAll('a[href]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href') || '';
      if (a.target === '_blank' || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('https://wa.me') || href.startsWith('tel:') || e.metaKey || e.ctrlKey) return;
      if (href.endsWith('.pdf') || href.match(/\.(jpg|jpeg|png|webp|svg)$/i)) return;
      showLoader('LOADING...', 'Getting things ready...');
    });
  });
})();
