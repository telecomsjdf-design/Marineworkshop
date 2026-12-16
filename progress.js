/* Marine Workshop virtual lab: progress on this device, result slips for the instructor, offline support. */
(function(){
  var K='mw-progress', NAME='mw-name';
  var TESTS={
    'quiz':     {name:'Engine quiz',             page:'engines.html#quiz',   pass:70},
    'fault':    {name:'Outboard fault finding',  page:'engines.html#fault',  pass:70},
    'service':  {name:'Outboard service order',  page:'engines.html#service',pass:70},
    'bat-test': {name:'Battery test',            page:'battery.html#test',   pass:70},
    'bat-fault':{name:'Battery fault finding',   page:'battery.html#faults', pass:70}
  };
  // which menu card belongs to which test
  var CARD={'engines:quiz':'quiz','engines:fault':'fault','engines:service':'service','battery:test':'bat-test','battery:faults':'bat-fault'};
  function load(){ try{ return JSON.parse(localStorage.getItem(K))||{}; }catch(e){ return {}; } }
  function save(d){ try{ localStorage.setItem(K,JSON.stringify(d)); }catch(e){} }
  function today(){ var d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  // short code that changes if any part of a result slip is edited
  function code(parts){ var s=parts.join('|')+'|mw-lab', h=2166136261>>>0; for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619)>>>0; }
    var h2=5381; for(var j=0;j<s.length;j++) h2=((h2*33)^s.charCodeAt(j))>>>0;
    return (h.toString(36)+h2.toString(36)).toUpperCase().slice(0,8); }
  function getName(){ try{ return localStorage.getItem(NAME)||''; }catch(e){ return ''; } }
  function setName(n){ n=String(n||'').replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,30); try{ localStorage.setItem(NAME,n); }catch(e){} return n; }
  var MW={
    TESTS:TESTS,
    page:(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index',
    visit:function(key){ var d=load(); d.v=d.v||{}; if(!d.v[key]){ d.v[key]=today(); save(d); } },
    record:function(test,score,max){ var d=load(); d.t=d.t||{}; var pct=max?Math.round(score/max*100):0, r=d.t[test]||{best:0,tries:0};
      r.tries++; r.last=pct; r.date=today(); if(pct>=r.best){ r.best=pct; r.bestScore=score+'/'+max; } d.t[test]=r; save(d); return r; },
    status:function(){ var d=load(), out={}; Object.keys(TESTS).forEach(function(k){ var r=(d.t||{})[k]; out[k]={best:r?r.best:null,tries:r?r.tries:0,passed:!!(r&&r.best>=TESTS[k].pass),date:r&&r.date}; }); return {tests:out,visits:d.v||{}}; },
    passedAll:function(){ var s=MW.status().tests; return Object.keys(TESTS).every(function(k){ return s[k].passed; }); },
    name:getName, setName:setName, code:code, today:today,
    // the text a student sends to the instructor; the instructor page reads and checks it
    slip:function(test,name,score,max,lines){ var pct=max?Math.round(score/max*100):0, date=today(), t=TESTS[test];
      return ['Marine Workshop result','Test: '+t.name,'Student: '+name,'Date: '+date].concat(lines||[])
        .concat(['Score: '+score+'/'+max+' ('+pct+'%) '+(pct>=t.pass?'PASS':'NOT YET PASSED'),'Check: '+code([t.name,name,score,max,date])]).join('\n'); },
    // name box + copy/send buttons, added under a result
    slipBox:function(test,score,max,lines){
      var wrap=document.createElement('div'); wrap.className='mwslip';
      wrap.innerHTML='<h3>Send your result to your instructor</h3><input type="text" maxlength="30" placeholder="Your full name" aria-label="Your full name"><div class="row"><button type="button" class="mw-copy">Copy result</button><button type="button" class="mw-send">Send…</button></div><pre hidden></pre><p class="mute mw-msg"></p>';
      var inp=wrap.querySelector('input'), pre=wrap.querySelector('pre'), msg=wrap.querySelector('.mw-msg');
      inp.value=getName();
      function text(){ var n=setName(inp.value); if(!n){ msg.textContent='Type your full name first.'; inp.focus(); return null; } var t=MW.slip(test,n,score,max,lines); pre.textContent=t; pre.hidden=false; return t; }
      wrap.querySelector('.mw-copy').onclick=function(){ var t=text(); if(!t) return; var fail=function(){ var r=document.createRange(); r.selectNodeContents(pre); var s=getSelection(); s.removeAllRanges(); s.addRange(r); msg.textContent='Selected. Copy it and paste it to your instructor.'; };
        if(navigator.clipboard) navigator.clipboard.writeText(t).then(function(){ msg.textContent='Copied. Paste it into a message to your instructor.'; },fail); else fail(); };
      wrap.querySelector('.mw-send').onclick=function(){ var t=text(); if(!t) return; if(navigator.share) navigator.share({title:'Marine Workshop result',text:t}).catch(function(){}); else wrap.querySelector('.mw-copy').click(); };
      return wrap; },
    // badges on menu cards
    badge:function(page,hash){ var s=MW.status(), test=CARD[page+':'+hash];
      if(test){ var r=s.tests[test]; if(r.best==null) return null; return {text:(r.passed?'✓ Passed · ':'')+'Best '+r.best+'%',ok:r.passed}; }
      return s.visits[page+':'+hash]?{text:'✓ Opened',ok:true}:null; }
  };
  window.MW=MW;
  var css=document.createElement('style');
  css.textContent='.mwslip{margin-top:14px;padding:12px;border:1px solid var(--line,#cdd6da);border-radius:12px}.mwslip h3{margin:0 0 8px}.mwslip input{width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border-radius:10px;border:1px solid var(--line,#cdd6da);background:var(--panel,#fff);color:inherit;margin-bottom:8px}.mwslip .row{display:flex;gap:8px;flex-wrap:wrap}.mwslip pre{white-space:pre-wrap;font-size:13px}'
    +'#hub .card .pg{position:relative;z-index:1;align-self:flex-start;font:700 12.5px/1 var(--body,inherit);padding:6px 10px;border-radius:999px;background:rgba(255,255,255,.75);color:#1d4a2c;margin-top:-10px}#hub .card .pg.no{color:#6b4b00}#hub .tone-dk .pg{background:rgba(255,255,255,.14);color:#d6f5e1}';
  (document.head||document.documentElement).appendChild(css);
  if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')) window.addEventListener('load',function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
})();
