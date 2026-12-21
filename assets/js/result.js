(function () {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Display a reference only when Cashfree includes a recognised reference parameter.
  // A browser redirect is not used as proof for the public fundraising counter.
  const params = new URLSearchParams(window.location.search);
  const reference = params.get('order_id') || params.get('cf_payment_id') || params.get('payment_id') || params.get('reference_id');
  const box = document.getElementById('reference-box');
  const value = document.getElementById('payment-reference');
  if (reference && box && value) {
    value.textContent = reference.slice(0, 120);
    box.hidden = false;
  }
})(); 
