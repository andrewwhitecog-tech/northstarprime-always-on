"""Regression & VORATH DNA AAA Craft tests for Wave 2+3 (21 Flagship 80s & Penny Arcade Cabinets) & House Site Cleanup."""
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent

CABINETS = [
    ("pac-dharma", "Maze of the Loom", "/static/games/marquees_aaa/maze-of-the-loom.webp", True),
    ("vorath-pinball", "Vorath Cyber Pinball", "/static/games/marquees_aaa/vorath-cyber-pinball.webp", True),
    ("galaga-interdimensional", "Choirfall Armada", "/static/games/marquees_aaa/choirfall-armada.webp", True),
    ("missile-command", "Aegis Horizon", "/static/games/marquees_aaa/aegis-horizon.webp", False),
    ("snake-dimension", "Snake Dimension", "/static/games/marquees_aaa/snake-dimension.webp", True),
    ("future-teller-cabinet", "Uncle Vorath's Future Teller", "/static/games/marquees_aaa/future-teller-cabinet.webp", False),
    ("slots-biolume", "Biolume Jackpot", "/static/games/marquees_aaa/biolume-jackpot.webp", False),
    ("asteroids-void", "Ossuary Orbit", "/static/games/marquees_aaa/ossuary-orbit.webp", False),
    ("breakout-wall", "Glyphbreaker", "/static/games/marquees_aaa/glyphbreaker.webp", False),
    ("dharma-invaders", "Commentary Siege", "/static/games/marquees_aaa/commentary-siege.webp", True),
    ("blackjack-noir", "Blackjack Noir", "/static/games/marquees_aaa/blackjack-noir.webp", False),
    # Wave 3 (10 more iconic cabinets -> 21 total)
    ("tetris-plus", "Prism Monolith", "/static/games/marquees_aaa/prism-monolith.webp", True),
    ("void-pong", "Mirror Argument", "/static/games/marquees_aaa/mirror-argument.webp", True),
    ("flappy-dharma", "Sky Dragon Dharma", "/static/games/marquees_aaa/sky-dragon-dharma.webp", True),
    ("super-vorath-bros", "Causeway Courier", "/static/games/marquees_aaa/causeway-courier.webp", True),
    ("vorath-souls", "Vorath Souls: The Bone Gate", "/static/games/marquees_aaa/vorath-souls.webp", False),
    ("vorath-blade-tribunal", "Vorath Blade Tribunal", "/static/games/marquees_aaa/vorath-blade-tribunal.webp", False),
    ("hypernova-swarm", "Hypernova Swarm", "/static/games/marquees_aaa/hypernova-swarm.webp", True),
    ("northstar-chrono-defender", "NorthStar Chrono Defender", "/static/games/marquees_aaa/northstar-chrono-defender.webp", True),
    ("vorath-cabinet-row", "Vorath Cabinet Row", "/static/games/marquees_aaa/vorath-cabinet-row.webp", False),
    ("vorath-prism-runner", "Vorath Prism Runner", "/static/games/marquees_aaa/vorath-prism-runner.webp", True),
    # Wave 4 (10 more iconic cabinets -> 31 total!)
    ("tetris-void", "Prism Well", "/static/games/marquees_aaa/prism-well.webp", False),
    ("prism-masonry", "Prism Masonry", "/static/games/marquees_aaa/prism-masonry.webp", False),
    ("vorath-arena", "Vorath Arena", "/static/games/marquees_aaa/vorath-arena.webp", True),
    ("vorath-delve", "Vorath Delve", "/static/games/marquees_aaa/vorath-delve.webp", False),
    ("vorath-reliquary-gacha-shrine", "Vorath Reliquary: Gacha Shrine", "/static/games/marquees_aaa/vorath-reliquary.webp", False),
    ("vorath-dominion", "Vorath Dominion", "/static/games/marquees_aaa/vorath-dominion.webp", False),
    ("vorath-incursion", "Vorath Incursion", "/static/games/marquees_aaa/vorath-incursion.webp", True),
    ("vorath-circus", "Vorath Circus", "/static/games/marquees_aaa/vorath-circus.webp", True),
    ("vorath-circus-midnight", "Vorath Circus: Mutant Midnight", "/static/games/marquees_aaa/vorath-circus-midnight.webp", True),
    ("vorath-signal-crown", "Vorath Signal Crown", "/static/games/marquees_aaa/vorath-signal-crown.webp", True),
    # Wave 5 (10 more iconic cabinets -> 41 total!)
    ("logic-foundry", "Logic Foundry", "/static/games/marquees_aaa/logic-foundry.webp", False),
    ("ladder", "Ladder: The Ninefold Relay", "/static/games/marquees_aaa/ladder-ninefold-relay.webp", False),
    ("side-street", "Side Street", "/static/games/marquees_aaa/side-street.webp", False),
    ("prism-drift", "Prism Drift", "/static/games/marquees_aaa/prism-drift.webp", False),
    ("gem-shark", "Gem Shark", "/static/games/marquees_aaa/gem-shark.webp", True),
    ("good-news-drive", "Dream Road", "/static/games/marquees_aaa/dream-road.webp", True),
    ("idr-tracker-cabinet", "IDR Tracker Cabinet", "/static/games/marquees_aaa/idr-tracker-cabinet.webp", False),
    ("precinct-404", "Precinct 404: Dispatch Queue", "/static/games/marquees_aaa/precinct-404.webp", False),
    ("precinct-404-signal", "Precinct 404: Signal Board", "/static/games/marquees_aaa/precinct-404-signal.webp", False),
    ("subject-000999", "Subject 000-999", "/static/games/marquees_aaa/subject-000999.webp", True),
    # Wave 6 (10 more iconic cabinets -> 51 total!)
    ("paperclip-resistance", "Paperclip Resistance", "/static/games/marquees_aaa/paperclip-resistance.webp", False),
    ("prediction-arena", "Prediction Arena", "/static/games/marquees_aaa/prediction-arena.webp", True),
    ("static-house", "Static House", "/static/games/marquees_aaa/static-house.webp", False),
    ("the-melting-hour", "The Melting Hour", "/static/games/marquees_aaa/the-melting-hour.webp", False),
    ("the-dark-below", "The Dark Below", "/static/games/marquees_aaa/the-dark-below.webp", False),
    ("signal-cartographer-prime", "Signal Cartographer Prime", "/static/games/marquees_aaa/signal-cartographer-prime.webp", False),
    ("signal-gallery", "Signal Gallery", "/static/games/marquees_aaa/signal-gallery.webp", False),
    ("system1-arena", "System 1 Arena", "/static/games/marquees_aaa/system1-arena.webp", True),
    ("container-yard", "Vorath Stackward", "/static/games/marquees_aaa/vorath-stackward.webp", True),
    ("super-arcade-archive", "Super Arcade Archive", "/static/games/marquees_aaa/super-arcade-archive.webp", True),
    # Wave 7 Finale (remaining 8 dir cabinets -> 59 dir cabinets + cascade-salmon-run.html = 60/60 = 100%!)
    ("vorathic-reef-tank", "Vorathic Reef Tank", "/static/games/marquees_aaa/vorathic-reef-tank.webp", False),
    ("tai-chi-flow", "Tai Chi Flow", "/static/games/marquees_aaa/tai-chi-flow.webp", False),
    ("rose-window", "Rose Window", "/static/games/marquees_aaa/rose-window.webp", False),
    ("vorath-census", "VORATH Census: Living Choir", "/static/games/marquees_aaa/vorath-census.webp", False),
    ("digital-terrarium-3d", "Digital Terrarium 3D", "/static/games/marquees_aaa/digital-terrarium-3d.webp", False),
    ("digital-terrarium-v2", "Digital Terrarium V2", "/static/games/marquees_aaa/digital-terrarium.webp", False),
    ("digital-terrarium-v1", "Digital Terrarium V1", "/static/games/marquees_aaa/digital-terrarium.webp", False),
    ("digital-terrarium", "Digital Terrarium", "/static/games/marquees_aaa/digital-terrarium.webp", False),
]


# Rebuilt 2026-12-28 with their own full-page art: they keep a marquee in the hub but no longer load the shared frame.
OWN_LOOK = {"ladder", "side-street"}


def test_aaa_cabinet_shell_and_marquees_exist():
    assert (REPO / "static" / "games" / "nsp_aaa_cabinet_shell.css").is_file()
    assert (REPO / "static" / "games" / "nsp_aaa_cabinet_shell.js").is_file()
    credits_webp = REPO / "static" / "games" / "marquees_aaa" / "northstar-studios-credits.webp"
    assert credits_webp.is_file() and credits_webp.stat().st_size > 20_000

    for slug, title, marquee, real_sfx in CABINETS:
        art_file = REPO / marquee.lstrip("/")
        assert art_file.is_file(), f"Missing marquee art: {art_file}"
        assert 20_000 < art_file.stat().st_size < 450_000, f"Unexpected size for {art_file}"

        html_p = REPO / "arcade" / "custom" / slug / "index.html"
        html = html_p.read_text(encoding="utf-8", errors="replace")
        if slug in OWN_LOOK:
            assert "nsp_aaa_cabinet_shell" not in html, slug
            continue
        assert "/static/games/nsp_aaa_cabinet_shell.css" in html, slug
        assert "/static/games/nsp_aaa_cabinet_shell.js" in html, slug
        assert f'data-nsp-marquee="{marquee}"' in html, slug
        assert f'data-nsp-title="{title}"' in html, slug
        assert f'data-nsp-real-sfx="{"true" if real_sfx else "false"}"' in html, slug


def test_legacy_trademarks_cleaned_and_hub_wired():
    mc_html = (REPO / "arcade" / "custom" / "missile-command" / "index.html").read_text(encoding="utf-8")
    assert "MISSILE COMMAND: NORTHSTAR" not in mc_html
    assert "Aegis Horizon" in mc_html

    pd_html = (REPO / "arcade" / "custom" / "pac-dharma" / "index.html").read_text(encoding="utf-8")
    assert "Maze of the Loom" in pd_html

    tp_html = (REPO / "arcade" / "custom" / "tetris-plus" / "index.html").read_text(encoding="utf-8")
    assert "Prism Monolith" in tp_html

    tv_html = (REPO / "arcade" / "custom" / "tetris-void" / "index.html").read_text(encoding="utf-8")
    assert "TETRIS VOID" not in tv_html
    assert "Prism Well" in tv_html

    hub_html = (REPO / "arcade" / "index.html").read_text(encoding="utf-8")
    for slug, _, marquee, _ in CABINETS:
        if f"/arcade/custom/{slug}/" in hub_html:
            assert marquee in hub_html, f"Arcade hub missing marquee {marquee} for {slug}"


def test_house_site_handle_unified():
    idx_html = (REPO / "index.html").read_text(encoding="utf-8")
    lnk_html = (REPO / "links" / "index.html").read_text(encoding="utf-8")
    assert "inaucinihilipilification" not in idx_html.lower()
    assert "inaucinihilipilification" not in lnk_html.lower()
    assert "all in one app" not in idx_html.lower()
    assert "https://www.instagram.com/northstarprimenet/" in idx_html


def test_100_percent_arcade_hub_and_salmon_run_covered():
    import re
    salmon = (REPO / "arcade" / "custom" / "cascade-salmon-run.html").read_text(encoding="utf-8")
    assert "/static/games/nsp_aaa_cabinet_shell.css" in salmon
    assert 'data-nsp-marquee="/static/games/marquees_aaa/cascade-salmon-run.webp"' in salmon
    assert 'data-nsp-real-sfx="true"' in salmon
    assert (REPO / "static" / "games" / "marquees_aaa" / "cascade-salmon-run.webp").is_file()

    hub_html = (REPO / "arcade" / "index.html").read_text(encoding="utf-8")
    articles = re.findall(r"<article\b[^>]*>.*?</article>", hub_html, re.S)
    custom_articles = [a for a in articles if "/arcade/custom/" in a]
    assert len(custom_articles) >= 60
    for a in custom_articles:
        assert "marquees_aaa/" in a, f"Hub card missing AAA hand-painted marquee: {a[:120]}"
