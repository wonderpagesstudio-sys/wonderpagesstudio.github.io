// Wonder Pages Studio: anteprima leggera YouTube Shorts.
// Il player (e i suoi cookie) viene caricato solo quando il visitatore clicca.
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.wps-yt');
  if (!btn || btn.querySelector('iframe')) return;
  var id = btn.getAttribute('data-id');
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
  var iframe = document.createElement('iframe');
  iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
  iframe.title = btn.getAttribute('aria-label') || 'Video YouTube';
  iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen = true;
  // Sopra il velo .wps-yt::after, altrimenti i tocchi non arrivano al player (iPhone: niente autoplay).
  iframe.style.zIndex = '3';
  // Il player non può stare dentro un <button>: lo si sostituisce con un div.
  var box = document.createElement('div');
  box.className = 'wps-yt';
  box.appendChild(iframe);
  var link = document.createElement('a');
  link.href = 'https://www.youtube.com/shorts/' + id;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'Apri su YouTube ↗';
  link.style.cssText = 'display:block;padding:10px 0;text-align:center;font-weight:700;color:inherit;text-decoration:underline;';
  var wrap = document.createElement('div');
  wrap.appendChild(box);
  wrap.appendChild(link);
  btn.replaceWith(wrap);
});
