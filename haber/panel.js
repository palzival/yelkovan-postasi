(function(){
var kok=document.documentElement, tema=document.querySelector('meta[name=theme-color]'), temaRenk=tema.content;
var SIM='♠♥♣♦', RENK=['Maça','Kupa','Sinek','Karo'], DEG=['As','2','3','4','5','6','7','8','9','10','Vale','Kız','Papaz'];
var YON={yukari:0,sag:1,asagi:2,sol:3};
var ad=function(k){return RENK[k/13|0]+' '+DEG[k%13]}, simge=function(k){return SIM[k/13|0]+' '+['A','2','3','4','5','6','7','8','9','10','J','Q','K'][k%13]};
var el=function(h){var d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild};

/* ---------- ayarlar ---------- */
var VARS={duzen:'yatay',saatY:17,saatB:22,kalin:300,saatRenk:'#ffffff',tarih:true,pil:true,resY:41,resG:46,parlak:70,sure:8};
var A=Object.assign({},VARS,YP.al('yp-ayar'));
var kaydet=function(){YP.yaz('yp-ayar',A)};
var pil=null;if(navigator.getBattery)navigator.getBattery().then(function(b){pil=b}).catch(function(){});

/* ---------- giriş mantığı ---------- */
function Giris(degisti){var g={r:null,v:0,tamam:false};
  function bit(tip){degisti&&degisti(g,tip);return tip}
  g.sifirla=function(sessiz){g.r=null;g.v=0;g.tamam=false;if(!sessiz)bit('sil')};
  g.kart=function(){return g.r*13+g.v-1};
  function ekle(n){if(g.v+n>13)return bit('hata');g.v+=n;return bit('deger')}
  g.dokun=function(){if(g.tamam||g.r===null)return bit('hata');return ekle(1)};
  g.kaydir=function(y){if(g.tamam)return bit('hata');
    if(g.r===null){g.r=YON[y];return bit('renk')}
    if(y==='yukari')return ekle(5);
    if(y==='sag'&&g.v){g.tamam=true;return bit('tamam')}
    return bit('hata')};
  return g}

/* ---------- hareket motoru ---------- */
function Hareket(alan,c){var p={},enCok=0,t0=0,z=0,bitti=false;
  function olc(){var n=0,x=0,y=0,m=0;for(var i in p){var a=p[i],dx=a.x-a.x0,dy=a.y-a.y0;n++;x+=dx;y+=dy;m=Math.max(m,Math.hypot(dx,dy))}return{x:x/(n||1),y:y/(n||1),m:m}}
  function yer(e){for(var i=0;i<e.changedTouches.length;i++){var t=e.changedTouches[i],a=p[t.identifier];if(a){a.x=t.clientX;a.y=t.clientY}}}
  function temiz(){clearTimeout(z);p={};enCok=0;bitti=false}
  function bas(e){e.preventDefault();if(e.touches.length===e.changedTouches.length)temiz();
    for(var i=0;i<e.changedTouches.length;i++){var t=e.changedTouches[i];p[t.identifier]={x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY}}
    if(!enCok)t0=e.timeStamp;enCok=Math.max(enCok,e.touches.length);clearTimeout(z);
    if(enCok>1&&!bitti)z=setTimeout(function(){if(olc().m<22){bitti=true;c.uzun()}},900);
    c.nokta&&c.nokta(e.touches)}
  function oyna(e){e.preventDefault();yer(e);c.nokta&&c.nokta(e.touches)}
  function kalk(e){e.preventDefault();yer(e);c.nokta&&c.nokta(e.touches);clearTimeout(z);c.kalk&&c.kalk();
    if(e.touches.length)return;
    var o=olc(),n=enCok,s=e.timeStamp-t0,b=bitti;temiz();if(b||!n)return;
    if(n===1){if(o.m<14&&s<400)c.tek&&c.tek();return}
    if(Math.hypot(o.x,o.y)>=45){c.kaydir(Math.abs(o.x)>Math.abs(o.y)?(o.x>0?'sag':'sol'):(o.y>0?'asagi':'yukari'));return}
    if(o.m<30&&s<900)c.dokun()}
  function iptal(e){temiz();c.nokta&&c.nokta([])}
  var se={passive:false};
  alan.addEventListener('touchstart',bas,se);alan.addEventListener('touchmove',oyna,se);
  alan.addEventListener('touchend',kalk,se);alan.addEventListener('touchcancel',iptal,se);
  alan.addEventListener('contextmenu',function(e){e.preventDefault()})}

/* ---------- her zaman açık ekran ---------- */
var KAKTUS='<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="kg" x1="0" x2="1"><stop offset="0" stop-color="#7fd6a0"/><stop offset=".55" stop-color="#3f9f72"/><stop offset="1" stop-color="#1f5f4a"/></linearGradient><linearGradient id="ks" x1="0" x2="1"><stop offset="0" stop-color="#f0a27a"/><stop offset="1" stop-color="#9a4f3c"/></linearGradient></defs>'
 +'<g fill="none" stroke="url(#kg)" stroke-linecap="round" stroke-linejoin="round"><path d="M72 141H57q-17 0-17-17V98" stroke-width="22"/><path d="M128 119h15q17 0 17-17V80" stroke-width="22"/></g>'
 +'<rect x="69" y="34" width="62" height="172" rx="31" fill="url(#kg)"/>'
 +'<g stroke="#184c3b" stroke-width="2.2" stroke-linecap="round" opacity=".55"><path d="M86 50v150M100 40v160M114 50v150"/></g>'
 +'<g stroke="#e9fff1" stroke-width="2" stroke-linecap="round" opacity=".85"><path d="M78 72l-5-4M78 72l-6 2M93 92l-4-5M93 92l5-4M107 70l-4-5M107 70l5-4M122 96l5-4M122 96l6 2M78 122l-5-4M107 128l-4-5M107 128l5-4M93 152l-4-5M93 152l5-4M122 150l5-4M78 176l-5-4M107 180l5-4M36 112l-4-3M44 104l4-4M156 96l-4-4M164 88l4-3"/></g>'
 +'<g transform="translate(100 32)"><g fill="#ff8fa8"><ellipse rx="6" ry="13" transform="rotate(-62) translate(0 -9)"/><ellipse rx="6" ry="14" transform="rotate(-30) translate(0 -10)"/><ellipse rx="6" ry="15" transform="translate(0 -10)"/><ellipse rx="6" ry="14" transform="rotate(30) translate(0 -10)"/><ellipse rx="6" ry="13" transform="rotate(62) translate(0 -9)"/></g><circle cy="-4" r="5" fill="#ffd87a"/></g>'
 +'<path d="M58 206h84l-9 46q-1 6-7 6H74q-6 0-7-6z" fill="url(#ks)"/><rect x="52" y="196" width="96" height="18" rx="5" fill="url(#ks)"/></svg>';
function aodCiz(k){var s=new Date(),i=function(n){return(n<10?'0':'')+n},h=i(s.getHours()),m=i(s.getMinutes());
  var r=YP.al('yp-resim'),a=k.dataset;if(k.dataset.r!==String(r?r.length:0)){k.innerHTML='<div class="sa"></div><div class="bi"></div><div class="kak">'+(r?'<img alt="">':KAKTUS)+'</div>';if(r)k.querySelector('img').src=r;a.r=String(r?r.length:0)}
  var c=k.children,o=A.parlak/100,b=A.saatB,dik=A.duzen==='dikey';
  c[0].innerHTML=dik?h+'<br>'+m:h+':'+m;
  c[0].style.cssText='top:'+A.saatY+'cqh;font-size:'+b+'cqw;font-weight:'+A.kalin+';color:'+A.saatRenk+';opacity:'+o;
  var bi=[];if(A.tarih)bi.push(s.toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'short'}));if(A.pil)bi.push('%'+(pil?Math.round(pil.level*100):86));
  c[1].textContent=bi.join('     ');
  c[1].style.cssText='white-space:pre;top:calc('+A.saatY+'cqh + '+b*(dik?2.12:1.12)+'cqw);font-size:4cqw;color:'+A.saatRenk+';opacity:'+o*.85;
  c[2].style.cssText='top:'+A.resY+'cqh;opacity:'+o;c[2].firstChild.style.width=A.resG+'cqw'}

/* ---------- performans ---------- */
var sahne=null,kilit=null,acikMi=false;
function tam(){if(!document.fullscreenElement&&kok.requestFullscreen)return kok.requestFullscreen({navigationUI:'hide'}).catch(function(){})}
function uyanik(){if(!sahne||!navigator.wakeLock||document.visibilityState!=='visible')return;
  navigator.wakeLock.request('screen').then(function(k){if(!sahne){k.release();return}kilit=k;k.addEventListener('release',function(){if(kilit===k)kilit=null;if(sahne&&document.visibilityState==='visible')setTimeout(uyanik,300)})}).catch(function(){})}
function hazirla(k){var h={k:k,g:YP.gun()-7},kod=YP.kodla(h.k,h.g);
  YP.yaz('yp-son',kod);history.replaceState({p:1},'',location.pathname+'?h='+kod);YP.goster(h)}
function basla(){if(sahne)return;
  var aod=el('<div class="aod"></div>'),zs,zi;
  sahne=el('<div class="p-sahne"></div>');sahne.append(aod);
  var g=sahne.giris=Giris(function(g,tip){if(tip==='tamam')hazirla(g.kart())});
  Hareket(sahne,{
    tek:function(){aodCiz(aod);if(!aod.classList.contains('v'))aod.style.translate=(Math.random()*8-4|0)+'px '+(Math.random()*10-5|0)+'px';
      aod.classList.add('v');clearTimeout(zs);clearInterval(zi);zi=setInterval(function(){aodCiz(aod)},1000);
      zs=setTimeout(function(){aod.classList.remove('v');clearInterval(zi)},A.sure*1000)},
    dokun:g.dokun,kaydir:g.kaydir,uzun:function(){g.sifirla()},
    kalk:function(){tam();if(!kilit)uyanik()}});
  sahne.son=function(){clearTimeout(zs);clearInterval(zi)};
  aodCiz(aod);
  kok.classList.add('p-kilit');tema.content='#000000';document.body.append(sahne);panelKapat();
  history.replaceState(null,'',location.pathname+location.search);history.pushState({p:1},'',location.href);
  tam();uyanik()}
function bitir(){if(!sahne)return;sahne.son();sahne.remove();sahne=null;
  kok.classList.remove('p-kilit');tema.content=temaRenk;scrollTo(0,0);
  if(kilit){kilit.release().catch(function(){});kilit=null}
  acikMi=true}
function tamCik(){if(document.fullscreenElement)document.exitFullscreen().catch(function(){})}
document.addEventListener('visibilitychange',function(){
  if(document.visibilityState==='hidden'){if(sahne){var g=sahne.giris;if(!g.tamam&&g.r!==null&&g.v){g.tamam=true;hazirla(g.kart())}if(g.tamam){bitir();tamCik()}}}
  else if(acikMi){acikMi=false;tamCik();scrollTo(0,0);setTimeout(tamCik,250)}
  else if(sahne)uyanik()});
addEventListener('popstate',function(){if(sahne)history.pushState({p:1},'',location.href)});

/* ---------- prova ---------- */
function prova(){
  var P=el('<div class="p-prova"><div class="cb"><button data-a="kapat">Bitir</button><button data-a="yeni">Yeni kart</button><button data-a="kara">Ekranı karart</button></div><div class="p-alan">'
   +'<div class="p-hedef">Bu kartı gir<b></b></div><div class="p-gir"><div><span>Renk</span><b></b></div><div><span>Değer</span><b></b></div><div><span>Süre</span><b></b></div></div><div class="p-ipucu"></div><div class="p-son"></div><img alt="" hidden></div></div>');
  var alan=P.querySelector('.p-alan'),B=P.querySelectorAll('.p-gir b'),K=P.querySelectorAll('.p-gir div'),son=P.querySelector('.p-son'),ip=P.querySelector('.p-ipucu'),img=P.querySelector('img'),hed=P.querySelector('.p-hedef b'),hedef,t0,kara=false;
  var MES={renk:'Renk alındı',deger:'Değer eklendi',hata:'Geçersiz hareket',sil:'Silindi, baştan başla',tamam:''};
  var g=Giris(function(g,tip){if(!t0)t0=Date.now();ciz();son.className='p-son';son.textContent=MES[tip];
    if(tip==='tamam'){var ok=g.kart()===hedef;B[2].textContent=((Date.now()-t0)/1000).toFixed(1)+' sn';
      son.className='p-son '+(ok?'ok':'no');son.textContent=ok?'Doğru: '+ad(hedef):'Girilen: '+ad(g.kart())+'. İstenen: '+ad(hedef);
      img.src=YP.foto(g.kart());img.hidden=false;alan.classList.remove('kara')}});
  function ciz(){B[0].textContent=g.r===null?'–':SIM[g.r]+' '+RENK[g.r];B[0].className=g.r%2?'kz':'';B[1].textContent=g.v?DEG[g.v-1]+(g.v>10||g.v===1?' ('+g.v+')':''):'–';
    K[0].className=g.r===null?'on':'';K[1].className=g.r!==null&&!g.tamam?'on':'';
    ip.textContent=g.tamam?'Onaylandı. İki parmakla basılı tut: sil.':g.r===null?'İki parmakla kaydır:\n↑ Maça   → Kupa   ↓ Sinek   ← Karo':'İki parmakla yukarı kaydır: +5\nİki parmakla dokun: +1\nİki parmakla sağa kaydır: onayla\nİki parmakla basılı tut: sil'}
  function yeni(){var e=hedef;do hedef=Math.random()*52|0;while(hedef===e);g.sifirla(true);t0=0;hed.textContent=SIM[hedef/13|0]+' '+ad(hedef);hed.className=(hedef/13|0)%2?'kz':'';son.textContent='';son.className='p-son';B[2].textContent='–';img.hidden=true;alan.classList.toggle('kara',kara);ciz()}
  Hareket(alan,{dokun:g.dokun,kaydir:g.kaydir,uzun:function(){g.sifirla();t0=0;img.hidden=true},tek:function(){son.className='p-son';son.textContent='Tek dokunuş: gösteride saat ekranı açılır'},
    nokta:function(t){alan.querySelectorAll('.p-nokta').forEach(function(n){n.remove()});var r=alan.getBoundingClientRect();for(var i=0;i<t.length;i++){var n=el('<div class="p-nokta"></div>');n.style.left=t[i].clientX-r.left+'px';n.style.top=t[i].clientY-r.top+'px';alan.append(n)}}});
  P.querySelector('.cb').addEventListener('click',function(e){var a=e.target.dataset.a;
    if(a==='kapat'){P.remove();if(document.fullscreenElement)tamCik()}
    if(a==='yeni')yeni();
    if(a==='kara'){kara=!kara;e.target.textContent=kara?'Ekranı göster':'Ekranı karart';if(!g.tamam)alan.classList.toggle('kara',kara)}});
  yeni();document.body.append(P);tam()}

/* ---------- panel ---------- */
var pan=null;
function panelKapat(){if(pan){pan.remove();pan=null}if(!sahne)kok.style.overflow='';if(location.hash)history.replaceState(null,'',location.pathname+location.search)}
function panelAc(){if(pan||sahne)return;
  var kay=function(n,ad,a,b,s){return '<label>'+ad+'<input type="range" data-n="'+n+'" min="'+a+'" max="'+b+'" step="'+(s||1)+'"></label>'};
  var sec=function(n,ad,o){return '<label>'+ad+'<select data-n="'+n+'">'+o.map(function(x){return '<option value="'+x[0]+'">'+x[1]+'</option>'}).join('')+'</select></label>'};
  var kut=function(n,ad){return '<label><input type="checkbox" data-n="'+n+'">'+ad+'</label>'};
  pan=el('<div class="p-panel"><div class="p-ust"><h2>Ayarlar</h2><button data-a="kapat">Kapat</button></div>'
  +'<button class="p-ana" data-a="basla">Gösteriyi başlat</button><div class="p-sira"><button data-a="prova">Prova yap</button></div>'
  +'<h3>Hazırlık</h3><ul class="p-durum"><li>52 fotoğraf telefonda<b data-d="foto"></b></li><li>Tam ekran<b data-d="tam"></b></li><li>Ekranı açık tutma<b data-d="kilit"></b></li><li>Son seçilen kart<b data-d="son"></b></li></ul>'
  +'<h3>Hareketler (hepsi iki parmakla)</h3><table class="p-tablo"><tr><td>1. Renk: kaydır</td><td>↑ Maça, → Kupa<br>↓ Sinek, ← Karo</td></tr><tr><td>2. Değer: yukarı kaydır</td><td>+5</td></tr><tr><td>Değer: dokun</td><td>+1</td></tr><tr><td>3. Onay: sağa kaydır</td><td>Unutursan ekran kapanınca kendiliğinden kaydedilir</td></tr><tr><td>Sil: basılı tut (1 sn)</td><td>Baştan başlar</td></tr></table><p style="font-size:14px;color:#aebabf">As 1, Vale 11, Kız 12, Papaz 13. Örnek: Kupa 7 için sağa kaydır, yukarı kaydır, iki kez dokun, sağa kaydır.</p>'
  +'<h3>Her zaman açık ekran</h3><div class="p-ayar"><div>'
  +'<label>Kendi görselin<input type="file" accept="image/*"></label><label><button data-a="kaktus">Hazır kaktüse dön</button></label>'
  +sec('duzen','Saat düzeni',[['yatay','Yatay (21:45)'],['dikey','Alt alta']])+kay('saatY','Saatin yüksekliği',3,80)+kay('saatB','Saatin boyutu',8,45)+sec('kalin','Saatin kalınlığı',[[100,'Çok ince'],[300,'İnce'],[400,'Normal'],[500,'Orta'],[700,'Kalın']])
  +'<label>Saatin rengi<input type="color" data-n="saatRenk" style="display:block;width:100%;height:38px"></label>'
  +kay('resY','Görselin yüksekliği',0,90)+kay('resG','Görselin boyutu',10,100)+kay('parlak','Parlaklık',10,100)+kay('sure','Görünme süresi: <span data-o="sure"></span> sn',2,30)
  +kut('tarih','Tarihi göster')+kut('pil','Pil yüzdesini göster')
  +'</div><div class="p-tel"><div class="aod"></div></div></div></div>');
  var on=pan.querySelector('.aod'),d=function(n,t,k){var b=pan&&pan.querySelector('[data-d='+n+']');if(b){b.textContent=t;b.className=k?'k':''}};
  function ciz(){aodCiz(on);pan.querySelector('[data-o=sure]').textContent=A.sure}
  pan.querySelectorAll('[data-n]').forEach(function(i){var n=i.dataset.n;if(i.type==='checkbox')i.checked=A[n];else i.value=A[n];
    i.addEventListener('input',function(){A[n]=i.type==='checkbox'?i.checked:typeof VARS[n]==='number'?+i.value:i.value;kaydet();ciz()})});
  pan.querySelector('input[type=file]').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;
    createImageBitmap(f).then(function(b){var o=Math.min(1,900/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*o;c.height=b.height*o;var x=c.getContext('2d');x.drawImage(b,0,0,c.width,c.height);
      var q=x.getImageData(0,0,c.width,c.height),v=q.data;for(var i=0;i<v.length;i+=4)if(Math.max(v[i],v[i+1],v[i+2])<20)v[i]=v[i+1]=v[i+2]=0;x.putImageData(q,0,0);
      if(!YP.yaz('yp-resim',c.toDataURL('image/webp',.9)))alert('Görsel kaydedilemedi. Daha küçük bir görsel dene.');ciz()}).catch(function(){alert('Bu dosya görsel olarak açılamadı.')})});
  pan.addEventListener('click',function(e){var a=e.target.dataset.a;
    if(a==='kapat')panelKapat();if(a==='basla')basla();if(a==='prova')prova();
    if(a==='kaktus'){localStorage.removeItem('yp-resim');ciz()}});
  document.body.append(pan);kok.style.overflow='hidden';ciz();
  d('tam',kok.requestFullscreen?'Hazır':'Desteklenmiyor',!kok.requestFullscreen);
  d('kilit',navigator.wakeLock?'Hazır':'Desteklenmiyor',!navigator.wakeLock);
  var s=YP.coz(YP.al('yp-son'));d('son',s?simge(s.k):'Yok');
  indir(function(n){d('foto',n<0?'İndirilemedi, bağlantıyı kontrol et':n<52?n+' / 52':'Hazır (52 / 52)',n<52)})}
function indir(bildir){if(!window.caches)return bildir(-1);
  if(navigator.serviceWorker)navigator.serviceWorker.register('../sw.js').catch(function(){});
  caches.open('yp-foto-1').then(async function(c){var n=0,L=YP.fotolar.slice();bildir(0);
    async function is(){var u;while((u=L.shift())){if(!await c.match(u)){var r=await fetch(u);if(!r.ok)throw 0;await c.put(u,r)}bildir(++n)}}
    await Promise.all([is(),is(),is(),is()])}).catch(function(){bildir(-1)})}
window.YPPanel={ac:panelAc};
panelAc();
})();
