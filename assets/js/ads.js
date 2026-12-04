/* Predisposizione Google Ads (caricato solo se google_ads.id è configurato in _config.yml).
   Imposta Google Consent Mode v2 su "denied" di default e fornisce fpTrackConversion()
   senza richiedere script inline (piena compatibilità con CSP senza 'unsafe-inline'). */
(function () {
  var cfg = document.getElementById('ads-config');
  if (!cfg) return;
  var adsId = cfg.getAttribute('data-ads-id');
  if (!adsId) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied'
  });
  gtag('js', new Date());
  gtag('config', adsId);

  var labels = {
    phone: cfg.getAttribute('data-conv-phone') || '',
    whatsapp: cfg.getAttribute('data-conv-whatsapp') || '',
    email: cfg.getAttribute('data-conv-email') || ''
  };

  window.fpTrackConversion = function (channel) {
    var label = labels[channel];
    if (!label) return;
    gtag('event', 'conversion', { send_to: adsId + '/' + label });
  };
})();
