(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('#main-nav');

  if (menuButton && mainNav) {
    menuButton.addEventListener('click', () => {
      const expanded = mainNav.classList.toggle('show');
      menuButton.setAttribute('aria-expanded', String(expanded));
      menuButton.setAttribute('aria-label', expanded ? 'Close menu' : 'Open menu');
    });
    mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      mainNav.classList.remove('show');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    }));
    document.addEventListener('click', (event) => {
      if (!mainNav.contains(event.target) && !menuButton.contains(event.target)) {
        mainNav.classList.remove('show');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  document.querySelectorAll('.accordion-button').forEach((button) => {
    button.addEventListener('click', () => {
      const panel = button.closest('.accordion-item').querySelector('.accordion-collapse');
      const willOpen = !panel.classList.contains('show');
      document.querySelectorAll('.accordion-item').forEach((item) => {
        item.querySelector('.accordion-button').classList.add('collapsed');
        item.querySelector('.accordion-button').setAttribute('aria-expanded', 'false');
        item.querySelector('.accordion-collapse').classList.remove('show');
      });
      if (willOpen) {
        button.classList.remove('collapsed');
        button.setAttribute('aria-expanded', 'true');
        panel.classList.add('show');
      }
    });
  });

  const form = document.querySelector('#quoteForm');
  if (form) form.addEventListener('submit', (event) => {
    event.preventDefault();
    const feedback = document.querySelector('#formFeedback');
    if (feedback) {
      feedback.textContent = 'Your request is ready. Connect this form to the client’s preferred phone or email service to send it.';
    }
  });

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
