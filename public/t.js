(function () {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
  if (navigator.webdriver) return;
  var s = document.currentScript || document.querySelector('script[data-site]');
  var rawSite = (s && s.getAttribute('data-site')) || window.location.hostname || '';
  var site = rawSite.replace(/^www\./i, '').toLowerCase();
  if (!site) return;
  var endpoint = (s && s.getAttribute('data-api')) || 'https://clearrank.uk/api/collect';
  var utmSource = '';
  try {
    var qsParams = new URLSearchParams(window.location.search || '');
    utmSource = (
      qsParams.get('utm_source') ||
      qsParams.get('ref') ||
      qsParams.get('source') ||
      ''
    )
      .trim()
      .toLowerCase()
      .slice(0, 80);
  } catch (e) {}
  var payloadObj = {
    site: site,
    path: window.location.pathname || '/',
    referrer: document.referrer || '',
    utmSource: utmSource,
    width: window.innerWidth || 1280,
  };
  var payload = JSON.stringify(payloadObj);
  try {
    if (navigator.sendBeacon) {
      var sent = navigator.sendBeacon(endpoint, new Blob([payload], { type: 'text/plain;charset=UTF-8' }));
      if (sent) return;
    }
    fetch(endpoint, {
      method: 'POST',
      body: payload,
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      keepalive: true,
      mode: 'cors',
    }).catch(function () {
      var qs =
        '?site=' +
        encodeURIComponent(payloadObj.site) +
        '&path=' +
        encodeURIComponent(payloadObj.path) +
        '&ref=' +
        encodeURIComponent(payloadObj.referrer) +
        '&utm=' +
        encodeURIComponent(payloadObj.utmSource) +
        '&w=' +
        encodeURIComponent(String(payloadObj.width));
      new Image().src = endpoint + qs;
    });
  } catch (e) {}
})();
