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
    /* ---- Dark mode toggle ---- */
  var root=document.documentElement,KEY='theme';
  var MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
  if(saved==='dark'||saved==='light')root.setAttribute('data-theme',saved);
  function sysDark(){return !!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)}
  function current(){return root.getAttribute('data-theme')||(sysDark()?'dark':'light')}
  var links=nav.querySelector('.nav-links');
  var btn=document.createElement('button');
  btn.type='button';btn.className='theme-toggle';
  var wrap=document.createElement('div');wrap.className='nav-right';
  nav.appendChild(wrap);
  if(links)wrap.appendChild(links);
  wrap.appendChild(btn);
  wrap.appendChild(ham);
  var meta=document.querySelector('meta[name="theme-color"]');
  function paint(){
    var d=current()==='dark';
    btn.innerHTML=d?SUN:MOON;
    btn.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');
    btn.setAttribute('aria-pressed',String(d));
    if(meta)meta.setAttribute('content',d?'#000000':'#ffffff');
  }
  btn.addEventListener('click',function(){
    var next=current()==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem(KEY,next)}catch(e){}
    paint();
  });
  if(window.matchMedia){
    var mq=matchMedia('(prefers-color-scheme: dark)');
    var onSys=function(){if(!root.getAttribute('data-theme'))paint()};
    if(mq.addEventListener)mq.addEventListener('change',onSys);
  }
  paint();
    /* ---- "Privacy and cookie settings" link (Google consent revocation) ---- */
  function openPrivacy(e){
    e.preventDefault();
    if(window.googlefc&&typeof googlefc.showRevocationMessage==='function'){
      googlefc.callbackQueue=googlefc.callbackQueue||[];
      googlefc.callbackQueue.push(googlefc.showRevocationMessage);
    }else if(location.pathname.indexOf('privacy-policy')===-1){
      location.href='/privacy-policy.html#eea-consent';
    }
  }
  var fl=document.querySelector('.footer-links');
  if(fl){
    var li=document.createElement('li'),la=document.createElement('a');
    la.href='#';la.textContent='Privacy and cookie settings';la.setAttribute('data-privacy-settings','');
    li.appendChild(la);fl.appendChild(li);
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-privacy-settings]');
    if(t)openPrivacy(e);
  });
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
  var c=document.getElementById('cookie');
  try{if(c&&!localStorage.getItem('cookie-ok'))c.classList.add('show')}catch(e){}
  var b=document.getElementById('cookieBtn');
  if(b)b.addEventListener('click',function(){c.classList.remove('show');try{localStorage.setItem('cookie-ok','1')}catch(e){}});
})();
