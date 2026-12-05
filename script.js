document.documentElement.classList.add('js');

const observed = document.querySelectorAll('.reveal-on-scroll');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
observed.forEach((el) => observer.observe(el));

const form = document.querySelector('#consult-form');
const fields = document.querySelector('#form-fields');
const success = document.querySelector('#success');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  fields.hidden = true;
  success.hidden = false;
});
document.querySelector('#reset-form').addEventListener('click', () => {
  form.reset();
  fields.hidden = false;
  success.hidden = true;
});
