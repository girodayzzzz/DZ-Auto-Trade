(() => {
  const $ = selector => document.querySelector(selector);
  const title = $('[data-market-title]');
  const summary = $('[data-market-summary]');
  const tools = $('[data-market-tools]');
  const search = $('[data-market-search]');
  const fuel = $('[data-market-fuel]');
  const sort = $('[data-market-sort]');
  const results = $('[data-market-list]');
  let vehicles = [];

  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
  const euros = new Intl.NumberFormat('sl-SI', { style: 'currency', currency: 'EUR' });

  function card(vehicle) {
    const photos = vehicle.images || [];
    const photo = photos.find(image => image.isPrimary) || photos[0];
    const name = [vehicle.make, vehicle.model, vehicle.variant].filter(Boolean).join(' ');
    const details = [
      vehicle.modelYear,
      vehicle.mileage != null ? Number(vehicle.mileage).toLocaleString('sl-SI') + ' km' : '',
      vehicle.fuel, vehicle.transmission,
    ].filter(Boolean).join(' · ');
    const price = vehicle.priceCents ? euros.format(vehicle.priceCents / 100) : 'Cena po dogovoru';
    return `<article class="vehicle-service-card">
      ${photo ? `<img src="${escape(photo.url)}" alt="${escape(name)}" loading="lazy">` : ''}
      <h3>${escape(name)}</h3>
      <p>${escape(details)}</p>
      <strong>${price}</strong>
      <p>${escape(vehicle.description)}</p>
      <a class="btn-primary" href="kontakt.html?vozilo=${encodeURIComponent(vehicle.id)}">Povpraševanje za to vozilo</a>
    </article>`;
  }

  function render() {
    const query = search.value.trim().toLowerCase();
    const list = vehicles.filter(v => (!fuel.value || v.fuel === fuel.value) &&
      [v.make, v.model, v.variant].join(' ').toLowerCase().includes(query));
    const price = v => v.priceCents || Infinity;
    if (sort.value === 'priceAsc') list.sort((a, b) => price(a) - price(b));
    else if (sort.value === 'priceDesc') list.sort((a, b) => price(b) - price(a));
    else list.sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));

    tools.hidden = !vehicles.length;
    results.innerHTML = list.map(card).join('');
    if (!vehicles.length) {
      title.textContent = 'Trenutno ni vozil v ponudbi.';
      summary.textContent = 'Pošljite nam podatke o svojem vozilu ali opišite, kaj iščete.';
    } else if (!list.length) {
      title.textContent = 'Nobeno vozilo ne ustreza vašemu iskanju.';
      summary.textContent = 'Spremenite iskalni izraz ali izberite vsa goriva.';
    } else {
      title.textContent = 'Vozila v ponudbi';
      summary.textContent = 'Število prikazanih vozil: ' + list.length;
    }
  }

  fetch('/api/vehicles', { cache: 'no-store' }).then(response => {
    if (!response.ok) throw new Error('unavailable');
    return response.json();
  }).then(data => {
    if (!Array.isArray(data.vehicles)) throw new Error('invalid inventory');
    vehicles = data.vehicles;
    const fuels = new Set(vehicles.map(v => v.fuel).filter(Boolean));
    fuel.innerHTML += [...fuels].map(value => `<option>${escape(value)}</option>`).join('');
    render();
    search.addEventListener('input', render);
    fuel.addEventListener('change', render);
    sort.addEventListener('change', render);
  }).catch(() => {
    tools.hidden = true;
    results.innerHTML = '';
    title.textContent = 'Ponudbe trenutno ni mogoče naložiti.';
    summary.textContent = 'Poskusite znova pozneje ali nam pošljite povpraševanje.';
  });
})();
