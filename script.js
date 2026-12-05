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

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzlBA_MQqVx4TLHAYIk9iwBJJAwtik62XS9iX1HMBjNt1-pLX-gvOFPojch3_ZvrRQb/exec';

const form = document.querySelector('#consult-form');
const fields = document.querySelector('#form-fields');
const success = document.querySelector('#success');
const submitBtn = form.querySelector('.submit');
const defaultSubmitHtml = submitBtn.innerHTML;

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = '접수 중입니다...';

  try {
    const body = new URLSearchParams(new FormData(form));
    await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      body,
    });
    fields.hidden = true;
    success.hidden = false;
  } catch (error) {
    alert('일시적인 네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = defaultSubmitHtml;
  }
});

document.querySelector('#reset-form').addEventListener('click', () => {
  form.reset();
  fields.hidden = false;
  success.hidden = true;
});
