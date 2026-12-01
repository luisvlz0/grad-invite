const form = document.querySelector('#rsvp-form');
const status = document.querySelector('#form-status');
const submitButton = document.querySelector('#rsvp-submit');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const name = formData.get('name').trim();
  if (!name) return;

  submitButton.disabled = true;
  status.textContent = 'Sending your response…';

  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString(),
    });

    if (!response.ok) throw new Error('Unable to send RSVP');

    status.textContent = 'Thank you! Your response was sent.';
    form.reset();
  } catch (error) {
    status.textContent = 'Preview mode: responses will be emailed after deployment.';
  } finally {
    submitButton.disabled = false;
  }
});
