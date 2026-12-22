/* Marine Workshop: liquid glass that really bends what is behind it, on every phone.
   A lens map (which way, and how far, each point of the glass looks) goes through an SVG displacement filter:
   clear in the middle, and near the edge the picture is stretched, then folded back on itself, like a thick glass rim.
   - Chrome and Android: the filter works on the live background (backdrop-filter).
   - iPhone and iPad: WebKit ignores that filter on a background (bug 245510) but allows it on ordinary content.
     So a copy of the page sits inside the glass, lined up with the real page, and the filter bends the copy.
     The copy lives in a shadow root: page scripts never see it, and screen readers and taps skip it. */
(function(){
  'use strict';
  var D=document, W=window, NS='http://www.w3.org/2000/svg', ua=navigator.userAgent||'';
  var chromium=/Chrome\/\d+|Chromium\/\d+/.test(ua)&&!/CriOS|FxiOS|EdgiOS/.test(ua);
  var webkit=!chromium&&(/iPhone|iPad|iPod/.test(ua)||/AppleWebKit/.test(ua));
  var mode=chromium?'backdrop':webkit?'copy':'none';
  function mq(q){ return !!(W.matchMedia&&matchMedia(q).matches); }
  if(mode==='none'||mq('(prefers-reduced-transparency: reduce)')||mq('(prefers-contrast: more)')||(mode==='backdrop'&&navigator.deviceMemory&&navigator.deviceMemory<3)||!D.body.attachShadow){ W.MWGlass={mode:'none',add:function(){}}; return; }
  var rootEl=D.documentElement, uid=0, all=[], KEEP=location.hostname==='127.0.0.1';   // on the test bench: never switch off

  /* ---------- lens maps ---------- */
  // how far inside the edge a point e px in looks: band = width of the bent rim, pull = how hard it bends
  function bend(e,band,pull){ if(e>=band) return 0; var k=1-e/band; return pull*k*k; }
  // one image of the map. shape(x,y) gives [distance in from the edge, inward normal x, y] or null outside
  function mapImage(w,h,scale,shape,band,pull,zoom){
    var S=2, c=D.createElement('canvas'); c.width=Math.max(1,Math.round(w*S)); c.height=Math.max(1,Math.round(h*S));
    var x=c.getContext('2d'), im=x.createImageData(c.width,c.height), d=im.data;
    for(var j=0;j<c.height;j++) for(var i=0;i<c.width;i++){
      var px=(i+.5)*w/c.width, py=(j+.5)*h/c.height, q=shape(px,py), dx=0, dy=0, a=255;
      if(!q){ a=0; } else { var m=bend(q[0],band,pull); dx=q[1]*m; dy=q[2]*m; if(zoom){ dx-=(px-w/2)*zoom; dy-=(py-h/2)*zoom; } }
      var o=(j*c.width+i)*4; d[o]=Math.round((dx/scale+.5)*255); d[o+1]=Math.round((dy/scale+.5)*255); d[o+2]=128; d[o+3]=a; }
    x.putImageData(im,0,0); return c.toDataURL(); }
  // rounded box: distance to the nearest edge and the way in
  function rbox(w,h,r){ return function(x,y){ var cx=Math.min(Math.max(x,r),w-r), cy=Math.min(Math.max(y,r),h-r), vx=x-cx, vy=y-cy, l=Math.sqrt(vx*vx+vy*vy);
    if(l>0){ return l>r?[0,-vx/l,-vy/l]:[r-l,-vx/l,-vy/l]; }
    var e=[x,w-x,y,h-y], m=Math.min.apply(null,e); return m===e[2]?[m,0,1]:m===e[3]?[m,0,-1]:m===e[0]?[m,1,0]:[m,-1,0]; }; }

  function svgEl(n,at){ var e=D.createElementNS(NS,n); for(var k in at) e.setAttribute(k,at[k]); return e; }
  var defs=null;
  function sheet(){ if(defs) return defs; defs=svgEl('svg',{width:0,height:0,'aria-hidden':'true',focusable:'false'}); defs.style.cssText='position:absolute;width:0;height:0;pointer-events:none'; defs.setAttribute('data-glass',''); D.body.appendChild(defs); return defs; }

  /* A filter for one piece of glass. The map is made of a left cap, a middle that stretches and a right cap, so the bar
     can change size without drawing a new map. An extra small lens (the drop under the open tab) can sit on top. */
  function Lens(o){
    var id='mwLens'+(++uid), H=o.h, r=Math.min(o.r,H/2), sc=o.pull*2+4, f=svgEl('filter',{id:id,filterUnits:'userSpaceOnUse',primitiveUnits:'userSpaceOnUse',x:0,y:0,width:10,height:10,'color-interpolation-filters':'sRGB'});
    var big=rbox(4*r+40,H,r), L=mapImage(r,H,sc,big,o.band,o.pull), M=mapImage(2,H,sc,function(x,y){ return y<H/2?[y,0,1]:[H-y,0,-1]; },o.band,o.pull), R=mapImage(r,H,sc,function(x,y){ return big(3*r+40+x,y); },o.band,o.pull);
    var im=function(href,res){ var e=svgEl('feImage',{preserveAspectRatio:'none',result:res,x:0,y:0,width:1,height:1}); e.setAttribute('href',href); e.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',href); f.appendChild(e); return e; };
    var flood=svgEl('feFlood',{'flood-color':'rgb(128,128,128)',result:'n'}); f.appendChild(flood);
    var eM=im(M,'m'), eL=im(L,'l'), eR=im(R,'r'), eD=null, dw=0, dh=0;
    if(o.drop){ dw=o.drop.w; dh=o.drop.h; eD=im(mapImage(dw,dh,sc,(function(b){ return function(x,y){ var cx=Math.min(Math.max(x,dh/2),dw-dh/2), l=Math.sqrt((x-cx)*(x-cx)+(y-dh/2)*(y-dh/2)); return l>dh/2?null:b(x,y); }; })(rbox(dw,dh,dh/2)),o.drop.band,o.drop.pull,o.drop.zoom),'d'); }
    var mg=svgEl('feMerge',{result:'map'}); ['n','m','l','r'].concat(eD?['d']:[]).forEach(function(k){ mg.appendChild(svgEl('feMergeNode',{'in':k})); }); f.appendChild(mg);
    f.appendChild(svgEl('feDisplacementMap',{'in':'SourceGraphic',in2:'map',scale:sc,xChannelSelector:'R',yChannelSelector:'G',result:'bent'}));
    var fine=svgEl('feGaussianBlur',{'in':'bent',stdDeviation:.38}), isFine=true; f.appendChild(fine);      // smooths the stair-steps of the bend, no more
    this.fine=function(on){ if(on!==isFine){ isFine=on; fine.setAttribute('stdDeviation',on?.38:0); } };   // nearly half the cost: off while the page moves
    sheet().appendChild(f);
    var was='';
    function put(e,x,y,w,h){ e.setAttribute('x',x.toFixed(2)); e.setAttribute('y',y.toFixed(2)); e.setAttribute('width',Math.max(.01,w).toFixed(2)); e.setAttribute('height',Math.max(.01,h).toFixed(2)); }
    this.url='url(#'+id+')';
    this.size=function(w,h,drop){ var k=[w,h].concat(drop||[]).map(function(v){ return Math.round(v*4); }).join(); if(k===was) return false; was=k;
      var c=r*h/H; f.setAttribute('width',w); f.setAttribute('height',h); put(flood,0,0,w,h); put(eM,c-1,0,w-2*c+2,h); put(eL,0,0,c,h); put(eR,w-c,0,c,h);
      if(eD){ if(drop) put(eD,drop[0],drop[1],drop[2],drop[3]); else put(eD,-9,-9,.01,.01); } return true; };
  }

  /* ---------- the copy of the page (iPhone) ---------- */
  var css=null, cssKey='';
  // no shadow or blur filter inside the filter (WebKit then paints only part of the glass; plain colour filters are fine, see copy()), no moving parts
  var FIX='*::before,*::after,svg *{filter:none!important;-webkit-filter:none!important}*,*::before,*::after{mix-blend-mode:normal!important;animation-duration:1ms!important;animation-delay:0s!important;animation-iteration-count:1!important;animation-fill-mode:both!important;transition:none!important;will-change:auto!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;view-transition-name:none!important;scroll-behavior:auto!important}'+
    'html{display:block;height:100%;background:none!important}body{position:relative!important;background:none!important}body::before{display:none!important}';
  function styles(){ var l=D.querySelectorAll('style'), k=l.length, t=''; for(var i=0;i<l.length;i++) k+=','+l[i].textContent.length; if(k===cssKey) return css; cssKey=k;
    for(i=0;i<l.length;i++) t+=l[i].textContent.replace(/@import[^;]+;|@view-transition\s*\{[^}]*\}/g,'')+'\n'; css=t+FIX; return css; }
  var SKIP={SCRIPT:1,STYLE:1,LINK:1,NOSCRIPT:1,TEMPLATE:1,IFRAME:1,DIALOG:1,'MODEL-VIEWER':1};
  function shell(n){ var r=n.getBoundingClientRect(), e=D.createElement('div'); e.style.cssText='display:block;flex:none;width:'+r.width+'px;height:'+r.height+'px'; return e; }
  // pictures are drawn in one go: one that decodes late repaints just its own patch, and WebKit cannot bend a patch
  function picture(n){ var c=D.createElement('img'), a=n.attributes; for(var i=0;i<a.length;i++) if(!/^(src|srcset|loading|decoding)$/.test(a[i].name)) c.setAttribute(a[i].name,a[i].value);
    c.setAttribute('decoding','sync'); c.src=n.currentSrc||n.src; c.style.width=n.offsetWidth+'px'; c.style.height=n.offsetHeight+'px'; return c; }
  function stand(n){ var e=n.cloneNode(false); e.removeAttribute('autofocus'); e.style.setProperty('display','none','important'); return e; }
  function copy(n,depth){
    if(n.nodeType===3) return n.cloneNode(false);
    if(n.nodeType!==1) return null;
    if(SKIP[n.tagName]||n.hasAttribute('data-glass')){ var e=D.createElement(n.tagName==='MODEL-VIEWER'?'div':n.tagName); e.style.display='none'; return e; }
    if(n.tagName==='CANVAS'||n.tagName==='VIDEO') return shell(n);
    var svg=n.namespaceURI===NS, cs=!svg?getComputedStyle(n):null;
    if(cs){ if(cs.display==='none'||cs.position==='fixed') return stand(n); }
    var c=n.tagName==='IMG'?picture(n):n.cloneNode(false); c.removeAttribute('autofocus');
    var fx=(cs||getComputedStyle(n)).filter; if(fx&&fx!=='none'&&/shadow|blur|url/.test(fx)){ c.style.setProperty('filter','none','important'); c.style.setProperty('-webkit-filter','none','important'); }
    if(cs){
      if(n.classList.contains('stage')){ c.style.cssText+=';height:'+n.offsetHeight+'px!important;overflow:hidden!important;position:relative!important;top:auto!important'; for(var z=n.firstElementChild;z;z=z.nextElementSibling) if(!SKIP[z.tagName]&&z.tagName!=='CANVAS') c.appendChild(stand(z)); return c; }   // the 3D view is never under the bar
      if(cs.position==='sticky'||cs.position==='-webkit-sticky'){ c.style.setProperty('position','relative','important'); c.style.setProperty('top','auto','important'); c.style.setProperty('bottom','auto','important'); }
      if(/auto|scroll/.test(cs.overflowX+cs.overflowY)&&n!==D.body){ c.style.setProperty('overflow','hidden','important'); if(n.scrollLeft||n.scrollTop) c._s=[n.scrollLeft,n.scrollTop]; }
      if(n.tagName==='INPUT'||n.tagName==='TEXTAREA'){ c.value=n.value; c.checked=n.checked; } else if(n.tagName==='SELECT') c._v=n.selectedIndex; }
    if(svg&&n.childElementCount===0){ if(n.firstChild) c.textContent=n.textContent; return c; }
    for(var k=n.firstChild;k;k=k.nextSibling){ var q=copy(k,depth+1); if(q) c.appendChild(q); }
    return c; }

  function Copy(el,o){
    var box=D.createElement('div'), pane=D.createElement('div'), win=D.createElement('div'), ground=D.createElement('div'), host=D.createElement('div');
    box.className='mwGl'; box.setAttribute('aria-hidden','true'); box.setAttribute('data-glass',''); box.inert=true; pane.className='mwGlP'; win.className='mwGlW'; ground.className='mwGlG'; host.className='mwGlH';
    win.appendChild(ground); win.appendChild(host); pane.appendChild(win); box.appendChild(pane);   // clip to the glass first (win), then bend (pane): WebKit sizes the filter by everything inside, so it must never see the whole page
     el.insertBefore(box,el.firstChild);
    var sh=host.attachShadow({mode:KEEP?'open':'closed'}), st=D.createElement('style'), html=null; sh.appendChild(st); this.pane=pane; var last='';
   
    this.fill=function(){ var t=styles(); if(st.textContent.length!==t.length) st.textContent=t;
      var h=D.createElement('html'), b=copy(D.body,0); h.className=rootEl.className; if(rootEl.dataset.theme) h.dataset.theme=rootEl.dataset.theme; h.appendChild(b);
      if(html) sh.replaceChild(h,html); else sh.appendChild(h); html=h;
      win.style.backgroundColor=getComputedStyle(D.body).backgroundColor; var w=rootEl.clientWidth; host.style.width=w+'px'; b.style.setProperty('min-height',D.body.offsetHeight+'px','important');
      Array.prototype.forEach.call(h.querySelectorAll('*'),function(e){ if(e._s){ e.scrollLeft=e._s[0]; e.scrollTop=e._s[1]; } if(e._v!=null) e.selectedIndex=e._v; }); last=''; };
    this.line=function(r){ var y=ahead(), k=[r.left,r.top,y,W.innerHeight].join(); if(k===last) return; last=k;
      host.style.left=-r.left+'px'; host.style.top=(-r.top-y)+'px';   // not a transform: WebKit clips filtered content that is moved by one
      ground.style.cssText='left:'+(-r.left)+'px;top:'+(-r.top)+'px;width:'+rootEl.clientWidth+'px;height:'+W.innerHeight+'px'; };
  }

  var look=D.createElement('style'); look.textContent='.mwGl{position:absolute;inset:0;border-radius:inherit;overflow:hidden;z-index:-1;pointer-events:none;-webkit-user-select:none;user-select:none}.mwGl{transform:translateZ(0)}.mwGlP{position:absolute;inset:0}.mwGlW{position:absolute;inset:0;overflow:hidden;contain:strict;background:var(--bg,#f5f5f7)}.mwGlG,.mwGlH{position:absolute;left:0;top:0}'+
    '.mwGlG{background:radial-gradient(70vmax 46vmax at 4% 2%,rgba(56,150,220,.17),transparent 70%),radial-gradient(60vmax 44vmax at 104% 34%,rgba(242,183,5,.13),transparent 70%),radial-gradient(70vmax 50vmax at 12% 104%,rgba(38,166,154,.15),transparent 70%)}'+
    '@media print{.mwGl{display:none}}'; D.head.appendChild(look);

  /* The phone scrolls the page by itself and tells us afterwards: measured on an iPhone, a bent frame lands about two
     frames (35 ms) late, up to 40 px behind at speed. So draw where the page will be by then, from its present speed. */
  var LEAD=34, pY=null, pT=0, vel=0, moved=0;
  function busy(){ return performance.now()-moved<140; }
  function ahead(){ var y=W.scrollY||0, t=performance.now();
    if(pY===null){ pY=y; pT=t; return y; }
    var dt=t-pT; if(dt>=4){ var v=(y-pY)/dt; if(dt>120) vel=0; else if(y===pY) vel=dt>24?0:vel*.3; else vel=vel*v<0?v*.5:vel*.45+v*.55; if(y!==pY) moved=t; pY=y; pT=t; }
    var top=0, end=Math.max(0,rootEl.scrollHeight-W.innerHeight), l=Math.max(-56,Math.min(56,vel*LEAD));
    return y<top||y>end?y:Math.max(top,Math.min(end,y+l)); }

  /* ---------- one piece of glass ---------- */
  // o: {h,r,band,pull, drop:{el,w,h,band,pull,zoom}}
  function add(el,o){
    var g={el:el,o:o,lens:new Lens(o),copy:null,dirty:true};
    if(mode==='copy'){ g.copy=new Copy(el,o); g.copy.pane.style.webkitFilter=g.copy.pane.style.filter=g.lens.url; el.classList.add('glCopy'); }
    else { el.style.setProperty('--gl-lens',g.lens.url); el.classList.add('glBack'); }
    all.push(g); kick(600); return g; }
  function draw(g){
    var r=g.el.getBoundingClientRect(); if(!r.width) return; if(r.bottom<0||r.top>W.innerHeight) return;
    var w=g.el.offsetWidth, h=g.el.offsetHeight, dr=null; if(g.o.drop&&g.o.drop.el){ var q=g.o.drop.el.getBoundingClientRect(); if(q.width&&getComputedStyle(g.o.drop.el).opacity>.1) dr=[q.left-r.left,q.top-r.top,q.width,q.height]; }
    g.lens.size(w,h,dr); if(mode==='copy') g.lens.fine(!busy());
    if(g.copy){ if(g.dirty&&!busy()){ g.dirty=false; stats.fills++; g.copy.fill(); } g.copy.line(r); } }

  /* Draw only while something moves: scrolling, a change on the page, a slide of the drop. */
  var stats={fills:0,frames:0}, until=0, on=false, slow=0, n=0, prev=0;
  function tick(t){ on=false; if(D.hidden) return; stats.frames++;
    var a=performance.now(); for(var i=0;i<all.length;i++) draw(all[i]); var cost=performance.now()-a;
    slow+=(cost-slow)*.04; if(mode==='copy'&&slow>12&&!KEEP){ off(); return; }        // running average over 12 ms a frame: too much for this phone, go back to plain clear glass
    if(performance.now()<until||busy()) go(); }
  function go(){ if(!on){ on=true; requestAnimationFrame(tick); } }
  function kick(ms){ until=Math.max(until,performance.now()+(ms||0)); go(); }
  function off(){ all.forEach(function(g){ if(g.copy){ g.el.classList.remove('glCopy'); g.copy.pane.parentNode.remove(); } }); all=[]; W.MWGlass.mode='none'; }
  W.addEventListener('scroll',function(){ kick(260); },{passive:true});
  // the browser's own bars sliding in and out also count as a resize: only a new width needs a new copy
  var wide=rootEl.clientWidth; W.addEventListener('resize',function(){ if(rootEl.clientWidth!==wide){ wide=rootEl.clientWidth; stale(0); } kick(400); });
  if(W.visualViewport) visualViewport.addEventListener('resize',function(){ kick(400); });
  D.addEventListener('visibilitychange',function(){ if(!D.hidden) kick(200); });
  var tm=0, lastFill=0;
  function stale(d){ if(mode!=='copy'||tm) return; var w=Math.max(d==null?60:d,140-(performance.now()-lastFill)); tm=setTimeout(function wait(){ if(busy()){ tm=setTimeout(wait,120); return; } tm=0; lastFill=performance.now();   // never rebuild in the middle of a scroll
     all.forEach(function(g){ g.dirty=true; }); kick(60); },w); }
  if(mode==='copy'){
    new MutationObserver(function(l){ for(var i=0;i<l.length;i++){ var t=l[i].target; t=t.nodeType===1?t:t.parentElement; if(t&&!t.closest('.stage,#tabbar,#mwWhere,[data-glass]')){ stale(); return; } } }).observe(D.body,{subtree:true,childList:true,attributes:true,characterData:true});
    D.addEventListener('scroll',function(e){ if(e.target!==D) stale(0); },{passive:true,capture:true}); D.addEventListener('input',function(){ stale(0); },true); D.addEventListener('load',function(){ stale(0); },true); D.addEventListener('toggle',function(){ stale(0); },true);
    if(D.fonts&&D.fonts.ready) D.fonts.ready.then(function(){ stale(0); });
  }
  W.MWGlass={mode:mode,stats:stats,add:add,kick:kick,refresh:function(){ stale(0); }};
})();
