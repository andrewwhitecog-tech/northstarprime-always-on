/* Zero-cookie cross-channel source attribution helper for northstarprime.net.
 * Reads ?src=<channel> (e.g. facebook, tiktok, instagram, x, pinterest, youtube),
 * keeps it only inside same-tab sessionStorage, and adds utm_content=<channel>
 * to outbound Gumroad checkout links that do not already specify utm_content.
 * No cookies, no network requests, no personal data.
 */
(function (root) {
  "use strict";
  var SRC_RE = /^[a-z0-9][a-z0-9_-]{0,23}$/;
  var STORE_KEY = "nsp_src_channel";
  var ALLOWED_HOSTS = {
    "andrewcog.gumroad.com": true,
    "gumroad.com": true,
    "www.gumroad.com": true
  };

  function sanitizeSource(raw) {
    if (typeof raw !== "string") return "";
    var v = raw.trim().toLowerCase();
    return SRC_RE.test(v) ? v : "";
  }

  function resolveSource(search, storage) {
    var src = "";
    try {
      var params = new URLSearchParams(search || "");
      src = sanitizeSource(params.get("src") || params.get("ref_src") || "");
    } catch (_) {}
    if (src) {
      try {
        if (storage && typeof storage.setItem === "function") {
          storage.setItem(STORE_KEY, src);
        }
      } catch (_) {}
      return src;
    }
    try {
      if (storage && typeof storage.getItem === "function") {
        return sanitizeSource(storage.getItem(STORE_KEY) || "");
      }
    } catch (_) {}
    return "";
  }

  function applySourceToHref(href, src) {
    var clean = sanitizeSource(src);
    if (!clean || typeof href !== "string") return href;
    try {
      var u = new URL(href);
      if (u.protocol !== "https:" || !ALLOWED_HOSTS[u.hostname.toLowerCase()]) {
        return href;
      }
      if (!u.pathname.startsWith("/l/") && u.hostname.toLowerCase() !== "andrewcog.gumroad.com") {
        return href;
      }
      if (!u.searchParams.has("utm_source")) {
        u.searchParams.set("utm_source", "northstarprime.net");
      }
      if (!u.searchParams.has("utm_content")) {
        u.searchParams.set("utm_content", clean);
      }
      return u.toString();
    } catch (_) {
      return href;
    }
  }

  function hydrateLinks(doc, search, storage) {
    var src = resolveSource(search, storage);
    if (!src || !doc || typeof doc.querySelectorAll !== "function") return 0;
    var anchors = doc.querySelectorAll('a[href^="https://andrewcog.gumroad.com"]');
    var updated = 0;
    for (var i = 0; i < anchors.length; i++) {
      var oldHref = anchors[i].getAttribute("href");
      var newHref = applySourceToHref(oldHref, src);
      if (newHref && newHref !== oldHref) {
        anchors[i].setAttribute("href", newHref);
        updated++;
      }
    }
    return updated;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      sanitizeSource: sanitizeSource,
      resolveSource: resolveSource,
      applySourceToHref: applySourceToHref,
      hydrateLinks: hydrateLinks
    };
  } else if (root && root.document) {
    var run = function () {
      var st = null;
      try { st = root.sessionStorage; } catch (_) {}
      hydrateLinks(root.document, root.location ? root.location.search : "", st);
    };
    if (root.document.readyState === "loading") {
      root.document.addEventListener("DOMContentLoaded", run, { once: true });
    } else {
      run();
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
