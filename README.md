# northstarprime-always-on
Always-on static storefront, 60+ browser games, Minecraft Java 26.3 hub, and digital catalog for [northstarprime.net](https://northstarprime.net/).

The apex and `www` hostnames are served by GitHub Pages and do not depend on Andrew's computer. The legacy hosted Render application (`app.*`) was retired on November 20, 2026; all public doorways, catalogs, and guest experiences now resolve directly on `northstarprime.net`.

## Live Public Routes (`northstarprime.net`)

| Hub | Route | What It Serves |
|---|---|---|
| **Home** | [`/`](https://northstarprime.net/) | Guest entrance with original artwork and direct links across Play, Watch, Listen, Shop, and Learn |
| **Digital Store** | [`/store/`](https://northstarprime.net/store/) | Searchable 85+ release catalog of instant-download Gumroad packs, artbooks, fonts, music, planners, and software |
| **Play Hub** | [`/play/`](https://northstarprime.net/play/) | 60+ free browser arcade cabinets, 3D WebGL worlds, logic labs, and offline game packs |
| **Watch Theater** | [`/watch/`](https://northstarprime.net/watch/) | 16:9 studio cinema deck, `@northstarprimenet` YouTube Constellation Hub, IDC Season One, and Uncle Vorath 2028 |
| **Minecraft World** | [`/minecraft/`](https://northstarprime.net/minecraft/) | 1-click join guide for `play.northstarprime.net` (Java 26.3 & Bedrock Crossplay) + 7 free itch.io datapacks |
| **Free Software & Mods** | [`/software/`](https://northstarprime.net/software/) | Zero-dependency MIT Python CLI tools (`nsp-quietrun`, `nsp-drop-sorter`, `nsp-dir-fts`), Chronosphere, APEX ECLIPSE, and Stack Guardian |
| **REFRACTION Warband** | [`/warband/`](https://northstarprime.net/warband/) | Hybrid 2D + 19-STL tabletop skirmish hub, 44-unit interactive roster builder, and 100% free 2D Quickstart + sample STL |
| **3D Prints & Minis** | [`/3d-prints/`](https://northstarprime.net/3d-prints/) | 16 watertight 2-manifold STL models with studio render / mesh inspector and 12-Pack STL Vault |
| **Chromatic & Tarot** | [`/chromatic/`](https://northstarprime.net/chromatic/) · [`/tarot/`](https://northstarprime.net/tarot/) | Color fonts, 4K collector artbooks, print canon proof packs, and the 78-card VORATH Tarot + interactive Oracle |
| **StickerForge & Merch** | [`/stickers/`](https://northstarprime.net/stickers/) · [`/merch/`](https://northstarprime.net/merch/) | 425 original sticker catalog, Comedy Sticker Vault (144), Crucifix Atelier (107), and curated physical apparel & Zazzle ornaments |
| **Music & Holidays** | [`/music/`](https://northstarprime.net/music/) · [`/holidays/`](https://northstarprime.net/holidays/) | Listening lounge, Interdimensional Records vaults, and instant-filter digital holiday gift desk |
| **Hire & Education** | [`/hire/`](https://northstarprime.net/hire/) · [`/education/`](https://northstarprime.net/education/) | Fixed-scope productized web/AI services (`$500`–`$1,250`) and 50 free books, labs, and preprints |
| **Plain Medical & Culinary** *(Strictly Firewalled)* | [`/renalshield/`](https://northstarprime.net/renalshield/) · [`/ckd-kitchen/`](https://northstarprime.net/ckd-kitchen/) | Free, non-commercial kidney label education guide (draft pending clinical review) and Digital MasterCook open HTML cookbook archive |

## Static Architecture & Continuity Notes

The `/idc-programming/` cinema queue plays the Season One teaser, the Arrival
cold open and four performance shorts. The Pages build pins large media links
to the corresponding public repository revision. The nine historical Season
One mappings and 25 MP4s remain in the source archive. The anthology packet
remains held for owner review.

The `/continuity-atlas/` route is a self-contained, source-linked film,
television, and Jeopardy evidence graph. Its HTML, CSS, graph snapshot, and
JavaScript viewer are stored in this repository, so the atlas remains usable
offline without any external application host.

The `/contact/` route and `/.well-known/security.txt` provide an always-on
branded mail fallback and security contact policy without exposing the private
forwarding destination. The root `.nojekyll` marker ensures GitHub Pages
publishes the `.well-known` directory verbatim.

The `/harm-reduction/` route delegates to the current reviewed application
safety guide. The illustrated V08 draft and its stale authorization artifacts
are absent from this public mirror while clinical review is unresolved; the
freeze manifest is an explicit inactive tombstone.

The `/coloring-studio/` and `/payments/` continuity routes route cleanly to
their active static destinations while preserving query strings and fragments.

The `/arcade/` route links to `/arcade/lab/`, which preserves the current
experimental collection and 50 locally mirrored games. Every mirrored runtime
dependency is local; eight decorative motion plates are recompressed for the
web without changing game logic. Private source-workspace provenance is
redacted from the one public lore corpus that needs it.

`/arcade/custom/ladder/` is The Ninefold Relay: nine original Boolean puzzles
with exhaustive input tests, replayable counterexamples, saved progress, hints,
and live 3D instruments. The reviewed artwork and all runtime dependencies are
local. Physical controller and Safari/iPhone testing remain pending.

The `/idr/` route contains the complete 50-track station catalog. Its page,
navigation and one visitor-controlled player stay on the apex. The 39 songs
and 11 station sounds have distinct queues, filtering and recovery controls.

The `/services/` and `/hire/` routes serve as the indexable, always-on
NorthStar Digital doorway directly on `northstarprime.net/hire/`. They present
fixed-scope local business websites, AI/automation audits, direct inquiry
options (`contact@northstarprime.net`), commercial boundaries, and structured
offer data without requiring any external hosted service.

The `/portfolio/` route is an image-led selected-work surface rather than a
redirect. It presents six live public systems with exact, locally verifiable
proof points and a direct path into the Hire doorway.

The `/literature/` route is the always-on Interdimensional Literature shelf.
Its first complete public novel is *The Obituary Engine*, available as a
full browser reader and a downloadable 6x9 PDF alongside eight clearly labeled
concept-collection mockups. No store listing, pricing, or ISBN claim is implied.

The `/ckd-kitchen/` route is the single always-on home for the free Digital
MasterCook Book. It supports in-browser search and free open HTML readers; the
older `/cookbook/` path is retained only as a continuity redirect. Nutrition
figures are clearly described as estimates rather than personal renal targets.

The `/xmr/` route publishes separate self-custody Monero addresses for donations
and payments, including locally hosted QR codes and explicit SpaceCash
boundaries. The `/warband/` hub hosts the static REFRACTION Hybrid 2D + 19-STL
showcase, interactive 44-unit roster builder, free quickstart downloads, and
direct `/contact/` desk fallback (the legacy Render capture API was retired on
November 20, 2026).

## Verification & Release Gates

Run the zero-dependency release checks before publishing:

    python tools/verify_home_static.py
    python tools/verify_links_static.py
    python tools/verify_idc_static.py
    python tools/verify_continuity_atlas_static.py
    python tools/verify_contact_security_static.py
    python tools/verify_harm_reduction_static.py
    python tools/verify_mastercook_static.py
    python tools/verify_renalshield_static.py
    python tools/verify_arcade_static.py
    python tools/verify_hire_static.py
    python tools/verify_portfolio_static.py
    python tools/verify_idl_static.py
    python tools/verify_http_mirror.py
    node tools/test_src_attribution.cjs

GitHub Pages publishes a curated Actions artifact rather than the entire source
branch. Build and verify the exact artifact locally with:

    python tools/build_pages_artifact.py --output output/pages-artifact
    python tools/verify_pages_artifact.py --artifact output/pages-artifact --network

`python tools/check_pages_budget.py` audits the complete archival source tree;
it is expected to reject legacy whole-branch publishing. The curated artifact
verifier is the release capacity gate.

Add `--network` to the IDC verifier to check the deployed cinema lineup and read
the MP4 headers. See `ROUTE_MANIFEST.md`, the route-specific freeze manifests,
and `PAGES_CAPACITY_BUDGET.json` for routing, provenance, hashes, failover
details, and the enforced GitHub Pages capacity ceiling.

The `/software/` catalog introduces the open-source Chronosphere app with its
browser demo, Windows download, source repository, prerequisites and release
links alongside zero-dependency MIT Python utilities (`nsp-quietrun`,
`nsp-drop-sorter`, `nsp-dir-fts`) and free Minecraft Java 26.3 mods.
`/chronosphere/` contains the complete, byte-identical 1.0.0 browser release
with all eleven worlds and bundled artwork. No private workstation service or
credentials are needed. `CHRONOSPHERE_RELEASE_MANIFEST.json` records each
browser file and the source/Windows archive identities. Run
`python tools/verify_chronosphere_static.py --artifact output/pages-artifact`;
add `--network` after the GitHub release exists to verify its public download
URLs.

## Customer experience rebuild — September 20, 2026

`/access/` explains free public access and scoped paid work. `/hire/`
prioritizes organizational assessments, pilots and licensing without claiming
institutional clients. `/mystery-school/` has an independent identity and a
complete free attention exercise. `/family/` and its three contained readers
preserve reviewed Little Light stories with no general catalogue or social-feed
exits. This is a curated family collection, not a family-suitability claim for
all legacy NSP media.

Run `python tools/verify_family_static.py`, `python tools/verify_idr_static.py`,
and `node tools/test_idr_player.cjs` with the existing release checks. Source
validation and media availability are separate from actual browser/play/listening
review.
