// ═══════════════════════════════════
// foryou.lab — Landing Page Scripts
// ═══════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {

  // ─── HAMBURGER MENU ───
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // ─── NAVBAR SCROLL EFFECT ───
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 100 ? '0 4px 30px rgba(0,0,0,0.3)' : 'none';
  });

  // ─── REVEAL ON SCROLL ───
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('active'); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  // ─── COUNT-UP (Social Proof) ───
  let countDone = false;
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !countDone) {
        countDone = true;
        document.querySelectorAll('.stat-number').forEach(stat => {
          const target = parseInt(stat.dataset.target);
          const prefix = stat.dataset.prefix || '+';
          const suffix = stat.dataset.suffix || '';
          const start = performance.now();
          const dur = 2000;
          const anim = (now) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            stat.textContent = prefix + Math.floor(eased * target) + suffix;
            if (p < 1) requestAnimationFrame(anim); else stat.textContent = prefix + target + suffix;
          };
          requestAnimationFrame(anim);
        });
      }
    });
  }, { threshold: 0.3 });
  const sp = document.querySelector('.social-proof');
  if (sp) countObs.observe(sp);

  // ─── GRAPH BARS ANIMATION ───
  const graphObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const bars = e.target.querySelectorAll('.graph-bar');
        bars.forEach((bar, i) => {
          setTimeout(() => {
            bar.style.height = bar.dataset.height + '%';
          }, i * 150);
        });
        // Count-up for graph stats
        e.target.closest('.graph-section')?.querySelectorAll('.num').forEach(num => {
          const target = parseInt(num.dataset.count);
          const suffix = num.textContent.replace(/[0-9]/g, '');
          const start = performance.now();
          const anim = (now) => {
            const p = Math.min((now - start) / 2000, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            num.textContent = Math.floor(eased * target) + suffix;
            if (p < 1) requestAnimationFrame(anim);
          };
          requestAnimationFrame(anim);
        });
        graphObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  const gb = document.getElementById('graphBars');
  if (gb) graphObs.observe(gb);

  // ─── FAQ ACCORDION ───
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(o => {
        o.classList.remove('open');
        o.querySelector('.faq-answer').style.maxHeight = '0';
      });
      if (!isOpen) {
        item.classList.add('open');
        item.querySelector('.faq-answer').style.maxHeight = item.querySelector('.faq-answer').scrollHeight + 'px';
      }
    });
  });

  // ─── PHONE MASK ───
  const phoneInput = document.getElementById('wWhatsapp');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.length > 11) v = v.substring(0, 11);
      if (v.length > 6) v = `(${v.substring(0,2)}) ${v.substring(2,7)}-${v.substring(7)}`;
      else if (v.length > 2) v = `(${v.substring(0,2)}) ${v.substring(2)}`;
      else if (v.length > 0) v = `(${v}`;
      e.target.value = v;
    });
  }

  // ─── WIZARD FORM ───
  let currentStep = 1;
  const totalSteps = 6;
  const wizData = {};

  function updateWizardUI() {
    // Steps
    document.querySelectorAll('.wiz-step').forEach(s => s.classList.remove('active'));
    const activeStep = document.querySelector(`.wiz-step[data-step="${currentStep}"]`);
    if (activeStep) activeStep.classList.add('active');
    // Dots
    document.querySelectorAll('.wiz-dot').forEach(d => {
      const s = parseInt(d.dataset.s);
      d.classList.remove('active', 'done');
      if (s === currentStep) d.classList.add('active');
      else if (s < currentStep) d.classList.add('done');
    });
    // Progress bar
    const pct = Math.round((currentStep / totalSteps) * 100);
    const fill = document.getElementById('wizBarFill');
    const pctEl = document.getElementById('wizPct');
    const numEl = document.getElementById('wizStepNum');
    if (fill) fill.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '%';
    if (numEl) numEl.textContent = currentStep;
    // Name inserts
    const nome = document.getElementById('wNome')?.value || '';
    document.querySelectorAll('.wiz-name-insert').forEach(el => el.textContent = nome);
  }

  function shakeStep() {
    const s = document.querySelector(`.wiz-step[data-step="${currentStep}"]`);
    if (s) { s.classList.add('wiz-shake'); setTimeout(() => s.classList.remove('wiz-shake'), 500); }
  }

  function validateStep(step) {
    if (step === 1) return document.getElementById('wNome')?.value.trim().length > 0;
    if (step === 2) {
      const w = document.getElementById('wWhatsapp')?.value.trim();
      const e = document.getElementById('wEmail')?.value.trim();
      return w.length >= 10 && e.includes('@');
    }
    if (step === 3) return document.getElementById('wEmpresa')?.value.trim().length > 0;
    return true;
  }

  function collectData() {
    wizData.agency_id = '23a60792-84a5-4663-aca7-97c5285a9df1';
    wizData.nome = document.getElementById('wNome')?.value || '';
    wizData.whatsapp = document.getElementById('wWhatsapp')?.value || '';
    wizData.email = document.getElementById('wEmail')?.value || '';
    wizData.empresa = document.getElementById('wEmpresa')?.value || '';
    wizData.segmento = document.getElementById('wSegmento')?.value || '';
    wizData.cidade = document.getElementById('wCidade')?.value || '';
    wizData.tamanho_negocio = document.querySelector('#wTamanho .wiz-card-opt.selected')?.dataset.val || '';
    wizData.faturamento = document.querySelector('#wFaturamento .wiz-card-opt.selected')?.dataset.val || '';
    wizData.tem_instagram = document.getElementById('wInsta')?.checked || false;
    wizData.tem_site = document.getElementById('wSite')?.checked || false;
    wizData.investe_trafego = document.getElementById('wTrafego')?.checked || false;
    wizData.tem_equipe_vendas = document.getElementById('wEquipe')?.checked || false;
    wizData.usa_crm = document.getElementById('wCRM')?.checked || false;
    wizData.desafio = document.getElementById('wDesafio')?.value || '';
    wizData.origem = 'landing_page_foryoulab'; 
    wizData.identificador_webhook = 'Landing Page Oficial';
    wizData.timestamp = new Date().toISOString();
  }

  async function sendWebhook() {
    const urls = [
      'https://n8nwebhook.zoonar.com.br/webhook/8ac6deaa-e415-4622-a99e-38c1b13b1cb7',
      'https://iamszevlwgiirziejppp.supabase.co/functions/v1/capture-lead'
    ];

    for (const url of urls) {
      try {
        fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(wizData)
        }).catch(err => console.log('Webhook error (silent):', err));
      } catch (err) { console.log('Fetch error (silent):', err); }
    }
  }

  // Card option selection
  document.querySelectorAll('.wiz-cards-grid, .wiz-cards-row').forEach(grid => {
    grid.querySelectorAll('.wiz-card-opt').forEach(card => {
      card.addEventListener('click', () => {
        grid.querySelectorAll('.wiz-card-opt').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
      });
    });
  });

  // Next/Back buttons
  document.querySelectorAll('.wiz-next').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!validateStep(currentStep)) { shakeStep(); return; }
      if (currentStep === 5) { collectData(); sendWebhook(); }
      if (currentStep < totalSteps) { currentStep++; updateWizardUI(); }
      if (currentStep === 6) launchConfetti();
    });
  });
  document.querySelectorAll('.wiz-back').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStep > 1) { currentStep--; updateWizardUI(); }
    });
  });

  // ─── CONFETTI ───
  function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const pieces = [];
    for (let i = 0; i < 80; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: Math.random() * 8 + 4,
        h: Math.random() * 6 + 3,
        vx: (Math.random() - 0.5) * 3,
        vy: Math.random() * 3 + 2,
        color: Math.random() > 0.5 ? '#FFD600' : '#0A0A0A',
        rot: Math.random() * 360,
        rv: (Math.random() - 0.5) * 10
      });
    }
    let frame = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.rv;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 120) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    draw();
  }

  // ─── PARALLAX HERO ───
  const heroDiagram = document.getElementById('heroDiagram');
  if (heroDiagram && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const offset = Math.min(window.scrollY * 0.08, 30);
      heroDiagram.style.transform = `translateY(${offset}px)`;
    });
  }

  // ─── SMOOTH SCROLL ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const top = target.getBoundingClientRect().top + window.pageYOffset - 72;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
