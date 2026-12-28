/* SpaceCash Forge Beacon — Real In-Browser Web Crypto SHA-256d Verifier (Zero Trackers) */
'use strict';

(function () {
  const $ = (id) => document.getElementById(id);
  const fmtInt = (v) => (v == null || !Number.isFinite(Number(v))) ? '—' : new Intl.NumberFormat('en-US').format(Number(v));
  let beaconDoc = null;

  async function sha256Bytes(bytes) {
    const buf = await crypto.subtle.digest('SHA-256', bytes);
    return new Uint8Array(buf);
  }

  async function sha256dBytes(bytes) {
    return sha256Bytes(await sha256Bytes(bytes));
  }

  function toHex(u8) {
    return Array.from(u8, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function bitcoinMerkleRootHex(leaves) {
    const enc = new TextEncoder();
    if (!leaves || !leaves.length) return toHex(await sha256dBytes(new Uint8Array(0)));
    let level = [];
    for (const leaf of leaves) {
      level.push(await sha256dBytes(enc.encode(String(leaf))));
    }
    while (level.length > 1) {
      if (level.length % 2 === 1) level.push(level[level.length - 1]);
      const next = [];
      for (let i = 0; i < level.length; i += 2) {
        const joined = new Uint8Array(level[i].length + level[i + 1].length);
        joined.set(level[i], 0);
        joined.set(level[i + 1], level[i].length);
        next.push(await sha256dBytes(joined));
      }
      level = next;
    }
    return toHex(level[0]);
  }

  function setText(id, val) {
    const el = $(id);
    if (el && val !== undefined && val !== null) el.textContent = String(val);
  }

  function populate(doc) {
    const btc = doc.bitcoin_anchor || {};
    const fleet = doc.fleet_proof_summary || {};
    const anchors = doc.merkle_anchors || {};
    const out = doc.beacon_outputs || {};
    const mc = out.minecraft_daily_beacon || {};
    const tr = doc.treasury_summary || {};
    const alloc = tr.allocations_sats_equiv || {};

    setText('hero-height', `#${fmtInt(btc.height)}`);
    setText('hero-ths', `${fleet.combined_avg_ths ?? '—'} TH/s`);
    setText('hero-shares', fmtInt(fleet.combined_bridge_accepted_shares));
    setText('hero-motif', mc.motif || '—');

    setText('epoch-label', `Epoch ${doc.epoch_id || '—'} · Observed ${doc.generated_utc || '—'}`);
    setText('val-btc-height', `#${fmtInt(btc.height)}`);
    setText('val-btc-tip', btc.tip_hash || '—');
    setText('val-fleet-hash', `${fleet.combined_avg_ths ?? '—'} TH/s (${fleet.units_online ?? 0} ASICs online, ${fleet.bridge_accept_pct ?? '—'}% accepted)`);
    setText('val-fleet-shares', `${fmtInt(fleet.combined_bridge_accepted_shares)} accepted shares`);
    setText('val-vorath-root', anchors.vorath_merkle_root || '—');
    setText('val-btc-root', anchors.bitcoin_sha256d_merkle_root || '—');
    setText('val-seed-vorath', out.beacon_seed_vorath256 || '—');
    setText('val-seed-sha256d', out.beacon_seed_sha256d || '—');

    setText('val-treasury-total', alloc.total != null ? `${fmtInt(alloc.total)} SPACE (closed-loop internal accounting; cash value $0)` : '—');
    setText('val-treasury-split', alloc.total != null ? `Cold ${fmtInt(alloc.treasury_cold)} · Power Reserve ${fmtInt(alloc.power_reserve)} · Beacon Grants ${fmtInt(alloc.beacon_grants)}` : '—');
    setText('val-vscb-hash', tr.vscb_code_hash_hex || anchors.vscb_code_hash || '—');
    setText('val-proof-commit', anchors.conservation_proof_commitment || '—');
    setText('val-scz1', tr.scz1_ratio ? `${fmtInt(tr.scz1_raw_bytes)} B → ${fmtInt(tr.scz1_compressed_bytes)} B (${tr.scz1_ratio}× lossless SCZ1)` : '—');

    setText('mc-motif', mc.motif || '—');
    setText('mc-harmonic', mc.harmonic_note ? `Note ${mc.harmonic_note} · Resonance Tier ${mc.relic_resonance_tier} of 5` : '—');
    setText('mc-pisano', out.pisano_24_cycle_step ? `Step ${out.pisano_24_cycle_step} of 24` : '—');
    setText('mc-arg-salt', out.arg_cipher_epoch_salt_128 || '—');
    setText('mc-tag', mc.epoch_tag || '—');
  }

  async function verifyInBrowser() {
    const statusBox = $('verify-status');
    if (!beaconDoc || !statusBox) return;
    if (!window.crypto || !window.crypto.subtle) {
      statusBox.className = 'verify-status is-err';
      statusBox.innerHTML = '<strong>Web Crypto unavailable</strong>Open this page over HTTPS or localhost to run live SHA-256d verification.';
      return;
    }
    try {
      const btc = beaconDoc.bitcoin_anchor || {};
      const anchors = beaconDoc.merkle_anchors || {};
      const out = beaconDoc.beacon_outputs || {};
      const leaves = anchors.leaves || [];

      const calcMerkle = await bitcoinMerkleRootHex(leaves);
      const merkleOk = calcMerkle === anchors.bitcoin_sha256d_merkle_root;

      const canonicalInput = `SPACECASH-POW-BEACON-v1|${beaconDoc.epoch_id}|${btc.height}|${btc.tip_hash}|${anchors.vorath_merkle_root}|${anchors.conservation_proof_commitment}`;
      const calcSeedSha256d = toHex(await sha256dBytes(new TextEncoder().encode(canonicalInput)));
      const seedOk = calcSeedSha256d === out.beacon_seed_sha256d;

      if (merkleOk && seedOk) {
        statusBox.className = 'verify-status';
        statusBox.innerHTML =
          '<strong>Published commitment verified in your browser</strong>' +
          `Bitcoin SHA-256d Merkle root (${leaves.length} leaves) and canonical epoch digest match the published commitment bit-for-bit (operator-published telemetry; zero private IPs, zero raw MACs, zero trackers).`;
      } else {
        statusBox.className = 'verify-status is-err';
        statusBox.innerHTML =
          '<strong>Verification mismatch detected</strong>' +
          `Merkle match: ${merkleOk} · Canonical SHA-256d seed match: ${seedOk}.`;
      }
    } catch (err) {
      statusBox.className = 'verify-status is-err';
      statusBox.innerHTML = `<strong>Verification error</strong>${String(err)}`;
    }
  }

  async function init() {
    const btn = $('btn-verify');
    if (btn) btn.addEventListener('click', verifyInBrowser);
    try {
      const resp = await fetch('beacon_latest.json', { cache: 'no-store' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      beaconDoc = await resp.json();
      populate(beaconDoc);
      await verifyInBrowser();
    } catch (err) {
      const statusBox = $('verify-status');
      if (statusBox) {
        statusBox.className = 'verify-status is-err';
        statusBox.innerHTML = `<strong>Could not load beacon_latest.json</strong>${String(err)}`;
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
