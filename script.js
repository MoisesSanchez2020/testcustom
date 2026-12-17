const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('quoteForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const value = key => String(form.get(key) || '').trim();
  const subject = `Scaffolding quote request — ${value('company') || value('name')}`;
  const body = `Name: ${value('name')}\nCompany: ${value('company')}\nEmail: ${value('email')}\nPhone: ${value('phone')}\nService: ${value('service')}\n\nProject details:\n${value('details')}`;
  window.location.href = `mailto:info@customscaffolding.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
