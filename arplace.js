/* Marine Workshop: the short step before AR opens on a phone.
   Why it is here: the phone puts a model on the first flat surface it is sure about. Beside a table that is often the
   floor, seen past the edge. The model is then drawn on top of the table picture but stands about 90 cm lower, so it
   looks right until the phone moves, then slides. So: pick table or floor, get a model that fits, aim the right way,
   and check it. Sizes come from the model files (written by placing.py). */
(function(){
  'use strict';
  var SIZES={"battery-parallel":{"floor":[78,25,32],"table":[30,10,13]},"battery-series":{"floor":[78,24,32],"table":[30,9,13]},"battery-series-parallel":{"floor":[51,25,60],"table":[25,12,30]},"diesel":{"floor":[55,61,19],"table":[27,30,10]},"diesel-xray":{"floor":[55,61,19],"table":[27,30,10]},"four-stroke":{"floor":[48,65,23],"table":[22,30,11]},"four-stroke-xray":{"floor":[48,65,23],"table":[22,30,11]},"genset":{"floor":[323,119,156],"table":[30,11,15]},"genset-xray":{"floor":[323,118,156],"table":[30,11,15]},"outboard":{"floor":[147,189,70],"table":[23,30,11]},"outboard-xray":{"floor":[147,189,69],"table":[23,30,11]},"two-stroke":{"floor":[52,58,23],"table":[27,30,12]},"two-stroke-xray":{"floor":[52,58,23],"table":[27,30,12]}};
  var KEY='mw-ar-place', box=null, opt=null, mode='table', back=null;
  function recall(){ try{ var v=localStorage.getItem(KEY); return v==='floor'?'floor':'table'; }catch(e){ return 'table'; } }
  function keep(v){ try{ localStorage.setItem(KEY,v); }catch(e){} }

  var css='#arPlace{position:fixed;inset:0;z-index:1200;display:flex;align-items:flex-end;justify-content:center;background:rgba(6,14,20,.55);font-family:var(--body,Inter,system-ui,sans-serif);opacity:0;transition:opacity .2s}'+
  '#arPlace.on{opacity:1}#arPlace[hidden],#arPlace [hidden]{display:none!important}'+
  '#arPlace .pc{box-sizing:border-box;width:min(520px,100%);max-height:calc(100% - env(safe-area-inset-top,0px) - 10px);overflow-y:auto;overscroll-behavior:contain;background:var(--panel,#fff);color:var(--ink,var(--fg,#152127));border-radius:24px 24px 0 0;padding:16px max(16px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));box-shadow:0 -10px 40px rgba(0,0,0,.35);transform:translateY(24px);transition:transform .25s cubic-bezier(.2,.8,.3,1)}'+
  '#arPlace.on .pc{transform:none}'+
  '@media (min-width:640px){#arPlace{align-items:center}#arPlace .pc{border-radius:24px}}'+
  '#arPlace .ph{display:flex;align-items:center;gap:10px;margin:0 0 12px}#arPlace h3{flex:1;margin:0;font:800 19px/1.25 var(--body,Inter,system-ui,sans-serif);color:inherit;letter-spacing:-.2px;text-wrap:balance}'+
  '#arPlace .px{flex:none;width:44px;height:44px;margin:-6px -8px -6px 0;border:0;border-radius:50%;background:transparent;color:inherit;display:grid;place-items:center;cursor:pointer}#arPlace .px svg{width:22px;height:22px}'+
  '#arPlace .po{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 14px}'+
  '#arPlace .po button{display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;text-align:left;padding:0 0 11px;border:2px solid var(--line,#d5dde1);border-radius:16px;background:var(--panel,#fff);color:inherit;cursor:pointer;overflow:hidden;font:inherit}'+
  '#arPlace .po button[aria-checked="true"]{border-color:var(--accent,#f2b705);box-shadow:0 0 0 2px var(--accent,#f2b705)}'+
  '#arPlace .po button:disabled{opacity:.5;cursor:default}#arPlace .po svg{display:block;width:100%;height:auto;background:#dfe8ec}'+
  '#arPlace .po b{display:block;padding:9px 12px 0;font:750 15.5px/1.2 var(--body,Inter,system-ui,sans-serif)}#arPlace .po span{display:block;padding:3px 12px 0;font:500 13px/1.35 var(--body,Inter,system-ui,sans-serif);color:var(--mute,#5b6b74)}'+
  '#arPlace ol{list-style:none;margin:0 0 12px;padding:0;counter-reset:s}#arPlace li{counter-increment:s;position:relative;padding:0 0 9px 36px;font:500 15px/1.42 var(--body,Inter,system-ui,sans-serif)}#arPlace li:last-child{padding-bottom:0}'+
  '#arPlace li::before{content:counter(s);position:absolute;left:0;top:-1px;width:25px;height:25px;border-radius:50%;background:var(--ink,#152127);color:var(--panel,#fff);font:750 13px/25px var(--body,Inter,system-ui,sans-serif);text-align:center}'+
  '#arPlace li b{font-weight:750}'+
  '#arPlace .tip{margin:0 0 14px;padding:10px 12px;border-radius:12px;background:rgba(242,183,5,.16);font:500 14px/1.42 var(--body,Inter,system-ui,sans-serif)}#arPlace .tip b{font-weight:750}'+
  '#arPlace .go{display:block;width:100%;min-height:52px;border:0;border-radius:15px;background:var(--accent,#f2b705);color:var(--on,#1b1500);font:800 16.5px/1.2 var(--body,Inter,system-ui,sans-serif);cursor:pointer}'+
  '#arPlace .pf{position:sticky;bottom:calc(-1*max(16px,env(safe-area-inset-bottom,0px)));z-index:2;margin:0 -16px calc(-1*max(16px,env(safe-area-inset-bottom,0px)));padding:10px 16px max(16px,env(safe-area-inset-bottom,0px));background:linear-gradient(transparent,var(--panel,#fff) 10px)}#arPlace .tip{margin-bottom:4px!important}'+
  '#arPlace .two{display:grid;gap:9px}#arPlace .alt{display:block;width:100%;min-height:48px;border:1.5px solid var(--line,#cbd5da);border-radius:15px;background:transparent;color:inherit;font:700 15.5px/1.2 var(--body,Inter,system-ui,sans-serif);cursor:pointer}'+
  '#arPlace p{margin:0 0 14px;font:500 15px/1.45 var(--body,Inter,system-ui,sans-serif)}'+
  '#arPlace .why{display:block;width:100%;height:auto;border-radius:14px;margin:0 0 12px;background:#dfe8ec}'+
  '#arPlace button:focus-visible{outline:3px solid var(--accent,#f2b705);outline-offset:2px}'+
  '#arPlace h3:focus{outline:none}'+
  '@media (prefers-reduced-motion:reduce){#arPlace,#arPlace .pc{transition:none}}';

  /* drawings: fixed colours on their own pale ground, so they read the same in dark mode */
  var M='<g><rect x="-13" y="-5" width="26" height="5" rx="1" fill="#33434c"/><rect x="-9" y="-27" width="18" height="22" rx="2" fill="#8fa4b0"/><path d="M-9-27h4v22h-4zM5-27h4v22h-4z" fill="#c4432a"/><rect x="-10" y="-33" width="20" height="7" rx="2" fill="#dfe5e8" stroke="#6d7e88"/><rect x="-4.500" y="-20" width="9" height="5" rx="1" fill="#eef2f4" stroke="#6d7e88" stroke-width=".8"/></g>';
  var TABLE='<svg viewBox="0 0 170 104" aria-hidden="true"><rect y="86" width="170" height="18" fill="#c3cfd5"/><rect x="18" y="55" width="134" height="7" rx="2" fill="#7a5a3a"/><path d="M28 62v32M142 62v32" stroke="#5f452b" stroke-width="6"/><g transform="translate(85 55)">'+M+'</g></svg>';
  var FLOOR='<svg viewBox="0 0 170 104" aria-hidden="true"><rect y="80" width="170" height="24" fill="#c3cfd5"/><path d="M0 80h170" stroke="#9fb0b8" stroke-width="1.500"/><g transform="translate(112 92) scale(1.95)">'+M+'</g><g fill="#33434c"><circle cx="38" cy="26" r="8"/><path d="M29 38q9-5 18 0l3 24h-5l-1 30h-5l-1-26-1 26h-5l-1-30h-5z"/></g></svg>';
  var WHY='<svg class="why" viewBox="0 0 340 176" role="img" aria-label="Side view: the phone looks at the table, but the model stands on the floor below it, so it slides across the table when the phone moves">'+
    '<rect y="154" width="340" height="22" fill="#c3cfd5"/>'+
    '<rect x="96" y="82" width="216" height="8" rx="2" fill="#7a5a3a"/><path d="M110 90v64M298 90v64" stroke="#5f452b" stroke-width="7"/>'+
    '<path d="M58 34L252 128" stroke="#c4291c" stroke-width="2.500" stroke-dasharray="6 5"/>'+
    '<g transform="translate(252 154) scale(1.15)">'+M+'</g>'+
    '<g transform="translate(165 82) scale(.72)" opacity=".32">'+M+'</g>'+
    '<rect x="42" y="16" width="16" height="32" rx="3.500" fill="#152127" transform="rotate(24 50 32)"/>'+
    '<g font-family="Inter,Arial,sans-serif" font-weight="700" font-size="12"><text x="76" y="24" fill="#152127">Your phone</text><text x="196" y="50" fill="#33434c" text-anchor="middle">Looks like it is here</text><path d="M178 55l-9 6" stroke="#33434c" stroke-width="1.500"/><text x="224" y="170" fill="#a01f14" text-anchor="end">Really here, on the floor</text></g></svg>';
  var X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  function dim(k,which){ var s=SIZES[k]&&SIZES[k][which]; if(!s) return ''; var f=function(v){ return v>=100?(v/100).toFixed(1)+' m':v+' cm'; };
    var w=Math.max(s[0],s[2]); return s[1]>=w?f(s[1])+' tall':f(w)+' long'; }
  function big(k){ var s=SIZES[k]&&SIZES[k].floor; return s&&Math.max(s[0],s[2])>250; }

  function steps(){
    if(mode==='table') return '<li><b>Fill the screen with the table.</b> Hold the phone about an arm’s length away, tilted down. Keep the floor out of the picture.</li>'+
      '<li><b>Move the phone slowly</b> from side to side until the model lands.</li>'+
      '<li><b>Check it.</b> Lean to one side. If the model stays on its spot, it is planted. If it slides, close AR and start again. Pinch to make it bigger.</li>';
    return '<li><b>Stand up and aim at clear floor</b> about 2 metres in front of you.'+(big(opt.name)?' This one is full size, so you need a space of about 4 by 2 metres.':'')+' Keep tables out of the picture.</li>'+
      '<li><b>Move the phone slowly</b> from side to side until the model lands.</li>'+
      '<li><b>Walk around it.</b> Walk, do not swing the phone: fast swings make any AR lose its place.</li>'; }
  function tip(){ return mode==='table'?'<b>Shiny counter?</b> Lay a newspaper or chart flat on it and aim at that. Phones lose their place on surfaces that shine.'
    :'<b>Shiny or plain tiles?</b> Aim at a mat, a grating or a joint in the floor, with the lights on.'; }

  function shell(title,body){
    if(!box){ var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
      box=document.createElement('div'); box.id='arPlace'; box.hidden=true; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-labelledby','arPlaceT');
      box.addEventListener('click',function(e){ if(e.target===box) close(); });
      box.addEventListener('keydown',function(e){ if(e.key==='Escape'){ e.stopPropagation(); close(); return; }
        if(e.key!=='Tab') return; var f=box.querySelectorAll('button:not([tabindex="-1"])'), a=f[0], z=f[f.length-1], c=document.activeElement;
        if(e.shiftKey&&(c===a||!box.contains(c)||c.id==='arPlaceT')){ e.preventDefault(); z.focus(); } else if(!e.shiftKey&&c===z){ e.preventDefault(); a.focus(); } });
      document.body.appendChild(box); }
    box.innerHTML='<div class="pc"><div class="ph"><h3 id="arPlaceT" tabindex="-1">'+title+'</h3><button type="button" class="px" aria-label="Close">'+X+'</button></div>'+body+'</div>';
    box.querySelector('.px').onclick=close;
    if(box.hidden){ box.hidden=false; void box.offsetWidth; } box.classList.add('on');
    box.querySelector('.pc').scrollTop=0; box.querySelector('h3').focus({preventScroll:true}); }

  function choose(){
    var off=navigator.onLine===false; if(off) mode='table';   // Save for offline keeps the table size only
    shell('Where are you putting it?',
      '<div class="po" role="radiogroup" aria-labelledby="arPlaceT">'+
      '<button type="button" role="radio" data-m="table">'+TABLE+'<b>On a table</b><span>Small, '+dim(opt.name,'table')+'</span></button>'+
      '<button type="button" role="radio" data-m="floor"'+(off?' disabled':'')+'>'+FLOOR+'<b>On the floor</b><span>'+(off?'Full size needs signal':'Full size, '+dim(opt.name,'floor'))+'</span></button></div>'+
      '<ol></ol><div class="tip"></div><div class="pf"><button type="button" class="go">Start AR</button></div>');
    var bs=box.querySelectorAll('.po button');
    function draw(){ Array.prototype.forEach.call(bs,function(b){ var on=b.dataset.m===mode; b.setAttribute('aria-checked',String(on)); b.tabIndex=on?0:-1; });
      box.querySelector('ol').innerHTML=steps(); box.querySelector('.tip').innerHTML=tip(); }
    Array.prototype.forEach.call(bs,function(b,i){ b.onclick=function(){ mode=b.dataset.m; keep(mode); draw(); };
      b.onkeydown=function(e){ if(/^Arrow/.test(e.key)){ e.preventDefault(); var o=bs[1-i]; if(o.disabled) return; o.click(); o.focus(); } }; });
    box.querySelector('.go').onclick=start; draw(); }

  // opened from the tap itself: phones only open AR straight from a tap
  function start(){ var m=mode; opt.start(m); setTimeout(after,900); }

  // waiting underneath when AR is closed
  function after(){ if(!opt||!box||box.hidden) return;
    shell('Did it stay where you put it?','<div class="two"><button type="button" class="go" data-a="yes">Yes, it stayed</button><button type="button" class="alt" data-a="no">No, it slid when I moved</button><button type="button" class="alt" data-a="again">Open AR again</button></div>');
    box.querySelector('[data-a=yes]').onclick=close; box.querySelector('[data-a=no]').onclick=slid; box.querySelector('[data-a=again]').onclick=choose; }

  function slid(){
    var t=mode==='table';
    shell(t?'It is probably standing on the floor':'The phone lost its place',
      (t?WHY+'<p>If the phone finds the floor first, it stands the model there. It is still drawn over the table, so it looks right until you move.</p>'
        :'<p>AR follows small details on the floor. Shiny tiles, dim light and quick swings hide them, and the model drifts.</p>')+
      '<ol>'+(t?'<li>Get close, so <b>only the table</b> is in the picture before you start.</li><li>Lay a <b>newspaper or chart</b> on a shiny counter and aim at it.</li><li>Still sliding? Use <b>On the floor</b> and stand back.</li>'
        :'<li>Turn the lights on and aim at a mat, a grating or a joint in the floor.</li><li>Give it a few seconds of slow movement before you walk.</li><li>If it jumps, close AR and start again.</li>')+'</ol>'+
      '<div class="pf"><button type="button" class="go">Try again</button></div>');
    box.querySelector('.go').onclick=choose; }

  function close(){ if(!box||box.hidden) return; box.classList.remove('on'); box.hidden=true; box.innerHTML=''; opt=null; if(back&&back.focus) try{ back.focus({preventScroll:true}); }catch(e){} back=null; }

  /* open({name:'four-stroke', start:function(mode){ ... open the phone's AR viewer ... }}) */
  window.MWPlace={ sizes:SIZES, isOpen:function(){ return !!(box&&!box.hidden); }, close:close,
    open:function(o){ opt=o; mode=recall(); back=document.activeElement; choose(); } };
})();
