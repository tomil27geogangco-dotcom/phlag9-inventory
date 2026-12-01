const $=id=>document.getElementById(id), key='phlag9-v38-dashboard';
function valid(v){try{const u=new URL(v);return u.protocol==='https:'&&u.hostname==='script.google.com'&&!u.username&&!u.password&&!u.port&&/^\/macros\/s\/[A-Za-z0-9_-]+\/exec\/?$/.test(u.pathname)&&!u.search&&!u.hash?u.href:null}catch{return null}}
function load(){try{return valid(localStorage.getItem(key)||'')}catch{return null}}
function render(){const u=load();$('launch').hidden=!u;$('edit').hidden=!u;$('setup').hidden=!!u;if(u){$('launch').href=u;$('url').value=u}else $('launch').removeAttribute('href')}
$('setup').onsubmit=e=>{e.preventDefault();const u=valid($('url').value.trim());if(!u){$('err').textContent='Use the HTTPS Apps Script web app /exec link, without query parameters.';return}try{localStorage.setItem(key,u);$('err').textContent='';render()}catch{$('err').textContent='Browser storage is unavailable.'}};
$('edit').onclick=()=>{$('setup').hidden=false;$('url').focus()};
function status(){ $('state').textContent=navigator.onLine?'● Network available':'● Offline — dashboard requires internet';$('state').style.color=navigator.onLine?'#16804a':'#b42318'}
addEventListener('online',status);addEventListener('offline',status);status();render();
let promptEvent;addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;$('install').hidden=false});$('install').onclick=async()=>{if(promptEvent){await promptEvent.prompt();promptEvent=null;$('install').hidden=true}};addEventListener('appinstalled',()=>{$('install').hidden=true});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
