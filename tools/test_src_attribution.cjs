#!/usr/bin/env node
"use strict";
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const vm = require("node:vm");
const mod = require(path.join(__dirname, "..", "static", "front", "nsp-src-attribution.js"));

// 1. Source sanitization (strict allowlist, no injection)
assert.equal(mod.sanitizeSource("Facebook"), "facebook");
assert.equal(mod.sanitizeSource("  yt_shorts-26 "), "yt_shorts-26");
assert.equal(mod.sanitizeSource("<script>"), "");
assert.equal(mod.sanitizeSource("bad space"), "");
assert.equal(mod.sanitizeSource("a".repeat(25)), "");
assert.equal(mod.sanitizeSource("-leading"), "");
assert.equal(mod.sanitizeSource(""), "");

// 2. Session carry across internal navigation
const mem = new Map();
const fakeStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v)),
};
assert.equal(mod.resolveSource("?src=facebook", fakeStorage), "facebook");
assert.equal(mod.resolveSource("", fakeStorage), "facebook");
assert.equal(mod.resolveSource("?src=tiktok", fakeStorage), "tiktok");
assert.equal(mod.resolveSource("?src=bad!!", fakeStorage), "tiktok");

// 3. Outbound Gumroad UTM preservation + non-Gumroad isolation
const existing = "https://andrewcog.gumroad.com/l/vorath-holiday-complete-box-21?utm_source=northstarprime.net&utm_medium=links_page&utm_campaign=bio_links";
const tagged = mod.applySourceToHref(existing, "facebook");
assert.equal(tagged, existing + "&utm_content=facebook");

// Preserve explicit utm_content if already set
assert.equal(mod.applySourceToHref(existing + "&utm_content=hero", "tiktok"), existing + "&utm_content=hero");

// Fill utm_source if absent on bare storefront root
assert.equal(
  mod.applySourceToHref("https://andrewcog.gumroad.com/", "pinterest"),
  "https://andrewcog.gumroad.com/?utm_source=northstarprime.net&utm_content=pinterest"
);

// Leave unrelated external hosts untouched
assert.equal(mod.applySourceToHref("https://example.com/l/foo", "facebook"), "https://example.com/l/foo");
assert.equal(mod.applySourceToHref("javascript:alert(1)", "facebook"), "javascript:alert(1)");

// 4. Verify real HTML pages all load nsp-src-attribution.js and have 0 bare Gumroad /l/ hrefs
const root = path.join(__dirname, "..");
for (const rel of ["index.html", "links/index.html", "store/index.html", "holidays/index.html", "merch/index.html"]) {
  const html = fs.readFileSync(path.join(root, rel), "utf8");
  if (rel === "links/index.html") {
    assert.ok(html.includes('nsp_src_channel') && html.includes('utm_content'), "links/index.html missing inline src attribution");
  } else {
    assert.ok(
      html.includes('<script src="/static/front/nsp-src-attribution.js" defer></script>'),
      `${rel} missing nsp-src-attribution.js`
    );
  }
  const re = /href="(https:\/\/andrewcog\.gumroad\.com\/l\/[^"]+)"/g;
  let m;
  const bare = [];
  while ((m = re.exec(html)) !== null) {
    if (!m[1].includes("utm_source=")) bare.push(m[1]);
  }
  assert.deepEqual(bare, [], `${rel} still has bare Gumroad /l/ hrefs: ${bare.slice(0, 5).join(", ")}`);
}

// 5. Execute the exact inline <script> from links/index.html in an isolated VM
//    to verify protocol/host allowlist and independent utm_source parity.
const linksHtml = fs.readFileSync(path.join(root, "links/index.html"), "utf8");
const inlineMatch = linksHtml.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/);
assert.ok(inlineMatch, "links/index.html missing inline <script> before </body>");
const inlineCode = inlineMatch[1];

const mkAnchor = (href) => ({
  _href: href,
  getAttribute(k) { return k === "href" ? this._href : null; },
  setAttribute(k, v) { if (k === "href") this._href = String(v); },
});
const inlineAnchors = [
  mkAnchor("https://andrewcog.gumroad.com/l/a?utm_source=northstarprime.net&utm_medium=links_page"),
  mkAnchor("https://andrewcog.gumroad.com/l/b?utm_content=hero"),
  mkAnchor("https://andrewcog.gumroad.com/"),
  mkAnchor("https://andrewcog.gumroad.com.evil.com/l/spoof"),
  mkAnchor("https://evil-andrewcog.gumroad.com/l/spoof"),
  mkAnchor("http://andrewcog.gumroad.com/l/insecure"),
  mkAnchor("https://andrewcog.gumroad.com@evil.com/l/userinfo"),
  mkAnchor("https://example.com/l/other"),
  mkAnchor("/store/"),
];
const inlineStore = new Map();
vm.runInNewContext(inlineCode, {
  URL,
  URLSearchParams,
  location: { search: "?src=Facebook" },
  sessionStorage: {
    getItem: (k) => (inlineStore.has(k) ? inlineStore.get(k) : null),
    setItem: (k, v) => inlineStore.set(k, String(v)),
  },
  document: {
    querySelectorAll: (sel) => (sel === "a[href]" ? inlineAnchors : []),
  },
});
assert.equal(inlineStore.get("nsp_src_channel"), "facebook");
assert.equal(
  inlineAnchors[0]._href,
  "https://andrewcog.gumroad.com/l/a?utm_source=northstarprime.net&utm_medium=links_page&utm_content=facebook"
);
assert.equal(
  inlineAnchors[1]._href,
  "https://andrewcog.gumroad.com/l/b?utm_content=hero&utm_source=northstarprime.net"
);
assert.equal(
  inlineAnchors[2]._href,
  "https://andrewcog.gumroad.com/?utm_source=northstarprime.net&utm_content=facebook"
);
assert.equal(inlineAnchors[3]._href, "https://andrewcog.gumroad.com.evil.com/l/spoof");
assert.equal(inlineAnchors[4]._href, "https://evil-andrewcog.gumroad.com/l/spoof");
assert.equal(inlineAnchors[5]._href, "http://andrewcog.gumroad.com/l/insecure");
assert.equal(inlineAnchors[6]._href, "https://andrewcog.gumroad.com@evil.com/l/userinfo");
assert.equal(inlineAnchors[7]._href, "https://example.com/l/other");
assert.equal(inlineAnchors[8]._href, "/store/");

// 5. Wave 8 buy-page attribution coverage (all wired non-frozen English pages)
const wiredBuyPages = [
  "3d-prints/index.html",
  "acid-voxel-halloween/index.html",
  "brick-alchemy/index.html",
  "brick-alchemy/studio/index.html",
  "chromatic/index.html",
  "ckd-kitchen/index.html",
  "coloring-studio/index.html",
  "comics/index.html",
  "games/index.html",
  "hire/local-business-website/index.html",
  "idc-programming/index.html",
  "literature/index.html",
  "little-light-library/index.html",
  "music/index.html",
  "oracle/index.html",
  "play/index.html",
  "rich-yn/index.html",
  "sacred-worlds/index.html",
  "stickerforge/comedy-vault/index.html",
  "stream-overlays/index.html",
  "tarot/index.html",
  "unc-v/index.html",
  "vorath-x-icp-dark-carnival/index.html",
  "vorath2028/index.html"
];
const scriptTag = '<script src="/static/front/nsp-src-attribution.js" defer></script>';
for (const rel of wiredBuyPages) {
  const html = fs.readFileSync(path.join(__dirname, "..", rel), "utf8");
  assert.ok(html.includes(scriptTag), `Missing attribution script tag in ${rel}`);
  assert.equal(html.split(scriptTag).length - 1, 1, `Duplicate attribution script tag in ${rel}`);
  assert.ok(!html.includes("\r"), `CRLF detected in ${rel}`);
}

console.log("PASS: nsp-src-attribution.js unit + inline links VM + static HTML checks OK");
