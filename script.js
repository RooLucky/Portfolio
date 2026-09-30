/*
 * My Portfolio — Alro John Tolentino Mercado
 * Add your real email below to enable contact email drafts.
 * An email app is required; this static site never sends or stores messages.
 */
const CONTACT_EMAIL = '';

document.documentElement.classList.add('js');

// Mobile navigation stays available when JavaScript is disabled.
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
}
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', isOpen);
});
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(min-width: 581px)').addEventListener('change', closeMenu);

// Indicate the section currently being read.
if ('IntersectionObserver' in window) {
  const navLinks = [...navigation.querySelectorAll('a')];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
}

// Native dialog supports focus management, keyboard navigation, and Escape.
const projectDialog = document.querySelector('#project-dialog');
const projectButton = document.querySelector('[data-open-project]');
projectButton.addEventListener('click', () => {
  projectDialog.showModal();
  document.body.classList.add('dialog-open');
});
projectDialog.querySelectorAll('.dialog-close, .dialog-done').forEach((button) => {
  button.addEventListener('click', () => projectDialog.close());
});
projectDialog.addEventListener('click', (event) => {
  if (event.target !== projectDialog) return;
  const bounds = projectDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) projectDialog.close();
});
projectDialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  projectButton.focus({ preventScroll: true });
});

// Browser validation runs first; reject whitespace-only names and messages too.
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
// Keep the demo from submitting personal data if JavaScript is unavailable.
contactForm.querySelector('[type="submit"]').disabled = false;
const contactEmailConfigured = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT_EMAIL.trim());
if (contactEmailConfigured) {
  document.querySelector('#form-note').textContent = 'Opens your email app. Review and send your message there.';
}
contactForm.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
  formStatus.textContent = '';
});
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const nameField = contactForm.elements.namedItem('name');
  const messageField = contactForm.elements.namedItem('message');
  for (const field of [nameField, messageField]) {
    if (!field.value.trim()) {
      field.setCustomValidity('Please enter more than spaces.');
      field.reportValidity();
      return;
    }
  }
  if (!contactEmailConfigured) {
    formStatus.textContent = 'This form is a preview. Your message hasn’t been sent or saved. Contact details will be added soon.';
    return;
  }
  const name = nameField.value.trim();
  const email = contactForm.elements.namedItem('email').value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${messageField.value.trim()}`);
  window.location.href = `mailto:${CONTACT_EMAIL.trim()}?subject=${subject}&body=${body}`;
  formStatus.textContent = 'Your email app has been requested. Please review and send the draft there. Nothing has been sent by this website.';
});

document.querySelector('#year').textContent = new Date().getFullYear();
