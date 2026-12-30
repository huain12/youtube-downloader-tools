
(function(){
  var saved=null; try{saved=localStorage.getItem('vidscope-theme');}catch(e){}
  if(saved==='dark'||(!saved&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches))
    document.documentElement.setAttribute('data-theme','dark');
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.getElementById('themeBtn');
    function label(){b.textContent=document.documentElement.getAttribute('data-theme')==='dark'?'☀ Light':'☾ Dark';}
    if(b){label();b.addEventListener('click',function(){
      var d=document.documentElement.getAttribute('data-theme')==='dark';
      if(d)document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme','dark');
      try{localStorage.setItem('vidscope-theme',d?'light':'dark');}catch(e){} label();});}
    /* recent tools */
    var slug=document.body.getAttribute('data-tool');
    if(slug){try{
      var r=JSON.parse(localStorage.getItem('vidscope-recent')||'[]').filter(function(x){return x!==slug;});
      r.unshift(slug);localStorage.setItem('vidscope-recent',JSON.stringify(r.slice(0,4)));
    }catch(e){}}
    var rec=document.getElementById('recentTools');
    if(rec){try{
      var list=JSON.parse(localStorage.getItem('vidscope-recent')||'[]');
      var cards=list.map(function(s){return document.querySelector('[data-card="'+s+'"]');}).filter(Boolean);
      if(cards.length){rec.style.display='block';
        var grid=document.getElementById('recentGrid');
        cards.forEach(function(c){grid.appendChild(c.cloneNode(true));});}
    }catch(e){}}
    /* homepage search */
    var q=document.getElementById('toolSearch');
    if(q){q.addEventListener('input',function(){
      var v=q.value.trim().toLowerCase(),any=false;
      document.querySelectorAll('#allTools .toolcard').forEach(function(c){
        var hit=!v||c.textContent.toLowerCase().indexOf(v)>-1;
        c.style.display=hit?'':'none'; if(hit)any=true;});
      document.getElementById('noResults').style.display=any?'none':'block';
    });}
  });
  window.copyText=function(t,btn){
    function done(){if(btn){var o=btn.textContent;btn.textContent='Copied ✓';setTimeout(function(){btn.textContent=o;},1600);}}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,function(){fallback();});
    else fallback();
    function fallback(){var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();
      try{document.execCommand('copy');}catch(e){} document.body.removeChild(ta);done();}
  };
})();
