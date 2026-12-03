(function () {
  var dataEl = document.getElementById('pb-i18n-data');
  var tables = { uk: {}, en: {} };
  if (dataEl && dataEl.textContent) {
    try {
      tables = JSON.parse(dataEl.textContent);
    } catch (e) {}
  }

  function getInitialLang() {
    var attr = document.documentElement.getAttribute('data-lang');
    if (attr === 'en' || attr === 'uk') return attr;
    return 'uk';
  }

  var currentLang = getInitialLang();

  function t(key, lang) {
    var l = lang || currentLang;
    var table = tables[l] || tables.uk || {};
    if (Object.prototype.hasOwnProperty.call(table, key)) {
      return table[key];
    }
    var fallback = tables.uk || {};
    return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : key;
  }

  function applyLang(lang, persist) {
    currentLang = lang === 'en' ? 'en' : 'uk';
    document.documentElement.lang = currentLang;
    document.documentElement.setAttribute('data-lang', currentLang);

    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute('data-i18n');
      if (!key) continue;
      var prefix = el.getAttribute('data-i18n-prefix') || '';
      var suffix = el.getAttribute('data-i18n-suffix') || '';
      el.textContent = prefix + t(key, currentLang) + suffix;
    }

    var listNodes = document.querySelectorAll('[data-i18n-list]');
    for (var l = 0; l < listNodes.length; l++) {
      var listEl = listNodes[l];
      var rawKeys = listEl.getAttribute('data-i18n-list') || '';
      var sep = listEl.getAttribute('data-i18n-sep') || ', ';
      var parts = rawKeys ? rawKeys.split(',') : [];
      var translated = [];
      for (var p = 0; p < parts.length; p++) {
        translated.push(t(parts[p], currentLang));
      }
      var listPrefix = listEl.getAttribute('data-i18n-list-prefix-key');
      var head = listPrefix ? t(listPrefix, currentLang) + ': ' : '';
      listEl.textContent = head + translated.join(sep);
    }

    var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < phNodes.length; j++) {
      var phKey = phNodes[j].getAttribute('data-i18n-placeholder');
      if (phKey) phNodes[j].setAttribute('placeholder', t(phKey, currentLang));
    }

    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < ariaNodes.length; k++) {
      var ariaKey = ariaNodes[k].getAttribute('data-i18n-aria');
      if (ariaKey) ariaNodes[k].setAttribute('aria-label', t(ariaKey, currentLang));
    }

    var titleNodes = document.querySelectorAll('[data-i18n-title]');
    for (var m = 0; m < titleNodes.length; m++) {
      var titleKey = titleNodes[m].getAttribute('data-i18n-title');
      if (titleKey) titleNodes[m].setAttribute('title', t(titleKey, currentLang));
    }

    var altNodes = document.querySelectorAll('[data-i18n-alt]');
    for (var n = 0; n < altNodes.length; n++) {
      var altKey = altNodes[n].getAttribute('data-i18n-alt');
      if (altKey) altNodes[n].setAttribute('alt', t(altKey, currentLang));
    }

    var hrefNodes = document.querySelectorAll('[data-lang-href-uk][data-lang-href-en]');
    for (var h = 0; h < hrefNodes.length; h++) {
      var targetHref = hrefNodes[h].getAttribute(
        currentLang === 'en' ? 'data-lang-href-en' : 'data-lang-href-uk',
      );
      if (targetHref) hrefNodes[h].setAttribute('href', targetHref);
    }

    var body = document.body;
    if (body) {
      var pageTitleKey = body.getAttribute('data-title-key');
      var titlePrefix = body.getAttribute('data-title-prefix');
      var titleSuffixKey = body.getAttribute('data-title-suffix-key');
      if (pageTitleKey) {
        document.title = t(pageTitleKey, currentLang);
      } else if (titlePrefix) {
        var suffixText = titleSuffixKey ? ' ' + t(titleSuffixKey, currentLang) : '';
        document.title = titlePrefix + suffixText + ' | ' + t('brand.full', currentLang);
      }
    }

    if (persist) {
      try {
        window.localStorage.setItem('pb-lang', currentLang);
      } catch (e) {}

      try {
        var url = new URL(window.location.href);
        if (currentLang === 'en') {
          url.searchParams.set('lang', 'en');
        } else {
          url.searchParams.delete('lang');
        }
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) {}
    }

    try {
      window.dispatchEvent(new CustomEvent('pb:langchange', { detail: { lang: currentLang } }));
    } catch (e) {}
  }

  window.pbI18n = {
    getLang: function () {
      return currentLang;
    },
    t: t,
    setLang: function (lang) {
      applyLang(lang, true);
    },
    toggleLang: function () {
      applyLang(currentLang === 'en' ? 'uk' : 'en', true);
    },
  };

  var switchBtn = document.getElementById('lang-switch');
  if (switchBtn) {
    switchBtn.addEventListener('click', function () {
      window.pbI18n.toggleLang();
    });
  }

  if (currentLang !== 'uk') {
    applyLang(currentLang, false);
  }
})();
