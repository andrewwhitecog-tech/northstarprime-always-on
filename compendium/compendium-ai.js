/**
 * NorthStar Prime — Master Knowledge Compendium AI Engine (v1.0)
 * Pure ES Module (runs identically in browser & Node.js unit tests).
 *
 * Architecture:
 *  - Field-weighted BM25F + TF-IDF Cosine Semantic Vector Reranker
 *  - Cross-Domain Concept Expander (Pop-Culture Wikis <-> EnWiki <-> NSP Open Research)
 *  - Grounded Citation-Backed Oracle Synthesizer (zero-hallucination inline [1]..[N] footnotes)
 *  - Side-by-Side Franchise / Domain Compare Matrix Engine
 *  - Optional Live Neural RAG Bridges:
 *      1) NorthStar Local Full-Corpus Ollama Bridge (http://127.0.0.1:8765)
 *      2) Direct Local Ollama (http://127.0.0.1:11434)
 *      3) Browser On-Device Prompt API (LanguageModel / window.ai)
 */

const STOPWORDS = new Set([
  "a","an","and","are","as","at","be","been","by","for","from","has","have","he","her","his",
  "how","i","in","into","is","it","its","may","more","not","of","on","or","our","out","over",
  "she","should","so","some","such","than","that","the","their","them","then","there","these",
  "they","this","those","through","to","too","under","up","us","was","we","were","what","when",
  "where","which","who","why","will","with","would","you","your","about","between","compare",
  "explain","tell","me","show","all","vs","versus","does","do","did","can","could"
]);

const CONCEPT_EXPANSIONS = {
  eye: ["eye_portal_liminal", "ocular", "portal", "sharingan", "rinnegan", "cipher", "sauron", "vorath"],
  portal: ["eye_portal_liminal", "threshold", "lodge", "dimension", "interdimensional", "backrooms", "noclip"],
  magic: ["power_magic_system", "stand", "nen", "haki", "chakra", "investiture", "allomancy", "alchemy", "force"],
  power: ["power_magic_system", "stand", "nen", "haki", "chakra", "investiture", "speed", "redstone"],
  artifact: ["iconic_artifact", "relic", "ring", "triforce", "behelit", "journal", "pip-boy", "mask"],
  relic: ["iconic_artifact", "artifact", "thread", "vorath", "triforce", "ring", "behelit"],
  cipher: ["mystery_arg_cipher", "cryptogram", "arg", "scp", "redacted", "gaster", "poneglyph", "gravity"],
  arg: ["mystery_arg_cipher", "cipher", "cryptogram", "scp", "backrooms", "gaster", "vorath", "minecraft"],
  satire: ["humor_satire_gag", "parody", "couch", "steamed", "hams", "lampshade", "brick", "joke", "absurd"],
  comedy: ["humor_satire_gag", "animation_comedy", "satire", "simpsons", "futurama", "spongebob", "adult"],
  faction: ["faction_ideology", "guild", "empire", "order", "brotherhood", "akatsuki", "imperium", "covenant"],
  apocalypse: ["cyclic_apocalypse", "cataclysm", "mushroom", "eclipse", "impact", "crisis", "kalpa"],
  worldbuilding: ["worldbuilding_cosmology", "cosmology", "lore", "timeline", "myth", "universe"],
  meta: ["meta_fourth_wall", "fanon", "canon", "save", "reset", "trope", "lampshade"],
  physics: ["quantum", "thermodynamics", "optics", "electromagnetism", "entropy", "relativity", "mechanics"],
  science: ["physics", "biology", "chemistry", "mitochondria", "mathematics", "epigraphy", "research"],
  crypto: ["cryptanalysis", "bitcoin", "cipher", "patent", "hash", "cryptography", "puzzle"],
  music: ["hip-hop", "jazz", "sampling", "leitmotif", "audio", "suno", "records", "discography"],
  stoic: ["aurelius", "seneca", "epictetus", "meditations", "virtue", "quote", "philosophy"],
  "public": ["public_domain", "1930", "1925", "betty", "boop", "lexicon", "pd", "remix"],
  vorath: ["uncle", "relic", "minecraft", "arg", "faction", "eye_portal_liminal", "coogi"],
  minecraft: ["redstone", "end", "ancient", "realm", "datapack", "arg", "vorath"],
  anime: ["anime_comics", "manga", "jojo", "berserk", "evangelion", "naruto", "piece", "hunter"],
  games: ["video_games", "minecraft", "zelda", "pokemon", "fallout", "undertale", "elden", "uesp"],
};

export function tokenize(text) {
  if (!text) return [];
  return String(text)
    .toLowerCase()
    .replace(/['’]s\b/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9_]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
}

export function expandQueryTokens(rawTokens) {
  const weighted = new Map();
  for (const t of rawTokens) {
    weighted.set(t, (weighted.get(t) || 0) + 1.0);
    const exp = CONCEPT_EXPANSIONS[t];
    if (exp) {
      for (const e of exp) {
        if (!weighted.has(e)) {
          weighted.set(e, 0.38);
        }
      }
    }
  }
  return weighted;
}

export class CompendiumAIEngine {
  constructor(docs = [], wikis = [], meta = {}) {
    this.docs = docs;
    this.wikis = wikis;
    this.meta = meta;
    this.wikiMap = new Map(wikis.map((w) => [w.id, w]));
    this.docMap = new Map(docs.map((d) => [d.id, d]));

    // Inverted index: term -> Array<{ idx, tfTitle, tfMeta, tfBody }>
    this.postings = new Map();
    this.docNorms = new Float32Array(docs.length);
    this.docLengths = new Uint16Array(docs.length);
    this.avgDocLen = 1;
    this._buildIndex();
  }

  _buildIndex() {
    const N = this.docs.length;
    if (!N) return;

    let totalLen = 0;
    const docTermCounts = new Array(N);

    for (let i = 0; i < N; i++) {
      const d = this.docs[i];
      const titleToks = tokenize(d.t);
      const metaToks = tokenize(
        [d.src, d.fr, d.p, ...(d.m || []), ...(d.h || []), ...(d.c || [])].join(" ")
      );
      const bodyToks = tokenize(d.s);

      const len = titleToks.length * 2 + metaToks.length + bodyToks.length;
      this.docLengths[i] = Math.min(65535, Math.max(1, len));
      totalLen += this.docLengths[i];

      const map = new Map();
      const add = (toks, field) => {
        for (const t of toks) {
          let rec = map.get(t);
          if (!rec) {
            rec = [0, 0, 0]; // [title, meta, body]
            map.set(t, rec);
          }
          rec[field] += 1;
        }
      };
      add(titleToks, 0);
      add(metaToks, 1);
      add(bodyToks, 2);
      docTermCounts[i] = map;

      for (const [term, counts] of map.entries()) {
        let arr = this.postings.get(term);
        if (!arr) {
          arr = [];
          this.postings.set(term, arr);
        }
        arr.push([i, counts[0], counts[1], counts[2]]);
      }
    }

    this.avgDocLen = totalLen / N;

    // Precompute L2 norms for TF-IDF cosine reranking
    for (let i = 0; i < N; i++) {
      let sq = 0;
      for (const [term, counts] of docTermCounts[i].entries()) {
        const df = this.postings.get(term).length;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        const w = (counts[0] * 3.0 + counts[1] * 1.8 + counts[2] * 1.0) * idf;
        sq += w * w;
      }
      this.docNorms[i] = Math.sqrt(sq) || 1;
    }
  }

  /**
   * Hybrid BM25F + TF-IDF Cosine Semantic Retrieval with optional filters.
   */
  search(query, options = {}) {
    const {
      pillar = "all",
      wikiId = "all",
      motif = "all",
      limit = 24,
      diversify = false,
    } = options;

    const rawQ = String(query || "").trim();
    const rawLower = rawQ.toLowerCase();
    const rawTokens = tokenize(rawQ);
    const N = this.docs.length;

    const matchesFilter = (d) => {
      if (pillar && pillar !== "all") {
        if (pillar === "enwiki") {
          if (d.k !== "enwiki") return false;
        } else if (d.p !== pillar) {
          return false;
        }
      }
      if (wikiId && wikiId !== "all" && d.w !== wikiId) return false;
      if (motif && motif !== "all" && !(d.m || []).includes(motif)) return false;
      return true;
    };

    // Browse mode if empty query
    if (!rawTokens.length) {
      const filtered = [];
      for (let i = 0; i < N; i++) {
        const d = this.docs[i];
        if (matchesFilter(d)) {
          filtered.push({ doc: d, score: 1.0, matchedTerms: [], exactTitle: false });
        }
      }
      // Sort rich entries first (pop_wiki & nsp_study & high word count)
      filtered.sort((a, b) => (b.doc.wc || 0) - (a.doc.wc || 0));
      return {
        query: rawQ,
        expandedTerms: [],
        totalMatched: filtered.length,
        results: filtered.slice(0, limit),
      };
    }

    const qWeights = expandQueryTokens(rawTokens);
    const scores = new Map(); // idx -> { bm25, dot, matched: Set }
    const k1 = 1.4;
    const b = 0.65;
    let qNormSq = 0;

    for (const [term, qW] of qWeights.entries()) {
      const plist = this.postings.get(term);
      if (!plist) continue;
      const df = plist.length;
      const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
      const qTfIdf = qW * idf;
      qNormSq += qTfIdf * qTfIdf;

      for (let p = 0; p < plist.length; p++) {
        const [idx, tfT, tfM, tfB] = plist[p];
        const d = this.docs[idx];
        if (!matchesFilter(d)) continue;

        const weightedTf = tfT * 4.8 + tfM * 2.5 + tfB * 1.15;
        const dl = this.docLengths[idx];
        const bm25 = idf * ((weightedTf * (k1 + 1)) / (weightedTf + k1 * (1 - b + (b * dl) / this.avgDocLen)));

        const docTfIdf = (tfT * 3.0 + tfM * 1.8 + tfB * 1.0) * idf;

        let acc = scores.get(idx);
        if (!acc) {
          acc = { bm25: 0, dot: 0, matched: new Set(), directHits: 0 };
          scores.set(idx, acc);
        }
        acc.bm25 += bm25 * qW;
        acc.dot += docTfIdf * qTfIdf;
        acc.matched.add(term);
        if (qW >= 1.0) acc.directHits += 1;
      }
    }

    const qNorm = Math.sqrt(qNormSq) || 1;
    const scored = [];
    for (const [idx, acc] of scores.entries()) {
      const d = this.docs[idx];
      const cos = acc.dot / (this.docNorms[idx] * qNorm);
      const titleLower = (d.t || "").toLowerCase();
      const exactTitle = rawLower.length >= 3 && titleLower.includes(rawLower);
      const phraseBoost = exactTitle ? 4.5 : 0;
      const coverageBoost = (acc.directHits / Math.max(1, rawTokens.length)) * 2.2;
      const finalScore = acc.bm25 + cos * 6.5 + phraseBoost + coverageBoost;

      scored.push({
        doc: d,
        score: Number(finalScore.toFixed(3)),
        cosine: Number(cos.toFixed(3)),
        matchedTerms: Array.from(acc.matched),
        exactTitle,
      });
    }

    scored.sort((a, b) => b.score - a.score);

    let finalResults = scored;
    if (diversify && scored.length > limit) {
      // Cap per-wiki dominance so synthesis always weaves cross-wiki & cross-pillar evidence
      const picked = [];
      const overflow = [];
      const perSource = new Map();
      for (const item of scored) {
        const key = item.doc.w || item.doc.src;
        const cnt = perSource.get(key) || 0;
        if (cnt < 2 && picked.length < limit) {
          picked.push(item);
          perSource.set(key, cnt + 1);
        } else {
          overflow.push(item);
        }
      }
      while (picked.length < limit && overflow.length) {
        picked.push(overflow.shift());
      }
      finalResults = picked;
    } else {
      finalResults = scored.slice(0, limit);
    }

    return {
      query: rawQ,
      expandedTerms: Array.from(qWeights.keys()).filter((t) => !rawTokens.includes(t)),
      totalMatched: scored.length,
      results: finalResults,
    };
  }

  /**
   * Grounded Citation-Backed AI Synthesis (Deterministic RAG — 0% hallucination).
   */
  synthesize(query, options = {}) {
    const searchRes = this.search(query, { ...options, limit: 10, diversify: true });
    const hits = searchRes.results;
    if (!hits.length) {
      return {
        mode: "synthesize",
        engine: "Deterministic RAG Oracle (Browser)",
        query,
        headline: `No exact matches found for "${query}" in the active filter.`,
        overview: "Try switching the Pillar Switchboard back to 'All Knowledge Sources' or broadening your terms.",
        findings: [],
        bridges: [],
        motifs: [],
        citations: [],
        expandedTerms: searchRes.expandedTerms,
        totalMatched: 0,
      };
    }

    const citations = hits.slice(0, 8).map((h, i) => ({
      num: i + 1,
      id: h.doc.id,
      title: h.doc.t,
      source: h.doc.src,
      franchise: h.doc.fr,
      pillar: h.doc.p,
      kind: h.doc.k,
      url: h.doc.u,
      license: h.doc.lic,
      tier: h.doc.tier,
      score: h.score,
      cosine: h.cosine || 0,
      motifs: h.doc.m || [],
      excerpt: h.doc.s,
    }));

    // Pillar & source distribution
    const sourceSet = new Set(citations.map((c) => c.source));
    const kindCounts = new Map();
    const motifCounts = new Map();
    for (const c of citations) {
      kindCounts.set(c.kind, (kindCounts.get(c.kind) || 0) + 1);
      for (const m of c.motifs) {
        motifCounts.set(m, (motifCounts.get(m) || 0) + 1);
      }
    }

    const kindLabels = {
      pop_wiki: "Harvested Public Wikis",
      enwiki: "English Wikipedia Core",
      nsp_study: "NorthStar Cultural Observatory",
      nsp_research: "NorthStar Open Research",
      quote_matrix: "Primary-Source Quote Matrix",
      pd_lexicon: "Public Domain 2026 Lexicon",
      vorath_arg: "Uncle Vorath & MC ARG Lore",
      eng_taxonomy: "Engineering Reference Taxonomy",
    };

    const bridges = Array.from(kindCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([k, count]) => ({ kind: k, label: kindLabels[k] || k, count }));

    const topMotifs = Array.from(motifCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([motif, count]) => ({ motif, label: motif.replace(/_/g, " "), count }));

    const findings = citations.slice(0, 8).map((c) => {
      // Gather 1-3 complete sentences up to ~285 chars so short dramatic intros still show rich context
      const clean = c.excerpt.replace(/\s+/g, " ").replace(/\bThe\s+,/g, "This entry,").trim();
      const sents = clean.split(/(?<=[.!?])\s+/);
      let snippet = sents[0] || clean;
      for (let idx = 1; idx < sents.length && snippet.length < 155; idx++) {
        if ((snippet + " " + sents[idx]).length <= 295) {
          snippet += " " + sents[idx];
        } else {
          break;
        }
      }
      if (snippet.length > 295) snippet = snippet.slice(0, 292).trim() + "…";
      return {
        citeNum: c.num,
        id: c.id,
        title: c.title,
        source: c.source,
        franchise: c.franchise,
        statement: snippet,
        url: c.url,
        license: c.license,
      };
    });

    const bridgeStr = bridges.map((b) => `${b.label} (${b.count})`).join(" · ");
    const overview =
      `Synthesized ${searchRes.totalMatched.toLocaleString()} indexed matches across ${sourceSet.size} distinct sources ` +
      `(${bridgeStr}). Every claim below is directly anchored to attributed primary excerpts with clickable provenance links.`;

    return {
      mode: "synthesize",
      engine: "Deterministic RAG Oracle (BM25F + Semantic Cosine)",
      query,
      headline: `Grounded Synthesis: ${query || "Featured Compendium Overview"}`,
      overview,
      findings,
      bridges,
      motifs: topMotifs,
      citations,
      expandedTerms: searchRes.expandedTerms,
      totalMatched: searchRes.totalMatched,
    };
  }

  /**
   * Side-by-Side Cross-Wiki / Cross-Concept Comparator.
   */
  compare(query, options = {}) {
    const raw = String(query || "").trim();
    const parts = raw
      .split(/\s+(?:vs\.?|versus|compared to|and)\s+|,\s*/i)
      .map((s) => s.trim())
      .filter((s) => s.length >= 2);

    let subjects = parts.length >= 2 ? parts.slice(0, 3) : [];
    let columns = [];

    if (subjects.length >= 2) {
      columns = subjects.map((subj) => {
        const res = this.search(subj, { ...options, limit: 4, diversify: true });
        const top = res.results[0];
        const motifs = new Set();
        res.results.forEach((r) => (r.doc.m || []).forEach((m) => motifs.add(m)));
        return {
          subject: subj,
          matchedCount: res.totalMatched,
          topDoc: top ? top.doc : null,
          motifs: Array.from(motifs).slice(0, 5),
          evidence: res.results.slice(0, 3).map((r) => ({
            id: r.doc.id,
            title: r.doc.t,
            source: r.doc.src,
            excerpt: r.doc.s,
            url: r.doc.u,
            license: r.doc.lic,
          })),
        };
      });
    } else {
      // Auto-cluster top distinct franchises/sources matching the query
      const res = this.search(raw, { ...options, limit: 15, diversify: true });
      const grouped = new Map();
      for (const r of res.results) {
        const key = r.doc.fr || r.doc.src;
        if (!grouped.has(key)) grouped.set(key, []);
        grouped.get(key).push(r.doc);
        if (grouped.size >= 3 && grouped.get(key).length >= 2) break;
      }
      columns = Array.from(grouped.entries())
        .slice(0, 3)
        .map(([subj, docs]) => {
          const motifs = new Set();
          docs.forEach((d) => (d.m || []).forEach((m) => motifs.add(m)));
          return {
            subject: subj,
            matchedCount: docs.length,
            topDoc: docs[0],
            motifs: Array.from(motifs).slice(0, 5),
            evidence: docs.slice(0, 3).map((d) => ({
              id: d.id,
              title: d.t,
              source: d.src,
              excerpt: d.s,
              url: d.u,
              license: d.lic,
            })),
          };
        });
    }

    // Shared motifs across compared columns
    const sharedMotifs = [];
    if (columns.length >= 2) {
      const counts = new Map();
      for (const col of columns) {
        for (const m of col.motifs) counts.set(m, (counts.get(m) || 0) + 1);
      }
      for (const [m, c] of counts.entries()) {
        if (c >= 2) sharedMotifs.push(m);
      }
    }

    return {
      mode: "compare",
      engine: "Cross-Wiki Comparative Matrix",
      query: raw,
      columns,
      sharedMotifs,
    };
  }

  /**
   * Build a clean RAG context prompt for live Neural LLM backends (Ollama / Browser LanguageModel).
   */
  buildRagPrompt(query, citations) {
    const contextBlocks = citations
      .slice(0, 8)
      .map(
        (c, idx) =>
          `[${idx + 1}] ${c.title} (${c.source} · ${c.franchise} · ${c.license})\nURL: ${c.url}\nExcerpt: ${c.excerpt}`
      )
      .join("\n\n");

    return (
      `You are the NorthStar Prime Master Knowledge Compendium AI Oracle.\n` +
      `Answer the user's question strictly using the grounded compendium excerpts below. ` +
      `Cite sources inline as [1], [2], etc. Never fabricate facts outside the context. ` +
      `Highlight surprising cross-domain connections between public wikis, Wikipedia, and NorthStar open research.\n\n` +
      `QUESTION: ${query}\n\n` +
      `GROUNDED COMPENDIUM SOURCES:\n${contextBlocks}\n\n` +
      `CONCISE CITED SYNTHESIS:`
    );
  }

  /**
   * Safely escape neural answer text and turn every valid inline citation [1]..[N]
   * into a clickable anchor resolving to its displayed source row (#cite-N).
   * Invalid or out-of-range bracketed numbers remain plain escaped text.
   */
  linkifyInlineCitations(rawText, citations = []) {
    const escHtml = (s) =>
      String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    const escaped = escHtml(rawText);
    const maxNum = citations.length;
    if (!maxNum) return escaped;
    return escaped.replace(/\[(\d{1,2})\]/g, (match, numStr) => {
      const n = Number(numStr);
      if (!Number.isInteger(n) || n < 1 || n > maxNum) return match;
      const c = citations[n - 1];
      const label = escHtml(`${c.title} (${c.source})`);
      return `<a class="inline-cite" href="#cite-${n}" data-cite-num="${n}" title="${label}">[${n}]</a>`;
    });
  }

  /**
   * Export a downloadable Markdown research dossier with full attributions,
   * including the displayed neural RAG synthesis and backend label when present.
   */
  exportMarkdownDossier(synthesis, neural = null) {
    const activeEngine = neural && neural.engine ? neural.engine : synthesis.engine;
    const lines = [
      `# ${synthesis.headline}`,
      ``,
      `> Generated by NorthStar Prime Master Knowledge Compendium AI (\`https://northstarprime.net/compendium/\`)`,
      `> Engine: ${activeEngine} · Matches: ${synthesis.totalMatched}`,
      ``,
      `## Synthesis Overview`,
      synthesis.overview,
    ];
    if (neural && neural.answer) {
      lines.push(
        ``,
        `## Live Neural RAG Synthesis (${neural.engine || "Neural Backend"})`,
        String(neural.answer).trim()
      );
    }
    lines.push(``, `## Cited Findings`);
    for (const f of synthesis.findings || []) {
      lines.push(`- **[${f.citeNum}] ${f.title}** (*${f.source}* · ${f.license}): ${f.statement} — ${f.url}`);
    }
    lines.push("", "## Full Provenance & Attribution Ledger");
    for (const c of synthesis.citations || []) {
      lines.push(`${c.num}. \`${c.id}\` — **${c.title}** | ${c.source} (${c.franchise}) | License: ${c.license} | ${c.url}`);
    }
    return lines.join("\n") + "\n";
  }
}

/**
 * Monotonic request-generation coordinator used by compendium-app.js and unit tests.
 * Prevents stale out-of-order async neural completions from overwriting newer queries,
 * filters, or mode switches.
 */
export function createQueryCoordinator({ engine, runNeural, onRenderSynthesis, onRenderCompare, onRenderIndex }) {
  let requestGen = 0;
  let activeAbort = null;

  async function execute(snapshot) {
    const myGen = ++requestGen;
    if (activeAbort) {
      try { activeAbort.abort(); } catch {}
    }
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    activeAbort = ctrl;

    const opts = {
      pillar: snapshot.pillar || "all",
      wikiId: snapshot.wikiId || "all",
      motif: snapshot.motif || "all",
    };

    if (snapshot.mode === "synthesize") {
      const syn = engine.synthesize(snapshot.query, opts);
      onRenderSynthesis(syn, null, myGen);
      if (snapshot.backend && snapshot.backend !== "browser_rag" && syn.citations.length && typeof runNeural === "function") {
        const neural = await runNeural(snapshot.query, syn, ctrl ? ctrl.signal : undefined);
        // Strict generation guard: discard stale completion if any newer query/mode/filter ran
        if (myGen !== requestGen) {
          return { stale: true, generation: myGen, mode: "synthesize" };
        }
        if (neural) {
          // If the backend returned its own grounded citations (e.g. local full-corpus FTS5 bridge),
          // align displayed findings & inline citations to those exact sources so every [1]..[N] resolves.
          const resolvedSyn =
            Array.isArray(neural.citations) && neural.citations.length
              ? {
                  ...syn,
                  citations: neural.citations.slice(0, 8).map((c, idx) => ({
                    num: idx + 1,
                    id: c.id || `LOCAL-${idx + 1}`,
                    title: c.title || "Source",
                    source: c.source || c.source_db || "Local FTS5",
                    franchise: c.pillar || "Local Archive",
                    pillar: c.pillar || "local",
                    kind: c.source_db || "local",
                    url: c.url || "https://northstarprime.net/compendium/",
                    license: c.license || "Local FTS5 / Attributed",
                    tier: "T1_LOCAL_FTS5",
                    score: c.score || 0,
                    motifs: [],
                    excerpt: c.excerpt || "",
                  })),
                  findings: neural.citations.slice(0, 8).map((c, idx) => ({
                    citeNum: idx + 1,
                    id: c.id || `LOCAL-${idx + 1}`,
                    title: c.title || "Source",
                    source: c.source || c.source_db || "Local FTS5",
                    franchise: c.pillar || "Local Archive",
                    statement: (c.excerpt || "").slice(0, 290),
                    url: c.url || "https://northstarprime.net/compendium/",
                    license: c.license || "Local FTS5 / Attributed",
                  })),
                }
              : syn;
          onRenderSynthesis(resolvedSyn, neural, myGen);
        }
      }
      return { stale: false, generation: myGen, mode: "synthesize" };
    }

    if (snapshot.mode === "compare") {
      const cmp = engine.compare(snapshot.query, opts);
      onRenderCompare(cmp, myGen);
      return { stale: false, generation: myGen, mode: "compare" };
    }

    const res = engine.search(snapshot.query, { ...opts, limit: snapshot.indexLimit || 24 });
    onRenderIndex(res, myGen);
    return { stale: false, generation: myGen, mode: "index" };
  }

  return {
    execute,
    currentGeneration: () => requestGen,
    cancelInFlight: () => {
      requestGen += 1;
      if (activeAbort) {
        try { activeAbort.abort(); } catch {}
        activeAbort = null;
      }
      return requestGen;
    },
  };
}
