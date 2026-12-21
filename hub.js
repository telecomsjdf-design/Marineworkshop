/* Marine Workshop: the section menus (Technician, Engineer, Generator).
   Groups the cards into Learn, Practise and Test, shows the real models, marks what is done
   and points to what comes next. The page's own menu code still opens the sections. */
(function(){
  'use strict';
  var hub=document.getElementById('hub'); if(!hub) return;
  var page=(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
  var IMG={engines:{four:'four',two:'two',diesel:'diesel',outboard:'outboard'},battery:{learn:'battery'},generator:{learn:'genset'}}[page]||{};
  var RENAME={battery:{learn:'Wire a battery bank',practice:'Wiring practice',faults:'Battery faults',test:'Battery wiring test'}}[page]||{};
  var css=document.createElement('style');
  css.textContent=''+
  'html body #hub{max-width:1040px;margin:4px auto 0;padding-bottom:12px}'+
  'html body header{border-bottom:0!important}'+
  'html body #hub .eyebrow{margin:6px 0 4px;color:var(--mute,#56676f)}'+
  'html body #hub h2{font-size:clamp(30px,7.6vw,42px);letter-spacing:-.03em;margin:0 0 6px;text-wrap:balance}'+
  'html body #hub .sub{font-size:16px;line-height:1.45;margin:0 0 14px;max-width:52ch}'+
  '#hub .hprog{display:flex;align-items:center;gap:12px;margin:0 0 6px;font:650 14px Inter,system-ui,sans-serif;color:var(--mute,#56676f)}'+
  '#hub .hprog i{flex:1 1 auto;max-width:320px;height:7px;border-radius:9px;background:color-mix(in srgb,var(--ink,#152127) 12%,transparent);overflow:hidden}#hub .hprog i b{display:block;height:100%;border-radius:9px;background:#f2b705;transition:width .7s cubic-bezier(.2,.8,.2,1)}'+
  '#hub .hprog span b{color:var(--ink,#152127)}'+
  '#hub .hg{margin-top:20px}'+
  'html body #hub .hg h3{font:800 20px/1.2 var(--head,"Inter Tight",Inter,sans-serif);letter-spacing:-.02em;margin:0 0 10px;color:var(--ink,#152127)}'+
  'html body #hub .cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0}'+
  /* a normal card: tinted icon, name, one line */
  'html body #hub .card{min-height:0;padding:14px;border-radius:20px;gap:3px;justify-content:flex-start;background:var(--panel,#fff);border:1px solid var(--line,#d5dde1);box-shadow:0 1px 2px rgba(10,25,40,.04);transition:transform .18s cubic-bezier(.2,.9,.3,1),box-shadow .18s,border-color .18s}'+
  '@media(hover:hover){html body #hub .card:hover{transform:translateY(-3px);box-shadow:0 14px 30px -14px rgba(10,25,40,.35)}}'+
  'html body #hub .card:active{transform:scale(.98)}'+
  'html body #hub .card .ico{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;margin-bottom:9px;overflow:hidden}'+
  'html body #hub .card .ico .art{position:static!important;width:40px!important;height:40px!important;min-height:0!important;max-height:none!important;max-width:none!important;opacity:1!important}'+
  ['t1','t2','t3','t4','t5','t6'].map(function(t){ return 'html body #hub .tone-'+t+' .ico{background:var(--'+t+')}html body #hub .card.tone-'+t+':not(.rend){background:var(--panel,#fff)}html body #hub .card.tone-'+t+' .sb{color:var(--mute,#56676f)}'; }).join('')+
  'html body #hub .card .nm{font-size:17.5px;line-height:1.18;letter-spacing:-.01em;max-width:none}'+
  'html body #hub .card .rw{display:block}html body #hub .card .sb{font-size:13.5px;line-height:1.35}'+
  'html body #hub .card .gb{display:none}'+
  'html body #hub .card .pg{margin:8px 0 0;padding:5px 9px;font-size:11.5px;order:5;background:rgba(28,122,70,.12);color:#1c7a46}html body #hub .card .pg.no{background:rgba(242,183,5,.18);color:#7a5600}'+
  '#hub .card .nx{order:6;align-self:flex-start;margin-top:8px;font:800 11.5px/1 Inter,system-ui,sans-serif;padding:6px 10px;border-radius:99px;background:#f2b705;color:#1d1d1f}'+
  'html body #hub .card.next{border-color:#f2b705;box-shadow:0 0 0 1px #f2b705}'+
  /* a card with the real model on it */
  'html body #hub .card.rend{min-height:252px;justify-content:flex-end;background:radial-gradient(ellipse at 50% 34%,#2c4a68 0%,#12202e 60%,#0d1822 100%);border-color:#0d1822;color:#fff;isolation:isolate}'+
  'html body #hub .card.rend.r1{background:radial-gradient(ellipse at 50% 34%,#5b4417 0%,#1d1a14 62%,#12110e 100%)}html body #hub .card.rend.r2{background:radial-gradient(ellipse at 50% 34%,#1e5143 0%,#11241f 62%,#0c1916 100%)}html body #hub .card.rend.r3{background:radial-gradient(ellipse at 50% 34%,#3f4b58 0%,#171d24 62%,#0f1419 100%)}'+
  '#hub .card.rend img{position:absolute;left:8px;right:8px;top:10px;width:calc(100% - 16px);height:calc(100% - 88px);object-fit:contain;filter:drop-shadow(0 12px 14px rgba(0,0,0,.42));transition:transform .35s cubic-bezier(.2,.9,.3,1);z-index:-1}'+
  '@media(hover:hover){#hub .card.rend:hover img{transform:scale(1.045) translateY(-3px)}}'+
  'html body #hub .card.rend .sb{color:rgba(255,255,255,.72)!important}html body #hub .card.rend .nm{font-size:20px}html body #hub .card.rend .pg{background:rgba(255,255,255,.16);color:#d6f5e1}'+
  'html body #hub .card.rend.wide{grid-column:span 2}html body #hub .card.rend.wide img{height:calc(100% - 76px)}'+
  '@media(max-width:860px){html body #hub .cards{grid-template-columns:repeat(2,minmax(0,1fr))}}'+
  '@media(max-width:700px){html body #hub .card{padding:13px}html body #hub .card.rend{min-height:216px}html body #hub .card.rend .nm{font-size:19px}}'+
  '@media (prefers-color-scheme:dark){html body #hub .card .pg{background:rgba(111,212,154,.16);color:#8fdcae}html body #hub .card .pg.no{background:rgba(255,203,82,.16);color:#ffd27a}html body #hub .card{box-shadow:none}}'+
  '@media (prefers-reduced-motion:reduce){#hub *{transition:none!important}}';
  document.head.appendChild(css);

  var kind=function(c){ var t=(c.querySelector('.sb')||{}).textContent||'';
    return /^test\b/i.test(t)?'test':/^(practise|safety|run it)/i.test(t)?'do':'learn'; };
  var NAME={learn:page==='engines'?'See how they work':'Learn',do:'Practise',test:'Test yourself'};
  function build(){
    var cards=Array.prototype.slice.call(hub.querySelectorAll('.card')); if(!cards.length||hub.querySelector('.hg')) return;
    var groups={learn:[],do:[],test:[]}; cards.forEach(function(c){ groups[kind(c)].push(c); });
    var old=cards[0].parentNode, prog=document.createElement('div'); prog.className='hprog'; prog.innerHTML='<i><b style="width:0"></b></i><span></span>';
    hub.insertBefore(prog,hub.querySelector('.cards'));
    var r=0;
    ['learn','do','test'].forEach(function(k){ if(!groups[k].length) return; var s=document.createElement('section'); s.className='hg'; var h=document.createElement('h3'); h.textContent=NAME[k]; var g=document.createElement('div'); g.className='cards'; s.append(h,g);
      groups[k].forEach(function(c){ var im=IMG[c.dataset.hash], art=c.querySelector('.art');
        var sb=c.querySelector('.sb'); if(sb){ var t=sb.textContent.replace(/^(Learn|Practise|Test|Safety|3D|Run it)\s*·\s*/i,''); sb.textContent=t.charAt(0).toUpperCase()+t.slice(1); }
        var nm=c.querySelector('.nm'); if(nm&&RENAME[c.dataset.hash]) nm.textContent=RENAME[c.dataset.hash];
        if(im){ if(art) art.remove(); c.classList.add('rend','r'+(r++%4)); var i=new Image(); i.src='img/'+im+'.webp'; i.alt=''; i.decoding='async'; c.prepend(i); if(page!=='engines') c.classList.add('wide'); }
        else if(art){ var b=document.createElement('span'); b.className='ico'; art.parentNode.insertBefore(b,art); b.appendChild(art); }
        g.appendChild(c); });
      hub.appendChild(s); });
    if(!old.children.length) old.remove();
    mark();
  }
  // what is done, and what to do next
  function mark(){ if(!window.MW) return; var cards=Array.prototype.slice.call(hub.querySelectorAll('.card')), done=0, next=null;
    cards.forEach(function(c){ var b=MW.badge(page,c.dataset.hash), n=c.querySelector('.nx'); if(n) n.remove(); c.classList.remove('next'); if(b&&b.ok) done++; else if(!next) next=c; });
    var p=hub.querySelector('.hprog'); if(p){ p.querySelector('i b').style.width=Math.round(done/cards.length*100)+'%'; p.querySelector('span').innerHTML='<b>'+done+'</b> of '+cards.length+' done'; }
    if(next&&done){ var e=document.createElement('span'); e.className='nx'; e.textContent='Next up'; next.classList.add('next'); next.appendChild(e); }
  }
  build();
  if('MutationObserver' in window) new MutationObserver(function(){ if(!hub.hidden) mark(); }).observe(hub,{attributes:true,attributeFilter:['hidden']});
})();
