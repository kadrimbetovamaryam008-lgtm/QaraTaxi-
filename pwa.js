window.addEventListener('load', function () {
  document.querySelectorAll('link[rel="manifest"]').forEach(function (l) {
    if (l.href.indexOf('blob:') === 0) l.remove();
  });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
});
