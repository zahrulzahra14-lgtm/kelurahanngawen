// ===== WELCOME POPUP (hanya index.html) =====
  const popup    = document.getElementById('welcome-popup');
  const closeBtn = document.getElementById('welcome-close');
  if (popup && closeBtn) {
    setTimeout(() => popup.classList.add('show'), 500);
    closeBtn.addEventListener('click', () => {
      popup.classList.remove('show');
      setTimeout(() => popup.style.display = 'none', 400);
    });
  }

// Tombol masuk
const enterBtn = document.getElementById("enter-site");

if (enterBtn) {
    enterBtn.addEventListener("click", () => {

        localStorage.setItem("sudahMasuk", "true");

        const welcome = document.getElementById("welcome-screen");

        welcome.style.opacity = "0";
        setTimeout(() => {
            welcome.style.display = "none";

            const content = document.getElementById("main-content");

            if (content) {
                content.style.display = "block";
            }

        }, 500);

    });
}

const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function(e){
        e.preventDefault();

        const tujuan = this.href;

        document.getElementById("loading-screen").style.display = "flex";

        setTimeout(() => {
            window.location.href = tujuan;
        }, 1500);
    });
});

// Active nav link
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // Hamburger
  const ham = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (ham && links) {
    ham.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  // Logo upload
  const logoInput = document.getElementById('logoInput');
  const logoImg = document.getElementById('logoImg');
  const logoText = document.getElementById('logoText');
  if (logoInput) {
    // Restore saved logo
    const saved = localStorage.getItem('desa_logo');
    if (saved && logoImg) {
      logoImg.src = saved;
      logoImg.style.display = 'block';
      if (logoText) logoText.style.display = 'none';
    }
    logoInput.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        localStorage.setItem('desa_logo', ev.target.result);
        if (logoImg) { logoImg.src = ev.target.result; logoImg.style.display = 'block'; }
        if (logoText) logoText.style.display = 'none';
      };
      reader.readAsDataURL(file);
    });
  }

  // Scroll reveal
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = 'translateY(0)'; } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.card, .dl-item, .gallery-item, .vm-card').forEach(el => {
    el.style.opacity = 0; el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    obs.observe(el);
  });
});