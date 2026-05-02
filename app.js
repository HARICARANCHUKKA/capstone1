// ============================================================
// QuantumVault — Shared JavaScript
// ============================================================

// ── Particle Canvas ──────────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(6,182,212,${p.alpha})`;
      ctx.fill();
    });

    // draw lines between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(6,182,212,${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ── Toggle switch ─────────────────────────────────────────────
document.querySelectorAll('.toggle').forEach(t => {
  t.addEventListener('click', () => t.classList.toggle('on'));
});

// ── Password strength ─────────────────────────────────────────
const pwInput = document.getElementById('password');
const strengthFill = document.querySelector('.strength-fill');
if (pwInput && strengthFill) {
  pwInput.addEventListener('input', () => {
    const v = pwInput.value;
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/[0-9]/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    const pct = [0, 25, 50, 75, 100][score];
    const colors = ['', '#ef4444', '#f59e0b', '#06b6d4', '#10b981'];
    strengthFill.style.width = pct + '%';
    strengthFill.style.background = colors[score] || '#ef4444';
  });
}

// ── Upload drag and drop ──────────────────────────────────────
const uploadZone = document.querySelector('.upload-zone');
if (uploadZone) {
  uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.classList.add('drag-over'); });
  uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag-over'));
  uploadZone.addEventListener('drop', e => {
    e.preventDefault();
    uploadZone.classList.remove('drag-over');
    const files = e.dataTransfer.files;
    if (files.length) handleFileSelect(files[0]);
  });
  const fileInput = uploadZone.querySelector('input[type="file"]');
  if (fileInput) fileInput.addEventListener('change', e => { if (e.target.files.length) handleFileSelect(e.target.files[0]); });
}

function handleFileSelect(file) {
  const nameEl = document.getElementById('selected-file-name');
  const sizeEl = document.getElementById('selected-file-size');
  const previewEl = document.getElementById('file-preview');
  if (nameEl) nameEl.textContent = file.name;
  if (sizeEl) sizeEl.textContent = formatSize(file.size);
  if (previewEl) previewEl.style.display = 'flex';
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

// ── Simulate upload progress ──────────────────────────────────
const uploadBtn = document.getElementById('upload-btn');
const progressWrap = document.getElementById('progress-wrap');
const progressFill = document.getElementById('progress-fill');
const progressPct = document.getElementById('progress-pct');
if (uploadBtn) {
  uploadBtn.addEventListener('click', () => {
    if (!document.getElementById('selected-file-name')?.textContent) {
      alert('Please select a file first.'); return;
    }
    if (progressWrap) progressWrap.style.display = 'block';
    let pct = 0;
    const iv = setInterval(() => {
      pct += Math.random() * 12;
      if (pct >= 100) { pct = 100; clearInterval(iv); showUploadSuccess(); }
      if (progressFill) progressFill.style.width = pct + '%';
      if (progressPct) progressPct.textContent = Math.round(pct) + '%';
    }, 200);
  });
}

function showUploadSuccess() {
  const successEl = document.getElementById('upload-success');
  if (successEl) successEl.style.display = 'flex';
}

// ── Simulate verification ─────────────────────────────────────
const verifyBtn = document.getElementById('verify-btn');
if (verifyBtn) {
  verifyBtn.addEventListener('click', () => {
    const resultEl = document.getElementById('verify-result');
    if (!resultEl) return;
    resultEl.style.display = 'none';
    verifyBtn.textContent = 'Verifying...';
    verifyBtn.disabled = true;
    setTimeout(() => {
      verifyBtn.textContent = 'Verify File';
      verifyBtn.disabled = false;
      resultEl.style.display = 'flex';
    }, 2000);
  });
}

// ── Active nav link ───────────────────────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.sidebar-nav a, .nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage) link.classList.add('active');
});


// ── Presentation visuals and large-window showcases ─────────
(function injectPresentationShowcases() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const pageMeta = {
    'dashboard.html': {title:'Control your secure vault from one large presentation dashboard', text:'Show total files, integrity status, signatures, and cloud activity in a clean screen that looks strong during demos and GitHub previews.', image:'assets/hero-visual.svg'},
    'upload.html': {title:'Large drag-and-drop upload page with live progress visuals', text:'Present file selection, encryption, post-quantum signing, and upload success inside a polished interface built for wide screens.', image:'assets/workflow-visual.svg'},
    'verify.html': {title:'Integrity verification flow with a visual trust report', text:'Highlight file authenticity, SHA-256 checks, signature validation, and tamper detection in one attractive layout.', image:'assets/security-visual.svg'},
    'my-files.html': {title:'File library made clean, modern, and easy to present', text:'Your stored documents, filters, and protection status sit inside a premium workspace that feels product-ready.', image:'assets/hero-visual.svg'},
    'profile.html': {title:'Professional profile page with a polished account overview', text:'Present owner details, security level, and storage usage in a rich card-based design that connects with the full product.', image:'assets/security-visual.svg'},
    'settings.html': {title:'Settings panels that look premium instead of plain', text:'Toggle security options, notification preferences, and access controls inside a futuristic enterprise-style screen.', image:'assets/workflow-visual.svg'},
    'signatures.html': {title:'Digital signatures page with a stronger quantum-security story', text:'Showcase CRYSTALS-Dilithium signing and verification in a visual layout that instantly explains the security value.', image:'assets/security-visual.svg'},
    'audit-log.html': {title:'Audit trail with executive-style activity windows', text:'Perfect for presentations: clear timelines, event cards, and security actions in a clean large-format workspace.', image:'assets/workflow-visual.svg'},
    'aws-services.html': {title:'Cloud services overview with AWS-focused visuals', text:'Explain your storage and security pipeline through a bigger, cleaner UI that makes the backend story easier to present.', image:'assets/cloud-visual.svg'},
    'features.html': {title:'Features page with a big product-story layout', text:'Turn technical capabilities into a smooth product pitch with sections that feel modern, visual, and connected.', image:'assets/workflow-visual.svg'},
    'about.html': {title:'About page that feels like a real startup showcase', text:'Present the project mission, architecture, and benefits using a sleek, high-impact layout for judges or recruiters.', image:'assets/cloud-visual.svg'}
  };

  function windowFrame(imgSrc, chip) {
    return `
      <div class="window-bar">
        <div class="window-dots"><span></span><span></span><span></span></div>
        <div class="window-chip">${chip}</div>
      </div>
      <img class="window-image" src="${imgSrc}" alt="QuantumVault visual" />`;
  }

  const hero = document.querySelector('.hero');
  if (hero && !hero.querySelector('.hero-visual-wrap')) {
    const wrap = document.createElement('div');
    wrap.className = 'hero-visual-wrap fade-up';
    wrap.innerHTML = `<div class="hero-visual-window">${windowFrame('assets/hero-visual.svg', 'Product preview')}</div>`;
    hero.appendChild(wrap);
  }

  const authLeft = document.querySelector('.auth-left');
  if (authLeft && !authLeft.querySelector('.auth-visual-wrap')) {
    const wrap = document.createElement('div');
    wrap.className = 'auth-visual-wrap';
    wrap.innerHTML = `<div class="auth-visual-window">${windowFrame('assets/security-visual.svg', 'Security preview')}</div>`;
    authLeft.appendChild(wrap);
  }

  const main = document.querySelector('.main-content');
  const meta = pageMeta[page];
  if (main && meta && !main.querySelector('.page-showcase')) {
    const showcase = document.createElement('section');
    showcase.className = 'page-showcase fade-up';
    showcase.innerHTML = `
      <div class="page-showcase-inner">
        <div class="page-showcase-copy">
          <div class="page-showcase-kicker">QuantumVault presentation layout</div>
          <h2>${meta.title}</h2>
          <p>${meta.text}</p>
          <div class="page-showcase-actions">
            <a class="showcase-link" href="dashboard.html">Dashboard</a>
            <a class="showcase-link" href="upload.html">Upload</a>
            <a class="showcase-link" href="verify.html">Verify</a>
            <a class="showcase-link" href="my-files.html">My Files</a>
            <a class="showcase-link" href="billing.html">Billing</a>
            
          </div>
        </div>
        <div class="page-showcase-media">
          <div class="hero-visual-window">${windowFrame(meta.image, 'Wide screen preview')}</div>
        </div>
      </div>`;
    const header = main.querySelector('.page-header');
    if (header) header.insertAdjacentElement('afterend', showcase);
    else main.prepend(showcase);
  }
})();
