/* Nordlys & Co. — restrained two-colour wordmark, applied to every page. */
(function () {
  "use strict";
  if (window.__nordlysBrandWordmark) return;
  window.__nordlysBrandWordmark = true;

  var SKIP = "script,style,title,noscript,template,textarea,option,code,pre,svg,[data-no-mt],.notranslate,.brand-wordmark,.brand-word,.brand-tail";
  var RX = /(Nordlys(?:\s*&\s*|\s+)Co\.|\bNordlys\b)/g;

  function skip(node) {
    var p = node && node.parentElement;
    if (!p) return true;
    return !!p.closest(SKIP);
  }

  function mark(el, extra) {
    if (extra) el.className = extra;
    el.setAttribute("translate", "no");
    el.setAttribute("data-no-mt", "");
    return el;
  }

  function wrapNode(node) {
    var text = node.nodeValue;
    if (!text || text.indexOf("Nordlys") < 0) return false;
    RX.lastIndex = 0;
    if (!RX.test(text)) return false;
    RX.lastIndex = 0;

    var frag = document.createDocumentFragment(), last = 0, m, changed = false;
    while ((m = RX.exec(text))) {
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      var hit = m[0];
      if (/Co\.$/.test(hit)) {
        var wrapper = mark(document.createElement("span"), "brand-wordmark notranslate");
        var word = mark(document.createElement("span"), "brand-word notranslate");
        word.textContent = "Nordlys";
        var tail = mark(document.createElement("span"), "brand-tail notranslate");
        tail.textContent = hit.slice("Nordlys".length);
        wrapper.appendChild(word);
        wrapper.appendChild(tail);
        frag.appendChild(wrapper);
      } else {
        var only = mark(document.createElement("span"), "brand-word notranslate");
        only.textContent = "Nordlys";
        frag.appendChild(only);
      }
      last = m.index + hit.length;
      changed = true;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    if (changed && node.parentNode) {
      node.parentNode.replaceChild(frag, node);
      return true;
    }
    return false;
  }

  function scan(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { return skip(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) wrapNode(nodes[i]);
  }

  var pending = false;
  var observer = new MutationObserver(function () { schedule(); });

  function startObserver() {
    var target = document.body || document.documentElement;
    if (target) observer.observe(target, { childList: true, characterData: true, subtree: true });
  }

  function schedule() {
    if (pending) return;
    pending = true;
    var raf = window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); };
    raf(function () {
      pending = false;
      if (!document.body) return;
      observer.disconnect();
      try { scan(document.body); } finally { startObserver(); }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", schedule, { once: true });
  } else {
    schedule();
  }
  startObserver();
})();
