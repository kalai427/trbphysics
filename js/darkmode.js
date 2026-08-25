// Dark Mode Toggle
(function(){
  var KEY='trb-theme';
  var saved=localStorage.getItem(KEY);
  var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme=saved||(prefersDark?'dark':'light');
  document.documentElement.setAttribute('data-theme',theme);

  document.addEventListener('DOMContentLoaded',function(){
    var btn=document.createElement('button');
    btn.className='dark-toggle';
    btn.setAttribute('aria-label','Toggle dark mode');
    btn.innerHTML='<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg><svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

    btn.addEventListener('click',function(e){
      e.stopPropagation();
      var cur=document.documentElement.getAttribute('data-theme');
      var next=cur==='dark'?'light':'dark';
      document.documentElement.setAttribute('data-theme',next);
      localStorage.setItem(KEY,next);
    });

    // Strategy 1: Pages with .nav-content (home, about, contact)
    var navContent=document.querySelector('.nav-content');
    if(navContent){
      var menuBtn=document.getElementById('mobile-menu-btn');
      if(menuBtn){navContent.insertBefore(btn,menuBtn);}
      else{navContent.appendChild(btn);}
      return;
    }

    // Strategy 2: Pages with .navbar > .logo (topic pages, unit pages)
    var logo=document.querySelector('.navbar .logo');
    if(logo){
      logo.parentNode.insertBefore(btn, logo.nextSibling);
      return;
    }

    // Strategy 3: Pages with .site-header (GK amber pages)
    var siteHeader=document.querySelector('.site-header');
    if(siteHeader){
      siteHeader.appendChild(btn);
      return;
    }

    // Strategy 4: Pages with .header (other pages)
    var header=document.querySelector('.header');
    if(header){
      header.appendChild(btn);
      return;
    }

    // Strategy 5: Floating fallback (exam arenas, etc.)
    btn.classList.add('dark-toggle-float');
    document.body.appendChild(btn);
  });
})();
