// 1. Mobile Hamburger Menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.innerHTML = isOpen ? '&#10005;' : '&#9776;';
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '&#9776;';
  });
});

// 2. Projects Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.getAttribute('data-filter');

    projectCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// 3. FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');

  button.addEventListener('click', () => {
    const isOpen = item.classList.contains('active');

    faqItems.forEach((other) => {
      other.classList.remove('active');
      const otherBtn = other.querySelector('.faq-question');
      if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      item.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
    }
  });
});

// 4. Contact Form Validation & Confirmation Message
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const firstName = document.getElementById('firstName');
  const lastName = document.getElementById('lastName');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  [firstName, lastName, email, message].forEach((field) => {
    field.classList.remove('error');
  });
  formMessage.className = 'form-message';

  let errors = [];

  if (!firstName.value.trim()) {
    firstName.classList.add('error');
    errors.push('First Name');
  }
  if (!lastName.value.trim()) {
    lastName.classList.add('error');
    errors.push('Last Name');
  }
  if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    email.classList.add('error');
    errors.push('valid Email Address');
  }
  if (!message.value.trim()) {
    message.classList.add('error');
    errors.push('Message');
  }

  if (errors.length > 0) {
    formMessage.textContent = 'Please fill in: ' + errors.join(', ') + '.';
    formMessage.classList.add('error-msg');
    return;
  }

  formMessage.textContent = `Shukriya ${firstName.value.trim()}! Aap ka message receive ho gaya hai. Hamari team jald rabta karegi.`;
  formMessage.classList.add('success');
  contactForm.reset();
});
