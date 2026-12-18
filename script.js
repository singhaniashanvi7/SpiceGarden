const form = document.getElementById('bookingForm');

if (form) {
  const dateInput = document.getElementById('date');
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split('T')[0];
  dateInput.min = localToday;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('visitorName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const guests = document.getElementById('guests').value;
    const date = dateInput.value;
    const time = document.getElementById('time').value;
    const message = document.getElementById('formMessage');

    if (!name || !phone || !email || !guests || !date || !time) {
      message.textContent = 'Please complete all required fields.';
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      message.textContent = 'Please enter a valid 10-digit Indian mobile number.';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      message.textContent = 'Please enter a valid email address.';
      return;
    }
    if (date < localToday) {
      message.textContent = 'Please choose today or a future date.';
      return;
    }

    message.textContent = `Thank you, ${name}! Your table enquiry has been recorded for ${guests} guest(s). This is a demo; no booking has been sent.`;
    form.reset();
    dateInput.min = localToday;
  });
}
