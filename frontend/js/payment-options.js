const paymentOptions = [
  ['UPI', 'UPI apps', 'Provider integration ready'],
  ['Credit / debit card', 'Credit or debit card', 'Provider integration ready'],
  ['Net banking', 'Net banking', 'Provider integration ready'],
  ['Cash on delivery', 'Cash on delivery', '']
];
const observer = new MutationObserver(() => {
  const select = document.querySelector('select[name="paymentMethod"]');
  if (!select || select.dataset.enhanced) return;
  select.innerHTML = paymentOptions.map(([value, label, note]) => `<option value="${value}">${label}${note ? ` (${note})` : ''}</option>`).join('');
  select.dataset.enhanced = 'true';
  const form = select.form;
  if (!form || form.querySelector('[data-location]')) return;
  const locationButton = document.createElement('button');
  locationButton.type = 'button';
  locationButton.className = 'button secondary';
  locationButton.dataset.location = 'true';
  locationButton.textContent = 'Use my current location';
  form.insertBefore(locationButton, select.parentElement || select);
  locationButton.addEventListener('click', () => navigator.geolocation.getCurrentPosition(position => {
    let location = form.querySelector('[name="location"]');
    if (!location) { location = document.createElement('input'); location.type = 'hidden'; location.name = 'location'; form.append(location); }
    location.value = `${position.coords.latitude},${position.coords.longitude}`;
    const address = form.querySelector('textarea[name="address"]');
    if (address) address.value = `${address.value}\nDelivery coordinates: ${location.value}`;
    locationButton.textContent = 'Location added';
  }, () => { locationButton.textContent = 'Location permission unavailable'; }));
});
observer.observe(document.querySelector('#app'), { childList: true, subtree: true });
