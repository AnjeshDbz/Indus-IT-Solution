
  // ── NAVIGATION ──
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 30);
  });

  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('open');
  });

  function closeMobile() {
    document.getElementById('mobileMenu').classList.remove('open');
  }

  function showPage(page) {
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    document.getElementById(page + '-page').classList.add('active');
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    const navEl = document.getElementById('nav-' + page);
    if (navEl) navEl.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    initReveal();
  }

  // ── SCROLL REVEAL ──
  function initReveal() {
    setTimeout(() => {
      const reveals = document.querySelectorAll('.page-section.active .reveal');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      }, { threshold: 0.12 });
      reveals.forEach(r => { r.classList.remove('visible'); observer.observe(r); });
    }, 100);
  }
  initReveal();

  // ── FAQ ──
  function toggleFaq(el) {
    const item = el.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  }

  // ── BOOKING FORM ──
  function updateFileName(input) {
    const name = input.files[0]?.name || '';
    document.getElementById('fileName').textContent = name ? '📎 ' + name : '';
  }

  function submitBooking() {
    const name = document.getElementById('f-name').value.trim();
    const phone = document.getElementById('f-phone').value.trim();
    const problem = document.getElementById('f-problem').value.trim();
    if (!name || !phone || !problem) {
      alert('Please fill in Name, Phone, and Problem Description.');
      return;
    }
    document.getElementById('bookingForm').style.display = 'none';
    document.getElementById('successMsg').classList.add('show');
  }

  function submitContact() {
    const name = document.getElementById('c-name').value.trim();
    const msg = document.getElementById('c-msg').value.trim();
    if (!name || !msg) { alert('Please fill in your name and message.'); return; }
    document.getElementById('contactSuccess').classList.add('show');
  }
