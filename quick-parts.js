/* Home inquiry: VIN is optional, but the vehicle must be identifiable. */
(() => {
  const form = document.querySelector('[data-quick-parts-form]');
  if (!form) return;
  const vin = form.querySelector('#quick-vin');
  const vehicle = form.querySelector('#quick-vehicle');
  const label = form.querySelector('[data-quick-vehicle-label]');
  if (!vin || !vehicle || !label) return;

  const syncVehicleRequirement = () => {
    vin.value = vin.value.toUpperCase();
    const hasValidVin = /^[A-HJ-NPR-Z0-9]{17}$/.test(vin.value);
    vehicle.required = !hasValidVin;
    label.textContent = hasValidVin ? '(neobvezno)' : '(če nimate VIN)';
    vehicle.setCustomValidity(!hasValidVin && !vehicle.value.trim() ? 'Vnesite podatke vozila ali veljavno VIN številko.' : '');
  };

  vin.addEventListener('input', syncVehicleRequirement);
  vin.addEventListener('change', syncVehicleRequirement);
  vehicle.addEventListener('input', syncVehicleRequirement);
  // Reset is dispatched before values are cleared; restore the initial HTML rule.
  form.addEventListener('reset', () => {
    vehicle.required = true;
    vehicle.setCustomValidity('');
    label.textContent = '(če nimate VIN)';
  });
  window.addEventListener('pageshow', syncVehicleRequirement);
  syncVehicleRequirement();
})();
