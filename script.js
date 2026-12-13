// PRIMEWAVE MEDIA - WEBSITE FUNCTIONALITY

// Mobile navigation
const menu = document.querySelector('.menu');
const nav = document.querySelector('.header nav');

if (menu && nav) {
  menu.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute(
      'aria-label',
      isOpen ? 'Close menu' : 'Open menu'
    );
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open menu');
    });
  });
}

// Automatic copyright year
const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}

// The enquiry form submits natively to Netlify Forms.
// Keep its default submission; do not intercept it with a mailto link.
