/* Visits today and who is online now, shared through the same Supabase project as the leaderboard.
   Each phone or computer has a random id (no names, no IP addresses). It checks in when a page opens and
   every minute while the page is on screen. "Online now" = checked in during the last 2½ minutes.
   Needs the "Visits" part of supabase.sql. Until then (or with no Supabase set up) nothing is shown. */
(function(){
  var CFG=window.BOARD_CFG||{}, url=(CFG.supabaseUrl||'').trim().replace(/\/+$/,'').replace(/\/rest\/v1$/,''), key=(CFG.supabaseKey||'').trim();
  var secret=/^sb_secret_/.test(key); try{ if(/^eyJ/.test(key)&&JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role==='service_role') secret=true; }catch(e){}
  var api={last:null,ok:null,subs:[],on:function(f){ this.subs.push(f); if(this.last||this.ok===false) f(this.last,this.ok); }};
  window.MWLive=api;
  if(!url||!key||secret||!window.fetch) { api.ok=false; return; }
  var dev; try{ dev=JSON.parse(localStorage.getItem('mw-device')); }catch(e){}
  if(!dev){ dev=Math.random().toString(36).slice(2,10)+Date.now().toString(36); try{ localStorage.setItem('mw-device',JSON.stringify(dev)); }catch(e){} }
  var page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  var head={apikey:key,'Content-Type':'application/json'}; if(/^eyJ/.test(key)) head.Authorization='Bearer '+key;
  var lastAt=0, timer=0, fails=0;
  function show(d){
    api.last=d; api.ok=true;
    var q=document.querySelectorAll('[data-live]');
    for(var i=0;i<q.length;i++){ var v=d[q[i].getAttribute('data-live')]; if(v!=null) q[i].textContent=v; }
    var w=document.querySelectorAll('[data-live-box]'); for(var j=0;j<w.length;j++) w[j].hidden=false;
    var on=document.querySelectorAll('[data-live-word]'); for(var k=0;k<on.length;k++){ var n=d[on[k].getAttribute('data-live-word')]; var p=on[k].getAttribute('data-plural')||''; on[k].textContent=n===1?on[k].getAttribute('data-one'):p; }
    api.subs.forEach(function(f){ try{ f(d,true); }catch(e){} });
  }
  function ping(isNew,away){
    lastAt=Date.now();
    return fetch(url+'/rest/v1/rpc/mw_ping',{method:'POST',headers:head,keepalive:!!away,
      body:JSON.stringify({p_device:String(dev).slice(0,64),p_page:page.slice(0,40),p_new:!!isNew,p_away:!!away})})
      .then(function(r){ if(!r.ok) throw r.status; return away?null:r.json(); })
      .then(function(d){ fails=0; if(d) show(d); })
      .catch(function(st){ fails++; if((st===404||fails>=2)&&api.ok!==true){ api.ok=false; api.subs.forEach(function(f){ try{ f(null,false); }catch(e){} }); } });
  }
  function tick(){ clearTimeout(timer); if(document.visibilityState!=='hidden') ping(false); timer=setTimeout(tick,60000); }
  ping(true); timer=setTimeout(tick,60000);
  document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible'&&Date.now()-lastAt>20000) tick(); });
  window.addEventListener('pagehide',function(){ ping(false,true); });
})();
