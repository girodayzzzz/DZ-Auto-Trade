(() => {
  const form = document.querySelector('form[data-formspree-form="vehicle-sale"]');
  if (!form) return;
  const email = form.querySelector('#email');
  const phone = form.querySelector('#phone');
  const year = form.querySelector('#year');
  const help = form.querySelector('#sale-contact-help');
  if (help) help.textContent = 'Vpišite e-poštni naslov ali telefonsko številko.';

  // Keep the native email requirement as a fallback without JavaScript.
  function validateContact() {
    const number = phone.value.trim();
    const digits = number.replace(/\D/g, '');
    const validPhone = /^\+?[\d\s()./-]+$/.test(number) && digits.length >= 7 && digits.length <= 15;
    phone.setCustomValidity(number && !validPhone ? 'Preverite telefonsko številko ali jo izbrišite.' : '');
    email.required = !validPhone;
    email.setCustomValidity(!validPhone && !email.value ? 'Vnesite e-poštni naslov ali telefonsko številko.' : '');
  }

  function refresh() {
    if (year) year.max = String(new Date().getFullYear());
    validateContact();
  }

  for (const field of [email, phone]) {
    field.addEventListener('input', validateContact);
    field.addEventListener('change', validateContact);
  }
  form.addEventListener('reset', () => queueMicrotask(refresh));
  window.addEventListener('pageshow', refresh);
  refresh();
})();
