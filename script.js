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
    });
  });
}

// Automatic copyright year
const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}

// Enquiry form
const form = document.querySelector('#contact-form');

if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const name = document.querySelector('#name').value.trim();
    const company = document.querySelector('#company').value.trim();
    const topic = document.querySelector('#topic').value;
    const message = document.querySelector('#message').value.trim();

    const subject = encodeURIComponent(
      `PrimeWave Enquiry - ${topic}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEnquiry: ${topic}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:Neoojade@gmail.com?subject=${subject}&body=${body}`;
  });
}