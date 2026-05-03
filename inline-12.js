(function (w, d) {
      let dataDomainScript = '420a3f3c-5291-453b-aa3b-6c8a2d850e2e';
      if (!['prod','stage'].includes('prod')) {
        dataDomainScript = dataDomainScript + '-test';
      }
      const ldot = function () {
        var OptanonWrapper = function() { }
        const ot = d.createElement('script');
        ot.type = 'text/javascript';
        ot.defer = true;
        ot.onload = function() {
            w.__qb_ot_loaded__ = true;
            w.dispatchEvent(new CustomEvent('qb_ot_loaded', {detail: true}))
        };
        ot.onerror = function(e) {
            w.__qb_ot_failed__ = true;
            w.dispatchEvent(new CustomEvent('qb_ot_failed', {detail: e}))
        };
        ot.src = 'https://cdn.cookielaw.org/scripttemplates/otSDKStub.js';
        ot.setAttribute('data-domain-script', dataDomainScript);
        ot.setAttribute('data-document-language', true);
        d.head.insertBefore(ot, d.head.firstChild);
      };
      setTimeout(ldot, 100);
    })(window, document)