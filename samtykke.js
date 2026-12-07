/* Human Solutions – samtykke til informasjonskapsler og Meta-piksel.
   Pikselen lastes bare når besøkende har sagt ja. Valget huskes i nettleseren. */
(function () {
  var PIXEL_ID = '1191895853407370';
  var KEY = 'hs-samtykke';

  function hent() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function lagre(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function lastPiksel() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    if (document.body && document.body.getAttribute('data-hendelse')) fbq('track', document.body.getAttribute('data-hendelse'));
  }

  function visBanner() {
    var css = document.createElement('style');
    css.textContent =
      '.hs-ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#2B1E2F;color:#E9DCE2;border:1px solid #6B4060;border-radius:16px;padding:18px 20px;font:15px/1.5 Inter,Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25)}' +
      '.hs-ck b{color:#FBF7F2}.hs-ck a{color:#E7B8B5}.hs-ck .r{display:flex;gap:10px;margin-top:12px;flex-wrap:wrap}' +
      '.hs-ck button{font:inherit;font-weight:600;border-radius:999px;padding:10px 18px;min-height:44px;cursor:pointer;border:1px solid #E7B8B5}' +
      '.hs-ck .ja{background:#A8435A;border-color:#A8435A;color:#FBF7F2}.hs-ck .nei{background:none;color:#E9DCE2}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.className = 'hs-ck'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Informasjonskapsler');
    d.innerHTML = '<b>Informasjonskapsler</b><br>Vi vil gjerne bruke informasjonskapsler fra Meta for å måle hvordan annonsene våre virker. ' +
      'Du velger selv. <a href="personvern.html">Les mer</a><div class="r"><button class="ja" type="button">Godta</button><button class="nei" type="button">Bare nødvendige</button></div>';
    document.body.appendChild(d);
    d.querySelector('.ja').onclick = function () { lagre('ja'); d.remove(); lastPiksel(); };
    d.querySelector('.nei').onclick = function () { lagre('nei'); d.remove(); };
  }

  function start() {
    var v = hent();
    if (v === 'ja') lastPiksel(); else if (v !== 'nei') visBanner();
  }
  window.hsEndreSamtykke = function () { try { localStorage.removeItem(KEY); } catch (e) {} visBanner(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
