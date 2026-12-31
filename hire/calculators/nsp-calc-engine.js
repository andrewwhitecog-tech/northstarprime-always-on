/**
 * NorthStar White-Label Interactive Calculator Engine (v1.0)
 * Zero-dependency, embeddable HTML5/JS calculator framework for:
 *   1. Meal-Prep & Nutrition Plate Builders (B2B meal delivery, cafés, dietitians)
 *   2. Local Trades Instant Project Estimators (decking, roofing, painting, HVAC, remodel)
 *
 * Host anywhere for $0/mo (GitHub Pages, Cloudflare Pages, Shopify, WordPress, Wix)
 * via single <iframe src="..."> or <div data-nsp-calc="..."> + <script src="nsp-calc-engine.js">.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.NorthStarCalc = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function roundInt(n) {
    return Math.round(Number(n) || 0);
  }

  function formatMoney(n) {
    return "$" + roundInt(n).toLocaleString("en-US");
  }

  /**
   * Pure calculation engine for Meal-Prep / Nutrition Plate Builder.
   * Accepts an array of selected items [{id, name, qty, calories, protein_g, carbs_g, fat_g, sodium_mg, potassium_mg, phosphorus_mg, price_usd}]
   * and target ceilings {calories, protein_g, sodium_mg, potassium_mg, phosphorus_mg}.
   */
  function computeMealPlate(items, targets) {
    const totals = {
      itemCount: 0,
      calories: 0,
      protein_g: 0,
      carbs_g: 0,
      fat_g: 0,
      sodium_mg: 0,
      potassium_mg: 0,
      phosphorus_mg: 0,
      price_usd: 0
    };

    for (const item of items || []) {
      const qty = Math.max(0, Number(item.qty) || 0);
      if (qty <= 0) continue;
      totals.itemCount += qty;
      totals.calories += (Number(item.calories) || 0) * qty;
      totals.protein_g += (Number(item.protein_g) || 0) * qty;
      totals.carbs_g += (Number(item.carbs_g) || 0) * qty;
      totals.fat_g += (Number(item.fat_g) || 0) * qty;
      totals.sodium_mg += (Number(item.sodium_mg) || 0) * qty;
      totals.potassium_mg += (Number(item.potassium_mg) || 0) * qty;
      totals.phosphorus_mg += (Number(item.phosphorus_mg) || 0) * qty;
      totals.price_usd += (Number(item.price_usd) || 0) * qty;
    }

    const limits = Object.assign(
      { calories: 700, protein_g: 30, sodium_mg: 600, potassium_mg: 700, phosphorus_mg: 300 },
      targets || {}
    );

    const gauges = ["sodium_mg", "potassium_mg", "phosphorus_mg", "calories"].map(function (key) {
      const val = Math.round(totals[key] * 10) / 10;
      const max = Number(limits[key]) || 1;
      const pct = Math.round((val / max) * 100);
      let status = "ok";
      if (pct > 100) status = "over";
      else if (pct >= 80) status = "warn";
      return { key: key, value: val, limit: max, pct: pct, status: status };
    });

    totals.price_usd = Math.round(totals.price_usd * 100) / 100;
    return { totals: totals, limits: limits, gauges: gauges };
  }

  /**
   * Pure calculation engine for Local Trades Instant Quote Estimator.
   * config: {
   *   baseMobilization: number,
   *   unitRate: number,
   *   tiers: { [id]: { label, multiplier } },
   *   addons: [{ id, label, flatCost, perUnitCost }],
   *   variancePct: number (e.g. 0.12 for +/- 12% ballpark range)
   * }
   * input: { units: number, tierId: string, addonIds: string[], rush: boolean, rushMultiplier?: number }
   */
  function computeTradesQuote(config, input) {
    const units = Math.max(0, Number(input && input.units) || 0);
    const tier = (config.tiers && config.tiers[input.tierId]) || { label: "Standard", multiplier: 1 };
    const baseMobilization = Number(config.baseMobilization) || 0;
    const unitRate = Number(config.unitRate) || 0;
    const laborAndMaterial = units * unitRate * (Number(tier.multiplier) || 1);

    const selectedAddonIds = new Set((input && input.addonIds) || []);
    const addonBreakdown = [];
    let addonsTotal = 0;
    for (const addon of config.addons || []) {
      if (selectedAddonIds.has(addon.id)) {
        const cost = (Number(addon.flatCost) || 0) + (Number(addon.perUnitCost) || 0) * units;
        addonsTotal += cost;
        addonBreakdown.push({ id: addon.id, label: addon.label, cost: roundInt(cost) });
      }
    }

    let subtotal = baseMobilization + laborAndMaterial + addonsTotal;
    const rushMultiplier = input && input.rush ? (Number(config.rushMultiplier) || 1.15) : 1;
    const rushFee = input && input.rush ? subtotal * (rushMultiplier - 1) : 0;
    const mid = subtotal + rushFee;

    const variance = Number(config.variancePct) || 0.12;
    const low = roundInt(mid * (1 - variance));
    const high = roundInt(mid * (1 + variance));

    return {
      units: units,
      tierLabel: tier.label,
      baseMobilization: roundInt(baseMobilization),
      laborAndMaterial: roundInt(laborAndMaterial),
      addonsTotal: roundInt(addonsTotal),
      addonBreakdown: addonBreakdown,
      rushFee: roundInt(rushFee),
      midpoint: roundInt(mid),
      lowEstimate: low,
      highEstimate: high,
      rangeText: formatMoney(low) + " – " + formatMoney(high)
    };
  }

  /**
   * Parse simple CSV text (header row + comma-separated rows) into objects for menu/catalog imports.
   */
  function parseSimpleCSV(csvText) {
    const lines = String(csvText || "")
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map(function (l) { return l.trim(); })
      .filter(Boolean);
    if (lines.length < 2) return [];
    const headers = lines[0].split(",").map(function (h) { return h.trim(); });
    return lines.slice(1).map(function (line) {
      const cols = line.split(",").map(function (c) { return c.trim(); });
      const row = {};
      headers.forEach(function (h, idx) {
        const raw = cols[idx] !== undefined ? cols[idx] : "";
        const num = Number(raw);
        row[h] = raw !== "" && !Number.isNaN(num) ? num : raw;
      });
      return row;
    });
  }

  return {
    version: "1.0.0",
    computeMealPlate: computeMealPlate,
    computeTradesQuote: computeTradesQuote,
    parseSimpleCSV: parseSimpleCSV,
    formatMoney: formatMoney
  };
});
