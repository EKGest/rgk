{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// Klient valib keele ise ja telefon jätab selle meelde. Venekeelne telefon alustab vene keeles.
const T={
et:{kuud:'Jaanuari Veebruari Märtsi Aprilli Mai Juuni Juuli Augusti Septembri Oktoobri Novembri Detsembri'.split(' '),paev:'E T K N R L P'.split(' '),leht:'Töötundide kinnitamine',laen:'Laen…',saadan:'Saadan…',uuesti:'Proovi uuesti',kas:'Kas tunnid on õiged?',nimi:'Teie nimi',markus:'Mis on valesti? Kirjutage mees, päev ja õiged tunnid',kysi:'Küsimuste korral:',
  tunnid:(k,a)=>`${k} ${a} töötunnid`,kokku:(n,h,p)=>`${n} ${n===1?'mees':'meest'}, kokku ${h} h. Viimane päev kirjas ${p}.`,tyhi:'Tunde ei ole kirjas.',sees:'lõuna on tundide sees',maha:'lõuna on maha arvatud',
  kinnitatud:'Tunnid on kinnitatud',kaes:'Teie märkus on käes',aitah:(n,p,k)=>`${n}, ${p} kell ${k}. Aitäh!`,parandame:m=>`„${m}“ Vaatame selle üle ja anname teada. Pärast parandamist saate tunnid siinsamas kinnitada.`,mis:'Kirjutage, mis on valesti.',saada:'Saada märkus',jah:'Kinnitan tunnid',tagasi:'Tagasi',ei:'Midagi on valesti',levi:'Ei läinud läbi. Kontrollige internetti ja proovige uuesti.',
  mis_edasi:'Mis saab edasi?',vali:'Valige üks. Vastus jõuab otse meieni.',edasi:'Samad töölised jätkavad',juurde:'Vajan veel töölisi',labi:'Töö saab läbi',amet:'Keda vajate?',mitu:'Mitu?',alates:'Mis kuupäevast?',viimane:'Viimane tööpäev',vaba:'(võib jätta tühjaks)',lisa:'Lisainfo',vasta:'Saada vastus',muuda:'Muuda vastust',soovKaes:x=>`Teie vastus: ${x}. Aitäh, võtame vajadusel ühendust.`,v_vali:'Valige üks vastus.',v_mitu:'Kirjutage, mitu töölist vajate, näiteks 2.',v_muu:'Kirjutage lisainfosse, keda vajate.',v_kp:'Valige tänane või hilisem kuupäev.',ametid:['Betoneerija','Armeerija','Müürsepp','Puusepp','Keevitaja','Lukksepp','Elektrik','Santehnik','Üldehitaja','Maaler','Fassaaditööline','Viimistleja','Lammutaja','Abitööline','Tootmistööline','Muu amet'],
  viga:{voti:'See link enam ei kehti. Küsige meilt uus link.',puudu:'Kirjutage oma nimi.',muutus:'Tunnid muutusid vahepeal. Vaadake need uuesti üle ja kinnitage siis.',kinni:'Keegi teine salvestab just, proovige uuesti.',palju:'Täna on päringuid liiga palju. Helistage +372 5474 0446.'}},
ru:{kuud:'январь февраль март апрель май июнь июль август сентябрь октябрь ноябрь декабрь'.split(' '),paev:'Пн Вт Ср Чт Пт Сб Вс'.split(' '),leht:'Подтверждение рабочих часов',laen:'Загружаю…',saadan:'Отправляю…',uuesti:'Попробовать ещё раз',kas:'Часы указаны верно?',nimi:'Ваше имя',markus:'Что неверно? Напишите имя рабочего, день и правильные часы',kysi:'Если есть вопросы:',
  tunnid:(k,a)=>`Рабочие часы за ${k} ${a}`,kokku:(n,h,p)=>`Рабочих: ${n}, всего ${h} ч. Последний записанный день: ${p}.`,tyhi:'Часы не записаны.',sees:'обед входит в часы',maha:'обед вычтен',
  kinnitatud:'Часы подтверждены',kaes:'Ваше замечание получено',aitah:(n,p,k)=>`${n}, ${p} в ${k}. Спасибо!`,parandame:m=>`«${m}» Мы проверим и сообщим вам. После исправления вы сможете подтвердить часы на этой же странице.`,mis:'Напишите, что неверно.',saada:'Отправить замечание',jah:'Подтверждаю часы',tagasi:'Назад',ei:'Есть ошибка',levi:'Не отправилось. Проверьте интернет и попробуйте ещё раз.',
  mis_edasi:'Что дальше?',vali:'Выберите один вариант. Ответ придёт прямо к нам.',edasi:'Те же рабочие продолжают',juurde:'Нужны ещё рабочие',labi:'Работа заканчивается',amet:'Кто вам нужен?',mitu:'Сколько?',alates:'С какого числа?',viimane:'Последний рабочий день',vaba:'(можно не заполнять)',lisa:'Дополнительно',vasta:'Отправить ответ',muuda:'Изменить ответ',soovKaes:x=>`Ваш ответ: ${x}. Спасибо, при необходимости мы свяжемся с вами.`,v_vali:'Выберите один ответ.',v_mitu:'Напишите, сколько рабочих нужно, например 2.',v_muu:'Напишите в поле «Дополнительно», кто вам нужен.',v_kp:'Выберите сегодняшнюю или более позднюю дату.',ametid:['Бетонщик','Арматурщик','Каменщик','Плотник','Сварщик','Слесарь','Электрик','Сантехник','Строитель-универсал','Маляр','Фасадчик','Отделочник','Демонтажник','Разнорабочий','Рабочий на производство','Другая профессия'],
  viga:{voti:'Эта ссылка больше не действует. Попросите у нас новую.',puudu:'Напишите своё имя.',muutus:'За это время часы изменились. Проверьте их ещё раз и затем подтвердите.',kinni:'Сейчас сохраняет кто-то другой, попробуйте ещё раз.',palju:'Сегодня слишком много запросов. Позвоните +372 5474 0446.'}},
en:{kuud:'January February March April May June July August September October November December'.split(' '),paev:'Mon Tue Wed Thu Fri Sat Sun'.split(' '),leht:'Confirm working hours',laen:'Loading…',saadan:'Sending…',uuesti:'Try again',kas:'Are the hours correct?',nimi:'Your name',markus:"What's wrong? Write the worker's name, the day and the correct hours",kysi:'Questions?',
  tunnid:(k,a)=>`Working hours, ${k} ${a}`,kokku:(n,h,p)=>`${n} ${n===1?'worker':'workers'}, ${h} h in total. Last day entered: ${p}.`,tyhi:'No hours entered.',sees:'lunch is included in the hours',maha:'lunch is deducted',
  kinnitatud:'The hours are confirmed',kaes:'We have your comment',aitah:(n,p,k)=>`${n}, ${p} at ${k}. Thank you!`,parandame:m=>`“${m}” We'll check it and let you know. Once it's corrected, you can confirm the hours on this page.`,mis:"Write what's wrong.",saada:'Send comment',jah:'Confirm the hours',tagasi:'Back',ei:"Something's wrong",levi:"It didn't go through. Check your internet connection and try again.",
  mis_edasi:'What happens next?',vali:'Choose one. Your answer comes straight to us.',edasi:'The same workers continue',juurde:'I need more workers',labi:'The work is ending',amet:'Who do you need?',mitu:'How many?',alates:'From what date?',viimane:'Last working day',vaba:'(optional)',lisa:'More details',vasta:'Send answer',muuda:'Change answer',soovKaes:x=>`Your answer: ${x}. Thank you, we'll get in touch if needed.`,v_vali:'Choose one answer.',v_mitu:'Enter how many workers you need, for example 2.',v_muu:'Write who you need under More details.',v_kp:'Choose today or a later date.',ametid:['Concrete worker','Rebar fixer','Bricklayer','Carpenter','Welder','Metal fitter','Electrician','Plumber','General builder','Painter','Facade worker','Finisher','Demolition worker','General labourer','Production worker','Other trade'],
  viga:{voti:'This link is no longer valid. Please ask us for a new one.',puudu:'Enter your name.',muutus:'The hours have changed in the meantime. Please check them again and then confirm.',kinni:'Someone else is saving right now, please try again.',palju:'We have received too many requests today. Please call +372 5474 0446.'}}};
let keel;try{keel=localStorage.getItem('rgk-kliendi-keel')}catch{}if(!T[keel])keel=/^ru/i.test(navigator.language)?'ru':'et';
const kp=p=>p.slice(0,10).split('-').reverse().join('.'),arv=h=>{const s=String(Math.round(h*100)/100);return keel==='en'?s:s.replace('.',',')};
const np=p=>{const [a,k,d]=p.split('-').map(Number);return (new Date(a,k-1,d).getDay()+6)%7},summa=r=>r.reduce((s,t)=>s+t.h,0);
// Võti jääb aadressiribale, et klient saaks lehe uuesti avada.
const v=location.hash.match(/^#k=([0-9a-f]{40})$/)?.[1];let D=null,vale=false;
const tekst=x=>x.vastus&&T[keel].viga[x.message]||T[keel].levi;
async function lae(){$('teade').hidden=true;$('olek').textContent=T[keel].laen;
  try{if(!v){const e=new Error('voti');e.vastus=true;throw e}D=await RGK.kysi({a:'kliendiVaade',v});joonista()}
  catch(x){$('teade').hidden=false;$('teade-tekst').textContent=tekst(x);$('uuesti').hidden=x.vastus&&x.message==='voti'}
  $('olek').textContent=''}
function joonista(){const s=T[keel],[a,k]=D.kuu.split('-'),M=D.mehed,koik=M.flatMap(m=>m.read),ok=D.vastus==='kinnitatud',h=keel==='ru'?'ч':'h';
  $('sisu').hidden=false;$('klient').textContent=D.klient;$('pealkiri').textContent=s.tunnid(s.kuud[k-1],a);
  $('summa').textContent=koik.length?s.kokku(M.length,arv(summa(koik)),kp(koik.map(t=>t.p).sort().at(-1))):s.tyhi;
  $('mehed').innerHTML=M.map(m=>`<details class="mees" open><summary><span class="y"><span>${esc(m.nimi)}</span><span>${arv(summa(m.read))} ${h}</span></span></summary><table class="tab">${m.read.map(t=>`<tr><td>${s.paev[np(t.p)]} ${kp(t.p).slice(0,5)} ${esc(t.o)}<br><small class="a">${t.l==='sees'?s.sees:s.maha}</small></td><td>${arv(t.h)} ${h}</td></tr>`).join('')}</table></details>`).join('');
  $('valmis').hidden=!D.vastus;$('valmis-h').textContent=ok?s.kinnitatud:s.kaes;
  $('valmis-p').textContent=ok?s.aitah(D.vastas,kp(D.aeg),D.aeg.slice(11)):s.parandame(D.markus);
  $('vastus').hidden=ok||!koik.length;joonistaSoov()}
// Pärast kinnitamist: mis saab edasi. Vastus jõuab Raigole päringute alla.
let muudan=false;const valik=()=>document.querySelector('[name=valik]:checked')?.value||'';
const tanaKp=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
// Server hoiab vastuse eesti keeles, klient näeb seda oma keeles.
function soovTekst(x){const s=T[keel],et=T.et.ametid,kuup=(x.match(/\d\d\.\d\d\.\d{4}/g)||[]).at(-1);
  if(x.startsWith('samad'))return s.edasi.toLowerCase();if(x.startsWith('töö saab'))return s.labi.toLowerCase()+(kuup?', '+kuup:'');
  const m=x.match(/^(.+?) (\d{1,2}); /);return m?s.juurde.toLowerCase().replace(/^i /,'I ')+', '+(s.ametid[et.indexOf(m[1])]||m[1]).toLowerCase()+' '+m[2]+(/\d{4}$/.test(x)?', '+kuup:''):x}
function joonistaSoov(){const s=T[keel],k=valik(),i=$('s-amet').selectedIndex;$('soov-kast').hidden=D?.vastus!=='kinnitatud';const naita=!!D?.soov&&!muudan;$('soov-valmis').hidden=!naita;$('soov').hidden=naita;if(D?.soov)$('soov-tekst').textContent=s.soovKaes(soovTekst(D.soov));
  if($('s-amet').lang!==keel)$('s-amet').innerHTML=T.et.ametid.map((a,n)=>`<option value="${a}">${s.ametid[n]}</option>`).join('');$('s-amet').selectedIndex=Math.max(i,0);$('s-amet').lang=keel;
  $('s-juurde-kast').hidden=k!=='juurde';$('s-kp-kast').hidden=!k||k==='edasi';$('s-lisa-kast').hidden=!k;$('s-kp-nimi').textContent=k==='labi'?s.viimane:s.alates;$('s-kp').min=tanaKp()}
// Viga kaob juba kirjutamise ajal, muidu nihkuks nupp vajutamise hetkel sõrme alt ära.
$('soov').addEventListener('input',()=>{$('s-viga').textContent='';joonistaSoov()});
$('soov-muuda').onclick=()=>{muudan=true;joonistaSoov()};
$('soov').addEventListener('submit',async e=>{e.preventDefault();const s=T[keel],k=valik(),amet=$('s-amet').value,mitu=$('s-mitu').value.trim(),lisa=$('s-lisa').value.trim(),p=k&&k!=='edasi'?$('s-kp').value:'';
  $('s-viga').textContent=!k?s.v_vali:k==='juurde'&&!/^[1-9]\d?$/.test(mitu)?s.v_mitu:k==='juurde'&&amet==='Muu amet'&&!lisa?s.v_muu:p&&p<tanaKp()?s.v_kp:'';if($('s-viga').textContent)return;
  $('s-saada').disabled=true;$('olek').textContent=s.saadan;
  try{D=await RGK.kysi({a:'kliendiSoov',v,valik:k,amet,mitu,p,lisa,keel});muudan=false;joonista()}catch(x){$('s-viga').textContent=x.vastus&&x.message==='kuupaev'?T[keel].v_kp:tekst(x)}
  $('s-saada').disabled=false;$('olek').textContent=''});
async function vasta(vastus){const nimi=$('nimi').value.trim(),markus=$('markus').value.trim();
  $('viga').textContent=!nimi?T[keel].viga.puudu:vastus==='ei'&&!markus?T[keel].mis:'';if($('viga').textContent)return;
  for(const b of ['jah','ei'])$(b).disabled=true;$('olek').textContent=T[keel].saadan;
  try{D=await RGK.kysi({a:'kliendiVastus',v,vastus,nimi,markus,jalg:D.jalg});vale=false;vorm();joonista();$('valmis').scrollIntoView()}
  catch(x){if(x.vastus&&x.message==='muutus'){await lae();$('pealkiri').scrollIntoView()}$('viga').textContent=tekst(x)}
  for(const b of ['jah','ei'])$(b).disabled=false;$('olek').textContent=''}
function vorm(){const s=T[keel];$('markus-kast').hidden=!vale;$('jah').textContent=vale?s.saada:s.jah;$('ei').textContent=vale?s.tagasi:s.ei}
$('ei').onclick=()=>{vale=!vale;$('viga').textContent='';vorm();if(vale)$('markus').focus()};
$('vorm').addEventListener('submit',e=>{e.preventDefault();vasta(vale?'ei':'jah')});
$('uuesti').onclick=lae;addEventListener('hashchange',()=>location.reload());
function tolgi(){document.documentElement.lang=keel;document.title=T[keel].leht;for(const e of document.querySelectorAll('[data-t]'))e.textContent=T[keel][e.dataset.t];for(const l in T)$('k-'+l).setAttribute('aria-pressed',l===keel);$('viga').textContent=$('s-viga').textContent='';vorm();if(D)joonista()}
for(const l in T)$('k-'+l).onclick=()=>{keel=l;try{localStorage.setItem('rgk-kliendi-keel',l)}catch{}tolgi();if(!D&&!$('teade').hidden)lae()};
tolgi();
lae();
}
