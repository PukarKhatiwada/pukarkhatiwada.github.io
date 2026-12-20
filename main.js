(function(){
  var nav=document.getElementById('mainNav');
  var ham=document.getElementById('ham'),mob=document.getElementById('mobileNav');
  var toTop=document.getElementById('toTop');
  window.addEventListener('scroll',function(){
    nav.classList.toggle('scrolled',scrollY>50);
    toTop.classList.toggle('show',scrollY>innerHeight*.8);
  },{passive:true});
  function closeNav(){ham.classList.remove('open');mob.classList.remove('open');ham.setAttribute('aria-expanded','false');document.body.style.overflow=''}
  ham.addEventListener('click',function(){
    var o=mob.classList.toggle('open');ham.classList.toggle('open',o);
    ham.setAttribute('aria-expanded',String(o));document.body.style.overflow=o?'hidden':'';
  });
  mob.addEventListener('click',function(e){if(e.target===mob||e.target.tagName==='A')closeNav()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mob.classList.contains('open'))closeNav()});
  toTop.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
  var c=document.getElementById('cookie');
  try{if(c&&!localStorage.getItem('cookie-ok'))c.classList.add('show')}catch(e){}
  var b=document.getElementById('cookieBtn');
  if(b)b.addEventListener('click',function(){c.classList.remove('show');try{localStorage.setItem('cookie-ok','1')}catch(e){}});
})();
