"""Genera la versión web instalable (PWA) de Míster en ./docs a partir de index.html.
Uso: python3 build.py
"""
import json, os, re, shutil, hashlib

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, 'docs')
src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

def rep(s, a, b):
    assert s.count(a) == 1, (a[:60], s.count(a))
    return s.replace(a, b)

s = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', src)
s = rep(s, '<title>Míster</title>', '''<title>Míster</title>
<meta name="description" content="La libreta del entrenador de fútbol: entrenamientos, biblioteca de ejercicios con dibujos, alineaciones, convocatorias y minutos de cada jugador.">
<meta name="theme-color" content="#e2333d">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icon-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Míster">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<script>if(!window.claude)document.documentElement.classList.add('web')</script>''')

# En la web no hay ayudante IA (solo funciona dentro de Claude)
s = rep(s, '/* minutos */', '''.web [data-tab=ia],.web [data-go=ia],.web .aip,.web #aiali,.web #toai,.web #p-ia{display:none!important}
.bk{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.inst{display:none}.web .inst{display:block}
/* minutos */''')

BACKUP = '''<div class="card inst" style="margin-top:16px">
    <h2 style="margin-bottom:6px">Tus datos</h2>
    <p class="mut" style="margin:0">Todo se guarda en este dispositivo, sin cuentas. Descarga una copia de vez en cuando para no perder nada o para pasarlo a otro móvil u ordenador.</p>
    <div class="bk"><button type="button" class="pri" id="bk-dl">Descargar copia</button><button type="button" id="bk-up">Restaurar copia…</button><input type="file" id="bk-file" accept="application/json,.json" hidden></div>
    <p class="mut" id="bk-msg" style="margin:8px 0 0"></p>
    <p class="mut" id="inst-tip" style="margin:12px 0 0"></p>
  </div>
'''
s = rep(s, '''  </div>
</div></section>


<section class="pane" id="p-ia">''', '''  </div>
  ''' + BACKUP + '''</div></section>


<section class="pane" id="p-ia">''')

WEBJS = r'''
/* versión web: copia de seguridad, instalación y modo sin conexión */
if(!window.claude){
  const K='miequipo.v1';
  $('#bk-dl').onclick=()=>{const raw=localStorage.getItem(K)||'{}',d=JSON.parse(raw),a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'mister',v:1,fecha:new Date().toISOString(),datos:d},null,1)],{type:'application/json'}));
    a.download=`mister-copia-${today()}.json`;document.body.append(a);a.click();a.remove();$('#bk-msg').textContent='Copia descargada.'};
  $('#bk-up').onclick=()=>$('#bk-file').click();
  $('#bk-file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let d=null,j=null;
    try{j=JSON.parse(await f.text());d=j&&j.app==='mister'?j.datos:j;if(!d||typeof d!=='object'||!['sessions','players','matches','exercises'].some(k=>Array.isArray(d[k])))d=null}catch{}
    if(!d){$('#bk-msg').textContent='Ese archivo no es una copia de Míster.';return}
    const n=k=>Array.isArray(d[k])?d[k].length:0,fe=j&&j.fecha?new Date(j.fecha).toLocaleDateString('es-ES'):'';
    $('#bk-msg').innerHTML=`Copia${fe?' del '+esc(fe):''}: ${n('sessions')} sesiones, ${n('players')} jugadores, ${n('matches')} partidos y ${n('exercises')} ejercicios. Sustituirá lo que tienes ahora. <button type="button" class="pri" id="bk-ok" style="margin-top:8px">Restaurar esta copia</button>`;
    $('#bk-ok').onclick=()=>{localStorage.setItem(K,JSON.stringify(d));location.reload()}};
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  let dp=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;tip()});
  function tip(){const t=$('#inst-tip');if(standalone){t.textContent='';return}
    if(dp){t.innerHTML='<button type="button" class="soft" id="inst-b">Instalar Míster en este dispositivo</button>';$('#inst-b').onclick=async()=>{dp.prompt();await dp.userChoice;dp=null;tip()}}
    else t.textContent=ios?'Para tenerla como app: en Safari pulsa Compartir y luego «Añadir a pantalla de inicio».':'Para tenerla como app: abre el menú del navegador y elige «Instalar aplicación» o «Añadir a pantalla de inicio».'}
  tip();
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
'''
s = rep(s, "function start(d){", WEBJS + "\nfunction start(d){")
s = rep(s, "st.textContent='Guardado solo en este navegador'", "st.textContent=window.claude?'Guardado solo en este navegador':'Guardado en este dispositivo'")

if os.path.isdir(OUT):
    shutil.rmtree(OUT)
os.makedirs(OUT)
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(s)
for f in os.listdir(os.path.join(ROOT, 'icons')):
    shutil.copy(os.path.join(ROOT, 'icons', f), OUT)

manifest = {
    "name": "Míster · libreta del entrenador", "short_name": "Míster",
    "description": "Entrenamientos, ejercicios con dibujos, alineaciones, convocatorias y minutos.",
    "lang": "es", "start_url": "./", "scope": "./", "display": "standalone",
    "background_color": "#f4f4f6", "theme_color": "#e2333d",
    "icons": [
        {"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
        {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"},
        {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
        {"src": "icon.svg", "sizes": "any", "type": "image/svg+xml"}]}
open(os.path.join(OUT, 'manifest.webmanifest'), 'w').write(json.dumps(manifest, ensure_ascii=False, indent=1))

ver = hashlib.sha1(s.encode()).hexdigest()[:10]
SW = '''const C='mister-%s',SHELL=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  if(u.origin===location.origin||/fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname))
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));
});
''' % ver
open(os.path.join(OUT, 'sw.js'), 'w').write(SW)
open(os.path.join(OUT, '.nojekyll'), 'w').write('')
print('docs/ listo, versión', ver)
