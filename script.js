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
      {name:'Minoxidil topical solution',type:'TOPICAL SOLUTION',strength:'2% · 5% · 10% w/v',indication:'Alopecia',ingredients:[],highlights:['The source portfolio lists ethanol/IPA-free formulations with very low glycol content.','The source document reports 25–30% greater skin penetration/absorption than marketed products; verify this claim against product-specific evidence.','The portfolio highlights rheology and compatibility with synergistic actives.'],detail:'Choose the concentration that matches your formulation requirements.',pack:'bottle',image:'assets/procraft-minoxidil-topical-labelled.png',imageAlt:'Illustrative Minoxidil topical solution bottle, 2%, 5% and 10% w/v'},
      {name:'Minoxidil + Finasteride solution',type:'TOPICAL SOLUTION',strength:'Minoxidil 2% / 5% / 10% + Finasteride 0.1%',indication:'Alopecia',highlights:['The source portfolio lists ethanol/IPA-free formulations with very low glycol content.','The portfolio highlights rheology and compatibility with synergistic actives.'],detail:'Choose the concentration that matches your formulation requirements.',pack:'dropper',image:'assets/procraft-minoxidil-finasteride-labelled.png',imageAlt:'Illustrative Minoxidil plus Finasteride solution bottle'},
      {name:'Ketoconazole microbeads',type:'SHAMPOO / SUSPENSION',strength:'Ketoconazole 2% w/v',indication:'Anti-dandruff shampoo',highlights:['Microbeads technology.','The source lists potency and reduced drug degradation as formulation benefits.','The source highlights a scrubbing action without scalp dryness.'],detail:'We include this ketoconazole microbeads formulation in the hair-care portfolio.',pack:'shampoo',image:'assets/procraft-ketoconazole-microbeads-labelled.png',imageAlt:'Illustrative Ketoconazole microbeads shampoo bottle'},
      {name:'Caffeinated hair shampoo',type:'HAIR CLEANSER',strength:'Caffeinated shampoo concept',indication:'Hair regrowth',highlights:['The source portfolio highlights a combination of active ingredients.','The source describes the formulation as designed to avoid scalp dryness.'],detail:'We also explore a comb-applicator concept for this shampoo.',pack:'shampoo',image:'assets/procraft-caffeinated-hair-shampoo-labelled.png',imageAlt:'Illustrative caffeinated hair shampoo bottle'},
      {name:'Caffeinated hair serum',type:'HAIR SERUM',strength:'Caffeinated serum concept',indication:'Hair regrowth',highlights:['The source lists clinically proven ingredients.','The source highlights a comb applicator to support patient compliance.'],detail:'We include this caffeinated serum formulation concept in the portfolio.',pack:'dropper',image:'assets/procraft-caffeinated-hair-serum-labelled.png',imageAlt:'Illustrative caffeinated hair serum dropper bottle'},
      {name:'Hair booster serum',type:'HAIR SERUM',strength:'Novel + natural serum concept',indication:'Boosting hair regrowth; care for hair thinning and hair loss',highlights:['Supports scalp nourishment and hair-root strengthening, as described in the source.','The source describes support for hair growth and reduced hair thinning/loss.','Helps repair the hair surface, retain moisture and manage frizz, according to the source.'],detail:'Explore this scalp and hair-care concept.',pack:'dropper',image:'assets/procraft-hair-booster-serum.png',imageAlt:'Illustrative amber glass hair booster serum bottle'}
    ],
    skin: [
      {name:'Luliconazole cream',type:'TOPICAL CREAM',strength:'Luliconazole 1% w/v',indication:'Antifungal cream for tinea fungal infection',highlights:['The source portfolio lists an ethanol/IPA-free formulation with very low glycol content.'],detail:'We include this luliconazole antifungal cream concept in the skin-care portfolio.',pack:'jar'},
      {name:'Luliconazole lotion',type:'TOPICAL LOTION',strength:'Luliconazole 1% w/v',indication:'Antifungal lotion for tinea fungal infection',highlights:['The source portfolio lists an ethanol/IPA-free formulation with very low glycol content.'],detail:'We include this luliconazole antifungal lotion concept in the skin-care portfolio.',pack:'bottle'},
      {name:'Glycolic acid + urea lotion',type:'TOPICAL LOTION',strength:'Glycolic acid 15% + Urea 10%',indication:'Exfoliates and removes dead skin; supports lighter-looking skin tone',highlights:['The source lists stability, emulsification and patient-compliance benefits.','The source describes the formulation as non-irritating; confirm tolerability with finished-product testing.'],detail:'We present this formulation concept for exfoliation and skin care.',pack:'bottle'},
      {name:'Glycolic acid + urea cream',type:'TOPICAL CREAM',strength:'Glycolic acid 15% + Urea 10%',indication:'Foot care for dry, rough, cracked or callused feet; moisturising and exfoliation',highlights:['The source lists higher efficacy as a formulation benefit.','The source highlights customisation and compatibility with synergistic actives.'],detail:'We present this formulation concept for moisturising and exfoliating foot care.',pack:'jar'},
      {name:'Kojic dipalmitate cream',type:'TOPICAL CREAM',strength:'Kojic dipalmitate 2% w/v',indication:'Lip depigmentation cream',highlights:['The source lists no recrystallisation of key ingredients.','The source highlights no colour change, no stickiness and a non-messy formulation.'],detail:'We include this kojic dipalmitate cream concept in the skin-care portfolio.',pack:'jar'},
      {name:'Intense moisturising cream',type:'MOISTURISING CREAM',strength:'Moisturiser formulation concept',indication:'Moisturising skin care',highlights:['The source lists a unique combination of active ingredients.','Paraben-free formulation, as stated in the source.','The source highlights a non-sticky, mess-free formulation.'],detail:'We offer this paraben-free moisturiser concept with a non-sticky, mess-free formulation.',pack:'jar'},
      {name:'Skin depigmentation cream',type:'TOPICAL CREAM',strength:'Skin-care formulation concept',indication:'Skin depigmentation associated with Acanthosis Nigricans; hyperpigmentation',highlights:['The source lists pigmentation concerns on elbows, underarms, knees and neck.','The source describes gentle exfoliation and suitability for all skin types.'],detail:'We present this cream concept for skin pigmentation concerns.',pack:'jar'}
    ],
    baby: [
      {name:'Dexpanthenol 5% cream',type:'BABY CARE · COSMETIC',strength:'Dexpanthenol 5%',indication:'Dry, rough, scaly or itchy skin and minor skin irritation',ingredients:['Dexpanthenol 5%','Shea butter','Allantoin'],highlights:['Helps moisturise dry, rough, scaly and itchy skin','Helps address minor skin irritation','Helps maintain the skin’s natural pH at 5.5','Suitable for all skin types'],detail:'We present this Provitamin B5 moisturiser for dry, rough, scaly or itchy skin and minor skin irritation. It also supports skin-pH balance and soothes the skin, according to the product brief.',pack:'jar'},
      {name:'Zinc Oxide 10% cream',type:'BABY CARE · COSMETIC',strength:'Zinc Oxide 10%',indication:'Protective skin-barrier care; skin irritation',ingredients:['Zinc Oxide','Aloe vera extract','Squalene','Jojoba oil'],highlights:['Provides a protective barrier to the skin','Aloe vera extract provides hydrating and anti-inflammatory support, according to the product brief','Helps skin regain its original complexion and smoothness','Helps maintain the skin’s natural pH at 6','Suitable for all skin types','Helps protect and soothe skin from irritation'],detail:'We present this cream as a protective skin barrier formulation with hydrating and soothing properties. The product brief also notes support for the skin’s natural pH.',pack:'jar'},
      {name:'Gamma-Linolenic Acid lotion & cream',type:'BABY CARE · COSMETIC',strength:'Gamma-Linolenic Acid (GLA) 0.5% w/w',indication:'Dry, irritated and dermatitis-affected skin',ingredients:['Gamma-Linolenic Acid (GLA) 0.5% w/w','D-Panthenol','Safflower oil'],highlights:['Soothes dry and irritated skin','Supports care for dermatitis-affected skin','Helps improve overall skin texture'],detail:'This formulation aims to soothe dry, irritated and dermatitis-affected skin while supporting overall skin texture. We list both lotion and cream formats.',pack:'bottle'},
      {name:'Fusidic Acid 2% + Hydrocortisone 1% cream',type:'PHARMA PRODUCT',strength:'Fusidic Acid 2% + Hydrocortisone 1%',indication:'Inflammatory skin conditions with a secondary bacterial infection',ingredients:['Fusidic Acid 2%','Hydrocortisone 1%'],highlights:['We formulate this product for inflammatory skin conditions with a secondary bacterial infection'],detail:'Our portfolio lists this pharmaceutical formulation for inflammatory skin conditions with a secondary bacterial infection. Use it only under appropriate medical direction.',pack:'jar'}
    ],
    hygiene: [
      {name:'Hygiene wash',type:'WOMEN’S INTIMATE HYGIENE · COSMETIC',strength:'pH-balanced · pH 3.5',indication:'Women’s intimate hygiene; helps maintain the intimate area’s natural acidic environment and care for dryness, irritation and odour',ingredients:['Lactic acid','Sea buckthorn oil','Tea tree oil'],highlights:['Soap-free formulation','Helps maintain the intimate area’s natural acidic environment','Helps prevent dryness, irritation and odour'],detail:'We present a soap-free wash to help maintain the intimate area’s natural acidic environment. The product brief names lactic acid, sea buckthorn oil and tea tree oil as example ingredients.',pack:'bottle'}
    ]
  };
  const grid = document.getElementById('product-grid');
  const tabs = [...document.querySelectorAll('.category-tab')];
  const panel = document.getElementById('product-panel');
  const safe = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function card(product, index) {
    const indication = product.indication
      ? `<div class="product-content-block product-indication"><span class="content-label">INDICATIONS / USES</span><p class="product-description">${safe(product.indication)}</p></div>`
      : '';
    const benefits = Array.isArray(product.highlights) && product.highlights.length
      ? `<div class="product-content-block"><span class="content-label">KEY BENEFITS</span><ul class="product-highlights">${product.highlights.map(item => `<li>${safe(item)}</li>`).join('')}</ul></div>`
      : '';
    const ingredientList = Array.isArray(product.ingredients) && product.ingredients.length
      ? `<div class="ingredient-list" aria-label="Listed ingredients">${product.ingredients.map(item => `<span>${safe(item)}</span>`).join('')}</div>`
      : '';
    return `<article class="product-card text-product-card">
      <div class="product-card-top"><span class="product-index">${String(index + 1).padStart(2, '0')}</span><span class="product-type">${safe(product.type)}</span></div>
      <div class="product-info"><h3>${safe(product.name)}</h3><p class="product-strength">${safe(product.strength)}</p>${indication}${ingredientList}<p class="product-description">${safe(product.detail)}</p>${benefits}</div>
    </article>`;
  }
  function render(category) {
    if (!grid) return;
    const items = products[category] || [];
    if (!items.length) {
      const label = category === 'baby' ? 'Baby care' : 'Hygiene';
      grid.innerHTML = `<div class="empty-products"><h3>Explore our ${label.toLowerCase()} range</h3><p>We will add product details here when the approved portfolio information becomes available.</p></div>`;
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
