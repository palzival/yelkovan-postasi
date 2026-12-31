(function(){
  var F=[409486,891216,473962,919895,719415,964582,698583,654939,354516,505910,947915,262963,990526,491201,446934,985308,460339,471369,291630,554892,906888,926131,772406,956824,259117,609859,129433,421760,989500,910959,616925,408341,808229,155802,371814,121927,767826,446062,827539,398303,133754,990355,322865,992990,411957,179929,208496,952345,471454,411622,878907,664891];
  YP.foto=function(k){return '../foto/'+F[k]+'.jpg'};
  YP.fotolar=F.map(function(_,k){return YP.foto(k)});
  YP.goster=function(h){var i=document.getElementById('foto');i.src=YP.foto(h.k);YP.tarihler(h.g);return i.decode?i.decode().catch(function(){}):Promise.resolve()};
  YP.goster(YP.haber());
  function ac(){
    if(window.YPPanel)return YPPanel.ac();
    if(ac.y)return;ac.y=1;
    var l=document.createElement('link');l.rel='stylesheet';l.href='panel.css';document.head.append(l);
    var s=document.createElement('script');s.src='panel.js';s.onerror=function(){ac.y=0};
    l.onload=function(){document.body.append(s)};l.onerror=function(){ac.y=0;l.remove()};
  }
  function bak(){if(location.hash==='#ayar')ac()}
  addEventListener('hashchange',bak);bak();
  var z,u=document.querySelector('.ust');
  u.addEventListener('touchstart',function(e){clearTimeout(z);if(e.touches.length===2)z=setTimeout(ac,1500)},{passive:true});
  ['touchend','touchcancel'].forEach(function(t){u.addEventListener(t,function(){clearTimeout(z)})});
})();
