const form = document.getElementById('payment-form');
const status = document.getElementById('status');

form.addEventListener('submit', async event => {
  event.preventDefault();
  status.textContent = 'Processing payment...';

  const amount = parseFloat(document.getElementById('amount').value);
  const reference = document.getElementById('reference').value;

  try {
    const response = await fetch('../api/payment.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, reference })
    });

    const result = await response.json();

    if (response.ok) {
      status.textContent = `Payment requested: ${result.message}`;
    } else {
      status.textContent = `Error: ${result.error || 'Unable to process payment'}`;
    }
  } catch (error) {
    status.textContent = `Network error: ${error.message}`;
  }
});
