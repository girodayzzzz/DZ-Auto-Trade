(() => {
  const panel = document.querySelector('#parts-crm');
  if (!panel) return;
  const $ = (selector) => panel.querySelector(selector);
  const statuses = { new:'Novo', sourcing:'Iskanje pri dobaviteljih', quoted:'Ponudba poslana', confirmed:'Potrjeno', ordered:'Naročeno', completed:'Zaključeno', lost:'Nerealizirano' };
  const form = $('[data-crm-form]'), filters = $('[data-crm-filters]');
  const fields = ['customer','email','phone','vehicle','vin','part','supplier','source','notes','status','purchase_cents','other_cents','sale_cents'];
  const importer = $('[data-crm-import]'), paste = $('[data-crm-paste]'), importMessage = $('[data-crm-import-message]');
  const importFields = ['customer','email','phone','vehicle','vin','part','source','notes'];
  const labels = new Map([
    ['ime','customer'], ['ime in priimek','customer'], ['email','email'], ['e-mail','email'], ['e-pošta','email'],
    ['telefon','phone'], ['podatki vozila','vehicle'], ['znamka','make'], ['model','model'], ['letnik','year'],
    ['motor','engine'], ['vin','vin'], ['iskani del','part'], ['vrsta dela','condition'], ['kategorija dela','category'],
    ['kataloška številka','number'], ['sporočilo','message'], ['soglasje','consent'], ['vir','origin'],
    ['vrsta povpraševanja','type'], ['_subject','subject'],
    ['partnerska koda','partnerCode'], ['način oddaje','mode'], ['vir kode','codeSource'],
    ['id povpraševanja','inquiryId'], ['potrditev dovoljenja','permission']
  ]);
  function parsePartsInquiry(text) {
    const values = {};
    let active;
    for (const raw of text.split(/\r\n?|\n/)) {
      const line = raw.trim();
      if (!line) continue;
      if (/^(?:submitted\b|\[?mark as spam\b)/i.test(line)) break;
      if (/^(?:\*\*)?new form submission\b/i.test(line) && (values.customer || values.part)) {
        throw new Error('Prilepite samo eno povpraševanje.');
      }
      const [label, ...rest] = line.split(':');
      const key = labels.get(label.replace(/\*\*/g,'').trim().toLowerCase());
      if (key) {
        if (key in values) throw new Error('Najdenih je več enakih oznak. Prilepite samo eno povpraševanje.');
        active = key;
        values[key] = rest.join(':').replace(/^\*\*/,'').trim();
      } else if (active && (!values[active] || active === 'message')) {
        values[active] = [values[active], line].filter(Boolean).join('\n');
      }
    }
    if (!values.customer || !values.part || (values.type && values.type.toLowerCase() !== 'dobava rezervnega dela')) {
      throw new Error('Prilepite povpraševanje za rezervne dele z oznakama Ime in Iskani del.');
    }
    const contact = (value = '') => value.replace(/^\[([^\]]+)\]\((?:mailto|tel):[^)]*\)$/i,'$1');
    const email = contact(values.email);
    const vin = (values.vin || '').replace(/[\s-]/g,'').toUpperCase();
    const data = {
      customer:values.customer, part:values.part, source:'Formspree', phone:contact(values.phone),
      email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : '',
      vin:/^[A-HJ-NPR-Z0-9]{17}$/.test(vin) ? vin : '',
      vehicle:values.vehicle || [values.make, values.model, values.year, values.engine].filter(Boolean).join(' '),
      notes:[['Vrsta dela',values.condition], ['Kategorija dela',values.category],
        ['Kataloška številka',values.number], ['Sporočilo',values.message]]
        .filter(([,value])=>value).map(([label,value])=>label+': '+value).join('\n')
    };
    const warnings = [];
    if (values.partnerCode) {
      const code = values.partnerCode.toUpperCase();
      const id = values.inquiryId || '';
      const validId = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(id);
      if (/^[A-Z][0-9]{3}$/.test(code) && validId) {
        data.notes = [data.notes, 'Nepotrjeno priporočilo: ' + code + ' · ID: ' + id].filter(Boolean).join('\n');
      }
      warnings.push('Preverite partnersko kodo in izvirno sporočilo pred pripisom posla.');
    }
    if (email && !data.email) warnings.push('Preverite e-pošto.');
    if (values.vin && !data.vin) warnings.push('Preverite VIN.');
    return { data, warnings };
  }
  const currency = new Intl.NumberFormat('sl-SI', { style:'currency', currency:'EUR' });
  const money = (cents) => cents == null ? '—' : currency.format(cents / 100);
  const localDate = (date) => new Date(date).toLocaleString('sl-SI', { dateStyle:'short', timeStyle:'short' });
  let current = null, offset = 0, total = 0, generation = 0, dirty = false, saving = false;
  const message = (value) => { $('[data-crm-message]').textContent = value; };
  const editorMessage = (value) => { $('[data-crm-editor-message]').textContent = value; };
  const importStatus = (value) => { importMessage.hidden = !value; importMessage.textContent = value; };
  const element = (tag, content, className) => {
    const node = document.createElement(tag); node.textContent = content;
    if (className) node.className = className; return node;
  };
  for (const [value, label] of Object.entries(statuses)) {
    for (const select of [filters.elements.status, form.elements.status]) select.add(new Option(label, value));
  }
  async function api(path, body) {
    const response = await fetch('/api/admin/crm/' + path, { method:'POST', credentials:'same-origin', cache:'no-store', headers:{ 'Content-Type':'application/json', Accept:'application/json' }, body:JSON.stringify(body) });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data || response.redirected) throw new Error(data?.error || 'CRM ni dosegljiv ali pa prijava ni veljavna.');
    return data;
  }
  function dataFromForm() {
    return Object.fromEntries(fields.map((field) => {
      const value = form.elements[field].value;
      return [field, field.endsWith('_cents') ? (value === '' ? null : Math.round(Number(value)*100)) : value];
    }));
  }
  function updateProfit() {
    const { sale_cents:sale, purchase_cents:purchase, other_cents:other } = dataFromForm();
    const profit = sale == null || purchase == null || other == null ? null : sale-purchase-other;
    $('[data-crm-profit]').textContent = money(profit) + (profit != null && sale > 0 ? ' / ' + (profit/sale*100).toLocaleString('sl-SI',{maximumFractionDigits:1}) + ' %' : '');
  }
  function close() {
    current=null; dirty=false; form.hidden=true; form.reset(); $('[data-crm-quote-box]').hidden=true;
    paste.value=''; importer.open=false; importer.hidden=true; importStatus('');
    $('[data-crm-quote-text]').value=''; $('[data-crm-events]').replaceChildren(); editorMessage('');
  }
  function canDiscard() { return !saving && (!dirty || confirm('Zavržete neshranjene spremembe?')); }
  function open(row) {
    if (!canDiscard()) return;
    close(); current=row; form.hidden=false;
    importer.hidden=Boolean(row);
    for (const field of fields) form.elements[field].value = field.endsWith('_cents') ? (row?.[field] == null ? (field==='other_cents'?'0':'') : (row[field]/100).toFixed(2)) : (row?.[field] ?? (field==='status'?'new':''));
    $('[data-crm-form-title]').textContent = row ? 'Uredi primer' : 'Novo povpraševanje';
    $('[data-crm-history]').hidden = !row;
    if (row) for (const event of row.history) $('[data-crm-events]').append(element('li', localDate(event.at) + ' — ' + statuses[event.status]));
    updateProfit(); form.scrollIntoView({block:'start'}); form.elements.customer.focus({preventScroll:true});
  }
  function render(rows) {
    const list=$('[data-crm-list]'); list.replaceChildren();
    if (!rows.length) list.append(element('p','Ni primerov za izbrane filtre.'));
    for (const row of rows) {
      const card=element('article','','crm-case'), identity=element('div',''), detail=element('div','');
      identity.append(element('strong',row.customer),element('small',row.part),element('small',row.vehicle || row.email || row.phone || ''));
      detail.append(element('span',statuses[row.status],'crm-badge'),element('small','Zaslužek: '+money(row.profit_cents)),element('small',localDate(row.updated_at)));
      const button=element('button','Odpri','btn-secondary'); button.type='button'; button.addEventListener('click',()=>open(row));
      card.append(identity,detail,button); list.append(card);
    }
  }
  async function load() {
    const seq=++generation;
    message('Nalaganje primerov …');
    $('[data-crm-prev]').disabled=true; $('[data-crm-next]').disabled=true;
    try {
      const data=await api('search',{ q:filters.elements.q.value, status:filters.elements.status.value, offset });
      if(seq!==generation) return;
      total=data.total; render(data.cases);
      for(const stat of panel.querySelectorAll('[data-crm-stat]')) stat.textContent=stat.dataset.crmStat.endsWith('_cents')?money(data.summary[stat.dataset.crmStat]):data.summary[stat.dataset.crmStat];
      message('Mesečni pregled: '+data.summary.month+' · vsi primeri, ne glede na filtre.');
      $('[data-crm-count]').textContent=total? (offset+1)+'–'+Math.min(offset+50,total)+' od '+total:'0 primerov';
      $('[data-crm-prev]').disabled=offset===0; $('[data-crm-next]').disabled=offset+50>=total; $('[data-crm-new]').disabled=false;
    } catch(error) {
      if(seq!==generation) return;
      $('[data-crm-list]').replaceChildren(); $('[data-crm-count]').textContent='—';
      panel.querySelectorAll('[data-crm-stat]').forEach(stat=>{stat.textContent='—';});
      $('[data-crm-new]').disabled=true; message(error.message);
    }
  }
  filters.addEventListener('submit',event=>{event.preventDefault();offset=0;load();});
  $('[data-crm-prev]').addEventListener('click',()=>{offset=Math.max(0,offset-50);load();});
  $('[data-crm-next]').addEventListener('click',()=>{offset+=50;load();});
  $('[data-crm-new]').addEventListener('click',()=>open(null));
  $('[data-crm-cancel]').addEventListener('click',()=>{if(canDiscard())close();});
  $('[data-crm-parse]').addEventListener('click',()=>{
    if(current || saving || form.hidden) return;
    if(importFields.some(field=>form.elements[field].value.trim())) {
      importStatus('Polja so že izpolnjena. Počistite jih ali odprite novo povpraševanje.');
      return;
    }
    if(paste.value.length > 20000) {
      importStatus('Besedilo je predolgo. Prilepite samo eno povpraševanje.');
      return;
    }
    let result;
    try { result=parsePartsInquiry(paste.value); }
    catch(error) { importStatus(error.message); return; }
    const { data, warnings } = result;
    if(importFields.some(field=>data[field].length > form.elements[field].maxLength)) {
      importStatus('Podatki so predolgi za obrazec. Skrajšajte besedilo ali jih vnesite ročno.');
      return;
    }
    for(const field of importFields) form.elements[field].value=data[field];
    paste.value=''; importer.open=false; importer.hidden=true;
    dirty=true; $('[data-crm-quote-box]').hidden=true;
    importStatus(['Polja so izpolnjena. Pred shranjevanjem preverite podatke.', ...warnings].join(' '));
    form.elements.customer.focus();
  });
  paste.addEventListener('input',()=>importStatus(''));
  form.addEventListener('input',()=>{dirty=true;updateProfit();$('[data-crm-quote-box]').hidden=true;});
  form.addEventListener('submit',async event=>{
    event.preventDefault(); if(saving)return;
    if(paste.value.trim()) {
      importer.open=true;
      importStatus('Najprej izpolnite polja iz sporočila ali počistite prilepljeno besedilo.');
      paste.focus(); return;
    }
    saving=true;
    const payload=dataFromForm(); if(current)payload.version=current.version;
    const controls=[...form.querySelectorAll('input,textarea,select,button')];
    controls.forEach(control=>{control.disabled=true;});
    editorMessage('Shranjevanje …');
    try {
      await api('cases'+(current?'/'+current.id:''),payload);
      close();offset=0;await load();
    } catch(error){editorMessage(error.message);}
    finally{saving=false;controls.forEach(control=>{control.disabled=false;});}
  });
  $('[data-crm-quote]').addEventListener('click',()=>{
    const row=dataFromForm();
    if(!row.customer.trim()||!row.part.trim()||row.sale_cents==null||!form.reportValidity()){editorMessage('Za osnutek vnesite stranko, dele in prodajno ceno.');return;}
    $('[data-crm-quote-text]').value='Pozdravljeni,\n\nza vaše povpraševanje vam pripravljamo naslednjo ponudbo:\n'+row.part+'\n'+(row.vehicle?'Vozilo: '+row.vehicle+'\n':'')+'Cena brez DDV: '+money(row.sale_cents)+'\n\nPred pošiljanjem dopolnite DDV, končno ceno, dobavljivost, veljavnost in pogoje dostave.\n\nLep pozdrav,\nDZ Auto Trade';
    $('[data-crm-quote-box]').hidden=false;editorMessage('Osnutek ne vsebuje interne nabavne cene. Pred pošiljanjem ga dopolnite.');
  });
  $('[data-crm-copy]').addEventListener('click',async()=>{
    try {await navigator.clipboard.writeText($('[data-crm-quote-text]').value);editorMessage('Osnutek je kopiran.');}
    catch { $('[data-crm-quote-text]').select();editorMessage('Označeno besedilo kopirajte ročno.');}
  });
  window.addEventListener('pagehide',()=>{close();$('[data-crm-list]').replaceChildren();});
  window.addEventListener('pageshow',event=>{if(event.persisted)load();});
  load();
})();
