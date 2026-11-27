(function(){
  var d=document,root=d.documentElement;
  var drawer=d.getElementById('drawer'),bg=d.getElementById('drawer-bg'),open=d.getElementById('menu-open'),close=d.getElementById('menu-close');
  var mq=window.matchMedia('(max-width: 768px)');
  function setDrawer(on){
    if(!drawer)return;
    drawer.classList.toggle('open',on);bg.classList.toggle('open',on);
    drawer.setAttribute('aria-hidden',on?'false':'true');
    open.setAttribute('aria-expanded',on?'true':'false');
    root.style.overflow=on?'hidden':'';
    if(on&&close){close.focus();}else if(!on&&open&&d.activeElement&&drawer.contains(d.activeElement)){open.focus();}
  }
  if(open){open.addEventListener('click',function(){setDrawer(true);});}
  if(close){close.addEventListener('click',function(){setDrawer(false);});}
  if(bg){bg.addEventListener('click',function(){setDrawer(false);});}
  d.addEventListener('keydown',function(e){if(e.key==='Escape'){setDrawer(false);}});
  function onMq(e){if(!e.matches){setDrawer(false);}}
  if(mq.addEventListener){mq.addEventListener('change',onMq);}else if(mq.addListener){mq.addListener(onMq);}
  if(drawer){drawer.addEventListener('click',function(e){var a=e.target.closest('a');if(a){setDrawer(false);}});}
  var circle=d.getElementById('callcircle'),foot=d.getElementById('site-footer');
  if(circle&&foot&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(en){circle.classList.toggle('hide',en.isIntersecting);});},{threshold:0}).observe(foot);
  }
})();
