import re,collections
_n=collections.Counter(re.findall(r'^(?:async )?function (\w+)',''.join(open(f,encoding='utf8').read()+'\n' for f in __import__('glob').glob('*.js')),re.M))
assert max(_n.values())==1,[k for k,v in _n.items() if v>1]
r=lambda f:open(f,encoding='utf8').read()
import json,base64
u=lambda f:'data:image/webp;base64,'+base64.b64encode(open('img/'+f+'.webp','rb').read()).decode()
H='blaze ember marina kraken terra boulder zephyr gale frost aurora volt nova champ astra tempo skye shade cocoa'.split()
ART=json.dumps({'maps':[u(f'map{i}') for i in range(7)],'tre':[u(f'tr{i}') for i in range(36)],'pets':{p:u('pet_'+p) for p in 'foxy puffy leafy fluffy chilly sparky luna sunny'.split()},'bosses':[u(f'boss{i}') for i in range(6)],'mons':[u(f'mon{i}') for i in range(6)],'places':[[u(f'lm{w}{k}') for k in range(5)] for w in range(6)],'heroes':{h:u('hero_'+h) for h in H}})
open('../index.html','w',encoding='utf8').write(f'''<!DOCTYPE html>
<html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<title>QUIZRIFT by Teacher Athens</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anuphan:wght@400;500;600;700&family=Mitr:wght@600&display=swap">
<style>
{r('game.css')}</style></head>
<body data-w="0"><div id="sky"></div><div id="app"></div><div id="gm"></div><div id="ov"></div><aside class="drawer" id="drawer" hidden></aside><div id="toast" role="status"></div>
<script>
const ART={ART};
{r('art.js')}
{''.join(r(f) for f in ['core.js','demo.js','sound.js','mini.js','vfx.js','learn.js','fun.js','isle.js','war.js','raid.js','gift.js','city.js','adv.js','qform.js','host.js','start.js'])}</script></body></html>''')
# the finished page must parse as one script: catches any name used twice across files
import subprocess,tempfile,os
for _m in re.findall(r'<script>(.*?)</script>',open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','index.html'),encoding='utf8').read(),re.S):
    _f=tempfile.NamedTemporaryFile('w',suffix='.js',delete=False,encoding='utf8');_f.write(_m);_f.close();_r=subprocess.run(['node','--check',_f.name],capture_output=True,text=True);os.unlink(_f.name)
    assert _r.returncode==0,[l for l in _r.stderr.splitlines() if 'Error' in l]
