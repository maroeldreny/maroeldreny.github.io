(function () {
  'use strict';
  var C = window.MARO_OFFERS_CONFIG;
  if (!C) return;
  var SURPRISE = 'السعر مفاجأة';
  var OFFERS = C.OFFERS.filter(function (o) { return !o.hidden; });

  var WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3zm0 16.2c-1.5 0-2.9-.4-4.1-1.2l-.3-.2-2.8.7.8-2.7-.2-.3A7.2 7.2 0 1 1 12 19.2zm4-5.3c-.2-.1-1.3-.7-1.5-.7-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a5.9 5.9 0 0 1-2.9-2.5c-.2-.4.2-.4.6-1.2.1-.2 0-.3 0-.5l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.5 1 2.6a10 10 0 0 0 3.8 3.4c1.4.6 2 .7 2.7.6.4-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1l-.5-.1z"/></svg>';
  var GIFT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1.2"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M12 8c-1.5-4-6-4-5-1 .6 1.7 3 1 5 1zm0 0c1.5-4 6-4 5-1-.6 1.7-3 1-5 1z"/></svg>';

  function waLink(o) {
    var lines = ['أهلًا مطابع مارو الدريني 👋', '🎁 *' + C.GIFT_BADGE + ': ' + C.GIFT_LINE + '* 🎁', o.message + '.', 'المواصفات:'];
    o.specs.forEach(function (s) { lines.push('- ' + s); });
    lines.push(o.price ? 'السعر: ' + o.price : SURPRISE);
    lines.push('وطلبي جاي من الموقع، فالتصميم هدية زي ما مكتوب 🎁');
    return 'https://wa.me/' + C.WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function giftPill() {
    var gift = el('div', 'mo-gift mo-a');
    var gi = el('span', 'mo-gift-ico'); gi.innerHTML = GIFT_SVG;
    var gt = el('span', 'mo-gift-txt');
    gt.appendChild(el('small', '', C.GIFT_BADGE));
    gt.appendChild(el('b', '', C.GIFT_LINE));
    gift.appendChild(gi); gift.appendChild(gt);
    return gift;
  }
  function banner(id) {
    var top = document.getElementById(id);
    if (!top) return;
    top.className = 'mb mo-a';
    top.innerHTML = '<span class="mb-ico">' + GIFT_SVG + '</span><span class="mb-txt"><small>' + C.GIFT_BADGE + '</small><b>' + C.GIFT_LINE + '</b><span>' + C.GIFT_SUB + '</span></span>';
  }

  function buildCard(o, lazy) {
    var card = el('article', 'mo-card mo-anim');
      var fig = el('div', 'mo-img mo-a');
      var img = document.createElement('img');
      img.src = o.image; img.alt = o.name; img.width = 800; img.height = 1000; img.decoding = 'async'; if (lazy) img.loading = 'lazy';
      fig.appendChild(img);
      card.appendChild(fig);
      var body = el('div', 'mo-body');
      body.appendChild(el('h3', 'mo-name mo-a', o.name));
      body.appendChild(giftPill());
      var ul = el('ul', 'mo-specs mo-a');
      o.specs.forEach(function (s) { ul.appendChild(el('li', '', s)); });
      body.appendChild(ul);
      body.appendChild(el('p', 'mo-price mo-a' + (o.price ? '' : ' mo-price--surprise'), o.price || SURPRISE));
      var a = el('a', 'maro-btn maro-btn-primary maro-btn-block mo-order mo-a');
      a.innerHTML = WA_SVG + '<span class="mo-order-label">اطلب الآن</span>';
      a.href = waLink(o); a.target = '_blank'; a.rel = 'noreferrer';
      a.setAttribute('data-offer', o.id);
      body.appendChild(a);
      card.appendChild(body);
    return card;
  }

  // ---- Offers page: full cards ----
  var list = document.getElementById('maro-offers-list');
  if (list) {
    banner('maro-gift-banner');
    OFFERS.forEach(function (o) { list.appendChild(buildCard(o, false)); });
  }

  // ---- Home page: compact block ----
  var home = document.getElementById('maro-home-offers');
  if (home) {
    var wrap = el('div', 'mh-wrap mo-anim');
    var b = el('div', 'mb mb--compact mo-a');
    b.innerHTML = '<span class="mb-ico">' + GIFT_SVG + '</span><span class="mb-txt"><small>' + C.GIFT_BADGE + '</small><b>' + C.GIFT_LINE + '</b></span>';
    wrap.appendChild(b);
    var stack = el('div', 'mo-list mh-stack');
    OFFERS.forEach(function (o) { stack.appendChild(buildCard(o, true)); });
    wrap.appendChild(stack);
    var more = el('a', 'maro-btn maro-btn-primary maro-btn-block mo-a', 'شوف كل العروض');
    more.href = 'offers.html';
    wrap.appendChild(more);
    home.appendChild(wrap);
  }

  // ---- Round state: one expiry decision for the whole site ----
  // The offers page and the home block both read ROUND from offers-data.js and
  // both call endOffers(), so the round starts and ends in the same place.
  // window.__NOW__ is a clock hook so the end can be tested without waiting.
  var ROUND_END = new Date(C.ROUND.start).getTime() + C.ROUND.days * 86400000;
  function nowMs() { return window.__NOW__ || Date.now(); }
  function roundEnded() { return nowMs() >= ROUND_END; }

  // Expired terms stop being offered: the order link goes dead and the price is
  // marked ended. Offer names, specs, prices and dates stay exactly as written.
  function endOffers() {
    document.querySelectorAll('.mo-order').forEach(function (btn) {
      btn.removeAttribute('href');
      btn.setAttribute('aria-disabled', 'true');
      btn.classList.add('mo-order--ended');
      var l = btn.querySelector('.mo-order-label');
      if (l) l.textContent = 'انتهى العرض';
    });
    document.querySelectorAll('.mo-card').forEach(function (card) {
      card.classList.add('mo-card--ended');
    });
    document.querySelectorAll('.mo-price').forEach(function (price) {
      price.classList.add('mo-price--ended');
      if (!price.querySelector('.mo-ended-tag')) price.appendChild(el('span', 'mo-ended-tag', 'انتهى العرض'));
    });
  }

  // ---- One clock for both pages ----
  var box = document.getElementById('maro-round');
  var nums = box ? box.querySelectorAll('.maro-count-num') : null;
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var ended = false;
  var tick = function () {
    var diff = Math.max(0, ROUND_END - nowMs());
    if (diff === 0) {
      if (!ended) {
        ended = true;
        if (box) box.innerHTML = '<div class="mo-ended-msg">انتهى العرض</div>';
        endOffers();
      }
      clearInterval(timer);
      return;
    }
    if (nums) {
      nums[0].textContent = pad(Math.floor(diff / 86400000));
      nums[1].textContent = pad(Math.floor(diff % 86400000 / 3600000));
      nums[2].textContent = pad(Math.floor(diff % 3600000 / 60000));
      nums[3].textContent = pad(Math.floor(diff % 60000 / 1000));
    }
  };
  var timer = setInterval(tick, 1000);
  tick();
})();
