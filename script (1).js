// Portrait multi-source fallback chain (shoeb.png -> shoeb.jpg -> image_289162.jpg -> placeholder)
const portraitCandidates = ['shoeb.png', 'shoeb.jpg', 'image_289162.jpg', 'shoeb_2.png'];
let heroFallbackStep = 0;
let avatarFallbackStep = 0;

function handlePortraitFallback(img) {
  heroFallbackStep++;
  if (heroFallbackStep < portraitCandidates.length) {
    img.src = portraitCandidates[heroFallbackStep];
  } else {
    img.onerror = null;
    img.src = 'https://placehold.co/800x900/999D9E/FFFFFF?text=Shoeb+Sayyed';
  }
}

function handleAvatarFallback(img) {
  avatarFallbackStep++;
  if (avatarFallbackStep < portraitCandidates.length) {
    img.src = portraitCandidates[avatarFallbackStep];
  } else {
    img.onerror = null;
    img.src = 'https://placehold.co/160x160/999D9E/FFFFFF?text=SS';
  }
}

// Apply uploaded or dropped photo immediately to both Hero & Footer Avatar in monochrome
function applyCustomPortrait(dataUrl) {
  const heroImg = document.getElementById('hero-portrait');
  const footerImg = document.getElementById('footer-avatar');
  if (heroImg) {
    heroImg.src = dataUrl;
    heroImg.classList.add('custom-uploaded');
  }
  if (footerImg) {
    footerImg.src = dataUrl;
    footerImg.classList.remove('scale-[1.85]');
  }
  showToast('Portrait updated in studio monochrome');
}

function handlePhotoFileSelect(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => applyCustomPortrait(e.target.result);
  reader.readAsDataURL(file);
}

function handleHeroDragOver(event) {
  event.preventDefault();
  document.getElementById('drop-overlay').classList.remove('hidden');
}

function handleHeroDragLeave(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    document.getElementById('drop-overlay').classList.add('hidden');
  }
}

function handleHeroDrop(event) {
  event.preventDefault();
  document.getElementById('drop-overlay').classList.add('hidden');
  const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) {
    const reader = new FileReader();
    reader.onload = (e) => applyCustomPortrait(e.target.result);
    reader.readAsDataURL(file);
  }
}

// Toast notification helper
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  const text = document.getElementById('toast-text');
  text.textContent = msg;
  toast.classList.remove('opacity-0', '-translate-y-2');
  toast.classList.add('opacity-100', 'translate-y-0');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', '-translate-y-2');
    toast.classList.remove('opacity-100', 'translate-y-0');
  }, 2500);
}

// One-click clipboard copy
function copyValue(value, label) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(value).then(() => {
      showToast(label || 'Copied to clipboard');
    }).catch(() => fallbackCopy(value, label));
  } else {
    fallbackCopy(value, label);
  }
}

function fallbackCopy(value, label) {
  try {
    const el = document.createElement('textarea');
    el.value = value;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast(label || 'Copied to clipboard');
  } catch (e) {
    showToast('Unable to copy automatically');
  }
}

// Live local IST clock (Asia/Kolkata)
function updateISTClock() {
  const clockEl = document.getElementById('ist-clock');
  if (!clockEl) return;
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
    clockEl.textContent = `${formatter.format(now)} IST · Asia/Kolkata`;
  } catch (e) {
    clockEl.textContent = 'Asia/Kolkata (IST)';
  }
}
updateISTClock();
setInterval(updateISTClock, 1000);

// Active section highlight in floating bottom pill dock
const sections = document.querySelectorAll('header[id], section[id], footer[id]');
const dockItems = document.querySelectorAll('.dock-item');

window.addEventListener('scroll', () => {
  let currentId = 'home';
  const scrollPos = window.scrollY + window.innerHeight * 0.38;

  sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop) {
      currentId = sec.getAttribute('id');
    }
  });

  dockItems.forEach(item => {
    if (item.dataset.nav === currentId) {
      item.classList.add('bg-[#33353A]', 'text-white');
      item.classList.remove('text-white/75');
    } else {
      item.classList.remove('bg-[#33353A]', 'text-white');
      item.classList.add('text-white/75');
    }
  });
}, { passive: true });

// Subtle IntersectionObserver entrance animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-block').forEach(el => observer.observe(el));

// Interactive category filter for Technical Capabilities
function filterCapabilities(group, btn) {
  document.querySelectorAll('.cap-btn').forEach(b => {
    b.classList.remove('bg-[#1C1D20]', 'text-white');
    b.classList.add('bg-white', 'border', 'border-[#E4E5E7]', 'text-[#1C1D20]');
  });
  btn.classList.remove('bg-white', 'border', 'border-[#E4E5E7]', 'text-[#1C1D20]');
  btn.classList.add('bg-[#1C1D20]', 'text-white');

  document.querySelectorAll('.cap-row').forEach(row => {
    row.style.display = (group === 'all' || row.dataset.group === group) ? 'flex' : 'none';
  });
}

// Interactive Python + Nmap Automated Network Scanning Tool Simulation
let currentScanMode = '-sV';
let scanRunning = false;

function selectScanMode(btn) {
  if (scanRunning) return;
  document.querySelectorAll('.mode-btn').forEach(b => {
    b.classList.remove('bg-[#1C1D20]', 'text-white', 'border-[#1C1D20]');
    b.classList.add('bg-[#FAFAFA]', 'text-[#1C1D20]', 'border-[#E4E5E7]');
  });
  btn.classList.remove('bg-[#FAFAFA]', 'text-[#1C1D20]', 'border-[#E4E5E7]');
  btn.classList.add('bg-[#1C1D20]', 'text-white', 'border-[#1C1D20]');
  currentScanMode = btn.dataset.mode;
  updateCommandPreview();
}

function updateCommandPreview() {
  if (scanRunning) return;
  const target = document.getElementById('target-select').value;
  document.getElementById('terminal-title').textContent = `shoeb@kali:~/auto-recon — target: ${target}`;
  clearReconConsole();
}

function clearReconConsole() {
  if (scanRunning) return;
  const target = document.getElementById('target-select').value;
  const box = document.getElementById('recon-console');
  box.innerHTML = `
    <div class="text-white/45"># Automated Network Scanning &amp; Reconnaissance Tool (Python + Nmap)</div>
    <div><span class="text-white font-medium">shoeb@kali</span>:<span class="text-white/60">~/auto-recon</span>$ python3 scanner.py -t ${target} ${currentScanMode} --report json,md</div>
    <div class="text-white/55">[*] Ready. Click <span class="text-white underline">"Run Recon Scan"</span> to stream live reconnaissance &amp; structured reporting.</div>
  `;
}

function runReconDemo() {
  if (scanRunning) return;
  scanRunning = true;

  const target = document.getElementById('target-select').value;
  const label = document.getElementById('run-recon-label');
  const box = document.getElementById('recon-console');
  label.textContent = `Scanning ${target}...`;

  box.innerHTML = `
    <div><span class="text-white font-medium">shoeb@kali</span>:<span class="text-white/60">~/auto-recon</span>$ python3 scanner.py -t ${target} ${currentScanMode} --report json,md</div>
  `;

  const modeLine = currentScanMode === '--script=vuln'
    ? `<div class="text-white">[!] NSE Vuln Check: CVE-2021-41773 / outdated service banner flagged for review.</div>`
    : currentScanMode === '-p-'
    ? `<div class="text-white/90">8080/tcp   open     http-proxy Apache Tomcat/9.0.65 (Full 65,535 port sweep complete)</div>`
    : `<div class="text-white/90">443/tcp    open     https      nginx 1.18.0 (TLSv1.3)</div>`;

  const logs = [
    { t: 260, line: `<div class="text-white/60">[+] Initializing python-nmap orchestrator (${currentScanMode})...</div>` },
    { t: 650, line: `<div class="text-white">[+] Host discovery complete: ${target} is UP (latency 0.013s)</div>` },
    { t: 1020, line: `<div class="text-white/35">--------------------------------------------------------------------</div>` },
    { t: 1180, line: `<div class="text-white font-medium">PORT       STATE    SERVICE    VERSION</div>` },
    { t: 1400, line: `<div class="text-white/90">22/tcp     open     ssh        OpenSSH 8.9p1 Ubuntu</div>` },
    { t: 1620, line: `<div class="text-white/90">80/tcp     open     http       nginx 1.18.0</div>` },
    { t: 1850, line: modeLine },
    { t: 2100, line: `<div class="text-white/35">--------------------------------------------------------------------</div>` },
    { t: 2450, line: `<div class="text-white/80">[+] Parsing XML stream into structured vulnerability report...</div>` },
    { t: 2850, line: `<div class="text-white">[✓] Exported: <span class="underline">reports/${target.replace('/', '_')}_recon.json</span> &amp; <span class="underline">.md</span></div>` }
  ];

  logs.forEach((entry, idx) => {
    setTimeout(() => {
      box.insertAdjacentHTML('beforeend', entry.line);
      box.scrollTop = box.scrollHeight;
      if (idx === logs.length - 1) {
        scanRunning = false;
        label.textContent = 'Run Recon Scan';
      }
    }, entry.t);
  });
}
