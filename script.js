// ===== NAVBAR: тень при скролле + scroll-spy =====
const navbar = document.querySelector('.navbar');
const spyLinks = document.querySelectorAll('.nav-link[data-spy]');
function onScroll() {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20);
  if (spyLinks.length) {
    const y = window.scrollY + 130;
    let current = 'home';
    document.querySelectorAll('[data-spy-target]').forEach(sec => {
      if (sec.offsetTop <= y) current = sec.getAttribute('data-spy-target');
    });
    spyLinks.forEach(l => l.classList.toggle('active', l.dataset.spy === current));
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== NAVBAR: мобильное меню =====
const burger = document.querySelector('.nav-burger');
const navLinks = document.querySelector('.nav-links');
if (burger && navLinks) {
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open')));
}

// ===== Плавный скролл к секции =====
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

// ===== Анимация появления при скролле =====
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
}

// ===== ИГРОВОЙ ЛАУНЧЕР (только на games.html) =====
const gameModal = document.getElementById('gameModal');
const gameFrame = document.getElementById('gameFrame');
const modalTitle = document.getElementById('modalGameTitle');
function openGame(url, title) {
  if (!gameModal) return;
  modalTitle.textContent = title;
  gameFrame.src = url;
  gameModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeGame() {
  if (!gameModal) return;
  gameModal.classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => { gameFrame.src = ''; }, 300);
}
if (gameModal) {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && gameModal.classList.contains('active')) closeGame();
  });
  gameModal.addEventListener('click', e => { if (e.target === gameModal) closeGame(); });
}

// ===== ФОРМА Web3Forms (только на index.html) =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const btnSpan = btn.querySelector('span');
    const hint = document.getElementById('formHint');
    const originalText = btnSpan.textContent;
    btn.disabled = true; btnSpan.textContent = '⏳ Отправка...';
    hint.textContent = 'Секунду, отправляю...'; hint.style.color = '#8b8fa3';
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: new FormData(contactForm) });
      const result = await response.json();
      if (result.success) {
        hint.textContent = '✅ Сообщение отправлено! Отвечу в течение дня.'; hint.style.color = '#4ade80';
        contactForm.reset();
      } else {
        hint.textContent = '❌ Ошибка: ' + (result.message || 'попробуйте позже'); hint.style.color = '#ff6b6b';
      }
    } catch (err) {
      hint.textContent = '❌ Не удалось отправить. Напишите на ecl1pse.dev@mail.ru'; hint.style.color = '#ff6b6b';
    }
    btn.disabled = false; btnSpan.textContent = originalText;
  });
}
