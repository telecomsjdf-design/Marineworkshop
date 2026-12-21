/* Marine Workshop virtual lab: progress on this device, result slips for the instructor, offline support. */
(function(){
  var K='mw-progress', NAME='mw-name';
  var TESTS={
    'quiz':     {name:'Engine quiz',             page:'engines.html#quiz',   pass:70},
    'fault':    {name:'Outboard fault finding',  page:'engines.html#fault',  pass:70},
    'service':  {name:'Outboard service order',  page:'engines.html#service',pass:70},
    'bat-test': {name:'Battery test',            page:'battery.html#test',   pass:70},
    'bat-fault':{name:'Battery fault finding',   page:'battery.html#faults', pass:70},
    'gen-quiz': {name:'Generator quiz',          page:'generator.html#quiz', pass:70},
    'gen-schem':{name:'Schematic reading test',  page:'generator.html#schem',pass:70},
    'sym-test': {name:'Circuit symbols test',    page:'symbols.html#test',   pass:70},
    'meter-test':{name:'Multimeter fault test',  page:'meter.html#test',     pass:70},
    'loto-test':{name:'Lock-out / tag-out test', page:'loto.html#test',      pass:70}
  };
  // which menu card belongs to which test
  var CARD={'engines:quiz':'quiz','engines:fault':'fault','engines:service':'service','battery:test':'bat-test','battery:faults':'bat-fault','generator:quiz':'gen-quiz','generator:schem':'gen-schem','battery:symtest':'sym-test','battery:metertest':'meter-test','generator:loto':'loto-test','battery:loto':'loto-test'};
  function load(){ try{ return JSON.parse(localStorage.getItem(K))||{}; }catch(e){ return {}; } }
  function save(d){ try{ localStorage.setItem(K,JSON.stringify(d)); }catch(e){} }
  function today(){ var d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  // short code that changes if any part of a result slip is edited
  function code(parts){ var s=parts.join('|')+'|mw-lab', h=2166136261>>>0; for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619)>>>0; }
    var h2=5381; for(var j=0;j<s.length;j++) h2=((h2*33)^s.charCodeAt(j))>>>0;
    return (h.toString(36)+h2.toString(36)).toUpperCase().slice(0,8); }
  function getName(){ try{ return localStorage.getItem(NAME)||''; }catch(e){ return ''; } }
  function setName(n){ n=String(n||'').replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,30); try{ localStorage.setItem(NAME,n); }catch(e){} return n; }
  // ---- results straight to the instructor, through the Supabase project in board-config.js ----
  var OUT='mw-outbox', CLS='mw-class', SENT='mw-sent';
  function lsGet(k,d){ try{ var v=JSON.parse(localStorage.getItem(k)); return v==null?d:v; }catch(e){ return d; } }
  function lsSet(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
  function sbCfg(){ var C=window.BOARD_CFG||{}, url=(C.supabaseUrl||'').trim().replace(/\/+$/,'').replace(/\/rest\/v1$/,''), key=(C.supabaseKey||'').trim();
    if(!url||!key||/^sb_secret_/.test(key)) return null;
    try{ if(/^eyJ/.test(key)&&JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role==='service_role') return null; }catch(e){}
    var h={apikey:key,'Content-Type':'application/json'}; if(/^eyJ/.test(key)) h.Authorization='Bearer '+key; return {url:url,h:h}; }
  function device(){ var d=lsGet('mw-device',null); if(!d){ d=Math.random().toString(36).slice(2,10)+Date.now().toString(36); lsSet('mw-device',d); } return String(d).slice(0,64); }
  function getClass(){ try{ return localStorage.getItem(CLS)||''; }catch(e){ return ''; } }
  function setClass(c){ c=String(c||'').replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,30); try{ localStorage.setItem(CLS,c); }catch(e){} return c; }
  function post(r){ var c=sbCfg(); if(!c||!window.fetch) return Promise.reject('off');
    return fetch(c.url+'/rest/v1/rpc/mw_result_send',{method:'POST',headers:c.h,body:JSON.stringify(r)}).then(function(x){ if(!x.ok) throw x.status; return true; }); }
  var flushing=null;
  function flush(){ if(flushing) return flushing; var l=lsGet(OUT,[]); if(!l.length||!sbCfg()) return Promise.resolve(0); var left=[], n=0;
    flushing=l.reduce(function(p,r){ return p.then(function(){ return post(r).then(function(){ n++; markSent(r.p_code); },function(st){ if(!(st===400||st===409||st===422)) left.push(r); }); }); },Promise.resolve())
      .then(function(){ var now=lsGet(OUT,[]).filter(function(x){ return l.indexOf(x)<0&&!l.some(function(y){ return y.p_code===x.p_code; }); }); lsSet(OUT,left.concat(now)); flushing=null; return n; });
    return flushing; }
  function markSent(code){ var s=lsGet(SENT,[]); if(s.indexOf(code)<0){ s.push(code); lsSet(SENT,s.slice(-200)); } }
  function sendResult(test,name,cls,score,max,lines){ var t=TESTS[test], date=today(), code=codeOf(t.name,name,score,max,date);
    var r={p_device:device(),p_class:cls||'',p_name:name,p_test:t.name,p_score:score,p_max:max,p_day:date,p_code:code,p_lines:(lines||[]).join('\n').slice(0,600)};
    if(lsGet(SENT,[]).indexOf(code)>=0) return Promise.resolve('already');
    return post(r).then(function(){ markSent(code); return 'sent'; },function(st){
      if(st===400||st===409||st===422) return 'refused';
      var l=lsGet(OUT,[]); if(!l.some(function(x){ return x.p_code===code; })) l.push(r); lsSet(OUT,l.slice(-50)); return 'queued'; }); }
  function codeOf(a,b,c,d,e){ return code([a,b,c,d,e]); }
  var MW={
    TESTS:TESTS,
    page:(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index',
    // the last section opened, for the Continue card on the Home page
    last:function(){ return lsGet('mw-last',null); },
    visit:function(key){ lsSet('mw-last',{k:key,t:Date.now()}); var d=load(); d.v=d.v||{}; if(!d.v[key]){ d.v[key]=today(); save(d); } },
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
      var online=!!sbCfg(), wrap=document.createElement('div'); wrap.className='mwslip';
      wrap.innerHTML='<h3>Send your result to your instructor</h3><div class="mwin"><input type="text" class="mw-n" maxlength="30" placeholder="Your full name" aria-label="Your full name" autocomplete="name"><input type="text" class="mw-c" maxlength="30" placeholder="Class (if your instructor gave you one)" aria-label="Class"></div>'
        +'<div class="row">'+(online?'<button type="button" class="mw-go">Send to instructor</button>':'')+'<button type="button" class="mw-copy">Copy result</button><button type="button" class="mw-send">Share…</button></div><pre hidden></pre><p class="mute mw-msg" aria-live="polite"></p>';
      var inp=wrap.querySelector('.mw-n'), cin=wrap.querySelector('.mw-c'), pre=wrap.querySelector('pre'), msg=wrap.querySelector('.mw-msg'), go=wrap.querySelector('.mw-go');
      inp.value=getName(); cin.value=getClass(); if(!online) cin.hidden=true;
      function text(){ var n=setName(inp.value); if(!n){ msg.textContent='Type your full name first.'; inp.focus(); return null; } var t=MW.slip(test,n,score,max,lines); pre.textContent=t; pre.hidden=false; return t; }
      function send(auto){ var n=setName(inp.value), c=setClass(cin.value); if(!n){ if(!auto){ msg.textContent='Type your full name first.'; inp.focus(); } return; }
        go.disabled=true; go.textContent='Sending…';
        sendResult(test,n,c,score,max,lines).then(function(st){ go.disabled=false;
          if(st==='sent'||st==='already'){ go.textContent='Sent ✓'; go.classList.add('done'); msg.textContent=(st==='sent'?'Sent to your instructor as ':'Already sent to your instructor as ')+n+(c?' ('+c+')':'')+'.'; }
          else if(st==='queued'){ go.textContent='Send to instructor'; msg.textContent='No signal. It is saved and will send by itself when you are back online.'; }
          else { go.textContent='Send to instructor'; msg.textContent='That could not be sent. Use Copy result instead.'; } }); }
      if(go){ go.onclick=function(){ send(false); };
        [inp,cin].forEach(function(x){ x.addEventListener('input',function(){ go.textContent='Send to instructor'; go.classList.remove('done'); }); });
        if(getName()) setTimeout(function(){ send(true); },0);   // the name is known: send it straight away
        else msg.textContent='Type your name and tap Send to instructor.'; }
      wrap.querySelector('.mw-copy').onclick=function(){ var t=text(); if(!t) return; var fail=function(){ var r=document.createRange(); r.selectNodeContents(pre); var s=getSelection(); s.removeAllRanges(); s.addRange(r); msg.textContent='Selected. Copy it and paste it to your instructor.'; };
        if(navigator.clipboard) navigator.clipboard.writeText(t).then(function(){ msg.textContent='Copied. Paste it into a message to your instructor.'; },fail); else fail(); };
      wrap.querySelector('.mw-send').onclick=function(){ var t=text(); if(!t) return; if(navigator.share) navigator.share({title:'Marine Workshop result',text:t}).catch(function(){}); else wrap.querySelector('.mw-copy').click(); };
      var rc=MW.review.count(); if(rc){ var rv=document.createElement('a'); rv.className='mwrev'; rv.href='review.html'; rv.innerHTML='<b>Review my mistakes</b><span>'+rc+' answer'+(rc===1?'':'s')+' to put right. Get each one right twice to clear it.</span><i aria-hidden="true">→</i>'; wrap.appendChild(rv); }
      return wrap; },
    sendResult:sendResult, flush:flush, className:getClass, setClass:setClass,
    // ---- daily streak: answer the day's 3 short questions to keep it going ----
    dayNum:function(ds){ var p=(ds||today()).split('-'); return Math.round(Date.UTC(+p[0],+p[1]-1,+p[2])/86400000); },
    streak:function(){ var d=load(), s=d.s||{count:0,best:0,last:null,total:0}, t=MW.dayNum(), last=s.last?MW.dayNum(s.last):null;
      var alive=last!=null&&(t-last)<=1;
      return {count:alive?s.count:0,best:s.best||0,doneToday:last===t,total:s.total||0,last:s.last}; },
    dailyDone:function(right,of){ var d=load(), s=d.s||{count:0,best:0,last:null,total:0}, t=MW.dayNum(), last=s.last?MW.dayNum(s.last):null;
      if(last===t) return MW.streak();
      s.count=(last===t-1)?s.count+1:1; s.best=Math.max(s.best||0,s.count); s.last=today(); s.total=(s.total||0)+1;
      s.right=(s.right||0)+right; s.asked=(s.asked||0)+of; d.s=s; save(d); return MW.streak(); },
    // the same 3 questions for everyone on a given day
    // the same 3 questions for everyone on a given day; the whole bank is used before any question repeats
    dailyPick:function(n,ds){ var x=2654435761>>>0, idx=[], i; var rnd=function(){ x^=x<<13; x>>>=0; x^=x>>>17; x^=x<<5; x>>>=0; return x/4294967296; };
      for(i=0;i<n;i++) idx.push(i); for(i=n-1;i>0;i--){ var j=Math.floor(rnd()*(i+1)), t=idx[i]; idx[i]=idx[j]; idx[j]=t; }
      var start=(MW.dayNum(ds)*3)%n, out=[]; for(i=0;i<3;i++) out.push(idx[(start+i)%n]); return out; },
    // ---- review my mistakes: every wrong answer in any test comes back until it is right twice ----
    review:(function(){ var RK='mw-review';
      function ld(){ var d=lsGet(RK,null); if(!d||!d.items) d={items:[],done:0}; return d; }
      function sv(d){ lsSet(RK,d); try{ window.dispatchEvent(new CustomEvent('mw-review',{detail:d.items.length})); }catch(e){} }
      function key(test,q){ return code([test,String(q).replace(/<[^>]*>/g,'')]); }
      return {
        // it: {q, o:[options], a: index of the right one, why, img (svg html), imgc, oimg:[svg html], u (page to practise it)}
        miss:function(test,it){ if(!it||!it.o||it.a==null||!TESTS[test]) return; var d=ld(), k=key(test,it.key||it.q), f=null;
          for(var i=0;i<d.items.length;i++) if(d.items[i].k===k){ f=d.items.splice(i,1)[0]; break; }
          var x={k:k,t:test,q:it.q,o:it.o.slice(0,6),a:it.a,why:it.why||'',img:it.img||'',imgc:it.imgc||'',oimg:it.oimg||null,u:it.u||TESTS[test].page,n:0,m:(f?f.m:0)+1,d:today()};
          d.items.push(x); if(d.items.length>150) d.items=d.items.slice(-150); sv(d); },
        // answered right in the test itself: counts as one of the two
        got:function(test,q){ var d=ld(), k=key(test,q); for(var i=0;i<d.items.length;i++) if(d.items[i].k===k){ MW.review.answer(k,true); return; } },
        answer:function(k,ok){ var d=ld(); for(var i=0;i<d.items.length;i++){ var x=d.items[i]; if(x.k!==k) continue;
            if(ok){ x.n=(x.n||0)+1; if(x.n>=2){ d.items.splice(i,1); d.done=(d.done||0)+1; sv(d); return 'cleared'; } }
            else { x.n=0; x.m=(x.m||1)+1; }
            x.seen=today(); sv(d); return ok?'once':'again'; } return null; },
        list:function(){ return ld().items.slice(); },
        count:function(){ return ld().items.length; },
        done:function(){ return ld().done||0; }
      }; })(),
    // ---- badges ----
    badges:function(){ var S=MW.status(), st=MW.streak(), v=S.visits, T=S.tests, sv=function(k){ return !!v[k]; };
      var anyVisit=Object.keys(v).length>0;
      var L=[
        ['deck','⚓','Deck hand','Open any lab.',anyVisit],
        ['explore','🔍','Engine explorer','Open all four engines: 4-stroke, 2-stroke, diesel and outboard.',['four','two','diesel','outboard'].every(function(h){ return sv('engines:'+h); })],
        ['spark','🔋','Spark starter','Open Learn and Practice in the battery lab.',sv('battery:learn')&&sv('battery:practice')],
        ['daily','📅','First daily','Answer your first daily questions.',st.total>=1],
        ['roll','🔥','On a roll','Keep a 3-day streak.',st.best>=3],
        ['week','🌊','Week at sea','Keep a 7-day streak.',st.best>=7],
        ['month','🏆','Iron routine','Keep a 30-day streak.',st.best>=30],
        ['quiz','🧠','Quiz ace','Pass the engine quiz (70%+).',T['quiz'].passed],
        ['fault','🛠️','Troubleshooter','Pass outboard fault finding.',T['fault'].passed],
        ['service','🔧','Spanner hand','Pass outboard service order.',T['service'].passed],
        ['bat-test','⚡','Bank builder','Pass the battery test.',T['bat-test'].passed],
        ['bat-fault','🔦','Fault finder','Pass battery fault finding.',T['bat-fault'].passed],
        ['onload','💡','Lights on','Start the generator and put it on load.',sv('generator:onload')],
        ['gen-quiz','⚙️','Power maker','Pass the generator quiz.',T['gen-quiz'].passed],
        ['gen-schem','📐','Drawing reader','Pass the schematic reading test.',T['gen-schem'].passed],
        ['sym-test','🔌','Symbol reader','Pass the circuit symbols test.',T['sym-test'].passed],
        ['meter-test','🔧','Fault finder','Pass the multimeter fault test.',T['meter-test'].passed],
        ['loto-test','🔒','Locked out','Pass the lock-out / tag-out test.',T['loto-test'].passed],
        ['review','🔁','Second look','Clear 10 mistakes in Review my mistakes.',MW.review.done()>=10],
        ['chief','⭐','Chief engineer','Pass all ten tests.',Object.keys(TESTS).every(function(k){ return T[k].passed; })]
      ];
      return L.map(function(b){ return {id:b[0],icon:b[1],name:b[2],how:b[3],earned:!!b[4]}; }); },
    // badges on menu cards
    badge:function(page,hash){ var s=MW.status(), test=CARD[page+':'+hash];
      if(test){ var r=s.tests[test]; if(r.best==null) return null; return {text:(r.passed?'✓ Passed · ':'')+'Best '+r.best+'%',ok:r.passed}; }
      return s.visits[page+':'+hash]?{text:'✓ Opened',ok:true}:null; }
  };
  window.MW=MW;
  var css=document.createElement('style');
  css.textContent='.mwrev{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;margin-top:12px;padding:12px 14px;border-radius:12px;background:rgba(242,183,5,.14);border:1px solid rgba(242,183,5,.55);color:inherit;text-decoration:none}.mwrev b{font-size:15.5px}.mwrev span{grid-column:1;font-size:14px;opacity:.8}.mwrev i{grid-row:1/3;grid-column:2;font-style:normal;font-weight:800;font-size:18px}'+'.mwslip{margin-top:14px;padding:12px;border:1px solid var(--line,#cdd6da);border-radius:12px}.mwslip h3{margin:0 0 8px}.mwslip input{width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border-radius:10px;border:1px solid var(--line,#cdd6da);background:var(--panel,#fff);color:inherit;margin-bottom:8px}.mwslip .mwin{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));column-gap:8px}.mwslip .mw-go{background:var(--accent,#f2b705);color:var(--on,#10202e);border-color:var(--accent,#f2b705);font-weight:700}.mwslip .mw-go.done{background:#1c7a46;border-color:#1c7a46;color:#fff}.mwslip .row{display:flex;gap:8px;flex-wrap:wrap}.mwslip pre{white-space:pre-wrap;font-size:13px}'
    +'#hub .card .pg{position:relative;z-index:1;align-self:flex-start;font:700 12.5px/1 var(--body,inherit);padding:6px 10px;border-radius:999px;background:rgba(255,255,255,.75);color:#1d4a2c;margin-top:-10px}#hub .card .pg.no{color:#6b4b00}#hub .tone-dk .pg{background:rgba(255,255,255,.14);color:#d6f5e1}';
  (document.head||document.documentElement).appendChild(css);
  if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')) window.addEventListener('load',function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
  // results saved while there was no signal go out as soon as there is
  window.addEventListener('load',function(){ setTimeout(flush,1500); }); window.addEventListener('online',function(){ flush(); });
})();
