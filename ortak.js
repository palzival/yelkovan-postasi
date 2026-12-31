(function(){
  var YP=window.YP={};
  var G=864e5, T0=Date.UTC(2026,0,1), TABAN=31000;
  YP.gun=function(d){d=d||new Date();return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-T0)/G)};
  YP.kodla=function(k,g){return TABAN+g*52+(k*23+11)%52};
  YP.coz=function(h){h=parseInt(h,10)-TABAN;if(!(h>=0&&h<52*9000))return null;
    var p=h%52,k=0;while((k*23+11)%52!==p)k++;return{k:k,g:Math.floor(h/52)}};
  YP.tarih=function(g,saat,kisa){var s=new Date(T0+g*G).toLocaleDateString('tr-TR',{timeZone:'UTC',day:'numeric',month:kisa?'short':'long',year:'numeric'});return saat?s+' '+saat:s};
  YP.al=function(a){try{return JSON.parse(localStorage.getItem(a))}catch(e){return null}};
  YP.yaz=function(a,v){try{localStorage.setItem(a,JSON.stringify(v));return true}catch(e){return false}};
  YP.haber=function(){var h=new URLSearchParams(location.search).get('h');
    return YP.coz(h)||YP.coz(YP.al('yp-son'))||{k:19,g:YP.gun()-7}};
  YP.tarihler=function(g){document.querySelectorAll('[data-g]').forEach(function(e){
    var b=e.dataset.b?YP.gun():g;e.textContent=YP.tarih(b+(+e.dataset.g),e.dataset.s,e.dataset.k)});
    var u=document.getElementById('bugun');if(u)u.textContent=new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'})};
  YP.tarihler(YP.haber().g);
})();
