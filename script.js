const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const sections = document.querySelectorAll('.section');
const yearEl = document.getElementById('year');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => navLinks.classList.remove('active'))
);

const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }),
  { threshold: 0.2 }
);

sections.forEach((section) => {
  section.classList.add('reveal');
  observer.observe(section);
});

yearEl.textContent = new Date().getFullYear();

