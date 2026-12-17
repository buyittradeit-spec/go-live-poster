// Go-Live Poster — shared settings and footer.
// Edit the three links below; every page picks them up.
window.GLP = {
  maker: 'BuyItTradeIt',
  site: 'https://buyittradeit.com',
  tipJar: 'https://ko-fi.com/J4V128ZBWE',
  streamlabsAff: 'https://streamlabs.pxf.io/enGjyX',
  promo: { url: 'https://buyitprintables.com/', name: 'BuyIt Printables', text: 'AI sticker, card, wall art and coloring page makers, plus printables for creators and their fans.' }
};

// Inside the BuyItTradeIt Android app, hide the tip jar and Ko-fi button (Google Play payment rules).
// buyittradeit.com/assets/app-mode.js sets this flag; it carries over because the poster is served
// from buyittradeit.com/poster/. Normal browsers are not changed.
(function () {
  var on = false;
  try { on = sessionStorage.getItem('bit_appview') === '1'; } catch (e) {}
  if ((document.referrer || '').indexOf('android-app://com.buyittradeit.app') === 0) on = true;
  try { if (/Android/i.test(navigator.userAgent) && matchMedia('(display-mode: standalone)').matches) on = true; } catch (e) {}
  if (!on) return;
  window.GLP.inApp = true;
  window.GLP.tipJar = '';
  var st = document.createElement('style');
  st.textContent = '.kofi-support,a[href*="ko-fi.com"]{display:none!important}';
  document.head.appendChild(st);
})();

(function () {
  function tagged(u, medium) {
    try { var x = new URL(u); x.searchParams.set('utm_source', 'go-live-poster'); x.searchParams.set('utm_medium', medium); return x.toString(); }
    catch (e) { return u; }
  }
  window.GLP.tagged = tagged;

  function footer() {
    var f = document.getElementById('credit');
    if (!f) return;
    var G = window.GLP, bits = [];
    bits.push('Free tool made by <a href="' + tagged(G.site, 'credit') + '" target="_blank" rel="noopener">' + G.maker + '</a>. No sign-up, no fees, nothing leaves your browser.');
    var btns = [];
    if (G.tipJar) btns.push('<a class="tipbtn" href="' + G.tipJar + '" target="_blank" rel="noopener">☕ Tip jar</a>');
    if (G.streamlabsAff) btns.push('<a class="tipbtn alt" href="' + G.streamlabsAff + '" target="_blank" rel="noopener sponsored">Get Streamlabs</a>');
    if (btns.length) bits.push('<span class="footbtns">' + btns.join('') + '</span><span class="footnote">' + (G.tipJar ? 'Tips keep these tools free. ' : '') + 'Streaming? Streamlabs runs the tip jar and alerts this overlay hooks into.</span>');
    if (G.streamlabsAff) bits.push('Some links are affiliate links. I may earn a commission at no cost to you.');
    var html = bits.map(function (b) { return '<p>' + b + '</p>'; }).join('');
    if (G.promo && G.promo.url) html += '<a class="promo" href="' + tagged(G.promo.url, 'footer-ad') + '" target="_blank" rel="noopener"><span class="promo-tag">Also from ' + G.maker + '</span><b>' + G.promo.name + ' →</b><span>' + G.promo.text + '</span></a>';
    f.innerHTML = html;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', footer); else footer();

  // Keep the Poster / Recap / Overlay tabs in the same folder as the current page.
  // Netlify's pretty URLs rewrite them to /recap and /overlay, which breaks them
  // when the poster is served from buyittradeit.com/poster/.
  function fixTabs() {
    var path = location.pathname;
    // buyittradeit.com/poster (no trailing slash) must still resolve inside /poster/
    if (/\/poster$/.test(path)) path += '/';
    var base = location.origin + path.replace(/[^\/]*$/, '');
    var links = document.querySelectorAll('nav.top a');
    for (var i = 0; i < links.length; i++) {
      var m = (links[i].getAttribute('href') || '').match(/^(?:\.\/|\/)?(recap|overlay)(?:\.html)?$/);
      if (m) links[i].href = base + m[1];
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixTabs); else fixTabs();

  // "Back to BuyItTradeIt" button at the end of the tab row on every page.
  function backLink() {
    var nav = document.querySelector('nav.top');
    if (!nav || nav.querySelector('.back-home')) return;
    nav.style.alignItems = 'center';
    nav.style.width = '100%';
    var a = document.createElement('a');
    a.className = 'back-home';
    a.href = tagged(window.GLP.site, 'back-button');
    a.textContent = '← Back to BuyItTradeIt';
    a.style.marginLeft = 'auto';
    a.style.color = 'var(--amber)';
    a.style.borderColor = 'var(--amber)';
    nav.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', backLink); else backLink();
})();
