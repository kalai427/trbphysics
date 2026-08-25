(function(){
  var idx=null;

  // --- Dropdown container (injected into navbar) ---
  var wrapper=document.createElement('div');
  wrapper.className='search-bar-wrap';
  wrapper.innerHTML='<div class="search-bar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input class="search-bar-input" type="search" placeholder="Search topics, formulas, units..." autocomplete="off" spellcheck="false"><button class="search-bar-clear" aria-label="Clear" style="display:none">&times;</button></div><div class="search-bar-dropdown"><div class="search-bar-results"></div><div class="search-bar-footer"><span><kbd>&uarr;</kbd><kbd>&darr;</kbd> Navigate</span><span><kbd>Enter</kbd> Open</span></div></div>';
  document.body.appendChild(wrapper);

  var input=wrapper.querySelector('.search-bar-input');
  var clearBtn=wrapper.querySelector('.search-bar-clear');
  var dropdown=wrapper.querySelector('.search-bar-dropdown');
  var resultsBox=wrapper.querySelector('.search-bar-results');
  var activeIdx=-1;

  function showDropdown(){dropdown.classList.add('active');}
  function hideDropdown(){dropdown.classList.remove('active');activeIdx=-1;}
  function showEmpty(){resultsBox.innerHTML='<div class="search-bar-empty">Start typing to search...</div>';activeIdx=-1;}

  clearBtn.addEventListener('click',function(){input.value='';clearBtn.style.display='none';showEmpty();input.focus();});
  input.addEventListener('input',function(){
    clearBtn.style.display=this.value?'block':'none';
    search(this.value.trim());
  });
  input.addEventListener('focus',function(){
    if(this.value.trim().length>=2){search(this.value.trim());}
    else{showEmpty();showDropdown();}
  });
  document.addEventListener('click',function(e){if(!wrapper.contains(e.target))hideDropdown();});
  document.addEventListener('keydown',function(e){
    if(e.key==='k'&&(e.ctrlKey||e.metaKey)){e.preventDefault();input.focus();showDropdown();}
    if(e.key==='Escape')hideDropdown();
  });

  function highlight(text,q){
    if(!q)return esc(text);
    var re=new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi');
    return esc(text).replace(re,'<mark>$1</mark>');
  }
  function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML;}

  function search(q){
    if(!q||q.length<2){showEmpty();showDropdown();return;}
    var lq=q.toLowerCase(),hits=[];
    for(var i=0;i<idx.length;i++){
      var p=idx[i],score=0;
      var t=(p.title+' '+p.h1+' '+p.unit).toLowerCase();
      if(t.indexOf(lq)!==-1)score+=10;
      else if(lq.split(' ').every(function(w){return t.indexOf(w)!==-1;}))score+=8;
      if((p.kw||'').toLowerCase().indexOf(lq)!==-1)score+=6;
      if((p.desc||'').toLowerCase().indexOf(lq)!==-1)score+=4;
      var slug=p.slug.replace(/-/g,' ');
      if(slug.indexOf(lq)!==-1)score+=5;
      if(score>0)hits.push({page:p,score:score});
    }
    hits.sort(function(a,b){return b.score-a.score;});
    hits=hits.slice(0,15);
    if(!hits.length){resultsBox.innerHTML='<div class="search-bar-empty">No results for "'+esc(q)+'"</div>';activeIdx=-1;showDropdown();return;}
    var html='';
    for(var j=0;j<hits.length;j++){
      var h=hits[j].page;
      html+='<a class="search-bar-item" href="/pg-trb/'+esc(h.url)+'" data-idx="'+j+'"><div class="sbi-title">'+highlight(h.h1||h.title,q)+'</div>'+(h.unit?'<div class="sbi-unit">'+esc(h.unit)+'</div>':'')+(h.desc?'<div class="sbi-desc">'+highlight(h.desc,q)+'</div>':'')+'</a>';
    }
    resultsBox.innerHTML=html;activeIdx=-1;showDropdown();
  }

  input.addEventListener('keydown',function(e){
    var items=resultsBox.querySelectorAll('.search-bar-item');
    if(e.key==='ArrowDown'){e.preventDefault();activeIdx=Math.min(activeIdx+1,items.length-1);setActive(items);}
    else if(e.key==='ArrowUp'){e.preventDefault();activeIdx=Math.max(activeIdx-1,0);setActive(items);}
    else if(e.key==='Enter'&&activeIdx>=0&&items[activeIdx]){e.preventDefault();window.location.href=items[activeIdx].href;}
  });
  function setActive(items){for(var i=0;i<items.length;i++)items[i].classList.toggle('active',i===activeIdx);if(activeIdx>=0)items[activeIdx].scrollIntoView({block:'nearest'});}

  // --- Inject into navbar ---
  function inject(){
    document.querySelectorAll('.navbar').forEach(function(nav){
      if(nav.querySelector('.search-bar-wrap'))return;
      var container=nav.querySelector('.nav-content')||nav;
      container.appendChild(wrapper);
    });
  }

  // --- Load Index ---
  var jsonPath;
  var parts=location.pathname.split('/');
  var pgIdx=-1;
  for(var i=parts.length-1;i>=0;i--){if(parts[i]==='pg-trb'){pgIdx=i;break;}}
  if(pgIdx>=0){var up=parts.length-2-pgIdx;jsonPath='./'+'../'.repeat(up)+'search-index.json';}
  else{jsonPath='pg-trb/search-index.json';}
  fetch(jsonPath).then(function(r){return r.json();}).then(function(d){idx=d;inject();}).catch(function(){inject();});
})();
