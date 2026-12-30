{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KUUD='Jaanuar Veebruar Märts Aprill Mai Juuni Juuli August September Oktoober November Detsember'.split(' ');
const OMASTAV='jaanuari veebruari märtsi aprilli mai juuni juuli augusti septembri oktoobri novembri detsembri'.split(' ');
const PAEV='E T K N R L P'.split(' '),POHJUS={haige:'haige',vaba:'vaba päev',seis:'objektil polnud tööd',muu:'muu põhjus'};
const AMETID='Abitööline Armeerija Betoneerija Elektrik Fassaaditööline Keevitaja Lihvija Lukksepp Maaler Müürsepp Puusepp Santehnik Üldehitaja'.split(' ');
const iso=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-'),tana=()=>iso(new Date());
const kp=p=>p.slice(0,10).split('-').reverse().join('.'),arv=h=>String(Math.round(h*100)/100).replace('.',',');
const np=p=>{const [a,k,d]=p.split('-').map(Number);return (new Date(a,k-1,d).getDay()+6)%7};
// WhatsApp vajab riigikoodi. Ilma koodita kirjutatud Eesti mobiilinumber saab ette 372.
const waNr=x=>{const t=String(x??'').replace(/\D/g,'');return /^[58]\d{6,7}$/.test(t)?'372'+t:t.replace(/^00/,'')};
const tel=t=>t.replace(/^00/,'+'),luhike=s=>s.length>60?s.slice(0,57)+'…':s;
// Mitu tööpäeva on viimasest kirjest möödas (täna ja riigipühad ei lähe arvesse).
function vahe(p){if(!p)return 0;let n=0;const [a,k,x]=p.split('-').map(Number),d=new Date(a,k-1,x+1);for(;iso(d)<tana()&&n<99;d.setDate(d.getDate()+1))if(!RGK.vaba(iso(d)))n++;return n}
const pluss=(p,n)=>{const [a,k,d]=p.split('-').map(Number);return iso(new Date(a,k-1,d+n))};

const m=location.hash.match(/^#j=([0-9a-f]{40})$/);let S=RGK.loe();
if(m){S={...S,j:m[1]};RGK.hoia(S)}
if(location.hash)try{history.replaceState(null,'',location.pathname)}catch{}
let tahtVorm=null,par=null,uusObjekt=false,D=null,kuu=tana().slice(0,7),lahti=new Set(),vorm=null,kusi=null,teade={},toos=false,yldviga='',otsing='';
const VEAD={voti:'See link ei kehti. Ava Google’i tabelis leht „Minu link“.',puudu:'Midagi on täitmata.',aadress:'Kirjuta enne objekti aadress paketti.',kinni:'Keegi teine salvestab just, proovi uuesti.',roll:'See mees ei ole tööl.',kuupaev:'Pane igale tunnistusele nimi ja kuupäev.',regkood:'Registrikood on 8 numbrit.',lukus:'Klient on need tunnid juba kinnitanud.',kinnitamata:'Klient ei ole neid tunde veel kinnitanud.',amps:'See pakkumine või vastus on vahepeal muutunud. Vajuta „Uuenda“.',kattub:'See mees on samal ajal juba teisele tööle valitud.',summa:'Kirjuta summa numbriga, näiteks 12 või 12,50.',kuupaevad:'Kontrolli kuupäevi: algus ei saa olla möödas ja lõpp ei saa olla enne algust.',kliendilukk:'Klient on need tunnid juba kinnitanud. Vajuta enne „Ava kuu uuesti“, siis saad parandada ja klient kinnitab uuesti.',tunnid:'Kontrolli kuupäeva, objekti ja tunde. Päevas saab olla kuni 24 tundi.',vahepeal:'See päev on vahepeal muutunud. Vajuta „Uuenda“ ja proovi uuesti.',arve:'Selle kuu arve on juba tehtud. Võta enne kliendi juures arve märge tagasi.'};
async function tee(p,id){
  if(toos)return false;toos=true;$('olek').textContent='Laen…';yldviga='';if(id)delete teade[id];
  try{const v=await RGK.kysi({kuu,...p,v:S.j});D=v;kuu=v.kuu;$('olek').textContent='';return v}
  catch(x){const t=x.vastus&&VEAD[x.message]||'Ei läinud läbi. Kontrolli internetti ja proovi uuesti.';
    $('olek').textContent='';if(id)teade[id]=t;else yldviga=t;return false}
  finally{toos=false;if(D)kuu=D.kuu;joonista()}}
const sonum=x=>{const l=new URL('index.html',location.href).href.split('#')[0]+'#m='+x.voti;
  return x.keel==='en'?`Hello! This is your personal link to the RGK app: ${l}\nOpen it on your phone and fill in your working hours there every day. Do not send the link to others.`:x.keel==='ru'?`Здравствуйте! Это ваша личная ссылка в приложение RGK: ${l}\nОткройте её на телефоне и записывайте там рабочие часы каждый день. Не пересылайте ссылку другим.`:`Tere! See on sinu isiklik link RGK äppi: ${l}\nAva see telefonis ja pane oma töötunnid seal iga päev kirja. Ära saada linki teistele.`};
// Valmis sõnum mehele, kelle tunnid on kirja panemata. Saadab Raigo ise.
// Kui puudu on kuni kuus päeva, on need sõnumis kirjas.
const lyhi=p=>kp(p).slice(0,5),puuduLoend=(x,n=6)=>x.puudu.slice(0,n).map(lyhi).join(', ')+(x.puudu.length>n?' …':'');
const paevadSonumis=x=>puuduLoend(x)+(x.puudu.length>6?'':'.');
const meelde=x=>{const l=new URL('index.html',location.href).href.split('#')[0]+'#m='+x.voti;
  return x.keel==='en'?`Hello! These days are not filled in in the RGK app: ${paevadSonumis(x)} Please fill them in today: ${l}`:x.keel==='ru'?`Здравствуйте! В приложении RGK не записаны эти дни: ${paevadSonumis(x)} Запишите их, пожалуйста, сегодня: ${l}`:`Tere! RGK äpis on need päevad kirja panemata: ${paevadSonumis(x)} Palun pane need täna kirja: ${l}`};
// Valmis sõnumid tähtaegade kohta mehe keeles. Kas leping pikeneb või lõpeb, otsustab Raigo.
const TAHT={
  edasi:{et:p=>`Tere! Sinu tööleping lõpeb ${p}. Soovime sinuga edasi töötada ja lepingut pikendada. Kas oled nõus?`,ru:p=>`Здравствуйте! Ваш трудовой договор заканчивается ${p}. Мы хотим продолжить с вами работу и продлить договор. Вы согласны?`,en:p=>`Hello! Your employment contract ends on ${p}. We would like to keep working with you and extend it. Do you agree?`},
  lopeb:{et:p=>`Tere! Sinu tööleping lõpeb ${p} ja see on viimane tööpäev. Palun pane kõik tunnid äppi kirja. Aitäh töö eest!`,ru:p=>`Здравствуйте! Ваш трудовой договор заканчивается ${p}, это последний рабочий день. Запишите, пожалуйста, все часы в приложение. Спасибо за работу!`,en:p=>`Hello! Your employment contract ends on ${p} and that is your last working day. Please fill in all your hours in the app. Thank you for your work!`},
  tervis:{et:p=>`Tere! Sinu tervisekontroll tuleb teha hiljemalt ${p}. Mis päeval sulle sobib?`,ru:p=>`Здравствуйте! Вам нужно пройти медосмотр не позднее ${p}. Какой день вам подходит?`,en:p=>`Hello! Your health check must be done by ${p}. Which day suits you?`},
  paber:{et:(p,n)=>`Tere! Sinu dokument „${n}“ kehtib kuni ${p}. Kui sul on juba uus, saada palun sellest foto.`,ru:(p,n)=>`Здравствуйте! Ваш документ «${n}» действует до ${p}. Если у вас уже есть новый, пришлите, пожалуйста, фото.`,en:(p,n)=>`Hello! Your document “${n}” is valid until ${p}. If you already have a new one, please send a photo of it.`}};
const tahtLingid=(x,t,p)=>!x.tel?[]:(t==='töölepingu lõpp'?p<tana()?[]:[['edasi','Küsi, kas ta jätkab'],['lopeb','Kirjuta, et leping lõpeb']]:[[t==='tervisekontroll'?'tervis':'paber','Kirjuta mehele']]).map(([k,n])=>[n,wa(x,TAHT[k][x.keel]?.(kp(p),t)||TAHT[k].et(kp(p),t))]);
const wa=(x,s)=>`https://wa.me/${waNr(x.tel)}?text=${encodeURIComponent(s)}`;
// Tähtajad: [mis, kuupäev]
const tahtajad=x=>[['töölepingu lõpp',x.leping],['tervisekontroll',x.tervis],...(x.paberid||[]).map(k=>[k.nimi,k.kuni])].filter(k=>k[1]).sort((a,b)=>a[1]<b[1]?-1:1);
const klass=p=>p<=pluss(tana(),30)?' class="hoia"':'';
function tahtajaOsa(x){const summ=x.tooaeg==='summeeritud';
  if(tahtVorm===x.id){const r=[...(x.paberid||[]),{},{}].slice(0,6),v=(i,n,w)=>`<div class="f"><label class="lab" for="${i}">${n}</label><input id="${i}" type="date" value="${esc(w)}"></div>`;
    return `<form data-tahtajad="${x.id}" novalidate><h3>Tähtajad</h3>${v('t-leping','Tööleping lõpeb (tähtajatu puhul jäta tühjaks)',x.leping)}${v('t-tervis','Järgmine tervisekontroll',x.tervis)}<div class="f"><label class="lab" for="t-tooaeg">Tööaeg lepingus</label><select id="t-tooaeg"><option value="tavaline">Tavaline, nädalas 48 h järjest vaba</option><option value="summeeritud"${summ?' selected':''}>Summeeritud, nädalas 36 h järjest vaba</option></select></div>
<p class="lab">Tunnistused, load ja kaardid</p>${r.map((k,i)=>`<div class="paber"><input type="text" id="t-n${i}" maxlength="60" value="${esc(k.nimi)}" placeholder="Nimetus" aria-label="Nimetus ${i+1}" autocomplete="off"><input type="date" id="t-k${i}" value="${esc(k.kuni)}" aria-label="Kehtib kuni ${i+1}"></div>`).join('')}
<p class="err">${esc(teade[x.id])}</p><button class="btn pea" type="submit">Salvesta tähtajad</button><button class="btn" type="button" data-t="tahtei">Jäta tegemata</button></form>`}
  const r=tahtajad(x);
  return `<h3>Tähtajad</h3>${r.length?`<table class="tab">${r.map(([n,p])=>`<tr><td>${esc(n[0].toUpperCase()+n.slice(1))}</td><td${klass(p)}>${kp(p)}</td></tr>`).join('')}</table>`:'<p class="a">Ühtegi kuupäeva ei ole kirjas.</p>'}<p class="a">Tööaeg: ${summ?'summeeritud':'tavaline'}</p><div class="nupud"><button type="button" class="link" data-t="tahtajad" data-id="${x.id}">${r.length?'Muuda tähtaegu':'Lisa tähtajad'}</button></div>`}
const SAMMUD=[['Andmed saadetud','Mees saatis lepingu andmed'],['Leping','Tööleping allkirjas',1],['Kaart','Töötajakaart olemas',1],['TÖR','TÖR-i kanne tehtud',1],['Info avatud','Aadress ja kontakt mehele avatud',1],['Juhised loetud','Mees luges juhised'],['Juhendamine','Ohutusjuhendamine objektil']];
function pakett(x){
  let k=x.pakett;const v=(i,n,w,t='text')=>`<div class="f"><label class="lab" for="p-${i}">${n}</label><input id="p-${i}" type="${t}" value="${esc(w)}" autocomplete="off" maxlength="160"></div>`;
  if(vorm===x.id){const uus=uusObjekt;if(uus)k={...k,Algus:'',Klient:'',Aadress:'',Kogunemine:'',Kontakt:''};const a=[...new Set([...AMETID,...(k?.Amet?[k.Amet]:[])])];
    return `<form data-pakett="${x.id}" novalidate><h3>${uus?'Uus objekt':'Tööle asumise pakett'}</h3>${v('algus','Esimene tööpäev',k?.Algus||'','date')}${v('kell','Kell',k?.Kell||'08:00','time')}<div class="f"><label class="lab" for="p-amet">Töö</label><select id="p-amet"><option value="">Vali</option>${a.map(y=>`<option${y===k?.Amet?' selected':''}>${esc(y)}</option>`).join('')}</select></div>
<div class="f"><label class="lab" for="p-too">Kelle töö</label><select id="p-too"><option value="">Vali</option><option value="rent"${k?.['Kelle töö']==='rent'?' selected':''}>Renditöö, meest juhib klient</option><option value="oma"${k?.['Kelle töö']==='oma'?' selected':''}>Meie enda töö</option></select></div>
${v('klient','Klient',k?.Klient||(uus?'':x.klient))}${v('aadress','Objekti aadress',k?.Aadress||'')}${v('koht','Kogunemiskoht, kui ei ole objekt',k?.Kogunemine||'')}${v('kontakt','Kontakt objektil',k?.Kontakt||'')}
<button class="btn pea" type="submit">Salvesta pakett</button><button class="btn" type="button" data-t="tyhista" data-id="${x.id}">Jäta tegemata</button></form>`}
  if(!k||!k.Algus)return `<button type="button" class="btn" data-t="vorm" data-id="${x.id}">Tee tööle asumise pakett</button>`;
  return `<h3>Tööle asumine ${kp(k.Algus)}</h3><p class="a">${esc([k.Amet,k.Klient,k.Aadress].filter(Boolean).join(', '))}</p><table class="tab">${SAMMUD.map(([s,n,oma])=>{const t=k[s];
    return `<tr><td>${t?'✓ ':''}${n}${t&&t!=='Jah'?`<br><small class="a">${kp(t)}${s==='Juhendamine'?', '+esc(k.Juhendas):''}</small>`:''}</td><td>${oma?`<button type="button" class="link" data-t="samm" data-id="${x.id}" data-s="${s}" data-v="${t?'':1}">${t?'Võta tagasi':s==='Info avatud'?'Ava mehele':'Tehtud'}</button>`:t?'':'ootab meest'}</td></tr>`}).join('')}</table><div class="nupud"><button type="button" class="link" data-t="vorm" data-id="${x.id}">Muuda paketti</button><button type="button" class="link" data-t="uusobjekt" data-id="${x.id}">Läheb uuele objektile</button></div>`}
// Oskused: ise öeldud, Raigo kontrollitud või paberiga tõestatud. Oskustööd näeb mees alates kontrollitud astmest.
const ASTMED={ise:'ise öeldud',kontrollitud:'kontrollitud',toestatud:'tõestatud'};let oskVorm=null,ampsVorm=null;
function oskusteOsa(x){const o=x.oskused||[],V=(n,i,w)=>`<select id="${n}${i}" aria-label="${n==='o-a'?'Amet':'Aste'} ${i+1}">${n==='o-a'?'<option value="">Amet</option>'+[...new Set([...AMETID,...(w?[w]:[])])].map(a=>`<option${a===w?' selected':''}>${esc(a)}</option>`).join(''):Object.entries(ASTMED).map(([k,t])=>`<option value="${k}"${k===(w||'ise')?' selected':''}>${t}</option>`).join('')}</select>`;
  if(oskVorm===x.id)return `<form data-oskused="${x.id}" novalidate><h3>Oskused ja tööampsud</h3>${[...o,{},{}].slice(0,12).map((k,i)=>`<div class="paber">${V('o-a',i,k.amet)}${V('o-s',i,k.aste)}</div>`).join('')}<div class="chips" style="margin:12px 0"><label><input type="checkbox" id="o-sees"${x.pakkumised?' checked':''}><span>Näeb äpis tööampse</span></label></div><p class="err">${esc(teade[x.id])}</p><button class="btn pea" type="submit">Salvesta</button><button class="btn" type="button" data-t="oskei">Jäta tegemata</button></form>`;
  return `<h3>Oskused</h3><p class="a">${o.length?esc(o.map(k=>`${k.amet} (${ASTMED[k.aste]})`).join(', ')):'Ühtegi oskust ei ole kirjas.'} ${x.pakkumised?'Näeb äpis tööampse.':'Tööampse ei näe.'}</p><div class="nupud"><button type="button" class="link" data-t="osk" data-id="${x.id}">Muuda oskusi ja tööampse</button></div>`}
const euro=s=>Number(String(s).replace(',','.')),AOLEK={mustand:'mustand, mehed ei näe',avatud:'avatud',tais:'mehed olemas',tyhistatud:'tühistatud'};
// Mis RGK-le tunnis jääb: tööandja sotsiaalmaks 33% ja töötuskindlustus 0,8% (2027) on maha arvatud.
const jaab=(t,h)=>{const n=euro(h)-euro(t)*1.338;return t&&h&&Number.isFinite(n)?`<span${n<=0?' class="hoia"':''}>RGK-le jääb pärast tööandja makse ${arv(n)} €/h</span> (puhkusetasu, transport ja majutus on arvestamata)`:''};
function ampsKaart(a){const V=a.vastused,s=V.filter(v=>v.vastus==='soovin'),val=V.filter(v=>v.valitud),k=a.kood,N=(t,n,v='')=>`<button type="button" class="link" data-t="${t}" data-id="${k}" data-v="${v}">${n}</button>`,elus=!a.moodas&&['avatud','tais'].includes(a.olek);
  return `<div class="kirje" data-amps="${k}" style="display:block"><p class="y"><span>${esc(a.amet)}, ${a.mitu}</span><span>${a.moodas?'läbi':AOLEK[a.olek]}</span></p><p>${esc(a.klient)}, ${esc(a.piirkond)}</p><p>${kp(a.algus)}${a.lopp&&a.lopp!==a.algus?' kuni '+kp(a.lopp):''}${a.kell?', kell '+esc(a.kell):''}</p>
<p class="a">Mehele ${esc(a.tasu)} €/h bruto${a.hind?`, klient maksab ${esc(a.hind)} €/h. ${jaab(a.tasu,a.hind)}.`:''}</p><p class="a">Sobivaid mehi, kes näevad: ${a.sobivaid}. Soovijaid ${s.length}, valitud ${val.length} / ${a.mitu}.</p>
${V.map(v=>{const m=D.mehed.find(y=>y.id===v.id),o=(m?.oskused||[]).find(y=>y.amet===a.amet);return m?`<div class="y" style="justify-content:space-between"><span>${v.valitud?'✓ ':''}${esc(m.nimi)}${v.vastus==='eisaa'?' <small class="a">ei saa</small>':` <small class="a">${o?ASTMED[o.aste]:'oskus märkimata'}</small>`}</span>${elus&&(v.valitud||v.vastus==='soovin'&&a.olek==='avatud')?`<button type="button" class="link" data-t="ampsvali" data-id="${k}" data-m="${esc(v.id)}" data-v="${v.valitud?'':1}">${v.valitud?'Võta valik tagasi':'Vali tööle'}</button>`:''}</div>`:''}).join('')}
<p class="err">${esc(teade['a-'+k])}</p><div class="nupud">${a.moodas?'':a.olek==='mustand'?N('ampsolek','Näita meestele ja saada teade','avatud'):a.olek==='tyhistatud'?N('ampsolek','Ava uuesti','avatud'):kindel({id:k},'ampstyhista','Tühista töö','Valitud mehed saavad teate. Kas tühistan?')}${a.moodas||['mustand','tyhistatud'].includes(a.olek)?kindel({id:k},'ampskustuta','Kustuta','Kas kustutan?'):''}</div></div>`}
function joonistaTooampsud(){const A=[...(D.ampsud||[])].reverse(),uusi=A.reduce((n,a)=>n+(a.olek==='avatud'&&!a.moodas?a.vastused.filter(v=>v.vastus==='soovin'&&!v.valitud).length:0),0);
  $('ampsud-nimi').textContent='Tööampsud (proov)'+(uusi?`, soovijaid ${uusi}`:'');if(ampsVorm&&$('ampsuvorm')&&!teade.amps)return;
  const f=ampsVorm||{},v=(i,n,t='text',x='')=>`<div class="f"><label class="lab" for="a-${i}">${n}</label><input id="a-${i}" type="${t}" value="${esc(f[i]||'')}" autocomplete="off" ${x}></div>`;
  $('ampsud').innerHTML=(ampsVorm?`<form id="ampsuvorm" novalidate><h3>Uus tööamps</h3>${v('klient','Klient','text','maxlength="80"')}<div class="f"><label class="lab" for="a-amet">Töö</label><select id="a-amet"><option value="">Vali</option>${AMETID.map(y=>`<option${y===f.amet?' selected':''}>${y}</option>`).join('')}</select></div>${v('mitu','Mitu töölist','text','inputmode="numeric" maxlength="2"')}${v('piirkond','Piirkond, mida mees enne näeb','text','maxlength="80" placeholder="Tallinn, Lasnamäe"')}${v('aadress','Täpne aadress, seda näeb ainult valitud mees','text','maxlength="160"')}${v('algus','Esimene päev','date')}${v('lopp','Viimane päev (ühe päeva puhul jäta tühjaks)','date')}${v('kell','Kell','time')}${v('tasu','Mehe tasu, €/h bruto','text','inputmode="decimal" maxlength="6"')}${v('hind','Kliendi hind, €/h (näed ainult sina)','text','inputmode="decimal" maxlength="6"')}<p class="a" id="a-jaab" aria-live="polite">${jaab(f.tasu,f.hind)}</p><p class="err" role="alert">${esc(teade.amps)}</p><button class="btn pea" type="submit">Salvesta mustand</button><button class="btn" type="button" data-t="ampsei">Jäta tegemata</button></form>`
    :`<div class="nupud"><button type="button" class="link" data-t="ampsuus">Lisa tööamps</button><button type="button" class="link" data-t="ampsnaidis">Täida näidisega</button></div>`)+(A.map(ampsKaart).join('')||'<p class="a">Ühtegi tööampsu ei ole.</p>')}
const summa=x=>x.tunnid.filter(k=>k.liik==='too').reduce((s,k)=>s+k.h,0);
// Pooleli kuu kinnitamine lukustaks ka ülejäänud päevad, seepärast küsitakse üle.
const kinnitaNupp=(t,id,n)=>kusi===t+id?`<span>${kuu>=tana().slice(0,7)?'Kuu ei ole veel läbi. ':''}Pärast ei saa mees selle kuu tunde muuta. Kas kinnitan?</span><button type="button" class="link" data-t="${t}" data-id="${esc(id)}" data-v="1">Jah</button><button type="button" class="link" data-t="ei">Ei</button>`:`<button type="button" class="link" data-t="kysi" data-m="${t}" data-id="${esc(id)}">${n}</button>`;
// Mis vajab täna sinu tegutsemist: [mehe id, tekst, tähtis]
function tahele(T,L){const r=[],n=tana();
  for(const x of T){const k=x.pakett?.Algus?x.pakett:null;
    if(k&&k.Algus>=pluss(n,-14)&&k.Algus<=pluss(n,3)){const p=['Leping','TÖR','Info avatud'].filter(s=>!k[s]).map(s=>({Leping:'leping',TÖR:'TÖR','Info avatud':'aadress avamata'}[s]));if(p.length)r.push([x.id,`${x.nimi}: ${k.Algus>n?'alustab '+kp(k.Algus):'alustas '+kp(k.Algus)}, puudu ${p.join(', ')}`,1])}
    if(k&&k.Algus<n&&!k.Juhendamine)r.push([x.id,`${x.nimi}: ohutusjuhendamine kirja panemata`,1]);
    const q=x.puudu||[],a=x.aeg||{};if(q.length>1||q[0]<x.viimane)r.push([x.id,`${x.nimi}: ${q.length} ${q.length===1?'tööpäev':'tööpäeva tunde'} kirja panemata (${puuduLoend(x,4)})`,0,x.tel?[['Tuleta WhatsAppis meelde',wa(x,meelde(x))]]:[]]);
    for(const y of a.pikk||[])r.push([x.id,`${x.nimi}: ${lyhi(y.p)} on kirjas ${arv(y.h)} h. Üle 13 tunni päevas ei tohi, küsi, kas see on õige`,1]);
    if(a.jarjest)r.push([x.id,`${x.nimi}: nädala sees kuni ${lyhi(a.jarjest)} oli liiga vähe puhkust. ${a.puhkus===36?'Seitse päeva järjest tööl, summeeritud tööajaga':'Kuus tööpäeva, tavalise tööajaga'} peab nädalas olema vähemalt ${a.puhkus} tundi järjest vaba${a.puhkus===36?'':'. Kui tema lepingus on summeeritud tööaeg, märgi see tähtaegade alla'}`,1]);
    if(a.ette)r.push([x.id,`${x.nimi}: kuus päeva järjest tööl kuni ${lyhi(a.ette)}. Järgmine päev peab olema vaba`,1]);
    if(a.nadal)r.push([x.id,`${x.nimi}: keskmiselt ${arv(a.nadal)} h nädalas, seaduse piir on 48`,1]);
    for(const [t,p] of tahtajad(x))if(p<=pluss(n,30))r.push([x.id,`${x.nimi}: ${t} ${p<n?'oli':p===n?'on täna':'on'}${p===n?'':' '+kp(p)}${t==='töölepingu lõpp'&&p<n?'. Kui ta edasi töötab ja sa viie tööpäeva jooksul teisiti ei ütle, muutub leping tähtajatuks':''}`,p<=pluss(n,7)?1:0,tahtLingid(x,t,p)]);
    if(x.puudub&&x.puudub.r!=='vaba'&&x.puudub.p>=pluss(n,-3))r.push([x.id,`${x.nimi}: ${POHJUS[x.puudub.r]} ${kp(x.puudub.p)}${x.puudub.m?', '+luhike(x.puudub.m):''}`,x.puudub.r==='haige'&&x.puudub.p===n?1:0,x.tel?[['Helista mehele','tel:'+tel(x.tel)]]:[]])}
  for(const x of L)if(x.puudu?.length&&x.lopp)r.push([x.id,`${x.nimi}: lõpetas ${kp(x.lopp)}, kirja panemata ${puuduLoend(x,4)}. Lisada saab kuni ${kp(pluss(x.lopp,7))}`,1,x.tel?[['Tuleta WhatsAppis meelde',wa(x,meelde(x))]]:[]]);
  for(const x of L)if(x.lopp&&x.viimane>x.lopp&&!x.torLopp)r.push([x.id,`${x.nimi}: mees kirjutas tunde kuni ${kp(x.viimane)}, aga viimaseks tööpäevaks on märgitud ${kp(x.lopp)}. Kontrolli, kumb on õige`,1]);
  for(const k of D.eelmine||[])if(k.vastus!=='viga')r.push(['k:'+k.kuu+(k.klient||'Klient märkimata'),`${k.klient||'Klient märkimata'}, ${KUUD[k.kuu.slice(5)-1].toLowerCase()}: tunnid on kinnitamata, ${!k.klient?'mehe juures puudub klient':k.vastus?'pärast kliendi kinnitust lisati tunde':k.link?'klient ei ole lingile veel vastanud':'saada kliendile link'}`,1]);
  for(const x of L)if(x.lopp&&!x.torLopp)r.push([x.id,`${x.nimi}: tee TÖR-i lõppkanne hiljemalt ${kp(pluss(x.lopp,10))}`,1]);
  for(const k of D.kinnitused)if(k.vastus==='viga')r.push(['k:'+k.kuu+k.klient,`${k.klient}, ${KUUD[k.kuu.slice(5)-1].toLowerCase()}: klient ei kinnitanud, ${luhike(k.markus)}`,1]);else if(k.vastus==='kinnitatud'&&!k.arve)r.push(['k:'+k.kuu+k.klient,`${k.klient}, ${KUUD[k.kuu.slice(5)-1].toLowerCase()}: tunnid kinnitatud, arve tegemata`,1]);
  return r.sort((a,b)=>(b[2]||0)-(a[2]||0))}
function kliendid(koos){const K={};for(const x of koos)for(const t of x.tunnid)if(t.liik==='too'){const k=t.klient||'Klient märkimata';((K[k]??={})[x.id]??={nimi:x.nimi,read:[]}).read.push(t)}return K}
const kliendiTekst=(n,M)=>{const [a,k]=kuu.split('-'),h=r=>r.reduce((s,t)=>s+t.h,0),v=Object.values(M);
  return [`${n}, ${KUUD[k-1].toLowerCase()} ${a}`,'',...v.flatMap(m=>[`${m.nimi}, kokku ${arv(h(m.read))} h`,...[...m.read].sort((a,b)=>a.p<b.p?-1:1).map(t=>`${kp(t.p)}  ${t.o}  ${arv(t.h)} h, ${t.l==='sees'?'lõuna sees':'lõuna maha arvatud'}`),'']),`Kõik kokku ${arv(v.reduce((s,m)=>s+h(m.read),0))} h`].join('\n')};
const kinnitus=n=>D.kinnitused.find(k=>k.klient===n&&k.kuu===kuu);
const kliendiSonum=k=>`Tere! Palun vaadake üle ja kinnitage meie meeste ${OMASTAV[k.kuu.slice(5)-1]} töötunnid: ${new URL('klient.html',location.href).href.split('#')[0]}#k=${k.voti}`;
const pv=a=>kp(a)+' kell '+a.slice(11);
// Arve alus kliendi kinnitatud tundidest. Hinda äpis ei ole.
const alused={};
function arveOsa(n,k){const a=alused[k.kuu+n];return (a?`${a.rge?'<p class="hoia">Andmebaasis on see klient samal kuul RGE objekt. Nende tundide arve teeb RGE, mitte RGK.</p>':a.rge===null?'<p class="hoia">Andmebaas ei ole kättesaadav. Kontrolli ise, et see ei ole RGE töö.</p>':''}<pre class="tekst" id="alus-${esc(n)}" style="margin:6px 0">${esc(a.tekst)}</pre><button type="button" class="link" data-t="kopeerialus" data-id="${esc(n)}">Kopeeri arve alus</button>`:`<button type="button" class="btn" data-t="alus" data-id="${esc(n)}">Näita arve alust</button>`)+(k.arve?`<p class="ok">✓ Arve tehtud ${kp(k.arve)}</p><button type="button" class="link" data-t="arvetehtud" data-id="${esc(n)}" data-v="">Võta arve märge tagasi</button>`:a?`<button type="button" class="link" data-t="arvetehtud" data-id="${esc(n)}" data-v="1">Arve tehtud</button>`:'')}
function kliendiKinnitus(n,koikKinni){const k=kinnitus(n);
  if(k?.vastus==='kinnitatud')return `<p class="ok">✓ ${esc(k.vastas)} kinnitas ${pv(k.aeg)}</p>${k.soov?`<p><b>Klient soovib:</b> ${esc(k.soov)}</p>`:''}`+arveOsa(n,k);
  if(!k)return koikKinni||n==='Klient märkimata'?'':kusi==='link'+n?`<div class="nupud"><span>Kuu ei ole veel läbi, hiljem lisatud päevi klient enam ei kinnita. Kas teen lingi?</span><button type="button" class="link" data-t="link" data-id="${esc(n)}">Jah</button><button type="button" class="link" data-t="ei">Ei</button></div>`:`<button type="button" class="link" data-t="${kuu>=tana().slice(0,7)?'kysi':'link'}" data-m="link" data-id="${esc(n)}">Tee link kliendile kinnitamiseks</button>`;
  return `<p${k.vastus==='viga'?' class="hoia"':' class="a"'}>${k.vastus==='viga'?`${esc(k.vastas)} ei kinnitanud (${pv(k.aeg)}): ${esc(k.markus)}${D.mehed.some(x=>x.tunnid.some(t=>t.klient===n&&t.juht?.aeg>=k.aeg))?' Parandasid pärast seda tunde. Saada link uuesti, siis klient saab kinnitada.':''}`:k.avatud?`Klient avas lingi ${pv(k.avatud)}, kinnitust veel ei ole`:'Link on valmis, klient ei ole seda veel avanud'}</p><div class="nupud"><button type="button" class="link" data-t="saadalink" data-id="${esc(n)}">Saada link</button><button type="button" class="link" data-t="linktagasi" data-id="${esc(n)}">Tühista link</button></div>`}
const paevi=x=>new Set(x.tunnid.filter(k=>k.liik==='too').map(k=>k.p)).size;
// Läbi saanud kuu: korras meeste tunnid kinnitatakse ühe nupuga. Kellel on midagi vaadata, jääb nimeliselt välja.
function korrasMehed(koos){const V=[],J=[];if(kuu>=tana().slice(0,7))return {V,J};
  const n=new Date(...kuu.split('-').map(Number),0).getDate(),paevad=[...Array(n)].map((_,i)=>`${kuu}-${String(i+1).padStart(2,'0')}`);
  // Arvutatakse kuu tundidest endist: serveri hoiatused näevad ainult viimaseid nädalaid.
  for(const x of koos){if(!x.tunnid.some(t=>!t.kinni))continue;const P={},on=new Set(x.tunnid.map(t=>t.p));for(const t of x.tunnid)if(t.liik==='too')P[t.p]=(P[t.p]||0)+t.h;
    const algus=[x.pakett?.Algus,[...on].sort()[0]].filter(Boolean).sort()[0],q=paevad.filter(p=>p>=algus&&(!x.lopp||x.roll!=='lopetanud'||p<=x.lopp)&&!RGK.vaba(p)&&!on.has(p)).length,piir=x.tooaeg==='summeeritud'?7:6,
      K=[...new Set(x.tunnid.filter(t=>t.liik==='too').map(t=>t.klient))],vastus=K.map(k=>k&&kinnitus(k)).filter(Boolean),
      miks=q?`${q} ${q===1?'päev':'päeva'} kirja panemata`:Object.values(P).some(h=>h>13)?'üle 13 tunni päevas':paevad.some((_,i)=>paevad.slice(i,i+7).filter(p=>P[p]).length>=piir)?'liiga vähe puhkust':x.aeg?.nadal?'üle 48 tunni nädalas':K.includes('')||K.includes(undefined)?'klient märkimata':vastus.some(k=>k.vastus==='viga')?'klient ütles, et tunnid on valed':vastus.some(k=>!k.vastus)?'klient ei ole veel vastanud':'';
    miks?J.push([x,miks]):V.push(x)}return {V,J}}
function joonistaKorras(koos){const {V,J}=korrasMehed(koos),h=V.reduce((s,x)=>s+x.tunnid.reduce((z,t)=>z+(t.liik==='too'?t.h:0),0),0),n=V.length;
  $('korras').innerHTML=n<2?'':`<div class="kast"><p style="margin:0"><b>${n} meest on korras</b>, kokku ${arv(h)} h</p>${J.length?`<p class="a">Vaata enne üle: ${J.map(([x,m])=>esc(x.nimi)+' ('+m+')').join(', ')}</p>`:''}${kusi==='korras'?`<p>Kinnitan: ${V.map(x=>esc(x.nimi)).join(', ')}. Pärast ei saa mehed selle kuu tunde muuta.</p><div class="paar"><button type="button" class="btn pea" data-t="korras" data-id="">Jah, kinnita</button><button type="button" class="btn" data-t="ei">Ei</button></div>`:`<button type="button" class="btn" data-t="kysi" data-m="korras" data-id="">Kinnita ${n} mehe tunnid</button>`}</div>`}
function kindel(x,mis,nupp,kysi){return kusi===mis+x.id?`<span>${kysi}</span><button type="button" class="link" data-t="${mis}" data-id="${x.id}">Jah</button><button type="button" class="link" data-t="ei">Ei</button>`:`<button type="button" class="link" data-t="kysi" data-m="${mis}" data-id="${x.id}">${nupp}</button>`}
// TÖR-i tähtaeg loetakse viimasest tööpäevast, seepärast küsitakse kuupäev üle.
const lopetaOsa=x=>kusi!=='lopeta'+x.id?kindel(x,'lopeta','Töö lõppes',''):`<div style="width:100%"><label class="lab" for="lopp-${x.id}">Mis oli viimane tööpäev?</label><input type="date" id="lopp-${x.id}" max="${tana()}" value="${(x.puudu||[]).some(p=>p>(x.viimane||''))?'':x.viimane||tana()}"><p class="err" id="e-lopp-${x.id}" role="alert"></p>${x.puudu?.length?`<p class="hoia">Kirja panemata: ${puuduLoend(x)}. Mees saab need ise lisada 7 päeva jooksul pärast viimast tööpäeva.</p>`:'<p class="a">Mees saab puuduvaid tunde lisada 7 päeva jooksul pärast viimast tööpäeva.</p>'}<div class="nupud"><button type="button" class="link" data-t="lopeta" data-id="${x.id}">Jah, töö lõppes</button><button type="button" class="link" data-t="ei">Ei</button></div></div>`;
// Raigo parandab mehe tunde. par: {id: mees, rida: kirje või 'uus', louna: lõuna mahavõtmise küsimus lahti}.
const uusId=()=>Date.now().toString(36)+'-'+[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('');
const paevaTekst=t=>t.liik==='too'?`${t.o}, ${arv(t.h)} h, lõuna ${t.l==='sees'?'sees':'maha'}`:POHJUS[t.r]||'';
const juhiTekst=t=>!t.juht?'':t.juht.oli?`Parandasid ${kp(t.juht.aeg).slice(0,5)}, enne oli: ${t.juht.oli.p!==t.p?kp(t.juht.oli.p).slice(0,5)+' ':''}${paevaTekst(t.juht.oli)}`:`Lisasid ${kp(t.juht.aeg).slice(0,5)}`;
function tunniVorm(x,t){const v=[...x.tunnid].filter(k=>k.liik==='too').sort((a,b)=>a.p<b.p?-1:1).at(-1),u=!t,o=t?.o||v?.o||x.pakett?.Aadress||'',on=new Set(x.tunnid.map(k=>k.p)),p=t?.p||(x.puudu||[]).filter(q=>q.startsWith(kuu)&&!on.has(q))[0]||(kuu===tana().slice(0,7)?tana():kuu+'-01'),l=t?.l||v?.l||'maha',op=(w,n,s)=>`<option value="${w}"${s?' selected':''}>${n}</option>`;
  return `<form data-tund="${x.id}" data-kirje="${t?esc(t.id):par.uusId}" data-muudetud="${esc(t?.muudetud)}" data-uus="${u?1:''}" novalidate><h3>${u?'Lisa päev':'Paranda päeva'}</h3>
<div class="f"><label class="lab" for="h-p">Kuupäev</label><input type="date" id="h-p" max="${tana()}" value="${p}"></div>
<div class="f"><label class="lab" for="h-liik">Mis päev see oli?</label><select id="h-liik">${op('too','Tööl',!t||t.liik==='too')}${Object.entries(POHJUS).map(([w,n])=>op(w,'Ei olnud tööl: '+n,t?.r===w)).join('')}</select></div>
<div class="toos"><div class="f"><label class="lab" for="h-o">Objekt</label><input id="h-o" type="text" maxlength="80" autocomplete="off" value="${esc(o)}"></div>
<div class="f"><label class="lab" for="h-h">Tunnid, mis lähevad arvesse</label><input id="h-h" type="text" inputmode="decimal" maxlength="5" autocomplete="off" value="${t?.liik==='too'?arv(t.h):v?arv(v.h):8}"></div>
<div class="f"><label class="lab" for="h-l">Lõuna</label><select id="h-l">${op('sees','Lõuna on tundide sees',l==='sees')}${op('maha','Lõuna on maha võetud',l==='maha')}</select></div></div>
<p class="err" role="alert">${esc(teade[x.id])}</p><button class="btn pea" type="submit">Salvesta</button><div class="nupud">${u?'':kusi==='tundkustuta'+t.id?`<span>Kas kustutan selle päeva?</span><button type="button" class="link" data-t="tundkustuta" data-id="${esc(t.id)}">Jah, kustuta</button>`:`<button type="button" class="link" data-t="kysi" data-m="tundkustuta" data-id="${esc(t.id)}">Kustuta päev</button>`}<button type="button" class="link" data-t="tundei" data-id="${x.id}">Katkesta</button></div></form>`}
// Lõuna võetakse maha üks kord päevas, pikemast kirjest. Kliendi kinnitatud päevi ei puutu.
function lounata(x,maha){const P={};for(const t of x.tunnid)if(t.liik==='too'&&t.l==='sees'&&!t.kl)(P[t.p]??=[]).push(t);
  return Object.entries(P).filter(([p])=>!x.tunnid.some(t=>t.p===p&&t.l==='maha')).flatMap(([,r])=>{const s=[...r].sort((a,b)=>b.h-a.h);return s[0].h<=maha?[]:s.map((t,i)=>({id:t.id,muudetud:t.muudetud,p:t.p,liik:'too',o:t.o,h:i?t.h:t.h-maha,l:'maha'}))})}
function lounaOsa(x){const n=new Set(lounata(x,.5).map(t=>t.p)).size;if(!n)return '';
  if(!par.louna)return `<button type="button" class="btn" data-t="louna" data-id="${x.id}">Võta lõuna maha, ${n} ${n===1?'päev':'päeva'}</button>`;
  const h=summa(x),nupp=m=>`<button type="button" class="btn" data-t="lounamaha" data-id="${x.id}" data-v="${m}">${arv(m)} h päevas, kokku jääb ${arv(h-new Set(lounata(x,m).map(t=>t.p)).size*m)} h</button>`;
  return `<div class="kast"><p style="margin:0 0 8px">Praegu on ${n} päeval lõuna tundide sees, kokku ${arv(h)} h. Kui pikk lõuna maha võtta?</p>${nupp(.5)}${nupp(1)}<button type="button" class="link" data-t="lounaei">Katkesta</button></div>`}
function mees(x){const pm=par?.id===x.id;
  const d=vahe(x.viimane),h=summa(x),kinni=x.tunnid.length&&x.tunnid.every(k=>k.kinni),k=x.pakett?.Algus?x.pakett:null,puudu=k?SAMMUD.filter(s=>!k[s[0]]).length:0,tuleb=k&&k.Algus>tana();
  const all=x.roll!=='tootaja'?(x.lopp?'lõpetas '+kp(x.lopp):''):tuleb?`alustab ${kp(k.Algus)}, ${puudu} sammu teha`:!x.viimane?'tunde pole veel kirjas':d>=2?`viimane kirje ${kp(x.viimane)}, ${d} tööpäeva puudu`:`viimane kirje ${kp(x.viimane)}`;
  const read=[...x.tunnid].sort((a,b)=>a.p<b.p?-1:1).map(t=>`<tr><td>${PAEV[np(t.p)]} ${kp(t.p).slice(0,5)} ${t.liik==='too'?esc(t.o)+(t.l==='sees'?', lõuna sees':', lõuna maha'):POHJUS[t.r]||''}${t.m?`<br><small class="a">${esc(t.m)}</small>`:''}${t.juht?`<br><small class="a">${esc(juhiTekst(t))}</small>`:''}</td><td>${t.liik==='too'?arv(t.h):0} h${pm?`<br><button type="button" class="link" data-t="tund" data-id="${esc(t.id)}" aria-label="Muuda ${kp(t.p)}">Muuda</button>`:''}</td></tr>${pm&&par.rida===t.id?`<tr><td colspan="2">${tunniVorm(x,t)}</td></tr>`:''}`).join('');
  return `<details class="mees" data-id="${x.id}"${lahti.has(x.id)?' open':''}><summary><span class="y"><span>${esc(x.nimi)}</span><span>${arv(h)} h</span></span><small${x.roll==='tootaja'&&!tuleb&&d>=2?' class="hoia"':''}>${[esc(x.klient),all,kinni?'kuu kinnitatud':''].filter(Boolean).join(' · ')}</small></summary>
<p class="err">${esc(teade[x.id])}</p>${read?`<table class="tab">${read}</table><p><b>Kokku ${arv(h)} h, tööpäevi ${paevi(x)}</b></p>`:'<p class="a">Selles kuus tunde ei ole.</p>'}
${!pm?`<button type="button" class="btn" data-t="paranda" data-id="${x.id}">Paranda tunde</button>`:`${par.rida==='uus'?tunniVorm(x):`${par.louna?'':`<button type="button" class="btn" data-t="tund" data-id="uus">Lisa päev</button>`}${lounaOsa(x)}`}<button type="button" class="link" data-t="parvalmis">Lõpeta parandamine</button>`}
<div class="nupud">${!x.tunnid.length?'':(x.tunnid.some(k=>k.kinni)?`<button type="button" class="link" data-t="kinnita" data-id="${x.id}" data-v="">Ava kuu uuesti</button>`:'')+(kinni?'':kinnitaNupp('kinnita',x.id,'Kinnita kuu tunnid'))}</div>
${x.roll==='tootaja'?pakett(x)+tahtajaOsa(x)+oskusteOsa(x):x.lopp?`<div class="nupud"><span>TÖR-i lõppkanne${x.torLopp?' tehtud '+kp(x.torLopp):' hiljemalt '+kp(pluss(x.lopp,10))}</span><button type="button" class="link" data-t="torlopp" data-id="${x.id}" data-v="${x.torLopp?'':1}">${x.torLopp?'Võta tagasi':'Tehtud'}</button></div>`:''}
<div class="nupud" style="margin-top:10px">${x.tel?`<a class="link" style="display:flex;align-items:center" target="_blank" rel="noopener" href="https://wa.me/${waNr(x.tel)}?text=${encodeURIComponent(sonum(x))}">Saada äpi link WhatsAppis</a>`:''}${x.roll==='tootaja'||x.lopp&&tana()<=pluss(x.lopp,7)?`<a class="link" style="display:flex;align-items:center" target="_blank" rel="noopener" href="index.html#e=${x.voti}">Kirjuta tunde tema eest</a>`:''}</div>
<details class="veel" data-id="veel-${x.id}"${lahti.has('veel-'+x.id)?' open':''}><summary>Veel</summary><div class="nupud"><button type="button" class="link" data-t="kopeeri" data-id="${x.id}">Kopeeri sõnum lingiga</button>
${x.roll==='tootaja'?lopetaOsa(x)+(!x.tunnid.length&&!x.viimane&&!x.pakett&&x.ankeet?`<button type="button" class="link" data-t="tagasi" data-id="${x.id}">Tagasi ankeetide alla</button>`:''):`<button type="button" class="link" data-t="toole" data-id="${x.id}">Võta uuesti tööle</button>`}${kindel(x,'voti','Tee uus link','Vana link lakkab töötamast. Kas teen uue?')}</div></details></details>`}
function kandidaat(x){const sama=D.mehed.filter(y=>y.id!==x.id&&y.tel&&y.tel.slice(-7)===x.tel.slice(-7)).map(y=>y.nimi+(y.roll==='tootaja'?' (tööl)':''));return `<details class="mees" data-id="${x.id}"${lahti.has(x.id)?' open':''}><summary><span class="y"><span>${esc(x.nimi)}</span><span>${kp(x.ankeet?.aeg||x.loodud)}</span></span><small>${esc(x.ankeet?.kokku)}</small>${sama.length?`<small class="hoia">Sama telefon on juba kirjas: ${esc(sama.join(', '))}</small>`:''}</summary>${KD?.apis[x.id]?baasist(KD.apis[x.id]):''}${x.ankeet&&!x.ankeet.hoida?'<p class="a">Mees ei lubanud andmeid alles hoida. Kui ta ei sobi, kustuta ankeet.</p>':''}<p class="err">${esc(teade[x.id])}</p><pre class="tekst" style="margin:0 0 6px">${esc(x.ankeet?.tekst)}</pre>
${x.tel?`<p>Telefon: <a href="tel:${esc(tel(x.tel))}">${esc(tel(x.tel))}</a></p>`:''}<button type="button" class="btn pea" data-t="toole" data-id="${x.id}">Võta tööle</button>${oskusteOsa(x)}<div class="nupud" style="margin-top:8px">${x.roll==='kandidaat'&&x.ankeet?.hoida?`<button type="button" class="link" data-t="reservi" data-id="${x.id}">Jäta reservi</button>`:''}${kindel(x,'kustuta','Kustuta ankeet','Andmed kaovad jäädavalt. Kas kustutan?')}</div></details>`}
// Kõik kandidaadid ühes nimekirjas: reservis olevad ankeedid ja Andmebaasi mehed, kes on vastanud. Laetakse alles nupust.
let KD=null,kandAmet='';
const RUHM={betoon:'Betoon',keevitus:'Keevitus',santehnika:'Santehnika','üldehitus':'Üldehitus','abitöö':'Abitöö',fassaad:'Fassaad',puit:'Puidutöö',elekter:'Elekter','müür':'Müüritöö',viimistlus:'Viimistlus',katus:'Katus',tootmine:'Tootmine ja ladu',metall:'Lukksepp'};
const baasist=a=>(a.hoiatus?`<p class="hoia">${esc(a.hoiatus)}</p>`:'')+(a.baas?`<p class="a">On ka Andmebaasis: ${esc([a.baas.amet,a.baas.aastad&&a.baas.aastad+' a kogemust',a.baas.kontakt&&'kontakt '+a.baas.kontakt].filter(Boolean).join(', '))}</p>`:'');
const ANKEET='https://karugrupp.ee/tooankeet.html',KUTSE={
  et:`Tere! Siin Raigo, RGK Karu Grupp. Palun täitke lühike tööankeet, siis saame pakkuda teile sobivat tööd: ${ANKEET}#et\nKui te ei soovi tööpakkumisi, vastake STOPP ja kustutame teid nimekirjast.`,
  ru:`Здравствуйте! Это Райго, RGK Karu Grupp. Заполните, пожалуйста, короткую анкету, и мы сможем предложить вам подходящую работу: ${ANKEET}#ru\nЕсли вы не хотите получать предложения о работе, ответьте СТОП, и мы удалим вас из базы.`,
  en:`Hello! This is Raigo from RGK Karu Grupp. Please fill in a short application so we can offer you suitable work: ${ANKEET}#en\nIf you do not want job offers, reply STOP and we will remove you from our list.`};
const meheKeel=k=>/eesti|\bet\b/i.test(k)?'et':/vene|ukraina|\bru\b/i.test(k)||!/ingl|\ben\b/i.test(k)?'ru':'en';
function baasiMees(m){const id='kb-'+m.id,k=meheKeel(m.keeled);return `<details class="mees" data-id="${id}"${lahti.has(id)?' open':''}><summary><span class="y"><span>${esc(m.nimi)}</span><span>${m.vaba?'vaba '+esc(m.vaba):''}</span></span><small>${esc([m.amet,m.aastad&&m.aastad+' a kogemust'].filter(Boolean).join(', '))}</small><small${m.aste===1?' class="ok"':''}>${m.aste===1?'Andmebaasist, nõus':'Andmebaasist, küsi üle'}</small></summary>
<p class="a">${esc([m.keeled,m.seis.toLowerCase(),m.kontakt&&'viimane kontakt '+m.kontakt].filter(Boolean).join(', '))}</p>${D.rgeOotel?'<p class="hoia">Ootel, kuni RGE objektid on läbi.</p></details>':`<p>Telefon: <a href="tel:${esc(tel(m.tel))}">${esc(tel(m.tel))}</a></p>
<div class="nupud">${m.wa?`<a class="link" target="_blank" rel="noopener" href="https://wa.me/${waNr(m.tel)}">Ava WhatsApp</a><a class="link" target="_blank" rel="noopener" href="https://wa.me/${waNr(m.tel)}?text=${encodeURIComponent(KUTSE[k])}">Palu ankeet täita (${{et:'eesti',ru:'vene',en:'inglise'}[k]} keeles)</a>`:'<span class="a">WhatsAppi ei ole või see on kontrollimata, helista.</span>'}</div></details>`}`}
function joonistaKand(Q){const viga=teade.kand?`<p class="err">${esc(teade.kand)}</p>`:'';
  if(!KD){$('kand').innerHTML=viga+'<button type="button" class="btn" data-t="kand">Näita kõiki kandidaate</button>';return}
  const R=[...Q.map(x=>({g:KD.apis[x.id]?.ruhmad||[],h:()=>kandidaat(x)})),...KD.mehed.map(m=>({g:m.ruhmad,h:()=>baasiMees(m)}))],n={};
  for(const x of R)for(const g of x.g)n[g]=(n[g]||0)+1;if(kandAmet&&!n[kandAmet])kandAmet='';
  const S=R.filter(x=>!kandAmet||x.g.includes(kandAmet));
  $('kand').innerHTML=`${viga}<h3>Reserv ja Andmebaas (${R.length})</h3>${KD.baas?'':'<p class="hoia">Andmebaas ei ole kättesaadav, siin on ainult äpi ankeedid.</p>'}<div class="f"><label class="lab" for="kand-amet">Amet</label><select id="kand-amet"><option value="">Kõik ametid</option>${Object.keys(RUHM).filter(g=>n[g]).map(g=>`<option value="${g}"${g===kandAmet?' selected':''}>${RUHM[g]} (${n[g]})</option>`).join('')}</select></div>${S.map(x=>x.h()).join('')}`}
// Vastuse ettevalmistus: firma taust, sobivad mehed ja kirja mustand. Hinda ei salvestata, see läheb ainult avanevasse kirja.
const abid={},vastused={},RGK_POST='rgkkarugrupp@gmail.com';
const rida=(s,halb)=>`<li${halb?' class="hoia"':''}>${s}</li>`;
// Internetikontroll: Claude'i leiud koos allikatega ja otsingud, mida Raigo saab ise ühe vajutusega avada.
const lingiga=s=>esc(s).replace(/https:\/\/[^\s<>"']+[^\s<>"'.,;:)]/g,u=>`<a href="${u}" target="_blank" rel="noopener">${u.slice(8).split('/')[0]}</a>`);
function internetiOsa(b,firma){const n=b.taust?.nimi||firma,s=encodeURIComponent,i=b.internet;
  return `<h3>Probleemid internetis</h3>${i?`<p class="a">Otsitud ${i.kp}</p>${i.read.length?`<ul class="taust">${i.read.map(x=>rida(lingiga(x),1)).join('')}</ul>`:'<p>Ei leidnud märke probleemidest. See ei tõesta, et kõik on korras.</p>'}`:'<p class="a">Claude ei ole veel otsinud. Tulemus tuleb siia tööpäeval umbes kolme tunniga.</p>'}
<div class="nupud">${/^\d{8}$/.test(b.regkood)?`<form method="post" action="https://www.ametlikudteadaanded.ee/avalik/otsing" target="_blank" data-valja><input type="hidden" name="do_search" value="1"><input type="hidden" name="o__search_term" value="${b.regkood}"><button type="submit" class="link">Ametlikud teadaanded</button></form>`:''}${n?`<a class="link" target="_blank" rel="noopener" href="https://www.riigiteataja.ee/et/otsing/kohtulahendid?otsisona=${s(n)}&amp;pealkirjast=true&amp;sisust=true&amp;sort=new-first&amp;kohtuTasand1=true&amp;kohtuTasand2=true&amp;kohtuTasand3=true&amp;kohtumenetluseLiik=-1">Kohtulahendid</a><a class="link" target="_blank" rel="noopener" href="https://www.google.com/search?q=${s('"'+n+'" (võlg OR maksmata OR palk OR kohus OR pankrot OR pettus OR petis)')}">Otsi Google’ist</a>`:''}</div>`}
function taustaOsa(b){const t=b.taust,r=[];
  if(!t)r.push(rida('Registrikoodi ei ole, taust on kontrollimata',1));
  else if(t.viga)r.push(rida(t.viga==='puudub'?`Registrikoodiga ${esc(t.kood)} firmat ei leitud`:'Äriregister ei vastanud, taust on kontrollimata',1));
  else{r.push(rida(`${esc(t.nimi)}, ${esc(t.seis.toLowerCase())}`,t.seis!=='Registrisse kantud'),
      rida(t.volgTeadmata?'Maksuvõlg kontrollimata':t.volg?esc(t.volg):'Maksuvõlga ei ole',t.volgTeadmata||t.volg),
      rida(t.puudu?`${t.puudu}. aasta aruanne on esitamata`:t.aruanne?`Viimane aruanne on ${t.aruanne}. aasta kohta`:'Aruandeid ei ole veel esitatud',t.puudu),
      rida(`Asutatud ${kp(t.asutatud)}${b.noor?', alla aasta vana':''}`,b.noor));
    if(t.tulud)r.push(rida(`Viimases aruandes tulud ${esc(t.tulud)} €${t.kasum?`, tulem ${esc(t.kasum)} €`:''}`))}
  for(const [tx,halb] of b.tuttav)r.push(rida(esc(tx),halb));
  return `<h3>Firma taust</h3><ul class="taust">${r.join('')}</ul><div class="nupud">${/^\d{8}$/.test(b.regkood)?`<a class="link" href="https://ariregister.rik.ee/est/company/${b.regkood}" target="_blank" rel="noopener">Vaata äriregistrist</a><button type="button" class="link" data-t="abi" data-id="${b.kord}" data-v="1">Kontrolli uuesti</button>`:'<a class="link" href="https://ariregister.rik.ee/est" target="_blank" rel="noopener">Otsi äriregistrist</a>'}</div>
${!t||t.viga?`<form data-regkood="${b.kord}" novalidate><label class="lab" for="rk-${b.kord}">Registrikood</label><input id="rk-${b.kord}" type="text" inputmode="numeric" maxlength="8" autocomplete="off" value="${esc(b.regkood)}"><button class="btn" type="submit" style="margin-top:6px">Kontrolli firmat</button></form>`:''}`}
const mehedOsa=b=>`<h3>Sobivad mehed</h3>${!b.mehed?'<p class="hoia">Andmebaas ei ole kättesaadav.</p>':!b.mehed.length?'<p class="a">Ametit ei õnnestunud päringust lugeda.</p>':b.mehed.map((a,i)=>{const k=a.mehed.filter(m=>m.aste===1).length,id=`sm-${b.kord}-${i}`;
  return a.tuntud?`<details class="veel" data-id="${id}"${lahti.has(id)?' open':''}><summary>${esc(a.nimi)}, vaja ${a.mitu}: kindlaid ${k}, küsida ${a.mehed.length-k}</summary>${a.mehed.map(m=>`<div class="kirje"><p><b>${esc(m.nimi)}</b>${m.aste===1?' <span class="ok">✓ nõus</span>':''}<br><small class="a">${esc([m.amet,m.aastad&&m.aastad+' a kogemust',m.keeled,m.vaba&&'vaba '+m.vaba,m.kontakt&&'kontakt '+m.kontakt].filter(Boolean).join(', '))}</small></p>${m.tel?`<a class="link" href="${m.wa?`https://wa.me/${waNr(m.tel)}`:`tel:${esc(tel(m.tel))}`}" target="_blank" rel="noopener">${m.wa?'WhatsApp':'Helista'}</a>`:''}</div>`).join('')}${D.rgeOotel?a.ootel?`<p class="a">RGE baasis on ${a.ootel} sobivat. Neid kutsume siis, kui RGE objektid on läbi.</p>`:'':`<p class="a">Lisaks on baasis ${a.muid} selle ala meest, kes ei ole veel vastanud.</p>`}</details>`:`<p class="a">${esc(a.nimi)}: seda ametit baasis eraldi ei ole.</p>`}).join('')}`;
const kiriTekst=(b,et)=>{const v=vastused[b.kord],k=et?b.kiriEt:b.kiri;return v.liik==='eiole'?k.eiole:k.pakkumine.replace(/\{hind(\d+)\}/g,(x,n)=>v.hinnad[n]||'[HIND]')};
const kirjaLink=(x,b)=>{const s=encodeURIComponent,t=kiriTekst(b);return /Android|iPhone|iPad/.test(navigator.userAgent)?`mailto:${s(x.epost).replace('%40','@')}?subject=${s(b.kiri.teema)}&body=${s(t.replace(/\n/g,'\r\n'))}`:`https://mail.google.com/mail/?authuser=${RGK_POST}&view=cm&fs=1&to=${s(x.epost)}&su=${s(b.kiri.teema)}&body=${s(t)}`};
const hindPuudu=b=>vastused[b.kord].liik!=='eiole'&&/\[HIND\]/.test(kiriTekst(b));
function kirjaOsa(x,b){if(!b.kiri)return '<h3>Kiri</h3><p class="a">Mustandit ei saanud teha, sest ametit ei õnnestunud lugeda.</p>';const v=vastused[b.kord];
  return `<h3>Kirja mustand</h3>${b.riskTekst?`<p class="hoia">${esc(b.riskTekst)}</p>`:''}
<div class="chips"><label><input type="radio" name="liik-${b.kord}" data-liik="${b.kord}" value="pakkumine"${v.liik==='pakkumine'?' checked':''}><span>Pakkumine</span></label><label><input type="radio" name="liik-${b.kord}" data-liik="${b.kord}" value="eiole"${v.liik==='eiole'?' checked':''}><span>Töölisi praegu ei ole</span></label></div>
${v.liik==='eiole'?'':b.ametid.map((a,i)=>`<div class="f"><label class="lab" for="h-${b.kord}-${i}">${esc(a.nimi)}, alates €/h</label><input id="h-${b.kord}-${i}" type="text" inputmode="decimal" maxlength="6" autocomplete="off" data-hind="${b.kord}" data-n="${i+1}" value="${esc(v.hinnad[i+1]||'')}"></div>`).join('')}
<pre class="tekst" id="kiri-${b.kord}">${esc(kiriTekst(b))}</pre>${b.kiriEt?`<details class="veel" data-id="et-${b.kord}"${lahti.has('et-'+b.kord)?' open':''}><summary>Eesti keeles</summary><pre class="tekst" id="kiriet-${b.kord}">${esc(kiriTekst(b,1))}</pre></details>`:''}
<p class="err" id="e-kiri-${b.kord}" role="alert"></p>${x.epost?`<a class="btn pea" style="text-align:center" data-t="avakiri" data-id="${b.kord}" id="ava-${b.kord}" target="_blank" rel="noopener" href="${esc(kirjaLink(x,b))}">Ava kiri Gmailis</a><p class="a">Vaata enne saatmist, et saatja on ${RGK_POST}.</p>`:'<p class="a">Klient e-posti ei jätnud. Kopeeri kiri ja saada see talle WhatsAppis.</p>'}<button type="button" class="link" data-t="kopeerikiri" data-id="${b.kord}">Kopeeri kiri</button>`}
// Kui klient jätkab samade meestega või lõpetab, ei ole pakkumist vaja.
const ilmaPakkumiseta=x=>x.kord.startsWith('jatk')&&!/ \d{1,2}; /.test(x.kokku);
function abiOsa(x){if(ilmaPakkumiseta(x))return '';const b=abid[x.kord];return b?taustaOsa(b)+internetiOsa(b,x.firma)+mehedOsa(b)+kirjaOsa(x,b):`<button type="button" class="btn" data-t="abi" data-id="${x.kord}">Valmista vastus ette</button>`}
function uuendaKiri(kord){const b=abid[kord],x=D.paringud.find(y=>y.kord===kord);$('kiri-'+kord).textContent=kiriTekst(b);if(b.kiriEt)$('kiriet-'+kord).textContent=kiriTekst(b,1);if($('ava-'+kord))$('ava-'+kord).href=kirjaLink(x,b);$('e-kiri-'+kord).textContent=''}
async function kysiAbi(kord,k={}){const r=await tee({a:'paringAbi',kord,...k},'p-'+kord);if(!r)return;abid[kord]=r.abi;vastused[kord]={hinnad:{},...vastused[kord],liik:vastused[kord]?.liik||r.abi.soovitus};joonista()}
function paring(x){return `<details class="mees" data-id="p-${x.kord}"${lahti.has('p-'+x.kord)?' open':''}><summary><span class="y"><span>${esc(x.firma||x.nimi)}</span><span>${kp(x.aeg)}</span></span><small>${esc(x.kokku)}</small>${x.firma?'':'<small class="hoia">Ettevõte puudub</small>'}</summary><p class="err">${esc(teade['p-'+x.kord])}</p><p class="a">Saadetud ${pv(x.aeg)}${x.vastatud?`, vastatud ${pv(x.vastatud)}`:''}</p>${x.firma?`<p>Ettevõte: <b>${esc(x.firma)}</b>${x.regkood?`<br>Registrikood: ${/^\d{8}$/.test(x.regkood)?`<a href="https://ariregister.rik.ee/est/company/${x.regkood}" target="_blank" rel="noopener">${x.regkood}, vaata äriregistrist</a>`:esc(x.regkood)}`:''}</p>`:''}<p>Kontakt: ${esc(x.nimi)}</p><pre class="tekst" style="margin:0 0 6px">${esc(x.tekst)}</pre>
${x.tel?`<p>Telefon: <a href="tel:${esc(tel(x.tel))}">${esc(tel(x.tel))}</a></p>`:''}${x.epost?`<p>E-post: <a href="mailto:${esc(encodeURIComponent(x.epost).replace('%40','@'))}">${esc(x.epost)}</a></p>`:''}
${abiOsa(x)}
${x.vastatud?'':`<button type="button" class="btn" style="margin-top:10px" data-t="vastatud" data-id="${x.kord}" data-v="1">Vastatud</button>`}<div class="nupud" style="margin-top:8px">${x.vastatud?`<button type="button" class="link" data-t="vastatud" data-id="${x.kord}" data-v="">Tagasi vastamata alla</button>`:''}${kindel({id:x.kord},'kustutaparing','Kustuta päring','Päring kaob jäädavalt. Kas kustutan?')}</div></details>`}
// Teavitus uue päringu kohta selles seadmes. Oma registreering, et meeste tunnimeeldetuletus jääks eraldi.
let minuAadress='';
const registreering=async()=>(await navigator.serviceWorker.getRegistrations()).find(r=>r.scope.endsWith('/juht.html'));
const saabTeavitada=()=>'PushManager' in window&&'serviceWorker' in navigator&&!!D?.push;
async function loeTeavitus(){if(!('PushManager' in window&&'serviceWorker' in navigator))return;try{minuAadress=(await (await registreering())?.pushManager.getSubscription())?.endpoint||'';if(Notification.permission!=='granted')minuAadress=''}catch{}joonista()}
function joonistaTeavitus(){const sees=!!minuAadress&&(D.teated||[]).includes(minuAadress);$('teavita').hidden=!saabTeavitada();
  $('teavita-tekst').textContent=sees?'Teavitus on selles seadmes sees.':'Kui klient saadab päringu, tuleb sulle kohe telefoni teade.';$('teavita-nupp').textContent=sees?'Lülita välja':'Teata mulle uuest päringust';$('teavita-nupp').className=sees?'link':'btn';$('teavita-nupp').dataset.sees=sees?1:''}
$('teavita-nupp').onclick=async()=>{const b=$('teavita-nupp'),sees=!!b.dataset.sees;b.disabled=true;$('e-teavita').textContent='';
  try{if(sees){const a=minuAadress;await (await (await registreering())?.pushManager.getSubscription())?.unsubscribe();minuAadress='';await tee({a:'juhiTeavitus',aadress:a})}
    else{if(await Notification.requestPermission()!=='granted')throw 0;
      const r=await navigator.serviceWorker.register('sw.js?juht',{scope:'juht.html'}),w=r.installing||r.waiting;
      if(!r.active)await new Promise((ok,ei)=>{setTimeout(ei,20000);w.addEventListener('statechange',()=>{if(w.state==='activated')ok();if(w.state==='redundant')ei()})});
      minuAadress=(await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob(D.push.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))})).endpoint;
      if(!await tee({a:'juhiTeavitus',aadress:minuAadress,sees:true}))throw 0}}
  catch{$('e-teavita').textContent='Ei õnnestunud. Luba telefonis selle lehe teavitused ja proovi uuesti.'}
  b.disabled=false};
navigator.serviceWorker?.addEventListener?.('message',e=>{if(e.data==='uuenda'&&!vorm&&!tahtVorm&&!oskVorm)tee({a:'koik'})});
// Soovitaja nime kirjutab kandidaat ise, seega on sama nimi eri kujul eraldi rühm.
function joonistaSoovitused(){const G={};for(const x of D.mehed){const n=x.ankeet?.soovitas?.trim();if(n)(G[n.toLowerCase().replace(/\s+/g,' ')]??={nimi:n,mehed:[]}).mehed.push(x)}
  const read=Object.values(G).sort((a,b)=>a.nimi.localeCompare(b.nimi,'et')),SEIS={kandidaat:'kandidaat',reserv:'reservis',tootaja:'tööl',lopetanud:'lõpetanud'};
  $('soovitused-kast').hidden=!read.length;$('soovitused').innerHTML=read.map(g=>`<div class="kirje" style="display:block"><p><b>${esc(g.nimi)}</b> soovitas:</p>${g.mehed.map(x=>`<p class="y"><span>${esc(x.nimi)}, ${SEIS[x.roll]}</span><span>${arv(x.kokku)} h</span></p>`).join('')}</div>`).join('')}
// Andmebaasis tööl, äpis puudu: lisamine teeb ainult isikliku lingi, mehele midagi ise ei lähe.
let BT;
function joonistaBaasTool(){$('baastool').innerHTML=`<p class="err">${esc(teade.baastool)}</p>`+(BT===undefined?'<button type="button" class="btn" data-t="baastool">Näita, kes on Andmebaasis tööl, aga äpis puudu</button>':BT===null?'<p class="hoia">Andmebaas ei ole kättesaadav.</p>':!BT.length?'<p class="a">Kõik Andmebaasis töötavad mehed on äpis.</p>':(D.rgeOotel?'<p class="hoia">Need mehed on RGE objektidel. Lisa nad siis, kui RGE objektid on läbi.</p>':'<p class="a">Lisamine teeb mehele isikliku lingi. Lingi saadad sina.</p>')+BT.map(m=>`<div class="kirje"><p><b>${esc(m.nimi)}</b><br><small class="a">${esc(m.klient)}${m.algus?', alates '+kp(m.algus):''}${m.tel?'':', telefon puudub'}</small></p>${D.rgeOotel?'':`<button type="button" class="link" data-t="baaslisa" data-id="${esc(m.id)}">Lisa äppi</button>`}</div>`).join(''))}
function joonista(){
  $('teade').hidden=!yldviga;$('teade-tekst').textContent=yldviga;if(!D)return;$('sisu').hidden=false;
  const pooleli=[...document.querySelectorAll('form[data-pakett],form[data-tahtajad],form[data-oskused],form[data-tund]')];
  const [a,k]=kuu.split('-'),R=r=>D.mehed.filter(x=>x.roll===r),T=R('tootaja').sort((x,y)=>x.nimi.localeCompare(y.nimi,'et')),K=R('kandidaat').sort((x,y)=>(x.ankeet?.aeg||'')<(y.ankeet?.aeg||'')?1:-1),L=R('lopetanud');
  const koos=[...T,...L.filter(x=>x.tunnid.length)],V=tahele(T,L),Q=R('reserv');
  $('tahele').hidden=!V.length&&!(D.ohud||[]).length;if((D.ohud||[]).length)$('sisu').prepend($('tahele'));$('tahele-read').innerHTML=(D.ohud||[]).slice().reverse().map(o=>{const x=D.mehed.find(y=>y.id===o.id);return `<div class="kirje hada" style="display:block"><p class="hoia">${o.liik==='onnetus'?'ÕNNETUS':'OHT OBJEKTIL'}: ${esc(o.nimi)}</p><p>${pv(o.aeg)}${o.objekt?', '+esc(o.objekt):''}</p>${o.tekst?`<p>${esc(o.tekst)}</p>`:''}<div class="nupud">${x?.tel?`<a class="link" href="tel:${esc(tel(x.tel))}">Helista mehele</a>`:''}<button type="button" class="link" data-t="nahtud" data-id="${esc(o.kood)}">Nähtud, võta maha</button></div></div>`}).join('')+V.map(([id,s,,w])=>`<div class="kirje" style="display:block"><button type="button" class="link" style="text-align:start;font-weight:500" data-t="mine" data-id="${esc(id)}">${esc(s)}</button>${(w||[]).map(([y,h])=>`<a class="link meelde"${h.startsWith('tel:')?'':' target="_blank" rel="noopener"'} href="${esc(h)}">${y}</a>`).join('')}</div>`).join('');
  const uued=(D.paringud||[]).filter(x=>!x.vastatud).reverse(),vanad=(D.paringud||[]).filter(x=>x.vastatud).reverse();
  $('paringud').innerHTML=uued.map(paring).join('')||'<p class="a">Vastamata päringuid ei ole.</p>';$('vastatud-kast').hidden=!vanad.length;$('vastatud-nimi').textContent=`Vastatud (${vanad.length})`;$('vastatud').innerHTML=vanad.map(paring).join('');joonistaTeavitus();
  $('otsi-kast').hidden=koos.length<8;
  const KL=kliendid(koos);$('kliendid-kast').hidden=!Object.keys(KL).length;
  $('kliendid').innerHTML=Object.entries(KL).map(([n,M])=>{const v=Object.values(M),ided=Object.keys(M),kinni=v.every(m=>m.read.every(t=>t.kinni));return `<div class="kirje klient" data-klient="${esc(n)}" style="display:block"><p class="y"><span>${esc(n)}</span><span>${arv(v.reduce((s,m)=>s+m.read.reduce((z,t)=>z+t.h,0),0))} h</span></p><p class="a">${v.length} ${v.length===1?'mees':'meest'}${kinni?', kinnitatud':''}</p>${teade['k:'+n]?`<pre class="tekst" style="margin:6px 0">${esc(teade['k:'+n])}</pre>`:''}${kliendiKinnitus(n,kinni)}<div><button type="button" class="link" data-t="kliendile" data-id="${esc(n)}">Kopeeri tunnid kliendile</button>${kinni?'':kinnitaNupp('kinnitakoik',n,'Kinnita kõik')}</div></div>`}).join('');
  $('reserv-kast').hidden=!!KD||!Q.length;$('reserv-nimi').textContent=`Reservis (${Q.length})`;$('reserv').innerHTML=KD?'':Q.map(kandidaat).join('');
  $('kokku').textContent=`Tööl ${T.length}, uusi ankeete ${K.length}`+(uued.length?`, päringuid ${uued.length}`:'');
  $('kuu-nimi').textContent=KUUD[k-1]+' '+a;$('jargmine').disabled=kuu>=tana().slice(0,7);
  $('summa').textContent=`Kokku ${arv(koos.reduce((s,x)=>s+summa(x),0))} h`;
  $('uued-read').innerHTML=(K.length?`<h3>Uued ankeedid (${K.length})</h3>`:'')+K.map(kandidaat).join('');joonistaKand(Q);
  joonistaSoovitused();joonistaTooampsud();joonistaBaasTool();
  joonistaKorras(koos);const O=otsing.toLowerCase();$('mehed').innerHTML=koos.filter(x=>(x.nimi+' '+x.klient).toLowerCase().includes(O)).map(mees).join('')||(O?'<p>Sellist ei leidnud.</p>':'')||'<p>Tööl ei ole praegu kedagi. Võta kandidaat tööle või lisa mees allpool.</p>';
  const muud=L.filter(x=>!x.tunnid.length);$('lopp-kast').hidden=!muud.length;$('lopp-nimi').textContent=`Lõpetanud (${muud.length})`;$('lopetanud').innerHTML=muud.map(mees).join('');
  for(const f of pooleli){const u=[...document.forms].find(x=>JSON.stringify(x.dataset)===JSON.stringify(f.dataset));if(u)for(const e of f.elements){const n=e.id&&u.querySelector('#'+e.id);if(n){n.value=e.value;n.checked=e.checked}}}
}
document.addEventListener('toggle',e=>{const i=e.target.dataset?.id;if(i&&e.target.matches('.mees,.veel'))e.target.open?lahti.add(i):lahti.delete(i)},true);
$('sisu').addEventListener('click',async e=>{const b=e.target.closest('[data-t]');if(!b)return;const {t,id}=b.dataset;
  if(t==='kysi'){kusi=b.dataset.m+id;return joonista()}
  if(t==='ei'){kusi=null;return joonista()}
  if(t==='mine'&&id.startsWith('k:')){const n=id.slice(9);if(kuu!==id.slice(2,9)){kuu=id.slice(2,9);await tee({a:'koik'})}return document.querySelector(`.klient[data-klient="${CSS.escape(n)}"]`)?.scrollIntoView()}
  if(t==='mine'){lahti.add(id);otsing=$('otsi').value='';const x=D.mehed.find(y=>y.id===id);if(x.roll==='lopetanud')$('lopp-kast').firstElementChild.open=true;joonista();return document.querySelector(`.mees[data-id="${id}"]`)?.scrollIntoView()}
  if(t==='paranda'){par={id};lahti.add(id);delete teade[id];return joonista()}
  if(t==='parvalmis'){par=null;delete teade[id];return joonista()}
  if(t==='tund'){par={id:par.id,rida:id,uusId:uusId()};delete teade[par.id];joonista();return document.querySelector('[data-tund]')?.scrollIntoView({block:'nearest'})}
  if(t==='tundei'||t==='lounaei'){par={id:par.id};delete teade[par.id];return joonista()}
  if(t==='louna'){par.louna=true;return joonista()}
  if(t==='lounamaha'||t==='tundkustuta'){const x=D.mehed.find(y=>y.id===par.id),k=x.tunnid.find(y=>y.id===id);b.disabled=true;kusi=null;
    if(await tee({a:'parandaTunnid',id:x.id,kirjed:t==='lounamaha'?lounata(x,+b.dataset.v):[{id,muudetud:k.muudetud,kustuta:true}]},x.id))par={id:x.id};return joonista()}
  if(t==='tahtajad'){tahtVorm=id;delete teade[id];joonista();return document.querySelector('[data-tahtajad]').scrollIntoView()}
  if(t==='baastool'){const r=await tee({a:'baasTool'},'baastool');if(r){BT=r.baasTool;joonista()}return}
  if(t==='baaslisa'){const m=BT.find(y=>y.id===id),r=await tee({a:'lisaMees',nimi:m.nimi,tel:m.tel,klient:m.klient,algus:m.algus,keel:meheKeel(m.keeled)},'baastool');if(r){BT=BT.filter(y=>y!==m);lahti.add(r.id);joonista()}return}
  if(t==='osk'){oskVorm=id;delete teade[id];joonista();return document.querySelector('[data-oskused]')?.scrollIntoView()}
  if(t==='oskei'){oskVorm=null;return joonista()}
  if(t==='ampsei'){ampsVorm=null;delete teade.amps;return joonista()}
  if(t==='ampsuus'||t==='ampsnaidis'){const p=pluss(tana(),1);ampsVorm=t==='ampsuus'?{algus:p,kell:'08:00',mitu:'1'}:{klient:'NÄIDIS Ehitus OÜ',amet:'Abitööline',mitu:'2',piirkond:'Tallinn, Lasnamäe',aadress:'Näidise 5, Tallinn',algus:p,lopp:pluss(p,2),kell:'08:00',tasu:'10',hind:'16'};delete teade.amps;return joonista()}
  if(t==='tahtei'){tahtVorm=null;return joonista()}
  if(t==='saadalink'){const s=kliendiSonum(kinnitus(id));if(navigator.share)try{return await navigator.share({text:s})}catch(x){if(x.name==='AbortError')return}
    try{await navigator.clipboard.writeText(s);teade['k:'+id]='Kopeeritud, kleebi see kliendile:\n\n'+s}catch{teade['k:'+id]=s}return joonista()}
  if(t==='kliendile'){const s=kliendiTekst(id,kliendid(D.mehed)[id]);try{await navigator.clipboard.writeText(s);teade['k:'+id]='Kopeeritud:\n\n'+s}catch{teade['k:'+id]=s}return joonista()}
  if(t==='vorm'||t==='uusobjekt'){vorm=id;uusObjekt=t==='uusobjekt';joonista();return document.querySelector('[data-pakett]').scrollIntoView()}
  if(t==='tyhista'){vorm=null;return joonista()}
  if(t==='avakiri'||t==='kopeerikiri'){const y=abid[id];if(hindPuudu(y)){e.preventDefault();$('e-kiri-'+id).textContent='Pane enne iga ameti juurde hind.';return}
    if(t==='kopeerikiri'){let s='Kiri on kopeeritud.';try{await navigator.clipboard.writeText(kiriTekst(y))}catch{getSelection().selectAllChildren($('kiri-'+id));s='Kiri on märgitud, kopeeri see käsitsi.'}$('e-kiri-'+id).textContent=s}return}
  if(t==='kopeerialus'){const s=alused[kuu+id].tekst;try{await navigator.clipboard.writeText(s);teade['k:'+id]='Arve alus on kopeeritud.'}catch{teade['k:'+id]=s}return joonista()}
  if(t==='kopeeri'){const x=D.mehed.find(y=>y.id===id);try{await navigator.clipboard.writeText(sonum(x));teade[id]='Sõnum on kopeeritud.'}catch{teade[id]=sonum(x)}return joonista()}
  const lopp=t==='lopeta'?$('lopp-'+id).value:'';if(t==='lopeta'&&(!lopp||lopp>tana())){$('e-lopp-'+id).textContent='Vali viimane tööpäev.';$('lopp-'+id).focus();return}
  kusi=null;b.disabled=true;
  if(t==='toole'){lahti.add(id);await tee({a:'muudaMees',id,roll:'tootaja'},id)}
  if(t==='tagasi')await tee({a:'muudaMees',id,roll:'kandidaat'},id);
  if(t==='reservi')await tee({a:'muudaMees',id,roll:'reserv'},id);
  if(t==='kand'){const r=await tee({a:'kandidaadid'},'kand');if(r)KD=r.kandidaadid;return joonista()}
  if(t==='ampsolek')await tee({a:'ampsOlek',kood:id,olek:b.dataset.v},'a-'+id);
  if(t==='ampstyhista')await tee({a:'ampsOlek',kood:id,olek:'tyhistatud'},'a-'+id);
  if(t==='ampskustuta')await tee({a:'ampsKustuta',kood:id},'a-'+id);
  if(t==='ampsvali')await tee({a:'ampsVali',kood:id,id:b.dataset.m,tehtud:!!b.dataset.v},'a-'+id);
  if(t==='abi')await kysiAbi(id,b.dataset.v?{uuesti:true}:{});
  if(t==='vastatud')await tee({a:'paringVastatud',kord:id,tehtud:!!b.dataset.v},'p-'+id);
  if(t==='kustutaparing')await tee({a:'kustutaParing',kord:id},'p-'+id);
  if(t==='kustuta')await tee({a:'kustuta',id},id);
  if(t==='torlopp')await tee({a:'torLopp',id,tehtud:!!b.dataset.v},id);
  if(t==='korras')await tee({a:'kinnita',ided:korrasMehed(D.mehed.filter(x=>x.tunnid.length)).V.map(x=>x.id),tehtud:true});
  if(t==='kinnitakoik')await tee({a:'kinnita',ided:Object.keys(kliendid(D.mehed)[id]),tehtud:true});
  if(t==='link')await tee({a:'kliendiLink',klient:id},'k:'+id);
  if(t==='alus'){const r=await tee({a:'arveAlus',klient:id},'k:'+id);if(r){alused[r.arveAlus.kuu+r.arveAlus.klient]=r.arveAlus;joonista()}}
  if(t==='arvetehtud')await tee({a:'arveTehtud',klient:id,tehtud:!!b.dataset.v},'k:'+id);
  if(t==='linktagasi')await tee({a:'kliendiTagasi',klient:id},'k:'+id);
  if(t==='nahtud')await tee({a:'ohtNahtud',kood:id});
  if(t==='lopeta')await tee({a:'muudaMees',id,roll:'lopetanud',lopp},id);
  if(t==='voti')await tee({a:'muudaMees',id,uusVoti:true},id);
  if(t==='samm')await tee({a:'samm',id,samm:b.dataset.s,tehtud:!!b.dataset.v},id);
  if(t==='kinnita')await tee({a:'kinnita',id,tehtud:!!b.dataset.v},id)});
$('sisu').addEventListener('input',e=>{const d=e.target.dataset;if(d.hind){vastused[d.hind].hinnad[d.n]=e.target.value.trim().replace('.',',');uuendaKiri(d.hind)}});
$('sisu').addEventListener('change',e=>{if(e.target.id==='kand-amet'){kandAmet=e.target.value;return joonista()}const k=e.target.dataset.liik;if(k){vastused[k].liik=e.target.value;joonista()}});
$('sisu').addEventListener('submit',async e=>{if('valja' in e.target.dataset)return;e.preventDefault();const v=i=>$(i).value;
  if(e.target.dataset.regkood){const k=e.target.dataset.regkood;return kysiAbi(k,{regkood:v('rk-'+k)})}
  if(e.target.id==='lisa'){const r=await tee({a:'lisaMees',nimi:v('l-nimi'),tel:v('l-tel'),klient:v('l-klient'),keel:document.querySelector('[name=keel]:checked').value},'lisa');
    $('e-lisa').textContent=teade.lisa||'';if(r){lahti.add(r.id);e.target.reset();$('lisa-kast').open=false;joonista();document.querySelector(`.mees[data-id="${r.id}"]`).scrollIntoView()}return}
  if(e.target.id==='ampsuvorm'){const f=ampsVorm=Object.fromEntries(['klient','amet','mitu','piirkond','aadress','algus','lopp','kell','tasu','hind'].map(i=>[i,v('a-'+i).trim()]));if(await tee({a:'ampsUus',amps:f},'amps')){ampsVorm=null;joonista()}return}
  if(e.target.dataset.oskused){const id=e.target.dataset.oskused,oskused=[...Array(12).keys()].filter(i=>$('o-a'+i)?.value).map(i=>({amet:v('o-a'+i),aste:v('o-s'+i)}));if(await tee({a:'oskused',id,oskused,pakkumised:$('o-sees').checked},id)){oskVorm=null;joonista()}return}
  if(e.target.dataset.tahtajad){const id=e.target.dataset.tahtajad,paberid=[0,1,2,3,4,5].filter(i=>$('t-n'+i)).map(i=>({nimi:v('t-n'+i).trim(),kuni:v('t-k'+i)}));
    if(paberid.some(k=>!k.nimi!==!k.kuni)){e.target.querySelector('.err').textContent=VEAD.kuupaev;return}
    if(await tee({a:'tahtajad',id,leping:v('t-leping'),tervis:v('t-tervis'),tooaeg:v('t-tooaeg'),paberid},id)){tahtVorm=null;joonista()}return}
  if(e.target.dataset.tund){const f=e.target.dataset,id=f.tund,too=v('h-liik')==='too',h=v('h-h').trim().replace(',','.'),p=v('h-p');
    if(!p||p>tana()||too&&(!v('h-o').trim()||!(+h>0&&+h<=24))){e.target.querySelector('.err').textContent=VEAD.tunnid;return}
    const r=await tee({a:'parandaTunnid',id,kirjed:[{id:f.kirje,...(f.uus?{uus:true}:{muudetud:f.muudetud}),p,liik:too?'too':'puudu',o:v('h-o').trim(),h:+h,l:v('h-l'),r:too?'':v('h-liik')}]},id);
    if(r){par={id};if(!p.startsWith(kuu))teade[id]=`Päev ${kp(p)} on kirjas teises kuus.`;joonista()}return}
  const id=e.target.dataset.pakett,p=Object.fromEntries(['algus','kell','amet','too','klient','aadress','koht','kontakt'].map(i=>[i,v('p-'+i)]));
  if(!p.algus||!p.amet||!p.too){let x=e.target.querySelector('.err');if(!x){x=document.createElement('p');x.className='err';e.target.querySelector('.btn').before(x)}x.textContent='Vali esimene tööpäev, töö ja kelle töö see on.';return}
  if(await tee({a:'pakett',id,pakett:p,uus:uusObjekt},id)){vorm=null;joonista()}});
function liigu(d){const [a,k]=kuu.split('-').map(Number);kuu=iso(new Date(a,k-1+d,1)).slice(0,7);tee({a:'koik'})}
$('otsi').oninput=()=>{otsing=$('otsi').value.trim();joonista()};
$('eelmine').onclick=()=>liigu(-1);$('jargmine').onclick=()=>liigu(1);$('uuenda').onclick=()=>{teade={};tee({a:'koik'})};
// Kaks vajutust: esimene küsib üle, teine vahetab.
$('kadus').hidden=!S.j;
$('uuslink').onclick=async()=>{const b=$('uuslink');if(!b.dataset.kindel){b.dataset.kindel=1;b.textContent='Jah, vaheta kohe';return}
  b.disabled=true;const r=await tee({a:'juhiUusVoti',kindel:true,aadress:minuAadress});b.disabled=false;delete b.dataset.kindel;b.textContent='Vaheta link ära';
  if(r){S={...RGK.loe(),j:r.uusJuhiVoti};RGK.hoia(S)}$('uuslink-teade').textContent=r?'Link on vahetatud. Uus link on sinu Gmailis.':'Ei läinud läbi. Vana link kehtib edasi, proovi uuesti.'};
loeTeavitus();if(S.j)tee({a:'koik'});else{yldviga=VEAD.voti;joonista()}
document.addEventListener('input',e=>{if(['a-tasu','a-hind'].includes(e.target.id))$('a-jaab').innerHTML=jaab($('a-tasu').value,$('a-hind').value)});
}
