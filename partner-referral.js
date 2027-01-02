(() => {
  const main = document.querySelector('main');
  if (!main) return;

  const pages = new Set([
    '/', '/index', '/avto-deli-povprasevanje', '/trgovina', '/avto-trznica',
    '/product', '/kontakt', '/poslovne-stranke', '/prodaja-avta',
    '/iscem-vozilo', '/posredniska-prodaja',
  ]);
  function supportsReferrals(pathname) {
    const path = pathname.replace(/\.html$/, '');
    return pages.has(path) || /^\/izdelki\/izdelek-[a-z0-9-]+$/i.test(path);
  }

  const cleanCode = value => /^[A-Za-z][0-9]{3}$/.test(value.trim()) ? value.trim().toUpperCase() : '';
  const current = new URL(location.href);
  if (!supportsReferrals(current.pathname)) return;
  const codes = current.searchParams.getAll('ref');
  const incoming = codes.length === 1 ? cleanCode(codes[0]) : '';
  const form = main.querySelector('form[data-formspree-form]');
  const fields = ['Partnerska koda', 'Način oddaje', 'Vir kode', 'ID povpraševanja', 'Potrditev dovoljenja'];
  let selected = '';
  let observer;
  const rewritten = new Map();

  function updateLink(link) {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || link.hasAttribute('download')) return;
    let url;
    try { url = new URL(href, document.baseURI); } catch { return; }
    if (url.origin !== location.origin || url.username || url.password) return;
    if (!supportsReferrals(url.pathname)) return;
    if (url.searchParams.has('ref')) return;
    url.searchParams.set('ref', selected);
    rewritten.set(link, { href, updated: url.href });
    link.setAttribute('href', url.href);
  }

  function propagate() {
    document.querySelectorAll('a[href]').forEach(updateLink);
    observer = new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.removedNodes) {
          if (node.nodeType !== 1 || node.isConnected) continue;
          rewritten.delete(node);
          node.querySelectorAll('a[href]').forEach(link => rewritten.delete(link));
        }
        for (const node of record.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.matches('a[href]')) updateLink(node);
          node.querySelectorAll('a[href]').forEach(updateLink);
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function clearSelection() {
    observer?.disconnect();
    for (const [link, { href, updated }] of rewritten) {
      if (link.getAttribute('href') === updated) link.setAttribute('href', href);
    }
    rewritten.clear();
    selected = '';
    const url = new URL(location.href);
    if (url.searchParams.has('ref')) {
      url.searchParams.delete('ref');
      history.replaceState(history.state, '', url.href);
    }
  }

  async function verify(code) {
    if (!code) throw new Error('Vnesite kodo, na primer P001, ali nadaljujte brez kode.');
    let result;
    try {
      const response = await fetch('/partner-referral/validate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }), signal: AbortSignal.timeout(8000),
        cache: 'no-store', credentials: 'omit', redirect: 'error',
      });
      if (!response.ok) throw new Error();
      result = await response.json();
    } catch {
      throw new Error('Kode trenutno ne moremo preveriti. Poskusite znova ali nadaljujte brez kode.');
    }
    if (result?.valid !== true || result.code !== code) {
      throw new Error('Koda ni veljavna. Preverite vnos ali nadaljujte brez kode.');
    }
  }

  const prompt = document.createElement('section');
  prompt.className = 'referral-prompt';
  prompt.setAttribute('aria-label', 'Partnerska povezava');
  prompt.hidden = !incoming;
  prompt.innerHTML = `
    <div><strong>Partnerska koda <span></span></strong>
      <p>Če uporabite kodo, lahko partner ob sklenjenem poslu prejme provizijo. Vaša cena ostane enaka.</p>
    </div>
    <div class="referral-actions">
      <button type="button" data-accept>Uporabi kodo</button>
      <button type="button" data-decline>Nadaljuj brez kode</button>
    </div>
    <p role="status"></p>`;
  const accept = prompt.querySelector('[data-accept]');
  const decline = prompt.querySelector('[data-decline]');
  const feedback = prompt.querySelector('[role="status"]');
  prompt.querySelector('span').textContent = incoming;
  let revision = 0;
  let controls;

  function remove() {
    revision++;
    clearSelection();
    prompt.hidden = true;
    if (controls) controls.reset();
  }

  accept.addEventListener('click', async () => {
    const attempt = ++revision;
    accept.disabled = true;
    feedback.textContent = 'Preverjamo kodo …';
    try {
      await verify(incoming);
      if (attempt !== revision) return;
      selected = incoming;
      propagate();
      accept.hidden = true;
      decline.textContent = 'Odstrani kodo';
      feedback.textContent = 'Koda je izbrana za povpraševanje.';
      controls?.fill(incoming);
    } catch (error) {
      if (attempt === revision) feedback.textContent = error.message;
    } finally {
      accept.disabled = false;
    }
  });
  decline.addEventListener('click', remove);
  if (codes.length && !incoming) clearSelection();

  if (form) {
    const submit = form.querySelector('button[type="submit"]');
    if (!submit) return;
    if (incoming) form.prepend(prompt);
    const panel = document.createElement('details');
    panel.className = 'referral-panel';
    panel.innerHTML = `
      <summary>Partnerska koda <span>(neobvezno)</span></summary>
      <div class="referral-body">
        <p>Partner lahko ob sklenjenem poslu prejme provizijo. Koda ne spremeni cene.</p>
        <label for="referral-code">Koda partnerja</label>
        <div class="referral-actions">
          <input id="referral-code" type="text" placeholder="npr. P001" maxlength="12"
            autocapitalize="characters" autocomplete="off" spellcheck="false">
          <button type="button" data-check>Preveri kodo</button>
          <button type="button" data-remove>Odstrani</button>
        </div>
        <p role="status"></p>
        <label for="referral-mode">Kdo oddaja povpraševanje?</label>
        <select id="referral-mode">
          <option value="self">Oddajam zase</option>
          <option value="partner">Oddajam za stranko</option>
        </select>
        <div data-permission hidden>
          <p>V obrazec vpišite kontaktne podatke stranke, ne svojih.</p>
          <label><input type="checkbox"> Stranka mi je dovolila posredovati njene podatke podjetju DZ Auto Trade in se strinja, da jo podjetje kontaktira glede tega povpraševanja.</label>
        </div>
      </div>`;
    submit.before(panel);
    const input = panel.querySelector('input[type="text"]');
    const mode = panel.querySelector('select');
    const permission = panel.querySelector('[data-permission]');
    const confirm = permission.querySelector('input');
    const check = panel.querySelector('[data-check]');
    const notice = panel.querySelector('[role="status"]');
    let requestId = '';
    let lastAttempt = '';
    let generation = 0;

    function syncMode() {
      const byPartner = mode.value === 'partner';
      permission.hidden = !byPartner;
      confirm.required = byPartner;
      if (!byPartner) confirm.checked = false;
      input.required = byPartner;
    }

    function changed() {
      generation++;
      notice.textContent = '';
      check.disabled = false;
      syncMode();
    }

    controls = {
      fill(code) {
        panel.open = true;
        input.value = code;
        changed();
      },
      reset() {
        input.value = '';
        mode.value = 'self';
        changed();
        panel.open = false;
      },
    };
    input.addEventListener('input', () => {
      if (!prompt.hidden) {
        revision++;
        clearSelection();
        prompt.hidden = true;
      }
      changed();
    });
    mode.addEventListener('change', changed);
    confirm.addEventListener('change', changed);
    panel.querySelector('[data-remove]').addEventListener('click', () => {
      remove();
      panel.querySelector('summary').focus();
    });
    form.addEventListener('reset', () => {
      lastAttempt = '';
      requestId = '';
      remove();
    });
    check.addEventListener('click', async () => {
      const attempt = ++generation;
      const code = cleanCode(input.value);
      check.disabled = true;
      notice.textContent = 'Preverjamo kodo …';
      try {
        await verify(code);
        if (attempt === generation) {
          input.value = code;
          notice.textContent = 'Koda je veljavna.';
        }
      } catch (error) {
        if (attempt === generation) notice.textContent = error.message;
      } finally {
        if (attempt === generation) check.disabled = false;
      }
    });

    form.addEventListener('invalid', event => {
      if (panel.contains(event.target)) panel.open = true;
    }, true);

    // Nothing is sent to the validator except the code. Formspree receives
    // the original form payload plus verified, non-price metadata exactly once.
    form.preparePartnerReferral = async () => {
      const data = new FormData(form);
      fields.forEach(key => data.delete(key));
      if (!input.value.trim() && mode.value === 'self') return data;
      panel.open = true;
      const code = cleanCode(input.value);
      const byPartner = mode.value === 'partner';
      if (byPartner && !confirm.checked) throw new Error('Potrdite dovoljenje stranke.');
      const attempt = generation;
      await verify(code);
      if (generation !== attempt || !form.checkValidity() ||
          JSON.stringify([...new FormData(form)]) !== JSON.stringify([...data])) {
        throw new Error('Podatki so se spremenili. Preverite obrazec in ga znova pošljite.');
      }
      data.set('Partnerska koda', code);
      data.set('Način oddaje', byPartner ? 'partner za stranko' : 'stranka');
      data.set('Vir kode', selected === code ? 'povezava' : 'ročni vnos');
      if (byPartner) data.set('Potrditev dovoljenja', 'Da');
      const fingerprint = JSON.stringify([...data]);
      if (fingerprint !== lastAttempt) {
        requestId = crypto.randomUUID();
        lastAttempt = fingerprint;
      }
      data.set('ID povpraševanja', requestId);
      return data;
    };
  } else if (incoming) {
    main.prepend(prompt);
  }
  window.addEventListener('pageshow', event => {
    if (event.persisted) remove();
  });
})();
