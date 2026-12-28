{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KUUD='Jaanuari Veebruari Märtsi Aprilli Mai Juuni Juuli Augusti Septembri Oktoobri Novembri Detsembri'.split(' '),PAEV='E T K N R L P'.split(' ');
const kp=p=>p.slice(0,10).split('-').reverse().join('.'),arv=h=>String(Math.round(h*100)/100).replace('.',',');
const np=p=>{const [a,k,d]=p.split('-').map(Number);return (new Date(a,k-1,d).getDay()+6)%7},summa=r=>r.reduce((s,t)=>s+t.h,0);
// Võti jääb aadressiribale, et klient saaks lehe uuesti avada.
const v=location.hash.match(/^#k=([0-9a-f]{40})$/)?.[1];let D=null,vale=false;
const VEAD={voti:'See link enam ei kehti. Küsige meilt uus link.',puudu:'Kirjutage oma nimi.',muutus:'Tunnid muutusid vahepeal. Vaadake need uuesti üle ja kinnitage siis.',kinni:'Keegi teine salvestab just, proovige uuesti.'};
const tekst=x=>x.vastus&&VEAD[x.message]||'Ei läinud läbi. Kontrollige internetti ja proovige uuesti.';
async function lae(){$('teade').hidden=true;$('olek').textContent='Laen…';
  try{if(!v){const e=new Error('voti');e.vastus=true;throw e}D=await RGK.kysi({a:'kliendiVaade',v});joonista()}
  catch(x){$('teade').hidden=false;$('teade-tekst').textContent=tekst(x);$('uuesti').hidden=x.vastus&&x.message==='voti'}
  $('olek').textContent=''}
function joonista(){const [a,k]=D.kuu.split('-'),M=D.mehed,koik=M.flatMap(m=>m.read),ok=D.vastus==='kinnitatud';
  $('sisu').hidden=false;$('klient').textContent=D.klient;$('pealkiri').textContent=`${KUUD[k-1]} ${a} töötunnid`;
  $('summa').textContent=koik.length?`${M.length} ${M.length===1?'mees':'meest'}, kokku ${arv(summa(koik))} h. Viimane päev kirjas ${kp(koik.map(t=>t.p).sort().at(-1))}.`:'Tunde ei ole kirjas.';
  $('mehed').innerHTML=M.map(m=>`<details class="mees" open><summary><span class="y"><span>${esc(m.nimi)}</span><span>${arv(summa(m.read))} h</span></span></summary><table class="tab">${m.read.map(t=>`<tr><td>${PAEV[np(t.p)]} ${kp(t.p).slice(0,5)} ${esc(t.o)}<br><small class="a">${t.l==='sees'?'lõuna on tundide sees':'lõuna on maha arvatud'}</small></td><td>${arv(t.h)} h</td></tr>`).join('')}</table></details>`).join('');
  $('valmis').hidden=!D.vastus;$('valmis-h').textContent=ok?'Tunnid on kinnitatud':'Teie märkus on käes';
  $('valmis-p').textContent=ok?`${D.vastas}, ${kp(D.aeg)} kell ${D.aeg.slice(11)}. Aitäh!`:`„${D.markus}“ Vaatame selle üle ja anname teada. Pärast parandamist saate tunnid siinsamas kinnitada.`;
  $('vastus').hidden=ok||!koik.length}
async function vasta(vastus){const nimi=$('nimi').value.trim(),markus=$('markus').value.trim();
  $('viga').textContent=!nimi?VEAD.puudu:vastus==='ei'&&!markus?'Kirjutage, mis on valesti.':'';if($('viga').textContent)return;
  for(const b of ['jah','ei'])$(b).disabled=true;$('olek').textContent='Saadan…';
  try{D=await RGK.kysi({a:'kliendiVastus',v,vastus,nimi,markus,jalg:D.jalg});vale=false;vorm();joonista();$('valmis').scrollIntoView()}
  catch(x){if(x.vastus&&x.message==='muutus'){await lae();$('pealkiri').scrollIntoView()}$('viga').textContent=tekst(x)}
  for(const b of ['jah','ei'])$(b).disabled=false;$('olek').textContent=''}
function vorm(){$('markus-kast').hidden=!vale;$('jah').textContent=vale?'Saada märkus':'Kinnitan tunnid';$('ei').textContent=vale?'Tagasi':'Midagi on valesti'}
$('ei').onclick=()=>{vale=!vale;$('viga').textContent='';vorm();if(vale)$('markus').focus()};
$('vorm').addEventListener('submit',e=>{e.preventDefault();vasta(vale?'ei':'jah')});
$('uuesti').onclick=lae;addEventListener('hashchange',()=>location.reload());
lae();
}
