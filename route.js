(function () {
  window.siteRoute = function (base, o) {
    var old = o.old || {};
    function keyOf(path) {
      if (path.indexOf(base) !== 0 && path + '/' !== base) return null;
      var key = path.slice(base.length).replace(/index\.html$/, '').replace(/\/$/, '');
      return !key || o.has(key) ? key : null;
    }
    function fromHash(url) {
      var key = url.hash.slice(1);
      key = old[key] || key;
      return key && o.has(key) ? base + key + '/' + url.search : null;
    }
    function draw() {
      var plain = fromHash(location);
      if (plain) history.replaceState(null, '', plain);
      var key = keyOf(location.pathname);
      if (key) o.show(key);
      else o.landing();
      var title = document.querySelector('#content .page-title');
      if (title) document.title = title.textContent + ' - karmirarev';
      if (o.after) o.after();
      window.dispatchEvent(new Event('route'));
    }
    window.goRoute = function (url) {
      var plain = fromHash(url);
      if (plain) url = new URL(plain, location.origin);
      if (keyOf(url.pathname) === null) return false;
      if (url.pathname !== location.pathname) {
        history.pushState(null, '', url.pathname + url.search);
        draw();
      } else if (o.after) o.after();
      return true;
    };
    window.addEventListener('popstate', draw);
    draw();
  };
})();
