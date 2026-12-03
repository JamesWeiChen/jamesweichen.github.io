/* Translate the shared download card when a conference page changes language. */
(() => {
  'use strict';
  const cards = [...document.querySelectorAll('[data-acadenda-android-download]')].map(card => {
    const fields = ['h3', '.muted', 'img', 'figcaption', '.button-link'].map(selector => card.querySelector(selector));
    const en = fields.map(field => field.matches('img') ? field.alt : field.textContent);
    return { fields, en };
  });
  const zh = [
    '下載 Android 版 Acadenda',
    '用 Android 手機掃描 QR Code，或開啟 Google Play。',
    'Acadenda Google Play 下載 QR Code',
    '開啟 Acadenda 在 Google Play 的下載頁面。',
    '在 Google Play 下載 Acadenda'
  ];
  function translate() {
    const isChinese = /^zh(?:-|$)/i.test(document.documentElement.lang);
    for (const { fields, en } of cards) {
      fields.forEach((field, index) => {
        const label = (isChinese ? zh : en)[index];
        if (field.matches('img')) field.alt = label;
        else field.textContent = label;
      });
    }
  }
  translate();
  new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
