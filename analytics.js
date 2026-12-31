/* أول بيت - Google Analytics 4 (gtag) */
(function () {
  var ID = 'G-T0Z8P7JE0P';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  // affiliate_click: Amazon links carrying the associate tag
  function isAffiliate(href) {
    return /(^|\.)amazon\./i.test(href) || /[?&]tag=lgyash/i.test(href);
  }
  document.addEventListener('click', function (e) {
    var a = e.target;
    while (a && a.tagName !== 'A') { a = a.parentElement; }
    if (!a) { return; }
    var href = a.href || '';
    if (!isAffiliate(href)) { return; }
    gtag('event', 'affiliate_click', {
      merchant: 'amazon',
      link_url: href,
      link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100)
    });
  }, true);
})();
