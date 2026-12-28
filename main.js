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
  /* ---- Submenus: add new posts categories or mini projects here ---- */
  var MENU={
    '/blogs.html':[['All posts','/blogs.html'],['Coding','/blogs.html?cat=coding'],['Travel','/blogs.html?cat=travel']],
    '/mini-projects.html':[['WhatsApp order button','/mini-project/whatsapp-order-btn.html'],['Profile card','/mini-project/profile-card.html'],['BS and AD date converter','/mini-project/bs-ad-converter.html']]
  };
  Object.keys(MENU).forEach(function(href){
    var top=nav.querySelector('.nav-links a[href="'+href+'"]'),m=mob.querySelector('a[href="'+href+'"]');
    if(top){var ul=document.createElement('ul');ul.className='sub';
      MENU[href].forEach(function(i){var li=document.createElement('li'),a=document.createElement('a');a.textContent=i[0];a.href=i[1];li.appendChild(a);ul.appendChild(li)});
      top.parentNode.appendChild(ul)}
    if(m){var after=m;MENU[href].forEach(function(i){if(i[1]===href)return;var a=document.createElement('a');a.textContent=i[0];a.href=i[1];a.className='child';after.after(a);after=a})}
  });
  /* open blogs.html?cat=travel already filtered */
  var cat=new URLSearchParams(location.search).get('cat');
  if(cat)window.addEventListener('load',function(){var f=document.querySelector('.filters [data-filter="'+CSS.escape(cat)+'"]');if(f)f.click()});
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

/* Slow, eased scroll for "Get in touch" */
(function(){
  var link=document.querySelector('.hero a[href="#contact"]'),target=document.getElementById('contact');
  if(!link||!target)return;
  link.addEventListener('click',function(e){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    e.preventDefault();
    var start=scrollY,nav=document.getElementById('mainNav');
    var end=Math.min(target.getBoundingClientRect().top+start-nav.offsetHeight,document.documentElement.scrollHeight-innerHeight);
    var t0=null,stop=false,DURATION=1400;
    ['wheel','touchstart','keydown'].forEach(function(n){addEventListener(n,function(){stop=true},{once:true,passive:true})});
    function step(t){
      if(stop)return;
      if(t0===null)t0=t;
      var p=Math.min((t-t0)/DURATION,1),ease=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
      scrollTo({top:start+(end-start)*ease,behavior:'instant'});
      if(p<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
})();
