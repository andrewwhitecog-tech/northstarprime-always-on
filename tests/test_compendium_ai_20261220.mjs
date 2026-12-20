#!/usr/bin/env node
/**
 * In-repo behavior unit tests for /compendium/ AI engine, [1]..[8] citation resolution,
 * and out-of-order async neural completion cancellation across mode/query changes.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CompendiumAIEngine, createQueryCoordinator } from "../compendium/compendium-ai.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "../compendium/data");
const meta = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "compendium_meta.json"), "utf8"));
const wikis = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "compendium_wikis.json"), "utf8"));
const docs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "compendium_docs.json"), "utf8"));
const engine = new CompendiumAIEngine(docs, wikis, meta);

let passed = 0;
async function test(name, fn) {
  await fn();
  passed += 1;
  console.log(`PASS  ${name}`);
}

await test("1. All 8 citations render in findings and align with buildRagPrompt [1]..[8]", () => {
  const syn = engine.synthesize("eye portal liminal threshold Bill Cipher Sharingan Vorath");
  assert.equal(syn.citations.length, 8);
  assert.equal(syn.findings.length, 8);
  for (let i = 0; i < 8; i++) {
    assert.equal(syn.findings[i].citeNum, i + 1);
    assert.equal(syn.findings[i].id, syn.citations[i].id);
  }
  const prompt = engine.buildRagPrompt(syn.query, syn.citations);
  assert.ok(prompt.includes("[1]") && prompt.includes("[8]"));
});

await test("2. linkifyInlineCitations resolves valid [1]..[8] to #cite-N, ignores out-of-range, escapes HTML", () => {
  const syn = engine.synthesize("eye portal liminal threshold Bill Cipher Sharingan Vorath");
  const html = engine.linkifyInlineCitations(
    "Connects [1] and [8] while leaving [9] plain and escaping <img onerror=alert(1)>.",
    syn.citations
  );
  assert.ok(html.includes('href="#cite-1"'));
  assert.ok(html.includes('href="#cite-8"'));
  assert.ok(!html.includes('href="#cite-9"'));
  assert.ok(html.includes("[9]"));
  assert.ok(!html.includes("<img"));
  assert.ok(html.includes("&lt;img"));
});

await test("3. Out-of-order delayed neural completion across mode switch is discarded cleanly", async () => {
  let resolveDeferred;
  const deferred = new Promise((r) => { resolveDeferred = r; });
  let aborted = false;
  let lastView = null;

  const coord = createQueryCoordinator({
    engine,
    runNeural: async (_q, _syn, signal) => {
      if (signal) signal.addEventListener("abort", () => { aborted = true; });
      return deferred;
    },
    onRenderSynthesis: (syn, neural) => {
      lastView = neural ? `synthesis-neural:${syn.query}` : `synthesis:${syn.query}`;
    },
    onRenderCompare: (cmp) => {
      lastView = `compare:${cmp.query}`;
    },
    onRenderIndex: (res) => {
      lastView = `index:${res.query}`;
    },
  });

  const p1 = coord.execute({ query: "first", mode: "synthesize", backend: "local_bridge" });
  assert.equal(lastView, "synthesis:first");

  await coord.execute({ query: "second", mode: "compare", backend: "local_bridge" });
  assert.equal(lastView, "compare:second");
  assert.equal(aborted, true);

  resolveDeferred({ engine: "DeferredLLM", answer: "Stale [1] response", citations: null });
  const outcome = await p1;
  assert.equal(outcome.stale, true);
  assert.equal(lastView, "compare:second");
});

await test("4. Out-of-order delayed neural completion across same-mode query change is discarded", async () => {
  let resolveFirst;
  let call = 0;
  let lastView = null;
  const coord = createQueryCoordinator({
    engine,
    runNeural: async (q) => {
      call += 1;
      if (call === 1) return new Promise((r) => { resolveFirst = r; });
      return { engine: "FastLLM", answer: `Fresh answer for ${q} [1]`, citations: null };
    },
    onRenderSynthesis: (syn, neural) => {
      lastView = neural ? `neural:${syn.query}:${neural.answer}` : `base:${syn.query}`;
    },
    onRenderCompare: () => {},
    onRenderIndex: () => {},
  });

  const p1 = coord.execute({ query: "Gravity Falls", mode: "synthesize", backend: "local_bridge" });
  await coord.execute({ query: "Marcus Aurelius", mode: "synthesize", backend: "local_bridge" });
  assert.ok(lastView.startsWith("neural:Marcus Aurelius:"));

  resolveFirst({ engine: "SlowLLM", answer: "Stale Gravity Falls [1]", citations: null });
  const res1 = await p1;
  assert.equal(res1.stale, true);
  assert.ok(lastView.startsWith("neural:Marcus Aurelius:"));
});

await test("5. Neural dossier Markdown export includes displayed neural answer, backend label, and aligned references", async () => {
  const fixtureBackend = "Local Full-Corpus Ollama (qwen2.5:3b-fixture)";
  const fixtureAnswer = "Quantum optics and thermodynamics bridge [1] with open-science methodology [2].";
  const fixtureCitations = [
    {
      id: "LOCAL-SCI-1",
      title: "Fixture Quantum Optics Dossier",
      source: "Local EnWiki FTS5",
      pillar: "enwiki_general",
      url: "https://en.wikipedia.org/wiki/Quantum_optics",
      license: "CC-BY-SA 4.0",
      excerpt: "Quantum optics studies quantized light-matter interactions.",
    },
    {
      id: "LOCAL-SCI-2",
      title: "Fixture Thermodynamics Monograph",
      source: "NorthStar Open Research",
      pillar: "nsp_research",
      url: "https://northstarprime.net/research/",
      license: "NorthStar Open Research",
      excerpt: "Entropy bounds and empirical fact-check receipts.",
    },
  ];

  let renderedSyn = null;
  let renderedNeural = null;
  const coord = createQueryCoordinator({
    engine,
    runNeural: async () => ({
      engine: fixtureBackend,
      answer: fixtureAnswer,
      citations: fixtureCitations,
    }),
    onRenderSynthesis: (syn, neural) => {
      renderedSyn = syn;
      renderedNeural = neural;
    },
    onRenderCompare: () => {},
    onRenderIndex: () => {},
  });

  await coord.execute({ query: "science", mode: "synthesize", backend: "local_bridge" });
  assert.ok(renderedSyn && renderedNeural);
  const md = engine.exportMarkdownDossier(renderedSyn, renderedNeural);
  assert.ok(md.includes(fixtureAnswer), "Exported Markdown must include the displayed neural answer");
  assert.ok(md.includes(fixtureBackend), "Exported Markdown must include the active neural backend label");
  assert.ok(md.includes("Fixture Quantum Optics Dossier"), "Exported Markdown must include aligned citation #1");
  assert.ok(md.includes("https://en.wikipedia.org/wiki/Quantum_optics"), "Exported Markdown must include aligned URL #1");
  assert.ok(md.includes("Fixture Thermodynamics Monograph"), "Exported Markdown must include aligned citation #2");
});

console.log(`\nALL ${passed}/5 IN-REPO COMPENDIUM AI GUARD TESTS PASSED`);
