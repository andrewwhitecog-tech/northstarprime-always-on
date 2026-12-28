#!/usr/bin/env python3
"""Check the exact original Side Street export and its public catalog contract."""
from pathlib import Path
import argparse,hashlib,json,re

ROOT=Path(__file__).resolve().parents[1]
def verify(root):
    m=json.loads((root/'SIDE_STREET_RELEASE_MANIFEST.json').read_text(encoding='utf-8'));failures=[];checks=[]
    def check(name,value):(checks if value else failures).append(name)
    check('12-board experimental release with finite daily cycle',m['classification']=='original experimental release' and m['board_count']==12 and m['daily_cycle_utc_days']==12)
    sound='static/games/hq/side-street/'
    check('five exact runtime files plus its recorded sound',sum(not r['path'].startswith(sound) for r in m['files'])==5 and {r['path'] for r in m['files'] if r['path'].startswith(sound)}=={p.relative_to(root).as_posix() for p in (root/sound).iterdir()})
    for row in m['files']:
        path=(root/row['path']).resolve();ok=any(path.is_relative_to((root/d).resolve()) for d in ('arcade/custom/side-street',sound)) and path.is_file()
        check('reviewed runtime '+row['path'],ok and path.stat().st_size==row['bytes'] and hashlib.sha256(path.read_bytes()).hexdigest()==row['sha256'])
    folder=root/'arcade/custom/side-street'
    check('no research captions or private packet copied',{p.name for p in folder.iterdir()}=={'index.html','style.css','core.js','puzzles.js','app.js'})
    html=(folder/'index.html').read_text(encoding='utf-8')
    check('local scripts and stylesheet',all(f'"{name}"' in html for name in ['style.css','core.js','puzzles.js','app.js']))
    check('repeat cadence disclosed','repeats after 12 days' in html)
    check('no remote runtime or private URLs',not re.search(r'(?:src|href)=["\']https?://|127\.0\.0\.1|localhost|[A-Z]:\\',html))
    workshop=(root/'arcade/lab/index.html').read_text(encoding='utf-8')
    check('preserved experimental workshop entry','href="/arcade/custom/side-street/"' in workshop)
    catalog=json.loads((root/'arcade/catalog.json').read_text(encoding='utf-8'))
    matches=[g for g in catalog['games'] if g['slug']=='side-street']
    check('exactly one matching catalog entry',len(matches)==1 and matches[0]['route']==m['route'])
    check('sitemap includes puzzle route','https://northstarprime.net/arcade/custom/side-street/' in (root/'sitemap.xml').read_text(encoding='utf-8'))
    return {'status':'FAIL' if failures else 'PASS','checks':checks,'failures':failures}
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--artifact',type=Path,default=ROOT)
    args=parser.parse_args();result=verify(args.artifact.resolve());print(json.dumps(result,indent=2));raise SystemExit(bool(result['failures']))
