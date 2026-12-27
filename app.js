(function () {
  // Interactive MediaWiki mw-collapsible blocks (both div-style and table-style)
  document.querySelectorAll('.mw-collapsible').forEach(function (box) {
    var isTable = box.tagName === 'TABLE';
    var content = isTable
      ? box.querySelector(':scope > tbody')
      : box.querySelector(':scope > .mw-collapsible-content');
    if (!content) return;
    var hasAudit = !!content.querySelector('[title^="Audit:"]') || !!box.querySelector('[title^="Audit:"]');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mw-collapsible-toggle';
    function sync() {
      var collapsed = box.classList.contains('mw-collapsed');
      btn.textContent = collapsed ? '[Expand]' : '[Collapse]';
      if (hasAudit && collapsed) {
        btn.textContent = isTable ? '[Expand · contains false claim]' : '[Expand · contains false claim]';
        btn.style.color = '#c00000';
        btn.style.fontWeight = '700';
      } else {
        btn.style.color = '';
        btn.style.fontWeight = '';
      }
    }
    btn.addEventListener('click', function () {
      box.classList.toggle('mw-collapsed');
      sync();
    });
    if (isTable) {
      var firstTh = box.querySelector(':scope > tbody > tr:first-child > th') || box.querySelector(':scope > tbody > tr:first-child > td');
      if (firstTh) {
        firstTh.appendChild(btn);
      } else {
        box.parentNode.insertBefore(btn, box);
      }
    } else {
      box.insertBefore(btn, box.firstChild);
    }
    sync();
  });

  // Expand any collapsible ancestor of the URL hash target
  function openHashTarget() {
    if (!location.hash) return;
    try {
      var id = decodeURIComponent(location.hash.slice(1));
      var el = document.getElementById(id);
      if (!el) return;
      var p = el.closest('.mw-collapsible.mw-collapsed');
      while (p) {
        p.classList.remove('mw-collapsed');
        var b = p.querySelector(':scope > .mw-collapsible-toggle');
        if (b) { b.textContent = '[Collapse]'; b.style.color = ''; b.style.fontWeight = ''; }
        p = p.parentElement ? p.parentElement.closest('.mw-collapsible.mw-collapsed') : null;
      }
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (e) {}
  }
  window.addEventListener('hashchange', openHashTarget);
  openHashTarget();

  // Click popover for Audit: tooltips (easy reading on desktop & mobile)
  var pop = document.createElement('div');
  pop.className = 'audit-popover';
  pop.innerHTML = '<button class="pop-close" type="button">✕</button><div class="pop-body"></div>';
  document.body.appendChild(pop);
  pop.querySelector('.pop-close').addEventListener('click', function () { pop.style.display = 'none'; });
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[title^="Audit:"]');
    if (!t) return;
    pop.querySelector('.pop-body').textContent = t.getAttribute('title');
    pop.style.display = 'block';
  });
})();
