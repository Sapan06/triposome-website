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
      {name:'Dexpanthenol 5% cream',type:'BABY CARE · COSMETIC',strength:'Dexpanthenol 5%',ingredients:['Dexpanthenol 5%','Shea butter','Allantoin'],highlights:['Helps moisturise dry, rough, scaly and itchy skin','Helps address minor skin irritation','The brief lists support for maintaining the skin’s natural pH at 5.5','Suitable for all skin types'],detail:'The supplied product brief describes a Provitamin B5 moisturiser for dry, rough, scaly or itchy skin and minor skin irritation. It also lists skin-pH support and soothing properties.',pack:'jar'},
      {name:'Zinc Oxide 10% cream',type:'BABY CARE · COSMETIC',strength:'Zinc Oxide 10%',ingredients:['Zinc Oxide','Aloe vera extract','Squalene','Jojoba oil'],highlights:['Provides a protective barrier to the skin','Aloe vera extract acts as a hydrating and anti-inflammatory agent, as described in the brief','Helps skin regain its original complexion and smoothness','The brief lists support for maintaining the skin’s natural pH at 6','Suitable for all skin types','Helps protect and soothe skin from irritation'],detail:'The supplied brief describes a protective skin barrier cream with hydrating and soothing properties. It lists support for maintaining the skin’s natural pH.',pack:'jar'},
      {name:'Gamma-Linolenic Acid lotion & cream',type:'BABY CARE · COSMETIC',strength:'Gamma-Linolenic Acid (GLA) 0.5% w/w',ingredients:['Gamma-Linolenic Acid (GLA) 0.5% w/w','D-Panthenol','Safflower oil'],highlights:['The brief describes a soothing formulation for dry and irritated skin','The brief identifies dermatitis-affected skin as an intended concern','Supports overall skin texture, as described in the source'],detail:'The source describes this formulation for soothing dry, irritated and dermatitis-affected skin while supporting overall skin texture. Lotion and cream formats are listed.',pack:'bottle'},
      {name:'Fusidic Acid 2% + Hydrocortisone 1% cream',type:'PHARMA PRODUCT',strength:'Fusidic Acid 2% + Hydrocortisone 1%',ingredients:['Fusidic Acid 2%','Hydrocortisone 1%'],highlights:['The supplied document lists this for inflammatory skin conditions with a secondary bacterial infection'],detail:'The supplied document lists this as a pharmaceutical product for inflammatory skin conditions with a secondary bacterial infection. Use only under appropriate medical direction.',pack:'jar'}
    ],
    hygiene: [
      {name:'Hygiene wash',type:'WOMEN’S INTIMATE HYGIENE · COSMETIC',strength:'pH-balanced · Formulated around pH 3.5',ingredients:['Lactic acid','Sea buckthorn oil','Tea tree oil'],highlights:['Soap-free formulation','Designed to help maintain the intimate area’s natural acidic environment','The supplied brief describes the formula as helping prevent dryness, irritation and odour'],detail:'The supplied brief describes a soap-free wash designed to help maintain the intimate area’s natural acidic environment. Listed example ingredients include lactic acid, sea buckthorn oil and tea tree oil.',pack:'bottle'}
    ]
  };
  const grid = document.getElementById('product-grid');
  const tabs = [...document.querySelectorAll('.category-tab')];
  const panel = document.getElementById('product-panel');
  const safe = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function card(product, index) {
    const ingredients = Array.isArray(product.ingredients) && product.ingredients.length
      ? `<div class="product-content-block"><span class="content-label">FORMULATION HIGHLIGHTS</span><ul class="product-highlights">${product.highlights.map(item => `<li>${safe(item)}</li>`).join('')}</ul></div>`
      : '';
    const ingredientList = Array.isArray(product.ingredients) && product.ingredients.length
      ? `<div class="ingredient-list" aria-label="Listed ingredients">${product.ingredients.map(item => `<span>${safe(item)}</span>`).join('')}</div>`
      : '';
    return `<article class="product-card text-product-card">
      <div class="product-card-top"><span class="product-index">${String(index + 1).padStart(2, '0')}</span><span class="product-type">${safe(product.type)}</span></div>
      <div class="product-info"><h3>${safe(product.name)}</h3><p class="product-strength">${safe(product.strength)}</p>${ingredientList}<p class="product-description">${safe(product.detail)}</p>${ingredients}</div>
    </article>`;
  }
  function render(category) {
    if (!grid) return;
    const items = products[category] || [];
    if (!items.length) {
      const label = category === 'baby' ? 'Baby care' : 'Hygiene';
      grid.innerHTML = `<div class="empty-products"><h3>${label} products are not listed yet</h3><p>Add product details here when the approved portfolio information becomes available.</p></div>`;
    } else {
      grid.innerHTML = items.map((product, index) => card(product, index)).join('');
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
