import importlib.util,json,unittest,re,subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parent
s=importlib.util.spec_from_file_location("builder",ROOT/"build_pages_artifact.py")
m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
commit="a"*40
base="https://raw.githubusercontent.com/andrewwhitecog-tech/northstarprime-always-on/"+commit+"/"
selected={"idc/season-4/audio/a.mp3","idc/season-3/audio/excerpts/a.mp3","static/games/sfx/dharma_jump.mp3","static/idc_covers/x.png"}
class MediaRewrite(unittest.TestCase):
 def rewrite(self,text,page="idc/season-4/index.html"):
  return m.rewrite_release_media_refs(text,Path(page),selected,commit)
 def test_literal(self):
  self.assertEqual(self.rewrite("'audio/a.mp3'"),"'"+base+"idc/season-4/audio/a.mp3'")
 def test_prefix(self):
  self.assertEqual(self.rewrite("'audio/' + name"),"'"+base+"idc/season-4/audio/' + name")
 def test_partial_prefix(self):
  self.assertEqual(self.rewrite("'/static/games/sfx/dharma_'+name+'.mp3'"),"'"+base+"static/games/sfx/dharma_'+name+'.mp3'")
 def test_json_document_base(self):
  self.assertEqual(self.rewrite('"audio/excerpts/a.mp3"',"idc/season-3/data/listening_manifest.json"),'"'+base+'idc/season-3/audio/excerpts/a.mp3"')
 def test_css(self):
  self.assertEqual(self.rewrite("url('/static/idc_covers/x.png')"),"url('"+base+"static/idc_covers/x.png')")
 def test_unrelated_and_provenance(self):
  for value in ['"https://example.org/a.mp3"','"F:/private/a.mp3"','"/static/missing.mp3"',"'jump'",'"../secret.mp3"']:
   self.assertEqual(self.rewrite(value),value)
 def test_encoded_filename(self):
  result=m.rewrite_release_media_refs("'audio/a%23b.mp3'",Path("index.html"),{"audio/a#b.mp3"},commit)
  self.assertEqual(result,"'"+base+"audio/a%23b.mp3'")
  result=m.rewrite_release_media_refs("'audio/a%20b.mp3?download=1#seek'",Path("index.html"),{"audio/a b.mp3"},commit)
  self.assertEqual(result,"'"+base+"audio/a%20b.mp3?download=1#seek'")
 def test_actual_sfx_gallery_script(self):
  canonical=ROOT.parent
  source=canonical/"static/games/sfx/index.html"
  html=source.read_text(encoding="utf-8")
  for file in (source.parent).glob("*.mp3"):
   self.assertFalse(m.external_release_media(file.relative_to(canonical)))
  for file in (source.parent).glob("*.wav"):
   self.assertFalse(m.external_release_media(file.relative_to(canonical)))
  rewritten=m.rewrite_release_media_refs(html,Path("static/games/sfx/index.html"),selected,commit)
  script=re.search(r"<script>(.*?)</script>",rewritten,re.S).group(1)
  harness="const box={};const document={getElementById:()=>box};"+script+"\nprocess.stdout.write(box.innerHTML);"
  rendered=subprocess.check_output(["node","-e",harness],text=True,encoding="utf-8")
  links=re.findall(r'href="([^" ]+)"',rendered)
  audio=re.findall(r"new Audio\('([^']+)'\)",rendered)
  self.assertEqual(len(links),16);self.assertEqual(len(audio),8)
  for path in links+audio:
   self.assertTrue((source.parent/path).is_file(),path)
   self.assertFalse(m.external_release_media((source.parent/path).relative_to(canonical)))
 def test_page_links_to_media_folders(self):
  pages={"idr/single-052/a.mp3","idc/season-4/chrono-convergence/b.mp4"}
  for value in ['href="/idr/single-052/"',"href='/idc/season-4/chrono-convergence/'",'href="../single-052/"']:
   self.assertEqual(m.rewrite_release_media_refs(value,Path("idr/single-053/index.html"),pages,commit),value)
 def test_paint_originals_use_versioned_raw_delivery(self):
  original=Path("coloring-studio/assets/reviewed/deep_reef__09_octopus.png")
  self.assertTrue(m.external_release_media(original))
  self.assertFalse(m.external_release_media(Path("coloring-studio/reviewed-inventory.json")))
  manifest={"pages":[{"kind":"kids","title":"Deep Reef: Octopus","src":"assets/reviewed/deep_reef__09_octopus.png","sha256":"b"*64,"bytes":2506442}]}
  encoded=json.dumps(manifest)
  rewritten=m.rewrite_release_media_refs(encoded,Path("coloring-studio/reviewed-inventory.json"),{original.as_posix()},commit)
  actual=json.loads(rewritten)
  self.assertEqual(actual["pages"][0],{**manifest["pages"][0],"src":base+original.as_posix()})
  self.assertEqual(m.rewrite_release_media_refs(rewritten,Path("coloring-studio/reviewed-inventory.json"),{original.as_posix()},commit),rewritten)
 def test_actual_reviewed_paint_inventory_stays_hash_bound(self):
  manifest_path=ROOT.parent/"coloring-studio/reviewed-inventory.json"
  manifest=json.loads(manifest_path.read_text(encoding="utf-8"))
  pages=manifest["pages"]
  self.assertEqual(len(pages),20)
  self.assertEqual(sum(p["kind"]=="kids" for p in pages),10)
  originals={(Path("coloring-studio")/p["src"]).as_posix() for p in pages}
  rewritten=json.loads(m.rewrite_release_media_refs(json.dumps(manifest),Path("coloring-studio/reviewed-inventory.json"),originals,commit))
  for original,delivered in zip(pages,rewritten["pages"]):
   actual_path=manifest_path.parent/original["src"]
   self.assertEqual(actual_path.stat().st_size,original["bytes"])
   self.assertEqual(m.sha256(actual_path).lower(),original["sha256"])
   self.assertTrue(m.external_release_media(actual_path.relative_to(ROOT.parent)))
   self.assertEqual(delivered,{**original,"src":base+actual_path.relative_to(ROOT.parent).as_posix()})
 def test_idempotent(self):
  out=self.rewrite("'audio/a.mp3'");self.assertEqual(self.rewrite(out),out)
 def test_first_party_og_media_rewritten_and_canonical_kept(self):
  og_selected={"gallery/vorath-dreams/assets/01-dreamer-s-drift.webp","literature/the-vorath-codex-vol1/frontispiece.webp"}
  og='<meta property="og:image" content="https://northstarprime.net/gallery/vorath-dreams/assets/01-dreamer-s-drift.webp">'
  canon='<link rel="canonical" href="https://northstarprime.net/gallery/vorath-dreams/">'
  ext='<meta property="og:image" content="https://example.org/gallery/vorath-dreams/assets/01-dreamer-s-drift.webp">'
  self.assertEqual(
   m.rewrite_release_media_refs(og,Path("gallery/vorath-dreams/index.html"),og_selected,commit),
   '<meta property="og:image" content="'+base+'gallery/vorath-dreams/assets/01-dreamer-s-drift.webp">')
  self.assertEqual(m.rewrite_release_media_refs(canon,Path("gallery/vorath-dreams/index.html"),og_selected,commit),canon)
  self.assertEqual(m.rewrite_release_media_refs(ext,Path("gallery/vorath-dreams/index.html"),og_selected,commit),ext)
 def test_unused_images_stay_in_git_and_no_page_names_them(self):
  root=ROOT.parent
  tracked={p.as_posix() for p in m.tracked_source_paths()}
  self.assertEqual(sorted(m.UNUSED_IMAGES-tracked),[],"listed picture is no longer in git")
  for rel in m.UNUSED_IMAGES:
   self.assertTrue(m.omit_unlinked_pages_payload(Path(rel)),rel)
  # Game poses and card faces are named in code, so a plain search misses them. They must stay published.
  for live in ("static/games/roster/blade_ruby_idle.png","static/games/roster/svb_hero.png","money-atlas/cards/card_07_back.webp",
               "arcade/custom/vorath-souls/assets/thrall_hexer_strip_v03.png","games/assets/void_pong_box_art.jpg","static/front/nsp_signal_eye_v15.webp"):
   self.assertIn(live,tracked)
   self.assertFalse(m.omit_unlinked_pages_payload(Path(live)),live)
  # Same file name in another folder is fine, so compare the last two path parts, or the bare name for relative links.
  names={"/".join(rel.split("/")[-2:]) for rel in m.UNUSED_IMAGES}
  image=re.compile(r"[A-Za-z0-9_./%\-]+\.(?:png|jpe?g|webp)")
  used=[]
  for p in sorted(tracked):
   relative=Path(p)
   if relative.parts[0] in m.SKIP_TOP_LEVEL or relative.suffix.lower() not in {".html",".js",".css",".json",".xml",".txt",".webmanifest",".svg"}:
    continue
   if relative.name=="publication_manifest.json" or relative.parts[0]=="provenance":
    continue
   source=root/p
   if not source.is_file():
    continue
   for hit in image.findall(source.read_text(encoding="utf-8",errors="ignore")):
    clean=hit.replace("%20"," ")
    if "/".join(clean.split("/")[-2:]) in names or ((relative.parent/clean).as_posix() in m.UNUSED_IMAGES):
     used.append((p,hit))
  self.assertEqual(used,[],"a page now uses a picture listed in tools/pages_unused_images.json: delete its line there")
 def test_skip_top_level_excludes_dev_tests_and_scripts(self):
  for forbidden in (
   "tests","deliver_phase7.py","deliver_phase8.py","BROKEN_LINKS_20261024.md",
   "README.md","DESIGN.md","ROUTE_MANIFEST.md","ARCADE_ROUTE_PROVENANCE.md",
   "SERVICES_ROUTE_PROVENANCE.md","HOME_FREEZE_MANIFEST.json","ARCADE_FREEZE_MANIFEST.json",
   "HIRE_FREEZE_MANIFEST.json","IDR_FREEZE_MANIFEST.json","SERVICES_FREEZE_MANIFEST.json",
   "HARM_REDUCTION_FREEZE_MANIFEST.json",
  ):
   self.assertIn(forbidden,m.SKIP_TOP_LEVEL)
  selected={relative.as_posix() for _,relative in m.iter_source_files()}
  self.assertFalse(any(p.startswith("tests/") for p in selected))
  for f in ("deliver_phase7.py","deliver_phase8.py","BROKEN_LINKS_20261024.md","README.md","DESIGN.md","HOME_FREEZE_MANIFEST.json","ARCADE_FREEZE_MANIFEST.json"):
   self.assertNotIn(f,selected)
  for required in ("CHRONOSPHERE_RELEASE_MANIFEST.json","SIDE_STREET_RELEASE_MANIFEST.json"):
   self.assertIn(required,selected)

class ReviewedArtRelease(unittest.TestCase):
 def test_actual_eighteen_source_bindings(self):
  art = m.pages_art_quality
  # 2026-10-20: the four Little Light Library cover swaps (01, 21, 25, 42) were retired; the covers now carry titles painted in.
  self.assertEqual(len(art.REPLACEMENTS), 14)
  art.validate_source(ROOT.parent)
  self.assertNotEqual(
   art.BY_OLD_PATH["/static/literature_covers/loomwheel/map_of_erased_places_v01/cover.webp"]["old_sha256"],
   art.BY_OLD_PATH["/literature/a-map-of-erased-places/cover.webp"]["old_sha256"])
 def test_exact_old_urls_with_query_and_fragment(self):
  art=m.pages_art_quality
  for row in art.REPLACEMENTS:
   with self.subTest(id=row["id"]):
    value='<img src="'+row["old_path"]+'?v=old#detail">'
    expected='<img src="'+row["delivery_path"]+'?v='+row["sha256"][:16]+'#detail">'
    self.assertEqual(art.rewrite_reviewed_art_urls(value,Path("literature/index.html")),expected)
 def test_first_party_open_graph_and_relative_reader(self):
  art=m.pages_art_quality
  row=art.BY_OLD_PATH["/literature/a-map-of-erased-places/cover.webp"]
  target=row["delivery_path"]+"?v="+row["sha256"][:16]
  self.assertEqual(
   art.rewrite_reviewed_art_urls('<img src="cover.webp">',Path("literature/a-map-of-erased-places/index.html")),
   '<img src="'+target+'">')
  self.assertEqual(
   art.rewrite_reviewed_art_urls('<meta property="og:image" content="https://northstarprime.net'+row["old_path"]+'">',Path("literature/index.html")),
   '<meta property="og:image" content="https://northstarprime.net'+target+'">')
 def test_unrelated_hosts_paths_and_provenance_unchanged(self):
  art=m.pages_art_quality
  old=art.REPLACEMENTS[0]["old_path"]
  for value in ['"https://example.org'+old+'"','"https://northstarprime.net.example.org'+old+'"',
                '"F:/private'+old+'"','"#contents"','"/static/untouched.webp"',
                '"https://app.northstarprime.net'+old+'"','"//["']:
   self.assertEqual(art.rewrite_reviewed_art_urls(value,Path("index.html")),value)
 def test_real_page_rewrite_is_idempotent(self):
  art=m.pages_art_quality
  for name in ["literature/index.html","literature/the-null-calendar/index.html",
               "literature/the-null-calendar/read/index.html","literature/a-map-of-erased-places/index.html"]:
   source=(ROOT.parent/name).read_text(encoding="utf-8")
   rewritten=art.rewrite_reviewed_art_urls(source,Path(name))
   self.assertNotEqual(source,rewritten,name)
   self.assertEqual(art.rewrite_reviewed_art_urls(rewritten,Path(name)),rewritten)
 def test_builder_retires_old_and_retains_new_tracked_paths(self):
  art=m.pages_art_quality
  selected={relative.as_posix() for _,relative in m.iter_source_files()}
  for row in art.REPLACEMENTS:
   self.assertNotIn(row["old_path"].lstrip("/"),selected)
   self.assertIn(row["delivery_path"].lstrip("/"),selected)
 def test_actual_old_byte_drift_is_rejected(self):
  import uuid,shutil
  from unittest.mock import patch
  art=m.pages_art_quality
  row=art.REPLACEMENTS[0]
  fixture=ROOT.parent/"output"/"art-quality-test-fixtures"/str(uuid.uuid4())
  old=fixture/row["old_path"].lstrip("/")
  new=fixture/row["delivery_path"].lstrip("/")
  old.parent.mkdir(parents=True,exist_ok=True);new.parent.mkdir(parents=True,exist_ok=True)
  shutil.copy2(ROOT.parent/row["old_path"].lstrip("/"),old)
  shutil.copy2(ROOT.parent/row["delivery_path"].lstrip("/"),new)
  with patch.object(art,"REPLACEMENTS",(row,)), patch.object(art,"ADDITIONAL_ASSETS",()), patch.object(art,"WITHHELD_MEDIA",()), patch.object(art,"SOURCE_OVERRIDES",()):
   art.validate_source(fixture)
   data=bytearray(old.read_bytes());data[-1]^=1;old.write_bytes(data)
   with self.assertRaisesRegex(ValueError,"Reviewed original changed"):
    art.validate_source(fixture)
 def test_actual_artifact_rejects_leaks_references_and_corruption(self):
  import uuid,shutil
  art=m.pages_art_quality
  fixture=ROOT.parent/"output"/"art-quality-test-fixtures"/str(uuid.uuid4())
  fixture.mkdir(parents=True)
  for row in (*art.REPLACEMENTS,*art.ADDITIONAL_ASSETS):
   target=fixture/row["delivery_path"].lstrip("/")
   target.parent.mkdir(parents=True,exist_ok=True)
   shutil.copy2(ROOT.parent/row["delivery_path"].lstrip("/"),target)
  for held in art.SOURCE_OVERRIDES:
   page=fixture/held["path"].lstrip("/");page.parent.mkdir(parents=True,exist_ok=True)
   shutil.copy2(ROOT.parent/held["template_path"],page)
  (fixture/"nsp-pages-artifact.json").write_text(json.dumps({"public_art_quality":art.release_record()}),encoding="utf-8")
  self.assertEqual(art.verify_artifact(fixture),[])
  row=art.REPLACEMENTS[0]
  old=fixture/row["old_path"].lstrip("/")
  old.parent.mkdir(parents=True,exist_ok=True)
  shutil.copy2(ROOT.parent/row["old_path"].lstrip("/"),old)
  (fixture/"index.html").write_text('<img src="'+row["old_path"]+'">',encoding="utf-8")
  failures=art.verify_artifact(fixture)
  self.assertTrue(any("Retired artwork leaked" in f for f in failures))
  self.assertTrue(any("Retired artwork URL remains" in f for f in failures))
  new=fixture/row["delivery_path"].lstrip("/")
  data=bytearray(new.read_bytes());data[-1]^=1;new.write_bytes(data)
  self.assertTrue(any("Reviewed artwork bytes mismatch" in f for f in art.verify_artifact(fixture)))

 def test_held_public_media_are_omitted_but_originals_preserved(self):
  art=m.pages_art_quality
  self.assertEqual(len(art.WITHHELD_MEDIA),68)
  selected={relative.as_posix() for _,relative in m.iter_source_files()}
  external=m.release_media_index()
  for row in art.WITHHELD_MEDIA:
   name=row["path"].lstrip("/")
   self.assertNotIn(name,selected)
   self.assertNotIn(name,external)
   self.assertEqual(art.sha256(ROOT.parent/name),row["sha256"])
 def test_actual_unavailable_manga_override_does_not_change_source(self):
  art=m.pages_art_quality
  relative=Path("manga/index.html")
  original=(ROOT.parent/relative).read_text(encoding="utf-8")
  replacement=art.artifact_page_text(ROOT.parent,relative,original)
  self.assertNotEqual(original,replacement)
  self.assertIn("currently unavailable",replacement)
  self.assertNotIn("/manga/assets/",replacement)
  self.assertEqual(art.artifact_page_text(ROOT.parent,Path("index.html"),"unchanged"),"unchanged")
  self.assertEqual(art.sha256(ROOT.parent/relative),art.SOURCE_OVERRIDES[0]["source_sha256"])
 def test_actual_consumer_story_and_separation_repairs(self):
  root=ROOT.parent
  shelf=(root/"literature/index.html").read_text(encoding="utf-8")
  self.assertNotIn('href="/manga/"',shelf)
  self.assertNotIn("The Silent Partner",shelf)
  self.assertNotIn("Sub-Bass Wardens",shelf)
  self.assertIn("Uncle Vorath: The Null-Time Discrepancy",shelf)
  self.assertNotIn("interior reading is currently unavailable",shelf)
  self.assertIn('href="/little-light-library/42-a-name-for-the-new-blue/"',shelf)
  for name in ["literature/a-map-of-erased-places/index.html","dream-court/index.html",
               "dream-court/case-002/index.html","dream-court/case-003/index.html","dream-court/case-004/index.html"]:
   with self.subTest(name=name):
    self.assertNotIn('href="/hire/"',(root/name).read_text(encoding="utf-8"))
  reader=(root/"comics/reader/index.html").read_text(encoding="utf-8")
  self.assertNotIn('value="duel_zexal"',reader)
  self.assertNotIn("duel_zexal: {",reader)
  self.assertRegex(reader, r"location\.replace\([\"']/manga/[\"']\)")
  for name in ["APEX_EXTRA_EX10","APEX_EXTRA_EX11","APEX_OBSIDIAN"]:
   row=next(row for row in m.pages_art_quality.REPLACEMENTS if row["id"]==name)
   self.assertIn(row["delivery_path"],reader)
  self.assertIn('id="storyPages"',reader)
  self.assertNotIn('<span class="thumb-badge">',reader)


 def test_rejected_raw_pages_stay_held_after_narrative_rebuild(self):
  art=m.pages_art_quality
  held={row['path'] for row in art.WITHHELD_MEDIA if row.get('reason')=='creative_not_accepted_root_personally_verified'}
  self.assertEqual(len(held),16)
  selected={relative.as_posix() for _,relative in m.iter_source_files()}
  for path in held:
   self.assertNotIn(path.lstrip('/'),selected)
  reader=(ROOT.parent/'comics/reader/index.html').read_text(encoding='utf-8')
  self.assertNotIn('file: "Page_01.webp"',reader)
  self.assertIn('id="readChapterLink"',reader)
  catalog=(ROOT.parent/'comics/index.html').read_text(encoding='utf-8')
  self.assertNotIn('Illustrated edition being rebuilt',catalog)
  self.assertEqual(catalog.count('Cover + 8 illustrated narrative plates'),2)

class ComicNarrativeRelease(unittest.TestCase):
 @classmethod
 def setUpClass(cls):
  cls.reader=(ROOT.parent/'comics/reader/index.html').read_text(encoding='utf-8')
  cls.path=ROOT.parent/re.search(r"const MANIFEST_URL = '([^']+)'",cls.reader).group(1).lstrip('/')
  cls.manifest=json.loads(cls.path.read_text(encoding='utf-8'))
 def test_two_actual_complete_editions(self):
  self.assertEqual(self.manifest['schema'],'northstar.comic-narrative.v1')
  self.assertEqual(set(self.manifest['editions']),{'vorath_s2','blazin_beaver_s4'})
  for key,edition in self.manifest['editions'].items():
   with self.subTest(series=key):
    self.assertEqual(edition['availability'],'available')
    self.assertEqual(len(edition['pages']),9)
    self.assertEqual(edition['pages'][0]['kind'],'cover')
    self.assertEqual([p['number'] for p in edition['pages'][1:]],list(range(1,9)))
    for page in edition['pages'][1:]:
     self.assertTrue(page['title'])
     self.assertTrue(page['captions'])
     self.assertTrue(page['dialogue'])
     self.assertTrue(all(d['speaker'] and d['text'] for d in page['dialogue']))
 def test_authored_story_digests_and_actual_titles(self):
  import hashlib
  # Digests bind the verbatim scene/caption/speaker/dialogue values recovered
  # from the authentic authoring scripts, independently of reader presentation.
  expected={"vorath_s2":"ddc35ee40a9b403cc91e2a0c4ebca52db46745c3746f7574b6745b310346c166","blazin_beaver_s4":"c6e5ee14b364194d5eefd2e0a75448316c97cee737fd2f835e65e61f3e215321"}
  for key,edition in self.manifest['editions'].items():
   authentic=[{'title':p['title'],'captions':p['captions'],'dialogue':[{'speaker':d['speaker'],'verbatim':d['text']} for d in p['dialogue']]} for p in edition['pages'][1:]]
   digest=hashlib.sha256(json.dumps(authentic,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()
   self.assertEqual(digest,expected[key])
   self.assertEqual(edition['authored_text_sha256'],digest)
  self.assertEqual(self.manifest['editions']['vorath_s2']['title'],'Uncle Vorath Mysteries: The Null-Time Discrepancy')
  self.assertEqual(self.manifest['editions']['blazin_beaver_s4']['title'],'Blazin’ Beaver: The Sub-Bass Resonance')
 def test_full_resolution_assets_are_bound_in_release_metadata(self):
  import hashlib
  rows={r['delivery_path']:r for r in m.pages_art_quality.ADDITIONAL_ASSETS if r['id'].startswith('COMIC_')}
  pages=[p for e in self.manifest['editions'].values() for p in e['pages'][1:]]
  self.assertEqual(len(rows),16)
  self.assertEqual(len({p['url'] for p in pages}),16)
  for page in pages:
   row=rows[page['url']]
   asset=ROOT.parent/page['url'].lstrip('/')
   actual=asset.read_bytes()
   self.assertEqual(len(actual),row['bytes'])
   self.assertEqual(hashlib.sha256(actual).hexdigest(),row['sha256'])
   self.assertIn(row['sha256'][:16],asset.name)
   self.assertEqual((page['width'],page['height']),(row['width'],row['height']))
   self.assertTrue(row['native_sha256'])
   self.assertFalse(m.external_release_media(asset.relative_to(ROOT.parent)))
   self.assertFalse(m.pages_art_quality.is_retired_art(asset.relative_to(ROOT.parent)))
 def test_landscape_splashes_preserve_full_aspect_and_hold_privacy(self):
  import hashlib
  pages=self.manifest['editions']['blazin_beaver_s4']['pages']
  for index in [4,5]:
   self.assertGreater(pages[index]['width'],pages[index]['height'])
  text=self.path.read_text(encoding='utf-8')
  for forbidden in ['SW HALL','10015','F:/','C:/','file://','Page_01.webp','Page_08.webp']:
   self.assertNotIn(forbidden,text)
  self.assertIn('object-fit:contain',self.reader)
  content_digest=hashlib.sha256(self.path.read_bytes()).hexdigest()
  self.assertIn(content_digest[:16],self.path.name)
 def test_actual_issue_discovery_and_s3_chapter_retained(self):
  for name in ['comics/index.html','literature/index.html']:
   text=(ROOT.parent/name).read_text(encoding='utf-8')
   for key in self.manifest['editions']:
    self.assertIn('/comics/reader/?series='+key,text)
   self.assertIn('Read Issue 01',text)
   self.assertNotIn('Edition rebuilding',text)
  self.assertIn('/comics/vorath-obsidian-docket/',self.reader)
  self.assertNotIn('div.innerHTML',self.reader)

 def test_original_document_order_and_authored_issue_teasers(self):
  import hashlib
  expected={"vorath_s2":"fd30d22e19d0d4dec1a231c8ae655c04f83f6b1c34ec7ea9c6526ad7f4941f82","blazin_beaver_s4":"73aaee61c203a1a88c5eb99ed27a9ae2a57d5c5eccd359c48aeeabe5b1a5fecb"}
  for key,edition in self.manifest['editions'].items():
   ordered=[{'page':p['number'],'blocks':p['blocks']} for p in edition['pages'][1:]]
   digest=hashlib.sha256(json.dumps(ordered,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()
   self.assertEqual(digest,expected[key])
   self.assertEqual(edition['authored_order_sha256'],digest)
   for page in edition['pages'][1:]:
    self.assertEqual([b['text'] for b in page['blocks'] if b['type']=='caption'],page['captions'])
    self.assertEqual([{'speaker':b['speaker'],'text':b['text']} for b in page['blocks'] if b['type']=='dialogue'],page['dialogue'])
   self.assertEqual(edition['pages'][8]['blocks'][-1]['type'],'teaser')
   self.assertTrue(edition['pages'][8]['blocks'][-1]['title'].startswith('NEXT '))
   self.assertGreater(len(edition['pages'][8]['blocks'][-1]['text']),100)

class SigilForwardingRelease(unittest.TestCase):
 def test_existing_sigil_routes_forward_without_old_generators(self):
  for name in ['index.html','cover.html','visualizer.html']:
   text=(ROOT.parent/'sigil-forge'/name).read_text(encoding='utf-8')
   self.assertIn('href="https://northstarprime.net/forge/"',text)
   self.assertIn("location.replace('https://northstarprime.net/forge/'+location.search+location.hash)",text)
   self.assertIn('name="robots" content="noindex,follow"',text)
   self.assertNotIn('<canvas',text)
   self.assertNotIn('getContext(',text)
  sitemap=(ROOT.parent/'sitemap.xml').read_text(encoding='utf-8')
  self.assertNotIn('<loc>https://northstarprime.net/sigil-forge/</loc>',sitemap)
  self.assertTrue((ROOT.parent/'forge/index.html').is_file())
  self.assertTrue((ROOT.parent/'sigil-forge/tarot.html').is_file())


class ImmutableBrowserRelease(unittest.TestCase):
 def test_dynamic_separator_and_root_are_not_media_prefixes(self):
  source="""oracleDetail=running+'/'+clients.length; count=running+"/"+clients.length; const root='/' + file; const dot='./' + file;"""
  self.assertEqual(m.rewrite_release_media_refs(source,Path("chronosphere/index.html"),{"mature/song.mp3"},commit),source)
 def test_actual_chronosphere_source_exports_byte_identically(self):
  import tempfile,hashlib
  source=ROOT.parent/"chronosphere/index.html"
  manifest=json.loads((ROOT.parent/"CHRONOSPHERE_RELEASE_MANIFEST.json").read_text(encoding="utf-8"))
  pinned=next(row for row in manifest["browser_files"] if row["path"]=="chronosphere/index.html")
  with tempfile.TemporaryDirectory() as temporary:
   target=Path(temporary)/"index.html"
   m.copy_artifact_source(source,Path(pinned["path"]),target,{"mature/song.mp3"},commit,frozenset({pinned["path"]}))
   self.assertEqual(target.read_bytes(),source.read_bytes())
   self.assertEqual(hashlib.sha256(target.read_bytes()).hexdigest(),pinned["sha256"])
 def test_preserved_chronosphere_inline_javascript_has_native_syntax(self):
  import tempfile
  source=ROOT.parent/"chronosphere/index.html"
  with tempfile.TemporaryDirectory() as temporary:
   target=Path(temporary)/"index.html"
   m.copy_artifact_source(source,Path("chronosphere/index.html"),target,{"mature/song.mp3"},commit,frozenset({"chronosphere/index.html"}))
   scripts=re.findall(r"<script>(.*?)</script>",target.read_text(encoding="utf-8"),re.S)
   self.assertTrue(scripts)
   for script in scripts:
    result=subprocess.run(["node","--check"],input=script,text=True,encoding="utf-8",capture_output=True)
    self.assertEqual(result.returncode,0,result.stderr)
 def test_other_html_still_rewrites_media_and_gets_analytics(self):
  import tempfile
  with tempfile.TemporaryDirectory() as temporary:
   source=Path(temporary)/"source.html";target=Path(temporary)/"export.html"
   source.write_text('<html><head></head><body><audio src="/mature/song.mp3"></audio></body></html>',encoding="utf-8")
   m.copy_artifact_source(source,Path("ordinary/index.html"),target,{"mature/song.mp3"},commit,frozenset({"chronosphere/index.html"}))
   result=target.read_text(encoding="utf-8")
   self.assertIn(base+"mature/song.mp3",result)
   self.assertIn("static.cloudflareinsights.com/beacon.min.js",result)
 def test_manifest_paths_and_source_identity_fail_closed(self):
  import tempfile,hashlib
  with tempfile.TemporaryDirectory() as temporary:
   root=Path(temporary);release=root/"chronosphere";release.mkdir()
   payload=b"\xef\xbb\xbfimmutable\r\n";(release/"index.html").write_bytes(payload)
   row={"path":"chronosphere/index.html","bytes":len(payload),"sha256":hashlib.sha256(payload).hexdigest()}
   manifest=root/"CHRONOSPHERE_RELEASE_MANIFEST.json"
   def save():manifest.write_text(json.dumps({"browser_files":[row]}),encoding="utf-8")
   save();self.assertEqual(m.immutable_release_files(root),frozenset({"chronosphere/index.html"}))
   out=root/"export.html";m.copy_artifact_source(release/"index.html",Path(row["path"]),out,set(),commit,m.immutable_release_files(root))
   self.assertEqual(out.read_bytes(),payload)
   (release/"index.html").write_bytes(payload+b"changed")
   with self.assertRaisesRegex(ValueError,"source identity mismatch"):m.immutable_release_files(root)
   row["path"]="../escape.html";save()
   with self.assertRaisesRegex(ValueError,"Invalid immutable release path"):m.immutable_release_files(root)


class IncludedGameAssetRewrite(unittest.TestCase):
 def test_actual_souls_actor_images_remain_same_origin(self):
  page=Path("arcade/custom/vorath-souls/index.html")
  original=(ROOT.parent/page).read_text(encoding="utf-8")
  urls=re.findall(r'art\.(?:exile|maw)\.src = "([^"]+)"',original)
  self.assertEqual(len(urls),2)
  result=m.rewrite_sticker_refs(original,page)
  self.assertEqual(result,original)
  for url in urls:
   asset=page.parent/url
   self.assertTrue((ROOT.parent/asset).is_file())
   self.assertFalse(m.external_sticker_master(asset))
   self.assertFalse(m.external_release_media(asset))
 def test_game_css_relative_assets_remain_local(self):
  original="a{background:url('./assets/actor.png')}"
  self.assertEqual(m.rewrite_sticker_refs(original,Path("arcade/custom/example/style.css")),original)
 def test_stickerforge_relative_and_cross_page_absolute_masters_still_offload(self):
  raw='<img src="./assets/pack.webp">'
  self.assertEqual(m.rewrite_sticker_refs(raw,Path("stickerforge/index.html")),'<img src="'+m.RAW_STICKER_BASE+'stickerforge/assets/pack.webp">')
  raw='<img src="/stickerforge/assets/pack.webp">'
  self.assertEqual(m.rewrite_sticker_refs(raw,Path("arcade/index.html")),'<img src="'+m.RAW_STICKER_BASE+'stickerforge/assets/pack.webp">')
 def test_vorath_ui_plaques_stay_same_origin_while_portraits_offload(self):
  self.assertFalse(m.external_release_media(Path("warband/art/vorath_btn_obsidian.webp")))
  self.assertFalse(m.external_release_media(Path("warband/art/vorath_cartouche_9slice.webp")))
  self.assertTrue(m.external_release_media(Path("warband/art/01_prism_saint.png")))
 def test_stickerforge_flat_pack_masters_offload_while_html_stays_local(self):
  self.assertTrue(m.external_sticker_master(Path("stickerforge/packs/cascadia-sovereign/07_cascadia_great_blue_heron_sentinel.jpg")))
  self.assertTrue(m.external_sticker_master(Path("stickerforge/packs/winter-solstice-yule/15_yule_pinecone_fox_spirit.png")))
  self.assertFalse(m.external_sticker_master(Path("stickerforge/packs/cascadia-sovereign/index.html")))
  self.assertFalse(m.external_sticker_master(Path("stickerforge/packs/winter-solstice-yule/pack.json")))
  raw='<meta property="og:image" content="https://northstarprime.net/stickerforge/packs/cascadia-sovereign/07_cascadia_great_blue_heron_sentinel.jpg">'
  self.assertEqual(
   m.rewrite_sticker_refs(raw,Path("stickerforge/index.html")),
   '<meta property="og:image" content="'+m.RAW_STICKER_BASE+'stickerforge/packs/cascadia-sovereign/07_cascadia_great_blue_heron_sentinel.jpg">',
  )
 def test_unlinked_prereset_asset_dirs_omitted_while_live_assets_stay(self):
  for rel in (
   "parody-drop/assets/example.webp",
   "sovereign-merch/assets/example.webp",
   "assets/holiday_allbrands_20261127/example.webp",
   "assets/holiday_waveknit_20261127/example.webp",
   "assets/rich_yn_holiday_20261129/example.webp",
   "assets/rich_yn_elevated_20261129/example.webp",
   "assets/rich_yn_mockups_20261125/example.webp",
   "assets/rich_yn_trap_20261129/example.webp",
   "static/campaigns/social_202610/example.jpg",
   "mature/qa/desktop_02_confirmed.png",
   "mature/qa_chromatic_heat/desktop_02_confirmed.png",
   "mature/qa_neon_swears/desktop_02_confirmed.png",
  ):
   self.assertTrue(m.omit_unlinked_pages_payload(Path(rel)), rel)
  for live_rel in (
   "parody-drop/index.html",
   "sovereign-merch/index.html",
   "mature/index.html",
   "assets/merch_gallery/example.webp",
   "assets/merch_mockups_20261123/01_comedy_vault_laptop_walnut_desk.webp",
   "merch/assets/NSA-02_rich_yn_vault_tapestry_hoodie_front.webp",
   "static/campaigns/renalshield/qr_renalshield.png",
  ):
   self.assertFalse(m.omit_unlinked_pages_payload(Path(live_rel)), live_rel)
  for dup_rel in (
   "static/action_captures/NorthStar_Chrono_Defender_Xbox360_Hero.jpg",
   "static/drops/comfy_lotus_orb_owl.png",
   "warband/seventh_veil/03_refraction_convergence_diorama.jpg",
  ):
   self.assertIn(dup_rel, m.SUPERSEDED_BY_WEBP)

if __name__=="__main__":unittest.main()
