(() => {
  'use strict';
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        menuButton.focus();
      }
    });
  }

  const products = {
    hair: [
      {name:'Minoxidil topical solution',type:'TOPICAL SOLUTION',strength:'2% · 5% · 10% w/v',detail:'Choose the concentration that matches your formulation requirements.',pack:'bottle',image:'assets/procraft-minoxidil-topical-labelled.png',imageAlt:'Illustrative Minoxidil topical solution bottle, 2%, 5% and 10% w/v'},
      {name:'Minoxidil + Finasteride solution',type:'TOPICAL SOLUTION',strength:'Minoxidil 2% / 5% / 10% + Finasteride 0.1%',detail:'Choose the concentration that matches your formulation requirements.',pack:'dropper',image:'assets/procraft-minoxidil-finasteride-labelled.png',imageAlt:'Illustrative Minoxidil plus Finasteride solution bottle'},
      {name:'Ketoconazole microbeads',type:'SHAMPOO / SUSPENSION',strength:'Ketoconazole 2% w/v',detail:'The portfolio includes this microbeads formulation.',pack:'shampoo',image:'assets/procraft-ketoconazole-microbeads-labelled.png',imageAlt:'Illustrative Ketoconazole microbeads shampoo bottle'},
      {name:'Caffeinated hair shampoo',type:'HAIR CLEANSER',strength:'Caffeinated shampoo concept',detail:'The portfolio also explores a comb-applicator concept.',pack:'shampoo',image:'assets/procraft-caffeinated-hair-shampoo-labelled.png',imageAlt:'Illustrative caffeinated hair shampoo bottle'},
      {name:'Caffeinated hair serum',type:'HAIR SERUM',strength:'Caffeinated serum concept',detail:'The portfolio includes this formulation concept.',pack:'dropper',image:'assets/procraft-caffeinated-hair-serum-labelled.png',imageAlt:'Illustrative caffeinated hair serum dropper bottle'},
      {name:'Hair booster serum',type:'HAIR SERUM',strength:'Novel + natural serum concept',detail:'Explore this scalp and hair-care concept.',pack:'dropper',image:'assets/procraft-hair-booster-serum.png',imageAlt:'Illustrative amber glass hair booster serum bottle'}
    ],
    skin: [
      {name:'Luliconazole cream',type:'TOPICAL CREAM',strength:'Luliconazole 1% w/v',detail:'The portfolio includes this antifungal cream concept.',pack:'jar'},
      {name:'Luliconazole lotion',type:'TOPICAL LOTION',strength:'Luliconazole 1% w/v',detail:'The portfolio includes this antifungal lotion concept.',pack:'bottle'},
      {name:'Glycolic acid + urea lotion',type:'TOPICAL LOTION',strength:'Glycolic acid 15% + Urea 10%',detail:'A formulation concept for exfoliating and skin care.',pack:'bottle'},
      {name:'Glycolic acid + urea cream',type:'TOPICAL CREAM',strength:'Glycolic acid 15% + Urea 10%',detail:'A formulation concept for moisturising and exfoliating foot care.',pack:'jar'},
      {name:'Kojic dipalmitate cream',type:'TOPICAL CREAM',strength:'Kojic dipalmitate 2% w/v',detail:'The portfolio includes this cream concept.',pack:'jar'},
      {name:'Intense moisturising cream',type:'MOISTURISING CREAM',strength:'Moisturiser formulation concept',detail:'This moisturiser concept is paraben-free, according to the source.',pack:'jar'},
      {name:'Skin depigmentation cream',type:'TOPICAL CREAM',strength:'Skin-care formulation concept',detail:'This concept addresses skin pigmentation concerns.',pack:'jar'}
    ],
    baby: [
      {name:'Dexpanthenol 5% cream',type:'BABY CARE · COSMETIC',strength:'Dexpanthenol 5% · Shea butter · Allantoin',detail:'The supplied product brief describes a Provitamin B5 moisturiser for dry, rough, scaly or itchy skin and minor skin irritation. It also lists skin-pH support and soothing properties.',pack:'jar'},
      {name:'Zinc Oxide 10% cream',type:'BABY CARE · COSMETIC',strength:'Zinc Oxide 10% · Aloe vera extract · Squalene · Jojoba oil',detail:'The supplied brief describes a protective skin barrier cream with hydrating and soothing properties. It lists support for maintaining the skin’s natural pH.',pack:'jar'},
      {name:'Gamma-Linolenic Acid lotion & cream',type:'BABY CARE · COSMETIC',strength:'Gamma-Linolenic Acid (GLA) 0.5% w/w · D-Panthenol · Safflower oil',detail:'The source describes this formulation for soothing dry, irritated and dermatitis-affected skin while supporting overall skin texture. Lotion and cream formats are listed.',pack:'bottle'},
      {name:'Fusidic Acid 2% + Hydrocortisone 1% cream',type:'PHARMA PRODUCT',strength:'Fusidic Acid 2% · Hydrocortisone 1%',detail:'The supplied document lists this as a pharmaceutical product for inflammatory skin conditions with a secondary bacterial infection. Use only under appropriate medical direction.',pack:'jar'}
    ],
    hygiene: [
      {name:'Hygiene wash',type:'WOMEN’S INTIMATE HYGIENE · COSMETIC',strength:'pH-balanced · Formulated around pH 3.5',detail:'The supplied brief describes a soap-free wash designed to help maintain the intimate area’s natural acidic environment. Listed example ingredients include lactic acid, sea buckthorn oil and tea tree oil.',pack:'bottle'}
    ]
  };
  const grid = document.getElementById('product-grid');
  const tabs = [...document.querySelectorAll('.category-tab')];
  const panel = document.getElementById('product-panel');
  const safe = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function card(product) {
    return `<article class="product-card">
      <div class="packshot">${product.image ? `<img class="product-photo" loading="lazy" decoding="async" src="${safe(product.image)}" alt="${safe(product.imageAlt || product.name)}">` : `<div class="pack ${safe(product.pack)}" aria-hidden="true"><div class="pack-cap"></div><div class="pack-body"><span class="pack-brand">TRIPOSOME™</span><span class="pack-line"></span><b>${safe(product.type)}</b><small>${safe(product.strength)}</small><span class="pack-label">ILLUSTRATIVE</span></div></div>`}</div>
      <div class="product-info"><span class="product-type">${safe(product.type)}</span><h3>${safe(product.name)}</h3><p class="product-strength">${safe(product.strength)}</p><p>${safe(product.detail)}</p></div>
    </article>`;
  }
  function render(category) {
    if (!grid) return;
    const items = products[category] || [];
    if (!items.length) {
      const label = category === 'baby' ? 'Baby care' : 'Hygiene';
      grid.innerHTML = `<div class="empty-products"><h3>${label} products are not listed yet</h3><p>Add product details here when the approved portfolio information becomes available.</p></div>`;
    } else {
      grid.innerHTML = items.map(card).join('');
    }
    tabs.forEach(tab => {
      const active = tab.dataset.category === category;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    if (panel) panel.setAttribute('aria-labelledby', `tab-${category}`);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => render(tab.dataset.category));
    tab.addEventListener('keydown', event => {
      if (!['ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      tabs[next].focus();
      render(tabs[next].dataset.category);
    });
  });
  render('hair');
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
